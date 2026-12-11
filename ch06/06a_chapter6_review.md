# Chapter 6 Review — Applications of Integration

*Covers pp. 446–447 of the book (PDF pp. 474–475). The review begins below the Applied Project "Where to Sit at the Movies" on p. 446 (which belongs to Section 6.5) and ends at the foot of p. 447; Problems Plus starts on p. 448. This unit gives the Concept Check (with model answers in my own words) and all 32 Review Exercises in Stewart's order and numbering (longer word problems condensed to their essential data).*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (No review exercise in this chapter carries it.)
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## How to use this review

Chapter 6 has one big idea used five times: **slice, approximate one slice, add up the slices, take the limit.** Areas (6.1), volumes by slicing (6.2), volumes by shells (6.3), work (6.4) and average value (6.5) all come from a Riemann sum
$$\sum_{i=1}^{n} (\text{size of one slice at } x_i^*)\,\Delta x \;\longrightarrow\; \int_a^b (\text{size of a slice at } x)\,dx,$$
where $n$ is the number of slices, $\Delta x = (b-a)/n$ is the thickness of each slice, $x_i^*$ is a sample point in the $i$th slice, and $[a, b]$ is the interval being sliced. If you can say in words "what is one thin slice, and how big is it?", you can set up every problem below. Memorising formulas without that sentence is how people pick the wrong radius in a washer problem.

**Table 1 — The formulas of Chapter 6 at a glance**

| Quantity | Integral | What the letters mean |
|---|---|---|
| Area between curves | $A = \int_a^b [f(x) - g(x)]\,dx$ | $f$ = upper curve, $g$ = lower curve, $a, b$ = left and right ends of the region |
| Volume by slicing | $V = \int_a^b A(x)\,dx$ | $A(x)$ = area of the cross-section at position $x$ |
| Disk | $A(x) = \pi r^2$ | $r$ = distance from the axis of rotation to the curve |
| Washer | $A(x) = \pi(r_{\text{out}}^2 - r_{\text{in}}^2)$ | $r_{\text{out}}$, $r_{\text{in}}$ = outer and inner radii, both measured from the axis |
| Shells | $V = \int_a^b 2\pi x\, f(x)\,dx$ | $x$ = shell radius (distance to the axis), $f(x)$ = shell height, $2\pi x$ = circumference |
| Work | $W = \int_a^b f(x)\,dx$ | $f(x)$ = force at position $x$, $[a, b]$ = path of the motion |
| Hooke's Law | $f(x) = kx$ | $k$ = spring constant, $x$ = stretch beyond natural length |
| Average value | $f_{\text{ave}} = \dfrac{1}{b-a}\int_a^b f(x)\,dx$ | $b - a$ = length of the interval |

---

## Concept Check

Stewart's Concept Check questions are summarised below in my own words, each followed by a model answer. Try to answer aloud before reading mine.

**1. (a)** For curves $y = f(x)$ above $y = g(x)$ on $a \le x \le b$: sketch them, approximate the area between them with a Riemann sum (and its rectangles), and give the exact area.

*Answer.* Divide $[a, b]$ into $n$ strips of width $\Delta x$. Over the $i$th strip, stand a rectangle whose bottom is on $g$ and top on $f$ at a sample point $x_i^*$; its height is $f(x_i^*) - g(x_i^*)$. Then
$$A \approx \sum_{i=1}^{n} [f(x_i^*) - g(x_i^*)]\,\Delta x, \qquad A = \lim_{n\to\infty}\sum_{i=1}^{n} [f(x_i^*) - g(x_i^*)]\,\Delta x = \int_a^b [f(x) - g(x)]\,dx.$$
Here $f(x_i^*) - g(x_i^*)$ is the height of a rectangle (top minus bottom), $\Delta x$ is its width and $n$ is the number of rectangles. The rectangle never has to sit on the $x$-axis: "top minus bottom" works even when both curves dip below zero.

> **Figure CC1 — Approximating the area between two curves.** Axes $1 \le x \le 5$. The upper curve is a gentle hill $y = f(x)$, the lower curve a rising line $y = g(x)$; the region between them is shaded. Four rectangles of width $\Delta x = 1$, using midpoints, run from the lower curve up to the upper curve.

