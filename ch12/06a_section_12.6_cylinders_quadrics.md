# Section 12.6 — Cylinders and Quadric Surfaces: Traces, Cylinders, First Quadrics

*Covers pp. 804–807 of the book (PDF pp. 832–835). This unit introduces the one tool you need for every surface in this section, the trace, uses it to recognise cylinders, and then builds the first four quadric surfaces (ellipsoid, elliptic paraboloid, hyperbolic paraboloid, hyperboloid of one sheet) slice by slice. Examples 1–6, Figures 1–9.*

---

## Why a new section on surfaces

So far you have met two kinds of surfaces in space: planes (Section 12.5), whose equations are linear in $x, y, z$, and spheres (Section 12.1), whose equations are quadratic with equal coefficients on $x^2$, $y^2$, $z^2$. This section adds two more families: **cylinders** and **quadric surfaces**. They are the standard cast of characters for the rest of the course: in Chapter 14 you will draw their level curves and find their saddle points, in Chapter 15 you will integrate over regions they bound, and in Chapter 16 you will compute flux through them. Being able to sketch them quickly from an equation is a real skill, not a decoration.

## Traces: slicing a surface

A surface in $\mathbb R^3$ is hard to draw directly, but a curve in a plane is easy. So you slice. Intersect the surface with planes parallel to the coordinate planes, $x = k$, $y = k$ or $z = k$, and look at the curves you get.

> **Definition (traces).** The **traces** (or **cross-sections**) of a surface are its curves of intersection with planes parallel to the coordinate planes. Setting $z = k$ in the equation of the surface gives the horizontal trace at height $k$; setting $x = k$ or $y = k$ gives vertical traces.

The recipe for the whole section is therefore:

1. Fix one variable at a constant $k$.
2. Recognise the resulting equation in the other two variables as a conic (Section 10.5): ellipse, parabola, hyperbola, or a degenerate case (a point, a pair of lines, nothing).
3. Watch how that conic changes as $k$ varies, and stack the slices.

This is exactly how contour maps work (Section 14.1): a topographic map is the family of horizontal traces of the terrain.

---

## Cylinders

> **Definition (cylinder).** A **cylinder** is a surface made of all lines (its **rulings**) that are parallel to a given line and pass through a given plane curve.

The everyday "can" is the special case where the plane curve is a circle and the rulings are perpendicular to its plane, but the definition allows any curve: a parabola, a sine wave, a hyperbola.

### Example 1 — A parabolic cylinder

Sketch the graph of the surface $z = x^2$.

*Solution.* The variable $y$ does not appear in the equation. That means nothing about the surface depends on $y$: whatever happens at $y = 0$ happens at every $y$. Concretely, slice with any vertical plane $y = k$ (parallel to the $xz$-plane); the equation of the trace is still

$$z = x^2, \qquad y = k,$$

so every one of these vertical traces is the same upward parabola. The surface is obtained by taking the parabola $z = x^2$ drawn in the $xz$-plane and sliding it along the $y$-axis in both directions. It is made of infinitely many translated copies of one parabola, and the lines traced out by each point of the parabola as it slides (the rulings) are parallel to the $y$-axis. This surface is called a **parabolic cylinder**.

> **Figure 1 — The surface $z = x^2$ is a parabolic cylinder.** A trough-shaped surface over the box $-2 \le x \le 2$, $-2 \le y \le 2$, $0 \le z \le 4$. Every cross-section $y = k$ is the parabola $z = x^2$; the straight rulings run parallel to the $y$-axis along the bottom of the trough and up its sides.

```plot
{ "type": "3d", "title": "Figure 1 — z = x², a parabolic cylinder", "width": 460, "height": 380,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [0, 4]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "u", "y": "v", "z": "u*u", "u": [-2, 2], "v": [-2, 2], "grid": 20, "color": "#5b8fd1"}],
  "curves3d": [{"x": "t", "y": "0", "z": "t*t", "t": [-2, 2], "color": "#b04a2f"}] }
```

