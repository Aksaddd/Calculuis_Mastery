# Chapter 16 — Review

*Covers pp. 1106–1108 of the book (PDF pp. 1134–1136). The chapter review: Concept Check 1–16, True-False Quiz 1–8, Review Exercises 1–41. The review starts on p. 1106, right after the Section 16.10 summary, and ends on p. 1108, where Problems Plus begins. The prompts below keep Stewart's numbers, all the mathematics and every badge; the wording is a close restatement.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (No review exercise in this chapter carries it.)
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## How to use this review

Chapter 16 has one big idea told four times: **the integral of a derivative over a region equals the integral of the
original quantity over the boundary.** The Fundamental Theorem for Line Integrals, Green's Theorem, Stokes' Theorem and
the Divergence Theorem are that sentence in dimensions 1, 2, 2-in-3 and 3. Most review exercises test whether you
recognise *which* version turns a hard integral into an easy one. Before you compute anything, ask three questions:

1. Is the field conservative (is $\operatorname{curl}\mathbf F = \mathbf 0$ on a simply-connected region)? Then a potential
   function finishes a line integral in one line.
2. Is the curve closed, or the surface closed? Then Green/Stokes/Divergence can trade the boundary for the inside.
3. Is the inside simpler than the boundary (a constant divergence, a flat disk instead of a dome)? Then trade.

Answer the Concept Check out loud before you open the exercises: each question below is followed by the short answer you
should be able to produce, with every symbol explained.

---

## Concept Check

**1.** What is a vector field? Name three with physical meaning.

*Answer.* A function $\mathbf F$ assigning to each point $(x, y)$ of a plane region (or $(x, y, z)$ of a solid region) a
vector $\mathbf F(x, y)$ (or $\mathbf F(x, y, z)$). Examples: velocity fields of a fluid or of wind, gravitational
force fields $\mathbf F = -\dfrac{mMG}{|\mathbf x|^3}\mathbf x$ (here $m$, $M$ are the two masses, $G$ the gravitational
constant, $\mathbf x$ the position vector from $M$), electric force fields $\mathbf F = \dfrac{\varepsilon qQ}{|\mathbf x|^3}\mathbf x$
($q$, $Q$ the charges, $\varepsilon$ a constant). Gradient fields $\nabla f$ are the fourth family to know.

**2.** (a) What is a conservative vector field? (b) What is a potential function?

*Answer.* (a) $\mathbf F$ is conservative if $\mathbf F = \nabla f$ for some scalar function $f$. (b) That $f$ is a
potential function for $\mathbf F$. (In physics the potential energy is $-f$.)

**3.** (a) Define the line integral of a scalar function $f$ along a smooth curve $C$ with respect to arc length.
(b) How is it evaluated? (c) Give the mass and centre of mass of a thin wire shaped like $C$ with linear density
$\rho(x, y)$. (d) Define the line integrals of $f$ along $C$ with respect to $x$, $y$ and $z$. (e) How are they evaluated?

*Answer.* (a) Cut $C$ into $n$ subarcs of lengths $\Delta s_i$, pick a sample point $(x_i^*, y_i^*)$ in each:
$$\int_C f(x, y)\,ds = \lim_{n\to\infty}\sum_{i=1}^n f(x_i^*, y_i^*)\,\Delta s_i .$$
(b) With $C$ parametrised by $x = x(t)$, $y = y(t)$, $a \le t \le b$:
$$\int_C f\,ds = \int_a^b f(x(t), y(t))\sqrt{\left(\tfrac{dx}{dt}\right)^2 + \left(\tfrac{dy}{dt}\right)^2}\,dt ,$$
and in space add $\left(\tfrac{dz}{dt}\right)^2$ under the root, i.e. $ds = |\mathbf r'(t)|\,dt$.
(c) $m = \int_C \rho(x, y)\,ds$, $\bar x = \dfrac1m\int_C x\rho\,ds$, $\bar y = \dfrac1m\int_C y\rho\,ds$, where $m$ is the
total mass and $(\bar x, \bar y)$ the centre of mass.
(d) Replace $\Delta s_i$ by $\Delta x_i = x_i - x_{i-1}$ (or $\Delta y_i$, $\Delta z_i$):
$\int_C f\,dx = \lim \sum f(x_i^*, y_i^*, z_i^*)\,\Delta x_i$, and similarly for $dy$, $dz$.
(e) $\int_C f\,dx = \int_a^b f(\mathbf r(t))\,x'(t)\,dt$, $\int_C f\,dy = \int_a^b f(\mathbf r(t))\,y'(t)\,dt$,
$\int_C f\,dz = \int_a^b f(\mathbf r(t))\,z'(t)\,dt$.

