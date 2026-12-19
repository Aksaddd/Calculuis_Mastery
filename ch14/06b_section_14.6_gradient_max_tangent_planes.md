# Section 14.6 — Maximizing the Directional Derivative; Tangent Planes to Level Surfaces

*Covers pp. 915–919 of the book (PDF pp. 943–947). This unit shows that the gradient points in the direction of fastest increase, that it is perpendicular to level curves and level surfaces, and uses that to write tangent planes and normal lines. Examples 6–8.*

---

## Maximizing the Directional Derivative

At a fixed point, $D_{\mathbf{u}} f$ depends only on the direction $\mathbf{u}$: there is one rate of change for every way you could step. Natural questions: in which direction does $f$ change fastest, and how fast? The dot-product formula answers both at once.

> **Theorem (15).** Suppose $f$ is a differentiable function of two or three variables. The maximum value of the directional derivative $D_{\mathbf{u}} f(\mathbf{x})$ is $|\nabla f(\mathbf{x})|$, and it occurs when $\mathbf{u}$ has the same direction as the gradient vector $\nabla f(\mathbf{x})$.
> Here $\mathbf{x}$ is the point (in 2 or 3 dimensions), $\mathbf{u}$ ranges over unit vectors, and $|\nabla f(\mathbf{x})|$ is the length of the gradient.

*Proof.* By Equation 9 or 14 and the geometric form of the dot product (Theorem 12.3.3),

$$D_{\mathbf{u}} f = \nabla f \cdot \mathbf{u} = |\nabla f|\,|\mathbf{u}| \cos\theta = |\nabla f| \cos\theta,$$

where $\theta$ is the angle between $\nabla f$ and $\mathbf{u}$, and $|\mathbf{u}| = 1$. Since $\cos\theta \le 1$ with equality exactly when $\theta = 0$, the largest value is $|\nabla f|$, reached when $\mathbf{u}$ points the same way as $\nabla f$. $\blacksquare$

Read the formula $D_{\mathbf{u}} f = |\nabla f|\cos\theta$ all the way around the circle of directions:

- $\theta = 0$: steepest ascent, rate $|\nabla f|$.
- $\theta = \pi$: steepest descent, rate $-|\nabla f|$ (Exercise 27). This is the engine of **gradient descent**, the workhorse algorithm for fitting statistical and machine-learning models: to lower a loss function, step in the direction $-\nabla f$.
- $\theta = \pi/2$: rate $0$. Directions perpendicular to the gradient are the directions in which $f$ is momentarily constant, that is, the directions along the level curve. This is the seed of the "gradient is perpendicular to level sets" fact proved below.

### Example 6 — Rate toward a point, and the maximum rate

(a) If $f(x, y) = xe^y$, find the rate of change of $f$ at $P(2, 0)$ in the direction from $P$ to $Q(\tfrac12, 2)$.
(b) In what direction does $f$ have the maximum rate of change? What is this maximum rate?

*Solution.* (a) The gradient is

$$\nabla f(x, y) = \langle f_x, f_y \rangle = \langle e^y,\ xe^y \rangle, \qquad \nabla f(2, 0) = \langle 1, 2 \rangle.$$

The direction from $P$ to $Q$ is $\overrightarrow{PQ} = \langle \tfrac12 - 2,\ 2 - 0 \rangle = \langle -1.5, 2 \rangle$, of length $\sqrt{2.25 + 4} = 2.5$. So the unit vector is $\mathbf{u} = \langle -\tfrac35, \tfrac45 \rangle$, and

$$D_{\mathbf{u}} f(2, 0) = \nabla f(2, 0) \cdot \mathbf{u} = \langle 1, 2\rangle \cdot \langle -\tfrac35, \tfrac45\rangle = 1\left(-\tfrac35\right) + 2\left(\tfrac45\right) = 1.$$

(b) By Theorem 15, $f$ increases fastest in the direction of $\nabla f(2, 0) = \langle 1, 2\rangle$, and the maximum rate is

$$|\nabla f(2, 0)| = |\langle 1, 2 \rangle| = \sqrt{5} \approx 2.24.$$

Sanity check: the rate toward $Q$ (which is 1) must be at most $\sqrt5$, and it is.

