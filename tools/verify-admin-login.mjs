// Local integration check. Node 24, SQLite in memory, no external email or production keys.
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";
const source = path => readFileSync(new URL(path,import.meta.url),"utf8");
registerHooks({load(url,context,next) {
  if (url.startsWith("file:") && url.endsWith(".html")) return {format:"module",shortCircuit:true,source:"export default "+JSON.stringify(readFileSync(new URL(url),"utf8"))};
  return next(url,context);
}});
const {default: worker}=await import("../_cloudflare/version.mjs");
const sqlite=new DatabaseSync(":memory:");
sqlite.exec(source("../_cloudflare/seed.sql")+source("../_cloudflare/auth.sql"));
const db={
  prepare(sql) {
    const stmt=sqlite.prepare(sql);
    return {args:[],bind(...args){this.args=args;return this;},
      first(){return stmt.get(...this.args);},run(){return {meta:stmt.run(...this.args)};}};
  },
  batch(queries) {
    sqlite.exec("BEGIN");
    try {const out=queries.map(q=>q.run());sqlite.exec("COMMIT");return out;}
    catch(e){sqlite.exec("ROLLBACK");throw e;}
  }
};
let mail;
const env={DB:db,OTP_EMAIL:"operator@example.test",OTP_SECRET:"local-test-only",OTP_FROM:"site@example.test",OTP_MAIL:{async send(m){mail=m;}}};
const origin="https://zoopuzzle.nyanko.world";
const call=(path,method="GET",body,cookie="",headers={})=>worker.fetch(new Request(origin+path,{
  method,headers:{"Origin":origin,"Content-Type":"application/json",Cookie:cookie,...headers},body:body===undefined?undefined:JSON.stringify(body)
}),env);
const cookie=(r,name)=>r.headers.getSetCookie().map(v=>v.split(";")[0]).find(v=>v.startsWith(name+"="));
assert.match(await (await call("/admin.html")).text(),/인증번호 받기/);
const pub=await call("/version.json");const version=await pub.json();
assert.equal(pub.status,200);
assert.equal(version.admob_mode,"live");
assert.equal((await call("/version.json","PUT",version)).status,405);
assert.equal((await call("/admin/api/version","PUT",version)).status,401);
const send=await call("/admin/api/send","POST",{email:env.OTP_EMAIL});
assert.equal(send.status,200);assert.equal(mail.to,env.OTP_EMAIL);
const challenge=cookie(send,"__Host-zoo-otp");const code=mail.text.match(/\d{6}/)[0];
const verify=()=>call("/admin/api/verify","POST",{code},challenge);
const ok=await verify();assert.equal(ok.status,200);
const session=cookie(ok,"__Host-zoo-session");assert.ok(session);
assert.match(await (await call("/admin.html","GET",undefined,session)).text(),/id="publishBtn"/);
assert.equal((await verify()).status,401);
const tag = pub.headers.get("etag");
const save = (data, rev) => call("/admin/api/version","PUT",data,session,{"If-Match":rev});
assert.equal((await save({...version, admob_mode:"unknown"},tag)).status,400);
const first = await save({...version, admob_mode:"test"},tag);
assert.equal(first.status,200);
assert.equal((await (await call("/version.json")).json()).admob_mode,"test");
assert.equal((await save(version,tag)).status,412);
const {admob_mode, ...legacy} = version;
const second = await save(legacy,first.headers.get("etag"));
assert.equal((await second.json()).admob_mode,"test");
sqlite.exec(source("../_cloudflare/seed.sql"));
assert.equal((await (await call("/version.json")).json()).admob_mode,"test");
const live = await save(version,second.headers.get("etag"));
assert.equal((await live.json()).admob_mode,"live");
const dashboard = await (await call("/admin.html","GET",undefined,session)).text();
assert.match(dashboard,/id="admobMode"/);
assert.match(dashboard,/value="test">테스트 광고/);
assert.match(dashboard,/value="live">실제 광고/);
assert.equal((await call("/admin/api/logout","POST",{},session)).status,200);
assert.equal((await call("/admin/api/version","PUT",version,session)).status,401);
console.log("Email sign-in, single use, session-protected save, logout and public reads verified.");