**4.** (a) Define the line integral of a vector field $\mathbf F$ along a smooth curve $C$ given by $\mathbf r(t)$.
(b) If $\mathbf F$ is a force field, what does it represent? (c) If $\mathbf F = \langle P, Q, R\rangle$, how does it relate
to line integrals of $P$, $Q$, $R$?

*Answer.* (a) For $a \le t \le b$:
$$\int_C \mathbf F\cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t))\cdot \mathbf r'(t)\,dt = \int_C \mathbf F\cdot\mathbf T\,ds ,$$
with $\mathbf T$ the unit tangent vector. (b) The work done by $\mathbf F$ moving a particle along $C$.
(c) $\int_C \mathbf F\cdot d\mathbf r = \int_C P\,dx + Q\,dy + R\,dz$.

**5.** State the Fundamental Theorem for Line Integrals.

*Answer.* If $C$ is a smooth curve $\mathbf r(t)$, $a \le t \le b$, and $f$ is differentiable with $\nabla f$ continuous on $C$, then
$$\int_C \nabla f\cdot d\mathbf r = f(\mathbf r(b)) - f(\mathbf r(a)).$$

**6.** (a) What does it mean that $\int_C \mathbf F\cdot d\mathbf r$ is independent of path? (b) If it is, what do you
know about $\mathbf F$?

*Answer.* (a) The integral has the same value for any two paths with the same initial and terminal points (in the domain).
(b) On an open connected region $D$, path independence forces $\mathbf F$ to be conservative: $\mathbf F = \nabla f$ for some $f$ on $D$.

**7.** State Green's Theorem.

*Answer.* Let $C$ be a positively oriented (counterclockwise), piecewise-smooth, simple closed curve in the plane, $D$ the
region it bounds, and $P$, $Q$ with continuous partial derivatives on an open region containing $D$. Then
$$\oint_C P\,dx + Q\,dy = \iint_D\left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dA .$$

**8.** Write the area enclosed by $C$ as line integrals around $C$.

*Answer.* $A = \oint_C x\,dy = -\oint_C y\,dx = \tfrac12\oint_C x\,dy - y\,dx$ ($C$ positively oriented).

**9.** $\mathbf F$ is a vector field on $\mathbb R^3$. (a) Define $\operatorname{curl}\mathbf F$. (b) Define
$\operatorname{div}\mathbf F$. (c) For a velocity field, interpret both.

*Answer.* With $\mathbf F = P\,\mathbf i + Q\,\mathbf j + R\,\mathbf k$ and $\nabla = \mathbf i\,\partial_x + \mathbf j\,\partial_y + \mathbf k\,\partial_z$:
(a) $\operatorname{curl}\mathbf F = \nabla\times\mathbf F = (R_y - Q_z)\,\mathbf i + (P_z - R_x)\,\mathbf j + (Q_x - P_y)\,\mathbf k$.
(b) $\operatorname{div}\mathbf F = \nabla\cdot\mathbf F = P_x + Q_y + R_z$.
(c) Near a point, the fluid tends to rotate about the axis along $\operatorname{curl}\mathbf F$, and the length of the curl
measures how fast; $\operatorname{div}\mathbf F$ is the net rate of outflow per unit volume (positive = source, negative = sink).

**10.** If $\mathbf F = P\,\mathbf i + Q\,\mathbf j$, how do you test whether $\mathbf F$ is conservative? What if $\mathbf F$ is on $\mathbb R^3$?

*Answer.* On an open simply-connected region where $P$, $Q$ have continuous first partials, $\mathbf F$ is conservative
iff $\partial P/\partial y = \partial Q/\partial x$ throughout. In $\mathbb R^3$ (components with continuous partials
on all of $\mathbb R^3$, or a simply-connected domain): conservative iff $\operatorname{curl}\mathbf F = \mathbf 0$.

**11.** (a) What is a parametric surface and what are its grid curves? (b) Give its area. (c) What is the area of a
surface $z = g(x, y)$?

