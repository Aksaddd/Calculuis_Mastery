# Section 14.3 — Partial Derivatives

*Covers pp. 878–884 of the book (PDF pp. 906–912). This unit builds the partial derivative from a table of data, defines it as a limit, shows how to compute it, and reads it as a slope and as a rate of change; then it extends the idea to implicit functions and to functions of three or more variables. Examples 1–5.*

---

## Motivation: the heat index

Section 14.3 opens just after the last exercises of Section 14.2 on p. 878. The idea it starts from is simple: when a quantity depends on two inputs, you can ask how it responds to *one* of them while the other is held still.

Stewart's running example is the **heat index** $I$: the temperature that the air *feels like* when the actual temperature is $T$ (in °F) and the relative humidity is $H$ (in %). Humid air feels hotter, dry air cooler, so $I$ is a genuine function of two variables, $I = f(T, H)$. Table 1 is a piece of the National Weather Service's table for it.

**Table 1 — Heat index $I$ as a function of temperature $T$ (°F, rows) and relative humidity $H$ (%, columns)**

| $T \backslash H$ | 50 | 55 | 60 | 65 | **70** | 75 | 80 | 85 | 90 |
|---|---|---|---|---|---|---|---|---|---|
| 90 | 96 | 98 | 100 | 103 | 106 | 109 | 112 | 115 | 119 |
| 92 | 100 | 103 | 105 | 108 | 112 | 115 | 119 | 123 | 128 |
| 94 | 104 | 107 | 111 | 114 | 118 | 122 | 127 | 132 | 137 |
| **96** | 109 | 113 | 116 | 121 | **125** | 130 | 135 | 141 | 146 |
| 98 | 114 | 118 | 123 | 127 | 133 | 138 | 144 | 150 | 157 |
| 100 | 119 | 124 | 129 | 135 | 141 | 147 | 154 | 161 | 168 |

In the book the column $H = 70$ and the row $T = 96$ are highlighted (bold here).

**Freeze the humidity.** Read down the column $H = 70$. Those numbers are values of a one-variable function
$$g(T) = f(T, 70),$$
where $T$ is the actual temperature and $70$ is the humidity we have frozen. Its derivative at $T = 96$ is the rate at which the felt temperature rises with the real one when the humidity is fixed at 70%:
$$g'(96) = \lim_{h \to 0} \frac{g(96 + h) - g(96)}{h} = \lim_{h \to 0} \frac{f(96 + h, 70) - f(96, 70)}{h}.$$
Here $h$ is a small change in temperature. The table only lets $h$ be a multiple of 2, so take $h = 2$ and $h = -2$:
$$g'(96) \approx \frac{f(98, 70) - f(96, 70)}{2} = \frac{133 - 125}{2} = 4, \qquad g'(96) \approx \frac{f(94, 70) - f(96, 70)}{-2} = \frac{118 - 125}{-2} = 3.5.$$
The forward and backward quotients bracket the true slope, so their average, $3.75$, is the better estimate. Reading: at 96°F and 70% humidity, each extra degree of real temperature adds about 3.75 degrees of *felt* temperature. That multiplier above 1 is exactly why humid heat waves are dangerous.

**Freeze the temperature.** Now read across the row $T = 96$. Those are values of
$$G(H) = f(96, H),$$
the heat index as a function of humidity alone, with temperature fixed at 96°F. Its derivative at $H = 70$ is
$$G'(70) = \lim_{h \to 0} \frac{G(70 + h) - G(70)}{h} = \lim_{h \to 0} \frac{f(96, 70 + h) - f(96, 70)}{h},$$
with $h$ now a change in humidity (steps of 5 in the table). With $h = 5$ and $h = -5$:
$$G'(70) \approx \frac{130 - 125}{5} = 1, \qquad G'(70) \approx \frac{121 - 125}{-5} = 0.8,$$
averaging to $G'(70) \approx 0.9$: each extra percentage point of humidity adds about 0.9°F of felt temperature at this point.

