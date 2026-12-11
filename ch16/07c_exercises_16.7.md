# Section 16.7 — Exercises

*Covers pp. 1091–1092 of the book (PDF pp. 1119–1120). Full set: Exercises 1–47. Stewart groups them by task; I preserve his groupings and numbering exactly. The prose of each instruction is restated briefly in my own words; the mathematics is given in full.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Estimating surface integrals with Riemann sums (Exercises 1–4)

**1.** $S$ is the surface of the box bounded by the planes $x = 0$, $x = 2$, $y = 0$, $y = 4$, $z = 0$, $z = 6$. Estimate $\iint_S e^{-0.1(x + y + z)}\,dS$ with a Riemann sum as in Definition 1, using the six faces of the box as the patches $S_{ij}$ and the center of each face as the sample point $P_{ij}^*$.

**2.** $S$ is the cylinder $x^2 + y^2 = 1$, $-1 \le z \le 1$, together with its top and bottom disks. A continuous function $f$ is known to satisfy
$$f(\pm1, 0, 0) = 2, \qquad f(0, \pm1, 0) = 3, \qquad f(0, 0, \pm1) = 4.$$
Estimate $\iint_S f(x, y, z)\,dS$ by a Riemann sum whose patches are four quarter-cylinders plus the top and bottom disks.

**3.** $H$ is the hemisphere $x^2 + y^2 + z^2 = 50$, $z \ge 0$, and $f$ is continuous with $f(3, 4, 5) = 7$, $f(3, -4, 5) = 8$, $f(-3, 4, 5) = 9$, $f(-3, -4, 5) = 12$. Split $H$ into four patches and estimate $\iint_H f(x, y, z)\,dS$.

**4.** `[HINT]` Let $f(x, y, z) = g\left(\sqrt{x^2 + y^2 + z^2}\right)$, where $g$ is a function of one variable with $g(2) = -5$. Evaluate $\iint_S f(x, y, z)\,dS$, where $S$ is the sphere $x^2 + y^2 + z^2 = 4$.

---

## Surface integrals of scalar functions (Exercises 5–18)

**5–18.** Evaluate the surface integral.

**5.** `[HINT]` $\displaystyle\iint_S x^2yz\,dS$, where $S$ is the part of the plane $z = 1 + 2x + 3y$ above the rectangle $[0, 3]\times[0, 2]$

**6.** $\displaystyle\iint_S xy\,dS$, where $S$ is the triangular region with vertices $(1, 0, 0)$, $(0, 2, 0)$, $(0, 0, 2)$

**7.** $\displaystyle\iint_S yz\,dS$, where $S$ is the part of the plane $x + y + z = 1$ in the first octant

**8.** $\displaystyle\iint_S y\,dS$, where $S$ is the surface $z = \tfrac23\left(x^{3/2} + y^{3/2}\right)$, $0 \le x \le 1$, $0 \le y \le 1$

**9.** $\displaystyle\iint_S yz\,dS$, where $S$ has parametric equations $x = u^2$, $y = u\sin v$, $z = u\cos v$, $0 \le u \le 1$, $0 \le v \le \pi/2$

**10.** $\displaystyle\iint_S \sqrt{1 + x^2 + y^2}\,dS$, where $S$ is the helicoid $\mathbf r(u, v) = u\cos v\,\mathbf i + u\sin v\,\mathbf j + v\,\mathbf k$, $0 \le u \le 1$, $0 \le v \le \pi$

**11.** $\displaystyle\iint_S x^2z^2\,dS$, where $S$ is the part of the cone $z^2 = x^2 + y^2$ between the planes $z = 1$ and $z = 3$

**12.** $\displaystyle\iint_S z\,dS$, where $S$ is the surface $x = y + 2z^2$, $0 \le y \le 1$, $0 \le z \le 1$

