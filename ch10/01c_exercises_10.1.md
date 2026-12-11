# Section 10.1 — Exercises

*Covers pp. 626–629 of the book (PDF pp. 654–657), plus the end of the Laboratory Project on p. 630 (PDF p. 658). Full set: Exercises 1–50 and the Laboratory Project "Running Circles Around Circles". I preserve Stewart's groupings and numbering exactly; instructions are stated in my own words, with all the mathematics as given.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Sketching by plotting points (Exercises 1–4)

**1–4.** Plot points from the parametric equations to sketch the curve, and mark with an arrow the direction in which it is traced as $t$ increases.

**1.** $x = 1 + \sqrt{t}$, $\quad y = t^2 - 4t$, $\quad 0 \le t \le 5$

**2.** $x = 2\cos t$, $\quad y = t - \cos t$, $\quad 0 \le t \le 2\pi$

**3.** $x = 5\sin t$, $\quad y = t^2$, $\quad -\pi \le t \le \pi$

**4.** `[HINT]` $x = e^{-t} + t$, $\quad y = e^{t} - t$, $\quad -2 \le t \le 2$

---

## Sketch, then eliminate the parameter (Exercises 5–10)

**5–10.**
(a) Sketch the curve by plotting points from the parametric equations; mark the direction of travel as $t$ increases with an arrow.
(b) Eliminate the parameter to obtain a Cartesian equation of the curve.

**5.** $x = 3t - 5$, $\quad y = 2t + 1$

**6.** $x = 1 + t$, $\quad y = 5 - 2t$, $\quad -2 \le t \le 3$

**7.** $x = t^2 - 2$, $\quad y = 5 - 2t$, $\quad -3 \le t \le 4$

**8.** $x = 1 + 3t$, $\quad y = 2 - t^2$

**9.** `[HINT]` $x = \sqrt{t}$, $\quad y = 1 - t$

**10.** $x = t^2$, $\quad y = t^3$

---

## Eliminate the parameter, then sketch (Exercises 11–18)

**11–18.**
(a) Eliminate the parameter to obtain a Cartesian equation of the curve.
(b) Sketch the curve and mark with an arrow the direction in which it is traced as the parameter increases.

**11.** $x = \sin\theta$, $\quad y = \cos\theta$, $\quad 0 \le \theta \le \pi$

**12.** $x = 4\cos\theta$, $\quad y = 5\sin\theta$, $\quad -\pi/2 \le \theta \le \pi/2$

**13.** `[HINT]` $x = \sin t$, $\quad y = \csc t$, $\quad 0 < t < \pi/2$

**14.** $x = e^{t} - 1$, $\quad y = e^{2t}$

**15.** $x = e^{2t}$, $\quad y = t + 1$

**16.** $x = \ln t$, $\quad y = \sqrt{t}$, $\quad t \ge 1$

**17.** $x = \sinh t$, $\quad y = \cosh t$

**18.** $x = 2\cosh t$, $\quad y = 5\sinh t$

---

## Describing motion (Exercises 19–23)

**19–22.** A particle has position $(x, y)$. Describe its motion as $t$ runs through the given interval.

**19.** $x = 3 + 2\cos t$, $\quad y = 1 + 2\sin t$, $\quad \pi/2 \le t \le 3\pi/2$

**20.** $x = 2\sin t$, $\quad y = 4 + \cos t$, $\quad 0 \le t \le 3\pi/2$

**21.** `[HINT]` $x = 5\sin t$, $\quad y = 2\cos t$, $\quad -\pi \le t \le 5\pi$

**22.** $x = \sin t$, $\quad y = \cos^2 t$, $\quad -2\pi \le t \le 2\pi$

**23.** A curve has parametric equations $x = f(t)$, $y = g(t)$, where $f$ has range $[1, 4]$ and $g$ has range $[2, 3]$. What can you conclude about the curve?

---

## From the graphs of x = f(t) and y = g(t) to the curve (Exercises 24–28)

**24.** The graphs of $x = f(t)$ and $y = g(t)$ are given in (a)–(d). Match each pair with one of the parametric curves I–IV, and justify each choice.

