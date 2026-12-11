# Section 15.8 — Exercises

*Covers pp. 1010–1011 of the book (PDF pp. 1038–1039). Full set: Exercises 1–45. Stewart groups them by task; I keep his groupings and numbering exactly, and state each problem with all its data (the longer word problems are restated compactly).*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

Throughout, $(\rho, \theta, \phi)$ are Stewart's spherical coordinates: $\rho$ is the distance from the origin, $\theta$ the polar angle in the $xy$-plane, $\phi$ the angle from the positive $z$-axis, and $x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$.

---

## Plotting points and converting coordinates (Exercises 1–4)

**1–2.** Plot the point with the given spherical coordinates, then find its rectangular coordinates.

**1.** `[HINT]` (a) $(1, 0, 0)$  (b) $(2, \pi/3, \pi/4)$

**2.** (a) $(5, \pi, \pi/2)$  (b) $(4, 3\pi/4, \pi/3)$

**3–4.** Convert from rectangular to spherical coordinates.

**3.** (a) $\left(1, \sqrt3, 2\sqrt3\right)$  (b) $(0, -1, -1)$

**4.** (a) $\left(0, \sqrt3, 1\right)$  (b) $\left(-1, 1, \sqrt6\right)$

---

## Surfaces and equations (Exercises 5–10)

**5–6.** Describe in words the surface with the given equation.

**5.** `[HINT]` $\phi = \pi/3$

**6.** $\rho = 3$

**7–8.** Identify the surface with the given equation.

**7.** $\rho = \sin\theta\sin\phi$

**8.** $\rho^2\left(\sin^2\phi\sin^2\theta + \cos^2\phi\right) = 9$

**9–10.** Write the equation in spherical coordinates.

**9.** (a) $z^2 = x^2 + y^2$  (b) $x^2 + z^2 = 9$

**10.** (a) $x^2 - 2x + y^2 + z^2 = 0$  (b) $x + 2y + 3z = 1$

---

## Solids described by inequalities (Exercises 11–16)

**11–14.** Sketch the solid described by the inequalities.

**11.** $\rho \le 2, \quad 0 \le \phi \le \pi/2, \quad 0 \le \theta \le \pi/2$

**12.** $2 \le \rho \le 3, \quad \pi/2 \le \phi \le \pi$

**13.** $\rho \le 1, \quad 3\pi/4 \le \phi \le \pi$

**14.** $\rho \le 2, \quad \rho \le \csc\phi$

**15.** A solid lies above the cone $z = \sqrt{x^2 + y^2}$ and below the sphere $x^2 + y^2 + z^2 = z$. Describe it by inequalities in spherical coordinates. *(This is the solid of Example 4.)*

**16.** (a) A hollow ball has outer diameter 30 cm and wall thickness 0.5 cm. Give inequalities describing it, and explain where you put the coordinate system.
(b) The ball is cut in half. Give inequalities describing one half.

---

## Sketch and evaluate (Exercises 17–18)

**17–18.** Sketch the solid whose volume is given by the integral, and evaluate the integral.

**17.** `[HINT]` $\displaystyle\int_0^{\pi/6}\!\!\int_0^{\pi/2}\!\!\int_0^{3}\rho^2\sin\phi\,d\rho\,d\theta\,d\phi$

**18.** $\displaystyle\int_0^{2\pi}\!\!\int_{\pi/2}^{\pi}\!\!\int_1^{2}\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$

---

## Set up an integral over a pictured solid (Exercises 19–20)

**19–20.** Set up the triple integral of an arbitrary continuous function $f(x, y, z)$, in cylindrical or spherical coordinates, over the solid shown.

**19.** *[Graph: a quarter of a solid circular cylinder in the first octant: radius 3 (marked along the $x$-axis), height 2 (marked on the $z$-axis), bounded by the $xz$- and $yz$-planes.]*

> **Figure (Exercise 19) — The solid.** First-octant quarter of the cylinder $x^2 + y^2 \le 9$ between $z = 0$ and $z = 2$; my reading of the book's picture.

