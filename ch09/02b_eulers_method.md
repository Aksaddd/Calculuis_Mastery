# Section 9.2 — Euler's Method

*Covers pp. 575–577 of the book (PDF pp. 603–605). The numerical counterpart of the direction field: walk along the field in small straight steps to approximate one particular solution. Examples 3–4, Figures 12–16, the Euler step formula and the step-size table.*

---

## Euler's Method

A direction field tells you which way a solution heads at every point. Euler's method turns that into numbers: start at the initial point, take a small straight step in the direction the field indicates, look at the field again where you land, and repeat. We use the same initial-value problem that introduced direction fields:

$$y' = x + y \qquad y(0) = 1$$

### First attempt: one tangent line

At the starting point the equation gives $y'(0) = 0 + 1 = 1$, so the solution curve has slope 1 at $(0, 1)$. The crudest approximation is the tangent line there, i.e. the linear approximation of Section 3.10:

$$L(x) = 1 + 1\cdot(x - 0) = x + 1$$

Figure 12 compares it with the true solution. Near $x = 0$ it is excellent; by $x = 1$ it is visibly too low, because the true curve keeps getting steeper (its slope $x + y$ grows) while the tangent line's slope is stuck at 1.

> **Figure 12 — First Euler approximation.** The solution curve through $(0, 1)$ and the tangent line $y = L(x) = x + 1$, for $0 \le x \le 1.2$. The line starts on the curve and falls further and further below it.

```plot
{ "title": "Figure 12 — the tangent line as a first approximation", "width": 440, "height": 320,
  "xRange": [0, 1.2], "yRange": [0, 3.5], "xStep": 0.5, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "2*exp(x) - x - 1", "color": "#1f2430", "width": 2, "label": "solution curve"},
    {"fn": "x + 1", "color": "#d9822b", "width": 2, "label": "y = L(x)"}
  ],
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}] }
```

### Euler's improvement: stop and correct

Euler's idea: use the tangent line only for a **short** distance, then make a midcourse correction by reading the new direction from the field. The horizontal distance you travel on each straight piece is the **step size**, written $h$.

With $h = 0.5$: travel along $L$ to $x = 0.5$. Since $L(0.5) = 1.5$, we accept $y(0.5) \approx 1.5$ and take $(0.5, 1.5)$ as the new starting point. The equation gives the slope there as $y' = 0.5 + 1.5 = 2$, so the next piece is the line through $(0.5, 1.5)$ with slope 2:

$$y = 1.5 + 2(x - 0.5) = 2x + 0.5$$

which we use for $x > 0.5$ (the second, orange segment in Figure 13). At $x = 1$ it gives $2.5$, much closer to the truth than $L(1) = 2$. Halving the step again, to $h = 0.25$, makes four corrections instead of two and gives the still better polygon of Figure 14.

> **Figure 13 — Euler approximation with step size 0.5.** The solution curve and a two-segment polygon from $(0, 1)$ to $(0.5, 1.5)$ (slope 1) and on to $(1, 2.5)$ (slope 2).

```plot
{ "title": "Figure 13 — Euler approximation, h = 0.5", "width": 440, "height": 320,
  "xRange": [0, 1.2], "yRange": [0, 3.5], "xStep": 0.5, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "2*exp(x) - x - 1", "color": "#1f2430", "width": 2, "label": "solution curve"},
    {"data": [[0, 1], [0.5, 1.5], [1, 2.5]], "mode": "line", "color": "#d9822b", "width": 2, "label": "Euler, h = 0.5"}
  ],
  "points": [{"x": 0, "y": 1}, {"x": 0.5, "y": 1.5, "label": "(0.5, 1.5)"}, {"x": 1, "y": 2.5, "label": "(1, 2.5)"}] }
```

> **Figure 14 — Euler approximation with step size 0.25.** The solution curve and a four-segment polygon through $(0, 1)$, $(0.25, 1.25)$, $(0.5, 1.625)$, $(0.75, 2.15625)$, $(1, 2.882813)$. It hugs the curve more closely than the polygon of Figure 13.

```plot
{ "title": "Figure 14 — Euler approximation, h = 0.25", "width": 440, "height": 320,
  "xRange": [0, 1.2], "yRange": [0, 3.5], "xStep": 0.25, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "2*exp(x) - x - 1", "color": "#1f2430", "width": 2, "label": "solution curve"},
    {"data": [[0, 1], [0.25, 1.25], [0.5, 1.625], [0.75, 2.15625], [1, 2.88281]], "mode": "line", "color": "#d9822b", "width": 2, "label": "Euler, h = 0.25"}
  ],
  "points": [{"x": 0, "y": 1}, {"x": 0.25, "y": 1.25}, {"x": 0.5, "y": 1.625}, {"x": 0.75, "y": 2.15625}, {"x": 1, "y": 2.88281}] }
```

