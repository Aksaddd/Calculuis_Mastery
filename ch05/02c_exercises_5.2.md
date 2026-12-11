# Section 5.2 — Exercises

*Covers pp. 376–378 of the book (PDF pp. 404–406). Full set: Exercises 1–71. Stewart groups them by technique; I preserve his groupings and numbering exactly. Instructions are given in condensed form; the mathematics of each problem is complete.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Riemann sums by hand (Exercises 1–8)

**1.** For $f(x) = 3 - \tfrac12 x$, $2 \le x \le 14$, evaluate the Riemann sum with six subintervals and left-endpoint sample points. Draw a diagram and explain what the sum represents.

**2.** For $f(x) = x^2 - 2x$, $0 \le x \le 3$, evaluate the Riemann sum with $n = 6$ and right endpoints. What does it represent? Illustrate with a diagram.

**3.** For $f(x) = e^x - 2$, $0 \le x \le 2$, find the Riemann sum with $n = 4$ and midpoints, correct to six decimal places. What does it represent? Illustrate.

**4.** (a) For $f(x) = \sin x$, $0 \le x \le 3\pi/2$, find the Riemann sum with six terms and right endpoints (six decimal places), and explain with a sketch what it represents.
(b) Repeat with midpoints.

**5.** `[HINT]` From the given graph of $f$, estimate $\int_0^8 f(x)\,dx$ with four subintervals using (a) right endpoints, (b) left endpoints, (c) midpoints.

> **Figure — Exercise 5.** A graph of $y = f(x)$ on $[0, 8]$ drawn on a unit grid, with the $y$-axis marked at 1. The curve wanders above and below the $x$-axis: it starts at $(0, 2)$, peaks at $(1, 3)$, dips sharply to $(2, 1)$, rises through $(3, 2)$ and $(4, 2)$, falls through $(5, 1)$ to a minimum at $(6, -2)$, and climbs through $(7, -1)$ to $(8, 1)$. The four subintervals have width 2.

```plot
{ "title": "Exercise 5 — y = f(x)", "width": 420, "height": 320,
  "xRange": [-0.5, 8.5], "yRange": [-3, 4], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0,2],[1,3],[2,1],[3,2],[4,2],[5,1],[6,-2],[7,-1],[8,1]], "mode": "line", "width": 2, "label": "f"}] }
```

**6.** From the given graph of $g$, estimate $\int_{-3}^{3} g(x)\,dx$ with six subintervals using (a) right endpoints, (b) left endpoints, (c) midpoints.

> **Figure — Exercise 6.** A graph of $y = g(x)$ on $[-3, 3]$ on a unit grid (the $y$-axis marked at 1). The grid is drawn every $\tfrac12$ unit. The curve comes down from $(-3, 2)$ through $(-2, 1)$, crosses the $x$-axis at $x = -1.5$, passes $(-1, -0.5)$ and $(0, -1.5)$, reaches its minimum $-1.75$ at $x = 0.5$, and climbs back through $(1, -1.5)$, $(2, -0.5)$ and $(2.5, 0.5)$ to $(3, 2.5)$. Each of the six subintervals has width 1.

```plot
{ "title": "Exercise 6 — y = g(x)", "width": 440, "height": 320,
  "xRange": [-3.5, 3.5], "yRange": [-2, 2.5], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"data": [[-3,2],[-2.5,1.6],[-2,1],[-1.5,0],[-1,-0.5],[-0.5,-1],[0,-1.5],[0.5,-1.75],[1,-1.5],[1.5,-1],[2,-0.5],[2.5,0.5],[3,2.5]], "mode": "line", "width": 2, "label": "g"}] }
```

**7.** A table of values of an *increasing* function $f$ is given. Use it to find lower and upper estimates for $\int_0^{25} f(x)\,dx$.

| $x$ | 0 | 5 | 10 | 15 | 20 | 25 |
|---|---|---|---|---|---|---|
| $f(x)$ | $-42$ | $-37$ | $-25$ | $-6$ | 15 | 36 |

**8.** Experimental values of a function are tabulated. Estimate $\int_3^9 f(x)\,dx$ with three equal subintervals using (a) right endpoints, (b) left endpoints, (c) midpoints. If $f$ is known to be increasing, can you tell whether your estimates are too small or too large?

