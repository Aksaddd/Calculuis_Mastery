# Section 16.5 — Curl and Divergence: the Curl

*Covers pp. 1061–1064 of the book (PDF pp. 1089–1092). This unit defines the curl of a vector field, shows how the "del" operator turns it into a cross product you can remember, proves that gradients have zero curl, and uses that fact (and its partial converse) to decide whether a field is conservative. Examples 1–3.*

---

## Two derivative-like operations on vector fields

Section 16.5 introduces two operations that take a vector field $\mathbf{F}$ and differentiate it. Both are built from the nine first partial derivatives of the components of $\mathbf{F}$, but they package them differently:

- the **curl** produces another *vector field*;
- the **divergence** produces a *scalar field* (an ordinary function of $x, y, z$).

These two operations are the working vocabulary of fluid flow and of electricity and magnetism, and they are exactly the "integrands" that appear in the big theorems still to come: Stokes' Theorem (Section 16.8) is about curl, the Divergence Theorem (Section 16.9) is about divergence. Green's Theorem from Section 16.4 secretly contains both, as you will see at the end of the next unit.

---

## Curl

Let $\mathbf{F} = P\,\mathbf{i} + Q\,\mathbf{j} + R\,\mathbf{k}$ be a vector field on $\mathbb{R}^3$, where $P$, $Q$, $R$ are the component functions (each a function of $x, y, z$), and suppose all their first partial derivatives exist.

> **Definition 1 — Curl.** The **curl** of $\mathbf{F}$ is the vector field on $\mathbb{R}^3$
> $$\operatorname{curl}\mathbf{F} = \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z}\right)\mathbf{i} + \left(\frac{\partial P}{\partial z} - \frac{\partial R}{\partial x}\right)\mathbf{j} + \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\mathbf{k}$$
> Here $P, Q, R$ are the $x$-, $y$-, $z$-components of $\mathbf{F}$, $\mathbf{i}, \mathbf{j}, \mathbf{k}$ are the standard unit vectors, and each $\partial/\partial(\cdot)$ is a partial derivative.

Nobody memorizes this formula directly. Notice the pattern instead: each component uses the *other two* components of $\mathbf{F}$, differentiated with respect to the *other two* variables, and the indices cycle $x \to y \to z \to x$. The $\mathbf{k}$-component, $\partial Q/\partial x - \partial P/\partial y$, is the familiar integrand of Green's Theorem. That is not a coincidence.

### The del operator

The memory aid is the **vector differential operator** $\nabla$ ("del"):
$$\nabla = \mathbf{i}\,\frac{\partial}{\partial x} + \mathbf{j}\,\frac{\partial}{\partial y} + \mathbf{k}\,\frac{\partial}{\partial z}$$

$\nabla$ is not a vector by itself; it is a recipe waiting for something to act on. Applied to a scalar function $f(x,y,z)$, it produces the gradient you met in Section 14.6:
$$\nabla f = \mathbf{i}\,\frac{\partial f}{\partial x} + \mathbf{j}\,\frac{\partial f}{\partial y} + \mathbf{k}\,\frac{\partial f}{\partial z} = \frac{\partial f}{\partial x}\mathbf{i} + \frac{\partial f}{\partial y}\mathbf{j} + \frac{\partial f}{\partial z}\mathbf{k}$$

Now *pretend* $\nabla$ is a vector with components $\partial/\partial x$, $\partial/\partial y$, $\partial/\partial z$ and take its formal cross product with $\mathbf{F}$, expanding the $3\times 3$ determinant along the top row exactly as in Section 12.4. "Multiplying" $\partial/\partial y$ by $R$ means computing $\partial R/\partial y$:
$$\nabla \times \mathbf{F} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\[2pt] \dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\[6pt] P & Q & R \end{vmatrix} = \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z}\right)\mathbf{i} + \left(\frac{\partial P}{\partial z} - \frac{\partial R}{\partial x}\right)\mathbf{j} + \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\mathbf{k} = \operatorname{curl}\mathbf{F}$$

So the easiest way to carry Definition 1 around is the symbolic formula