> **Figure (Exercise 24, panels a–d) — Graphs of x = f(t) and y = g(t).** Shapes read from the book and reproduced approximately below; in each plot the horizontal axis is $t$, the blue curve is $x = f(t)$ and the red curve is $y = g(t)$.
> (a) $x$ starts at $1$ when $t = 0$, rises to a maximum of $2$ and falls back to about $1$ near $t \approx 1.2$; $y$ starts at $0$, rises quickly to $1$, comes back down through $0$ and turns negative.
> (b) $x$ oscillates between $-2$ and $2$ about three times as $t$ goes from $0$ to about $1.2$; $y$ oscillates between $-2$ and $2$ faster, about four and a half times.
> (c) $x$ is a sine-like wave between $-2$ and $2$ (up, through $0$ at $t = 0$, down to $-2$, up to $2$) over roughly $-1 \le t \le 2$; $y$ is a single hump, $0$ at both ends, reaching $2$ in the middle.
> (d) $x$ wiggles for $t < 0$, then rises steeply and levels off at $2$; $y$ is near $0$ except for a single sharp spike up to $2$ just after $t = 0$.

```plot
{ "title": "Exercise 24(a) — x = f(t) (blue), y = g(t) (red), approximate", "width": 320, "height": 220, "xRange": [-0.2, 1.4], "yRange": [-1.3, 2.4], "xLabel": "t",
  "curves": [{"fn": "1 + sin(2.5*x)", "domain": [0, 1.25], "label": "x"}, {"fn": "sin(5*x)", "domain": [0, 1.25], "color": "#b04a2f", "label": "y"}] }
```

```plot
{ "title": "Exercise 24(b) — x = f(t) (blue), y = g(t) (red), approximate", "width": 320, "height": 220, "xRange": [-0.1, 1.3], "yRange": [-2.4, 2.4], "xLabel": "t",
  "curves": [{"fn": "2*sin(16*x)", "domain": [0, 1.2], "label": "x"}, {"fn": "2*sin(24*x)", "domain": [0, 1.2], "color": "#b04a2f", "label": "y"}] }
```

```plot
{ "title": "Exercise 24(c) — x = f(t) (blue), y = g(t) (red), approximate", "width": 320, "height": 220, "xRange": [-1.2, 2.4], "yRange": [-2.4, 2.4], "xLabel": "t",
  "curves": [{"fn": "-2*sin(PI*x)", "domain": [-1, 2], "label": "x"}, {"fn": "2*sin(PI*(x + 1)/3)", "domain": [-1, 2], "color": "#b04a2f", "label": "y"}] }
```

```plot
{ "title": "Exercise 24(d) — x = f(t) (blue), y = g(t) (red), approximate", "width": 320, "height": 220, "xRange": [-2, 2.4], "yRange": [-2.4, 2.4], "xLabel": "t",
  "curves": [{"fn": "x < 0 ? 2*sin(4*x) : 2*tanh(5*x)", "domain": [-1.8, 2], "label": "x"}, {"fn": "2*exp(-12*(x - 0.25)^2)", "domain": [-1.8, 2], "color": "#b04a2f", "label": "y"}] }
```

> **Figure (Exercise 24, curves I–IV) — The parametric curves to match.** I: a tangle of crossing loops filling roughly the square $0 \le x \le 2$, $-2 \le y \le 2$, like a Lissajous figure. II: a curve that runs along a straight diagonal from the lower left up toward $(2, 2)$ and closes with a loop near $x = 2$. III: a teardrop-shaped closed loop lying in $1 \le x \le 2$, $0 \le y \le 1$, with a pointed end at the left near $x = 1$. IV: a "bow tie" — two lobes crossing each other, spanning $-2 \le x \le 2$ and $0 \le y \le 2$.

**25–27.** Using the given graphs of $x = f(t)$ and $y = g(t)$, sketch the parametric curve $x = f(t)$, $y = g(t)$, with arrows showing the direction of travel as $t$ increases.

**25.**

> **Figure (Exercise 25) — Graphs of x = f(t) and y = g(t).** Left: $x$ is a parabola-shaped graph opening upward with minimum $-1$ at $t = 0$, crossing zero at $t = \pm 1$. Right: $y$ is an increasing cubic-shaped graph, flat at the origin and passing through $(1, 1)$. (Reproduced with $x = t^2 - 1$, $y = t^3$.)

