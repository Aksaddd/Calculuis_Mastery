# Section 10.3 — Polar Coordinates

*Covers pp. 639–643 of the book (PDF pp. 667–671). This unit builds the polar coordinate system, the conversions between polar and Cartesian coordinates, and the first polar curves (circles, lines, the cardioid and the four-leaved rose). Examples 1–8.*

---

## The polar coordinate system

Cartesian coordinates locate a point by two signed distances measured from two perpendicular axes. Stewart now introduces a second system, going back to Newton, that locates a point by *how far away* it is and *in which direction* it lies. Anything with rotational structure (orbits, antennas radiating in all directions, spirals, flowers) is far easier to describe this way.

The ingredients:

- a fixed point $O$, the **pole** (it plays the role of the origin);
- a ray starting at $O$, the **polar axis**, normally drawn horizontally to the right, so it coincides with the positive $x$-axis.

For any other point $P$, let $r$ be the distance from $O$ to $P$, and let $\theta$ be the angle (in radians, as a rule) from the polar axis to the segment $OP$. The ordered pair $(r, \theta)$ is the pair of **polar coordinates** of $P$.

- $r$ is the distance from the pole (the "radius").
- $\theta$ is the direction angle: positive when you rotate counterclockwise from the polar axis, negative when you rotate clockwise.

The pole itself has $r = 0$ and no well-defined direction, so we agree that $(0, \theta)$ names the pole for *every* $\theta$.

> **Figure 1 — Polar coordinates of a point.** The pole $O$, the polar axis running to the right along the $x$-direction, and a point $P(r, \theta)$ joined to $O$ by a segment of length $r$; the angle $\theta$ is marked between the polar axis and $OP$.

```plot
{ "title": "Figure 1 — The point P(r, θ)", "width": 420, "height": 300, "xRange": [-0.5, 3.5], "yRange": [-0.5, 2.5],
  "xStep": 1, "yStep": 1,
  "arrows": [{"from": [0, 0], "to": [3.3, 0], "color": "#000", "label": "polar axis"},
             {"from": [0, 0], "to": [1.5, 1.9], "color": "#1f6fb2", "label": "r"}],
  "curves": [{"param": {"x": "0.6*cos(t)", "y": "0.6*sin(t)"}, "t": [0, 0.9025], "color": "#b04a2f", "arrow": true}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 1.5, "y": 1.9, "label": "P(r, θ)"}],
  "annotations": [{"x": 0.75, "y": 0.3, "text": "θ", "color": "#b04a2f"}] }
```

### Negative values of $r$

Stewart extends the definition so that $r$ may be negative: $(-r, \theta)$ is the point at the same distance $|r|$ from $O$ on the same line through $O$, but on the **opposite side** of the pole from $(r, \theta)$. In practice:

- if $r > 0$, the point lies in the same quadrant as the angle $\theta$;
- if $r < 0$, it lies in the quadrant diametrically opposite.

Since stepping to the opposite side of $O$ is the same as rotating by an extra half-turn,

$$(-r, \theta) \text{ and } (r, \theta + \pi) \text{ are the same point.}$$

Here $r$ is the (signed) radius and $\theta + \pi$ is the direction $\theta$ turned through $180^\circ$.

> **Figure 2 — The points $(r, \theta)$ and $(-r, \theta)$.** A line through $O$; the point $(r, \theta)$ on the ray at angle $\theta$, and $(-r, \theta)$ on the opposite ray, which points in direction $\theta + \pi$. Both are distance $|r|$ from $O$.

```plot
{ "title": "Figure 2 — (r, θ) and (−r, θ) on opposite sides of O", "width": 420, "height": 320, "xRange": [-2.5, 2.5], "yRange": [-2, 2],
  "xStep": 1, "yStep": 1,
  "lines": [{"type": "horizontal", "y": 0, "color": "#999"}],
  "curves": [{"fn": "0.75*x", "domain": [-2.2, 2.2], "color": "#888"}],
  "points": [{"x": 1.6, "y": 1.2, "label": "(r, θ)"}, {"x": -1.6, "y": -1.2, "label": "(−r, θ)"}, {"x": 0, "y": 0, "label": "O"}],
  "annotations": [{"x": 0.7, "y": 0.18, "text": "θ"}, {"x": -0.5, "y": 0.35, "text": "θ + π"}] }
```

