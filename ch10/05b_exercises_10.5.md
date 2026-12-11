# Section 10.5 — Exercises

*Covers pp. 660–662 of the book (PDF pp. 688–690). Full set: Exercises 1–64. Stewart groups them by task; I keep his groupings and numbering exactly, with the instructions restated in my own words and the mathematics as given.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Parabolas from equations (Exercises 1–8)

**1–8.** For each parabola, find the vertex, the focus and the directrix, then sketch the graph.

**1.** $x = 2y^2$

**2.** $4y + x^2 = 0$

**3.** $4x^2 = -y$

**4.** $y^2 = 12x$

**5.** `[HINT]` $(x + 2)^2 = 8(y - 3)$

**6.** $x - 1 = (y + 5)^2$

**7.** $y^2 + 2y + 12x + 25 = 0$

**8.** $y + 12x - 2x^2 = 16$

## Parabolas from graphs (Exercises 9–10)

**9–10.** Write an equation for the parabola shown. Then find its focus and directrix.

**9.** The graph shows a parabola opening to the left with its vertex at the origin, passing through the grid points $(-1, \pm1)$ and reaching $(-4, \pm2)$ at the left edge of the grid.

> **Figure (Exercise 9) — A parabola opening left.** Grid from $x = -4$ to $1$ and $y = -2$ to $2$, unit squares; the label $-2$ on the $x$-axis and $1$ on the $y$-axis. The curve has its vertex at the origin and passes through $(-1, 1)$, $(-1, -1)$, $(-4, 2)$ and $(-4, -2)$.

```plot
{ "title": "Exercise 9", "width": 360, "height": 260, "xRange": [-4, 1], "yRange": [-2, 2], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "-t*t", "y": "t"}, "t": [-2, 2]}],
  "points": [{"x": -1, "y": 1}, {"x": -1, "y": -1}] }
```

**10.** The graph shows a parabola opening upward with its lowest point at $(2, -2)$ that crosses the $x$-axis at $x = 0$ and $x = 4$.

> **Figure (Exercise 10) — A parabola opening up.** Grid from $x = -1$ to $5$ and $y = -2$ to $3$, unit squares; the label $2$ on the $x$-axis and $1$ on the $y$-axis. The curve has its vertex at $(2, -2)$ on the bottom edge of the grid and passes through $(0, 0)$ and $(4, 0)$.

```plot
{ "title": "Exercise 10", "width": 380, "height": 300, "xRange": [-1, 5], "yRange": [-2, 3], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "(x - 2)*(x - 2)/2 - 2", "domain": [-0.42, 4.42]}],
  "points": [{"x": 0, "y": 0}, {"x": 4, "y": 0}, {"x": 2, "y": -2}] }
```

## Ellipses from equations (Exercises 11–16)

**11–16.** For each ellipse, find the vertices and the foci, then sketch the graph.

**11.** $\dfrac{x^2}{9} + \dfrac{y^2}{5} = 1$

**12.** $\dfrac{x^2}{64} + \dfrac{y^2}{100} = 1$

**13.** $4x^2 + y^2 = 16$

**14.** $4x^2 + 25y^2 = 25$

**15.** `[HINT]` $9x^2 - 18x + 4y^2 = 27$

**16.** $x^2 + 3y^2 + 2x - 12y + 10 = 0$

## Ellipses from graphs (Exercises 17–18)

**17–18.** Write an equation for the ellipse shown, then find its foci.

**17.** An ellipse centered at the origin, crossing the $x$-axis at $\pm2$ and the $y$-axis at $\pm3$.

> **Figure (Exercise 17) — A tall ellipse.** Grid from $x = -3$ to $3$ and $y = -3$ to $4$, unit squares, labels $1$ on each axis. The ellipse is centered at the origin and touches $(\pm2, 0)$ and $(0, \pm3)$.

```plot
{ "title": "Exercise 17", "width": 320, "height": 360, "xRange": [-3, 3], "yRange": [-3.5, 4], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "2*cos(t)", "y": "3*sin(t)"}, "t": [0, 6.2832]}] }
```