```plot
{ "title": "Exercise 25 — x = f(t)", "width": 260, "height": 220, "xRange": [-2, 2], "yRange": [-1.5, 3], "xLabel": "t", "yLabel": "x",
  "curves": [{"fn": "x*x - 1"}] }
```

```plot
{ "title": "Exercise 25 — y = g(t)", "width": 260, "height": 220, "xRange": [-2, 2], "yRange": [-2, 2], "xLabel": "t", "yLabel": "y",
  "curves": [{"fn": "x^3"}], "points": [{"x": 1, "y": 1}] }
```

**26.**

> **Figure (Exercise 26) — Graphs of x = f(t) and y = g(t).** Left: $x$ comes down from large values for negative $t$, touches $0$ at $t = 0$, makes a small hump for $0 < t < 1$, returns to $0$ at $t = 1$ and then falls. Right: $y$ is a downward parabola with maximum $1$ at $t = 0$ and zeros at $t = \pm 1$. (Reproduced with $x = 3t^2(1 - t)$, $y = 1 - t^2$.)

```plot
{ "title": "Exercise 26 — x = f(t)", "width": 260, "height": 220, "xRange": [-1.2, 1.6], "yRange": [-1.5, 2], "xLabel": "t", "yLabel": "x",
  "curves": [{"fn": "3*x*x*(1 - x)"}] }
```

```plot
{ "title": "Exercise 26 — y = g(t)", "width": 260, "height": 220, "xRange": [-1.6, 1.6], "yRange": [-1.5, 1.5], "xLabel": "t", "yLabel": "y",
  "curves": [{"fn": "1 - x*x"}] }
```

**27.**

> **Figure (Exercise 27) — Graphs of x = f(t) and y = g(t).** Left: $x$ oscillates rapidly between $-1$ and $1$ for $0 \le t \le 1$ (about two and a half periods). Right: $y$ is a single arch from $0$ at $t = 0$ up to $1$ and back to $0$ at $t = 1$. (Reproduced with $x = \cos 5\pi t$, $y = \sin \pi t$.)

```plot
{ "title": "Exercise 27 — x = f(t)", "width": 260, "height": 220, "xRange": [-0.1, 1.2], "yRange": [-1.4, 1.4], "xLabel": "t", "yLabel": "x",
  "curves": [{"fn": "cos(5*PI*x)", "domain": [0, 1]}] }
```

```plot
{ "title": "Exercise 27 — y = g(t)", "width": 260, "height": 220, "xRange": [-0.1, 1.2], "yRange": [-0.3, 1.3], "xLabel": "t", "yLabel": "y",
  "curves": [{"fn": "sin(PI*x)", "domain": [0, 1]}] }
```

**28.** Match each set of parametric equations with one of the graphs I–VI, giving reasons. (Do it without a graphing device.)
(a) $x = t^4 - t + 1$, $\quad y = t^2$
(b) $x = t^2 - 2t$, $\quad y = \sqrt{t}$
(c) $x = \sin 2t$, $\quad y = \sin(t + \sin 2t)$
(d) $x = \cos 5t$, $\quad y = \sin 2t$
(e) $x = t + \sin 4t$, $\quad y = t^2 + \cos 3t$
(f) $x = \dfrac{\sin 2t}{4 + t^2}$, $\quad y = \dfrac{\cos 2t}{4 + t^2}$

> **Figure (Exercise 28) — Graphs I–VI.** I: a curve starting at the origin that bulges slightly left, then sweeps up and to the right, flattening out. II: a symmetric shape with two crossing strands forming an X at the centre and wide curved arms. III: a spiral of rings shrinking into the origin. IV: a tall, wavy, roughly U-shaped curve, symmetric-looking about the $y$-axis, with wiggles on both arms. V: two branches in the first quadrant that start near the $x$-axis and rise to the right, one above the other. VI: a lattice of interwoven loops filling a rectangle, a Lissajous figure. (Drawn below from the equations; which is which is the exercise.)

```plot
{ "title": "Exercise 28 — graph I", "width": 240, "height": 240, "xRange": [-1.5, 8.5], "yRange": [-0.3, 3.2],
  "curves": [{"param": {"x": "t*t - 2*t", "y": "sqrt(t)"}, "t": [0, 4.2]}] }
```

