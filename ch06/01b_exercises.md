# Section 6.1 — Exercises

*Covers pp. 420–421 of the book (PDF pp. 448–449). Full set: Exercises 1–53. Stewart groups them by task; I preserve his groupings and numbering exactly. Instruction lines and word problems are given in condensed form with all of their data and every question part.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Area of a shaded region (Exercises 1–4)

**1–4.** Find the area of the shaded region.

**1.** The region between the parabola $y = 5x - x^2$ (above) and the line $y = x$ (below); the two curves meet at the origin and at $(4, 4)$.

> **Figure for Exercise 1.** The downward parabola $y = 5x - x^2$ and the line $y = x$ through the origin; the shaded region lies between them from $(0, 0)$ to $(4, 4)$.

```plot
{ "title": "Exercise 1 — y = 5x − x² and y = x", "width": 420, "height": 320,
  "xRange": [-1, 6], "yRange": [-1.5, 7], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "5*x - x*x", "fn2": "x", "domain": [0, 4]}],
  "curves": [{"fn": "5*x - x*x", "domain": [-0.3, 5.3], "label": "y = 5x − x²"}, {"fn": "x", "color": "#1f6fb2", "label": "y = x"}],
  "points": [{"x": 4, "y": 4, "label": "(4, 4)"}] }
```

**2.** The region bounded above by $y = \sqrt{x + 2}$, below by $y = \dfrac{1}{x + 1}$, on the left by the $y$-axis and on the right by $x = 2$.

> **Figure for Exercise 2.** The increasing curve $y = \sqrt{x + 2}$ starts at $(-2, 0)$; the curve $y = 1/(x+1)$ has a vertical asymptote at $x = -1$ and decreases towards the $x$-axis. The shaded region lies between them for $0 \le x \le 2$, closed off by the vertical line $x = 2$.

```plot
{ "title": "Exercise 2 — y = √(x+2), y = 1/(x+1), x = 2", "width": 420, "height": 300,
  "xRange": [-2.2, 3], "yRange": [-0.5, 3], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "sqrt(x + 2)", "fn2": "1/(x + 1)", "domain": [0, 2]}],
  "curves": [{"fn": "sqrt(x + 2)", "domain": [-2, 3], "label": "y = √(x+2)"}, {"fn": "1/(x + 1)", "domain": [-0.6, 3], "color": "#1f6fb2", "label": "y = 1/(x+1)"}],
  "lines": [{"type": "vertical", "x": 2, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 2.35, "y": 1.2, "text": "x = 2"}] }
```

**3.** `[HINT]` The region bounded on the left by $x = y^2 - 2$, on the right by $x = e^y$, below by $y = -1$ and above by $y = 1$.

> **Figure for Exercise 3.** The sideways parabola $x = y^2 - 2$ (vertex $(-2, 0)$, opening right) and the curve $x = e^y$; the shaded region lies between them for $-1 \le y \le 1$, cut off by the horizontal lines $y = 1$ and $y = -1$.

```plot
{ "title": "Exercise 3 — x = y² − 2, x = eʸ, y = ±1", "width": 420, "height": 300,
  "xRange": [-2.5, 3], "yRange": [-1.8, 1.8], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0.368, -1.0], [0.407, -0.9], [0.449, -0.8], [0.497, -0.7], [0.549, -0.6], [0.607, -0.5], [0.67, -0.4], [0.741, -0.3], [0.819, -0.2], [0.905, -0.1], [1.0, 0.0], [1.105, 0.1], [1.221, 0.2], [1.35, 0.3], [1.492, 0.4], [1.649, 0.5], [1.822, 0.6], [2.014, 0.7], [2.226, 0.8], [2.46, 0.9], [2.718, 1.0], [-1.0, 1.0], [-1.19, 0.9], [-1.36, 0.8], [-1.51, 0.7], [-1.64, 0.6], [-1.75, 0.5], [-1.84, 0.4], [-1.91, 0.3], [-1.96, 0.2], [-1.99, 0.1], [-2.0, 0.0], [-1.99, -0.1], [-1.96, -0.2], [-1.91, -0.3], [-1.84, -0.4], [-1.75, -0.5], [-1.64, -0.6], [-1.51, -0.7], [-1.36, -0.8], [-1.19, -0.9], [-1.0, -1.0]]}],
  "curves": [{"param": {"x": "t*t - 2", "y": "t"}, "t": [-1.6, 1.6], "color": "#1f6fb2", "label": "x = y² − 2"},
             {"param": {"x": "exp(t)", "y": "t"}, "t": [-1.6, 1.05], "label": "x = eʸ"}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": -1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 2.5, "y": 1.25, "text": "y = 1"}, {"x": -0.3, "y": -1.3, "text": "y = −1"}] }
```

