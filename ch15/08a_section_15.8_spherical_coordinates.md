# Section 15.8 — Triple Integrals in Spherical Coordinates

*Covers pp. 1005–1009 of the book (PDF pp. 1033–1037). This unit introduces spherical coordinates $(\rho, \theta, \phi)$, shows which surfaces become trivial in them, converts points both ways, and derives the spherical volume element $dV = \rho^2 \sin\phi \, d\rho\, d\theta\, d\phi$ that turns integrals over balls, shells and cones into products of one-variable integrals. Examples 1–4. (The Discovery Project on three intersecting cylinders at the top of p. 1005 closes Section 15.7 and is not part of this unit.)*

---

Section 15.7 gave you cylindrical coordinates, which are built for solids with an *axis* of symmetry. This section gives you the companion system for solids with a *centre* of symmetry: spheres, balls, spherical shells, and cones with their vertex at the origin. The guiding principle is the same as in Sections 15.4 and 15.7: choose the coordinates in which the boundary of the region becomes "coordinate = constant", because then every limit of integration is a constant (or a simple function) and the integral collapses.

## Spherical coordinates

A point $P$ in space is located by three numbers:

- $\rho = |OP|$, the distance from the origin $O$ to $P$;
- $\theta$, the same angle as in cylindrical coordinates: the angle from the positive $x$-axis to the projection of $OP$ onto the $xy$-plane, measured counterclockwise as seen from above;
- $\phi$, the angle between the positive $z$-axis and the segment $OP$.

The ranges are

$$\rho \ge 0, \qquad 0 \le \phi \le \pi,$$

with $\theta$ free as in polar coordinates (usually $0 \le \theta < 2\pi$). Notice that $\phi$ only needs to run from $0$ (straight up the $z$-axis) to $\pi$ (straight down): together with a full turn in $\theta$, that half-turn already reaches every direction. Think of $\phi$ as "angle down from the North Pole" and $\theta$ as "longitude".

> **Figure 1 — The spherical coordinates of a point.** Axes $x$, $y$, $z$ from the origin $O$. A segment of length $\rho$ runs from $O$ to the point $P(\rho, \theta, \phi)$. The angle $\phi$ is marked between the positive $z$-axis and $OP$; the angle $\theta$ is marked in the $xy$-plane between the positive $x$-axis and the shadow (projection) of $OP$ on that plane.

```plot
{ "type": "3d", "title": "Figure 1 — The spherical coordinates (ρ, θ, φ) of P", "width": 460, "height": 380,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 2]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [{"from": [0, 0, 0], "to": [0.707, 1.225, 1.414], "label": "ρ", "color": "#24603a"}],
  "curves3d": [
    {"x": "0.6*sin(t)*0.5", "y": "0.6*sin(t)*0.866", "z": "0.6*cos(t)", "t": [0, 0.785], "color": "#1f6fb2"},
    {"x": "0.6*cos(t)", "y": "0.6*sin(t)", "z": "0", "t": [0, 1.047], "color": "#2e8b57"},
    {"x": "0.707*t", "y": "1.225*t", "z": "0", "t": [0, 1], "color": "#7a8597"},
    {"x": "0.707", "y": "1.225", "z": "t", "t": [0, 1.414], "color": "#7a8597"}
  ],
  "points3d": [{"at": [0.707, 1.225, 1.414], "label": "P(ρ, θ, φ)"}, {"at": [0, 0, 0], "label": "O"},
    {"at": [0.12, 0.22, 0.62], "label": "φ", "r": 0.1}, {"at": [0.55, 0.35, 0], "label": "θ", "r": 0.1}] }
```

### Surfaces that are "coordinate = constant"

This is where the system earns its keep. Fix one coordinate and let the other two vary:

- $\rho = c$ (with $c > 0$) is the **sphere** of radius $c$ centred at the origin. That is the reason for the name.
- $\theta = c$ is a **vertical half-plane** hinged on the $z$-axis, exactly as in cylindrical coordinates.
- $\phi = c$ is a **half-cone** with the $z$-axis as its axis and vertex at the origin. It opens upward when $0 < c < \pi/2$, downward when $\pi/2 < c < \pi$; the borderline $c = \pi/2$ is the $xy$-plane itself, and $c = 0$ or $c = \pi$ is just the positive or negative $z$-axis.

> **Figure 2 — $\rho = c$, a sphere.** A sphere of radius $c$ centred at the origin, the three axes passing through it.

```plot
{ "type": "3d", "title": "Figure 2 — ρ = c, a sphere (c = 1)", "width": 380, "height": 340,
  "box": {"x": [-1.3, 1.3], "y": [-1.3, 1.3], "z": [-1.3, 1.3]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "cos(u)*sin(v)", "y": "sin(u)*sin(v)", "z": "cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 24, "color": "#5b8fd1", "opacity": 0.8}] }
```

> **Figure 3 — $\theta = c$, a half-plane.** A vertical half-plane whose edge is the $z$-axis, making angle $c$ with the $xz$-plane (the angle $c$ is marked in the $xy$-plane, from the positive $x$-axis).