### Example 1 — Plotting points given in polar coordinates

Plot the points with polar coordinates
(a) $(1, 5\pi/4)$  (b) $(2, 3\pi)$  (c) $(2, -2\pi/3)$  (d) $(-3, 3\pi/4)$.

*Solution.* For each point, first turn to the angle, then walk $|r|$ units (forward if $r>0$, backward if $r<0$).

(a) $5\pi/4$ is $45^\circ$ past the negative $x$-axis, in the third quadrant; walk 1 unit that way.

(b) $3\pi = 2\pi + \pi$: one full turn and then a half-turn, so the direction is the negative $x$-axis; walk 2 units.

(c) $-2\pi/3$ is a clockwise rotation of $120^\circ$, which lands in the third quadrant; walk 2 units.

(d) The angle $3\pi/4$ points into the second quadrant, but $r = -3$ is negative, so we walk 3 units *backwards*, ending in the fourth quadrant.

The Cartesian positions (using the conversion formulas proved below) are approximately $(-0.71, -0.71)$, $(-2, 0)$, $(-1, -1.73)$ and $(2.12, -2.12)$.

> **Figure 3 — The four points of Example 1.** Each point drawn with the ray at its angle: (a) $(1, 5\pi/4)$ in the third quadrant; (b) $(2, 3\pi)$ on the negative $x$-axis; (c) $(2, -2\pi/3)$ in the third quadrant, angle measured clockwise; (d) $(-3, 3\pi/4)$ in the fourth quadrant, opposite the second-quadrant direction $3\pi/4$.

```plot
{ "title": "Figure 3 — Points of Example 1", "width": 460, "height": 400, "xRange": [-3.2, 3.2], "yRange": [-3, 2.5],
  "xStep": 1, "yStep": 1,
  "curves": [{"fn": "-x", "domain": [-2.2, 2.2], "color": "#ccc"}],
  "arrows": [{"from": [0, 0], "to": [-0.707, -0.707], "color": "#1f6fb2"},
             {"from": [0, 0], "to": [-2, 0], "color": "#2e8b57"},
             {"from": [0, 0], "to": [-1, -1.732], "color": "#b04a2f"},
             {"from": [0, 0], "to": [-1.5, 1.5], "color": "#999"}],
  "points": [{"x": -0.707, "y": -0.707, "label": "(1, 5π/4)"}, {"x": -2, "y": 0, "label": "(2, 3π)"},
             {"x": -1, "y": -1.732, "label": "(2, −2π/3)"}, {"x": 2.121, "y": -2.121, "label": "(−3, 3π/4)"}],
  "annotations": [{"x": -1.6, "y": 1.75, "text": "direction 3π/4", "color": "#777"}] }
```

### Many names for one point

In Cartesian coordinates each point has exactly one name. In polar coordinates it has infinitely many. The point $(1, 5\pi/4)$ of Example 1(a) can also be written

$$(1, -3\pi/4), \qquad (1, 13\pi/4), \qquad (-1, \pi/4).$$

> **Figure 4 — Four names for the same point.** Four copies of the same picture: the point at distance 1 in direction $5\pi/4$, labelled successively $(1, 5\pi/4)$ (counterclockwise rotation), $(1, -3\pi/4)$ (clockwise rotation), $(1, 13\pi/4)$ (one full extra turn) and $(-1, \pi/4)$ (turn to $\pi/4$, then step backwards).

```plot
{ "title": "Figure 4 — (1, 5π/4) = (1, −3π/4) = (1, 13π/4) = (−1, π/4)", "width": 420, "height": 320, "xRange": [-1.5, 1.5], "yRange": [-1.2, 1.2],
  "xStep": 0.5, "yStep": 0.5,
  "curves": [{"param": {"x": "0.35*cos(t)", "y": "0.35*sin(t)"}, "t": [0, 3.927], "color": "#1f6fb2", "arrow": true},
             {"param": {"x": "0.5*cos(t)", "y": "0.5*sin(t)"}, "t": [0, -2.356], "color": "#b04a2f", "arrow": true},
             {"fn": "x", "domain": [-0.9, 0.9], "color": "#999"}],
  "points": [{"x": -0.707, "y": -0.707, "label": "P"}, {"x": 0.707, "y": 0.707, "style": "open", "label": "direction π/4"}] }
```