**13.** $\displaystyle\iint_S y\,dS$, where $S$ is the part of the paraboloid $y = x^2 + z^2$ inside the cylinder $x^2 + z^2 = 4$

**14.** $\displaystyle\iint_S y^2\,dS$, where $S$ is the part of the sphere $x^2 + y^2 + z^2 = 4$ inside the cylinder $x^2 + y^2 = 1$ and above the $xy$-plane

**15.** `[HINT]` $\displaystyle\iint_S (x^2z + y^2z)\,dS$, where $S$ is the hemisphere $x^2 + y^2 + z^2 = 4$, $z \ge 0$

**16.** $\displaystyle\iint_S xz\,dS$, where $S$ is the boundary of the region enclosed by the cylinder $y^2 + z^2 = 9$ and the planes $x = 0$ and $x + y = 5$

**17.** $\displaystyle\iint_S (z + x^2y)\,dS$, where $S$ is the part of the cylinder $y^2 + z^2 = 1$ between the planes $x = 0$ and $x = 3$ in the first octant

**18.** $\displaystyle\iint_S (x^2 + y^2 + z^2)\,dS$, where $S$ is the part of the cylinder $x^2 + y^2 = 9$ between the planes $z = 0$ and $z = 2$, together with its top and bottom disks

---

## Flux of a vector field (Exercises 19–30)

**19–30.** Evaluate $\iint_S \mathbf F\cdot d\mathbf S$ (the flux of $\mathbf F$ across $S$) for the given field and oriented surface. Closed surfaces get the positive (outward) orientation.

**19.** `[HINT]` $\mathbf F(x, y, z) = xy\,\mathbf i + yz\,\mathbf j + zx\,\mathbf k$; $S$ is the part of the paraboloid $z = 4 - x^2 - y^2$ above the square $0 \le x \le 1$, $0 \le y \le 1$, oriented upward

**20.** $\mathbf F(x, y, z) = y\,\mathbf i - x\,\mathbf j + z^2\,\mathbf k$; $S$ is the helicoid of Exercise 10, oriented upward

**21.** $\mathbf F(x, y, z) = xze^y\,\mathbf i - xze^y\,\mathbf j + z\,\mathbf k$; $S$ is the part of the plane $x + y + z = 1$ in the first octant, oriented downward

**22.** $\mathbf F(x, y, z) = x\,\mathbf i + y\,\mathbf j + z^4\,\mathbf k$; $S$ is the part of the cone $z = \sqrt{x^2 + y^2}$ below the plane $z = 1$, oriented downward

**23.** $\mathbf F(x, y, z) = x\,\mathbf i - z\,\mathbf j + y\,\mathbf k$; $S$ is the part of the sphere $x^2 + y^2 + z^2 = 4$ in the first octant, oriented toward the origin

**24.** $\mathbf F(x, y, z) = xz\,\mathbf i + x\,\mathbf j + y\,\mathbf k$; $S$ is the hemisphere $x^2 + y^2 + z^2 = 25$, $y \ge 0$, oriented in the direction of the positive $y$-axis

**25.** `[HINT]` $\mathbf F(x, y, z) = y\,\mathbf j - z\,\mathbf k$; $S$ consists of the paraboloid $y = x^2 + z^2$, $0 \le y \le 1$, and the disk $x^2 + z^2 \le 1$, $y = 1$

**26.** $\mathbf F(x, y, z) = xy\,\mathbf i + 4x^2\,\mathbf j + yz\,\mathbf k$; $S$ is the surface $z = xe^y$, $0 \le x \le 1$, $0 \le y \le 1$, oriented upward

**27.** $\mathbf F(x, y, z) = x\,\mathbf i + 2y\,\mathbf j + 3z\,\mathbf k$; $S$ is the cube with vertices $(\pm1, \pm1, \pm1)$

**28.** $\mathbf F(x, y, z) = x\,\mathbf i + y\,\mathbf j + 5\,\mathbf k$; $S$ is the boundary of the region enclosed by the cylinder $x^2 + z^2 = 1$ and the planes $y = 0$ and $x + y = 2$