The missing variable in Example 1 is not an accident; it is the signature of a cylinder whose rulings are parallel to a coordinate axis.

> **Note (missing variable ⇒ cylinder).** If one of the variables $x$, $y$ or $z$ is missing from the equation of a surface, the surface is a cylinder, with rulings parallel to the axis of the missing variable.

The reason is the one you just saw: if, say, $y$ is absent, then a point $(x, y, z)$ satisfies the equation exactly when $(x, y + s, z)$ does for every $s$, so with each point the whole line through it parallel to the $y$-axis lies on the surface.

### Example 2 — Two circular cylinders

Identify and sketch (a) $x^2 + y^2 = 1$ and (b) $y^2 + z^2 = 1$.

*Solution.*

(a) Here $z$ is missing. In each horizontal plane $z = k$ the trace is

$$x^2 + y^2 = 1, \qquad z = k,$$

a circle of radius $1$ centred on the $z$-axis. The same circle at every height stacks up into a **circular cylinder** whose axis is the $z$-axis; the rulings are vertical lines.

(b) Now $x$ is missing, so the rulings are parallel to the $x$-axis. Start with the circle $y^2 + z^2 = 1$, $x = 0$, in the $yz$-plane and slide it along the $x$-axis: the result is a circular cylinder of radius $1$ whose axis is the $x$-axis.

> **Figure 2 — $x^2 + y^2 = 1$.** A vertical circular cylinder of radius 1 around the $z$-axis, drawn for $-2 \le z \le 2$; its rulings are vertical lines.

```plot
{ "type": "3d", "title": "Figure 2 — x² + y² = 1", "width": 420, "height": 380,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-2, 2]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [-2, 2], "grid": 24, "color": "#5b8fd1"}],
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "0", "t": [0, 6.2832], "color": "#b04a2f"}] }
```

> **Figure 3 — $y^2 + z^2 = 1$.** The same cylinder lying on its side: radius 1, axis along the $x$-axis, drawn for $-2 \le x \le 2$; rulings parallel to the $x$-axis.

```plot
{ "type": "3d", "title": "Figure 3 — y² + z² = 1", "width": 420, "height": 380,
  "box": {"x": [-2, 2], "y": [-1.5, 1.5], "z": [-1.5, 1.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v", "y": "cos(u)", "z": "sin(u)", "u": [0, 6.2832], "v": [-2, 2], "grid": 24, "color": "#5b8fd1"}],
  "curves3d": [{"x": "0", "y": "cos(t)", "z": "sin(t)", "t": [0, 6.2832], "color": "#b04a2f"}] }
```

> **Note (an equation names a different object in $\mathbb R^3$).** In space, $x^2 + y^2 = 1$ is a *cylinder*, not a circle. The circle is its trace in the $xy$-plane, and describing that circle takes *two* equations: $x^2 + y^2 = 1$, $z = 0$.

This is the single most common slip early in Chapter 12. One equation in three variables usually cuts out a surface (two degrees of freedom left); a curve needs two equations, or a parametrisation. Keep asking "which space am I in?" before you name an object.

---

## Quadric surfaces

> **Definition (quadric surface).** A **quadric surface** is the graph of a second-degree equation in $x$, $y$, $z$. The most general such equation is
> $$Ax^2 + By^2 + Cz^2 + Dxy + Eyz + Fxz + Gx + Hy + Iz + J = 0,$$
> where $A, B, C, \dots, J$ are constants.

Each letter is just a real coefficient: $A, B, C$ multiply the squares, $D, E, F$ the mixed products, $G, H, I$ the linear terms, and $J$ is the constant term. By a **translation** (which removes most linear terms, by completing squares) and a **rotation** of axes (which removes the cross terms $xy$, $yz$, $xz$), every such equation can be brought into one of two standard forms:

$$Ax^2 + By^2 + Cz^2 + J = 0 \qquad\text{or}\qquad Ax^2 + By^2 + Iz = 0.$$