**4.** The region enclosed by $x = y^2 - 4y$ and $x = 2y - y^2$, which meet at the origin and at $(-3, 3)$.

> **Figure for Exercise 4.** Two sideways parabolas: $x = y^2 - 4y$ opens to the right (vertex $(-4, 2)$), $x = 2y - y^2$ opens to the left (vertex $(1, 1)$). They cross at $(0, 0)$ and $(-3, 3)$, enclosing the shaded region.

```plot
{ "title": "Exercise 4 — x = y² − 4y and x = 2y − y²", "width": 420, "height": 320,
  "xRange": [-5, 2], "yRange": [-1, 4.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0.0, 0.0], [0.277, 0.15], [0.51, 0.3], [0.698, 0.45], [0.84, 0.6], [0.938, 0.75], [0.99, 0.9], [0.998, 1.05], [0.96, 1.2], [0.877, 1.35], [0.75, 1.5], [0.578, 1.65], [0.36, 1.8], [0.098, 1.95], [-0.21, 2.1], [-0.562, 2.25], [-0.96, 2.4], [-1.402, 2.55], [-1.89, 2.7], [-2.423, 2.85], [-3.0, 3.0], [-3.277, 2.85], [-3.51, 2.7], [-3.697, 2.55], [-3.84, 2.4], [-3.938, 2.25], [-3.99, 2.1], [-3.998, 1.95], [-3.96, 1.8], [-3.877, 1.65], [-3.75, 1.5], [-3.578, 1.35], [-3.36, 1.2], [-3.098, 1.05], [-2.79, 0.9], [-2.438, 0.75], [-2.04, 0.6], [-1.598, 0.45], [-1.11, 0.3], [-0.578, 0.15], [0.0, 0.0]]}],
  "curves": [{"param": {"x": "t*t - 4*t", "y": "t"}, "t": [-0.25, 4.3], "label": "x = y² − 4y"},
             {"param": {"x": "2*t - t*t", "y": "t"}, "t": [-0.6, 3.4], "color": "#1f6fb2", "label": "x = 2y − y²"}],
  "points": [{"x": -3, "y": 3, "label": "(−3, 3)"}, {"x": 0, "y": 0}] }
```

---

## Sketch, choose dx or dy, and find the area (Exercises 5–28)

**5–28.** Sketch the region enclosed by the given curves. Decide whether to integrate with respect to $x$ or $y$. Draw a typical approximating rectangle and label its height and width. Then find the area of the region.

**5.** $y = x + 1,\quad y = 9 - x^2,\quad x = -1,\quad x = 2$

**6.** $y = \sin x,\quad y = e^x,\quad x = 0,\quad x = \pi/2$

**7.** $y = x,\quad y = x^2$

**8.** $y = x^2 - 2x,\quad y = x + 4$

**9.** `[HINT]` $y = 1/x,\quad y = 1/x^2,\quad x = 2$

**10.** $y = 1 + \sqrt{x},\quad y = (3 + x)/3$

**11.** $y = x^2,\quad y^2 = x$

**12.** $y = x^2,\quad y = 4x - x^2$

**13.** `[HINT]` $y = 12 - x^2,\quad y = x^2 - 6$

**14.** $y = \cos x,\quad y = 2 - \cos x,\quad 0 \le x \le 2\pi$

**15.** $y = \tan x,\quad y = 2\sin x,\quad -\pi/3 \le x \le \pi/3$

**16.** $y = x^3 - x,\quad y = 3x$

**17.** $y = \sqrt{x},\quad y = \tfrac12 x,\quad x = 9$

**18.** $y = 8 - x^2,\quad y = x^2,\quad x = -3,\quad x = 3$

**19.** $x = 2y^2,\quad x = 4 + y^2$

