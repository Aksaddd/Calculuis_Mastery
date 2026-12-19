# Chapter 14 — Problems Plus

*Covers pp. 948–949 of the book (PDF pp. 976–977). The eight Problems Plus that close Chapter 14, each stated in full (in condensed wording, with all of the mathematics kept) and followed by a short strategy note. There are no full solutions here: these problems are meant to be worked out, and the notes only point you to the first good move. Problems 1–8.*

---

## How to use this unit

Problems Plus are not drill. Each one hides a Chapter 14 tool (gradients, tangent planes, the Second Derivatives Test, Lagrange multipliers, continuity in several variables) inside an unfamiliar setting. The hard part is spotting which tool applies. So for each problem below, before reading the strategy note, write down in one line *what* you would optimize, differentiate or bound, and *subject to what*. Then compare with the note.

The problems roughly pair up with the sections:

| Problem | Main idea | Section |
|---|---|---|
| 1 | Extrema of a polynomial in two variables on a closed region | 14.7 |
| 2 | The gradient as the direction of steepest increase; a path ODE | 14.6, 9.x |
| 3 | Optimization of an area in two variables | 14.7 |
| 4 | Continuity at the origin in $\mathbb{R}^3$ | 14.2 |
| 5 | Tangent planes to a family of surfaces | 14.4 |
| 6 | Newton's method for systems, via tangent planes | 14.4, 4.8 |
| 7 | Constrained optimization (geometry of containment) | 14.8 |
| 8 | Distance from the origin to tangent planes | 14.6, 14.8 |

---

## Problem 1

**1.** An $L \times W$ rectangle (length $L$, width $W$) is cut into four smaller rectangles by two lines, one parallel to each pair of sides. Find the maximum and minimum values of the sum of the squares of the four smaller areas.

*Strategy.* Let the cut parallel to the width sit at distance $x$ from one end ($0 \le x \le L$) and the other cut at distance $y$ from one side ($0 \le y \le W$). The four areas are $xy$, $(L - x)y$, $x(W - y)$ and $(L - x)(W - y)$, where $x$ and $y$ are the two cut positions. Notice that the sum of their squares factors:
$$S(x, y) = \big[x^2 + (L - x)^2\big]\big[y^2 + (W - y)^2\big]$$
where $S$ is the sum of squares of the areas. Each bracket is a one-variable function minimized at the midpoint and maximized at the endpoints, and both brackets are positive, so you can optimize them separately. Also check the closed-and-bounded procedure of Section 14.7 directly and see that the answers agree. Think about whether you allow the degenerate cuts $x = 0$ or $x = L$: the maximum depends on it.

---

## Problem 2

**2.** When a shark detects blood in the water it swims in the direction in which the blood concentration increases fastest. Marine biologists model the concentration (in parts per million) at a point $P(x, y)$ on the water's surface by
$$C(x, y) = e^{-(x^2 + 2y^2)/10^4}$$
where $x$ and $y$ are in meters and the blood source is at the origin.

(a) Identify the level curves of $C$ and sketch several of them, together with a path the shark would follow to the source.

(b) Suppose the shark is at $(x_0, y_0)$ when it first detects the blood. Find an equation of its path by setting up and solving a differential equation.

*Strategy.* (a) $C = k$ exactly when $x^2 + 2y^2 = c$ for a positive constant $c$, so the level curves are ellipses centered at the source, flattened in the $y$-direction. (b) The shark moves along $\nabla C$, which is parallel to $\langle x, 2y\rangle$ (drop the common negative factor: it only flips the direction, and the shark heads *inward*). A path whose tangent is always parallel to $\langle x, 2y\rangle$ satisfies
$$\frac{dy}{dx} = \frac{2y}{x}$$
where $dy/dx$ is the slope of the path at $(x, y)$. That ODE is separable (Section 9.3); solve it and use the initial point $(x_0, y_0)$ to fix the constant. Check that your path crosses every ellipse at right angles, as Section 14.6 says gradient paths must.

> **Figure for Problem 2 (not in the book) — level curves and a gradient path.** Ellipses $x^2 + 2y^2 = c$ for $c = 1, 4, 9, 16$ (in units of $100^2$ m², so $x$ and $y$ are drawn in hundreds of meters), and in red one path that crosses each ellipse at right angles and runs into the origin: the solution of the ODE through the starting point $(4, 1.6)$.

