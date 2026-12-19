# Section 16.7 — Surface Integrals: Scalar Functions over Surfaces

*Covers pp. 1081–1085 of the book (PDF pp. 1109–1113). This unit defines the surface integral of a scalar function, turns it into a double integral over the parameter domain, specializes to surfaces that are graphs $z = g(x, y)$, and extends it to piecewise-smooth surfaces. Examples 1–3.*

---

## From arc length to surface area, from line integrals to surface integrals

Section 16.2 took the arc-length integral $\int_C ds$ and put a weight $f(x,y,z)$ inside it, producing the line integral $\int_C f\,ds$. This section does exactly the same thing one dimension up. Section 16.6 gave you the surface area $A(S) = \iint_S dS$; now you put a weight $f(x, y, z)$ inside and get the **surface integral** $\iint_S f\,dS$. The definition is built so that the choice $f \equiv 1$ returns the surface area of $S$.

Keep the analogy table in your head, because every formula in this section is the two-dimensional twin of one you already know:

| | curve $C$, parameter $t$ | surface $S$, parameters $(u, v)$ |
|---|---|---|
| position | $\mathbf r(t)$ | $\mathbf r(u, v)$ |
| size element | $ds = \lvert\mathbf r'(t)\rvert\,dt$ | $dS = \lvert\mathbf r_u \times \mathbf r_v\rvert\,dA$ |
| total size | length $L = \int_C ds$ | area $A(S) = \iint_S dS$ |
| scalar integral | $\int_C f\,ds$ | $\iint_S f\,dS$ |
| vector integral | $\int_C \mathbf F\cdot d\mathbf r$ (work) | $\iint_S \mathbf F\cdot d\mathbf S$ (flux, next unit) |

The section first handles surfaces given parametrically, then the very common special case of a graph.

---

## Parametric surfaces

Let $S$ be described by a vector equation

$$\mathbf r(u, v) = x(u, v)\,\mathbf i + y(u, v)\,\mathbf j + z(u, v)\,\mathbf k, \qquad (u, v) \in D.$$

Here $D$ is the **parameter domain**, a region in the $uv$-plane; $x(u,v)$, $y(u,v)$, $z(u,v)$ are the coordinate functions; and $\mathbf i, \mathbf j, \mathbf k$ are the standard unit vectors.

To build the definition, take $D$ to be a rectangle first and chop it into $m n$ small subrectangles $R_{ij}$ of size $\Delta u \times \Delta v$. The map $\mathbf r$ carries each $R_{ij}$ to a curved patch $S_{ij}$ on the surface. In each patch choose a sample point $P_{ij}^*$, evaluate $f$ there, multiply by the patch area $\Delta S_{ij}$, and add:

$$\sum_{i=1}^{m}\sum_{j=1}^{n} f(P_{ij}^*)\,\Delta S_{ij}.$$

Here $i$ indexes the $m$ subdivisions in the $u$-direction, $j$ the $n$ subdivisions in the $v$-direction, and $\Delta S_{ij}$ is the area of patch $S_{ij}$ on the surface (not the area $\Delta u\,\Delta v$ of the little rectangle in $D$).

> **Definition 1 (surface integral of a scalar function).** The surface integral of $f$ over $S$ is
> $$\iint_S f(x, y, z)\,dS = \lim_{m,\,n \to \infty} \sum_{i=1}^{m}\sum_{j=1}^{n} f(P_{ij}^*)\,\Delta S_{ij}$$
> where $f$ is a function of three variables defined on $S$, $P_{ij}^*$ is a sample point in the patch $S_{ij}$, and $\Delta S_{ij}$ is that patch's area.

Compare this with the definition of a line integral (16.2.2), where arc-length pieces $\Delta s_i$ play the role of $\Delta S_{ij}$, and with the double integral (15.1.5), where the pieces are flat rectangles. Physically, if $f$ is a density (mass per unit area), the Riemann sum adds up "density times area" over the patches, so the integral is a total mass. That reading is the one to keep.

