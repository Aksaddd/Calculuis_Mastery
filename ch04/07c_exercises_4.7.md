# Section 4.7 — Exercises

*Covers pp. 328–333 of the book (PDF pp. 356–361). Full set: Exercises 1–74. Stewart does not split this set under headings, so I group the problems by type below while keeping his numbering and order exactly. Each problem is stated here in condensed form with all of its data; check the book for Stewart's full wording.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Numbers, simple shapes and the modelling drill (Exercises 1–16)

**1.** Two numbers add to 23; make their product as large as possible.
(a) Tabulate pairs (1, 22, product 22), (2, 21, product 42), (3, 20, product 60), … and estimate the answer from the table.
(b) Solve with calculus and compare with (a).

**Table — Starting rows for Exercise 1**

| First number | Second number | Product |
|---|---|---|
| 1 | 22 | 22 |
| 2 | 21 | 42 |
| 3 | 20 | 60 |
| ⋮ | ⋮ | ⋮ |

**2.** Two numbers differ by 100; minimize their product.

**3.** Two positive numbers have product 100; minimize their sum.

**4.** Find the positive number for which the number plus its reciprocal is smallest.

**5.** Among rectangles with perimeter 100 m, find the dimensions of the one with largest area.

**6.** Among rectangles with area $1000\ \text{m}^2$, find the dimensions of the one with smallest perimeter.

**7.** Crop yield as a function of soil nitrogen level $N$ is modelled by
$$Y = \frac{kN}{1 + N^2},$$
with $k > 0$ constant. Which $N$ gives the best yield?

**8.** A phytoplankton species photosynthesizes at rate (mg carbon/m³/h)
$$P = \frac{100 I}{I^2 + I + 4},$$
where $I$ is light intensity in thousands of foot-candles. For which $I$ is $P$ largest?

**9.** With 750 ft of fencing, a farmer encloses a rectangle and splits it into four pens by fences parallel to one side. Maximize the total area. Work through the modelling steps:
(a) Sketch several layouts (shallow and wide, deep and narrow), compute their areas, and estimate the maximum.
(b) Sketch the general layout and label it with your own notation.
(c) Write the total area.
(d) Write the equation linking the variables.
(e) Use (d) to make the area a function of one variable.
(f) Finish and compare with (a).

**10.** An open box is made from a 3-ft square of cardboard by cutting equal squares from the corners and folding up the sides. Find the largest possible volume, following the same steps:
(a) Sketch several boxes (short with large bases, tall with small bases), compute volumes, and estimate the maximum.
(b) Sketch the general case and label it.
(c) Write the volume.
(d) Write the equation linking the variables.
(e) Use (d) to make the volume a function of one variable.
(f) Finish and compare with (a).

**11.** A rectangular field of 1.5 million ft² is fenced and then halved by an extra fence parallel to one side. Minimize the length (cost) of fence.

**12.** An open box with a square base must hold $32{,}000\ \text{cm}^3$. Find the dimensions using the least material.

**13.** `[HINT]` With $1200\ \text{cm}^2$ of material, build an open box with a square base of greatest volume. Find that volume.

**14.** An open rectangular container has volume $10\ \text{m}^3$ and a base whose length is twice its width. The base costs \$10/m² and the sides \$6/m². Find the cost of the cheapest such container.

**15.** Redo Exercise 14 when the container also has a lid, made of the side material.

**16.** `[HINT]` (a) Prove that among rectangles of fixed area, the square has the least perimeter.
(b) Prove that among rectangles of fixed perimeter, the square has the greatest area.

## Closest and farthest points (Exercises 17–20)

**17.** `[HINT]` Find the point of the line $y = 4x + 7$ nearest the origin.

**18.** Find the point of the line $6x + y = 9$ nearest $(-3, 1)$.

**19.** `[HINT]` Find the points of the ellipse $4x^2 + y^2 = 4$ farthest from $(1, 0)$.

**20.** `[GRAPH]` To two decimal places, find the point of $y = \tan x$ nearest $(1, 1)$.

## Inscribed figures (Exercises 21–29)

**21.** Find the dimensions of the largest-area rectangle inscribed in a circle of radius $r$.