> **Commentary.** The averaging trick is the *symmetric difference quotient*: $\frac{f(a+h) - f(a-h)}{2h}$, where $a$ is the point and $h$ the step. It is accurate to order $h^2$ rather than order $h$, which is why numerical analysts (and anyone estimating a "Greek" from a grid of option prices) use it by default.

## The definition

Generalize. Let $f$ be a function of two variables $x$ and $y$. Hold $y$ at a constant value $b$; what remains is a function of $x$ alone, $g(x) = f(x, b)$. If $g$ has a derivative at $a$, that number is the **partial derivative of $f$ with respect to $x$ at $(a, b)$**, written $f_x(a, b)$:

> **Equation 1.** $$f_x(a, b) = g'(a) \quad \text{where} \quad g(x) = f(x, b).$$

Writing out the one-variable derivative of $g$ as a limit gives the working definition:

> **Equation 2.** $$f_x(a, b) = \lim_{h \to 0} \frac{f(a + h, b) - f(a, b)}{h}$$

Here $a$ and $b$ are the coordinates of the point, and $h$ is the increment applied to $x$ only. The partial derivative with respect to $y$ is the mirror image: freeze $x = a$, differentiate $G(y) = f(a, y)$ at $b$:

> **Equation 3.** $$f_y(a, b) = \lim_{h \to 0} \frac{f(a, b + h) - f(a, b)}{h}$$

In this notation, the heat-index estimates read $f_T(96, 70) \approx 3.75$ and $f_H(96, 70) \approx 0.9$.

Let the point $(a, b)$ float and these numbers become functions of two variables in their own right:

> **Definition 4.** If $f$ is a function of two variables, its **partial derivatives** are the functions $f_x$ and $f_y$ defined by
> $$f_x(x, y) = \lim_{h \to 0} \frac{f(x + h, y) - f(x, y)}{h}, \qquad f_y(x, y) = \lim_{h \to 0} \frac{f(x, y + h) - f(x, y)}{h}.$$

Notice what the definition does *not* do: it never moves diagonally. Each partial derivative only looks along one coordinate line through the point. That is why a function can have both partial derivatives at a point and still be discontinuous there (Section 14.4 makes this precise, and Exercise 95 shows how strange things can get).

### Notation

There are many ways to write partial derivatives. Instead of $f_x$ you will see $f_1$ or $D_1 f$ (differentiate in the first slot) or $\partial f / \partial x$. The curly $\partial$ is a warning: unlike $dy/dx$, the symbol $\partial f/\partial x$ is *not* a ratio of differentials, and you must not cancel $\partial x$'s as if it were.

> **Notations for partial derivatives.** If $z = f(x, y)$, we write
> $$f_x(x, y) = f_x = \frac{\partial f}{\partial x} = \frac{\partial}{\partial x} f(x, y) = \frac{\partial z}{\partial x} = f_1 = D_1 f = D_x f$$
> $$f_y(x, y) = f_y = \frac{\partial f}{\partial y} = \frac{\partial}{\partial y} f(x, y) = \frac{\partial z}{\partial y} = f_2 = D_2 f = D_y f$$

The subscript-number notation $f_1$, $f_2$ earns its keep when the variables have long or ambiguous names, or when $f$ is applied to expressions (as in $f(x - y, y - x)$ in the Chain Rule, Section 14.5).

### How to compute them

Equation 1 says that $f_x$ is an *ordinary* derivative of a one-variable function. So every rule you know from Chapter 3 applies unchanged, provided you treat the other variable as a number.

> **Rule for finding partial derivatives of $z = f(x, y)$.**
> 1. To find $f_x$, regard $y$ as a constant and differentiate $f(x, y)$ with respect to $x$.
> 2. To find $f_y$, regard $x$ as a constant and differentiate $f(x, y)$ with respect to $y$.

The commonest beginner mistake is to differentiate a "constant" factor anyway, e.g. writing $\frac{\partial}{\partial x}(x^2 y^3) = 2x \cdot 3y^2$. When $y$ is frozen, $y^3$ is just a coefficient like 5, so $\frac{\partial}{\partial x}(x^2 y^3) = 2xy^3$.

