# Section 16.6 — Surface Area

*Covers pp. 1075–1078 of the book (PDF pp. 1103–1106). This unit defines the area of a parametric surface as a double integral of $|\mathbf r_u \times \mathbf r_v|$, uses it to find the area of a sphere, derives the special formula for a graph $z = f(x, y)$, and shows that the definition agrees with the surface-of-revolution formula of Section 8.2. Examples 10–11.*

---

## Surface area

We want the area of a general parametric surface $S$ given by Equation 1,
$$\mathbf r(u, v) = x(u, v)\,\mathbf i + y(u, v)\,\mathbf j + z(u, v)\,\mathbf k$$
and the plan is the one that has worked every time since Chapter 5: chop, approximate each piece by something whose size we know, add up, take a limit.

**Chop.** For simplicity let the parameter domain $D$ be a rectangle, and divide it into subrectangles $R_{ij}$ of dimensions $\Delta u$ by $\Delta v$. Choose $(u_i^*, v_j^*)$ to be the lower-left corner of $R_{ij}$. The map $\mathbf r$ carries $R_{ij}$ to a small curved piece $S_{ij}$ of the surface, called a **patch**. One corner of the patch is the point $P_{ij}$ with position vector $\mathbf r(u_i^*, v_j^*)$. Write
$$\mathbf r_u^* = \mathbf r_u(u_i^*, v_j^*) \qquad\text{and}\qquad \mathbf r_v^* = \mathbf r_v(u_i^*, v_j^*)$$
for the tangent vectors at $P_{ij}$ given by Equations 5 and 4 of Unit 1 ($\mathbf r_u$, $\mathbf r_v$ are the partial derivatives of $\mathbf r$ with respect to $u$ and $v$, and the star means "evaluated at the corner").

> **Figure 13 — The image of the subrectangle Rᵢⱼ is the patch Sᵢⱼ.** Left: the $uv$-plane with a grid of subrectangles of sides $\Delta u$, $\Delta v$; one of them, $R_{ij}$, is shaded, and its lower-left corner $(u_i^*, v_j^*)$ is marked. Right: the surface $S$ with the corresponding curved patch $S_{ij}$ shaded and its corner $P_{ij}$ marked.

```plot
{ "title": "Figure 13 (left) — the subrectangle Rᵢⱼ in the uv-plane", "width": 380, "height": 300,
  "xRange": [0, 4], "yRange": [0, 3.2], "xLabel": "u", "yLabel": "v",
  "fills": [{"polygon": [[0.5,0.5],[3.5,0.5],[3.5,2.9],[0.5,2.9]], "opacity": 0.10},
            {"polygon": [[2,1.7],[2.5,1.7],[2.5,2.1],[2,2.1]], "color": "#e08a2c", "opacity": 0.6}],
  "lines": [{"type": "vertical", "x": 1.0, "color": "#999"}, {"type": "vertical", "x": 1.5, "color": "#999"},
            {"type": "vertical", "x": 2.0, "color": "#999"}, {"type": "vertical", "x": 2.5, "color": "#999"},
            {"type": "vertical", "x": 3.0, "color": "#999"},
            {"type": "horizontal", "y": 0.9, "color": "#999"}, {"type": "horizontal", "y": 1.3, "color": "#999"},
            {"type": "horizontal", "y": 1.7, "color": "#999"}, {"type": "horizontal", "y": 2.1, "color": "#999"},
            {"type": "horizontal", "y": 2.5, "color": "#999"}],
  "points": [{"x": 2, "y": 1.7, "label": "(uᵢ*, vⱼ*)"}],
  "annotations": [{"x": 2.25, "y": 2.3, "text": "Rᵢⱼ"}, {"x": 2.25, "y": 1.55, "text": "Δu"}, {"x": 2.75, "y": 1.9, "text": "Δv"}] }
```

