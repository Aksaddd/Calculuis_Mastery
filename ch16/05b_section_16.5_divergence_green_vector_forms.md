# Section 16.5 — Curl and Divergence: Divergence and the Vector Forms of Green's Theorem

*Covers pp. 1065–1067 of the book (PDF pp. 1093–1095). This unit defines the divergence, proves that a curl always has zero divergence, introduces the Laplace operator, and rewrites Green's Theorem twice: once with curl (circulation form) and once with divergence (flux form). Examples 4–5.*

---

## Divergence

Again let $\mathbf{F} = P\,\mathbf{i} + Q\,\mathbf{j} + R\,\mathbf{k}$ be a vector field on $\mathbb{R}^3$, with components $P, Q, R$ functions of $x, y, z$. This time we only need the three "diagonal" partial derivatives: each component differentiated with respect to *its own* variable.

> **Definition (9) — Divergence.** If $\partial P/\partial x$, $\partial Q/\partial y$ and $\partial R/\partial z$ exist, the **divergence** of $\mathbf{F}$ is the function of three variables
> $$\operatorname{div}\mathbf{F} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}$$

The single most important thing to keep straight: **$\operatorname{curl}\mathbf{F}$ is a vector field, $\operatorname{div}\mathbf{F}$ is a scalar field.** Mixing them up produces meaningless expressions such as "$\operatorname{curl}(\operatorname{div}\mathbf{F})$" (see Exercise 12).

In terms of the del operator $\nabla = (\partial/\partial x)\,\mathbf{i} + (\partial/\partial y)\,\mathbf{j} + (\partial/\partial z)\,\mathbf{k}$, divergence is the formal **dot** product of $\nabla$ with $\mathbf{F}$ (just as curl was the formal cross product):

> **(10)** $$\operatorname{div}\mathbf{F} = \nabla\cdot\mathbf{F}$$

So the three first-order operators line up neatly: $\nabla f$ (gradient: scalar $\to$ vector), $\nabla\times\mathbf{F}$ (curl: vector $\to$ vector), $\nabla\cdot\mathbf{F}$ (divergence: vector $\to$ scalar).

### Example 4 — Computing a divergence

If $\mathbf{F}(x,y,z) = xz\,\mathbf{i} + xyz\,\mathbf{j} - y^2\,\mathbf{k}$, find $\operatorname{div}\mathbf{F}$.

*Solution.* By Equation 9 (or 10), differentiate each component with respect to its own variable and add:
$$\operatorname{div}\mathbf{F} = \nabla\cdot\mathbf{F} = \frac{\partial}{\partial x}(xz) + \frac{\partial}{\partial y}(xyz) + \frac{\partial}{\partial z}(-y^2) = z + xz + 0 = z + xz$$

(The last term vanishes because $-y^2$ does not involve $z$.) This is the same field as Examples 1 and 2 of the previous unit: its curl was a vector field, its divergence is the scalar function $z + xz$.

---

## The divergence of a curl is zero

Since $\operatorname{curl}\mathbf{F}$ is a vector field on $\mathbb{R}^3$, we can take its divergence. As with $\operatorname{curl}(\nabla f)$, the answer is always zero.

> **Theorem 11.** If $\mathbf{F} = P\,\mathbf{i} + Q\,\mathbf{j} + R\,\mathbf{k}$ is a vector field on $\mathbb{R}^3$ and $P$, $Q$, $R$ have continuous second-order partial derivatives, then
> $$\operatorname{div}\operatorname{curl}\mathbf{F} = 0$$

*Proof.* Take the dot product of $\nabla$ with the three components of $\operatorname{curl}\mathbf{F}$ from Definition 1:
$$\operatorname{div}\operatorname{curl}\mathbf{F} = \nabla\cdot(\nabla\times\mathbf{F}) = \frac{\partial}{\partial x}\left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z}\right) + \frac{\partial}{\partial y}\left(\frac{\partial P}{\partial z} - \frac{\partial R}{\partial x}\right) + \frac{\partial}{\partial z}\left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)$$
$$= \frac{\partial^2 R}{\partial x\,\partial y} - \frac{\partial^2 Q}{\partial x\,\partial z} + \frac{\partial^2 P}{\partial y\,\partial z} - \frac{\partial^2 R}{\partial y\,\partial x} + \frac{\partial^2 Q}{\partial z\,\partial x} - \frac{\partial^2 P}{\partial z\,\partial y} = 0$$

The six terms cancel in pairs ($R$ with $R$, $Q$ with $Q$, $P$ with $P$), because by Clairaut's Theorem the order of mixed differentiation does not matter when the second partials are continuous. $\blacksquare$