> **Figure 1 — Patches of a parametric surface.** Left: the parameter domain $D$ in the $uv$-plane, a rectangle cut into subrectangles of width $\Delta u$ and height $\Delta v$, one of them ($R_{ij}$) shaded. An arrow labelled $\mathbf r$ carries it to the right panel: the curved surface $S$ in $xyz$-space, with the corresponding curved patch $S_{ij}$ shaded and a sample point $P_{ij}^*$ marked in it.

```plot
{ "title": "Figure 1 (left) — parameter domain D cut into subrectangles", "width": 420, "height": 300,
  "xRange": [0, 4.5], "yRange": [0, 3.5], "xStep": 0.5, "yStep": 0.5, "xLabel": "u", "yLabel": "v",
  "fills": [ {"polygon": [[0.5,0.5],[4,0.5],[4,3],[0.5,3]], "color": "#5b8fd1", "opacity": 0.12},
             {"polygon": [[2,1.5],[2.5,1.5],[2.5,2],[2,2]], "color": "#24603a", "opacity": 0.5} ],
  "lines": [ {"type": "vertical", "x": 1, "color": "#999"}, {"type": "vertical", "x": 1.5, "color": "#999"},
             {"type": "vertical", "x": 2, "color": "#999"}, {"type": "vertical", "x": 2.5, "color": "#999"},
             {"type": "vertical", "x": 3, "color": "#999"}, {"type": "vertical", "x": 3.5, "color": "#999"},
             {"type": "horizontal", "y": 1, "color": "#999"}, {"type": "horizontal", "y": 1.5, "color": "#999"},
             {"type": "horizontal", "y": 2, "color": "#999"}, {"type": "horizontal", "y": 2.5, "color": "#999"} ],
  "annotations": [ {"x": 2.25, "y": 2.2, "text": "R_ij", "color": "#24603a"},
                   {"x": 3.6, "y": 3.2, "text": "D"},
                   {"x": 2.25, "y": 1.3, "text": "Δu"}, {"x": 2.75, "y": 1.75, "text": "Δv"} ] }
```

```plot
{ "type": "3d", "title": "Figure 1 (right) — the surface S, a patch S_ij and a sample point P*_ij", "width": 460, "height": 360,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]},
  "surfaces": [ {"fn": "1.6 + 0.4*sin(x) + 0.3*cos(1.3*y)", "x": [0.3, 2.7], "y": [0.3, 2.7], "grid": 12, "color": "#5b8fd1"},
                {"fn": "1.62 + 0.4*sin(x) + 0.3*cos(1.3*y)", "x": [1.3, 1.7], "y": [1.3, 1.7], "grid": 4, "color": "#24603a"} ],
  "points3d": [ {"at": [1.5, 1.5, 2.3], "label": "P*_ij"} ] }
```

### Evaluating it: Formula 2

You cannot compute $\Delta S_{ij}$ exactly, but in Section 16.6 you approximated it by the area of the parallelogram in the tangent plane spanned by the two edge vectors $\mathbf r_u\,\Delta u$ and $\mathbf r_v\,\Delta v$:

$$\Delta S_{ij} \approx \lvert \mathbf r_u \times \mathbf r_v \rvert\,\Delta u\,\Delta v,$$

where

$$\mathbf r_u = \frac{\partial x}{\partial u}\,\mathbf i + \frac{\partial y}{\partial u}\,\mathbf j + \frac{\partial z}{\partial u}\,\mathbf k, \qquad \mathbf r_v = \frac{\partial x}{\partial v}\,\mathbf i + \frac{\partial y}{\partial v}\,\mathbf j + \frac{\partial z}{\partial v}\,\mathbf k$$

are the tangent vectors to the grid curves through a corner of $S_{ij}$. Substituting into the Riemann sum, and accepting (it can be proved) that the limit behaves even when $D$ is not a rectangle, provided the components are continuous and $\mathbf r_u, \mathbf r_v$ are nonzero and not parallel inside $D$, gives the working formula:

> **Formula 2.**
> $$\iint_S f(x, y, z)\,dS = \iint_D f(\mathbf r(u, v))\,\lvert \mathbf r_u \times \mathbf r_v \rvert\,dA$$
> Here $D$ is the parameter domain, $f(\mathbf r(u,v))$ means $f$ with $x = x(u,v)$, $y = y(u,v)$, $z = z(u,v)$ substituted, $\lvert \mathbf r_u \times \mathbf r_v\rvert$ is the area-stretching factor of the parametrization, and $dA = du\,dv$ is the area element in the $uv$-plane.

