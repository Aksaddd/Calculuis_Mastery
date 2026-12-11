# Section 16.5 — Exercises

*Covers pp. 1068–1069 of the book (PDF pp. 1096–1097). Full set: Exercises 1–39. Stewart groups them by task; I preserve his groupings and numbering exactly. The prose of each instruction is restated briefly; the mathematics is given in full.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Curl and divergence of a given field (Exercises 1–8)

**1–8.** For each vector field, find (a) the curl and (b) the divergence.

**1.** `[HINT]` $\mathbf{F}(x,y,z) = xyz\,\mathbf{i} - x^2y\,\mathbf{k}$

**2.** $\mathbf{F}(x,y,z) = x^2yz\,\mathbf{i} + xy^2z\,\mathbf{j} + xyz^2\,\mathbf{k}$

**3.** $\mathbf{F}(x,y,z) = \mathbf{i} + (x + yz)\,\mathbf{j} + \left(xy - \sqrt{z}\right)\mathbf{k}$

**4.** $\mathbf{F}(x,y,z) = \cos xz\,\mathbf{j} - \sin xy\,\mathbf{k}$

**5.** $\mathbf{F}(x,y,z) = \dfrac{1}{\sqrt{x^2 + y^2 + z^2}}\,(x\,\mathbf{i} + y\,\mathbf{j} + z\,\mathbf{k})$

**6.** $\mathbf{F}(x,y,z) = e^{xy}\sin z\,\mathbf{j} + y\tan^{-1}(x/z)\,\mathbf{k}$

**7.** $\mathbf{F}(x,y,z) = \langle \ln x,\ \ln(xy),\ \ln(xyz)\rangle$

**8.** $\mathbf{F}(x,y,z) = \langle e^x,\ e^{xy},\ e^{xyz}\rangle$

---

## Reading curl and divergence from a picture (Exercises 9–11)

**9–11.** The field $\mathbf{F}$ is drawn in the $xy$-plane and looks the same in every horizontal plane (so $\mathbf{F}$ does not depend on $z$ and has no $z$-component).
(a) Is $\operatorname{div}\mathbf{F}$ positive, negative, or zero? Explain.
(b) Decide whether $\operatorname{curl}\mathbf{F} = \mathbf{0}$. If not, in which direction does $\operatorname{curl}\mathbf{F}$ point?

**9.** *[Graph: first quadrant; four columns of vertical arrows, all pointing straight up, in four rows; the arrows are longest in the bottom row and get shorter as $y$ increases.]*

```plot
{ "title": "Exercise 9", "width": 340, "height": 300, "xRange": [0, 5], "yRange": [0, 5],
  "field": {"dx": "0", "dy": "5.2 - y", "grid": [4, 4], "mode": "vector", "color": "#d6246e"} }
```

**10.** *[Graph: first quadrant; a 4-by-4 array of arrows pointing to the right and upward. In the bottom row the arrows are horizontal; in higher rows they tilt more steeply upward and grow longer.]*

```plot
{ "title": "Exercise 10", "width": 340, "height": 300, "xRange": [0, 5], "yRange": [0, 5],
  "field": {"dx": "1", "dy": "0.6*(y - 1)", "grid": [4, 4], "mode": "vector", "color": "#d6246e"} }
```

**11.** `[HINT]` *[Graph: first quadrant; five rows of horizontal arrows. The top rows point to the right, the bottom rows point to the left; arrows are longest at the top and bottom and shortest near the middle row.]*

```plot
{ "title": "Exercise 11", "width": 340, "height": 300, "xRange": [0, 5], "yRange": [0, 5],
  "field": {"dx": "y - 2.6", "dy": "0", "grid": [4, 5], "mode": "vector", "color": "#d6246e"} }
```

---

## Which expressions make sense? (Exercise 12)

**12.** Let $f$ be a scalar field and $\mathbf{F}$ a vector field. For each expression, say whether it is meaningful. If not, explain why; if so, say whether it is a scalar field or a vector field.

| | | | |
|---|---|---|---|
| (a) $\operatorname{curl} f$ | (b) $\operatorname{grad} f$ | (c) $\operatorname{div}\mathbf{F}$ | (d) $\operatorname{curl}(\operatorname{grad} f)$ |
| (e) $\operatorname{grad}\mathbf{F}$ | (f) $\operatorname{grad}(\operatorname{div}\mathbf{F})$ | (g) $\operatorname{div}(\operatorname{grad} f)$ | (h) $\operatorname{grad}(\operatorname{div} f)$ |
| (i) $\operatorname{curl}(\operatorname{curl}\mathbf{F})$ | (j) $\operatorname{div}(\operatorname{div}\mathbf{F})$ | (k) $(\operatorname{grad} f)\times(\operatorname{div}\mathbf{F})$ | (l) $\operatorname{div}(\operatorname{curl}(\operatorname{grad} f))$ |