```plot
{ "type": "3d", "title": "Figure 3 — θ = c, a half-plane (c = 0.6)", "width": 380, "height": 340,
  "box": {"x": [0, 2], "y": [0, 2], "z": [-1.5, 1.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v*cos(0.6)", "y": "v*sin(0.6)", "z": "u", "u": [-1.5, 1.5], "v": [0, 2], "grid": 12, "color": "#5b8fd1", "opacity": 0.75}],
  "curves3d": [{"x": "0.7*cos(t)", "y": "0.7*sin(t)", "z": "0", "t": [0, 0.6], "color": "#2e8b57"}],
  "points3d": [{"at": [0.8, 0.2, 0], "label": "c", "r": 0.1}] }
```

> **Figure 4 — $\phi = c$, a half-cone.** Two panels. Left, $0 < c < \pi/2$: a cone with vertex at the origin opening upward around the positive $z$-axis, half-angle $c$. Right, $\pi/2 < c < \pi$: the cone opens downward around the negative $z$-axis; $c$ is still measured from the *positive* $z$-axis.

```plot
{ "type": "3d", "title": "Figure 4 (left) — φ = c with 0 < c < π/2 (c = π/6)", "width": 360, "height": 320,
  "box": {"x": [-1.2, 1.2], "y": [-1.2, 1.2], "z": [-0.2, 1.8]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v*sin(0.5236)*cos(u)", "y": "v*sin(0.5236)*sin(u)", "z": "v*cos(0.5236)", "u": [0, 6.2832], "v": [0, 2], "grid": 22, "color": "#5b8fd1", "opacity": 0.8}] }
```

```plot
{ "type": "3d", "title": "Figure 4 (right) — φ = c with π/2 < c < π (c = 2π/3)", "width": 360, "height": 320,
  "box": {"x": [-1.8, 1.8], "y": [-1.8, 1.8], "z": [-1.2, 0.4]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v*sin(2.0944)*cos(u)", "y": "v*sin(2.0944)*sin(u)", "z": "v*cos(2.0944)", "u": [0, 6.2832], "v": [0, 2], "grid": 22, "color": "#5b8fd1", "opacity": 0.8}] }
```

A useful reflex: when you read "cone $z = \sqrt{x^2+y^2}$" think "$\phi = \pi/4$"; when you read "sphere $x^2+y^2+z^2 = a^2$" think "$\rho = a$". Translating the boundary is usually 80% of the problem.

### Converting between spherical and rectangular coordinates

Drop a perpendicular from $P$ to the $xy$-plane, landing at $P'(x, y, 0)$, and another to the $z$-axis, landing at $Q$. In the right triangle $OPQ$ the hypotenuse is $\rho$ and the angle at $O$ is $\phi$, so the vertical leg and the horizontal leg are

$$z = \rho\cos\phi, \qquad r = \rho\sin\phi,$$

where $z$ is the height of $P$ and $r = |OP'|$ is its distance from the $z$-axis (the cylindrical $r$ of Section 15.7). Now feed $r$ into the polar formulas $x = r\cos\theta$, $y = r\sin\theta$:

> **Spherical to rectangular (1).**
> $$x = \rho\sin\phi\cos\theta, \qquad y = \rho\sin\phi\sin\theta, \qquad z = \rho\cos\phi$$
> Here $(x, y, z)$ are the rectangular coordinates of the point, $\rho$ its distance from the origin, $\theta$ its polar angle measured in the $xy$-plane from the positive $x$-axis, and $\phi$ its angle down from the positive $z$-axis.

> **Distance formula (2).**
> $$\rho^2 = x^2 + y^2 + z^2$$
> This is the Pythagorean theorem in three dimensions: $\rho$ is the length of the position vector $\langle x, y, z\rangle$. It is the equation you start from when going from rectangular to spherical.

The pattern to memorise: "$\sin\phi$ goes with $x$ and $y$, $\cos\phi$ goes with $z$", because $\rho\sin\phi$ is the horizontal reach and $\rho\cos\phi$ the height.

> **Figure 5 — Relating rectangular and spherical coordinates.** The point $P$ carries both labels $P(x, y, z)$ and $P(\rho, \theta, \phi)$. $Q$ is the foot of the perpendicular from $P$ to the $z$-axis, at height $z$; $P'(x, y, 0)$ is the foot of the perpendicular to the $xy$-plane. The segment $OP$ has length $\rho$; $OP'$ has length $r$; the angle $\phi$ appears at $O$ (between the $z$-axis and $OP$) and again at $P$ in triangle $OPQ$ (alternate angles); $\theta$ is marked in the $xy$-plane.