A complete counterclockwise revolution is an angle of $2\pi$, so in general the point $(r, \theta)$ is also named by

$$(r, \theta + 2n\pi) \qquad \text{and} \qquad (-r, \theta + (2n+1)\pi),$$

where $n$ is any integer (adding $2n\pi$ makes $n$ full turns; adding an odd multiple of $\pi$ flips the direction, which is undone by flipping the sign of $r$).

**Why you should care.** This non-uniqueness is the single biggest source of mistakes in this chapter: two polar curves can cross at a point that one curve reaches with one name and the other with a different name (Section 10.4 will make you pay attention to this when finding intersection points).

## Connecting polar and Cartesian coordinates

Put the pole at the origin and the polar axis along the positive $x$-axis. If $P$ has Cartesian coordinates $(x, y)$ and polar coordinates $(r, \theta)$, the right triangle in Figure 5 gives $\cos\theta = x/r$ and $\sin\theta = y/r$, hence

> **Equations 1 (polar to Cartesian).**
> $$x = r\cos\theta \qquad\qquad y = r\sin\theta$$
> Here $r$ is the signed distance from the origin, $\theta$ is the polar angle, and $(x, y)$ are the Cartesian coordinates of the same point.

The picture shows only $r > 0$ and $0 < \theta < \pi/2$, but the equations hold for **all** $r$ and $\theta$ because they are exactly the general definitions of sine and cosine (Appendix D) scaled by $r$; a negative $r$ just flips both signs, which is the same as adding $\pi$ to $\theta$.

> **Figure 5 — The right triangle linking the two systems.** The point $P$, labelled both $P(r, \theta)$ and $P(x, y)$; the hypotenuse $OP$ of length $r$; the horizontal leg of length $x$ along the $x$-axis and the vertical leg of length $y$; the angle $\theta$ at $O$.

```plot
{ "title": "Figure 5 — x = r cos θ, y = r sin θ", "width": 440, "height": 320, "xRange": [-0.5, 3.5], "yRange": [-0.5, 2.5],
  "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0, 0], [3, 2], [3, 0], [0, 0]], "mode": "line", "color": "#1f6fb2"},
             {"param": {"x": "0.6*cos(t)", "y": "0.6*sin(t)"}, "t": [0, 0.588], "color": "#b04a2f"}],
  "points": [{"x": 3, "y": 2, "label": "P(r, θ) = P(x, y)"}, {"x": 0, "y": 0, "label": "O"}],
  "annotations": [{"x": 1.3, "y": 1.15, "text": "r"}, {"x": 1.5, "y": -0.2, "text": "x"}, {"x": 3.15, "y": 1, "text": "y"},
                  {"x": 0.8, "y": 0.2, "text": "θ", "color": "#b04a2f"}] }
```

Going the other way, square and add Equations 1, or divide them:

> **Equations 2 (Cartesian to polar).**
> $$r^2 = x^2 + y^2 \qquad\qquad \tan\theta = \frac{y}{x}$$
> Here $x, y$ are the Cartesian coordinates of the point, $r$ its distance from the origin (up to sign) and $\theta$ its polar angle.

### Example 2 — Polar to Cartesian

Convert $(2, \pi/3)$ from polar to Cartesian coordinates.

*Solution.* With $r = 2$ and $\theta = \pi/3$, Equations 1 give

$$x = r\cos\theta = 2\cos\frac{\pi}{3} = 2\cdot\frac12 = 1, \qquad y = r\sin\theta = 2\sin\frac{\pi}{3} = 2\cdot\frac{\sqrt3}{2} = \sqrt3.$$

So the point is $(1, \sqrt3)$ in Cartesian coordinates. This direction is always one-step, with no ambiguity.

### Example 3 — Cartesian to polar

Write the point with Cartesian coordinates $(1, -1)$ in polar coordinates.

*Solution.* Choosing $r$ positive, Equations 2 give

$$r = \sqrt{x^2 + y^2} = \sqrt{1^2 + (-1)^2} = \sqrt2, \qquad \tan\theta = \frac{y}{x} = -1.$$

The equation $\tan\theta = -1$ has two solutions in $[0, 2\pi)$, namely $3\pi/4$ and $7\pi/4$. The point $(1, -1)$ is in the **fourth** quadrant, so we must take a fourth-quadrant angle: $\theta = -\pi/4$ or $\theta = 7\pi/4$. Two acceptable answers are $(\sqrt2, -\pi/4)$ and $(\sqrt2, 7\pi/4)$.

