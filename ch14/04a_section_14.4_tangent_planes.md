# Section 14.4 — Tangent Planes and Linear Approximations

*Covers pp. 892–896 of the book (PDF pp. 920–924). This unit builds the tangent plane to a graph $z = f(x, y)$, turns it into the linearization of $f$, and makes precise what "differentiable" means for a function of two variables. Examples 1–3.*

---

## The big idea

In one variable, the single most useful fact about a differentiable function is that it is *locally straight*: zoom in on its graph at a point and the curve becomes indistinguishable from its tangent line, so near that point you may replace $f$ by a linear function (Section 3.10). This section runs the same programme one dimension up. Zoom in on the graph of a well-behaved $f(x, y)$ and the surface flattens out into a plane, the **tangent plane**; replacing $f$ by the linear function whose graph is that plane gives the **linear approximation**. Finally the differential $dy = f'(x)\,dx$ gets a two-variable cousin, the total differential $dz$.

Keep the one-variable picture in your head the whole time. Almost every formula in this section is the one-variable formula with one extra term per extra variable.

---

## Tangent Planes

Let $S$ be the surface $z = f(x, y)$, where $f$ has continuous first partial derivatives, and let $P(x_0, y_0, z_0)$ be a point on $S$. Slice $S$ with the two vertical planes through $P$:

- the plane $y = y_0$ cuts $S$ in a curve $C_1$;
- the plane $x = x_0$ cuts $S$ in a curve $C_2$.

Both curves pass through $P$. Call their tangent lines at $P$ $T_1$ and $T_2$. The **tangent plane** to $S$ at $P$ is defined as the plane containing both $T_1$ and $T_2$.

> **Figure 1 — The tangent plane contains the tangent lines $T_1$ and $T_2$.** A surface $S$ above the first quadrant of the $xy$-plane with a point $P$ on it. The trace $C_1$ (in the plane $y = y_0$, running in the $x$-direction) and the trace $C_2$ (in the plane $x = x_0$, running in the $y$-direction) cross at $P$. The tangent lines $T_1$ and $T_2$ to those traces at $P$ are drawn; the tangent plane is the plane they span. Below, the surface is $z = 5 - \tfrac12 x^2 - y^2$ and $P = (1, 1, 3.5)$, so $T_1$ has slope $f_x = -1$ and $T_2$ has slope $f_y = -2$.

```plot
{ "type": "3d", "title": "Figure 1 — Tangent lines T₁, T₂ and the plane they span", "width": 480, "height": 380,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 5.5]},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [
    {"fn": "5 - 0.5*x*x - y*y", "x": [0, 2], "y": [0, 2], "grid": 22, "color": "#5b8fd1"},
    {"fn": "3.5 - (x - 1) - 2*(y - 1)", "x": [0.6, 1.4], "y": [0.7, 1.3], "grid": 6, "color": "#e3b04b"}
  ],
  "curves3d": [
    {"x": "t", "y": "1", "z": "4 - 0.5*t*t", "t": [0, 2], "color": "#1f6fb2"},
    {"x": "1", "y": "t", "z": "4.5 - t*t", "t": [0, 2], "color": "#2f8f4a"},
    {"x": "1 + t", "y": "1", "z": "3.5 - t", "t": [-0.8, 0.8], "color": "#24603a"},
    {"x": "1", "y": "1 + t", "z": "3.5 - 2*t", "t": [-0.6, 0.6], "color": "#7a3fa0"}
  ],
  "points3d": [{"at": [1, 1, 3.5], "label": "P"}, {"at": [1.8, 1, 2.7], "label": "T₁"}, {"at": [1, 1.6, 2.3], "label": "T₂"}] }
```

Why define it with only two lines? Because it turns out to be enough. In Section 14.6 you will see that if $C$ is *any* curve lying on $S$ and passing through $P$, its tangent line at $P$ also lies in this plane. So you can think of the tangent plane as the collection of all tangent lines at $P$ to curves drawn on the surface through $P$, and it is the plane that hugs $S$ most closely near $P$.