**20.** $4x + y^2 = 12,\quad x = y$

**21.** `[HINT]` $x = 1 - y^2,\quad x = y^2 - 1$

**22.** $y = \sin(\pi x/2),\quad y = x$

**23.** $y = \cos x,\quad y = \sin 2x,\quad x = 0,\quad x = \pi/2$

**24.** $y = \cos x,\quad y = 1 - \cos x,\quad 0 \le x \le \pi$

**25.** $y = x^2,\quad y = 2/(x^2 + 1)$

**26.** $y = |x|,\quad y = x^2 - 2$

**27.** $y = 1/x,\quad y = x,\quad y = \tfrac14 x,\quad x > 0$

**28.** $y = 3x^2,\quad y = 8x^2,\quad 4x + y = 4,\quad x \ge 0$

---

## Triangles by calculus (Exercises 29–30)

**29–30.** Use calculus to find the area of the triangle with the given vertices.

**29.** `[HINT]` $(0, 0),\quad (2, 1),\quad (-1, 6)$

**30.** $(0, 5),\quad (2, -2),\quad (5, 1)$

---

## Integrals read as areas (Exercises 31–32)

**31–32.** Evaluate the integral and interpret it as the area of a region. Sketch the region.

**31.** $\displaystyle\int_0^{\pi/2} |\sin x - \cos 2x|\,dx$

**32.** $\displaystyle\int_0^{4} \bigl|\sqrt{x + 2} - x\bigr|\,dx$

---

## Midpoint Rule estimates (Exercises 33–34)

**33–34.** Use the Midpoint Rule with $n = 4$ to approximate the area of the region bounded by the given curves.

**33.** $y = \sin^2(\pi x/4),\quad y = \cos^2(\pi x/4),\quad 0 \le x \le 1$

**34.** $y = \sqrt[3]{16 - x^3},\quad y = x,\quad x = 0$

---

## Intersections found graphically (Exercises 35–38)

**35–38.** `[GRAPH]` Use a graph to find approximate $x$-coordinates of the points of intersection of the given curves. Then find (approximately) the area of the region bounded by the curves.

**35.** `[GRAPH]` $y = x\sin(x^2),\quad y = x^4$

**36.** `[GRAPH]` $y = e^x,\quad y = 2 - x^2$

**37.** `[GRAPH]` $y = 3x^2 - 2x,\quad y = x^3 - 3x + 4$

**38.** `[GRAPH]` $y = x\cos x,\quad y = x^{10}$

---

## Further problems (Exercises 39–53)

**39.** `[CAS]` Use a computer algebra system to find the exact area enclosed by the curves $y = x^5 - 6x^3 + 4x$ and $y = x$.

**40.** Sketch the region in the $xy$-plane defined by the inequalities $x - 2y^2 \ge 0$, $1 - x - |y| \ge 0$ and find its area.

**41.** Two racing cars, driven by Chris and Kelly, start a race side by side. The table gives each car's velocity (mi/h) over the first ten seconds. Use the Midpoint Rule to estimate how much farther Kelly travels than Chris in the first ten seconds.

**Table for Exercise 41 — Velocities (mi/h)**

| $t$ (s) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $v_C$ | 0 | 20 | 32 | 46 | 54 | 62 | 69 | 75 | 81 | 86 | 90 |
| $v_K$ | 0 | 22 | 37 | 52 | 61 | 71 | 80 | 86 | 93 | 98 | 102 |

**42.** The widths (in meters) of a kidney-shaped swimming pool were measured at 2-meter intervals, as shown in the figure. Use the Midpoint Rule to estimate the area of the pool.

> **Figure for Exercise 42 — Kidney-shaped pool.** An irregular, kidney-shaped outline. Vertical double-headed arrows mark the width at seven equally spaced stations 2 m apart; from left to right the widths are $6.2,\ 7.2,\ 6.8,\ 5.6,\ 5.0,\ 4.8,\ 4.8$ m. The pool's two ends (2 m beyond the first and last arrows) have width $0$, so the pool is 16 m long. Below, the widths are plotted against distance along the pool.