> **Note.** Equations 2 alone do **not** pin down $\theta$: as $\theta$ runs through $0 \le \theta < 2\pi$, every value of $\tan\theta$ occurs twice (tangent has period $\pi$). So finding some $r$ and $\theta$ that satisfy Equations 2 is not enough; you must pick $\theta$ so that $(r, \theta)$ lands in the correct quadrant, as in Example 3.

**Trap to avoid.** A calculator's $\tan^{-1}(y/x)$ always returns an angle in $(-\pi/2, \pi/2)$, i.e. quadrants I or IV. For a point like $(-1, 1)$ it would give $-\pi/4$, which is wrong by $\pi$. Always check the quadrant (programming languages provide `atan2(y, x)` precisely to do this for you).

## Polar curves

The **graph of a polar equation** $r = f(\theta)$, or more generally $F(r, \theta) = 0$, is the set of all points $P$ that have *at least one* polar representation $(r, \theta)$ satisfying the equation. ("At least one" matters: because each point has many names, a point is on the curve if any of its names works.)

### Example 4 — The curve $r = 2$

What curve does the polar equation $r = 2$ represent?

*Solution.* It consists of all points $(r, \theta)$ with $r = 2$, whatever $\theta$ is. Since $r$ is distance from the pole, this is the circle with center $O$ and radius 2. More generally, $r = a$ is the circle centered at $O$ with radius $|a|$. Compare the Cartesian equation $x^2 + y^2 = 4$: the polar version is dramatically simpler because the curve is perfectly adapted to the coordinate system.

> **Figure 6 — Circles $r = a$.** Concentric circles centered at the pole with radii $\tfrac12$, 1, 2 and 4, each labelled with its equation.

```plot
{ "title": "Figure 6 — r = 1/2, r = 1, r = 2, r = 4", "width": 440, "height": 440, "xRange": [-4.5, 4.5], "yRange": [-4.5, 4.5],
  "xStep": 1, "yStep": 1,
  "curves": [{"polar": "0.5", "t": [0, 6.2832], "label": "r = 1/2"}, {"polar": "1", "t": [0, 6.2832], "label": "r = 1"},
             {"polar": "2", "t": [0, 6.2832], "label": "r = 2"}, {"polar": "4", "t": [0, 6.2832], "label": "r = 4"}] }
```

### Example 5 — The curve $\theta = 1$

Sketch the polar curve $\theta = 1$.

*Solution.* Now $r$ is free and the angle is fixed at 1 radian (about $57.3^\circ$). The points $(r, 1)$ fill the whole straight line through $O$ that makes an angle of 1 radian with the polar axis. Points with $r > 0$ lie in the first quadrant; points with $r < 0$ lie in the third quadrant (negative $r$ lets the line extend through the pole). Without negative $r$ we would get only a ray.

> **Figure 7 — The line $\theta = 1$.** The line through $O$ at angle 1 radian, with the points $(1, 1)$, $(2, 1)$, $(3, 1)$ marked in the first quadrant and $(-1, 1)$, $(-2, 1)$ in the third quadrant.

```plot
{ "title": "Figure 7 — θ = 1", "width": 420, "height": 420, "xRange": [-2, 2.5], "yRange": [-2, 3],
  "xStep": 1, "yStep": 1,
  "curves": [{"fn": "tan(1)*x", "domain": [-1.3, 1.85], "color": "#1f6fb2"}],
  "points": [{"x": 0.5403, "y": 0.8415, "label": "(1, 1)"}, {"x": 1.0806, "y": 1.6829, "label": "(2, 1)"},
             {"x": 1.6209, "y": 2.5244, "label": "(3, 1)"}, {"x": -0.5403, "y": -0.8415, "label": "(−1, 1)"},
             {"x": -1.0806, "y": -1.6829, "label": "(−2, 1)"}],
  "annotations": [{"x": 0.45, "y": 0.2, "text": "1 rad"}] }
```

### Example 6 — A circle through the pole

(a) Sketch the curve with polar equation $r = 2\cos\theta$.
(b) Find a Cartesian equation for this curve.

