# Section 15.7 — Triple Integrals in Cylindrical Coordinates

*Covers pp. 1000–1003 of the book (PDF pp. 1028–1031). This unit sets up cylindrical coordinates (polar coordinates in the $xy$-plane plus the ordinary height $z$), shows how simple surfaces look in them, and derives the cylindrical form of a triple integral with its volume element $dV = r\,dz\,dr\,d\theta$. Examples 1–4.*

---

## From polar to cylindrical

Back in Section 10.3 you met polar coordinates: a way of naming points in the plane by a distance and an angle instead of two perpendicular distances. They pay off whenever the geometry is round — circles, disks, sectors — because those shapes get rectangular-looking descriptions like $0 \le r \le 2$, $0 \le \theta \le \pi$.

Figure 1 is the reminder. A point $P$ has Cartesian coordinates $(x, y)$ and polar coordinates $(r, \theta)$, where $r$ is the distance from the origin $O$ and $\theta$ is the angle measured from the positive $x$-axis. Reading the right triangle in the figure:

$$x = r\cos\theta \qquad y = r\sin\theta \qquad\qquad r^2 = x^2 + y^2 \qquad \tan\theta = \frac{y}{x}$$

Here $x, y$ are the horizontal and vertical Cartesian coordinates of $P$, $r \ge 0$ is the distance $|OP|$, and $\theta$ is the polar angle (in radians) from the positive $x$-axis to the segment $OP$.

> **Figure 1 — Polar and Cartesian coordinates of a point.** The plane with axes $x$, $y$ and origin $O$. A point $P$ in the first quadrant is labelled $P(r, \theta) = P(x, y)$. The segment $OP$ has length $r$ and makes angle $\theta$ with the positive $x$-axis; dropping a perpendicular from $P$ to the $x$-axis gives a right triangle with horizontal leg $x$ and vertical leg $y$.

```plot
{ "title": "Figure 1 — P(r, θ) = P(x, y)", "width": 420, "height": 320, "xRange": [-0.4, 3.2], "yRange": [-0.4, 2.4],
  "xLabel": "x", "yLabel": "y",
  "curves": [{"param": {"x": "0.6*cos(t)", "y": "0.6*sin(t)"}, "t": [0, 0.588], "color": "#24603a"}],
  "arrows": [{"from": [0, 0], "to": [2.5, 1.66], "color": "#1f6fb2"}],
  "lines": [],
  "fills": [{"polygon": [[0,0],[2.5,0],[2.5,1.66]], "opacity": 0.08}],
  "points": [{"x": 2.5, "y": 1.66, "label": "P(r, θ) = P(x, y)"}, {"x": 0, "y": 0, "label": "O"}],
  "annotations": [{"x": 1.05, "y": 1.0, "text": "r", "color": "#1f6fb2"}, {"x": 0.75, "y": 0.2, "text": "θ", "color": "#24603a"},
                  {"x": 1.25, "y": -0.2, "text": "x"}, {"x": 2.65, "y": 0.83, "text": "y"}] }
```

Cylindrical coordinates do exactly the same thing one dimension up: keep polar coordinates for the "floor plan", and keep $z$ as it is. Many everyday solids — pipes, cans, drill holes, cones, paraboloid bowls — are symmetric about an axis, and in this system they acquire very simple equations, which in turn makes their triple integrals far easier.

---

## Cylindrical coordinates

A point $P$ in space is given the triple $(r, \theta, z)$: $(r, \theta)$ are the polar coordinates of the shadow of $P$ on the $xy$-plane (the point $(r, \theta, 0)$), and $z$ is the signed height of $P$ above (or below) that plane.

> **Figure 2 — The cylindrical coordinates of a point.** Three-dimensional axes $x$, $y$, $z$ with origin $O$. A point $P(r, \theta, z)$ sits above the $xy$-plane; its projection $(r, \theta, 0)$ lies in the $xy$-plane at distance $r$ from $O$, at angle $\theta$ from the positive $x$-axis. A vertical segment of length $z$ joins the projection to $P$.

