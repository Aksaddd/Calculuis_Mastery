# Section 14.1 — Exercises

*Covers pp. 865–870 of the book (PDF pp. 893–898). Full set: Exercises 1–75. I keep Stewart's numbering, groupings and the mathematics of each problem; the instructions are restated briefly in my own words, so check the book for the exact phrasing.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Functions given by tables and models (Exercises 1–5)

**1.** Example 2 introduced the wind-chill index $W = f(T, v)$, where $T$ is the actual temperature (°C) and $v$ the wind speed (km/h); use Table 1 of that example.
(a) Find $f(-15, 40)$ and say what it means.
(b) Put into words the question "for which $v$ is $f(-20, v) = -30$?", then answer it.
(c) Put into words the question "for which $T$ is $f(T, 20) = -49$?", then answer it.
(d) What does the one-variable function $W = f(-5, v)$ represent? Describe how it behaves.
(e) What does the function $W = f(T, 50)$ represent? Describe how it behaves.

**2.** The temperature–humidity index (humidex) $I$ is the perceived air temperature when the actual temperature is $T$ (°F) and the relative humidity is $h$ (%), so $I = f(T, h)$. Table 3 is an excerpt of values from NOAA.

**Table 3 — Apparent temperature $I = f(T, h)$: rows are actual temperature $T$ (°F), columns are relative humidity $h$ (%)**

| $T \backslash h$ | 20 | 30 | 40 | 50 | 60 | 70 |
|---|---|---|---|---|---|---|
| 80 | 77 | 78 | 79 | 81 | 82 | 83 |
| 85 | 82 | 84 | 86 | 88 | 90 | 93 |
| 90 | 87 | 90 | 93 | 96 | 100 | 106 |
| 95 | 93 | 96 | 101 | 107 | 114 | 124 |
| 100 | 99 | 104 | 110 | 120 | 132 | 144 |

(a) Find $f(95, 70)$ and interpret it.
(b) For which $h$ is $f(90, h) = 100$?
(c) For which $T$ is $f(T, 50) = 88$?
(d) Interpret the functions $I = f(80, h)$ and $I = f(100, h)$, and compare how they behave as $h$ varies.

**3.** For the Cobb–Douglas function $P(L, K) = 1.01L^{0.75}K^{0.25}$ of Example 3, verify that doubling both labour and capital doubles production. Is the same true for the general form $P(L, K) = bL^{\alpha}K^{1-\alpha}$?

**4.** The wind-chill index of Example 2 is modelled by
$$W(T, v) = 13.12 + 0.6215T - 11.37v^{0.16} + 0.3965Tv^{0.16}$$
Check how well this formula reproduces Table 1 for a few choices of $T$ and $v$.

**5.** `[HINT]` Wave height $h$ (feet) on the open sea depends on the wind speed $v$ (knots) and on the time $t$ (hours) the wind has blown at that speed: $h = f(v, t)$. Values are given in Table 4.

**Table 4 — Wave height $h = f(v, t)$ in feet: rows are wind speed $v$ (knots), columns are duration $t$ (hours)**

| $v \backslash t$ | 5 | 10 | 15 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|---|---|
| 10 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| 15 | 4 | 4 | 5 | 5 | 5 | 5 | 5 |
| 20 | 5 | 7 | 8 | 8 | 9 | 9 | 9 |
| 30 | 9 | 13 | 16 | 17 | 18 | 19 | 19 |
| 40 | 14 | 21 | 25 | 28 | 31 | 33 | 33 |
| 50 | 19 | 29 | 36 | 40 | 45 | 48 | 50 |
| 60 | 24 | 37 | 47 | 54 | 62 | 67 | 69 |

(a) Find $f(40, 15)$ and interpret it.
(b) What does $h = f(30, t)$ represent? Describe its behaviour.
(c) What does $h = f(v, 30)$ represent? Describe its behaviour.

## Evaluating, domains and ranges (Exercises 6–10)

**6.** Let $f(x, y) = \ln(x + y - 1)$.
(a) Evaluate $f(1, 1)$. (b) Evaluate $f(e, 1)$.
(c) Find and sketch the domain of $f$. (d) Find the range of $f$.

**7.** Let $f(x, y) = x^2e^{3xy}$.
(a) Evaluate $f(2, 0)$. (b) Find the domain of $f$. (c) Find the range of $f$.

**8.** Find and sketch the domain of $f(x, y) = \sqrt{1 + x - y^2}$, and find its range.