```plot
{ "type": "3d", "title": "Figure 13 (right) — the patch Sᵢⱼ on S", "width": 460, "height": 360,
  "box": {"x": [0, 4], "y": [0, 4], "z": [0, 3]},
  "paramSurfaces": [{"x": "u", "y": "v", "z": "1.6 + 0.6*sin(u)*cos(0.8*v)", "u": [0.5, 3.5], "v": [0.5, 3.5], "grid": 12, "color": "#a9c4e6"},
                    {"x": "u", "y": "v", "z": "1.6 + 0.6*sin(u)*cos(0.8*v)", "u": [2, 2.5], "v": [2, 2.5], "grid": 4, "color": "#e08a2c"}],
  "points3d": [{"at": [2, 2, 1.62], "label": "Pᵢⱼ"}] }
```

**Approximate.** The two edges of $S_{ij}$ that meet at $P_{ij}$ are almost straight when the patch is small. The edge along which $u$ increases by $\Delta u$ is the chord from $\mathbf r(u_i^*, v_j^*)$ to $\mathbf r(u_i^* + \Delta u, v_j^*)$, and since a difference quotient approximates a derivative,
$$\mathbf r(u_i^* + \Delta u, v_j^*) - \mathbf r(u_i^*, v_j^*) \approx \Delta u\,\mathbf r_u^*$$
and likewise the other edge is approximately $\Delta v\,\mathbf r_v^*$. So we replace the curved patch by the **parallelogram spanned by $\Delta u\,\mathbf r_u^*$ and $\Delta v\,\mathbf r_v^*$**. That parallelogram lies in the tangent plane at $P_{ij}$ (Figure 14), and the area of a parallelogram is the length of the cross product of its sides (Section 12.4):
$$|(\Delta u\,\mathbf r_u^*) \times (\Delta v\,\mathbf r_v^*)| = |\mathbf r_u^* \times \mathbf r_v^*|\,\Delta u\,\Delta v$$

> **Figure 14 — Approximating a patch by a parallelogram.** (a) The curved patch $S_{ij}$ with corner $P_{ij}$; its two edges from $P_{ij}$ are nearly straight. (b) The parallelogram in the tangent plane at $P_{ij}$ with sides $\Delta u\,\mathbf r_u^*$ and $\Delta v\,\mathbf r_v^*$.

```plot
{ "title": "Figure 14(b) — the parallelogram spanned by Δu r_u* and Δv r_v*", "width": 400, "height": 280,
  "xRange": [-0.3, 3.6], "yRange": [-0.3, 2.4],
  "fills": [{"polygon": [[0,0],[2.4,0.4],[3.2,2.0],[0.8,1.6]], "color": "#e08a2c", "opacity": 0.35}],
  "arrows": [{"from": [0,0], "to": [2.4,0.4], "color": "#b04a2f", "label": "Δu r_u*"},
             {"from": [0,0], "to": [0.8,1.6], "color": "#1f6fb2", "label": "Δv r_v*"}],
  "points": [{"x": 0, "y": 0, "label": "Pᵢⱼ"}] }
```

**Add up.** The total area of $S$ is approximately
$$\sum_{i=1}^{m}\sum_{j=1}^{n} |\mathbf r_u^* \times \mathbf r_v^*|\,\Delta u\,\Delta v$$
where $m$ and $n$ are the numbers of subdivisions in the $u$- and $v$-directions.

**Limit.** Refining the grid should improve the approximation, and the double sum is exactly a Riemann sum for the double integral of the function $|\mathbf r_u \times \mathbf r_v|$ over $D$. That motivates the definition.