*Answer.* (a) The set of points $\mathbf r(u, v) = x(u, v)\,\mathbf i + y(u, v)\,\mathbf j + z(u, v)\,\mathbf k$ as $(u, v)$
ranges over a region $D$; the grid curves are the curves obtained by holding $u$ constant or $v$ constant.
(b) $A(S) = \iint_D |\mathbf r_u\times\mathbf r_v|\,dA$, where $\mathbf r_u$, $\mathbf r_v$ are the partial-derivative vectors.
(c) $A(S) = \iint_D \sqrt{1 + \left(\tfrac{\partial z}{\partial x}\right)^2 + \left(\tfrac{\partial z}{\partial y}\right)^2}\,dA$,
$D$ the projection of $S$ on the $xy$-plane.

**12.** (a) Define the surface integral of $f$ over $S$. (b) Evaluate it for $S$ given by $\mathbf r(u, v)$. (c) For $S$
given by $z = g(x, y)$. (d) Mass and centre of mass of a thin sheet with density $\rho(x, y, z)$.

*Answer.* (a) Divide $S$ into patches $S_{ij}$ of area $\Delta S_{ij}$, sample $P_{ij}^*$:
$\iint_S f\,dS = \lim\sum\sum f(P_{ij}^*)\,\Delta S_{ij}$.
(b) $\iint_S f\,dS = \iint_D f(\mathbf r(u, v))\,|\mathbf r_u\times\mathbf r_v|\,dA$.
(c) $\iint_S f\,dS = \iint_D f(x, y, g(x, y))\sqrt{g_x^2 + g_y^2 + 1}\,dA$.
(d) $m = \iint_S \rho\,dS$; $\bar x = \tfrac1m\iint_S x\rho\,dS$, $\bar y = \tfrac1m\iint_S y\rho\,dS$, $\bar z = \tfrac1m\iint_S z\rho\,dS$.

**13.** (a) What is an oriented surface? Give a nonorientable example. (b) Define the flux of $\mathbf F$ across an oriented
surface $S$ with unit normal $\mathbf n$. (c) Evaluate it for $S$ given by $\mathbf r(u, v)$. (d) For $S$ given by $z = g(x, y)$.

*Answer.* (a) A surface on which a unit normal $\mathbf n$ can be chosen at every point so that it varies continuously; the
Möbius strip has no such choice. (b) $\iint_S \mathbf F\cdot d\mathbf S = \iint_S \mathbf F\cdot\mathbf n\,dS$.
(c) $\iint_D \mathbf F\cdot(\mathbf r_u\times\mathbf r_v)\,dA$ (flip the sign if $\mathbf r_u\times\mathbf r_v$ points against the
chosen orientation). (d) With $\mathbf F = P\,\mathbf i + Q\,\mathbf j + R\,\mathbf k$ and upward orientation:
$\iint_D\left(-P\,g_x - Q\,g_y + R\right)dA$.

**14.** State Stokes' Theorem.

*Answer.* Let $S$ be an oriented piecewise-smooth surface bounded by a simple, closed, piecewise-smooth curve $C$ with
positive orientation (walking along $C$ with your head along $\mathbf n$, $S$ is on your left), and $\mathbf F$ have
continuous partials on an open region containing $S$. Then
$$\int_C \mathbf F\cdot d\mathbf r = \iint_S \operatorname{curl}\mathbf F\cdot d\mathbf S .$$

**15.** State the Divergence Theorem.

*Answer.* Let $E$ be a simple solid region with boundary surface $S$ oriented outward, and $\mathbf F$ have continuous
partials on an open region containing $E$. Then
$$\iint_S \mathbf F\cdot d\mathbf S = \iiint_E \operatorname{div}\mathbf F\,dV .$$

**16.** How are the Fundamental Theorem for Line Integrals, Green's, Stokes' and the Divergence Theorem alike?

*Answer.* Each equates the integral of a "derivative" ($\nabla f$, $Q_x - P_y$, $\operatorname{curl}\mathbf F$,
$\operatorname{div}\mathbf F$) over a region to an integral of the original function over the region's boundary (two
endpoints, a closed curve, a closed curve, a closed surface). The Fundamental Theorem of Calculus,
$\int_a^b F'(x)\,dx = F(b) - F(a)$, is the one-dimensional prototype; Section 16.10 lines them up side by side.

---

## True-False Quiz

Decide whether each statement is true or false. If true, say why; if false, say why or give a counterexample.

**1.** If $\mathbf F$ is a vector field, then $\operatorname{div}\mathbf F$ is a vector field.

**2.** If $\mathbf F$ is a vector field, then $\operatorname{curl}\mathbf F$ is a vector field.

**3.** If $f$ has continuous partial derivatives of all orders on $\mathbb R^3$, then $\operatorname{div}(\operatorname{curl}\nabla f) = 0$.

