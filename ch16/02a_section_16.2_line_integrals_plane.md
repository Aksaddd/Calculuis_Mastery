# Section 16.2 — Line Integrals (I): Integrating Along a Plane Curve

*Covers pp. 1034–1039 of the book (PDF pp. 1062–1067). This unit builds the line integral of a function along a plane curve, with respect to arc length and with respect to $x$ and $y$, and shows how orientation enters. Examples 1–4.*

---

## From intervals to curves

An ordinary integral $\int_a^b f(x)\,dx$ adds up values of $f$ along a stretch of the $x$-axis. A **line integral** does the same thing along a *curve* $C$ in the plane (or in space). Stewart remarks that "curve integral" would be the more honest name, and he is right: the path is almost never a straight line. These integrals were developed in the early 1800s for fluid flow, forces, electricity and magnetism, and in this chapter they become the language of work, circulation and flux.

Start with a plane curve $C$ given parametrically:

> **Equations 1.**
> $$x = x(t) \qquad y = y(t) \qquad a \le t \le b$$

or as a vector function $\mathbf r(t) = x(t)\,\mathbf i + y(t)\,\mathbf j$. Here $t$ is the parameter, $a$ and $b$ its starting and ending values, and $x(t)$, $y(t)$ the coordinates of the moving point. We assume $C$ is **smooth**: $\mathbf r'$ is continuous and $\mathbf r'(t) \ne \mathbf 0$ (Section 13.3). The second condition matters more than it looks: it guarantees the point never stops and turns around, so the curve has a well-defined direction of motion at every point.

Now mimic the Riemann-sum construction. Chop $[a, b]$ into $n$ subintervals $[t_{i-1}, t_i]$ of equal width, and let $x_i = x(t_i)$, $y_i = y(t_i)$. The points $P_i(x_i, y_i)$ cut $C$ into $n$ subarcs whose lengths are $\Delta s_1, \Delta s_2, \dots, \Delta s_n$. In the $i$th subarc pick a sample point $P_i^*(x_i^*, y_i^*)$ (it comes from some parameter value $t_i^*$ in $[t_{i-1}, t_i]$). For any function $f$ of two variables defined on $C$, form

$$\sum_{i=1}^{n} f(x_i^*, y_i^*)\,\Delta s_i$$

Each term is "value of $f$ on a little piece" times "length of that piece". The only change from Chapter 5 is that the widths $\Delta x$ have become arc lengths $\Delta s$.

> **Figure 1 — Subdividing the curve.** Left part of Stewart's drawing: the parameter axis with $a = t_0 < \dots < t_{i-1} < t_i^* < t_i < \dots < b$. Right part: the curve $C$ in the $xy$-plane carrying the image points $P_0, P_1, P_2, \dots, P_{i-1}, P_i, \dots, P_n$, with the sample point $P_i^*(x_i^*, y_i^*)$ on the arc between $P_{i-1}$ and $P_i$. Below, the strip at height $-0.6$ stands in for the $t$-interval.

```plot
{ "title": "Figure 1 — Points P_i divide C; P_i* is a sample point", "width": 520, "height": 340,
  "xRange": [0, 5], "yRange": [-1, 2.6], "xStep": 1, "yStep": 1,
  "curves": [
    {"param": {"x": "0.5 + t", "y": "1.1 + 0.8*sin(0.9*t)"}, "t": [0, 4], "color": "#1f6fb2", "width": 2, "arrow": true},
    {"data": [[0.5, -0.6], [4.5, -0.6]], "mode": "line", "color": "#5b6477"}
  ],
  "points": [
    {"x": 0.5, "y": 1.1, "label": "P₀"},
    {"x": 1.5, "y": 1.727, "label": "P₁"},
    {"x": 2.5, "y": 1.886, "label": "P_{i−1}"},
    {"x": 3.5, "y": 1.443, "label": "P_i"},
    {"x": 4.5, "y": 0.746, "label": "P_n"},
    {"x": 3.0, "y": 1.725, "style": "open", "label": "P_i*"},
    {"x": 0.5, "y": -0.6, "label": "a"},
    {"x": 2.5, "y": -0.6, "label": "t_{i−1}"},
    {"x": 3.0, "y": -0.6, "style": "open", "label": "t_i*"},
    {"x": 3.5, "y": -0.6, "label": "t_i"},
    {"x": 4.5, "y": -0.6, "label": "b"}
  ],
  "annotations": [{"x": 4.1, "y": 1.35, "text": "C", "color": "#1f6fb2"}] }
```