**22.** `[HINT]` Find the largest area of a rectangle inscribed in the ellipse $x^2/a^2 + y^2/b^2 = 1$.

**23.** A rectangle sits with one side on the base of an equilateral triangle of side $L$ and its other corners on the triangle. Find the dimensions of largest area.

**24.** A rectangle has its base on the $x$-axis and its upper corners on the parabola $y = 8 - x^2$. Find the dimensions of largest area.

**25.** Find the dimensions of the largest-area isosceles triangle inscribed in a circle of radius $r$.

**26.** A rectangle lies in a right triangle with legs 3 cm and 4 cm, two of its sides along the legs. Find the largest possible area.

**27.** Find the largest volume of a right circular cylinder inscribed in a sphere of radius $r$.

**28.** Find the largest volume of a right circular cylinder inscribed in a cone of height $h$ and base radius $r$.

**29.** Find the largest surface area of a right circular cylinder inscribed in a sphere of radius $r$.

## Design problems: windows, posters, wire, cans, ladders, cups (Exercises 30–39)

**30.** `[HINT]` A Norman window is a rectangle topped by a semicircle whose diameter is the rectangle's width (compare Exercise 56 on page 23). With perimeter 30 ft, find the dimensions that admit the most light (largest area).

**31.** A poster has 6-cm margins at top and bottom and 4-cm margins at the sides, and its printed area is $384\ \text{cm}^2$. Find the poster dimensions of smallest total area.

**32.** A poster of area $180\ \text{in}^2$ has 1-in. margins at the bottom and sides and a 2-in. margin at the top. Find the dimensions that maximize the printed area.

**33.** `[HINT]` A 10-m wire is cut in two; one piece forms a square, the other an equilateral triangle. How should it be cut to make the total enclosed area (a) as large as possible? (b) as small as possible?

**34.** Same as Exercise 33, but the second piece forms a circle.

**35.** An open-topped cylindrical can holds $V\ \text{cm}^3$. Find the dimensions that minimize the metal used.

**36.** An 8-ft fence stands 4 ft from a tall building and parallel to it. Find the shortest ladder that reaches from the ground, over the fence, to the building wall.

**37.** A conical cup is made from a paper disc of radius $R$ by cutting out a sector and joining the cut edges $CA$ and $CB$. Find the largest possible capacity.

> **Figure — Exercise 37: the paper disc.** A disc of radius $R$ centred at $C$, with a wedge removed between radii $CA$ and $CB$ at the top; gluing $CA$ to $CB$ turns the rest into a cone whose slant height is $R$.

```plot
{ "title": "Exercise 37 — Disc of radius R with a sector cut out", "width": 320, "height": 320,
  "xRange": [-1.4, 1.4], "yRange": [-1.4, 1.4], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0,0],[0.5,0.866],[0.766,0.643],[0.94,0.342],[1,0],[0.94,-0.342],[0.766,-0.643],[0.5,-0.866],[0.174,-0.985],[-0.174,-0.985],[-0.5,-0.866],[-0.766,-0.643],[-0.94,-0.342],[-1,0],[-0.94,0.342],[-0.766,0.643],[-0.5,0.866]], "color": "#5b8fd1", "opacity": 0.3}],
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [-4.189, 1.047]},
             {"data": [[-0.5,0.866],[0,0],[0.5,0.866]], "mode": "line"}],
  "points": [{"x": 0, "y": 0, "label": "C"}, {"x": -0.5, "y": 0.866, "label": "A"}, {"x": 0.5, "y": 0.866, "label": "B"}],
  "annotations": [{"x": 0.45, "y": -0.35, "text": "R"}] }
```

**38.** A conical paper cup must hold $27\ \text{cm}^3$. Find the height and radius that use the least paper.

**39.** A cone of height $h$ sits inside a larger cone of height $H$, with its vertex at the centre of the larger cone's base. Show that the inner cone's volume is greatest when $h = \tfrac13 H$.

## Models from physics and biology (Exercises 40–43)

**40.** A rope pulls an object of weight $W$ along a horizontal plane, making angle $\theta$ with the plane. The required force is
$$F = \frac{\mu W}{\mu\sin\theta + \cos\theta},$$
with $\mu$ the coefficient of friction. Which $\theta$ minimizes $F$?