### Example 1 — Partial derivatives at a point

If $f(x, y) = x^3 + x^2 y^3 - 2y^2$, find $f_x(2, 1)$ and $f_y(2, 1)$.

*Solution.* Hold $y$ constant and differentiate in $x$. The term $x^3$ gives $3x^2$; in $x^2 y^3$ the factor $y^3$ is a constant coefficient, giving $2xy^3$; and $-2y^2$ contains no $x$ at all, so it is a constant with derivative 0:
$$f_x(x, y) = 3x^2 + 2xy^3,$$
and so
$$f_x(2, 1) = 3 \cdot 2^2 + 2 \cdot 2 \cdot 1^3 = 12 + 4 = 16.$$
Now hold $x$ constant and differentiate in $y$. The term $x^3$ is constant (derivative 0), $x^2 y^3$ gives $x^2 \cdot 3y^2$, and $-2y^2$ gives $-4y$:
$$f_y(x, y) = 3x^2 y^2 - 4y,$$
$$f_y(2, 1) = 3 \cdot 2^2 \cdot 1^2 - 4 \cdot 1 = 12 - 4 = 8.$$

Good habit: find the general $f_x(x, y)$ first, then substitute. Substituting $y = 1$ *before* differentiating in $x$ is also legal (that is literally Equation 1), but substituting $x = 2$ before differentiating in $x$ is not.

## Interpretations of partial derivatives

**Geometry.** The equation $z = f(x, y)$ describes a surface $S$, the graph of $f$. If $f(a, b) = c$, the point $P(a, b, c)$ lies on $S$. Fixing $y = b$ slices $S$ with the vertical plane $y = b$; the slice is a curve $C_1$ (the *trace* of $S$ in that plane). Likewise the vertical plane $x = a$ cuts $S$ in a curve $C_2$. Both curves pass through $P$.

> **Figure 1 — The partial derivatives of $f$ at $(a, b)$ are the slopes of the tangents to $C_1$ and $C_2$.** A curved surface $S$ over the first quadrant of the $xy$-plane. The point $P(a, b, c)$ sits on $S$ directly above $(a, b, 0)$, joined to it by a dashed vertical. Through $P$ run the trace $C_1$ (in the plane $y = b$, heading in the $x$-direction) and the trace $C_2$ (in the plane $x = a$, heading in the $y$-direction), together with their tangent lines $T_1$ and $T_2$ drawn in magenta. Below, the surface used is $z = 3 - 0.25x^2 - 0.15y^2$ with $(a, b) = (1, 1.5)$.

```plot
{ "type": "3d", "title": "Figure 1 — traces C₁, C₂ and tangents T₁, T₂ at P", "width": 480, "height": 380,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3.5]},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "3 - 0.25*x*x - 0.15*y*y", "x": [0, 3], "y": [0, 3], "grid": 20, "color": "#5b8fd1"}],
  "curves3d": [
    {"x": "t", "y": "1.5", "z": "3 - 0.25*t*t - 0.3375", "t": [0, 3], "color": "#1f6fb2"},
    {"x": "1", "y": "t", "z": "2.75 - 0.15*t*t", "t": [0, 3], "color": "#2f8f4e"},
    {"x": "1 + t", "y": "1.5", "z": "2.4125 - 0.5*t", "t": [-0.9, 0.9], "color": "#c2185b"},
    {"x": "1", "y": "1.5 + t", "z": "2.4125 - 0.45*t", "t": [-0.9, 0.9], "color": "#c2185b"},
    {"x": "1", "y": "1.5", "z": "t", "t": [0, 2.4125], "color": "#888"}
  ],
  "points3d": [{"at": [1, 1.5, 2.4125], "label": "P(a, b, c)"}, {"at": [1, 1.5, 0], "label": "(a, b, 0)"}] }
```