Taking the limit of these sums gives the definition.

> **Definition 2.** If $f$ is defined on a smooth curve $C$ given by Equations 1, then the **line integral of $f$ along $C$** is
> $$\int_C f(x, y)\,ds = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i^*, y_i^*)\,\Delta s_i$$
> if this limit exists.

Here $f(x, y)$ is the function being accumulated, $ds$ stands for an element of arc length along $C$, $\Delta s_i$ is the length of the $i$th subarc, $(x_i^*, y_i^*)$ is the sample point on it, and $n$ is the number of subarcs.

## How to compute it: Formula 3

Back in Section 10.2 the length of $C$ came out as
$$L = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$$
where $dx/dt$ and $dy/dt$ are the rates at which the coordinates change with the parameter. The same reasoning (each tiny arc has length about $\sqrt{(x')^2 + (y')^2}\,\Delta t$) shows that for continuous $f$ the limit in Definition 2 always exists and equals an ordinary integral in $t$:

> **Formula 3.**
> $$\int_C f(x, y)\,ds = \int_a^b f\big(x(t), y(t)\big)\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$$

Variables: $f$ is the integrand, $x(t)$ and $y(t)$ are the parametric equations of $C$, $a \le t \le b$ is the parameter interval, and the square root is the speed $|\mathbf r'(t)|$ of the moving point.

An important fact: **the value does not depend on which parametrization you use**, as long as the curve is traced exactly once as $t$ runs from $a$ to $b$. Speed up the parametrization and $dt$-intervals shrink while the speed factor grows, in exact compensation. Trace part of the curve twice, though, and you count it twice.

**How to remember it.** Margin note: if $s(t)$ denotes the arc length of $C$ from $\mathbf r(a)$ to $\mathbf r(t)$ (Section 13.3), then
$$\frac{ds}{dt} = \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}$$
So the recipe is: write *everything* in terms of $t$. Replace $x$ and $y$ by $x(t)$ and $y(t)$, and replace $ds$ by
$$ds = \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$$

**Sanity check.** If $C$ is the segment of the $x$-axis from $(a, 0)$ to $(b, 0)$, use $x$ itself as the parameter: $x = x$, $y = 0$, $a \le x \le b$. Then the speed is $1$ and Formula 3 becomes
$$\int_C f(x, y)\,ds = \int_a^b f(x, 0)\,dx$$
so the line integral collapses to the familiar single integral. Nothing new is lost; something new is gained.

## The fence picture

When $f(x, y) \ge 0$, $\int_C f(x, y)\,ds$ is an **area**: the area of one side of a "fence" or "curtain" whose base is $C$ and whose height above the point $(x, y)$ is $f(x, y)$. Straighten the fence out flat and you have the region under a graph, with arc length along the bottom. Exercise 46 uses exactly this to count litres of paint.

> **Figure 2 — The line integral as the area of a curtain.** A curve $C$ in the $xy$-plane; above it a vertical curtain whose height at $(x, y)$ is $f(x, y)$; the top edge is the curve $z = f(x, y)$ over $C$.

```plot
{ "type": "3d", "title": "Figure 2 — Curtain of height f(x, y) standing on C", "width": 480, "height": 380,
  "box": {"x": [0, 4], "y": [0, 2.5], "z": [0, 2.5]},
  "view": {"azimuth": 35, "elevation": 22}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "0.3 + 0.85*u", "y": "1.1 + 0.8*sin(1.3*u)", "z": "v*(1.4 + 0.5*cos(1.5*u))", "u": [0, 4], "v": [0, 1], "grid": 24, "color": "#5b8fd1"}],
  "curves3d": [
    {"x": "0.3 + 0.85*t", "y": "1.1 + 0.8*sin(1.3*t)", "z": "0", "t": [0, 4], "color": "#b04a2f"},
    {"x": "0.3 + 0.85*t", "y": "1.1 + 0.8*sin(1.3*t)", "z": "1.4 + 0.5*cos(1.5*t)", "t": [0, 4], "color": "#1f2430"}
  ],
  "points3d": [{"at": [3.7, 1.79, 0], "label": "C"}, {"at": [1.15, 2.1, 1.55], "label": "f(x, y)"}] }
```

