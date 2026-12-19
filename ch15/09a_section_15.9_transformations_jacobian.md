# Section 15.9 — Change of Variables: Transformations and the Jacobian

*Covers pp. 1012–1017 of the book (PDF pp. 1040–1045). This unit builds the machinery for substitution in double integrals: transformations of the plane, the image of a region, the Jacobian as a local area-scaling factor, and the Change of Variables Theorem, with polar coordinates as the first special case. Example 1; Equations 1–9; Figures 1–7.*

---

## From one-variable substitution to transformations

You already know one change-of-variables formula very well: the Substitution Rule of Section 5.5. If you swap the usual roles of $x$ and $u$, so that the *old* variable $x$ is written as a function of the *new* variable $u$, the rule reads

> **Equation 1.**
> $$\int_a^b f(x)\,dx = \int_c^d f(g(u))\,g'(u)\,du$$
> where $x = g(u)$, $a = g(c)$ and $b = g(d)$.

Here $f$ is the integrand, $x$ the original variable, $u$ the new variable, $g$ the function expressing $x$ in terms of $u$, $[a, b]$ the original interval and $[c, d]$ the interval of $u$-values that $g$ carries onto it. Written with Leibniz notation the same statement is

> **Equation 2.**
> $$\int_a^b f(x)\,dx = \int_c^d f(x(u))\,\frac{dx}{du}\,du$$

Read the factor $dx/du$ as a *stretch factor*: a tiny $u$-interval of length $du$ is carried to an $x$-interval of length about $|dx/du|\,du$. The whole of this section is the two- and three-dimensional version of that sentence. The stretch factor for lengths becomes a stretch factor for areas (or volumes), and it will turn out to be a determinant called the Jacobian.

You have also met one two-dimensional change of variables already: polar coordinates. With

$$x = r\cos\theta \qquad y = r\sin\theta$$

($r$ the distance from the origin, $\theta$ the polar angle), Formula 15.4.2 says

$$\iint_R f(x, y)\,dA = \iint_S f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta$$

where $R$ is the region in the $xy$-plane and $S$ is the corresponding region in the $r\theta$-plane. The extra factor $r$ is exactly the area-stretch factor of the polar map. By the end of this unit you will be able to *derive* it instead of remembering it.

### Transformations of the plane

In general we describe a change of variables by a **transformation** $T$ from the $uv$-plane to the $xy$-plane,

$$T(u, v) = (x, y)$$

where $x$ and $y$ are given in terms of $u$ and $v$ by

> **Equations 3.**
> $$x = g(u, v) \qquad y = h(u, v)$$
> often written more loosely as $x = x(u, v)$, $y = y(u, v)$.

Here $u, v$ are the new variables, $x, y$ the old ones, and $g, h$ are the two component functions of $T$. We usually assume $T$ is a **$C^1$ transformation**: $g$ and $h$ have continuous first-order partial derivatives. That is what lets us linearize $T$ locally, which is the key step below.

Vocabulary you need:

- A transformation is just a function whose domain and range are both subsets of $\mathbb{R}^2$.
- If $T(u_1, v_1) = (x_1, y_1)$, the point $(x_1, y_1)$ is the **image** of $(u_1, v_1)$.
- $T$ is **one-to-one** if no two points have the same image.
- If $S$ is a region in the $uv$-plane, the set of images of all its points is a region $R = T(S)$ in the $xy$-plane, the **image of $S$**.

> **Figure 1 — A transformation carrying a region to a region.** Two panels side by side. Left: the $uv$-plane ($u$ horizontal, $v$ vertical) with a shaded blob $S$ and a marked point $(u_1, v_1)$ inside it. Right: the $xy$-plane with a differently shaped shaded blob $R$ containing the marked point $(x_1, y_1)$. An arrow labelled $T$ points from the left panel to the right one; a return arrow is labelled $T^{-1}$.

```plot
{ "title": "Figure 1 (left) — the region S in the uv-plane", "width": 300, "height": 260, "xRange": [0, 2], "yRange": [0, 1.6],
  "xLabel": "u", "yLabel": "v",
  "fills": [{"polygon": [[0.5,0.3],[1.5,0.3],[1.5,1.1],[0.5,1.1]], "color": "#e08a3c"}],
  "points": [{"x": 0.9, "y": 0.6, "label": "(u₁, v₁)"}],
  "annotations": [{"x": 1.2, "y": 0.95, "text": "S"}] }
```

