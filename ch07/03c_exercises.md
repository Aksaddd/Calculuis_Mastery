# Section 7.3 — Exercises

*Covers pp. 472–473 of the book (PDF pp. 500–501). Full set: Exercises 1–43. Stewart groups them by technique; I preserve his groupings and numbering exactly. The integrals are given in full; the longer word problems are restated in my own words with every quantity kept.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Use the indicated substitution (Exercises 1–3)

**1–3.** Evaluate the integral using the indicated trigonometric substitution. Sketch and label the associated right triangle.

**1.** $\displaystyle\int \frac{1}{x^2\sqrt{x^2 - 9}}\,dx;\quad x = 3\sec\theta$

**2.** $\displaystyle\int x^3\sqrt{9 - x^2}\,dx;\quad x = 3\sin\theta$

**3.** `[HINT]` $\displaystyle\int \frac{x^3}{\sqrt{x^2 + 9}}\,dx;\quad x = 3\tan\theta$

---

## Evaluate the integral (Exercises 4–30)

**4–30.** Evaluate the integral.

**4.** $\displaystyle\int_0^{2\sqrt3} \frac{x^3}{\sqrt{16 - x^2}}\,dx$

**5.** $\displaystyle\int_{\sqrt2}^{2} \frac{1}{t^3\sqrt{t^2 - 1}}\,dt$

**6.** $\displaystyle\int_1^2 \frac{\sqrt{x^2 - 1}}{x}\,dx$

**7.** `[HINT]` $\displaystyle\int \frac{1}{x^2\sqrt{25 - x^2}}\,dx$

**8.** $\displaystyle\int \frac{x^3}{\sqrt{x^2 + 100}}\,dx$

**9.** $\displaystyle\int \frac{dx}{\sqrt{x^2 + 16}}$

**10.** $\displaystyle\int \frac{t^5}{\sqrt{t^2 + 2}}\,dt$

**11.** $\displaystyle\int \sqrt{1 - 4x^2}\,dx$

**12.** $\displaystyle\int_0^1 x\sqrt{x^2 + 4}\,dx$

**13.** `[HINT]` $\displaystyle\int \frac{\sqrt{x^2 - 9}}{x^3}\,dx$

**14.** $\displaystyle\int \frac{du}{u\sqrt{5 - u^2}}$

**15.** $\displaystyle\int_0^a x^2\sqrt{a^2 - x^2}\,dx$

**16.** $\displaystyle\int_{\sqrt2/3}^{2/3} \frac{dx}{x^5\sqrt{9x^2 - 1}}$

**17.** `[HINT]` $\displaystyle\int \frac{x}{\sqrt{x^2 - 7}}\,dx$

**18.** $\displaystyle\int \frac{dx}{\big[(ax)^2 - b^2\big]^{3/2}}$

**19.** $\displaystyle\int \frac{\sqrt{1 + x^2}}{x}\,dx$

**20.** $\displaystyle\int \frac{t}{\sqrt{25 - t^2}}\,dt$

**21.** $\displaystyle\int_0^{0.6} \frac{x^2}{\sqrt{9 - 25x^2}}\,dx$

**22.** `[HINT]` $\displaystyle\int_0^1 \sqrt{x^2 + 1}\,dx$

**23.** $\displaystyle\int \sqrt{5 + 4x - x^2}\,dx$

**24.** $\displaystyle\int \frac{dt}{\sqrt{t^2 - 6t + 13}}$

**25.** $\displaystyle\int \frac{x}{\sqrt{x^2 + x + 1}}\,dx$

**26.** $\displaystyle\int \frac{x^2}{(3 + 4x - 4x^2)^{3/2}}\,dx$

**27.** $\displaystyle\int \sqrt{x^2 + 2x}\,dx$

**28.** $\displaystyle\int \frac{x^2 + 1}{(x^2 - 2x + 2)^2}\,dx$

**29.** $\displaystyle\int x\sqrt{1 - x^4}\,dx$

**30.** $\displaystyle\int_0^{\pi/2} \frac{\cos t}{\sqrt{1 + \sin^2 t}}\,dt$

---

## Formulas, applications and proofs (Exercises 31–43)

**31.** `[HINT]` (a) Use trigonometric substitution to show that
$$\int \frac{dx}{\sqrt{x^2 + a^2}} = \ln\left(x + \sqrt{x^2 + a^2}\right) + C .$$
(b) Use the hyperbolic substitution $x = a\sinh t$ to show that
$$\int \frac{dx}{\sqrt{x^2 + a^2}} = \sinh^{-1}\!\left(\frac{x}{a}\right) + C .$$
These formulas are connected by Formula 3.11.3.

**32.** Evaluate
$$\int \frac{x^2}{(x^2 + a^2)^{3/2}}\,dx$$
(a) by trigonometric substitution; (b) by the hyperbolic substitution $x = a\sinh t$.

**33.** Find the average value of $f(x) = \sqrt{x^2 - 1}\,/\,x$ on $1 \le x \le 7$.

**34.** Find the area of the region bounded by the hyperbola $9x^2 - 4y^2 = 36$ and the line $x = 3$.