---

## Conservative or not? (Exercises 13–18)

**13–18.** Decide whether the vector field is conservative. If it is, find a function $f$ with $\mathbf{F} = \nabla f$.

**13.** $\mathbf{F}(x,y,z) = y^2z^3\,\mathbf{i} + 2xyz^3\,\mathbf{j} + 3xy^2z^2\,\mathbf{k}$

**14.** $\mathbf{F}(x,y,z) = xyz^2\,\mathbf{i} + x^2yz^2\,\mathbf{j} + x^2y^2z\,\mathbf{k}$

**15.** `[HINT]` $\mathbf{F}(x,y,z) = 2xy\,\mathbf{i} + (x^2 + 2yz)\,\mathbf{j} + y^2\,\mathbf{k}$

**16.** $\mathbf{F}(x,y,z) = e^z\,\mathbf{i} + \mathbf{j} + xe^z\,\mathbf{k}$

**17.** $\mathbf{F}(x,y,z) = ye^{-x}\,\mathbf{i} + e^{-x}\,\mathbf{j} + 2z\,\mathbf{k}$

**18.** $\mathbf{F}(x,y,z) = y\cos xy\,\mathbf{i} + x\cos xy\,\mathbf{j} - \sin z\,\mathbf{k}$

---

## Is it a curl? Irrotational and incompressible fields (Exercises 19–22)

**19.** `[HINT]` Does there exist a vector field $\mathbf{G}$ on $\mathbb{R}^3$ with $\operatorname{curl}\mathbf{G} = \langle x\sin y,\ \cos y,\ z - xy\rangle$? Explain.

**20.** Does there exist a vector field $\mathbf{G}$ on $\mathbb{R}^3$ with $\operatorname{curl}\mathbf{G} = \langle xyz,\ -y^2z,\ yz^2\rangle$? Explain.

**21.** `[HINT]` Show that every vector field of the form
$$\mathbf{F}(x,y,z) = f(x)\,\mathbf{i} + g(y)\,\mathbf{j} + h(z)\,\mathbf{k}$$
with $f$, $g$, $h$ differentiable, is irrotational.

**22.** Show that every vector field of the form
$$\mathbf{F}(x,y,z) = f(y,z)\,\mathbf{i} + g(x,z)\,\mathbf{j} + h(x,y)\,\mathbf{k}$$
is incompressible.

---

## Identities (Exercises 23–29)

**23–29.** Prove the identity, assuming the needed partial derivatives exist and are continuous. For a scalar field $f$ and vector fields $\mathbf{F}$, $\mathbf{G}$, the fields $f\mathbf{F}$, $\mathbf{F}\cdot\mathbf{G}$ and $\mathbf{F}\times\mathbf{G}$ are defined pointwise:
$$(f\mathbf{F})(x,y,z) = f(x,y,z)\,\mathbf{F}(x,y,z)$$
$$(\mathbf{F}\cdot\mathbf{G})(x,y,z) = \mathbf{F}(x,y,z)\cdot\mathbf{G}(x,y,z)$$
$$(\mathbf{F}\times\mathbf{G})(x,y,z) = \mathbf{F}(x,y,z)\times\mathbf{G}(x,y,z)$$

**23.** $\operatorname{div}(\mathbf{F} + \mathbf{G}) = \operatorname{div}\mathbf{F} + \operatorname{div}\mathbf{G}$

**24.** $\operatorname{curl}(\mathbf{F} + \mathbf{G}) = \operatorname{curl}\mathbf{F} + \operatorname{curl}\mathbf{G}$

**25.** $\operatorname{div}(f\mathbf{F}) = f\operatorname{div}\mathbf{F} + \mathbf{F}\cdot\nabla f$

**26.** $\operatorname{curl}(f\mathbf{F}) = f\operatorname{curl}\mathbf{F} + (\nabla f)\times\mathbf{F}$

**27.** $\operatorname{div}(\mathbf{F}\times\mathbf{G}) = \mathbf{G}\cdot\operatorname{curl}\mathbf{F} - \mathbf{F}\cdot\operatorname{curl}\mathbf{G}$

**28.** $\operatorname{div}(\nabla f\times\nabla g) = 0$

**29.** $\operatorname{curl}(\operatorname{curl}\mathbf{F}) = \operatorname{grad}(\operatorname{div}\mathbf{F}) - \nabla^2\mathbf{F}$