```plot
{ "title": "Exercise 28 — graph II", "width": 240, "height": 240, "xRange": [-1.3, 1.3], "yRange": [-1.3, 1.3],
  "curves": [{"param": {"x": "sin(2*t)", "y": "sin(t + sin(2*t))"}, "t": [0, 6.2832]}] }
```

```plot
{ "title": "Exercise 28 — graph III", "width": 240, "height": 240, "xRange": [-0.3, 0.3], "yRange": [-0.3, 0.3],
  "curves": [{"param": {"x": "sin(2*t)/(4 + t*t)", "y": "cos(2*t)/(4 + t*t)"}, "t": [-12, 12], "samples": 2000}] }
```

```plot
{ "title": "Exercise 28 — graph IV", "width": 240, "height": 240, "xRange": [-3.5, 3.5], "yRange": [-1, 7.5],
  "curves": [{"param": {"x": "t + sin(4*t)", "y": "t*t + cos(3*t)"}, "t": [-2.6, 2.6]}] }
```

```plot
{ "title": "Exercise 28 — graph V", "width": 240, "height": 240, "xRange": [-0.5, 8], "yRange": [-0.3, 3],
  "curves": [{"param": {"x": "t^4 - t + 1", "y": "t*t"}, "t": [-1.6, 1.75]}] }
```

```plot
{ "title": "Exercise 28 — graph VI", "width": 240, "height": 240, "xRange": [-1.3, 1.3], "yRange": [-1.3, 1.3],
  "curves": [{"param": {"x": "cos(5*t)", "y": "sin(2*t)"}, "t": [0, 6.2832], "samples": 1500}] }
```

---

## Graphing with technology (Exercises 29–30)

**29.** `[GRAPH]` Graph the curve $x = y - 3y^3 + y^5$.

**30.** `[GRAPH]` Graph the curves $y = x^5$ and $x = y(y - 1)^2$, and find their points of intersection to one decimal place.

---

## Finding parametric equations (Exercises 31–36)

**31.** `[HINT]`
(a) Show that the parametric equations
$$x = x_1 + (x_2 - x_1)t \qquad y = y_1 + (y_2 - y_1)t \qquad 0 \le t \le 1$$
describe the line segment joining $P_1(x_1, y_1)$ to $P_2(x_2, y_2)$.
(b) Find parametric equations for the segment from $(-2, 7)$ to $(3, -1)$.

**32.** `[GRAPH]` Using a graphing device and the result of Exercise 31(a), draw the triangle with vertices $A(1, 1)$, $B(4, 2)$ and $C(1, 5)$.

**33.** `[HINT]` A particle moves on the circle $x^2 + (y - 1)^2 = 4$. Find parametric equations for its path if it moves:
(a) once around clockwise, starting at $(2, 1)$;
(b) three times around counterclockwise, starting at $(2, 1)$;
(c) halfway around counterclockwise, starting at $(0, 3)$.

**34.** `[HINT]` `[GRAPH]`
(a) Find parametric equations for the ellipse $x^2/a^2 + y^2/b^2 = 1$. [Hint: Modify the equations of the circle in Example 2.]
(b) Use your equations to graph the ellipse for $a = 3$ and $b = 1, 2, 4, 8$.
(c) Describe how the shape of the ellipse changes as $b$ varies.

**35–36.** `[GRAPH]` Reproduce the picture with a graphing calculator or computer.

**35.**

> **Figure (Exercise 35) — A smiley face.** A circle of radius 2 centred at $(2, 2)$, touching both axes; two tiny circles for eyes near $(1.3, 3.1)$ and $(2.7, 3.1)$; and a smile, the lower half of a small circle centred at $(2, 2)$. Ticks at $2$ on both axes.

```plot
{ "title": "Exercise 35", "width": 300, "height": 300, "xRange": [-0.5, 4.5], "yRange": [-0.5, 4.5],
  "curves": [{"param": {"x": "2 + 2*cos(t)", "y": "2 + 2*sin(t)"}, "t": [0, 6.2832]},
             {"param": {"x": "1.3 + 0.1*cos(t)", "y": "3.1 + 0.1*sin(t)"}, "t": [0, 6.2832]},
             {"param": {"x": "2.7 + 0.1*cos(t)", "y": "3.1 + 0.1*sin(t)"}, "t": [0, 6.2832]},
             {"param": {"x": "2 + 0.8*cos(t)", "y": "2 + 0.8*sin(t)"}, "t": [3.1416, 6.2832]}] }
```

