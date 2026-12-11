# Section 16.6 — Parametric Surfaces, Surfaces of Revolution, Tangent Planes

*Covers pp. 1070–1075 of the book (PDF pp. 1098–1103). This unit builds the language of parametric surfaces: what a vector function of two parameters is, how to read its grid curves, how to parametrize planes, spheres, cylinders, graphs, cones and surfaces of revolution, and how to get a tangent plane from the two partial derivatives. Examples 1–9.*

---

## Why we need a new description of surfaces

Up to now every surface you have met came in one of a few special packages: a cylinder, a quadric surface, a graph $z = f(x, y)$, or a level surface $F(x, y, z) = k$. Each package is convenient for some shapes and hopeless for others. A torus is not the graph of a function; a spiral tube is not a level surface of anything you could write down comfortably.

The fix is the same one that worked for curves in Chapter 13. There, a space curve was traced by the tip of a position vector $\mathbf r(t)$ as a *single* parameter $t$ ran through an interval. A surface is two-dimensional, so we let the position vector depend on *two* parameters. This section sets up that idea and then uses it to define surface area. It is also the indispensable groundwork for Sections 16.7–16.9: every surface integral, every flux computation, and both Stokes' Theorem and the Divergence Theorem begin with "parametrize the surface".

---

## Parametric surfaces

Suppose

> **Equation (1) — Vector function of two parameters.**
> $$\mathbf r(u, v) = x(u, v)\,\mathbf i + y(u, v)\,\mathbf j + z(u, v)\,\mathbf k$$
> Here $u$ and $v$ are the two **parameters**; they range over a region $D$ of the $uv$-plane called the **parameter domain**. The scalar functions $x(u,v)$, $y(u,v)$, $z(u,v)$ are the **component functions** of $\mathbf r$, each a function of two variables with domain $D$, and $\mathbf i, \mathbf j, \mathbf k$ are the standard unit vectors along the coordinate axes.

The set of all points $(x, y, z)$ in $\mathbb R^3$ with

> **Equations (2) — Parametric equations of S.**
> $$x = x(u, v) \qquad y = y(u, v) \qquad z = z(u, v)$$
> as $(u, v)$ varies throughout $D$, is called a **parametric surface** $S$, and Equations 2 are its **parametric equations**.

Read it as a machine: feed in a pair $(u, v)$ from $D$, get out one point of space. Feeding in every pair of $D$ produces all of $S$. Geometrically, $S$ is swept out by the tip of the position vector $\mathbf r(u, v)$ as the point $(u, v)$ wanders over $D$. The map $\mathbf r$ takes a flat region and bends, stretches and folds it into space; the region $D$ is the "pattern", the surface $S$ is the "garment".

> **Figure 1 — A parametric surface.** Left: the $uv$-plane with a region $D$ and a marked point $(u, v)$ inside it. Right: an $xyz$-coordinate system with a curved sheet $S$; an arrow labelled $\mathbf r$ carries the point of $D$ to the point of $S$, and the position vector $\mathbf r(u, v)$ is drawn from the origin to that point.

```plot
{ "title": "Figure 1 (left) — the parameter domain D in the uv-plane", "width": 360, "height": 280,
  "xRange": [0, 4], "yRange": [0, 3.2], "xLabel": "u", "yLabel": "v",
  "fills": [{"polygon": [[0.6,0.8],[1.4,0.4],[2.6,0.5],[3.4,1.2],[3.3,2.2],[2.4,2.8],[1.2,2.6],[0.5,1.8]], "opacity": 0.25}],
  "points": [{"x": 2.1, "y": 1.6, "label": "(u, v)"}],
  "annotations": [{"x": 1.0, "y": 2.0, "text": "D"}] }
```

```plot
{ "type": "3d", "title": "Figure 1 (right) — the surface S traced by r(u, v)", "width": 460, "height": 360,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]},
  "paramSurfaces": [{"x": "0.6 + 0.6*u", "y": "0.5 + 0.7*v", "z": "1.8 + 0.4*sin(1.5*u)*cos(1.2*v)", "u": [0, 3.5], "v": [0, 3], "grid": 18}],
  "vectors3d": [{"from": [0, 0, 0], "to": [1.86, 1.62, 1.95], "label": "r(u, v)"}],
  "points3d": [{"at": [1.86, 1.62, 1.95], "label": ""}] }
```

### Example 1 — Identifying a parametric surface

Identify and sketch the surface with vector equation $\mathbf r(u, v) = 2\cos u\,\mathbf i + v\,\mathbf j + 2\sin u\,\mathbf k$.

