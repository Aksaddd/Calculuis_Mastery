# Section 14.3 — Higher Derivatives, PDEs and Cobb-Douglas

*Covers pp. 884–888 of the book (PDF pp. 912–916). This unit takes partial derivatives of partial derivatives, states Clairaut's Theorem on mixed partials, meets the two classic partial differential equations (Laplace and wave), and derives the Cobb-Douglas production function from economic assumptions. Examples 6–9.*

---

## Higher derivatives

If $f$ is a function of two variables, then $f_x$ and $f_y$ are again functions of two variables, so each has two partial derivatives of its own: $(f_x)_x$, $(f_x)_y$, $(f_y)_x$, $(f_y)_y$. These four are the **second partial derivatives** of $f$. If $z = f(x, y)$, the notations are:

> **Second partial derivatives.**
> $$(f_x)_x = f_{xx} = f_{11} = \frac{\partial}{\partial x}\left(\frac{\partial f}{\partial x}\right) = \frac{\partial^2 f}{\partial x^2} = \frac{\partial^2 z}{\partial x^2}$$
> $$(f_x)_y = f_{xy} = f_{12} = \frac{\partial}{\partial y}\left(\frac{\partial f}{\partial x}\right) = \frac{\partial^2 f}{\partial y\, \partial x} = \frac{\partial^2 z}{\partial y\, \partial x}$$
> $$(f_y)_x = f_{yx} = f_{21} = \frac{\partial}{\partial x}\left(\frac{\partial f}{\partial y}\right) = \frac{\partial^2 f}{\partial x\, \partial y} = \frac{\partial^2 z}{\partial x\, \partial y}$$
> $$(f_y)_y = f_{yy} = f_{22} = \frac{\partial}{\partial y}\left(\frac{\partial f}{\partial y}\right) = \frac{\partial^2 f}{\partial y^2} = \frac{\partial^2 z}{\partial y^2}$$

**Read the order carefully; the two notations run in opposite directions.** In subscript notation you read left to right: $f_{xy}$ means "first $x$, then $y$". In Leibniz notation you read right to left, like function composition: $\frac{\partial^2 f}{\partial y\,\partial x}$ means "apply $\partial/\partial x$ first, then $\partial/\partial y$". So $f_{xy} = \frac{\partial^2 f}{\partial y\,\partial x}$, while $f_{yx}$ reverses the order.

The second partials have concrete meanings: $f_{xx}$ is the concavity of the trace $C_1$ (how the $x$-slope changes as you move in $x$), and $f_{xy}$ measures how the $x$-slope changes as you step in the $y$-direction, i.e. a twist of the surface. In finance, an option's *gamma* is a pure second partial ($\partial^2 V/\partial S^2$) and its *vanna* is a mixed one ($\partial^2 V/\partial S\,\partial\sigma$).

### Example 6 — All four second partials

Find the second partial derivatives of
$$f(x, y) = x^3 + x^2 y^3 - 2y^2.$$

*Solution.* Example 1 (Unit 1) gave
$$f_x(x, y) = 3x^2 + 2xy^3, \qquad f_y(x, y) = 3x^2 y^2 - 4y.$$
Differentiate each of these with respect to each variable:
$$f_{xx} = \frac{\partial}{\partial x}(3x^2 + 2xy^3) = 6x + 2y^3, \qquad f_{xy} = \frac{\partial}{\partial y}(3x^2 + 2xy^3) = 6xy^2,$$
$$f_{yx} = \frac{\partial}{\partial x}(3x^2 y^2 - 4y) = 6xy^2, \qquad f_{yy} = \frac{\partial}{\partial y}(3x^2 y^2 - 4y) = 6x^2 y - 4.$$
In $f_{xy}$, the $3x^2$ is constant in $y$ and drops out, while $2xy^3$ gives $6xy^2$. In $f_{yx}$, the $-4y$ is constant in $x$ and drops out, while $3x^2y^2$ gives $6xy^2$. The two mixed partials agree.