### Finding its equation

By Equation 12.5.7, every plane through $P(x_0, y_0, z_0)$ has an equation
$$A(x - x_0) + B(y - y_0) + C(z - z_0) = 0.$$
The tangent plane to a graph is not vertical, so $C \neq 0$; divide by $C$ and put $a = -A/C$, $b = -B/C$:

$$\textbf{(1)}\qquad z - z_0 = a(x - x_0) + b(y - y_0)$$

Here $a$ and $b$ are the two unknown "slopes" of the plane. Pin them down by slicing:

- Set $y = y_0$ in (1): $z - z_0 = a(x - x_0)$, $y = y_0$. That is a line in point-slope form with slope $a$, and it must be $T_1$. But Section 14.3 says the slope of $T_1$ is $f_x(x_0, y_0)$. So $a = f_x(x_0, y_0)$.
- Set $x = x_0$: $z - z_0 = b(y - y_0)$ must be $T_2$, so $b = f_y(x_0, y_0)$.

> **(2) Tangent plane to a graph.** Suppose $f$ has continuous partial derivatives. An equation of the tangent plane to the surface $z = f(x, y)$ at the point $P(x_0, y_0, z_0)$ is
> $$z - z_0 = f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)$$
> Here $(x_0, y_0)$ is the base point in the plane, $z_0 = f(x_0, y_0)$ is the height of the surface there, $f_x(x_0, y_0)$ and $f_y(x_0, y_0)$ are the slopes of the surface in the $x$- and $y$-directions at that point, and $(x, y, z)$ is a general point of the plane.

> **Note.** Compare the tangent line to $y = f(x)$: $y - y_0 = f'(x_0)(x - x_0)$. The plane simply adds a second slope term for the second variable.

A useful reading of (2): a normal vector to the tangent plane is $\langle f_x(x_0, y_0),\ f_y(x_0, y_0),\ -1\rangle$. You will meet this again in Section 14.6 when surfaces are given implicitly.

### Example 1 — Tangent plane to an elliptic paraboloid

Find the tangent plane to the elliptic paraboloid $z = 2x^2 + y^2$ at the point $(1, 1, 3)$.

*Solution.* Put $f(x, y) = 2x^2 + y^2$. Its partial derivatives are
$$f_x(x, y) = 4x \qquad f_y(x, y) = 2y,$$
so at the base point $(1, 1)$
$$f_x(1, 1) = 4 \qquad f_y(1, 1) = 2.$$
(Check that the point is on the surface: $2(1)^2 + 1^2 = 3$.) Formula (2) with $(x_0, y_0, z_0) = (1, 1, 3)$ gives
$$z - 3 = 4(x - 1) + 2(y - 1),$$
which simplifies to
$$z = 4x + 2y - 3.$$
So moving one unit in $x$ raises the plane by 4, moving one unit in $y$ raises it by 2: the surface is twice as steep in the $x$-direction at this point, exactly as the coefficient $2$ on $x^2$ suggests.

### Zooming in

Figure 2 shows the paraboloid and the plane from Example 1, at three successively smaller windows around $(1, 1, 3)$. As the window shrinks the surface looks flatter and flatter and becomes hard to tell apart from the plane. That is the visual content of "differentiable".

> **Figure 2 — The elliptic paraboloid $z = 2x^2 + y^2$ appears to coincide with its tangent plane as we zoom in toward $(1, 1, 3)$.** Three 3D views of the bowl $z = 2x^2 + y^2$ together with the plane $z = 4x + 2y - 3$. (a) A wide window, roughly $-4 \le x, y \le 4$ in the book: the bowl and the plane touch along one point and are clearly different shapes. (b) A window of width about 2 around $(1, 1)$: the two surfaces are much closer. (c) A window of width about 1: surface and plane are nearly indistinguishable.

