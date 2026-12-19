# Section 15.6 — Exercises

*Covers pp. 998–1000 of the book (PDF pp. 1026–1028). Full set: Exercises 1–53, followed by the Discovery Project "Volumes of Hyperspheres". Stewart groups them by task; I preserve his groupings and numbering exactly, with each problem's mathematical data in full and the instructions stated briefly.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Boxes and orders of integration (Exercises 1–2)

**1.** Redo Example 1, $\iiint_B xyz^2\,dV$ over $B = [0,1]\times[-1,2]\times[0,3]$, but integrate with respect to $y$ first, then $z$, then $x$.

**2.** Evaluate $\displaystyle\iiint_E (xz - y^3)\,dV$, where $E = \{(x, y, z) \mid -1 \le x \le 1,\; 0 \le y \le 2,\; 0 \le z \le 1\}$, in three different orders of integration.

## Evaluate the iterated integral (Exercises 3–8)

**3–8.** Evaluate the iterated integral.

**3.** $\displaystyle\int_0^1 \int_0^z \int_0^{x+z} 6xz\,dy\,dx\,dz$

**4.** $\displaystyle\int_0^1 \int_x^{2x} \int_0^{y} 2xyz\,dz\,dy\,dx$

**5.** $\displaystyle\int_0^3 \int_0^1 \int_0^{\sqrt{1-z^2}} z e^{y}\,dx\,dz\,dy$

**6.** $\displaystyle\int_0^1 \int_0^z \int_0^y z e^{-y^2}\,dx\,dy\,dz$

**7.** $\displaystyle\int_0^{\pi/2} \int_0^y \int_0^x \cos(x + y + z)\,dz\,dx\,dy$

**8.** $\displaystyle\int_0^{\sqrt{\pi}} \int_0^x \int_0^{xz} x^2 \sin y\,dy\,dz\,dx$

## Evaluate the triple integral (Exercises 9–18)

**9–18.** Evaluate the triple integral.

**9.** $\displaystyle\iiint_E 2x\,dV$, where $E = \{(x, y, z) \mid 0 \le y \le 2,\; 0 \le x \le \sqrt{4 - y^2},\; 0 \le z \le y\}$

**10.** $\displaystyle\iiint_E yz\cos(x^5)\,dV$, where $E = \{(x, y, z) \mid 0 \le x \le 1,\; 0 \le y \le x,\; x \le z \le 2x\}$

**11.** `[HINT]` $\displaystyle\iiint_E 6xy\,dV$, where $E$ lies under the plane $z = 1 + x + y$ and above the region of the $xy$-plane bounded by $y = \sqrt{x}$, $y = 0$ and $x = 1$

**12.** $\displaystyle\iiint_E y\,dV$, where $E$ is bounded by the planes $x = 0$, $y = 0$, $z = 0$ and $2x + 2y + z = 4$

**13.** $\displaystyle\iiint_E x^2 e^{y}\,dV$, where $E$ is bounded by the parabolic cylinder $z = 1 - y^2$ and the planes $z = 0$, $x = 1$ and $x = -1$

**14.** $\displaystyle\iiint_E xy\,dV$, where $E$ is bounded by the parabolic cylinders $y = x^2$ and $x = y^2$ and the planes $z = 0$ and $z = x + y$

**15.** $\displaystyle\iiint_T x^2\,dV$, where $T$ is the solid tetrahedron with vertices $(0,0,0)$, $(1,0,0)$, $(0,1,0)$, $(0,0,1)$

**16.** $\displaystyle\iiint_T xyz\,dV$, where $T$ is the solid tetrahedron with vertices $(0,0,0)$, $(1,0,0)$, $(1,1,0)$, $(1,0,1)$

**17.** $\displaystyle\iiint_E x\,dV$, where $E$ is bounded by the paraboloid $x = 4y^2 + 4z^2$ and the plane $x = 4$

**18.** $\displaystyle\iiint_E z\,dV$, where $E$ is the first-octant solid bounded by the cylinder $y^2 + z^2 = 9$ and the planes $x = 0$, $y = 3x$, $z = 0$

## Volumes by triple integrals (Exercises 19–23)

**19–22.** Find the volume of the solid with a triple integral.

**19.** `[HINT]` The tetrahedron cut off by the coordinate planes and the plane $2x + y + z = 4$

**20.** The solid bounded by the cylinder $y = x^2$ and the planes $z = 0$, $z = 4$, $y = 9$

