# Section 8.3 — Exercises

*Covers pp. 547–549 of the book (PDF pp. 575–577). Full set: Exercises 1–48. Stewart groups them by topic (hydrostatic force, point masses, centroids, Pappus); I preserve his groupings and numbering, restating each problem with all of its data.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

*Conventions for every hydrostatic problem: water has weight density $\delta = 62.5\ \text{lb/ft}^3$ in US units and mass density $\rho = 1000\ \text{kg/m}^3$ in SI units, with $g = 9.8\ \text{m/s}^2$. In the figures below the water surface is the line $y = 0$ and the plate is shaded.*

---

## Tanks: pressure and force (Exercises 1–2)

**1.** A full aquarium measures 5 ft long, 2 ft wide and 3 ft deep. Find (a) the hydrostatic pressure on its bottom, (b) the hydrostatic force on its bottom, and (c) the hydrostatic force on one end.

**2.** A tank 8 m long, 4 m wide and 2 m high holds kerosene (density $820\ \text{kg/m}^3$) to a depth of 1.5 m. Find (a) the hydrostatic pressure on the bottom, (b) the hydrostatic force on the bottom, and (c) the hydrostatic force on one end.

---

## Vertical plates of given shape (Exercises 3–11)

**3–11.** Each figure shows a vertical plate that is submerged, or partly submerged, in water. Describe a Riemann sum that approximates the hydrostatic force on one side of the plate, then write the force as an integral and evaluate it.

**3.** A rectangle 6 ft wide and 4 ft tall whose top edge is 2 ft below the surface.

```plot
{ "title": "Exercise 3", "width": 360, "height": 260, "xRange": [-1, 7], "yRange": [-7, 1], "xStep": 1, "yStep": 1, "yLabel": "height (ft)",
  "fills": [{"polygon": [[0,-2],[6,-2],[6,-6],[0,-6]], "color": "#5b8fd1", "opacity": 0.4}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2"}],
  "annotations": [{"x": 3, "y": -6.5, "text": "6 ft"}, {"x": -0.6, "y": -4, "text": "4 ft"}, {"x": 3, "y": -1, "text": "2 ft"}] }
```

**4.** A right triangle with a horizontal top leg 4 ft long, 1 ft below the surface, and a vertical leg 3 ft long hanging down from its left end.

```plot
{ "title": "Exercise 4", "width": 360, "height": 260, "xRange": [-1, 5], "yRange": [-5, 1], "xStep": 1, "yStep": 1, "yLabel": "height (ft)",
  "fills": [{"polygon": [[0,-1],[4,-1],[0,-4]], "color": "#5b8fd1", "opacity": 0.4}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2"}],
  "annotations": [{"x": 2, "y": -0.6, "text": "4 ft"}, {"x": -0.6, "y": -2.5, "text": "3 ft"}, {"x": 0.3, "y": -0.5, "text": "1 ft"}] }
```

**5.** A semicircular plate of diameter 6 m, flat edge on top and horizontal, with the flat edge 1 m *above* the water surface.

```plot
{ "title": "Exercise 5", "width": 360, "height": 260, "xRange": [-4, 4], "yRange": [-3, 2], "xStep": 1, "yStep": 1, "yLabel": "height (m)",
  "fills": [{"fn": "1", "fn2": "1 - sqrt(9 - x*x)", "domain": [-3, 3], "color": "#5b8fd1", "opacity": 0.4}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2"}],
  "annotations": [{"x": 0, "y": 1.4, "text": "6 m"}, {"x": 3.4, "y": 0.5, "text": "1 m"}] }
```

**6.** A triangle with its apex at the water surface and a horizontal base 4 m wide at depth 5 m.

```plot
{ "title": "Exercise 6", "width": 320, "height": 300, "xRange": [-3, 3], "yRange": [-6, 1], "xStep": 1, "yStep": 1, "yLabel": "height (m)",
  "fills": [{"polygon": [[0,0],[2,-5],[-2,-5]], "color": "#5b8fd1", "opacity": 0.4}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2"}],
  "annotations": [{"x": 0, "y": -5.5, "text": "4 m"}, {"x": 2.5, "y": -2.5, "text": "5 m"}] }
```

**7.** `[HINT]` An equilateral triangle with sides 2 m, one side lying along the water surface and the opposite vertex pointing down.