**36.**

> **Figure (Exercise 36) — A wagon.** A flat bed along $y = 2$ from about $x = 1$ to $x = 10$, with short vertical sides rising to $y = 4$ at each end and a handle running diagonally up and to the right from the top of the right side. Two wheels hang below the bed: lower half-circles of radius 1 centred at $(3, 2)$ and $(8, 2)$. Ticks at $3$ and $8$ on the $x$-axis and at $2$ and $4$ on the $y$-axis.

```plot
{ "title": "Exercise 36", "width": 420, "height": 260, "xRange": [0, 14], "yRange": [0, 8],
  "curves": [{"data": [[1, 4], [1, 2], [10, 2], [10, 4], [13, 7]], "mode": "line"},
             {"param": {"x": "3 + cos(t)", "y": "2 + sin(t)"}, "t": [3.1416, 6.2832]},
             {"param": {"x": "8 + cos(t)", "y": "2 + sin(t)"}, "t": [3.1416, 6.2832]}] }
```

---

## Same curve, different parametrizations (Exercises 37–38)

**37–38.** Compare the curves given by these parametric equations. In what ways do they differ?

**37.** (a) $x = t^3$, $y = t^2$ $\qquad$ (b) $x = t^6$, $y = t^4$ $\qquad$ (c) $x = e^{-3t}$, $y = e^{-2t}$

**38.** (a) $x = t$, $y = t^{-2}$ $\qquad$ (b) $x = \cos t$, $y = \sec^2 t$ $\qquad$ (c) $x = e^{t}$, $y = e^{-2t}$

---

## Curves from geometry (Exercises 39–44)

**39.** Derive Equations 1 (the cycloid) for the case $\pi/2 < \theta < \pi$.

**40.** A point $P$ lies at distance $d$ from the centre of a circle of radius $r$. As the circle rolls along a straight line, $P$ traces a curve called a **trochoid** (think of a point on a bicycle spoke); the cycloid is the special case $d = r$. Using the same parameter $\theta$ as for the cycloid, with the line taken as the $x$-axis and $\theta = 0$ when $P$ is at one of its lowest points, show that the trochoid has parametric equations
$$x = r\theta - d\sin\theta \qquad y = r - d\cos\theta$$
Sketch the trochoid when $d < r$ and when $d > r$.

**41.** `[HINT]` Here $a$ and $b$ are fixed numbers. Using the angle $\theta$ as parameter, find parametric equations for the curve formed by all possible positions of the point $P$ in the figure. Then eliminate the parameter and identify the curve.

> **Figure (Exercise 41).** Two concentric circles centred at the origin $O$, of radii $a$ (outer) and $b$ (inner). A ray from $O$ at angle $\theta$ to the positive $x$-axis meets the inner circle and the outer circle. $P$ has the $x$-coordinate of the outer intersection and the $y$-coordinate of the inner one: a vertical segment drops from the outer intersection and a horizontal segment runs from the inner intersection, meeting at a right angle at $P$. (Drawn with $a = 2.5$, $b = 1$, $\theta \approx 0.8$.)

```plot
{ "title": "Exercise 41", "width": 360, "height": 320, "xRange": [-3, 3.5], "yRange": [-3, 3],
  "curves": [{"param": {"x": "2.5*cos(t)", "y": "2.5*sin(t)"}, "t": [0, 6.2832], "color": "#d9822b"},
             {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#d9822b"},
             {"data": [[0, 0], [1.742, 1.793]], "mode": "line"},
             {"data": [[1.742, 1.793], [1.742, 0.717]], "mode": "line"},
             {"data": [[0.697, 0.717], [1.742, 0.717]], "mode": "line"}],
  "arrows": [{"from": [0, 0], "to": [-2.17, 1.25], "color": "#555", "label": "a"}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 1.742, "y": 0.717, "label": "P"}],
  "annotations": [{"x": 0.45, "y": 0.18, "text": "θ"}, {"x": 0.25, "y": 0.75, "text": "b"}] }
```