*Solution.* Write out the parametric equations:
$$x = 2\cos u \qquad y = v \qquad z = 2\sin u$$
The trick for identifying a surface is to *eliminate the parameters*: find a relation among $x, y, z$ that does not mention $u$ or $v$. Here $x$ and $z$ involve only $u$, and they are a cosine–sine pair, so square and add:
$$x^2 + z^2 = 4\cos^2 u + 4\sin^2 u = 4$$
So every point of the surface satisfies $x^2 + z^2 = 4$. Fix $y$ (that is, fix $v$) and you are looking at a cross-section parallel to the $xz$-plane; the relation says that cross-section is a circle of radius 2 centred on the $y$-axis. Since $y = v$ and $v$ is unrestricted, $y$ takes every real value. The surface is therefore the **circular cylinder of radius 2 whose axis is the $y$-axis**.

Notice what each parameter *means*: $u$ is the angle around the axis (measured in the $xz$-plane), and $v$ is the distance along the axis.

> **Figure 2 — The cylinder of Example 1.** A circular cylinder of radius 2 lying along the $y$-axis; the points $(0, 0, 2)$ (top) and $(2, 0, 0)$ (on the $x$-axis) are marked.

```plot
{ "type": "3d", "title": "Figure 2 — r(u, v) = ⟨2 cos u, v, 2 sin u⟩", "width": 460, "height": 360,
  "box": {"x": [-2.5, 2.5], "y": [-3, 3], "z": [-2.5, 2.5]},
  "paramSurfaces": [{"x": "2*cos(u)", "y": "v", "z": "2*sin(u)", "u": [0, 6.2832], "v": [-3, 3], "grid": 24}],
  "points3d": [{"at": [0, 0, 2], "label": "(0, 0, 2)"}, {"at": [2, 0, 0], "label": "(2, 0, 0)"}] }
```

Because we put no restriction on $u$ or $v$, we got the whole cylinder. Restricting the parameter domain cuts out a piece. For instance, with
$$0 \le u \le \pi/2, \qquad 0 \le v \le 3$$
we get $x \ge 0$ and $z \ge 0$ (the angle stays in the first quarter-turn) and $0 \le y \le 3$: a **quarter-cylinder of length 3**.

> **Figure 3 — A quarter-cylinder.** The part of the cylinder $x^2 + z^2 = 4$ with $x \ge 0$, $z \ge 0$ and $0 \le y \le 3$; the corner point $(0, 3, 2)$ is marked.

```plot
{ "type": "3d", "title": "Figure 3 — 0 ≤ u ≤ π/2, 0 ≤ v ≤ 3", "width": 440, "height": 340,
  "box": {"x": [0, 2.5], "y": [0, 3.5], "z": [0, 2.5]},
  "paramSurfaces": [{"x": "2*cos(u)", "y": "v", "z": "2*sin(u)", "u": [0, 1.5708], "v": [0, 3], "grid": 16}],
  "points3d": [{"at": [0, 3, 2], "label": "(0, 3, 2)"}] }
```

The lesson: **the parameter domain is part of the description.** The same formula with different domains describes different surfaces, exactly as $\mathbf r(t) = \langle \cos t, \sin t\rangle$ is a whole circle on $[0, 2\pi]$ and a quarter-circle on $[0, \pi/2]$.

### Grid curves

Every parametric surface carries two built-in families of curves.

- Hold $u$ fixed at $u = u_0$. Then $\mathbf r(u_0, v)$ depends only on $v$: it is an ordinary vector function of one variable and traces a curve $C_1$ on $S$. In the $uv$-plane this curve is the image of the *vertical* line $u = u_0$.
- Hold $v$ fixed at $v = v_0$. Then $\mathbf r(u, v_0)$ traces a curve $C_2$ on $S$, the image of the *horizontal* line $v = v_0$.

These are the **grid curves** of $S$. In Example 1, the curves with $u$ constant are straight lines parallel to the $y$-axis (rulings of the cylinder), and those with $v$ constant are circles. When software draws a parametric surface, the mesh you see *is* the grid curves: the computer draws the images of the lines of a rectangular grid in $D$. Every 3D plot in these notes is drawn that way.

> **Figure 4 — Grid curves.** Left: the $uv$-plane with region $D$, the vertical line $u = u_0$ and the horizontal line $v = v_0$ crossing at $(u_0, v_0)$. Right: the surface $S$, with the image curves $C_1$ (from $u = u_0$) and $C_2$ (from $v = v_0$) crossing at one point.