```plot
{ "type": "3d", "title": "Figure 2 — P(r, θ, z)", "width": 460, "height": 360,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "1.8*t", "y": "1.8*t", "z": "0", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "1.8", "y": "1.8", "z": "2.2*t", "t": [0, 1], "color": "#7a8597"},
    {"x": "0.8*cos(t)", "y": "0.8*sin(t)", "z": "0", "t": [0, 0.785], "color": "#24603a"}],
  "points3d": [{"at": [1.8, 1.8, 2.2], "label": "P(r, θ, z)"}, {"at": [1.8, 1.8, 0], "label": "(r, θ, 0)"}] }
```

> **(1) Cylindrical to rectangular.**
> $$x = r\cos\theta \qquad y = r\sin\theta \qquad z = z$$

> **(2) Rectangular to cylindrical.**
> $$r^2 = x^2 + y^2 \qquad \tan\theta = \frac{y}{x} \qquad z = z$$

In both boxes $(x, y, z)$ are the rectangular coordinates, $r$ is the distance from the point to the $z$-axis (not to the origin — that will be $\rho$ in Section 15.8), $\theta$ is the polar angle of the projection, and $z$ is the same height in both systems.

The trap in (2) is $\tan\theta = y/x$: it determines $\theta$ only up to adding $\pi$, so always check which quadrant $(x, y)$ is in before choosing the angle.

### Example 1 — Converting in both directions

(a) Plot the point with cylindrical coordinates $(2, 2\pi/3, 1)$ and find its rectangular coordinates.
(b) Find cylindrical coordinates of the point with rectangular coordinates $(3, -3, -7)$.

*Solution.* (a) Go out a distance 2 in the direction making angle $2\pi/3$ (120°) with the positive $x$-axis, then rise 1 unit; that is the point in Figure 3. Equations 1 give

$$x = 2\cos\frac{2\pi}{3} = 2\left(-\frac12\right) = -1, \qquad y = 2\sin\frac{2\pi}{3} = 2\left(\frac{\sqrt3}{2}\right) = \sqrt3, \qquad z = 1.$$

So the point is $(-1, \sqrt3, 1)$ in rectangular coordinates. The negative $x$ matches the picture: an angle of 120° points into the second quadrant.

(b) Equations 2 give

$$r = \sqrt{3^2 + (-3)^2} = 3\sqrt2, \qquad \tan\theta = \frac{-3}{3} = -1 \;\Rightarrow\; \theta = \frac{7\pi}{4} + 2n\pi, \qquad z = -7.$$

The quadrant check matters here: $(3, -3)$ is in the fourth quadrant, so $\theta = 7\pi/4$ (not $3\pi/4$, which also has tangent $-1$). One set of cylindrical coordinates is $(3\sqrt2, 7\pi/4, -7)$; another is $(3\sqrt2, -\pi/4, -7)$. Just as with polar coordinates, every point has infinitely many cylindrical names.

> **Figure 3 — The point $(2, 2\pi/3, 1)$.** Axes $x$, $y$, $z$. In the $xy$-plane a segment of length 2 leaves the origin at angle $2\pi/3$ from the positive $x$-axis (an arc marks the angle); from its end a vertical segment of length 1 rises to the plotted point, labelled $(2, \tfrac{2\pi}{3}, 1)$.

```plot
{ "type": "3d", "title": "Figure 3 — (2, 2π/3, 1) = (−1, √3, 1)", "width": 460, "height": 360,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [0, 2]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "-1*t", "y": "1.732*t", "z": "0", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "-1", "y": "1.732", "z": "t", "t": [0, 1], "color": "#7a8597"},
    {"x": "0.6*cos(t)", "y": "0.6*sin(t)", "z": "0", "t": [0, 2.094], "color": "#24603a"}],
  "points3d": [{"at": [-1, 1.732, 1], "label": "(2, 2π/3, 1)"}] }
```

### Why "cylindrical"

The system earns its keep in problems with symmetry about an axis; you choose the $z$-axis to be that axis. The circular cylinder $x^2 + y^2 = c^2$ is the cleanest illustration: its axis is the $z$-axis, and in cylindrical coordinates its equation is simply

$$r = c$$

