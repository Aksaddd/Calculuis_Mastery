# Section 16.8 — Exercises

*Covers pp. 1097–1098 of the book (PDF pp. 1125–1126). Full set: Exercises 1–20. Stewart groups them by what you are asked to evaluate; I keep his groupings and numbering exactly.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Same boundary, same flux (Exercise 1)

**1.** `[HINT]` The figure shows a hemisphere $H$ and a piece $P$ of a paraboloid. $\mathbf{F}$ is a vector field on $\mathbb{R}^3$ whose components have continuous partial derivatives. Explain why

$$\iint_H \operatorname{curl}\mathbf{F}\cdot d\mathbf{S} = \iint_P \operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$$

> **Figure — Exercise 1: the hemisphere $H$ and the paraboloid piece $P$.** Two side-by-side 3-D sketches on the same axes. Left: the upper hemisphere $H$ of radius 2 centred at the origin, reaching height 2 (the $z$-axis is marked up to 4). Right: the paraboloid cap $P$ opening downward with vertex at $(0, 0, 4)$, meeting the $xy$-plane in the same circle of radius 2. Both surfaces have the circle $x^2 + y^2 = 4$, $z = 0$ as their edge.

```plot
{ "type": "3d", "title": "Exercise 1 — hemisphere H", "width": 360, "height": 320,
  "box": {"x": [-2.2, 2.2], "y": [-2.2, 2.2], "z": [0, 4.2]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "2*sin(v)*cos(u)", "y": "2*sin(v)*sin(u)", "z": "2*cos(v)", "u": [0, 6.2832], "v": [0, 1.5708], "grid": 20, "color": "#f2b880"}],
  "curves3d": [{"x": "2*cos(t)", "y": "2*sin(t)", "z": "0", "t": [0, 6.2832], "color": "#24603a"}],
  "points3d": [{"at": [-1.6, -1.6, 1.2], "label": "H"}, {"at": [0, 0, 4], "label": "4"}] }
```

```plot
{ "type": "3d", "title": "Exercise 1 — paraboloid piece P", "width": 360, "height": 320,
  "box": {"x": [-2.2, 2.2], "y": [-2.2, 2.2], "z": [0, 4.2]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v*cos(u)", "y": "v*sin(u)", "z": "4 - v*v", "u": [0, 6.2832], "v": [0, 2], "grid": 20, "color": "#b5d98a"}],
  "curves3d": [{"x": "2*cos(t)", "y": "2*sin(t)", "z": "0", "t": [0, 6.2832], "color": "#24603a"}],
  "points3d": [{"at": [-1.0, -1.0, 2.6], "label": "P"}] }
```

---

## Evaluate a surface integral of a curl (Exercises 2–6)

**2–6.** Use Stokes' Theorem to evaluate $\displaystyle\iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$.

**2.** $\mathbf{F}(x, y, z) = 2y\cos z\,\mathbf{i} + e^x\sin z\,\mathbf{j} + xe^y\,\mathbf{k}$; $S$ is the hemisphere $x^2 + y^2 + z^2 = 9$, $z \ge 0$, oriented upward.

**3.** $\mathbf{F}(x, y, z) = x^2z^2\,\mathbf{i} + y^2z^2\,\mathbf{j} + xyz\,\mathbf{k}$; $S$ is the part of the paraboloid $z = x^2 + y^2$ inside the cylinder $x^2 + y^2 = 4$, oriented upward.

**4.** $\mathbf{F}(x, y, z) = x^2y^3z\,\mathbf{i} + \sin(xyz)\,\mathbf{j} + xyz\,\mathbf{k}$; $S$ is the part of the cone $y^2 = x^2 + z^2$ between the planes $y = 0$ and $y = 3$, oriented in the direction of the positive $y$-axis.

**5.** `[HINT]` $\mathbf{F}(x, y, z) = xyz\,\mathbf{i} + xy\,\mathbf{j} + x^2yz\,\mathbf{k}$; $S$ is the top and the four sides (not the bottom) of the cube with vertices $(\pm1, \pm1, \pm1)$, oriented outward. [*Hint:* Use Equation 3.]