*Solution.* (a) Tabulate $r$ for convenient angles and plot each point $(r, \theta)$:

**Table (Figure 8) — Values of $r = 2\cos\theta$**

| $\theta$ | $0$ | $\pi/6$ | $\pi/4$ | $\pi/3$ | $\pi/2$ | $2\pi/3$ | $3\pi/4$ | $5\pi/6$ | $\pi$ |
|---|---|---|---|---|---|---|---|---|---|
| $r = 2\cos\theta$ | $2$ | $\sqrt3$ | $\sqrt2$ | $1$ | $0$ | $-1$ | $-\sqrt2$ | $-\sqrt3$ | $-2$ |

Joining the points suggests a circle. Only $0 \le \theta \le \pi$ is needed: once $\theta$ goes past $\pi$, the points repeat. (For $\pi/2 < \theta < \pi$ the values of $r$ are negative, so those points appear in the *fourth* quadrant, completing the lower half of the circle.)

> **Figure 8 — Table of values and graph of $r = 2\cos\theta$.** The circle through the pole with diameter from $(0,0)$ to $(2, 0)$, with the tabulated points labelled: $(2, 0)$, $(\sqrt3, \pi/6)$, $(\sqrt2, \pi/4)$, $(1, \pi/3)$ and $(0, \pi/2)$ on the upper half, and $(-1, 2\pi/3)$, $(-\sqrt2, 3\pi/4)$, $(-\sqrt3, 5\pi/6)$ on the lower half.

```plot
{ "title": "Figure 8 — r = 2 cos θ, 0 ≤ θ ≤ π", "width": 420, "height": 360, "xRange": [-0.7, 2.7], "yRange": [-1.4, 1.4],
  "xStep": 0.5, "yStep": 0.5,
  "curves": [{"polar": "2*cos(t)", "t": [0, 3.1416], "arrow": true}],
  "points": [{"x": 2, "y": 0, "label": "(2, 0)"}, {"x": 1.5, "y": 0.866, "label": "(√3, π/6)"}, {"x": 1, "y": 1, "label": "(√2, π/4)"},
             {"x": 0.5, "y": 0.866, "label": "(1, π/3)"}, {"x": 0, "y": 0, "label": "(0, π/2)"},
             {"x": 0.5, "y": -0.866, "label": "(−1, 2π/3)"}, {"x": 1, "y": -1, "label": "(−√2, 3π/4)"}, {"x": 1.5, "y": -0.866, "label": "(−√3, 5π/6)"}] }
```

(b) Use Equations 1 and 2. From $x = r\cos\theta$, $\cos\theta = x/r$, so $r = 2\cos\theta$ becomes $r = 2x/r$. Multiply by $r$:

$$2x = r^2 = x^2 + y^2 \qquad\text{or}\qquad x^2 + y^2 - 2x = 0.$$

Completing the square in $x$,

$$(x - 1)^2 + y^2 = 1,$$

the circle with center $(1, 0)$ and radius 1.

**Technique worth memorising.** "Multiply both sides by $r$" is the standard move whenever the polar equation contains $\cos\theta$ or $\sin\theta$ alone: it manufactures $r\cos\theta = x$ (or $r\sin\theta = y$) on one side and $r^2 = x^2+y^2$ on the other. (Multiplying by $r$ could add the pole as an extra solution, but here the pole is already on the curve at $\theta = \pi/2$.)

> **Figure 9 — Why $r = 2\cos\theta$ is a circle, geometrically.** The circle of diameter $OQ$, with $O$ the origin and $Q = (2, 0)$; a point $P$ on the circle joined to $O$ (length $r$, angle $\theta$) and to $Q$. The angle $OPQ$ is a right angle (an angle inscribed in a semicircle), so in the right triangle $OPQ$ the ratio adjacent/hypotenuse is $r/2 = \cos\theta$.

```plot
{ "title": "Figure 9 — Angle OPQ is a right angle, so r/2 = cos θ", "width": 420, "height": 300, "xRange": [-0.3, 2.4], "yRange": [-1.2, 1.3],
  "xStep": 0.5, "yStep": 0.5,
  "curves": [{"polar": "2*cos(t)", "t": [0, 3.1416], "color": "#9aa"},
             {"data": [[0, 0], [0.5, 0.866], [2, 0], [0, 0]], "mode": "line", "color": "#1f6fb2"}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 0.5, "y": 0.866, "label": "P"}, {"x": 2, "y": 0, "label": "Q"}],
  "annotations": [{"x": 0.12, "y": 0.55, "text": "r"}, {"x": 0.25, "y": 0.12, "text": "θ"}, {"x": 1, "y": -0.15, "text": "2"}] }
```