Quadric surfaces are the three-dimensional counterparts of the conic sections. In the plane, second-degree equations give ellipses, parabolas and hyperbolas; in space, every trace of a quadric is a conic, and the surface is classified by which conics appear in which directions. (The rotation step is linear algebra: diagonalising the symmetric matrix of the quadratic part. Stewart sticks to equations with no cross terms, which is all you need here.)

### Example 3 — An ellipsoid

Use traces to sketch the quadric surface
$$x^2 + \frac{y^2}{9} + \frac{z^2}{4} = 1.$$

*Solution.* Start with the trace in the $xy$-plane: put $z = 0$ to get $x^2 + y^2/9 = 1$, an ellipse with semi-axes $1$ (along $x$) and $3$ (along $y$).

More generally, in the horizontal plane $z = k$,

$$x^2 + \frac{y^2}{9} = 1 - \frac{k^2}{4}, \qquad z = k.$$

The right side is positive exactly when $k^2 < 4$, that is $-2 < k < 2$, and then the trace is an ellipse (shrinking as $|k|$ grows). At $k = \pm 2$ the right side is $0$ and the trace collapses to a single point $(0, 0, \pm 2)$; for $|k| > 2$ the right side is negative and there is no trace at all, so the surface lives between $z = -2$ and $z = 2$.

The vertical traces behave the same way:

$$\frac{y^2}{9} + \frac{z^2}{4} = 1 - k^2, \quad x = k \qquad (\text{ellipses if } -1 < k < 1),$$

$$x^2 + \frac{z^2}{4} = 1 - \frac{k^2}{9}, \quad y = k \qquad (\text{ellipses if } -3 < k < 3).$$

Every trace is an ellipse, so the surface is called an **ellipsoid**. It meets the axes at $(\pm 1, 0, 0)$, $(0, \pm 3, 0)$, $(0, 0, \pm 2)$. Because only even powers of $x$, $y$, $z$ appear, replacing $x$ by $-x$ (or $y$ by $-y$, or $z$ by $-z$) leaves the equation unchanged, so the ellipsoid is symmetric about each coordinate plane.

> **Figure 4 — The ellipsoid $x^2 + \dfrac{y^2}{9} + \dfrac{z^2}{4} = 1$.** An egg elongated along the $y$-axis, with intercepts $(1, 0, 0)$, $(0, 3, 0)$ and $(0, 0, 2)$ marked; a few elliptical traces are drawn on the surface.

```plot
{ "type": "3d", "title": "Figure 4 — x² + y²/9 + z²/4 = 1", "width": 480, "height": 380, "aspect": "equal",
  "box": {"x": [-1.5, 1.5], "y": [-3.5, 3.5], "z": [-2.5, 2.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "sin(v)*cos(u)", "y": "3*sin(v)*sin(u)", "z": "2*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 24, "color": "#5b8fd1"}],
  "curves3d": [{"x": "cos(t)", "y": "3*sin(t)", "z": "0", "t": [0, 6.2832], "color": "#b04a2f"},
               {"x": "0", "y": "3*cos(t)", "z": "2*sin(t)", "t": [0, 6.2832], "color": "#b04a2f"}],
  "points3d": [{"at": [1, 0, 0], "label": "(1, 0, 0)"}, {"at": [0, 3, 0], "label": "(0, 3, 0)"}, {"at": [0, 0, 2], "label": "(0, 0, 2)"}] }
```

A useful way to see any ellipsoid: it is the unit sphere stretched by factors $a$, $b$, $c$ along the axes. In probability this is the shape of the level sets of a multivariate normal density with independent coordinates; the "confidence ellipsoids" of statistics are exactly these surfaces.

### Example 4 — An elliptic paraboloid

Use traces to sketch $z = 4x^2 + y^2$.

*Solution.* Slice with the $yz$-plane, $x = 0$: the trace is $z = y^2$, an upward parabola. Any parallel plane $x = k$ gives

$$z = y^2 + 4k^2, \qquad x = k,$$

the same parabola lifted by $4k^2$. Likewise $y = k$ gives $z = 4x^2 + k^2$, again an upward parabola. The horizontal planes $z = k$ give

