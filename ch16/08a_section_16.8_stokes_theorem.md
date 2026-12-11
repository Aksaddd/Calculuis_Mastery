# Section 16.8 — Stokes' Theorem

*Covers pp. 1092–1096 of the book (PDF pp. 1120–1124). This unit states Stokes' Theorem, shows that Green's Theorem is its flat special case, proves it for surfaces that are graphs, works both examples, and then uses the theorem to explain what curl actually measures. Examples 1–2.*

---

## From Green to Stokes

Green's Theorem (Section 16.4) tied a double integral over a plane region $D$ to a line integral around the edge of $D$. Stokes' Theorem keeps the same shape but lets the region bend into space: the region becomes a surface $S$ (curved, sitting in $\mathbb{R}^3$), and its edge becomes a space curve $C$. The left side is still "a derivative of $F$ integrated over the inside"; the right side is still "$F$ itself integrated around the edge".

The one genuinely new ingredient is **orientation**. A surface in space has two sides, so before the theorem can say anything you must choose a unit normal $\mathbf{n}$ (Section 16.7), and that choice dictates which way to walk around $C$.

**Positive orientation of the boundary.** Walk along $C$ with your head pointing in the direction of $\mathbf{n}$. The direction of travel is *positive* if the surface is always on your left. This is the right-hand rule in disguise: curl the fingers of your right hand in the direction of travel along $C$ and your thumb points along $\mathbf{n}$.

> **Figure 1 — An oriented surface and its positively oriented boundary.** A dome-shaped surface $S$ rises above the $xy$-plane (axes $x$, $y$, $z$ drawn from the origin $0$). Several unit normal vectors $\mathbf{n}$ point up and outward from the dome. Its rim is the closed curve $C$, with an arrow showing the direction of travel: counterclockwise when viewed from above, so that a walker with head along $\mathbf{n}$ keeps $S$ on the left.

```plot
{ "type": "3d", "title": "Figure 1 — oriented surface S, normal n, boundary C", "width": 480, "height": 380,
  "box": {"x": [-1.6, 1.6], "y": [-1.6, 1.6], "z": [0, 2.4]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v*cos(u)", "y": "v*sin(u)", "z": "0.6 + 1.4*(1 - v*v)", "u": [0, 6.2832], "v": [0, 1.2], "grid": 22, "color": "#7fb3d5"}],
  "curves3d": [{"x": "1.2*cos(t)", "y": "1.2*sin(t)", "z": "0.6 + 1.4*(1 - 1.44)", "t": [0, 6.2832], "color": "#b04a2f"}],
  "vectors3d": [{"from": [0, 0, 2.0], "to": [0, 0, 2.6], "label": "n"},
                {"from": [0.8, 0, 1.104], "to": [1.15, 0, 1.25], "label": "n"},
                {"from": [-0.8, 0, 1.104], "to": [-1.15, 0, 1.25]}],
  "points3d": [{"at": [0, -1.2, -0.016], "label": "C"}, {"at": [0.3, 0.3, 1.9], "label": "S"}] }
```

> **Stokes' Theorem.** Let $S$ be an oriented piecewise-smooth surface that is bounded by a simple, closed, piecewise-smooth boundary curve $C$ with positive orientation. Let $\mathbf{F}$ be a vector field whose components have continuous partial derivatives on an open region in $\mathbb{R}^3$ that contains $S$. Then
> $$\int_C \mathbf{F}\cdot d\mathbf{r} = \iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$$

What every symbol means:

- $S$ is the surface; $C$ is its boundary curve, traversed in the positive direction just defined.
- $\mathbf{F} = P\,\mathbf{i} + Q\,\mathbf{j} + R\,\mathbf{k}$ is the vector field; $P, Q, R$ are its component functions of $(x, y, z)$.
- $\mathbf{r}$ is a position vector tracing $C$, so $d\mathbf{r}$ is the infinitesimal displacement along $C$.
- $\operatorname{curl}\mathbf{F} = \nabla\times\mathbf{F}$ (Section 16.5).
- $d\mathbf{S} = \mathbf{n}\,dS$, where $\mathbf{n}$ is the chosen unit normal on $S$ and $dS$ is the element of surface area.