**29.** $\mathbf F(x, y, z) = x^2\,\mathbf i + y^2\,\mathbf j + z^2\,\mathbf k$; $S$ is the boundary of the solid half-cylinder $0 \le z \le \sqrt{1 - y^2}$, $0 \le x \le 2$

**30.** $\mathbf F(x, y, z) = y\,\mathbf i + (z - y)\,\mathbf j + x\,\mathbf k$; $S$ is the surface of the tetrahedron with vertices $(0, 0, 0)$, $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$

---

## Computer algebra problems (Exercises 31–34)

**31.** `[CAS]` Evaluate $\iint_S xyz\,dS$ to four decimal places, where $S$ is the surface $z = xy$, $0 \le x \le 1$, $0 \le y \le 1$.

**32.** `[CAS]` Find the exact value of $\iint_S x^2yz\,dS$, where $S$ is the surface of Exercise 31.

**33.** `[CAS]` Find $\iint_S x^2y^2z^2\,dS$ to four decimal places, where $S$ is the part of the paraboloid $z = 3 - 2x^2 - y^2$ above the $xy$-plane.

**34.** `[CAS]` Find the flux of
$$\mathbf F(x, y, z) = \sin(xyz)\,\mathbf i + x^2y\,\mathbf j + z^2e^{x/5}\,\mathbf k$$
across the part of the cylinder $4y^2 + z^2 = 4$ above the $xy$-plane and between the planes $x = -2$ and $x = 2$, oriented upward. Illustrate by having the CAS draw the cylinder and the vector field together.

---

## Formulas for other orientations (Exercises 35–36)

**35.** Derive a formula for $\iint_S \mathbf F\cdot d\mathbf S$, analogous to Formula 10, when $S$ is given by $y = h(x, z)$ and $\mathbf n$ is the unit normal pointing to the left.

**36.** Derive a formula for $\iint_S \mathbf F\cdot d\mathbf S$, analogous to Formula 10, when $S$ is given by $x = k(y, z)$ and $\mathbf n$ is the unit normal pointing forward (toward the viewer, with the axes drawn in the usual way).

---

## Applications: mass, moments, fluid flow, Gauss's Law, heat flow (Exercises 37–47)

**37.** `[HINT]` Find the center of mass of the hemisphere $x^2 + y^2 + z^2 = a^2$, $z \ge 0$, assuming constant density.

**38.** A thin funnel has the shape of the cone $z = \sqrt{x^2 + y^2}$, $1 \le z \le 4$, and density $\rho(x, y, z) = 10 - z$. Find its mass.

**39.** (a) Write an integral for the moment of inertia $I_z$ about the $z$-axis of a thin sheet shaped like a surface $S$ with density function $\rho$.
(b) Find $I_z$ for the funnel of Exercise 38.

**40.** $S$ is the part of the sphere $x^2 + y^2 + z^2 = 25$ above the plane $z = 4$, with constant density $k$. Find (a) its center of mass and (b) its moment of inertia about the $z$-axis.

**41.** A fluid of density $870\ \mathrm{kg/m^3}$ flows with velocity $\mathbf v = z\,\mathbf i + y^2\,\mathbf j + x^2\,\mathbf k$ ($x, y, z$ in metres, components of $\mathbf v$ in metres per second). Find the rate of outward flow through the cylinder $x^2 + y^2 = 4$, $0 \le z \le 1$.

**42.** Seawater of density $1025\ \mathrm{kg/m^3}$ flows with velocity $\mathbf v = y\,\mathbf i + x\,\mathbf j$ (metres and metres per second). Find the rate of outward flow through the hemisphere $x^2 + y^2 + z^2 = 9$, $z \ge 0$.

