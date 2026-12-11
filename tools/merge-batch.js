#!/usr/bin/env node
// Merges finished batch results into the notes' table of contents and hints.
//   node tools/merge-batch.js <workflow output file>...
// Each output file is a workflow's result ({ result: [{ key, write: { units, hints }, verify: { added_hints } }] }).
// What is merged is kept in tools/notes-index.json (by section key), so merging again is safe; assets/toc-more.js
// (Chapters 3 onward, in book order from tools/book.json) and assets/hints-more.js are then rewritten from it.
// Units that are not files, and note files in chNN/ folders that no section lists, are reported.
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, ".."), IDX = path.join(__dirname, "notes-index.json");
const book = JSON.parse(fs.readFileSync(path.join(__dirname, "book.json"), "utf8"));
const index = fs.existsSync(IDX) ? JSON.parse(fs.readFileSync(IDX, "utf8")) : {};
for (const f of process.argv.slice(2)) {
  const r = JSON.parse(fs.readFileSync(f, "utf8")); const list = Array.isArray(r) ? r : r.result;
  for (const x of list || []) {
    if (!x || !x.write) continue;
    // ids as given, or a bare file name that lives in the chapter's folder
    const dir = "ch" + String(parseInt(x.key, 10)).padStart(2, "0") + "/";
    const fix = id => { id = id.replace(/\.md$/, ""); return fs.existsSync(path.join(ROOT, id + ".md")) || id.includes("/") || !fs.existsSync(path.join(ROOT, dir + id + ".md")) ? id : dir + id };
    const units = (x.verify && x.verify.units && x.verify.units.length ? x.verify.units : x.write.units).map(u => ({ id: fix(u.id), title: u.title.replace(/&amp;/g, "&") }));
    const hintsFix = h => Object.assign({}, h, { id: fix(String(h.id)) });
    const hints = (x.write.hints || []).concat((x.verify && x.verify.added_hints) || []).map(hintsFix);
    index[x.key] = { units, hints };
  }
}
fs.writeFileSync(IDX, JSON.stringify(index, null, 1) + "\n");
// a hint's id may be the unit id, the unit id with ".N" on the end, or "4.1-9": find its unit
function unitFor(key, h) {
  const us = index[key].units, id = String(h.id).replace(/\.md$/, "");
  return (us.find(u => u.id === id) || us.find(u => id.startsWith(u.id)) || us.slice().reverse().find(u => /exerc|review|problems/i.test(u.id)) || us[us.length - 1]).id;
}
const toc = [], hints = {}, problems = [];
for (const ch of Object.keys(book).sort((a, b) => a - b)) {
  const [chTitle, secs] = book[ch], sections = [];
  for (const [key, title] of Object.entries(secs)) {
    const s = index[key]; if (!s) continue;
    for (const u of s.units) if (!fs.existsSync(path.join(ROOT, u.id + ".md"))) problems.push(`${key}: ${u.id}.md is missing`);
    sections.push({ title, units: s.units });
    for (const h of s.hints) { const n = String(h.exercise).replace(/^#/, "").trim(), u = unitFor(key, h); (hints[u] = hints[u] || {})[n] = h.text }
  }
  if (sections.length) toc.push({ chapter: chTitle, sections });
}
// hints for units outside book.json's chapters (Chapters 1 and 2, whose contents are in assets/app.js)
for (const key of Object.keys(index)) if (!Object.values(book).some(([, secs]) => key in secs)) for (const h of index[key].hints) { const n = String(h.exercise).replace(/^#/, "").trim(), u = unitFor(key, h); (hints[u] = hints[u] || {})[n] = h.text }
// note files on disk that no section lists
const listed = new Set(Object.values(index).flatMap(s => s.units.map(u => u.id)));
for (const d of fs.readdirSync(ROOT).filter(d => /^ch\d\d$/.test(d))) for (const f of fs.readdirSync(path.join(ROOT, d))) if (f.endsWith(".md") && !listed.has(d + "/" + f.replace(/\.md$/, ""))) problems.push(`${d}/${f} is in no section`);
const head = "// Written by tools/merge-batch.js from tools/notes-index.json: run it again rather than editing this file.\n";
fs.writeFileSync(path.join(ROOT, "assets/toc-more.js"), head + "window.CALC_TOC_MORE = " + JSON.stringify(toc, null, 1) + ";\n");
fs.writeFileSync(path.join(ROOT, "assets/hints-more.js"), head + "window.CalcHints = Object.assign(window.CalcHints || {}, " + JSON.stringify(hints, null, 1) + ");\n");
console.log(`${toc.length} chapters, ${toc.reduce((n, c) => n + c.sections.length, 0)} sections, ${Object.values(hints).reduce((n, h) => n + Object.keys(h).length, 0)} hints`);
problems.forEach(p => console.log("  " + p));