## Sketching with a Cartesian $r$-versus-$\theta$ graph

### Example 7 — The cardioid $r = 1 + \sin\theta$

Sketch the curve $r = 1 + \sin\theta$.

*Solution.* Instead of a table, first draw $r$ as a function of $\theta$ in ordinary Cartesian axes (Figure 10): it is the sine curve shifted up one unit. That graph lets you read off, at a glance, how the distance from the pole changes as $\theta$ increases:

- $0 \to \pi/2$: $r$ increases from 1 to 2, so the curve moves outward through the first quadrant (Figure 11(a)).
- $\pi/2 \to \pi$: $r$ decreases from 2 back to 1 (Figure 11(b)).
- $\pi \to 3\pi/2$: $r$ decreases from 1 to 0, so the curve heads into the pole (Figure 11(c)).
- $3\pi/2 \to 2\pi$: $r$ increases from 0 to 1 (Figure 11(d)).

Going beyond $2\pi$ or below 0 just retraces the curve. The assembled curve (Figure 11(e)) is the **cardioid**, named for its heart shape.

> **Figure 10 — $r = 1 + \sin\theta$ in Cartesian coordinates, $0 \le \theta \le 2\pi$.** Horizontal axis $\theta$ (ticks at $\pi/2$, $\pi$, $3\pi/2$, $2\pi$), vertical axis $r$ (ticks 1, 2). The curve starts at 1, peaks at 2 when $\theta = \pi/2$, returns to 1 at $\pi$, touches 0 at $3\pi/2$ and ends at 1.

```plot
{ "title": "Figure 10 — r = 1 + sin θ in Cartesian coordinates", "width": 480, "height": 260, "xRange": [0, 6.5], "yRange": [-0.3, 2.3],
  "xStep": 1.5708, "yStep": 1, "xLabel": "θ", "yLabel": "r",
  "curves": [{"fn": "1 + sin(x)", "domain": [0, 6.2832]}] }
```

> **Figure 11 — Stages in sketching the cardioid $r = 1 + \sin\theta$.** (a) $0 \le \theta \le \pi/2$: from $(1, 0)$ out to the top point at distance 2 on the positive $y$-axis. (b) $\pi/2 \le \theta \le \pi$: back down to distance 1 on the negative $x$-axis. (c) $\pi \le \theta \le 3\pi/2$: inward to the pole. (d) $3\pi/2 \le \theta \le 2\pi$: out from the pole to $(1, 0)$. (e) The complete cardioid. Below, the four stages are drawn in four colours on one set of axes, so the union is panel (e).

```plot
{ "title": "Figure 11 — The cardioid in four stages (a)–(d); together, (e)", "width": 440, "height": 440, "xRange": [-1.6, 1.6], "yRange": [-0.6, 2.4],
  "xStep": 0.5, "yStep": 0.5,
  "curves": [{"polar": "1 + sin(t)", "t": [0, 1.5708], "color": "#1f6fb2", "arrow": true, "label": "(a)"},
             {"polar": "1 + sin(t)", "t": [1.5708, 3.1416], "color": "#b04a2f", "arrow": true, "label": "(b)"},
             {"polar": "1 + sin(t)", "t": [3.1416, 4.7124], "color": "#2e8b57", "arrow": true, "label": "(c)"},
             {"polar": "1 + sin(t)", "t": [4.7124, 6.2832], "color": "#8a4fbf", "arrow": true, "label": "(d)"}],
  "points": [{"x": 1, "y": 0, "label": "θ = 0"}, {"x": 0, "y": 2, "label": "θ = π/2"}, {"x": -1, "y": 0, "label": "θ = π"}, {"x": 0, "y": 0, "label": "θ = 3π/2"}] }
```

**Why this method is so effective.** In a polar sketch the only questions are "which direction am I facing?" (that is $\theta$, which just sweeps around steadily) and "how far out am I?" (that is $r$). The Cartesian graph of $r$ against $\theta$ answers the second question for every direction at once, so you just sweep and read.