```plot
{ "title": "Problem 2 — level curves of C and a shark's path", "width": 480, "height": 320,
  "xRange": [-5, 5], "yRange": [-3.2, 3.2], "xLabel": "x (100 m)", "yLabel": "y (100 m)",
  "curves": [
    {"param": {"x": "1*cos(t)", "y": "(1/sqrt(2))*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"param": {"x": "2*cos(t)", "y": "(2/sqrt(2))*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"param": {"x": "3*cos(t)", "y": "(3/sqrt(2))*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"param": {"x": "4*cos(t)", "y": "(4/sqrt(2))*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "label": "x² + 2y² = c"},
    {"param": {"x": "4 - t", "y": "0.1*(4 - t)^2"}, "t": [0, 4], "color": "#24603a", "width": 2.5, "arrow": true, "label": "path"}
  ],
  "points": [{"x": 4, "y": 1.6, "label": "(x₀, y₀)"}, {"x": 0, "y": 0, "label": "source"}] }
```

---

## Problem 3

**3.** A long strip of galvanized sheet metal of width $w$ is bent into a symmetric rain gutter with three straight sides; the figure shows a cross-section.

(a) Find the dimensions giving the largest possible flow, that is, the largest cross-sectional area.

(b) Would a semicircular cross-section be better?

> **Figure for Problem 3 — gutter cross-section.** A trapezoid open at the top (dashed line): a horizontal base of length $w - 2x$ and two slanted sides of length $x$, each making angle $\theta$ with the dashed horizontal through the top edges, flaring outward.

```plot
{ "title": "Problem 3 — cross-section of the gutter", "width": 460, "height": 240,
  "xRange": [-0.5, 5.5], "yRange": [-1.6, 0.6], "xStep": 1, "yStep": 0.5,
  "fills": [{"polygon": [[0, 0], [1, -1.2], [4, -1.2], [5, 0]], "color": "#5bc0de", "opacity": 0.35}],
  "curves": [{"data": [[0, 0], [1, -1.2], [4, -1.2], [5, 0]], "mode": "line", "color": "#c2185b", "width": 2.5}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#333", "dash": "5 4"}],
  "annotations": [
    {"x": 0.25, "y": -0.75, "text": "x"}, {"x": 4.75, "y": -0.75, "text": "x"},
    {"x": 2.5, "y": -1.45, "text": "w − 2x"},
    {"x": 0.85, "y": -0.2, "text": "θ"}, {"x": 4.15, "y": -0.2, "text": "θ"}
  ] }
```

*Strategy.* With side length $x$ and angle $\theta$ (between a side and the horizontal), the depth is $x\sin\theta$ and the top width is $(w - 2x) + 2x\cos\theta$, so the area of the trapezoid is
$$A(x, \theta) = (w - 2x)\,x\sin\theta + x^2\sin\theta\cos\theta$$
where $w$ is the strip width, $w - 2x$ the base, and $A$ the cross-sectional area. Set $A_x = 0$ and $A_\theta = 0$; divide out $\sin\theta$ and $x$ (both nonzero for a useful gutter) and the system becomes manageable. The answer is a famous shape: compare it with half of a regular hexagon. For (b), a semicircle of arc length $w$ has radius $w/\pi$; compare its area with your maximum.

---

## Problem 4

**4.** For which values of the number $r$ is the function
$$f(x, y, z) = \begin{cases} \dfrac{(x + y + z)^r}{x^2 + y^2 + z^2} & \text{if } (x, y, z) \ne (0, 0, 0) \\[2mm] 0 & \text{if } (x, y, z) = (0, 0, 0) \end{cases}$$
continuous on $\mathbb{R}^3$?

*Strategy.* Away from the origin $f$ is a quotient of continuous functions (assuming the power makes sense), so everything hinges on whether $f \to 0$ at the origin. Use spherical-type size estimates: with $\rho = \sqrt{x^2 + y^2 + z^2}$ (the distance to the origin), $|x + y + z| \le \sqrt{3}\,\rho$ by Cauchy–Schwarz, so $|f| \le 3^{r/2}\rho^{r-2}$. That settles large $r$ by the Squeeze Theorem. For small $r$, approach the origin along the line $x = y = z = t$ and show the limit is not $0$. Watch out for whether $(x + y + z)^r$ is even defined when $x + y + z < 0$ and $r$ is not an integer; the book's intended answer treats $r$ as giving a real power.