Because $\int_C \mathbf{F}\cdot d\mathbf{r} = \int_C \mathbf{F}\cdot\mathbf{T}\,ds$ (with $\mathbf{T}$ the unit tangent to $C$ and $s$ arc length) and $\iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S} = \iint_S \operatorname{curl}\mathbf{F}\cdot\mathbf{n}\,dS$, the theorem reads in words:

*the line integral around the boundary of the **tangential** component of $\mathbf{F}$ equals the surface integral of the **normal** component of $\operatorname{curl}\mathbf{F}$.*

> **Note — History.** The theorem carries the name of the Irish mathematical physicist Sir George Stokes (1819–1903), Lucasian Professor at Cambridge (Newton's old chair), known for his work on fluids and light. It was actually found by William Thomson (Lord Kelvin, 1824–1907), who wrote it to Stokes in a letter in 1850; Stokes then set it as a Cambridge examination question in 1854. Whether any student proved it is not recorded.

Writing $\partial S$ for the positively oriented boundary curve of $S$, the theorem takes its most compact form:

> **Equation (1).**
> $$\iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S} = \int_{\partial S}\mathbf{F}\cdot d\mathbf{r}$$

### The family resemblance

Put the three big theorems side by side:

| Theorem | Left side: derivative integrated over the inside | Right side: function evaluated on the boundary |
|---|---|---|
| Fundamental Theorem of Calculus | $\int_a^b F'(x)\,dx$ | $F(b) - F(a)$ |
| Green's Theorem | $\iint_D \left(\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}\right) dA$ | $\int_C P\,dx + Q\,dy$ |
| Stokes' Theorem | $\iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$ | $\int_{\partial S}\mathbf{F}\cdot d\mathbf{r}$ |

Here $a, b$ are the endpoints of an interval, $F'$ the derivative of $F$, $D$ a plane region with boundary $C$, and $P, Q$ the components of a plane field. In each row curl (or $Q_x - P_y$, or $F'$) is "a sort of derivative", and the right side only sees the field on the boundary. In more advanced courses all of these become one statement, $\int_{\partial M}\omega = \int_M d\omega$, the generalized Stokes theorem for differential forms.

### Green's Theorem is the flat case

Suppose $S$ is flat, lies in the $xy$-plane, and is oriented upward. Then $\mathbf{n} = \mathbf{k}$, $dS = dA$, and the surface integral is just a double integral over the region $S$:

$$\int_C \mathbf{F}\cdot d\mathbf{r} = \iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S} = \iint_S (\operatorname{curl}\mathbf{F})\cdot\mathbf{k}\,dA$$

That is exactly the vector form of Green's Theorem (Equation 16.5.12). So Green's Theorem is not a separate fact; it is Stokes' Theorem for a surface that happens to be a piece of the plane. Also note that $(\operatorname{curl}\mathbf{F})\cdot\mathbf{k} = Q_x - P_y$, the familiar Green integrand.

---

## Proof of a special case

The general theorem needs machinery beyond this course, but when $S$ is the graph of a function and everything is smooth, the proof reduces to Green's Theorem plus the Chain Rule.

**Set-up.** Assume $S$ is $z = g(x, y)$ for $(x, y) \in D$, where $g$ has continuous second-order partial derivatives and $D$ is a simple plane region whose boundary $C_1$ is the "shadow" of $C$. Orient $S$ upward; then the positive direction on $C$ lies directly above the positive (counterclockwise) direction on $C_1$. Write $\mathbf{F} = P\,\mathbf{i} + Q\,\mathbf{j} + R\,\mathbf{k}$ with continuous partials.

> **Figure 2 — A graph surface and its shadow.** The surface $S$, given by $z = g(x, y)$, hangs above a region $D$ in the $xy$-plane. An upward normal $\mathbf{n}$ is drawn on $S$. The boundary $C$ of $S$ lies directly above the boundary $C_1$ of $D$, and both are traversed counterclockwise as seen from above.