**18.** An ellipse centered at $(2, 1)$, reaching from $x = -1$ to $x = 5$ horizontally and from $y = -1$ to $y = 3$ vertically.

> **Figure (Exercise 18) — A wide shifted ellipse.** Grid from $x = -2$ to $6$ and $y = -2$ to $4$, unit squares, labels $2$ on the $x$-axis and $1$ on the $y$-axis. The ellipse touches $(-1, 1)$, $(5, 1)$, $(2, 3)$ and $(2, -1)$.

```plot
{ "title": "Exercise 18", "width": 400, "height": 300, "xRange": [-2, 6], "yRange": [-2, 4], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "2 + 3*cos(t)", "y": "1 + 2*sin(t)"}, "t": [0, 6.2832]}] }
```

## Hyperbolas (Exercises 19–24)

**19–24.** For each hyperbola, find the vertices, the foci and the asymptotes, then sketch the graph.

**19.** `[HINT]` $\dfrac{x^2}{144} - \dfrac{y^2}{25} = 1$

**20.** $\dfrac{y^2}{16} - \dfrac{x^2}{36} = 1$

**21.** $y^2 - x^2 = 4$

**22.** $9x^2 - 4y^2 = 36$

**23.** $4x^2 - y^2 - 24x - 4y + 28 = 0$

**24.** $y^2 - 4x^2 - 2y + 16x = 31$

## Identifying the conic (Exercises 25–30)

**25–30.** Decide which kind of conic section each equation describes, and find its vertices and foci.

**25.** $x^2 = y + 1$

**26.** $x^2 = y^2 + 1$

**27.** `[HINT]` $x^2 = 4y - 2y^2$

**28.** $y^2 - 8y = 6x - 16$

**29.** $y^2 + 2y = 4x^2 + 3$

**30.** $4x^2 + 4x + y^2 = 0$

## Conics from given data (Exercises 31–48)

**31–48.** Find an equation of the conic with the stated properties.

**31.** Parabola, vertex $(0, 0)$, focus $(0, -2)$

**32.** Parabola, vertex $(1, 0)$, directrix $x = -5$

**33.** `[HINT]` Parabola, focus $(-4, 0)$, directrix $x = 2$

**34.** Parabola, focus $(3, 6)$, vertex $(3, 2)$

**35.** Parabola, vertex $(2, 3)$, vertical axis, passing through $(1, 5)$

**36.** Parabola, horizontal axis, passing through $(-1, 0)$, $(1, -1)$, and $(3, 1)$

**37.** `[HINT]` Ellipse, foci $(\pm2, 0)$, vertices $(\pm5, 0)$

**38.** Ellipse, foci $(0, \pm5)$, vertices $(0, \pm13)$

**39.** Ellipse, foci $(0, 2)$, $(0, 6)$, vertices $(0, 0)$, $(0, 8)$

**40.** Ellipse, foci $(0, -1)$, $(8, -1)$, vertex $(9, -1)$

**41.** Ellipse, center $(-1, 4)$, vertex $(-1, 0)$, focus $(-1, 6)$

**42.** Ellipse, foci $(\pm4, 0)$, passing through $(-4, 1.8)$

**43.** Hyperbola, vertices $(\pm3, 0)$, foci $(\pm5, 0)$

**44.** Hyperbola, vertices $(0, \pm2)$, foci $(0, \pm5)$

**45.** Hyperbola, vertices $(-3, -4)$, $(-3, 6)$, foci $(-3, -7)$, $(-3, 9)$

**46.** Hyperbola, vertices $(-1, 2)$, $(7, 2)$, foci $(-2, 2)$, $(8, 2)$

**47.** `[HINT]` Hyperbola, vertices $(\pm3, 0)$, asymptotes $y = \pm2x$

**48.** Hyperbola, foci $(2, 0)$, $(2, 8)$, asymptotes $y = 3 + \tfrac12 x$ and $y = 5 - \tfrac12 x$

## Applications (Exercises 49–51)