---

## Problem 5

**5.** Let $f$ be a differentiable function of one variable. Show that every tangent plane to the surface $z = x f(y/x)$ passes through one common point.

*Strategy.* Write $F(x, y) = x f(y/x)$ and compute $F_x = f(y/x) - (y/x)f'(y/x)$ and $F_y = f'(y/x)$ by the Chain Rule. The tangent plane at $(x_0, y_0, z_0)$ is $z - z_0 = F_x(x - x_0) + F_y(y - y_0)$, where $F_x, F_y$ are evaluated at $(x_0, y_0)$. Substitute $z_0 = x_0 f(y_0/x_0)$ and look for a point $(x, y, z)$ that satisfies this equation *whatever* $(x_0, y_0)$ is. Geometrically: $F$ is homogeneous of degree 1, so the surface is a cone with its vertex at a special point. Guess that point and verify.

---

## Problem 6

**6.** (a) Newton's method for a root of $f(x) = 0$ (Section 4.8) extends to a system $f(x, y) = 0$, $g(x, y) = 0$. The surfaces $z = f(x, y)$ and $z = g(x, y)$ meet in a curve that crosses the $xy$-plane at the solution $(r, s)$ of the system. If $(x_1, y_1)$ is a nearby initial approximation, the tangent planes to the two surfaces at $(x_1, y_1)$ meet in a line, and that line crosses the $xy$-plane at a point $(x_2, y_2)$ that should be closer to $(r, s)$ (compare Figure 2 in Section 4.8). Show that
$$x_2 = x_1 - \frac{f g_y - f_y g}{f_x g_y - f_y g_x} \qquad\text{and}\qquad y_2 = y_1 - \frac{f_x g - f g_x}{f_x g_y - f_y g_x}$$
where $f$, $g$ and their partial derivatives are evaluated at $(x_1, y_1)$. Repeating the procedure gives successive approximations $(x_n, y_n)$.

(b) Thomas Simpson (1710–1761) gave Newton's method its modern form and extended it to two variables as in part (a) (see his biography on page 502). His illustrating example was the system
$$x^x + y^y = 1000 \qquad x^y + y^x = 100$$
that is, the intersection points of the two curves in the figure. Use part (a) to find the intersection points correct to six decimal places.

*Strategy.* (a) The tangent planes are $z = f + f_x(x - x_1) + f_y(y - y_1)$ and $z = g + g_x(x - x_1) + g_y(y - y_1)$. Setting $z = 0$ in both gives a $2 \times 2$ linear system in $h = x - x_1$ and $k = y - y_1$:
$$f_x h + f_y k = -f, \qquad g_x h + g_y k = -g$$
Solve it by Cramer's rule; the denominator $f_x g_y - f_y g_x$ is the Jacobian determinant. (b) Put $f = x^x + y^y - 1000$ and $g = x^y + y^x - 100$, and use $\frac{d}{dx}x^x = x^x(1 + \ln x)$ and $\frac{\partial}{\partial x}x^y = y x^{y-1}$, $\frac{\partial}{\partial x}y^x = y^x\ln y$. Read starting guesses off the figure: the curves cross near $(2.2, 4.5)$ and near $(4.5, 2.2)$. Since the system is symmetric under $x \leftrightarrow y$, the second point is the first with coordinates swapped. Iterate with a calculator or a short program until six decimals stop changing.

> **Figure for Problem 6(b) — the curves $x^x + y^y = 1000$ and $x^y + y^x = 100$.** First quadrant, $0 \le x \le 5.5$, $0 \le y \le 7$. The blue curve $x^x + y^y = 1000$ is nearly a square corner: almost horizontal at height about $4.55$ for small $x$, bending sharply near $(4.3, 4.3)$ and then dropping almost vertically along $x \approx 4.55$. The red curve $x^y + y^x = 100$ decreases from the upper left to the lower right, like a hyperbola. They cross twice, at points symmetric about $y = x$.