```plot
{ "type": "3d", "title": "Figure 5 — Triangles OPQ and OPP′", "width": 460, "height": 380,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 2]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [{"from": [0, 0, 0], "to": [0.707, 1.225, 1.414], "label": "ρ", "color": "#24603a"}],
  "curves3d": [
    {"x": "0.707*t", "y": "1.225*t", "z": "0", "t": [0, 1], "color": "#2e8b57"},
    {"x": "0.707", "y": "1.225", "z": "t", "t": [0, 1.414], "color": "#7a8597"},
    {"x": "0.707*t", "y": "1.225*t", "z": "1.414", "t": [0, 1], "color": "#7a8597"},
    {"x": "0.5*sin(t)*0.5", "y": "0.5*sin(t)*0.866", "z": "0.5*cos(t)", "t": [0, 0.785], "color": "#1f6fb2"},
    {"x": "0.5*cos(t)", "y": "0.5*sin(t)", "z": "0", "t": [0, 1.047], "color": "#2e8b57"}
  ],
  "points3d": [{"at": [0.707, 1.225, 1.414], "label": "P(x, y, z) = P(ρ, θ, φ)"}, {"at": [0, 0, 1.414], "label": "Q"},
    {"at": [0.707, 1.225, 0], "label": "P′(x, y, 0)"}, {"at": [0, 0, 0], "label": "O"},
    {"at": [0.35, 0.6, 0], "label": "r", "r": 0.1}] }
```

### Example 1 — From spherical to rectangular

The point $(2, \pi/4, \pi/3)$ is given in spherical coordinates. Plot it and find its rectangular coordinates.

*Solution.* Read the triple in the order $(\rho, \theta, \phi)$: the point is at distance $\rho = 2$ from the origin, its shadow in the $xy$-plane points along $\theta = \pi/4$ (halfway between the positive $x$- and $y$-axes), and it sits $\phi = \pi/3$ down from the positive $z$-axis (Figure 6). Equations 1 give

$$x = \rho\sin\phi\cos\theta = 2\sin\frac{\pi}{3}\cos\frac{\pi}{4} = 2\left(\frac{\sqrt3}{2}\right)\left(\frac{1}{\sqrt2}\right) = \sqrt{\frac32}$$

$$y = \rho\sin\phi\sin\theta = 2\sin\frac{\pi}{3}\sin\frac{\pi}{4} = 2\left(\frac{\sqrt3}{2}\right)\left(\frac{1}{\sqrt2}\right) = \sqrt{\frac32}$$

$$z = \rho\cos\phi = 2\cos\frac{\pi}{3} = 2\left(\tfrac12\right) = 1$$

So the point is $\left(\sqrt{3/2},\ \sqrt{3/2},\ 1\right)$ in rectangular coordinates.

Sanity check you should always do: $x^2 + y^2 + z^2 = \tfrac32 + \tfrac32 + 1 = 4 = \rho^2$. And $x = y$, as it must be when $\theta = \pi/4$.

> **Figure 6 — The point $(2, \pi/4, \pi/3)$.** The segment from $O$ of length 2 to the point, with the angle $\pi/3$ marked from the positive $z$-axis and the angle $\pi/4$ marked in the $xy$-plane from the positive $x$-axis.

```plot
{ "type": "3d", "title": "Figure 6 — (ρ, θ, φ) = (2, π/4, π/3) = (√(3/2), √(3/2), 1)", "width": 440, "height": 360,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 2]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [{"from": [0, 0, 0], "to": [1.2247, 1.2247, 1], "label": "2", "color": "#24603a"}],
  "curves3d": [
    {"x": "1.2247*t", "y": "1.2247*t", "z": "0", "t": [0, 1], "color": "#7a8597"},
    {"x": "1.2247", "y": "1.2247", "z": "t", "t": [0, 1], "color": "#7a8597"},
    {"x": "0.5*sin(t)*0.7071", "y": "0.5*sin(t)*0.7071", "z": "0.5*cos(t)", "t": [0, 1.0472], "color": "#1f6fb2"},
    {"x": "0.5*cos(t)", "y": "0.5*sin(t)", "z": "0", "t": [0, 0.7854], "color": "#2e8b57"}
  ],
  "points3d": [{"at": [1.2247, 1.2247, 1], "label": "(2, π/4, π/3)"}, {"at": [0.15, 0.15, 0.55], "label": "π/3", "r": 0.1}, {"at": [0.5, 0.2, 0], "label": "π/4", "r": 0.1}] }
```

> **Note (notation warning).** Conventions are not universal. Most physics books swap the roles of $\theta$ and $\phi$ (so $\theta$ is the polar angle from the $z$-axis and $\phi$ the azimuth) and write $r$ for the distance that Stewart calls $\rho$. Before you use a formula from another source, check which angle is measured from the $z$-axis.

### Example 2 — From rectangular to spherical

The point $(0, 2\sqrt3, -2)$ is given in rectangular coordinates. Find spherical coordinates for it.

*Solution.* Start with the distance, from Equation 2:

$$\rho = \sqrt{x^2 + y^2 + z^2} = \sqrt{0 + 12 + 4} = 4.$$

Next the angle from the $z$-axis, from $z = \rho\cos\phi$:

$$\cos\phi = \frac{z}{\rho} = \frac{-2}{4} = -\frac12 \quad\Longrightarrow\quad \phi = \frac{2\pi}{3}.$$

There is no ambiguity here, because $\phi$ is restricted to $[0, \pi]$ and $\arccos$ returns exactly that range. A negative $z$ simply means $\phi > \pi/2$: the point is below the $xy$-plane.

Finally $\theta$, from $x = \rho\sin\phi\cos\theta$:

$$\cos\theta = \frac{x}{\rho\sin\phi} = 0 \quad\Longrightarrow\quad \theta = \frac{\pi}{2}.$$

Here there *is* a choice ($\cos\theta = 0$ also at $\theta = 3\pi/2$), and you settle it with the sign of $y$: since $y = 2\sqrt3 > 0$, the shadow of the point lies on the positive $y$-axis, so $\theta = \pi/2$ and not $3\pi/2$. Therefore spherical coordinates of the point are

$$(\rho, \theta, \phi) = \left(4, \frac{\pi}{2}, \frac{2\pi}{3}\right).$$

The trap: $\theta$ has the same quadrant ambiguity as in polar coordinates, $\phi$ does not. Always check $\theta$ against the signs of $x$ and $y$.

---

## Evaluating triple integrals with spherical coordinates

### The spherical wedge

In rectangular coordinates the basic building block is a box $a \le x \le b$, $c \le y \le d$, $r \le z \le s$. Its spherical counterpart is the **spherical wedge**

$$E = \{(\rho, \theta, \phi) \mid a \le \rho \le b,\ \alpha \le \theta \le \beta,\ c \le \phi \le d\},$$

where $a \ge 0$ and $b$ are the inner and outer radii, $\alpha$ and $\beta$ bound the longitude with $\beta - \alpha \le 2\pi$, and $c$ and $d$ bound the angle from the $z$-axis with $d - c \le \pi$. Geometrically it is a piece of a thick spherical shell, cut out by two half-planes and two cones.

Triple integrals were defined with boxes, but (Stewart states this without proof) slicing a solid into small spherical wedges gives the same limit. So chop $E$ with equally spaced spheres $\rho = \rho_i$, half-planes $\theta = \theta_j$ and half-cones $\phi = \phi_k$ into small wedges $E_{ijk}$.

### Why $dV = \rho^2\sin\phi\,d\rho\,d\theta\,d\phi$

A small wedge $E_{ijk}$ is nearly a rectangular box, and you can read its three edge lengths off Figure 7:

- along the radius: $\Delta\rho$;
- along a "meridian" (changing $\phi$): an arc of a circle of radius $\rho_i$ through angle $\Delta\phi$, of length $\rho_i\,\Delta\phi$;
- along a "parallel" (changing $\theta$): an arc of a horizontal circle whose radius is the distance to the $z$-axis, $\rho_i\sin\phi_k$, through angle $\Delta\theta$, of length $\rho_i\sin\phi_k\,\Delta\theta$.

Multiplying,

$$\Delta V_{ijk} \approx (\Delta\rho)(\rho_i\,\Delta\phi)(\rho_i\sin\phi_k\,\Delta\theta) = \rho_i^2\sin\phi_k\,\Delta\rho\,\Delta\theta\,\Delta\phi,$$

where $\Delta V_{ijk}$ is the volume of the small wedge, $\rho_i$ and $\phi_k$ are the radius and polar angle at a corner of it, and $\Delta\rho$, $\Delta\theta$, $\Delta\phi$ are the step sizes in the three coordinates.

The $\sin\phi$ factor is the one students forget, and it has a clean meaning: horizontal circles near the poles ($\phi$ near $0$ or $\pi$) are tiny, so a step $\Delta\theta$ there sweeps out almost no length. Lines of longitude crowd together at the North Pole for the same reason.

In fact the approximation can be made exact: by the Mean Value Theorem (Exercise 45),

$$\Delta V_{ijk} = \tilde\rho_i^{\,2}\sin\tilde\phi_k\,\Delta\rho\,\Delta\theta\,\Delta\phi$$

for some point $(\tilde\rho_i, \tilde\theta_j, \tilde\phi_k)$ inside $E_{ijk}$. Call the rectangular coordinates of that point $(x^*_{ijk}, y^*_{ijk}, z^*_{ijk})$. Then the triple integral over $E$ is the limit of the Riemann sums

$$\iiint_E f(x, y, z)\,dV = \lim_{l, m, n \to \infty} \sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n} f(x^*_{ijk}, y^*_{ijk}, z^*_{ijk})\,\Delta V_{ijk}$$

$$= \lim_{l, m, n \to \infty} \sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n} f(\tilde\rho_i\sin\tilde\phi_k\cos\tilde\theta_j,\ \tilde\rho_i\sin\tilde\phi_k\sin\tilde\theta_j,\ \tilde\rho_i\cos\tilde\phi_k)\,\tilde\rho_i^{\,2}\sin\tilde\phi_k\,\Delta\rho\,\Delta\theta\,\Delta\phi,$$

where $l$, $m$, $n$ are the numbers of subdivisions in $\rho$, $\theta$, $\phi$. The last line is just a Riemann sum for the function

$$F(\rho, \theta, \phi) = f(\rho\sin\phi\cos\theta,\ \rho\sin\phi\sin\theta,\ \rho\cos\phi)\,\rho^2\sin\phi$$

over the box $[a, b]\times[\alpha, \beta]\times[c, d]$ in $\rho\theta\phi$-space, so it converges to the triple integral of $F$ over that box.