$C_1$ is the graph of $g(x) = f(x, b)$, so the slope of its tangent $T_1$ at $P$ is $g'(a) = f_x(a, b)$. $C_2$ is the graph of $G(y) = f(a, y)$, so the slope of its tangent $T_2$ at $P$ is $G'(b) = f_y(a, b)$. In short:

> **Geometric meaning.** $f_x(a, b)$ and $f_y(a, b)$ are the slopes of the tangent lines at $P(a, b, c)$ to the traces $C_1$ and $C_2$ of $S$ in the planes $y = b$ and $x = a$.

Think of standing on a hillside at $P$: $f_x$ is the steepness if you walk due east (positive $x$), $f_y$ the steepness if you walk due north. Every other compass direction is the business of the *directional derivative* in Section 14.6.

**Rates of change.** As the heat index showed, if $z = f(x, y)$ then $\partial z/\partial x$ is the rate of change of $z$ with respect to $x$ when $y$ is fixed, and $\partial z/\partial y$ is the rate of change of $z$ with respect to $y$ when $x$ is fixed. This is the *ceteris paribus* derivative of economics: marginal cost of one input with the others held constant, or an option's delta (sensitivity to the stock price with time and volatility frozen).

### Example 2 — Partial derivatives as slopes on a paraboloid

If $f(x, y) = 4 - x^2 - 2y^2$, find $f_x(1, 1)$ and $f_y(1, 1)$ and interpret these numbers as slopes.

*Solution.* Differentiating with the other variable held fixed,
$$f_x(x, y) = -2x, \qquad f_y(x, y) = -4y,$$
$$f_x(1, 1) = -2, \qquad f_y(1, 1) = -4.$$
The graph of $f$ is the paraboloid $z = 4 - x^2 - 2y^2$, and $f(1, 1) = 4 - 1 - 2 = 1$, so the point of interest is $(1, 1, 1)$. The vertical plane $y = 1$ meets the paraboloid in the parabola $z = 2 - x^2$, $y = 1$; call it $C_1$. Its tangent at $(1, 1, 1)$ has slope $\frac{d}{dx}(2 - x^2)\big|_{x=1} = -2 = f_x(1, 1)$. Similarly, the plane $x = 1$ cuts the paraboloid in the parabola $C_2$: $z = 3 - 2y^2$, $x = 1$, whose tangent at $(1, 1, 1)$ has slope $-4y\big|_{y=1} = -4 = f_y(1, 1)$.

So from $(1, 1, 1)$ the surface falls 2 units per unit step in $x$ and twice as fast, 4 units per unit step, in $y$. That matches the formula: the $y^2$ term carries coefficient 2, so the paraboloid is steeper in the $y$-direction.

> **Figure 2 — The trace $C_1$ in the plane $y = 1$.** The part of the paraboloid $z = 4 - x^2 - 2y^2$ in the first octant (a dome with top $(0, 0, 4)$, meeting the $xy$-plane along the quarter-ellipse $x^2 + 2y^2 = 4$; the $x$-intercept 2 is marked). The vertical plane $y = 1$ slices it along the parabola $C_1$; the point $(1, 1, 1)$ is marked on $C_1$, above $(1, 1)$, with the tangent line to $C_1$ there.

```plot
{ "type": "3d", "title": "Figure 2 — z = 4 − x² − 2y² with C₁ (y = 1) and its tangent", "width": 460, "height": 380,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 4]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "2*v*cos(u)", "y": "1.4142*v*sin(u)", "z": "4 - 4*v*v", "u": [0, 1.5708], "v": [0, 1], "grid": 20, "color": "#5b8fd1"}],
  "curves3d": [
    {"x": "t", "y": "1", "z": "2 - t*t", "t": [0, 1.4142], "color": "#1f6fb2"},
    {"x": "1 + t", "y": "1", "z": "1 - 2*t", "t": [-0.5, 0.5], "color": "#c2185b"}
  ],
  "points3d": [{"at": [1, 1, 1], "label": "(1, 1, 1)"}, {"at": [1, 1, 0], "label": "(1, 1)"}] }
```