**35.** Prove that a sector of a circle of radius $r$ with central angle $\theta$ has area $A = \tfrac12 r^2\theta$. *Suggested approach:* take $0 < \theta < \pi/2$, centre the circle $x^2 + y^2 = r^2$ at the origin, and split the sector into the right triangle $POQ$ plus the curved region $PQR$ shown in the figure.

> **Figure — Exercise 35.** The quarter circle $x^2 + y^2 = r^2$ in the first quadrant. $O$ is the origin, $P$ the point on the circle at angle $\theta$ above the positive $x$-axis, $Q$ the foot of the perpendicular from $P$ to the $x$-axis (right angle at $Q$), and $R = (r, 0)$. Triangle $POQ$ is shaded blue and the region $PQR$ between the segment $PQ$, the $x$-axis and the arc is shaded pink. Drawn with $r = 2$, $\theta = 0.8$.

```plot
{ "title": "Exercise 35 — sector = triangle POQ + region PQR", "width": 440, "height": 340, "xRange": [-0.3, 2.4], "yRange": [-0.3, 2.2],
  "fills": [{"polygon": [[0,0],[1.3934,0],[1.3934,1.4347]], "color": "#5b8fd1", "opacity": 0.3},
            {"fn": "sqrt(4 - x*x)", "domain": [1.3934, 2], "color": "#d1477a", "opacity": 0.3}],
  "curves": [{"fn": "sqrt(4 - x*x)", "domain": [0, 2], "color": "#1f3b63", "width": 2},
             {"data": [[0,0],[1.3934,1.4347],[1.3934,0]], "mode": "line", "color": "#1f3b63", "width": 1.5}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 1.3934, "y": 1.4347, "label": "P"},
             {"x": 1.3934, "y": 0, "label": "Q"}, {"x": 2, "y": 0, "label": "R"}],
  "annotations": [{"x": 0.42, "y": 0.15, "text": "θ", "color": "#b04a2f"}] }
```

**36.** `[GRAPH]` Evaluate
$$\int \frac{dx}{x^4\sqrt{x^2 - 2}} .$$
Graph the integrand and its indefinite integral on the same screen and check that your answer is reasonable.

**37.** `[GRAPH]` Use a graph to approximate the roots of the equation $x^2\sqrt{4 - x^2} = 2 - x$. Then approximate the area bounded by the curve $y = x^2\sqrt{4 - x^2}$ and the line $y = 2 - x$.

> **Figure — Exercise 37 (the graph you are asked to make).** The curve $y = x^2\sqrt{4 - x^2}$ on $[-2, 2]$ (zero at $x = -2, 0, 2$, with humps of height about $3.08$ near $x = \pm1.63$) and the line $y = 2 - x$. They cross twice; the enclosed region lies between the crossings.

```plot
{ "title": "Exercise 37 — y = x²√(4 − x²) and y = 2 − x", "width": 480, "height": 340, "xRange": [-2.5, 2.5], "yRange": [-1, 4.5],
  "curves": [{"fn": "x*x*sqrt(4 - x*x)", "domain": [-2, 2], "color": "#1f6fb2", "width": 2, "label": "y = x²√(4 − x²)"},
             {"fn": "2 - x", "color": "#b04a2f", "width": 2, "label": "y = 2 − x"}] }
```

**38.** A charged rod of length $L$ produces an electric field at the point $P(a, b)$ given by
$$E(P) = \int_{-a}^{L - a} \frac{\lambda b}{4\pi\varepsilon_0\,(x^2 + b^2)^{3/2}}\,dx ,$$
where $\lambda$ is the charge per unit length of the rod and $\varepsilon_0$ is the permittivity of free space (see the figure). Evaluate the integral to find an expression for $E(P)$.

> **Figure — Exercise 38.** The rod lies along the $x$-axis from $0$ to $L$ (thick segment); the point $P(a, b)$ sits above it in the first quadrant.

```plot
{ "title": "Exercise 38 — charged rod and the point P(a, b)", "width": 440, "height": 260, "xRange": [-0.5, 5], "yRange": [-0.6, 2.5],
  "curves": [{"data": [[0,0],[4,0]], "mode": "line", "color": "#1f6fb2", "width": 5}],
  "points": [{"x": 2.5, "y": 1.6, "label": "P(a, b)"}, {"x": 4, "y": 0, "label": "L"}, {"x": 0, "y": 0, "label": "0"}] }
```

**39.** (a) Use trigonometric substitution to verify that
$$\int_0^x \sqrt{a^2 - t^2}\,dt = \tfrac12 a^2\sin^{-1}(x/a) + \tfrac12 x\sqrt{a^2 - x^2} .$$
(b) Use the figure to give trigonometric interpretations of both terms on the right side of the equation in part (a).

> **Figure — Exercise 39.** In the $ty$-plane, the quarter circle $y = \sqrt{a^2 - t^2}$ from $(0, a)$ to $(a, 0)$. The region under it from $t = 0$ to $t = x$ is shaded. A segment joins the origin to the point $(x, \sqrt{a^2 - x^2})$ on the arc, and a vertical segment drops from that point to $(x, 0)$, splitting the shaded region into a circular sector (between the $y$-axis and the slanted segment, central angle $\theta$) and a right triangle; the angle $\theta$ is also marked at the arc point. Drawn with $a = 2$, $x = 1.2$.