| $x$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| $f(x)$ | $-3.4$ | $-2.1$ | $-0.6$ | 0.3 | 0.9 | 1.4 | 1.8 |

---

## The Midpoint Rule (Exercises 9–16)

**9–12.** Approximate the integral by the Midpoint Rule with the given $n$; round to four decimal places.

**9.** `[HINT]` $\displaystyle\int_2^{10} \sqrt{x^3 + 1}\,dx$, $n = 4$

**10.** $\displaystyle\int_0^{\pi/2} \cos^4 x\,dx$, $n = 4$

**11.** $\displaystyle\int_0^1 \sin(x^2)\,dx$, $n = 5$

**12.** $\displaystyle\int_1^5 x^2 e^{-x}\,dx$, $n = 4$

**13.** `[CAS]` If your CAS computes midpoint approximations and draws the rectangles (in Maple: `middlesum` and `middlebox`), check your answer to Exercise 11 and illustrate it with a graph. Then repeat with $n = 10$ and $n = 20$.

**14.** With a programmable calculator or computer (as in Exercise 7 of Section 5.1), compute the left and right Riemann sums for $f(x) = \sin(x^2)$ on $[0, 1]$ with $n = 100$. Explain why they show that
$$0.306 < \int_0^1 \sin(x^2)\,dx < 0.315.$$
Conclude that the $n = 5$ Midpoint Rule value in Exercise 11 is correct to two decimal places.

**15.** Tabulate right Riemann sums $R_n$ for $\int_0^{\pi} \sin x\,dx$ with $n = 5, 10, 50, 100$. What value do they seem to approach?

**16.** Tabulate left and right sums $L_n$ and $R_n$ for $\int_0^2 e^{-x^2}\,dx$ with $n = 5, 10, 50, 100$. Between which two numbers must the integral lie? Can you say something similar about $\int_{-1}^{2} e^{-x^2}\,dx$? Explain.

---

## Limits of sums as integrals (Exercises 17–20)

**17–20.** Write the limit as a definite integral on the given interval.

**17.** $\displaystyle\lim_{n \to \infty} \sum_{i=1}^{n} x_i \ln(1 + x_i^2)\,\Delta x$, $[2, 6]$

**18.** $\displaystyle\lim_{n \to \infty} \sum_{i=1}^{n} \frac{\cos x_i}{x_i}\,\Delta x$, $[\pi, 2\pi]$

**19.** `[HINT]` $\displaystyle\lim_{n \to \infty} \sum_{i=1}^{n} \sqrt{2x_i^* + (x_i^*)^2}\,\Delta x$, $[1, 8]$

**20.** $\displaystyle\lim_{n \to \infty} \sum_{i=1}^{n} \big[4 - 3(x_i^*)^2 + 6(x_i^*)^5\big]\,\Delta x$, $[0, 2]$

---

## Evaluating integrals from the definition (Exercises 21–32)

**21–25.** Evaluate the integral using the right-endpoint form of the definition in Theorem 4.

**21.** $\displaystyle\int_{-1}^{5} (1 + 3x)\,dx$

**22.** $\displaystyle\int_1^4 (x^2 + 2x - 5)\,dx$

**23.** `[HINT]` $\displaystyle\int_0^2 (2 - x^2)\,dx$

**24.** $\displaystyle\int_0^5 (1 + 2x^3)\,dx$

**25.** $\displaystyle\int_1^2 x^3\,dx$

**26.** (a) Approximate $\int_0^4 (x^2 - 3x)\,dx$ by a right-endpoint Riemann sum with $n = 8$.
(b) Illustrate part (a) with a diagram like Figure 3.
(c) Evaluate $\int_0^4 (x^2 - 3x)\,dx$ using Theorem 4.
(d) Interpret the integral in (c) as a difference of areas and illustrate with a diagram like Figure 4.

> **Diagram for Exercise 26(b) — $R_8$ for $y = x^2 - 3x$ on $[0, 4]$.** Eight right-endpoint rectangles of width $\tfrac12$; the curve is below the axis on $(0, 3)$ and above it on $(3, 4)$.