```plot
{ "type": "3d", "title": "Figure 2 — S: z = g(x, y) over D; C above C₁", "width": 480, "height": 380,
  "box": {"x": [-1.6, 1.6], "y": [-1.6, 1.6], "z": [0, 3]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v*cos(u)", "y": "v*sin(u)", "z": "1.6 + 0.5*v*cos(u) - 0.3*v*v*sin(u)", "u": [0, 6.2832], "v": [0, 1.2], "grid": 22, "color": "#7fb3d5"},
                    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "0", "u": [0, 6.2832], "v": [0, 1.2], "grid": 10, "color": "#e8d8a8"}],
  "curves3d": [{"x": "1.2*cos(t)", "y": "1.2*sin(t)", "z": "1.6 + 0.6*cos(t) - 0.432*sin(t)", "t": [0, 6.2832], "color": "#b04a2f"},
               {"x": "1.2*cos(t)", "y": "1.2*sin(t)", "z": "0", "t": [0, 6.2832], "color": "#2f7a4a"}],
  "vectors3d": [{"from": [0, 0, 1.6], "to": [-0.25, 0, 2.3], "label": "n"}],
  "points3d": [{"at": [0, -1.2, 2.03], "label": "C"}, {"at": [0, -1.2, 0], "label": "C₁"}, {"at": [0.3, 0.3, 0], "label": "D"}, {"at": [0.5, 0.5, 1.8], "label": "S"}] }
```

**Step 1: the surface side.** Because $S$ is a graph, Formula 16.7.10 applies with $\mathbf{F}$ replaced by $\operatorname{curl}\mathbf{F}$. Recall that formula: for an upward graph, $\iint_S \mathbf{G}\cdot d\mathbf{S} = \iint_D (-G_1 g_x - G_2 g_y + G_3)\,dA$, where $G_1, G_2, G_3$ are the components of $\mathbf{G}$. With $\mathbf{G} = \operatorname{curl}\mathbf{F} = (R_y - Q_z)\,\mathbf{i} + (P_z - R_x)\,\mathbf{j} + (Q_x - P_y)\,\mathbf{k}$ we get

> **Equation (2).**
> $$\iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S} = \iint_D\left[-\left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z}\right)\frac{\partial z}{\partial x} - \left(\frac{\partial P}{\partial z} - \frac{\partial R}{\partial x}\right)\frac{\partial z}{\partial y} + \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\right] dA$$

where the partials of $P, Q, R$ are evaluated at $(x, y, g(x, y))$ and $z = g(x, y)$.

**Step 2: the line side.** If $x = x(t)$, $y = y(t)$, $a \le t \le b$ parametrizes $C_1$, then

$$x = x(t) \qquad y = y(t) \qquad z = g(x(t), y(t)) \qquad a \le t \le b$$

parametrizes $C$. By the Chain Rule, $\dfrac{dz}{dt} = \dfrac{\partial z}{\partial x}\dfrac{dx}{dt} + \dfrac{\partial z}{\partial y}\dfrac{dy}{dt}$, so

$$\begin{aligned}
\int_C \mathbf{F}\cdot d\mathbf{r} &= \int_a^b\left(P\frac{dx}{dt} + Q\frac{dy}{dt} + R\frac{dz}{dt}\right)dt\\
&= \int_a^b\left[P\frac{dx}{dt} + Q\frac{dy}{dt} + R\left(\frac{\partial z}{\partial x}\frac{dx}{dt} + \frac{\partial z}{\partial y}\frac{dy}{dt}\right)\right]dt\\
&= \int_a^b\left[\left(P + R\frac{\partial z}{\partial x}\right)\frac{dx}{dt} + \left(Q + R\frac{\partial z}{\partial y}\right)\frac{dy}{dt}\right]dt\\
&= \int_{C_1}\left(P + R\frac{\partial z}{\partial x}\right)dx + \left(Q + R\frac{\partial z}{\partial y}\right)dy\\
&= \iint_D\left[\frac{\partial}{\partial x}\left(Q + R\frac{\partial z}{\partial y}\right) - \frac{\partial}{\partial y}\left(P + R\frac{\partial z}{\partial x}\right)\right]dA
\end{aligned}$$

The last step is Green's Theorem on $D$. The trick is that the space curve's line integral has been rewritten as a *plane* line integral around $C_1$, with modified coefficients.

**Step 3: expand with the Chain Rule.** Now $P, Q, R$ depend on $x, y, z$ and $z$ depends on $x, y$, so for instance $\dfrac{\partial}{\partial x}[Q(x, y, g(x, y))] = Q_x + Q_z\,z_x$. Expanding both brackets (and using the product rule on $R\,z_y$ and $R\,z_x$):