> **Note — The triple-product analogy.** Compare with the scalar triple product: $\mathbf{a}\cdot(\mathbf{a}\times\mathbf{b}) = 0$, because $\mathbf{a}\times\mathbf{b}$ is perpendicular to $\mathbf{a}$. Formally, $\nabla\cdot(\nabla\times\mathbf{F})$ has the same shape.

Theorems 3 and 11 together say "**applying $\nabla$ twice in the cross-then-anything or anything-then-cross pattern gives zero**": $\nabla\times\nabla f = \mathbf{0}$ and $\nabla\cdot\nabla\times\mathbf{F} = 0$. Just as Theorem 3 gave a test for *not* being a gradient, Theorem 11 gives a test for *not* being a curl.

### Example 5 — A field that is not a curl

Show that $\mathbf{F}(x,y,z) = xz\,\mathbf{i} + xyz\,\mathbf{j} - y^2\,\mathbf{k}$ cannot be written as the curl of another vector field, that is, $\mathbf{F} \ne \operatorname{curl}\mathbf{G}$ for every vector field $\mathbf{G}$.

*Solution.* In Example 4 we found
$$\operatorname{div}\mathbf{F} = z + xz$$
which is not identically zero (at $(0,0,1)$ it equals $1$). Suppose, for contradiction, that $\mathbf{F} = \operatorname{curl}\mathbf{G}$ for some $\mathbf{G}$ (with continuous second partials). Then Theorem 11 would give
$$\operatorname{div}\mathbf{F} = \operatorname{div}\operatorname{curl}\mathbf{G} = 0$$
contradicting $\operatorname{div}\mathbf{F} \ne 0$. Therefore $\mathbf{F}$ is not the curl of another vector field.

The logic mirrors Example 2 exactly: compute the cheap derivative, find it nonzero, invoke the "zero" theorem. Exercises 19 and 20 ask the same question for two specific fields.

---

## Why it is called *divergence*: sources and sinks

Return to fluid flow. If $\mathbf{F}(x,y,z)$ is the velocity of a fluid (or gas), then $\operatorname{div}\mathbf{F}(x,y,z)$ is the **net rate of change, with respect to time, of the mass of fluid flowing out of the point $(x,y,z)$, per unit volume**. Put more simply, it measures the tendency of the fluid to **spread out (diverge) from** the point:

- $\operatorname{div}\mathbf{F} > 0$: more fluid leaves a small box around the point than enters it (a **source**, or an expanding gas);
- $\operatorname{div}\mathbf{F} < 0$: more enters than leaves (a **sink**, or a compressing gas);
- $\operatorname{div}\mathbf{F} = 0$: inflow balances outflow, and $\mathbf{F}$ is called **incompressible**.

> **Note.** The justification of this interpretation comes at the end of Section 16.9, as a consequence of the Divergence Theorem (flux out of a small sphere $\approx$ divergence $\times$ volume).

A useful way to read a picture of a two-dimensional field (Exercises 9–11): divergence asks "do the arrows get longer in the direction they point, or do they fan apart?" Curl asks "would a paddle wheel be pushed harder on one side than the other?" The field $\mathbf{F} = x\,\mathbf{i} + y\,\mathbf{j}$ below has $\operatorname{div}\mathbf{F} = 2$ everywhere and zero curl: pure outflow, no spin.

```plot
{ "title": "F = x i + y j: div F = 2, curl F = 0 (a source with no rotation)", "width": 380, "height": 340,
  "xRange": [-3, 3], "yRange": [-3, 3],
  "field": {"dx": "x", "dy": "y", "grid": [11, 11], "mode": "vector", "color": "#2e8b57"} }
```

---

## The Laplace operator

Another operator appears when you take the divergence of a gradient. If $f$ is a function of three variables,
$$\operatorname{div}(\nabla f) = \nabla\cdot(\nabla f) = \frac{\partial^2 f}{\partial x^2} + \frac{\partial^2 f}{\partial y^2} + \frac{\partial^2 f}{\partial z^2}$$

This combination is so common that it gets its own symbol, $\nabla^2 f$. The operator
$$\nabla^2 = \nabla\cdot\nabla$$
is the **Laplace operator** (some books write $\Delta$), named for its role in **Laplace's equation**
$$\nabla^2 f = \frac{\partial^2 f}{\partial x^2} + \frac{\partial^2 f}{\partial y^2} + \frac{\partial^2 f}{\partial z^2} = 0$$
whose solutions are the harmonic functions you met in Section 14.3 (steady-state temperatures, electrostatic potentials, potentials of incompressible irrotational flows). In quantitative finance the same operator, in one or more dimensions, is the diffusion term of the heat equation that the Black–Scholes equation reduces to.