```plot
{ "type": "3d", "title": "Exercise 19 — 0 ≤ r ≤ 3, 0 ≤ θ ≤ π/2, 0 ≤ z ≤ 2", "width": 400, "height": 340,
  "box": {"x": [0, 3.5], "y": [0, 3.5], "z": [0, 3]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "3*cos(u)", "y": "3*sin(u)", "z": "v", "u": [0, 1.5708], "v": [0, 2], "grid": 16, "color": "#5b8fd1"},
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "2", "u": [0, 1.5708], "v": [0, 3], "grid": 12, "color": "#7fa9dc"},
    {"x": "u", "y": "0", "z": "v", "u": [0, 3], "v": [0, 2], "grid": 6, "color": "#a9c4e6"},
    {"x": "0", "y": "u", "z": "v", "u": [0, 3], "v": [0, 2], "grid": 6, "color": "#a9c4e6"}
  ],
  "points3d": [{"at": [3, 0, 0], "label": "3"}, {"at": [0, 0, 2], "label": "2"}] }
```

**20.** *[Graph: a thick hemispherical shell between radii 1 and 2 above the $xy$-plane, with the quarter over the first quadrant cut away so the inner sphere shows; 1 and 2 are marked on the $x$-axis.]*

> **Figure (Exercise 20) — The solid.** The shell $1 \le \rho \le 2$, $0 \le \phi \le \pi/2$, with the part in the first octant removed ($\pi/2 \le \theta \le 2\pi$); my reading of the book's picture.

```plot
{ "type": "3d", "title": "Exercise 20 — 1 ≤ ρ ≤ 2, 0 ≤ φ ≤ π/2, π/2 ≤ θ ≤ 2π", "width": 420, "height": 360,
  "box": {"x": [-2.2, 2.2], "y": [-2.2, 2.2], "z": [0, 2.2]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "2*sin(v)*cos(u)", "y": "2*sin(v)*sin(u)", "z": "2*cos(v)", "u": [1.5708, 6.2832], "v": [0, 1.5708], "grid": 24, "color": "#5b8fd1"},
    {"x": "sin(v)*cos(u)", "y": "sin(v)*sin(u)", "z": "cos(v)", "u": [1.5708, 6.2832], "v": [0, 1.5708], "grid": 18, "color": "#7fa9dc"},
    {"x": "0", "y": "u*sin(v)", "z": "u*cos(v)", "u": [1, 2], "v": [0, 1.5708], "grid": 8, "color": "#a9c4e6"},
    {"x": "u*sin(v)", "y": "0", "z": "u*cos(v)", "u": [1, 2], "v": [0, 1.5708], "grid": 8, "color": "#a9c4e6"}
  ],
  "points3d": [{"at": [1, 0, 0], "label": "1"}, {"at": [2, 0, 0], "label": "2"}] }
```

---

## Use spherical coordinates (Exercises 21–34)

**21–34.** Use spherical coordinates.

**21.** `[HINT]` Evaluate $\displaystyle\iiint_B (x^2 + y^2 + z^2)^2\,dV$, where $B$ is the ball centred at the origin with radius 5.

**22.** Evaluate $\displaystyle\iiint_H (9 - x^2 - y^2)\,dV$, where $H$ is the solid hemisphere $x^2 + y^2 + z^2 \le 9$, $z \ge 0$.

**23.** Evaluate $\displaystyle\iiint_E z\,dV$, where $E$ is the first-octant region between the spheres $x^2 + y^2 + z^2 = 1$ and $x^2 + y^2 + z^2 = 4$.

**24.** Evaluate $\displaystyle\iiint_E e^{\sqrt{x^2+y^2+z^2}}\,dV$, where $E$ is the first-octant part of the ball enclosed by $x^2 + y^2 + z^2 = 9$.

**25.** Evaluate $\displaystyle\iiint_E x^2\,dV$, where $E$ is bounded by the $xz$-plane and the hemispheres $y = \sqrt{9 - x^2 - z^2}$ and $y = \sqrt{16 - x^2 - z^2}$.

**26.** Evaluate $\displaystyle\iiint_E xyz\,dV$, where $E$ lies between the spheres $\rho = 2$ and $\rho = 4$ and above the cone $\phi = \pi/3$.

**27.** Find the volume of the part of the ball $\rho \le a$ between the cones $\phi = \pi/6$ and $\phi = \pi/3$.

**28.** Find the average distance from a point of a ball of radius $a$ to its centre.

**29.** (a) Find the volume of the solid above the cone $\phi = \pi/3$ and below the sphere $\rho = 4\cos\phi$.
(b) Find the centroid of that solid.