### Example 1 — A line integral over the upper semicircle

Evaluate $\int_C (2 + x^2 y)\,ds$, where $C$ is the upper half of the unit circle $x^2 + y^2 = 1$.

*Solution.* Formula 3 needs a parametrization, so that is always step one. The unit circle is $x = \cos t$, $y = \sin t$, and the upper half (where $y \ge 0$) corresponds to $0 \le t \le \pi$ (Figure 3). The speed is
$$\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2} = \sqrt{\sin^2 t + \cos^2 t} = 1$$
so $ds = dt$; on a unit circle, arc length *is* the angle. Then
$$\int_C (2 + x^2 y)\,ds = \int_0^{\pi} (2 + \cos^2 t \sin t)\sqrt{\sin^2 t + \cos^2 t}\,dt = \int_0^{\pi} (2 + \cos^2 t \sin t)\,dt$$
For the second term substitute $u = \cos t$, $du = -\sin t\,dt$, which gives the antiderivative $-\tfrac13 \cos^3 t$:
$$= \left[\,2t - \frac{\cos^3 t}{3}\,\right]_0^{\pi} = \left(2\pi + \frac13\right) - \left(0 - \frac13\right) = 2\pi + \frac23$$

Reading check: the integrand is at least $2$ along a curve of length $\pi$, so the answer must exceed $2\pi$. It does, by the small amount $\tfrac23$ contributed by $x^2 y \ge 0$.

> **Figure 3 — The upper unit semicircle.** The curve $x^2 + y^2 = 1$, $y \ge 0$, from $(1, 0)$ around to $(-1, 0)$, traced counterclockwise as $t$ runs from $0$ to $\pi$.

```plot
{ "title": "Figure 3 — x² + y² = 1, y ≥ 0", "width": 440, "height": 280,
  "xRange": [-1.5, 1.5], "yRange": [-0.3, 1.4], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 3.1416], "color": "#1f6fb2", "width": 2, "arrow": true}],
  "points": [{"x": 1, "y": 0, "label": "t = 0"}, {"x": -1, "y": 0, "label": "t = π"}],
  "annotations": [{"x": 0.75, "y": 1.0, "text": "x² + y² = 1 (y ≥ 0)", "color": "#1f6fb2"}] }
```

## Piecewise-smooth curves

Real paths have corners. A **piecewise-smooth** curve $C$ is a union of finitely many smooth curves $C_1, C_2, \dots, C_n$, laid end to end, where the initial point of $C_{i+1}$ is the terminal point of $C_i$ (Figure 4). The integral over $C$ is simply the sum over the pieces:

$$\int_C f(x, y)\,ds = \int_{C_1} f(x, y)\,ds + \int_{C_2} f(x, y)\,ds + \cdots + \int_{C_n} f(x, y)\,ds$$

In practice: parametrize each piece separately, with whatever parameter is most convenient on that piece.

> **Figure 4 — A piecewise-smooth curve.** Five smooth arcs $C_1, \dots, C_5$ joined end to end, each starting where the previous one stops, with corners at the joints.

```plot
{ "title": "Figure 4 — C = C₁ ∪ C₂ ∪ … ∪ C₅", "width": 460, "height": 320,
  "xRange": [0, 4], "yRange": [0, 3.8], "xStep": 1, "yStep": 1,
  "curves": [
    {"param": {"x": "0.5 + t", "y": "0.5 + t + 0.3*sin(PI*t)"}, "t": [0, 1], "color": "#1f6fb2", "width": 2},
    {"param": {"x": "1.5 + t", "y": "1.5 - 0.5*t + 0.4*sin(PI*t)"}, "t": [0, 1], "color": "#b04a2f", "width": 2},
    {"param": {"x": "2.5 + t", "y": "1 + t - 0.3*sin(PI*t)"}, "t": [0, 1], "color": "#1f6fb2", "width": 2},
    {"param": {"x": "3.5 - 0.5*t", "y": "2 + t + 0.2*sin(PI*t)"}, "t": [0, 1], "color": "#b04a2f", "width": 2},
    {"param": {"x": "3 - 1.5*t", "y": "3 + 0.2*t + 0.3*sin(PI*t)"}, "t": [0, 1], "color": "#1f6fb2", "width": 2, "arrow": true}
  ],
  "points": [{"x": 0.5, "y": 0.5}, {"x": 1.5, "y": 1.5}, {"x": 2.5, "y": 1}, {"x": 3.5, "y": 2}, {"x": 3, "y": 3}, {"x": 1.5, "y": 3.2}],
  "annotations": [
    {"x": 0.75, "y": 1.35, "text": "C₁"}, {"x": 2.05, "y": 1.85, "text": "C₂"}, {"x": 3.25, "y": 1.2, "text": "C₃"},
    {"x": 3.55, "y": 2.65, "text": "C₄"}, {"x": 2.2, "y": 3.55, "text": "C₅"}] }
```

