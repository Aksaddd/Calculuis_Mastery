# Section 14.4 — Differentials and Functions of Three or More Variables

*Covers pp. 896–898 of the book (PDF pp. 924–926). This unit defines the total differential $dz$, compares it with the true increment $\Delta z$, uses it to estimate measurement errors, and extends everything to three or more variables. Examples 4–6.*

---

## Differentials

### One variable, recalled

For a differentiable function of one variable $y = f(x)$, the differential $dx$ is treated as an **independent variable**: it may be given any real value. The differential of $y$ is then defined by

$$\textbf{(9)}\qquad dy = f'(x)\,dx$$

(Section 3.10). Here $f'(x)$ is the slope of the tangent line, $dx$ is a chosen horizontal step, and $dy$ is the resulting rise *along the tangent line*. Figure 6 separates the two kinds of change: $\Delta y$ is the change in height of the **curve**, $dy$ the change in height of the **tangent line**, when $x$ moves by $dx = \Delta x$.

> **Figure 6 — Increment $\Delta y$ versus differential $dy$.** A rising, concave-up curve $y = f(x)$ and its tangent line $y = f(a) + f'(a)(x - a)$ at $x = a$. A horizontal step $dx = \Delta x$ is drawn from $a$ to $a + \Delta x$. At $x = a + \Delta x$ two vertical segments start from the level $f(a)$: the shorter one, $dy$, reaches the tangent line; the longer one, $\Delta y$, reaches the curve. Here $f(x) = 0.3x^2 + 1$, $a = 1$, $\Delta x = 1.5$, so $dy = 0.9$ and $\Delta y = 1.575$.

```plot
{ "title": "Figure 6 — Δy (curve) vs dy (tangent line)", "width": 480, "height": 320,
  "xRange": [0, 3.2], "yRange": [0, 3.5], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "0.3*x*x + 1", "color": "#1f6fb2", "width": 2, "label": "y = f(x)"},
    {"fn": "1.3 + 0.6*(x - 1)", "color": "#b04a2f", "label": "tangent line"}
  ],
  "lines": [
    {"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"},
    {"type": "vertical", "x": 2.5, "color": "#888", "dash": "4 4"}
  ],
  "arrows": [
    {"from": [1, 1.3], "to": [2.5, 1.3], "color": "#555", "label": "dx = Δx"},
    {"from": [2.45, 1.3], "to": [2.45, 2.2], "color": "#b04a2f", "label": "dy"},
    {"from": [2.75, 1.3], "to": [2.75, 2.875], "color": "#1f6fb2", "label": "Δy"}
  ],
  "points": [{"x": 1, "y": 1.3, "label": "(a, f(a))"}],
  "annotations": [{"x": 0.6, "y": 0.4, "text": "a = 1, a + Δx = 2.5"}] }
```

### Two variables

For a differentiable function of two variables $z = f(x, y)$, the differentials $dx$ and $dy$ are again **independent variables** (any values allowed). The **differential** $dz$, also called the **total differential**, is

> **(10) Total differential.**
> $$dz = f_x(x, y)\,dx + f_y(x, y)\,dy = \frac{\partial z}{\partial x}\,dx + \frac{\partial z}{\partial y}\,dy$$
> where $dx$ and $dy$ are the (freely chosen) changes in $x$ and $y$, $\partial z/\partial x = f_x$ and $\partial z/\partial y = f_y$ are the partial derivatives evaluated at the point $(x, y)$, and $dz$ is the resulting change predicted by the tangent plane. The notation $df$ is sometimes used instead of $dz$.

Compare with (9): one slope-times-step term per input variable.

Now take $dx = \Delta x = x - a$ and $dy = \Delta y = y - b$ and evaluate the partials at $(a, b)$. Equation 10 becomes
$$dz = f_x(a, b)(x - a) + f_y(a, b)(y - b),$$
which is exactly the correction term in the linear approximation (4). So in differential notation the linear approximation reads
$$f(x, y) \approx f(a, b) + dz.$$

Figure 7 is the 3D counterpart of Figure 6: $dz$ is the change in height of the **tangent plane**, while $\Delta z$ is the change in height of the **surface** $z = f(x, y)$, as $(x, y)$ moves from $(a, b)$ to $(a + \Delta x, b + \Delta y)$. "$\Delta z \approx dz$" is just "the plane is close to the surface nearby".

> **Figure 7 — Geometric meaning of $dz$ and $\Delta z$.** A surface $z = f(x, y)$ with the point $(a, b, f(a, b))$ on it and the tangent plane $z - f(a, b) = f_x(a, b)(x - a) + f_y(a, b)(y - b)$ there. In the $xy$-plane the base point $(a, b, 0)$ is moved by $\Delta x = dx$ and $\Delta y = dy$ to $(a + \Delta x, b + \Delta y, 0)$. Above that new point, starting from height $f(a, b)$, a segment of length $dz$ rises to the tangent plane and a longer segment of length $\Delta z$ rises to the surface point $(a + \Delta x, b + \Delta y, f(a + \Delta x, b + \Delta y))$. Below, $f(x, y) = 1 + 0.2x^2 + 0.3y^2$, $(a, b) = (1, 1)$, $\Delta x = \Delta y = 1$: $dz = 1$, $\Delta z = 1.5$.

