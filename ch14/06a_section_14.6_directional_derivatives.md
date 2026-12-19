# Section 14.6 — Directional Derivatives and the Gradient Vector

*Covers pp. 910–915 of the book (PDF pp. 938–943). This unit builds the directional derivative from a limit, turns it into a dot product with the gradient, and extends both ideas to three variables. Examples 1–5.*

---

## Why we need a new derivative

Stewart opens with a weather map: isothermals (curves of equal temperature) over California and Nevada on an October afternoon. At Reno, the partial derivative $T_x$ tells you how fast temperature changes per mile if you head due east, and $T_y$ if you head due north. But a traveller going southeast toward Las Vegas is moving in neither of those directions. The partial derivatives only sample two directions out of infinitely many; the **directional derivative** fills in all the rest.

> **Figure 1 — Temperature contour map, 3:00 PM on a day in October.** A map of California and Nevada with isothermals labelled 50, 60, 70 and 80 (°F) running roughly northwest–southeast. Reno sits just inside the 50–60 band near the top; San Francisco is on the coast near the 60 curve; Las Vegas lies between the 70 and 80 curves to the southeast; Los Angeles is near the 70–80 band at the bottom. A scale bar reads 0, 50, 100, 150, 200 (distance in miles). (Map credited to USA Today.) A real map, so no plot.

---

## Directional Derivatives

Recall the two partial derivatives of $z = f(x, y)$ at $(x_0, y_0)$:

> **Equations (1).**
> $$f_x(x_0, y_0) = \lim_{h \to 0} \frac{f(x_0 + h, y_0) - f(x_0, y_0)}{h}, \qquad f_y(x_0, y_0) = \lim_{h \to 0} \frac{f(x_0, y_0 + h) - f(x_0, y_0)}{h}$$
> Here $h$ is a small step, taken along the $x$-axis (first limit) or the $y$-axis (second limit). They measure the rate of change of $z$ in the directions of the unit vectors $\mathbf{i}$ and $\mathbf{j}$.

Now take any **unit** vector $\mathbf{u} = \langle a, b \rangle$ (so $a^2 + b^2 = 1$). If $\mathbf{u}$ makes angle $\theta$ with the positive $x$-axis, then $a = \cos\theta$, $b = \sin\theta$.

> **Figure 2 — A unit vector $\mathbf{u} = \langle a, b\rangle = \langle \cos\theta, \sin\theta\rangle$.** From the base point $(x_0, y_0)$ an arrow $\mathbf{u}$ of length 1 points up and to the right at angle $\theta$ above the horizontal; its horizontal leg has length $\cos\theta$ and its vertical leg has length $\sin\theta$.

```plot
{ "title": "Figure 2 — u = ⟨cos θ, sin θ⟩ at (x₀, y₀)", "width": 420, "height": 300, "xRange": [0, 2.5], "yRange": [0, 2], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"data": [[1, 1], [1.819, 1], [1.819, 1.574]], "mode": "line", "color": "#888", "width": 1}],
  "arrows": [{"from": [1, 1], "to": [1.819, 1.574], "color": "#1f6fb2", "label": "u"}],
  "points": [{"x": 1, "y": 1, "label": "(x₀, y₀)"}],
  "annotations": [{"x": 1.4, "y": 0.92, "text": "cos θ"}, {"x": 1.95, "y": 1.28, "text": "sin θ"}, {"x": 1.22, "y": 1.06, "text": "θ"}] }
```

Here is the geometric picture. Let $S$ be the graph $z = f(x, y)$, put $z_0 = f(x_0, y_0)$, so $P(x_0, y_0, z_0)$ is on $S$. Slice $S$ with the **vertical plane** through $P$ that runs in the direction of $\mathbf{u}$. The slice is a curve $C$, and the slope of its tangent line $T$ at $P$ is exactly what we want: the rate of change of $z$ as you walk in direction $\mathbf{u}$.