> **Definition (6) — Surface area.** If a smooth parametric surface $S$ is given by
> $$\mathbf r(u, v) = x(u, v)\,\mathbf i + y(u, v)\,\mathbf j + z(u, v)\,\mathbf k \qquad (u, v) \in D$$
> and $S$ is covered just once as $(u, v)$ ranges throughout the parameter domain $D$, then the **surface area** of $S$ is
> $$A(S) = \iint_D |\mathbf r_u \times \mathbf r_v|\,dA$$
> where
> $$\mathbf r_u = \frac{\partial x}{\partial u}\mathbf i + \frac{\partial y}{\partial u}\mathbf j + \frac{\partial z}{\partial u}\mathbf k \qquad \mathbf r_v = \frac{\partial x}{\partial v}\mathbf i + \frac{\partial y}{\partial v}\mathbf j + \frac{\partial z}{\partial v}\mathbf k$$
> Here $A(S)$ is the area of $S$; $\mathbf r_u$ and $\mathbf r_v$ are the tangent vectors along the grid curves; $|\mathbf r_u \times \mathbf r_v|$ is the length of their cross product; and $dA = du\,dv$ is the area element of the parameter domain $D$.

How to think about it: $|\mathbf r_u \times \mathbf r_v|$ is the **local area-stretching factor** of the map $\mathbf r$. A tiny rectangle of area $\Delta u\,\Delta v$ in $D$ is sent to a patch of area about $|\mathbf r_u \times \mathbf r_v|\,\Delta u\,\Delta v$ on $S$. It plays the same role for surfaces that the speed $|\mathbf r'(t)|$ plays for arc length, and the same role as the Jacobian in a change of variables (Section 15.10).

Two hypotheses deserve attention:

- **Smooth** ($\mathbf r_u \times \mathbf r_v \ne \mathbf 0$) guarantees that the parallelograms are genuine. Failure on a set of zero area, like the poles of a sphere or the apex of a cone, does no harm to the integral.
- **Covered just once** prevents double counting. If you let $\theta$ run from $0$ to $4\pi$ in the sphere parametrization, the formula would return twice the area.

The answer does not depend on which (one-to-one, smooth) parametrization you use, so you are free to pick the most convenient one.

### Example 10 — Area of a sphere

Find the surface area of a sphere of radius $a$.

*Solution.* Use the parametrization of Example 4,
$$x = a\sin\phi\cos\theta \qquad y = a\sin\phi\sin\theta \qquad z = a\cos\phi$$
with parameter domain $D = \{(\phi, \theta) \mid 0 \le \phi \le \pi,\ 0 \le \theta \le 2\pi\}$. The tangent vectors are
$$\mathbf r_\phi = a\cos\phi\cos\theta\,\mathbf i + a\cos\phi\sin\theta\,\mathbf j - a\sin\phi\,\mathbf k$$
$$\mathbf r_\theta = -a\sin\phi\sin\theta\,\mathbf i + a\sin\phi\cos\theta\,\mathbf j + 0\,\mathbf k$$
Their cross product:
$$\mathbf r_\phi \times \mathbf r_\theta = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ a\cos\phi\cos\theta & a\cos\phi\sin\theta & -a\sin\phi \\ -a\sin\phi\sin\theta & a\sin\phi\cos\theta & 0 \end{vmatrix}$$
Expanding along the top row:

- $\mathbf i$: $(a\cos\phi\sin\theta)(0) - (-a\sin\phi)(a\sin\phi\cos\theta) = a^2\sin^2\phi\cos\theta$;
- $\mathbf j$: $-\big[(a\cos\phi\cos\theta)(0) - (-a\sin\phi)(-a\sin\phi\sin\theta)\big] = a^2\sin^2\phi\sin\theta$;
- $\mathbf k$: $(a\cos\phi\cos\theta)(a\sin\phi\cos\theta) - (a\cos\phi\sin\theta)(-a\sin\phi\sin\theta) = a^2\sin\phi\cos\phi(\cos^2\theta + \sin^2\theta) = a^2\sin\phi\cos\phi$.