**43.** Use Gauss's Law to find the charge inside the solid hemisphere $x^2 + y^2 + z^2 \le a^2$, $z \ge 0$, when the electric field is
$$\mathbf E(x, y, z) = x\,\mathbf i + y\,\mathbf j + 2z\,\mathbf k.$$

**44.** Use Gauss's Law to find the charge enclosed by the cube with vertices $(\pm1, \pm1, \pm1)$ when the electric field is
$$\mathbf E(x, y, z) = x\,\mathbf i + y\,\mathbf j + z\,\mathbf k.$$

**45.** `[HINT]` A substance has conductivity $K = 6.5$, and its temperature at $(x, y, z)$ is $u(x, y, z) = 2y^2 + 2z^2$. Find the rate of heat flow inward across the cylindrical surface $y^2 + z^2 = 6$, $0 \le x \le 4$.

**46.** In a ball with conductivity $K$, the temperature at a point is inversely proportional to its distance from the center. Find the rate of heat flow across a sphere $S$ of radius $a$ centered at the center of the ball.

**47.** An inverse square field has the form $\mathbf F(\mathbf r) = c\,\mathbf r/\lvert\mathbf r\rvert^3$ for a constant $c$, where $\mathbf r = x\,\mathbf i + y\,\mathbf j + z\,\mathbf k$. Show that the flux of $\mathbf F$ across a sphere centered at the origin does not depend on the sphere's radius.

---

## Study guide

**Must-do list.**

- **4 and 46–47** (symmetry shortcuts). On a sphere centered at the origin, anything that depends only on $\lvert\mathbf r\rvert$ is constant, and a radial field has constant normal component. The integral collapses to "constant × area". Recognizing this saves pages of computation and is exactly the idea behind Gauss's Law for a point charge.
- **5, 7, 8, 12** (graphs, Formula 4). Pure drill on the square-root stretching factor. In 12 the surface is a graph over the $yz$-plane, so you must project there, not onto the $xy$-plane.
- **9, 10, 11, 15** (parametric surfaces, Formula 2). Practice computing $\lvert\mathbf r_u\times\mathbf r_v\rvert$ for a paraboloid-type surface, the helicoid, a cone and a sphere. In 15, $x^2 + y^2$ simplifies nicely in spherical coordinates.
- **16, 18** (piecewise-smooth surfaces, as in Example 3). Learn to list the pieces and choose a parametrization for each.
- **19, 21, 22** (flux through graphs, Formula 10, with both upward and downward orientations). Getting the sign right is the skill being tested.
- **23, 24** (flux through spheres with a prescribed orientation). Decide whether $\mathbf r_\phi\times\mathbf r_\theta$ points the way you were told, or project onto the $xz$-plane in 24.
- **25, 27, 29, 30** (flux through closed surfaces, as in Example 5). Each face gets its own outward normal. Save your answers: in Section 16.9 the Divergence Theorem will reproduce them as triple integrals.
- **35–36** (orientation formulas). Short, but they make you understand where the signs in Formula 10 come from.
- **37, 38, 40** (mass and center of mass of shells). Use symmetry to get $\bar x = \bar y = 0$ before integrating anything.
- **41–45** (physics). Mass flow rate is $\rho\iint\mathbf v\cdot d\mathbf S$; electric charge is $\varepsilon_0\iint\mathbf E\cdot d\mathbf S$; heat flow is $-K\iint\nabla u\cdot d\mathbf S$. In 45 note the word *inward*.

**Common traps.** Forgetting to substitute the surface equation into $f$ or into $\mathbf F$; dropping the stretching factor in scalar integrals (or wrongly inserting one in Formula 9, where it cancels); using the upward formula when the problem asks for downward or inward; forgetting a face of a closed surface.

**Optional.** 1–3 build intuition for Definition 1; 31–34 need software; 20 is a nice check that a field tangent to the helicoid's horizontal lines contributes nothing from its $\mathbf i, \mathbf j$ part.