```plot
{ "title": "Figure 1 (right) — its image R = T(S) in the xy-plane", "width": 300, "height": 260, "xRange": [-1.4, 2.4], "yRange": [0, 3.5],
  "curves": [{"param": {"x": "t*t - 0.09", "y": "0.6*t"}, "t": [0.5, 1.5]},
             {"param": {"x": "2.25 - t*t", "y": "3*t"}, "t": [0.3, 1.1]},
             {"param": {"x": "t*t - 1.21", "y": "2.2*t"}, "t": [0.5, 1.5]},
             {"param": {"x": "0.25 - t*t", "y": "t"}, "t": [0.3, 1.1]}],
  "points": [{"x": 0.45, "y": 1.08, "label": "(x₁, y₁)"}],
  "annotations": [{"x": 1.2, "y": 2.2, "text": "R"}] }
```

(The right panel is drawn with the transformation of Example 1, $x = u^2 - v^2$, $y = 2uv$, applied to the rectangle on the left; $(u_1, v_1) = (0.9, 0.6)$ goes to $(0.45, 1.08)$.)

If $T$ is one-to-one, it has an **inverse transformation** $T^{-1}$ from the $xy$-plane back to the $uv$-plane, and you may be able to solve Equations 3 for the new variables:

$$u = G(x, y) \qquad v = H(x, y)$$

with $G, H$ the components of $T^{-1}$. In practice you are often handed $T^{-1}$ (formulas for $u, v$ in terms of $x, y$) and have to solve for $T$ yourself; Example 3 in the next unit is exactly that situation.

### Example 1 — The image of a square

A transformation is defined by
$$x = u^2 - v^2 \qquad y = 2uv$$
Find the image of the square $S = \{(u, v) \mid 0 \le u \le 1,\ 0 \le v \le 1\}$.

*Solution.* The strategy: a (continuous, one-to-one on the interior) transformation carries the boundary of $S$ onto the boundary of its image, so you only need the images of the four sides, one at a time. Label the sides counterclockwise, starting from the bottom.

**Side $S_1$: $v = 0$, $0 \le u \le 1$.** Substituting gives $x = u^2$, $y = 0$. As $u$ runs from $0$ to $1$, $x$ runs from $0$ to $1$. So $S_1$ goes to the segment from $(0, 0)$ to $(1, 0)$ on the $x$-axis.

**Side $S_2$: $u = 1$, $0 \le v \le 1$.** Substituting $u = 1$:
$$x = 1 - v^2 \qquad y = 2v$$
This is a parametric curve with parameter $v$. Eliminate the parameter: $v = y/2$, so

> **Equation 4.**
> $$x = 1 - \frac{y^2}{4} \qquad 0 \le x \le 1$$

which is an arc of a parabola opening to the left, from $(1, 0)$ (at $v = 0$) up to $(0, 2)$ (at $v = 1$).

**Side $S_3$: $v = 1$, $0 \le u \le 1$.** Now $x = u^2 - 1$, $y = 2u$; eliminating $u = y/2$,

> **Equation 5.**
> $$x = \frac{y^2}{4} - 1 \qquad -1 \le x \le 0$$

an arc of a parabola opening to the right. (Traversing $S_3$ from $u = 1$ to $u = 0$ moves along this arc from $(0, 2)$ down to $(-1, 0)$.)

**Side $S_4$: $u = 0$, $0 \le v \le 1$.** Here $x = -v^2$, $y = 0$, which is the segment $-1 \le x \le 0$ on the $x$-axis.

So the image of $S$ is the region $R$ bounded by the $x$-axis and the two parabolic arcs (4) and (5). Notice the orientation: going around the square counterclockwise, you also go around $R$ counterclockwise. That is a sign that this transformation preserves orientation, which will show up later as a positive Jacobian.

> **Figure 2 — The square and its image.** Top: the $uv$-plane with the unit square $S$ shaded, corners $(0,0)$, $(1,0)$, $(1,1)$, $(0,1)$, sides labelled $S_1$ (bottom), $S_2$ (right), $S_3$ (top), $S_4$ (left). An arrow labelled $T$ points down. Bottom: the $xy$-plane with the region $R$ shaded, bounded below by the $x$-axis from $(-1, 0)$ to $(1, 0)$ and above by the arcs $x = 1 - y^2/4$ (right) and $x = y^2/4 - 1$ (left), which meet at $(0, 2)$.

