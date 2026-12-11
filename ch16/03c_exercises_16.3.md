# Section 16.3 — Exercises

*Covers pp. 1053–1054 of the book (PDF pp. 1081–1082). Full set: Exercises 1–34. Stewart groups them by task; I preserve his groupings and numbering exactly. Instructions are given in condensed form; all functions, curves, points and data are as in the book.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Line integrals of gradients from a picture or a table (Exercises 1–2)

**1.** The figure shows a curve $C$ and a contour map of a function $f$ with continuous gradient. Find $\int_C \nabla f\cdot d\mathbf r$.

> **Figure — Exercise 1.** First-quadrant axes. Level curves of $f$ are nested arcs bowing outward from the origin, labeled $10, 20, 30, 40$ (each meeting the $y$-axis, higher values farther out) and two shorter arcs $50, 60$ in the upper right. The curve $C$ (with an arrow) starts on the level curve $10$ near the $y$-axis, rises to the right crossing the $20$ and $30$ curves, and ends on the level curve $40$.

```plot
{ "title": "Exercise 1 — contour map of f and the curve C", "width": 460, "height": 330, "xRange": [0, 6.2], "yRange": [0, 4.4], "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "3.1*cos(t)", "y": "2.0*sin(t)"}, "t": [0, 1.5708], "color": "#d6266b"},
    {"param": {"x": "4.4*cos(t)", "y": "2.83*sin(t)"}, "t": [0, 1.5708], "color": "#d6266b"},
    {"param": {"x": "5.4*cos(t)", "y": "3.43*sin(t)"}, "t": [0, 1.5708], "color": "#d6266b"},
    {"param": {"x": "7.0*cos(t)", "y": "3.98*sin(t)"}, "t": [0.58, 1.5708], "color": "#d6266b"},
    {"param": {"x": "7.6*cos(t)", "y": "4.7*sin(t)"}, "t": [0.62, 0.98], "color": "#d6266b"},
    {"param": {"x": "8.2*cos(t)", "y": "5.3*sin(t)"}, "t": [0.68, 0.92], "color": "#d6266b"},
    {"data": [[0.65, 1.96], [0.9, 2.35], [1.3, 2.72], [1.8, 2.92], [2.3, 3.05], [2.75, 3.25], [3.05, 3.42], [3.2, 3.54]], "mode": "line", "color": "#2a9fd6", "width": 2, "arrow": true}],
  "annotations": [
    {"x": 2.2, "y": 1.35, "text": "10"}, {"x": 3.1, "y": 1.95, "text": "20"}, {"x": 3.8, "y": 2.4, "text": "30"},
    {"x": 4.4, "y": 2.85, "text": "40"}, {"x": 4.9, "y": 3.15, "text": "50"}, {"x": 5.3, "y": 3.5, "text": "60"},
    {"x": 2.0, "y": 2.65, "text": "C", "color": "#2a9fd6"}] }
```

**2.** The table gives values of a function $f$ with continuous gradient. Find $\int_C \nabla f\cdot d\mathbf r$, where $C$ is given by
$$x = t^2 + 1 \qquad y = t^3 + t \qquad 0 \le t \le 1$$

**Table — Values of f(x, y) for Exercise 2**

| $x \backslash y$ | $0$ | $1$ | $2$ |
|---|---|---|---|
| $0$ | $1$ | $6$ | $4$ |
| $1$ | $3$ | $5$ | $7$ |
| $2$ | $8$ | $2$ | $9$ |

---

## Is F conservative? If so, find a potential (Exercises 3–10)

**3–10.** Decide whether $\mathbf F$ is conservative. If it is, find $f$ with $\mathbf F = \nabla f$.

**3.** $\mathbf F(x, y) = (2x - 3y)\,\mathbf i + (-3x + 4y - 8)\,\mathbf j$

**4.** $\mathbf F(x, y) = e^x\cos y\,\mathbf i + e^x\sin y\,\mathbf j$

**5.** $\mathbf F(x, y) = e^x\sin y\,\mathbf i + e^x\cos y\,\mathbf j$

**6.** $\mathbf F(x, y) = (3x^2 - 2y^2)\,\mathbf i + (4xy + 3)\,\mathbf j$