**49.** In a lunar orbit, the point closest to the moon's surface is called *perilune* and the farthest point *apolune*. Apollo 11 was put into an elliptical orbit around the moon with perilune altitude $110$ km and apolune altitude $314$ km above the surface. Taking the moon's radius to be $1728$ km and its center to be at one focus of the ellipse, find an equation of the orbit.

**50.** The figure shows a cross-section of a parabolic reflector. The bulb sits at the focus, and the reflector is $10$ cm across at the level of the focus.
(a) Find an equation of the parabola.
(b) Find the width $|CD|$ of the opening at $11$ cm from the vertex.

> **Figure (Exercise 50) — Parabolic reflector.** A parabola opening to the right with vertex $V$ on the left. The focus $F$ lies on the axis; the chord $AB$ through $F$ perpendicular to the axis has $5$ cm above $F$ (to $A$) and $5$ cm below (to $B$). Farther right, the chord $CD$ closes off the opening, and the distance from $V$ along the axis to the level of $CD$ is marked $11$ cm. Drawn below with the vertex at the origin (the focal distance is left unmarked, since finding it is part (a)).

```plot
{ "title": "Exercise 50 — reflector cross-section", "width": 400, "height": 360, "xRange": [-1, 13], "yRange": [-12, 12], "xStep": 1, "yStep": 2,
  "curves": [{"param": {"x": "t*t/10", "y": "t"}, "t": [-10.5, 10.5]}],
  "lines": [{"type": "vertical", "x": 11, "color": "#888", "dash": "4 4"}],
  "arrows": [{"from": [2.5, 0], "to": [2.5, 5], "color": "#2e8b57", "label": "5 cm"}, {"from": [2.5, 0], "to": [2.5, -5], "color": "#2e8b57", "label": "5 cm"}],
  "points": [{"x": 0, "y": 0, "label": "V"}, {"x": 2.5, "y": 0, "label": "F"}, {"x": 2.5, "y": 5, "label": "A"}, {"x": 2.5, "y": -5, "label": "B"},
             {"x": 11, "y": 10.488, "label": "C"}, {"x": 11, "y": -10.488, "label": "D"}],
  "annotations": [{"x": 5.5, "y": -1, "text": "11 cm from V", "color": "#555"}] }
```

**51.** In the LORAN (LOng RAnge Navigation) radio system, two stations at $A$ and $B$ send signals at the same instant to a ship or aircraft at $P$. A computer on board turns the difference in arrival times into a difference of distances $|PA| - |PB|$; by the definition of a hyperbola, that places $P$ on one branch of a hyperbola with foci $A$ and $B$ (see the figure). Suppose station $B$ is $400$ mi due east of station $A$ along a coastline, and a ship receives $B$'s signal $1200$ microseconds ($\mu$s) before $A$'s.
(a) Taking the speed of radio signals to be $980$ ft/$\mu$s, find an equation of the hyperbola on which the ship lies.
(b) If the ship is due north of $B$, how far is it from the coastline?

> **Figure (Exercise 51) — LORAN.** Two transmitting stations $A$ (left) and $B$ (right) on a horizontal coastline, $400$ mi apart; a ship $P$ out at sea above and slightly left of $B$, with lines from $P$ to $A$ and to $B$. Drawn below with $A = (-200, 0)$, $B = (200, 0)$ and an illustrative position for $P$.

```plot
{ "title": "Exercise 51 — stations A, B and the ship P (miles)", "width": 460, "height": 280, "xRange": [-260, 260], "yRange": [-40, 200], "xStep": 100, "yStep": 50,
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2"}],
  "arrows": [{"from": [170, 150], "to": [-200, 0], "color": "#2e8b57"}, {"from": [170, 150], "to": [200, 0], "color": "#2e8b57"}],
  "points": [{"x": -200, "y": 0, "label": "A"}, {"x": 200, "y": 0, "label": "B"}, {"x": 170, "y": 150, "label": "P"}],
  "annotations": [{"x": -40, "y": -25, "text": "coastline, 400 mi", "color": "#1f6fb2"}] }
```