```plot
{ "type": "3d", "title": "Figure 2(a) — wide view", "width": 420, "height": 340,
  "box": {"x": [-3, 4], "y": [-3, 4], "z": [-20, 50]},
  "surfaces": [
    {"fn": "2*x*x + y*y", "x": [-3, 4], "y": [-3, 4], "grid": 24, "color": "#5b8fd1"},
    {"fn": "4*x + 2*y - 3", "x": [-3, 4], "y": [-3, 4], "grid": 8, "color": "#e3b04b"}
  ],
  "points3d": [{"at": [1, 1, 3], "label": "(1, 1, 3)"}] }
```

```plot
{ "type": "3d", "title": "Figure 2(b) — zoomed in: 0 ≤ x, y ≤ 2", "width": 420, "height": 340,
  "box": {"x": [0, 2], "y": [0, 2], "z": [-3, 12]},
  "surfaces": [
    {"fn": "2*x*x + y*y", "x": [0, 2], "y": [0, 2], "grid": 20, "color": "#5b8fd1"},
    {"fn": "4*x + 2*y - 3", "x": [0, 2], "y": [0, 2], "grid": 8, "color": "#e3b04b"}
  ],
  "points3d": [{"at": [1, 1, 3], "label": "(1, 1, 3)"}] }
```

```plot
{ "type": "3d", "title": "Figure 2(c) — zoomed further: 0.5 ≤ x, y ≤ 1.5", "width": 420, "height": 340,
  "box": {"x": [0.5, 1.5], "y": [0.5, 1.5], "z": [0, 7]},
  "surfaces": [
    {"fn": "2*x*x + y*y", "x": [0.5, 1.5], "y": [0.5, 1.5], "grid": 16, "color": "#5b8fd1"},
    {"fn": "4*x + 2*y - 3", "x": [0.5, 1.5], "y": [0.5, 1.5], "grid": 8, "color": "#e3b04b"}
  ],
  "points3d": [{"at": [1, 1, 3], "label": "(1, 1, 3)"}] }
```

The contour map tells the same story in two dimensions. A plane $z = c + px + qy$ has level curves that are **parallel, equally spaced straight lines**. Zooming in on the level curves of $f(x, y) = 2x^2 + y^2$ near $(1, 1)$, the ellipses straighten out and their spacing evens out: locally, $f$ looks like a plane.

> **Figure 3 — Zooming in toward $(1, 1)$ on a contour map of $f(x, y) = 2x^2 + y^2$.** Three square windows centred at $(1, 1)$: $[0.5, 1.5]^2$, $[0.8, 1.2]^2$ and $[0.95, 1.05]^2$. In each, arcs of the ellipses $2x^2 + y^2 = k$ are drawn for equally spaced values of $k$. In the widest window the arcs are visibly curved and bunch together toward the upper right; in the narrowest they are practically parallel, equally spaced line segments.

```plot
{ "title": "Figure 3 — window [0.5, 1.5]², levels k = 1, 1.5, …, 6", "width": 330, "height": 330,
  "xRange": [0.5, 1.5], "yRange": [0.5, 1.5], "xStep": 0.5, "yStep": 0.5,
  "curves": [
    {"param": {"x": "sqrt(1/2)*cos(t)", "y": "sqrt(1)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(1.5/2)*cos(t)", "y": "sqrt(1.5)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(2/2)*cos(t)", "y": "sqrt(2)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(2.5/2)*cos(t)", "y": "sqrt(2.5)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(3/2)*cos(t)", "y": "sqrt(3)*sin(t)"}, "t": [0, 1.5708], "color": "#24603a"},
    {"param": {"x": "sqrt(3.5/2)*cos(t)", "y": "sqrt(3.5)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(4/2)*cos(t)", "y": "sqrt(4)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(4.5/2)*cos(t)", "y": "sqrt(4.5)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(5/2)*cos(t)", "y": "sqrt(5)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(5.5/2)*cos(t)", "y": "sqrt(5.5)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(6/2)*cos(t)", "y": "sqrt(6)*sin(t)"}, "t": [0, 1.5708]}
  ],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}] }
```

