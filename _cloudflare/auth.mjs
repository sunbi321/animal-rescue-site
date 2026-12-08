const SESSION = "__Host-zoo-session";
const CHALLENGE = "__Host-zoo-otp";
const SESSION_SECONDS = 24 * 60 * 60;
const OTP_SECONDS = 10 * 60;

const encoder = new TextEncoder();
const security = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
};

export function response(data, status = 200, cookie) {
  const headers = new Headers(security);
  if (cookie) headers.append("Set-Cookie", cookie);
  return Response.json(data, { status, headers });
}

function cookie(name, value, expires) {
  return `${name}=${value}; Path=/; Max-Age=${expires}; Secure; HttpOnly; SameSite=Strict`;
}

function readToken(req, name) {
  const item = (req.headers.get("Cookie") || "").split(/; */).find(part => part.startsWith(name + "="));
  const value = item?.slice(name.length + 1);
  return /^[0-9a-f]{64}$/.test(value || "") ? value : "";
}

function hex(bytes) {
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, "0")).join("");
}

function token() {
  return hex(crypto.getRandomValues(new Uint8Array(32)));
}

async function digest(value) {
  return hex(await crypto.subtle.digest("SHA-256", encoder.encode(value)));
}

async function codeDigest(env, challenge, code) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(env.OTP_SECRET),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, encoder.encode(`${challenge}:${code}`)));
}

function newCode() {
  const word = new Uint32Array(1);
  do crypto.getRandomValues(word); while (word[0] >= 4_294_000_000);
  return String(word[0] % 1_000_000).padStart(6, "0");
}

export async function sendCode(req, env, now) {
  const data = await req.json().catch(() => null);
  if (typeof data?.email !== "string" || data.email.trim().toLowerCase() !== env.OTP_EMAIL) {
    return response({ message: "운영자 이메일을 확인해 주세요." }, 403);
  }
  if (!env.OTP_MAIL || !env.OTP_SECRET || !env.OTP_FROM) {
    return response({ message: "메일 인증 설정을 완료한 뒤 다시 시도해 주세요." }, 503);
  }
  const quota = await env.DB.prepare(`
    INSERT INTO otp_quota VALUES (1, ?1, 1, ?1 + 60)
    ON CONFLICT(id) DO UPDATE SET
      sends = CASE WHEN window_start <= ?1 - 3600 THEN 1 ELSE sends + 1 END,
      window_start = CASE WHEN window_start <= ?1 - 3600 THEN ?1 ELSE window_start END,
      next_at = ?1 + 60
    WHERE next_at <= ?1 AND (sends < 8 OR window_start <= ?1 - 3600)
    RETURNING sends`).bind(now).first();
  if (!quota) return response({ message: "요청이 너무 잦아요. 잠시 후 다시 시도해 주세요." }, 429);
  const challenge = token();
  const code = newCode();
  const id = await digest(challenge);
  await env.DB.batch([
    env.DB.prepare("DELETE FROM otp_challenges WHERE expires_at <= ?").bind(now),
    env.DB.prepare("DELETE FROM admin_sessions WHERE expires_at <= ?").bind(now),
    env.DB.prepare("INSERT INTO otp_challenges(id,digest,expires_at) VALUES(?,?,?)")
      .bind(id, await codeDigest(env, challenge, code), now + OTP_SECONDS),
  ]);
  try {
    await env.OTP_MAIL.send({
      to: env.OTP_EMAIL,
      from: { email: env.OTP_FROM, name: "ZooPuzzle" },
      subject: `[ZooPuzzle] 운영자 로그인 인증번호 ${code}`,
      text: `주퍼즐 운영자 로그인 인증번호는 ${code}입니다. 10분 안에 요청한 브라우저에서 입력해 주세요. 직접 요청하지 않으셨다면 이 메일을 무시하셔도 됩니다.`,
    });
  } catch {
    await env.DB.prepare("DELETE FROM otp_challenges WHERE id = ?").bind(id).run();
    return response({ message: "인증 메일을 보낼 수 없어요. 수신 주소 확인 후 다시 시도해 주세요." }, 503);
  }
  return response({ message: "이메일로 보낸 6자리 코드를 입력해 주세요." }, 200, cookie(CHALLENGE, challenge, OTP_SECONDS));
}

export async function verifyCode(req, env, now) {
  const challenge = readToken(req, CHALLENGE);
  const code = (await req.json().catch(() => null))?.code;
  if (!challenge || typeof code !== "string" || !/^\d{6}$/.test(code)) {
    return response({ message: "새 인증 코드를 요청하고 6자리 숫자를 입력해 주세요." }, 400);
  }
  if (!env.OTP_SECRET) return response({ message: "인증을 사용할 수 없어요." }, 503);
  const id = await digest(challenge);
  const expected = await codeDigest(env, challenge, code);
  const session = token();
  // D1 executes the batch as a transaction. Only the request consuming the code can create a session.
  const [created] = await env.DB.batch([
    env.DB.prepare(`INSERT INTO admin_sessions(digest,expires_at)
      SELECT ?, ? FROM otp_challenges WHERE id = ? AND digest = ? AND expires_at > ? AND attempts < 5`)
      .bind(await digest(session), now + SESSION_SECONDS, id, expected, now),
    env.DB.prepare("DELETE FROM otp_challenges WHERE id = ? AND digest = ?").bind(id, expected),
    env.DB.prepare("UPDATE otp_challenges SET attempts = attempts + 1 WHERE id = ? AND attempts < 5").bind(id),
  ]);
  if (!created.meta.changes) return response({ message: "코드가 다르거나 만료됐어요. 필요하면 새 코드를 요청해 주세요." }, 401);
  const result = response({ message: "로그인됐어요." }, 200, cookie(SESSION, session, SESSION_SECONDS));
  result.headers.append("Set-Cookie", cookie(CHALLENGE, "", 0));
  return result;
}

export async function authenticated(req, env, now) {
  const key = readToken(req, SESSION);
  if (!key) return "";
  const id = await digest(key);
  const match = await env.DB.prepare("SELECT 1 FROM admin_sessions WHERE digest = ? AND expires_at > ?").bind(id, now).first();
  return match ? id : "";
}

export async function logout(req, env, now) {
  const session = await authenticated(req, env, now);
  if (session) await env.DB.prepare("DELETE FROM admin_sessions WHERE digest = ?").bind(session).run();
  return response({}, 200, cookie(SESSION, "", 0));
}

export function adminPage(req, html, signedIn) {
  const nonce = token();
  const headers = new Headers(security);
  headers.set("Content-Type","text/html; charset=utf-8");
  headers.set("Content-Security-Policy", "default-src 'self'; script-src 'nonce-" + nonce + "'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self'");
  const page = !signedIn && readToken(req, CHALLENGE) ? html.replace('data-step="email"','data-step="code"') : html;
  return new Response(req.method === "HEAD" ? null : page.replace("<script>", '<script nonce="' + nonce + '">'), {headers});
}
