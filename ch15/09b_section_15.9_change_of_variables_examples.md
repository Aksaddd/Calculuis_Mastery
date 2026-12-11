# Section 15.9 — Change of Variables: Evaluating Integrals, Triple Integrals

*Covers pp. 1017–1019 of the book (PDF pp. 1045–1047). This unit puts Theorem 9 to work: a given substitution that turns a curved region into a square, a substitution you choose yourself from the shape of the integrand, and the three-dimensional version of the theorem, used to derive the spherical-coordinates formula. Examples 2–4; Equations 10–13; Figure 8.*

---

## Using Theorem 9

Recall the result of Unit 1:

$$\iint_R f(x, y)\,dA = \iint_S f\big(x(u, v),\ y(u, v)\big)\left|\frac{\partial(x, y)}{\partial(u, v)}\right| du\,dv$$

where $R$ is the region in the $xy$-plane, $S$ the region in the $uv$-plane that $T$ maps onto $R$, and $\partial(x,y)/\partial(u,v)$ the Jacobian of $T$. Every computation below has the same three steps: compute the Jacobian, find $S$, integrate over $S$.

### Example 2 — A given substitution that straightens a parabolic region

Use the change of variables $x = u^2 - v^2$, $y = 2uv$ to evaluate $\displaystyle\iint_R y\,dA$, where $R$ is the region bounded by the $x$-axis and the parabolas $y^2 = 4 - 4x$ and $y^2 = 4 + 4x$, $y \ge 0$.

*Solution.* The region $R$ is the one drawn in Figure 2 of Unit 1. (Check: $y^2 = 4 - 4x$ is the same curve as $x = 1 - y^2/4$, Equation 4, and $y^2 = 4 + 4x$ is $x = y^2/4 - 1$, Equation 5.) In Example 1 we found that $T(S) = R$ where $S$ is the unit square $[0, 1] \times [0, 1]$. That is the whole reason for the substitution: integrating over $R$ directly needs a square-root boundary, while $S$ is a square with constant limits.

**Jacobian.**

$$\frac{\partial(x, y)}{\partial(u, v)} = \begin{vmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[8pt] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v} \end{vmatrix} = \begin{vmatrix} 2u & -2v \\ 2v & 2u \end{vmatrix} = 4u^2 + 4v^2 > 0$$

It is positive on $S$ (except at the corner $(0,0)$), so the absolute value changes nothing.

**Integral.** By Theorem 9, replacing $y$ by $2uv$ and $dA$ by $(4u^2 + 4v^2)\,du\,dv$:

$$\iint_R y\,dA = \iint_S 2uv\left|\frac{\partial(x, y)}{\partial(u, v)}\right| dA = \int_0^1\!\!\int_0^1 (2uv)\,4(u^2 + v^2)\,du\,dv$$

$$= 8\int_0^1\!\!\int_0^1 (u^3 v + u v^3)\,du\,dv = 8\int_0^1 \Big[\tfrac14 u^4 v + \tfrac12 u^2 v^3\Big]_{u=0}^{u=1} dv$$

$$= \int_0^1 (2v + 4v^3)\,dv = \Big[v^2 + v^4\Big]_0^1 = 2$$

Sanity check you can run yourself: $R$ is symmetric about the $y$-axis and has area $\iint_S (4u^2+4v^2)\,du\,dv = 8/3$, so the answer says the average height $\bar y$ of $R$ is $2 / (8/3) = 3/4$, comfortably between $0$ and the top point $y = 2$. Integrals like $\iint_R y\,dA$ are exactly the moments $M_x$ of Section 15.5, so this method also finds centroids of awkward regions.

> **Note.** Example 2 was not hard because the substitution was handed to you. When it is not, the first job is to *invent* one, and there are two places to look:
> - **The integrand.** If $f(x, y)$ is hard to integrate, its form may suggest new variables (combinations such as $x + y$ and $x - y$ that appear inside it).
> - **The region.** If $R$ is awkward, choose the transformation so that the corresponding region $S$ in the $uv$-plane has a simple description, ideally a rectangle. The boundary curves of $R$ are the best clue: if they are $\text{(expression)} = \text{const}$, make the expression a new variable.

In the best case both clues point to the same substitution, as in the next example.

### Example 3 — Choosing the substitution from the integrand

Evaluate $\displaystyle\iint_R e^{(x+y)/(x-y)}\,dA$, where $R$ is the trapezoidal region with vertices $(1, 0)$, $(2, 0)$, $(0, -2)$ and $(0, -1)$.