```plot
{ "title": "Figure 2 (top) — the square S", "width": 280, "height": 260, "xRange": [-0.3, 1.5], "yRange": [-0.3, 1.5],
  "xLabel": "u", "yLabel": "v",
  "fills": [{"polygon": [[0,0],[1,0],[1,1],[0,1]], "color": "#e08a3c"}],
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}, {"x": 1, "y": 1, "label": "(1, 1)"}, {"x": 1, "y": 0, "label": "(1, 0)"}],
  "annotations": [{"x": 0.5, "y": -0.12, "text": "S₁"}, {"x": 1.12, "y": 0.5, "text": "S₂"}, {"x": 0.5, "y": 1.12, "text": "S₃"},
                  {"x": -0.14, "y": 0.5, "text": "S₄"}, {"x": 0.5, "y": 0.5, "text": "S"}] }
```

```plot
{ "title": "Figure 2 (bottom) — the image R = T(S)", "width": 400, "height": 300, "xRange": [-1.5, 1.5], "yRange": [-0.3, 2.4],
  "fills": [{"fn": "2*sqrt(1 + x)", "domain": [-1, 0]}, {"fn": "2*sqrt(1 - x)", "domain": [0, 1]}],
  "curves": [{"fn": "2*sqrt(1 + x)", "domain": [-1, 0], "label": "x = y²/4 − 1"},
             {"fn": "2*sqrt(1 - x)", "domain": [0, 1], "label": "x = 1 − y²/4"}],
  "points": [{"x": 0, "y": 2, "label": "(0, 2)"}, {"x": -1, "y": 0, "label": "(−1, 0)"}, {"x": 1, "y": 0, "label": "(1, 0)"}],
  "annotations": [{"x": 0, "y": 0.8, "text": "R"}] }
```

A side remark worth keeping: $x = u^2 - v^2$, $y = 2uv$ is the real/imaginary split of the complex squaring map $w \mapsto w^2$ with $w = u + iv$. Squaring doubles angles, which is why a square sitting in the first quadrant (angles $0$ to $\pi/2$) opens up into a region filling the upper half-plane (angles $0$ to $\pi$).

---

## How a transformation changes area

Now the central question: if a tiny rectangle in the $uv$-plane is mapped by $T$, how big is its image?

Start with a small rectangle $S$ whose lower-left corner is $(u_0, v_0)$ and whose sides are $\Delta u$ and $\Delta v$. Its image $R = T(S)$ is a region with curved sides; one of its boundary points is $(x_0, y_0) = T(u_0, v_0)$.

> **Figure 3 — A small rectangle and its curved image.** Left: the $uv$-plane with a small shaded rectangle $S$, lower-left corner $(u_0, v_0)$, width $\Delta u$, height $\Delta v$; its bottom edge lies on the line $v = v_0$ and its left edge on $u = u_0$. An arrow $T$ points right. Right: the $xy$-plane with the image $R$, a curvy quadrilateral with corner $(x_0, y_0)$; the image of the bottom edge is the curve $\mathbf{r}(u, v_0)$ and of the left edge the curve $\mathbf{r}(u_0, v)$.

```plot
{ "title": "Figure 3 (left) — the rectangle S", "width": 300, "height": 260, "xRange": [0, 2], "yRange": [0, 1.2],
  "xLabel": "u", "yLabel": "v",
  "fills": [{"polygon": [[1,0.4],[1.5,0.4],[1.5,0.8],[1,0.8]], "color": "#e08a3c"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": 0.4, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 1, "y": 0.4, "label": "(u₀, v₀)"}],
  "annotations": [{"x": 1.25, "y": 0.6, "text": "S"}, {"x": 1.25, "y": 0.33, "text": "Δu"}, {"x": 0.9, "y": 0.6, "text": "Δv"},
                  {"x": 1.85, "y": 0.45, "text": "v = v₀"}, {"x": 1.1, "y": 1.1, "text": "u = u₀"}] }
```

