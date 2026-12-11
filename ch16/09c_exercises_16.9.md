# Section 16.9 — Exercises

*Covers pp. 1103–1104 of the book (PDF pp. 1131–1132). Full set: Exercises 1–32. Stewart groups them by task; I preserve his groupings and numbering exactly. The prose of each instruction is restated briefly in my own words; the mathematics is given in full.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Verifying the theorem (Exercises 1–4)

**1–4.** Check that the Divergence Theorem holds for the vector field $\mathbf{F}$ on the region $E$: compute the outward flux across the boundary of $E$ directly and compare it with $\iiint_E \operatorname{div}\mathbf{F}\,dV$.

**1.** `[HINT]` $\mathbf{F}(x, y, z) = 3x\,\mathbf{i} + xy\,\mathbf{j} + 2xz\,\mathbf{k}$; $E$ is the cube bounded by the planes $x = 0$, $x = 1$, $y = 0$, $y = 1$, $z = 0$ and $z = 1$.

**2.** $\mathbf{F}(x, y, z) = x^2\,\mathbf{i} + xy\,\mathbf{j} + z\,\mathbf{k}$; $E$ is the solid bounded by the paraboloid $z = 4 - x^2 - y^2$ and the $xy$-plane.

**3.** $\mathbf{F}(x, y, z) = xy\,\mathbf{i} + yz\,\mathbf{j} + zx\,\mathbf{k}$; $E$ is the solid cylinder $x^2 + y^2 \le 1$, $0 \le z \le 1$.

**4.** $\mathbf{F}(x, y, z) = x\,\mathbf{i} + y\,\mathbf{j} + z\,\mathbf{k}$; $E$ is the unit ball $x^2 + y^2 + z^2 \le 1$.

---

## Flux by the Divergence Theorem (Exercises 5–15)

**5–15.** Use the Divergence Theorem to compute the surface integral $\iint_S \mathbf{F}\cdot d\mathbf{S}$, i.e. the flux of $\mathbf{F}$ across $S$.

**5.** $\mathbf{F}(x, y, z) = e^x\sin y\,\mathbf{i} + e^x\cos y\,\mathbf{j} + yz^2\,\mathbf{k}$; $S$ is the surface of the box bounded by the planes $x = 0$, $x = 1$, $y = 0$, $y = 1$, $z = 0$ and $z = 2$.

**6.** $\mathbf{F}(x, y, z) = x^2z^3\,\mathbf{i} + 2xyz^3\,\mathbf{j} + xz^4\,\mathbf{k}$; $S$ is the surface of the box with vertices $(\pm1, \pm2, \pm3)$.

**7.** `[HINT]` $\mathbf{F}(x, y, z) = 3xy^2\,\mathbf{i} + xe^z\,\mathbf{j} + z^3\,\mathbf{k}$; $S$ is the surface of the solid bounded by the cylinder $y^2 + z^2 = 1$ and the planes $x = -1$ and $x = 2$.

**8.** $\mathbf{F}(x, y, z) = x^3y\,\mathbf{i} - x^2y^2\,\mathbf{j} - x^2yz\,\mathbf{k}$; $S$ is the surface of the solid bounded by the hyperboloid $x^2 + y^2 - z^2 = 1$ and the planes $z = -2$ and $z = 2$.

**9.** `[HINT]` $\mathbf{F}(x, y, z) = xy\sin z\,\mathbf{i} + \cos(xz)\,\mathbf{j} + y\cos z\,\mathbf{k}$; $S$ is the ellipsoid $x^2/a^2 + y^2/b^2 + z^2/c^2 = 1$.

**10.** $\mathbf{F}(x, y, z) = x^2y\,\mathbf{i} + xy^2\,\mathbf{j} + 2xyz\,\mathbf{k}$; $S$ is the surface of the tetrahedron bounded by the planes $x = 0$, $y = 0$, $z = 0$ and $x + 2y + z = 2$.

**11.** $\mathbf{F}(x, y, z) = (\cos z + xy^2)\,\mathbf{i} + xe^{-z}\,\mathbf{j} + (\sin y + x^2z)\,\mathbf{k}$; $S$ is the surface of the solid bounded by the paraboloid $z = x^2 + y^2$ and the plane $z = 4$.

**12.** $\mathbf{F}(x, y, z) = x^4\,\mathbf{i} - x^3z^2\,\mathbf{j} + 4xy^2z\,\mathbf{k}$; $S$ is the surface of the solid bounded by the cylinder $x^2 + y^2 = 1$ and the planes $z = x + 2$ and $z = 0$.

**13.** $\mathbf{F}(x, y, z) = 4x^3z\,\mathbf{i} + 4y^3z\,\mathbf{j} + 3z^4\,\mathbf{k}$; $S$ is the sphere with radius $R$ and center the origin.

**14.** $\mathbf{F} = \mathbf{r}/|\mathbf{r}|$, where $\mathbf{r} = x\,\mathbf{i} + y\,\mathbf{j} + z\,\mathbf{k}$; $S$ consists of the hemisphere $z = \sqrt{1 - x^2 - y^2}$ and the disk $x^2 + y^2 \le 1$ in the $xy$-plane.