**7.** `[HINT]` $\mathbf F(x, y) = (ye^x + \sin y)\,\mathbf i + (e^x + x\cos y)\,\mathbf j$

**8.** $\mathbf F(x, y) = (xy\cos xy + \sin xy)\,\mathbf i + (x^2\cos xy)\,\mathbf j$

**9.** $\mathbf F(x, y) = (\ln y + 2xy^3)\,\mathbf i + (3x^2y^2 + x/y)\,\mathbf j$

**10.** $\mathbf F(x, y) = (xy\cosh xy + \sinh xy)\,\mathbf i + (x^2\cosh xy)\,\mathbf j$

---

## Three paths, one value (Exercise 11)

**11.** `[HINT]` The figure shows the vector field $\mathbf F(x, y) = \langle 2xy,\ x^2\rangle$ and three curves, each starting at $(1, 2)$ and ending at $(3, 2)$.
(a) Explain why $\int_C \mathbf F\cdot d\mathbf r$ is the same for all three curves.
(b) What is this common value?

> **Figure — Exercise 11.** The field $\langle 2xy, x^2\rangle$ on $0 \le x, y \le 3.4$: arrows are tiny near the $y$-axis and grow to the right, pointing up and to the right. Three curves from $(1, 2)$ to $(3, 2)$: an upper arc bulging up to about $y = 3$, a lower arc dipping to about $y = 1$, and a wavy curve running roughly along $y = 2$.

```plot
{ "title": "Exercise 11 — F = ⟨2xy, x²⟩ and three curves", "width": 420, "height": 420, "xRange": [0, 3.5], "yRange": [0, 3.5], "xLabel": "x", "yLabel": "y",
  "field": {"dx": "2*x*y", "dy": "x*x", "grid": [11, 11], "mode": "vector", "color": "#d6266b"},
  "curves": [
    {"param": {"x": "2 - cos(t)", "y": "2 + 1.0*sin(t)"}, "t": [0, 3.1416], "color": "#2a9fd6", "width": 2},
    {"param": {"x": "2 - cos(t)", "y": "2 - 1.0*sin(t)"}, "t": [0, 3.1416], "color": "#2a9fd6", "width": 2},
    {"fn": "2 + 0.1*sin(5*PI*(x - 1))", "domain": [1, 3], "color": "#2a9fd6", "width": 2}],
  "points": [{"x": 1, "y": 2}, {"x": 3, "y": 2}] }
```

---

## Find a potential, then evaluate the line integral (Exercises 12–18)

**12–18.** (a) Find $f$ with $\mathbf F = \nabla f$. (b) Use (a) to evaluate $\int_C \mathbf F\cdot d\mathbf r$ along the given curve $C$.

**12.** $\mathbf F(x, y) = x^2\,\mathbf i + y^2\,\mathbf j$; $C$ is the arc of the parabola $y = 2x^2$ from $(-1, 2)$ to $(2, 8)$

**13.** $\mathbf F(x, y) = xy^2\,\mathbf i + x^2y\,\mathbf j$; $C:\ \mathbf r(t) = \left\langle t + \sin\tfrac12\pi t,\ t + \cos\tfrac12\pi t\right\rangle$, $0 \le t \le 1$

**14.** $\mathbf F(x, y) = \dfrac{y^2}{1 + x^2}\,\mathbf i + 2y\arctan x\,\mathbf j$; $C:\ \mathbf r(t) = t^2\,\mathbf i + 2t\,\mathbf j$, $0 \le t \le 1$

**15.** `[HINT]` $\mathbf F(x, y, z) = yz\,\mathbf i + xz\,\mathbf j + (xy + 2z)\,\mathbf k$; $C$ is the line segment from $(1, 0, -2)$ to $(4, 6, 3)$

**16.** $\mathbf F(x, y, z) = (2xz + y^2)\,\mathbf i + 2xy\,\mathbf j + (x^2 + 3z^2)\,\mathbf k$; $C:\ x = t^2,\ y = t + 1,\ z = 2t - 1$, $0 \le t \le 1$