```plot
{ "title": "Figure 3 (right) — its image R under x = u² − v², y = 2uv", "width": 300, "height": 260, "xRange": [0, 2.4], "yRange": [0.5, 2.6],
  "fills": [{"polygon": [[0.84,0.8],[0.969,0.85],[1.106,0.9],[1.25,0.95],[1.402,1.0],[1.563,1.05],[1.731,1.1],[1.906,1.15],[2.09,1.2],[2.047,1.35],[2.0,1.5],[1.948,1.65],[1.89,1.8],[1.827,1.95],[1.76,2.1],[1.688,2.25],[1.61,2.4],[1.426,2.3],[1.251,2.2],[1.083,2.1],[0.922,2.0],[0.77,1.9],[0.626,1.8],[0.489,1.7],[0.36,1.6],[0.438,1.5],[0.51,1.4],[0.577,1.3],[0.64,1.2],[0.698,1.1],[0.75,1.0],[0.797,0.9]]}],
  "points": [{"x": 0.84, "y": 0.8, "label": "(x₀, y₀)"}],
  "annotations": [{"x": 1.5, "y": 0.9, "text": "r(u, v₀)"}, {"x": 0.35, "y": 1.3, "text": "r(u₀, v)"}, {"x": 1.3, "y": 1.6, "text": "R"}] }
```

Package $T$ as a vector function: the position vector of the image of $(u, v)$ is

$$\mathbf{r}(u, v) = g(u, v)\,\mathbf{i} + h(u, v)\,\mathbf{j}$$

The lower side of $S$ is the line $v = v_0$; its image is the curve $\mathbf{r}(u, v_0)$ traced as $u$ varies. Its tangent vector at $(x_0, y_0)$ is the partial derivative with respect to $u$:

$$\mathbf{r}_u = g_u(u_0, v_0)\,\mathbf{i} + h_u(u_0, v_0)\,\mathbf{j} = \frac{\partial x}{\partial u}\,\mathbf{i} + \frac{\partial y}{\partial u}\,\mathbf{j}$$

Likewise the image of the left side $u = u_0$ is the curve $\mathbf{r}(u_0, v)$, with tangent vector

$$\mathbf{r}_v = g_v(u_0, v_0)\,\mathbf{i} + h_v(u_0, v_0)\,\mathbf{j} = \frac{\partial x}{\partial v}\,\mathbf{i} + \frac{\partial y}{\partial v}\,\mathbf{j}$$

### Approximating the image by a parallelogram

Approximate $R$ by the parallelogram spanned by the two **secant vectors** from $\mathbf{r}(u_0, v_0)$ to the neighbouring corners:

$$\mathbf{a} = \mathbf{r}(u_0 + \Delta u, v_0) - \mathbf{r}(u_0, v_0) \qquad \mathbf{b} = \mathbf{r}(u_0, v_0 + \Delta v) - \mathbf{r}(u_0, v_0)$$

> **Figure 4 — Secant parallelogram.** The curved region $R$ with corner $\mathbf{r}(u_0, v_0)$; vector $\mathbf{a}$ runs from it to $\mathbf{r}(u_0 + \Delta u, v_0)$ along the bottom, vector $\mathbf{b}$ to $\mathbf{r}(u_0, v_0 + \Delta v)$ along the left side.

```plot
{ "title": "Figure 4 — the secant vectors a and b", "width": 340, "height": 280, "xRange": [0.2, 2.4], "yRange": [0.5, 2.6],
  "fills": [{"polygon": [[0.84,0.8],[0.969,0.85],[1.106,0.9],[1.25,0.95],[1.402,1.0],[1.563,1.05],[1.731,1.1],[1.906,1.15],[2.09,1.2],[2.047,1.35],[2.0,1.5],[1.948,1.65],[1.89,1.8],[1.827,1.95],[1.76,2.1],[1.688,2.25],[1.61,2.4],[1.426,2.3],[1.251,2.2],[1.083,2.1],[0.922,2.0],[0.77,1.9],[0.626,1.8],[0.489,1.7],[0.36,1.6],[0.438,1.5],[0.51,1.4],[0.577,1.3],[0.64,1.2],[0.698,1.1],[0.75,1.0],[0.797,0.9]]}],
  "arrows": [{"from": [0.84, 0.8], "to": [2.09, 1.2], "color": "#24603a", "label": "a"},
             {"from": [0.84, 0.8], "to": [0.36, 1.6], "color": "#24603a", "label": "b"}],
  "points": [{"x": 0.84, "y": 0.8, "label": "r(u₀, v₀)"}] }
```

From the definition of the partial derivative,

$$\mathbf{r}_u = \lim_{\Delta u \to 0} \frac{\mathbf{r}(u_0 + \Delta u, v_0) - \mathbf{r}(u_0, v_0)}{\Delta u}$$

so for small $\Delta u$

$$\mathbf{r}(u_0 + \Delta u, v_0) - \mathbf{r}(u_0, v_0) \approx \Delta u\,\mathbf{r}_u$$

and in the same way

