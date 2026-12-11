# Section 10.1 — Curves Defined by Parametric Equations (I)

*Covers pp. 620–623 of the book (PDF pp. 648–651): the Chapter 10 opener and the first half of Section 10.1. What a parametric curve is, how to sketch one by plotting points, how to eliminate the parameter, and how the same set of points can be traced in different ways. Examples 1–5, Figures 1–8.*

---

## Chapter 10 opener — Parametric Equations and Polar Coordinates

> **Figure (chapter opener) — A parametric "flower".** A decorative curve on a beige background: many thin blue loops radiating from a common centre, forming an eight-armed star whose long arms point up-left, up-right, down-left and down-right, with shorter horizontal lobes and nested oval loops in between. It is the kind of picture that only a parametric or polar description can produce; no single formula $y = f(x)$ could draw it.

Until now every curve you have met has been described in one of three ways:

- explicitly as a function of $x$, $y = f(x)$;
- explicitly as a function of $y$, $x = g(y)$;
- implicitly, by a relation $F(x, y) = 0$ that defines $y$ as a function of $x$ locally (Section 3.5).

Chapter 10 adds two new languages for curves.

1. **Parametric equations.** Both coordinates are given as functions of a third variable $t$, the **parameter**: $x = f(t)$, $y = g(t)$. Here $x$ and $y$ are the coordinates of a point in the plane, $t$ is the parameter (often time), and $f$ and $g$ are the functions that turn a parameter value into the two coordinates. The cycloid (Example 7, next unit) is the classic curve that is easy in this language and awful in any other.
2. **Polar coordinates** (Section 10.3). A point is located by its distance from the origin and its angle; curves such as the cardioid become one-line formulas.

Why should you care beyond the textbook? Parametric descriptions are how computers draw: every font outline, every CAD drawing and every animation path is a parametric curve. In physics and finance alike, a *trajectory* — position as a function of time, or a pair of correlated quantities evolving over time — is a parametric curve, and the parameter carries information (when) that the bare picture (where) throws away.

---

## Parametric equations and parametric curves

Picture a particle moving in the plane along a path $C$ like the one in Figure 1. The path doubles back on itself horizontally, so some vertical lines meet it twice: $C$ fails the Vertical Line Test and cannot be the graph of any function $y = f(x)$. Yet at every instant the particle *does* have a definite $x$-coordinate and a definite $y$-coordinate, so each coordinate is a perfectly good function of time.

> **Figure 1 — A curve C that is not a graph.** A smooth curve $C$ in the first quadrant that moves to the right, bends, and comes back to the left as it climbs, so a vertical line can cross it twice. A point on it is labelled $(x, y) = (f(t), g(t))$.

```plot
{ "title": "Figure 1 — a path C traced by (f(t), g(t))", "width": 420, "height": 300, "xRange": [0, 4.5], "yRange": [0, 3.5],
  "curves": [{"param": {"x": "2 + 1.6*sin(1.3*t)", "y": "0.5 + 0.55*t"}, "t": [0, 5], "arrow": true, "label": "C"}],
  "points": [{"x": 3.486, "y": 1.325, "label": "(x, y) = (f(t), g(t))"}],
  "annotations": [{"x": 1.0, "y": 3.0, "text": "C"}] }
```

That observation is the whole idea:

> **Definition (parametric equations, parametric curve).** Suppose $x$ and $y$ are both given as functions of a third variable $t$, called a **parameter**:
> $$x = f(t) \qquad y = g(t)$$
> These are **parametric equations**. Each value of $t$ gives a point $(x, y) = (f(t), g(t))$; as $t$ varies, that point traces out a curve $C$, called a **parametric curve**.
> Here $t$ is the parameter, $f(t)$ is the $x$-coordinate and $g(t)$ is the $y$-coordinate of the point that corresponds to $t$.

Two remarks that save confusion later:

- The parameter does not have to be time, and it does not have to be called $t$ (the cycloid uses an angle $\theta$). But thinking of $t$ as time is almost always helpful: then $(f(t), g(t))$ is *the position of the particle at time $t$*.
- A parametric curve carries more information than its picture. The picture tells you *where* the particle went; the equations also tell you *when* it was at each point and *which way* it was moving.

### Example 1 — Sketching by plotting points, then eliminating $t$

Sketch and identify the curve with parametric equations
$$x = t^2 - 2t \qquad y = t + 1$$

*Solution.* Each value of $t$ produces one point. For example, $t = 0$ gives $x = 0$, $y = 1$, so the point $(0, 1)$ lies on the curve. Tabulating several values:

**Table — points of $x = t^2 - 2t$, $y = t + 1$**

| $t$ | $x$ | $y$ |
|---|---|---|
| $-2$ | $8$ | $-1$ |
| $-1$ | $3$ | $0$ |
| $0$ | $0$ | $1$ |
| $1$ | $-1$ | $2$ |
| $2$ | $0$ | $3$ |
| $3$ | $3$ | $4$ |
| $4$ | $8$ | $5$ |

Plotting these points in order of increasing $t$ and joining them gives Figure 2.

> **Figure 2 — The curve x = t² − 2t, y = t + 1.** A parabola opening to the right with vertex $(-1, 2)$. The points for $t = -2, -1, 0, 1, 2, 3, 4$ are marked and labelled; arrows show the direction of motion, from bottom right ($t = -2$, the point $(8, -1)$) round the vertex and up to top right ($t = 4$, the point $(8, 5)$). The point $(0, 1)$ is labelled.

```plot
{ "title": "Figure 2 — x = t² − 2t, y = t + 1", "width": 460, "height": 340, "xRange": [-2, 9], "yRange": [-2, 6],
  "curves": [{"param": {"x": "t*t - 2*t", "y": "t + 1"}, "t": [-2.2, 4.2], "arrow": true}],
  "points": [{"x": 8, "y": -1, "label": "t = −2"}, {"x": 3, "y": 0, "label": "t = −1"}, {"x": 0, "y": 1, "label": "t = 0  (0, 1)"},
             {"x": -1, "y": 2, "label": "t = 1"}, {"x": 0, "y": 3, "label": "t = 2"}, {"x": 3, "y": 4, "label": "t = 3"}, {"x": 8, "y": 5, "label": "t = 4"}] }
```

A particle following these equations moves along the curve in the direction of the arrows as $t$ increases. The marked points are equally spaced *in time* but not *in distance*: the particle slows down as it approaches the vertex and speeds up afterwards. (You can make that precise now: the velocity components are $x'(t) = 2t - 2$ and $y'(t) = 1$, so the speed $\sqrt{(2t - 2)^2 + 1}$ — where $2t-2$ is the horizontal rate of change and $1$ the vertical one — is smallest, equal to $1$, at $t = 1$, the vertex. Section 10.2 builds on exactly this.)

The picture looks like a parabola. To confirm it, **eliminate the parameter**: solve the second equation for $t$, giving $t = y - 1$, and substitute into the first:
$$x = t^2 - 2t = (y - 1)^2 - 2(y - 1) = y^2 - 4y + 3$$
So the curve is the parabola $x = y^2 - 4y + 3$, which opens to the right.

> **Note (what elimination loses).** The Cartesian equation $x = y^2 - 4y + 3$ tells you *where* the particle has been, but not *when* it was at any particular point, nor which way it was moving. The parametric equations keep both pieces of information. When you eliminate the parameter you trade information for a familiar equation, so do it to *identify* a curve, not as a reflex.

### Restricting the parameter; initial and terminal points

In Example 1 nothing restricted $t$, so we let it range over all real numbers. Often, though, $t$ is confined to an interval. The curve
$$x = t^2 - 2t \qquad y = t + 1 \qquad 0 \le t \le 4$$
is only the piece of the parabola from Example 1 that starts at $(0, 1)$ (when $t = 0$) and ends at $(8, 5)$ (when $t = 4$); see Figure 3.