> **Figure 7 — The gradient at (2, 0) for $f(x, y) = xe^y$.** The $xy$-plane for $0 \le x \le 3.5$, $0 \le y \le 2.5$ with level curves $xe^y = k$ (equivalently $y = \ln(k/x)$) for $k = 1, \dots, 6$; the point $P(2, 0)$ and $Q(\tfrac12, 2)$; the gradient $\nabla f(2, 0) = \langle 1, 2\rangle$ drawn from $P$, and the direction $\overrightarrow{PQ}$. The gradient visibly crosses the level curve $xe^y = 2$ through $P$ at a right angle.

```plot
{ "title": "Figure 7 — level curves of x eʸ and ∇f(2, 0) = ⟨1, 2⟩", "width": 480, "height": 360, "xRange": [0, 3.5], "yRange": [-0.5, 2.5], "xStep": 0.5, "yStep": 0.5,
  "curves": [
    {"fn": "log(1/x)", "domain": [0.08, 3.5], "color": "#7a8597", "label": "k = 1"},
    {"fn": "log(2/x)", "domain": [0.16, 3.5], "color": "#7a8597", "label": "k = 2"},
    {"fn": "log(3/x)", "domain": [0.25, 3.5], "color": "#7a8597"},
    {"fn": "log(4/x)", "domain": [0.33, 3.5], "color": "#7a8597"},
    {"fn": "log(5/x)", "domain": [0.42, 3.5], "color": "#7a8597"},
    {"fn": "log(6/x)", "domain": [0.5, 3.5], "color": "#7a8597", "label": "k = 6"}],
  "arrows": [{"from": [2, 0], "to": [3, 2], "color": "#24603a", "label": "∇f(2, 0)"}, {"from": [2, 0], "to": [0.5, 2], "color": "#1f6fb2", "label": "PQ"}],
  "points": [{"x": 2, "y": 0, "label": "P"}, {"x": 0.5, "y": 2, "label": "Q"}] }
```

> **Figure 8 — The graph of $f(x, y) = xe^y$.** The surface over $0 \le x \le 3$, $0 \le y \le 2$, rising steeply as $y$ grows; the gradient $\langle 1, 2\rangle$ is drawn in the $xy$-plane from $(2, 0)$, pointing toward the steepest climb.

```plot
{ "type": "3d", "title": "Figure 8 — z = x eʸ and the gradient at (2, 0)", "width": 480, "height": 380,
  "box": {"x": [0, 3], "y": [0, 2], "z": [0, 20]},
  "surfaces": [{"fn": "x*exp(y)", "x": [0, 3], "y": [0, 1.85], "grid": 20, "color": "#5b8fd1"}],
  "points3d": [{"at": [2, 0, 2], "label": "(2, 0, 2)"}],
  "vectors3d": [{"from": [2, 0, 0], "to": [2.5, 1, 0], "label": "∇f(2, 0)"}] }
```

### Example 7 — Hottest direction in a temperature field

The temperature at $(x, y, z)$ is $T(x, y, z) = \dfrac{80}{1 + x^2 + 2y^2 + 3z^2}$, with $T$ in °C and $x, y, z$ in meters. In which direction does the temperature increase fastest at $(1, 1, -2)$, and what is the maximum rate of increase?

*Solution.* Write $D = 1 + x^2 + 2y^2 + 3z^2$, so $T = 80D^{-1}$. Each partial derivative is $-80D^{-2}$ times the partial of $D$:

$$\nabla T = \frac{\partial T}{\partial x}\,\mathbf{i} + \frac{\partial T}{\partial y}\,\mathbf{j} + \frac{\partial T}{\partial z}\,\mathbf{k} = -\frac{160x}{D^2}\,\mathbf{i} - \frac{320y}{D^2}\,\mathbf{j} - \frac{480z}{D^2}\,\mathbf{k} = \frac{160}{(1 + x^2 + 2y^2 + 3z^2)^2}\left(-x\,\mathbf{i} - 2y\,\mathbf{j} - 3z\,\mathbf{k}\right).$$

At $(1, 1, -2)$: $D = 1 + 1 + 2 + 12 = 16$, so $D^2 = 256$ and

$$\nabla T(1, 1, -2) = \frac{160}{256}\left(-\mathbf{i} - 2\mathbf{j} + 6\mathbf{k}\right) = \frac58\left(-\mathbf{i} - 2\mathbf{j} + 6\mathbf{k}\right).$$