---

## The position vector and its length (Exercises 30–32)

**30–32.** Let $\mathbf{r} = x\,\mathbf{i} + y\,\mathbf{j} + z\,\mathbf{k}$ and $r = |\mathbf{r}|$.

**30.** Verify each identity.
(a) $\nabla\cdot\mathbf{r} = 3$  (b) $\nabla\cdot(r\,\mathbf{r}) = 4r$  (c) $\nabla^2 r^3 = 12r$

**31.** `[HINT]` Verify each identity.
(a) $\nabla r = \mathbf{r}/r$  (b) $\nabla\times\mathbf{r} = \mathbf{0}$  (c) $\nabla(1/r) = -\mathbf{r}/r^3$  (d) $\nabla\ln r = \mathbf{r}/r^2$

**32.** For $\mathbf{F} = \mathbf{r}/r^p$, find $\operatorname{div}\mathbf{F}$. Is there a value of $p$ that makes $\operatorname{div}\mathbf{F} = 0$?

---

## Green's identities and harmonic functions (Exercises 33–36)

**33.** Starting from Green's Theorem in the form of Equation 13, prove **Green's first identity**:
$$\iint_D f\,\nabla^2 g\,dA = \oint_C f\,(\nabla g)\cdot\mathbf{n}\,ds - \iint_D \nabla f\cdot\nabla g\,dA$$
where $D$ and $C$ satisfy the hypotheses of Green's Theorem and the relevant partial derivatives of $f$ and $g$ exist and are continuous. (The quantity $\nabla g\cdot\mathbf{n} = D_{\mathbf{n}}g$ in the line integral is the directional derivative of $g$ in the direction of the normal $\mathbf{n}$, called the **normal derivative** of $g$.)

**34.** Using Green's first identity (Exercise 33), prove **Green's second identity**:
$$\iint_D \left(f\,\nabla^2 g - g\,\nabla^2 f\right)dA = \oint_C \left(f\,\nabla g - g\,\nabla f\right)\cdot\mathbf{n}\,ds$$
under the same hypotheses on $D$, $C$, $f$, $g$.

**35.** Recall (Section 14.3) that $g$ is **harmonic** on $D$ when it satisfies Laplace's equation $\nabla^2 g = 0$ on $D$. With the hypotheses of Exercise 33, use Green's first identity to show that if $g$ is harmonic on $D$, then $\oint_C D_{\mathbf{n}}g\,ds = 0$, where $D_{\mathbf{n}}g$ is the normal derivative from Exercise 33.

**36.** Use Green's first identity to show that if $f$ is harmonic on $D$ and $f(x,y) = 0$ on the boundary curve $C$, then $\iint_D |\nabla f|^2\,dA = 0$. (Same hypotheses as in Exercise 33.)

---

## Curl, rotation and electromagnetism (Exercises 37–39)

**37.** This exercise links the curl to rotation. A rigid body $B$ rotates about the $z$-axis, described by the vector $\mathbf{w} = \omega\,\mathbf{k}$, where $\omega$ is the angular speed of $B$ (the tangential speed of any point $P$ of $B$ divided by its distance $d$ from the axis). Let $\mathbf{r} = \langle x, y, z\rangle$ be the position vector of $P$.
(a) Using the angle $\theta$ in the figure, show that the velocity field of $B$ is $\mathbf{v} = \mathbf{w}\times\mathbf{r}$.
(b) Show that $\mathbf{v} = -\omega y\,\mathbf{i} + \omega x\,\mathbf{j}$.
(c) Show that $\operatorname{curl}\mathbf{v} = 2\mathbf{w}$.

> **Figure — Exercise 37: a rigid body rotating about the $z$-axis.** Three-dimensional axes. A short, wide cylindrical body $B$ (shaded disk) is centred on the positive $z$-axis above the origin. The vector $\mathbf{w}$ points up along the $z$-axis. A point $P$ sits on the rim of $B$; the segment from the axis to $P$ has length $d$, and the velocity vector $\mathbf{v}$ at $P$ is tangent to the rim. The position vector $\mathbf{r}$ runs from the origin $0$ to $P$, and $\theta$ is the angle between the $z$-axis and $\mathbf{r}$.