In words, Euler's method is: **start at the initial point; move in the direction the field indicates; after a short distance, read the slope at your new location and change direction accordingly; repeat.** It does not give the exact solution, only an approximation. But the smaller the step size, the more midcourse corrections you make, and the better the approximation (compare Figures 12, 13 and 14).

### The general formula

Now make this a formula. For the general first-order initial-value problem

$$y' = F(x, y) \qquad y(x_0) = y_0$$

we look for approximate values of the solution at the equally spaced numbers

$$x_0,\quad x_1 = x_0 + h,\quad x_2 = x_1 + h,\quad \dots$$

where $h$ is the step size. At $(x_0, y_0)$ the slope is $F(x_0, y_0)$. Moving a horizontal distance $h$ along a line of that slope raises (or lowers) $y$ by **rise = slope $\times$ run** $= h\,F(x_0, y_0)$ (Figure 15). So the approximate value at $x_1$ is

$$y_1 = y_0 + hF(x_0, y_0)$$

Repeating from $(x_1, y_1)$ gives $y_2 = y_1 + hF(x_1, y_1)$, and so on.

> **Euler's Method.** Approximate values of the solution of the initial-value problem $y' = F(x, y)$, $y(x_0) = y_0$, with step size $h$, at $x_n = x_{n-1} + h$, are
> $$y_n = y_{n-1} + hF(x_{n-1}, y_{n-1}) \qquad n = 1, 2, 3, \dots$$
> Here $h$ is the step size (the horizontal length of each step), $x_n = x_0 + nh$ is the $n$th grid point, $y_n$ is the approximation to the true value $y(x_n)$, and $F(x_{n-1}, y_{n-1})$ is the slope the differential equation prescribes at the previous point.

> **Figure 15 — One Euler step.** The solution curve through $(x_0, y_0)$ and the line of slope $F(x_0, y_0)$ through that point. A horizontal leg of length $h$ runs from $x_0$ to $x_1$; a vertical leg of length $hF(x_0, y_0)$ rises from there to the point $(x_1, y_1)$ on the line. (Drawn here with $F(x, y) = x + y$, $(x_0, y_0) = (0, 1)$ and $h = 0.6$, so $y_1 = 1.6$; the true value $y(0.6) \approx 2.04$ is higher.)

```plot
{ "title": "Figure 15 — one Euler step: y₁ = y₀ + h·F(x₀, y₀)", "width": 460, "height": 320,
  "xRange": [-0.3, 1], "yRange": [0, 2.6], "xStep": 0.2, "yStep": 0.5, "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "2*exp(x) - x - 1", "color": "#1f2430", "width": 2, "label": "solution curve"},
    {"fn": "1 + x", "domain": [-0.2, 0.85], "color": "#d9822b", "width": 2, "label": "slope = F(x₀, y₀)"},
    {"data": [[0, 1], [0.6, 1]], "mode": "line", "color": "#1f6fb2", "width": 1.6},
    {"data": [[0.6, 1], [0.6, 1.6]], "mode": "line", "color": "#1f6fb2", "width": 1.6}
  ],
  "lines": [{"type": "vertical", "x": 0.6, "color": "#aaa", "dash": "4 4"}],
  "points": [{"x": 0, "y": 1, "label": "(x₀, y₀)"}, {"x": 0.6, "y": 1.6, "label": "(x₁, y₁)"}],
  "annotations": [{"x": 0.3, "y": 0.9, "text": "h", "color": "#1f6fb2"}, {"x": 0.62, "y": 1.3, "text": "h·F(x₀, y₀)", "color": "#1f6fb2"}] }
```

Two ways to remember the formula: it is the linear approximation $y(x + h) \approx y(x) + h\,y'(x)$ applied over and over, with $y'$ supplied by the differential equation; and it is the left-endpoint Riemann sum for $y(x_n) = y_0 + \int_{x_0}^{x_n} y'(s)\,ds$ (Section 5.2), except that each rectangle height uses the *approximate* $y$ found so far.

---

### Example 3 — An Euler table for $y' = x + y$

Use Euler's method with step size $0.1$ to construct a table of approximate values for the solution of the initial-value problem

$$y' = x + y \qquad y(0) = 1$$

*Solution.* Here $h = 0.1$, $x_0 = 0$, $y_0 = 1$ and $F(x, y) = x + y$. Each step evaluates $F$ at the current point and adds $h$ times it:

$$y_1 = y_0 + hF(x_0, y_0) = 1 + 0.1(0 + 1) = 1.1$$

$$y_2 = y_1 + hF(x_1, y_1) = 1.1 + 0.1(0.1 + 1.1) = 1.22$$

$$y_3 = y_2 + hF(x_2, y_2) = 1.22 + 0.1(0.2 + 1.22) = 1.362$$