**42.** Here $a$ and $b$ are fixed numbers. Using the angle $\theta$ as parameter, find parametric equations for the curve formed by all possible positions of the point $P$ in the figure. The segment $AB$ is tangent to the larger circle.

> **Figure (Exercise 42).** Concentric circles about $O$ with radii $a$ (outer) and $b$ (inner). A ray from $O$ at angle $\theta$ meets the outer circle at $A$; the tangent line to the outer circle at $A$ meets the $x$-axis at $B$. $P$ lies directly above $B$, at the height of the point where the ray crosses the inner circle (a horizontal segment from that point to $P$, a vertical one from $B$ up to $P$). (Drawn with $a = 2.5$, $b = 1$, $\theta \approx 0.8$.)

```plot
{ "title": "Exercise 42", "width": 380, "height": 300, "xRange": [-3, 4.2], "yRange": [-2.8, 2.8],
  "curves": [{"param": {"x": "2.5*cos(t)", "y": "2.5*sin(t)"}, "t": [0, 6.2832], "color": "#d9822b"},
             {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#d9822b"},
             {"data": [[0, 0], [1.742, 1.793]], "mode": "line"},
             {"data": [[1.742, 1.793], [3.588, 0]], "mode": "line"},
             {"data": [[0.697, 0.717], [3.588, 0.717]], "mode": "line"},
             {"data": [[3.588, 0], [3.588, 0.717]], "mode": "line"}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 1.742, "y": 1.793, "label": "A"}, {"x": 3.588, "y": 0, "label": "B"}, {"x": 3.588, "y": 0.717, "label": "P"}],
  "annotations": [{"x": 0.45, "y": 0.18, "text": "θ"}, {"x": -1.4, "y": 1.1, "text": "a"}, {"x": 0.2, "y": 0.75, "text": "b"}] }
```

**43.** The **witch of Maria Agnesi** is the curve formed by all possible positions of the point $P$ in the figure. Show that it has parametric equations
$$x = 2a\cot\theta \qquad y = 2a\sin^2\theta$$
and sketch the curve.

> **Figure (Exercise 43).** A circle of radius $a$ centred at $(0, a)$, tangent to the $x$-axis at $O$ and to the horizontal line $y = 2a$ at the top. A ray from $O$ at angle $\theta$ to the $x$-axis meets the circle at $A$ and the line $y = 2a$ at $C$. $P$ is the point with the $x$-coordinate of $C$ and the $y$-coordinate of $A$ (a horizontal segment from $A$ and a vertical one from $C$ meet at a right angle at $P$). (Drawn with $a = 1$, $\theta = 0.9$.)

```plot
{ "title": "Exercise 43", "width": 360, "height": 300, "xRange": [-1.5, 2.5], "yRange": [-0.3, 2.5],
  "curves": [{"param": {"x": "cos(t)", "y": "1 + sin(t)"}, "t": [0, 6.2832], "color": "#d9822b"},
             {"data": [[0, 0], [1.587, 2]], "mode": "line"},
             {"data": [[0.974, 1.227], [1.587, 1.227]], "mode": "line"},
             {"data": [[1.587, 2], [1.587, 1.227]], "mode": "line"}],
  "lines": [{"type": "horizontal", "y": 2, "color": "#555"}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 0.974, "y": 1.227, "label": "A"}, {"x": 1.587, "y": 2, "label": "C"}, {"x": 1.587, "y": 1.227, "label": "P"}],
  "annotations": [{"x": -1.1, "y": 2.15, "text": "y = 2a"}, {"x": 0.3, "y": 0.12, "text": "θ"}] }
```

**44.**
(a) Find parametric equations for the set of all points $P$ as in the figure with $|OP| = |AB|$. (This curve is the **cissoid of Diocles**, named for the Greek scholar who used it as a graphical way to construct the edge of a cube with twice the volume of a given cube.)
(b) Use the geometric description to sketch the curve roughly by hand, then check your sketch by graphing the parametric equations.

> **Figure (Exercise 44).** A circle of radius $a$ centred at $(a, 0)$, passing through the origin $O$, and the vertical line $x = 2a$ tangent to it on the right. A ray from $O$ meets the circle at $A$ and the line $x = 2a$ at $B$. On the same ray, $P$ is placed so that $|OP| = |AB|$ (tick marks show the two equal lengths). (Drawn with $a = 1$ and the ray at angle $0.5$.)