## Derivations and proofs (Exercises 52–58)

**52.** Starting from the definition of a hyperbola, derive Equation 6 for the hyperbola with foci $(\pm c, 0)$ and vertices $(\pm a, 0)$.

**53.** Prove that the function given by the upper branch of the hyperbola $y^2/a^2 - x^2/b^2 = 1$ is concave upward.

**54.** Find an equation of the ellipse whose foci are $(1, 1)$ and $(-1, -1)$ and whose major axis has length $4$.

**55.** Identify the type of curve given by
$$\frac{x^2}{k} + \frac{y^2}{k - 16} = 1$$
in each case: (a) $k > 16$, (b) $0 < k < 16$, (c) $k < 0$.
(d) Prove that every curve in parts (a) and (b) has the same foci, whatever the value of $k$.

**56.** (a) Prove that the tangent line to the parabola $y^2 = 4px$ at the point $(x_0, y_0)$ has equation
$$y_0 y = 2p(x + x_0)$$
(b) What is the $x$-intercept of this tangent line? Use it to give a quick way of drawing the tangent.

**57.** Prove that the two tangent lines to the parabola $x^2 = 4py$ drawn from any point on the directrix are perpendicular.

**58.** Prove that if an ellipse and a hyperbola share the same foci, then at every point where they intersect, their tangent lines are perpendicular.

## Numerical estimates (Exercises 59–60)

**59.** Estimate the length of the ellipse $x^2 + 4y^2 = 4$ using Simpson's Rule with $n = 10$.

**60.** Pluto moves in an elliptical orbit with the sun at one focus. The major axis is $1.18 \times 10^{10}$ km long and the minor axis $1.14 \times 10^{10}$ km. Using Simpson's Rule with $n = 10$, estimate the distance Pluto covers in one full orbit.

## Area, volume and reflection (Exercises 61–64)

**61.** Find the area of the region bounded by the hyperbola $x^2/a^2 - y^2/b^2 = 1$ and the vertical line through one of its foci.

**62.** (a) An ellipse is rotated about its major axis. Find the volume of the resulting solid.
(b) Find the volume when it is rotated about its minor axis instead.