### Example 8 — The four-leaved rose $r = \cos 2\theta$

Sketch the curve $r = \cos 2\theta$.

*Solution.* Again start from the Cartesian graph of $r = \cos 2\theta$, $0 \le \theta \le 2\pi$ (Figure 12). Read it in eighths of a turn:

- $0 \to \pi/4$: $r$ falls from 1 to 0, giving the portion marked ① in Figure 13 (upper half of the right-hand loop).
- $\pi/4 \to \pi/2$: $r$ goes from 0 to $-1$. The distance from $O$ grows from 0 to 1, but since $r$ is **negative** the points appear on the far side of the pole, in the third quadrant (portion ②, part of the bottom loop).
- The remaining six pieces ③–⑧ follow the same way; the numbers in Figure 13 give the order in which they are traced.

The finished curve has four loops: the **four-leaved rose**.

> **Figure 12 — $r = \cos 2\theta$ in Cartesian coordinates.** Horizontal axis $\theta$ from 0 to $2\pi$ with ticks every $\pi/4$; vertical axis $r$ from $-1$ to 1. The eight arcs between consecutive multiples of $\pi/4$ are numbered ① to ⑧; arcs ②, ③, ⑥, ⑦ lie below the axis ($r < 0$).

```plot
{ "title": "Figure 12 — r = cos 2θ in Cartesian coordinates", "width": 500, "height": 260, "xRange": [0, 6.5], "yRange": [-1.3, 1.3],
  "xStep": 0.7854, "yStep": 1, "xLabel": "θ", "yLabel": "r",
  "curves": [{"fn": "cos(2*x)", "domain": [0, 6.2832]}],
  "annotations": [{"x": 0.39, "y": 0.9, "text": "1"}, {"x": 1.18, "y": -0.9, "text": "2"}, {"x": 1.96, "y": -0.9, "text": "3"},
                  {"x": 2.75, "y": 0.9, "text": "4"}, {"x": 3.53, "y": 0.9, "text": "5"}, {"x": 4.32, "y": -0.9, "text": "6"},
                  {"x": 5.11, "y": -0.9, "text": "7"}, {"x": 5.89, "y": 0.9, "text": "8"}] }
```

> **Figure 13 — The four-leaved rose $r = \cos 2\theta$.** Four loops along the axes, of length 1, meeting at the pole; the lines $\theta = \pi/4$ and $\theta = 3\pi/4$ separate them. The numbers ①–⑧ with arrows show the order in which the eight half-loops are traced: ① upper right, ② left half of the bottom loop, ③ right half of the bottom loop, ④ upper left, ⑤ lower left, ⑥ right half of the top loop, ⑦ left half of the top loop, ⑧ lower right.

```plot
{ "title": "Figure 13 — Four-leaved rose r = cos 2θ", "width": 440, "height": 440, "xRange": [-1.2, 1.2], "yRange": [-1.2, 1.2],
  "xStep": 0.5, "yStep": 0.5,
  "curves": [{"polar": "cos(2*t)", "t": [0, 6.2832]},
             {"fn": "x", "domain": [-1, 1], "color": "#bbb"}, {"fn": "-x", "domain": [-1, 1], "color": "#bbb"}],
  "annotations": [{"x": 0.75, "y": 0.3, "text": "1"}, {"x": -0.3, "y": -0.75, "text": "2"}, {"x": 0.3, "y": -0.75, "text": "3"},
                  {"x": -0.75, "y": 0.3, "text": "4"}, {"x": -0.75, "y": -0.3, "text": "5"}, {"x": 0.3, "y": 0.75, "text": "6"},
                  {"x": -0.3, "y": 0.75, "text": "7"}, {"x": 0.75, "y": -0.3, "text": "8"}] }
```

**General pattern (you will verify it in Exercises 37–40 and 79).** $r = \cos n\theta$ or $r = \sin n\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ petals if $n$ is even. Here $n = 2$ gives 4 petals. Negative $r$ is what doubles the count for even $n$: the negative stretches land on new petals instead of retracing old ones.

The TEC Module 10.3 animations trace these curves dynamically, showing the radius sweeping around as in Figures 10–13.

---

*End of Unit 1 of Section 10.3. Unit 2 covers symmetry, tangent lines to polar curves (Example 9) and graphing polar curves with technology (Examples 10–11).*