$$\int_C \mathbf{F}\cdot d\mathbf{r} = \iint_D\left[\left(\frac{\partial Q}{\partial x} + \frac{\partial Q}{\partial z}\frac{\partial z}{\partial x} + \frac{\partial R}{\partial x}\frac{\partial z}{\partial y} + \frac{\partial R}{\partial z}\frac{\partial z}{\partial x}\frac{\partial z}{\partial y} + R\frac{\partial^2 z}{\partial x\,\partial y}\right) - \left(\frac{\partial P}{\partial y} + \frac{\partial P}{\partial z}\frac{\partial z}{\partial y} + \frac{\partial R}{\partial y}\frac{\partial z}{\partial x} + \frac{\partial R}{\partial z}\frac{\partial z}{\partial y}\frac{\partial z}{\partial x} + R\frac{\partial^2 z}{\partial y\,\partial x}\right)\right]dA$$

Four terms cancel in pairs: the two $R_z\,z_x z_y$ terms, and the two $R\,z_{xy}$ terms (equal by Clairaut's Theorem, which is exactly why $g$ needs continuous second partials). The six survivors are

$$\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} + \left(\frac{\partial Q}{\partial z} - \frac{\partial R}{\partial y}\right)\frac{\partial z}{\partial x} + \left(\frac{\partial R}{\partial x} - \frac{\partial P}{\partial z}\right)\frac{\partial z}{\partial y}$$

which is term-for-term the integrand of Equation 2. Therefore

$$\int_C \mathbf{F}\cdot d\mathbf{r} = \iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S} \qquad\blacksquare$$

*Why this proof is worth following once:* it shows that Stokes' Theorem is Green's Theorem "lifted" onto a surface, with the Chain Rule doing the bookkeeping for the tilt of the surface. Nothing deeper is going on for graphs.

---

## Using Stokes' Theorem: line integral → surface integral

### Example 1 — A tilted ellipse

Evaluate $\int_C \mathbf{F}\cdot d\mathbf{r}$, where $\mathbf{F}(x, y, z) = -y^2\,\mathbf{i} + x\,\mathbf{j} + z^2\,\mathbf{k}$ and $C$ is the curve of intersection of the plane $y + z = 2$ and the cylinder $x^2 + y^2 = 1$. (Orient $C$ counterclockwise when viewed from above.)

> **Figure 3 — The ellipse $C$ and the flat surface $S$ it bounds.** The vertical cylinder $x^2 + y^2 = 1$ is cut by the slanted plane $y + z = 2$. The cut is an ellipse $C$, highest at $y = -1$ ($z = 3$) and lowest at $y = 1$ ($z = 1$). The flat elliptical piece of the plane inside the cylinder is $S$. Below it, in the $xy$-plane, is its projection $D$, the unit disk.

```plot
{ "type": "3d", "title": "Figure 3 — C: y + z = 2 meets x² + y² = 1; S and D", "width": 480, "height": 400,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 3.4]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 3.3], "grid": 20, "color": "#d9d4c4"},
                    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "2 - v*sin(u)", "u": [0, 6.2832], "v": [0, 1], "grid": 16, "color": "#7fb3d5"},
                    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "0", "u": [0, 6.2832], "v": [0, 1], "grid": 8, "color": "#e8d8a8"}],
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "2 - sin(t)", "t": [0, 6.2832], "color": "#b04a2f"}],
  "points3d": [{"at": [1, 0, 2], "label": "C"}, {"at": [0, 0, 2], "label": "S"}, {"at": [0, 0, 0], "label": "D"}] }
```

*Solution.* You could parametrize $C$ and grind out the line integral, but Stokes' Theorem is easier. First the curl:

$$\operatorname{curl}\mathbf{F} = \begin{vmatrix}\mathbf{i} & \mathbf{j} & \mathbf{k}\\[2pt] \dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z}\\[6pt] -y^2 & x & z^2\end{vmatrix} = (0 - 0)\,\mathbf{i} - (0 - 0)\,\mathbf{j} + \left(1 - (-2y)\right)\mathbf{k} = (1 + 2y)\,\mathbf{k}$$

Many surfaces have $C$ as boundary (any cap stretched over the ellipse), and the theorem allows any of them. The most convenient is the flat elliptical region $S$ in the plane $y + z = 2$ bounded by $C$. Orienting $S$ upward gives $C$ its counterclockwise-from-above direction, as required.