**15.** `[CAS]` $\mathbf{F}(x, y, z) = e^y\tan z\,\mathbf{i} + y\sqrt{3 - x^2}\,\mathbf{j} + x\sin y\,\mathbf{k}$; $S$ is the surface of the solid lying above the $xy$-plane and below the surface $z = 2 - x^4 - y^4$, $-1 \le x \le 1$, $-1 \le y \le 1$.

---

## Further flux problems (Exercises 16–18)

**16.** `[CAS]` With a computer algebra system, plot the vector field
$$\mathbf{F}(x, y, z) = \sin x\cos^2 y\,\mathbf{i} + \sin^3 y\cos^4 z\,\mathbf{j} + \sin^5 z\cos^6 x\,\mathbf{k}$$
in the cube cut from the first octant by the planes $x = \pi/2$, $y = \pi/2$ and $z = \pi/2$. Then find the flux across the surface of the cube.

**17.** Evaluate $\iint_S \mathbf{F}\cdot d\mathbf{S}$ with the Divergence Theorem, where
$$\mathbf{F}(x, y, z) = z^2x\,\mathbf{i} + \left(\tfrac13 y^3 + \tan z\right)\mathbf{j} + (x^2z + y^2)\,\mathbf{k}$$
and $S$ is the top half of the sphere $x^2 + y^2 + z^2 = 1$. [Stewart's hint, restated: $S$ is not closed. Let $S_1$ be the disk $x^2 + y^2 \le 1$ oriented downward and $S_2 = S \cup S_1$; compute the integrals over $S_1$ and $S_2$ first.]

**18.** Let $\mathbf{F}(x, y, z) = z\tan^{-1}(y^2)\,\mathbf{i} + z^3\ln(x^2 + 1)\,\mathbf{j} + z\,\mathbf{k}$. Find the flux of $\mathbf{F}$ across the part of the paraboloid $x^2 + y^2 + z = 2$ above the plane $z = 1$, oriented upward.

---

## Reading divergence from pictures (Exercises 19–22)

**19.** `[HINT]` A vector field $\mathbf{F}$ is shown. Using the interpretation of divergence from this section, decide whether $\operatorname{div}\mathbf{F}$ is positive or negative at $P_1$ and at $P_2$.

> **Figure (Exercise 19) — A plane vector field on $[-2, 2]\times[-2, 2]$.** Arrows near the left and right edges point to the right and grow toward the edges; arrows near the top and bottom edges point downward and grow toward the edges; the corners have long diagonal arrows pointing down-right; arrows near the origin are tiny. $P_1$ is in the second quadrant at about $(-1.2, 1.2)$; $P_2$ is in the fourth quadrant at about $(1.2, -1.0)$. The book gives no formula; the plot below uses $\langle x^2, -y^2\rangle$, which reproduces the picture.

```plot
{ "title": "Exercise 19 — field resembling ⟨x², −y²⟩", "width": 400, "height": 400,
  "xRange": [-2, 2], "yRange": [-2, 2], "xStep": 2, "yStep": 2,
  "field": {"dx": "x*x", "dy": "-y*y", "grid": [11, 11], "mode": "vector", "color": "#d6307a"},
  "lines": [{"type": "vertical", "x": 0, "color": "#000"}, {"type": "horizontal", "y": 0, "color": "#000"}],
  "points": [{"x": -1.2, "y": 1.2, "label": "P₁"}, {"x": 1.2, "y": -1.0, "label": "P₂"}] }
```

**20.** (a) Are $P_1$ and $P_2$ sources or sinks for the vector field $\mathbf{F}$ in the figure? Justify your answer from the picture alone.
(b) Given that $\mathbf{F}(x, y) = \langle x, y^2\rangle$, use the definition of divergence to check your answer to part (a).

> **Figure (Exercise 20) — The field $\langle x, y^2\rangle$ on $[-2, 2]\times[-2, 2]$.** Arrows point away from the $y$-axis horizontally and upward vertically everywhere off the $x$-axis; they are longest at the top and bottom corners, nearly horizontal along the $x$-axis. $P_1$ is in the second quadrant at about $(-0.4, 1.5)$; $P_2$ is in the third quadrant at about $(-0.4, -1.1)$.

```plot
{ "title": "Exercise 20 — F(x, y) = ⟨x, y²⟩", "width": 400, "height": 400,
  "xRange": [-2, 2], "yRange": [-2, 2], "xStep": 2, "yStep": 2,
  "field": {"dx": "x", "dy": "y*y", "grid": [11, 11], "mode": "vector", "color": "#d6307a"},
  "lines": [{"type": "vertical", "x": 0, "color": "#000"}, {"type": "horizontal", "y": 0, "color": "#000"}],
  "points": [{"x": -0.4, "y": 1.5, "label": "P₁"}, {"x": -0.4, "y": -1.1, "label": "P₂"}] }
```

**21–22.** `[CAS]` Plot the vector field and guess where $\operatorname{div}\mathbf{F} > 0$ and where $\operatorname{div}\mathbf{F} < 0$. Then compute $\operatorname{div}\mathbf{F}$ to check the guess.

**21.** $\mathbf{F}(x, y) = \langle xy,\ x + y^2\rangle$

**22.** $\mathbf{F}(x, y) = \langle x^2,\ y^2\rangle$

---

## Gauss's Law and a scalar surface integral (Exercises 23–24)

**23.** Show that $\operatorname{div}\mathbf{E} = 0$ for the electric field $\mathbf{E}(\mathbf{x}) = \dfrac{\varepsilon Q}{|\mathbf{x}|^3}\,\mathbf{x}$.

**24.** Use the Divergence Theorem to evaluate $\iint_S (2x + 2y + z^2)\,dS$, where $S$ is the sphere $x^2 + y^2 + z^2 = 1$.

---

## Identities (Exercises 25–30)

**25–30.** Prove each identity. Assume $S$ and $E$ satisfy the hypotheses of the Divergence Theorem and that the scalar functions and the components of the vector fields have continuous second-order partial derivatives.

**25.** `[HINT]` $\displaystyle\iint_S \mathbf{a}\cdot\mathbf{n}\,dS = 0$, where $\mathbf{a}$ is a constant vector

**26.** $\displaystyle V(E) = \frac13\iint_S \mathbf{F}\cdot d\mathbf{S}$, where $\mathbf{F}(x, y, z) = x\,\mathbf{i} + y\,\mathbf{j} + z\,\mathbf{k}$

**27.** $\displaystyle\iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S} = 0$