```plot
{ "title": "Exercise 26 — R₈ for y = x² − 3x", "width": 440, "height": 300,
  "xRange": [-0.3, 4.3], "yRange": [-3, 4.5], "xStep": 1, "yStep": 1,
  "riemann": [{"fn": "x*x - 3*x", "domain": [0, 4], "n": 8, "rule": "right"}],
  "curves": [{"fn": "x*x - 3*x", "label": "y = x² − 3x"}] }
```

**27.** Prove that $\displaystyle\int_a^b x\,dx = \frac{b^2 - a^2}{2}$.

**28.** Prove that $\displaystyle\int_a^b x^2\,dx = \frac{b^3 - a^3}{3}$.

**29–30.** Write the integral as a limit of Riemann sums; do not evaluate the limit.

**29.** $\displaystyle\int_2^6 \frac{x}{1 + x^5}\,dx$

**30.** $\displaystyle\int_1^{10} (x - 4\ln x)\,dx$

**31–32.** `[CAS]` Write the integral as a limit of sums, then evaluate it with a computer algebra system doing both the sum and the limit.

**31.** $\displaystyle\int_0^{\pi} \sin 5x\,dx$

**32.** $\displaystyle\int_2^{10} x^6\,dx$

---

## Integrals as areas (Exercises 33–40)

**33.** `[HINT]` Using the given graph of $f$, evaluate each integral by interpreting it in terms of areas.
(a) $\displaystyle\int_0^2 f(x)\,dx$ (b) $\displaystyle\int_0^5 f(x)\,dx$ (c) $\displaystyle\int_5^7 f(x)\,dx$ (d) $\displaystyle\int_0^9 f(x)\,dx$

> **Figure — Exercise 33.** A graph of $y = f(x)$ for $0 \le x \le 9$ on a grid, with the $x$-axis marked at 2, 4, 6, 8 and the $y$-axis at 2. The graph is made of straight segments joining $(0, 1)$, $(2, 3)$, $(3, 3)$, $(7, -3)$ and $(9, -2)$: it climbs to height 3, stays there from $x = 2$ to $x = 3$, descends through the $x$-axis at $x = 5$ to $(7, -3)$, and rises again to $(9, -2)$.

```plot
{ "title": "Exercise 33 — y = f(x)", "width": 440, "height": 320,
  "xRange": [-1, 10], "yRange": [-4, 4], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0,1],[2,3],[3,3],[7,-3],[9,-2]], "mode": "line", "width": 2, "label": "y = f(x)"}],
  "points": [{"x": 0, "y": 1}, {"x": 2, "y": 3}, {"x": 3, "y": 3}, {"x": 5, "y": 0}, {"x": 7, "y": -3}, {"x": 9, "y": -2}] }
```

**34.** The graph of $g$ consists of two line segments and a semicircle. Use it to evaluate
(a) $\displaystyle\int_0^2 g(x)\,dx$ (b) $\displaystyle\int_2^6 g(x)\,dx$ (c) $\displaystyle\int_0^7 g(x)\,dx$

> **Figure — Exercise 34.** The $y$-axis is marked at 2 and 4, the $x$-axis at 4 and 7. A line segment descends from the upper left to the $x$-axis at $x = 2$; a semicircle of radius 2 hangs below the axis from $x = 2$ to $x = 6$; a second segment rises from $(6, 0)$ to the right end at $x = 7$. The segments run from $(0, 4)$ to $(2, 0)$ and from $(6, 0)$ to $(7, 1)$, and the semicircle bottoms out at $(4, -2)$; these endpoints are checked against the book's figure.

```plot
{ "title": "Exercise 34 — y = g(x)", "width": 440, "height": 320,
  "xRange": [-0.5, 7.5], "yRange": [-2.5, 4.5], "xStep": 1, "yStep": 1,
  "curves": [{"piecewise": [
      {"fn": "4 - 2*x", "domain": [0, 2], "endpoints": ["closed", "closed"]},
      {"fn": "-sqrt(max(0, 4 - (x - 4)*(x - 4)))", "domain": [2, 6]},
      {"fn": "x - 6", "domain": [6, 7], "endpoints": ["closed", "closed"]}], "label": "y = g(x)"}] }
```