```plot
{ "type": "3d", "title": "Figure 7 — dz (to the tangent plane) and Δz (to the surface)", "width": 480, "height": 380,
  "box": {"x": [0, 2.4], "y": [0, 2.4], "z": [0, 3.5]},
  "surfaces": [
    {"fn": "1 + 0.2*x*x + 0.3*y*y", "x": [0, 2.4], "y": [0, 2.4], "grid": 20, "color": "#5b8fd1"},
    {"fn": "1.5 + 0.4*(x - 1) + 0.6*(y - 1)", "x": [0.4, 2.3], "y": [0.4, 2.3], "grid": 8, "color": "#e3b04b"}
  ],
  "curves3d": [
    {"x": "1", "y": "1", "z": "t", "t": [0, 1.5], "color": "#888"},
    {"x": "2", "y": "2", "z": "t", "t": [0, 1.5], "color": "#888"},
    {"x": "2", "y": "2", "z": "1.5 + t", "t": [0, 1.0], "color": "#b04a2f"},
    {"x": "2.05", "y": "2.05", "z": "1.5 + t", "t": [0, 1.5], "color": "#1f6fb2"},
    {"x": "1 + t", "y": "1 + t", "z": "1.5", "t": [0, 1], "color": "#888"}
  ],
  "points3d": [
    {"at": [1, 1, 1.5], "label": "(a, b, f(a, b))"},
    {"at": [2, 2, 3.0], "label": "surface point"},
    {"at": [2, 2, 2.5], "label": "dz"},
    {"at": [2.05, 2.05, 2.25], "label": "Δz"},
    {"at": [1, 1, 0], "label": "(a, b, 0)"},
    {"at": [2, 2, 0], "label": "(a+Δx, b+Δy, 0)"}
  ] }
```

### Example 4 — Comparing $dz$ and $\Delta z$

(a) If $z = f(x, y) = x^2 + 3xy - y^2$, find the differential $dz$.
(b) If $x$ changes from $2$ to $2.05$ and $y$ changes from $3$ to $2.96$, compare the values of $\Delta z$ and $dz$.

*Solution.*

(a) The partials are $\partial z/\partial x = 2x + 3y$ and $\partial z/\partial y = 3x - 2y$, so by Definition 10
$$dz = \frac{\partial z}{\partial x}\,dx + \frac{\partial z}{\partial y}\,dy = (2x + 3y)\,dx + (3x - 2y)\,dy.$$

(b) Take $x = 2$, $y = 3$, $dx = \Delta x = 0.05$ and $dy = \Delta y = -0.04$ (note the sign: $y$ *decreases*). Then
$$dz = [2(2) + 3(3)](0.05) + [3(2) - 2(3)](-0.04) = 13(0.05) + 0 = 0.65.$$
(At this point $f_y = 0$, so to first order the change in $y$ does not matter at all.) The exact increment is
$$\Delta z = f(2.05, 2.96) - f(2, 3) = \left[(2.05)^2 + 3(2.05)(2.96) - (2.96)^2\right] - \left[2^2 + 3(2)(3) - 3^2\right]$$
$$= [4.2025 + 18.204 - 8.7616] - 13 = 13.6449 - 13 = 0.6449.$$
So $\Delta z \approx dz$, but $dz$ was far easier to compute: no squaring of $2.96$ required.

> **Note.** In Example 4, $dz$ is close to $\Delta z$ because the tangent plane is a good approximation to the surface $z = x^2 + 3xy - y^2$ near $(2, 3, 13)$. See Figure 8.

> **Figure 8 — The surface $z = x^2 + 3xy - y^2$ and its tangent plane at $(2, 3, 13)$.** A 3D view over roughly $0 \le x \le 5$, $0 \le y \le 4$, with $z$ from about $-20$ to $60$. Since $f_x(2, 3) = 13$ and $f_y(2, 3) = 0$, the tangent plane is $z = 13 + 13(x - 2) = 13x - 13$, which does not tilt in the $y$-direction. Near $(2, 3)$ the surface and the plane nearly coincide.

```plot
{ "type": "3d", "title": "Figure 8 — z = x² + 3xy − y² and z = 13x − 13", "width": 460, "height": 360,
  "box": {"x": [0, 5], "y": [0, 4], "z": [-20, 70]},
  "surfaces": [
    {"fn": "x*x + 3*x*y - y*y", "x": [0, 5], "y": [0, 4], "grid": 22, "color": "#5b8fd1"},
    {"fn": "13*x - 13", "x": [0.5, 5], "y": [0, 4], "grid": 8, "color": "#e3b04b"}
  ],
  "points3d": [{"at": [2, 3, 13], "label": "(2, 3, 13)"}] }
```

### Example 5 — Maximum error in the volume of a cone

A right circular cone has base radius and height measured as $10$ cm and $25$ cm, each with a possible measurement error of up to $0.1$ cm. Use differentials to estimate the maximum error in the computed volume.