So
$$\mathbf r_\phi \times \mathbf r_\theta = a^2\sin^2\phi\cos\theta\,\mathbf i + a^2\sin^2\phi\sin\theta\,\mathbf j + a^2\sin\phi\cos\phi\,\mathbf k$$
(Sanity check: this is $a\sin\phi$ times the position vector $\mathbf r$, so it points radially outward, as a normal to a sphere should.) Its length:
$$|\mathbf r_\phi \times \mathbf r_\theta| = \sqrt{a^4\sin^4\phi\cos^2\theta + a^4\sin^4\phi\sin^2\theta + a^4\sin^2\phi\cos^2\phi}$$
$$= \sqrt{a^4\sin^4\phi + a^4\sin^2\phi\cos^2\phi} = \sqrt{a^4\sin^2\phi\,(\sin^2\phi + \cos^2\phi)} = a^2\sqrt{\sin^2\phi} = a^2\sin\phi$$
where the last step uses $\sin\phi \ge 0$ for $0 \le \phi \le \pi$ (otherwise you would need $|\sin\phi|$). By Definition 6,
$$A = \iint_D |\mathbf r_\phi \times \mathbf r_\theta|\,dA = \int_0^{2\pi}\!\!\int_0^{\pi} a^2\sin\phi\,d\phi\,d\theta = a^2\int_0^{2\pi} d\theta \int_0^{\pi}\sin\phi\,d\phi = a^2(2\pi)(2) = 4\pi a^2$$

The factor $a^2\sin\phi$ should look familiar: the spherical-coordinates volume element is $\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$, and on the shell $\rho = a$ the "thin layer" part $d\rho$ drops off, leaving the area element $dS = a^2\sin\phi\,d\phi\,d\theta$. The $\sin\phi$ records that latitude circles near the poles are short.

---

## Surface area of the graph of a function

Now specialize to a surface $S$ with equation $z = f(x, y)$, where $(x, y)$ lies in a region $D$ and $f$ has continuous partial derivatives. Take $x$ and $y$ as the parameters:
$$x = x \qquad y = y \qquad z = f(x, y)$$
Then
$$\mathbf r_x = \mathbf i + \left(\frac{\partial f}{\partial x}\right)\mathbf k \qquad \mathbf r_y = \mathbf j + \left(\frac{\partial f}{\partial y}\right)\mathbf k$$
and

> **Equation (7).**
> $$\mathbf r_x \times \mathbf r_y = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 1 & 0 & \dfrac{\partial f}{\partial x} \\ 0 & 1 & \dfrac{\partial f}{\partial y} \end{vmatrix} = -\frac{\partial f}{\partial x}\,\mathbf i - \frac{\partial f}{\partial y}\,\mathbf j + \mathbf k$$
> where $\partial f/\partial x$ and $\partial f/\partial y$ are the slopes of the surface in the $x$- and $y$-directions.

Notice the $\mathbf k$-component is $1$: this normal always points *upward*. Its length is

> **Equation (8).**
> $$|\mathbf r_x \times \mathbf r_y| = \sqrt{\left(\frac{\partial f}{\partial x}\right)^2 + \left(\frac{\partial f}{\partial y}\right)^2 + 1} = \sqrt{1 + \left(\frac{\partial z}{\partial x}\right)^2 + \left(\frac{\partial z}{\partial y}\right)^2}$$

and Definition 6 becomes

> **Formula (9) — Area of a graph.**
> $$A(S) = \iint_D \sqrt{1 + \left(\frac{\partial z}{\partial x}\right)^2 + \left(\frac{\partial z}{\partial y}\right)^2}\;dA$$
> Here $S$ is the part of the graph $z = f(x, y)$ lying over the region $D$ of the $xy$-plane, $\partial z/\partial x$ and $\partial z/\partial y$ are the partial derivatives of $f$, and $dA$ is the area element $dx\,dy$ of $D$.

> **Note (compare with arc length).** Formula 9 is the two-dimensional sibling of the arc length formula of Section 8.1,
> $$L = \int_a^b \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx$$
> where $L$ is the length of the graph of $y = f(x)$ over $[a, b]$ and $dy/dx$ its slope. Each slope adds its square under the root; a flat graph (all slopes 0) gives back plain length or plain area.