> **(2)** $$\operatorname{curl}\mathbf{F} = \nabla \times \mathbf{F}$$

One trap in the determinant expansion: the middle ($\mathbf{j}$) term carries a minus sign. Writing it as $-\left[\dfrac{\partial R}{\partial x} - \dfrac{\partial P}{\partial z}\right]\mathbf{j}$ is the most common place to drop a sign. Also, the order of the rows matters: operators go in the middle row, component functions in the bottom row, because $\partial/\partial y$ must act *on* $R$, not the other way round.

### Example 1 — Computing a curl

If $\mathbf{F}(x,y,z) = xz\,\mathbf{i} + xyz\,\mathbf{j} - y^2\,\mathbf{k}$, find $\operatorname{curl}\mathbf{F}$.

*Solution.* Here $P = xz$, $Q = xyz$, $R = -y^2$. Use Equation 2 and expand along the top row:
$$\operatorname{curl}\mathbf{F} = \nabla\times\mathbf{F} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\[2pt] \dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\[6pt] xz & xyz & -y^2 \end{vmatrix}$$
$$= \left[\frac{\partial}{\partial y}(-y^2) - \frac{\partial}{\partial z}(xyz)\right]\mathbf{i} - \left[\frac{\partial}{\partial x}(-y^2) - \frac{\partial}{\partial z}(xz)\right]\mathbf{j} + \left[\frac{\partial}{\partial x}(xyz) - \frac{\partial}{\partial y}(xz)\right]\mathbf{k}$$

Each bracket is a pair of one-variable differentiations with the other letters held constant:

- $\mathbf{i}$: $\dfrac{\partial}{\partial y}(-y^2) = -2y$ and $\dfrac{\partial}{\partial z}(xyz) = xy$, giving $-2y - xy$;
- $\mathbf{j}$: $\dfrac{\partial}{\partial x}(-y^2) = 0$ and $\dfrac{\partial}{\partial z}(xz) = x$, giving $-(0 - x) = x$;
- $\mathbf{k}$: $\dfrac{\partial}{\partial x}(xyz) = yz$ and $\dfrac{\partial}{\partial y}(xz) = 0$, giving $yz$.

$$\operatorname{curl}\mathbf{F} = (-2y - xy)\,\mathbf{i} - (0 - x)\,\mathbf{j} + (yz - 0)\,\mathbf{k} = -y(2 + x)\,\mathbf{i} + x\,\mathbf{j} + yz\,\mathbf{k}$$

> **Note — Software.** Most computer algebra systems have built-in commands for curl and divergence. If you have one, use it to check the examples and exercises of this section (for instance, in SymPy: `sympy.vector.curl` and `divergence`).

---

## Gradient fields have zero curl

A gradient $\nabla f$ is itself a vector field on $\mathbb{R}^3$, so you can take its curl. The answer is always the zero vector.

> **Theorem 3.** If $f$ is a function of three variables that has continuous second-order partial derivatives, then
> $$\operatorname{curl}(\nabla f) = \mathbf{0}$$

*Proof.* Put the components $\partial f/\partial x$, $\partial f/\partial y$, $\partial f/\partial z$ of $\nabla f$ in the bottom row of the determinant:
$$\operatorname{curl}(\nabla f) = \nabla\times(\nabla f) = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\[2pt] \dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\[6pt] \dfrac{\partial f}{\partial x} & \dfrac{\partial f}{\partial y} & \dfrac{\partial f}{\partial z} \end{vmatrix}$$
$$= \left(\frac{\partial^2 f}{\partial y\,\partial z} - \frac{\partial^2 f}{\partial z\,\partial y}\right)\mathbf{i} + \left(\frac{\partial^2 f}{\partial z\,\partial x} - \frac{\partial^2 f}{\partial x\,\partial z}\right)\mathbf{j} + \left(\frac{\partial^2 f}{\partial x\,\partial y} - \frac{\partial^2 f}{\partial y\,\partial x}\right)\mathbf{k} = 0\,\mathbf{i} + 0\,\mathbf{j} + 0\,\mathbf{k} = \mathbf{0}$$