*Solution.* The volume of a cone with base radius $r$ and height $h$ is $V = \pi r^2 h/3$. Its differential is
$$dV = \frac{\partial V}{\partial r}\,dr + \frac{\partial V}{\partial h}\,dh = \frac{2\pi r h}{3}\,dr + \frac{\pi r^2}{3}\,dh.$$
Each error satisfies $|\Delta r| \le 0.1$ and $|\Delta h| \le 0.1$. Both partial derivatives are positive, so the worst case is when both errors push the same way at full size: take $dr = 0.1$ and $dh = 0.1$, with $r = 10$, $h = 25$:
$$dV = \frac{500\pi}{3}(0.1) + \frac{100\pi}{3}(0.1) = \frac{50\pi}{3} + \frac{10\pi}{3} = 20\pi.$$
So the maximum error in the computed volume is about $20\pi\ \text{cm}^3 \approx 63\ \text{cm}^3$.

Notice where the error comes from: the radius term ($\tfrac{50\pi}{3}$) is five times the height term, because $V$ depends on $r$ quadratically. If you could improve only one measurement, improve the radius. This kind of attribution (which input dominates the error budget?) is the main practical use of differentials.

> **Note (the general recipe).** To bound the error in $Q = f(x_1, \dots, x_n)$ from errors $|\Delta x_i| \le \delta_i$, use $|\Delta Q| \approx |dQ| \le \sum_i |\partial Q/\partial x_i|\,\delta_i$, where $\partial Q/\partial x_i$ is evaluated at the measured values and $\delta_i$ is the largest possible error in the $i$th measurement. With all partials positive, as in Examples 5 and 6, this is just $dQ$ with every $dx_i = \delta_i$.

---

## Functions of Three or More Variables

Linear approximations, differentiability and differentials carry over word for word to functions of more variables; a differentiable function is defined by an expression like the one in Definition 7, with one $\varepsilon$ term per variable. For $f(x, y, z)$ the linear approximation at $(a, b, c)$ is

> **Linear approximation in three variables.**
> $$f(x, y, z) \approx f(a, b, c) + f_x(a, b, c)(x - a) + f_y(a, b, c)(y - b) + f_z(a, b, c)(z - c)$$
> where $(a, b, c)$ is the base point and $f_x, f_y, f_z$ are the partial derivatives there. The **linearization** $L(x, y, z)$ is the right side.

If $w = f(x, y, z)$, the **increment** of $w$ is
$$\Delta w = f(x + \Delta x, y + \Delta y, z + \Delta z) - f(x, y, z),$$
and the **differential** $dw$ is defined in terms of the independent differentials $dx$, $dy$, $dz$ by

> **Total differential in three variables.**
> $$dw = \frac{\partial w}{\partial x}\,dx + \frac{\partial w}{\partial y}\,dy + \frac{\partial w}{\partial z}\,dz$$
> where $dx, dy, dz$ are the changes in the inputs and each partial derivative is the rate of change of $w$ with respect to that input alone.

(The $\Delta z$ here is the change in the *input* $z$, not the output; the letter is doing double duty.)

### Example 6 — Error in the volume of a box

The dimensions of a rectangular box are measured as $75$ cm, $60$ cm and $40$ cm, each correct to within $0.2$ cm. Use differentials to estimate the largest possible error in the volume computed from these measurements.

*Solution.* With dimensions $x$, $y$, $z$, the volume is $V = xyz$, so
$$dV = \frac{\partial V}{\partial x}\,dx + \frac{\partial V}{\partial y}\,dy + \frac{\partial V}{\partial z}\,dz = yz\,dx + xz\,dy + xy\,dz.$$
We know $|\Delta x| \le 0.2$, $|\Delta y| \le 0.2$, $|\Delta z| \le 0.2$. All three partials are positive, so the largest error comes from $dx = dy = dz = 0.2$ with $x = 75$, $y = 60$, $z = 40$:
$$\Delta V \approx dV = (60)(40)(0.2) + (75)(40)(0.2) + (75)(60)(0.2) = 480 + 600 + 900 = 1980.$$
So an error of only $0.2$ cm in each dimension can produce an error of up to about $1980\ \text{cm}^3$ in the computed volume. That sounds large, but the volume itself is $75 \cdot 60 \cdot 40 = 180{,}000\ \text{cm}^3$, so the error is only about $1\%$.

A neat way to see the $1\%$: divide $dV = yz\,dx + xz\,dy + xy\,dz$ by $V = xyz$ to get
$$\frac{dV}{V} = \frac{dx}{x} + \frac{dy}{y} + \frac{dz}{z},$$
which says *relative* errors add for products. Here $\frac{0.2}{75} + \frac{0.2}{60} + \frac{0.2}{40} \approx 0.0027 + 0.0033 + 0.005 = 0.011$. The same "logarithmic differential" trick handles Exercises 40 and 41, and is the reason percentage returns compound additively to first order in finance.

---

*End of Unit 2 of Section 14.4. Unit 3 gives the exercises for the section.*