```plot
{ "title": "Concept Check 1(a) — rectangles between y = f(x) and y = g(x)", "width": 480, "height": 320,
  "xRange": [0, 5.5], "yRange": [0, 4.6], "xStep": 1, "yStep": 1,
  "fills": [
    {"fn": "4 - 0.2*(x-3)^2", "fn2": "0.25*x + 0.5", "domain": [1, 5], "opacity": 0.12},
    {"polygon": [[1,0.875],[2,0.875],[2,3.55],[1,3.55]], "color": "#b04a2f", "opacity": 0.25},
    {"polygon": [[2,1.125],[3,1.125],[3,3.95],[2,3.95]], "color": "#b04a2f", "opacity": 0.25},
    {"polygon": [[3,1.375],[4,1.375],[4,3.95],[3,3.95]], "color": "#b04a2f", "opacity": 0.25},
    {"polygon": [[4,1.625],[5,1.625],[5,3.55],[4,3.55]], "color": "#b04a2f", "opacity": 0.25}
  ],
  "curves": [
    {"fn": "4 - 0.2*(x-3)^2", "domain": [0.5, 5.3], "label": "y = f(x)"},
    {"fn": "0.25*x + 0.5", "domain": [0.5, 5.3], "color": "#2f7a3b", "label": "y = g(x)"}
  ],
  "lines": [{"type": "vertical", "x": 1, "dash": "4 4", "color": "#888"}, {"type": "vertical", "x": 5, "dash": "4 4", "color": "#888"}],
  "annotations": [{"x": 1, "y": 0.25, "text": "a"}, {"x": 5, "y": 0.25, "text": "b"}] }
```

**(b)** What changes when the curves are $x = f(y)$ and $x = g(y)$ with $f(y) \ge g(y)$ on $c \le y \le d$?

*Answer.* Now slice horizontally. Each rectangle has height $\Delta y$ and length $f(y_i^*) - g(y_i^*)$ (right curve minus left curve), so
$$A = \int_c^d [f(y) - g(y)]\,dy,$$
where $f$ is the right-hand curve, $g$ the left-hand curve, and $c, d$ the bottom and top of the region. This is the right choice whenever the region's left and right boundaries are each a single formula but its top and bottom are not (Exercise 4 below).

**2.** Sue is faster than Kathy for the whole of a 1500-m race. What does the area between their velocity curves over the first minute mean physically?

*Answer.* With $v_S(t)$ and $v_K(t)$ the two velocities (meters per second) and $t$ in seconds,
$$\int_0^{60} [v_S(t) - v_K(t)]\,dt = s_S(60) - s_K(60),$$
where $s_S$ and $s_K$ are the distances run. The area is the number of meters by which Sue leads Kathy after one minute. This is the Net Change Theorem in disguise: integrating a rate difference gives an accumulated difference.

**3. (a)** A solid $S$ has known cross-sectional areas. How is its volume approximated by a Riemann sum, and what is the exact volume?

*Answer.* Slice $S$ by planes perpendicular to the $x$-axis into slabs of thickness $\Delta x$. A slab at $x_i^*$ is nearly a cylinder with base area $A(x_i^*)$, so its volume is about $A(x_i^*)\,\Delta x$. Then
$$V \approx \sum_{i=1}^{n} A(x_i^*)\,\Delta x, \qquad V = \int_a^b A(x)\,dx,$$
where $A(x)$ is the area of the cross-section at $x$ and $S$ lies between $x = a$ and $x = b$.

**(b)** How are the cross-sectional areas found when $S$ is a solid of revolution?

*Answer.* A cut perpendicular to the axis of rotation is a disk, $A = \pi r^2$, or a washer, $A = \pi(r_{\text{out}}^2 - r_{\text{in}}^2)$. Measure every radius from the **axis of rotation**, not from the $x$-axis: about $y = -1$ a curve at height $y$ has radius $y + 1$.

**4. (a)** Volume of a cylindrical shell?

*Answer.* A shell with inner radius $r_1$, outer radius $r_2$ and height $h$ has volume $\pi r_2^2 h - \pi r_1^2 h$, which simplifies to
$$V = 2\pi r h\,\Delta r,$$
where $r = \tfrac12(r_1 + r_2)$ is the average radius, $h$ is the height and $\Delta r = r_2 - r_1$ is the thickness. Think of it as "circumference $\times$ height $\times$ thickness": slit the shell and unroll it into a thin slab.

**(b)** How do shells give the volume of a solid of revolution?

*Answer.* For a region under $y = f(x)$, $a \le x \le b$, rotated about the $y$-axis, slice parallel to the axis. The strip at $x$ sweeps out a shell of radius $x$, height $f(x)$ and thickness $dx$:
$$V = \int_a^b 2\pi x\, f(x)\,dx.$$
For another axis, replace $x$ by the distance to that axis (about $x = -1$ the radius is $x + 1$) and replace $f(x)$ by the strip's height (top minus bottom).