*Solution.* There is no good way to integrate $e^{(x+y)/(x-y)}$ in $x$ or in $y$ directly. Its form suggests naming the numerator and denominator:

> **Equations 10.**
> $$u = x + y \qquad v = x - y$$

These formulas define a transformation $T^{-1}$ *from the $xy$-plane to the $uv$-plane*. Theorem 9 is about the transformation $T$ in the other direction (from $uv$ to $xy$), so solve Equations 10 for $x$ and $y$: adding gives $2x = u + v$, subtracting gives $2y = u - v$.

> **Equations 11.**
> $$x = \tfrac12(u + v) \qquad y = \tfrac12(u - v)$$

**Jacobian of $T$.**

$$\frac{\partial(x, y)}{\partial(u, v)} = \begin{vmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[8pt] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v} \end{vmatrix} = \begin{vmatrix} \tfrac12 & \tfrac12 \\[2pt] \tfrac12 & -\tfrac12 \end{vmatrix} = -\tfrac14 - \tfrac14 = -\tfrac12$$

Negative: this $T$ reverses orientation (it is a reflection combined with a rotation and a scaling). Theorem 9 uses $|-\tfrac12| = \tfrac12$.

**Finding $S$.** The four sides of $R$ lie on the lines

$$y = 0 \qquad x - y = 2 \qquad x = 0 \qquad x - y = 1$$

Translate each one with Equations 10 or 11:

- $y = 0$ means $\tfrac12(u - v) = 0$, that is, $u = v$;
- $x - y = 2$ is simply $v = 2$;
- $x = 0$ means $\tfrac12(u + v) = 0$, that is, $u = -v$;
- $x - y = 1$ is $v = 1$.

So $S$ is the trapezoid with vertices $(1, 1)$, $(2, 2)$, $(-2, 2)$ and $(-1, 1)$:

$$S = \{(u, v) \mid 1 \le v \le 2,\ -v \le u \le v\}$$

(You can double-check corners: $(x, y) = (1, 0)$ gives $(u, v) = (1, 1)$; $(2, 0)$ gives $(2, 2)$; $(0, -2)$ gives $(-2, 2)$; $(0, -1)$ gives $(-1, 1)$.)

> **Figure 8 — The trapezoids R and S.** Top: the $uv$-plane with the trapezoid $S$ shaded between the horizontal lines $v = 1$ and $v = 2$ and the slanted lines $u = -v$ (left) and $u = v$ (right); vertices $(-1, 1)$, $(1, 1)$, $(2, 2)$, $(-2, 2)$. Arrows $T$ (down) and $T^{-1}$ (up). Bottom: the $xy$-plane with the trapezoid $R$ shaded in the fourth quadrant between the parallel lines $x - y = 1$ and $x - y = 2$, cut off by the axes; vertices $(1, 0)$, $(2, 0)$, $(0, -2)$, $(0, -1)$.

```plot
{ "title": "Figure 8 (top) — the trapezoid S in the uv-plane", "width": 380, "height": 240, "xRange": [-2.8, 2.8], "yRange": [0, 2.6],
  "xLabel": "u", "yLabel": "v",
  "fills": [{"polygon": [[1,1],[2,2],[-2,2],[-1,1]], "color": "#e08a3c"}],
  "curves": [{"fn": "x", "domain": [0, 2.4], "color": "#888", "width": 1, "label": "u = v"},
             {"fn": "-x", "domain": [-2.4, 0], "color": "#888", "width": 1, "label": "u = −v"}],
  "points": [{"x": -1, "y": 1, "label": "(−1, 1)"}, {"x": 1, "y": 1, "label": "(1, 1)"}, {"x": 2, "y": 2, "label": "(2, 2)"}, {"x": -2, "y": 2, "label": "(−2, 2)"}],
  "annotations": [{"x": 0, "y": 1.5, "text": "S"}, {"x": 0, "y": 2.15, "text": "v = 2"}, {"x": 0, "y": 0.85, "text": "v = 1"}] }
```

```plot
{ "title": "Figure 8 (bottom) — the trapezoid R in the xy-plane", "width": 340, "height": 300, "xRange": [-1, 3], "yRange": [-2.6, 1],
  "fills": [{"polygon": [[1,0],[2,0],[0,-2],[0,-1]], "color": "#5b8fd1"}],
  "curves": [{"fn": "x - 1", "domain": [-0.5, 2.5], "color": "#888", "width": 1, "label": "x − y = 1"},
             {"fn": "x - 2", "domain": [-0.5, 2.8], "color": "#888", "width": 1, "label": "x − y = 2"}],
  "points": [{"x": 1, "y": 0, "label": "1"}, {"x": 2, "y": 0, "label": "2"}, {"x": 0, "y": -1, "label": "−1"}, {"x": 0, "y": -2, "label": "−2"}],
  "annotations": [{"x": 0.75, "y": -0.75, "text": "R"}] }
```