**17.** $\mathbf F(x, y, z) = y^2\cos z\,\mathbf i + 2xy\cos z\,\mathbf j - xy^2\sin z\,\mathbf k$; $C:\ \mathbf r(t) = t^2\,\mathbf i + \sin t\,\mathbf j + t\,\mathbf k$, $0 \le t \le \pi$

**18.** $\mathbf F(x, y, z) = e^y\,\mathbf i + xe^y\,\mathbf j + (z + 1)e^z\,\mathbf k$; $C:\ \mathbf r(t) = t\,\mathbf i + t^2\,\mathbf j + t^3\,\mathbf k$, $0 \le t \le 1$

---

## Path independence (Exercises 19–20)

**19–20.** Show that the line integral is independent of path, and evaluate it.

**19.** $\displaystyle\int_C \tan y\,dx + x\sec^2 y\,dy$; $C$ is any path from $(1, 0)$ to $(2, \pi/4)$

**20.** $\displaystyle\int_C (1 - ye^{-x})\,dx + e^{-x}\,dy$; $C$ is any path from $(0, 1)$ to $(1, 2)$

---

## Work (Exercises 21–22)

**21–22.** Find the work done by the force field $\mathbf F$ in moving an object from $P$ to $Q$.

**21.** $\mathbf F(x, y) = 2y^{3/2}\,\mathbf i + 3x\sqrt y\,\mathbf j$; $P(1, 1)$, $Q(2, 4)$

**22.** $\mathbf F(x, y) = e^{-y}\,\mathbf i - xe^{-y}\,\mathbf j$; $P(0, 1)$, $Q(2, 0)$

---

## Conservative or not, from a picture (Exercises 23–25)

**23–24.** Is the vector field in the figure conservative? Explain.

**23.** `[HINT]`

> **Figure — Exercise 23.** A vector field around the origin whose arrows circulate: above the $x$-axis on the left they point down, on the upper right they point left, on the lower right they point up, on the lower left they point right. Arrows grow longer away from the origin. (Drawn here with a field of that shape.)

```plot
{ "title": "Exercise 23", "width": 340, "height": 340, "xRange": [-3, 3], "yRange": [-3, 3], "xLabel": "x", "yLabel": "y",
  "field": {"dx": "-x - y", "dy": "x - y", "grid": [9, 9], "mode": "vector", "color": "#d6266b"} }
```

**24.**

> **Figure — Exercise 24.** A vector field around the origin: in the upper left the arrows point right, in the upper right they point up, in the lower right they point left, in the lower left they point down; just right of the origin they point up and to the left, just left of it down and to the right. Arrows grow longer away from the origin. (Drawn here with a field of that shape.)

```plot
{ "title": "Exercise 24", "width": 340, "height": 340, "xRange": [-3, 3], "yRange": [-3, 3], "xLabel": "x", "yLabel": "y",
  "field": {"dx": "y - x", "dy": "x + y", "grid": [9, 9], "mode": "vector", "color": "#d6266b"} }
```

**25.** `[CAS]` For $\mathbf F(x, y) = \sin y\,\mathbf i + (1 + x\cos y)\,\mathbf j$, plot the field and use the plot to guess whether $\mathbf F$ is conservative. Then check your guess.

---

## Theory and applications (Exercises 26–34)

**26.** Let $\mathbf F = \nabla f$ with $f(x, y) = \sin(x - 2y)$. Find curves $C_1$ and $C_2$, neither of them closed, satisfying
(a) $\displaystyle\int_{C_1}\mathbf F\cdot d\mathbf r = 0$  (b) $\displaystyle\int_{C_2}\mathbf F\cdot d\mathbf r = 1$

**27.** `[HINT]` Show that if $\mathbf F = P\,\mathbf i + Q\,\mathbf j + R\,\mathbf k$ is conservative and $P$, $Q$, $R$ have continuous first-order partial derivatives, then
$$\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x} \qquad \frac{\partial P}{\partial z} = \frac{\partial R}{\partial x} \qquad \frac{\partial Q}{\partial z} = \frac{\partial R}{\partial y}$$

**28.** Use Exercise 27 to show that $\int_C y\,dx + x\,dy + xyz\,dz$ is not independent of path.

