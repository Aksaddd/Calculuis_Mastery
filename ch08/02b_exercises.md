# Section 8.2 — Exercises

*Covers pp. 537–538 of the book (PDF pp. 565–566), plus the Discovery Project "Rotating on a Slant" (pp. 538–539). Full set: Exercises 1–36. Stewart groups them by task; I keep his groupings and numbering, with each task stated in my own words and the mathematics exactly as given.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Set up the integral, about each axis (Exercises 1–4)

**1–4.** Write down (do not evaluate) an integral for the area of the surface formed when the curve is rotated about (a) the $x$-axis and (b) the $y$-axis.

**1.** `[HINT]` $y = x^4$, $\quad 0 \le x \le 1$

**2.** $y = xe^{-x}$, $\quad 1 \le x \le 3$

**3.** $y = \tan^{-1} x$, $\quad 0 \le x \le 1$

**4.** $x = \sqrt{y} - y^2$

---

## Rotate about the x-axis (Exercises 5–12)

**5–12.** Compute the area of the surface formed by rotating the curve about the $x$-axis.

**5.** `[HINT]` $y = x^3$, $\quad 0 \le x \le 2$

**6.** $9x = y^2 + 18$, $\quad 2 \le x \le 6$

**7.** $y = \sqrt{1 + 4x}$, $\quad 1 \le x \le 5$

**8.** $y = c + a\cosh(x/a)$, $\quad 0 \le x \le a$

**9.** $y = \sin \pi x$, $\quad 0 \le x \le 1$

**10.** $y = \dfrac{x^3}{6} + \dfrac{1}{2x}$, $\quad \tfrac12 \le x \le 1$

**11.** `[HINT]` $x = \tfrac13 (y^2 + 2)^{3/2}$, $\quad 1 \le y \le 2$

**12.** $x = 1 + 2y^2$, $\quad 1 \le y \le 2$

---

## Rotate about the y-axis (Exercises 13–16)

**13–16.** The curve is rotated about the $y$-axis; compute the area of the surface it sweeps out.

**13.** $y = \sqrt[3]{x}$, $\quad 1 \le y \le 2$

**14.** $y = 1 - x^2$, $\quad 0 \le x \le 1$

**15.** `[HINT]` $x = \sqrt{a^2 - y^2}$, $\quad 0 \le y \le a/2$

**16.** $y = \tfrac14 x^2 - \tfrac12 \ln x$, $\quad 1 \le x \le 2$

---

## Simpson's Rule (Exercises 17–20)

**17–20.** Rotate the curve about the $x$-axis and estimate the surface area with Simpson's Rule, $n = 10$. Then compare with the value your calculator's numerical integrator gives.

**17.** $y = \ln x$, $\quad 1 \le x \le 3$

**18.** $y = x + \sqrt{x}$, $\quad 1 \le x \le 2$

**19.** $y = \sec x$, $\quad 0 \le x \le \pi/3$

**20.** $y = e^{-x^2}$, $\quad 0 \le x \le 1$

---

## Exact answers with a CAS or tables (Exercises 21–24)

**21–22.** `[CAS]` Find the exact area of the surface formed by rotating the curve about the $x$-axis, using a CAS or a table of integrals.

**21.** $y = 1/x$, $\quad 1 \le x \le 2$

**22.** $y = \sqrt{x^2 + 1}$, $\quad 0 \le x \le 3$

**23–24.** `[CAS]` Find the exact area of the surface formed by rotating the curve about the $y$-axis with a CAS. If the CAS struggles, rewrite the area as an integral in the other variable.

**23.** $y = x^3$, $\quad 0 \le y \le 1$

**24.** $y = \ln(x + 1)$, $\quad 0 \le x \le 1$

---

## Improper surfaces, general formulas and applications (Exercises 25–36)

**25.** `[HINT]` Rotate the region $\mathcal{R} = \{(x, y) \mid x \ge 1,\ 0 \le y \le 1/x\}$ about the $x$-axis. The solid it generates has finite volume (Exercise 63 in Section 7.8). Prove that its surface area is nevertheless infinite. This surface is called **Gabriel's horn**.

> **Figure (Exercise 25) — Gabriel's horn.** The curve $y = 1/x$ for $x \ge 1$ rotated about the $x$-axis: a horn with mouth of radius 1 at $x = 1$, narrowing toward the $x$-axis as $x \to \infty$.

```plot
{ "title": "Exercise 25 — y = 1/x, x ≥ 1 (the profile of Gabriel's horn)", "width": 460, "height": 260,
  "xRange": [0, 8], "yRange": [-1.3, 1.3], "xStep": 1, "yStep": 0.5,
  "fills": [{"fn": "1/x", "fn2": "-1/x", "domain": [1, 8], "color": "#7fb6dd", "opacity": 0.3}],
  "curves": [{"fn": "1/x", "domain": [1, 8], "label": "y = 1/x"}, {"fn": "-1/x", "domain": [1, 8], "color": "#888"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}] }
```