The Laplace operator can also act on a vector field $\mathbf{F} = P\,\mathbf{i} + Q\,\mathbf{j} + R\,\mathbf{k}$, componentwise:
$$\nabla^2\mathbf{F} = \nabla^2 P\,\mathbf{i} + \nabla^2 Q\,\mathbf{j} + \nabla^2 R\,\mathbf{k}$$
This vector Laplacian is the one appearing in the identity $\operatorname{curl}(\operatorname{curl}\mathbf{F}) = \operatorname{grad}(\operatorname{div}\mathbf{F}) - \nabla^2\mathbf{F}$ of Exercise 29 and in Maxwell's equations (Exercise 38).

---

## Vector forms of Green's Theorem

Curl and divergence let us rewrite Green's Theorem in two vector versions, which are the templates for Stokes' Theorem and the Divergence Theorem. Assume the plane region $D$, its positively oriented boundary curve $C$, and the functions $P$, $Q$ satisfy the hypotheses of Green's Theorem (Section 16.4), and consider $\mathbf{F} = P\,\mathbf{i} + Q\,\mathbf{j}$.

### Circulation form (tangential component, curl)

The line integral of $\mathbf{F}$ is
$$\oint_C \mathbf{F}\cdot d\mathbf{r} = \oint_C P\,dx + Q\,dy$$

Regard $\mathbf{F}$ as a field on $\mathbb{R}^3$ whose third component is $0$ (with $P$, $Q$ depending only on $x$, $y$). Then most of the curl disappears:
$$\operatorname{curl}\mathbf{F} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\[2pt] \dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\[6pt] P(x,y) & Q(x,y) & 0 \end{vmatrix} = \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\mathbf{k}$$
(The $\mathbf{i}$ and $\mathbf{j}$ components involve $\partial/\partial z$ of $P$ or $Q$, or derivatives of $0$, all zero.) Hence
$$(\operatorname{curl}\mathbf{F})\cdot\mathbf{k} = \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\mathbf{k}\cdot\mathbf{k} = \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}$$
which is exactly the integrand in Green's Theorem. So Green's Theorem becomes:

> **Green's Theorem, vector form 1 (12).**
> $$\oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_D (\operatorname{curl}\mathbf{F})\cdot\mathbf{k}\,dA$$
> Here $\mathbf{F} = P\mathbf{i} + Q\mathbf{j}$, $C$ is the positively oriented boundary of $D$, $d\mathbf{r}$ is the vector line element along $C$, $\mathbf{k}$ is the upward unit normal to the $xy$-plane, and $dA$ is the area element of $D$.

In words: **the line integral of the tangential component of $\mathbf{F}$ around $C$ (the circulation) equals the double integral over $D$ of the vertical component of $\operatorname{curl}\mathbf{F}$.** Stokes' Theorem (Section 16.8) will replace the flat region $D$ by a curved surface $S$ and $\mathbf{k}$ by the surface's unit normal.

### Flux form (normal component, divergence)

Now a similar formula for the **normal** component of $\mathbf{F}$. Let $C$ be given by
$$\mathbf{r}(t) = x(t)\,\mathbf{i} + y(t)\,\mathbf{j}, \qquad a \le t \le b$$
traced counterclockwise. The unit tangent vector (Section 13.2) is
$$\mathbf{T}(t) = \frac{x'(t)}{|\mathbf{r}'(t)|}\,\mathbf{i} + \frac{y'(t)}{|\mathbf{r}'(t)|}\,\mathbf{j}$$
where $x'(t)$, $y'(t)$ are the derivatives of the coordinate functions and $|\mathbf{r}'(t)| = \sqrt{x'(t)^2 + y'(t)^2}$ is the speed.

The **outward unit normal** is
$$\mathbf{n}(t) = \frac{y'(t)}{|\mathbf{r}'(t)|}\,\mathbf{i} - \frac{x'(t)}{|\mathbf{r}'(t)|}\,\mathbf{j}$$

You can check this: $\mathbf{n}\cdot\mathbf{T} = (y'x' - x'y')/|\mathbf{r}'|^2 = 0$, $|\mathbf{n}| = 1$, and $\mathbf{n}$ is $\mathbf{T}$ rotated $90^\circ$ **clockwise**. Since $C$ is traversed counterclockwise with $D$ on the left, turning clockwise from the direction of travel points to the right, away from $D$, that is, outward.

> **Figure 2 — Tangent and outward normal on the boundary curve.** First-quadrant $xy$-plane with origin $0$. A closed oval curve $C$ encloses the region $D$. A position vector $\mathbf{r}(t)$ runs from the origin to a point on $C$. At that point two unit vectors are drawn: $\mathbf{T}(t)$, tangent to $C$ in the counterclockwise direction, and $\mathbf{n}(t)$, perpendicular to $\mathbf{T}(t)$ and pointing out of $D$.