**(c)** When is the shell method preferable to slicing?

*Answer.* Slicing perpendicular to the axis may require solving the boundary equations for the other variable (often impossible, e.g. $y = 2x^2 - x^3$ for $x$), or may split the region into several washer integrals. Shells keep the original variable and often produce one integral.

**5.** A book is pushed along a 6-m table with force $f(x)$ at position $x$, $0 \le x \le 6$. Interpret $\int_0^6 f(x)\,dx$ and give its units when $f$ is in newtons.

*Answer.* It is the work done pushing the book the full 6 m. Units: newtons times meters, i.e. newton-meters, which are joules (J).

**6. (a)** Define the average value of $f$ on $[a, b]$.

*Answer.*
$$f_{\text{ave}} = \frac{1}{b-a}\int_a^b f(x)\,dx,$$
where $b - a$ is the length of the interval. It is the limit of ordinary averages $\frac{1}{n}\sum f(x_i^*)$ of $n$ equally spaced samples.

**(b)** State the Mean Value Theorem for Integrals and interpret it geometrically.

*Answer.* If $f$ is continuous on $[a, b]$, there is a number $c$ in $[a, b]$ with
$$f(c) = f_{\text{ave}} = \frac{1}{b-a}\int_a^b f(x)\,dx, \quad\text{that is,}\quad \int_a^b f(x)\,dx = f(c)(b-a).$$
Geometrically (for $f \ge 0$): some rectangle with base $[a, b]$ and height $f(c)$ has exactly the same area as the region under the graph. Continuity is essential: it is the Intermediate Value Theorem that guarantees the curve actually reaches the average height.

---

## Exercises

## Areas (Exercises 1–6)

**1–6.** Find the area of the region bounded by the given curves.

**1.** $y = x^2, \quad y = 4x - x^2$

**2.** $y = 1/x, \quad y = x^2, \quad y = 0, \quad x = e$

**3.** $y = 1 - 2x^2, \quad y = |x|$

**4.** $x + y = 0, \quad x = y^2 + 3y$

**5.** $y = \sin(\pi x/2), \quad y = x^2 - 2x$

**6.** $y = \sqrt{x}, \quad y = x^2, \quad x = 2$

## Volumes of revolution (Exercises 7–11)

**7–11.** Find the volume of the solid obtained by rotating the region bounded by the given curves about the specified axis.

**7.** $y = 2x, \quad y = x^2$; about the $x$-axis

**8.** $x = 1 + y^2, \quad y = x - 3$; about the $y$-axis

**9.** $x = 0, \quad x = 9 - y^2$; about $x = -1$

**10.** $y = x^2 + 1, \quad y = 9 - x^2$; about $y = -1$

**11.** $x^2 - y^2 = a^2, \quad x = a + h$ (where $a > 0$, $h > 0$); about the $y$-axis

## Setting up volume integrals (Exercises 12–14)

**12–14.** Set up, but do not evaluate, an integral for the volume of the solid obtained by rotating the region bounded by the given curves about the specified axis.

**12.** $y = \tan x, \quad y = x, \quad x = \pi/3$; about the $y$-axis

**13.** $y = \cos^2 x, \quad |x| \le \pi/2, \quad y = \tfrac14$; about $x = \pi/2$

**14.** $y = \sqrt{x}, \quad y = x^2$; about $y = 2$

## One region, several questions (Exercises 15–18)

**15.** Find the volumes of the solids obtained by rotating the region bounded by the curves $y = x$ and $y = x^2$ about the following lines.
(a) The $x$-axis  (b) The $y$-axis  (c) $y = 2$

**16.** Let $\mathcal{R}$ be the region in the first quadrant bounded by the curves $y = x^3$ and $y = 2x - x^2$. Calculate the following quantities.
(a) The area of $\mathcal{R}$
(b) The volume obtained by rotating $\mathcal{R}$ about the $x$-axis
(c) The volume obtained by rotating $\mathcal{R}$ about the $y$-axis

**17.** Let $\mathcal{R}$ be the region bounded by the curves $y = \tan(x^2)$, $x = 1$, and $y = 0$. Use the Midpoint Rule with $n = 4$ to estimate the following quantities.
(a) The area of $\mathcal{R}$
(b) The volume obtained by rotating $\mathcal{R}$ about the $x$-axis