$S$ is the graph of $z = g(x, y) = 2 - y$ over $D = \{x^2 + y^2 \le 1\}$. By Formula 16.7.10 with $\mathbf{G} = \operatorname{curl}\mathbf{F} = 0\,\mathbf{i} + 0\,\mathbf{j} + (1 + 2y)\,\mathbf{k}$, the integrand is $-0\cdot g_x - 0\cdot g_y + (1 + 2y) = 1 + 2y$. Notice that the tilt of the plane does not even enter, because the curl has no $\mathbf{i}$ or $\mathbf{j}$ part. Switching to polar coordinates ($x = r\cos\theta$, $y = r\sin\theta$, $dA = r\,dr\,d\theta$):

$$\begin{aligned}
\int_C \mathbf{F}\cdot d\mathbf{r} = \iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S} &= \iint_D (1 + 2y)\,dA = \int_0^{2\pi}\!\!\int_0^1 (1 + 2r\sin\theta)\,r\,dr\,d\theta\\
&= \int_0^{2\pi}\left[\frac{r^2}{2} + 2\,\frac{r^3}{3}\sin\theta\right]_0^1 d\theta = \int_0^{2\pi}\left(\tfrac12 + \tfrac23\sin\theta\right)d\theta\\
&= \tfrac12(2\pi) + 0 = \pi
\end{aligned}$$

The $\sin\theta$ term integrates to zero over a full period (equivalently, $\iint_D y\,dA = 0$ by symmetry of the disk), so only the area of $D$ times $1$ survives.

**Trap.** The answer is *not* "area of the ellipse $S$". The integrand $(\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS$ already accounts for the tilt; after projecting, you integrate over the disk $D$.

---

## Using Stokes' Theorem: surface integral → line integral

### Example 2 — A spherical cap

Use Stokes' Theorem to compute $\iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$, where $\mathbf{F}(x, y, z) = xz\,\mathbf{i} + yz\,\mathbf{j} + xy\,\mathbf{k}$ and $S$ is the part of the sphere $x^2 + y^2 + z^2 = 4$ that lies inside the cylinder $x^2 + y^2 = 1$ and above the $xy$-plane.

> **Figure 4 — The cap $S$ cut from the sphere by the cylinder.** The sphere $x^2 + y^2 + z^2 = 4$ (radius 2) and the cylinder $x^2 + y^2 = 1$ (radius 1). The part of the upper sphere inside the cylinder is a small cap $S$ near the north pole $(0, 0, 2)$. Its boundary $C$ is the horizontal circle of radius 1 at height $z = \sqrt3 \approx 1.73$.

```plot
{ "type": "3d", "title": "Figure 4 — cap of x² + y² + z² = 4 inside x² + y² = 1", "width": 480, "height": 400,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [0, 2.2]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 1.732], "grid": 18, "color": "#d9d4c4"},
                    {"x": "2*sin(v)*cos(u)", "y": "2*sin(v)*sin(u)", "z": "2*cos(v)", "u": [0, 6.2832], "v": [0.5236, 1.5708], "grid": 18, "color": "#eef2f6"},
                    {"x": "2*sin(v)*cos(u)", "y": "2*sin(v)*sin(u)", "z": "2*cos(v)", "u": [0, 6.2832], "v": [0, 0.5236], "grid": 14, "color": "#7fb3d5"}],
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "1.732", "t": [0, 6.2832], "color": "#b04a2f"}],
  "points3d": [{"at": [1, 0, 1.732], "label": "C"}, {"at": [0, 0, 2], "label": "S"}] }
```

*Solution.* **Find the boundary.** On $C$ both equations hold. Subtracting $x^2 + y^2 = 1$ from $x^2 + y^2 + z^2 = 4$ gives $z^2 = 3$, so $z = \sqrt3$ (we are above the $xy$-plane). Hence $C$ is the circle $x^2 + y^2 = 1$, $z = \sqrt3$. With $S$ oriented outward (upward at the top), positive orientation is counterclockwise from above:

$$\mathbf{r}(t) = \cos t\,\mathbf{i} + \sin t\,\mathbf{j} + \sqrt3\,\mathbf{k}, \qquad 0 \le t \le 2\pi$$

so

$$\mathbf{r}'(t) = -\sin t\,\mathbf{i} + \cos t\,\mathbf{j}$$

Substituting $x = \cos t$, $y = \sin t$, $z = \sqrt3$ into $\mathbf{F}$:

$$\mathbf{F}(\mathbf{r}(t)) = \sqrt3\cos t\,\mathbf{i} + \sqrt3\sin t\,\mathbf{j} + \cos t\sin t\,\mathbf{k}$$

**Apply the theorem.**

$$\begin{aligned}
\iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S} = \int_C \mathbf{F}\cdot d\mathbf{r} &= \int_0^{2\pi}\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt\\
&= \int_0^{2\pi}\left(-\sqrt3\cos t\sin t + \sqrt3\sin t\cos t\right)dt\\
&= \sqrt3\int_0^{2\pi} 0\,dt = 0
\end{aligned}$$