**41.** A resistor of $R$ ohms is connected across a battery of $E$ volts with internal resistance $r$ ohms; the power in the resistor is
$$P = \frac{E^2 R}{(R + r)^2}\ \text{watts}.$$
With $E$ and $r$ fixed, find the maximum power as $R$ varies.

**42.** A fish swimming at speed $v$ relative to the water spends energy per unit time proportional to $v^3$. Against a current $u$ ($u < v$) it needs time $L/(v - u)$ to cover distance $L$, so the total energy is
$$E(v) = a v^3\cdot\frac{L}{v - u},$$
with $a$ the proportionality constant.
(a) Find the $v$ that minimizes $E$.
(b) Sketch $E$.
*Note:* experiments agree; migrating fish swim at about 1.5 times the current speed.

**43.** A honeybee cell is a regular hexagonal prism, open at one end and closed by a trihedral apex at the other. With hexagon side $s$ and height $h$ fixed, the surface area as a function of the apex angle $\theta$ is
$$S = 6sh - \tfrac32 s^2\cot\theta + \left(\tfrac{3\sqrt3}{2}s^2\right)\csc\theta.$$
(a) Compute $dS/d\theta$.
(b) Which $\theta$ should bees prefer (least wax)?
(c) Find the minimum surface area in terms of $s$ and $h$.
*Note:* measured hive angles rarely differ from the computed one by more than $2^\circ$.

> **Figure — Exercise 43: a bee cell.** A tall hexagonal prism of side $s$ and height $h$; the front of the cell is the open hexagon at the bottom, and the rear is closed by three rhombi meeting at the trihedral apex, where the angle $\theta$ is marked. (A 3-D drawing; not plotted.)

## Travel, pipelines, light and lines (Exercises 44–52)

**44.** At 2:00 PM one boat leaves a dock heading due south at 20 km/h. Another boat, heading due east at 15 km/h, arrives at the same dock at 3:00 PM. When were they closest?

**45.** Redo Example 4 with a 5-km-wide river and $B$ only 5 km downstream from $A$.

**46.** A woman at point $A$ on the shore of a circular lake of radius 2 mi wants to reach the diametrically opposite point $C$ as fast as possible. She walks at 4 mi/h and rows at 2 mi/h. What route should she take?

> **Figure — Exercise 46: the lake.** A circle of radius 2 with diameter $AC$ (centre at the middle). A chord runs from $A$ to a point $B$ on the circle, making angle $\theta$ with $AC$; she rows along $AB$ and walks around the arc from $B$ to $C$.

```plot
{ "title": "Exercise 46 — Row A→B, walk the arc B→C", "width": 360, "height": 340,
  "xRange": [-2.8, 2.8], "yRange": [-2.6, 2.6], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[2,0],[1.879,0.684],[1.532,1.286],[1,1.732],[0.347,1.97],[-0.347,1.97],[-1,1.732],[-1.532,1.286],[-1.879,0.684],[-2,0],[-1.879,-0.684],[-1.532,-1.286],[-1,-1.732],[-0.347,-1.97],[0.347,-1.97],[1,-1.732],[1.532,-1.286],[1.879,-0.684]], "color": "#5b8fd1", "opacity": 0.25}],
  "curves": [{"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 6.2832]},
             {"data": [[-2,0],[2,0]], "mode": "line", "color": "#555"},
             {"data": [[-2,0],[1,1.732]], "mode": "line", "color": "#b04a2f"},
             {"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 1.047], "color": "#2f9e44", "width": 3}],
  "points": [{"x": -2, "y": 0, "label": "A"}, {"x": 2, "y": 0, "label": "C"}, {"x": 1, "y": 1.732, "label": "B"}],
  "annotations": [{"x": -1.4, "y": 0.18, "text": "θ"}, {"x": -1, "y": -0.25, "text": "2"}, {"x": 1, "y": -0.25, "text": "2"}] }
```

**47.** A refinery on the north bank of a straight 2-km-wide river must be piped to storage tanks on the south bank, 6 km east. Pipe costs \$400,000/km over land (along the north bank to a point $P$) and \$800,000/km under the river (from $P$ to the tanks). Where should $P$ be to minimize cost?