Every bracket is a mixed partial minus the same mixed partial taken in the other order, and Clairaut's Theorem (Section 14.3) says these are equal when the second partials are continuous. $\blacksquare$

> **Note — The cross-product analogy.** Compare with Section 12.4: $\mathbf{a}\times\mathbf{a} = \mathbf{0}$ for every three-dimensional vector $\mathbf{a}$. Formally, $\nabla\times\nabla f$ is "$\nabla$ crossed with a multiple of itself," so it vanishes. The analogy is a good memory device, but the actual reason is Clairaut's Theorem.

A **conservative** field is one of the form $\mathbf{F} = \nabla f$ (Section 16.3). So Theorem 3 can be said in words:

> **If $\mathbf{F}$ is conservative, then $\operatorname{curl}\mathbf{F} = \mathbf{0}$.**

> **Note.** Compare this with Exercise 27 in Section 16.3, where the same idea appeared component by component: if $\mathbf{F} = P\mathbf{i} + Q\mathbf{j} + R\mathbf{k}$ is conservative then $P_y = Q_x$, $P_z = R_x$, $Q_z = R_y$. Those three equations are precisely the statement that the three components of $\operatorname{curl}\mathbf{F}$ vanish.

Read the contrapositive carefully: **nonzero curl anywhere proves a field is not conservative.** That is the practical use of Theorem 3.

### Example 2 — A field that is not conservative

Show that $\mathbf{F}(x,y,z) = xz\,\mathbf{i} + xyz\,\mathbf{j} - y^2\,\mathbf{k}$ is not conservative.

*Solution.* This is the field of Example 1, where we found
$$\operatorname{curl}\mathbf{F} = -y(2 + x)\,\mathbf{i} + x\,\mathbf{j} + yz\,\mathbf{k}$$
This is not the zero vector (for example, at $(1, 1, 1)$ it equals $-3\mathbf{i} + \mathbf{j} + \mathbf{k}$). If $\mathbf{F}$ were conservative, Theorem 3 would force $\operatorname{curl}\mathbf{F} = \mathbf{0}$. So $\mathbf{F}$ is not conservative.

### When does zero curl guarantee a potential?

The converse of Theorem 3 is false in general: a field can have zero curl and still fail to be conservative if its domain has a "hole" (the three-dimensional cousin of the field $\mathbf{F} = (-y\mathbf{i} + x\mathbf{j})/(x^2+y^2)$ from Section 16.3, whose domain misses the $z$-axis). But the converse *is* true when $\mathbf{F}$ is defined everywhere, and more generally on any simply-connected domain.

> **Theorem 4.** If $\mathbf{F}$ is a vector field defined on all of $\mathbb{R}^3$ whose component functions have continuous partial derivatives and $\operatorname{curl}\mathbf{F} = \mathbf{0}$, then $\mathbf{F}$ is a conservative vector field.

This is the three-dimensional version of Theorem 16.3.6 (where, in the plane, $\partial P/\partial y = \partial Q/\partial x$ on a simply-connected region gives a potential). Its proof needs Stokes' Theorem and is sketched at the end of Section 16.8. In practice: **check the domain first, then compute the curl.** If the domain is all of $\mathbb{R}^3$ and the curl is $\mathbf{0}$, a potential exists, and the method of Section 16.3 will find it.

### Example 3 — Proving a field is conservative and finding its potential

(a) Show that $\mathbf{F}(x,y,z) = y^2z^3\,\mathbf{i} + 2xyz^3\,\mathbf{j} + 3xy^2z^2\,\mathbf{k}$ is a conservative vector field.

(b) Find a function $f$ such that $\mathbf{F} = \nabla f$.

*Solution.* (a) Compute the curl, with $P = y^2z^3$, $Q = 2xyz^3$, $R = 3xy^2z^2$:
$$\operatorname{curl}\mathbf{F} = \nabla\times\mathbf{F} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\[2pt] \dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\[6pt] y^2z^3 & 2xyz^3 & 3xy^2z^2 \end{vmatrix}$$
$$= (6xyz^2 - 6xyz^2)\,\mathbf{i} - (3y^2z^2 - 3y^2z^2)\,\mathbf{j} + (2yz^3 - 2yz^3)\,\mathbf{k} = \mathbf{0}$$