(where $c > 0$ is the radius). That one-variable equation — "all points at distance $c$ from the $z$-axis" — is where the name comes from. Compare: $r = c$ in the plane is a circle; in space, with $\theta$ and $z$ free, it is a whole cylinder. Likewise $\theta = \text{const}$ is a vertical half-plane and $z = \text{const}$ is a horizontal plane, so the "coordinate boxes" $a \le r \le b$, $\alpha \le \theta \le \beta$, $c \le z \le d$ are pieces of thick-walled pipe.

> **Figure 4 — $r = c$, a cylinder.** Axes $x$, $y$, $z$. A right circular cylinder of radius $c$ centred on the $z$-axis; it meets the $x$-axis at $(c, 0, 0)$ and the $y$-axis at $(0, c, 0)$.

```plot
{ "type": "3d", "title": "Figure 4 — r = c (drawn with c = 1)", "width": 440, "height": 360,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 2.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 2.2], "grid": 24, "color": "#5b8fd1"}],
  "points3d": [{"at": [1, 0, 0], "label": "(c, 0, 0)"}, {"at": [0, 1, 0], "label": "(0, c, 0)"}] }
```

### Example 2 — Describing a surface given in cylindrical coordinates

Describe the surface whose equation in cylindrical coordinates is $z = r$.

*Solution.* Read the equation literally: at every point of the surface, the height $z$ equals $r$, the distance to the $z$-axis. The angle $\theta$ does not appear, so it is free to take any value — the surface is symmetric about the $z$-axis. Slice it by the horizontal plane $z = k$ with $k > 0$: you get all points at distance $k$ from the axis, a circle of radius $k$. Circles that grow linearly with height suggest a cone.

Confirm by converting with the first equation in (2):

$$z^2 = r^2 = x^2 + y^2.$$

Comparing with Table 1 in Section 12.6, $z^2 = x^2 + y^2$ is a circular cone with axis the $z$-axis. Since $r \ge 0$, the equation $z = r$ forces $z \ge 0$, so it is just the upper half (nappe) of that cone — Figure 5.

Commentary: the habit worth building is "missing variable means symmetry". In rectangular coordinates a missing $z$ means a cylinder parallel to the $z$-axis; in cylindrical coordinates a missing $\theta$ means a surface of revolution about the $z$-axis.

> **Figure 5 — $z = r$, a cone.** Axes $x$, $y$, $z$. The upper nappe of a circular cone with vertex at the origin, opening upward, axis along the $z$-axis, with circular horizontal cross-sections whose radius equals their height.

```plot
{ "type": "3d", "title": "Figure 5 — z = r", "width": 440, "height": 360,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [0, 2]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v*cos(u)", "y": "v*sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 2], "grid": 24, "color": "#5b8fd1"}] }
```

---

## Evaluating triple integrals with cylindrical coordinates

Suppose $E$ is a type 1 region — it lies between two surfaces $z = u_1(x, y)$ and $z = u_2(x, y)$ over a region $D$ in the $xy$-plane — and suppose the floor plan $D$ is nicely described in polar coordinates (Figure 6). That is, with $f$ continuous,

$$E = \{(x, y, z) \mid (x, y) \in D,\ u_1(x, y) \le z \le u_2(x, y)\}$$

where

$$D = \{(r, \theta) \mid \alpha \le \theta \le \beta,\ h_1(\theta) \le r \le h_2(\theta)\}.$$

Here $u_1, u_2$ are the bottom and top surfaces, $\alpha \le \theta \le \beta$ is the range of angles swept by $D$, and $h_1(\theta), h_2(\theta)$ are the inner and outer distances from the origin to the edges of $D$ along the ray at angle $\theta$.

> **Figure 6 — A type 1 solid over a polar region.** Axes $x$, $y$, $z$. In the $xy$-plane a region $D$ lies between the rays $\theta = \alpha$ and $\theta = \beta$ and between the curves $r = h_1(\theta)$ (inner) and $r = h_2(\theta)$ (outer). Above it the solid $E$ is bounded below by a surface $z = u_1(x, y)$ and above by a surface $z = u_2(x, y)$.