> **Figure 7 — A small spherical wedge $E_{ijk}$.** A small curved block lying between the spheres $\rho = \rho_i$ and $\rho = \rho_i + \Delta\rho$, the half-planes at $\theta_j$ and $\theta_j + \Delta\theta$, and the cones at $\phi_k$ and $\phi_k + \Delta\phi$. Its edges are labelled $\Delta\rho$ (radial), $\rho_i\,\Delta\phi$ (along a meridian) and $\rho_i\sin\phi_k\,\Delta\theta$ (along a horizontal circle of radius $r_i = \rho_i\sin\phi_k$, whose radius is drawn from the $z$-axis).

```plot
{ "type": "3d", "title": "Figure 7 — A spherical wedge E_ijk", "width": 460, "height": 380,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 2]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "2*sin(v)*cos(u)", "y": "2*sin(v)*sin(u)", "z": "2*cos(v)", "u": [0.55, 0.95], "v": [0.75, 1.05], "grid": 8, "color": "#5b8fd1"},
    {"x": "1.6*sin(v)*cos(u)", "y": "1.6*sin(v)*sin(u)", "z": "1.6*cos(v)", "u": [0.55, 0.95], "v": [0.75, 1.05], "grid": 8, "color": "#5b8fd1"},
    {"x": "u*sin(v)*cos(0.55)", "y": "u*sin(v)*sin(0.55)", "z": "u*cos(v)", "u": [1.6, 2], "v": [0.75, 1.05], "grid": 6, "color": "#7fa9dc"},
    {"x": "u*sin(v)*cos(0.95)", "y": "u*sin(v)*sin(0.95)", "z": "u*cos(v)", "u": [1.6, 2], "v": [0.75, 1.05], "grid": 6, "color": "#7fa9dc"},
    {"x": "u*sin(0.75)*cos(v)", "y": "u*sin(0.75)*sin(v)", "z": "u*cos(0.75)", "u": [1.6, 2], "v": [0.55, 0.95], "grid": 6, "color": "#7fa9dc"},
    {"x": "u*sin(1.05)*cos(v)", "y": "u*sin(1.05)*sin(v)", "z": "u*cos(1.05)", "u": [1.6, 2], "v": [0.55, 0.95], "grid": 6, "color": "#7fa9dc"}
  ],
  "curves3d": [
    {"x": "1.6*t*sin(0.9)*cos(0.55)", "y": "1.6*t*sin(0.9)*sin(0.55)", "z": "1.6*t*cos(0.9)", "t": [0, 1], "color": "#7a8597"},
    {"x": "1.6*sin(1.05)*cos(0.55)*t", "y": "1.6*sin(1.05)*sin(0.55)*t", "z": "1.6*cos(1.05)", "t": [0, 1], "color": "#24603a"}
  ],
  "points3d": [{"at": [0.6, 0.35, 0.8], "label": "r_i = ρ_i sin φ_k", "r": 0.1}, {"at": [1.7, 1.25, 0.95], "label": "Δρ", "r": 0.1},
    {"at": [1.35, 1.25, 1.2], "label": "ρ_i Δφ", "r": 0.1}, {"at": [1.0, 1.6, 0.8], "label": "ρ_i sin φ_k Δθ", "r": 0.1}] }
```

### The formula

> **Triple integration in spherical coordinates (3).**
> $$\iiint_E f(x, y, z)\,dV = \int_c^d\!\!\int_\alpha^\beta\!\!\int_a^b f(\rho\sin\phi\cos\theta,\ \rho\sin\phi\sin\theta,\ \rho\cos\phi)\,\rho^2\sin\phi\,d\rho\,d\theta\,d\phi$$
> where $E$ is the spherical wedge $\{(\rho, \theta, \phi) \mid a \le \rho \le b,\ \alpha \le \theta \le \beta,\ c \le \phi \le d\}$, $f$ is the integrand written in rectangular coordinates, and the three substitutions inside $f$ are Equations 1.

In words, converting a triple integral to spherical coordinates takes three moves:

1. replace $x$, $y$, $z$ by $\rho\sin\phi\cos\theta$, $\rho\sin\phi\sin\theta$, $\rho\cos\phi$;
2. describe the region by limits on $\rho$, $\theta$, $\phi$;
3. replace $dV$ by $\rho^2\sin\phi\,d\rho\,d\theta\,d\phi$.

The factor $\rho^2\sin\phi$ is the absolute value of the Jacobian of the change of variables; Section 15.10 will derive it that way. Note that $\rho^2\sin\phi \ge 0$ on the allowed range $0 \le \phi \le \pi$, as a volume scale factor must be.

> **Figure 8 — The volume element in spherical coordinates: $dV = \rho^2\sin\phi\,d\rho\,d\theta\,d\phi$.** The same curved block as in Figure 7, now with infinitesimal edges $d\rho$, $\rho\,d\phi$ and $\rho\sin\phi\,d\theta$; the angles $\phi$ (from the $z$-axis) and $d\theta$ (in the $xy$-plane) are marked.