> **Note.** The formula assumes that $S$ is traced out only once as $(u, v)$ sweeps over $D$. Granted that, the value does not depend on which parametrization you use: the stretching factor exactly compensates for any reparametrization, just as $\lvert\mathbf r'(t)\rvert$ does for curves.

Set it beside the line-integral formula

$$\int_C f(x, y, z)\,ds = \int_a^b f(\mathbf r(t))\,\lvert \mathbf r'(t) \rvert\,dt,$$

where $\mathbf r(t)$, $a \le t \le b$, parametrizes $C$ and $\lvert\mathbf r'(t)\rvert$ is the speed. The structure is identical: substitute the parametrization into $f$, multiply by the size-stretching factor, integrate over the parameters. With $f = 1$,

$$\iint_S 1\,dS = \iint_D \lvert \mathbf r_u \times \mathbf r_v \rvert\,dA = A(S),$$

the surface-area formula of Section 16.6, as promised.

**Practical recipe.** (1) Parametrize $S$ and find $D$. (2) Compute $\mathbf r_u$, $\mathbf r_v$, their cross product and its length. (3) Substitute $x(u,v), y(u,v), z(u,v)$ into $f$. (4) Integrate the product over $D$. The commonest slip is step 3: forgetting to rewrite $f$ in the parameters, or forgetting the stretching factor altogether.

### Example 1 — $\iint_S x^2\,dS$ over the unit sphere

Compute $\iint_S x^2\,dS$, where $S$ is the unit sphere $x^2 + y^2 + z^2 = 1$.

*Solution.* Use spherical angles as parameters (as in Example 4 of Section 16.6), with $\rho = 1$:

$$x = \sin\phi\cos\theta, \quad y = \sin\phi\sin\theta, \quad z = \cos\phi, \qquad 0 \le \phi \le \pi,\ 0 \le \theta \le 2\pi,$$

that is, $\mathbf r(\phi, \theta) = \sin\phi\cos\theta\,\mathbf i + \sin\phi\sin\theta\,\mathbf j + \cos\phi\,\mathbf k$. Here $\phi$ is the angle down from the positive $z$-axis and $\theta$ is the usual polar angle in the $xy$-plane.

The cross-product length was computed in Example 10 of Section 16.6 (for radius $a$ it is $a^2\sin\phi$; here $a = 1$):

$$\lvert \mathbf r_\phi \times \mathbf r_\theta \rvert = \sin\phi.$$

So the integrand becomes $x^2 \cdot \sin\phi = \sin^2\phi\cos^2\theta \cdot \sin\phi$, and Formula 2 gives

$$\iint_S x^2\,dS = \int_0^{2\pi}\!\!\int_0^{\pi} \sin^2\phi\cos^2\theta\,\sin\phi\,d\phi\,d\theta = \int_0^{2\pi}\cos^2\theta\,d\theta \int_0^{\pi}\sin^3\phi\,d\phi.$$

The integral separates because the integrand is a product of a function of $\theta$ and a function of $\phi$ over a rectangle. Now use $\cos^2\theta = \tfrac12(1 + \cos 2\theta)$ and $\sin^2\phi = 1 - \cos^2\phi$:

$$\int_0^{2\pi}\tfrac12(1 + \cos 2\theta)\,d\theta = \tfrac12\Big[\theta + \tfrac12\sin 2\theta\Big]_0^{2\pi} = \pi,$$

$$\int_0^{\pi}(\sin\phi - \sin\phi\cos^2\phi)\,d\phi = \Big[-\cos\phi + \tfrac13\cos^3\phi\Big]_0^{\pi} = \left(1 - \tfrac13\right) - \left(-1 + \tfrac13\right) = \tfrac43.$$

Therefore

$$\iint_S x^2\,dS = \pi \cdot \tfrac43 = \frac{4\pi}{3}.$$

*Check by symmetry.* By symmetry $\iint_S x^2\,dS = \iint_S y^2\,dS = \iint_S z^2\,dS$, and the three add up to $\iint_S (x^2+y^2+z^2)\,dS = \iint_S 1\,dS = 4\pi$, the area of the unit sphere. So each is $4\pi/3$, with no integration at all. Symmetry tricks like this are worth looking for before you parametrize anything.

