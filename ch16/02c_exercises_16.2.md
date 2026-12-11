# Section 16.2 — Exercises

*Covers pp. 1043–1045 of the book (PDF pp. 1071–1073). Full set: Exercises 1–48. Stewart groups them by type of integral; I keep his groupings and numbering, and restate each task in compact form with all of its data.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Evaluate the line integral (Exercises 1–16)

**1–16.** Evaluate the line integral, where $C$ is the given curve.

**1.** $\displaystyle\int_C y^3\,ds$, $\quad C\colon x = t^3,\ y = t,\ 0 \le t \le 2$

**2.** $\displaystyle\int_C xy\,ds$, $\quad C\colon x = t^2,\ y = 2t,\ 0 \le t \le 1$

**3.** `[HINT]` $\displaystyle\int_C xy^4\,ds$, $\quad C$ is the right half of the circle $x^2 + y^2 = 16$

**4.** $\displaystyle\int_C x \sin y\,ds$, $\quad C$ is the line segment from $(0, 3)$ to $(4, 6)$

**5.** $\displaystyle\int_C \big(x^2 y^3 - \sqrt x\big)\,dy$, $\quad C$ is the arc of the curve $y = \sqrt x$ from $(1, 1)$ to $(4, 2)$

**6.** $\displaystyle\int_C x e^y\,dx$, $\quad C$ is the arc of the curve $x = e^y$ from $(1, 0)$ to $(e, 1)$

**7.** `[HINT]` $\displaystyle\int_C xy\,dx + (x - y)\,dy$, $\quad C$ consists of the line segments from $(0, 0)$ to $(2, 0)$ and from $(2, 0)$ to $(3, 2)$

**8.** $\displaystyle\int_C \sin x\,dx + \cos y\,dy$, $\quad C$ consists of the top half of the circle $x^2 + y^2 = 1$ from $(1, 0)$ to $(-1, 0)$ and the line segment from $(-1, 0)$ to $(-2, 3)$

**9.** $\displaystyle\int_C xyz\,ds$, $\quad C\colon x = 2\sin t,\ y = t,\ z = -2\cos t,\ 0 \le t \le \pi$

**10.** $\displaystyle\int_C xyz^2\,ds$, $\quad C$ is the line segment from $(-1, 5, 0)$ to $(1, 6, 4)$

**11.** `[HINT]` $\displaystyle\int_C x e^{yz}\,ds$, $\quad C$ is the line segment from $(0, 0, 0)$ to $(1, 2, 3)$

**12.** $\displaystyle\int_C (2x + 9z)\,ds$, $\quad C\colon x = t,\ y = t^2,\ z = t^3,\ 0 \le t \le 1$

**13.** $\displaystyle\int_C x^2 y\sqrt z\,dz$, $\quad C\colon x = t^3,\ y = t,\ z = t^2,\ 0 \le t \le 1$

**14.** $\displaystyle\int_C z\,dx + x\,dy + y\,dz$, $\quad C\colon x = t^2,\ y = t^3,\ z = t^2,\ 0 \le t \le 1$

**15.** $\displaystyle\int_C (x + yz)\,dx + 2x\,dy + xyz\,dz$, $\quad C$ consists of the line segments from $(1, 0, 1)$ to $(2, 3, 1)$ and from $(2, 3, 1)$ to $(2, 5, 2)$

**16.** $\displaystyle\int_C x^2\,dx + y^2\,dy + z^2\,dz$, $\quad C$ consists of the line segments from $(0, 0, 0)$ to $(1, 2, -1)$ and from $(1, 2, -1)$ to $(3, 2, 0)$

## Reading signs from a picture (Exercises 17–18)

**17.** `[HINT]` Let $\mathbf F$ be the vector field shown in the figure.
(a) If $C_1$ is the vertical line segment from $(-3, -3)$ to $(-3, 3)$, is $\int_{C_1} \mathbf F \cdot d\mathbf r$ positive, negative, or zero?
(b) If $C_2$ is the circle of radius 3 centered at the origin, oriented counterclockwise, is $\int_{C_2} \mathbf F \cdot d\mathbf r$ positive, negative, or zero?