```plot
{ "title": "Exercise 39 — y = √(a² − t²), a = 2, x = 1.2", "width": 420, "height": 360, "xRange": [-0.3, 2.4], "yRange": [-0.3, 2.4],
  "xLabel": "t", "yLabel": "y",
  "fills": [{"fn": "sqrt(4 - x*x)", "domain": [0, 1.2], "opacity": 0.2}],
  "curves": [{"fn": "sqrt(4 - x*x)", "domain": [0, 2], "color": "#1f3b63", "width": 2},
             {"data": [[0,0],[1.2,1.6],[1.2,0]], "mode": "line", "color": "#b04a2f", "width": 1.5}],
  "points": [{"x": 0, "y": 2, "label": "a"}, {"x": 1.2, "y": 0, "label": "x"}, {"x": 1.2, "y": 1.6}],
  "annotations": [{"x": 0.15, "y": 0.55, "text": "θ", "color": "#b04a2f"}, {"x": 1.05, "y": 1.25, "text": "θ", "color": "#b04a2f"},
                  {"x": 1.45, "y": 1.8, "text": "y = √(a² − t²)"}] }
```

**40.** The parabola $y = \tfrac12 x^2$ cuts the disk $x^2 + y^2 \le 8$ into two pieces. Find the area of each piece.

**41.** Find the area of the crescent-shaped region (a *lune*) bounded by arcs of two circles of radii $r$ and $R$, as in the figure.

> **Figure — Exercise 41.** A large circle of radius $R$ centred at the origin and a smaller circle of radius $r$ whose centre lies on the $y$-axis above, placed so that the two circles meet at the ends of a horizontal diameter of the small circle; a radius $r$ is drawn from the small centre to one meeting point and a radius $R$ from the large centre to the same point. The lune — the part of the small disk outside the large one — is shaded. Drawn with $R = 2$, $r = 1.2$ (small centre at height $\sqrt{R^2 - r^2} = 1.6$).

```plot
{ "title": "Exercise 41 — the lune (R = 2, r = 1.2)", "width": 400, "height": 420, "xRange": [-2.5, 2.5], "yRange": [-2.3, 3.0],
  "fills": [{"fn": "1.6 + sqrt(1.44 - x*x)", "fn2": "sqrt(4 - x*x)", "domain": [-1.2, 1.2], "color": "#5b8fd1", "opacity": 0.35}],
  "curves": [{"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 6.2832], "color": "#b04a2f", "width": 2},
             {"param": {"x": "1.2*cos(t)", "y": "1.6 + 1.2*sin(t)"}, "t": [0, 6.2832], "color": "#1f3b63", "width": 2},
             {"data": [[0,1.6],[1.2,1.6]], "mode": "line", "color": "#1f3b63", "width": 1},
             {"data": [[0,0],[1.2,1.6]], "mode": "line", "color": "#b04a2f", "width": 1}],
  "annotations": [{"x": 0.6, "y": 1.78, "text": "r"}, {"x": 0.75, "y": 0.6, "text": "R"}] }
```

**42.** A water tank is a cylinder of diameter $10$ ft lying on its side, so that its circular cross-sections are vertical. If the water is $7$ ft deep, what percentage of the tank's total capacity is in use?

**43.** A torus is generated by rotating the circle $x^2 + (y - R)^2 = r^2$ about the $x$-axis. Find the volume enclosed by the torus.

---

## Study guide

**Must-do list.**

- **1–3** — the three rows of the table, one each, with the triangle drawn. If you can do these cleanly, the mechanics are in place.
- **7, 13, 19** — indefinite integrals where the back-conversion through the triangle is the real work (sine, secant and tangent triangles respectively).
- **12, 17, 20, 29** — traps: each yields to a simple $u$-substitution (Example 4's lesson). Spotting this quickly is a test skill.
- **11, 16, 21** — a coefficient on $x^2$: rescale as in Example 6.
- **23, 24, 25, 27** — complete the square first, as in Example 7.
- **22** — $\int\sqrt{x^2+1}\,dx$ leads to $\int\sec^3\theta\,d\theta$ from Section 7.2; this integral reappears in arc length (8.1) and surface area problems.
- **31** — the inverse-hyperbolic-sine formula; together with Example 5 it gives the standard table entries for $\int dx/\sqrt{x^2 \pm a^2}$.
- **33, 34, 40, 42** — applications (average value, areas, a practical tank problem): set up the integral carefully, then the substitution is routine.

**Worth the extra time.** **35** and **39** explain *why* the circle formulas look the way they do (sector area $= \tfrac12 r^2\theta$ is the arcsine term in 39). **43** (torus volume) combines the washer method of Section 6.2 with the area of a half disk — a classic exam problem. **38** is the physics version of Exercise 32.

**Technology.** **36** and **37** are `[GRAPH]` exercises; 37 needs numerical root-finding before the area can be computed.

---

*End of Section 7.3. Section 7.4 begins integration of rational functions by partial fractions.*