**29–32.** Determine whether the set is (a) open, (b) connected, (c) simply-connected.

**29.** `[HINT]` $\{(x, y) \mid x > 0,\ y > 0\}$

**30.** $\{(x, y) \mid x \ne 0\}$

**31.** $\{(x, y) \mid 1 < x^2 + y^2 < 4\}$

**32.** $\{(x, y) \mid x^2 + y^2 \le 1 \text{ or } 4 \le x^2 + y^2 \le 9\}$

**33.** `[HINT]` Let $\mathbf F(x, y) = \dfrac{-y\,\mathbf i + x\,\mathbf j}{x^2 + y^2}$.
(a) Show that $\partial P/\partial y = \partial Q/\partial x$.
(b) Show that $\int_C \mathbf F\cdot d\mathbf r$ is not independent of path. [Hint: compute $\int_{C_1}\mathbf F\cdot d\mathbf r$ and $\int_{C_2}\mathbf F\cdot d\mathbf r$, where $C_1$ and $C_2$ are the upper and lower halves of the circle $x^2 + y^2 = 1$ from $(1, 0)$ to $(-1, 0)$.] Does this contradict Theorem 6?

**34.** (a) Let $\mathbf F$ be an inverse square force field,
$$\mathbf F(\mathbf r) = \frac{c\,\mathbf r}{|\mathbf r|^3}$$
for some constant $c$, where $\mathbf r = x\,\mathbf i + y\,\mathbf j + z\,\mathbf k$. Find the work $\mathbf F$ does in moving an object along a path from $P_1$ to $P_2$, in terms of the distances $d_1$ and $d_2$ of these points from the origin.
(b) The gravitational field $\mathbf F = -(mMG)\mathbf r/|\mathbf r|^3$ (Example 4, Section 16.1) is an inverse square field. Use (a) to find the work done by gravity as the earth moves from aphelion (maximum distance $1.52\times10^8$ km from the sun) to perihelion (minimum distance $1.47\times10^8$ km). Use $m = 5.97\times10^{24}$ kg, $M = 1.99\times10^{30}$ kg, $G = 6.67\times10^{-11}\ \text{N·m}^2/\text{kg}^2$.
(c) The electric force field $\mathbf F = \varepsilon qQ\,\mathbf r/|\mathbf r|^3$ (Example 5, Section 16.1) is another inverse square field. An electron with charge $-1.6\times10^{-19}$ C sits at the origin. A positive unit charge starts $10^{-12}$ m from the electron and moves to half that distance. Use (a) to find the work done by the electric field. (Use $\varepsilon = 8.985\times10^9$.)

---

## Study guide

**Must-do list.**

- **1–2** — the purest form of Theorem 2: no formulas at all, just "value of $f$ at the end minus value at the start". If you find yourself integrating, you have missed the point.
- **3, 6, 7, 9** — the cross-partials test plus partial integration. Do at least one that fails ($P_y \ne Q_x$) and one that passes, and in the passing one write the "constant" as $g(y)$, not $C$.
- **11** — the conceptual core of path independence in one picture.
- **13, 15, 17** — potentials with ugly parametrizations: the whole lesson is that the parametrization only matters at its endpoints.
- **19–22** — the same idea dressed as differential forms ($P\,dx + Q\,dy$) and as work.
- **23–24** — reading conservativeness off a picture: look for circulation around a loop.
- **27–28** — the three-variable cross-partials conditions (a preview of $\operatorname{curl}\mathbf F = \mathbf 0$ in Section 16.5).
- **29–32 and 33** — the topology. Exercise 33 is the most important counterexample in the chapter: equal cross-partials on a domain with a hole, yet not conservative. It explains why Theorem 6 insists on simply-connected regions, and it returns in Sections 16.4 and 16.5.
- **34** — the physics payoff: an inverse square field is conservative, so its work depends only on the start and end distances from the origin.

**Common traps.** Forgetting that the "constant" of partial integration depends on the other variables; applying Theorem 6 on a domain that is not simply-connected; reversing the order $f(\text{end}) - f(\text{start})$; and, in Exercise 34(c), losing the sign of the electron's charge.