```plot
{ "title": "Figure 4 (left) — the lines u = u₀ and v = v₀ in D", "width": 360, "height": 280,
  "xRange": [0, 3.5], "yRange": [0, 3.2], "xLabel": "u", "yLabel": "v",
  "fills": [{"polygon": [[0,0],[3,0],[3,3],[0,3]], "opacity": 0.18}],
  "lines": [{"type": "vertical", "x": 1.5, "color": "#b04a2f"}, {"type": "horizontal", "y": 1.2, "color": "#1f6fb2"}],
  "points": [{"x": 1.5, "y": 1.2, "label": "(u₀, v₀)"}],
  "annotations": [{"x": 1.6, "y": 2.8, "text": "u = u₀", "color": "#b04a2f"}, {"x": 2.6, "y": 1.35, "text": "v = v₀", "color": "#1f6fb2"}] }
```

```plot
{ "type": "3d", "title": "Figure 4 (right) — grid curves C₁ (u = u₀) and C₂ (v = v₀)", "width": 460, "height": 360,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]},
  "paramSurfaces": [{"x": "u", "y": "v", "z": "2 + 0.5*sin(u)*cos(v)", "u": [0, 3], "v": [0, 3], "grid": 14}],
  "curves3d": [{"x": "1.5", "y": "t", "z": "2 + 0.5*sin(1.5)*cos(t)", "t": [0, 3], "color": "#b04a2f"},
               {"x": "t", "y": "1.2", "z": "2 + 0.5*sin(t)*cos(1.2)", "t": [0, 3], "color": "#1f6fb2"}],
  "points3d": [{"at": [1.5, 2.9, 1.51], "label": "C₁"}, {"at": [2.9, 1.2, 2.04], "label": "C₂"}] }
```

### Example 2 — Graphing a surface and reading its grid curves

Use a computer to graph the surface
$$\mathbf r(u, v) = \langle (2 + \sin v)\cos u,\ (2 + \sin v)\sin u,\ u + \cos v\rangle$$
Which grid curves have $u$ constant? Which have $v$ constant?

*Solution.* Take the parameter domain $0 \le u \le 4\pi$, $0 \le v \le 2\pi$. The picture (Figure 5) looks like a **spiral tube**. To decide which family is which, write the parametric equations
$$x = (2 + \sin v)\cos u \qquad y = (2 + \sin v)\sin u \qquad z = u + \cos v$$

- **$v$ constant.** Then $\sin v$ and $\cos v$ are just numbers. Writing $R = 2 + \sin v$ and $c = \cos v$, the equations become $x = R\cos u$, $y = R\sin u$, $z = u + c$: a helix of radius $R$ climbing one unit of height per radian (compare the helix of Example 4 in Section 13.1). So the curves with $v$ constant are the **spirals** running along the tube.
- **$u$ constant.** Then the remaining family must be the small loops that look like circles around the tube. Check: with $u = u_0$ fixed, $z = u_0 + \cos v$ runs between $u_0 - 1$ and $u_0 + 1$ while $(x, y)$ moves back and forth along the ray at angle $u_0$ with distance $2 + \sin v$ from the $z$-axis, between 1 and 3. That is a circle of radius 1 in a vertical half-plane: a **cross-section of the tube**.

So: $u$ = how far you have gone along the spiral; $v$ = the angle around the tube's cross-section.

> **Figure 5 — The spiral tube of Example 2.** A tube of circular cross-section (radius 1) winding twice around the $z$-axis at distance 2 while climbing; the loops around the tube are the grid curves with $u$ constant, the long spirals are those with $v$ constant.

```plot
{ "type": "3d", "title": "Figure 5 — r(u, v) = ⟨(2 + sin v) cos u, (2 + sin v) sin u, u + cos v⟩", "width": 480, "height": 400,
  "box": {"x": [-3.2, 3.2], "y": [-3.2, 3.2], "z": [-1.2, 13.8]}, "aspect": "equal",
  "paramSurfaces": [{"x": "(2 + sin(v))*cos(u)", "y": "(2 + sin(v))*sin(u)", "z": "u + cos(v)", "u": [0, 12.566], "v": [0, 6.2832], "grid": 40}] }
```

Examples 1 and 2 went from formula to picture. The rest of the section, and much of the chapter, needs the reverse skill: **given a surface, find a vector function for it.** That is harder, and it is the skill you will use over and over in surface integrals.

### Example 3 — Parametrizing a plane

Find a vector function for the plane through the point $P_0$ with position vector $\mathbf r_0$ that contains two nonparallel vectors $\mathbf a$ and $\mathbf b$.