**35–40.** Evaluate the integral by interpreting it as an area (or net area).

**35.** $\displaystyle\int_0^3 \big(\tfrac12 x - 1\big)\,dx$

**36.** $\displaystyle\int_{-2}^{2} \sqrt{4 - x^2}\,dx$

**37.** `[HINT]` $\displaystyle\int_{-3}^{0} \big(1 + \sqrt{9 - x^2}\big)\,dx$

**38.** $\displaystyle\int_{-1}^{3} (3 - 2x)\,dx$

**39.** $\displaystyle\int_{-1}^{2} |x|\,dx$

**40.** $\displaystyle\int_0^{10} |x - 5|\,dx$

> **Figure — Exercise 37 (for orientation).** The integrand is a quarter-circle of radius 3 (left half, upper part) lifted by 1: the region splits into a $3 \times 1$ rectangle plus a quarter-disc.

```plot
{ "title": "Exercise 37 — y = 1 + √(9 − x²) on [−3, 0]", "width": 380, "height": 320,
  "xRange": [-3.5, 0.5], "yRange": [0, 4.5], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "1 + sqrt(max(0, 9 - x*x))", "domain": [-3, 0]}],
  "curves": [{"fn": "1 + sqrt(max(0, 9 - x*x))", "domain": [-3, 0.5], "label": "y = 1 + √(9 − x²)"}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}] }
```

---

## Using the properties of integrals (Exercises 41–54)

**41.** Evaluate $\displaystyle\int_{\pi}^{\pi} \sin^2 x \cos^4 x\,dx$.

**42.** Given that $\displaystyle\int_0^1 3x\sqrt{x^2 + 4}\,dx = 5\sqrt5 - 8$, what is $\displaystyle\int_1^0 3u\sqrt{u^2 + 4}\,du$?

**43.** Section 5.1, Example 2 showed $\int_0^1 x^2\,dx = \tfrac13$. Use this and the properties of integrals to evaluate $\int_0^1 (5 - 6x^2)\,dx$.

**44.** Use the properties of integrals and Example 3 to evaluate $\int_1^3 (2e^x - 1)\,dx$.

**45.** Use Example 3 to evaluate $\int_1^3 e^{x+2}\,dx$.

**46.** Using Exercise 27, the fact that $\int_0^{\pi/2} \cos x\,dx = 1$ (Exercise 25 in Section 5.1), and the properties of integrals, evaluate $\int_0^{\pi/2} (2\cos x - 5x)\,dx$.

**47.** `[HINT]` Write as a single integral $\int_a^b f(x)\,dx$:
$$\int_{-2}^{2} f(x)\,dx + \int_2^5 f(x)\,dx - \int_{-2}^{-1} f(x)\,dx$$

**48.** If $\int_1^5 f(x)\,dx = 12$ and $\int_4^5 f(x)\,dx = 3.6$, find $\int_1^4 f(x)\,dx$.

**49.** `[HINT]` If $\int_0^9 f(x)\,dx = 37$ and $\int_0^9 g(x)\,dx = 16$, find $\int_0^9 [2f(x) + 3g(x)]\,dx$.

**50.** Find $\int_0^5 f(x)\,dx$ if
$$f(x) = \begin{cases} 3 & \text{for } x < 3 \\ x & \text{for } x \ge 3 \end{cases}$$

**51.** Suppose $f$ has absolute minimum value $m$ and absolute maximum value $M$. Between which two values must $\int_0^2 f(x)\,dx$ lie? Which property of integrals justifies this?

**52–54.** Verify the inequality using properties of integrals, without evaluating the integrals.

**52.** $\displaystyle\int_0^1 \sqrt{1 + x^2}\,dx \le \int_0^1 \sqrt{1 + x}\,dx$

**53.** `[HINT]` $\displaystyle 2 \le \int_{-1}^{1} \sqrt{1 + x^2}\,dx \le 2\sqrt2$

**54.** $\displaystyle\frac{\sqrt2\,\pi}{24} \le \int_{\pi/6}^{\pi/4} \cos x\,dx \le \frac{\sqrt3\,\pi}{24}$