---

## Applications: mass and center of mass of a thin sheet

Think of a thin sheet (aluminium foil, a soap film, a shell of paint) shaped like $S$, with **area density** $\rho(x, y, z)$ (mass per unit area). The Riemann sum of Definition 1 adds "density times patch area", so the total mass is

$$m = \iint_S \rho(x, y, z)\,dS,$$

and the center of mass is $(\bar x, \bar y, \bar z)$ with

$$\bar x = \frac1m\iint_S x\,\rho(x, y, z)\,dS, \qquad \bar y = \frac1m\iint_S y\,\rho(x, y, z)\,dS, \qquad \bar z = \frac1m\iint_S z\,\rho(x, y, z)\,dS.$$

Here $m$ is the total mass and each numerator is the first moment of the sheet in the corresponding coordinate. Moments of inertia work the same way: weight $\rho$ by the squared distance to the axis (Exercise 39). In probability language, $\rho/m$ is a probability density on the surface and $\bar x$ is an expected value; the formulas are literally averages of the coordinates.

---

## Graphs

A surface given as a graph $z = g(x, y)$ over a region $D$ of the $xy$-plane is a parametric surface in disguise: use $x$ and $y$ themselves as the parameters,

$$x = x, \qquad y = y, \qquad z = g(x, y).$$

Then

$$\mathbf r_x = \mathbf i + \left(\frac{\partial g}{\partial x}\right)\mathbf k, \qquad \mathbf r_y = \mathbf j + \left(\frac{\partial g}{\partial y}\right)\mathbf k,$$

and the cross product is

> **Equation 3.**
> $$\mathbf r_x \times \mathbf r_y = -\frac{\partial g}{\partial x}\,\mathbf i - \frac{\partial g}{\partial y}\,\mathbf j + \mathbf k$$

so that

$$\lvert \mathbf r_x \times \mathbf r_y \rvert = \sqrt{\left(\frac{\partial z}{\partial x}\right)^2 + \left(\frac{\partial z}{\partial y}\right)^2 + 1}.$$

Formula 2 therefore specializes to:

> **Formula 4.**
> $$\iint_S f(x, y, z)\,dS = \iint_D f\big(x, y, g(x, y)\big)\sqrt{\left(\frac{\partial z}{\partial x}\right)^2 + \left(\frac{\partial z}{\partial y}\right)^2 + 1}\;dA$$
> Here $D$ is the projection of $S$ onto the $xy$-plane, $f(x, y, g(x,y))$ is $f$ evaluated on the surface, $\partial z/\partial x = g_x$ and $\partial z/\partial y = g_y$ are the slopes of the surface in the $x$- and $y$-directions, and $dA = dx\,dy$.

The square-root factor is the same one you met for surface area of a graph (Section 15.6). Geometrically it is $1/\cos\gamma$, where $\gamma$ is the angle between the surface normal and the $z$-axis: a steep piece of surface covers more area than its shadow on the $xy$-plane, and the root is exactly the correction.

The roles of the variables are interchangeable. If $S$ is better described as $y = h(x, z)$ with projection $D$ onto the $xz$-plane, then

$$\iint_S f(x, y, z)\,dS = \iint_D f\big(x, h(x, z), z\big)\sqrt{\left(\frac{\partial y}{\partial x}\right)^2 + \left(\frac{\partial y}{\partial z}\right)^2 + 1}\;dA,$$

where now $dA = dx\,dz$; and similarly for $x = k(y, z)$ projected onto the $yz$-plane. Choose whichever projection makes $S$ a single graph and $D$ a simple region.

### Example 2 — $\iint_S y\,dS$ on the surface $z = x + y^2$

Evaluate $\iint_S y\,dS$, where $S$ is the surface $z = x + y^2$, $0 \le x \le 1$, $0 \le y \le 2$ (Figure 2).

*Solution.* Here $g(x, y) = x + y^2$, so

$$\frac{\partial z}{\partial x} = 1, \qquad \frac{\partial z}{\partial y} = 2y,$$