**21.** The solid enclosed by the cylinder $x^2 + y^2 = 9$ and the planes $y + z = 5$ and $z = 1$

**22.** The solid enclosed by the paraboloid $x = y^2 + z^2$ and the plane $x = 16$

**23.** `[HINT]` (a) Write the volume of the first-octant wedge cut from the cylinder $y^2 + z^2 = 1$ by the planes $y = x$ and $x = 1$ as a triple integral.
`[CAS]` (b) Find its exact value, using the Table of Integrals (Reference Pages 6–10) or a computer algebra system.

## The Midpoint Rule for triple integrals (Exercises 24–26)

**24.** (a) The **Midpoint Rule for triple integrals** approximates $\iiint_B f\,dV$ over a box by the triple Riemann sum whose sample point in each sub-box $B_{ijk}$ is its centre $(\bar x_i, \bar y_j, \bar z_k)$. Use it to estimate $\displaystyle\iiint_B \sqrt{x^2 + y^2 + z^2}\,dV$, where $B$ is the cube $0 \le x \le 4$, $0 \le y \le 4$, $0 \le z \le 4$, split into eight equal cubes.
`[CAS]` (b) Approximate the same integral to the nearest integer with a computer algebra system and compare with (a).

**25–26.** Estimate the integral with the Midpoint Rule of Exercise 24, splitting $B$ into eight equal sub-boxes.

**25.** $\displaystyle\iiint_B \frac{1}{\ln(1 + x + y + z)}\,dV$, where $B = \{(x, y, z) \mid 0 \le x \le 4,\; 0 \le y \le 8,\; 0 \le z \le 4\}$

**26.** $\displaystyle\iiint_B \sin(xy^2z^3)\,dV$, where $B = \{(x, y, z) \mid 0 \le x \le 4,\; 0 \le y \le 2,\; 0 \le z \le 1\}$

## Sketching solids from iterated integrals (Exercises 27–28)

**27–28.** Sketch the solid whose volume the iterated integral gives.

**27.** `[HINT]` $\displaystyle\int_0^1 \int_0^{1-x} \int_0^{2-2z} dy\,dz\,dx$

**28.** $\displaystyle\int_0^2 \int_0^{2-y} \int_0^{4-y^2} dx\,dz\,dy$

## Six orders of integration (Exercises 29–36)

**29–32.** For the solid $E$ bounded by the given surfaces, write $\iiint_E f(x, y, z)\,dV$ as an iterated integral in all six orders.

**29.** $y = 4 - x^2 - 4z^2$, $\;y = 0$

**30.** $y^2 + z^2 = 9$, $\;x = -2$, $\;x = 2$

**31.** $y = x^2$, $\;z = 0$, $\;y + 2z = 4$

**32.** $x = 2$, $\;y = 2$, $\;z = 0$, $\;x + y - 2z = 2$

**33.** The figure shows the region of integration for
$$\int_0^1 \int_{\sqrt{x}}^1 \int_0^{1-y} f(x, y, z)\,dz\,dy\,dx.$$
Rewrite it as an equivalent iterated integral in each of the other five orders.

> **Figure (Exercise 33) — The region of integration.** A first-octant solid whose roof is the plane $z = 1 - y$ (sloping from height 1 at $y = 0$ down to 0 at $y = 1$) and whose curved side is the parabolic cylinder $y = \sqrt{x}$ (i.e. $x = y^2$); the trace $y = \sqrt x$ is marked in the $xy$-plane, the point $1$ is marked on each axis.

```plot
{ "type": "3d", "title": "Exercise 33 — 0 ≤ x ≤ 1, √x ≤ y ≤ 1, 0 ≤ z ≤ 1 − y", "width": 460, "height": 380,
  "box": {"x": [0, 1.2], "y": [0, 1.2], "z": [0, 1.2]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u*v*v", "y": "v", "z": "1 - v", "u": [0, 1], "v": [0, 1], "grid": 12, "color": "#5b8fd1"},
    {"x": "v*v", "y": "v", "z": "u*(1 - v)", "u": [0, 1], "v": [0, 1], "grid": 12, "color": "#a9c4e6"}
  ],
  "curves3d": [{"x": "t*t", "y": "t", "z": "0", "t": [0, 1], "color": "#24603a"}],
  "points3d": [{"at": [0, 0.3, 0.7], "label": "z = 1 − y"}, {"at": [0.64, 0.8, 0], "label": "y = √x"}] }
```