**6.** $\mathbf{F}(x, y, z) = e^{xy}\cos z\,\mathbf{i} + x^2z\,\mathbf{j} + xy\,\mathbf{k}$; $S$ is the hemisphere $x = \sqrt{1 - y^2 - z^2}$, oriented in the direction of the positive $x$-axis. [*Hint:* Use Equation 3.]

---

## Evaluate a line integral (Exercises 7–10)

**7–10.** Use Stokes' Theorem to evaluate $\displaystyle\int_C \mathbf{F}\cdot d\mathbf{r}$. In each case $C$ is oriented counterclockwise as viewed from above.

**7.** `[HINT]` $\mathbf{F}(x, y, z) = (x + y^2)\,\mathbf{i} + (y + z^2)\,\mathbf{j} + (z + x^2)\,\mathbf{k}$; $C$ is the triangle with vertices $(1, 0, 0)$, $(0, 1, 0)$, and $(0, 0, 1)$.

**8.** $\mathbf{F}(x, y, z) = e^{-x}\,\mathbf{i} + e^x\,\mathbf{j} + e^z\,\mathbf{k}$; $C$ is the boundary of the part of the plane $2x + y + 2z = 2$ in the first octant.

**9.** $\mathbf{F}(x, y, z) = yz\,\mathbf{i} + 2xz\,\mathbf{j} + e^{xy}\,\mathbf{k}$; $C$ is the circle $x^2 + y^2 = 16$, $z = 5$.

**10.** $\mathbf{F}(x, y, z) = xy\,\mathbf{i} + 2z\,\mathbf{j} + 3y\,\mathbf{k}$; $C$ is the curve of intersection of the plane $x + z = 5$ and the cylinder $x^2 + y^2 = 9$.

---

## Evaluate, then graph (Exercises 11–12)

**11.** (a) Use Stokes' Theorem to evaluate $\int_C \mathbf{F}\cdot d\mathbf{r}$, where $\mathbf{F}(x, y, z) = x^2z\,\mathbf{i} + xy^2\,\mathbf{j} + z^2\,\mathbf{k}$ and $C$ is the curve of intersection of the plane $x + y + z = 1$ and the cylinder $x^2 + y^2 = 9$, oriented counterclockwise as viewed from above.
(b) `[GRAPH]` Graph the plane and the cylinder, choosing domains so that both the curve $C$ and the surface you used in part (a) are visible.
(c) `[GRAPH]` Find parametric equations for $C$ and use them to graph $C$.

**12.** (a) Use Stokes' Theorem to evaluate $\int_C \mathbf{F}\cdot d\mathbf{r}$, where $\mathbf{F}(x, y, z) = x^2y\,\mathbf{i} + \tfrac13x^3\,\mathbf{j} + xy\,\mathbf{k}$ and $C$ is the curve of intersection of the hyperbolic paraboloid $z = y^2 - x^2$ and the cylinder $x^2 + y^2 = 1$, oriented counterclockwise as viewed from above.
(b) `[GRAPH]` Graph the hyperbolic paraboloid and the cylinder, choosing domains so that both the curve $C$ and the surface you used in part (a) are visible.
(c) `[GRAPH]` Find parametric equations for $C$ and use them to graph $C$.

---

## Verify Stokes' Theorem (Exercises 13–15)

**13–15.** Verify that Stokes' Theorem is true for the given vector field $\mathbf{F}$ and surface $S$.

**13.** $\mathbf{F}(x, y, z) = -y^2\,\mathbf{i} + x\,\mathbf{j} + z^2\,\mathbf{k}$; $S$ is the part of the paraboloid $z = x^2 + y^2$ below the plane $z = 1$, oriented upward.

**14.** $\mathbf{F}(x, y, z) = x\,\mathbf{i} + y\,\mathbf{j} + xyz\,\mathbf{k}$; $S$ is the part of the plane $2x + y + z = 2$ in the first octant, oriented upward.