**30.** `[HINT]` Find the volume of the solid inside the sphere $x^2 + y^2 + z^2 = 4$, above the $xy$-plane, and below the cone $z = \sqrt{x^2 + y^2}$.

**31.** Find the centroid of the solid in Exercise 25.

**32.** A solid hemisphere $H$ of radius $a$ has density at each point proportional to the distance from the centre of its base.
(a) Find the mass of $H$.
(b) Find its centre of mass.
(c) Find its moment of inertia about its axis.

**33.** (a) Find the centroid of a solid homogeneous hemisphere of radius $a$.
(b) Find the moment of inertia of that solid about a diameter of its base.

**34.** Find the mass and centre of mass of a solid hemisphere of radius $a$ whose density at each point is proportional to the distance from the base.

---

## Cylindrical or spherical, your choice (Exercises 35–38)

**35–38.** Use cylindrical or spherical coordinates, whichever seems more appropriate.

**35.** `[HINT]` Find the volume and centroid of the solid $E$ above the cone $z = \sqrt{x^2 + y^2}$ and below the sphere $x^2 + y^2 + z^2 = 1$.

**36.** Two planes meet along a diameter of a sphere of radius $a$ at an angle of $\pi/6$. Find the volume of the smaller wedge they cut from the sphere.

**37.** `[CAS]` Evaluate $\displaystyle\iiint_E z\,dV$, where $E$ lies above the paraboloid $z = x^2 + y^2$ and below the plane $z = 2y$. Use the Table of Integrals (Reference Pages 6–10) or a computer algebra system for the final integral.

**38.** `[GRAPH]` (a) Find the volume enclosed by the torus $\rho = \sin\phi$.
(b) Draw the torus with a computer.

---

## Change to spherical coordinates (Exercises 39–40)

**39–40.** Evaluate the integral by changing to spherical coordinates.

**39.** $\displaystyle\int_0^1\!\!\int_0^{\sqrt{1-x^2}}\!\!\int_{\sqrt{x^2+y^2}}^{\sqrt{2-x^2-y^2}} xy\,dz\,dy\,dx$

**40.** $\displaystyle\int_{-a}^{a}\!\!\int_{-\sqrt{a^2-y^2}}^{\sqrt{a^2-y^2}}\!\!\int_{-\sqrt{a^2-x^2-y^2}}^{\sqrt{a^2-x^2-y^2}} \left(x^2z + y^2z + z^3\right)dz\,dx\,dy$

---

## Further problems (Exercises 41–45)

**41.** `[GRAPH]` With a graphing device, draw a silo made of a cylinder of radius 3 and height 10 topped by a hemisphere.

**42.** *(Great-circle distance.)* Put the origin at the centre of the earth, the positive $z$-axis through the North Pole, and the positive $x$-axis through the point where the Greenwich meridian crosses the equator. For a point $P$ in the Northern Hemisphere with spherical coordinates $(\rho, \theta, \phi)$, its latitude is $\alpha = 90^\circ - \phi^\circ$ and its longitude is $\beta = 360^\circ - \theta^\circ$ (west longitude). Using an earth radius of 3960 mi, find the great-circle distance from Los Angeles (lat. $34.06^\circ$ N, long. $118.25^\circ$ W) to Montréal (lat. $45.50^\circ$ N, long. $73.60^\circ$ W). A *great circle* is the intersection of the sphere with a plane through its centre.

**43.** `[CAS]` Surfaces $\rho = 1 + \tfrac15\sin m\theta\,\sin n\phi$ have been used to model tumours. The "bumpy sphere" with $m = 6$ and $n = 5$ is shown. Find the volume it encloses with a computer algebra system.

> **Figure (Exercise 43) — The bumpy sphere $\rho = 1 + \tfrac15\sin 6\theta\sin 5\phi$.** A roughly spherical surface of radius about 1 covered in regular bulges and dimples: 6 full oscillations around each horizontal circle and 5 half-waves from pole to pole.

```plot
{ "type": "3d", "title": "Exercise 43 — ρ = 1 + (1/5) sin 6θ sin 5φ", "width": 400, "height": 380,
  "box": {"x": [-1.25, 1.25], "y": [-1.25, 1.25], "z": [-1.25, 1.25]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "(1 + 0.2*sin(6*u)*sin(5*v))*sin(v)*cos(u)", "y": "(1 + 0.2*sin(6*u)*sin(5*v))*sin(v)*sin(u)", "z": "(1 + 0.2*sin(6*u)*sin(5*v))*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 48, "color": "#c46aa8"}] }
```