**4.** If $f$ has continuous partial derivatives on $\mathbb R^3$ and $C$ is any circle, then $\int_C \nabla f\cdot d\mathbf r = 0$.

**5.** If $\mathbf F = P\,\mathbf i + Q\,\mathbf j$ and $P_y = Q_x$ in an open region $D$, then $\mathbf F$ is conservative.

**6.** $\displaystyle\int_{-C} f(x, y)\,ds = -\int_C f(x, y)\,ds$

**7.** If $S$ is a sphere and $\mathbf F$ is a constant vector field, then $\iint_S \mathbf F\cdot d\mathbf S = 0$.

**8.** There is a vector field $\mathbf F$ such that $\operatorname{curl}\mathbf F = x\,\mathbf i + y\,\mathbf j + z\,\mathbf k$.

### Check yourself (after you have committed to answers)

| # | Verdict | Reason |
|---|---|---|
| 1 | False | $\operatorname{div}\mathbf F$ is a scalar function. |
| 2 | True | The curl is again a vector field (on $\mathbb R^3$). |
| 3 | True | $\operatorname{curl}\nabla f = \mathbf 0$ already, and in any case $\operatorname{div}\operatorname{curl} = 0$ (Theorem 16.5.11). |
| 4 | True | A circle is closed, and $\nabla f$ is conservative, so the integral is $f(\text{end}) - f(\text{start}) = 0$. |
| 5 | False | $D$ must also be simply-connected. Counterexample: $\mathbf F = \dfrac{-y\,\mathbf i + x\,\mathbf j}{x^2 + y^2}$ on $\mathbb R^2\setminus\{(0,0)\}$ has $P_y = Q_x$, yet its integral around the unit circle is $2\pi \ne 0$. |
| 6 | False | Arc length does not care about direction: $\int_{-C} f\,ds = \int_C f\,ds$. (The sign flips only for $dx$, $dy$, $dz$ and $\mathbf F\cdot d\mathbf r$.) |
| 7 | True | $\operatorname{div}\mathbf F = 0$, so by the Divergence Theorem the flux is $\iiint_E 0\,dV = 0$. |
| 8 | False | Any curl has divergence $0$, but $\operatorname{div}(x\,\mathbf i + y\,\mathbf j + z\,\mathbf k) = 3$. |

Items 5 and 8 are the classic traps: one is about the *domain* hypothesis, the other about the *necessary condition*
$\operatorname{div}\operatorname{curl} = 0$ that you will use again in Exercise 19.

---

## Exercises

**1.** The figure shows a vector field $\mathbf F$, a curve $C$ and a point $P$.
(a) Is $\int_C \mathbf F\cdot d\mathbf r$ positive, negative or zero? Explain.
(b) Is $\operatorname{div}\mathbf F(P)$ positive, negative or zero? Explain.

> **Figure for Exercise 1 — A vector field, the curve C and the point P.** Arrows on a square grid around the origin: in
> the upper left they point mostly left, in the upper right mostly up, in the lower right mostly right, in the lower left
> mostly down, so the field swirls counterclockwise while spreading outward, and arrows lengthen away from the origin.
> $C$ (blue) is a circular arc centred near the origin that starts on the positive $x$-axis, runs up over the top,
> down the left side and ends at the bottom; $P$ is a point below and to the right of the origin, in the lower right
> quadrant. The plot uses $\mathbf F = (x - y)\,\mathbf i + (x + y)\,\mathbf j$, which reproduces the pattern; the book
> gives no formula.

```plot
{ "title": "Exercise 1 — F, C and P (field drawn as F = ⟨x − y, x + y⟩)", "width": 440, "height": 400,
  "xRange": [-4.5, 4.5], "yRange": [-4, 4.5], "xStep": 1, "yStep": 1,
  "field": {"dx": "x - y", "dy": "x + y", "grid": [10, 9], "mode": "vector", "color": "#c2185b"},
  "curves": [{"param": {"x": "2.8*cos(t)", "y": "2.8*sin(t)"}, "t": [0, 4.71], "color": "#1f6fb2", "width": 2}],
  "points": [{"x": 1.75, "y": -2.15, "style": "filled", "label": "P"}],
  "annotations": [{"x": -1.9, "y": 2.4, "text": "C", "color": "#1f6fb2"}] }
```

**2–9.** Evaluate the line integral.

**2.** $\displaystyle\int_C x\,ds$, $C$ the arc of the parabola $y = x^2$ from $(0, 0)$ to $(1, 1)$