$$4x^2 + y^2 = k,$$

which for $k > 0$ is an ellipse (semi-axes $\sqrt k/2$ along $x$, $\sqrt k$ along $y$), for $k = 0$ the single point at the origin, and for $k < 0$ nothing. So the surface is a bowl sitting on the origin, with elliptical horizontal slices that widen as you go up and parabolic vertical slices. Because of those two kinds of traces it is called an **elliptic paraboloid**.

> **Figure 5 — The surface $z = 4x^2 + y^2$ is an elliptic paraboloid.** A bowl with vertex at the origin opening upward along the $z$-axis, narrower in the $x$-direction than in the $y$-direction; horizontal traces are ellipses and vertical traces are parabolas.

```plot
{ "type": "3d", "title": "Figure 5 — z = 4x² + y²", "width": 460, "height": 380,
  "box": {"x": [-1, 1], "y": [-2, 2], "z": [0, 4]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "0.5*v*cos(u)", "y": "v*sin(u)", "z": "v*v", "u": [0, 6.2832], "v": [0, 2], "grid": 24, "color": "#5b8fd1"}],
  "curves3d": [{"x": "0.5*cos(t)", "y": "sin(t)", "z": "1", "t": [0, 6.2832], "color": "#b04a2f"},
               {"x": "0", "y": "t", "z": "t*t", "t": [-2, 2], "color": "#b04a2f"}] }
```

In optimisation you will meet this surface constantly: it is the graph of a positive-definite quadratic form, the prototype of a function with a single minimum (Section 14.7). Least-squares error, as a function of the parameters, has exactly this bowl shape.

### Example 5 — A hyperbolic paraboloid

Sketch the surface $z = y^2 - x^2$.

*Solution.* Take the three families of traces in turn.

- In the planes $x = k$: $z = y^2 - k^2$. These are parabolas **opening upward**, each lowered by $k^2$.
- In the planes $y = k$: $z = -x^2 + k^2$. These are parabolas **opening downward**, each raised by $k^2$.
- In the planes $z = k$: $y^2 - x^2 = k$. For $k > 0$ these are hyperbolas opening along the $y$-direction; for $k < 0$ they open along the $x$-direction; for $k = 0$ the trace is the pair of lines $y = \pm x$.

Figure 6 draws each family flat, and Figure 7 places each family in its own plane in space.

> **Figure 6 — Vertical traces are parabolas; horizontal traces are hyperbolas.** Three flat panels, each curve labelled by its value of $k$. Left: in the $yz$-plane, the traces in $x = k$, the parabolas $z = y^2 - k^2$ for $k = 0, \pm1, \pm2$ (vertices at $z = 0, -1, -4$). Middle: in the $xz$-plane, the traces in $y = k$, the parabolas $z = -x^2 + k^2$ for $k = 0, \pm1, \pm2$ (vertices at $z = 0, 1, 4$). Right: in the $xy$-plane, the traces in $z = k$, the hyperbolas $y^2 - x^2 = k$ for $k = 1$ (opening up and down), $k = -1$ (opening left and right), and $k = 0$ (the crossing lines $y = \pm x$).

```plot
{ "title": "Figure 6 (left) — traces in x = k: z = y² − k²", "width": 320, "height": 280, "xRange": [-3, 3], "yRange": [-5, 5],
  "xLabel": "y", "yLabel": "z",
  "curves": [{"fn": "x*x", "label": "k = 0"}, {"fn": "x*x - 1", "color": "#b04a2f", "label": "k = ±1"}, {"fn": "x*x - 4", "color": "#2f8f4a", "label": "k = ±2"}],
  "annotations": [{"x": 0.3, "y": 0.4, "text": "0"}, {"x": 0.3, "y": -0.6, "text": "±1"}, {"x": 0.3, "y": -3.6, "text": "±2"}] }
```