### Example 2 — A parabola followed by a vertical segment

Evaluate $\int_C 2x\,ds$, where $C$ is the arc $C_1$ of the parabola $y = x^2$ from $(0, 0)$ to $(1, 1)$ followed by the vertical segment $C_2$ from $(1, 1)$ to $(1, 2)$.

*Solution.* The curve is drawn in Figure 5. On $C_1$ the curve is the graph of a function of $x$, so let $x$ be the parameter:
$$x = x \qquad y = x^2 \qquad 0 \le x \le 1$$
Then $dx/dx = 1$, $dy/dx = 2x$, and
$$\int_{C_1} 2x\,ds = \int_0^1 2x\sqrt{\left(\frac{dx}{dx}\right)^2 + \left(\frac{dy}{dx}\right)^2}\,dx = \int_0^1 2x\sqrt{1 + 4x^2}\,dx$$
With $u = 1 + 4x^2$, $du = 8x\,dx$, the integrand $2x\sqrt{u}\,dx$ becomes $\tfrac14\sqrt u\,du$:
$$= \frac14 \cdot \frac23 (1 + 4x^2)^{3/2}\Big]_0^1 = \frac{5\sqrt5 - 1}{6}$$

On $C_2$ the $x$-coordinate is frozen at $1$, so $y$ is the natural parameter:
$$x = 1 \qquad y = y \qquad 1 \le y \le 2$$
Now $dx/dy = 0$ and $dy/dy = 1$, so $ds = dy$, and
$$\int_{C_2} 2x\,ds = \int_1^2 2(1)\sqrt{\left(\frac{dx}{dy}\right)^2 + \left(\frac{dy}{dy}\right)^2}\,dy = \int_1^2 2\,dy = 2$$

Adding the two pieces,
$$\int_C 2x\,ds = \int_{C_1} 2x\,ds + \int_{C_2} 2x\,ds = \frac{5\sqrt5 - 1}{6} + 2$$

Lesson: "the parameter" does not have to be called $t$. Any variable that traces the piece once, in a way that makes the algebra easy, is fair game.

> **Figure 5 — $C = C_1 \cup C_2$.** The parabola arc $y = x^2$ from $(0, 0)$ to $(1, 1)$, then the vertical segment from $(1, 1)$ up to $(1, 2)$.

```plot
{ "title": "Figure 5 — C₁: y = x², then C₂: x = 1", "width": 400, "height": 340,
  "xRange": [-0.3, 1.6], "yRange": [-0.2, 2.3], "xStep": 0.5, "yStep": 0.5,
  "curves": [
    {"fn": "x*x", "domain": [0, 1], "color": "#1f6fb2", "width": 2, "arrow": true},
    {"data": [[1, 1], [1, 2]], "mode": "line", "color": "#b04a2f", "width": 2, "arrow": true}
  ],
  "points": [{"x": 0, "y": 0, "label": "(0, 0)"}, {"x": 1, "y": 1, "label": "(1, 1)"}, {"x": 1, "y": 2, "label": "(1, 2)"}],
  "annotations": [{"x": 0.45, "y": 0.5, "text": "C₁", "color": "#1f6fb2"}, {"x": 1.12, "y": 1.5, "text": "C₂", "color": "#b04a2f"}] }
```

## Mass and center of mass of a wire

A line integral means whatever $f$ means. Suppose $\rho(x, y)$ is the **linear density** (mass per unit length) at the point $(x, y)$ of a thin wire bent into the shape of $C$. The piece of wire from $P_{i-1}$ to $P_i$ in Figure 1 has mass about $\rho(x_i^*, y_i^*)\,\Delta s_i$, so the whole wire has mass about $\sum \rho(x_i^*, y_i^*)\,\Delta s_i$. Refining the partition,