**3.** $\displaystyle\int_C yz\cos x\,ds$, $C$: $x = t$, $y = 3\cos t$, $z = 3\sin t$, $0 \le t \le \pi$

**4.** $\displaystyle\int_C y\,dx + (x + y^2)\,dy$, $C$ the ellipse $4x^2 + 9y^2 = 36$, counterclockwise

**5.** $\displaystyle\int_C y^3\,dx + x^2\,dy$, $C$ the arc of the parabola $x = 1 - y^2$ from $(0, -1)$ to $(0, 1)$

**6.** $\displaystyle\int_C \sqrt{xy}\,dx + e^y\,dy + xz\,dz$, $C$ given by $\mathbf r(t) = t^4\,\mathbf i + t^2\,\mathbf j + t^3\,\mathbf k$, $0 \le t \le 1$

**7.** $\displaystyle\int_C xy\,dx + y^2\,dy + yz\,dz$, $C$ the line segment from $(1, 0, -1)$ to $(3, 4, 2)$

**8.** $\displaystyle\int_C \mathbf F\cdot d\mathbf r$, where $\mathbf F(x, y) = xy\,\mathbf i + x^2\,\mathbf j$ and $C$ is given by
$\mathbf r(t) = \sin t\,\mathbf i + (1 + t)\,\mathbf j$, $0 \le t \le \pi$

**9.** $\displaystyle\int_C \mathbf F\cdot d\mathbf r$, where $\mathbf F(x, y, z) = e^z\,\mathbf i + xz\,\mathbf j + (x + y)\,\mathbf k$ and
$C$ is given by $\mathbf r(t) = t^2\,\mathbf i + t^3\,\mathbf j - t\,\mathbf k$, $0 \le t \le 1$

**10.** Find the work done by the force field $\mathbf F(x, y, z) = z\,\mathbf i + x\,\mathbf j + y\,\mathbf k$ in moving a
particle from $(3, 0, 0)$ to $(0, \pi/2, 3)$ along
(a) a straight line;
(b) the helix $x = 3\cos t$, $y = t$, $z = 3\sin t$.

**11–12.** Show that $\mathbf F$ is a conservative vector field, then find a function $f$ with $\mathbf F = \nabla f$.

**11.** $\mathbf F(x, y) = (1 + xy)e^{xy}\,\mathbf i + (e^y + x^2e^{xy})\,\mathbf j$

**12.** $\mathbf F(x, y, z) = \sin y\,\mathbf i + x\cos y\,\mathbf j - \sin z\,\mathbf k$

**13–14.** Show that $\mathbf F$ is conservative and use that to evaluate $\int_C \mathbf F\cdot d\mathbf r$ along the given curve.

**13.** $\mathbf F(x, y) = (4x^3y^2 - 2xy^3)\,\mathbf i + (2x^4y - 3x^2y^2 + 4y^3)\,\mathbf j$,
$C$: $\mathbf r(t) = (t + \sin\pi t)\,\mathbf i + (2t + \cos\pi t)\,\mathbf j$, $0 \le t \le 1$

**14.** $\mathbf F(x, y, z) = e^y\,\mathbf i + (xe^y + e^z)\,\mathbf j + ye^z\,\mathbf k$, $C$ the line segment from $(0, 2, 0)$ to $(4, 0, 3)$

**15.** Verify Green's Theorem for $\displaystyle\int_C xy^2\,dx - x^2y\,dy$, where $C$ is the parabola $y = x^2$ from
$(-1, 1)$ to $(1, 1)$ followed by the line segment from $(1, 1)$ to $(-1, 1)$.

**16.** Use Green's Theorem to evaluate $\displaystyle\int_C \sqrt{1 + x^3}\,dx + 2xy\,dy$, where $C$ is the triangle with
vertices $(0, 0)$, $(1, 0)$ and $(1, 3)$.

**17.** Use Green's Theorem to evaluate $\displaystyle\int_C x^2y\,dx - xy^2\,dy$, where $C$ is the circle $x^2 + y^2 = 4$
oriented counterclockwise.

**18.** Find $\operatorname{curl}\mathbf F$ and $\operatorname{div}\mathbf F$ for
$$\mathbf F(x, y, z) = e^{-x}\sin y\,\mathbf i + e^{-y}\sin z\,\mathbf j + e^{-z}\sin x\,\mathbf k$$

**19.** Show that no vector field $\mathbf G$ satisfies $\operatorname{curl}\mathbf G = 2x\,\mathbf i + 3yz\,\mathbf j - xz^2\,\mathbf k$.