```plot
{ "title": "Figure 3 — window [0.8, 1.2]², levels k = 2, 2.25, …, 4", "width": 330, "height": 330,
  "xRange": [0.8, 1.2], "yRange": [0.8, 1.2], "xStep": 0.2, "yStep": 0.2,
  "curves": [
    {"param": {"x": "sqrt(2/2)*cos(t)", "y": "sqrt(2)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(2.25/2)*cos(t)", "y": "sqrt(2.25)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(2.5/2)*cos(t)", "y": "sqrt(2.5)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(2.75/2)*cos(t)", "y": "sqrt(2.75)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(3/2)*cos(t)", "y": "sqrt(3)*sin(t)"}, "t": [0, 1.5708], "color": "#24603a"},
    {"param": {"x": "sqrt(3.25/2)*cos(t)", "y": "sqrt(3.25)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(3.5/2)*cos(t)", "y": "sqrt(3.5)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(3.75/2)*cos(t)", "y": "sqrt(3.75)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(4/2)*cos(t)", "y": "sqrt(4)*sin(t)"}, "t": [0, 1.5708]}
  ],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}] }
```

```plot
{ "title": "Figure 3 — window [0.95, 1.05]², levels k = 2.8, 2.85, …, 3.2", "width": 330, "height": 330,
  "xRange": [0.95, 1.05], "yRange": [0.95, 1.05], "xStep": 0.05, "yStep": 0.05,
  "curves": [
    {"param": {"x": "sqrt(2.8/2)*cos(t)", "y": "sqrt(2.8)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(2.85/2)*cos(t)", "y": "sqrt(2.85)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(2.9/2)*cos(t)", "y": "sqrt(2.9)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(2.95/2)*cos(t)", "y": "sqrt(2.95)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(3/2)*cos(t)", "y": "sqrt(3)*sin(t)"}, "t": [0, 1.5708], "color": "#24603a"},
    {"param": {"x": "sqrt(3.05/2)*cos(t)", "y": "sqrt(3.05)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(3.1/2)*cos(t)", "y": "sqrt(3.1)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(3.15/2)*cos(t)", "y": "sqrt(3.15)*sin(t)"}, "t": [0, 1.5708]},
    {"param": {"x": "sqrt(3.2/2)*cos(t)", "y": "sqrt(3.2)*sin(t)"}, "t": [0, 1.5708]}
  ],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}] }
```

Practical payoff: whenever you see a contour map whose level curves are nearly straight and evenly spaced over some patch, the function is nearly linear there, and a linear model (with two slopes read off the spacing) is good on that patch.

---

## Linear Approximations

Example 1 gave the tangent plane $z = 4x + 2y - 3$ to the graph of $f(x, y) = 2x^2 + y^2$ at $(1, 1, 3)$. Figures 2 and 3 suggest that the linear function
$$L(x, y) = 4x + 2y - 3$$
is a good stand-in for $f$ when $(x, y)$ is near $(1, 1)$. $L$ is called the **linearization** of $f$ at $(1, 1)$, and
$$f(x, y) \approx 4x + 2y - 3$$
is the **linear approximation** (or **tangent plane approximation**) of $f$ at $(1, 1)$.

How good is it? At $(1.1, 0.95)$:
$$f(1.1, 0.95) \approx 4(1.1) + 2(0.95) - 3 = 3.3,$$
while the true value is $f(1.1, 0.95) = 2(1.1)^2 + (0.95)^2 = 3.3225$. Close. But at a far-away point such as $(2, 3)$ the approximation is poor: $L(2, 3) = 11$ whereas $f(2, 3) = 17$. A linearization is a *local* tool; its error grows (roughly quadratically) with distance from the base point.