```plot
{ "title": "Figure 6 (middle) — traces in y = k: z = −x² + k²", "width": 320, "height": 280, "xRange": [-3, 3], "yRange": [-5, 5],
  "xLabel": "x", "yLabel": "z",
  "curves": [{"fn": "-x*x", "label": "k = 0"}, {"fn": "1 - x*x", "color": "#b04a2f", "label": "k = ±1"}, {"fn": "4 - x*x", "color": "#2f8f4a", "label": "k = ±2"}],
  "annotations": [{"x": 0.3, "y": -0.6, "text": "0"}, {"x": 0.3, "y": 1.4, "text": "±1"}, {"x": 0.3, "y": 4.4, "text": "±2"}] }
```

```plot
{ "title": "Figure 6 (right) — traces in z = k: y² − x² = k", "width": 320, "height": 300, "xRange": [-2.5, 2.5], "yRange": [-2.5, 2.5],
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "sinh(t)", "y": "cosh(t)"}, "t": [-1.6, 1.6], "color": "#1f6fb2"},
    {"param": {"x": "sinh(t)", "y": "-cosh(t)"}, "t": [-1.6, 1.6], "color": "#1f6fb2"},
    {"param": {"x": "cosh(t)", "y": "sinh(t)"}, "t": [-1.6, 1.6], "color": "#b04a2f"},
    {"param": {"x": "-cosh(t)", "y": "sinh(t)"}, "t": [-1.6, 1.6], "color": "#b04a2f"},
    {"fn": "x", "color": "#2f8f4a"}, {"fn": "-x", "color": "#2f8f4a"}],
  "annotations": [{"x": 0.15, "y": 1.25, "text": "1"}, {"x": 0.15, "y": -0.85, "text": "1"}, {"x": 1.1, "y": 0.2, "text": "−1"}, {"x": -1.6, "y": 0.2, "text": "−1"}, {"x": 1.8, "y": 2.2, "text": "0"}] }
```

> **Figure 7 — Traces moved to their correct planes.** The same three families drawn in space. Left: upward parabolas in the planes $x = -1, 0, 1$. Middle: downward parabolas in the planes $y = -1, 0, 1$. Right: the hyperbolas $y^2 - x^2 = k$ lifted to heights $z = 1$, $0$ (the crossing lines) and $-1$.

```plot
{ "type": "3d", "title": "Figure 7 (left) — traces in x = k", "width": 320, "height": 300,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-2, 2.5]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [{"x": "-1", "y": "t", "z": "t*t - 1", "t": [-1.5, 1.5], "color": "#b04a2f"},
               {"x": "0", "y": "t", "z": "t*t", "t": [-1.5, 1.5], "color": "#1f6fb2"},
               {"x": "1", "y": "t", "z": "t*t - 1", "t": [-1.5, 1.5], "color": "#b04a2f"}] }
```

```plot
{ "type": "3d", "title": "Figure 7 (middle) — traces in y = k", "width": 320, "height": 300,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-2, 2.5]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [{"x": "t", "y": "-1", "z": "1 - t*t", "t": [-1.5, 1.5], "color": "#b04a2f"},
               {"x": "t", "y": "0", "z": "-t*t", "t": [-1.5, 1.5], "color": "#1f6fb2"},
               {"x": "t", "y": "1", "z": "1 - t*t", "t": [-1.5, 1.5], "color": "#b04a2f"}] }
```

```plot
{ "type": "3d", "title": "Figure 7 (right) — traces in z = k", "width": 320, "height": 300,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-1.5, 1.5]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [{"x": "sinh(t)", "y": "cosh(t)", "z": "1", "t": [-0.9, 0.9], "color": "#1f6fb2"},
               {"x": "sinh(t)", "y": "-cosh(t)", "z": "1", "t": [-0.9, 0.9], "color": "#1f6fb2"},
               {"x": "t", "y": "t", "z": "0", "t": [-1.5, 1.5], "color": "#2f8f4a"},
               {"x": "t", "y": "-t", "z": "0", "t": [-1.5, 1.5], "color": "#2f8f4a"},
               {"x": "cosh(t)", "y": "sinh(t)", "z": "-1", "t": [-0.9, 0.9], "color": "#b04a2f"},
               {"x": "-cosh(t)", "y": "sinh(t)", "z": "-1", "t": [-0.9, 0.9], "color": "#b04a2f"}] }
```