**20.** State conditions on the vector fields $\mathbf F$ and $\mathbf G$ under which, and then show that,
$$\operatorname{curl}(\mathbf F\times\mathbf G) = \mathbf F\operatorname{div}\mathbf G - \mathbf G\operatorname{div}\mathbf F + (\mathbf G\cdot\nabla)\mathbf F - (\mathbf F\cdot\nabla)\mathbf G$$

**21.** If $C$ is any piecewise-smooth simple closed plane curve and $f$, $g$ are differentiable, show that
$\displaystyle\int_C f(x)\,dx + g(y)\,dy = 0$.

**22.** If $f$ and $g$ are twice differentiable, show that
$$\nabla^2(fg) = f\nabla^2 g + g\nabla^2 f + 2\nabla f\cdot\nabla g$$

**23.** If $f$ is harmonic ($\nabla^2 f = 0$), show that $\displaystyle\int f_y\,dx - f_x\,dy$ is independent of path in any
simple region $D$.

**24.** (a) Sketch the curve $C$ with parametric equations
$$x = \cos t \qquad y = \sin t \qquad z = \sin t \qquad 0 \le t \le 2\pi$$
(b) Find $\displaystyle\int_C 2xe^{2y}\,dx + (2x^2e^{2y} + 2y\cot z)\,dy - y^2\csc^2 z\,dz$.

**25.** Find the area of the part of the surface $z = x^2 + 2y$ that lies above the triangle with vertices $(0, 0)$, $(1, 0)$ and $(1, 2)$.

**26.** (a) Find an equation of the tangent plane at $(4, -2, 1)$ to the parametric surface $S$ given by
$$\mathbf r(u, v) = v^2\,\mathbf i - uv\,\mathbf j + u^2\,\mathbf k \qquad 0 \le u \le 3,\; -3 \le v \le 3$$
(b) `[GRAPH]` Graph $S$ and the tangent plane from part (a) with a computer.
(c) Set up, without evaluating, an integral for the surface area of $S$.
(d) `[CAS]` If
$$\mathbf F(x, y, z) = \frac{z^2}{1 + x^2}\,\mathbf i + \frac{x^2}{1 + y^2}\,\mathbf j + \frac{y^2}{1 + z^2}\,\mathbf k$$
find $\iint_S \mathbf F\cdot d\mathbf S$ correct to four decimal places.

**27–30.** Evaluate the surface integral.

**27.** $\iint_S z\,dS$, where $S$ is the part of the paraboloid $z = x^2 + y^2$ under the plane $z = 4$

**28.** $\iint_S (x^2z + y^2z)\,dS$, where $S$ is the part of the plane $z = 4 + x + y$ inside the cylinder $x^2 + y^2 = 4$

**29.** $\iint_S \mathbf F\cdot d\mathbf S$, where $\mathbf F(x, y, z) = xz\,\mathbf i - 2y\,\mathbf j + 3x\,\mathbf k$ and $S$ is the
sphere $x^2 + y^2 + z^2 = 4$ with outward orientation

**30.** $\iint_S \mathbf F\cdot d\mathbf S$, where $\mathbf F(x, y, z) = x^2\,\mathbf i + xy\,\mathbf j + z\,\mathbf k$ and $S$ is the
part of the paraboloid $z = x^2 + y^2$ below the plane $z = 1$, oriented upward

**31.** Verify Stokes' Theorem for $\mathbf F(x, y, z) = x^2\,\mathbf i + y^2\,\mathbf j + z^2\,\mathbf k$, where $S$ is the part of
the paraboloid $z = 1 - x^2 - y^2$ above the $xy$-plane, oriented upward.

**32.** Use Stokes' Theorem to evaluate $\iint_S \operatorname{curl}\mathbf F\cdot d\mathbf S$, where
$\mathbf F(x, y, z) = x^2yz\,\mathbf i + yz^2\,\mathbf j + z^3e^{xy}\,\mathbf k$, $S$ is the part of the sphere
$x^2 + y^2 + z^2 = 5$ above the plane $z = 1$, oriented upward.

**33.** Use Stokes' Theorem to evaluate $\int_C \mathbf F\cdot d\mathbf r$, where $\mathbf F(x, y, z) = xy\,\mathbf i + yz\,\mathbf j + zx\,\mathbf k$
and $C$ is the triangle with vertices $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$, oriented counterclockwise as seen from above.