*Solution.* Take any point $P$ of the plane. Since $\mathbf a$ and $\mathbf b$ are nonparallel and both lie in the plane, they span it: you can walk from $P_0$ to $P$ by going some multiple of $\mathbf a$ and then some multiple of $\mathbf b$ (Figure 6 shows the Parallelogram Law at work when both multiples are positive; see also Exercise 40 of Section 12.2). So there are scalars $u$ and $v$ with
$$\overrightarrow{P_0P} = u\mathbf a + v\mathbf b$$
If $\mathbf r$ is the position vector of $P$, then
$$\mathbf r = \overrightarrow{OP_0} + \overrightarrow{P_0P} = \mathbf r_0 + u\mathbf a + v\mathbf b$$
and so the plane has vector equation
$$\mathbf r(u, v) = \mathbf r_0 + u\mathbf a + v\mathbf b, \qquad u, v \in \mathbb R$$
where $\mathbf r_0$ is the position vector of the base point, $\mathbf a$ and $\mathbf b$ are the two direction vectors, and $u, v$ say how far to go along each.

In components, with $\mathbf r = \langle x, y, z\rangle$, $\mathbf r_0 = \langle x_0, y_0, z_0\rangle$, $\mathbf a = \langle a_1, a_2, a_3\rangle$ and $\mathbf b = \langle b_1, b_2, b_3\rangle$, the parametric equations of the plane through $(x_0, y_0, z_0)$ are
$$x = x_0 + ua_1 + vb_1 \qquad y = y_0 + ua_2 + vb_2 \qquad z = z_0 + ua_3 + vb_3$$

This is the two-parameter version of the line $\mathbf r(t) = \mathbf r_0 + t\mathbf v$. If you instead know a normal vector $\mathbf n$, any two nonparallel vectors perpendicular to $\mathbf n$ will serve as $\mathbf a$ and $\mathbf b$.

> **Figure 6 — Reaching P from P₀.** In the plane: the base point $P_0$, the vectors $\mathbf a$ and $\mathbf b$ drawn from $P_0$, the stretched vectors $u\mathbf a$ and $v\mathbf b$, and the point $P$ at the far corner of the parallelogram they span.

```plot
{ "title": "Figure 6 — P₀P = ua + vb (Parallelogram Law)", "width": 460, "height": 320,
  "xRange": [-0.5, 4.5], "yRange": [-0.5, 3.2],
  "fills": [{"polygon": [[0,0],[3,0.75],[3.78,2.7],[0.78,1.95]], "opacity": 0.12}],
  "arrows": [{"from": [0,0], "to": [2,0.5], "color": "#1f6fb2", "label": "a"},
             {"from": [0,0], "to": [0.6,1.5], "color": "#1f6fb2", "label": "b"},
             {"from": [0,0], "to": [3,0.75], "color": "#b04a2f", "label": "ua"},
             {"from": [3,0.75], "to": [3.78,2.7], "color": "#b04a2f", "label": "vb"},
             {"from": [0,0], "to": [0.78,1.95], "color": "#888", "label": "vb"}],
  "points": [{"x": 0, "y": 0, "label": "P₀"}, {"x": 3.78, "y": 2.7, "label": "P"}] }
```

### Example 4 — Parametrizing a sphere

Find a parametric representation of the sphere $x^2 + y^2 + z^2 = a^2$.

*Solution.* Pick coordinates in which the sphere is simple. In spherical coordinates (Section 15.8) it is just $\rho = a$, where $\rho$ is distance from the origin. So use the two spherical *angles* as parameters: $\phi$, the angle down from the positive $z$-axis, and $\theta$, the usual polar angle around the $z$-axis. Setting $\rho = a$ in the conversion formulas (Equations 15.8.1) gives
$$x = a\sin\phi\cos\theta \qquad y = a\sin\phi\sin\theta \qquad z = a\cos\phi$$
and the vector equation
$$\mathbf r(\phi, \theta) = a\sin\phi\cos\theta\,\mathbf i + a\sin\phi\sin\theta\,\mathbf j + a\cos\phi\,\mathbf k$$
Here $a$ is the radius, $\phi \in [0, \pi]$ runs from the north pole to the south pole, and $\theta \in [0, 2\pi]$ goes once around. The parameter domain is the rectangle $D = [0, \pi] \times [0, 2\pi]$.

The grid curves are the familiar geography of a globe:

- **$\phi$ constant**: circles of constant **latitude** (with $\phi = \pi/2$ the equator);
- **$\theta$ constant**: the **meridians**, semicircles joining the north and south poles.

This parametrization is worth memorizing; it reappears in Example 10 and in flux problems throughout the chapter.

> **Note (computer graphics).** Parametric surfaces are how computers draw shapes well. If you graph $x^2 + y^2 + z^2 = 1$ by solving for $z$ and plotting the two hemispheres $z = \pm\sqrt{1 - x^2 - y^2}$ over a rectangular grid, parts near the equator go missing: the grid squares straddling the circle $x^2 + y^2 = 1$ are discarded because the square root is undefined at some of their corners (Figure 7). Using the parametrization of Example 4 instead gives a clean sphere (Figure 8), because the mesh now follows latitudes and meridians rather than a grid in the $xy$-plane.