```plot
{ "type": "3d", "title": "Figure 8 — dV = ρ² sin φ dρ dθ dφ", "width": 440, "height": 360,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 2]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "2*sin(v)*cos(u)", "y": "2*sin(v)*sin(u)", "z": "2*cos(v)", "u": [0.6, 0.9], "v": [0.8, 1.05], "grid": 6, "color": "#5b8fd1"},
    {"x": "u*sin(v)*cos(0.6)", "y": "u*sin(v)*sin(0.6)", "z": "u*cos(v)", "u": [1.7, 2], "v": [0.8, 1.05], "grid": 5, "color": "#7fa9dc"},
    {"x": "u*sin(0.8)*cos(v)", "y": "u*sin(0.8)*sin(v)", "z": "u*cos(0.8)", "u": [1.7, 2], "v": [0.6, 0.9], "grid": 5, "color": "#7fa9dc"}
  ],
  "curves3d": [
    {"x": "1.7*t*sin(0.8)*cos(0.6)", "y": "1.7*t*sin(0.8)*sin(0.6)", "z": "1.7*t*cos(0.8)", "t": [0, 1], "color": "#24603a"},
    {"x": "0.5*sin(t)*cos(0.6)", "y": "0.5*sin(t)*sin(0.6)", "z": "0.5*cos(t)", "t": [0, 0.8], "color": "#1f6fb2"},
    {"x": "0.8*cos(t)", "y": "0.8*sin(t)", "z": "0", "t": [0.6, 0.9], "color": "#2e8b57"}
  ],
  "points3d": [{"at": [0.15, 0.1, 0.6], "label": "φ", "r": 0.1}, {"at": [0.6, 0.6, 0], "label": "dθ", "r": 0.1},
    {"at": [1.65, 1.2, 1.0], "label": "dρ", "r": 0.1}, {"at": [1.3, 1.1, 1.3], "label": "ρ dφ", "r": 0.1}, {"at": [0.95, 1.55, 1.0], "label": "ρ sin φ dθ", "r": 0.1}] }
```

### More general spherical regions

The formula extends to regions where only $\rho$ has variable limits:

$$E = \{(\rho, \theta, \phi) \mid \alpha \le \theta \le \beta,\ c \le \phi \le d,\ g_1(\theta, \phi) \le \rho \le g_2(\theta, \phi)\}.$$

Here $g_1(\theta, \phi)$ and $g_2(\theta, \phi)$ are the distances from the origin to the inner and outer boundary surfaces in the direction given by $(\theta, \phi)$. Formula 3 is unchanged except that the $\rho$-limits become $g_1(\theta, \phi)$ and $g_2(\theta, \phi)$, so the $\rho$-integration must be done first.

The practical rule is short: reach for spherical coordinates when the boundary of the region is made of spheres centred at the origin and cones with vertex at the origin (and when the integrand involves $x^2 + y^2 + z^2$).

### Example 3 — A ball, and an integrand that only depends on distance

Evaluate $\displaystyle\iiint_B e^{(x^2+y^2+z^2)^{3/2}}\,dV$, where $B$ is the unit ball $B = \{(x, y, z) \mid x^2 + y^2 + z^2 \le 1\}$.

*Solution.* The boundary of $B$ is the sphere $\rho = 1$, so in spherical coordinates the ball is a wedge with constant limits:

$$B = \{(\rho, \theta, \phi) \mid 0 \le \rho \le 1,\ 0 \le \theta \le 2\pi,\ 0 \le \phi \le \pi\}.$$

The integrand also simplifies, because $x^2 + y^2 + z^2 = \rho^2$, so $(x^2+y^2+z^2)^{3/2} = (\rho^2)^{3/2} = \rho^3$. Formula 3 gives

$$\iiint_B e^{(x^2+y^2+z^2)^{3/2}}\,dV = \int_0^{\pi}\!\!\int_0^{2\pi}\!\!\int_0^1 e^{(\rho^2)^{3/2}}\rho^2\sin\phi\,d\rho\,d\theta\,d\phi.$$

All limits are constants and the integrand is a product of a function of $\phi$ alone and a function of $\rho$ alone, so the triple integral splits into three single integrals:

$$= \int_0^{\pi}\sin\phi\,d\phi\ \int_0^{2\pi}d\theta\ \int_0^1\rho^2 e^{\rho^3}\,d\rho.$$

The $\rho$-integral is a substitution $u = \rho^3$, $du = 3\rho^2\,d\rho$, which is exactly why the $\rho^2$ from $dV$ is so welcome:

$$\int_0^1\rho^2 e^{\rho^3}\,d\rho = \Big[\tfrac13 e^{\rho^3}\Big]_0^1 = \tfrac13(e - 1).$$

The other two are $\int_0^\pi\sin\phi\,d\phi = \big[-\cos\phi\big]_0^\pi = 2$ and $\int_0^{2\pi}d\theta = 2\pi$. Hence

$$\iiint_B e^{(x^2+y^2+z^2)^{3/2}}\,dV = (2)(2\pi)\cdot\tfrac13(e - 1) = \frac{4\pi}{3}(e - 1).$$