```plot
{ "type": "3d", "title": "Exercise 25 — Gabriel's horn (drawn for 1 ≤ x ≤ 8)", "width": 480, "height": 320,
  "box": {"x": [0, 8], "y": [-1.2, 1.2], "z": [-1.2, 1.2]}, "aspect": "equal", "view": {"azimuth": 20, "elevation": 20},
  "paramSurfaces": [{"x": "u", "y": "cos(v)/u", "z": "sin(v)/u", "u": [1, 8], "v": [0, 6.2832], "grid": 28, "color": "#7fb6dd"}] }
```

**26.** The infinite curve $y = e^{-x}$, $x \ge 0$, is rotated about the $x$-axis. Find the area of the surface.

**27.** Let $a > 0$. The curve $3ay^2 = x(a - x)^2$ has a loop.
(a) Find the area of the surface obtained by rotating the loop about the $x$-axis.
(b) Find the area when the loop is rotated about the $y$-axis instead.

```plot
{ "title": "Exercise 27 — the loop of 3ay² = x(a − x)², drawn for a = 1", "width": 420, "height": 280,
  "xRange": [-0.2, 1.6], "yRange": [-0.6, 0.6], "xStep": 0.5, "yStep": 0.2,
  "curves": [{"fn": "sqrt(x/3)*(1 - x)", "domain": [0, 1.6]}, {"fn": "-sqrt(x/3)*(1 - x)", "domain": [0, 1.6]}],
  "points": [{"x": 1, "y": 0, "label": "(a, 0)"}] }
```

**28.** Engineers are building a parabolic satellite dish by rotating $y = ax^2$ about the $y$-axis. The dish must be 10 ft across and 2 ft deep at its deepest. Determine $a$ and the dish's surface area.

**29.** (a) Rotating the ellipse
$$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad a > b$$
about the $x$-axis produces an *ellipsoid*, the **prolate spheroid**. Compute its surface area.
(b) Rotating the same ellipse about its minor axis (the $y$-axis) gives the **oblate spheroid**. Compute its surface area.

```plot
{ "type": "3d", "title": "Exercise 29 — prolate (left) and oblate (right) spheroids, a = 2, b = 1", "width": 500, "height": 320,
  "box": {"x": [-2, 7], "y": [-2.2, 2.2], "z": [-2.2, 2.2]}, "aspect": "equal", "view": {"azimuth": 15, "elevation": 20},
  "paramSurfaces": [
    {"x": "2*cos(u)", "y": "sin(u)*cos(v)", "z": "sin(u)*sin(v)", "u": [0, 3.1416], "v": [0, 6.2832], "grid": 22, "color": "#7fb6dd"},
    {"x": "5 + 2*sin(u)*cos(v)", "y": "2*sin(u)*sin(v)", "z": "cos(u)", "u": [0, 3.1416], "v": [0, 6.2832], "grid": 22, "color": "#e3a3c8"} ] }
```

**30.** Compute the surface area of the torus from Exercise 63 in Section 6.2.

**31.** `[HINT]` The curve $y = f(x)$, $a \le x \le b$, with $f(x) \le c$, is rotated about the horizontal line $y = c$. Derive a formula for the area of the surface.

**32.** `[CAS]` Apply your formula from Exercise 31 to write an integral for the area of the surface formed by rotating $y = \sqrt{x}$, $0 \le x \le 4$, about the line $y = 4$; then evaluate it with a CAS.

**33.** Compute the area of the surface obtained by rotating the circle $x^2 + y^2 = r^2$ about the line $y = r$.

**34.** A *zone* of a sphere is the part lying between two parallel planes that both cut the sphere. Prove that its area is $S = \pi d h$, where $d$ is the sphere's diameter and $h$ the distance between the planes. (So the area depends only on the gap between the planes, not on where they are.)