**48.** `[GRAPH]` Redo Exercise 47 with the refinery 1 km north of the river. Where should $P$ be?

**49.** `[HINT]` Illumination from a source is proportional to its strength and inversely proportional to the square of the distance. Two sources, one three times as strong as the other, are 10 ft apart. Where on the segment between them is the illumination least?

**50.** `[HINT]` Find the line through $(3, 5)$ that cuts off the least area from the first quadrant.

**51.** For positive $a$ and $b$, find the shortest segment that passes through $(a, b)$ and has its ends on the positive axes (cut off by the first quadrant).

**52.** At which points of $y = 1 + 40x^3 - 3x^5$ is the tangent slope largest?

## Business and economics (Exercises 53–58)

**53.** `[HINT]` (a) The **average cost** of $x$ units is $c(x) = C(x)/x$. Show that at a minimum of average cost, marginal cost equals average cost.
(b) For $C(x) = 16{,}000 + 200x + 4x^{3/2}$ dollars, find (i) the cost, average cost and marginal cost at $x = 1000$; (ii) the production level minimizing average cost; (iii) the minimum average cost.

**54.** (a) Show that at a profit maximum, marginal revenue equals marginal cost.
(b) With cost $C(x) = 16{,}000 + 500x - 1.6x^2 + 0.004x^3$ and demand $p(x) = 1700 - 7x$, find the profit-maximizing production level.

**55.** `[HINT]` A 55,000-seat stadium drew 27,000 fans on average at \$10 a ticket and 33,000 at \$8.
(a) Find the demand function, assuming it is linear.
(b) Which ticket price maximizes revenue?

**56.** A beach vendor sold necklaces at \$10, averaging 20 sales a day; raising the price by \$1 cut sales by 2 a day.
(a) Find the (linear) demand function.
(b) If materials cost \$6 per necklace, which price maximizes profit?

**57.** A manufacturer sells 1000 TV sets a week at \$450. Each \$10 rebate is expected to add 100 weekly sales.
(a) Find the demand function.
(b) Which rebate maximizes revenue?
(c) With weekly cost $C(x) = 68{,}000 + 150x$, which rebate maximizes profit?

**58.** All 100 units of an apartment complex rent at \$800 a month; each \$10 increase leaves one more unit empty, on average. Which rent maximizes revenue?

## Geometry, angles and natural laws (Exercises 59–74)

**59.** Show that among isosceles triangles of fixed perimeter, the equilateral one has the greatest area.

**60.** `[CAS]` A kite frame uses six sticks: four outer sticks of lengths $a, a, b, b$ (equal sides adjacent, as in the figure) and two diagonals. How long should the diagonals be to maximize the kite's area?

> **Figure — Exercise 60: the kite.** A convex kite with the two sides of length $a$ meeting at the left vertex and the two sides of length $b$ meeting at the right vertex; the diagonals are the unknowns.

```plot
{ "title": "Exercise 60 — Kite with sides a, a, b, b", "width": 380, "height": 260,
  "xRange": [-1.5, 3.5], "yRange": [-1.6, 1.6], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[-1,0],[0.3,1],[3,0],[0.3,-1]], "color": "#5b8fd1", "opacity": 0.3}],
  "curves": [{"data": [[-1,0],[0.3,1],[3,0],[0.3,-1],[-1,0]], "mode": "line"},
             {"data": [[-1,0],[3,0]], "mode": "line", "color": "#999"},
             {"data": [[0.3,1],[0.3,-1]], "mode": "line", "color": "#999"}],
  "annotations": [{"x": -0.55, "y": 0.75, "text": "a"}, {"x": -0.55, "y": -0.75, "text": "a"},
                  {"x": 1.8, "y": 0.75, "text": "b"}, {"x": 1.8, "y": -0.75, "text": "b"}] }
```

**61.** `[GRAPH]` A point $P$ is to be placed on segment $AD$ so that the total length $L$ of cables from $P$ to $A$, $B$ and $C$ is least. Here $D$ is the foot of the 5-m vertical segment from $A$, with $B$ 2 m to the left of $D$ and $C$ 3 m to the right. Write $L$ as a function of $x = |AP|$ and estimate the minimum from graphs of $L$ and $dL/dx$.