Geometrically, $\sqrt{1 + f_x^2 + f_y^2} = 1/\cos\gamma$, where $\gamma$ is the angle between the upward normal and the $\mathbf k$ direction: a tilted patch has more area than its shadow on the $xy$-plane, by exactly the factor $1/\cos\gamma$. (This is the formula you met in Section 15.6, now derived as a special case.)

### Example 11 — Area of part of a paraboloid

Find the area of the part of the paraboloid $z = x^2 + y^2$ that lies under the plane $z = 9$.

*Solution.* **Find $D$.** The plane meets the paraboloid where $x^2 + y^2 = 9$, $z = 9$: a circle of radius 3. The part of the paraboloid under the plane is the part above the disk $D$ centred at the origin with radius 3 (Figure 15).

**Set up Formula 9.** With $z = x^2 + y^2$, $\partial z/\partial x = 2x$ and $\partial z/\partial y = 2y$, so
$$A = \iint_D \sqrt{1 + (2x)^2 + (2y)^2}\,dA = \iint_D \sqrt{1 + 4(x^2 + y^2)}\,dA$$

**Change to polar coordinates.** Both the integrand (a function of $x^2 + y^2 = r^2$) and the disk are polar-friendly. With $dA = r\,dr\,d\theta$, $0 \le r \le 3$, $0 \le \theta \le 2\pi$:
$$A = \int_0^{2\pi}\!\!\int_0^3 \sqrt{1 + 4r^2}\;r\,dr\,d\theta = \int_0^{2\pi} d\theta \int_0^3 r\sqrt{1 + 4r^2}\,dr$$
For the inner integral substitute $w = 1 + 4r^2$, $dw = 8r\,dr$, so $r\,dr = \tfrac18\,dw$ and $\int r\sqrt{1 + 4r^2}\,dr = \tfrac18\cdot\tfrac23(1 + 4r^2)^{3/2}$:
$$A = 2\pi\left(\tfrac18\right)\left(\tfrac23\right)\Big[(1 + 4r^2)^{3/2}\Big]_0^3 = \frac{\pi}{6}\left(37^{3/2} - 1\right) = \frac{\pi}{6}\left(37\sqrt{37} - 1\right)$$
Numerically this is about $117.3$. For scale, the disk $D$ has area $9\pi \approx 28.3$: the steep sides of the bowl quadruple the area of its shadow.

> **Figure 15 — The paraboloid under z = 9.** The bowl $z = x^2 + y^2$ cut off at height 9, sitting above the disk $D$ of radius 3 in the $xy$-plane.

```plot
{ "type": "3d", "title": "Figure 15 — z = x² + y², 0 ≤ z ≤ 9, over the disk D", "width": 460, "height": 380,
  "box": {"x": [-3, 3], "y": [-3, 3], "z": [0, 9]},
  "paramSurfaces": [{"x": "u*cos(v)", "y": "u*sin(v)", "z": "u*u", "u": [0, 3], "v": [0, 6.2832], "grid": 22},
                    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "0", "u": [0, 3], "v": [0, 6.2832], "grid": 8, "color": "#e0a060"}],
  "points3d": [{"at": [0, 3, 0], "label": "3"}, {"at": [0, 0, 9], "label": "9"}, {"at": [1.2, -1.2, 0], "label": "D"}] }
```

**The trap here** is forgetting the factor $r$ in $dA = r\,dr\,d\theta$. Without it the integral $\int_0^3\sqrt{1 + 4r^2}\,dr$ needs a trigonometric substitution and gives a wrong answer anyway.

---

## Consistency with the surface-of-revolution formula

Is Definition 6 consistent with the area of a surface of revolution from single-variable calculus (Formula 8.2.4)? Let's check.