```plot
{ "title": "Exercise 7", "width": 320, "height": 260, "xRange": [-2, 2], "yRange": [-2.2, 0.6], "xStep": 1, "yStep": 0.5, "yLabel": "height (m)",
  "fills": [{"polygon": [[-1,0],[1,0],[0,-1.7321]], "color": "#5b8fd1", "opacity": 0.4}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2"}],
  "annotations": [{"x": 0, "y": 0.3, "text": "2 m"}, {"x": -0.9, "y": -0.9, "text": "2 m"}, {"x": 0.9, "y": -0.9, "text": "2 m"}] }
```

**8.** An isosceles trapezoid 4 m wide at the top and 2 m wide at the bottom, 2 m tall, whose top edge is 1 m above the water surface (so its lower 1 m is submerged).

```plot
{ "title": "Exercise 8", "width": 360, "height": 260, "xRange": [-3, 3], "yRange": [-1.6, 1.6], "xStep": 1, "yStep": 0.5, "yLabel": "height (m)",
  "fills": [{"polygon": [[-2,1],[2,1],[1,-1],[-1,-1]], "color": "#5b8fd1", "opacity": 0.4}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2"}],
  "annotations": [{"x": 0, "y": 1.3, "text": "4 m"}, {"x": 0, "y": -1.3, "text": "2 m"}, {"x": 2.5, "y": 0.5, "text": "1 m"}, {"x": 2.5, "y": -0.5, "text": "1 m"}] }
```

**9.** A semicircular plate of diameter 10 ft with its flat edge on the bottom, curved side up, its highest point 2 ft below the surface.

```plot
{ "title": "Exercise 9", "width": 380, "height": 260, "xRange": [-6, 6], "yRange": [-8, 1], "xStep": 2, "yStep": 1, "yLabel": "height (ft)",
  "fills": [{"fn": "-7 + sqrt(max(0, 25 - x*x))", "fn2": "-7", "domain": [-5, 5], "color": "#5b8fd1", "opacity": 0.4}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2"}],
  "annotations": [{"x": 0, "y": -7.5, "text": "10 ft"}, {"x": 0.8, "y": -1, "text": "2 ft"}] }
```

**10.** A square of side $a$ standing on a corner, with one diagonal vertical and the top corner at the water surface.

```plot
{ "title": "Exercise 10 (drawn with a = 1)", "width": 320, "height": 300, "xRange": [-1.2, 1.2], "yRange": [-1.7, 0.4], "xStep": 0.5, "yStep": 0.5, "yLabel": "height",
  "fills": [{"polygon": [[0,0],[0.7071,-0.7071],[0,-1.4142],[-0.7071,-0.7071]], "color": "#5b8fd1", "opacity": 0.4}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2"}],
  "annotations": [{"x": -0.5, "y": -0.2, "text": "a"}, {"x": 0.5, "y": -0.2, "text": "a"}, {"x": -0.5, "y": -1.2, "text": "a"}, {"x": 0.5, "y": -1.2, "text": "a"}] }
```

**11.** An isosceles trapezoid whose top edge, of length $2a$, lies along the surface, whose bottom edge has length $a$, and whose height is $h$.

```plot
{ "title": "Exercise 11 (drawn with a = 2, h = 2)", "width": 360, "height": 240, "xRange": [-3, 3], "yRange": [-2.6, 0.6], "xStep": 1, "yStep": 1, "yLabel": "height",
  "fills": [{"polygon": [[-2,0],[2,0],[1,-2],[-1,-2]], "color": "#5b8fd1", "opacity": 0.4}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2"}],
  "annotations": [{"x": 0, "y": 0.3, "text": "2a"}, {"x": 0, "y": -2.3, "text": "a"}, {"x": 2.2, "y": -1, "text": "h"}] }
```

---

## Tanks, troughs, dams and pools (Exercises 12–20)

**12.** The ends of a large tank have the shape of the region between $y = \tfrac12x^2$ and $y = 12$ (in feet). The tank holds gasoline (weight density $42.0\ \text{lb/ft}^3$) to a depth of 8 ft. Find the hydrostatic force on one end.

