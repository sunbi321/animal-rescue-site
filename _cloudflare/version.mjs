import signIn from "../admin.html";
import dashboard from "./dashboard.html";
import { adminPage, authenticated, logout, response, sendCode, verifyCode } from "./auth.mjs";

const publicHeaders = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store, no-cache, must-revalidate",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Expose-Headers": "ETag, X-ZooPuzzle-Revision",
  "X-Content-Type-Options": "nosniff"
};
function reply(body, status = 200, headers = {}) {
  return new Response(body === null ? null : JSON.stringify(body), { status, headers: { ...publicHeaders, ...headers } });
}
function editFrom(input) {
  if (!input || typeof input !== "object" ||
      typeof input.latest_version !== "string" || !/^\d{1,4}(?:\.\d{1,4}){1,3}$/.test(input.latest_version) ||
      typeof input.maintenance !== "boolean") return null;
  const edit = { latest_version: input.latest_version, maintenance: input.maintenance };
  if ("admob_mode" in input) {
    if (!["test", "live"].includes(input.admob_mode)) return null;
    edit.admob_mode = input.admob_mode;
  }
  for (const key of ["min_supported_android_build","min_supported_ios_build"]) {
    if (!Number.isSafeInteger(input[key]) || input[key] < 1 || input[key] > 2147483647) return null;
    edit[key] = input[key];
  }
  for (const lang of ["ko","ja","en"]) {
    const key = "maintenance_message_" + lang;
    if (typeof input[key] !== "string" || input[key].length > 500 || !input[key].trim()) return null;
    edit[key] = input[key].trim();
  }
  return edit;
}
function etag(revision) { return '"zv-' + revision + '"'; }
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;
    const read = method === "GET" || method === "HEAD";
    let write = false;
    try {
      if (path === "/version.json") {
        if (method === "OPTIONS") return reply(null,204,{"Access-Control-Allow-Methods":"GET, HEAD, OPTIONS"});
        if (!read) return reply(null,405,{Allow:"GET, HEAD, OPTIONS"});
        if (method === "HEAD" && url.searchParams.get("ping") === "1") return reply(null,200,{"X-ZooPuzzle-Connection":"online"});
      } else if (path === "/admin" || path === "/admin/" || path === "/admin.html" || path.startsWith("/admin/api/")) {
        const now = Math.floor(Date.now()/1000);
        if (!read && (request.headers.get("Origin") !== url.origin || request.headers.get("Content-Type")?.split(";")[0] !== "application/json")) {
          return response({message:"요청 출처를 확인할 수 없습니다."},403);
        }
        if (method === "POST" && path === "/admin/api/send") return await sendCode(request,env,now);
        if (method === "POST" && path === "/admin/api/verify") return await verifyCode(request,env,now);
        if (method === "POST" && path === "/admin/api/logout") return await logout(request,env,now);
        if (read && (path === "/admin" || path === "/admin/")) return Response.redirect(new URL("/admin.html",url),302);
        const session = await authenticated(request,env,now);
        if (read && path === "/admin.html") return adminPage(request,session ? dashboard : signIn,!!session);
        if (!session) return response({error:"이메일 인증이 필요합니다."},401);
        write = method === "PUT" && path === "/admin/api/version";
        if (!write) return response({error:"지원하지 않는 요청입니다."},404);
      } else {
        return reply(null,404);
      }
      const row = await env.DB.prepare("SELECT manifest, revision FROM release WHERE id=1").first();
      if (!row) return reply({error:"버전 설정을 불러올 수 없습니다."},503);
      if (!write) return new Response(request.method === "HEAD" ? null : row.manifest, {headers:{...publicHeaders, ETag:etag(row.revision), "X-ZooPuzzle-Revision":String(row.revision)}});
      if (request.headers.get("If-Match") !== etag(row.revision)) return response({error:"다른 변경이 있습니다. 새로고침 후 다시 저장해 주세요."},412);
      if (!request.headers.get("Content-Type")?.startsWith("application/json")) return reply(null,415);
      const text = await request.text();
      if (text.length > 8192) return reply(null,413);
      let edit;
      try { edit = editFrom(JSON.parse(text)); } catch { edit = null; }
      if (!edit) return reply({ error: "광고 모드, 버전, 최소 빌드, 점검 문구를 확인해 주세요." },400);
      const manifest = {...JSON.parse(row.manifest),...edit,updated_at:new Date().toISOString()};
      const result = await env.DB.prepare("UPDATE release SET manifest=?, revision=revision+1 WHERE id=1 AND revision=?")
        .bind(JSON.stringify(manifest),row.revision).run();
      if (result.meta.changes !== 1) return reply({error:"설정이 변경되었습니다. 새로고침해 주세요."},412);
      return reply(manifest,200,{ETag:etag(row.revision+1), "X-ZooPuzzle-Revision":String(row.revision+1)});
    } catch { return reply({error:"Cloudflare에서 버전 설정을 처리할 수 없습니다."},503); }
  }
};