On the circle, $\mathbf{F}$'s horizontal part is $\sqrt3(\cos t, \sin t)$, which points radially outward, perpendicular to the direction of travel. No tangential component, no circulation.

---

## Independence of surface

Example 2 is remarkable: we computed a surface integral using only the values of $\mathbf{F}$ on the edge $C$. So *any* other oriented surface with the same oriented boundary gives the same number. In general, if $S_1$ and $S_2$ are oriented surfaces with the same oriented boundary curve $C$, both satisfying the hypotheses of Stokes' Theorem, then

> **Equation (3).**
> $$\iint_{S_1}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S} = \int_C \mathbf{F}\cdot d\mathbf{r} = \iint_{S_2}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$$

Here $S_1, S_2$ are the two surfaces, $C$ their common boundary, and $\mathbf{F}$ any field with continuous partials on a region containing both. Use it when one surface is ugly and the other is easy: in Example 2 you could replace the cap by the flat disk $x^2 + y^2 \le 1$, $z = \sqrt3$, oriented upward. (Exercises 1, 5 and 6 are built on this idea.) This is the "curl version" of path independence: curl fields have surface-independent flux, just as gradient fields have path-independent line integrals.

---

## What curl measures: circulation

Let $\mathbf{v}$ be the velocity field of a fluid and $C$ an oriented closed curve. The line integral

$$\int_C \mathbf{v}\cdot d\mathbf{r} = \int_C \mathbf{v}\cdot\mathbf{T}\,ds$$

adds up $\mathbf{v}\cdot\mathbf{T}$, the component of the velocity along the unit tangent $\mathbf{T}$ to $C$ ($s$ is arc length). The more closely $\mathbf{v}$ lines up with $\mathbf{T}$, the bigger the contribution. So this integral measures the tendency of the fluid to move around $C$; it is called the **circulation** of $\mathbf{v}$ around $C$.

> **Figure 5 — Positive and negative circulation.** Two copies of a closed curve $C$ traversed counterclockwise, with unit tangent $\mathbf{T}$ marked. (a) The velocity vectors $\mathbf{v}$ point roughly along $\mathbf{T}$: $\int_C \mathbf{v}\cdot d\mathbf{r} > 0$, positive circulation. (b) The velocity vectors point roughly against $\mathbf{T}$: $\int_C \mathbf{v}\cdot d\mathbf{r} < 0$, negative circulation.

```plot
{ "title": "Figure 5(a) — ∫C v · dr > 0, positive circulation", "width": 420, "height": 300, "xRange": [-3, 3], "yRange": [-2.2, 2.2],
  "curves": [{"param": {"x": "2*cos(t)", "y": "1.3*sin(t)"}, "t": [0, 6.2832], "color": "#1f2430", "arrow": true, "label": "C"}],
  "arrows": [{"from": [2, 0], "to": [2, 0.9], "color": "#b04a2f", "label": "T"},
             {"from": [0, 1.3], "to": [-1.1, 1.45], "color": "#1f6fb2", "label": "v"},
             {"from": [-2, 0], "to": [-2.05, -1.0], "color": "#1f6fb2", "label": "v"},
             {"from": [0, -1.3], "to": [1.1, -1.4], "color": "#1f6fb2", "label": "v"},
             {"from": [1.414, 0.92], "to": [0.6, 1.5], "color": "#1f6fb2", "label": "v"}],
  "annotations": [{"x": 0, "y": 0, "text": "C"}] }
```