**34.** The figure shows the region of integration for
$$\int_0^1 \int_0^{1-x^2} \int_0^{1-x} f(x, y, z)\,dy\,dz\,dx.$$
Rewrite it as an equivalent iterated integral in each of the other five orders.

> **Figure (Exercise 34) — The region of integration.** A first-octant solid bounded above by the parabolic cylinder $z = 1 - x^2$ and on the right by the plane $y = 1 - x$; the line $y = 1 - x$ is marked in the $xy$-plane, and $1$ is marked on each axis.

```plot
{ "type": "3d", "title": "Exercise 34 — 0 ≤ x ≤ 1, 0 ≤ z ≤ 1 − x², 0 ≤ y ≤ 1 − x", "width": 460, "height": 380,
  "box": {"x": [0, 1.2], "y": [0, 1.2], "z": [0, 1.2]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u", "y": "v*(1 - u)", "z": "1 - u*u", "u": [0, 1], "v": [0, 1], "grid": 12, "color": "#5b8fd1"},
    {"x": "u", "y": "1 - u", "z": "v*(1 - u*u)", "u": [0, 1], "v": [0, 1], "grid": 12, "color": "#a9c4e6"}
  ],
  "points3d": [{"at": [0, 0.5, 1], "label": "z = 1 − x²"}, {"at": [0.5, 0.5, 0], "label": "y = 1 − x"}] }
```

**35–36.** Write five other iterated integrals equal to the given one.

**35.** `[HINT]` $\displaystyle\int_0^1 \int_y^1 \int_0^y f(x, y, z)\,dz\,dx\,dy$

**36.** $\displaystyle\int_0^1 \int_0^{x^2} \int_0^y f(x, y, z)\,dz\,dy\,dx$

## Mass and centre of mass (Exercises 37–40)

**37–40.** Find the mass and centre of mass of the solid $E$ with density $\rho$.

**37.** $E$ is the solid of Exercise 11; $\rho(x, y, z) = 2$

**38.** $E$ is bounded by the parabolic cylinder $z = 1 - y^2$ and the planes $x + z = 1$, $x = 0$, $z = 0$; $\rho(x, y, z) = 4$

**39.** `[HINT]` $E$ is the cube $0 \le x \le a$, $0 \le y \le a$, $0 \le z \le a$; $\rho(x, y, z) = x^2 + y^2 + z^2$

**40.** $E$ is the tetrahedron bounded by $x = 0$, $y = 0$, $z = 0$, $x + y + z = 1$; $\rho(x, y, z) = y$

## Moments of inertia, constant density (Exercises 41–44)

**41–44.** The solid has constant density $k$.

**41.** Find the moments of inertia of a cube of side $L$ with one vertex at the origin and three edges along the coordinate axes.

**42.** Find the moments of inertia of a rectangular brick of dimensions $a$, $b$, $c$ and mass $M$, centred at the origin with edges parallel to the axes.

**43.** Find the moment of inertia about the $z$-axis of the solid cylinder $x^2 + y^2 \le a^2$, $0 \le z \le h$.

**44.** Find the moment of inertia about the $z$-axis of the solid cone $\sqrt{x^2 + y^2} \le z \le h$.

## Set up only (Exercises 45–46)

**45–46.** Set up (do not evaluate) integrals for (a) the mass, (b) the centre of mass, (c) the moment of inertia about the $z$-axis.

**45.** The solid of Exercise 21; $\rho(x, y, z) = \sqrt{x^2 + y^2}$

**46.** The hemisphere $x^2 + y^2 + z^2 \le 1$, $z \ge 0$; $\rho(x, y, z) = \sqrt{x^2 + y^2 + z^2}$

## Computer algebra (Exercises 47–48)

**47.** `[CAS]` $E$ is the first-octant solid bounded by the cylinder $x^2 + y^2 = 1$ and the planes $y = z$, $x = 0$, $z = 0$, with density $\rho(x, y, z) = 1 + x + y + z$. With a CAS, find exactly: (a) the mass; (b) the centre of mass; (c) the moment of inertia about the $z$-axis.

**48.** `[CAS]` $E$ is the solid of Exercise 18 with density $\rho(x, y, z) = x^2 + y^2$. Find, to three decimal places: (a) the mass; (b) the centre of mass; (c) the moment of inertia about the $z$-axis.