$$m = \lim_{n \to \infty} \sum_{i=1}^{n} \rho(x_i^*, y_i^*)\,\Delta s_i = \int_C \rho(x, y)\,ds$$

where $m$ is the total mass and $\rho$ the density. For instance, if $2 + x^2 y$ were the density of a semicircular wire, Example 1 would have computed its mass.

The **center of mass** is the density-weighted average position, exactly as for laminas in Section 15.5:

> **Equations 4.**
> $$\bar x = \frac1m \int_C x\,\rho(x, y)\,ds \qquad \bar y = \frac1m \int_C y\,\rho(x, y)\,ds$$

Here $(\bar x, \bar y)$ is the center of mass, $m$ the mass just defined, and $\rho$ the linear density. Read them as weighted averages: $\bar x$ is the average of $x$ over the wire, with each bit of wire weighted by its mass. (This is the same "expectation = integral of value times density" idea that defines a mean in probability.)

### Example 3 — Center of mass of a semicircular wire

A wire has the shape of the semicircle $x^2 + y^2 = 1$, $y \ge 0$, and is thicker near its base than near the top. Find its center of mass if the linear density at each point is proportional to the distance from the line $y = 1$.

*Solution.* Reuse Example 1's parametrization $x = \cos t$, $y = \sin t$, $0 \le t \le \pi$, for which $ds = dt$. The distance from $(x, y)$ to the line $y = 1$ is $1 - y$ (the wire lies below that line), so
$$\rho(x, y) = k(1 - y)$$
with $k$ the proportionality constant. The mass is
$$m = \int_C k(1 - y)\,ds = \int_0^{\pi} k(1 - \sin t)\,dt = k\Big[\,t + \cos t\,\Big]_0^{\pi} = k(\pi - 2)$$

From Equations 4,
$$\bar y = \frac1m \int_C y\,\rho(x, y)\,ds = \frac{1}{k(\pi - 2)}\int_C y\,k(1 - y)\,ds = \frac{1}{\pi - 2}\int_0^{\pi} (\sin t - \sin^2 t)\,dt$$
Using $\sin^2 t = \tfrac12(1 - \cos 2t)$, an antiderivative is $-\cos t - \tfrac12 t + \tfrac14 \sin 2t$:
$$\bar y = \frac{1}{\pi - 2}\Big[-\cos t - \tfrac12 t + \tfrac14 \sin 2t\Big]_0^{\pi} = \frac{1}{\pi - 2}\Big(2 - \frac{\pi}{2}\Big) = \frac{4 - \pi}{2(\pi - 2)}$$

The wire and its density are symmetric about the $y$-axis, so $\bar x = 0$. The center of mass is
$$\left(0,\ \frac{4 - \pi}{2(\pi - 2)}\right) \approx (0,\ 0.38)$$

Note that it lies *off* the wire, in the empty space under the arch, and lower than the $2/\pi \approx 0.64$ you would get for a uniform wire, because the heavy part is near the base. The constant $k$ cancels, as it always does in a center-of-mass ratio.

> **Figure 6 — The wire and its center of mass.** The upper unit semicircle with the center of mass marked at about $(0, 0.38)$, below the top of the arch.

```plot
{ "title": "Figure 6 — Center of mass ≈ (0, 0.38)", "width": 440, "height": 280,
  "xRange": [-1.5, 1.5], "yRange": [-0.3, 1.4], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 3.1416], "color": "#1f6fb2", "width": 3}],
  "points": [{"x": 0, "y": 0.3759, "label": "center of mass"}] }
```

## Line integrals with respect to x and y

Replace $\Delta s_i$ in Definition 2 by the coordinate changes $\Delta x_i = x_i - x_{i-1}$ or $\Delta y_i = y_i - y_{i-1}$ and you get two new integrals, the **line integrals of $f$ along $C$ with respect to $x$ and $y$**:

> **Definitions 5 and 6.**
> $$\int_C f(x, y)\,dx = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i^*, y_i^*)\,\Delta x_i \qquad\qquad \int_C f(x, y)\,dy = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i^*, y_i^*)\,\Delta y_i$$

To keep them apart, the original $\int_C f\,ds$ is called the **line integral with respect to arc length**. The crucial difference: $\Delta s_i$ is always positive, while $\Delta x_i$ and $\Delta y_i$ carry signs, positive when the curve moves right (or up), negative when it moves left (or down).