> **Figure for Exercise 17 — A swirling field.** Arrows on the square $-3 \le x, y \le 3$: near the top they point right, near the bottom left, on the left side up and on the right side down, so the field circulates clockwise about the origin, with arrows shrinking toward the center. The drawing is consistent with $\mathbf F \approx y\,\mathbf i - x\,\mathbf j$ (used below to reproduce it).

```plot
{ "title": "Exercise 17 — the vector field F", "width": 420, "height": 400,
  "xRange": [-3.5, 3.5], "yRange": [-3.5, 3.5], "xStep": 1, "yStep": 1,
  "field": {"dx": "y", "dy": "-x", "grid": [13, 13], "mode": "vector", "color": "#d1477a"} }
```

**18.** The figure shows a vector field $\mathbf F$ and two curves $C_1$ and $C_2$. Decide whether the line integrals of $\mathbf F$ over $C_1$ and over $C_2$ are positive, negative, or zero, and explain.

> **Figure for Exercise 18 — Field and two curves.** The arrows point left in the second quadrant, up in the first, down in the third and right in the fourth: an outward spiral turning counterclockwise (the picture is consistent with a field proportional to $(x - y)\,\mathbf i + (x + y)\,\mathbf j$). $C_1$ is an arc of a circle about the origin, starting on the positive $y$-axis and running counterclockwise through the second quadrant into the third. $C_2$ is a semicircle in the upper half-plane, starting at the origin, arching over the first quadrant and coming down on the positive $x$-axis.

```plot
{ "title": "Exercise 18 — F, C₁ and C₂", "width": 440, "height": 400,
  "xRange": [-2.4, 2.4], "yRange": [-2, 2.3], "xStep": 1, "yStep": 1,
  "field": {"dx": "x - y", "dy": "x + y", "grid": [11, 10], "mode": "vector", "color": "#d1477a"},
  "curves": [
    {"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [1.5708, 4.17], "color": "#1f9bd1", "width": 2, "arrow": true},
    {"param": {"x": "1 - cos(t)", "y": "sin(t)"}, "t": [0, 3.1416], "color": "#1f9bd1", "width": 2, "arrow": true}
  ],
  "annotations": [{"x": -1.25, "y": 1.35, "text": "C₁"}, {"x": 1.1, "y": 0.75, "text": "C₂"}] }
```

## Line integrals of vector fields (Exercises 19–22)

**19–22.** Evaluate $\int_C \mathbf F \cdot d\mathbf r$, where $C$ is given by the vector function $\mathbf r(t)$.

**19.** $\mathbf F(x, y) = xy\,\mathbf i + 3y^2\,\mathbf j$, $\quad \mathbf r(t) = 11t^4\,\mathbf i + t^3\,\mathbf j$, $\ 0 \le t \le 1$

**20.** $\mathbf F(x, y, z) = (x + y)\,\mathbf i + (y - z)\,\mathbf j + z^2\,\mathbf k$, $\quad \mathbf r(t) = t^2\,\mathbf i + t^3\,\mathbf j + t^2\,\mathbf k$, $\ 0 \le t \le 1$

**21.** `[HINT]` $\mathbf F(x, y, z) = \sin x\,\mathbf i + \cos y\,\mathbf j + xz\,\mathbf k$, $\quad \mathbf r(t) = t^3\,\mathbf i - t^2\,\mathbf j + t\,\mathbf k$, $\ 0 \le t \le 1$

**22.** $\mathbf F(x, y, z) = z\,\mathbf i + y\,\mathbf j - x\,\mathbf k$, $\quad \mathbf r(t) = t\,\mathbf i + \sin t\,\mathbf j + \cos t\,\mathbf k$, $\ 0 \le t \le \pi$

## Numerical evaluation (Exercises 23–26)

**23–26.** Use a calculator or CAS to evaluate the line integral correct to four decimal places.

**23.** $\int_C \mathbf F \cdot d\mathbf r$, where $\mathbf F(x, y) = xy\,\mathbf i + \sin y\,\mathbf j$ and $\mathbf r(t) = e^t\,\mathbf i + e^{-t^2}\,\mathbf j$, $\ 1 \le t \le 2$