**34.** Use the Divergence Theorem to compute $\iint_S \mathbf F\cdot d\mathbf S$, where $\mathbf F(x, y, z) = x^3\,\mathbf i + y^3\,\mathbf j + z^3\,\mathbf k$
and $S$ is the surface of the solid bounded by the cylinder $x^2 + y^2 = 1$ and the planes $z = 0$, $z = 2$.

**35.** Verify the Divergence Theorem for $\mathbf F(x, y, z) = x\,\mathbf i + y\,\mathbf j + z\,\mathbf k$ on the unit ball
$E$: $x^2 + y^2 + z^2 \le 1$.

**36.** Compute the outward flux of
$$\mathbf F(x, y, z) = \frac{x\,\mathbf i + y\,\mathbf j + z\,\mathbf k}{(x^2 + y^2 + z^2)^{3/2}}$$
through the ellipsoid $4x^2 + 9y^2 + 6z^2 = 36$.

**37.** Let
$$\mathbf F(x, y, z) = (3x^2yz - 3y)\,\mathbf i + (x^3z - 3x)\,\mathbf j + (x^3y + 2z)\,\mathbf k$$
Evaluate $\int_C \mathbf F\cdot d\mathbf r$, where $C$ is the curve with initial point $(0, 0, 2)$ and terminal point
$(0, 3, 0)$ shown in the figure.

> **Figure for Exercise 37 — A broken path from (0, 0, 2) to (0, 3, 0).** Standard $xyz$-axes. The curve starts at
> $(0, 0, 2)$ on the $z$-axis and runs down the $z$-axis to the origin, then out along a straight piece through
> $(1, 1, 0)$, across to $(3, 0, 0)$ on the $x$-axis, and finally along a curved arc in the $xy$-plane from $(3, 0, 0)$
> to $(0, 3, 0)$ on the $y$-axis; arrowheads show the direction of travel. The exact order of the middle pieces does not
> matter for the problem, which is the point of the figure: only the endpoints count.

```plot
{ "type": "3d", "title": "Exercise 37 — the curve C from (0, 0, 2) to (0, 3, 0)", "width": 460, "height": 380,
  "box": {"x": [0, 3.5], "y": [0, 3.5], "z": [0, 2.5]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "0", "y": "0", "z": "2 - 2*t", "t": [0, 1], "color": "#c2185b"},
    {"x": "t", "y": "t", "z": "0", "t": [0, 1], "color": "#c2185b"},
    {"x": "1 + 2*t", "y": "1 - t", "z": "0", "t": [0, 1], "color": "#c2185b"},
    {"x": "3*cos(t)", "y": "3*sin(t)", "z": "0", "t": [0, 1.5708], "color": "#c2185b"}
  ],
  "points3d": [{"at": [0, 0, 2], "label": "(0, 0, 2)"}, {"at": [1, 1, 0], "label": "(1, 1, 0)"},
               {"at": [3, 0, 0], "label": "(3, 0, 0)"}, {"at": [0, 3, 0], "label": "(0, 3, 0)"}] }
```

**38.** Let
$$\mathbf F(x, y) = \frac{(2x^3 + 2xy^2 - 2y)\,\mathbf i + (2y^3 + 2x^2y + 2x)\,\mathbf j}{x^2 + y^2}$$
Evaluate $\oint_C \mathbf F\cdot d\mathbf r$, where $C$ is shown in the figure.

> **Figure for Exercise 38 — A wiggly closed curve around the origin.** A simple closed curve $C$ (magenta) with several
> bulges and dents that winds once around the origin; the origin lies inside it, and $C$ crosses both axes. The
> $\oint$ means $C$ is traversed counterclockwise. The plot draws a curve of the same kind, $r = 2 + 0.5\sin 3\theta + 0.35\cos 5\theta$.

```plot
{ "title": "Exercise 38 — a closed curve C enclosing the origin", "width": 420, "height": 360,
  "xRange": [-3.5, 3.5], "yRange": [-3, 3], "xStep": 1, "yStep": 1,
  "curves": [{"polar": "2 + 0.5*sin(3*t) + 0.35*cos(5*t)", "t": [0, 6.2832], "color": "#c2185b", "width": 2}],
  "points": [{"x": 0, "y": 0, "style": "filled", "label": "0"}],
  "annotations": [{"x": 1.9, "y": 2.3, "text": "C", "color": "#c2185b"}] }
```

**39.** Find $\iint_S \mathbf F\cdot\mathbf n\,dS$, where $\mathbf F(x, y, z) = x\,\mathbf i + y\,\mathbf j + z\,\mathbf k$ and $S$ is the
outwardly oriented surface in the figure: the boundary of a cube with a unit corner cube removed.