The evaluation recipe is again "write everything in $t$": $x = x(t)$, $y = y(t)$, $dx = x'(t)\,dt$, $dy = y'(t)\,dt$.

> **Formulas 7.**
> $$\int_C f(x, y)\,dx = \int_a^b f\big(x(t), y(t)\big)\,x'(t)\,dt \qquad\qquad \int_C f(x, y)\,dy = \int_a^b f\big(x(t), y(t)\big)\,y'(t)\,dt$$

Here $x'(t)$ and $y'(t)$ are the derivatives of the parametric equations; no square root appears, because we are measuring signed horizontal or vertical change, not length.

These two usually travel together, so we abbreviate
$$\int_C P(x, y)\,dx + \int_C Q(x, y)\,dy = \int_C P(x, y)\,dx + Q(x, y)\,dy$$
where $P$ and $Q$ are the functions multiplying $dx$ and $dy$. In the second half of the section this pair turns out to be the line integral of the vector field $P\,\mathbf i + Q\,\mathbf j$.

## Parametrizing a line segment

Often the hardest part of a line integral is finding the parametrization. Segments come up constantly, so memorize this one:

> **Equation 8.** The line segment that starts at $\mathbf r_0$ and ends at $\mathbf r_1$ is
> $$\mathbf r(t) = (1 - t)\,\mathbf r_0 + t\,\mathbf r_1 \qquad 0 \le t \le 1$$

Here $\mathbf r_0$ and $\mathbf r_1$ are the position vectors of the start and end points; $t = 0$ gives the start, $t = 1$ the end, and $t = \tfrac12$ the midpoint (see Equation 12.5.4). Equivalently $\mathbf r(t) = \mathbf r_0 + t(\mathbf r_1 - \mathbf r_0)$: start point plus a fraction of the displacement.

### Example 4 — Same endpoints, different paths

Evaluate $\int_C y^2\,dx + x\,dy$, where (a) $C = C_1$ is the line segment from $(-5, -3)$ to $(0, 2)$, and (b) $C = C_2$ is the arc of the parabola $x = 4 - y^2$ from $(-5, -3)$ to $(0, 2)$. (See Figure 7.)

*Solution.*

(a) Equation 8 with $\mathbf r_0 = \langle -5, -3\rangle$ and $\mathbf r_1 = \langle 0, 2\rangle$ gives $\mathbf r(t) = \langle -5 + 5t,\ -3 + 5t\rangle$, that is,
$$x = 5t - 5 \qquad y = 5t - 3 \qquad 0 \le t \le 1$$
so $dx = 5\,dt$ and $dy = 5\,dt$. By Formulas 7,
$$\int_{C_1} y^2\,dx + x\,dy = \int_0^1 (5t - 3)^2 (5\,dt) + (5t - 5)(5\,dt) = 5\int_0^1 (25t^2 - 25t + 4)\,dt$$
(expanding: $(5t - 3)^2 + 5t - 5 = 25t^2 - 30t + 9 + 5t - 5$). Then
$$= 5\left[\frac{25t^3}{3} - \frac{25t^2}{2} + 4t\right]_0^1 = 5\left(\frac{25}{3} - \frac{25}{2} + 4\right) = 5\left(-\frac16\right) = -\frac56$$

(b) The parabola is a function of $y$, so take $y$ as parameter:
$$x = 4 - y^2 \qquad y = y \qquad -3 \le y \le 2$$
Then $dx = -2y\,dy$ and
$$\int_{C_2} y^2\,dx + x\,dy = \int_{-3}^{2} y^2(-2y)\,dy + (4 - y^2)\,dy = \int_{-3}^{2} (-2y^3 - y^2 + 4)\,dy$$
$$= \left[-\frac{y^4}{2} - \frac{y^3}{3} + 4y\right]_{-3}^{2} = \left(-8 - \frac83 + 8\right) - \left(-\frac{81}{2} + 9 - 12\right) = -\frac83 + \frac{87}{2} = \frac{245}{6} = 40\tfrac56$$

> **Figure 7 — Two paths with the same endpoints.** The straight segment $C_1$ from $(-5, -3)$ to $(0, 2)$ and the parabolic arc $C_2$, $x = 4 - y^2$, between the same two points; the parabola bulges out to its vertex $(4, 0)$.