> **Figure 7 — Sphere graphed as two functions.** The upper and lower hemispheres $z = \pm\sqrt{1 - x^2 - y^2}$ drawn over a square $xy$-grid; a ragged band around the equator is missing.

```plot
{ "type": "3d", "title": "Figure 7 — z = ±√(1 − x² − y²) on a rectangular grid", "width": 420, "height": 360,
  "box": {"x": [-1, 1], "y": [-1, 1], "z": [-1, 1]},
  "surfaces": [{"fn": "sqrt(1 - x*x - y*y)", "x": [-1, 1], "y": [-1, 1], "grid": 16},
               {"fn": "-sqrt(1 - x*x - y*y)", "x": [-1, 1], "y": [-1, 1], "grid": 16}] }
```

> **Figure 8 — Sphere graphed parametrically.** The same unit sphere drawn from $\mathbf r(\phi, \theta)$ of Example 4: complete, with a mesh of latitudes and meridians.

```plot
{ "type": "3d", "title": "Figure 8 — r(φ, θ) = ⟨sin φ cos θ, sin φ sin θ, cos φ⟩", "width": 420, "height": 360,
  "box": {"x": [-1, 1], "y": [-1, 1], "z": [-1, 1]},
  "paramSurfaces": [{"x": "sin(v)*cos(u)", "y": "sin(v)*sin(u)", "z": "cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 24}] }
```

### Example 5 — Parametrizing a cylinder

Find a parametric representation for the cylinder $x^2 + y^2 = 4$, $0 \le z \le 1$.

*Solution.* Same strategy: in cylindrical coordinates the cylinder is simply $r = 2$, where $r$ is distance from the $z$-axis. Use the remaining cylindrical coordinates $\theta$ and $z$ as parameters:
$$x = 2\cos\theta \qquad y = 2\sin\theta \qquad z = z$$
with $0 \le \theta \le 2\pi$ (once around the axis) and $0 \le z \le 1$ (the height range we were given).

Compare with Example 1: there the axis was the $y$-axis, so the cosine–sine pair went into $x$ and $z$. Whatever axis a cylinder has, the two coordinates *perpendicular* to it get the cosine and sine.

### Example 6 — Parametrizing a graph

Find a vector function that represents the elliptic paraboloid $z = x^2 + 2y^2$.

*Solution.* Let $x$ and $y$ themselves be the parameters. Then
$$x = x \qquad y = y \qquad z = x^2 + 2y^2$$
and
$$\mathbf r(x, y) = x\,\mathbf i + y\,\mathbf j + (x^2 + 2y^2)\,\mathbf k$$

This works for any graph: a surface $z = f(x, y)$ can always be regarded as a parametric surface with parameters $x$ and $y$ and parametric equations
$$x = x \qquad y = y \qquad z = f(x, y)$$
where $f$ is the function whose graph is the surface and $(x, y)$ ranges over its domain. Similarly $y = g(x, z)$ uses $x, z$ as parameters and $x = h(y, z)$ uses $y, z$. This is the "free" parametrization; we will exploit it for the surface-area formula (9) in the next unit.

Parametrizations are **not unique**. Just as a curve can be traced at different speeds or from different starting points, a surface can be covered in many ways. The next example shows two.

### Example 7 — Two parametrizations of a cone

Find a parametric representation for the surface $z = 2\sqrt{x^2 + y^2}$, the top half of the cone $z^2 = 4x^2 + 4y^2$.

*Solution 1.* Treat it as a graph and use $x$ and $y$ as parameters:
$$x = x \qquad y = y \qquad z = 2\sqrt{x^2 + y^2}$$
so
$$\mathbf r(x, y) = x\,\mathbf i + y\,\mathbf j + 2\sqrt{x^2 + y^2}\,\mathbf k$$

*Solution 2.* Use the polar coordinates $r$ and $\theta$ as parameters. A point on the cone has $x = r\cos\theta$, $y = r\sin\theta$, and
$$z = 2\sqrt{x^2 + y^2} = 2r$$
so
$$\mathbf r(r, \theta) = r\cos\theta\,\mathbf i + r\sin\theta\,\mathbf j + 2r\,\mathbf k, \qquad r \ge 0,\ 0 \le \theta \le 2\pi$$
where $r$ is the distance from the $z$-axis and $\theta$ the angle around it.

> **Note (choosing between parametrizations).** For some purposes the two are equally good, but Solution 2 often wins because the *domain* becomes a rectangle. If you only want the part of the cone below the plane $z = 1$, then $2r \le 1$, so you simply take $0 \le r \le \tfrac12$, $0 \le \theta \le 2\pi$. In Solution 1 the same restriction is the disk $x^2 + y^2 \le \tfrac14$, which is fine but less convenient for integration. Also note that Solution 1 involves a square root whose partial derivatives blow up at the apex, while Solution 2 is a polynomial in $r$.