```plot
{ "title": "Figure 2 — T(t) is tangent to C, n(t) points out of D", "width": 460, "height": 380,
  "xRange": [-0.3, 6.5], "yRange": [-0.3, 5.2],
  "fills": [{"polygon": [[5,2.5],[4.93,2.89],[4.73,3.25],[4.41,3.56],[4,3.8],[3.52,3.95],[3,4],[2.48,3.95],[2,3.8],[1.59,3.56],[1.27,3.25],[1.07,2.89],[1,2.5],[1.07,2.11],[1.27,1.75],[1.59,1.44],[2,1.2],[2.48,1.05],[3,1],[3.52,1.05],[4,1.2],[4.41,1.44],[4.73,1.75],[4.93,2.11]], "color": "#5b8fd1", "opacity": 0.18}],
  "curves": [{"param": {"x": "3 + 2*cos(t)", "y": "2.5 + 1.5*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "label": "C"},
             {"param": {"x": "3 + 2*cos(t)", "y": "2.5 + 1.5*sin(t)"}, "t": [3.6, 4.4], "color": "#1f6fb2", "arrow": true}],
  "arrows": [{"from": [0, 0], "to": [4.414, 3.561], "color": "#555", "label": "r(t)"},
             {"from": [4.414, 3.561], "to": [3.454, 4.281], "color": "#24603a", "label": "T(t)"},
             {"from": [4.414, 3.561], "to": [5.134, 4.521], "color": "#2e8b57", "label": "n(t)"}],
  "annotations": [{"x": 2.8, "y": 2.4, "text": "D"}, {"x": 1.2, "y": 0.75, "text": "C", "color": "#1f6fb2"}] }
```

Now compute the flux of $\mathbf{F}$ across $C$, using Equation 16.2.3 ($ds = |\mathbf{r}'(t)|\,dt$):
$$\oint_C \mathbf{F}\cdot\mathbf{n}\,ds = \int_a^b (\mathbf{F}\cdot\mathbf{n})(t)\,|\mathbf{r}'(t)|\,dt$$
$$= \int_a^b \left[\frac{P(x(t),y(t))\,y'(t)}{|\mathbf{r}'(t)|} - \frac{Q(x(t),y(t))\,x'(t)}{|\mathbf{r}'(t)|}\right]|\mathbf{r}'(t)|\,dt$$

The speed $|\mathbf{r}'(t)|$ cancels, which is the whole point of the computation:
$$= \int_a^b P(x(t),y(t))\,y'(t)\,dt - Q(x(t),y(t))\,x'(t)\,dt = \oint_C P\,dy - Q\,dx$$

The last integral has the shape $\oint_C \tilde P\,dx + \tilde Q\,dy$ with $\tilde P = -Q$ and $\tilde Q = P$, so Green's Theorem gives
$$\oint_C P\,dy - Q\,dx = \iint_D \left(\frac{\partial \tilde Q}{\partial x} - \frac{\partial \tilde P}{\partial y}\right)dA = \iint_D \left(\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y}\right)dA$$

And that integrand is precisely $\operatorname{div}\mathbf{F}$ for the plane field $\mathbf{F} = P\mathbf{i} + Q\mathbf{j}$. This is the second vector form:

> **Green's Theorem, vector form 2 (13).**
> $$\oint_C \mathbf{F}\cdot\mathbf{n}\,ds = \iint_D \operatorname{div}\mathbf{F}(x,y)\,dA$$
> Here $\mathbf{n}$ is the outward unit normal to $C$, $ds$ is arc length along $C$, $\operatorname{div}\mathbf{F} = \partial P/\partial x + \partial Q/\partial y$, and $dA$ is the area element of $D$.

In words: **the line integral of the normal component of $\mathbf{F}$ around $C$ (the outward flux across $C$) equals the double integral of the divergence of $\mathbf{F}$ over the region $D$.** This is the planar ancestor of the Divergence Theorem (Section 16.9), where $C$ becomes a closed surface and $D$ the solid it encloses. It also makes the "source" interpretation believable: total divergence inside equals net outflow across the boundary.

Summary table to memorize:

**Table — The two vector forms of Green's Theorem**

| Form | Left side (around $C$) | Right side (over $D$) | Generalizes to |
|---|---|---|---|
| Circulation (12) | $\oint_C \mathbf{F}\cdot d\mathbf{r} = \oint_C \mathbf{F}\cdot\mathbf{T}\,ds$ | $\iint_D (\operatorname{curl}\mathbf{F})\cdot\mathbf{k}\,dA$ | Stokes' Theorem (16.8) |
| Flux (13) | $\oint_C \mathbf{F}\cdot\mathbf{n}\,ds$ | $\iint_D \operatorname{div}\mathbf{F}\,dA$ | Divergence Theorem (16.9) |

Exercises 33–36 use Equation 13 to derive Green's identities, the workhorse tools for proving uniqueness of solutions to Laplace's equation.

---

*End of Unit 2 of Section 16.5. Unit 3 is the exercise set (Exercises 1–39).*