So if $y(x)$ is the exact solution, $y(0.3) \approx 1.362$. Continuing in the same way (for instance $y_4 = 1.362 + 0.1(0.3 + 1.362) = 1.5282$) produces the table. $\blacksquare$

**Table — Euler's method for $y' = x + y$, $y(0) = 1$, $h = 0.1$**

| $n$ | $x_n$ | $y_n$ | | $n$ | $x_n$ | $y_n$ |
|---|---|---|---|---|---|---|
| 1 | 0.1 | 1.100000 | | 6 | 0.6 | 1.943122 |
| 2 | 0.2 | 1.220000 | | 7 | 0.7 | 2.197434 |
| 3 | 0.3 | 1.362000 | | 8 | 0.8 | 2.487178 |
| 4 | 0.4 | 1.528200 | | 9 | 0.9 | 2.815895 |
| 5 | 0.5 | 1.721020 | | 10 | 1.0 | 3.187485 |

Organize hand computations exactly like this: columns $n$, $x_n$, $y_n$, $F(x_n, y_n)$, $hF(x_n, y_n)$. Most arithmetic slips in Euler problems come from using $x_n$ where $x_{n-1}$ belongs. (TEC Module 9.2B shows Euler's method numerically and visually for several equations and step sizes.)

### Shrinking the step size

For more accuracy, decrease $h$. With many small steps the arithmetic becomes heavy, so in practice you program a calculator or computer. The next table shows Euler estimates for the same problem with decreasing step sizes.

**Table — Euler estimates for $y' = x + y$, $y(0) = 1$**

| Step size | Euler estimate of $y(0.5)$ | Euler estimate of $y(1)$ |
|---|---|---|
| 0.500 | 1.500000 | 2.500000 |
| 0.250 | 1.625000 | 2.882813 |
| 0.100 | 1.721020 | 3.187485 |
| 0.050 | 1.757789 | 3.306595 |
| 0.020 | 1.781212 | 3.383176 |
| 0.010 | 1.789264 | 3.409628 |
| 0.005 | 1.793337 | 3.423034 |
| 0.001 | 1.796619 | 3.433848 |

The estimates appear to settle down toward limits, which are the true values $y(0.5)$ and $y(1)$. In fact the exact solution is $y = 2e^x - x - 1$, so $y(0.5) = 2\sqrt{e} - 1.5 \approx 1.797443$ and $y(1) = 2e - 2 \approx 3.436564$. Compare with the table: going from $h = 0.01$ to $h = 0.001$ cuts the error at $x = 1$ from about $0.027$ to about $0.0027$, a factor of 10. That is the signature of a **first-order method**: the error is roughly proportional to $h$. (Exercises 19 and 25 ask you to discover this yourself.) Note also that every estimate is too low: this solution is concave upward, so each tangent-line step undershoots.

> **Note.** The software packages that compute numerical solutions of differential equations use refinements of Euler's method (for instance the Runge–Kutta methods), not Euler's method itself. Euler's method is simple but not very accurate; it is, however, the basic idea that all the more accurate methods build on. The same "step along the slope" idea is how stochastic models in quantitative finance are simulated (the Euler–Maruyama scheme), so it is worth understanding thoroughly.

> **Figure 16 — Euler approximations approaching the exact solution.** The exact solution curve of $y' = x + y$, $y(0) = 1$ on $0 \le x \le 1$ together with the Euler polygons for step sizes $0.5, 0.25, 0.1, 0.05, 0.02, 0.01$ and $0.005$. All lie below the curve; as $h \to 0$ they close in on it. (Plotted here: $h = 0.5, 0.25, 0.1, 0.05, 0.02$ and the exact curve; at this scale the polygons for $h = 0.01$ and $0.005$ are indistinguishable from the curve.)

```plot
{ "title": "Figure 16 — Euler approximations approaching the exact solution", "width": 480, "height": 340,
  "xRange": [0, 1.1], "yRange": [0.8, 3.6], "xStep": 0.5, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "curves": [
    {"data": [[0,1],[0.5,1.5],[1,2.5]], "mode": "line", "color": "#d9822b", "width": 1.5, "label": "h = 0.5"},
    {"data": [[0,1],[0.25,1.25],[0.5,1.625],[0.75,2.15625],[1,2.88281]], "mode": "line", "color": "#c9a227", "width": 1.5, "label": "h = 0.25"},
    {"data": [[0,1],[0.1,1.1],[0.2,1.22],[0.3,1.362],[0.4,1.5282],[0.5,1.72102],[0.6,1.94312],[0.7,2.19743],[0.8,2.48718],[0.9,2.8159],[1,3.18748]], "mode": "line", "color": "#2f8f5b", "width": 1.5, "label": "h = 0.1"},
    {"data": [[0,1],[0.05,1.05],[0.1,1.105],[0.15,1.16525],[0.2,1.23101],[0.25,1.30256],[0.3,1.38019],[0.35,1.4642],[0.4,1.55491],[0.45,1.65266],[0.5,1.75779],[0.55,1.87068],[0.6,1.99171],[0.65,2.1213],[0.7,2.25986],[0.75,2.40786],[0.8,2.56575],[0.85,2.73404],[0.9,2.91324],[0.95,3.1039],[1,3.3066]], "mode": "line", "color": "#1f6fb2", "width": 1.5, "label": "h = 0.05"},
    {"data": [[0,1],[0.1,1.10816],[0.2,1.23799],[0.3,1.39174],[0.4,1.57189],[0.5,1.78121],[0.6,2.02272],[0.7,2.29978],[0.8,2.61608],[0.9,2.97571],[1,3.38318]], "mode": "line", "color": "#7b4fa0", "width": 1.5, "label": "h = 0.02"},
    {"fn": "2*exp(x) - x - 1", "domain": [0, 1], "color": "#1f2430", "width": 2.4, "label": "exact"}
  ] }
```

(The $h = 0.02$ polygon is drawn through every fifth Euler point, which is indistinguishable at this scale.)

---

### Example 4 — Estimating the current in the RL circuit

In Example 2 the circuit had resistance $12\ \Omega$, inductance $4$ H and a $60$ V battery, and with the switch closed at $t = 0$ the current satisfied

$$\frac{dI}{dt} = 15 - 3I \qquad I(0) = 0$$

Estimate the current in the circuit half a second after the switch is closed.

*Solution.* Apply Euler's method with $F(t, I) = 15 - 3I$, $t_0 = 0$, $I_0 = 0$ and step size $h = 0.1$ second. Five steps reach $t = 0.5$:

$$I_1 = 0 + 0.1(15 - 3\cdot 0) = 1.5$$

$$I_2 = 1.5 + 0.1(15 - 3\cdot 1.5) = 2.55$$

$$I_3 = 2.55 + 0.1(15 - 3\cdot 2.55) = 3.285$$

$$I_4 = 3.285 + 0.1(15 - 3\cdot 3.285) = 3.7995$$

$$I_5 = 3.7995 + 0.1(15 - 3\cdot 3.7995) = 4.15965$$

So the current after $0.5$ s is

$$I(0.5) \approx 4.16 \text{ A}$$

$\blacksquare$

A check you can run yourself: the exact solution is $I = 5 - 5e^{-3t}$, so $I(0.5) = 5 - 5e^{-1.5} \approx 3.88$ A. Here Euler *over*estimates, because this solution is concave downward (it bends over toward the equilibrium), so tangent-line steps overshoot. With $h = 0.1$ the error is about $0.28$ A, around 7%; a smaller $h$ would shrink it roughly in proportion. Each step of this equation is $I_n = I_{n-1} + 0.1(15 - 3I_{n-1}) = 1.5 + 0.7\,I_{n-1}$, so the Euler values approach 5 geometrically, just as the true current does.

```plot
{ "title": "Example 4 — Euler (h = 0.1) vs. exact current", "width": 440, "height": 300,
  "xRange": [0, 0.6], "yRange": [0, 5.5], "xStep": 0.1, "yStep": 1, "xLabel": "t", "yLabel": "I",
  "field": {"dx": "1", "dy": "15 - 3*y", "grid": [13, 12], "mode": "slope"},
  "curves": [
    {"fn": "5 - 5*exp(-3*x)", "color": "#c0392b", "width": 2, "label": "exact"},
    {"data": [[0,0],[0.1,1.5],[0.2,2.55],[0.3,3.285],[0.4,3.7995],[0.5,4.15965]], "mode": "line", "color": "#d9822b", "width": 2, "label": "Euler"}
  ],
  "points": [{"x": 0.5, "y": 4.15965, "label": "≈ 4.16"}, {"x": 0.5, "y": 3.8843, "style": "open", "label": "3.88"}] }
```

---

## Summary of Section 9.2

- $y' = F(x, y)$ assigns a slope to every point; the **direction field** draws those slopes, and solution curves run parallel to it.
- Sketch fields by finding where $F = 0$ (horizontal segments, candidates for equilibria) and the sign of $F$ in each region.
- **Autonomous** equations $y' = f(y)$ have identical rows of segments, and horizontal shifts of solutions are solutions.
- **Euler's method**: $y_n = y_{n-1} + hF(x_{n-1}, y_{n-1})$. Error shrinks roughly in proportion to $h$; concavity of the solution tells you whether it under- or overestimates.

---

*End of Unit 2 of Section 9.2. Unit 3 is the exercise set (Exercises 1–28).*