**18.** `[GRAPH]` Let $\mathcal{R}$ be the region bounded by the curves $y = 1 - x^2$ and $y = x^6 - x + 1$. Estimate the following quantities.
(a) The $x$-coordinates of the points of intersection of the curves
(b) The area of $\mathcal{R}$
(c) The volume generated when $\mathcal{R}$ is rotated about the $x$-axis
(d) The volume generated when $\mathcal{R}$ is rotated about the $y$-axis

## Reading an integral as a solid (Exercises 19–22)

**19–22.** Each integral represents the volume of a solid. Describe the solid.

**19.** $\displaystyle\int_0^{\pi/2} 2\pi x \cos x\,dx$  **20.** $\displaystyle\int_0^{\pi/2} 2\pi \cos^2 x\,dx$

**21.** $\displaystyle\int_0^{\pi} \pi(2 - \sin x)^2\,dx$  **22.** $\displaystyle\int_0^{4} 2\pi(6 - y)(4y - y^2)\,dy$

## Solids with known cross-sections (Exercises 23–26)

**23.** Base: a disk of radius 3. Parallel cross-sections perpendicular to the base are isosceles right triangles whose hypotenuses lie in the base. Find the volume.

**24.** Base: the region between $y = x^2$ and $y = 2 - x^2$. Cross-sections perpendicular to the $x$-axis are squares with a side in the base. Find the volume.

**25.** A 20-m monument has, at distance $x$ m below its top, a horizontal cross-section that is an equilateral triangle of side $\tfrac14 x$ m. Find its volume.

**26.** (a) Base: the square with vertices $(1, 0)$, $(0, 1)$, $(-1, 0)$, $(0, -1)$; cross-sections perpendicular to the $x$-axis are semicircles. Find the volume.
(b) Show the solid of (a) can be cut and reassembled into a cone, and use that to get the volume more simply.

## Work (Exercises 27–29)

**27.** Holding a spring (natural length 12 cm) at 15 cm takes 30 N. Find the work to stretch it from 12 cm to 20 cm.

**28.** A 1600-lb elevator hangs from a 200-ft cable weighing 10 lb/ft. Find the work to raise it 30 ft (basement to third floor).

**29.** A full water tank is a paraboloid of revolution (a parabola rotated about a vertical axis), as in the figure.
(a) With height 4 ft and top radius 4 ft, find the work to pump all the water out.
(b) `[GRAPH]` Once 4000 ft-lb of work has been done, how deep is the remaining water?

> **Figure for Exercise 29 — Paraboloid tank.** A bowl-shaped tank, drawn in perspective, opening upward with its vertex at the bottom. The rim is a circle of radius 4 ft (marked across the top) and the height from vertex to rim is 4 ft (marked on the right). The tank is full of water. The plot below shows the vertical cross-section through the axis: the parabola $y = x^2/4$ for $-4 \le x \le 4$, which passes through the rim points $(\pm 4, 4)$, with the water shaded.

```plot
{ "title": "Exercise 29 — cross-section of the paraboloid tank (y = x²/4)", "width": 460, "height": 300,
  "xRange": [-5, 5], "yRange": [-0.5, 5], "xStep": 1, "yStep": 1, "xLabel": "x (ft)", "yLabel": "y (ft)",
  "fills": [{"fn": "4", "fn2": "x*x/4", "domain": [-4, 4], "color": "#5b8fd1", "opacity": 0.3}],
  "curves": [{"fn": "x*x/4", "domain": [-4, 4], "label": "y = x²/4"}],
  "lines": [{"type": "horizontal", "y": 4, "color": "#888", "dash": "4 4"}],
  "points": [{"x": -4, "y": 4, "label": "(−4, 4)"}, {"x": 4, "y": 4, "label": "(4, 4)"}, {"x": 0, "y": 0, "label": "vertex"}] }
```

> **Figure for Exercise 29 (3D view) — The full tank.** The same paraboloid $z = (x^2 + y^2)/4$ for $0 \le z \le 4$, the surface Stewart draws.

```plot
{ "type": "3d", "title": "Exercise 29 — paraboloid tank, radius 4 ft, height 4 ft", "width": 460, "height": 360,
  "box": {"x": [-4, 4], "y": [-4, 4], "z": [0, 4]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v*cos(u)", "y": "v*sin(u)", "z": "v*v/4", "u": [0, 6.2832], "v": [0, 4], "grid": 24, "color": "#5b8fd1"}] }
```