$$\mathbf{r}(u_0, v_0 + \Delta v) - \mathbf{r}(u_0, v_0) \approx \Delta v\,\mathbf{r}_v$$

So $R$ is approximately the parallelogram spanned by $\Delta u\,\mathbf{r}_u$ and $\Delta v\,\mathbf{r}_v$. This is linearization at work: near a point, a $C^1$ map looks like its linear part, and linear maps send rectangles to parallelograms.

> **Figure 5 — Tangent parallelogram.** A parallelogram with corner $\mathbf{r}(u_0, v_0)$ spanned by the vectors $\Delta u\,\mathbf{r}_u$ and $\Delta v\,\mathbf{r}_v$.

```plot
{ "title": "Figure 5 — the parallelogram spanned by Δu r_u and Δv r_v", "width": 340, "height": 280, "xRange": [0.2, 2.4], "yRange": [0.5, 2.6],
  "fills": [{"polygon": [[0.84,0.8],[1.84,1.2],[1.52,2.0],[0.52,1.6]], "color": "#5b8fd1"}],
  "arrows": [{"from": [0.84, 0.8], "to": [1.84, 1.2], "color": "#24603a", "label": "Δu r_u"},
             {"from": [0.84, 0.8], "to": [0.52, 1.6], "color": "#24603a", "label": "Δv r_v"}],
  "points": [{"x": 0.84, "y": 0.8, "label": "r(u₀, v₀)"}] }
```

(For the drawing: with $u_0 = 1$, $v_0 = 0.4$, $\Delta u = 0.5$, $\Delta v = 0.4$ we get $\mathbf{r}_u = \langle 2u_0, 2v_0 \rangle = \langle 2, 0.8\rangle$ and $\mathbf{r}_v = \langle -2v_0, 2u_0\rangle = \langle -0.8, 2\rangle$.)

By Section 12.4, the area of the parallelogram spanned by two vectors is the length of their cross product, so

> **Equation 6.**
> $$\big|(\Delta u\,\mathbf{r}_u) \times (\Delta v\,\mathbf{r}_v)\big| = |\mathbf{r}_u \times \mathbf{r}_v|\,\Delta u\,\Delta v$$

Computing the cross product (treat the plane vectors as space vectors with $\mathbf{k}$-component $0$):

$$\mathbf{r}_u \times \mathbf{r}_v = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\[2pt] \dfrac{\partial x}{\partial u} & \dfrac{\partial y}{\partial u} & 0 \\[8pt] \dfrac{\partial x}{\partial v} & \dfrac{\partial y}{\partial v} & 0 \end{vmatrix} = \begin{vmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial y}{\partial u} \\[8pt] \dfrac{\partial x}{\partial v} & \dfrac{\partial y}{\partial v} \end{vmatrix}\mathbf{k} = \begin{vmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[8pt] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v} \end{vmatrix}\mathbf{k}$$

(the last step uses the fact that a determinant equals the determinant of its transpose). The $2 \times 2$ determinant that pops out deserves a name.

### The Jacobian

> **Definition 7 — The Jacobian.** The **Jacobian** of the transformation $T$ given by $x = g(u, v)$ and $y = h(u, v)$ is
> $$\frac{\partial(x, y)}{\partial(u, v)} = \begin{vmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[8pt] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v} \end{vmatrix} = \frac{\partial x}{\partial u}\frac{\partial y}{\partial v} - \frac{\partial x}{\partial v}\frac{\partial y}{\partial u}$$

Every symbol: $x, y$ are the old variables, $u, v$ the new ones; each entry is a first-order partial derivative of an old variable with respect to a new one, arranged with one *row per old variable* and one *column per new variable*. The notation $\partial(x, y)/\partial(u, v)$ is deliberately fraction-like ("old over new"), mimicking $dx/du$ in Equation 2.

The name honours Carl Gustav Jacob Jacobi (1804–1851). Cauchy used these determinants first, but Jacobi turned them into a systematic tool for evaluating multiple integrals.

With this notation, Equation 6 gives the approximation

> **Equation 8.**
> $$\Delta A \approx \left|\frac{\partial(x, y)}{\partial(u, v)}\right| \Delta u\,\Delta v$$
> where the Jacobian is evaluated at $(u_0, v_0)$.