```plot
{ "title": "Exercise 42 — pool width w (m) at 2 m stations", "width": 460, "height": 260,
  "xRange": [0, 16.5], "yRange": [0, 8], "xStep": 2, "yStep": 2, "xLabel": "distance (m)", "yLabel": "width (m)",
  "fills": [{"polygon": [[0,0],[2,6.2],[4,7.2],[6,6.8],[8,5.6],[10,5.0],[12,4.8],[14,4.8],[16,0]]}],
  "curves": [{"data": [[0,0],[2,6.2],[4,7.2],[6,6.8],[8,5.6],[10,5.0],[12,4.8],[14,4.8],[16,0]], "mode": "line"}],
  "points": [{"x": 2, "y": 6.2, "label": "6.2"}, {"x": 4, "y": 7.2, "label": "7.2"}, {"x": 6, "y": 6.8, "label": "6.8"}, {"x": 8, "y": 5.6, "label": "5.6"}, {"x": 10, "y": 5.0, "label": "5.0"}, {"x": 12, "y": 4.8, "label": "4.8"}, {"x": 14, "y": 4.8, "label": "4.8"}] }
```

**43.** A cross-section of an airplane wing is shown. The wing's height (cm), measured at 20-centimeter intervals, is $5.8,\ 20.3,\ 26.7,\ 29.0,\ 27.6,\ 27.3,\ 23.8,\ 20.5,\ 15.1,\ 8.7,\ 2.8$. Use the Midpoint Rule to estimate the area of the wing's cross-section.

> **Figure for Exercise 43 — Wing cross-section.** A streamlined airfoil, thick and rounded at the left (leading) edge and tapering to a thin trailing edge on the right; a dimension line beneath it reads 200 cm. Below, the eleven measured heights are plotted at $x = 0, 20, \dots, 200$ cm.

```plot
{ "title": "Exercise 43 — wing height (cm) every 20 cm", "width": 460, "height": 240,
  "xRange": [0, 205], "yRange": [0, 35], "xStep": 20, "yStep": 10, "xLabel": "x (cm)", "yLabel": "height (cm)",
  "fills": [{"polygon": [[0,0],[0,5.8],[20,20.3],[40,26.7],[60,29.0],[80,27.6],[100,27.3],[120,23.8],[140,20.5],[160,15.1],[180,8.7],[200,2.8],[200,0]]}],
  "curves": [{"data": [[0,5.8],[20,20.3],[40,26.7],[60,29.0],[80,27.6],[100,27.3],[120,23.8],[140,20.5],[160,15.1],[180,8.7],[200,2.8]], "mode": "line"}] }
```

**44.** A population's birth rate is $b(t) = 2200e^{0.024t}$ people per year and its death rate is $d(t) = 1460e^{0.018t}$ people per year. Find the area between these curves for $0 \le t \le 10$. What does this area represent?

**45.** `[HINT]` Two cars, A and B, start side by side and accelerate from rest. The figure shows the graphs of their velocity functions.
(a) Which car is ahead after one minute? Explain.
(b) What is the meaning of the area of the shaded region?
(c) Which car is ahead after two minutes? Explain.
(d) Estimate the time at which the cars are again side by side.

> **Figure for Exercise 45.** Velocity $v$ against $t$ in minutes ($0$ to about $2.5$) on a square grid with no numerical scale on the $v$-axis. Curve A rises quickly from the origin and is concave down; curve B starts flat, is S-shaped, and crosses A at $t = 1$ min, after which B stays above A. The region between the curves for $0 \le t \le 1$ (A on top) is shaded. The curves below are qualitative stand-ins with the same features.

```plot
{ "title": "Exercise 45 — velocities of A and B (shape only)", "width": 460, "height": 300,
  "xRange": [0, 2.6], "yRange": [0, 7], "xStep": 0.5, "yStep": 1, "xLabel": "t (min)", "yLabel": "v",
  "fills": [{"fn": "4*(1 - exp(-1.8*x)) + 0.6*x", "fn2": "6*x*x/(x*x + 0.5)", "domain": [0, 1]}],
  "curves": [{"fn": "4*(1 - exp(-1.8*x)) + 0.6*x", "label": "A"}, {"fn": "6*x*x/(x*x + 0.5)", "color": "#1f6fb2", "label": "B"}] }
```