For instance, the $\mathbf{i}$-component is $\partial R/\partial y - \partial Q/\partial z = 6xyz^2 - 6xyz^2$. Since $\operatorname{curl}\mathbf{F} = \mathbf{0}$ and the domain of $\mathbf{F}$ is all of $\mathbb{R}^3$ (the components are polynomials), Theorem 4 says $\mathbf{F}$ is conservative.

(b) Use the technique of Section 16.3: we want $f$ with

> **(5)** $$f_x(x,y,z) = y^2z^3$$
> **(6)** $$f_y(x,y,z) = 2xyz^3$$
> **(7)** $$f_z(x,y,z) = 3xy^2z^2$$

where $f_x, f_y, f_z$ denote the partial derivatives of the unknown potential $f$. Integrate (5) with respect to $x$, holding $y$ and $z$ fixed. The "constant" of integration can be any function of the variables held fixed, so call it $g(y,z)$:

> **(8)** $$f(x,y,z) = xy^2z^3 + g(y,z)$$

Differentiate (8) with respect to $y$: $f_y = 2xyz^3 + g_y(y,z)$. Comparing with (6) gives $g_y(y,z) = 0$, so $g$ does not depend on $y$: $g(y,z) = h(z)$ for some function $h$ of $z$ alone. Then
$$f_z(x,y,z) = 3xy^2z^2 + h'(z)$$
and comparing with (7) gives $h'(z) = 0$, so $h$ is a constant $K$. Therefore
$$f(x,y,z) = xy^2z^3 + K$$

Quick check: $\nabla(xy^2z^3) = \langle y^2z^3,\ 2xyz^3,\ 3xy^2z^2\rangle = \mathbf{F}$. Every choice of $K$ works; potentials are determined only up to an additive constant, just as antiderivatives are.

Why this matters beyond the textbook: a conservative force field has a potential energy ($-f$), work done depends only on endpoints, and line integrals collapse to $f(\text{end}) - f(\text{start})$ (Theorem 16.3.2). In applied work (physics, and path-independence arguments in quantitative finance, where a "gain" that depends only on the endpoints of a path is exactly an exact differential), the zero-curl test is the fast way to know whether such a potential exists before you try to build it.

---

## Why it is called *curl*: rotation

The name comes from rotation. Exercise 37 gives one concrete link (a rigid body spinning with angular velocity $\mathbf{w}$ has velocity field $\mathbf{v}$ with $\operatorname{curl}\mathbf{v} = 2\mathbf{w}$). Another comes from fluid flow (Example 3 in Section 16.1): let $\mathbf{F}$ be the velocity field of a fluid.

- Particles near a point $(x,y,z)$ tend to **rotate about the axis that points in the direction of** $\operatorname{curl}\mathbf{F}(x,y,z)$ (right-hand rule: curl your fingers in the direction of the swirl and your thumb points along the curl).
- The **length** of the curl vector measures **how fast** the particles go around that axis.

> **Figure 1 — The curl vector as a rotation axis.** A small tilted elliptical disk (shaded) represents a patch of fluid centered at the point $(x, y, z)$. An arrow starts at the center of the disk and points up and to the right, perpendicular to the disk; it is labeled $\operatorname{curl}\mathbf{F}(x,y,z)$. The fluid near the point swirls around this arrow.