**35.** Formula 4 assumes $f(x) \ge 0$. Show that without that assumption the surface-area formula is
$$S = \int_a^b 2\pi\,|f(x)|\sqrt{1 + [f'(x)]^2}\,dx$$

**36.** Let $f$ be positive with a continuous derivative on $[a, b]$, let $L$ be the length of $y = f(x)$, $a \le x \le b$, and let $S_f$ be the area of the surface obtained by rotating that curve about the $x$-axis. For a positive constant $c$ set $g(x) = f(x) + c$, and let $S_g$ be the area for $y = g(x)$, $a \le x \le b$, rotated the same way. Write $S_g$ in terms of $S_f$ and $L$.

---

## Discovery Project — Rotating on a Slant

So far every axis of rotation has been horizontal or vertical. This project asks what happens for a slanted axis $y = mx + b$. Let $C$ be the arc of $y = f(x)$ from $P(p, f(p))$ to $Q(q, f(q))$, lying entirely above the line, and let $\mathcal{R}$ be the region enclosed by $C$, the line, and the two perpendiculars dropped from $P$ and $Q$ to the line. The project's six problems, in brief:

1. Show that the area of $\mathcal{R}$ is $\dfrac{1}{1 + m^2}\displaystyle\int_p^q [f(x) - mx - b][1 + mf'(x)]\,dx$. (Here $m$ and $b$ are the slope and intercept of the axis, and $p, q$ the $x$-coordinates of the arc's endpoints.) The suggested route is to slice $\mathcal{R}$ into thin rectangles perpendicular to the line, of width $\Delta u$ measured along the line, and relate $\Delta u$ to $\Delta x$.
2. Find the area of the region between $y = x + \sin x$ and $y = x - 2$ shown in the book's margin figure, from the origin side out to the point $(2\pi, 2\pi)$.
3. Find the analogous formula for the volume of the solid obtained by rotating $\mathcal{R}$ about $y = mx + b$.
4. Find the volume when the region of Problem 2 is rotated about $y = x - 2$.
5. Find a formula for the area of the surface obtained by rotating $C$ about $y = mx + b$.
6. `[CAS]` Find exactly, with a CAS, the area of the surface formed by rotating $y = \sqrt{x}$, $0 \le x \le 4$, about $y = \tfrac12 x$, then round to three decimals.

*Strategy note.* The distance from $(x, f(x))$ to the axis is $\dfrac{f(x) - mx - b}{\sqrt{1 + m^2}}$; that is the radius. The surface element is still $2\pi(\text{radius})\,ds$ with the ordinary $ds$, so Problem 5 is quick once you see this. Problems 1 and 3 need the extra factor $\dfrac{1 + mf'(x)}{\sqrt{1 + m^2}}$, which converts $dx$ into the width $du$ measured along the slanted axis.

> **Figure (Discovery Project) — The region on a slant.** The arc $C$ of $y = f(x)$ from $P$ to $Q$ above the line $y = mx + b$; segments from $P$ and $Q$ perpendicular to the line close off the shaded region $\mathcal{R}$, and a thin strip perpendicular to the line, of width $\Delta u$ along it, is highlighted. A second figure shows the tangent to $C$ at $(x_i, f(x_i))$ and the angles that relate $\Delta u$ to $\Delta x$.

> **Figure (Discovery Project, Problem 2) — y = x + sin x above y = x − 2.** The two curves from the $y$-axis region to the point $(2\pi, 2\pi)$, with the region between them bounded by perpendiculars to $y = x - 2$.

```plot
{ "title": "Discovery Project, Problem 2 — y = x + sin x and the axis y = x − 2", "width": 460, "height": 340,
  "xRange": [-1, 7.5], "yRange": [-3, 7.5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x + sin(x)", "domain": [0, 6.2832], "label": "y = x + sin x"}, {"fn": "x - 2", "color": "#d08a2c", "label": "y = x − 2"},
             {"data": [[0,0],[1,-1]], "mode": "line", "color": "#888"}, {"data": [[6.2832,6.2832],[7.2832,5.2832]], "mode": "line", "color": "#888"}],
  "points": [{"x": 6.2832, "y": 6.2832, "label": "(2π, 2π)"}] }
```

---

## Study guide

**Must-do.**
- **1, 3** — set-up practice: the radius depends on the axis, $ds$ on your choice of variable; doing (a) and (b) side by side drills the distinction.
- **5, 7, 9** — the standard evaluations (a $u$-substitution, a collapse of the root, a trig substitution).
- **8, 10, 11, 16** — designed so $1 + (f')^2$ is a perfect square; recognising this is the key skill of Sections 8.1–8.2.
- **13, 14** — rotation about the $y$-axis, where choosing $dy$ versus $dx$ decides how hard the integral is.
- **25** — Gabriel's horn: finite volume, infinite area. Compare $\int 2\pi \frac1x\sqrt{1 + x^{-4}}\,dx \ge \int 2\pi\frac1x\,dx$.
- **31, 33, 34** — rotation about other lines, and Archimedes' zone theorem (which explains Example 1).

**If you have time.** 17–20 (Simpson's Rule review), 27 and 29 (classic closed forms, good exam material), 35–36 (short proofs that sharpen your understanding of the formula). The Discovery Project is the natural extension to arbitrary axes and is worth one problem (5 or 6).