> **Figure 3 — The same parabola for 0 ≤ t ≤ 4.** Only the arc from $(0, 1)$ down round the vertex $(-1, 2)$ and up to $(8, 5)$ is drawn; an arrowhead at $(8, 5)$ shows the direction of travel as $t$ increases from 0 to 4.

```plot
{ "title": "Figure 3 — x = t² − 2t, y = t + 1, 0 ≤ t ≤ 4", "width": 420, "height": 300, "xRange": [-2, 9], "yRange": [-1, 6],
  "curves": [{"param": {"x": "t*t - 2*t", "y": "t + 1"}, "t": [0, 4], "arrow": true}],
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}, {"x": 8, "y": 5, "label": "(8, 5)"}] }
```

> **Definition (initial and terminal points).** The curve with parametric equations
> $$x = f(t) \qquad y = g(t) \qquad a \le t \le b$$
> has **initial point** $(f(a), g(a))$ and **terminal point** $(f(b), g(b))$.
> Here $a$ and $b$ are the smallest and largest allowed parameter values.

### Example 2 — The unit circle

What curve is represented by
$$x = \cos t \qquad y = \sin t \qquad 0 \le t \le 2\pi\ ?$$

*Solution.* Plotting a few points suggests a circle. To confirm, eliminate $t$ using the Pythagorean identity rather than by solving for $t$:
$$x^2 + y^2 = \cos^2 t + \sin^2 t = 1$$
So the point $(x, y)$ always lies on the unit circle $x^2 + y^2 = 1$. Here the parameter has a geometric meaning: $t$ is the angle (in radians) from the positive $x$-axis to the radius through $(x, y)$, as in Figure 4. As $t$ increases from $0$ to $2\pi$, the point $(\cos t, \sin t)$ goes once around the circle **counterclockwise**, starting and ending at $(1, 0)$.

> **Figure 4 — x = cos t, y = sin t.** The unit circle, traced counterclockwise from $(1, 0)$. A radius to the point $(\cos t, \sin t)$ makes angle $t$ with the positive $x$-axis. Marked: $t = 0$ and $t = 2\pi$ at $(1, 0)$; $t = \pi/2$ at $(0, 1)$; $t = \pi$ at $(-1, 0)$; $t = 3\pi/2$ at $(0, -1)$.

```plot
{ "title": "Figure 4 — x = cos t, y = sin t, 0 ≤ t ≤ 2π", "width": 360, "height": 360, "xRange": [-1.6, 1.6], "yRange": [-1.6, 1.6],
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.1], "arrow": true}],
  "arrows": [{"from": [0, 0], "to": [0.707, 0.707], "color": "#888", "label": "(cos t, sin t)"}],
  "points": [{"x": 1, "y": 0, "label": "t = 0, 2π  (1, 0)"}, {"x": 0, "y": 1, "label": "t = π/2"}, {"x": -1, "y": 0, "label": "t = π"}, {"x": 0, "y": -1, "label": "t = 3π/2"}],
  "annotations": [{"x": 0.3, "y": 0.12, "text": "t"}] }
```

This is the parametrization you will use most in the whole course; it is the reason $\cos$ and $\sin$ were defined on the unit circle in the first place.

### Example 3 — Same circle, different motion

What curve is represented by
$$x = \sin 2t \qquad y = \cos 2t \qquad 0 \le t \le 2\pi\ ?$$

*Solution.* Again
$$x^2 + y^2 = \sin^2 2t + \cos^2 2t = 1$$
so the points lie on the unit circle $x^2 + y^2 = 1$. But the *motion* is different: at $t = 0$ the point is $(\sin 0, \cos 0) = (0, 1)$; as $t$ increases, $x = \sin 2t$ becomes positive while $y = \cos 2t$ decreases, so the point heads **clockwise**; and because the angle is $2t$, by $t = \pi$ it has already completed a full turn. Over $0 \le t \le 2\pi$ it goes **twice** around the circle clockwise (Figure 5).