```plot
{ "title": "Exercise 12 — tank end; gasoline to depth 8 (up to y = 8)", "width": 400, "height": 300, "xRange": [-6, 6], "yRange": [0, 13], "xStep": 1, "yStep": 2,
  "fills": [{"fn": "8", "fn2": "x*x/2", "domain": [-4, 4], "color": "#d9a441", "opacity": 0.4}],
  "curves": [{"fn": "x*x/2", "domain": [-4.899, 4.899], "label": "y = x²/2"}, {"fn": "12", "domain": [-4.899, 4.899], "color": "#333"}],
  "lines": [{"type": "horizontal", "y": 8, "color": "#b07a1a", "dash": "5 4"}] }
```

**13.** `[HINT]` A trough holds a liquid of density $840\ \text{kg/m}^3$. Its ends are equilateral triangles with 8 m sides, vertex at the bottom. Find the hydrostatic force on one end.

**14.** A vertical dam contains a semicircular gate. The dam face is 12 m high, the water stands 2 m below its top, and the gate is a semicircle of diameter 4 m sitting on the bottom with its flat side down. Find the hydrostatic force on the gate.

```plot
{ "title": "Exercise 14 — semicircular gate (diameter 4 m) at the foot of the dam", "width": 360, "height": 360, "xRange": [-6, 6], "yRange": [-1, 13], "xStep": 2, "yStep": 2, "yLabel": "height above bottom (m)",
  "fills": [{"polygon": [[-4,0],[4,0],[4,10],[-4,10]], "color": "#5b8fd1", "opacity": 0.22},
            {"fn": "sqrt(max(0, 4 - x*x))", "domain": [-2, 2], "color": "#d65f8a", "opacity": 0.5}],
  "curves": [{"data": [[-4,12],[-4,0],[4,0],[4,12]], "mode": "line", "color": "#333"}],
  "lines": [{"type": "horizontal", "y": 10, "color": "#1f6fb2", "dash": "5 4"}],
  "annotations": [{"x": 5, "y": 11, "text": "2 m"}, {"x": -5, "y": 6, "text": "12 m"}, {"x": 0, "y": -0.6, "text": "4 m"}, {"x": 2.8, "y": 10.5, "text": "water level"}] }
```

**15.** A cube with 20 cm edges rests on the bottom of an aquarium in water 1 m deep. Estimate the hydrostatic force on (a) the top of the cube and (b) one of its sides.

**16.** A dam leans at $30^\circ$ from the vertical. Its face is an isosceles trapezoid 100 ft wide at the top and 50 ft wide at the bottom, with slant height 70 ft. Find the hydrostatic force on the dam when the reservoir is full.

**17.** A swimming pool is 20 ft wide and 40 ft long; its bottom is an inclined plane running from depth 3 ft at the shallow end to 9 ft at the deep end. With the pool full, estimate the hydrostatic force on (a) the shallow end, (b) the deep end, (c) one side, and (d) the bottom.

**18.** A plate is immersed vertically in a fluid of density $\rho$; at depth $x$ m below the surface its width is $w(x)$. If the plate's top is at depth $a$ and its bottom at depth $b$, show that the hydrostatic force on one side is
$$F = \int_a^b \rho g x\,w(x)\,dx.$$

**19.** An irregular vertical plate is submerged in water. Its width was measured at several depths, as listed below. Estimate the water's force on the plate with Simpson's Rule.

**Table — Exercise 19: widths of the plate**

| Depth (m) | 2.0 | 2.5 | 3.0 | 3.5 | 4.0 | 4.5 | 5.0 |
|---|---|---|---|---|---|---|---|
| Plate width (m) | 0 | 0.8 | 1.7 | 2.4 | 2.9 | 3.3 | 3.6 |

**20.** (a) Using the formula of Exercise 18, show that
$$F = (\rho g\bar x)A,$$
where $\bar x$ is the $x$-coordinate (the depth) of the plate's centroid and $A$ is its area. So the force on a vertical plane region equals the force it would feel lying horizontally at the depth of its centroid.
(b) Use part (a) to solve Exercise 10 a second way.

---

## Point masses (Exercises 21–24)

**21–22.** Point masses $m_i$ lie on the $x$-axis as shown. Find the moment $M$ of the system about the origin and the center of mass $\bar x$.

**21.** $m_1 = 40$ at $x = 2$ and $m_2 = 30$ at $x = 5$.

```plot
{ "title": "Exercise 21", "width": 400, "height": 140, "xRange": [-1, 7], "yRange": [-1, 1], "xStep": 1, "yStep": 1, "yLabel": "",
  "points": [{"x": 2, "y": 0, "label": "m₁ = 40"}, {"x": 5, "y": 0, "label": "m₂ = 30"}] }
```

