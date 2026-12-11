# Section 8.1 — Arc Length: The Arc Length Function

*Covers pp. 528–530 of the book (PDF pp. 556–558). Turns the arc length formula into a function of the upper endpoint, reads off its derivative with the Fundamental Theorem, and introduces the differential $ds$. Example 4.*

---

## The Arc Length Function

Often you want the distance along a curve from a fixed starting point to a *variable* point, not one fixed number. Let a smooth curve $C$ be $y = f(x)$, $a \le x \le b$, and let $s(x)$ be the distance measured along $C$ from the initial point $P_0(a, f(a))$ to the point $Q(x, f(x))$. Then $s$ is a function of $x$, the **arc length function**, and Formula 2 applied on $[a, x]$ gives:

> **Equation 5 — The arc length function.**
> $$s(x) = \int_a^x \sqrt{1 + [f'(t)]^2}\,dt$$
> Here $a$ is the $x$-coordinate of the starting point $P_0$, $x$ is the $x$-coordinate of the moving point $Q$, $f'(t)$ is the slope of the curve at $t$, and $t$ is a dummy variable of integration (renamed from $x$ so that $x$ does not mean two things at once).

Because the integrand is continuous, Part 1 of the Fundamental Theorem of Calculus differentiates Equation 5 instantly:

> **Equation 6 — Rate of change of arc length.**
> $$\frac{ds}{dx} = \sqrt{1 + [f'(x)]^2} = \sqrt{1 + \left(\frac{dy}{dx}\right)^2}$$
> where $ds/dx$ is the rate at which distance along the curve grows per unit increase in $x$, and $dy/dx = f'(x)$ is the slope.

Read Equation 6 geometrically: $ds/dx \ge 1$ always, with equality exactly where the slope $f'(x)$ is $0$. Where the curve is flat, moving one unit right moves you one unit along the curve; where it is steep, you travel much farther along the curve than across. This is the same "speed" idea you will meet again for parametric curves (Section 10.2) and for curves in space (Section 13.3), where reparametrizing by arc length is a key tool. In applied work (for instance, measuring the total variation of a price path), $\int \sqrt{1 + (f')^2}$ is one natural measure of how much a graph wiggles.

> **Equation 7 — The differential of arc length.**
> $$ds = \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx$$
> where $ds$ is a tiny element of length along the curve and $dx$ the corresponding tiny change in $x$.

> **Equation 8 — Symmetric form.**
> $$(ds)^2 = (dx)^2 + (dy)^2$$
> where $dx$, $dy$ are the horizontal and vertical legs of an infinitesimal right triangle and $ds$ is its hypotenuse.

Equation 8 is just the Pythagorean Theorem on the infinitesimal triangle of Figure 7, and it is the best way to remember both arc length formulas. Write $L = \int ds$. Solving (8) for $ds$ with $dx$ factored out gives (7), hence Formula 3. Factoring out $dy$ instead gives
$$ds = \sqrt{1 + \left(\frac{dx}{dy}\right)^2}\,dy,$$
hence Formula 4. One picture, both formulas.

> **Figure 7 — The arc-length triangle.** A curve with a point $P$; from $P$ a horizontal step $dx$ (equal to $\Delta x$), a vertical step $dy$ up to the *tangent line*, and the tangent segment $ds$ as hypotenuse. The true changes along the curve, $\Delta y$ (up to the curve) and $\Delta s$ (the arc itself), are slightly different; as $dx \to 0$ they agree to first order with $dy$ and $ds$.

```plot
{ "title": "Figure 7 — (ds)² = (dx)² + (dy)²", "width": 440, "height": 320, "xRange": [0, 3], "yRange": [0, 1.7],
  "curves": [
    {"fn": "0.15*x*x + 0.5", "domain": [0.2, 2.8], "color": "#1f6fb2", "width": 2.5, "label": "curve (Δs along it)"},
    {"data": [[1,0.65],[2.2,1.01]], "mode": "line", "color": "#d1335b", "width": 2.5, "label": "ds (tangent)"},
    {"data": [[1,0.65],[2.2,0.65]], "mode": "line", "color": "#2f9e44", "width": 2},
    {"data": [[2.2,0.65],[2.2,1.01]], "mode": "line", "color": "#e08a1e", "width": 2},
    {"data": [[2.35,0.65],[2.35,1.226]], "mode": "line", "color": "#888"}
  ],
  "points": [{"x": 1, "y": 0.65, "label": "P"}, {"x": 2.2, "y": 1.226}],
  "annotations": [
    {"x": 1.6, "y": 0.58, "text": "dx = Δx", "color": "#2f9e44"},
    {"x": 2.05, "y": 0.83, "text": "dy", "color": "#e08a1e"},
    {"x": 2.55, "y": 0.95, "text": "Δy", "color": "#666"},
    {"x": 1.5, "y": 0.95, "text": "ds", "color": "#d1335b"},
    {"x": 1.7, "y": 1.25, "text": "Δs", "color": "#1f6fb2"}
  ] }
```

### Example 4 — An arc length function you can write in closed form

Find the arc length function for the curve $y = x^2 - \tfrac18\ln x$ taking $P_0(1, 1)$ as the starting point.

*Solution.* With $f(x) = x^2 - \tfrac18\ln x$ we get
$$f'(x) = 2x - \frac{1}{8x}.$$
Now the trick that makes these textbook curves work: $1 + [f'(x)]^2$ turns out to be a perfect square.
$$1 + [f'(x)]^2 = 1 + \left(2x - \frac{1}{8x}\right)^2 = 1 + 4x^2 - \frac12 + \frac{1}{64x^2} = 4x^2 + \frac12 + \frac{1}{64x^2} = \left(2x + \frac{1}{8x}\right)^2.$$
(Expanding $(2x - \tfrac{1}{8x})^2$ gives a middle term $-2\cdot 2x\cdot\tfrac{1}{8x} = -\tfrac12$; adding 1 flips it to $+\tfrac12$, which is exactly the middle term of $(2x + \tfrac{1}{8x})^2$.) Since $x > 0$, $2x + \tfrac{1}{8x} > 0$, so
$$\sqrt{1 + [f'(x)]^2} = 2x + \frac{1}{8x}.$$
Thus the arc length function is
$$s(x) = \int_1^x \sqrt{1 + [f'(t)]^2}\,dt = \int_1^x \left(2t + \frac{1}{8t}\right)dt = \Big[t^2 + \tfrac18\ln t\Big]_1^x = x^2 + \tfrac18\ln x - 1.$$
For instance, the arc length along the curve from $(1, 1)$ to $(3, f(3))$ is
$$s(3) = 3^2 + \tfrac18\ln 3 - 1 = 8 + \frac{\ln 3}{8} \approx 8.1373.$$

The perfect-square pattern is worth memorizing: whenever $f'(x) = A - B$ with $4AB = 1$, then $1 + (A - B)^2 = (A + B)^2$. Exercises 9, 10, 22 and 34 are built on it.

> **Note — Reading Figures 8 and 9.** Figure 8 shows what $s(x)$ measures on the curve of Example 4; Figure 9 graphs $s$ itself. Why is $s(x)$ negative when $x < 1$? Because $s(x) = \int_1^x(\cdots)\,dt$ has its limits reversed when $x < 1$: the integrand is positive, so the integral is $-(\text{length from } x \text{ to } 1)$. The arc length function is a *signed* distance from $P_0$: positive to the right of the starting point, negative to the left.

> **Figure 8 — The arc length function on $y = x^2 - \frac18\ln x$.** The curve for $0 < x \le 2$, with a minimum near $x = \tfrac14$; the starting point $P_0(1, 1)$; the arc from $P_0$ to a later point above $x$ highlighted and labelled $s(x)$.

```plot
{ "title": "Figure 8 — s(x) measured along y = x² − (1/8) ln x from P₀(1, 1)", "width": 400, "height": 340, "xRange": [0, 2], "yRange": [0, 3.2],
  "curves": [
    {"fn": "x*x - log(x)/8", "domain": [0.05, 1.85], "color": "#1f6fb2", "width": 2, "label": "y = x² − (1/8) ln x"},
    {"fn": "x*x - log(x)/8", "domain": [1, 1.6], "color": "#d1335b", "width": 4, "label": "s(x)"}
  ],
  "lines": [{"type": "vertical", "x": 1.6, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 1, "y": 1, "label": "P₀(1, 1)"}, {"x": 1.6, "y": 2.5012}],
  "annotations": [{"x": 1.6, "y": 0.12, "text": "x"}] }
```

> **Figure 9 — The arc length function $s(x) = x^2 + \frac18\ln x - 1$.** An increasing curve, very steep near $x = 0$ (where it tends to $-\infty$), crossing the $x$-axis at $x = 1$ and rising to $s(2) \approx 3.09$.

```plot
{ "title": "Figure 9 — s(x) = x² + (1/8) ln x − 1", "width": 400, "height": 340, "xRange": [0, 2], "yRange": [-1.5, 3.2],
  "curves": [{"fn": "x*x + log(x)/8 - 1", "domain": [0.01, 2], "color": "#d1335b", "width": 2.5, "label": "s(x)"}],
  "points": [{"x": 1, "y": 0, "label": "(1, 0)"}] }
```

---

## Summary of Section 8.1

| Curve | Arc length | When to prefer it |
|---|---|---|
| $y = f(x)$, $a \le x \le b$ | $\displaystyle\int_a^b \sqrt{1 + (dy/dx)^2}\,dx$ | $y$ is a nice function of $x$ |
| $x = g(y)$, $c \le y \le d$ | $\displaystyle\int_c^d \sqrt{1 + (dx/dy)^2}\,dy$ | $x$ is a nice function of $y$, or $dy/dx$ is infinite on the arc |
| arc length function | $\displaystyle s(x) = \int_a^x \sqrt{1 + [f'(t)]^2}\,dt$, $\; ds/dx = \sqrt{1 + (f')^2}$ | distance from a fixed start to a variable point |

Common traps:
- Forgetting to square the derivative, or squaring $1 + f'$ instead of $f'$.
- Writing $\sqrt{1 + (f')^2} = 1 + f'$. Never; the only escape from the root is a perfect square, as in Example 4.
- Using the wrong variable's limits: in Formula 4 the limits are $y$-values.
- Expecting a closed form: most arc lengths need Simpson's Rule or a calculator (Example 3).

---

*End of Unit 2 of Section 8.1. Unit 3 covers Exercises 1–42.*
