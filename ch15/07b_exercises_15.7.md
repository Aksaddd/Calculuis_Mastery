# Section 15.7 — Exercises

*Covers p. 1004 of the book (PDF p. 1032), plus the Discovery Project on p. 1005. Full set: Exercises 1–29. Stewart moves from coordinate conversions, to recognizing surfaces and solids, to full triple integrals in cylindrical coordinates and applications; I keep his groupings and numbering, with the instructions stated in my own words and the mathematics exactly as given.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

Reminder of the tools (all from Unit 1): $x = r\cos\theta$, $y = r\sin\theta$, $z = z$; $r^2 = x^2 + y^2$, $\tan\theta = y/x$; and $dV = r\,dz\,dr\,d\theta$. Here $r$ is the distance to the $z$-axis, $\theta$ the polar angle of the projection on the $xy$-plane, and $z$ the height.

---

## Plotting and converting points (Exercises 1–4)

**1–2.** Plot the point with the given cylindrical coordinates, then find its rectangular coordinates.

**1.** (a) $(2, \pi/4, 1)$ (b) $(4, -\pi/3, 5)$

**2.** (a) $(1, \pi, e)$ (b) $(1, 3\pi/2, 2)$

**3–4.** Convert from rectangular to cylindrical coordinates.

**3.** `[HINT]` (a) $(-1, 1, 1)$ (b) $(-1, -\sqrt3, 2)$

**4.** (a) $(2\sqrt3, 2, -1)$ (b) $(4, -3, 2)$

---

## Surfaces in cylindrical coordinates (Exercises 5–10)

**5–6.** Give a verbal description of the surface with the given equation.

**5.** $\theta = \pi/4$ **6.** $r = 5$

**7–8.** Identify the surface with the given equation.

**7.** $z = 4 - r^2$ **8.** $2r^2 + z^2 = 1$

**9–10.** Rewrite the equations in cylindrical coordinates.

**9.** `[HINT]` (a) $z = x^2 + y^2$ (b) $x^2 + y^2 = 2y$

**10.** (a) $3x + 2y + z = 6$ (b) $-x^2 - y^2 + z^2 = 1$

---

## Solids described in cylindrical coordinates (Exercises 11–16)

**11–12.** Sketch the solid given by the inequalities.

**11.** $0 \le r \le 2$, $\ -\pi/2 \le \theta \le \pi/2$, $\ 0 \le z \le 1$

```plot
{ "type": "3d", "title": "Exercise 11 — the half-cylinder 0 ≤ r ≤ 2, −π/2 ≤ θ ≤ π/2, 0 ≤ z ≤ 1", "width": 440, "height": 340,
  "box": {"x": [0, 2.5], "y": [-2.5, 2.5], "z": [0, 1.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "2*cos(u)", "y": "2*sin(u)", "z": "v", "u": [-1.5708, 1.5708], "v": [0, 1], "grid": 18, "color": "#5b8fd1"},
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "1", "u": [-1.5708, 1.5708], "v": [0, 2], "grid": 12, "color": "#7fb069", "opacity": 0.6}] }
```

**12.** $0 \le \theta \le \pi/2$, $\ r \le z \le 2$

**13.** A cylindrical shell is 20 cm long, with inner radius 6 cm and outer radius 7 cm. Choose a suitable coordinate system, describe the shell by inequalities, and say how you placed the coordinate system relative to the shell.

**14.** `[GRAPH]` With a graphing device, draw the solid enclosed by the paraboloids $z = x^2 + y^2$ and $z = 5 - x^2 - y^2$.

**15–16.** Sketch the solid whose volume the integral represents, then evaluate the integral.

**15.** $\displaystyle\int_0^4\int_0^{2\pi}\int_r^4 r\,dz\,d\theta\,dr$ **16.** $\displaystyle\int_0^{\pi/2}\int_0^2\int_0^{9 - r^2} r\,dz\,dr\,d\theta$

---

## Triple integrals in cylindrical coordinates (Exercises 17–26)

**17–26.** Work these in cylindrical coordinates.

**17.** `[HINT]` Evaluate $\iiint_E \sqrt{x^2 + y^2}\,dV$, where $E$ is the region inside the cylinder $x^2 + y^2 = 16$ and between the planes $z = -5$ and $z = 4$.