By Theorem 15, temperature rises fastest in the direction of this gradient; equivalently (only direction matters) in the direction of $-\mathbf{i} - 2\mathbf{j} + 6\mathbf{k}$, or of the unit vector $(-\mathbf{i} - 2\mathbf{j} + 6\mathbf{k})/\sqrt{41}$. The maximum rate is the length of the gradient:

$$|\nabla T(1, 1, -2)| = \frac58\,|-\mathbf{i} - 2\mathbf{j} + 6\mathbf{k}| = \frac58\sqrt{1 + 4 + 36} = \frac58\sqrt{41} \approx 4\ ^\circ\text{C/m}.$$

The gradient points roughly toward the origin, the hottest point, but not exactly: the $y$- and $z$-coefficients 2 and 3 make the temperature fall off faster in those directions, which tilts the gradient.

---

## Tangent Planes to Level Surfaces

Let $S$ be the level surface $F(x, y, z) = k$ of a function $F$ of three variables, and let $P(x_0, y_0, z_0)$ be a point on $S$. Take any curve $C$ lying in $S$ through $P$, described by a vector function $\mathbf{r}(t) = \langle x(t), y(t), z(t)\rangle$ (Section 13.1), with $\mathbf{r}(t_0) = \langle x_0, y_0, z_0 \rangle$. Because $C$ stays on $S$,

> **(16)** $$F\big(x(t), y(t), z(t)\big) = k \quad \text{for all } t.$$

If $x, y, z$ are differentiable functions of $t$ and $F$ is differentiable, the Chain Rule differentiates (16):

> **(17)** $$\frac{\partial F}{\partial x}\frac{dx}{dt} + \frac{\partial F}{\partial y}\frac{dy}{dt} + \frac{\partial F}{\partial z}\frac{dz}{dt} = 0$$

Since $\nabla F = \langle F_x, F_y, F_z \rangle$ and $\mathbf{r}'(t) = \langle x'(t), y'(t), z'(t)\rangle$, (17) is the dot product $\nabla F \cdot \mathbf{r}'(t) = 0$. At $t = t_0$:

> **(18)** $$\nabla F(x_0, y_0, z_0) \cdot \mathbf{r}'(t_0) = 0$$
> where $\nabla F(x_0, y_0, z_0)$ is the gradient of $F$ at $P$ and $\mathbf{r}'(t_0)$ is the tangent vector at $P$ to the curve $C$.

So the gradient at $P$ is perpendicular to the tangent vector of *every* curve in $S$ through $P$. All those tangent vectors therefore lie in one plane, the plane through $P$ with normal $\nabla F(x_0, y_0, z_0)$. Provided $\nabla F(x_0, y_0, z_0) \ne \mathbf{0}$, we define this to be the **tangent plane** to $S$ at $P$. By the point-normal equation of a plane (Equation 12.5.7):

> **(19) Tangent plane to $F(x, y, z) = k$ at $P(x_0, y_0, z_0)$.**
> $$F_x(x_0, y_0, z_0)(x - x_0) + F_y(x_0, y_0, z_0)(y - y_0) + F_z(x_0, y_0, z_0)(z - z_0) = 0$$
> where $F_x, F_y, F_z$ are the partial derivatives of $F$ evaluated at $P$, and $(x, y, z)$ is a general point of the plane.

> **Figure 9 — The gradient is normal to the level surface.** A level surface $F(x, y, z) = k$ (drawn here as the sphere $x^2 + y^2 + z^2 = 4$), a point $P(x_0, y_0, z_0)$ on it (here $(1, 1, \sqrt2)$), a curve $C$ in the surface through $P$ with its tangent vector $\mathbf{r}'(t_0)$, the tangent plane at $P$, and the gradient $\nabla F(x_0, y_0, z_0)$ sticking straight out of the surface.