> **Figure 3 — The trace $C_2$ in the plane $x = 1$.** The same first-octant dome, now sliced by the vertical plane $x = 1$ along the parabola $C_2$: $z = 3 - 2y^2$. The point $(1, 1, 1)$ above $(1, 1)$ is marked, with the tangent to $C_2$ there (slope $-4$, visibly steeper than in Figure 2).

```plot
{ "type": "3d", "title": "Figure 3 — z = 4 − x² − 2y² with C₂ (x = 1) and its tangent", "width": 460, "height": 380,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 4]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "2*v*cos(u)", "y": "1.4142*v*sin(u)", "z": "4 - 4*v*v", "u": [0, 1.5708], "v": [0, 1], "grid": 20, "color": "#5b8fd1"}],
  "curves3d": [
    {"x": "1", "y": "t", "z": "3 - 2*t*t", "t": [0, 1.2247], "color": "#2f8f4e"},
    {"x": "1", "y": "1 + t", "z": "1 - 4*t", "t": [-0.25, 0.25], "color": "#c2185b"}
  ],
  "points3d": [{"at": [1, 1, 1], "label": "(1, 1, 1)"}, {"at": [1, 1, 0], "label": "(1, 1)"}] }
```

Figure 4 is a computer-drawn version of Figure 2. Part (a) shows the plane $y = 1$ cutting the surface to form $C_1$; part (b) shows only $C_1$ and its tangent $T_1$. The curves are drawn from vector equations: $\mathbf{r}(t) = \langle t, 1, 2 - t^2 \rangle$ traces $C_1$ (set $x = t$, $y = 1$ in the surface equation), and $\mathbf{r}(t) = \langle 1 + t, 1, 1 - 2t \rangle$ traces $T_1$ (start at $(1, 1, 1)$, move one unit in $x$ and $f_x(1,1) = -2$ units in $z$). Figure 5 does the same for Figure 3.

> **Figure 4 — (a) the plane $y = 1$ slicing $z = 4 - x^2 - 2y^2$; (b) $C_1$ and $T_1$ alone.** Box $0 \le x \le 2$, $0 \le y \le 2$, $0 \le z \le 4$. In (a) the paraboloid (above $z = 0$) is crossed by a vertical gridded plane at $y = 1$. In (b) only the parabola $C_1$: $\langle t, 1, 2 - t^2\rangle$ and the line $T_1$: $\langle 1 + t, 1, 1 - 2t\rangle$ remain, touching at $(1, 1, 1)$.

```plot
{ "type": "3d", "title": "Figure 4(a) — the plane y = 1 meets the paraboloid in C₁", "width": 440, "height": 360,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 4]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "2*v*cos(u)", "y": "1.4142*v*sin(u)", "z": "4 - 4*v*v", "u": [0, 1.5708], "v": [0, 1], "grid": 20, "color": "#5b8fd1"},
    {"x": "u", "y": "1", "z": "v", "u": [0, 2], "v": [0, 4], "grid": 10, "color": "#e0b040"}
  ],
  "curves3d": [{"x": "t", "y": "1", "z": "2 - t*t", "t": [0, 1.4142], "color": "#1f6fb2"}] }
```

```plot
{ "type": "3d", "title": "Figure 4(b) — C₁: r(t) = ⟨t, 1, 2 − t²⟩ and T₁: r(t) = ⟨1 + t, 1, 1 − 2t⟩", "width": 440, "height": 360,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 4]},
  "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "t", "y": "1", "z": "2 - t*t", "t": [0, 1.4142], "color": "#1f9fd1"},
    {"x": "1 + t", "y": "1", "z": "1 - 2*t", "t": [-0.5, 0.5], "color": "#c2185b"}
  ],
  "points3d": [{"at": [1, 1, 1], "label": "(1, 1, 1)"}] }
```

> **Figure 5 — (a) the plane $x = 1$ slicing the paraboloid; (b) $C_2$ and $T_2$ alone.** Same box. The vertical plane is now $x = 1$; in (b) the parabola $C_2$: $\langle 1, t, 3 - 2t^2 \rangle$ and its tangent $T_2$: $\langle 1, 1 + t, 1 - 4t \rangle$ meet at $(1, 1, 1)$.