**15.** `[HINT]` $\mathbf{F}(x, y, z) = y\,\mathbf{i} + z\,\mathbf{j} + x\,\mathbf{k}$; $S$ is the hemisphere $x^2 + y^2 + z^2 = 1$, $y \ge 0$, oriented in the direction of the positive $y$-axis.

---

## Theory and applications (Exercises 16–20)

**16.** Let $C$ be a simple closed smooth curve in the plane $x + y + z = 1$. Show that the line integral

$$\int_C z\,dx - 2x\,dy + 3y\,dz$$

depends only on the area of the region enclosed by $C$, not on the shape of $C$ or where it sits in the plane.

**17.** A particle moves along line segments from the origin to the points $(1, 0, 0)$, $(1, 2, 1)$, $(0, 2, 1)$, and back to the origin under the force field

$$\mathbf{F}(x, y, z) = z^2\,\mathbf{i} + 2xy\,\mathbf{j} + 4y^2\,\mathbf{k}$$

Find the work done.

**18.** Evaluate

$$\int_C (y + \sin x)\,dx + (z^2 + \cos y)\,dy + x^3\,dz$$

where $C$ is the curve $\mathbf{r}(t) = \langle \sin t, \cos t, \sin 2t\rangle$, $0 \le t \le 2\pi$. [*Hint:* Observe that $C$ lies on the surface $z = 2xy$.]

**19.** `[HINT]` If $S$ is a sphere and $\mathbf{F}$ satisfies the hypotheses of Stokes' Theorem, show that $\iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S} = 0$.

**20.** Suppose $S$ and $C$ satisfy the hypotheses of Stokes' Theorem and $f$, $g$ have continuous second-order partial derivatives. Use Exercises 24 and 26 in Section 16.5 to show the following.

(a) $\displaystyle\int_C (f\nabla g)\cdot d\mathbf{r} = \iint_S (\nabla f\times\nabla g)\cdot d\mathbf{S}$

(b) $\displaystyle\int_C (f\nabla f)\cdot d\mathbf{r} = 0$

(c) $\displaystyle\int_C (f\nabla g + g\nabla f)\cdot d\mathbf{r} = 0$

---

## Study guide

The section has really one skill, used in two directions, plus a handful of conceptual facts. Must-do list:

- **Exercise 1 and Exercise 5** — the surface-independence idea (Equation 3). Once you see that only the boundary matters, a five-faced box collapses to a single square, and a hemisphere to a flat disk. Exercise 6 is the same move sideways (boundary in the $yz$-plane).
- **Exercise 2 or 3** — surface integral → line integral: find the boundary, parametrize it with the right orientation, integrate $\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)$. Exercise 4 adds the twist of an orientation along the $y$-axis; get the direction of the boundary circle right with the right-hand rule.
- **Exercises 7 and 10** — line integral → surface integral over the flattest surface the curve bounds (a triangle in a plane, an ellipse in a plane), exactly as in Example 1. Exercise 9 is the easy horizontal-disk case.
- **Exercise 13** — a full verification: compute both sides independently. Doing one of these by hand is the best way to internalize the orientation conventions. It reuses the field of Example 1.
- **Exercises 16 and 19** — theory. Exercise 16 shows why a *constant* curl turns a line integral into "constant × area"; Exercise 19 (a closed surface has no boundary) foreshadows the Divergence Theorem fact $\operatorname{div}\operatorname{curl}\mathbf{F} = 0$.
- **Exercise 17** — a work problem where Stokes saves you four separate line integrals: the path is a closed planar quadrilateral, so find its plane first.

Common traps: forgetting that a surface integral "over the hemisphere" can be replaced only by a surface with the *same oriented* boundary; orienting the boundary circle clockwise by accident when the normal points along a non-vertical axis; and using the area of the tilted surface instead of the projected region when the integrand is $(\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS$ rewritten via Formula 16.7.10.

---

*End of Section 16.8. The next section, 16.9, takes up the Divergence Theorem.*
