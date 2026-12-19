/* ------------------------------------------------------------------ */
/* CalcPlot — small SVG plotting engine for the study site            */
/* ------------------------------------------------------------------ */
/*
 * Spec format (JSON in a ```plot fenced block):
 *
 * {
 *   "title": "Figure 2 — y = 3x − 2",
 *   "width": 520, "height": 340,
 *   "xRange": [-3, 3], "yRange": [-8, 8],
 *   "xStep": 1, "yStep": 2,
 *   "xLabel": "x", "yLabel": "y",
 *   "curves": [
 *     {"fn": "3*x - 2", "color": "#24603a", "width": 2, "label": "y = 3x − 2"}
 *   ],
 *   "points": [
 *     {"x": 1, "y": 0, "style": "filled", "label": "(1, 0)"},
 *     {"x": 1, "y": 1, "style": "open"}
 *   ],
 *   "lines": [
 *     {"type": "vertical",   "x": 1, "color": "#888", "dash": "4 4"},
 *     {"type": "horizontal", "y": 0, "color": "#000"}
 *   ],
 *   "annotations": [
 *     {"x": 1.5, "y": 4, "text": "y = 3x − 2", "color": "#24603a"}
 *   ]
 * }
 *
 * Curve types:
 *   - {"fn": "3*x - 2"}                     plain function on full xRange
 *   - {"fn": "1/x", "domain": [0.001, 5]}   restricted to a sub-interval
 *   - {"piecewise": [
 *         {"fn": "1 - x", "domain": [-2, 1], "endpoints": ["closed", "closed"]},
 *         {"fn": "x*x",   "domain": [1, 3],  "endpoints": ["open",   "open"]}
 *      ]}
 *   - {"step": [
 *         {"y": 0.39, "x": [0, 1], "endpoints": ["open", "closed"]},
 *         {"y": 0.63, "x": [1, 2], "endpoints": ["open", "closed"]}
 *      ]}
 *   - {"data": [[x1,y1], [x2,y2], ...], "mode": "line" | "scatter"}
 *
 *   - {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832]}   parametric curve
 *   - {"polar": "1 + cos(t)", "t": [0, 6.2832]}                     polar curve r = f(θ), θ written t
 *   Any curve may add "arrow": true to put an arrowhead at its end (direction of travel).
 *
 * Shaded regions (drawn under the curves):
 *   "fills": [
 *     {"fn": "x*x", "domain": [0, 1]}                      region between y = fn and the x-axis
 *     {"fn": "x", "fn2": "x*x", "domain": [0, 1]}         region between two curves
 *     {"polygon": [[0,0],[1,0],[1,1]]}                     any polygon
 *   ]   optional "color" (default blue), "opacity" (default .22)
 *
 * Riemann sums:  "riemann": [{"fn": "x*x", "domain": [0, 1], "n": 4, "rule": "left" | "right" | "mid"}]
 *
 * Arrows (vectors, directions):  "arrows": [{"from": [0, 0], "to": [2, 1], "color": "#1f6fb2", "label": "v"}]
 *
 * Fields:  "field": {"dx": "1", "dy": "x - y", "grid": [15, 11], "mode": "slope" | "vector", "color": "#7a8597"}
 *   slope: short unit segments (direction fields, Section 9.2).  vector: arrows scaled to the longest one (Ch. 16).
 *   dx and dy are expressions in x and y.
 *
 * 3D figures:  {"type": "3d", "title": ..., "width": 480, "height": 380,
 *   "box": {"x": [-2, 2], "y": [-2, 2], "z": [0, 4]},          the region drawn (axes run along its edges' origin)
 *   "view": {"azimuth": 55, "elevation": 22},                   degrees; optional (the default is the textbook's view)
 *   "aspect": "cube" | "equal",                                 cube (default): every axis drawn the same length; equal: true proportions
 *   "axesLabels": ["x", "y", "z"],
 *   "surfaces": [{"fn": "x*x + y*y", "x": [-2, 2], "y": [-2, 2], "grid": 24, "color": "#5b8fd1"}],      z = f(x, y)
 *   "paramSurfaces": [{"x": "cos(u)*sin(v)", "y": "sin(u)*sin(v)", "z": "cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 24}],
 *   "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "t/4", "t": [0, 12.57], "color": "#24603a"}],
 *   "points3d": [{"at": [1, 1, 2], "label": "P"}],
 *   "vectors3d": [{"from": [0, 0, 0], "to": [1, 2, 2], "label": "a"}] }
 *   Surface expressions use x, y (or u, v); curve expressions use t.
 *
 * Function syntax: standard JS arithmetic; ^ is rewritten to **.
 * Math.* is in scope (sin, cos, tan, sqrt, abs, exp, log, PI, E, pow…).
 */