**9.** Let $f(x, y, z) = e^{\sqrt{z - x^2 - y^2}}$.
(a) Evaluate $f(2, -1, 6)$. (b) Find the domain of $f$. (c) Find the range of $f$.

**10.** Let $g(x, y, z) = \ln(25 - x^2 - y^2 - z^2)$.
(a) Evaluate $g(2, -2, 4)$. (b) Find the domain of $g$. (c) Find the range of $g$.

## Find and sketch the domain (Exercises 11–20)

**11–20.** Find the domain of the function and sketch it.

**11.** $f(x, y) = \sqrt{x + y}$

**12.** $f(x, y) = \sqrt{xy}$

**13.** `[HINT]` $f(x, y) = \ln(9 - x^2 - 9y^2)$

**14.** $f(x, y) = \sqrt{y - x}\,\ln(y + x)$

**15.** $f(x, y) = \sqrt{1 - x^2} - \sqrt{1 - y^2}$

**16.** $f(x, y) = \sqrt{y} + \sqrt{25 - x^2 - y^2}$

**17.** `[HINT]` $f(x, y) = \dfrac{\sqrt{y - x^2}}{1 - x^2}$

**18.** $f(x, y) = \arcsin(x^2 + y^2 - 2)$

**19.** $f(x, y, z) = \sqrt{1 - x^2 - y^2 - z^2}$

**20.** $f(x, y, z) = \ln(16 - 4x^2 - 4y^2 - z^2)$

## Sketch the graph (Exercises 21–29)

**21–29.** Sketch the graph of the function.

**21.** $f(x, y) = 3$

**22.** $f(x, y) = y$

**23.** `[HINT]` $f(x, y) = 10 - 4x - 5y$

**24.** $f(x, y) = \cos x$

**25.** $f(x, y) = y^2 + 1$

**26.** $f(x, y) = 3 - x^2 - y^2$

**27.** $f(x, y) = 4x^2 + y^2 + 1$

**28.** $f(x, y) = \sqrt{16 - x^2 - 16y^2}$

**29.** $f(x, y) = \sqrt{x^2 + y^2}$

## Reading graphs and contour maps (Exercises 30–38)

**30.** `[HINT]` Match each function with its graph (I–VI), giving reasons. (Parts (b), (c) and (f) carry the hint box.)
(a) $f(x, y) = |x| + |y|$  (b) $f(x, y) = |xy|$
(c) $f(x, y) = \dfrac{1}{1 + x^2 + y^2}$  (d) $f(x, y) = (x^2 - y^2)^2$
(e) $f(x, y) = (x - y)^2$  (f) $f(x, y) = \sin(|x| + |y|)$

> **Figure (Exercise 30) — Graphs I–VI.** I: a single smooth peak above the origin that flattens out to a low plain. II: a smooth valley (a trough) running diagonally, rising steeply on both sides. III: a rippled, sharp-edged surface of square "terraces" of crests and troughs. IV: a surface that is zero along two crossing diagonal lines and bulges up into four lobes between them. V: a surface pinned at height zero along both axes and rising toward the four corners, with creases along the axes. VI: an upside-down square pyramid, an inverted point at the origin with flat faces.

```plot
{ "type": "3d", "title": "Exercise 30 — graph I", "width": 340, "height": 280, "box": {"x": [-3, 3], "y": [-3, 3], "z": [0, 1]},
  "surfaces": [{"fn": "1/(1 + x*x + y*y)", "x": [-3, 3], "y": [-3, 3], "grid": 26, "color": "#d1735b"}] }
```

```plot
{ "type": "3d", "title": "Exercise 30 — graph II", "width": 340, "height": 280, "box": {"x": [-2, 2], "y": [-2, 2], "z": [0, 16]},
  "surfaces": [{"fn": "(x - y)*(x - y)", "x": [-2, 2], "y": [-2, 2], "grid": 24, "color": "#5bb08f"}] }
```

```plot
{ "type": "3d", "title": "Exercise 30 — graph III", "width": 340, "height": 280, "box": {"x": [-8, 8], "y": [-8, 8], "z": [-1, 1]},
  "surfaces": [{"fn": "sin(abs(x) + abs(y))", "x": [-8, 8], "y": [-8, 8], "grid": 40, "color": "#b07ad1"}] }
```

```plot
{ "type": "3d", "title": "Exercise 30 — graph IV", "width": 340, "height": 280, "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 5]},
  "surfaces": [{"fn": "(x*x - y*y)*(x*x - y*y)", "x": [-1.5, 1.5], "y": [-1.5, 1.5], "grid": 28, "color": "#c9b84a"}] }
```