**28.** $\displaystyle\iint_S D_{\mathbf{n}} f\,dS = \iiint_E \nabla^2 f\,dV$

**29.** $\displaystyle\iint_S (f\nabla g)\cdot\mathbf{n}\,dS = \iiint_E \left(f\nabla^2 g + \nabla f\cdot\nabla g\right)dV$

**30.** $\displaystyle\iint_S (f\nabla g - g\nabla f)\cdot\mathbf{n}\,dS = \iiint_E \left(f\nabla^2 g - g\nabla^2 f\right)dV$

---

## Vector-valued integrals and Archimedes' principle (Exercises 31–32)

**31.** Suppose $S$ and $E$ satisfy the hypotheses of the Divergence Theorem and $f$ is a scalar function with continuous partial derivatives. Prove that
$$\iint_S f\mathbf{n}\,dS = \iiint_E \nabla f\,dV$$
Both integrals here are vectors, obtained by integrating each component separately. [Stewart's hint, restated: apply the Divergence Theorem to $\mathbf{F} = f\mathbf{c}$, with $\mathbf{c}$ an arbitrary constant vector.]

**32.** A solid occupying the region $E$, with surface $S$, is submerged in a liquid of constant density $\rho$. Put the $xy$-plane at the liquid's surface and measure $z$ positively *downward* into the liquid, so the pressure at depth $z$ is $p = \rho g z$, with $g$ the acceleration due to gravity (Section 6.5). The total buoyant force on the solid from this pressure is
$$\mathbf{F} = -\iint_S p\,\mathbf{n}\,dS$$
where $\mathbf{n}$ is the outward unit normal. Using Exercise 31, show that $\mathbf{F} = -W\mathbf{k}$, where $W$ is the weight of the liquid the solid displaces. (Since $z$ points down, $-W\mathbf{k}$ points up.) This is *Archimedes' principle*: the buoyant force on an object equals the weight of the liquid it displaces.

---

## Study guide

**Must-do list.**
- **1 and 4** — one honest verification each (a cube with six faces, a ball with one face). Doing the surface side by hand once is what makes you appreciate the theorem.
- **5, 7, 10, 13** — the bread-and-butter flux computations: compute the divergence, pick coordinates that fit the solid (box, cylinder along the $x$-axis, tetrahedron, spherical).
- **9** — the divergence vanishes identically; the answer needs no integration at all. Learn to spot this.
- **17 and 18** — *open* surfaces: close them off with a disk, apply the theorem to the closed surface, subtract the disk's flux. This trick is used constantly.
- **19, 20** — the geometric meaning of divergence (Equation 8): arrows lengthening along their own direction mean outflow.
- **23** — the computation behind Gauss's Law in Unit 2.
- **25–28** — short proofs that each come down to one identity: $\operatorname{div}\mathbf{a} = 0$, $\operatorname{div}\mathbf{r} = 3$, $\operatorname{div}\operatorname{curl}\mathbf{F} = 0$, $\operatorname{div}\nabla f = \nabla^2 f$.
- **29–30** — Green's identities, the 3-D integration-by-parts formulas behind potential theory and PDE.
- **31–32** — vector-valued surface integrals and Archimedes' principle: a classic application worth knowing by heart.

**Common traps.** Forgetting that the theorem needs a *closed* surface (17, 18); using a field that is singular somewhere in $E$ or on $S$ (in 14, $\mathbf{r}/|\mathbf{r}|$ is undefined at the origin, a point of the boundary disk; its divergence $2/|\mathbf{r}|$ is still integrable there, but say why the theorem may be used); getting the inner/outer orientation wrong on regions with cavities (Equation 7).