window.CalcPlot = (function () {
  "use strict";

  // ---------- function compilation -----------------------------------
  const FN_CACHE = new Map();
  function compile(expr, vars) {
    vars = vars || ["x"];
    const key = vars.join(",") + "|" + expr;
    if (FN_CACHE.has(key)) return FN_CACHE.get(key);
    const norm = String(expr).replace(/\^/g, "**");
    const fn = new Function(...vars, "with (Math) { return (" + norm + "); }");
    FN_CACHE.set(key, fn);
    return fn;
  }
  const safe = (f, ...a) => { try { const v = f(...a); return typeof v === "number" ? v : NaN } catch (e) { return NaN } };

  // ---------- numeric helpers ----------------------------------------
  function niceStep(min, max) {
    const span = max - min;
    if (span <= 0) return 1;
    const raw = span / 8;
    const pow = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / pow;
    let step;
    if (norm < 1.5) step = 1;
    else if (norm < 3.5) step = 2;
    else if (norm < 7.5) step = 5;
    else step = 10;
    return step * pow;
  }

  function fmt(n) {
    if (n === 0) return "0";
    const abs = Math.abs(n);
    if (abs >= 1000 || abs < 0.01) return n.toPrecision(2);
    // round to remove float dust
    const r = Math.round(n * 1e6) / 1e6;
    return String(r);
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  // ---------- SVG primitive builders ---------------------------------
  function attrs(o) {
    let s = "";
    for (const k in o) {
      if (o[k] === undefined || o[k] === null || o[k] === "") continue;
      s += " " + k + '="' + String(o[k]).replace(/"/g, "&quot;") + '"';
    }
    return s;
  }
  function el(tag, a, inner) {
    return "<" + tag + attrs(a || {}) + (inner === undefined ? " />" : ">" + inner + "</" + tag + ">");
  }
  function escapeText(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // ---------- main render --------------------------------------------
  function render(spec) {
    if (spec.type === "3d") return render3d(spec);
    const W = spec.width || 520;
    const H = spec.height || 340;
    const padL = spec.padL ?? 56;
    const padR = spec.padR ?? 24;
    const padT = spec.padT ?? (spec.title ? 30 : 14);
    const padB = spec.padB ?? 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const [xMin, xMax] = spec.xRange;
    const [yMin, yMax] = spec.yRange;
    const X = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const Y = (y) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

    const out = [];

    // Plot background
    out.push(el("rect", {
      x: padL, y: padT, width: plotW, height: plotH,
      fill: "#fdfcf6", stroke: "none"
    }));

    // ---- gridlines + tick labels ----
    const xStep = spec.xStep || niceStep(xMin, xMax);
    const yStep = spec.yStep || niceStep(yMin, yMax);
    const eps = 1e-9;

    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax + eps; x += xStep) {
      const px = X(x);
      out.push(el("line", {
        x1: px, y1: padT, x2: px, y2: padT + plotH,
        stroke: "#ebe9df", "stroke-width": 1
      }));
      // hide the "0" label only if both 0 axes exist (it'd overlap origin)
      const isZero = Math.abs(x) < eps;
      if (!isZero || !(yMin <= 0 && yMax >= 0)) {
        out.push(el("text", {
          x: px, y: padT + plotH + 14,
          "font-size": 11, "text-anchor": "middle",
          fill: "#5b6477", "font-family": "Helvetica, Arial, sans-serif"
        }, escapeText(fmt(x))));
      }
    }
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax + eps; y += yStep) {
      const py = Y(y);
      out.push(el("line", {
        x1: padL, y1: py, x2: padL + plotW, y2: py,
        stroke: "#ebe9df", "stroke-width": 1
      }));
      const isZero = Math.abs(y) < eps;
      if (!isZero || !(xMin <= 0 && xMax >= 0)) {
        out.push(el("text", {
          x: padL - 6, y: py + 4,
          "font-size": 11, "text-anchor": "end",
          fill: "#5b6477", "font-family": "Helvetica, Arial, sans-serif"
        }, escapeText(fmt(y))));
      }
    }

    // ---- 0-axes (if visible) ----
    if (xMin <= 0 && xMax >= 0) {
      const x0 = X(0);
      out.push(el("line", {
        x1: x0, y1: padT, x2: x0, y2: padT + plotH,
        stroke: "#1f2430", "stroke-width": 1.4
      }));
    }
    if (yMin <= 0 && yMax >= 0) {
      const y0 = Y(0);
      out.push(el("line", {
        x1: padL, y1: y0, x2: padL + plotW, y2: y0,
        stroke: "#1f2430", "stroke-width": 1.4
      }));
    }

    // ---- frame ----
    out.push(el("rect", {
      x: padL, y: padT, width: plotW, height: plotH,
      fill: "none", stroke: "#c9c6b8", "stroke-width": 1
    }));

    // ---- shaded regions and Riemann rectangles, under everything else ----
    const clipY = y => clamp(y, yMin - 0.5 * (yMax - yMin), yMax + 0.5 * (yMax - yMin));
    for (const f of spec.fills || []) out.push(renderFill(f, X, Y, clipY, xMin, xMax, plotW));
    for (const r of spec.riemann || []) out.push(renderRiemann(r, X, Y, clipY));
    if (spec.field) out.push(renderField(spec.field, X, Y, xMin, xMax, yMin, yMax, plotW, plotH));

    // ---- helper lines (vertical/horizontal/segments) BEFORE curves ----
    for (const ln of spec.lines || []) {
      out.push(renderLine(ln, X, Y, padL, padT, plotW, plotH, xMin, xMax, yMin, yMax));
    }

    // ---- curves ----
    for (const curve of spec.curves || []) {
      out.push(renderCurve(curve, X, Y, xMin, xMax, yMin, yMax, plotW));
    }

    // ---- arrows ----
    for (const a of spec.arrows || []) {
      out.push(renderArrow(X(a.from[0]), Y(a.from[1]), X(a.to[0]), Y(a.to[1]), a.color || "#1f6fb2", a.width || 1.8, a.dash));
      if (a.label) out.push(el("text", { x: X(a.to[0]) + (a.labelDx ?? 6), y: Y(a.to[1]) + (a.labelDy ?? -6), "font-size": 12, "font-style": "italic", "font-weight": 600, fill: a.color || "#1f6fb2", "font-family": "'Times New Roman', Times, serif" }, escapeText(a.label)));
    }

    // ---- points ----
    for (const p of spec.points || []) {
      out.push(renderPoint(p, X, Y));
    }

    // ---- annotations ----
    for (const a of spec.annotations || []) {
      out.push(renderAnnotation(a, X, Y));
    }

    // ---- axis labels ----
    if (spec.xLabel) {
      out.push(el("text", {
        x: padL + plotW - 4, y: H - 22,
        "font-size": 13, "font-style": "italic",
        "text-anchor": "end",
        fill: "#1f2430", "font-family": "'Times New Roman', Times, serif"
      }, escapeText(spec.xLabel)));
    }
    if (spec.yLabel) {
      out.push(el("text", {
        x: padL + 4, y: padT + 4,
        "font-size": 13, "font-style": "italic",
        "text-anchor": "start",
        fill: "#1f2430", "font-family": "'Times New Roman', Times, serif"
      }, escapeText(spec.yLabel)));
    }

    // ---- title ----
    if (spec.title) {
      out.push(el("text", {
        x: W / 2, y: 18,
        "font-size": 13, "font-weight": 600,
        "text-anchor": "middle",
        fill: "#1f2430", "font-family": "Helvetica, Arial, sans-serif"
      }, escapeText(spec.title)));
    }

    // ---- caption beneath axis label ----
    if (spec.caption) {
      out.push(el("text", {
        x: W / 2, y: H - 4,
        "font-size": 11, "text-anchor": "middle",
        fill: "#5b6477", "font-family": "Helvetica, Arial, sans-serif",
        "font-style": "italic"
      }, escapeText(spec.caption)));
    }

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      W + " " + H + '" preserveAspectRatio="xMidYMid meet" ' +
      'role="img" aria-label="' + escapeText(spec.title || "plot") + '">' +
      out.join("") + "</svg>"
    );
  }

  // ---------- curve rendering ----------------------------------------
  function renderCurve(curve, X, Y, xMin, xMax, yMin, yMax, plotW) {
    const color = curve.color || "#24603a";
    const w = curve.width || 2;
    const dash = curve.dash || "";
    const samples = curve.samples || Math.max(200, Math.round(plotW || 400));

    if (curve.param || curve.polar) {
      const t = curve.t || [0, 2 * Math.PI];
      let fx, fy;
      if (curve.param) { const cx = compile(curve.param.x, ["t"]), cy = compile(curve.param.y, ["t"]); fx = u => safe(cx, u); fy = u => safe(cy, u) }
      else { const r = compile(curve.polar, ["t"]); fx = u => safe(r, u) * Math.cos(u); fy = u => safe(r, u) * Math.sin(u) }
      const n = curve.samples || 600, span = Math.max(xMax - xMin, yMax - yMin) * 4;
      let d = "", pen = false, last = null, prev = null;
      for (let i = 0; i <= n; i++) {
        const u = t[0] + (i / n) * (t[1] - t[0]), x = fx(u), y = fy(u);
        if (!isFinite(x) || !isFinite(y) || Math.abs(x) > span || Math.abs(y) > span) { pen = false; continue }
        d += (pen ? " L " : " M ") + X(x).toFixed(2) + " " + Y(y).toFixed(2); pen = true; prev = last; last = [x, y];
      }
      let s = el("path", { d, fill: "none", stroke: color, "stroke-width": w, "stroke-dasharray": dash, "stroke-linecap": "round", "stroke-linejoin": "round" });
      if (curve.arrow && last && prev) s += arrowHead(X(prev[0]), Y(prev[1]), X(last[0]), Y(last[1]), color);
      return s;
    }

    if (curve.fn) {
      const fn = compile(curve.fn);
      const dom = curve.domain || [xMin, xMax];
      const path = sampleFunctionPath(fn, dom[0], dom[1], samples, X, Y, yMin, yMax);
      if (curve.arrow) { const x1 = dom[1], x0 = dom[1] - (dom[1] - dom[0]) / samples, y1 = safe(fn, x1), y0 = safe(fn, x0); if (isFinite(y0) && isFinite(y1)) return el("path", { d: path, fill: "none", stroke: color, "stroke-width": w, "stroke-dasharray": dash, "stroke-linecap": "round", "stroke-linejoin": "round" }) + arrowHead(X(x0), Y(y0), X(x1), Y(y1), color) }
      return el("path", {
        d: path,
        fill: "none",
        stroke: color,
        "stroke-width": w,
        "stroke-dasharray": dash,
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      });
    }

    if (curve.piecewise) {
      let s = "";
      for (const p of curve.piecewise) {
        const fn = compile(p.fn);
        s += el("path", {
          d: sampleFunctionPath(fn, p.domain[0], p.domain[1], samples, X, Y, yMin, yMax),
          fill: "none",
          stroke: color,
          "stroke-width": w,
          "stroke-dasharray": dash,
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        });
        // automatic endpoint dots
        const eps = p.endpoints || ["closed", "closed"];
        const xL = p.domain[0], xR = p.domain[1];
        const yL = fn(xL), yR = fn(xR);
        if (isFinite(yL)) s += renderPoint({
          x: xL, y: yL, style: eps[0] === "open" ? "open" : "filled", color
        }, X, Y);
        if (isFinite(yR)) s += renderPoint({
          x: xR, y: yR, style: eps[1] === "open" ? "open" : "filled", color
        }, X, Y);
      }
      return s;
    }

    if (curve.step) {
      let s = "";
      for (const seg of curve.step) {
        const [x1, x2] = seg.x;
        const y = seg.y;
        s += el("line", {
          x1: X(x1), y1: Y(y), x2: X(x2), y2: Y(y),
          stroke: color, "stroke-width": w, "stroke-linecap": "butt"
        });
        const eps = seg.endpoints || ["open", "closed"];
        s += renderPoint({ x: x1, y, style: eps[0] === "open" ? "open" : "filled", color }, X, Y);
        s += renderPoint({ x: x2, y, style: eps[1] === "open" ? "open" : "filled", color }, X, Y);
      }
      return s;
    }

    if (curve.data) {
      const mode = curve.mode || "line";
      let s = "";
      const pts = curve.data.filter(p => isFinite(p[0]) && isFinite(p[1]));
      if (mode === "line" || mode === "both") {
        let d = "";
        for (let i = 0; i < pts.length; i++) {
          d += (i ? " L " : "M ") + X(pts[i][0]) + " " + Y(pts[i][1]);
        }
        s += el("path", {
          d, fill: "none", stroke: color, "stroke-width": w,
          "stroke-dasharray": dash, "stroke-linecap": "round", "stroke-linejoin": "round"
        });
      }
      if (mode === "scatter" || mode === "both") {
        for (const [x, y] of pts) {
          s += renderPoint({ x, y, style: curve.pointStyle || "filled", color, r: curve.r || 3 }, X, Y);
        }
      }
      return s;
    }

    return "";
  }

  function sampleFunctionPath(fn, x0, x1, samples, X, Y, yMin, yMax) {
    let d = "";
    let pen = false;
    let prevY = NaN;
    for (let i = 0; i <= samples; i++) {
      const x = x0 + (i / samples) * (x1 - x0);
      let y;
      try { y = fn(x); } catch { y = NaN; }
      if (!isFinite(y)) { pen = false; continue; }
      // clip vertical jumps caused by asymptotes
      if (pen && isFinite(prevY) && Math.abs(y - prevY) > 4 * (yMax - yMin)) {
        pen = false;
      }
      // soft clip to a band 50% beyond the visible range
      const yClipped = clamp(y, yMin - 0.5 * (yMax - yMin), yMax + 0.5 * (yMax - yMin));
      d += (pen ? " L " : " M ") + X(x).toFixed(2) + " " + Y(yClipped).toFixed(2);
      pen = true;
      prevY = y;
    }
    return d;
  }

  // ---------- shaded regions, Riemann sums, fields, arrows -------------
  function renderFill(f, X, Y, clipY, xMin, xMax, plotW) {
    const color = f.color || "#3a7bd5", op = f.opacity ?? 0.22;
    let pts = [];
    if (f.polygon) pts = f.polygon.map(([x, y]) => [X(x), Y(clipY(y))]);
    else if (f.fn) {
      const g = compile(f.fn), h = f.fn2 != null ? compile(String(f.fn2)) : () => 0, dom = f.domain || [xMin, xMax], n = Math.max(120, Math.round(plotW));
      const top = [], bot = [];
      for (let i = 0; i <= n; i++) {
        const x = dom[0] + (i / n) * (dom[1] - dom[0]), a = safe(g, x), b = safe(h, x);
        if (!isFinite(a) || !isFinite(b)) continue;
        top.push([X(x), Y(clipY(a))]); bot.push([X(x), Y(clipY(b))]);
      }
      pts = top.concat(bot.reverse());
    }
    if (pts.length < 3) return "";
    return el("path", { d: "M " + pts.map(p => p[0].toFixed(2) + " " + p[1].toFixed(2)).join(" L ") + " Z", fill: color, "fill-opacity": op, stroke: f.stroke || "none", "stroke-width": f.stroke ? 1 : "" });
  }
  function renderRiemann(r, X, Y, clipY) {
    const g = compile(r.fn), [a, b] = r.domain, n = r.n || 4, dx = (b - a) / n, rule = r.rule || "left";
    const color = r.color || "#3a7bd5";
    let s = "";
    for (let i = 0; i < n; i++) {
      const x0 = a + i * dx, xs = rule === "right" ? x0 + dx : rule === "mid" ? x0 + dx / 2 : x0, h = safe(g, xs);
      if (!isFinite(h)) continue;
      const yTop = Y(clipY(Math.max(h, 0))), yBot = Y(clipY(Math.min(h, 0)));
      s += el("rect", { x: X(x0), y: yTop, width: X(x0 + dx) - X(x0), height: Math.max(0, yBot - yTop), fill: color, "fill-opacity": r.opacity ?? 0.25, stroke: color, "stroke-width": 1 });
      if (r.showPoints) s += renderPoint({ x: xs, y: h, r: 2.6, color }, X, Y);
    }
    return s;
  }
  function renderField(f, X, Y, xMin, xMax, yMin, yMax, plotW, plotH) {
    const fx = compile(String(f.dx ?? "1"), ["x", "y"]), fy = compile(String(f.dy), ["x", "y"]);
    const [nx, ny] = f.grid || [15, 11], color = f.color || "#7a8597", mode = f.mode || "slope";
    const cw = plotW / nx, ch = plotH / ny, cells = [];
    let maxLen = 0;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const x = xMin + (i + 0.5) * (xMax - xMin) / nx, y = yMin + (j + 0.5) * (yMax - yMin) / ny;
      const u = safe(fx, x, y), v = safe(fy, x, y);
      if (!isFinite(u) || !isFinite(v)) continue;
      // screen direction: x scales by plotW/(xMax-xMin), y by plotH/(yMax-yMin), flipped
      const su = u * plotW / (xMax - xMin), sv = -v * plotH / (yMax - yMin), len = Math.hypot(su, sv);
      cells.push([X(x), Y(y), su, sv, len]); if (len > maxLen) maxLen = len;
    }
    const L = 0.42 * Math.min(cw, ch);
    let s = "";
    for (const [cx, cy, su, sv, len] of cells) {
      if (len === 0) { s += el("circle", { cx, cy, r: 1.2, fill: color }); continue }
      if (mode === "vector") { const k = 2 * L * (len / (maxLen || 1)) / len; s += renderArrow(cx - su * k / 2, cy - sv * k / 2, cx + su * k / 2, cy + sv * k / 2, color, 1.1, "", 5) }
      else { const k = L / len; s += el("line", { x1: cx - su * k, y1: cy - sv * k, x2: cx + su * k, y2: cy + sv * k, stroke: color, "stroke-width": 1.2, "stroke-linecap": "round" }) }
    }
    return s;
  }
  function arrowHead(x0, y0, x1, y1, color, size) {
    const a = Math.atan2(y1 - y0, x1 - x0), L = size || 9, w = 0.42;
    const p = [[x1, y1], [x1 - L * Math.cos(a - w), y1 - L * Math.sin(a - w)], [x1 - L * Math.cos(a + w), y1 - L * Math.sin(a + w)]];
    return el("path", { d: "M " + p.map(q => q[0].toFixed(2) + " " + q[1].toFixed(2)).join(" L ") + " Z", fill: color, stroke: color, "stroke-width": 1 });
  }
  function renderArrow(x0, y0, x1, y1, color, w, dash, head) {
    return el("line", { x1: x0, y1: y0, x2: x1, y2: y1, stroke: color, "stroke-width": w || 1.8, "stroke-dasharray": dash || "", "stroke-linecap": "round" }) + arrowHead(x0, y0, x1, y1, color, head);
  }

  // ---------- 3D (orthographic view, painter's algorithm) --------------
  function render3d(spec) {
    const W = spec.width || 480, H = spec.height || 380, box = spec.box || { x: [-2, 2], y: [-2, 2], z: [-2, 2] };
    const az = ((spec.view && spec.view.azimuth) ?? 55) * Math.PI / 180, el3 = ((spec.view && spec.view.elevation) ?? 22) * Math.PI / 180;
    const span = k => (box[k][1] - box[k][0]) || 1, S0 = Math.max(span("x"), span("y"), span("z"));
    // "cube" (default): each axis scaled to the same drawn length; "equal": one unit is the same length on every axis
    const sc = spec.aspect === "equal" ? { x: S0, y: S0, z: S0 } : { x: span("x"), y: span("y"), z: span("z") };
    const cx0 = (box.x[0] + box.x[1]) / 2, cy0 = (box.y[0] + box.y[1]) / 2, cz0 = (box.z[0] + box.z[1]) / 2;
    // normalised coordinates, then rotate about z (azimuth) and tilt (elevation); returns [screenX, screenY, depth]
    const raw = ([x, y, z]) => {
      const X0 = (x - cx0) / sc.x, Y0 = (y - cy0) / sc.y, Z0 = (z - cz0) / sc.z;
      // the viewer stands on the +yr side, above; screen right is −xr, so the figure is right-handed
      // (azimuth 55: x comes toward the viewer at the lower left, y runs to the right, z up, as in the textbook)
      const xr = X0 * Math.cos(az) - Y0 * Math.sin(az), yr = X0 * Math.sin(az) + Y0 * Math.cos(az);
      return [-xr, Z0 * Math.cos(el3) - yr * Math.sin(el3), yr * Math.cos(el3) + Z0 * Math.sin(el3)];
    };
    const top = spec.title ? 28 : 10, bottom = spec.caption ? 22 : 8;
    // fit the box's 8 corners into the frame
    const corners = []; for (const x of box.x) for (const y of box.y) for (const z of box.z) corners.push(raw([x, y, z]));
    const minX = Math.min(...corners.map(c => c[0])), maxX = Math.max(...corners.map(c => c[0])), minY = Math.min(...corners.map(c => c[1])), maxY = Math.max(...corners.map(c => c[1]));
    const k = Math.min((W - 40) / (maxX - minX), (H - top - bottom - 24) / (maxY - minY));
    const ox = W / 2 - k * (minX + maxX) / 2, oy = top + 12 + (H - top - bottom - 24) / 2 + k * (minY + maxY) / 2;
    const P = p => { const r = raw(p); return [ox + k * r[0], oy - k * r[1], r[2]] };
    const out = [], polys = [];
    const zc = v => clamp(v, box.z[0] - 0.02 * span("z"), box.z[1] + 0.02 * span("z"));
    const shade = (hex, t) => { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, m = c => Math.round(c * (0.55 + 0.45 * t) + 255 * 0.12 * (1 - t)); return "rgb(" + m(r) + "," + m(g) + "," + m(b) + ")" };
    const addMesh = (pt, U, V, n, color, op) => {
      const g = [];
      for (let i = 0; i <= n; i++) { g.push([]); for (let j = 0; j <= n; j++) { const p = pt(U[0] + (i / n) * (U[1] - U[0]), V[0] + (j / n) * (V[1] - V[0])); g[i].push(p && p.every(isFinite) ? p : null) } }
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const q = [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]];
        if (q.some(v => !v)) continue;
        // light from the viewer's upper left: shade by the face normal
        const a = q[1].map((v, m) => v - q[0][m]), b = q[3].map((v, m) => v - q[0][m]);
        const nn = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = Math.hypot(...nn) || 1;
        const t = Math.abs((nn[0] * 0.3 + nn[1] * -0.4 + nn[2] * 0.87) / len);
        const s2 = q.map(P);
        polys.push({ depth: s2.reduce((m, v) => m + v[2], 0) / 4, d: "M " + s2.map(v => v[0].toFixed(1) + " " + v[1].toFixed(1)).join(" L ") + " Z", fill: shade(color, t), op });
      }
    };
    for (const sf of spec.surfaces || []) { const f = compile(sf.fn, ["x", "y"]); addMesh((x, y) => [x, y, zc(safe(f, x, y))], sf.x || box.x, sf.y || box.y, sf.grid || 22, sf.color || "#5b8fd1", sf.opacity ?? 0.92) }
    for (const sf of spec.paramSurfaces || []) { const fx = compile(sf.x, ["u", "v"]), fy = compile(sf.y, ["u", "v"]), fz = compile(sf.z, ["u", "v"]); addMesh((u, v) => [safe(fx, u, v), safe(fy, u, v), safe(fz, u, v)], sf.u, sf.v, sf.grid || 22, sf.color || "#5b8fd1", sf.opacity ?? 0.92) }
    // axes (through the origin when it is inside the box, else along the box's near corner)
    const o = ["x", "y", "z"].map(a => clamp(0, box[a][0], box[a][1]));
    const lab = spec.axesLabels || ["x", "y", "z"], ax = [];
    ["x", "y", "z"].forEach((a, i) => { const p0 = o.slice(), p1 = o.slice(), pm = o.slice(); p0[i] = box[a][0]; pm[i] = box[a][1]; p1[i] = box[a][1] + 0.12 * span(a); ax.push([P(p0), P(p1), lab[i], P(pm)]) });
    polys.sort((a, b) => a.depth - b.depth);
    // axes under the surfaces; only their tips (past the box) are drawn again on top
    for (const [a, b] of ax) out.push(el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "#1f2430", "stroke-width": 1.2 }));
    for (const q of polys) out.push(el("path", { d: q.d, fill: q.fill, "fill-opacity": q.op, stroke: "#ffffff", "stroke-opacity": 0.35, "stroke-width": 0.5 }));
    for (const [a, b, l, m] of ax) { out.push(renderArrow(m[0], m[1], b[0], b[1], "#1f2430", 1.3, "", 7)); out.push(el("text", { x: b[0] + 6, y: b[1] + 4, "font-size": 13, "font-style": "italic", fill: "#1f2430", "font-family": "'Times New Roman', Times, serif" }, escapeText(l))) }
    for (const c of spec.curves3d || []) {
      const fx = compile(c.x, ["t"]), fy = compile(c.y, ["t"]), fz = compile(c.z, ["t"]), t = c.t || [0, 2 * Math.PI], n = c.samples || 400;
      let d = "", pen = false, last = null, prev = null;
      for (let i = 0; i <= n; i++) { const u = t[0] + (i / n) * (t[1] - t[0]), p = [safe(fx, u), safe(fy, u), safe(fz, u)]; if (!p.every(isFinite)) { pen = false; continue } const q = P(p); d += (pen ? " L " : " M ") + q[0].toFixed(1) + " " + q[1].toFixed(1); pen = true; prev = last; last = q }
      out.push(el("path", { d, fill: "none", stroke: c.color || "#24603a", "stroke-width": c.width || 2, "stroke-dasharray": c.dash || "", "stroke-linejoin": "round", "stroke-linecap": "round" }));
      if (c.arrow && prev) out.push(arrowHead(prev[0], prev[1], last[0], last[1], c.color || "#24603a"));
    }
    for (const v of spec.vectors3d || []) { const a = P(v.from), b = P(v.to), col = v.color || "#1f6fb2"; out.push(renderArrow(a[0], a[1], b[0], b[1], col, v.width || 2)); if (v.label) out.push(el("text", { x: b[0] + 6, y: b[1] - 6, "font-size": 12, "font-style": "italic", "font-weight": 600, fill: col, "font-family": "'Times New Roman', Times, serif" }, escapeText(v.label))) }
    for (const p of spec.points3d || []) { const q = P(p.at), col = p.color || "#1f2430"; out.push(el("circle", { cx: q[0], cy: q[1], r: p.r || 3.5, fill: p.style === "open" ? "#fdfcf6" : col, stroke: col, "stroke-width": 1.4 })); if (p.label) out.push(el("text", { x: q[0] + 7, y: q[1] - 7, "font-size": 11, "font-style": "italic", fill: "#1f2430", "font-family": "'Times New Roman', Times, serif" }, escapeText(p.label))) }
    if (spec.title) out.push(el("text", { x: W / 2, y: 18, "font-size": 13, "font-weight": 600, "text-anchor": "middle", fill: "#1f2430", "font-family": "Helvetica, Arial, sans-serif" }, escapeText(spec.title)));
    if (spec.caption) out.push(el("text", { x: W / 2, y: H - 6, "font-size": 11, "text-anchor": "middle", "font-style": "italic", fill: "#5b6477", "font-family": "Helvetica, Arial, sans-serif" }, escapeText(spec.caption)));
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + escapeText(spec.title || "3D figure") + '">' +
      el("rect", { x: 0, y: 0, width: W, height: H, fill: "#fdfcf6" }) + out.join("") + "</svg>";
  }

  // ---------- point ---------------------------------------------------
  function renderPoint(p, X, Y) {
    const r = p.r || 4;
    const cx = X(p.x), cy = Y(p.y);
    const color = p.color || "#1f2430";
    let s = "";
    if (p.style === "open") {
      s += el("circle", { cx, cy, r, fill: "#fdfcf6", stroke: color, "stroke-width": 1.6 });
    } else {
      s += el("circle", { cx, cy, r, fill: color, stroke: color, "stroke-width": 1 });
    }
    if (p.label) {
      const dx = p.labelDx ?? 7;
      const dy = p.labelDy ?? -7;
      const anchor = p.labelAnchor || (dx < 0 ? "end" : "start");
      s += el("text", {
        x: cx + dx, y: cy + dy,
        "font-size": 11, fill: "#1f2430",
        "font-family": "'Times New Roman', Times, serif",
        "font-style": "italic",
        "text-anchor": anchor
      }, escapeText(p.label));
    }
    return s;
  }

  // ---------- helper line --------------------------------------------
  function renderLine(ln, X, Y, padL, padT, plotW, plotH, xMin, xMax, yMin, yMax) {
    const color = ln.color || "#888";
    const w = ln.width || 1;
    const dash = ln.dash || "";
    if (ln.type === "vertical") {
      const px = X(ln.x);
      const y1 = ln.yRange ? Y(ln.yRange[1]) : padT;
      const y2 = ln.yRange ? Y(ln.yRange[0]) : padT + plotH;
      return el("line", {
        x1: px, y1, x2: px, y2,
        stroke: color, "stroke-width": w, "stroke-dasharray": dash
      });
    }
    if (ln.type === "horizontal") {
      const py = Y(ln.y);
      const x1 = ln.xRange ? X(ln.xRange[0]) : padL;
      const x2 = ln.xRange ? X(ln.xRange[1]) : padL + plotW;
      return el("line", {
        x1, y1: py, x2, y2: py,
        stroke: color, "stroke-width": w, "stroke-dasharray": dash
      });
    }
    if (ln.from && ln.to) {
      return el("line", {
        x1: X(ln.from[0]), y1: Y(ln.from[1]),
        x2: X(ln.to[0]),   y2: Y(ln.to[1]),
        stroke: color, "stroke-width": w, "stroke-dasharray": dash
      });
    }
    return "";
  }

  // ---------- annotation ---------------------------------------------
  function renderAnnotation(a, X, Y) {
    const color = a.color || "#1f2430";
    const size = a.size || 12;
    const anchor = a.anchor || "start";
    const family = a.family || "'Times New Roman', Times, serif";
    const style = a.italic === false ? "" : "italic";
    return el("text", {
      x: X(a.x), y: Y(a.y),
      "font-size": size,
      "text-anchor": anchor,
      "font-family": family,
      "font-style": style,
      fill: color
    }, escapeText(a.text));
  }

  return { render, compile };
})();