> **Figure 3 — The directional derivative as the slope of a slice.** A surface $z = f(x, y)$ over the first quadrant; a vertical plane through $P(x_0, y_0, z_0)$ in the direction of $\mathbf{u}$ cuts it along a curve $C$; the tangent line $T$ to $C$ at $P$ is drawn. (The plot uses the sample surface $z = 4 - 0.3x^2 - 0.2y^2$, $P$ above $(1.5, 1.5)$, and $\mathbf{u}$ at $40^\circ$.)

```plot
{ "type": "3d", "title": "Figure 3 — slice of z = f(x, y) in the direction of u", "width": 480, "height": 380,
  "box": {"x": [0, 3], "y": [0, 4], "z": [0, 4]},
  "surfaces": [{"fn": "4 - 0.3*x*x - 0.2*y*y", "x": [0, 3], "y": [0, 4], "grid": 20, "color": "#5b8fd1"}],
  "paramSurfaces": [{"x": "1.5 + u*0.766", "y": "1.5 + u*0.643", "z": "v", "u": [-1.5, 1.5], "v": [0, 4], "grid": 6, "color": "#cccccc"}],
  "curves3d": [
    {"x": "1.5 + t*0.766", "y": "1.5 + t*0.643", "z": "4 - 0.3*(1.5 + t*0.766)^2 - 0.2*(1.5 + t*0.643)^2", "t": [-1.5, 1.5], "color": "#24603a"},
    {"x": "1.5 + t*0.766", "y": "1.5 + t*0.643", "z": "2.875 - 1.075*t", "t": [-1, 1], "color": "#2a7a2a"}],
  "points3d": [{"at": [1.5, 1.5, 2.875], "label": "P"}],
  "vectors3d": [{"from": [1.5, 1.5, 0], "to": [2.266, 2.143, 0], "label": "u"}] }
```

To compute that slope, let $Q(x, y, z)$ be another point on $C$, with shadows $P'$ and $Q'$ in the $xy$-plane. Because the slicing plane runs along $\mathbf{u}$, the vector $\overrightarrow{P'Q'}$ is a multiple of $\mathbf{u}$: $\overrightarrow{P'Q'} = h\mathbf{u} = \langle ha, hb \rangle$ for some scalar $h$. So $x = x_0 + ha$, $y = y_0 + hb$, and the rise-over-run along the slice is

$$\frac{\Delta z}{h} = \frac{z - z_0}{h} = \frac{f(x_0 + ha, y_0 + hb) - f(x_0, y_0)}{h}.$$

Because $\mathbf{u}$ has length 1, $h$ is the actual horizontal distance travelled (that is why we insist on a *unit* vector). Letting $h \to 0$ gives the rate of change per unit distance.

> **Definition (2).** The **directional derivative** of $f$ at $(x_0, y_0)$ in the direction of a unit vector $\mathbf{u} = \langle a, b \rangle$ is
> $$D_{\mathbf{u}} f(x_0, y_0) = \lim_{h \to 0} \frac{f(x_0 + ha, y_0 + hb) - f(x_0, y_0)}{h}$$
> if this limit exists. Here $(x_0, y_0)$ is the base point, $a$ and $b$ are the components of the unit direction, and $h$ is the signed distance moved from the base point along $\mathbf{u}$.

Compare with (1): taking $\mathbf{u} = \mathbf{i} = \langle 1, 0 \rangle$ gives $D_{\mathbf{i}} f = f_x$, and $\mathbf{u} = \mathbf{j} = \langle 0, 1\rangle$ gives $D_{\mathbf{j}} f = f_y$. Partial derivatives are just the two directional derivatives along the coordinate axes.

### Example 1 — Reading a directional derivative off a contour map

Using the weather map of Figure 1, estimate the directional derivative of the temperature function at Reno in the southeasterly direction.

*Solution.* The southeast unit vector is $\mathbf{u} = (\mathbf{i} - \mathbf{j})/\sqrt{2}$, but with a map we do not need the formula; we need a ruler. Draw a line through Reno heading southeast (Figure 4). It crosses the isothermal $T = 50$ on the northwest side of Reno and $T = 60$ on the southeast side. Measuring with the scale bar, those two crossing points are roughly 75 miles apart. The directional derivative is approximated by the average rate of change between them:

$$D_{\mathbf{u}} T \approx \frac{60 - 50}{75} = \frac{10}{75} \approx 0.13\ ^\circ\text{F/mi}.$$

Here $D_{\mathbf{u}}T$ is the rate of change of temperature $T$ per mile travelled southeast. This is the same "difference quotient over a finite step" idea you used to estimate $f'(a)$ from a table in Chapter 2; the only new thing is that the step is taken along a slanted line.

> **Figure 4 — The southeast line through Reno.** The same map as Figure 1, with a straight line drawn through Reno toward the southeast; it meets the 50 isothermal a little northwest of Reno and the 60 isothermal to the southeast. Scale bar 0–200 miles. A real map, so no plot.

When $f$ is given by a formula, we use the following theorem rather than the limit.

> **Theorem (3).** If $f$ is a differentiable function of $x$ and $y$, then $f$ has a directional derivative in the direction of any unit vector $\mathbf{u} = \langle a, b \rangle$ and
> $$D_{\mathbf{u}} f(x, y) = f_x(x, y)\, a + f_y(x, y)\, b$$
> where $f_x, f_y$ are the partial derivatives of $f$ and $a, b$ are the components of $\mathbf{u}$.

*Proof.* Freeze the base point and direction, and define a one-variable function $g(h) = f(x_0 + ha, y_0 + hb)$, the height of the surface after walking distance $h$ along $\mathbf{u}$. By the definition of the ordinary derivative,

> **(4)** $$g'(0) = \lim_{h \to 0} \frac{g(h) - g(0)}{h} = \lim_{h \to 0} \frac{f(x_0 + ha, y_0 + hb) - f(x_0, y_0)}{h} = D_{\mathbf{u}} f(x_0, y_0).$$

On the other hand, $g(h) = f(x, y)$ with $x = x_0 + ha$ and $y = y_0 + hb$, so the Chain Rule (Theorem 14.5.2) gives

$$g'(h) = \frac{\partial f}{\partial x}\frac{dx}{dh} + \frac{\partial f}{\partial y}\frac{dy}{dh} = f_x(x, y)\, a + f_y(x, y)\, b,$$

since $dx/dh = a$ and $dy/dh = b$. At $h = 0$ we are at $(x_0, y_0)$:

> **(5)** $$g'(0) = f_x(x_0, y_0)\, a + f_y(x_0, y_0)\, b.$$

Equating (4) and (5) proves the theorem. $\blacksquare$

The hypothesis "differentiable" matters: Exercise 62 shows a continuous function whose two partial derivatives exist at the origin but which has *no* directional derivative in any other direction. Existence of $f_x$ and $f_y$ alone is not enough.

If $\mathbf{u}$ makes angle $\theta$ with the positive $x$-axis, then $\mathbf{u} = \langle \cos\theta, \sin\theta\rangle$ and Theorem 3 reads

> **(6)** $$D_{\mathbf{u}} f(x, y) = f_x(x, y) \cos\theta + f_y(x, y) \sin\theta$$
> where $\theta$ is the angle from the positive $x$-axis to the direction of travel.

### Example 2 — A directional derivative given by an angle

Find $D_{\mathbf{u}} f(x, y)$ if $f(x, y) = x^3 - 3xy + 4y^2$ and $\mathbf{u}$ is the unit vector with angle $\theta = \pi/6$. What is $D_{\mathbf{u}} f(1, 2)$?

*Solution.* The partial derivatives are $f_x = 3x^2 - 3y$ and $f_y = -3x + 8y$. With $\cos(\pi/6) = \sqrt{3}/2$ and $\sin(\pi/6) = 1/2$, Formula 6 gives

$$\begin{aligned}
D_{\mathbf{u}} f(x, y) &= (3x^2 - 3y)\frac{\sqrt{3}}{2} + (-3x + 8y)\frac{1}{2} \\
&= \tfrac{1}{2}\left[3\sqrt{3}\,x^2 - 3x + (8 - 3\sqrt{3})\,y\right].
\end{aligned}$$

At $(1, 2)$:

$$D_{\mathbf{u}} f(1, 2) = \tfrac12\left[3\sqrt3 - 3 + 2(8 - 3\sqrt3)\right] = \tfrac12\left[13 - 3\sqrt3\right] = \frac{13 - 3\sqrt{3}}{2} \approx 3.90.$$

Interpretation: walking from $(1, 2)$ in the $30^\circ$ direction, the surface $z = x^3 - 3xy + 4y^2$ rises about 3.9 units of height per unit of horizontal distance. That number is the slope of the tangent line to the curve cut from the surface by the vertical plane through $(1, 2, 0)$ in direction $\mathbf{u}$ (Figure 5).

> **Figure 5 — The surface of Example 2 and the slicing direction.** The surface $z = x^3 - 3xy + 4y^2$ over $0 \le x \le 2$, $0 \le y \le 3$; the point $(1, 2, 0)$ in the $xy$-plane with the direction $\mathbf{u}$ at angle $\pi/6$; the curve on the surface above that line, through $(1, 2, 11)$.

```plot
{ "type": "3d", "title": "Figure 5 — z = x³ − 3xy + 4y², direction π/6 at (1, 2)", "width": 480, "height": 380,
  "box": {"x": [0, 2], "y": [0, 3], "z": [0, 40]},
  "surfaces": [{"fn": "x^3 - 3*x*y + 4*y*y", "x": [0, 2], "y": [0, 3], "grid": 20, "color": "#5b8fd1"}],
  "curves3d": [{"x": "1 + t*0.866", "y": "2 + t*0.5", "z": "(1 + t*0.866)^3 - 3*(1 + t*0.866)*(2 + t*0.5) + 4*(2 + t*0.5)^2", "t": [-1.1, 1.1], "color": "#24603a"}],
  "points3d": [{"at": [1, 2, 0], "label": "(1, 2, 0)"}, {"at": [1, 2, 11], "label": ""}],
  "vectors3d": [{"from": [1, 2, 0], "to": [1.866, 2.5, 0], "label": "u"}] }
```

---

## The Gradient Vector

Theorem 3 is a dot product in disguise:

> **(7)** $$D_{\mathbf{u}} f(x, y) = f_x(x, y)\,a + f_y(x, y)\,b = \langle f_x(x, y), f_y(x, y)\rangle \cdot \langle a, b\rangle = \langle f_x(x, y), f_y(x, y)\rangle \cdot \mathbf{u}$$

The first vector, built from the partial derivatives, turns up everywhere in multivariable calculus, so it earns a name: the **gradient**, written $\operatorname{grad} f$ or $\nabla f$ (read "del $f$").

> **Definition (8).** If $f$ is a function of two variables $x$ and $y$, the **gradient** of $f$ is the vector function $\nabla f$ defined by
> $$\nabla f(x, y) = \langle f_x(x, y), f_y(x, y) \rangle = \frac{\partial f}{\partial x}\,\mathbf{i} + \frac{\partial f}{\partial y}\,\mathbf{j}$$
> where $\mathbf{i}, \mathbf{j}$ are the standard unit vectors along the $x$- and $y$-axes.

Note the type change: $f$ eats a point and returns a number; $\nabla f$ eats a point and returns a *vector*. You will meet that kind of object again as a "vector field" in Chapter 16.

### Example 3 — Computing a gradient

If $f(x, y) = \sin x + e^{xy}$, then

$$\nabla f(x, y) = \langle f_x, f_y\rangle = \langle \cos x + y e^{xy},\ x e^{xy} \rangle$$

and

$$\nabla f(0, 1) = \langle \cos 0 + 1\cdot e^0,\ 0 \cdot e^0\rangle = \langle 2, 0 \rangle.$$

With this notation, (7) becomes the formula you should memorize:

> **(9)** $$D_{\mathbf{u}} f(x, y) = \nabla f(x, y) \cdot \mathbf{u}$$
> where $\nabla f(x, y)$ is the gradient at the point and $\mathbf{u}$ is a **unit** vector in the direction of travel.