```plot
{ "title": "Figure 5(b) — ∫C v · dr < 0, negative circulation", "width": 420, "height": 300, "xRange": [-3, 3], "yRange": [-2.2, 2.2],
  "curves": [{"param": {"x": "2*cos(t)", "y": "1.3*sin(t)"}, "t": [0, 6.2832], "color": "#1f2430", "arrow": true, "label": "C"}],
  "arrows": [{"from": [2, 0], "to": [2, 0.9], "color": "#b04a2f", "label": "T"},
             {"from": [0, 1.3], "to": [1.1, 1.15], "color": "#1f6fb2", "label": "v"},
             {"from": [-2, 0], "to": [-1.95, 1.0], "color": "#1f6fb2", "label": "v"},
             {"from": [0, -1.3], "to": [-1.1, -1.2], "color": "#1f6fb2", "label": "v"},
             {"from": [1.414, -0.92], "to": [2.0, 0.1], "color": "#1f6fb2", "label": "v"}],
  "annotations": [{"x": 0, "y": 0, "text": "C"}] }
```

Now shrink the curve. Fix a point $P_0(x_0, y_0, z_0)$ in the fluid and let $S_a$ be a small disk of radius $a$ centred at $P_0$, with unit normal $\mathbf{n}$ and boundary circle $C_a$. Because $\operatorname{curl}\mathbf{v}$ is continuous, $(\operatorname{curl}\mathbf{v})(P) \approx (\operatorname{curl}\mathbf{v})(P_0)$ for every $P$ on $S_a$. Stokes' Theorem then gives

$$\int_{C_a}\mathbf{v}\cdot d\mathbf{r} = \iint_{S_a}\operatorname{curl}\mathbf{v}\cdot d\mathbf{S} = \iint_{S_a}\operatorname{curl}\mathbf{v}\cdot\mathbf{n}\,dS \approx \iint_{S_a}\operatorname{curl}\mathbf{v}(P_0)\cdot\mathbf{n}(P_0)\,dS = \operatorname{curl}\mathbf{v}(P_0)\cdot\mathbf{n}(P_0)\,\pi a^2$$

(the last integrand is a constant, and $\pi a^2$ is the area of $S_a$). The approximation improves as $a \to 0$, giving

> **Equation (4).**
> $$\operatorname{curl}\mathbf{v}(P_0)\cdot\mathbf{n}(P_0) = \lim_{a \to 0}\frac{1}{\pi a^2}\int_{C_a}\mathbf{v}\cdot d\mathbf{r}$$

Read every piece: $\mathbf{v}$ is the velocity field, $P_0$ the point, $\mathbf{n}(P_0)$ the unit normal (the axis) of the tiny disk $S_a$, $a$ the disk's radius, $C_a$ its boundary circle oriented by $\mathbf{n}$, and $\pi a^2$ the disk's area. So $\operatorname{curl}\mathbf{v}\cdot\mathbf{n}$ is **circulation per unit area** around the axis $\mathbf{n}$: a measure of how strongly the fluid swirls about that axis. Since a dot product with a unit vector is largest when the vector is parallel to it, the swirl is greatest about the axis parallel to $\operatorname{curl}\mathbf{v}$, and its maximum value is $|\operatorname{curl}\mathbf{v}|$.