**18.** Evaluate $\iiint_E (x^3 + xy^2)\,dV$, where $E$ is the first-octant solid beneath the paraboloid $z = 1 - x^2 - y^2$.

**19.** Evaluate $\iiint_E e^z\,dV$, where $E$ is bounded by the paraboloid $z = 1 + x^2 + y^2$, the cylinder $x^2 + y^2 = 5$, and the $xy$-plane.

**20.** Evaluate $\iiint_E x\,dV$, where $E$ is bounded by the planes $z = 0$ and $z = x + y + 5$ and by the cylinders $x^2 + y^2 = 4$ and $x^2 + y^2 = 9$.

**21.** `[HINT]` Evaluate $\iiint_E x^2\,dV$, where $E$ is the solid inside the cylinder $x^2 + y^2 = 1$, above the plane $z = 0$, and below the cone $z^2 = 4x^2 + 4y^2$.

**22.** Find the volume of the solid lying inside both the cylinder $x^2 + y^2 = 1$ and the sphere $x^2 + y^2 + z^2 = 4$.

**23.** (a) Find the volume of the region $E$ bounded by the paraboloids $z = x^2 + y^2$ and $z = 36 - 3x^2 - 3y^2$.
(b) Find the centroid of $E$ (its center of mass when the density is constant).

```plot
{ "type": "3d", "title": "Exercise 23 — z = x² + y² (below) and z = 36 − 3x² − 3y² (above), meeting where r = 3", "width": 460, "height": 380,
  "box": {"x": [-3.5, 3.5], "y": [-3.5, 3.5], "z": [0, 37]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "v*v", "u": [0, 6.2832], "v": [0, 3], "grid": 20, "color": "#e8b66a"},
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "36 - 3*v*v", "u": [0, 6.2832], "v": [0, 3], "grid": 20, "color": "#5b8fd1", "opacity": 0.55}] }
```

**24.** (a) Find the volume of the solid that the cylinder $r = a\cos\theta$ cuts out of the sphere of radius $a$ centered at the origin.
`[GRAPH]` (b) Illustrate the solid of part (a) by graphing the sphere and the cylinder together.

```plot
{ "type": "3d", "title": "Exercise 24(b) — sphere of radius a and cylinder r = a cos θ (a = 1)", "width": 460, "height": 380, "aspect": "equal",
  "box": {"x": [-1.2, 1.2], "y": [-1.2, 1.2], "z": [-1.2, 1.2]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "cos(u)*sin(v)", "y": "sin(u)*sin(v)", "z": "cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 22, "color": "#5b8fd1", "opacity": 0.3},
    {"x": "0.5 + 0.5*cos(u)", "y": "0.5*sin(u)", "z": "v", "u": [0, 6.2832], "v": [-1.1, 1.1], "grid": 22, "color": "#24603a", "opacity": 0.7}] }
```

**25.** Find the mass and center of mass of the solid $S$ bounded by the paraboloid $z = 4x^2 + 4y^2$ and the plane $z = a$ $(a > 0)$, if $S$ has constant density $K$.

**26.** Find the mass of the ball $B$ given by $x^2 + y^2 + z^2 \le a^2$ if the density at each point is proportional to its distance from the $z$-axis.

---

## Changing iterated integrals to cylindrical coordinates (Exercises 27–28)

**27–28.** Evaluate by converting to cylindrical coordinates.

**27.** $\displaystyle\int_{-2}^{2}\int_{-\sqrt{4 - y^2}}^{\sqrt{4 - y^2}}\int_{\sqrt{x^2 + y^2}}^{2} xz\,dz\,dx\,dy$

**28.** $\displaystyle\int_{-3}^{3}\int_{0}^{\sqrt{9 - x^2}}\int_{0}^{9 - x^2 - y^2} \sqrt{x^2 + y^2}\,dz\,dy\,dx$

---

## Application: the work to raise a mountain (Exercise 29)

**29.** Geologists studying how mountain ranges form estimate the work needed to lift a mountain's material up from sea level. Model a mountain as a right circular cone, and let $g(P)$ be the weight density of the material near a point $P$ and $h(P)$ the height of $P$.
(a) Write a definite integral giving the total work done in forming the mountain.
(b) Treat Mount Fuji as a right circular cone of radius 62,000 ft and height 12,400 ft, with constant density 200 lb/ft³. How much work went into forming it, assuming the land started at sea level?