> **Figure for Exercise 39 — A cube with a corner cube cut out.** The solid cube $0 \le x, y, z \le 2$ (light blue) with
> labelled corners $(2, 0, 2)$, $(0, 2, 2)$ and $(2, 2, 0)$; the unit cube $1 \le x, y, z \le 2$ at the corner
> $(2, 2, 2)$ nearest the viewer on top has been removed, leaving an L-shaped notch whose three inner faces each have edge
> length $1$ (marked). $S$ is the whole boundary surface of what remains, oriented outward.

```plot
{ "type": "3d", "title": "Exercise 39 — the cube [0, 2]³ with the corner cube [1, 2]³ removed", "width": 460, "height": 400,
  "box": {"x": [0, 2.5], "y": [0, 2.5], "z": [0, 2.5]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "2", "y": "2*t", "z": "0", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "2*t", "y": "2", "z": "0", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "2", "y": "0", "z": "2*t", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "0", "y": "2", "z": "2*t", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "2*t", "y": "0", "z": "2", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "0", "y": "2*t", "z": "2", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "2", "y": "2", "z": "t", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "2", "y": "t", "z": "2", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "t", "y": "2", "z": "2", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "2", "y": "1", "z": "1 + t", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "1", "y": "2", "z": "1 + t", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "1", "y": "1", "z": "1 + t", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "2", "y": "1 + t", "z": "1", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "1 + t", "y": "2", "z": "1", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "1 + t", "y": "1", "z": "1", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "1", "y": "1 + t", "z": "1", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "1 + t", "y": "1", "z": "2", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "1", "y": "1 + t", "z": "2", "t": [0, 1], "color": "#1f6fb2"}
  ],
  "points3d": [{"at": [2, 0, 2], "label": "(2, 0, 2)"}, {"at": [0, 2, 2], "label": "(0, 2, 2)"}, {"at": [2, 2, 0], "label": "(2, 2, 0)"}] }
```

**40.** If the components of $\mathbf F$ have continuous second partial derivatives and $S$ is the boundary surface of a
simple solid region, show that $\iint_S \operatorname{curl}\mathbf F\cdot d\mathbf S = 0$.

**41.** If $\mathbf a$ is a constant vector, $\mathbf r = x\,\mathbf i + y\,\mathbf j + z\,\mathbf k$, and $S$ is an oriented, smooth
surface with a simple, closed, smooth, positively oriented boundary curve $C$, show that
$$\iint_S 2\mathbf a\cdot d\mathbf S = \int_C (\mathbf a\times\mathbf r)\cdot d\mathbf r$$

---

## Study guide

**Must-do list** (one exercise per technique, so you rehearse every tool once):

- **1** — reading a field picture: the sign of a line integral from tangential components, and divergence from
  "more leaves than enters" near $P$. Exams love this.
- **2, 4, 9** — the three evaluation formats: $ds$, $dx/dy$ around a closed curve (try 4 both directly and by Green's
  Theorem, where $Q_x - P_y = 0$), and $\mathbf F\cdot d\mathbf r$.
- **11, 13, 14** — find a potential, then let endpoints do the work; 13's ugly parametrisation is a deliberate bait.
- **17, 21** — Green's Theorem in polar coordinates, and why $f(x)\,dx + g(y)\,dy$ always integrates to zero on a loop.
- **19, 40** — $\operatorname{div}\operatorname{curl} = 0$ as an existence test and as a flux identity.
- **24(b), 37** — spot conservativeness instead of parametrising a messy curve.
- **29, 34, 39** — the Divergence Theorem turning flux into $(\text{constant}) \times \text{volume}$ (in 39,
  $\operatorname{div}\mathbf F = 3$ on a solid of volume $8 - 1$).
- **32, 33** — Stokes' Theorem both ways: swap a dome for its boundary circle, or a triangle for a flat surface.
- **36, 38** — fields singular at the origin: cut out a small sphere or circle, then apply the theorem to the region in
  between. This "excise the singularity" move is how Gauss's Law (Exercise 16.9.29) works.

**Verification problems (15, 31, 35)** are worth doing once each: computing both sides by hand is the fastest way to
make orientation conventions automatic, which is where most errors in this chapter come from.

**Proof problems (20, 22, 23, 41)** reward writing out components; 22 is the product rule for the Laplacian, a formula
that reappears in partial differential equations and in the Black–Scholes derivation in quantitative finance.

---

*End of the Chapter 16 review. Problems Plus for Chapter 16 follows on p. 1109.*