> **Figure 5 — x = sin 2t, y = cos 2t.** The unit circle traced clockwise starting at $(0, 1)$, which is reached at $t = 0$, $\pi$ and $2\pi$; an arrow shows the clockwise direction. The circle is traced twice.

```plot
{ "title": "Figure 5 — x = sin 2t, y = cos 2t (clockwise, twice)", "width": 360, "height": 360, "xRange": [-1.6, 1.6], "yRange": [-1.6, 1.6],
  "curves": [{"param": {"x": "sin(2*t)", "y": "cos(2*t)"}, "t": [0, 2.9], "arrow": true}],
  "points": [{"x": 0, "y": 1, "label": "t = 0, π, 2π  (0, 1)"}] }
```

Examples 2 and 3 make a distinction worth keeping in your head for the rest of the book:

> **Note (curve vs. parametric curve).** A **curve** is a set of points. A **parametric curve** is a set of points *together with the way they are traced*: starting point, direction, speed, and how many times. Different parametric equations can give the same curve.

This matters later: an arc-length integral (Section 10.2) over Example 3's equations gives $4\pi$, twice the circumference, because the circle is traced twice.

### Example 4 — A circle with any centre and radius

Find parametric equations for the circle with centre $(h, k)$ and radius $r$.

*Solution.* Start from the unit circle of Example 2 and scale both coordinates by $r$: $x = r\cos t$, $y = r\sin t$. Since $x^2 + y^2 = r^2(\cos^2 t + \sin^2 t) = r^2$, this is the circle of radius $r$ centred at the origin, traced counterclockwise. Now translate: add $h$ to $x$ and $k$ to $y$ to move the centre to $(h, k)$:
$$x = h + r\cos t \qquad y = k + r\sin t \qquad 0 \le t \le 2\pi$$
Here $(h, k)$ is the centre, $r > 0$ is the radius and $t$ is the angle of the radius through $(x, y)$ measured from the horizontal. Check: $(x - h)^2 + (y - k)^2 = r^2$. (Figure 6.)

> **Figure 6 — x = h + r cos t, y = k + r sin t.** A circle in the first quadrant with centre $(h, k)$ marked and a radius of length $r$ drawn from the centre to the circle. (Drawn with $h = 3$, $k = 2$, $r = 1.5$.)

```plot
{ "title": "Figure 6 — x = h + r cos t, y = k + r sin t (h = 3, k = 2, r = 1.5)", "width": 400, "height": 320, "xRange": [0, 5.5], "yRange": [0, 4],
  "curves": [{"param": {"x": "3 + 1.5*cos(t)", "y": "2 + 1.5*sin(t)"}, "t": [0, 6.2832], "arrow": true}],
  "arrows": [{"from": [3, 2], "to": [4.06, 3.06], "color": "#888", "label": "r"}],
  "points": [{"x": 3, "y": 2, "label": "(h, k)"}] }
```

The same "scale, then shift" trick gives the ellipse $x = h + a\cos t$, $y = k + b\sin t$ (that is Exercise 34), where $a$ and $b$ are the horizontal and vertical semi-axes.

### Example 5 — Back and forth along a parabola

Sketch the curve with parametric equations $x = \sin t$, $y = \sin^2 t$.

*Solution.* Since $y = (\sin t)^2 = x^2$, every point lies on the parabola $y = x^2$. But the parametric curve is not the whole parabola: because $-1 \le \sin t \le 1$, we always have $-1 \le x \le 1$. So the equations describe only the arc of $y = x^2$ between $(-1, 1)$ and $(1, 1)$. And because $\sin t$ is periodic, the point $(\sin t, \sin^2 t)$ oscillates back and forth along that arc forever: from $(0, 0)$ out to $(1, 1)$, back through the vertex to $(-1, 1)$, back again, and so on (Figure 7).