**Integral.** In the new variables the integrand is $e^{u/v}$, so Theorem 9 gives

$$\iint_R e^{(x+y)/(x-y)}\,dA = \iint_S e^{u/v}\left|\frac{\partial(x, y)}{\partial(u, v)}\right| du\,dv = \int_1^2\!\!\int_{-v}^{v} e^{u/v}\left(\tfrac12\right) du\,dv$$

Integrate in $u$ first, treating $v$ as a constant: an antiderivative of $e^{u/v}$ with respect to $u$ is $v\,e^{u/v}$. Hence

$$= \tfrac12\int_1^2 \Big[v\,e^{u/v}\Big]_{u=-v}^{u=v} dv = \tfrac12\int_1^2 (e - e^{-1})\,v\,dv = \tfrac12(e - e^{-1})\Big[\tfrac{v^2}{2}\Big]_1^2 = \tfrac34(e - e^{-1})$$

Why integrate in $u$ first? Because in that order $v$ is constant and $e^{u/v}$ is an elementary exponential in $u$. In the other order you would face $\int e^{u/v}\,dv$, which has no elementary antiderivative. When you choose a substitution, choose the integration order with it.

---

## Triple integrals

The same reasoning works one dimension up. Let $T$ map a region $S$ in $uvw$-space onto a region $R$ in $xyz$-space via

$$x = g(u, v, w) \qquad y = h(u, v, w) \qquad z = k(u, v, w)$$

with $u, v, w$ the new variables, $x, y, z$ the old ones, and $g, h, k$ the components of $T$.

> **Definition 12 — Jacobian of a three-variable transformation.** The Jacobian of $T$ is the $3 \times 3$ determinant
> $$\frac{\partial(x, y, z)}{\partial(u, v, w)} = \begin{vmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} & \dfrac{\partial x}{\partial w} \\[8pt] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v} & \dfrac{\partial y}{\partial w} \\[8pt] \dfrac{\partial z}{\partial u} & \dfrac{\partial z}{\partial v} & \dfrac{\partial z}{\partial w} \end{vmatrix}$$

Same pattern as before: one row per old variable, one column per new variable. Geometrically, a tiny box $\Delta u \times \Delta v \times \Delta w$ is mapped approximately to the parallelepiped spanned by $\Delta u\,\mathbf{r}_u$, $\Delta v\,\mathbf{r}_v$, $\Delta w\,\mathbf{r}_w$, whose volume is the absolute value of the scalar triple product (Section 12.4), and that triple product is exactly this determinant times $\Delta u\,\Delta v\,\Delta w$. So $|\partial(x,y,z)/\partial(u,v,w)|$ is the local *volume* magnification factor.

Under hypotheses like those of Theorem 9 ($T$ is $C^1$, one-to-one except perhaps on the boundary, nonzero Jacobian, $f$ continuous):

> **Formula 13 — Change of Variables in a Triple Integral.**
> $$\iiint_R f(x, y, z)\,dV = \iiint_S f\big(x(u, v, w),\ y(u, v, w),\ z(u, v, w)\big)\left|\frac{\partial(x, y, z)}{\partial(u, v, w)}\right| du\,dv\,dw$$

Here $R$ is the given solid in $xyz$-space, $S$ the corresponding solid in $uvw$-space, $f$ the integrand, and the absolute Jacobian replaces $dV$ by $|\partial(x,y,z)/\partial(u,v,w)|\,du\,dv\,dw$.

### Example 4 — Deriving the spherical-coordinates formula

Use Formula 13 to derive the formula for triple integration in spherical coordinates.

*Solution.* Here the change of variables is

$$x = \rho\sin\phi\cos\theta \qquad y = \rho\sin\phi\sin\theta \qquad z = \rho\cos\phi$$

with $\rho$ the distance from the origin, $\theta$ the same angle as in cylindrical coordinates, and $\phi$ the angle down from the positive $z$-axis ($0 \le \phi \le \pi$). Take the new variables in the order $(\rho, \theta, \phi)$. The Jacobian is