> **Figure 7 — $f(x, y) = x^3 + x^2 y^3 - 2y^2$ and its first- and second-order partial derivatives, for $-2 \le x \le 2$, $-2 \le y \le 2$.** Six computer-drawn surfaces in matching boxes ($y$ along the front edge, $x$ running back). Top: $f$ (vertical range about $-40$ to $20$). Middle row: $f_x$ and $f_y$ (roughly $-20$ to $40$). Bottom row: $f_{xx}$ (about $-20$ to $20$), $f_{xy} = f_{yx}$ (a single surface, about $-40$ to $40$), and $f_{yy}$ (about $-40$ to $40$). Stewart's margin note: the pictures agree with the slope interpretation. For instance, starting at $(0, -2)$ and moving in the positive $x$-direction, the graph of $f$ goes down, and correspondingly $f_x$ is negative there. Compare the graphs of $f_{yx}$ and $f_{yy}$ with the graph of $f_y$ to see the same relationships one level up.

```plot
{ "type": "3d", "title": "Figure 7 — f(x, y) = x³ + x²y³ − 2y²", "width": 420, "height": 340,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-50, 35]},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "x^3 + x*x*y^3 - 2*y*y", "x": [-2, 2], "y": [-2, 2], "grid": 22, "color": "#5b8fd1"}] }
```

```plot
{ "type": "3d", "title": "Figure 7 — fₓ = 3x² + 2xy³", "width": 380, "height": 320,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-22, 46]},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "3*x*x + 2*x*y^3", "x": [-2, 2], "y": [-2, 2], "grid": 22, "color": "#9b6fd1"}] }
```

```plot
{ "type": "3d", "title": "Figure 7 — f_y = 3x²y² − 4y", "width": 380, "height": 320,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-10, 58]},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "3*x*x*y*y - 4*y", "x": [-2, 2], "y": [-2, 2], "grid": 22, "color": "#d17a5b"}] }
```

```plot
{ "type": "3d", "title": "Figure 7 — fₓₓ = 6x + 2y³", "width": 380, "height": 320,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-30, 30]},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "6*x + 2*y^3", "x": [-2, 2], "y": [-2, 2], "grid": 22, "color": "#5bb08f"}] }
```

```plot
{ "type": "3d", "title": "Figure 7 — fₓᵧ = fᵧₓ = 6xy²", "width": 380, "height": 320,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-50, 50]},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "6*x*y*y", "x": [-2, 2], "y": [-2, 2], "grid": 22, "color": "#c9a23a"}] }
```

```plot
{ "type": "3d", "title": "Figure 7 — fᵧᵧ = 6x²y − 4", "width": 380, "height": 320,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-54, 46]},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "6*x*x*y - 4", "x": [-2, 2], "y": [-2, 2], "grid": 22, "color": "#d15b8f"}] }
```

## Clairaut's Theorem

That $f_{xy} = f_{yx}$ in Example 6 is no accident: the mixed partials agree for nearly every function you will meet in practice. The French mathematician Alexis Clairaut (1713–1765) found conditions that guarantee it; the proof is in Appendix F.

> **Clairaut's Theorem.** Suppose $f$ is defined on a disk $D$ that contains the point $(a, b)$. If the functions $f_{xy}$ and $f_{yx}$ are both continuous on $D$, then
> $$f_{xy}(a, b) = f_{yx}(a, b).$$

Here $D$ is an open disk (a neighbourhood) around $(a, b)$, and the hypothesis is about *continuity of the mixed partials* near the point, not just their existence. Drop it and the conclusion can fail: Exercise 95 builds a function with $f_{xy}(0, 0) = -1$ but $f_{yx}(0, 0) = 1$.

Why you care: Clairaut lets you differentiate in whichever order is easier (see Example 7 and Exercise 67), and it is the reason the **Hessian matrix** $\begin{pmatrix} f_{xx} & f_{xy} \\ f_{yx} & f_{yy} \end{pmatrix}$ used in Section 14.7 (and in optimization and statistics) is symmetric.

> **Note — Alexis Clairaut.** A child prodigy: he read l'Hospital's calculus text at ten, presented a geometry paper to the French Academy of Sciences at thirteen, and at eighteen published *Recherches sur les courbes à double courbure*, the first systematic treatise on three-dimensional analytic geometry, including the calculus of space curves.