```plot
{ "title": "Exercise 44", "width": 360, "height": 280, "xRange": [-0.3, 2.6], "yRange": [-1.2, 1.4],
  "curves": [{"param": {"x": "1 + cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#3a8fd1"},
             {"data": [[0, 0], [2, 1.093]], "mode": "line"}],
  "lines": [{"type": "vertical", "x": 2, "color": "#555"}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 1.540, "y": 0.841, "label": "A"}, {"x": 2, "y": 1.093, "label": "B"}, {"x": 0.460, "y": 0.251, "label": "P"}, {"x": 1, "y": 0, "label": "a"}],
  "annotations": [{"x": 2.2, "y": 0.6, "text": "x = 2a"}] }
```

---

## Particles, projectiles and families of curves (Exercises 45–50)

**45.** `[GRAPH]` One particle has position at time $t$
$$x_1 = 3\sin t \qquad y_1 = 2\cos t \qquad 0 \le t \le 2\pi$$
and a second particle has position
$$x_2 = -3 + \cos t \qquad y_2 = 1 + \sin t \qquad 0 \le t \le 2\pi$$
(a) Graph both paths. How many intersection points are there?
(b) Are any of these intersection points **collision points** — places where the particles are at the same point *at the same time*? If so, find them.
(c) Describe what happens if instead the second particle's path is
$$x_2 = 3 + \cos t \qquad y_2 = 1 + \sin t \qquad 0 \le t \le 2\pi$$

**46.** A projectile is fired with initial speed $v_0$ m/s at angle $\alpha$ above the horizontal. Neglecting air resistance, its position after $t$ seconds is
$$x = (v_0\cos\alpha)t \qquad y = (v_0\sin\alpha)t - \tfrac12 g t^2$$
where $g = 9.8\ \text{m/s}^2$ is the acceleration due to gravity.
(a) A gun is fired with $\alpha = 30^\circ$ and $v_0 = 500$ m/s. When does the bullet hit the ground, how far from the gun does it land, and what is its maximum height?
(b) `[GRAPH]` Check part (a) with a graphing device. Then graph the path for several other angles $\alpha$ to see where the projectile lands, and summarize what you find.
(c) Eliminate the parameter to show the path is a parabola.

**47.** `[HINT]` `[GRAPH]` Investigate the family of curves $x = t^2$, $y = t^3 - ct$. How does the shape change as $c$ increases? Illustrate by graphing several members.

**48.** `[GRAPH]` The **swallowtail catastrophe curves** are given by $x = 2ct - 4t^3$, $y = -ct^2 + 3t^4$. Graph several of them. What features do they share, and how do they change as $c$ increases?

**49.** `[HINT]` `[GRAPH]` The curves $x = a\sin nt$, $y = b\cos t$ are **Lissajous figures**. Investigate how they change as $a$, $b$ and $n$ vary (take $n$ to be a positive integer).

**50.** `[GRAPH]` Investigate the family $x = \cos t$, $y = \sin t - \sin ct$, where $c > 0$. Begin with positive integers $c$ and watch how the shape changes as $c$ increases; then explore what can happen when $c$ is a fraction.

---

## Laboratory Project — Running Circles Around Circles `[GRAPH]`

This project studies two families of curves traced by a point on a circle that rolls around another circle: **hypocycloids** (rolling inside) and **epicycloids** (rolling outside). They are the cycloid's cousins, and the curves a Spirograph toy draws. (Stewart's margin points to TEC Module 10.1B, which animates the rolling circles.)

> **Figure (Laboratory Project) — Setting up the hypocycloid.** A large circle of radius $a$ centred at $O$, meeting the positive $x$-axis at $A(a, 0)$. Inside it, a small circle $C$ of radius $b$ is tangent internally; the line from $O$ through the small circle's centre makes angle $\theta$ with the $x$-axis, and $P$ is a marked point on the small circle (which started at $(a, 0)$). (Drawn with $a = 3$, $b = 1$, $\theta = 0.9$, with the hypocycloid traced so far.)