Geometrically, (9) says that $D_{\mathbf{u}} f$ is the **scalar projection** of the gradient onto $\mathbf{u}$ (Section 12.3): how much of $\nabla f$ points your way. The most common error in this section is forgetting to normalize the direction vector first; if you dot with a non-unit $\mathbf{v}$, your answer is off by the factor $|\mathbf{v}|$.

### Example 4 — Direction given by a non-unit vector

Find the directional derivative of $f(x, y) = x^2 y^3 - 4y$ at $(2, -1)$ in the direction of $\mathbf{v} = 2\mathbf{i} + 5\mathbf{j}$.

*Solution.* First the gradient:

$$\nabla f(x, y) = 2xy^3\,\mathbf{i} + (3x^2y^2 - 4)\,\mathbf{j}, \qquad \nabla f(2, -1) = 2(2)(-1)\,\mathbf{i} + (12 - 4)\,\mathbf{j} = -4\,\mathbf{i} + 8\,\mathbf{j}.$$

$\mathbf{v}$ is not a unit vector: $|\mathbf{v}| = \sqrt{4 + 25} = \sqrt{29}$. So we use

$$\mathbf{u} = \frac{\mathbf{v}}{|\mathbf{v}|} = \frac{2}{\sqrt{29}}\,\mathbf{i} + \frac{5}{\sqrt{29}}\,\mathbf{j}.$$

By Equation 9,

$$D_{\mathbf{u}} f(2, -1) = (-4\,\mathbf{i} + 8\,\mathbf{j}) \cdot \left(\frac{2}{\sqrt{29}}\,\mathbf{i} + \frac{5}{\sqrt{29}}\,\mathbf{j}\right) = \frac{-4\cdot 2 + 8 \cdot 5}{\sqrt{29}} = \frac{32}{\sqrt{29}} \approx 5.94.$$

> **Figure 6 — The gradient and the direction vector of Example 4.** Both vectors start at $(2, -1)$: $\nabla f(2, -1) = \langle -4, 8\rangle$ (drawn here at half length) points up and to the left, and $\mathbf{v} = \langle 2, 5 \rangle$ (drawn at half length) points up and to the right. In the book they sit on a contour plot of $f$; the plot below shows the level curve $f = 0$ through $(2, -1)$, which is $y = 0$ together with $y = \pm 2/x$. Notice that $\nabla f$ is perpendicular to the branch $y = -2/x$ through the point, a fact explained in Unit 2.

```plot
{ "title": "Figure 6 — ∇f(2, −1) and v on the level curve f = 0 of x²y³ − 4y", "width": 480, "height": 380, "xRange": [-4, 4], "yRange": [-4, 4],
  "curves": [
    {"fn": "-2/x", "domain": [0.5, 4], "color": "#7a8597", "label": "f = 0"},
    {"fn": "-2/x", "domain": [-4, -0.5], "color": "#7a8597"},
    {"fn": "2/x", "domain": [0.5, 4], "color": "#7a8597"},
    {"fn": "2/x", "domain": [-4, -0.5], "color": "#7a8597"},
    {"fn": "0", "color": "#7a8597"}],
  "arrows": [{"from": [2, -1], "to": [0, 3], "color": "#24603a", "label": "∇f(2, −1)"}, {"from": [2, -1], "to": [3, 1.5], "color": "#1f6fb2", "label": "v"}],
  "points": [{"x": 2, "y": -1, "label": "(2, −1)"}] }
```

---

## Functions of Three Variables

Nothing in the two-variable story used "two" in an essential way.

> **Definition (10).** The **directional derivative** of $f$ at $(x_0, y_0, z_0)$ in the direction of a unit vector $\mathbf{u} = \langle a, b, c\rangle$ is
> $$D_{\mathbf{u}} f(x_0, y_0, z_0) = \lim_{h\to 0} \frac{f(x_0 + ha, y_0 + hb, z_0 + hc) - f(x_0, y_0, z_0)}{h}$$
> if this limit exists. Here $a, b, c$ are the components of the unit direction and $h$ is the distance moved along it.

In vector notation both definitions collapse into one:

> **(11)** $$D_{\mathbf{u}} f(\mathbf{x}_0) = \lim_{h \to 0} \frac{f(\mathbf{x}_0 + h\mathbf{u}) - f(\mathbf{x}_0)}{h}$$
> where $\mathbf{x}_0 = \langle x_0, y_0\rangle$ if $n = 2$ and $\mathbf{x}_0 = \langle x_0, y_0, z_0 \rangle$ if $n = 3$ ($n$ is the number of variables), $\mathbf{u}$ is a unit vector and $h$ a scalar.

This is natural: the line through $\mathbf{x}_0$ in direction $\mathbf{u}$ is $\mathbf{x} = \mathbf{x}_0 + t\mathbf{u}$ (Equation 12.5.1), so $f(\mathbf{x}_0 + h\mathbf{u})$ is the value of $f$ at a point on that line, $h$ units from the start. In this form the definition works in any number of dimensions, which is how it is used in optimization and machine learning, where $f$ might depend on thousands of variables.

For differentiable $f(x, y, z)$ and $\mathbf{u} = \langle a, b, c\rangle$, the proof of Theorem 3 carries over word for word:

> **(12)** $$D_{\mathbf{u}} f(x, y, z) = f_x(x, y, z)\,a + f_y(x, y, z)\,b + f_z(x, y, z)\,c$$

The gradient of a function of three variables is $\nabla f(x, y, z) = \langle f_x(x, y, z), f_y(x, y, z), f_z(x, y, z)\rangle$, or for short

> **(13)** $$\nabla f = \langle f_x, f_y, f_z \rangle = \frac{\partial f}{\partial x}\,\mathbf{i} + \frac{\partial f}{\partial y}\,\mathbf{j} + \frac{\partial f}{\partial z}\,\mathbf{k}$$
> where $\mathbf{i}, \mathbf{j}, \mathbf{k}$ are the standard unit vectors.

and Formula 12 becomes

> **(14)** $$D_{\mathbf{u}} f(x, y, z) = \nabla f(x, y, z) \cdot \mathbf{u}$$

### Example 5 — Gradient and directional derivative in three variables

If $f(x, y, z) = x \sin yz$, (a) find the gradient of $f$ and (b) find the directional derivative of $f$ at $(1, 3, 0)$ in the direction of $\mathbf{v} = \mathbf{i} + 2\mathbf{j} - \mathbf{k}$.

*Solution.* (a) Differentiate with respect to each variable, holding the other two fixed (the Chain Rule supplies the inner factors $z$ and $y$):

$$\nabla f(x, y, z) = \langle f_x, f_y, f_z \rangle = \langle \sin yz,\ xz\cos yz,\ xy \cos yz \rangle.$$

(b) At $(1, 3, 0)$: $yz = 0$, so $\sin yz = 0$ and $\cos yz = 1$, giving $\nabla f(1, 3, 0) = \langle 0, 0, 3 \rangle = 3\mathbf{k}$. The direction vector has length $|\mathbf{v}| = \sqrt{1 + 4 + 1} = \sqrt6$, so

$$\mathbf{u} = \frac{1}{\sqrt6}\,\mathbf{i} + \frac{2}{\sqrt6}\,\mathbf{j} - \frac{1}{\sqrt6}\,\mathbf{k}.$$

Equation 14 gives

$$D_{\mathbf{u}} f(1, 3, 0) = 3\mathbf{k} \cdot \left(\frac{1}{\sqrt6}\,\mathbf{i} + \frac{2}{\sqrt6}\,\mathbf{j} - \frac{1}{\sqrt6}\,\mathbf{k}\right) = 3\left(-\frac{1}{\sqrt6}\right) = -\sqrt{\frac{3}{2}} \approx -1.22.$$

Only the $\mathbf{k}$-component of $\mathbf{u}$ survives the dot product because the gradient points straight along $\mathbf{k}$; the negative sign says $f$ decreases as you move in direction $\mathbf{v}$, which makes sense since $\mathbf{v}$ has a negative $z$-component and $f$ only grows in $z$ at this point.

---

*End of Unit 1 of Section 14.6. Unit 2 covers maximizing the directional derivative, tangent planes to level surfaces, and the significance of the gradient (Theorem 15, Examples 6–8, Figures 7–13).*