Two habits from this example are worth keeping. First, $\int_0^\pi\sin\phi\,d\phi\int_0^{2\pi}d\theta = 4\pi$ is the "total solid angle" of all directions; any integrand that depends only on $\rho$ over a ball gives $4\pi\int \rho^2 g(\rho)\,d\rho$. Second, the same structure is how probabilists handle radially symmetric densities: the three-dimensional standard normal density depends only on $\rho$, and its distance-from-origin distribution (the Maxwell distribution of molecular speeds) has density proportional to $\rho^2 e^{-\rho^2/2}$, the $\rho^2$ coming straight from $dV$. Exercise 44 is a cousin of this calculation.

> **Note.** Without spherical coordinates Example 3 would be hopeless. In rectangular coordinates the iterated integral is
> $$\int_{-1}^{1}\int_{-\sqrt{1-x^2}}^{\sqrt{1-x^2}}\int_{-\sqrt{1-x^2-y^2}}^{\sqrt{1-x^2-y^2}} e^{(x^2+y^2+z^2)^{3/2}}\,dz\,dy\,dx,$$
> where the innermost integral in $z$ already has no elementary antiderivative.

### Example 4 — Volume between a cone and a sphere (the "ice-cream cone")

Use spherical coordinates to find the volume of the solid that lies above the cone $z = \sqrt{x^2 + y^2}$ and below the sphere $x^2 + y^2 + z^2 = z$ (Figure 9).

> **Figure 9 — The solid of Example 4.** A cone $z = \sqrt{x^2+y^2}$ with vertex at the origin, opening at half-angle $\pi/4$ from the $z$-axis, capped by the sphere $x^2 + y^2 + z^2 = z$, which passes through the origin and reaches the top point $(0, 0, 1)$. The solid looks like an ice-cream cone.

```plot
{ "type": "3d", "title": "Figure 9 — Above z = √(x² + y²), below x² + y² + z² = z", "width": 440, "height": 380,
  "box": {"x": [-0.6, 0.6], "y": [-0.6, 0.6], "z": [0, 1.1]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 0.5], "grid": 20, "color": "#7fa9dc"},
    {"x": "cos(v)*sin(v)*cos(u)", "y": "cos(v)*sin(v)*sin(u)", "z": "cos(v)*cos(v)", "u": [0, 6.2832], "v": [0, 0.7854], "grid": 20, "color": "#5b8fd1", "opacity": 0.75}
  ],
  "points3d": [{"at": [0, 0, 1], "label": "(0, 0, 1)"}] }
```

*Solution.* First understand the sphere. Completing the square, $x^2 + y^2 + (z - \tfrac12)^2 = \tfrac14$, so it is the sphere of radius $\tfrac12$ centred at $(0, 0, \tfrac12)$, and it passes through the origin. Because it is not centred at the origin, its spherical equation is not $\rho = $ constant, but it is still simple. Substitute $x^2 + y^2 + z^2 = \rho^2$ and $z = \rho\cos\phi$:

$$\rho^2 = \rho\cos\phi \quad\Longrightarrow\quad \rho = \cos\phi$$

(dividing by $\rho$ loses only the origin, which also satisfies $\rho = \cos\phi$ at $\phi = \pi/2$).

Now the cone. Substitute Equations 1 into $z = \sqrt{x^2+y^2}$:

$$\rho\cos\phi = \sqrt{\rho^2\sin^2\phi\cos^2\theta + \rho^2\sin^2\phi\sin^2\theta} = \sqrt{\rho^2\sin^2\phi} = \rho\sin\phi,$$

using $\sin\phi \ge 0$ for $0 \le \phi \le \pi$. So $\sin\phi = \cos\phi$, that is, $\phi = \pi/4$. "Above the cone" means closer to the positive $z$-axis, i.e. $\phi \le \pi/4$. In each such direction a ray from the origin starts inside the solid and leaves through the sphere at $\rho = \cos\phi$. The solid is therefore

$$E = \{(\rho, \theta, \phi) \mid 0 \le \theta \le 2\pi,\ 0 \le \phi \le \pi/4,\ 0 \le \rho \le \cos\phi\}.$$

Figure 11 shows how integrating first in $\rho$, then $\phi$, then $\theta$ sweeps out $E$. The volume is

$$V(E) = \iiint_E dV = \int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^{\cos\phi}\rho^2\sin\phi\,d\rho\,d\phi\,d\theta.$$

Inner integral, with $\phi$ held fixed:

$$\int_0^{\cos\phi}\rho^2\sin\phi\,d\rho = \sin\phi\left[\frac{\rho^3}{3}\right]_{\rho=0}^{\rho=\cos\phi} = \frac{\sin\phi\cos^3\phi}{3}.$$

The $\theta$-integral contributes a factor $2\pi$, leaving

$$V(E) = \int_0^{2\pi}d\theta\int_0^{\pi/4}\frac{\sin\phi\cos^3\phi}{3}\,d\phi = \frac{2\pi}{3}\int_0^{\pi/4}\sin\phi\cos^3\phi\,d\phi.$$

With $u = \cos\phi$, $du = -\sin\phi\,d\phi$, the antiderivative is $-\tfrac14\cos^4\phi$:

$$V(E) = \frac{2\pi}{3}\left[-\frac{\cos^4\phi}{4}\right]_0^{\pi/4} = \frac{2\pi}{3}\cdot\frac14\left(1 - \left(\frac{1}{\sqrt2}\right)^4\right) = \frac{2\pi}{3}\cdot\frac14\cdot\frac34 = \frac{\pi}{8}.$$