```plot
{ "type": "3d", "title": "Figure 6 — E between z = u₁ and z = u₂ over a polar region D (illustrative surfaces)", "width": 480, "height": 380,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "0", "u": [0.3, 1.3], "v": [1, 2.4], "grid": 14, "color": "#e8b66a"},
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "0.8 + 0.1*v", "u": [0.3, 1.3], "v": [1, 2.4], "grid": 14, "color": "#7fb069"},
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "3 - 0.25*v", "u": [0.3, 1.3], "v": [1, 2.4], "grid": 14, "color": "#5b8fd1"}],
  "points3d": [{"at": [1.4, 1.4, 0], "label": "D"}, {"at": [1.2, 1.2, 2.7], "label": "z = u₂(x, y)"}, {"at": [2.2, 0.8, 1.0], "label": "z = u₁(x, y)"}] }
```

From Equation 15.6.6 (integrate a type 1 region in $z$ first, then over $D$):

> **(3)**
> $$\iiint_E f(x, y, z)\,dV = \iint_D \left[\int_{u_1(x, y)}^{u_2(x, y)} f(x, y, z)\,dz\right] dA$$

And the outer double integral over $D$ is exactly the kind Section 15.4 taught you to do in polar coordinates (Equation 15.4.3: substitute $x = r\cos\theta$, $y = r\sin\theta$, $dA = r\,dr\,d\theta$). Combining the two gives the main formula of the section.

> **(4) Triple integration in cylindrical coordinates.**
> $$\iiint_E f(x, y, z)\,dV = \int_{\alpha}^{\beta}\int_{h_1(\theta)}^{h_2(\theta)}\int_{u_1(r\cos\theta,\, r\sin\theta)}^{u_2(r\cos\theta,\, r\sin\theta)} f(r\cos\theta, r\sin\theta, z)\, r\,dz\,dr\,d\theta$$

Variables: $f$ is the integrand; $E$, $D$, $u_1$, $u_2$, $h_1$, $h_2$, $\alpha$, $\beta$ are as defined above; $r, \theta, z$ are the cylindrical coordinates; and the extra factor $r$ is the scale factor of the change of coordinates.

In words, to convert: replace $x$ by $r\cos\theta$ and $y$ by $r\sin\theta$, leave $z$ alone, find limits for $z$, $r$, $\theta$ describing $E$, and replace $dV$ by $r\,dz\,dr\,d\theta$. Forgetting the $r$ is the single most common error in this section — it is not optional, it is the volume of the little box.

Why $r$? Figure 7 shows the "cylindrical box" you get by changing each coordinate by a small amount. Its base is (approximately) a polar rectangle with sides $dr$ (radial) and $r\,d\theta$ (an arc of radius $r$ subtending angle $d\theta$), and its height is $dz$. So its volume is about $dr \cdot r\,d\theta \cdot dz = r\,dz\,dr\,d\theta$. Far from the axis the boxes are bigger for the same $d\theta$, and the factor $r$ accounts for that.

> **Figure 7 — Volume element in cylindrical coordinates: $dV = r\,dz\,dr\,d\theta$.** A small wedge-shaped block: its horizontal base is a piece of an annulus with radial width $dr$ and arc length $r\,d\theta$ (at distance $r$ from the axis, opening angle $d\theta$), and its vertical edge has length $dz$.

```plot
{ "type": "3d", "title": "Figure 7 — the cylindrical box: sides dr, r dθ, dz", "width": 460, "height": 360,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 1.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "0.5", "u": [0.6, 0.9], "v": [2, 2.5], "grid": 6, "color": "#e8b66a"},
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "1", "u": [0.6, 0.9], "v": [2, 2.5], "grid": 6, "color": "#e8b66a"},
    {"x": "2.5*cos(u)", "y": "2.5*sin(u)", "z": "v", "u": [0.6, 0.9], "v": [0.5, 1], "grid": 6, "color": "#5b8fd1"},
    {"x": "v*cos(0.6)", "y": "v*sin(0.6)", "z": "u", "u": [0.5, 1], "v": [2, 2.5], "grid": 6, "color": "#7fb069"}],
  "curves3d": [{"x": "2*t*cos(0.6)", "y": "2*t*sin(0.6)", "z": "0", "t": [0, 1], "color": "#7a8597"},
               {"x": "2*t*cos(0.9)", "y": "2*t*sin(0.9)", "z": "0", "t": [0, 1], "color": "#7a8597"}],
  "points3d": [{"at": [2.25, 1.27, 0.45], "label": "dr"}, {"at": [1.6, 2.15, 1.05], "label": "r dθ"}, {"at": [2.1, 1.3, 0.75], "label": "dz"}] }
```