Partial derivatives of order 3 and higher are defined the same way. For instance,
$$f_{xyy} = (f_{xy})_y = \frac{\partial}{\partial y}\left(\frac{\partial^2 f}{\partial y\, \partial x}\right) = \frac{\partial^3 f}{\partial y^2\, \partial x},$$
and Clairaut's Theorem applied repeatedly shows $f_{xyy} = f_{yxy} = f_{yyx}$ whenever these third-order partials are continuous (this is Exercise 91). In general, for smooth functions only *how many times* you differentiate in each variable matters, not the order.

### Example 7 — A fourth-order partial derivative

Calculate $f_{xxyz}$ if $f(x, y, z) = \sin(3x + yz)$.

*Solution.* Work left to right through the subscripts, one variable at a time, treating the others as constants:
$$f_x = 3\cos(3x + yz) \qquad (\text{inner derivative in } x \text{ is } 3)$$
$$f_{xx} = -9\sin(3x + yz)$$
$$f_{xxy} = -9z\cos(3x + yz) \qquad (\text{inner derivative in } y \text{ is } z)$$
For the last step, $-9z\cos(3x + yz)$ is a product of two factors that both contain $z$, so use the Product Rule; the inner derivative in $z$ is $y$:
$$f_{xxyz} = -9\cos(3x + yz) + 9yz\sin(3x + yz).$$

## Partial differential equations

Physical laws are often statements about partial derivatives; such equations are **partial differential equations** (PDEs). The most famous is **Laplace's equation**, named after Pierre Laplace (1749–1827):

> **Laplace's equation.** $$\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0$$

Here $u(x, y)$ is the unknown function (a temperature, a potential) of the position $(x, y)$. Its solutions are called **harmonic functions**; they describe steady-state heat conduction, ideal fluid flow and electric potential. The intuition: $u_{xx} + u_{yy}$ measures how much $u$ at a point differs from the average of its neighbours, so a harmonic function equals its local average everywhere (no hot or cold spots in the interior of a region at equilibrium).

### Example 8 — A harmonic function

Show that the function $u(x, y) = e^x \sin y$ is a solution of Laplace's equation.

*Solution.* Compute the first and then the pure second partials:
$$u_x = e^x \sin y, \qquad u_y = e^x \cos y,$$
$$u_{xx} = e^x \sin y, \qquad u_{yy} = -e^x \sin y.$$
Therefore
$$u_{xx} + u_{yy} = e^x \sin y - e^x \sin y = 0,$$
so $u$ satisfies Laplace's equation. The exponential curves up in $x$ exactly as much as the sine curves down in $y$.

The **wave equation** describes a travelling waveform: an ocean wave, a sound wave, a light wave, or a wave on a vibrating string.

> **The wave equation.** $$\frac{\partial^2 u}{\partial t^2} = a^2 \frac{\partial^2 u}{\partial x^2}$$

For a violin string, $u(x, t)$ is the displacement of the string at time $t$ at a distance $x$ from one end (Figure 8), and the constant $a$ (the wave speed) depends on the density of the string and on its tension. Read the equation as Newton's second law: the acceleration of a bit of string, $u_{tt}$, is proportional to its curvature, $u_{xx}$, which is what the tension acts on.

> **Figure 8 — A vibrating string.** A string fixed at both ends, drawn at one instant as a smooth arch above its rest position. A point at distance $x$ along the string (measured from the left end) is displaced vertically by $u(x, t)$, shown as a short vertical segment from the axis up to the string.

```plot
{ "title": "Figure 8 — displacement u(x, t) of a vibrating string at one instant", "width": 460, "height": 220,
  "xRange": [-0.5, 10.5], "yRange": [-0.6, 2], "xLabel": "x", "yLabel": "u",
  "curves": [{"fn": "1.4*sin(PI*x/10)", "domain": [0, 10], "color": "#1f6fb2", "width": 2}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#888", "dash": "4 4"}],
  "arrows": [{"from": [3.2, 0], "to": [3.2, 1.21], "color": "#b04a2f", "label": "u(x, t)"}],
  "points": [{"x": 0, "y": 0}, {"x": 10, "y": 0}, {"x": 3.2, "y": 0, "style": "open", "label": "x"}] }
```

