#!/usr/bin/env node
// Copies the notes into Eureka's calculus class (calculus/notes/), keeping Eureka's own page shell.
//   node tools/sync-eureka.js /path/to/eureka
// Copied as they are: every note (*.md at the top and in chNN/), assets/plot.js, hints.js, hints-more.js, toc-more.js,
// style.css (with Eureka's additions appended once). assets/app.js is copied with Eureka's changes applied: the storage
// key under the class prefix (calculus-, so progress is saved to the student's account) and the page titles.
// calculus/notes/index.html is Eureka's own (class bar, vendored KaTeX and marked) and is not overwritten; it must load
// hints-more.js and toc-more.js. assets/spine.js (the chapter-jump rail) is Eureka's own too and is never copied.
"use strict";
const fs = require("fs"), path = require("path");
const SRC = path.resolve(__dirname, ".."), DST = path.join(path.resolve(process.argv[2] || "../eureka"), "calculus/notes");
if (!fs.existsSync(path.join(DST, "index.html"))) throw new Error("no calculus/notes/index.html under " + DST);
const copy = (rel) => { fs.mkdirSync(path.dirname(path.join(DST, rel)), { recursive: true }); fs.copyFileSync(path.join(SRC, rel), path.join(DST, rel)) };
let n = 0;
for (const f of fs.readdirSync(SRC)) {
  if (f.endsWith(".md") && f !== "README.md") { copy(f); n++ }
  if (/^ch\d\d$/.test(f)) for (const g of fs.readdirSync(path.join(SRC, f))) if (g.endsWith(".md")) { copy(f + "/" + g); n++ }
}
for (const f of ["assets/plot.js", "assets/hints.js", "assets/hints-more.js", "assets/toc-more.js"]) if (fs.existsSync(path.join(SRC, f))) copy(f);
const CUR = fs.readFileSync(path.join(DST, "assets/style.css"), "utf8"), AT = CUR.indexOf("/* Eureka:");
const EXTRA = AT < 0 ? "" : CUR.slice(AT + "/* Eureka:".length);   // every Eureka block, not only the first
fs.writeFileSync(path.join(DST, "assets/style.css"), fs.readFileSync(path.join(SRC, "assets/style.css"), "utf8") + (EXTRA ? "\n/* Eureka:" + EXTRA : ""));
let app = fs.readFileSync(path.join(SRC, "assets/app.js"), "utf8");
const rep = (a, b) => { if (!app.includes(a)) throw new Error("app.js changed, update sync-eureka.js: " + a.slice(0, 60)); app = app.replace(a, b) };
rep(`const STORAGE_KEY = "calc_mastery_read_v1";

/* ---------- progress storage ---------- */
function loadRead() {
  try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")); }`, `// Under the class's prefix (calculus-), so Eureka saves it to the student's account. The study site's own key is read once.
const STORAGE_KEY = "calculus-notes-read-v1", OLD_KEY = "calc_mastery_read_v1";

/* ---------- progress storage ---------- */
function loadRead() {
  try {
    if (localStorage.getItem(STORAGE_KEY) == null && localStorage.getItem(OLD_KEY) != null) localStorage.setItem(STORAGE_KEY, localStorage.getItem(OLD_KEY));
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
  }`);
rep("`${meta.title} — Calculus Mastery`", "`${meta.title} · Study Notes · Calculus`");
rep(`document.title = "Calculus Mastery";`, `document.title = "Study Notes · Calculus: Early Transcendentals";`);
fs.writeFileSync(path.join(DST, "assets/app.js"), app);
const html = fs.readFileSync(path.join(DST, "index.html"), "utf8");
if (!html.includes("toc-more.js") || !html.includes("hints-more.js")) console.log("note: calculus/notes/index.html does not load toc-more.js and hints-more.js yet");
console.log(`synced ${n} notes to ${DST}`);
