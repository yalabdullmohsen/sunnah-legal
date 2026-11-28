// يولّد support.html وprivacy.html من src/*.html بحقن متغيّرات التواصل من config.js نصًا ثابتًا. تشغيل: node build.mjs
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const cfg = readFileSync("config.js", "utf8");
const get = (k) => { const v = cfg.match(new RegExp(`${k}\\s*=\\s*"([^"]+)"`))?.[1]; if (!v) throw new Error(`${k} غير موجود في config.js`); return v; };
const vars = { SUPPORT_WHATSAPP_DISPLAY: get("SUPPORT_WHATSAPP_DISPLAY"), SUPPORT_WHATSAPP: get("SUPPORT_WHATSAPP") };
for (const f of readdirSync("src").filter((n) => n.endsWith(".html"))) {
  let s = readFileSync(`src/${f}`, "utf8");
  for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`__${k}__`, v);
  if (/__[A-Z_]+__/.test(s)) throw new Error(`متغيّر غير معوّض في ${f}`);
  writeFileSync(f, s);
}