```plot
{ "type": "3d", "title": "Figure 9 — ∇F ⟂ tangent vectors of curves in the level surface", "width": 480, "height": 400, "aspect": "equal",
  "box": {"x": [-2.2, 2.2], "y": [-2.2, 2.2], "z": [-2.2, 3]},
  "paramSurfaces": [{"x": "2*cos(u)*sin(v)", "y": "2*sin(u)*sin(v)", "z": "2*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 22, "color": "#5b8fd1"}],
  "surfaces": [{"fn": "(4 - x - y)/1.4142", "x": [0.3, 1.7], "y": [0.3, 1.7], "grid": 6, "color": "#e3b04b"}],
  "curves3d": [{"x": "1.4142*cos(t)", "y": "1.4142*sin(t)", "z": "1.4142", "t": [0, 6.2832], "color": "#24603a"}],
  "points3d": [{"at": [1, 1, 1.4142], "label": "P"}],
  "vectors3d": [{"from": [1, 1, 1.4142], "to": [1.7, 1.7, 2.4042], "label": "∇F"}, {"from": [1, 1, 1.4142], "to": [0.4, 1.6, 1.4142], "label": "r′(t₀)"}] }
```

The **normal line** to $S$ at $P$ is the line through $P$ perpendicular to the tangent plane, so its direction is $\nabla F(x_0, y_0, z_0)$. By Equation 12.5.3 its symmetric equations are

> **(20) Normal line.**
> $$\frac{x - x_0}{F_x(x_0, y_0, z_0)} = \frac{y - y_0}{F_y(x_0, y_0, z_0)} = \frac{z - z_0}{F_z(x_0, y_0, z_0)}$$
> where the denominators are the components of the gradient at $P$ (if one of them is 0, replace that fraction by the equation "coordinate = its value at $P$").

**Consistency with Section 14.4.** A graph $z = f(x, y)$ is the level surface $k = 0$ of $F(x, y, z) = f(x, y) - z$. Then $F_x(x_0, y_0, z_0) = f_x(x_0, y_0)$, $F_y(x_0, y_0, z_0) = f_y(x_0, y_0)$, $F_z(x_0, y_0, z_0) = -1$, and (19) becomes

$$f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0) - (z - z_0) = 0,$$

which is Equation 14.4.2. So the new definition contains the old one as a special case, and it also handles surfaces like spheres that are not graphs of a single function.

### Example 8 — Tangent plane and normal line to an ellipsoid

Find equations of the tangent plane and normal line at $(-2, 1, -3)$ to the ellipsoid

$$\frac{x^2}{4} + y^2 + \frac{z^2}{9} = 3.$$

*Solution.* The ellipsoid is the level surface $k = 3$ of $F(x, y, z) = \dfrac{x^2}{4} + y^2 + \dfrac{z^2}{9}$. The partials are

$$F_x = \frac{x}{2}, \qquad F_y = 2y, \qquad F_z = \frac{2z}{9},$$

so at the point,

$$F_x(-2, 1, -3) = -1, \qquad F_y(-2, 1, -3) = 2, \qquad F_z(-2, 1, -3) = -\frac23.$$

Equation 19 gives the tangent plane

$$-1(x + 2) + 2(y - 1) - \tfrac23(z + 3) = 0,$$

and multiplying by $-3$ and collecting terms: $3x - 6y + 2z + 18 = 0$. (Check: $-6 - 6 - 6 + 18 = 0$, so the point lies on it.)

By Equation 20, the normal line has symmetric equations

$$\frac{x + 2}{-1} = \frac{y - 1}{2} = \frac{z + 3}{-\frac23}.$$

> **Figure 10 — Ellipsoid, tangent plane and normal line of Example 8.** The ellipsoid $x^2/4 + y^2 + z^2/9 = 3$ (semi-axes $2\sqrt3$, $\sqrt3$, $3\sqrt3$), a patch of the tangent plane $3x - 6y + 2z + 18 = 0$ touching it at $(-2, 1, -3)$, and the normal line through that point.

```plot
{ "type": "3d", "title": "Figure 10 — tangent plane and normal line at (−2, 1, −3)", "width": 480, "height": 400,
  "box": {"x": [-4, 4], "y": [-2, 3], "z": [-6, 6]},
  "paramSurfaces": [{"x": "3.4641*cos(u)*sin(v)", "y": "1.7321*sin(u)*sin(v)", "z": "5.1962*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 22, "color": "#5b8fd1"}],
  "surfaces": [{"fn": "-9 - 1.5*x + 3*y", "x": [-3, -1], "y": [0.3, 1.7], "grid": 6, "color": "#e3b04b"}],
  "curves3d": [{"x": "-2 - t", "y": "1 + 2*t", "z": "-3 - 0.6667*t", "t": [-1, 1], "color": "#24603a"}],
  "points3d": [{"at": [-2, 1, -3], "label": "(−2, 1, −3)"}] }
```