When should you switch? When $E$ is easy to describe in cylindrical coordinates (cylinders, cones, paraboloids around the $z$-axis, wedges), and especially when the integrand involves $x^2 + y^2$, which collapses to $r^2$. If the axis of symmetry is the $x$- or $y$-axis instead, use the analogous system with that axis playing the role of $z$ — Exercise 22-style problems and the Discovery Project after the exercises reward that flexibility.

### Example 3 — Mass of a solid with density proportional to distance from the axis

A solid $E$ lies within the cylinder $x^2 + y^2 = 1$, below the plane $z = 4$, and above the paraboloid $z = 1 - x^2 - y^2$ (Figure 8). The density at each point is proportional to its distance from the axis of the cylinder. Find the mass of $E$.

*Solution.* Everything here is round about the $z$-axis, so convert. The cylinder is $r = 1$ and the paraboloid is $z = 1 - r^2$, so

$$E = \{(r, \theta, z) \mid 0 \le \theta \le 2\pi,\ 0 \le r \le 1,\ 1 - r^2 \le z \le 4\}.$$

The distance from $(x, y, z)$ to the $z$-axis is $\sqrt{x^2 + y^2} = r$, so the density is

$$f(x, y, z) = K\sqrt{x^2 + y^2} = Kr,$$

with $K$ the proportionality constant. Mass is the triple integral of density (Formula 15.6.13), so by Formula 4

$$\begin{aligned}
m &= \iiint_E K\sqrt{x^2 + y^2}\,dV = \int_0^{2\pi}\int_0^1\int_{1 - r^2}^{4} (Kr)\, r\,dz\,dr\,d\theta \\
&= \int_0^{2\pi}\int_0^1 Kr^2\big[4 - (1 - r^2)\big]\,dr\,d\theta \\
&= K\int_0^{2\pi} d\theta \int_0^1 (3r^2 + r^4)\,dr \\
&= 2\pi K\left[r^3 + \frac{r^5}{5}\right]_0^1 = \frac{12\pi K}{5}.
\end{aligned}$$

Notes on the steps: the inner $z$-integral just multiplies by the height of the solid above the point $(r, \theta)$, namely $4 - (1 - r^2) = 3 + r^2$. Notice the $r$ appears twice — once from the density $Kr$ and once from $dV$ — giving $r^2$; students who drop the Jacobian get $\tfrac{7\pi K}{2}$, a wrong answer that looks perfectly plausible. And because the integrand after the $z$-step does not depend on $\theta$ and the limits are constants, the double integral splits into a product, with $\int_0^{2\pi} d\theta = 2\pi$.

> **Figure 8 — The solid of Example 3.** Axes $x$, $y$, $z$. A vertical circular cylinder of radius 1 about the $z$-axis, capped above by the plane $z = 4$ (the point $(0, 0, 4)$ marked). Inside, the bottom of the solid is the downward-opening paraboloid $z = 1 - r^2$, whose vertex $(0, 0, 1)$ is marked and which meets the cylinder's base circle through $(1, 0, 0)$.

```plot
{ "type": "3d", "title": "Figure 8 — inside r = 1, above z = 1 − r², below z = 4", "width": 440, "height": 400,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 4.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "1 - v*v", "u": [0, 6.2832], "v": [0, 1], "grid": 20, "color": "#e8b66a"},
    {"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 4], "grid": 20, "color": "#5b8fd1", "opacity": 0.35},
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "4", "u": [0, 6.2832], "v": [0, 1], "grid": 12, "color": "#5b8fd1", "opacity": 0.5}],
  "points3d": [{"at": [0, 0, 4], "label": "(0, 0, 4)"}, {"at": [0, 0, 1], "label": "(0, 0, 1)"}, {"at": [1, 0, 0], "label": "(1, 0, 0)"}] }
```

### Example 4 — Converting an iterated integral to cylindrical coordinates