```plot
{ "title": "Problem 6(b) — Simpson's system", "width": 440, "height": 380,
  "xRange": [0, 5.5], "yRange": [0, 7], "xStep": 1, "yStep": 1,
  "curves": [
    {"data": [[0.5,4.555],[1,4.555],[1.5,4.555],[2,4.554],[2.5,4.552],[3,4.545],[3.5,4.522],[3.75,4.494],[4,4.437],[4.096,4.4],[4.25,4.302],[4.437,4],[4.513,3.6],[4.539,3.2],[4.548,2.8],[4.552,2.4],[4.554,2],[4.555,1.6],[4.555,1.2],[4.555,0.8],[4.555,0.4]], "mode": "line", "color": "#1f9bd1", "label": "x^x + y^y = 1000"},
    {"data": [[1.8,7.121],[2,6],[2.2,5.232],[2.4,4.669],[2.6,4.237],[2.8,3.893],[3,3.612],[3.2,3.378],[3.4,3.179],[3.6,3.009],[3.8,2.862],[4,2.733],[4.2,2.62],[4.4,2.519],[4.6,2.429],[4.8,2.348],[5,2.276],[5.2,2.21],[5.4,2.15]], "mode": "line", "color": "#c2185b", "label": "x^y + y^x = 100"}
  ],
  "annotations": [{"x": 4.0, "y": 5.0, "text": "x^x + y^y = 1000", "color": "#1f9bd1"}, {"x": 1.6, "y": 2.9, "text": "x^y + y^x = 100", "color": "#c2185b"}] }
```

---

## Problem 7

**7.** For the ellipse $x^2/a^2 + y^2/b^2 = 1$ to enclose the circle $x^2 + y^2 = 2y$, which values of $a$ and $b$ make the ellipse's area as small as possible?

*Strategy.* The circle is $x^2 + (y - 1)^2 = 1$ (center $(0, 1)$, radius 1), and the ellipse is centered at the origin with semi-axes $a$ and $b$, so its area is $\pi ab$. "Encloses" means every point of the circle satisfies $x^2/a^2 + y^2/b^2 \le 1$. At the optimum the two curves are *tangent*, so at a touching point they share a normal vector: this is exactly the Lagrange condition $\nabla(\text{ellipse}) = \lambda\nabla(\text{circle})$. Parametrize the circle, or substitute $x^2 = 2y - y^2$ into the ellipse inequality and require the resulting quadratic in $y$ to stay $\le 1$ on $0 \le y \le 2$; then minimize $ab$ with Lagrange multipliers (Section 14.8). Do not forget to check that $b \ge 2$ is needed for the top point $(0, 2)$.

---

## Problem 8

**8.** Among all planes tangent to the surface $xy^2z^2 = 1$, find those farthest from the origin.

*Strategy.* With $F(x, y, z) = xy^2z^2$, the normal at $(x_0, y_0, z_0)$ is $\nabla F = \langle y_0^2z_0^2,\ 2x_0y_0z_0^2,\ 2x_0y_0^2z_0\rangle$. Divide by $x_0y_0^2z_0^2 = 1$ to simplify to $\langle 1/x_0,\ 2/y_0,\ 2/z_0\rangle$; the tangent plane is then
$$\frac{x}{x_0} + \frac{2y}{y_0} + \frac{2z}{z_0} = 5$$
(check this). The distance from the origin to a plane $\mathbf{n}\cdot\mathbf{x} = d$ is $|d|/|\mathbf{n}|$, where $\mathbf{n}$ is a normal vector, so you want to *minimize* $1/x_0^2 + 4/y_0^2 + 4/z_0^2$ subject to $x_0y_0^2z_0^2 = 1$. Use Lagrange multipliers, or AM–GM on the three terms. Expect several planes, because of the sign choices for $y_0$ and $z_0$.

---

## What to take away

- **Reduce first.** Problems 1, 3 and 8 become ordinary two-variable or constrained problems only after the right variables are chosen; most of the work is the setup.
- **Gradients are normals.** Problems 2, 5, 7 and 8 all turn on the fact that $\nabla F$ is perpendicular to a level set.
- **Linearization is everywhere.** Problem 6 is just the tangent-plane approximation of Section 14.4 applied twice and solved as a linear system: the same idea behind Newton–Raphson solvers used in numerical finance and machine learning.

---

*End of Chapter 14. Chapter 15 begins multiple integrals.*