Here $\Delta A$ is the area of the image region $R = T(S)$ and $\Delta u\,\Delta v$ is the area of the original small rectangle $S$. So: **the absolute value of the Jacobian is the local area magnification factor of $T$.** If $|\partial(x,y)/\partial(u,v)| = 3$ at a point, tiny rectangles near that point are blown up to about three times their area. The sign of the Jacobian tells you whether $T$ preserves orientation (positive) or flips it (negative); for area only the absolute value matters.

This idea is everywhere in applied work. In probability, if a random vector $(U, V)$ has joint density $f_{U,V}$ and you transform it to $(X, Y) = T(U, V)$, the density of $(X, Y)$ picks up a factor $1/|\partial(x,y)/\partial(u,v)|$, because probability mass is conserved while area stretches. That is how you derive, for instance, the Box–Muller method for generating normal random numbers, or the distribution of a ratio of two random variables.

---

## The Change of Variables Theorem

Now divide a region $S$ in the $uv$-plane into small rectangles $S_{ij}$ and call their images $R_{ij}$ in the $xy$-plane.

> **Figure 6 — Subdividing S and its image.** Left: the $uv$-plane with region $S$ cut into a grid of small rectangles of size $\Delta u \times \Delta v$; one of them, $S_{ij}$, is highlighted with corner $(u_i, v_j)$. Right: the image region $R$ in the $xy$-plane cut by the images of the grid lines into curvy quadrilaterals; the image $R_{ij}$ of $S_{ij}$ is highlighted with corner $(x_i, y_j)$. An arrow $T$ joins the panels.

```plot
{ "title": "Figure 6 (left) — a grid of rectangles on S", "width": 300, "height": 240, "xRange": [0, 2], "yRange": [0, 1.3],
  "xLabel": "u", "yLabel": "v",
  "fills": [{"polygon": [[0.5,0.2],[1.5,0.2],[1.5,1],[0.5,1]], "color": "#e08a3c", "opacity": 0.12},
            {"polygon": [[1,0.6],[1.25,0.6],[1.25,0.8],[1,0.8]], "color": "#e08a3c", "opacity": 0.5}],
  "curves": [{"param": {"x": "0.5", "y": "t"}, "t": [0.2, 1], "color": "#555", "width": 1},
             {"param": {"x": "0.75", "y": "t"}, "t": [0.2, 1], "color": "#555", "width": 1},
             {"param": {"x": "1", "y": "t"}, "t": [0.2, 1], "color": "#555", "width": 1},
             {"param": {"x": "1.25", "y": "t"}, "t": [0.2, 1], "color": "#555", "width": 1},
             {"param": {"x": "1.5", "y": "t"}, "t": [0.2, 1], "color": "#555", "width": 1},
             {"param": {"x": "t", "y": "0.2"}, "t": [0.5, 1.5], "color": "#555", "width": 1},
             {"param": {"x": "t", "y": "0.4"}, "t": [0.5, 1.5], "color": "#555", "width": 1},
             {"param": {"x": "t", "y": "0.6"}, "t": [0.5, 1.5], "color": "#555", "width": 1},
             {"param": {"x": "t", "y": "0.8"}, "t": [0.5, 1.5], "color": "#555", "width": 1},
             {"param": {"x": "t", "y": "1"}, "t": [0.5, 1.5], "color": "#555", "width": 1}],
  "points": [{"x": 1, "y": 0.6, "label": "(uᵢ, vⱼ)"}],
  "annotations": [{"x": 1.12, "y": 0.7, "text": "Sᵢⱼ"}] }
```

```plot
{ "title": "Figure 6 (right) — the image grid on R (x = u² − v², y = 2uv)", "width": 300, "height": 260, "xRange": [-1, 2.4], "yRange": [0, 3.2],
  "curves": [{"param": {"x": "0.25 - t*t", "y": "1.0*t"}, "t": [0.2, 1], "color": "#555", "width": 1},
             {"param": {"x": "0.5625 - t*t", "y": "1.5*t"}, "t": [0.2, 1], "color": "#555", "width": 1},
             {"param": {"x": "1 - t*t", "y": "2*t"}, "t": [0.2, 1], "color": "#555", "width": 1},
             {"param": {"x": "1.5625 - t*t", "y": "2.5*t"}, "t": [0.2, 1], "color": "#555", "width": 1},
             {"param": {"x": "2.25 - t*t", "y": "3*t"}, "t": [0.2, 1], "color": "#555", "width": 1},
             {"param": {"x": "t*t - 0.04", "y": "0.4*t"}, "t": [0.5, 1.5], "color": "#555", "width": 1},
             {"param": {"x": "t*t - 0.16", "y": "0.8*t"}, "t": [0.5, 1.5], "color": "#555", "width": 1},
             {"param": {"x": "t*t - 0.36", "y": "1.2*t"}, "t": [0.5, 1.5], "color": "#555", "width": 1},
             {"param": {"x": "t*t - 0.64", "y": "1.6*t"}, "t": [0.5, 1.5], "color": "#555", "width": 1},
             {"param": {"x": "t*t - 1", "y": "2*t"}, "t": [0.5, 1.5], "color": "#555", "width": 1}],
  "fills": [{"polygon": [[0.64,1.2],[1.2025,1.5],[0.9225,2.0],[0.36,1.6]], "color": "#5b8fd1", "opacity": 0.45}],
  "points": [{"x": 0.64, "y": 1.2, "label": "(xᵢ, yⱼ)"}],
  "annotations": [{"x": 0.8, "y": 1.55, "text": "Rᵢⱼ"}] }
```