A practical rule: **parametrize with the coordinate system in which the surface's equation is simplest**, and use the leftover coordinates as parameters. Spheres → spherical angles; cylinders → $\theta$ and the axial coordinate; cones and paraboloids with a vertical axis → polar $r, \theta$; general graphs → $x, y$.

```plot
{ "type": "3d", "title": "Example 7 — the cone r(r, θ) = ⟨r cos θ, r sin θ, 2r⟩, 0 ≤ r ≤ 1", "width": 420, "height": 360,
  "box": {"x": [-1, 1], "y": [-1, 1], "z": [0, 2]},
  "paramSurfaces": [{"x": "u*cos(v)", "y": "u*sin(v)", "z": "2*u", "u": [0, 1], "v": [0, 6.2832], "grid": 20}] }
```

---

## Surfaces of revolution

Surfaces of revolution have a natural parametrization, which also lets a computer graph them. Let $S$ be the surface obtained by rotating the curve $y = f(x)$, $a \le x \le b$, about the $x$-axis, where $f(x) \ge 0$. Let $\theta$ be the angle of rotation, measured from the $xy$-plane (Figure 9). A point on the original curve at horizontal position $x$ sits at height $f(x)$ above the axis; rotating it by $\theta$ moves it around a circle of radius $f(x)$ in the plane perpendicular to the $x$-axis. So a point $(x, y, z)$ on $S$ has

> **Equations (3) — Surface of revolution about the x-axis.**
> $$x = x \qquad y = f(x)\cos\theta \qquad z = f(x)\sin\theta$$
> Here $f$ is the function whose graph is rotated, $f(x)$ is the radius of the circle traced by the point at position $x$, and $\theta$ is the angle of rotation. The parameters are $x$ and $\theta$, with parameter domain $a \le x \le b$, $0 \le \theta \le 2\pi$.

The grid curves are the circles traced by individual points ($x$ constant) and the rotated copies of the original curve ($\theta$ constant).

> **Figure 9 — Rotating y = f(x) about the x-axis.** The curve $y = f(x)$ drawn in the $xy$-plane; a point of it at position $x$ has swung through the angle $\theta$ to the point $(x, y, z)$, which lies on a circle of radius $f(x)$ centred on the $x$-axis.

```plot
{ "type": "3d", "title": "Figure 9 — x = x, y = f(x) cos θ, z = f(x) sin θ", "width": 460, "height": 360,
  "box": {"x": [0, 4], "y": [-2, 2], "z": [-2, 2]},
  "paramSurfaces": [{"x": "u", "y": "(1 + 0.4*sin(1.5*u))*cos(v)", "z": "(1 + 0.4*sin(1.5*u))*sin(v)", "u": [0, 4], "v": [0, 6.2832], "grid": 20, "color": "#a9c4e6"}],
  "curves3d": [{"x": "t", "y": "1 + 0.4*sin(1.5*t)", "z": "0", "t": [0, 4], "color": "#b04a2f"},
               {"x": "2.5", "y": "(1 + 0.4*sin(3.75))*cos(t)", "z": "(1 + 0.4*sin(3.75))*sin(t)", "t": [0, 6.2832], "color": "#1f6fb2"}],
  "points3d": [{"at": [2.5, 0.4, 0.58], "label": "(x, y, z)"}],
  "vectors3d": [{"from": [2.5, 0, 0], "to": [2.5, 0.4, 0.58], "label": "f(x)"}] }
```

### Example 8 — Graphing a surface of revolution

Find parametric equations for the surface generated by rotating the curve $y = \sin x$, $0 \le x \le 2\pi$, about the $x$-axis. Use them to graph the surface.

*Solution.* By Equations 3 with $f(x) = \sin x$,
$$x = x \qquad y = \sin x\cos\theta \qquad z = \sin x\sin\theta$$
with parameter domain $0 \le x \le 2\pi$, $0 \le \theta \le 2\pi$. Graphing these gives Figure 10.

A small point worth noticing: here $f(x) = \sin x$ is negative on $(\pi, 2\pi)$, which strictly violates $f \ge 0$. It does no harm for the *picture*: a negative radius just means the point $\theta$ lands where the angle $\theta + \pi$ would put a positive radius, so the same circle is traced. It would matter for area formulas, which use $|f(x)|$.

> **Figure 10 — The surface of Example 8.** Rotating one full arch-and-trough of $y = \sin x$ about the $x$-axis gives two bulbs, pinched to points at $x = 0$, $\pi$ and $2\pi$.