In general, by (2), the tangent plane to the graph of $f$ at $(a, b, f(a, b))$ is
$$z = f(a, b) + f_x(a, b)(x - a) + f_y(a, b)(y - b).$$

> **(3) Linearization.** The linear function whose graph is the tangent plane,
> $$L(x, y) = f(a, b) + f_x(a, b)(x - a) + f_y(a, b)(y - b),$$
> is called the **linearization of $f$ at $(a, b)$**. Here $(a, b)$ is the base point, $f(a, b)$ the value there, and $f_x(a, b)$, $f_y(a, b)$ the partial derivatives (rates of change of $f$ per unit change in $x$ and in $y$) at the base point.

> **(4) Linear (tangent plane) approximation.**
> $$f(x, y) \approx f(a, b) + f_x(a, b)(x - a) + f_y(a, b)(y - b)$$
> valid for $(x, y)$ near $(a, b)$.

If you have done any first-order sensitivity analysis (a portfolio's change in value $\approx$ delta $\times$ change in price $+$ vega $\times$ change in volatility, say), you have already used formula (4): each partial derivative is a sensitivity, and the linear approximation adds up the separate first-order effects.

### When partial derivatives are not enough

So far we have assumed $f_x$ and $f_y$ are *continuous*. What goes wrong without that? Consider

$$f(x, y) = \begin{cases} \dfrac{xy}{x^2 + y^2} & \text{if } (x, y) \neq (0, 0) \\[2mm] 0 & \text{if } (x, y) = (0, 0) \end{cases}$$

> **Figure 4 — $f(x, y) = \dfrac{xy}{x^2 + y^2}$ if $(x, y) \neq (0, 0)$, $f(0, 0) = 0$.** A 3D graph over a square centred at the origin. The surface is a saddle-like "twisted sheet": along the line $y = x$ it sits at constant height $\tfrac12$, along $y = -x$ at constant height $-\tfrac12$, and along both axes at height $0$. All these rays meet at the origin, so the surface has a tear (a vertical fold) at $(0, 0)$.

```plot
{ "type": "3d", "title": "Figure 4 — z = xy/(x² + y²)", "width": 460, "height": 360,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-0.6, 0.6]},
  "surfaces": [{"fn": "(x*x + y*y) < 1e-9 ? 0 : x*y/(x*x + y*y)", "x": [-2, 2], "y": [-2, 2], "grid": 40, "color": "#5b8fd1"}],
  "curves3d": [
    {"x": "t", "y": "t", "z": "0.5", "t": [-2, 2], "color": "#24603a"},
    {"x": "t", "y": "-t", "z": "-0.5", "t": [-2, 2], "color": "#2f8f4a"}
  ] }
```

You can check (Exercise 46) that both partial derivatives exist at the origin, with $f_x(0, 0) = 0$ and $f_y(0, 0) = 0$; on the axes $f$ is identically $0$, so the slopes along the axes are zero. But $f_x$ and $f_y$ are not continuous at the origin. If you blindly wrote down the "linear approximation" you would get $f(x, y) \approx 0$, yet $f(x, y) = \tfrac12$ at every point of the line $y = x$, however close to the origin. Existence of the two partial derivatives tells you only about two directions; the function can do anything along the others. (It is not even continuous at $(0, 0)$ — Section 14.2.)

So we need a stronger notion: a **differentiable** function of two variables.

### Differentiability

Recall the one-variable picture. If $x$ changes from $a$ to $a + \Delta x$, the **increment** of $y = f(x)$ is
$$\Delta y = f(a + \Delta x) - f(a).$$
Chapter 3 showed (Equation 3.4.7) that if $f$ is differentiable at $a$, then

$$\textbf{(5)}\qquad \Delta y = f'(a)\,\Delta x + \varepsilon\,\Delta x \qquad \text{where } \varepsilon \to 0 \text{ as } \Delta x \to 0.$$

Read (5) as "the true change equals the tangent-line change plus an error that is small *even compared to* $\Delta x$".

Now take $z = f(x, y)$ and let $x$ change from $a$ to $a + \Delta x$ and $y$ from $b$ to $b + \Delta y$. The **increment** of $z$ is

$$\textbf{(6)}\qquad \Delta z = f(a + \Delta x, b + \Delta y) - f(a, b),$$

the change in the value of $f$ as $(x, y)$ moves from $(a, b)$ to $(a + \Delta x, b + \Delta y)$. Copying (5):

> **Definition 7 (Differentiable function of two variables).** If $z = f(x, y)$, then $f$ is **differentiable at $(a, b)$** if $\Delta z$ can be written in the form
> $$\Delta z = f_x(a, b)\,\Delta x + f_y(a, b)\,\Delta y + \varepsilon_1\,\Delta x + \varepsilon_2\,\Delta y$$
> where $\varepsilon_1 \to 0$ and $\varepsilon_2 \to 0$ as $(\Delta x, \Delta y) \to (0, 0)$. Here $\Delta x$, $\Delta y$ are the changes in the inputs, $\Delta z$ is the resulting change in $f$, $f_x(a, b)\Delta x + f_y(a, b)\Delta y$ is the change predicted by the tangent plane, and $\varepsilon_1, \varepsilon_2$ are error factors (functions of $\Delta x, \Delta y$) that shrink to zero.

In words: $f$ is differentiable at $(a, b)$ exactly when the linear approximation (4) is good near $(a, b)$ — the tangent plane hugs the graph near the point of tangency, with an error that vanishes faster than the step size. The function of Figure 4 fails this badly.

Definition 7 is awkward to check directly (Exercises 43–44 make you do it once). The workhorse is a sufficient condition:

> **Theorem 8.** If the partial derivatives $f_x$ and $f_y$ exist near $(a, b)$ and are continuous at $(a, b)$, then $f$ is differentiable at $(a, b)$.

> **Note.** Theorem 8 is proved in Appendix F. It is a sufficient condition, not a necessary one, but for every function built from polynomials, exponentials, logs and trig functions it settles the question instantly: compute $f_x$, $f_y$, observe they are continuous near the point, done.

Two consequences to remember: a differentiable function is continuous (Exercise 45), and differentiability is what licenses the tangent plane, the linear approximation, and, in Section 14.5, the Chain Rule.

### Example 2 — Proving differentiability and linearizing

Show that $f(x, y) = xe^{xy}$ is differentiable at $(1, 0)$ and find its linearization there. Then use it to approximate $f(1.1, -0.1)$.

*Solution.* Differentiate, using the Product Rule for $f_x$ (both factors involve $x$) and the Chain Rule for $f_y$ ($x$ is a constant factor):
$$f_x(x, y) = e^{xy} + xy\,e^{xy} \qquad f_y(x, y) = x^2 e^{xy}.$$
At $(1, 0)$, $e^{xy} = e^0 = 1$, so
$$f_x(1, 0) = 1 \qquad f_y(1, 0) = 1.$$
Both $f_x$ and $f_y$ are continuous everywhere (products and compositions of continuous functions), so Theorem 8 says $f$ is differentiable at $(1, 0)$. Also $f(1, 0) = 1 \cdot e^0 = 1$. By (3) the linearization is
$$L(x, y) = f(1, 0) + f_x(1, 0)(x - 1) + f_y(1, 0)(y - 0) = 1 + 1(x - 1) + 1 \cdot y = x + y.$$
The corresponding linear approximation is
$$xe^{xy} \approx x + y,$$
so
$$f(1.1, -0.1) \approx 1.1 - 0.1 = 1.$$
Compare the actual value $f(1.1, -0.1) = 1.1\,e^{-0.11} \approx 0.98542$: an error of about $1.5\%$ from a computation you can do in your head.

> **Figure 5 — The graphs of $f(x, y) = xe^{xy}$ and its linearization $L(x, y) = x + y$ in Example 2.** A 3D view of the curved surface $z = xe^{xy}$ and the plane $z = x + y$ over a region containing $(1, 0)$ (the book uses roughly $0 \le x \le 1.5$, $-1 \le y \le 1$, $0 \le z \le 6$). The two touch at $(1, 0, 1)$; the surface bends up away from the plane for larger $x$ and $y$.

```plot
{ "type": "3d", "title": "Figure 5 — z = x e^{xy} and z = x + y", "width": 460, "height": 360,
  "box": {"x": [0, 1.5], "y": [-1, 1], "z": [-1, 7]},
  "surfaces": [
    {"fn": "x*exp(x*y)", "x": [0, 1.5], "y": [-1, 1], "grid": 22, "color": "#5b8fd1"},
    {"fn": "x + y", "x": [0, 1.5], "y": [-1, 1], "grid": 8, "color": "#e3b04b"}
  ],
  "points3d": [{"at": [1, 0, 1], "label": "(1, 0, 1)"}] }
```

### Example 3 — Linear approximation from a table (heat index)

At the start of Section 14.3 the heat index (perceived temperature) $I$ was given as a function of the actual temperature $T$ and relative humidity $H$ by a National Weather Service table:

**Table — Heat index $I = f(T, H)$ (°F)**

| $T$ (°F) \ $H$ (%) | 50 | 55 | 60 | 65 | 70 | 75 | 80 | 85 | 90 |
|---|---|---|---|---|---|---|---|---|---|
| **90** | 96 | 98 | 100 | 103 | 106 | 109 | 112 | 115 | 119 |
| **92** | 100 | 103 | 105 | 108 | 112 | 115 | 119 | 123 | 128 |
| **94** | 104 | 107 | 111 | 114 | 118 | 122 | 127 | 132 | 137 |
| **96** | 109 | 113 | 116 | 121 | 125 | 130 | 135 | 141 | 146 |
| **98** | 114 | 118 | 123 | 127 | 133 | 138 | 144 | 150 | 157 |
| **100** | 119 | 124 | 129 | 135 | 141 | 147 | 154 | 161 | 168 |

Find a linear approximation for $I = f(T, H)$ when $T$ is near $96°$F and $H$ is near $70\%$. Use it to estimate the heat index at $97°$F and $72\%$.

*Solution.* There is no formula, but the linear approximation needs only three numbers: the value and the two partial derivatives at the base point.

- From the table, $f(96, 70) = 125$.
- In Section 14.3 (pp. 878–879) the partials were estimated from the table by averaging forward and backward difference quotients: $f_T(96, 70) \approx 3.75$ and $f_H(96, 70) \approx 0.9$. (For instance, $f_T$: $\frac{133 - 125}{2} = 4$ and $\frac{118 - 125}{-2} = 3.5$, average $3.75$; $f_H$: $\frac{130 - 125}{5} = 1$ and $\frac{121 - 125}{-5} = 0.8$, average $0.9$.)

So by (4)
$$f(T, H) \approx f(96, 70) + f_T(96, 70)(T - 96) + f_H(96, 70)(H - 70) \approx 125 + 3.75(T - 96) + 0.9(H - 70).$$
In particular
$$f(97, 72) \approx 125 + 3.75(1) + 0.9(2) = 130.55.$$
So at $T = 97°$F and $H = 72\%$ the heat index is $I \approx 131°$F.

This is how linear approximation is used on real data: you never need a formula for $f$, only local slopes, which you can estimate from neighbouring entries. Quantitative finance does exactly the same with grids of option prices or yield curves.

---

*End of Unit 1 of Section 14.4. Unit 2 covers differentials (the total differential $dz$, error estimation) and functions of three or more variables, Examples 4–6.*