**46.** The figure shows the graphs of a manufacturer's marginal revenue function $R'$ and marginal cost function $C'$. (Recall from Section 4.7 that $R(x)$ and $C(x)$ are the revenue and the cost when $x$ units are produced; take $R$ and $C$ in thousands of dollars.) What is the meaning of the area of the shaded region? Use the Midpoint Rule to estimate the value of this quantity.

> **Figure for Exercise 46.** Axes $x$ ($0$ to beyond $100$, ticks at $50$ and $100$) and $y$ ($0$ to about $3.5$, ticks $1, 2, 3$). $R'(x)$ is a decreasing straight line starting above $3$; $C'(x)$ is a U-shaped curve, near $1$ at $x = 0$, dipping a little below $1$ around $x \approx 40$–$50$ and rising after. The region between them from $x = 50$ to the point where they cross (just past $x = 100$) is shaded. The plot below approximates the book's curves; read the values for the Midpoint Rule from the book's figure.

```plot
{ "title": "Exercise 46 — R′(x) and C′(x) (approximate)", "width": 460, "height": 280,
  "xRange": [0, 130], "yRange": [0, 3.8], "xStep": 25, "yStep": 1,
  "fills": [{"fn": "3.3 - 0.019*x", "fn2": "0.85 + 0.00016*(x-45)^2", "domain": [50, 103]}],
  "curves": [{"fn": "3.3 - 0.019*x", "label": "R′(x)"}, {"fn": "0.85 + 0.00016*(x-45)^2", "color": "#1f6fb2", "label": "C′(x)"}] }
```

**47.** `[GRAPH]` The curve $y^2 = x^2(x + 3)$ is called **Tschirnhausen's cubic**. If you graph it you will see that part of the curve forms a loop. Find the area enclosed by the loop.

**48.** Find the area of the region bounded by the parabola $y = x^2$, the tangent line to this parabola at $(1, 1)$, and the $x$-axis.

**49.** Find the number $b$ such that the line $y = b$ divides the region bounded by $y = x^2$ and $y = 4$ into two regions of equal area.

**50.** (a) Find the number $a$ such that the line $x = a$ bisects the area under the curve $y = 1/x^2$, $1 \le x \le 4$.
(b) Find the number $b$ such that the line $y = b$ bisects the area in part (a).

**51.** `[HINT]` Find the values of $c$ such that the area of the region bounded by the parabolas $y = x^2 - c^2$ and $y = c^2 - x^2$ is $576$.

**52.** Suppose $0 < c < \pi/2$. For what value of $c$ is the area of the region enclosed by $y = \cos x$, $y = \cos(x - c)$ and $x = 0$ equal to the area of the region enclosed by $y = \cos(x - c)$, $x = \pi$ and $y = 0$?

**53.** `[HINT]` For what values of $m$ do the line $y = mx$ and the curve $y = x/(x^2 + 1)$ enclose a region? Find the area of the region.

---

## Study guide

**Must-do list.**

- **5, 8, 12, 13** — the basic loop: solve for intersections, decide which curve is on top, integrate top minus bottom. Do these until the set-up is automatic.
- **11, 19, 20, 21** — regions that are far easier in $y$. Exercise 20 in particular is Example 6 in disguise: try it in $x$ first if you want to feel why the $dy$ version wins.
- **14, 23, 26, 31** — curves that cross inside the interval; you must split at the crossing points (formula (3)). Exercise 26 also rewards symmetry.
- **27, 28, 29** — boundaries made of three or more pieces; one of the two variables needs a split, the other may not. Deciding which is the real skill.
- **36 or 37** — graphical intersections in the style of Example 3.
- **41, 44, 46** — "area between rate curves = gap between totals", the most transferable idea in the section (distance between cars, net population growth, total profit from extra production).
- **45** — purely conceptual, and excellent for checking you understand what the area between velocity curves means; part (d) is about when the accumulated gap returns to zero, not when the curves cross.
- **49, 51, 53** — parameter problems: set up the area as a function of the unknown and solve an equation. Exam favourites.

**Common slips.** Forgetting to convert units (Exercise 41: mi/h times seconds is not feet); integrating $f - g$ across a crossing point and letting pieces cancel; mixing $x$ and $y$ in a $dy$ integral; reading intersection points off a sketch instead of solving for them.

---

*End of Section 6.1. The next unit begins Section 6.2, Volumes.*