> **Figure — Exercise 29: a mountain as a cone.** A roughly conical mountain sitting on a flat base, with a single interior point $P$ marked; $g(P)$ is the weight density there and $h(P)$ its height above sea level.

```plot
{ "type": "3d", "title": "Exercise 29 — cone of radius R and height H with an interior point P", "width": 440, "height": 360,
  "box": {"x": [-1.2, 1.2], "y": [-1.2, 1.2], "z": [0, 1.2]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v*cos(u)", "y": "v*sin(u)", "z": "1 - v", "u": [0, 6.2832], "v": [0, 1], "grid": 22, "color": "#c8a46a", "opacity": 0.7}],
  "points3d": [{"at": [0.2, 0.1, 0.4], "label": "P"}] }
```

---

## Discovery Project — The intersection of three cylinders (p. 1005)

Stewart closes the section with a project on the solid common to three circular cylinders of equal diameter whose axes meet at right angles (the "tricylinder", or Steinmetz solid of three cylinders). The tasks, in brief:

1. Carefully sketch the solid enclosed by $x^2 + y^2 = 1$, $x^2 + z^2 = 1$ and $y^2 + z^2 = 1$, showing the axes and labelling each face with the cylinder it lies on.
2. Find the volume of that solid.
3. `[CAS]` Use a computer algebra system to draw the edges of the solid.
4. Describe (with a sketch or computer graph) how the solid changes if the first cylinder's radius is not 1.
5. If the first cylinder is $x^2 + y^2 = a^2$ with $a < 1$, set up (without evaluating) a double integral for the volume; then do the same for $a > 1$.

> **Figure — The solid common to three perpendicular cylinders.** A rounded, cube-like solid centred at the origin; each of its curved faces lies on one of the three cylinders, and adjacent faces meet along elliptical edges.

```plot
{ "type": "3d", "title": "Discovery Project — x² + y² = 1, x² + z² = 1, y² + z² = 1 (the three cylinders)", "width": 460, "height": 380, "aspect": "equal",
  "box": {"x": [-1.3, 1.3], "y": [-1.3, 1.3], "z": [-1.3, 1.3]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [-1.2, 1.2], "grid": 20, "color": "#5b8fd1", "opacity": 0.3},
    {"x": "cos(u)", "y": "v", "z": "sin(u)", "u": [0, 6.2832], "v": [-1.2, 1.2], "grid": 20, "color": "#24603a", "opacity": 0.3},
    {"x": "v", "y": "cos(u)", "z": "sin(u)", "u": [0, 6.2832], "v": [-1.2, 1.2], "grid": 20, "color": "#7fb069", "opacity": 0.3}] }
```

Strategy note: by symmetry compute only the part in the first octant with $|y| \le x$ (one sixteenth of the solid), where the binding constraints are $x^2 + y^2 \le 1$ and $x^2 + z^2 \le 1$; cylindrical coordinates about the $z$-axis then give a short double integral. Sanity checks: the answer must be less than the two-cylinder (Steinmetz) solid's volume $16/3$ and more than the volume $4\pi/3$ of the unit ball, which fits inside all three cylinders.

---

## Study guide

The section is short, so the exercises carry most of the weight. A must-do list:

- **3 and 4(b)** — the quadrant check for $\theta$. If you only ever compute $\arctan(y/x)$, these will catch you.
- **7, 8, 9(b)** — translating between equations. 9(b) is the classic: $x^2 + y^2 = 2y$ becomes $r = 2\sin\theta$, a circle through the origin, which reappears in 24 as $r = a\cos\theta$.
- **15 or 16** — reading a solid off cylindrical limits; this is the reverse of what every later problem asks.
- **17, 19, 21** — the core skill: set up $E$ in $(r, \theta, z)$, attach $r$, integrate. 21 also needs $\cos^2\theta$ handled with a half-angle formula.
- **22 and 24** — volumes of solids carved from spheres; 24 is a test of choosing $\theta$-limits for an off-centre circle.
- **23 and 25** — centroids: symmetry kills $\bar x$ and $\bar y$, so only $\bar z$ needs an integral.
- **27, 28** — decode rectangular limits into a region before converting (the Example 4 recipe).
- **29** — a physical model: work = (weight density) × (height) integrated over volume; good preparation for Chapter 16's work integrals and for any problem where a "cost" depends on position.