and the stretching factor is $\sqrt{1 + 1 + 4y^2} = \sqrt{2 + 4y^2} = \sqrt2\,\sqrt{1 + 2y^2}$. The integrand $f = y$ contains no $z$, so nothing needs substituting. By Formula 4, over the rectangle $D = [0,1]\times[0,2]$,

$$\iint_S y\,dS = \int_0^1\!\!\int_0^2 y\sqrt{1 + 1 + 4y^2}\,dy\,dx = \int_0^1 dx \;\cdot\; \sqrt2\int_0^2 y\sqrt{1 + 2y^2}\,dy.$$

The $x$-integral is $1$. For the $y$-integral substitute $w = 1 + 2y^2$, $dw = 4y\,dy$:

$$\sqrt2\int_0^2 y\sqrt{1 + 2y^2}\,dy = \sqrt2\cdot\tfrac14\cdot\tfrac23\Big[(1 + 2y^2)^{3/2}\Big]_0^2 = \frac{\sqrt2}{6}\left(9^{3/2} - 1\right) = \frac{\sqrt2}{6}\cdot 26 = \frac{13\sqrt2}{3}.$$

> **Figure 2 — The surface $z = x + y^2$.** The graph over the rectangle $0 \le x \le 1$, $0 \le y \le 2$: a curved sheet rising gently in the $x$-direction (slope 1) and steeply, parabolically, in the $y$-direction, from height $0$ at the origin to height $5$ at $(1, 2)$.

```plot
{ "type": "3d", "title": "Figure 2 — z = x + y², 0 ≤ x ≤ 1, 0 ≤ y ≤ 2", "width": 460, "height": 360,
  "box": {"x": [0, 1], "y": [0, 2], "z": [0, 5]},
  "surfaces": [ {"fn": "x + y*y", "x": [0, 1], "y": [0, 2], "grid": 16, "color": "#5b8fd1"} ] }
```

---

## Piecewise-smooth surfaces

Many surfaces you care about (the surface of a box, a can with lids, a cylinder cut by a slanted plane) are not one smooth sheet but several glued along edges. A **piecewise-smooth** surface is a finite union of smooth surfaces $S_1, S_2, \dots, S_n$ that meet only along their boundaries, and the surface integral over it is simply the sum:

$$\iint_S f(x, y, z)\,dS = \iint_{S_1} f(x, y, z)\,dS + \cdots + \iint_{S_n} f(x, y, z)\,dS.$$

The edges have zero area, so they contribute nothing. In practice: draw the surface, list the pieces, choose the most convenient parametrization or projection for each piece separately, and add.

### Example 3 — A cylinder with a slanted lid

Evaluate $\iint_S z\,dS$, where $S$ consists of three pieces: the side $S_1$ is the cylinder $x^2 + y^2 = 1$; the bottom $S_2$ is the disk $x^2 + y^2 \le 1$ in the plane $z = 0$; and the top $S_3$ is the part of the plane $z = 1 + x$ lying above $S_2$.

*Solution.* Figure 3 shows $S$ (the axes are turned from their usual position to give a better view).

**Side $S_1$.** Use $\theta$ and $z$ as parameters (cylindrical coordinates with $r = 1$, as in Example 5 of Section 16.6):

$$x = \cos\theta, \qquad y = \sin\theta, \qquad z = z,$$

where $0 \le \theta \le 2\pi$ and $0 \le z \le 1 + x = 1 + \cos\theta$ (the side runs from the floor up to the slanted lid). Then

$$\mathbf r_\theta \times \mathbf r_z = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ -\sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{vmatrix} = \cos\theta\,\mathbf i + \sin\theta\,\mathbf j,$$

so $\lvert \mathbf r_\theta \times \mathbf r_z\rvert = \sqrt{\cos^2\theta + \sin^2\theta} = 1$. (Makes sense: the parametrization is just unrolling the cylinder of radius 1 into a flat strip, with no stretching.) Hence

$$\iint_{S_1} z\,dS = \int_0^{2\pi}\!\!\int_0^{1 + \cos\theta} z\,dz\,d\theta = \int_0^{2\pi} \tfrac12(1 + \cos\theta)^2\,d\theta = \tfrac12\int_0^{2\pi}\Big[1 + 2\cos\theta + \tfrac12(1 + \cos 2\theta)\Big]d\theta$$