```plot
{ "type": "3d", "title": "Figure 10 — y = sin x rotated about the x-axis", "width": 480, "height": 340,
  "box": {"x": [0, 6.2832], "y": [-1, 1], "z": [-1, 1]}, "aspect": "equal",
  "paramSurfaces": [{"x": "u", "y": "sin(u)*cos(v)", "z": "sin(u)*sin(v)", "u": [0, 6.2832], "v": [0, 6.2832], "grid": 30}] }
```

Equations 3 adapt to other axes by permuting roles: the coordinate along the axis is the parameter, and the two perpendicular coordinates get $f\cos\theta$ and $f\sin\theta$. Rotating $x = g(y)$ about the $y$-axis, for instance, gives $x = g(y)\cos\theta$, $y = y$, $z = g(y)\sin\theta$ (see Exercise 30).

---

## Tangent planes

Now the calculus. Let $S$ be traced by
$$\mathbf r(u, v) = x(u, v)\,\mathbf i + y(u, v)\,\mathbf j + z(u, v)\,\mathbf k$$
and let $P_0$ be the point with position vector $\mathbf r(u_0, v_0)$. Through $P_0$ pass two grid curves.

Holding $u = u_0$ gives the grid curve $C_1$: $\mathbf r(u_0, v)$, a function of $v$ alone. Its tangent vector at $P_0$ is the derivative with respect to $v$, that is, the **partial derivative of $\mathbf r$ with respect to $v$**:

> **Equation (4) — Tangent vector along C₁.**
> $$\mathbf r_v = \frac{\partial x}{\partial v}(u_0, v_0)\,\mathbf i + \frac{\partial y}{\partial v}(u_0, v_0)\,\mathbf j + \frac{\partial z}{\partial v}(u_0, v_0)\,\mathbf k$$
> Each component is the partial derivative of the corresponding component function with respect to $v$, evaluated at the parameter point $(u_0, v_0)$ of $P_0$.

> **Figure 11 — Two tangent vectors at P₀.** Left: the $uv$-plane with the lines $u = u_0$ and $v = v_0$ meeting at $(u_0, v_0)$. Right: the surface with grid curves $C_1$ and $C_2$ crossing at $P_0$; the vector $\mathbf r_v$ is tangent to $C_1$ and $\mathbf r_u$ is tangent to $C_2$.

```plot
{ "type": "3d", "title": "Figure 11 — r_u is tangent to C₂, r_v is tangent to C₁", "width": 460, "height": 360,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]},
  "paramSurfaces": [{"x": "u", "y": "v", "z": "2 + 0.5*sin(u)*cos(v)", "u": [0, 3], "v": [0, 3], "grid": 14, "color": "#a9c4e6"}],
  "curves3d": [{"x": "1.5", "y": "t", "z": "2 + 0.5*sin(1.5)*cos(t)", "t": [0, 3], "color": "#b04a2f"},
               {"x": "t", "y": "1.2", "z": "2 + 0.5*sin(t)*cos(1.2)", "t": [0, 3], "color": "#1f6fb2"}],
  "vectors3d": [{"from": [1.5, 1.2, 2.181], "to": [2.5, 1.2, 2.194], "label": "r_u"},
                {"from": [1.5, 1.2, 2.181], "to": [1.5, 2.2, 1.716], "label": "r_v"}],
  "points3d": [{"at": [1.5, 1.2, 2.181], "label": "P₀"}, {"at": [1.5, 2.9, 1.51], "label": "C₁"}, {"at": [2.9, 1.2, 2.04], "label": "C₂"}] }
```

Likewise, holding $v = v_0$ gives the grid curve $C_2$: $\mathbf r(u, v_0)$, with tangent vector

> **Equation (5) — Tangent vector along C₂.**
> $$\mathbf r_u = \frac{\partial x}{\partial u}(u_0, v_0)\,\mathbf i + \frac{\partial y}{\partial u}(u_0, v_0)\,\mathbf j + \frac{\partial z}{\partial u}(u_0, v_0)\,\mathbf k$$
> the partial derivatives of the component functions with respect to $u$ at $(u_0, v_0)$.

Both vectors are tangent to $S$ at $P_0$, so (if they are not parallel) they span the tangent plane, and their cross product is perpendicular to it.

> **Definition (smooth surface; tangent plane).** If $\mathbf r_u \times \mathbf r_v \ne \mathbf 0$, the surface $S$ is called **smooth** (it has no "corners"). For a smooth surface, the **tangent plane** at $P_0$ is the plane containing the tangent vectors $\mathbf r_u$ and $\mathbf r_v$, and the vector $\mathbf r_u \times \mathbf r_v$ is a **normal vector** to it.