**24.** $\int_C \mathbf F \cdot d\mathbf r$, where $\mathbf F(x, y, z) = y \sin z\,\mathbf i + z \sin x\,\mathbf j + x \sin y\,\mathbf k$ and $\mathbf r(t) = \cos t\,\mathbf i + \sin t\,\mathbf j + \sin 5t\,\mathbf k$, $\ 0 \le t \le \pi$

**25.** $\int_C x \sin(y + z)\,ds$, where $C\colon x = t^2,\ y = t^3,\ z = t^4,\ 0 \le t \le 5$

**26.** $\int_C z e^{-xy}\,ds$, where $C\colon x = t,\ y = t^2,\ z = e^{-t},\ 0 \le t \le 1$

## Guess from a graph, then compute (Exercises 27–28)

**27–28.** `[CAS]` Graph the vector field $\mathbf F$ together with the curve $C$, and use the picture to predict whether the line integral of $\mathbf F$ over $C$ is positive, negative, or zero. Then evaluate the line integral.

**27.** `[CAS]` $\mathbf F(x, y) = (x - y)\,\mathbf i + xy\,\mathbf j$, $\quad C$ is the arc of the circle $x^2 + y^2 = 4$ traversed counterclockwise from $(2, 0)$ to $(0, -2)$

**28.** `[CAS]` $\mathbf F(x, y) = \dfrac{x}{\sqrt{x^2 + y^2}}\,\mathbf i + \dfrac{y}{\sqrt{x^2 + y^2}}\,\mathbf j$, $\quad C$ is the parabola $y = 1 + x^2$ from $(-1, 2)$ to $(1, 2)$

## Computing and illustrating (Exercises 29–32)

**29.** (a) Evaluate $\int_C \mathbf F \cdot d\mathbf r$, where $\mathbf F(x, y) = e^{x - 1}\,\mathbf i + xy\,\mathbf j$ and $C$ is $\mathbf r(t) = t^2\,\mathbf i + t^3\,\mathbf j$, $0 \le t \le 1$.
(b) `[GRAPH]` Illustrate (a) with a graphing calculator or computer: draw $C$ and the field vectors at the points with $t = 0$, $1/\sqrt2$, and $1$ (in the style of Figure 13).

**30.** (a) Evaluate $\int_C \mathbf F \cdot d\mathbf r$, where $\mathbf F(x, y, z) = x\,\mathbf i - z\,\mathbf j + y\,\mathbf k$ and $C$ is $\mathbf r(t) = 2t\,\mathbf i + 3t\,\mathbf j - t^2\,\mathbf k$, $-1 \le t \le 1$.
(b) `[GRAPH]` Illustrate (a) by graphing $C$ and the field vectors at $t = \pm1$ and $t = \pm\tfrac12$ (as in Figure 13).

**31.** `[CAS]` Find the exact value of $\int_C x^3 y^2 z\,ds$, where $C$ has parametric equations $x = e^{-t}\cos 4t$, $y = e^{-t}\sin 4t$, $z = e^{-t}$, $0 \le t \le 2\pi$.

**32.** (a) Find the work done by the force field $\mathbf F(x, y) = x^2\,\mathbf i + xy\,\mathbf j$ on a particle that goes once around the circle $x^2 + y^2 = 4$ counterclockwise.
(b) `[CAS]` Graph the force field and the circle on the same screen with a CAS, and use the picture to explain the answer to (a).

## Mass, center of mass and moments of inertia of wires (Exercises 33–38)

**33.** `[HINT]` A thin wire is bent into the semicircle $x^2 + y^2 = 4$, $x \ge 0$. Its linear density is a constant $k$. Find its mass and center of mass.

**34.** A thin wire lies along the first-quadrant part of the circle of radius $a$ centered at the origin, with density $\rho(x, y) = kxy$. Find its mass and center of mass.

**35.** (a) Write down the analogues of Equations 4 for the center of mass $(\bar x, \bar y, \bar z)$ of a thin wire shaped like a space curve $C$ with density function $\rho(x, y, z)$.
(b) Find the center of mass of a wire shaped like the helix $x = 2\sin t$, $y = 2\cos t$, $z = 3t$, $0 \le t \le 2\pi$, with constant density $k$.

