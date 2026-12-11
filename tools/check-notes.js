#!/usr/bin/env node
// Checks the study notes: every ```plot block parses as JSON and renders without errors or NaN coordinates,
// every note listed in the table of contents (assets/app.js) exists, and every note file is listed.
//   node tools/check-notes.js            all notes
//   node tools/check-notes.js ch05       only files whose path starts with ch05
//   add --plots-only to check only the plot blocks (for notes not yet in the table of contents)
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, ".."), argv = process.argv.slice(2), plotsOnly = argv.includes("--plots-only"), only = argv.find(a => !a.startsWith("--")) || "";
global.window = {}; vm.runInThisContext(fs.readFileSync(path.join(ROOT, "assets/plot.js"), "utf8"));
const render = window.CalcPlot.render;
const files = [];
(function walk(d) { for (const f of fs.readdirSync(path.join(ROOT, d))) { const r = path.join(d, f); if (fs.statSync(path.join(ROOT, r)).isDirectory()) { if (/^ch\d\d$/.test(f)) walk(r) } else if (/\.md$/.test(f) && f !== "README.md") files.push(r) } })("");
let bad = 0, plots = 0;
for (const f of files.filter(f => f.startsWith(only))) {
  const txt = fs.readFileSync(path.join(ROOT, f), "utf8");
  const re = /```plot\n([\s\S]*?)```/g; let m;
  while ((m = re.exec(txt))) {
    plots++;
    const line = txt.slice(0, m.index).split("\n").length;
    let spec;
    try { spec = JSON.parse(m[1]) } catch (e) { console.log(`${f}:${line} JSON: ${e.message}`); bad++; continue }
    if (spec.type !== "3d" && (!Array.isArray(spec.xRange) || !Array.isArray(spec.yRange))) { console.log(`${f}:${line} missing xRange/yRange`); bad++; continue }
    try { const svg = render(spec); if (/NaN|Infinity/.test(svg)) { console.log(`${f}:${line} NaN or Infinity in the drawing`); bad++ } }
    catch (e) { console.log(`${f}:${line} render: ${e.message}`); bad++ }
  }
}
// table of contents against the files
if (!plotsOnly) {
const app = fs.readFileSync(path.join(ROOT, "assets/app.js"), "utf8");
const more = fs.existsSync(path.join(ROOT, "assets/toc-more.js")) ? fs.readFileSync(path.join(ROOT, "assets/toc-more.js"), "utf8") : "";
const ids = [...app.matchAll(/\{\s*id:\s*"([^"]+)"/g), ...more.matchAll(/"id":\s*"([^"]+)"/g)].map(m => m[1]);
for (const id of ids) if (id.startsWith(only) && !fs.existsSync(path.join(ROOT, id + ".md"))) { console.log(`TOC lists ${id} but ${id}.md is missing`); bad++ }
for (const f of files) { const id = f.replace(/\.md$/, ""); if (id.startsWith(only) && !ids.includes(id)) { console.log(`${f} is not in the TOC`); bad++ } }
// hints point at notes that exist
global.window.CalcHints = null; vm.runInThisContext(fs.readFileSync(path.join(ROOT, "assets/hints.js"), "utf8")); if (fs.existsSync(path.join(ROOT, "assets/hints-more.js"))) vm.runInThisContext(fs.readFileSync(path.join(ROOT, "assets/hints-more.js"), "utf8"));
for (const k of Object.keys(window.CalcHints || {})) if (!fs.existsSync(path.join(ROOT, k + ".md"))) { console.log(`hints for ${k}, which has no note`); bad++ }
}
console.log(`${files.filter(f => f.startsWith(only)).length} notes, ${plots} plots, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