```plot
{ "title": "Exercise 61 — Cables from P to A, B and C", "width": 360, "height": 340,
  "xRange": [-3, 4], "yRange": [-0.8, 5.8], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0,5],[0,2]], "mode": "line"}, {"data": [[-2,0],[0,2],[3,0]], "mode": "line"},
             {"data": [[-2,0],[3,0]], "mode": "line", "color": "#999"}, {"data": [[0,2],[0,0]], "mode": "line", "color": "#999"}],
  "points": [{"x": 0, "y": 5, "label": "A"}, {"x": 0, "y": 2, "label": "P"}, {"x": -2, "y": 0, "label": "B"},
             {"x": 0, "y": 0, "label": "D"}, {"x": 3, "y": 0, "label": "C"}],
  "annotations": [{"x": -1, "y": -0.45, "text": "2 m"}, {"x": 1.5, "y": -0.45, "text": "3 m"}, {"x": 0.6, "y": 3.5, "text": "5 m (A to D)"}] }
```

**62.** The graph gives a car's fuel consumption $c$ (gallons per hour) against speed $v$; $c$ is smallest near $v \approx 30$ mi/h. Fuel efficiency, however, is about gallons per *mile*, $G$. Express $G$ in terms of $c$ and $v$, and estimate from the graph the speed that minimizes $G$.

> **Figure — Exercise 62: fuel consumption.** A U-shaped curve $c(v)$ for $0 < v \le 70$: it falls from a high value at low speed to a minimum near $v = 30$, then rises. The curve below is a stand-in with that shape (no scale on the $c$-axis in the book).

```plot
{ "title": "Exercise 62 — c(v), gallons per hour (illustrative shape)", "width": 420, "height": 280,
  "xRange": [0, 70], "yRange": [0, 3], "xStep": 20, "yStep": 1, "xLabel": "v", "yLabel": "c",
  "curves": [{"fn": "1 + 6/x + 0.0007*(x-30)^2 - 0.2", "domain": [4, 70]}] }
```

**63.** `[HINT]` Light travels at $v_1$ in air and $v_2$ in water. By Fermat's Principle, light going from $A$ in the air to $B$ in the water takes the path $ACB$ of least time. Show that
$$\frac{\sin\theta_1}{\sin\theta_2} = \frac{v_1}{v_2},$$
where $\theta_1$ (angle of incidence) and $\theta_2$ (angle of refraction) are measured from the normal to the surface. This is **Snell's Law**.

```plot
{ "title": "Exercise 63 — Refraction at the surface", "width": 380, "height": 300,
  "xRange": [-0.5, 4.5], "yRange": [-2.5, 2.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[-0.5,0],[4.5,0],[4.5,-2.5],[-0.5,-2.5]], "color": "#5b8fd1", "opacity": 0.2}],
  "curves": [{"data": [[0,2],[2.5,0],[3.6,-2]], "mode": "line", "color": "#b04a2f"}],
  "lines": [{"type": "vertical", "x": 0, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 2.5, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": 0, "color": "#333"}],
  "points": [{"x": 0, "y": 2, "label": "A"}, {"x": 2.5, "y": 0, "label": "C"}, {"x": 3.6, "y": -2, "label": "B"}],
  "annotations": [{"x": 0.35, "y": 1.4, "text": "θ₁"}, {"x": 2.8, "y": -0.9, "text": "θ₂"}, {"x": 4, "y": 0.3, "text": "air"}, {"x": 4, "y": -0.4, "text": "water"}] }
```

**64.** Vertical poles $PQ$ and $ST$ are joined by a rope $PRS$ from the top $P$ of one pole to a ground point $R$ between them and up to the top $S$ of the other. Show the rope is shortest when the angles $\theta_1$ (at $R$, on the $Q$ side) and $\theta_2$ (at $R$, on the $T$ side) are equal.

