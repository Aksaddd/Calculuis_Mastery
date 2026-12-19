# Section 16.7 — Surface Integrals: Oriented Surfaces and Flux

*Covers pp. 1085–1090 of the book (PDF pp. 1113–1118). This unit explains what it means to orient a surface (and why the Möbius strip cannot be oriented), defines the surface integral of a vector field as a flux, derives the working formulas for parametric surfaces and for graphs, and applies flux to fluid flow, electric fields (Gauss's Law) and heat conduction. Examples 4–6.*

---

## Oriented surfaces

A scalar surface integral does not care which way the surface "faces". A flux integral does: it measures how much of something crosses the surface, and "crossing" needs a direction to count as positive. So before defining flux you must say which side of the surface is the positive side. Not every surface allows a consistent choice.

### The Möbius strip

The standard counterexample is the **Möbius strip** (Figure 4), named after the German geometer August Möbius (1790–1868). You can make one in a minute: take a long rectangular strip of paper, give it a half-twist, and tape the short ends together (Figure 5).

Now imagine an ant walking along the middle of the strip from a point $P$. After one trip around it is back above $P$ but on the "other side" of the paper, upside down relative to where it started. Keep walking and after a second lap it returns to $P$ right side up, without ever stepping over an edge. So the strip has only **one side**. (If you build one, draw a pencil line down the middle and you will see the line cover "both sides" before it closes up.) You can draw it with the parametric equations of Exercise 32 in Section 16.6.

The consequence: if you pick a unit normal at $P$ and slide it continuously around the strip, it comes back pointing the opposite way. There is no continuous choice of normal, and so no meaningful notion of "flux through" the strip.

> **Figure 4 — A Möbius strip.** A band that circles once around a vertical axis while its cross-section makes a half-turn, so the band has a single side and a single edge. A point $P$ is marked on the band.

```plot
{ "type": "3d", "title": "Figure 4 — a Möbius strip", "width": 460, "height": 340,
  "box": {"x": [-2.6, 2.6], "y": [-2.6, 2.6], "z": [-1.2, 1.2]}, "aspect": "equal", "view": {"azimuth": 40, "elevation": 30},
  "paramSurfaces": [ {"x": "(2 + v*cos(u/2))*cos(u)", "y": "(2 + v*cos(u/2))*sin(u)", "z": "v*sin(u/2)",
                      "u": [0, 6.2832], "v": [-0.6, 0.6], "grid": 40, "color": "#5b8fd1"} ],
  "points3d": [ {"at": [2, 0, 0], "label": "P"} ] }
```

> **Figure 5 — Constructing a Möbius strip.** A paper rectangle with corners labelled $A, B$ on one short edge and $C, D$ on the other. Instead of taping $A$ to $C$ and $B$ to $D$ (which would make a cylinder), the strip is given a half-twist so that $A$ meets $D$ and $B$ meets $C$. (A physical construction; no plot.)

There is an interactive version (TEC Visual 16.7) showing a normal vector being carried around the strip and flipping.

### Orientable surfaces and orientations

From now on only **orientable** (two-sided) surfaces are considered. Take a surface $S$ that has a tangent plane at every point $(x, y, z)$ except possibly at boundary points. At each such point there are exactly two unit normal vectors, $\mathbf n_1$ and $\mathbf n_2 = -\mathbf n_1$ (Figure 6).

> **Definition (oriented surface).** If it is possible to choose a unit normal vector $\mathbf n$ at every such point $(x, y, z)$ of $S$ so that $\mathbf n$ varies **continuously** over $S$, then $S$ is called an **oriented surface**, and that choice of $\mathbf n$ is an **orientation** of $S$.

Every orientable surface (connected, say) has exactly two orientations: a choice and its negative (Figure 7). Think of it as painting one side of the surface red; the orientation is the normal that sticks out of the red side.

> **Figure 6 — The two unit normals at a point.** A curved surface in $xyz$-space with a point on it; one unit normal $\mathbf n_1$ points up and away from the surface, the other $\mathbf n_2 = -\mathbf n_1$ points down through it.

```plot
{ "type": "3d", "title": "Figure 6 — n₁ and n₂ = −n₁ at a point of S", "width": 440, "height": 340,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 3]},
  "surfaces": [ {"fn": "1.5 - 0.25*(x*x + y*y)", "x": [-1.5, 1.5], "y": [-1.5, 1.5], "grid": 14, "color": "#5b8fd1"} ],
  "points3d": [ {"at": [0.6, 0.4, 1.37]} ],
  "vectors3d": [ {"from": [0.6, 0.4, 1.37], "to": [0.87, 0.58, 2.27], "label": "n₁"},
                 {"from": [0.6, 0.4, 1.37], "to": [0.33, 0.22, 0.47], "label": "n₂"} ] }
```

> **Figure 7 — The two orientations of an orientable surface.** The same smooth, gently curved surface drawn twice. On the left, unit normals at many points all point to one side (up); on the right, the normals at the same points all point to the other side (down). In each picture the normals vary continuously from point to point.

```plot
{ "type": "3d", "title": "Figure 7 (left) — one orientation: normals up", "width": 420, "height": 320,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-1, 1.6]},
  "surfaces": [ {"fn": "0.3*sin(1.5*x) + 0.2*y", "x": [-1.5, 1.5], "y": [-1.5, 1.5], "grid": 12, "color": "#5b8fd1"} ],
  "vectors3d": [ {"from": [-1, -1, -0.5], "to": [-1.03, -1.2, 0.48]}, {"from": [0, -1, -0.2], "to": [-0.4, -1.18, 0.7]},
                 {"from": [1, -1, 0.1], "to": [0.97, -1.2, 1.08]}, {"from": [-1, 1, -0.1], "to": [-1.03, 0.8, 0.88]},
                 {"from": [0, 1, 0.2], "to": [-0.4, 0.82, 1.1]}, {"from": [1, 1, 0.5], "to": [0.97, 0.8, 1.48]} ] }
```

```plot
{ "type": "3d", "title": "Figure 7 (right) — the other orientation: normals down", "width": 420, "height": 320,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-1.5, 1.5]},
  "surfaces": [ {"fn": "0.3*sin(1.5*x) + 0.2*y", "x": [-1.5, 1.5], "y": [-1.5, 1.5], "grid": 12, "color": "#5b8fd1"} ],
  "vectors3d": [ {"from": [-1, -1, -0.5], "to": [-0.97, -0.8, -1.48]}, {"from": [0, -1, -0.2], "to": [0.4, -0.82, -1.1]},
                 {"from": [1, -1, 0.1], "to": [1.03, -0.8, -0.88]}, {"from": [-1, 1, -0.1], "to": [-0.97, 1.2, -1.08]},
                 {"from": [0, 1, 0.2], "to": [0.4, 1.18, -0.7]}, {"from": [1, 1, 0.5], "to": [1.03, 1.2, -0.48]} ] }
```

### Orientation of a graph

For a graph $z = g(x, y)$, Equation 3 of the previous unit, $\mathbf r_x \times \mathbf r_y = -g_x\,\mathbf i - g_y\,\mathbf j + \mathbf k$, hands you a normal at every point. Normalizing it gives the **natural orientation** of the graph:

> **Equation 5.**
> $$\mathbf n = \frac{-\dfrac{\partial g}{\partial x}\,\mathbf i - \dfrac{\partial g}{\partial y}\,\mathbf j + \mathbf k}{\sqrt{1 + \left(\dfrac{\partial g}{\partial x}\right)^2 + \left(\dfrac{\partial g}{\partial y}\right)^2}}$$
> where $\partial g/\partial x$ and $\partial g/\partial y$ are the partial derivatives of $g$, and the denominator is the length of the numerator, making $\mathbf n$ a unit vector.

The $\mathbf k$-component, $1/\sqrt{\cdots}$, is always positive, so this $\mathbf n$ always has an upward tilt: it is the **upward orientation**. Its negative is the downward orientation.

### Orientation of a parametric surface

A smooth orientable surface given by $\mathbf r(u, v)$ comes with a built-in orientation:

> **Equation 6.**
> $$\mathbf n = \frac{\mathbf r_u \times \mathbf r_v}{\lvert \mathbf r_u \times \mathbf r_v \rvert}$$
> where $\mathbf r_u$ and $\mathbf r_v$ are the tangent vectors along the grid curves; the opposite orientation is $-\mathbf n$.

Which of the two you get depends on the order of the parameters, since $\mathbf r_v \times \mathbf r_u = -\mathbf r_u \times \mathbf r_v$.

**The sphere.** In Example 4 of Section 16.6 the sphere $x^2 + y^2 + z^2 = a^2$ was parametrized by

$$\mathbf r(\phi, \theta) = a\sin\phi\cos\theta\,\mathbf i + a\sin\phi\sin\theta\,\mathbf j + a\cos\phi\,\mathbf k,$$

and Example 10 there found

$$\mathbf r_\phi \times \mathbf r_\theta = a^2\sin^2\phi\cos\theta\,\mathbf i + a^2\sin^2\phi\sin\theta\,\mathbf j + a^2\sin\phi\cos\phi\,\mathbf k, \qquad \lvert \mathbf r_\phi \times \mathbf r_\theta \rvert = a^2\sin\phi.$$

So the induced unit normal is

$$\mathbf n = \frac{\mathbf r_\phi \times \mathbf r_\theta}{\lvert \mathbf r_\phi \times \mathbf r_\theta \rvert} = \sin\phi\cos\theta\,\mathbf i + \sin\phi\sin\theta\,\mathbf j + \cos\phi\,\mathbf k = \frac1a\,\mathbf r(\phi, \theta).$$

This is the position vector divided by the radius: it points **outward** (Figure 8). Listing the parameters in the other order, $(\theta, \phi)$, would give $\mathbf r_\theta \times \mathbf r_\phi = -\mathbf r_\phi \times \mathbf r_\theta$ and hence the inward orientation (Figure 9).

### Closed surfaces

A **closed surface** is one that is the boundary of a solid region $E$ (a sphere, the surface of a cube, a can with both lids). For closed surfaces there is a convention: the **positive orientation** is the one whose normals point **outward** from $E$; inward normals give the **negative orientation**. Unless told otherwise, flux through a closed surface means outward flux. This convention is what the Divergence Theorem (Section 16.9) is built on.

> **Figure 8 — Positive orientation.** The unit sphere with unit normals drawn at points spread over it, every one pointing radially outward, away from the enclosed ball.

```plot
{ "type": "3d", "title": "Figure 8 — positive (outward) orientation of a sphere", "width": 440, "height": 380,
  "box": {"x": [-1.6, 1.6], "y": [-1.6, 1.6], "z": [-1.6, 1.6]},
  "paramSurfaces": [ {"x": "sin(v)*cos(u)", "y": "sin(v)*sin(u)", "z": "cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 20, "color": "#5b8fd1"} ],
  "vectors3d": [{"from":[0,0,1],"to":[0,0,1.5]},{"from":[0,0,-1],"to":[0,0,-1.5]},{"from":[0.71,0,0.71],"to":[1.06,0,1.06]},{"from":[0,0.71,0.71],"to":[0,1.06,1.06]},{"from":[-0.71,0,0.71],"to":[-1.06,0,1.06]},{"from":[0,-0.71,0.71],"to":[0,-1.06,1.06]},{"from":[0.5,0.5,0.71],"to":[0.75,0.75,1.06]},{"from":[-0.5,-0.5,0.71],"to":[-0.75,-0.75,1.06]},{"from":[1,0,0],"to":[1.5,0,0]},{"from":[0,1,0],"to":[0,1.5,0]},{"from":[-1,0,0],"to":[-1.5,0,0]},{"from":[0,-1,0],"to":[0,-1.5,0]},{"from":[0.71,0.71,0],"to":[1.06,1.06,0]},{"from":[-0.71,-0.71,0],"to":[-1.06,-1.06,0]},{"from":[0.71,0,-0.71],"to":[1.06,0,-1.06]},{"from":[0,0.71,-0.71],"to":[0,1.06,-1.06]},{"from":[-0.71,0,-0.71],"to":[-1.06,0,-1.06]},{"from":[0,-0.71,-0.71],"to":[0,-1.06,-1.06]},{"from":[0.5,0.5,-0.71],"to":[0.75,0.75,-1.06]},{"from":[-0.5,-0.5,-0.71],"to":[-0.75,-0.75,-1.06]}] }
```

> **Figure 9 — Negative orientation.** The same sphere with the unit normals reversed: every arrow starts on the sphere and points toward the center.

```plot
{ "type": "3d", "title": "Figure 9 — negative (inward) orientation of a sphere", "width": 440, "height": 380,
  "box": {"x": [-1.2, 1.2], "y": [-1.2, 1.2], "z": [-1.2, 1.2]},
  "paramSurfaces": [ {"x": "sin(v)*cos(u)", "y": "sin(v)*sin(u)", "z": "cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 20, "color": "#5b8fd1"} ],
  "vectors3d": [{"from":[0,0,1],"to":[0,0,0.55]},{"from":[0,0,-1],"to":[0,0,-0.55]},{"from":[0.71,0,0.71],"to":[0.39,0,0.39]},{"from":[0,0.71,0.71],"to":[0,0.39,0.39]},{"from":[-0.71,0,0.71],"to":[-0.39,0,0.39]},{"from":[0,-0.71,0.71],"to":[0,-0.39,0.39]},{"from":[0.5,0.5,0.71],"to":[0.28,0.27,0.39]},{"from":[-0.5,-0.5,0.71],"to":[-0.28,-0.27,0.39]},{"from":[1,0,0],"to":[0.55,0,0]},{"from":[0,1,0],"to":[0,0.55,0]},{"from":[-1,0,0],"to":[-0.55,0,0]},{"from":[0,-1,0],"to":[0,-0.55,0]},{"from":[0.71,0.71,0],"to":[0.39,0.39,0]},{"from":[-0.71,-0.71,0],"to":[-0.39,-0.39,0]},{"from":[0.71,0,-0.71],"to":[0.39,0,-0.39]},{"from":[0,0.71,-0.71],"to":[0,0.39,-0.39]},{"from":[-0.71,0,-0.71],"to":[-0.39,0,-0.39]},{"from":[0,-0.71,-0.71],"to":[0,-0.39,-0.39]},{"from":[0.5,0.5,-0.71],"to":[0.28,0.28,-0.39]},{"from":[-0.5,-0.5,-0.71],"to":[-0.28,-0.28,-0.39]}] }
```

---

## Surface integrals of vector fields

### The physical picture: fluid crossing a net

Let $S$ be an oriented surface with unit normal $\mathbf n$, and picture a fluid of density $\rho(x, y, z)$ moving with velocity field $\mathbf v(x, y, z)$. Treat $S$ as an imaginary surface that does not obstruct the flow, like a fishing net strung across a stream. The fluid's **mass flux density** is $\rho\mathbf v$: mass per unit time per unit area, as a vector pointing along the flow.

Cut $S$ into small patches $S_{ij}$ as before (Figure 10). Each patch is nearly flat, so the mass crossing it per unit time in the direction of $\mathbf n$ is approximately

$$(\rho\mathbf v\cdot\mathbf n)\,A(S_{ij}),$$

with $\rho$, $\mathbf v$, $\mathbf n$ evaluated at some point of the patch and $A(S_{ij})$ the patch area. Why the dot product? Only the component of $\rho\mathbf v$ perpendicular to the patch carries fluid through it; the component along the patch just slides past. That normal component is $\rho\mathbf v\cdot\mathbf n$ because $\mathbf n$ is a unit vector. Fluid flowing in the direction of $\mathbf n$ counts positive, against it negative.

Summing over patches and taking the limit is exactly Definition 1 applied to the scalar function $\rho\mathbf v\cdot\mathbf n$:

> **Equation 7.**
> $$\iint_S \rho\,\mathbf v\cdot\mathbf n\,dS = \iint_S \rho(x, y, z)\,\mathbf v(x, y, z)\cdot\mathbf n(x, y, z)\,dS$$
> where $\rho$ is the fluid density, $\mathbf v$ its velocity field and $\mathbf n$ the unit normal of the oriented surface $S$. It is the **rate of flow** (mass per unit time) through $S$ in the direction of $\mathbf n$.

> **Figure 10 — Flow through a patch.** An oriented surface $S$ in $xyz$-space with one small patch $S_{ij}$ highlighted. At a point of the patch two arrows are drawn: the unit normal $\mathbf n$ and the vector $\mathbf F = \rho\mathbf v$, which leans away from $\mathbf n$; only its component along $\mathbf n$ carries fluid through the patch.

```plot
{ "type": "3d", "title": "Figure 10 — F = ρv and the unit normal n at a patch S_ij", "width": 460, "height": 360,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]},
  "surfaces": [ {"fn": "1.2 + 0.25*sin(1.2*x) + 0.15*y", "x": [0.3, 2.7], "y": [0.3, 2.7], "grid": 12, "color": "#5b8fd1"},
                {"fn": "1.22 + 0.25*sin(1.2*x) + 0.15*y", "x": [1.3, 1.7], "y": [1.3, 1.7], "grid": 4, "color": "#24603a"} ],
  "vectors3d": [ {"from": [1.5, 1.5, 1.72], "to": [1.55, 1.35, 2.7], "label": "n"},
                 {"from": [1.5, 1.5, 1.72], "to": [2.3, 2.0, 2.6], "label": "F = ρv"} ],
  "points3d": [ {"at": [1.7, 1.2, 1.6], "label": "S_ij"} ] }
```

### Definition of flux

Write $\mathbf F = \rho\mathbf v$. This is just another vector field on $\mathbb R^3$, and Equation 7 reads $\iint_S \mathbf F\cdot\mathbf n\,dS$. Integrals of this shape occur all over physics even when $\mathbf F$ has nothing to do with fluids, so they get a name of their own.

> **Definition 8 (surface integral of a vector field, flux).** If $\mathbf F$ is a continuous vector field defined on an oriented surface $S$ with unit normal vector $\mathbf n$, then the **surface integral of $\mathbf F$ over $S$** is
> $$\iint_S \mathbf F\cdot d\mathbf S = \iint_S \mathbf F\cdot\mathbf n\,dS$$
> This integral is also called the **flux** of $\mathbf F$ across $S$. Here $d\mathbf S$ is shorthand for the vector area element $\mathbf n\,dS$.

In words: the flux of a vector field through $S$ is the ordinary (scalar) surface integral of its **normal component** $\mathbf F\cdot\mathbf n$. Reversing the orientation replaces $\mathbf n$ by $-\mathbf n$ and so changes the sign of the flux; that is the single biggest source of sign errors in this chapter.

### Evaluating flux on a parametric surface: Formula 9

If $S$ is given by $\mathbf r(u, v)$, $(u, v) \in D$, with the orientation of Equation 6, then combining Definition 8 with Formula 2:

$$\iint_S \mathbf F\cdot d\mathbf S = \iint_S \mathbf F\cdot\frac{\mathbf r_u \times \mathbf r_v}{\lvert \mathbf r_u \times \mathbf r_v\rvert}\,dS = \iint_D \left[\mathbf F(\mathbf r(u, v))\cdot\frac{\mathbf r_u \times \mathbf r_v}{\lvert \mathbf r_u \times \mathbf r_v\rvert}\right]\lvert \mathbf r_u \times \mathbf r_v\rvert\,dA.$$

The two lengths $\lvert\mathbf r_u \times \mathbf r_v\rvert$ cancel, which is the whole point:

> **Formula 9.**
> $$\iint_S \mathbf F\cdot d\mathbf S = \iint_D \mathbf F\cdot(\mathbf r_u \times \mathbf r_v)\,dA$$
> where $D$ is the parameter domain, $\mathbf F$ is evaluated at $\mathbf r(u, v)$, and $\mathbf r_u \times \mathbf r_v$ (not normalized) points in the direction of the chosen orientation. If it points the wrong way, multiply by $-1$.

> **Note.** Compare Formula 9 with the formula for line integrals of vector fields (Definition 16.2.13):
> $$\int_C \mathbf F\cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt,$$
> where $\mathbf r(t)$, $a \le t \le b$, traces $C$ in its given direction. In both, the unnormalized "velocity" object ($\mathbf r'$ or $\mathbf r_u\times\mathbf r_v$) is used directly and no square roots appear. That is why flux integrals are often easier than scalar surface integrals.

### Example 4 — Flux through the unit sphere

Find the flux of $\mathbf F(x, y, z) = z\,\mathbf i + y\,\mathbf j + x\,\mathbf k$ across the unit sphere $x^2 + y^2 + z^2 = 1$.

*Solution.* With the parametrization

$$\mathbf r(\phi, \theta) = \sin\phi\cos\theta\,\mathbf i + \sin\phi\sin\theta\,\mathbf j + \cos\phi\,\mathbf k, \qquad 0 \le \phi \le \pi,\ 0 \le \theta \le 2\pi,$$

the field on the sphere is obtained by substituting $x, y, z$:

$$\mathbf F(\mathbf r(\phi, \theta)) = \cos\phi\,\mathbf i + \sin\phi\sin\theta\,\mathbf j + \sin\phi\cos\theta\,\mathbf k,$$

and, from Example 10 in Section 16.6 (with $a = 1$),

$$\mathbf r_\phi \times \mathbf r_\theta = \sin^2\phi\cos\theta\,\mathbf i + \sin^2\phi\sin\theta\,\mathbf j + \sin\phi\cos\phi\,\mathbf k.$$

This is the outward normal (previous subsection), so the sphere gets its positive orientation, as the closed-surface convention requires. The dot product is

$$\mathbf F(\mathbf r(\phi, \theta))\cdot(\mathbf r_\phi \times \mathbf r_\theta) = \cos\phi\sin^2\phi\cos\theta + \sin^3\phi\sin^2\theta + \sin^2\phi\cos\phi\cos\theta = 2\sin^2\phi\cos\phi\cos\theta + \sin^3\phi\sin^2\theta.$$

By Formula 9,

$$\iint_S \mathbf F\cdot d\mathbf S = \int_0^{2\pi}\!\!\int_0^{\pi} \left(2\sin^2\phi\cos\phi\cos\theta + \sin^3\phi\sin^2\theta\right)d\phi\,d\theta$$

$$= 2\int_0^{\pi}\sin^2\phi\cos\phi\,d\phi\int_0^{2\pi}\cos\theta\,d\theta + \int_0^{\pi}\sin^3\phi\,d\phi\int_0^{2\pi}\sin^2\theta\,d\theta.$$

The first product vanishes because $\int_0^{2\pi}\cos\theta\,d\theta = 0$. In the second, $\int_0^\pi \sin^3\phi\,d\phi = \tfrac43$ and $\int_0^{2\pi}\sin^2\theta\,d\theta = \pi$, exactly as in Example 1. So

$$\iint_S \mathbf F\cdot d\mathbf S = 0 + \tfrac43\cdot\pi = \frac{4\pi}{3}.$$

*Interpretation.* If $\mathbf F$ is the velocity field of a fluid of density 1, then $4\pi/3$ is the net rate (mass per unit time) at which fluid leaves the unit ball through its surface. Positive net outflow means the ball contains a net "source"; in Section 16.9 you will see that $\operatorname{div}\mathbf F = 0 + 1 + 0 = 1$, and the volume of the ball is $4\pi/3$. That is not a coincidence.

> **Figure 11 — The field of Example 4 on the unit sphere.** The unit sphere with arrows of $\mathbf F = z\,\mathbf i + y\,\mathbf j + x\,\mathbf k$ attached at points spread over its surface. Near the $y$-axis the arrows point straight outward; near the $x$- and $z$-axes they swirl sideways, tangent-ish to the sphere.

```plot
{ "type": "3d", "title": "Figure 11 — F = z i + y j + x k at points of the unit sphere", "width": 460, "height": 380,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-1.5, 1.5]},
  "paramSurfaces": [ {"x": "sin(v)*cos(u)", "y": "sin(v)*sin(u)", "z": "cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 20, "color": "#5b8fd1"} ],
  "vectors3d": [{"from":[0,0,1],"to":[0.4,0,1]},{"from":[0,0,-1],"to":[-0.4,0,-1]},{"from":[0.71,0,0.71],"to":[0.99,0,0.99]},{"from":[0,0.71,0.71],"to":[0.28,0.99,0.71]},{"from":[-0.71,0,0.71],"to":[-0.42,0,0.42]},{"from":[0,-0.71,0.71],"to":[0.28,-0.99,0.71]},{"from":[0.5,0.5,0.71],"to":[0.78,0.7,0.91]},{"from":[-0.5,-0.5,0.71],"to":[-0.22,-0.7,0.51]},{"from":[1,0,0],"to":[1,0,0.4]},{"from":[0,1,0],"to":[0,1.4,0]},{"from":[-1,0,0],"to":[-1,0,-0.4]},{"from":[0,-1,0],"to":[0,-1.4,0]},{"from":[0.71,0.71,0],"to":[0.71,0.99,0.28]},{"from":[-0.71,-0.71,0],"to":[-0.71,-0.99,-0.28]},{"from":[0.71,0,-0.71],"to":[0.42,0,-0.42]},{"from":[0,0.71,-0.71],"to":[-0.28,0.99,-0.71]},{"from":[-0.71,0,-0.71],"to":[-0.99,0,-0.99]},{"from":[0,-0.71,-0.71],"to":[-0.28,-0.99,-0.71]},{"from":[0.5,0.5,-0.71],"to":[0.22,0.7,-0.51]},{"from":[-0.5,-0.5,-0.71],"to":[-0.78,-0.7,-0.91]}] }
```

### Flux through a graph: Formula 10

For a graph $z = g(x, y)$ over $D$, use $x$ and $y$ as parameters; Equation 3 gives $\mathbf r_x \times \mathbf r_y = -g_x\,\mathbf i - g_y\,\mathbf j + \mathbf k$, which points upward. Writing $\mathbf F = P\,\mathbf i + Q\,\mathbf j + R\,\mathbf k$,

$$\mathbf F\cdot(\mathbf r_x \times \mathbf r_y) = (P\,\mathbf i + Q\,\mathbf j + R\,\mathbf k)\cdot\left(-\frac{\partial g}{\partial x}\,\mathbf i - \frac{\partial g}{\partial y}\,\mathbf j + \mathbf k\right),$$

and Formula 9 becomes

> **Formula 10.**
> $$\iint_S \mathbf F\cdot d\mathbf S = \iint_D \left(-P\frac{\partial g}{\partial x} - Q\frac{\partial g}{\partial y} + R\right)dA$$
> where $P, Q, R$ are the components of $\mathbf F$ evaluated at $(x, y, g(x, y))$, $\partial g/\partial x$ and $\partial g/\partial y$ are the partial derivatives of the function whose graph is $S$, and $D$ is the projection of $S$ on the $xy$-plane.

This assumes the **upward** orientation; for the downward orientation multiply by $-1$. Analogous formulas hold when $S$ is a graph $y = h(x, z)$ or $x = k(y, z)$; you derive them in Exercises 35 and 36.

A quick sanity check on Formula 10: for a horizontal plane $z = c$ (so $g_x = g_y = 0$) it reduces to $\iint_D R\,dA$, the integral of the vertical component of $\mathbf F$, which is obviously right for an upward-facing flat sheet.

### Example 5 — Outward flux through a closed surface made of two pieces

Evaluate $\iint_S \mathbf F\cdot d\mathbf S$, where $\mathbf F(x, y, z) = y\,\mathbf i + x\,\mathbf j + z\,\mathbf k$ and $S$ is the boundary of the solid region $E$ enclosed by the paraboloid $z = 1 - x^2 - y^2$ and the plane $z = 0$.

*Solution.* $S$ consists of a parabolic top $S_1$ and a circular bottom $S_2$ (Figure 12). Because $S$ is closed, it gets the positive (outward) orientation. On the dome, outward means **upward**, so Formula 10 applies to $S_1$ with $D$ the projection of $S_1$ onto the $xy$-plane, namely the disk $x^2 + y^2 \le 1$.

On $S_1$:

$$P(x, y, z) = y, \qquad Q(x, y, z) = x, \qquad R(x, y, z) = z = 1 - x^2 - y^2,$$

$$\frac{\partial g}{\partial x} = -2x, \qquad \frac{\partial g}{\partial y} = -2y.$$

Therefore

$$\iint_{S_1}\mathbf F\cdot d\mathbf S = \iint_D \left(-P\frac{\partial g}{\partial x} - Q\frac{\partial g}{\partial y} + R\right)dA = \iint_D\left[-y(-2x) - x(-2y) + 1 - x^2 - y^2\right]dA = \iint_D (1 + 4xy - x^2 - y^2)\,dA.$$

Note that $R$ had to be written in terms of $x$ and $y$ using the surface equation. Switch to polar coordinates ($x = r\cos\theta$, $y = r\sin\theta$, $dA = r\,dr\,d\theta$):

$$= \int_0^{2\pi}\!\!\int_0^1 (1 - r^2 + 4r^2\cos\theta\sin\theta)\,r\,dr\,d\theta = \int_0^{2\pi}\!\!\int_0^1 (r - r^3 + 4r^3\cos\theta\sin\theta)\,dr\,d\theta$$

$$= \int_0^{2\pi}\left(\tfrac14 + \cos\theta\sin\theta\right)d\theta = \tfrac14(2\pi) + 0 = \frac{\pi}{2}.$$

(The $\cos\theta\sin\theta = \tfrac12\sin 2\theta$ term integrates to zero over a full period; equivalently, $4xy$ is odd in $x$ and the disk is symmetric.)

On the bottom disk $S_2$, outward means **downward**, so $\mathbf n = -\mathbf k$, and

$$\iint_{S_2}\mathbf F\cdot d\mathbf S = \iint_{S_2}\mathbf F\cdot(-\mathbf k)\,dS = \iint_D (-z)\,dA = \iint_D 0\,dA = 0,$$

because $z = 0$ on $S_2$.

Finally, by definition the flux through $S$ is the sum over the pieces:

$$\iint_S \mathbf F\cdot d\mathbf S = \iint_{S_1}\mathbf F\cdot d\mathbf S + \iint_{S_2}\mathbf F\cdot d\mathbf S = \frac{\pi}{2} + 0 = \frac{\pi}{2}.$$

*Check (preview of Section 16.9).* $\operatorname{div}\mathbf F = 0 + 0 + 1 = 1$, and the volume of $E$ is $\int_0^{2\pi}\!\int_0^1 (1 - r^2)\,r\,dr\,d\theta = \pi/2$. Same number.

> **Figure 12 — The closed surface of Example 5.** The paraboloid cap $S_1$, $z = 1 - x^2 - y^2$ for $z \ge 0$, a dome with vertex $(0, 0, 1)$ meeting the $xy$-plane in the unit circle; and the flat unit disk $S_2$ in the $xy$-plane closing it off from below.

```plot
{ "type": "3d", "title": "Figure 12 — dome S₁ (z = 1 − x² − y²) and base disk S₂", "width": 460, "height": 360,
  "box": {"x": [-1.2, 1.2], "y": [-1.2, 1.2], "z": [0, 1.2]},
  "paramSurfaces": [
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "1 - v*v", "u": [0, 6.2832], "v": [0, 1], "grid": 20, "color": "#5b8fd1"},
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "0", "u": [0, 6.2832], "v": [0, 1], "grid": 12, "color": "#9aa5b5"} ],
  "points3d": [ {"at": [0, 0, 1], "label": "S₁"}, {"at": [0.6, -0.6, 0], "label": "S₂"} ] }
```

---

## Other physical meanings of flux

### Electric flux and Gauss's Law

If $\mathbf E$ is an electric field (Example 5 in Section 16.1), then

$$\iint_S \mathbf E\cdot d\mathbf S$$

is the **electric flux** of $\mathbf E$ through $S$. One of the central laws of electrostatics, **Gauss's Law**, says that the net charge enclosed by a closed surface $S$ is

> **Equation 11 (Gauss's Law).**
> $$Q = \varepsilon_0\iint_S \mathbf E\cdot d\mathbf S$$
> where $Q$ is the net charge inside $S$, $\mathbf E$ is the electric field, $S$ has the outward orientation, and $\varepsilon_0$ is the **permittivity of free space**, a constant depending on the units ($\varepsilon_0 \approx 8.8542 \times 10^{-12}\ \mathrm{C^2/(N\cdot m^2)}$ in SI units: coulombs squared per newton per square metre).

For instance, if the field of Example 4 were an electric field, the charge inside the unit sphere would be $Q = \varepsilon_0\cdot\frac{4\pi}{3} = \frac{4\pi\varepsilon_0}{3}$.

### Heat flow

Suppose $u(x, y, z)$ is the temperature at the point $(x, y, z)$ of a body. Heat flows from hot to cold, i.e. in the direction of steepest *decrease* of temperature, and (Fourier's law) at a rate proportional to the temperature gradient. So the **heat flow** is the vector field

$$\mathbf F = -K\,\nabla u,$$

where $\nabla u$ is the gradient of the temperature and $K > 0$ is an experimentally determined constant called the **conductivity** of the material. The rate at which heat crosses a surface $S$ in the body is the flux

$$\iint_S \mathbf F\cdot d\mathbf S = -K\iint_S \nabla u\cdot d\mathbf S.$$

The same mathematics governs diffusion of a chemical down its concentration gradient, and (in quantitative finance) the heat equation that the Black–Scholes equation reduces to; flux of a gradient is the bookkeeping of "stuff flowing downhill".

### Example 6 — Heat flow out of a ball

The temperature $u$ in a metal ball is proportional to the square of the distance from the center of the ball. Find the rate of heat flow across a sphere $S$ of radius $a$ centered at the center of the ball.

*Solution.* Put the center at the origin. Then

$$u(x, y, z) = C(x^2 + y^2 + z^2),$$

where $C$ is the proportionality constant. The heat flow is

$$\mathbf F(x, y, z) = -K\nabla u = -KC(2x\,\mathbf i + 2y\,\mathbf j + 2z\,\mathbf k),$$

with $K$ the conductivity of the metal. Instead of parametrizing the sphere as in Example 4, notice that the outward unit normal to $x^2 + y^2 + z^2 = a^2$ at $(x, y, z)$ is just the position vector scaled to length 1:

$$\mathbf n = \frac1a(x\,\mathbf i + y\,\mathbf j + z\,\mathbf k).$$

Hence

$$\mathbf F\cdot\mathbf n = -\frac{2KC}{a}(x^2 + y^2 + z^2).$$

On $S$ we have $x^2 + y^2 + z^2 = a^2$, so $\mathbf F\cdot\mathbf n = -2aKC$, a **constant**. A constant pulls straight out of the integral, leaving the surface area:

$$\iint_S \mathbf F\cdot d\mathbf S = \iint_S \mathbf F\cdot\mathbf n\,dS = -2aKC\iint_S dS = -2aKC\,A(S) = -2aKC(4\pi a^2) = -8\pi KCa^3.$$

*Reading the sign.* If $C > 0$ the ball is hotter at the surface than at the center, so heat flows *inward* and the outward flux is negative, as found. The technique (normal component constant on the surface, so flux = constant × area) is worth remembering: it works whenever the field is radial and its size depends only on the distance from the center, and it is how you will do Exercises 46 and 47 in a line.

---

*End of Unit 2 of Section 16.7. Unit 3 lists the exercises (1–47).*