## Average value (Exercises 30–31)

**30.** Average value of $f(t) = t\sin(t^2)$ on $[0, 10]$.

**31.** For continuous $f$, find the limit as $h \to 0$ of the average value of $f$ on $[x, x + h]$.

## Comparing two regions (Exercise 32)

**32.** $\mathcal{R}_1$ is bounded by $y = x^2$, $y = 0$, $x = b$ ($b > 0$); $\mathcal{R}_2$ is bounded by $y = x^2$, $x = 0$, $y = b^2$. Is there a $b$ for which:
(a) $\mathcal{R}_1$ and $\mathcal{R}_2$ have equal areas?
(b) $\mathcal{R}_1$ gives equal volumes rotated about the $x$-axis and about the $y$-axis?
(c) $\mathcal{R}_1$ and $\mathcal{R}_2$ give equal volumes about the $x$-axis?
(d) $\mathcal{R}_1$ and $\mathcal{R}_2$ give equal volumes about the $y$-axis?

> **Figure for Exercise 32 (not in the book) — The two regions for $b = 1.5$.** $\mathcal{R}_1$ (under the parabola, from $x = 0$ to $x = b$) and $\mathcal{R}_2$ (to the left of the parabola, below $y = b^2$) together fill the rectangle $[0, b] \times [0, b^2]$. Sketching this first makes every part of the exercise a comparison of two pieces of one rectangle.

```plot
{ "title": "Exercise 32 — R₁ (below y = x²) and R₂ (above it), b = 1.5", "width": 440, "height": 320,
  "xRange": [-0.2, 2], "yRange": [-0.2, 2.6], "xStep": 0.5, "yStep": 0.5,
  "fills": [
    {"fn": "x*x", "domain": [0, 1.5], "color": "#b04a2f", "opacity": 0.25},
    {"fn": "2.25", "fn2": "x*x", "domain": [0, 1.5], "color": "#5b8fd1", "opacity": 0.25}
  ],
  "curves": [{"fn": "x*x", "domain": [0, 1.6], "label": "y = x²"}],
  "lines": [{"type": "vertical", "x": 1.5, "dash": "4 4", "color": "#888"}, {"type": "horizontal", "y": 2.25, "dash": "4 4", "color": "#888"}],
  "annotations": [{"x": 1.15, "y": 0.45, "text": "R₁"}, {"x": 0.55, "y": 1.6, "text": "R₂"}] }
```

---

## Study guide

**Must-do list (one per idea):**
- **Ex. 3 and 5** — area with intersection points you must find first (symmetry in 3; a sine curve meeting a parabola at "nice" points in 5).
- **Ex. 4** — the area problem that begs for horizontal strips. If you integrate in $x$ you will need two integrals.
- **Ex. 9, 10** — rotation about a line other than an axis. Write the radius as "distance to the axis" before anything else.
- **Ex. 15** — one region, three axes: do (a) with washers, (b) both with washers and shells to check yourself, and (c) with washers measured from $y = 2$.
- **Ex. 19–22** — reading integrals backwards. Decide first whether the integrand is $\pi r^2$ (disk or washer) or $2\pi(\text{radius})(\text{height})$ (shell); the radius then tells you the axis. In 22, $6 - y$ is a distance to the line $y = 6$.
- **Ex. 23, 25** — cross-sections that are not disks: write the side length as a function of the slicing variable, then the area.
- **Ex. 28** — the classic split: work to lift the elevator (constant force) plus work to wind up the cable (each piece of cable moves a different distance).
- **Ex. 29** — pumping. A thin horizontal layer at height $y$ has radius $x = 2\sqrt{y}$ and must rise $4 - y$ feet; water weighs $62.5$ lb/ft³. Part (b) gives an equation in the unknown remaining depth that you solve with a graph.
- **Ex. 31** — a conceptual one: combine the average value formula with the Fundamental Theorem (or the Mean Value Theorem for Integrals).

**Traps worth naming.**
1. Washer area is $\pi(R^2 - r^2)$, not $\pi(R - r)^2$.
2. "Top minus bottom" for $dx$, "right minus left" for $dy$; a sign error turns an area negative.
3. In work problems, distances are measured to where the water or cable has to *go*, not from the origin.
4. Units: newtons times meters give joules; pounds times feet give foot-pounds. In Exercise 27, convert centimeters to meters before finding $k$.

---

*End of the Chapter 6 Review. The next unit is Chapter 6 Problems Plus (pp. 448–449).*