Apply the approximation (8) to each $R_{ij}$ and add up. With $(x_i, y_j) = T(u_i, v_j)$ and $\Delta A$ the area of $R_{ij}$,

$$\iint_R f(x, y)\,dA \approx \sum_{i=1}^{m}\sum_{j=1}^{n} f(x_i, y_j)\,\Delta A \approx \sum_{i=1}^{m}\sum_{j=1}^{n} f\big(g(u_i, v_j),\ h(u_i, v_j)\big)\left|\frac{\partial(x, y)}{\partial(u, v)}\right| \Delta u\,\Delta v$$

where $m, n$ count the subdivisions in the $u$- and $v$-directions and the Jacobian is evaluated at $(u_i, v_j)$. Look at the right-hand double sum: it is a Riemann sum, over the $uv$-region $S$, for the function $f(g(u,v), h(u,v))\,|\partial(x,y)/\partial(u,v)|$. Letting the grid get finer suggests that

$$\iint_R f(x, y)\,dA = \iint_S f\big(g(u, v),\ h(u, v)\big)\left|\frac{\partial(x, y)}{\partial(u, v)}\right| du\,dv$$

That heuristic is correct; a full proof belongs to advanced calculus.

> **Theorem 9 — Change of Variables in a Double Integral.** Suppose that $T$ is a $C^1$ transformation whose Jacobian is nonzero and that maps a region $S$ in the $uv$-plane onto a region $R$ in the $xy$-plane. Suppose that $f$ is continuous on $R$ and that $R$ and $S$ are type I or type II plane regions. Suppose also that $T$ is one-to-one, except perhaps on the boundary of $S$. Then
> $$\iint_R f(x, y)\,dA = \iint_S f\big(x(u, v),\ y(u, v)\big)\left|\frac{\partial(x, y)}{\partial(u, v)}\right| du\,dv$$

Variables once more: $R$ is the region you were given (in $x, y$), $S$ is the corresponding region in the new variables $u, v$, $f$ is the integrand, $x(u,v)$ and $y(u,v)$ are the formulas of $T$, and $|\partial(x,y)/\partial(u,v)|$ is the absolute value of its Jacobian.

The working rule: to change from $x, y$ to $u, v$,

1. write $x$ and $y$ in terms of $u$ and $v$;
2. replace the area element by
$$dA = \left|\frac{\partial(x, y)}{\partial(u, v)}\right| du\,dv$$
3. replace the region $R$ by its preimage $S$ and set the limits from $S$.

Compare with Equation 2: the derivative $dx/du$ is replaced by the **absolute value** of the Jacobian. The absolute value is there because area is always positive; in one variable the sign of $dx/du$ was absorbed by the orientation of the limits ($c$ could be bigger than $d$), but a double integral over a region has no orientation to absorb it. Forgetting the absolute value is the single most common error in this section; see Example 3 in the next unit, where the Jacobian is negative.

The hypotheses matter in practice. "One-to-one except perhaps on the boundary" is what allows polar coordinates with $0 \le \theta \le 2\pi$ (where $\theta = 0$ and $\theta = 2\pi$ give the same points, but only on a boundary line, which has zero area). If $T$ folds a region over itself, the formula double-counts.

### Polar coordinates as a special case

As a first test of Theorem 9, recover the polar-coordinates formula. The transformation from the $r\theta$-plane to the $xy$-plane is

$$x = g(r, \theta) = r\cos\theta \qquad y = h(r, \theta) = r\sin\theta$$