```plot
{ "type": "3d", "title": "Exercise 30 — graph V", "width": 340, "height": 280, "box": {"x": [-2, 2], "y": [-2, 2], "z": [0, 4]},
  "surfaces": [{"fn": "abs(x*y)", "x": [-2, 2], "y": [-2, 2], "grid": 24, "color": "#5b8fd1"}] }
```

```plot
{ "type": "3d", "title": "Exercise 30 — graph VI", "width": 340, "height": 280, "box": {"x": [-2, 2], "y": [-2, 2], "z": [0, 4]},
  "surfaces": [{"fn": "abs(x) + abs(y)", "x": [-2, 2], "y": [-2, 2], "grid": 24, "color": "#d1735b"}] }
```

**31.** Use the contour map of $f$ shown to estimate $f(-3, 3)$ and $f(3, -2)$. What does the map tell you about the shape of the graph?

> **Figure (Exercise 31) — Contour map on a unit grid.** Grid lines every unit, with $x$ and $y$ marked at $1$ near the origin. The level curves are large circular arcs, all centred far below and to the left of the picture, labelled $70, 60, 50, 40$ going from upper left toward the right, and $30, 20, 10$ continuing down the lower right. The curves are roughly evenly spaced, so the function decreases at a fairly steady rate as you move down and to the right, away from a high point off the upper left of the picture. *(Read exact positions off the book figure.)*

**32.** Of the two contour maps shown, one belongs to a function $f$ whose graph is a cone and the other to a function $g$ whose graph is a paraboloid. Which is which? Explain.

> **Figure (Exercise 32) — Two contour maps of concentric circles.** Map I: circles about the origin with **equal** spacing between successive radii. Map II: circles about the origin that are widely spaced near the centre and get **closer together** toward the outside. (Both drawn for equally spaced levels.)

```plot
{ "title": "Exercise 32 — map I", "width": 300, "height": 300, "xRange": [-6.5, 6.5], "yRange": [-6.5, 6.5],
  "curves": [{"polar": "1", "t": [0, 6.2832], "color": "#d63384"}, {"polar": "2", "t": [0, 6.2832], "color": "#d63384"},
             {"polar": "3", "t": [0, 6.2832], "color": "#d63384"}, {"polar": "4", "t": [0, 6.2832], "color": "#d63384"},
             {"polar": "5", "t": [0, 6.2832], "color": "#d63384"}, {"polar": "6", "t": [0, 6.2832], "color": "#d63384"}] }
```

```plot
{ "title": "Exercise 32 — map II", "width": 300, "height": 300, "xRange": [-6.5, 6.5], "yRange": [-6.5, 6.5],
  "curves": [{"polar": "sqrt(6)*0.4", "t": [0, 6.2832], "color": "#d63384"}, {"polar": "sqrt(6)*1", "t": [0, 6.2832], "color": "#d63384"},
             {"polar": "sqrt(12)", "t": [0, 6.2832], "color": "#d63384"}, {"polar": "sqrt(18)", "t": [0, 6.2832], "color": "#d63384"},
             {"polar": "sqrt(24)", "t": [0, 6.2832], "color": "#d63384"}, {"polar": "sqrt(30)", "t": [0, 6.2832], "color": "#d63384"},
             {"polar": "sqrt(36)", "t": [0, 6.2832], "color": "#d63384"}] }
```

**33.** `[HINT]` Find the points $A$ and $B$ on the map of Lonesome Mountain (Figure 12). Describe the terrain near $A$ and near $B$.

**34.** Sketch a rough contour map for the function whose graph is shown.

> **Figure (Exercise 34) — A surface with two peaks.** Over a square, a flat plain rises into two tall, rounded peaks of slightly different heights, standing close together near the centre and separated by a saddle-shaped dip.

```plot
{ "type": "3d", "title": "Exercise 34 — a two-peaked surface (sketch)", "width": 420, "height": 340, "box": {"x": [-3, 3], "y": [-3, 3], "z": [0, 1.1]},
  "surfaces": [{"fn": "exp(-((x+0.8)*(x+0.8) + y*y)*1.5) + 0.85*exp(-((x-0.8)*(x-0.8) + y*y)*1.5)", "x": [-3, 3], "y": [-3, 3], "grid": 34, "color": "#c9b84a"}] }
```