---

## Significance of the Gradient Vector

Collect the facts. For $f$ of three variables and a point $P(x_0, y_0, z_0)$:

1. $\nabla f(x_0, y_0, z_0)$ points in the direction of **fastest increase** of $f$ (Theorem 15), and its length is that fastest rate.
2. $\nabla f(x_0, y_0, z_0)$ is **orthogonal to the level surface** $S$ of $f$ through $P$ (Equation 18, Figure 9).

These fit together intuitively: moving within $S$ leaves $f$ unchanged, so the direction that changes $f$ the most should be the one that leaves $S$ as directly as possible, which is straight out along the normal.

For $f$ of two variables the same holds: $\nabla f(x_0, y_0)$ gives the direction of fastest increase, and an argument like the one for tangent planes shows it is perpendicular to the level curve $f(x, y) = k$ through $P$ (Figure 11).

> **Figure 11 — The gradient is perpendicular to the level curve.** A level curve $f(x, y) = k$ through $P(x_0, y_0)$ with the gradient $\nabla f(x_0, y_0)$ drawn from $P$ at right angles to it. (Plotted here for $f(x, y) = xy$, level $k = 2$, at $P(1, 2)$, where $\nabla f = \langle 2, 1\rangle$, drawn at half length.)

```plot
{ "title": "Figure 11 — ∇f(x₀, y₀) ⟂ the level curve f(x, y) = k", "width": 420, "height": 340, "xRange": [0, 4], "yRange": [0, 4],
  "curves": [{"fn": "2/x", "domain": [0.5, 4], "color": "#7a8597", "label": "f(x, y) = k"}],
  "arrows": [{"from": [1, 2], "to": [2, 2.5], "color": "#24603a", "label": "∇f(x₀, y₀)"}],
  "points": [{"x": 1, "y": 2, "label": "P(x₀, y₀)"}] }
```

On a topographic map, with $f(x, y)$ the height above sea level, a **curve of steepest ascent** is one that always moves in the gradient direction, so it crosses every contour line at a right angle (Figure 12). Water does the reverse: a stream runs down a curve of steepest *descent*, which is why Lonesome Creek in Figure 12 of Section 14.1 cuts across the contours perpendicularly.

> **Figure 12 — A curve of steepest ascent.** Contour lines of a hill labelled 100, 200, 300 (closed ovals around the summit) and a path starting on the outer contour that climbs toward the summit, crossing each contour at a right angle. (Plotted for the hill $f = 400 - 25(x^2 + 2y^2)$, whose steepest-ascent paths are the parabolas $y = Cx^2$; the path shown is $y = 0.1x^2$.)

```plot
{ "title": "Figure 12 — contours 100, 200, 300 and a curve of steepest ascent", "width": 480, "height": 340, "xRange": [-4, 4], "yRange": [-3, 3],
  "curves": [
    {"param": {"x": "3.4641*cos(t)", "y": "2.4495*sin(t)"}, "t": [0, 6.2832], "color": "#7a8597"},
    {"param": {"x": "2.8284*cos(t)", "y": "2*sin(t)"}, "t": [0, 6.2832], "color": "#7a8597"},
    {"param": {"x": "2*cos(t)", "y": "1.4142*sin(t)"}, "t": [0, 6.2832], "color": "#7a8597"},
    {"param": {"x": "3.35 - t", "y": "0.1*(3.35 - t)^2"}, "t": [0, 3.3], "color": "#24603a", "width": 2, "arrow": true}],
  "annotations": [{"x": -3.5, "y": 0.2, "text": "100"}, {"x": -2.85, "y": 0.2, "text": "200"}, {"x": -2.0, "y": 0.2, "text": "300"}, {"x": 2.6, "y": 1.3, "text": "curve of steepest ascent", "color": "#24603a"}] }
```

Computer algebra systems can draw sample gradient vectors, each $\nabla f(a, b)$ attached at its own point $(a, b)$; the result is a **gradient vector field**. Figure 13 does this for $f(x, y) = x^2 - y^2$ on top of its contour map. As predicted, the arrows point uphill and cross the level curves at right angles, and they are longest where the contours are most crowded (where $f$ changes fastest).