**22.** $m_1 = 25$ at $x = -2$, $m_2 = 20$ at $x = 3$ and $m_3 = 10$ at $x = 7$.

```plot
{ "title": "Exercise 22", "width": 440, "height": 140, "xRange": [-3, 8], "yRange": [-1, 1], "xStep": 1, "yStep": 1, "yLabel": "",
  "points": [{"x": -2, "y": 0, "label": "m₁ = 25"}, {"x": 3, "y": 0, "label": "m₂ = 20"}, {"x": 7, "y": 0, "label": "m₃ = 10"}] }
```

**23–24.** The masses $m_i$ are located at the points $P_i$. Find the moments $M_x$ and $M_y$ and the center of mass of the system.

**23.** $m_1 = 6$, $m_2 = 5$, $m_3 = 10$; $\;P_1(1, 5)$, $P_2(3, -2)$, $P_3(-2, -1)$

**24.** $m_1 = 6$, $m_2 = 5$, $m_3 = 1$, $m_4 = 4$; $\;P_1(1, -2)$, $P_2(3, 4)$, $P_3(-3, -7)$, $P_4(6, -1)$

---

## Centroids of regions (Exercises 25–33)

**25–28.** Sketch the region bounded by the curves and guess the centroid's location by eye. Then compute its exact coordinates.

**25.** $y = 4 - x^2$, $\;y = 0$

**26.** $3x + 2y = 6$, $\;y = 0$, $\;x = 0$

**27.** `[HINT]` $y = e^x$, $\;y = 0$, $\;x = 0$, $\;x = 1$

**28.** $y = 1/x$, $\;y = 0$, $\;x = 1$, $\;x = 2$

**29–33.** Find the centroid of the region bounded by the given curves.

**29.** $y = x^2$, $\;x = y^2$

**30.** $y = x + 2$, $\;y = x^2$

**31.** `[HINT]` $y = \sin x$, $\;y = \cos x$, $\;x = 0$, $\;x = \pi/4$

**32.** $y = x^3$, $\;x + y = 2$, $\;y = 0$

**33.** $x = 5 - y^2$, $\;x = 0$

---

## Laminas (Exercises 34–36)

**34–35.** For a lamina with the given density and shape, find the moments $M_x$ and $M_y$ and the center of mass.

**34.** $\rho = 3$. The lamina is a quarter-disk of radius 1 in the first quadrant together with the triangle with vertices $(0, 0)$, $(1, 0)$, $(0, -1)$.

```plot
{ "title": "Exercise 34 (ρ = 3)", "width": 320, "height": 320, "xRange": [-0.5, 1.5], "yRange": [-1.3, 1.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "sqrt(max(0, 1 - x*x))", "fn2": "x - 1", "domain": [0, 1], "color": "#e8a33d", "opacity": 0.4}],
  "curves": [{"fn": "sqrt(max(0, 1 - x*x))", "domain": [0, 1], "color": "#c77d14"}, {"fn": "x - 1", "domain": [0, 1], "color": "#c77d14"}] }
```

**35.** $\rho = 10$. The lamina is the triangle with vertices $(0, 0)$, $(4, 0)$ and $(4, 3)$.

```plot
{ "title": "Exercise 35 (ρ = 10)", "width": 360, "height": 280, "xRange": [-0.5, 5], "yRange": [-0.5, 3.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0,0],[4,0],[4,3]], "color": "#e8a33d", "opacity": 0.4}],
  "points": [{"x": 4, "y": 3, "label": "(4, 3)"}] }
```

**36.** Estimate the centroid of the region shown using Simpson's Rule.

> **Figure — Exercise 36.** The region between the $x$-axis and a curve on $0 \le x \le 8$, read from the book's grid (one square = 1 unit): heights approximately $0, 2.0, 2.6, 2.3, 2.2, 3.0, 4.0, 3.3, 0$ at $x = 0, 1, \dots, 8$ (two humps, the taller one reaching 4 at $x = 6$). Values are my readings of the graph to about $\pm 0.1$.