```plot
{ "title": "Figure 1 — curl F(x, y, z) as the axis of the local swirl", "width": 420, "height": 320,
  "xRange": [-2.2, 2.8], "yRange": [-2, 2.6], "xLabel": "", "yLabel": "",
  "fills": [{"polygon": [[1.35,0.45],[1.27,0.76],[1.09,1.01],[0.85,1.2],[0.55,1.31],[0.2,1.32],[-0.15,1.25],[-0.49,1.09],[-0.8,0.86],[-1.06,0.57],[-1.24,0.24],[-1.34,-0.11],[-1.35,-0.45],[-1.27,-0.76],[-1.09,-1.01],[-0.85,-1.2],[-0.55,-1.31],[-0.2,-1.32],[0.15,-1.25],[0.49,-1.09],[0.8,-0.86],[1.06,-0.57],[1.24,-0.24],[1.34,0.11]], "color": "#5b8fd1", "opacity": 0.3}],
  "curves": [{"param": {"x": "1.35*cos(t) - 0.15*sin(t)", "y": "0.45*cos(t) + 1.25*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
             {"param": {"x": "0.7*cos(t) - 0.08*sin(t)", "y": "0.23*cos(t) + 0.65*sin(t)"}, "t": [0.3, 5.6], "color": "#1f6fb2", "arrow": true}],
  "arrows": [{"from": [0, 0.06], "to": [1.9, 2.1], "color": "#b04a2f", "label": "curl F(x, y, z)"}],
  "points": [{"x": 0, "y": 0.06, "label": "(x, y, z)"}] }
```

If $\operatorname{curl}\mathbf{F} = \mathbf{0}$ at a point $P$, the fluid has no rotation there and $\mathbf{F}$ is called **irrotational** at $P$: no whirlpool or eddy at $P$. The classic thought experiment is a **tiny paddle wheel** dropped into the flow:

- if $\operatorname{curl}\mathbf{F} = \mathbf{0}$, the paddle wheel is carried along with the fluid but does not spin about its axis;
- if $\operatorname{curl}\mathbf{F} \neq \mathbf{0}$, the paddle wheel spins about its axis (fastest when its axis lines up with $\operatorname{curl}\mathbf{F}$).

A precise version of this comes in Section 16.8 as a consequence of Stokes' Theorem: the component of the curl along a unit vector $\mathbf{n}$ equals the limiting circulation per unit area around small circles perpendicular to $\mathbf{n}$.

Two warnings that trip students up:

1. **Curved streamlines do not imply curl, and straight ones do not rule it out.** A shear flow $\mathbf{F} = y\,\mathbf{i}$ has perfectly straight horizontal streamlines but $\operatorname{curl}\mathbf{F} = -\mathbf{k} \ne \mathbf{0}$: the top of a paddle wheel is pushed harder than the bottom, so it turns (clockwise, matching the $-\mathbf{k}$ direction). Exercise 11 is built on exactly this picture. Conversely, the vortex $(-y\mathbf{i} + x\mathbf{j})/(x^2+y^2)$ swirls around the $z$-axis yet has zero curl away from the axis.
2. **Curl is local.** It describes the spin at a point, not the overall shape of the flow.

The two plots below compare a rigid rotation, $\mathbf{F} = -y\,\mathbf{i} + x\,\mathbf{j}$ with $\operatorname{curl}\mathbf{F} = 2\mathbf{k}$ (every paddle wheel spins counterclockwise), and the shear flow $\mathbf{F} = y\,\mathbf{i}$ with $\operatorname{curl}\mathbf{F} = -\mathbf{k}$.

```plot
{ "title": "Rigid rotation F = −y i + x j: curl F = 2k everywhere", "width": 380, "height": 340,
  "xRange": [-3, 3], "yRange": [-3, 3],
  "field": {"dx": "-y", "dy": "x", "grid": [11, 11], "mode": "vector", "color": "#1f6fb2"} }
```

```plot
{ "title": "Shear flow F = y i: straight streamlines, yet curl F = −k", "width": 380, "height": 340,
  "xRange": [-3, 3], "yRange": [-3, 3],
  "field": {"dx": "y", "dy": "0", "grid": [11, 11], "mode": "vector", "color": "#b04a2f"} }
```

---

*End of Unit 1 of Section 16.5. Unit 2 covers divergence, the identity $\operatorname{div}\operatorname{curl}\mathbf{F} = 0$, the Laplace operator, and the two vector forms of Green's Theorem (Examples 4–5, Figure 2).*