> **Figure 6 — A paddle wheel in the fluid.** A tiny paddle wheel is placed in the fluid at a point $P$, its axle along a unit vector $\mathbf{n}$. The vector $\operatorname{curl}\mathbf{v}$ is drawn at $P$. The wheel spins fastest when its axle is parallel to $\operatorname{curl}\mathbf{v}$; with the axle perpendicular to $\operatorname{curl}\mathbf{v}$ it does not spin at all. The plot shows a small disk $S_a$ (the wheel's sweep) around $P$, its boundary circle $C_a$, and the vector $\operatorname{curl}\mathbf{v}$ along the axle.

```plot
{ "type": "3d", "title": "Figure 6 — paddle wheel: axle along curl v", "width": 420, "height": 360,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-1, 2]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v*cos(u)", "y": "v*sin(u)", "z": "0", "u": [0, 6.2832], "v": [0, 1], "grid": 12, "color": "#7fb3d5"},
                    {"x": "v*cos(u)", "y": "0", "z": "v*sin(u)", "u": [0, 6.2832], "v": [0, 0.9], "grid": 2, "color": "#e8d8a8"},
                    {"x": "0", "y": "v*cos(u)", "z": "v*sin(u)", "u": [0, 6.2832], "v": [0, 0.9], "grid": 2, "color": "#e8d8a8"}],
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "0", "t": [0, 6.2832], "color": "#b04a2f"}],
  "vectors3d": [{"from": [0, 0, 0], "to": [0, 0, 1.8], "label": "curl v"}],
  "points3d": [{"at": [0, 0, 0], "label": "P"}, {"at": [1, 0, 0], "label": "Cₐ"}] }
```

**Commentary.** Equation 4 is the coordinate-free definition of curl that physicists use: pick an axis, measure circulation around a tiny loop perpendicular to it, divide by the loop's area. It explains why a field can have nonzero curl even when the flow lines are straight (a shear flow, where faster layers on one side turn the paddle wheel) and zero curl even when the flow lines are circles (the "irrotational vortex" $\mathbf{v} = (-y\,\mathbf{i} + x\,\mathbf{j})/(x^2 + y^2)$ away from the axis). In meteorology and oceanography $\operatorname{curl}\mathbf{v}$ is called **vorticity**; in electromagnetism Stokes' Theorem turns Faraday's law $\operatorname{curl}\mathbf{E} = -\partial\mathbf{B}/\partial t$ into the statement that the voltage around a loop equals minus the rate of change of magnetic flux through any surface spanning it, which is how generators and transformers work.

---

## Curl-free fields are conservative

Stokes' Theorem also proves Theorem 16.5.4: *if $\operatorname{curl}\mathbf{F} = \mathbf{0}$ on all of $\mathbb{R}^3$, then $\mathbf{F}$ is conservative.*

From Theorems 16.3.3 and 16.3.4, $\mathbf{F}$ is conservative as soon as $\int_C \mathbf{F}\cdot d\mathbf{r} = 0$ for every closed path $C$. Given a simple closed $C$, suppose we can find an orientable surface $S$ with boundary $C$ (this is always possible, but proving it takes advanced techniques). Then

$$\int_C \mathbf{F}\cdot d\mathbf{r} = \iint_S \operatorname{curl}\mathbf{F}\cdot d\mathbf{S} = \iint_S \mathbf{0}\cdot d\mathbf{S} = 0$$

A closed curve that crosses itself can be split into finitely many simple closed curves; each contributes 0, so the sum is 0 for every closed curve. Hence $\mathbf{F}$ is conservative.

**Why "all of $\mathbb{R}^3$" matters.** The argument needs $S$ to lie where $\mathbf{F}$ is smooth. If the domain has a hole (for example, $\mathbf{F}$ is undefined on the $z$-axis), a loop around the hole may bound no surface inside the domain, and the conclusion can fail: the vortex field mentioned above has zero curl yet circulation $2\pi$ around the unit circle. The precise requirement is a simply-connected domain, the 3-D analogue of the condition in Section 16.3.

---

## Writing Project — Three Men and Two Theorems

At the end of the section Stewart proposes a report on the history of Green's and Stokes' Theorems and the roles of George Green, William Thomson (Lord Kelvin) and George Stokes. The report should:

- explain how the two theorems are related (as in the table above: Green is the flat case of Stokes);
- describe who discovered what and how the results became widely known (Thomson's 1850 letter and Stokes' 1854 exam question, and Green's privately printed 1828 essay, which Thomson rediscovered and publicized);
- show how both arose from electricity and magnetism and were later used for fluid flow and other physical problems.

The project page shows a stained-glass window at Cambridge honouring Green. Stewart's suggested sources are the *Dictionary of Scientific Biography* (Gillispie, ed.), biographies of Green (Cannell), Stokes (Hutchinson) and Kelvin (Thompson), articles by Grattan-Guinness and Gray, and the histories of Katz and Kline.

> **Figure — Stained-glass window honouring George Green.** A photograph of a circular stained-glass window at Gonville and Caius College, Cambridge, dedicated to Green, with his theorem's integrals worked into the design. (Photograph; not plotted.)

---

*End of Unit 1 of Section 16.8. Unit 2 covers the exercises (1–20).*