```plot
{ "title": "Exercise 36 — heights read from the grid", "width": 460, "height": 260, "xRange": [0, 9], "yRange": [0, 5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0,0],[1,2.0],[2,2.6],[3,2.3],[4,2.2],[5,3.0],[6,4.0],[7,3.3],[8,0]], "color": "#e8a33d", "opacity": 0.4}],
  "curves": [{"data": [[0,0],[0.5,1.2],[1,2.0],[1.5,2.4],[2,2.6],[2.5,2.55],[3,2.3],[3.5,2.2],[4,2.2],[4.5,2.5],[5,3.0],[5.5,3.6],[6,4.0],[6.5,3.9],[7,3.3],[7.5,2.1],[8,0]], "mode": "line", "color": "#d6336c"}] }
```

---

## Centroids with technology (Exercises 37–38)

**37.** `[GRAPH]` Find, to three decimal places, the centroid of the region between $y = 2^x$ and $y = x^2$ for $0 \le x \le 2$. Sketch the region and plot the centroid to check that your answer is sensible.

**38.** `[GRAPH]` Use a graph to approximate the $x$-coordinates where $y = x + \ln x$ meets $y = x^3 - x$. Then find, approximately, the centroid of the region between these curves.

---

## Triangles and composite regions (Exercises 39–43)

**39.** Prove that the centroid of any triangle is the intersection point of its medians. [*Hints:* Place the vertices at $(a, 0)$, $(0, b)$ and $(c, 0)$. A median joins a vertex to the midpoint of the opposite side, and the medians meet two-thirds of the way along each one, measured from the vertex.]

**40–41.** Without integrating, find the centroid of the region shown: use the centroids of rectangles and triangles (Exercise 39) together with the additivity of moments.

**40.** The region made of three rectangles standing on the $x$-axis: height 2 over $[-2, -1]$, height 1 over $[-1, 1]$, and height 3 over $[1, 3]$.

```plot
{ "title": "Exercise 40", "width": 400, "height": 260, "xRange": [-3, 4], "yRange": [-0.5, 3.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[-2,0],[-2,2],[-1,2],[-1,1],[1,1],[1,3],[3,3],[3,0]], "color": "#e8a33d", "opacity": 0.4}],
  "curves": [{"data": [[-2,0],[-2,2],[-1,2],[-1,1],[1,1],[1,3],[3,3],[3,0],[-2,0]], "mode": "line", "color": "#c77d14"}] }
```

**41.** `[HINT]` The region made of the rectangle $-2 \le x \le 2$, $-1 \le y \le 0$, with two triangles on top: one with vertices $(-2, 0)$, $(-1, 2)$, $(0, 0)$ and one with vertices $(0, 0)$, $(1, 2)$, $(2, 0)$.

```plot
{ "title": "Exercise 41", "width": 400, "height": 280, "xRange": [-3, 3], "yRange": [-1.5, 2.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[-2,-1],[2,-1],[2,0],[1,2],[0,0],[-1,2],[-2,0]], "color": "#e8a33d", "opacity": 0.4}],
  "curves": [{"data": [[-2,-1],[2,-1],[2,0],[1,2],[0,0],[-1,2],[-2,0],[-2,-1]], "mode": "line", "color": "#c77d14"}] }
```

**42.** A rectangle $R$ with sides $a$ and $b$ is cut into two pieces $R_1$ and $R_2$ by a parabolic arc whose vertex is at one corner of $R$ and which passes through the diagonally opposite corner. Find the centroids of $R_1$ and $R_2$.

> **Figure — Exercise 42.** The rectangle $0 \le x \le a$, $0 \le y \le b$ split by the parabola $y = bx^2/a^2$ (vertex at the origin, through $(a, b)$): $R_1$ is the part below the arc, $R_2$ the part above it. Drawn with $a = 2$, $b = 1.5$.

```plot
{ "title": "Exercise 42 (drawn with a = 2, b = 1.5)", "width": 380, "height": 300, "xRange": [-0.3, 2.5], "yRange": [-0.3, 1.9], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "1.5", "fn2": "1.5*x*x/4", "domain": [0, 2], "color": "#5bb8e0", "opacity": 0.4},
            {"fn": "1.5*x*x/4", "domain": [0, 2], "color": "#e8a33d", "opacity": 0.45}],
  "curves": [{"fn": "1.5*x*x/4", "domain": [0, 2], "color": "#333"}],
  "annotations": [{"x": 0.6, "y": 1.1, "text": "R₂"}, {"x": 1.5, "y": 0.35, "text": "R₁"}, {"x": 1, "y": -0.15, "text": "a"}, {"x": 2.15, "y": 0.75, "text": "b"}] }
```