```plot
{ "type": "3d", "title": "Figure 5(a) — the plane x = 1 meets the paraboloid in C₂", "width": 440, "height": 360,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 4]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "2*v*cos(u)", "y": "1.4142*v*sin(u)", "z": "4 - 4*v*v", "u": [0, 1.5708], "v": [0, 1], "grid": 20, "color": "#5b8fd1"},
    {"x": "1", "y": "u", "z": "v", "u": [0, 2], "v": [0, 4], "grid": 10, "color": "#e0b040"}
  ],
  "curves3d": [{"x": "1", "y": "t", "z": "3 - 2*t*t", "t": [0, 1.2247], "color": "#2f8f4e"}] }
```

```plot
{ "type": "3d", "title": "Figure 5(b) — C₂: r(t) = ⟨1, t, 3 − 2t²⟩ and T₂: r(t) = ⟨1, 1 + t, 1 − 4t⟩", "width": 440, "height": 360,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 4]},
  "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "1", "y": "t", "z": "3 - 2*t*t", "t": [0, 1.2247], "color": "#1f9fd1"},
    {"x": "1", "y": "1 + t", "z": "1 - 4*t", "t": [-0.25, 0.25], "color": "#c2185b"}
  ],
  "points3d": [{"at": [1, 1, 1], "label": "(1, 1, 1)"}] }
```

### Example 3 — Chain Rule inside a partial derivative

If $f(x, y) = \sin\left(\dfrac{x}{1 + y}\right)$, calculate $\dfrac{\partial f}{\partial x}$ and $\dfrac{\partial f}{\partial y}$.

*Solution.* The outer function is $\sin$, the inner one is $\frac{x}{1 + y}$; use the one-variable Chain Rule (derivative of the outside, evaluated at the inside, times the partial derivative of the inside). With $y$ frozen, $\frac{x}{1+y}$ is $x$ times the constant $\frac{1}{1+y}$:
$$\frac{\partial f}{\partial x} = \cos\left(\frac{x}{1 + y}\right) \cdot \frac{\partial}{\partial x}\left(\frac{x}{1 + y}\right) = \cos\left(\frac{x}{1 + y}\right) \cdot \frac{1}{1 + y}.$$
With $x$ frozen, $\frac{x}{1+y} = x(1+y)^{-1}$, whose $y$-derivative is $-x(1+y)^{-2}$:
$$\frac{\partial f}{\partial y} = \cos\left(\frac{x}{1 + y}\right) \cdot \frac{\partial}{\partial y}\left(\frac{x}{1 + y}\right) = -\cos\left(\frac{x}{1 + y}\right) \cdot \frac{x}{(1 + y)^2}.$$

Notice you never need the Quotient Rule for $\partial/\partial x$ here: when the variable appears only in the numerator, the denominator is a constant. Spotting which pieces are constant is half the skill.

### Example 4 — Implicit partial differentiation

Find $\partial z/\partial x$ and $\partial z/\partial y$ if $z$ is defined implicitly as a function of $x$ and $y$ by the equation
$$x^3 + y^3 + z^3 + 6xyz = 1.$$

*Solution.* To find $\partial z/\partial x$, differentiate both sides with respect to $x$, treating $y$ as a constant and remembering that $z$ is a function of $x$ (and $y$), so every $z$ term needs the Chain Rule:

- $\frac{\partial}{\partial x}(x^3) = 3x^2$;
- $\frac{\partial}{\partial x}(y^3) = 0$ (constant);
- $\frac{\partial}{\partial x}(z^3) = 3z^2 \frac{\partial z}{\partial x}$;
- $\frac{\partial}{\partial x}(6xyz) = 6y \cdot \frac{\partial}{\partial x}(xz) = 6y\left(z + x\frac{\partial z}{\partial x}\right) = 6yz + 6xy\frac{\partial z}{\partial x}$ (Product Rule, with $6y$ a constant);
- the right side, 1, gives 0.