```plot
{ "title": "Figure 7 — C₁ (segment) and C₂ (x = 4 − y²)", "width": 480, "height": 340,
  "xRange": [-6, 5], "yRange": [-4, 3], "xStep": 1, "yStep": 1,
  "curves": [
    {"data": [[-5, -3], [0, 2]], "mode": "line", "color": "#b04a2f", "width": 2, "arrow": true},
    {"param": {"x": "4 - t*t", "y": "t"}, "t": [-3, 2], "color": "#1f6fb2", "width": 2, "arrow": true}
  ],
  "points": [{"x": -5, "y": -3, "label": "(−5, −3)"}, {"x": 0, "y": 2, "label": "(0, 2)"}, {"x": 4, "y": 0, "label": "4"}],
  "annotations": [{"x": -3.4, "y": -0.6, "text": "C₁", "color": "#b04a2f"}, {"x": 2.8, "y": 1.6, "text": "C₂: x = 4 − y²", "color": "#1f6fb2"}] }
```

**Path dependence.** The two answers differ ($-\tfrac56$ versus $\tfrac{245}{6}$) although the endpoints are the same. In general a line integral depends on the whole path, not just where it starts and ends. Section 16.3 identifies exactly when the path does *not* matter (conservative fields), and that special case is one of the most useful facts in the chapter.

**Orientation dependence.** The answer also depends on direction. Let $-C_1$ be the same segment run from $(0, 2)$ to $(-5, -3)$, parametrized by $x = -5t$, $y = 2 - 5t$, $0 \le t \le 1$. Then $dx = dy = -5\,dt$ and
$$\int_{-C_1} y^2\,dx + x\,dy = \int_0^1 \big[(2 - 5t)^2(-5) + (-5t)(-5)\big]\,dt = \int_0^1 (-20 + 125t - 125t^2)\,dt = -20 + \frac{125}{2} - \frac{125}{3} = \frac56$$
which is the negative of part (a).

## Orientation

A parametrization $x = x(t)$, $y = y(t)$, $a \le t \le b$ does more than trace the points of $C$: it gives $C$ an **orientation**, with the positive direction being the direction of increasing $t$. The **initial point** $A$ corresponds to $t = a$ and the **terminal point** $B$ to $t = b$.

> **Figure 8 — A curve and its reverse.** Left: the parameter interval $[a, b]$ is carried to an oriented curve $C$ running from initial point $A$ to terminal point $B$. Right: the same set of points, $-C$, run from $B$ back to $A$.

```plot
{ "title": "Figure 8 — C from A to B, and −C from B to A", "width": 520, "height": 280,
  "xRange": [0, 10], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [
    {"param": {"x": "0.8 + 3*t", "y": "1 + 2*t + 0.6*sin(PI*t)"}, "t": [0, 1], "color": "#1f6fb2", "width": 2, "arrow": true},
    {"param": {"x": "8.8 - 3*t", "y": "3 - 2*t + 0.6*sin(PI*t)"}, "t": [0, 1], "color": "#b04a2f", "width": 2, "arrow": true}
  ],
  "points": [{"x": 0.8, "y": 1, "label": "A"}, {"x": 3.8, "y": 3, "label": "B"}, {"x": 5.8, "y": 1, "label": "A"}, {"x": 8.8, "y": 3, "label": "B"}],
  "annotations": [{"x": 2.0, "y": 2.8, "text": "C", "color": "#1f6fb2"}, {"x": 7.0, "y": 2.8, "text": "−C", "color": "#b04a2f"}] }
```

If $-C$ denotes the same curve with the opposite orientation, then

> **Reversing orientation.**
> $$\int_{-C} f(x, y)\,dx = -\int_C f(x, y)\,dx \qquad \int_{-C} f(x, y)\,dy = -\int_C f(x, y)\,dy$$
> but
> $$\int_{-C} f(x, y)\,ds = \int_C f(x, y)\,ds$$

The reason is visible in the Riemann sums: $\Delta x_i$ and $\Delta y_i$ flip sign when you walk the other way, but the length $\Delta s_i$ of a piece of wire is the same whichever end you start from. Mass, area of a fence, average temperature along a road: none of these care about direction. Work done by a force does, as the next unit shows.

---

*End of Unit 1 of Section 16.2. Unit 2 covers line integrals in space (Examples 5–6) and line integrals of vector fields and work (Examples 7–8).*