---

## Estimating with Property 8 (Exercises 55–62)

**55–60.** Estimate the integral with Property 8.

**55.** $\displaystyle\int_1^4 \sqrt{x}\,dx$

**56.** $\displaystyle\int_0^2 \frac{1}{1 + x^2}\,dx$

**57.** $\displaystyle\int_{\pi/4}^{\pi/3} \tan x\,dx$

**58.** $\displaystyle\int_0^2 (x^3 - 3x + 3)\,dx$

**59.** $\displaystyle\int_0^2 x e^{-x}\,dx$

**60.** $\displaystyle\int_{\pi}^{2\pi} (x - 2\sin x)\,dx$

**61–62.** Prove the inequality using properties of integrals together with Exercises 27 and 28.

**61.** $\displaystyle\int_1^3 \sqrt{x^4 + 1}\,dx \ge \frac{26}{3}$

**62.** $\displaystyle\int_0^{\pi/2} x\sin x\,dx \le \frac{\pi^2}{8}$

---

## Proofs and theory (Exercises 63–71)

**63.** Prove Property 3 of integrals.

**64.** Prove Property 6 of integrals.

**65.** For $f$ continuous on $[a, b]$, show that
$$\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx.$$
[Hint: $-|f(x)| \le f(x) \le |f(x)|$.]

**66.** Use Exercise 65 to show that
$$\left|\int_0^{2\pi} f(x)\sin 2x\,dx\right| \le \int_0^{2\pi} |f(x)|\,dx.$$

**67.** Let $f(x) = 0$ for rational $x$ and $f(x) = 1$ for irrational $x$. Show that $f$ is not integrable on $[0, 1]$.

**68.** Let $f(0) = 0$ and $f(x) = 1/x$ for $0 < x \le 1$. Show that $f$ is not integrable on $[0, 1]$. [Hint: show the first term of the Riemann sum, $f(x_1^*)\,\Delta x$, can be made as large as you like.]

**69–70.** Write the limit as a definite integral.

**69.** $\displaystyle\lim_{n \to \infty} \sum_{i=1}^{n} \frac{i^4}{n^5}$ [Hint: consider $f(x) = x^4$.]

**70.** $\displaystyle\lim_{n \to \infty} \frac1n \sum_{i=1}^{n} \frac{1}{1 + (i/n)^2}$

**71.** Find $\displaystyle\int_1^2 x^{-2}\,dx$. Hint: take $x_i^*$ to be the geometric mean of $x_{i-1}$ and $x_i$, that is $x_i^* = \sqrt{x_{i-1}x_i}$, and use
$$\frac{1}{m(m+1)} = \frac1m - \frac{1}{m+1}.$$

---

## Study guide

**Must-do list.**

- **2 and 26** — the full Riemann-sum workflow on a sign-changing function: compute, draw, and read the answer as net area. 26(c) is the template for every Theorem 4 computation.
- **21–25** — evaluation from the definition. Do at least 23 and 25: they force you to use $\sum i^2$ and $\sum i^3$ and to manage the powers of $n$ cleanly, as in Example 2.
- **17–20 and 69–70** — recognising a limit of sums as an integral, the skill Chapter 6 depends on. In 69–70 you must also *find* $\Delta x$ and the interval hidden in the expression.
- **33–40** — geometry. They are quick, and they build the instinct of picturing an integral before computing it.
- **47–50** — the algebra of Properties 1–5. Exercise 42 is the reversing-limits rule in disguise; 41 is a trick question about $\int_a^a$.
- **53, 55–60** — Property 8 bounds: find the max and min of the integrand on the interval (endpoints or critical points), then multiply by the length.
- **65** — the triangle inequality for integrals, used again and again in analysis, probability and error estimates.

**Common traps.** Forgetting that $\int$ gives *net* area (answers can be negative); writing $\sum_{i=1}^n c = c$ instead of $nc$; pulling a factor that depends on $i$ out of a sum; using Properties 6–8 with reversed limits.

**Challenge.** 67–68 show why Theorem 3 needs its hypotheses, and 71 is a beautiful telescoping computation of a non-polynomial integral from the definition.
