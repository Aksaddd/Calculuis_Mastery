#!/usr/bin/env node
// Cheap coverage check of a section's notes against the book: example numbers, figure numbers and exercise numbers
// found in the PDF's text layer for a range of book pages, compared with what the notes contain.
//   node tools/coverage.js <firstBookPage> <lastBookPage> <note path prefix, e.g. ch04/03>
// Heuristic: the text layer is imperfect and a page range can include a neighbour section's tail, so treat its output as
// a list of things to look at, not as proof. PDF page = book page + 28.
"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process");
const ROOT = path.resolve(__dirname, "..");
const [a, b, prefix] = [+process.argv[2], +process.argv[3], process.argv[4] || ""];
const PDF = fs.readdirSync(ROOT).find(f => /\.pdf$/i.test(f));
const txt = cp.execFileSync("pdftotext", ["-f", String(a + 28), "-l", String(b + 28), "-layout", path.join(ROOT, PDF), "-"], { encoding: "utf8", maxBuffer: 1 << 26 });
const nums = re => [...new Set([...txt.matchAll(re)].map(m => +m[1]))].sort((x, y) => x - y);
const examples = nums(/EXAMPLE\s+(\d+)/g), figures = nums(/FIGURE\s+(\d+)/g);
// exercises: numbers like "  12. " at a line start or after a wide gap (two-column layout), after the EXERCISES heading
const ex = txt.split(/\n\s*\d+\.\d+\s+EXERCISES\s*\n|\bEXERCISES\b/).slice(1).join("\n");
const exn = [...new Set([...ex.matchAll(/(?:^|\s{2,})(\d{1,3})\.\s/gm)].map(m => +m[1]))];
let maxEx = 0; for (let n = 1; n <= 200; n++) { const seen = exn.filter(x => x <= n).length; if (exn.includes(n) && seen >= 0.7 * n) maxEx = n }
// the notes
const files = []; (function walk(d) { for (const f of fs.readdirSync(path.join(ROOT, d))) { const r = path.join(d, f); if (fs.statSync(path.join(ROOT, r)).isDirectory()) { if (/^ch\d\d$/.test(f)) walk(r) } else if (r.endsWith(".md") && r.startsWith(prefix)) files.push(r) } })("");
const notes = files.map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
const has = (re) => new Set([...notes.matchAll(re)].map(m => +m[1]));
const nEx = has(/Example\s+(\d+)/g), nFig = has(/Figure\s+(\d+)/g);
const nExer = new Set(); for (const m of notes.matchAll(/^\*\*(\d+)(?:\s*[–-]\s*(\d+))?\.\*\*/gm)) { const s = +m[1], e = m[2] ? +m[2] : s; for (let i = s; i <= e; i++) nExer.add(i) }
const plots = (notes.match(/```plot/g) || []).length, cards = (notes.match(/^> \*\*Figure/gm) || []).length;
const miss = (want, got) => want.filter(n => !got.has(n));
console.log(`files: ${files.join(", ") || "(none)"}`);
console.log(`examples in book: ${examples.join(" ") || "none"}; missing from notes: ${miss(examples, nEx).join(" ") || "none"}`);
console.log(`figures in book: ${figures.join(" ") || "none"}; missing from notes: ${miss(figures, nFig).join(" ") || "none"}`);
const want = Array.from({ length: maxEx }, (_, i) => i + 1);
console.log(`exercises in book: 1–${maxEx}; missing from notes: ${miss(want, nExer).join(" ") || "none"}`);
console.log(`notes have ${cards} figure cards and ${plots} plots`);