```plot
{ "type": "3d", "title": "Exercise 37 — rotation about the z-axis", "width": 460, "height": 400,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [0, 4]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "1.6*cos(u)", "y": "1.6*sin(u)", "z": "2.6 + 0.5*v", "u": [0, 6.2832], "v": [0, 1], "grid": 24, "color": "#9cc7e6"},
    {"x": "1.6*v*cos(u)", "y": "1.6*v*sin(u)", "z": "3.1", "u": [0, 6.2832], "v": [0, 1], "grid": 16, "color": "#9cc7e6"}],
  "curves3d": [{"x": "0", "y": "0", "z": "t", "t": [0, 3.1], "color": "#555"}],
  "vectors3d": [
    {"from": [0, 0, 3.1], "to": [0, 0, 4], "label": "w"},
    {"from": [0, 0, 0], "to": [0.8, 1.386, 3.1], "label": "r"},
    {"from": [0, 0, 3.1], "to": [0.8, 1.386, 3.1], "label": "d"},
    {"from": [0.8, 1.386, 3.1], "to": [-0.24, 1.986, 3.1], "label": "v"}],
  "points3d": [{"at": [0.8, 1.386, 3.1], "label": "P"}, {"at": [1.2, -1.2, 2.85], "label": "B"}] }
```

**38.** In a region with no charge and no current, Maxwell's equations relating the electric field $\mathbf{E}$ and the magnetic field $\mathbf{H}$, as they vary with time $t$, read
$$\operatorname{div}\mathbf{E} = 0 \qquad \operatorname{div}\mathbf{H} = 0$$
$$\operatorname{curl}\mathbf{E} = -\frac{1}{c}\frac{\partial\mathbf{H}}{\partial t} \qquad \operatorname{curl}\mathbf{H} = \frac{1}{c}\frac{\partial\mathbf{E}}{\partial t}$$
where $c$ is the speed of light. Use them to prove:
(a) $\nabla\times(\nabla\times\mathbf{E}) = -\dfrac{1}{c^2}\dfrac{\partial^2\mathbf{E}}{\partial t^2}$
(b) $\nabla\times(\nabla\times\mathbf{H}) = -\dfrac{1}{c^2}\dfrac{\partial^2\mathbf{H}}{\partial t^2}$
(c) $\nabla^2\mathbf{E} = \dfrac{1}{c^2}\dfrac{\partial^2\mathbf{E}}{\partial t^2}$ [Hint: Use Exercise 29.]
(d) $\nabla^2\mathbf{H} = \dfrac{1}{c^2}\dfrac{\partial^2\mathbf{H}}{\partial t^2}$

**39.** Every field of the form $\mathbf{F} = \nabla g$ satisfies $\operatorname{curl}\mathbf{F} = \mathbf{0}$, and every field of the form $\mathbf{F} = \operatorname{curl}\mathbf{G}$ satisfies $\operatorname{div}\mathbf{F} = 0$ (given continuous partials). Is there, likewise, an equation that every function of the form $f = \operatorname{div}\mathbf{G}$ must satisfy? Show that the answer is "No" by proving that *every* continuous function $f$ on $\mathbb{R}^3$ is the divergence of some vector field. [Hint: Let $\mathbf{G}(x,y,z) = \langle g(x,y,z), 0, 0\rangle$, where $g(x,y,z) = \int_0^x f(t,y,z)\,dt$.]

---

## Study guide

**Must-do list.**

- **1, 3, 5** — the basic curl and divergence computations; 5 (the radial field $\mathbf{r}/|\mathbf{r}|$) reappears in Exercise 32 and in the Divergence Theorem.
- **9–11** — the only picture-reading exercises; they build the paddle-wheel and source/sink intuition that Stokes' and the Divergence Theorems rely on. Exercise 11 is the shear-flow example from Unit 1: straight streamlines, nonzero curl.
- **12** — a type-checking drill. If you can do every part instantly, you will never write a meaningless expression on an exam.
- **13–18** (at least 13, 15, 17) — the standard "is it conservative, and find $f$" problem in three dimensions, combining Theorem 4 with the method of Section 16.3.
- **19–20** — the divergence test for being a curl (Theorem 11), exactly as in Example 5.
- **25, 26, 29** — the product rules for div and curl and the curl-curl identity; 29 is needed for Maxwell's wave equation in 38.
- **31, 32** — gradients and divergences of powers of $r$; essential for gravitation and electrostatics (inverse-square fields have $p = 3$).
- **33–35** — Green's identities: a short derivation from Equation 13 that is used throughout partial differential equations.

**Quick self-check.** Can you state, without looking, which of $\operatorname{curl}\nabla f$, $\operatorname{div}\operatorname{curl}\mathbf{F}$, $\operatorname{div}\nabla f$ is always zero, and what the nonzero one is called? (Answer: the first two vanish; $\operatorname{div}\nabla f = \nabla^2 f$, the Laplacian.)