Fitting the traces together gives Figure 8. The surface is a **hyperbolic paraboloid**. Near the origin it looks like a saddle: walking along the $y$-axis the origin is the bottom of a valley, walking along the $x$-axis it is the top of a ridge. That mixed behaviour is the defining feature of a **saddle point**, studied in Section 14.7.

> **Figure 8 — The surface $z = y^2 - x^2$ is a hyperbolic paraboloid.** A saddle over the square $-1.5 \le x, y \le 1.5$: rising in the $\pm y$ directions, falling in the $\pm x$ directions, flat at the origin.

```plot
{ "type": "3d", "title": "Figure 8 — z = y² − x²", "width": 480, "height": 380,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-2.25, 2.25]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "y*y - x*x", "x": [-1.5, 1.5], "y": [-1.5, 1.5], "grid": 22, "color": "#5b8fd1"}] }
```

Finance note: the payoff surface of a spread position, or the second-order (gamma) approximation of a portfolio that is long one risk factor and short another, has this saddle shape locally. A saddle means "no extremum": profitable in some directions, losing in others.

### Example 6 — A hyperboloid of one sheet

Sketch the surface
$$\frac{x^2}{4} + y^2 - \frac{z^2}{4} = 1.$$

*Solution.* In a horizontal plane $z = k$ the trace is

$$\frac{x^2}{4} + y^2 = 1 + \frac{k^2}{4}, \qquad z = k.$$

The right side is at least $1$ for every $k$, so every horizontal trace is an ellipse: smallest at $k = 0$ (semi-axes $2$ and $1$) and growing as $|k|$ increases. There is no height at which the surface disappears, and no gap: the surface is one connected piece.

The traces in the two vertical coordinate planes are hyperbolas:

$$\frac{x^2}{4} - \frac{z^2}{4} = 1, \quad y = 0 \qquad\text{and}\qquad y^2 - \frac{z^2}{4} = 1, \quad x = 0.$$

A surface with elliptical horizontal slices that narrow to a waist and then flare out along hyperbolas is a **hyperboloid of one sheet**.

> **Figure 9 — The hyperboloid of one sheet $\dfrac{x^2}{4} + y^2 - \dfrac{z^2}{4} = 1$.** An hourglass-like tube around the $z$-axis with an elliptical waist in the $xy$-plane passing through $(2, 0, 0)$ and $(0, 1, 0)$, flaring outward above and below.

```plot
{ "type": "3d", "title": "Figure 9 — x²/4 + y² − z²/4 = 1", "width": 480, "height": 400,
  "box": {"x": [-4, 4], "y": [-3, 3], "z": [-3, 3]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "2*cosh(v)*cos(u)", "y": "cosh(v)*sin(u)", "z": "2*sinh(v)", "u": [0, 6.2832], "v": [-1.1, 1.1], "grid": 24, "color": "#5b8fd1"}],
  "curves3d": [{"x": "2*cos(t)", "y": "sin(t)", "z": "0", "t": [0, 6.2832], "color": "#b04a2f"}],
  "points3d": [{"at": [2, 0, 0], "label": "(2, 0, 0)"}, {"at": [0, 1, 0], "label": "(0, 1, 0)"}] }
```

### How computers draw surfaces

Graphing software uses the same idea: most 3D plotters draw the traces in $x = k$ and $y = k$ for equally spaced values of $k$ (the "wire mesh" you see on every computer surface, including the plots in these notes) and then use hidden-line removal to erase the parts behind the front of the surface. When a plot looks confusing, change the viewpoint or the domain; the traces themselves are what carry the information.

---

*End of Unit 1 of Section 12.6. Unit 2 collects the six standard quadrics in Table 1, classifies quadrics that are shifted or turned onto other axes (Examples 7–8), and looks at where quadrics appear in engineering.*