### Example 9 — A travelling wave

Verify that the function $u(x, t) = \sin(x - at)$ satisfies the wave equation.

*Solution.* Differentiate twice in each variable (Chain Rule; the inner derivative is $1$ in $x$ and $-a$ in $t$):
$$u_x = \cos(x - at), \qquad u_{xx} = -\sin(x - at),$$
$$u_t = -a\cos(x - at), \qquad u_{tt} = -a^2 \sin(x - at) = a^2 u_{xx}.$$
So $u$ satisfies the wave equation. Interpretation: $\sin(x - at)$ is the sine curve shifted right by $at$, a fixed shape moving to the right at speed $a$. Exercise 75 shows the general version: $f(x + at) + g(x - at)$ solves the wave equation for any twice-differentiable $f$ and $g$.

## The Cobb-Douglas production function

Section 14.1 (Example 3) introduced Cobb and Douglas's model of total production $P$ of an economy as a function of labour $L$ and capital investment $K$. Partial derivatives show *why* their model has the form it does.

With $P = P(L, K)$, the partial derivative $\partial P/\partial L$ is the rate at which production changes with labour, capital held fixed; economists call it the **marginal productivity of labor**. Likewise $\partial P/\partial K$ is the **marginal productivity of capital**. Cobb and Douglas assumed:

1. **(i)** If either labor or capital vanishes, production vanishes too.
2. **(ii)** The marginal productivity of labor is proportional to production per unit of labor.
3. **(iii)** The marginal productivity of capital is proportional to production per unit of capital.

Production per unit of labor is $P/L$, so (ii) says
$$\frac{\partial P}{\partial L} = \alpha \frac{P}{L}$$
for some constant $\alpha$ (the proportionality constant). Hold capital fixed at $K = K_0$; then $P$ depends on $L$ alone and this PDE becomes an ordinary differential equation:

> **Equation 5.** $$\frac{dP}{dL} = \alpha \frac{P}{L}$$

It is separable (Section 9.3; Exercise 79 asks you to carry it out): $\frac{dP}{P} = \alpha\frac{dL}{L}$ integrates to $\ln P = \alpha \ln L + \text{const}$, so

> **Equation 6.** $$P(L, K_0) = C_1(K_0)\, L^{\alpha}$$

The "constant" of integration is written $C_1(K_0)$ because it may depend on the value $K_0$ at which capital was frozen. In the same way assumption (iii), $\dfrac{\partial P}{\partial K} = \beta \dfrac{P}{K}$ with constant $\beta$, gives, for fixed labor $L = L_0$,

> **Equation 7.** $$P(L_0, K) = C_2(L_0)\, K^{\beta}$$

Equation 6 says $P$ is $L^\alpha$ times something depending only on $K$; Equation 7 says $P$ is $K^\beta$ times something depending only on $L$. The only way both can hold is

> **Equation 8.** $$P(L, K) = b L^{\alpha} K^{\beta}$$

where $b$ is a constant independent of both $L$ and $K$. Assumption (i) forces $\alpha > 0$ and $\beta > 0$ (so that $P \to 0$ when $L \to 0$ or $K \to 0$).

Finally, scale both inputs by a factor $m$:
$$P(mL, mK) = b(mL)^{\alpha}(mK)^{\beta} = m^{\alpha + \beta}\, b L^{\alpha} K^{\beta} = m^{\alpha + \beta} P(L, K).$$
If $\alpha + \beta = 1$, then $P(mL, mK) = mP(L, K)$: doubling all inputs exactly doubles output (**constant returns to scale**). That is the assumption Cobb and Douglas made, giving
$$P(L, K) = b L^{\alpha} K^{1 - \alpha},$$
the Cobb-Douglas production function of Section 14.1. With $\alpha + \beta > 1$ you would have increasing returns to scale, and with $\alpha + \beta < 1$ decreasing returns; Exercise 78 shows that $L P_L + K P_K = (\alpha + \beta) P$ in general (Euler's theorem for homogeneous functions).

---

*End of Unit 2 of Section 14.3. Unit 3 gives the exercises.*