Why "smooth" means $\mathbf r_u \times \mathbf r_v \ne \mathbf 0$: the cross product vanishes exactly when $\mathbf r_u$ and $\mathbf r_v$ are parallel (or one is zero), and then the two grid directions collapse into a single line and fail to determine a plane. This can be a genuine corner (the apex of a cone) or merely a defect of the parametrization (the poles of the sphere in Example 4, where $\sin\phi = 0$ and $\mathbf r_\theta = \mathbf 0$ even though the sphere itself is perfectly round). So "smooth" is really a property of the pair (surface, parametrization).

### Example 9 — A tangent plane

Find the tangent plane to the surface with parametric equations $x = u^2$, $y = v^2$, $z = u + 2v$ at the point $(1, 1, 3)$.

*Solution.* First the tangent vectors, by differentiating each component:
$$\mathbf r_u = \frac{\partial x}{\partial u}\mathbf i + \frac{\partial y}{\partial u}\mathbf j + \frac{\partial z}{\partial u}\mathbf k = 2u\,\mathbf i + \mathbf k$$
$$\mathbf r_v = \frac{\partial x}{\partial v}\mathbf i + \frac{\partial y}{\partial v}\mathbf j + \frac{\partial z}{\partial v}\mathbf k = 2v\,\mathbf j + 2\,\mathbf k$$
A normal vector is their cross product:
$$\mathbf r_u \times \mathbf r_v = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 2u & 0 & 1 \\ 0 & 2v & 2 \end{vmatrix} = (0\cdot 2 - 1\cdot 2v)\,\mathbf i - (2u\cdot 2 - 1\cdot 0)\,\mathbf j + (2u\cdot 2v - 0)\,\mathbf k = -2v\,\mathbf i - 4u\,\mathbf j + 4uv\,\mathbf k$$
Next, find the parameter values of the point. We need $u^2 = 1$, $v^2 = 1$ and $u + 2v = 3$; of the four sign choices only $u = 1$, $v = 1$ gives $u + 2v = 3$. (This step is the one students skip: the tangent vectors are functions of $u, v$, so you must know *which* $(u, v)$ to plug in.) There the normal vector is
$$-2\,\mathbf i - 4\,\mathbf j + 4\,\mathbf k$$
The tangent plane through $(1, 1, 3)$ with this normal is
$$-2(x - 1) - 4(y - 1) + 4(z - 3) = 0$$
which simplifies (divide by $-2$) to
$$x + 2y - 2z + 3 = 0$$

> **Note (Figure 12).** The surface of Example 9 intersects itself: different parameter pairs such as $(u, v)$ and $(-u, -v)$ give the same $x$ and $y$ but different $z$, and certain combinations give the same point. A self-intersecting surface still has a well-defined tangent plane along each *sheet*, which is why we worked with the parameters rather than an equation in $x, y, z$.

> **Figure 12 — The surface of Example 9 and its tangent plane at (1, 1, 3).** The surface $x = u^2$, $y = v^2$, $z = u + 2v$ (folding over the region $x, y \ge 0$, so it passes through itself), with the plane $x + 2y - 2z + 3 = 0$ touching it at the marked point $(1, 1, 3)$.

```plot
{ "type": "3d", "title": "Figure 12 — x = u², y = v², z = u + 2v and the plane x + 2y − 2z + 3 = 0", "width": 480, "height": 380,
  "box": {"x": [0, 4], "y": [0, 4], "z": [-6, 6]},
  "paramSurfaces": [{"x": "u*u", "y": "v*v", "z": "u + 2*v", "u": [-2, 2], "v": [-2, 2], "grid": 24}],
  "surfaces": [{"fn": "(x + 2*y + 3)/2", "x": [0, 2.5], "y": [0, 2.5], "grid": 8, "color": "#e0a060"}],
  "points3d": [{"at": [1, 1, 3], "label": "(1, 1, 3)"}] }
```

**Connection to Chapter 14.** For a graph $z = f(x, y)$ parametrized by $x, y$, you get $\mathbf r_x = \langle 1, 0, f_x\rangle$, $\mathbf r_y = \langle 0, 1, f_y\rangle$, and $\mathbf r_x \times \mathbf r_y = \langle -f_x, -f_y, 1\rangle$ (this is Equation 7 in the next unit). The tangent plane with that normal is $-f_x(x - x_0) - f_y(y - y_0) + (z - z_0) = 0$, i.e. $z - z_0 = f_x(x - x_0) + f_y(y - y_0)$: exactly the tangent-plane formula of Section 14.4. The parametric version contains the old one as a special case.

---

*End of Unit 1 of Section 16.6. Unit 2 defines the area of a parametric surface, computes the area of a sphere, specializes to graphs $z = f(x, y)$, and checks the definition against the surface-of-revolution formula from Chapter 8.*