$$= \tfrac12\Big[\tfrac32\theta + 2\sin\theta + \tfrac14\sin 2\theta\Big]_0^{2\pi} = \tfrac12\cdot 3\pi = \frac{3\pi}{2}.$$

**Bottom $S_2$.** It lies in the plane $z = 0$, so the integrand is identically zero there:

$$\iint_{S_2} z\,dS = \iint_{S_2} 0\,dS = 0.$$

**Top $S_3$.** It is the graph of $g(x, y) = 1 + x$ over the unit disk $D$, with $g_x = 1$, $g_y = 0$, so the stretching factor is $\sqrt{1 + 1 + 0} = \sqrt2$ (a plane tilted at $45^\circ$ has area $\sqrt2$ times its shadow). By Formula 4, then polar coordinates $x = r\cos\theta$, $dA = r\,dr\,d\theta$:

$$\iint_{S_3} z\,dS = \iint_D (1 + x)\sqrt2\,dA = \sqrt2\int_0^{2\pi}\!\!\int_0^1 (1 + r\cos\theta)\,r\,dr\,d\theta = \sqrt2\int_0^{2\pi}\!\!\int_0^1 (r + r^2\cos\theta)\,dr\,d\theta$$

$$= \sqrt2\int_0^{2\pi}\left(\tfrac12 + \tfrac13\cos\theta\right)d\theta = \sqrt2\Big[\tfrac{\theta}{2} + \tfrac{\sin\theta}{3}\Big]_0^{2\pi} = \sqrt2\,\pi.$$

**Total.**

$$\iint_S z\,dS = \iint_{S_1} z\,dS + \iint_{S_2} z\,dS + \iint_{S_3} z\,dS = \frac{3\pi}{2} + 0 + \sqrt2\,\pi = \left(\frac32 + \sqrt2\right)\pi.$$

> **Figure 3 — The closed surface of Example 3.** A circular cylinder of radius 1 standing on the unit disk $S_2$ in the $xy$-plane; its side $S_1$ ($x^2 + y^2 = 1$) is cut off at the top by the slanted plane $S_3$ ($z = 1 + x$), so the side is tallest (height 2) at $(1, 0)$ and shrinks to height 0 at $(-1, 0)$, where lid and floor touch.

```plot
{ "type": "3d", "title": "Figure 3 — side S₁, bottom S₂, slanted top S₃ (z = 1 + x)", "width": 460, "height": 380,
  "box": {"x": [-1.2, 1.2], "y": [-1.2, 1.2], "z": [0, 2.2]}, "view": {"azimuth": 20, "elevation": 22},
  "paramSurfaces": [
    {"x": "cos(u)", "y": "sin(u)", "z": "v*(1 + cos(u))", "u": [0, 6.2832], "v": [0, 1], "grid": 24, "color": "#5b8fd1"},
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "1 + v*cos(u)", "u": [0, 6.2832], "v": [0, 1], "grid": 16, "color": "#e0a040"},
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "0", "u": [0, 6.2832], "v": [0, 1], "grid": 12, "color": "#9aa5b5"} ],
  "points3d": [ {"at": [1, 0, 2], "label": "S₃"}, {"at": [0, -1, 0.6], "label": "S₁"}, {"at": [0, 0, 0], "label": "S₂"} ] }
```

*Why the answer is positive and how big it is.* $z \ge 0$ everywhere on $S$, and the integral is "average height times area". The total area is $\pi$ (floor) $+\,2\pi$ (side, since $\int_0^{2\pi}(1+\cos\theta)\,d\theta = 2\pi$) $+\,\sqrt2\pi$ (lid) $\approx 13.9$, and the answer $(1.5 + 1.41)\pi \approx 9.1$ means an average height of about $0.66$: plausible, since the floor sits at height $0$ and the lid averages height $1$. Sanity checks of this kind catch dropped factors of $\sqrt2$.

---

*End of Unit 1 of Section 16.7. Unit 2 covers oriented surfaces, the surface integral (flux) of a vector field, and its applications to fluid flow, Gauss's Law and heat flow (Examples 4–6).*