**36.** Find the mass and center of mass of a wire shaped like the helix $x = t$, $y = \cos t$, $z = \sin t$, $0 \le t \le 2\pi$, if the density at each point equals the square of its distance from the origin.

**37.** For a wire of linear density $\rho(x, y)$ along a plane curve $C$, the **moments of inertia** about the $x$- and $y$-axes are defined by
$$I_x = \int_C y^2 \rho(x, y)\,ds \qquad I_y = \int_C x^2 \rho(x, y)\,ds$$
Find the moments of inertia of the wire in Example 3.

**38.** For a wire of linear density $\rho(x, y, z)$ along a space curve $C$, the **moments of inertia** about the $x$-, $y$- and $z$-axes are defined by
$$I_x = \int_C (y^2 + z^2)\rho(x, y, z)\,ds \qquad I_y = \int_C (x^2 + z^2)\rho(x, y, z)\,ds \qquad I_z = \int_C (x^2 + y^2)\rho(x, y, z)\,ds$$
Find the moments of inertia of the wire in Exercise 35.

(In both, the integrand is "squared distance to the axis" times density: $y^2$ is the squared distance from $(x, y)$ to the $x$-axis, $y^2 + z^2$ the squared distance from $(x, y, z)$ to the $x$-axis, and so on.)

## Work (Exercises 39–47)

**39.** `[HINT]` Find the work done by $\mathbf F(x, y) = x\,\mathbf i + (y + 2)\,\mathbf j$ in moving an object along one arch of the cycloid $\mathbf r(t) = (t - \sin t)\,\mathbf i + (1 - \cos t)\,\mathbf j$, $0 \le t \le 2\pi$.

**40.** Find the work done by $\mathbf F(x, y) = x \sin y\,\mathbf i + y\,\mathbf j$ on a particle moving along the parabola $y = x^2$ from $(-1, 1)$ to $(2, 4)$.

**41.** Find the work done by $\mathbf F(x, y, z) = \langle y + z,\ x + z,\ x + y\rangle$ on a particle moving along the line segment from $(1, 0, 0)$ to $(3, 4, 2)$.

**42.** A charge at the origin exerts on a charged particle at $(x, y, z)$, with position vector $\mathbf r = \langle x, y, z\rangle$, the force $\mathbf F(\mathbf r) = K\mathbf r/|\mathbf r|^3$, where $K$ is a constant (compare Example 5 in Section 16.1). Find the work done as the particle moves in a straight line from $(2, 0, 0)$ to $(2, 1, 5)$.

**43.** `[HINT]` A man weighing 160 lb climbs a helical staircase wound around a silo of radius 20 ft, carrying a 25-lb can of paint. The silo is 90 ft tall and he makes exactly three full turns on the way to the top. How much work does he do against gravity?

**44.** Same climb as Exercise 43, but the can has a hole: 9 lb of paint leaks out at a steady rate during the ascent. How much work is done now?

**45.** (a) Show that a constant force field does zero work on a particle that moves once, uniformly, around the circle $x^2 + y^2 = 1$.
(b) Does the same hold for the force field $\mathbf F(\mathbf x) = k\mathbf x$, where $k$ is a constant and $\mathbf x = \langle x, y\rangle$?

**46.** The base of a circular fence of radius 10 m is $x = 10\cos t$, $y = 10\sin t$, and its height at $(x, y)$ is $h(x, y) = 4 + 0.01(x^2 - y^2)$, so the height ranges between 3 m and 5 m. One litre of paint covers $100\ \text{m}^2$. Sketch the fence and find how much paint is needed to paint both sides.

**47.** An object travels along the curve $C$ in the figure from $(1, 2)$ to $(9, 8)$. The lengths of the force vectors of $\mathbf F$ are measured in newtons using the scales on the axes. Estimate the work done by $\mathbf F$ on the object.