**43.** Let $\bar x$ be the $x$-coordinate of the centroid of the region under the graph of a continuous function $f$ on $a \le x \le b$. Show that
$$\int_a^b (cx + d)\,f(x)\,dx = (c\bar x + d)\int_a^b f(x)\,dx.$$

---

## The Theorem of Pappus (Exercises 44–46)

**44–46.** Find the volume of each solid using the Theorem of Pappus.

**44.** A sphere of radius $r$. (Use Example 4.)

**45.** A cone of height $h$ and base radius $r$.

**46.** The solid formed by rotating the triangle with vertices $(2, 3)$, $(2, 5)$ and $(5, 4)$ about the $x$-axis.

```plot
{ "title": "Exercise 46 — the triangle (rotated about the x-axis)", "width": 360, "height": 300, "xRange": [0, 6], "yRange": [0, 6], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[2,3],[2,5],[5,4]], "color": "#5b8fd1", "opacity": 0.4}],
  "points": [{"x": 2, "y": 3, "label": "(2, 3)"}, {"x": 2, "y": 5, "label": "(2, 5)"}, {"x": 5, "y": 4, "label": "(5, 4)"}, {"x": 3, "y": 4, "style": "open", "label": "centroid"}] }
```

---

## Theory (Exercises 47–48)

**47.** Prove Formulas 9.

**48.** Let $\mathcal R$ be the region between $y = x^m$ and $y = x^n$ for $0 \le x \le 1$, where $m$ and $n$ are integers with $0 \le n < m$.
(a) Sketch $\mathcal R$.
(b) Find the coordinates of its centroid.
(c) Look for values of $m$ and $n$ for which the centroid lies *outside* $\mathcal R$.

---

## Discovery Project — Complementary Coffee Cups (p. 550)

Placed right after the exercises: two cups of equal height $h$ fit snugly together, one bulging out and one curving in. Cup A is made by rotating a curve $x = f(y)$ about the $y$-axis, cup B by rotating the *same* curve about the line $x = k$. The project asks you to find the $k$ that makes the volumes equal, to interpret the result in terms of the two areas $A_1$ (between the $y$-axis and the curve) and $A_2$ (between the curve and $x = k$), to explain it with Pappus's Theorem, and finally to model a real cup. It is a natural follow-up to Exercises 44–46.

---

## Study guide

**Must-do list.**

* **1, 3, 7, 9** — the core hydrostatic set-up. Before integrating, write down three things explicitly: where $x = 0$ is, the depth of a strip as a function of $x$, and the strip's width $w(x)$. Exercise 9 (curved top) and Exercise 5 (partly out of the water) test whether you integrate only over the wet part.
* **13, 14** — equilateral triangles and a semicircular gate; 14 is a good place to re-use the "odd part integrates to zero, even part is a known area" trick from Example 2.
* **18, 20** — the general formula and the centroid shortcut $F = \rho g\bar x A$. Once you have 20 you can check almost every plate problem in one line.
* **19** — Simpson's Rule on data: the integrand is $\rho g\cdot\text{depth}\cdot\text{width}$, not just the width.
* **23** — moments of point masses; watch the "$M_y$ uses $x$" convention.
* **25, 27, 30, 31** — the bread-and-butter centroid integrals (Formulas 8 and 9). In 31 the two curves cross at $\pi/4$, so check which one is on top.
* **33** — a region given as $x = $ function of $y$: either swap the roles of $x$ and $y$ or use symmetry about the $x$-axis.
* **39, 40, 41** — centroids without integration via additivity; a skill engineers use constantly for beams and composite sections.
* **44, 45** — Pappus in one line each; 44 recovers $\tfrac43\pi r^3$ from Example 4.
* **48(c)** — a memorable fact: a centroid need not lie in the region.

**Common errors.** Forgetting $\tfrac12$ and the square in $\bar y$; writing $(f - g)^2$ instead of $f^2 - g^2$; using mass density with feet and pounds (use $\delta = 62.5$ lb/ft³ there, $\rho g = 9800$ N/m³ in SI); integrating over the dry part of a plate.

---

*End of Section 8.3. Section 8.4 applies integration to economics and biology.*