Let $S$ be obtained by rotating $y = f(x)$, $a \le x \le b$, about the $x$-axis, where $f(x) \ge 0$ and $f'$ is continuous. By Equations 3 (Unit 1), $S$ has parametric equations
$$x = x \qquad y = f(x)\cos\theta \qquad z = f(x)\sin\theta \qquad a \le x \le b,\quad 0 \le \theta \le 2\pi$$
The tangent vectors are
$$\mathbf r_x = \mathbf i + f'(x)\cos\theta\,\mathbf j + f'(x)\sin\theta\,\mathbf k$$
$$\mathbf r_\theta = -f(x)\sin\theta\,\mathbf j + f(x)\cos\theta\,\mathbf k$$
so
$$\mathbf r_x \times \mathbf r_\theta = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 1 & f'(x)\cos\theta & f'(x)\sin\theta \\ 0 & -f(x)\sin\theta & f(x)\cos\theta \end{vmatrix}$$
$$= \big(f'(x)f(x)\cos^2\theta + f'(x)f(x)\sin^2\theta\big)\mathbf i - f(x)\cos\theta\,\mathbf j - f(x)\sin\theta\,\mathbf k = f(x)f'(x)\,\mathbf i - f(x)\cos\theta\,\mathbf j - f(x)\sin\theta\,\mathbf k$$
and
$$|\mathbf r_x \times \mathbf r_\theta| = \sqrt{[f(x)]^2[f'(x)]^2 + [f(x)]^2\cos^2\theta + [f(x)]^2\sin^2\theta} = \sqrt{[f(x)]^2\big(1 + [f'(x)]^2\big)} = f(x)\sqrt{1 + [f'(x)]^2}$$
using $f(x) \ge 0$ to take the square root of $[f(x)]^2$. Therefore
$$A = \iint_D |\mathbf r_x \times \mathbf r_\theta|\,dA = \int_0^{2\pi}\!\!\int_a^b f(x)\sqrt{1 + [f'(x)]^2}\,dx\,d\theta = 2\pi\int_a^b f(x)\sqrt{1 + [f'(x)]^2}\,dx$$
where $f(x)$ is the radius of the circle swept by the point at $x$, $\sqrt{1 + [f'(x)]^2}\,dx$ is the arc-length element of the curve, and $2\pi$ is the result of the trivial $\theta$-integration. That is exactly the formula used to *define* the area of a surface of revolution in Section 8.2. The general definition reproduces the special one, as it must.

The pattern "$2\pi \times$ radius $\times$ arc length" is the physical content: each little piece of the curve sweeps out a thin band whose area is circumference times width.

---

## Summary of the section

| Surface | Good parameters | $\vert\mathbf r_u \times \mathbf r_v\vert$ |
|---|---|---|
| Sphere $\rho = a$ | $\phi \in [0, \pi]$, $\theta \in [0, 2\pi]$ | $a^2\sin\phi$ |
| Cylinder $x^2 + y^2 = a^2$ | $\theta$, $z$ | $a$ |
| Graph $z = f(x, y)$ | $x$, $y$ | $\sqrt{1 + f_x^2 + f_y^2}$ |
| Cone $z = c\sqrt{x^2 + y^2}$ | $r$, $\theta$ | $r\sqrt{1 + c^2}$ |
| Revolution of $y = f(x)$ about $x$-axis | $x$, $\theta$ | $\vert f(x)\vert\sqrt{1 + f'(x)^2}$ |
| Plane $\mathbf r_0 + u\mathbf a + v\mathbf b$ | $u$, $v$ | $\vert\mathbf a \times \mathbf b\vert$ (constant) |

In the table $a$ is a radius, $c$ the slope of the cone, $f_x, f_y$ the partial derivatives of $f$, and $\mathbf a, \mathbf b$ the direction vectors of the plane. Section 16.7 will replace "area" by "integral of a function over the surface" using exactly the same area element $dS = |\mathbf r_u \times \mathbf r_v|\,dA$.

---

*End of Unit 2 of Section 16.6. Unit 3 gives the exercises (1–60).*