Evaluate
$$\int_{-2}^{2}\int_{-\sqrt{4 - x^2}}^{\sqrt{4 - x^2}}\int_{\sqrt{x^2 + y^2}}^{2} (x^2 + y^2)\,dz\,dy\,dx.$$

*Solution.* Do not attack this in rectangular coordinates — the square roots in the limits would make it miserable. First read off the region from the limits:

$$E = \{(x, y, z) \mid -2 \le x \le 2,\ -\sqrt{4 - x^2} \le y \le \sqrt{4 - x^2},\ \sqrt{x^2 + y^2} \le z \le 2\}.$$

The $x$ and $y$ limits trace out the disk $x^2 + y^2 \le 4$, so that is the projection of $E$ onto the $xy$-plane. The bottom surface is the cone $z = \sqrt{x^2 + y^2}$ and the top is the plane $z = 2$ (Figure 9): $E$ is a solid ice-cream cone with a flat lid. In cylindrical coordinates the description is far simpler:

$$E = \{(r, \theta, z) \mid 0 \le \theta \le 2\pi,\ 0 \le r \le 2,\ r \le z \le 2\}.$$

The integrand is $x^2 + y^2 = r^2$, so

$$\begin{aligned}
\int_{-2}^{2}\int_{-\sqrt{4 - x^2}}^{\sqrt{4 - x^2}}\int_{\sqrt{x^2 + y^2}}^{2} (x^2 + y^2)\,dz\,dy\,dx &= \iiint_E (x^2 + y^2)\,dV \\
&= \int_0^{2\pi}\int_0^2\int_r^2 r^2 \cdot r\,dz\,dr\,d\theta \\
&= \int_0^{2\pi} d\theta \int_0^2 r^3(2 - r)\,dr \\
&= 2\pi\left[\tfrac12 r^4 - \tfrac15 r^5\right]_0^2 = 2\pi\left(8 - \tfrac{32}{5}\right) = \frac{16\pi}{5}.
\end{aligned}$$

The general recipe illustrated here: (i) decode the limits into a set $E$, (ii) sketch $E$, (iii) redescribe $E$ in the better coordinates, (iv) convert the integrand and attach the Jacobian $r$. Step (i) is the one people skip, and it is the one that makes the rest mechanical.

> **Figure 9 — The solid of Example 4.** Axes $x$, $y$, $z$. The cone $z = \sqrt{x^2 + y^2}$ with vertex at the origin, opening upward, cut off by the horizontal plane $z = 2$; the solid between them is shaded. Its shadow on the $xy$-plane is the disk of radius 2, marked at 2 on the $x$- and $y$-axes.

```plot
{ "type": "3d", "title": "Figure 9 — between z = √(x² + y²) and z = 2", "width": 440, "height": 380,
  "box": {"x": [-2.5, 2.5], "y": [-2.5, 2.5], "z": [0, 2.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "0", "u": [0, 6.2832], "v": [0, 2], "grid": 16, "color": "#e8b66a", "opacity": 0.5},
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 2], "grid": 20, "color": "#5b8fd1"},
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "2", "u": [0, 6.2832], "v": [0, 2], "grid": 12, "color": "#7fb069", "opacity": 0.45}],
  "points3d": [{"at": [0, 0, 2], "label": "z = 2"}, {"at": [2, 0, 0], "label": "2"}, {"at": [0, 2, 0], "label": "2"}] }
```

### Where this goes next

- **Section 15.8** does the same for spherical coordinates, where the volume element is $\rho^2\sin\phi\,d\rho\,d\theta\,d\phi$; regions bounded by spheres and cones live there.
- **Section 15.9** explains all of these "extra factors" at once: $r$ (and later $\rho^2\sin\phi$) is the absolute value of the Jacobian determinant of the coordinate change.
- **Applications.** Rotationally symmetric distributions are everywhere: the mass and moments of shafts and nozzles; in probability, a pair $(X, Y)$ with a radially symmetric joint density (for instance two independent standard normals) is integrated in polar/cylindrical form — that is how $\int_{-\infty}^{\infty} e^{-x^2}dx = \sqrt\pi$ is proved, and how one handles a third variable $Z$ alongside the radial pair.

---

*End of Unit 1 of Section 15.7. Unit 2 gives the exercises (1–29) and the Discovery Project on the intersection of three cylinders.*