Notice the order: $\rho$ must be innermost because its upper limit depends on $\phi$; the $\theta$-integral can go anywhere since nothing depends on $\theta$. Exercise 15 asks you to describe exactly this solid, and Exercise 35 is the same picture with a different sphere.

> **Figure 10 — Another view of the solid of Example 4.** A computer-drawn (Maple) rendering of the same ice-cream-cone solid, seen from a lower angle so that the conical underside and the spherical cap are both visible.

```plot
{ "type": "3d", "title": "Figure 10 — The solid of Example 4, another view", "width": 400, "height": 360,
  "box": {"x": [-0.6, 0.6], "y": [-0.6, 0.6], "z": [0, 1.1]}, "aspect": "equal", "view": {"azimuth": 30, "elevation": 8}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 0.5], "grid": 24, "color": "#d98b3a"},
    {"x": "cos(v)*sin(v)*cos(u)", "y": "cos(v)*sin(v)*sin(u)", "z": "cos(v)*cos(v)", "u": [0, 6.2832], "v": [0, 0.7854], "grid": 24, "color": "#e0b24a"}
  ] }
```

> **Figure 11 — How the integration sweeps out $E$.** Three panels. (a) With $\phi$ and $\theta$ fixed, $\rho$ runs from $0$ to $\cos\phi$: a single segment from the origin to the sphere. (b) With $\theta$ fixed, $\phi$ runs from $0$ to $\pi/4$: the segments fill a flat fan-shaped slice in a half-plane. (c) $\theta$ runs from $0$ to $2\pi$: the fan rotates about the $z$-axis and fills the whole solid.

```plot
{ "type": "3d", "title": "Figure 11(a) — ρ from 0 to cos φ (φ, θ fixed)", "width": 300, "height": 280,
  "box": {"x": [-0.6, 0.6], "y": [-0.6, 0.6], "z": [0, 1.1]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "cos(v)*sin(v)*cos(u)", "y": "cos(v)*sin(v)*sin(u)", "z": "cos(v)*cos(v)", "u": [0, 6.2832], "v": [0, 0.7854], "grid": 14, "color": "#c9d9ee", "opacity": 0.35}],
  "curves3d": [{"x": "t*cos(0.5)*sin(0.5)*cos(0.8)", "y": "t*cos(0.5)*sin(0.5)*sin(0.8)", "z": "t*cos(0.5)*cos(0.5)", "t": [0, 1], "color": "#24603a", "width": 3}] }
```

```plot
{ "type": "3d", "title": "Figure 11(b) — φ from 0 to π/4 (θ fixed)", "width": 300, "height": 280,
  "box": {"x": [-0.6, 0.6], "y": [-0.6, 0.6], "z": [0, 1.1]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "cos(v)*sin(v)*cos(u)", "y": "cos(v)*sin(v)*sin(u)", "z": "cos(v)*cos(v)", "u": [0, 6.2832], "v": [0, 0.7854], "grid": 14, "color": "#c9d9ee", "opacity": 0.35},
    {"x": "u*cos(v)*sin(v)*cos(0.8)", "y": "u*cos(v)*sin(v)*sin(0.8)", "z": "u*cos(v)*cos(v)", "u": [0, 1], "v": [0, 0.7854], "grid": 10, "color": "#24603a"}
  ] }
```

```plot
{ "type": "3d", "title": "Figure 11(c) — θ from 0 to 2π", "width": 300, "height": 280,
  "box": {"x": [-0.6, 0.6], "y": [-0.6, 0.6], "z": [0, 1.1]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 0.5], "grid": 18, "color": "#7fa9dc"},
    {"x": "cos(v)*sin(v)*cos(u)", "y": "cos(v)*sin(v)*sin(u)", "z": "cos(v)*cos(v)", "u": [0, 6.2832], "v": [0, 0.7854], "grid": 18, "color": "#5b8fd1"}
  ] }
```

### Choosing among rectangular, cylindrical and spherical

| Region boundary looks like | Use | Volume element |
|---|---|---|
| planes, boxes, graphs $z = f(x, y)$ over simple $xy$-regions | rectangular | $dV = dz\,dy\,dx$ |
| cylinders $x^2+y^2 = a^2$, paraboloids $z = x^2+y^2$, anything with an axis | cylindrical | $dV = r\,dz\,dr\,d\theta$ |
| spheres centred at the origin, cones with vertex at the origin | spherical | $dV = \rho^2\sin\phi\,d\rho\,d\theta\,d\phi$ |

In the table $r$ is the distance from the $z$-axis, $\rho$ the distance from the origin, $\theta$ the polar angle in the $xy$-plane and $\phi$ the angle from the positive $z$-axis. A paraboloid is *not* nice in spherical coordinates ($\rho\cos\phi = \rho^2\sin^2\phi$), which is why Exercise 37 is a cylindrical problem even though it sits among spherical ones.

---

*End of Unit 1 of Section 15.8. Unit 2 (08b) gives the full exercise set, Exercises 1–45.*