> **Figure 7 — The polar coordinate transformation.** Top: the $r\theta$-plane ($r$ horizontal, $\theta$ vertical) with an ordinary rectangle $S$: $a \le r \le b$, $\alpha \le \theta \le \beta$, edges labelled $r = a$, $r = b$, $\theta = \alpha$, $\theta = \beta$. Arrow $T$ points down. Bottom: the $xy$-plane with the polar rectangle $R$, bounded by arcs of the circles $r = a$ and $r = b$ and by the rays $\theta = \alpha$ and $\theta = \beta$.

```plot
{ "title": "Figure 7 (top) — the rectangle S in the rθ-plane (a = 1, b = 2, α = π/6, β = π/3)", "width": 300, "height": 240, "xRange": [0, 2.5], "yRange": [0, 1.3],
  "xLabel": "r", "yLabel": "θ",
  "fills": [{"polygon": [[1,0.5236],[2,0.5236],[2,1.0472],[1,1.0472]], "color": "#e08a3c"}],
  "annotations": [{"x": 0.75, "y": 0.78, "text": "r = a"}, {"x": 2.25, "y": 0.78, "text": "r = b"},
                  {"x": 1.5, "y": 0.45, "text": "θ = α"}, {"x": 1.5, "y": 1.12, "text": "θ = β"}, {"x": 1.5, "y": 0.78, "text": "S"}] }
```

```plot
{ "title": "Figure 7 (bottom) — its image, a polar rectangle R", "width": 320, "height": 300, "xRange": [0, 2.2], "yRange": [0, 2.2],
  "fills": [{"polygon": [[1.732,1.0],[1.663,1.111],[1.587,1.218],[1.504,1.319],[1.414,1.414],[1.319,1.504],[1.218,1.587],[1.111,1.663],[1.0,1.732],[0.5,0.866],[0.556,0.831],[0.609,0.793],[0.659,0.752],[0.707,0.707],[0.752,0.659],[0.793,0.609],[0.831,0.556],[0.866,0.5]]}],
  "curves": [{"polar": "1", "t": [0, 1.5708], "color": "#888", "width": 1}, {"polar": "2", "t": [0, 1.5708], "color": "#888", "width": 1}],
  "lines": [],
  "arrows": [{"from": [0, 0], "to": [1.905, 1.1], "color": "#888"}, {"from": [0, 0], "to": [1.1, 1.905], "color": "#888"}],
  "annotations": [{"x": 2.0, "y": 0.85, "text": "θ = α"}, {"x": 0.75, "y": 2.0, "text": "θ = β"}, {"x": 1.2, "y": 1.2, "text": "R"},
                  {"x": 0.45, "y": 0.45, "text": "r = a"}, {"x": 1.95, "y": 0.35, "text": "r = b"}] }
```

$T$ carries an ordinary rectangle in the $r\theta$-plane to a polar rectangle in the $xy$-plane. Its Jacobian is

$$\frac{\partial(x, y)}{\partial(r, \theta)} = \begin{vmatrix} \dfrac{\partial x}{\partial r} & \dfrac{\partial x}{\partial \theta} \\[8pt] \dfrac{\partial y}{\partial r} & \dfrac{\partial y}{\partial \theta} \end{vmatrix} = \begin{vmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{vmatrix} = r\cos^2\theta + r\sin^2\theta = r > 0$$

(for $r > 0$). Theorem 9 therefore gives

$$\iint_R f(x, y)\,dx\,dy = \iint_S f(r\cos\theta,\ r\sin\theta)\left|\frac{\partial(x, y)}{\partial(r, \theta)}\right| dr\,d\theta = \int_\alpha^\beta\!\int_a^b f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta$$

which is exactly Formula 15.4.2. The mysterious "extra $r$" is the Jacobian: a polar rectangle of size $\Delta r \times \Delta\theta$ has area about $r\,\Delta r\,\Delta\theta$ because its arcs have length $r\,\Delta\theta$, and the Jacobian computes that automatically.

The Jacobian $r$ vanishes at $r = 0$. Theorem 9 asks for a nonzero Jacobian, but as with one-to-oneness this failure happens only on the boundary of $S$ (the line $r = 0$ when $a = 0$), a set of zero area, and the formula still holds.

---

*End of Unit 1 of Section 15.9. Unit 2 applies Theorem 9 to evaluate integrals (Examples 2 and 3), discusses how to choose a substitution, and extends the method to triple integrals (Formula 13, Example 4).*