```plot
{ "title": "Laboratory Project — a = 3, b = 1, θ = 0.9", "width": 340, "height": 340, "xRange": [-3.6, 3.6], "yRange": [-3.6, 3.6],
  "curves": [{"param": {"x": "3*cos(t)", "y": "3*sin(t)"}, "t": [0, 6.2832], "color": "#3a8fd1"},
             {"param": {"x": "1.243 + cos(t)", "y": "1.567 + sin(t)"}, "t": [0, 6.2832], "color": "#b04a2f"},
             {"param": {"x": "2*cos(t) + cos(2*t)", "y": "2*sin(t) - sin(2*t)"}, "t": [0, 0.9], "color": "#555", "arrow": true},
             {"data": [[0, 0], [1.243, 1.567]], "mode": "line", "color": "#888"}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 3, "y": 0, "label": "A (a, 0)"}, {"x": 1.243, "y": 1.567, "label": "C"}, {"x": 1.016, "y": 0.593, "label": "P"}],
  "annotations": [{"x": 0.45, "y": 0.2, "text": "θ"}] }
```

**Problem 1.** A **hypocycloid** is traced by a fixed point $P$ on a circle $C$ of radius $b$ as $C$ rolls around the inside of a circle with centre $O$ and radius $a$. Show that, if $P$ starts at $(a, 0)$ and $\theta$ is chosen as in the figure, the hypocycloid has parametric equations
$$x = (a - b)\cos\theta + b\cos\!\left(\frac{a - b}{b}\,\theta\right) \qquad y = (a - b)\sin\theta - b\sin\!\left(\frac{a - b}{b}\,\theta\right)$$
Here $a$ is the radius of the fixed circle, $b$ the radius of the rolling circle, and $\theta$ the angle from the positive $x$-axis to the line through $O$ and the rolling circle's centre.

**Problem 2.** Graph hypocycloids with $b = 1$ and $a$ a positive integer (a graphing device or TEC Module 10.1B). How does $a$ affect the picture? Show that for $a = 4$ the equations reduce to
$$x = 4\cos^3\theta \qquad y = 4\sin^3\theta$$
This curve is the **hypocycloid of four cusps**, or **astroid**.

**Problem 3.** Now take $b = 1$ and $a = n/d$, a fraction in lowest terms. First set $n = 1$ and find graphically how the denominator $d$ affects the shape; then vary $n$ with $d$ fixed. What happens when $n = d + 1$?

**Problem 4.** What happens when $b = 1$ and $a$ is irrational? Try $a = \sqrt2$ or $a = e - 2$, graph over longer and longer $\theta$-intervals, and speculate on what the graph over *all* real $\theta$ would look like.

**Problem 5.** If $C$ rolls around the *outside* of the fixed circle, $P$ traces an **epicycloid**. Find parametric equations for it.

**Problem 6.** Explore the possible shapes of epicycloids, using methods like those of Problems 2–4.

---

## Study guide

**Must-do set.**

- **5, 9, 13, 16** — eliminating the parameter *and checking the range*. Exercises 9, 13 and 16 each produce only part of the Cartesian curve (as in Example 5); the restriction is the point of the exercise.
- **11, 12, 17, 18** — the identities $\sin^2 + \cos^2 = 1$ and $\cosh^2 - \sinh^2 = 1$ are the standard elimination tools for trig and hyperbolic parametrizations. Exercise 17 gives only the upper branch of a hyperbola.
- **19–22** — "describe the motion" means: which curve, where it starts and ends, which direction, and how many times. Exercise 21 traces an ellipse three times.
- **24–27** — reading a parametric curve from the separate graphs of $x(t)$ and $y(t)$, as in Figure 8. Very common on exams.
- **31, 33, 34** — building parametrizations: segments, circles traversed in a prescribed way, ellipses. You will need all three in Chapter 13 (vector functions) and Chapter 16 (line integrals).
- **40** — the trochoid; a natural generalization of the cycloid derivation in Example 7.
- **46** — projectile motion, the most-used parametric curve in physics.

**If you have more time.** 28 (pure reasoning about parametric equations, no technology), 37–38 (one curve, many parametrizations — the "curve vs. parametric curve" idea of Examples 2–3), 41–43 (classical curves from geometry), and 45 (intersection vs. collision: a common source of exam questions).

**Technology exercises.** 47–50 and the Laboratory Project reward an hour with a grapher: practise spotting where a family changes *type* (cusp, loop, self-intersection), as in Example 8.