$$\frac{\partial(x, y, z)}{\partial(\rho, \theta, \phi)} = \begin{vmatrix} \sin\phi\cos\theta & -\rho\sin\phi\sin\theta & \rho\cos\phi\cos\theta \\ \sin\phi\sin\theta & \rho\sin\phi\cos\theta & \rho\cos\phi\sin\theta \\ \cos\phi & 0 & -\rho\sin\phi \end{vmatrix}$$

Expand along the bottom row (it contains a zero, which saves one minor). The signs of the cofactors in row 3 are $+, -, +$:

$$= \cos\phi\begin{vmatrix} -\rho\sin\phi\sin\theta & \rho\cos\phi\cos\theta \\ \rho\sin\phi\cos\theta & \rho\cos\phi\sin\theta \end{vmatrix} - 0 + (-\rho\sin\phi)\begin{vmatrix} \sin\phi\cos\theta & -\rho\sin\phi\sin\theta \\ \sin\phi\sin\theta & \rho\sin\phi\cos\theta \end{vmatrix}$$

The first minor:
$$(-\rho\sin\phi\sin\theta)(\rho\cos\phi\sin\theta) - (\rho\cos\phi\cos\theta)(\rho\sin\phi\cos\theta) = -\rho^2\sin\phi\cos\phi\sin^2\theta - \rho^2\sin\phi\cos\phi\cos^2\theta = -\rho^2\sin\phi\cos\phi$$

The second minor:
$$(\sin\phi\cos\theta)(\rho\sin\phi\cos\theta) - (-\rho\sin\phi\sin\theta)(\sin\phi\sin\theta) = \rho\sin^2\phi\cos^2\theta + \rho\sin^2\phi\sin^2\theta = \rho\sin^2\phi$$

Putting them together:

$$\frac{\partial(x, y, z)}{\partial(\rho, \theta, \phi)} = \cos\phi\,(-\rho^2\sin\phi\cos\phi) - \rho\sin\phi\,(\rho\sin^2\phi) = -\rho^2\sin\phi\cos^2\phi - \rho^2\sin^3\phi = -\rho^2\sin\phi$$

using $\cos^2\phi + \sin^2\phi = 1$. Since $0 \le \phi \le \pi$, $\sin\phi \ge 0$, so

$$\left|\frac{\partial(x, y, z)}{\partial(\rho, \theta, \phi)}\right| = \big|-\rho^2\sin\phi\big| = \rho^2\sin\phi$$

and Formula 13 gives

$$\iiint_R f(x, y, z)\,dV = \iiint_S f(\rho\sin\phi\cos\theta,\ \rho\sin\phi\sin\theta,\ \rho\cos\phi)\,\rho^2\sin\phi\,d\rho\,d\theta\,d\phi$$

which is equivalent to Formula 15.8.3.

Two lessons. First, the negative sign is purely an artifact of listing the variables as $(\rho, \theta, \phi)$; listing them as $(\rho, \phi, \theta)$ swaps two columns and gives $+\rho^2\sin\phi$. The absolute value in Formula 13 makes the order irrelevant, which is one more reason never to drop it. Second, this is the honest derivation of the $\rho^2\sin\phi$ that Section 15.8 obtained from a picture of a spherical wedge; the cylindrical factor $r$ of Section 15.7 comes out the same way (try it: the Jacobian of $x = r\cos\theta$, $y = r\sin\theta$, $z = z$ is $r$).

### Where this goes next

- **Linear substitutions** ($x = au + bv$, $y = cu + dv$) have constant Jacobian $ad - bc$: they scale every area by the same factor $|ad - bc|$. This is the determinant's geometric meaning from linear algebra, and it is why parallelograms (Exercises 12 and 19) and ellipses (Exercises 13, 17, 22) are handled with linear changes of variables.
- **Probability.** The change-of-variables formula is the engine behind transforming joint densities: if $(X, Y) = T(U, V)$, then $f_{X,Y}(x, y) = f_{U,V}(u, v)\,\big|\partial(u, v)/\partial(x, y)\big|$. Exercise 24 is the deterministic shadow of the fact that the density of a sum $X + Y$ is found by the substitution $u = x + y$.
- **Chapter 16.** The vectors $\mathbf{r}_u$ and $\mathbf{r}_v$ and the length $|\mathbf{r}_u \times \mathbf{r}_v|$ return in Section 16.6 to measure the area of parametric surfaces, where the "image" is a curved surface in space instead of a flat region.

---

*End of Unit 2 of Section 15.9. Unit 3 is the exercise set (Exercises 1–24).*