## Joint densities (Exercises 49–50)

**49.** Random variables $X, Y, Z$ have joint density $f(x, y, z) = Cxyz$ for $0 \le x \le 2$, $0 \le y \le 2$, $0 \le z \le 2$, and $f = 0$ elsewhere.
(a) Find the constant $C$.
(b) Find $P(X \le 1,\; Y \le 1,\; Z \le 1)$.
(c) Find $P(X + Y + Z \le 1)$.

**50.** Random variables $X, Y, Z$ have joint density $f(x, y, z) = Ce^{-(0.5x + 0.2y + 0.1z)}$ for $x \ge 0$, $y \ge 0$, $z \ge 0$, and $f = 0$ elsewhere.
(a) Find the constant $C$.
(b) Find $P(X \le 1,\; Y \le 1)$.
(c) Find $P(X \le 1,\; Y \le 1,\; Z \le 1)$.

## Average value (Exercises 51–53)

**51–52.** The **average value** of $f(x, y, z)$ over a solid $E$ is
$$f_{\text{ave}} = \frac{1}{V(E)} \iiint_E f(x, y, z)\,dV,$$
where $V(E)$ is the volume of $E$ and $f$ the function being averaged. (If $\rho$ is a density, $\rho_{\text{ave}}$ is the average density of $E$.)

**51.** `[HINT]` Find the average value of $f(x, y, z) = xyz$ over the first-octant cube of side $L$ with one vertex at the origin and edges along the axes.

**52.** Find the average value of $f(x, y, z) = x^2 z + y^2 z$ over the region enclosed by the paraboloid $z = 1 - x^2 - y^2$ and the plane $z = 0$.

**53.** Find the region $E$ that makes $\displaystyle\iiint_E (1 - x^2 - 2y^2 - 3z^2)\,dV$ as large as possible.

---

## Discovery Project — Volumes of Hyperspheres

The project builds, dimension by dimension, the volume enclosed by a sphere of radius $r$ in $\mathbb{R}^n$:

1. Area of a circle of radius $r$ by a double integral, a trigonometric substitution, and Formula 64 of the Table of Integrals.
2. Volume of a ball of radius $r$ by a triple integral and a trigonometric substitution.
3. The hypervolume inside $x^2 + y^2 + z^2 + w^2 = r^2$ in $\mathbb{R}^4$ by a quadruple integral, using only trigonometric substitution and the reduction formulas for $\int \sin^n x\,dx$ or $\int \cos^n x\,dx$.
4. The volume inside a hypersphere of radius $r$ in $\mathbb{R}^n$ by an $n$-fold integral (the answer takes different forms for even and odd $n$).

*Strategy note.* Slice: the ball in $\mathbb{R}^n$ is a stack of balls in $\mathbb{R}^{n-1}$ of radius $\sqrt{r^2 - x_n^2}$, so $V_n(r) = \int_{-r}^{r} V_{n-1}\big(\sqrt{r^2 - t^2}\big)\,dt$, where $V_n(r)$ is the $n$-dimensional volume of the ball of radius $r$ and $t$ is the last coordinate. Since $V_{n-1}(\rho) = c_{n-1}\rho^{\,n-1}$ for a constant $c_{n-1}$, the substitution $t = r\sin\theta$ turns each step into a Wallis-type integral $\int \cos^n\theta\,d\theta$, which is where the even/odd split comes from. A surprising by-product: for fixed $r = 1$ the volume increases up to $n = 5$ and then tends to $0$ as $n \to \infty$, a fact behind the "curse of dimensionality" in high-dimensional statistics and Monte Carlo methods.

---

## Study guide

- **Must-do setups:** 11, 14, 17, 18 (describe the region, then pick the stacking direction); 17 is a twin of Example 3, so project onto the plane perpendicular to the paraboloid's axis.
- **Reordering:** 33–36 are the core skill of the section; do at least 33 and 35 completely, drawing the shadow on each coordinate plane.
- **Volumes:** 19, 21, 22 (22 wants polar coordinates in the $yz$-plane).
- **Physics:** 37, 39, 43 (43 is the standard $I_z = \tfrac12 Ma^2$ for a cylinder, worth knowing by heart).
- **Probability:** 49 and 50 (50 factors into three exponential distributions, so (b) and (c) are products of single integrals).
- **Numerical:** 24 to see the Midpoint Rule in 3-D; 53 is a short, elegant optimisation question about where an integrand is positive.