```plot
{ "title": "Exercise 64 — Rope from P down to R and up to S", "width": 400, "height": 260,
  "xRange": [-0.5, 6.5], "yRange": [-0.5, 3.5], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0,0],[0,2.2]], "mode": "line", "width": 3}, {"data": [[6,0],[6,3]], "mode": "line", "width": 3},
             {"data": [[0,2.2],[2.54,0],[6,3]], "mode": "line", "color": "#b04a2f"}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#333"}],
  "points": [{"x": 0, "y": 2.2, "label": "P"}, {"x": 0, "y": 0, "label": "Q"}, {"x": 2.54, "y": 0, "label": "R"},
             {"x": 6, "y": 3, "label": "S"}, {"x": 6, "y": 0, "label": "T"}],
  "annotations": [{"x": 2.05, "y": 0.2, "text": "θ₁"}, {"x": 3.05, "y": 0.2, "text": "θ₂"}] }
```

**65.** A 12-in. by 8-in. sheet of paper has its upper right corner folded down to the bottom edge. How should it be folded so the crease is as short as possible, i.e. which $x$ minimizes $y$? (In the figure, $x$ is the distance along the right edge from the bottom corner to where the crease meets that edge, and $y$ is the crease length.)

> **Figure — Exercise 65: the folded sheet.** A 12 (wide) by 8 (tall) rectangle; a crease of length $y$ runs from a point on the top edge down to a point on the right edge at height $x$ above the bottom-right corner; the folded flap's corner touches the bottom edge.

**66.** A steel pipe is carried horizontally along a 9-ft-wide hallway that turns at a right angle into a 6-ft-wide hallway. Find the longest pipe that can make the turn.

```plot
{ "title": "Exercise 66 — Pipe around a corner (widths 9 and 6)", "width": 400, "height": 300,
  "xRange": [-1, 16], "yRange": [-1, 12], "xStep": 2, "yStep": 2,
  "curves": [{"data": [[0,0],[15,0]], "mode": "line"}, {"data": [[0,9],[9,9],[9,12]], "mode": "line", "color": "#d07a1f"},
             {"data": [[15,0],[15,12]], "mode": "line"}, {"data": [[0,4.1],[13.9,12]], "mode": "line", "color": "#1f6fb2", "width": 3}],
  "points": [{"x": 9, "y": 9, "label": "corner"}],
  "annotations": [{"x": 4.5, "y": -0.6, "text": "9"}, {"x": 12, "y": 9.5, "text": "6"}, {"x": 1.2, "y": 4.3, "text": "θ"}] }
```