So
$$3x^2 + 3z^2 \frac{\partial z}{\partial x} + 6yz + 6xy \frac{\partial z}{\partial x} = 0.$$
Collect the $\partial z/\partial x$ terms: $(3z^2 + 6xy)\frac{\partial z}{\partial x} = -(3x^2 + 6yz)$, and divide (dividing top and bottom by 3):
$$\frac{\partial z}{\partial x} = -\frac{x^2 + 2yz}{z^2 + 2xy}.$$
The equation is symmetric in $x$ and $y$, so implicit differentiation with respect to $y$ (now with $x$ constant) gives the same result with the roles of $x$ and $y$ swapped:
$$\frac{\partial z}{\partial y} = -\frac{y^2 + 2xz}{z^2 + 2xy}.$$

These formulas are valid wherever the denominator $z^2 + 2xy \ne 0$. Section 14.5 turns this procedure into a formula ($\partial z/\partial x = -F_x/F_z$ for $F(x, y, z) = 0$).

> **Figure 6 — The surface $x^3 + y^3 + z^3 + 6xyz = 1$.** A margin figure: a computer plot of the implicitly defined surface of Example 4, drawn by a CAS that can plot implicit equations in three variables. It shows a smooth, saddle-like sheet that passes through $(1, 0, 0)$, $(0, 1, 0)$ and $(0, 0, 1)$ and sweeps off to infinity in a curved, twisted shape. (Not drawn here: the plotting engine handles explicit and parametric surfaces only, and this one is neither in closed form.)

## Functions of more than two variables

Partial derivatives make sense for any number of variables: freeze all but one, differentiate in the remaining one. For a function $f$ of three variables $x$, $y$, $z$,
$$f_x(x, y, z) = \lim_{h \to 0} \frac{f(x + h, y, z) - f(x, y, z)}{h},$$
found by regarding $y$ and $z$ as constants and differentiating in $x$. If $w = f(x, y, z)$, then $f_x = \partial w/\partial x$ is the rate of change of $w$ with respect to $x$ when $y$ and $z$ are held fixed. There is no slope picture any more: the graph of $f$ lives in four-dimensional space. The rate-of-change meaning is what survives, and it is the one that matters in applications (e.g. how a portfolio's value responds to one asset's price, all other prices held fixed).

For $u = f(x_1, x_2, \ldots, x_n)$, a function of $n$ variables, the partial derivative with respect to the $i$th variable $x_i$ is
$$\frac{\partial u}{\partial x_i} = \lim_{h \to 0} \frac{f(x_1, \ldots, x_{i-1}, x_i + h, x_{i+1}, \ldots, x_n) - f(x_1, \ldots, x_i, \ldots, x_n)}{h},$$
where only the $i$th slot is nudged by $h$, and we also write
$$\frac{\partial u}{\partial x_i} = \frac{\partial f}{\partial x_i} = f_{x_i} = f_i = D_i f.$$

### Example 5 — Three variables

Find $f_x$, $f_y$ and $f_z$ if $f(x, y, z) = e^{xy} \ln z$.

*Solution.* Holding $y$ and $z$ constant, $\ln z$ is a constant factor and $\frac{\partial}{\partial x} e^{xy} = e^{xy} \cdot y$ (Chain Rule, inner derivative $y$):
$$f_x = y e^{xy} \ln z.$$
Similarly, with $x$ and $z$ fixed the inner derivative is $x$; and with $x$, $y$ fixed, $e^{xy}$ is the constant and $\frac{d}{dz}\ln z = \frac{1}{z}$:
$$f_y = x e^{xy} \ln z \qquad \text{and} \qquad f_z = \frac{e^{xy}}{z}.$$

---

*End of Unit 1 of Section 14.3. Unit 2 covers higher derivatives, Clairaut's Theorem, partial differential equations (Laplace and wave equations) and the derivation of the Cobb-Douglas production function.*