*(An approximation of the book's picture, for orientation only.)*

**35–38.** A contour map of a function is shown. Use it to sketch the graph of $f$ roughly.

**35.** 

> **Figure (Exercise 35) — Concentric circles crowding toward the centre.** Circles about the origin, labelled $11, 12, 13, 14$ from the inside out near the top; the circles get much closer together near the origin and spread out farther away.

```plot
{ "title": "Exercise 35 — contour map (sketch)", "width": 320, "height": 320, "xRange": [-6, 6], "yRange": [-6, 6],
  "curves": [{"polar": "0.25", "t": [0, 6.2832], "color": "#d63384"}, {"polar": "0.5", "t": [0, 6.2832], "color": "#d63384"},
             {"polar": "0.85", "t": [0, 6.2832], "color": "#d63384"}, {"polar": "1.3", "t": [0, 6.2832], "color": "#d63384"},
             {"polar": "1.9", "t": [0, 6.2832], "color": "#d63384"}, {"polar": "2.7", "t": [0, 6.2832], "color": "#d63384"},
             {"polar": "3.7", "t": [0, 6.2832], "color": "#d63384"}, {"polar": "5", "t": [0, 6.2832], "color": "#d63384"}] }
```

**36.** 

> **Figure (Exercise 36) — Nested parabola-like curves opening upward.** U-shaped curves symmetric about the $y$-axis, stacked one above another; the upper ones are labelled $-8, -6, -4$ and a lower one $8$, with the lowest U touching near the $x$-axis.

**37.** 

> **Figure (Exercise 37) — Curves in the first quadrant split by the line $y = x$.** The diagonal $y = x$ is drawn and labelled $0$; above it, curves hugging the $y$-axis are labelled $1, 2, 3, 4, 5$ moving up and left; below it, curves hugging the $x$-axis are labelled $1, 2, 3, 4, 5$ moving right. The $x$- and $y$-axes are also labelled $0$.

**38.** 

> **Figure (Exercise 38) — Nested diamonds.** Squares rotated 45° (diamonds) centred at the origin; the labels alternate in sign, with $3, 2, 1, 0$ on one side of the origin and $-1, -2, -3$ on the other, suggesting a surface that oscillates as you move outward from the origin along diamond-shaped rings.

## Drawing contour maps (Exercises 39–48)

**39–46.** Draw a contour map of the function, showing several level curves.

**39.** $f(x, y) = (y - 2x)^2$

**40.** $f(x, y) = x^3 - y$

**41.** $f(x, y) = y - \ln x$

**42.** $f(x, y) = e^{y/x}$

**43.** `[HINT]` $f(x, y) = ye^x$

**44.** $f(x, y) = y\sec x$

**45.** $f(x, y) = \sqrt{y^2 - x^2}$

**46.** $f(x, y) = y/(x^2 + y^2)$

**47–48.** Sketch both a contour map and a graph of the function, and compare them.

**47.** $f(x, y) = x^2 + 9y^2$

**48.** $f(x, y) = \sqrt{36 - 9x^2 - 4y^2}$

## Applications of level curves (Exercises 49–50)

**49.** A thin metal plate in the $xy$-plane has temperature $T(x, y)$ at $(x, y)$. Its level curves are called *isothermals* (the temperature is the same at every point of one). Sketch some isothermals for
$$T(x, y) = \frac{100}{1 + x^2 + 2y^2}$$

**50.** If $V(x, y)$ is the electric potential at $(x, y)$ in the $xy$-plane, its level curves are called *equipotential curves*. Sketch some equipotential curves for $V(x, y) = c\big/\sqrt{r^2 - x^2 - y^2}$, where $c$ is a positive constant.

## Computer graphs (Exercises 51–54)

**51–54.** `[GRAPH]` Graph the function by computer from several domains and viewpoints and keep the view you find most informative. If your software draws level curves, plot some for the same function and compare them with the graph.

**51.** `[GRAPH]` $f(x, y) = e^{-x^2} + e^{-2y^2}$

**52.** `[GRAPH]` $f(x, y) = (1 - 3x^2 + y^2)e^{1 - x^2 - y^2}$

**53.** `[GRAPH]` $f(x, y) = xy^2 - x^3$ (monkey saddle)

**54.** `[GRAPH]` $f(x, y) = xy^3 - yx^3$ (dog saddle)

## Matching graphs and contour maps (Exercises 55–60)

**55–60.** Match each function (a) with its graph (A–F, on p. 869) and (b) with its contour map (I–VI). Give reasons.

**55.** `[HINT]` $z = \sin(xy)$

**56.** $z = e^x\cos y$

**57.** $z = \sin(x - y)$

**58.** $z = \sin x - \sin y$

**59.** $z = (1 - x^2)(1 - y^2)$

**60.** $z = \dfrac{x - y}{1 + x^2 + y^2}$

> **Figure (Exercises 55–60) — Graphs A–F.** A: a surface of tall, sharp sheets that grow rapidly in one horizontal direction and alternate up and down in the other. B: a bowl-like surface with a central dome-shaped hollow and edges that curl up at the corners and down at the middles of the sides. C: a choppy, high-frequency rippled surface whose ripples get tighter away from the axes. D: a smooth surface with one rounded hump and one rounded hollow on opposite sides of the origin, flattening out far away. E: a regular egg-crate pattern of bumps and dips. F: long parallel ridges and valleys running diagonally.

> **Figure (Exercises 55–60) — Contour maps I–VI.** I: parallel diagonal straight lines. II: families of hyperbolas in all four quadrants, with the axes as level curves. III: a lattice of small closed loops arranged in a checkerboard. IV: U-shaped curves opening to the right, stacked in horizontal bands. V: circles all passing through or crowding toward the origin, in two families on either side of a diagonal line (a "dipole" pattern). VI: a central closed curve surrounded by curves that bend around the four corners of a square.

```plot
{ "title": "Contour map I (parallel diagonal lines)", "width": 280, "height": 280, "xRange": [-5, 5], "yRange": [-5, 5],
  "curves": [{"fn": "x - 4", "color": "#d63384"}, {"fn": "x - 2.4", "color": "#d63384"}, {"fn": "x - 0.8", "color": "#d63384"},
             {"fn": "x + 0.8", "color": "#d63384"}, {"fn": "x + 2.4", "color": "#d63384"}, {"fn": "x + 4", "color": "#d63384"}] }
```

```plot
{ "title": "Contour map II (hyperbolas, axes as a level curve)", "width": 280, "height": 280, "xRange": [-4, 4], "yRange": [-4, 4],
  "lines": [{"type": "horizontal", "y": 0, "color": "#d63384"}, {"type": "vertical", "x": 0, "color": "#d63384"}],
  "curves": [{"fn": "1/x", "domain": [0.25, 4], "color": "#d63384"}, {"fn": "1/x", "domain": [-4, -0.25], "color": "#d63384"},
             {"fn": "-1/x", "domain": [0.25, 4], "color": "#d63384"}, {"fn": "-1/x", "domain": [-4, -0.25], "color": "#d63384"},
             {"fn": "3/x", "domain": [0.75, 4], "color": "#d63384"}, {"fn": "3/x", "domain": [-4, -0.75], "color": "#d63384"},
             {"fn": "-3/x", "domain": [0.75, 4], "color": "#d63384"}, {"fn": "-3/x", "domain": [-4, -0.75], "color": "#d63384"}] }
```

*(Only maps I and II are redrawn; III–VI are described above. Look at the book's page 869 for the exact pictures before matching.)*

## Level surfaces (Exercises 61–64)

**61–64.** Describe the level surfaces of the function.

**61.** `[HINT]` $f(x, y, z) = x + 3y + 5z$

**62.** $f(x, y, z) = x^2 + 3y^2 + 5z^2$

**63.** $f(x, y, z) = x^2 - y^2 + z^2$

**64.** $f(x, y, z) = x^2 - y^2$

## Transforming graphs (Exercises 65–66)

**65–66.** Explain how the graph of $g$ is obtained from the graph of $f$.

**65.** `[HINT]` (a) $g(x, y) = f(x, y) + 2$  (b) $g(x, y) = 2f(x, y)$
(c) $g(x, y) = -f(x, y)$  (d) $g(x, y) = 2 - f(x, y)$

**66.** (a) $g(x, y) = f(x - 2, y)$  (b) $g(x, y) = f(x, y + 2)$
(c) $g(x, y) = f(x + 3, y - 4)$

## Computer investigations (Exercises 67–75)

**67–68.** `[GRAPH]` Graph the function by computer from several domains and viewpoints, choosing a view that shows the "peaks and valleys" well. Does the function have a maximum value? Can you spot points that look like "local maximum points"? "Local minimum points"?

**67.** `[GRAPH]` $f(x, y) = 3x - x^4 - 4y^2 - 10xy$

**68.** `[GRAPH]` $f(x, y) = xye^{-x^2-y^2}$

**69–70.** `[GRAPH]` Graph the function by computer from several domains and viewpoints. Comment on its limiting behaviour: what happens when both $x$ and $y$ become large, and what happens as $(x, y)$ approaches the origin?

**69.** `[GRAPH]` $f(x, y) = \dfrac{x + y}{x^2 + y^2}$

**70.** `[GRAPH]` $f(x, y) = \dfrac{xy}{x^2 + y^2}$

**71.** `[GRAPH]` Use a computer to explore the family $f(x, y) = e^{cx^2 + y^2}$. How does the shape of the graph depend on $c$?

**72.** `[GRAPH]` Use a computer to explore the family of surfaces
$$z = (ax^2 + by^2)e^{-x^2-y^2}$$
How does the shape depend on the numbers $a$ and $b$?

**73.** `[GRAPH]` Use a computer to explore the family of surfaces $z = x^2 + y^2 + cxy$. In particular, find the transitional values of $c$ at which the surface changes from one type of quadric surface to another.

**74.** `[GRAPH]` Graph the functions
$$f(x, y) = \sqrt{x^2 + y^2},\quad f(x, y) = e^{\sqrt{x^2 + y^2}},\quad f(x, y) = \ln\sqrt{x^2 + y^2},$$
$$f(x, y) = \sin\!\left(\sqrt{x^2 + y^2}\right),\quad\text{and}\quad f(x, y) = \frac{1}{\sqrt{x^2 + y^2}}$$
In general, if $g$ is a function of one variable, how is the graph of $f(x, y) = g\!\left(\sqrt{x^2 + y^2}\right)$ obtained from the graph of $g$?

**75.** `[GRAPH]` (a) Show that taking logarithms turns the general Cobb–Douglas function $P = bL^{\alpha}K^{1-\alpha}$ into
$$\ln\frac{P}{K} = \ln b + \alpha\ln\frac{L}{K}$$
(b) With $x = \ln(L/K)$ and $y = \ln(P/K)$, the equation in (a) becomes the line $y = \alpha x + \ln b$. Use Table 2 (Example 3) to tabulate $\ln(L/K)$ and $\ln(P/K)$ for 1899–1922, then use a calculator or computer to find the least-squares regression line through the points $(\ln(L/K), \ln(P/K))$.
(c) Deduce that the Cobb–Douglas function is $P = 1.01L^{0.75}K^{0.25}$.

---

## Study guide

**Must-do list.**

- **1, 5 (tables).** Reading a row versus a column of a two-variable table is the mental model for partial derivatives in Section 14.3. Do (d)/(e) of Exercise 1 carefully: describe the trend *and* how fast it changes.
- **3 and 75 (Cobb–Douglas).** Exercise 3 is constant returns to scale: $P(2L, 2K) = b\,2^{\alpha}2^{1-\alpha}L^{\alpha}K^{1-\alpha} = 2P$, where $b$ is the scale constant and $\alpha$ the labour exponent. Exercise 75 is the log-linear regression trick used all over economics and finance.
- **11–20 (domains).** At least 13, 14, 17, 18 and 20. Every one reduces to "which inequalities must hold?", followed by sketching a region bounded by lines, parabolas, ellipses or circles. Decide carefully whether each boundary is included (solid) or not (dashed).
- **23, 26, 28, 29 (graphs).** A plane via intercepts, a paraboloid, a half-ellipsoid and a cone: the four basic shapes you will meet over and over.
- **30, 32, 55–60 (matching).** Matching trains you to read level-curve spacing: equally spaced circles mean a cone, circles crowding outward mean a paraboloid. Use features that cannot be faked: symmetry, sign, behaviour on the axes, periodicity, and what happens far away.
- **39–46 (contour maps).** At least 41, 43 and 46: solve $f(x, y) = k$ for $y$ when you can, so each level curve becomes a familiar curve.
- **61–64 (level surfaces).** Recognize planes, ellipsoids, hyperboloids and cylinders from Section 12.6.
- **65–66 (transformations).** The two-variable version of shifting and stretching graphs: adding to the output moves the surface vertically, changing the inputs moves it horizontally.

**Common traps.** Forgetting that a logarithm needs a *strictly* positive argument (dashed boundary); squaring an equation such as $z = \sqrt{\cdots}$ and forgetting the restriction $z \ge 0$; and reading contour spacing backwards (close curves mean **steep**, not flat).