> **Figure for Exercise 47 — Estimating work from a grid.** A 1-metre grid. The path $C$ runs horizontally from $(1, 2)$ to $(9, 2)$, then straight up from $(9, 2)$ to $(9, 8)$. Force vectors, read from the figure (in newtons, one grid square = 1 N): at $(1, 2)$ about $\langle 2, 3\rangle$; at $(3, 2)$ about $\langle 2, 2.4\rangle$; at $(5, 2)$ about $\langle 2, 1.5\rangle$; at $(7, 2)$ about $\langle 1.8, 1\rangle$; at $(9, 2)$ about $\langle 1.9, 1\rangle$; at $(9, 4)$ about $\langle 1.6, 1\rangle$; at $(9, 6)$ about $\langle 1.1, 0.9\rangle$. (Values are estimates read off the page.)

```plot
{ "title": "Exercise 47 — path C and force vectors (approximate)", "width": 480, "height": 420,
  "xRange": [0, 11], "yRange": [0, 10], "xStep": 1, "yStep": 1, "xLabel": "x (meters)", "yLabel": "y (meters)",
  "curves": [{"data": [[1, 2], [9, 2], [9, 8]], "mode": "line", "color": "#1f9bd1", "width": 2, "arrow": true}],
  "arrows": [
    {"from": [1, 2], "to": [3, 5], "color": "#d1477a"},
    {"from": [3, 2], "to": [5, 4.4], "color": "#d1477a"},
    {"from": [5, 2], "to": [7, 3.5], "color": "#d1477a"},
    {"from": [7, 2], "to": [8.8, 3], "color": "#d1477a"},
    {"from": [9, 2], "to": [10.9, 3], "color": "#d1477a"},
    {"from": [9, 4], "to": [10.6, 5], "color": "#d1477a"},
    {"from": [9, 6], "to": [10.1, 6.9], "color": "#d1477a"}],
  "points": [{"x": 1, "y": 2, "label": "(1, 2)"}, {"x": 9, "y": 8, "label": "(9, 8)"}],
  "annotations": [{"x": 4, "y": 1.5, "text": "C", "color": "#1f9bd1"}, {"x": 8.5, "y": 7, "text": "C", "color": "#1f9bd1"}] }
```

## Ampère's Law (Exercise 48)

**48.** A steady current $I$ in a long straight wire is found experimentally to produce a magnetic field $\mathbf B$ that is tangent to every circle lying in a plane perpendicular to the wire and centered on the wire's axis. **Ampère's Law** links the current and the field:
$$\int_C \mathbf B \cdot d\mathbf r = \mu_0 I$$
Here $C$ is any closed curve, $I$ is the net current through any surface bounded by $C$, and $\mu_0$ is a constant, the permeability of free space. Taking $C$ to be a circle of radius $r$, show that the field strength $B = |\mathbf B|$ at distance $r$ from the center of the wire is
$$B = \frac{\mu_0 I}{2\pi r}$$

> **Figure for Exercise 48 — Magnetic field around a current.** A vertical cylindrical wire carrying current $I$ upward passes through a horizontal plane; on the plane, concentric circles centered on the wire carry arrows of $\mathbf B$ tangent to the circles, circulating counterclockwise when viewed from above. (Physical set-up; not plotted.)

---

## Study guide

- **Arc-length integrals, the full recipe:** 1, 3 (choose the parametrization so the right half of the circle comes out naturally), 4, 9, 11. Exercise 4 and 11 drill Equation 8 for segments.
- **$dx$, $dy$, $dz$ integrals and pieces:** 5, 6 (use $y$ as the parameter), 7, 8, 15, 16. Exercise 7 and 15 are the template for broken paths: one integral per piece, then add.
- **Vector fields:** 19–22 are mechanical drills of $\int_a^b \mathbf F(\mathbf r(t)) \cdot \mathbf r'(t)\,dt$; do at least 19 and 21.
- **Geometric reading:** 17 and 18 (no computation: sign of $\mathbf F \cdot \mathbf T$ along the path), 27–28 and 32(b) to check intuition against a computed number. This skill pays off heavily in 16.3–16.5.
- **Physics:** 33 and 35(b) (center of mass, using symmetry first), 37, 39, 41, 43 (gravity is a constant field, so only the height gained matters), 45 (why a constant field does no net work around a loop, a preview of conservative fields), 46 (the fence of Figure 2, made literal), 47 (estimate a line integral from a picture: split $C$ into its horizontal and vertical legs), 48.
- **Must-do list:** 3, 7, 11, 17, 21, 33, 39, 43, 45, 47.