**67.** An observer at $P$ stands 1 unit from a straight track. Two runners start from $S$, the point of the track nearest $P$, and one runs three times as fast as the other. Find the largest angle of sight $\theta$ between them. *[Hint (Stewart's): maximize $\tan\theta$.]*

**68.** A 30-cm-wide metal sheet becomes a rain gutter by bending up a 10-cm strip on each side through an angle $\theta$, leaving a 10-cm floor. Which $\theta$ makes the gutter carry the most water (largest cross-section)?

```plot
{ "title": "Exercise 68 — Gutter cross-section", "width": 400, "height": 220,
  "xRange": [-12, 22], "yRange": [-1, 11], "xStep": 10, "yStep": 5,
  "fills": [{"polygon": [[-5,8.66],[0,0],[10,0],[15,8.66]], "opacity": 0.2}],
  "curves": [{"data": [[-5,8.66],[0,0],[10,0],[15,8.66]], "mode": "line", "width": 3, "color": "#b04a2f"}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#999", "dash": "4 4"}],
  "annotations": [{"x": 5, "y": -0.7, "text": "10 cm"}, {"x": -4, "y": 4, "text": "10 cm"}, {"x": 14, "y": 4, "text": "10 cm"}, {"x": -1.3, "y": 1.2, "text": "θ"}, {"x": 11.3, "y": 1.2, "text": "θ"}] }
```

**69.** `[HINT]` In the figure, $AB$ is a vertical segment of length 3; from $B$ a horizontal segment of length 2 goes right, and from $A$ a horizontal segment of length 5 goes right. For $P$ on $AB$, $\theta$ is the angle at $P$ between the lines to the far ends of these two segments. Where should $P$ be to make $\theta$ largest?

```plot
{ "title": "Exercise 69 — Choose P on AB to maximize θ", "width": 360, "height": 280,
  "xRange": [-1, 6], "yRange": [-0.7, 3.8], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0,0],[0,3]], "mode": "line"}, {"data": [[0,3],[2,3]], "mode": "line"}, {"data": [[0,0],[5,0]], "mode": "line"},
             {"data": [[2,3],[0,2],[5,0]], "mode": "line", "color": "#b04a2f"}],
  "points": [{"x": 0, "y": 0, "label": "A"}, {"x": 0, "y": 3, "label": "B"}, {"x": 0, "y": 2, "label": "P"}],
  "annotations": [{"x": 1, "y": 3.3, "text": "2"}, {"x": 2.5, "y": -0.4, "text": "5"}, {"x": -0.4, "y": 1.2, "text": "3"}, {"x": 0.55, "y": 2.0, "text": "θ"}] }
```

**70.** A painting of height $h$ hangs with its lower edge a distance $d$ above an observer's eye level. How far from the wall should the observer stand to maximize the angle $\theta$ the painting subtends at the eye?

```plot
{ "title": "Exercise 70 — Angle subtended by a painting (h = 2, d = 1)", "width": 400, "height": 220,
  "xRange": [-0.5, 5], "yRange": [-0.5, 3.5], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[4.5,1],[4.5,3]], "mode": "line", "width": 4, "color": "#b04a2f"},
             {"data": [[4.5,3],[0,0],[4.5,1]], "mode": "line"}, {"data": [[0,0],[4.5,0]], "mode": "line", "color": "#999"}],
  "points": [{"x": 0, "y": 0, "label": "eye"}],
  "annotations": [{"x": 4.75, "y": 2, "text": "h"}, {"x": 4.75, "y": 0.5, "text": "d"}, {"x": 1.1, "y": 0.45, "text": "θ"}] }
```

**71.** Find the largest area of a rectangle circumscribed about a given rectangle of length $L$ and width $W$. *[Hint (Stewart's): write the area as a function of an angle $\theta$.]*

**72.** Poiseuille's Law gives the resistance to blood flow in a vessel of length $L$ and radius $r$ as
$$R = C\,\frac{L}{r^4},$$
with $C > 0$ a constant set by blood viscosity (it also follows from Equation 8.4.2). A main vessel of radius $r_1$ runs from $A$ to a branch point $B$, where a smaller vessel of radius $r_2$ leaves at angle $\theta$ toward $C$; $a$ is the horizontal distance from $A$ to the point below $C$, and $b$ is the height of $C$ above the main line.
(a) Show that the total resistance along $ABC$ is
$$R = C\left(\frac{a - b\cot\theta}{r_1^4} + \frac{b\csc\theta}{r_2^4}\right).$$
(b) Show that $R$ is least when
$$\cos\theta = \frac{r_2^4}{r_1^4}.$$
(c) Find the optimal branching angle, to the nearest degree, when $r_2 = \tfrac23 r_1$.

```plot
{ "title": "Exercise 72 — Vascular branching", "width": 440, "height": 260,
  "xRange": [-0.5, 8.5], "yRange": [-0.8, 4.5], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0,0],[8,0]], "mode": "line", "width": 4, "color": "#c2255c"},
             {"data": [[3,0],[7,4]], "mode": "line", "width": 3, "color": "#c2255c"},
             {"data": [[7,4],[7,0]], "mode": "line", "color": "#999"}],
  "points": [{"x": 0, "y": 0, "label": "A"}, {"x": 3, "y": 0, "label": "B"}, {"x": 7, "y": 4, "label": "C"}],
  "annotations": [{"x": 3.7, "y": 0.3, "text": "θ"}, {"x": 3.5, "y": -0.55, "text": "a (A to below C)"}, {"x": 7.3, "y": 2, "text": "b"},
                  {"x": 1.2, "y": 0.35, "text": "r₁"}, {"x": 4.9, "y": 2.4, "text": "r₂"}] }
```

**73.** Some birds avoid long daytime flights over water, where flying costs more energy. A bird released on an island 5 km from the nearest shore point $B$ flies to a shore point $C$, then along the shore to its nest at $D$, 13 km from $B$, choosing the path of least energy.
(a) If flying over water takes 1.4 times the energy of flying over land, to which point $C$ should it fly?
(b) Let $W$ and $L$ be the energies per km over water and over land. Interpret large and small values of $W/L$, and find the value of $W/L$ that makes a given landing point the minimum-energy choice.
(c) What must $W/L$ be for the bird to fly straight to $D$? For it to fly to $B$ and then along the shore?
(d) If birds of a species reach the shore 4 km from $B$, how many times as much energy does flying over water take as flying over land?

```plot
{ "title": "Exercise 73 — Island, shore and nest", "width": 440, "height": 240,
  "xRange": [-1, 14.5], "yRange": [-1.2, 6.5], "xStep": 2, "yStep": 1,
  "fills": [{"polygon": [[-1,0],[14.5,0],[14.5,6.5],[-1,6.5]], "color": "#5b8fd1", "opacity": 0.15}],
  "curves": [{"data": [[0,5],[4,0],[13,0]], "mode": "line", "color": "#b04a2f"}, {"data": [[0,5],[0,0]], "mode": "line", "color": "#999"}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#2f9e44"}],
  "points": [{"x": 0, "y": 5, "label": "island"}, {"x": 0, "y": 0, "label": "B"}, {"x": 4, "y": 0, "label": "C"}, {"x": 13, "y": 0, "label": "D (nest)"}],
  "annotations": [{"x": -0.6, "y": 2.5, "text": "5 km"}, {"x": 6.5, "y": -0.8, "text": "13 km (B to D)"}] }
```

**74.** `[GRAPH]` Two equally strong lights are 10 m apart. A point $P$ moves on a line $\ell$ parallel to the segment joining them, at distance $d$ m from it; $x$ is the distance along $\ell$ from the point above one light. Intensity from one source is proportional to its strength and inversely proportional to the squared distance.
(a) Find the intensity $I(x)$ at $P$.
(b) For $d = 5$ m, use graphs of $I$ and $I'$ to show the intensity is least at $x = 5$, the midpoint.
(c) For $d = 10$ m, show the minimum is *not* at the midpoint.
(d) Between $d = 5$ and $d = 10$ there is a transitional $d$ where the location of the minimum changes abruptly. Estimate it graphically, then find it exactly.

```plot
{ "title": "Exercise 74 (b) and (c) — I(x) ∝ 1/(x² + d²) + 1/((10 − x)² + d²)", "width": 460, "height": 300,
  "xRange": [-5, 15], "yRange": [0, 0.045], "xStep": 5, "yStep": 0.01, "xLabel": "x", "yLabel": "I",
  "curves": [{"fn": "1/(x*x + 25) + 1/((10 - x)^2 + 25)", "color": "#1f6fb2", "label": "d = 5"},
             {"fn": "1/(x*x + 100) + 1/((10 - x)^2 + 100)", "color": "#b04a2f", "label": "d = 10"}],
  "annotations": [{"x": 5, "y": 0.043, "text": "d = 5", "color": "#1f6fb2"}, {"x": 5, "y": 0.022, "text": "d = 10", "color": "#b04a2f"}] }
```

---

## Study guide

The calculus here is routine; what you are practising is modelling. Must-do problems, in the order I would take them:

- **1, 9, 10** — the step-by-step drills. Do them slowly and write down the domain every time; it is the step people skip and then cannot justify their maximum.
- **12, 14, 35** — box and can problems with a constraint: the core "eliminate one variable" skill (35 generalizes Example 2).
- **17, 19** — distance problems; minimize (or maximize) $d^2$, and in 19 remember that $x$ is confined to $[-1, 1]$ on the ellipse, so check the endpoints as well as the critical number.
- **21, 27, 30, 33** — inscribed figures and the cut-wire problem. 33 is the classic case where the maximum sits at an endpoint, so the Closed Interval Method is essential.
- **45, 47, 63** — time and cost along broken paths; 63 is Snell's Law and ties back to Example 4.
- **53, 54, 57** — the economics trio: average versus marginal cost, MR = MC, and revenue versus profit maximization.
- **66, 68, 71** — angle as the variable; 66 (the pipe around a corner) is a favourite exam problem, since the *longest* pipe that fits is the *minimum* over angles of the corner-touching length.
- **74** — a good extended problem on how the optimum can jump when a parameter changes.

The bio and physics models (7, 8, 40–43, 72, 73) are quick once the formula is given: they test differentiation and interpretation, and are worth one or two for variety.