**44.** Show that
$$\int_{-\infty}^{\infty}\!\int_{-\infty}^{\infty}\!\int_{-\infty}^{\infty}\sqrt{x^2+y^2+z^2}\;e^{-(x^2+y^2+z^2)}\,dx\,dy\,dz = 2\pi.$$
(This improper integral means the limit of the integral over a solid ball centred at the origin as its radius grows without bound.)

**45.** *(The exact volume of a spherical wedge.)*
(a) With cylindrical coordinates, show that the solid bounded above by the sphere $r^2 + z^2 = a^2$ and below by the cone $z = r\cot\phi_0$ (that is, $\phi = \phi_0$), where $0 < \phi_0 < \pi/2$, has volume
$$V = \frac{2\pi a^3}{3}\left(1 - \cos\phi_0\right).$$
(b) Deduce that the spherical wedge $\rho_1 \le \rho \le \rho_2$, $\theta_1 \le \theta \le \theta_2$, $\phi_1 \le \phi \le \phi_2$ has volume
$$\Delta V = \frac{\rho_2^3 - \rho_1^3}{3}\left(\cos\phi_1 - \cos\phi_2\right)\left(\theta_2 - \theta_1\right).$$
(c) Use the Mean Value Theorem to write the volume in (b) as
$$\Delta V = \tilde\rho^{\,2}\sin\tilde\phi\;\Delta\rho\,\Delta\theta\,\Delta\phi,$$
where $\tilde\rho$ is between $\rho_1$ and $\rho_2$, $\tilde\phi$ is between $\phi_1$ and $\phi_2$, $\Delta\rho = \rho_2 - \rho_1$, $\Delta\theta = \theta_2 - \theta_1$ and $\Delta\phi = \phi_2 - \phi_1$. *(This is the fact used in the text to make the Riemann-sum derivation of Formula 3 exact.)*

---

## Study guide

**Must-do list.**

- **3, 4** — rectangular to spherical. These train the one real trap: $\phi = \arccos(z/\rho)$ is unambiguous, but $\theta$ must be checked against the signs of $x$ and $y$ (compare Example 2).
- **9, 10** — translating equations. Some equations collapse to "$\phi$ = constant" (cones), others to $\rho$ as a function of the angles; the off-centre sphere in 10(a) yields to the same divide-by-$\rho$ trick as Example 4.
- **14** — $\rho \le \csc\phi$ is $\rho\sin\phi \le 1$, i.e. $r \le 1$: a cylinder in disguise. Recognising cylinders and planes in spherical form is a skill you will need for limits.
- **17** — reading a solid off its limits ($\phi \le \pi/6$ is a narrow ice-cream cone of a ball of radius 3).
- **21, 24, 28** — radial integrands over balls: each reduces to $(\text{angular factor}) \times \int \rho^2 g(\rho)\,d\rho$. Exercise 28 is the probabilistic "expected distance" of a uniformly random point; the answer $\tfrac34 a$ says most of a ball's volume is near its surface.
- **26** — an odd integrand over a symmetric region; check symmetry in $\theta$ before integrating anything.
- **29, 35** — volume and centroid of cone-and-sphere solids; with symmetry only $\bar z$ is needed.
- **32–34** — mass, centre of mass and moment of inertia of hemispheres; note how "distance from the centre" ($\rho$) and "distance from the base" ($z = \rho\cos\phi$) give different density functions.
- **37** — a warning: a paraboloid and a tilted plane are a cylindrical problem, not a spherical one.
- **44** — the radial version of the Gaussian integral; it is the computation behind the mean of the Maxwell speed distribution in statistical mechanics.
- **45** — completes the theory in the text; worth doing once to see where $\rho^2\sin\phi$ really comes from.

**Common errors.** Forgetting $\rho^2\sin\phi$ in $dV$; swapping $\theta$ and $\phi$ (physics convention); taking $\phi$ beyond $\pi$; using $0 \le \phi \le \pi/2$ for a full ball; putting $\rho$ anywhere but innermost when its limit depends on $\phi$.

---

*End of Unit 2 of Section 15.8. Section 15.9 continues with change of variables in multiple integrals.*