**63.** Let $P_1(x_1, y_1)$ be a point on the ellipse $x^2/a^2 + y^2/b^2 = 1$ with foci $F_1$ and $F_2$, and let $\alpha$ and $\beta$ be the angles that the lines $PF_1$ and $PF_2$ make with the ellipse, as in the figure. Prove that $\alpha = \beta$. This is why whispering galleries and lithotripsy work: sound leaving one focus reflects off the ellipse and passes through the other focus. [Stewart's hint: use the formula from Problem 17 on page 268 to show that $\tan\alpha = \tan\beta$.]

> **Figure (Exercise 63) — Reflection in an ellipse.** The ellipse $x^2/a^2 + y^2/b^2 = 1$ with foci $F_1$, $F_2$ on the $x$-axis; a point $P(x_1, y_1)$ on the upper right; the tangent line at $P$; and the segments $PF_1$, $PF_2$ making angles $\alpha$ and $\beta$ with the tangent on either side. Drawn with $a = 5$, $b = 3$, $P = (3, 2.4)$; the tangent there is $3x/25 + 2.4y/9 = 1$.

```plot
{ "title": "Exercise 63 — α = β at P", "width": 460, "height": 320, "xRange": [-6, 7], "yRange": [-4, 5], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "5*cos(t)", "y": "3*sin(t)"}, "t": [0, 6.2832]},
             {"fn": "(1 - 0.12*x)*9/2.4", "domain": [0.5, 6], "color": "#b04a2f", "label": "tangent"}],
  "arrows": [{"from": [-4, 0], "to": [3, 2.4], "color": "#2e8b57"}, {"from": [3, 2.4], "to": [4, 0], "color": "#2e8b57"}],
  "points": [{"x": -4, "y": 0, "label": "F₁"}, {"x": 4, "y": 0, "label": "F₂"}, {"x": 3, "y": 2.4, "label": "P(x₁, y₁)"}],
  "annotations": [{"x": 2.1, "y": 2.75, "text": "α"}, {"x": 3.5, "y": 1.75, "text": "β"}] }
```

**64.** Let $P(x_1, y_1)$ be a point on the hyperbola $x^2/a^2 - y^2/b^2 = 1$ with foci $F_1$ and $F_2$, and let $\alpha$ and $\beta$ be the angles between the lines $PF_1$, $PF_2$ and the hyperbola, as in the figure. Prove that $\alpha = \beta$. (This is the reflection property of the hyperbola: light aimed toward the focus $F_2$ of a hyperbolic mirror reflects toward the other focus $F_1$.)

> **Figure (Exercise 64) — Reflection in a hyperbola.** Two panels in the book. Top: the hyperbola with foci $F_1$, $F_2$ on the $x$-axis, a point $P$ on the right branch, the segments $PF_1$ and $PF_2$, and the tangent at $P$ bisecting the angle between them ($\alpha$ and $\beta$). Bottom: a hyperbolic mirror, with a ray heading toward $F_2$ reflected at $P$ toward $F_1$. Drawn below with $a = 3$, $b = 4$ (foci $(\pm5, 0)$) and $P = (4.5, 4.472)$; the tangent there is $4.5x/9 - 4.472y/16 = 1$.

```plot
{ "title": "Exercise 64 — the tangent at P bisects angle F₁PF₂", "width": 460, "height": 340, "xRange": [-8, 8], "yRange": [-6, 7], "xStep": 2, "yStep": 2,
  "curves": [{"param": {"x": "3*cosh(t)", "y": "4*sinh(t)"}, "t": [-1.4, 1.4]},
             {"param": {"x": "-3*cosh(t)", "y": "4*sinh(t)"}, "t": [-1.4, 1.4]},
             {"fn": "(0.5*x - 1)*16/4.472", "domain": [2.2, 5.8], "color": "#b04a2f", "label": "tangent"}],
  "arrows": [{"from": [-5, 0], "to": [4.5, 4.472], "color": "#2e8b57"}, {"from": [4.5, 4.472], "to": [5, 0], "color": "#2e8b57"}],
  "points": [{"x": -5, "y": 0, "label": "F₁"}, {"x": 5, "y": 0, "label": "F₂"}, {"x": 4.5, "y": 4.472, "label": "P"}],
  "annotations": [{"x": 3.6, "y": 5.0, "text": "α"}, {"x": 4.9, "y": 3.6, "text": "β"}] }
```

---

## Study guide

**Must-do core (about 25 problems).**
- **Reading standard forms:** 1, 3, 11, 12, 19, 20, 21. Each is "match to a box, read off $a$, $b$, $c$ or $p$." Do one of each orientation.
- **Completing the square:** 5, 7, 15, 16, 23, 24. This is where most marks are lost; write the "(coefficient) × (added inside)" balance step explicitly, as in Example 7.
- **Classification:** 25–30, all of them. Look at the signs of the squared terms first, then complete the square.
- **Building equations:** 31, 33, 34, 37, 39, 41, 43, 45, 47. Sketch the given points first: the picture tells you the orientation and center before any algebra.
- **Graphs:** 9, 10, 17, 18. Read the vertex or center and the semi-axes straight off the grid.

**Applications worth the time.** 49 (orbit: the moon's center is a focus, so perilune and apolune distances are $a - c$ and $a + c$ measured from it) and 51 (LORAN: convert the time difference to a distance difference $2a$). These two show exactly why the focal definitions matter. 50 is a quick check that you understand the meaning of $p$.

**Proof set.** 52 (do it: it is the ellipse derivation with one sign changed), 53, 55 (confocal conics, a beautiful family), 56–58 (tangent lines via implicit differentiation), and 63–64 (the reflection properties that make telescopes, lithotripters and whispering galleries work).

**Calculus connections.** 59–62 tie back to Chapters 6–8: the perimeter of an ellipse has no elementary formula, which is why 59–60 require Simpson's Rule, while the area and volumes in 61–62 come out in closed form.