> **Figure 7 — x = sin t, y = sin² t.** The arc of the parabola $y = x^2$ from $(-1, 1)$ to $(1, 1)$, with both endpoints labelled; the point moves back and forth along it.

```plot
{ "title": "Figure 7 — x = sin t, y = sin² t", "width": 380, "height": 280, "xRange": [-1.6, 1.6], "yRange": [-0.3, 1.5],
  "curves": [{"param": {"x": "sin(t)", "y": "sin(t)^2"}, "t": [-1.5708, 1.5708]}],
  "arrows": [{"from": [0.3, 0.35], "to": [0.75, 0.82], "color": "#888"}, {"from": [-0.3, 0.35], "to": [-0.75, 0.82], "color": "#888"}],
  "points": [{"x": -1, "y": 1, "label": "(−1, 1)"}, {"x": 1, "y": 1, "label": "(1, 1)"}] }
```

This is the trap Example 5 is designed to catch: **eliminating the parameter can enlarge the curve.** The Cartesian equation $y = x^2$ is true of every point, but not every point of $y = x^2$ is reached. Always check the ranges of $x$ and $y$ (here, $\sin t$ restricts $x$ to $[-1, 1]$) after eliminating.

### Motion along the curve vs. motion of the coordinates (Figure 8)

A good way to "read" a parametric curve is to graph $x = f(t)$ and $y = g(t)$ separately as functions of $t$ and then combine them: at each $t$, read off the horizontal position from the first graph and the vertical position from the second. Figure 8 does this for $x = \cos t$, $y = \sin 2t$. The resulting closed curve, a figure-eight, is called a **Lissajous figure** (more of these in Exercise 49). Stewart's margin points to an animation (TEC Module 10.1A) that colour-codes the correspondence; the plots below do the same job statically.

> **Figure 8 — x = cos t, y = sin 2t.** Three panels. (1) The graph of $x = \cos t$, drawn with the $t$-axis pointing down and $x$ across, so it sits under the curve. (2) The graph of $y = \sin 2t$ against $t$, placed to the right. (3) The parametric curve $(\cos t, \sin 2t)$: a figure-eight lying on its side, symmetric about both axes, crossing itself at the origin, with $-1 \le x \le 1$ and $-1 \le y \le 1$.

```plot
{ "title": "Figure 8 (left) — x = cos t", "width": 360, "height": 220, "xRange": [0, 6.2832], "yRange": [-1.3, 1.3], "xLabel": "t", "yLabel": "x",
  "curves": [{"fn": "cos(x)"}] }
```

```plot
{ "title": "Figure 8 (middle) — y = sin 2t", "width": 360, "height": 220, "xRange": [0, 6.2832], "yRange": [-1.3, 1.3], "xLabel": "t", "yLabel": "y",
  "curves": [{"fn": "sin(2*x)"}] }
```

```plot
{ "title": "Figure 8 (right) — the curve x = cos t, y = sin 2t", "width": 340, "height": 340, "xRange": [-1.5, 1.5], "yRange": [-1.5, 1.5],
  "curves": [{"param": {"x": "cos(t)", "y": "sin(2*t)"}, "t": [0, 6.2832], "arrow": true}],
  "points": [{"x": 1, "y": 0, "label": "t = 0"}] }
```

How to read it: as $t$ goes from $0$ to $\pi/4$, $x = \cos t$ drops from $1$ to about $0.71$ while $y = \sin 2t$ rises from $0$ to $1$, so the point moves up and to the left to the top of the right-hand loop. From $\pi/4$ to $\pi/2$, $x$ keeps falling to $0$ and $y$ falls back to $0$: the point reaches the origin. Continue this way and you trace the whole figure-eight once over $0 \le t \le 2\pi$. This "two graphs, one curve" technique is exactly what Exercises 24–27 ask you to use.

---

*End of Unit 1 of Section 10.1. Unit 2 covers graphing devices (Example 6, Figures 9–12), the cycloid (Example 7, Figures 13–16) and families of parametric curves (Example 8, Figure 17).*