> **Figure 13 — Gradient vector field of $f(x, y) = x^2 - y^2$ over its contour map.** Level curves $x^2 - y^2 = k$ for $k = -9, -6, -3, 0, 3, 6, 9$ (hyperbolas, with $k = 0$ the lines $y = \pm x$); gradient vectors $\nabla f = \langle 2x, -2y\rangle$ pointing away from the $y$-axis horizontally and toward the $x$-axis vertically, perpendicular to the hyperbolas.

```plot
{ "title": "Figure 13 — ∇f for f = x² − y² over its level curves", "width": 460, "height": 460, "xRange": [-4, 4], "yRange": [-4, 4],
  "field": {"dx": "2*x", "dy": "-2*y", "grid": [11, 11], "mode": "vector", "color": "#24603a"},
  "curves": [
    {"fn": "x", "color": "#7a8597"}, {"fn": "-x", "color": "#7a8597"},
    {"param": {"x": "1.7321*cosh(t)", "y": "1.7321*sinh(t)"}, "t": [-1.48, 1.48], "color": "#7a8597"},
    {"param": {"x": "-1.7321*cosh(t)", "y": "1.7321*sinh(t)"}, "t": [-1.48, 1.48], "color": "#7a8597"},
    {"param": {"x": "2.4495*cosh(t)", "y": "2.4495*sinh(t)"}, "t": [-1.07, 1.07], "color": "#7a8597"},
    {"param": {"x": "-2.4495*cosh(t)", "y": "2.4495*sinh(t)"}, "t": [-1.07, 1.07], "color": "#7a8597"},
    {"param": {"x": "3*cosh(t)", "y": "3*sinh(t)"}, "t": [-0.79, 0.79], "color": "#7a8597"},
    {"param": {"x": "-3*cosh(t)", "y": "3*sinh(t)"}, "t": [-0.79, 0.79], "color": "#7a8597"},
    {"param": {"x": "1.7321*sinh(t)", "y": "1.7321*cosh(t)"}, "t": [-1.48, 1.48], "color": "#7a8597"},
    {"param": {"x": "1.7321*sinh(t)", "y": "-1.7321*cosh(t)"}, "t": [-1.48, 1.48], "color": "#7a8597"},
    {"param": {"x": "2.4495*sinh(t)", "y": "2.4495*cosh(t)"}, "t": [-1.07, 1.07], "color": "#7a8597"},
    {"param": {"x": "2.4495*sinh(t)", "y": "-2.4495*cosh(t)"}, "t": [-1.07, 1.07], "color": "#7a8597"},
    {"param": {"x": "3*sinh(t)", "y": "3*cosh(t)"}, "t": [-0.79, 0.79], "color": "#7a8597"},
    {"param": {"x": "3*sinh(t)", "y": "-3*cosh(t)"}, "t": [-0.79, 0.79], "color": "#7a8597"}],
  "annotations": [{"x": 3.6, "y": 0.25, "text": "9"}, {"x": 2.6, "y": 0.25, "text": "6"}, {"x": 1.85, "y": 0.25, "text": "3"}, {"x": 0.2, "y": 3.6, "text": "−9"}, {"x": 0.2, "y": 2.6, "text": "−6"}, {"x": 0.2, "y": 1.85, "text": "−3"}] }
```

**Summary card.** For differentiable $f$ at a point $\mathbf{x}_0$:

| Question | Answer |
|---|---|
| Rate of change in unit direction $\mathbf{u}$ | $D_{\mathbf{u}} f(\mathbf{x}_0) = \nabla f(\mathbf{x}_0) \cdot \mathbf{u}$ |
| Direction of fastest increase / decrease | $\nabla f(\mathbf{x}_0)$ / $-\nabla f(\mathbf{x}_0)$ |
| Fastest rate | $\lvert \nabla f(\mathbf{x}_0) \rvert$ |
| Directions of zero change | perpendicular to $\nabla f(\mathbf{x}_0)$ (along the level set) |
| Normal to the level set $f = k$ through $\mathbf{x}_0$ | $\nabla f(\mathbf{x}_0)$ |

---

*End of Unit 2 of Section 14.6. Unit 3 lists the exercises (1–64).*
