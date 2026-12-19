# Section 10.2 — Calculus with Parametric Curves: Arc Length and Surface Area

*Covers pp. 633–636 of the book (PDF pp. 661–664). This unit turns the arc-length and surface-area formulas of Sections 8.1 and 8.2 into parametric form, proves the arc-length theorem with polygons and the Mean Value Theorem, and warns about curves traced more than once. Examples 4–6.*

---

## Arc Length

### Starting from what you already know

Formula 8.1.3 gives the length of a curve $y = F(x)$, $a \le x \le b$, when $F'$ is continuous:

> **Formula (3).**
> $$L = \int_a^b \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx$$
> $L$ is the length of the curve; $a$ and $b$ are the $x$-values at its ends; $dy/dx = F'(x)$ is the slope.

Now suppose the same curve is traced by $x = f(t)$, $y = g(t)$, $\alpha \le t \le \beta$, with $dx/dt = f'(t) > 0$. Positive $dx/dt$ means the curve is traversed once, left to right, with $f(\alpha) = a$ and $f(\beta) = b$. Replace $dy/dx$ by $(dy/dt)/(dx/dt)$ (Formula 2) and $dx$ by $(dx/dt)\,dt$ (Substitution Rule):

$$L = \int_\alpha^\beta \sqrt{1 + \left(\frac{dy/dt}{dx/dt}\right)^2}\,\frac{dx}{dt}\,dt.$$

Since $dx/dt > 0$, you can move it inside the square root as $\sqrt{(dx/dt)^2}$, and the fractions clear:

> **Formula (4).**
> $$L = \int_\alpha^\beta \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$$
> $\alpha$, $\beta$ are the parameter values at the start and end; $dx/dt$ and $dy/dt$ are the horizontal and vertical velocity components of the moving point.

The beautiful thing about Formula 4 is that it no longer mentions $y$ as a function of $x$ at all. That suggests it should hold for *any* parametric curve, loops and all. To prove it in that generality, go back to the definition of length.

### The polygon argument

Split $[\alpha, \beta]$ into $n$ subintervals of equal width $\Delta t$, with endpoints $t_0, t_1, \dots, t_n$. The points $P_i = (x_i, y_i) = (f(t_i), g(t_i))$ lie on $C$, and the broken line $P_0P_1\cdots P_n$ approximates it.

> **Figure 4 — Approximating C by a polygon.** A parametric curve $C$ (blue) runs from $P_0$ to $P_n$ and doubles back slightly, so it is not the graph of a function of $x$. The points $P_0, P_1, P_2, \dots, P_{i-1}, P_i, \dots, P_n$ on it, corresponding to equally spaced parameter values, are joined by straight segments (red) forming the approximating polygon.

```plot
{ "title": "Figure 4 — Polygonal approximation of C", "width": 460, "height": 300, "xRange": [0, 7.5], "yRange": [0, 3.5], "xStep": 1, "yStep": 1,
  "curves": [
    {"param": {"x": "1 + t + 0.8*cos(1.3*t)", "y": "1.2 + sin(t) + 0.25*t"}, "t": [0, 5], "color": "#1f6fb2", "width": 2, "label": "C"},
    {"data": [[1.8,1.2],[2.208,2.149],[2.218,2.612],[2.705,2.423],[4.037,1.843],[5.685,1.387],[6.781,1.491]], "mode": "line", "color": "#24603a", "width": 1.4}
  ],
  "points": [
    {"x": 1.8, "y": 1.2, "label": "P₀"}, {"x": 2.208, "y": 2.149, "label": "P₁"}, {"x": 2.218, "y": 2.612, "label": "P₂"},
    {"x": 2.705, "y": 2.423}, {"x": 4.037, "y": 1.843, "label": "Pᵢ₋₁"}, {"x": 5.685, "y": 1.387, "label": "Pᵢ"}, {"x": 6.781, "y": 1.491, "label": "Pₙ"}
  ] }
```

As in Section 8.1, the length of $C$ is *defined* as the limit of the polygon lengths:

$$L = \lim_{n\to\infty}\sum_{i=1}^n |P_{i-1}P_i|.$$

To turn each segment length into something integrable, apply the Mean Value Theorem to $f$ on $[t_{i-1}, t_i]$: there is a $t_i^*$ in $(t_{i-1}, t_i)$ with

$$f(t_i) - f(t_{i-1}) = f'(t_i^*)(t_i - t_{i-1}),\qquad\text{i.e.}\qquad \Delta x_i = f'(t_i^*)\,\Delta t,$$

where $\Delta x_i = x_i - x_{i-1}$. Applying it to $g$ gives a (generally different) $t_i^{**}$ with $\Delta y_i = g'(t_i^{**})\,\Delta t$. By the distance formula,

$$|P_{i-1}P_i| = \sqrt{(\Delta x_i)^2 + (\Delta y_i)^2} = \sqrt{[f'(t_i^*)\Delta t]^2 + [g'(t_i^{**})\Delta t]^2} = \sqrt{[f'(t_i^*)]^2 + [g'(t_i^{**})]^2}\;\Delta t,$$

so

> **Formula (5).**
> $$L = \lim_{n\to\infty}\sum_{i=1}^n \sqrt{[f'(t_i^*)]^2 + [g'(t_i^{**})]^2}\;\Delta t$$
> $n$ is the number of subintervals, $\Delta t = (\beta-\alpha)/n$ their width, and $t_i^*$, $t_i^{**}$ are the Mean Value Theorem points for $f$ and $g$ in the $i$th subinterval.

This *looks* like a Riemann sum for $\sqrt{[f'(t)]^2 + [g'(t)]^2}$, but it is not quite one, because the function is evaluated at two different points $t_i^*$ and $t_i^{**}$ in the same subinterval. When $f'$ and $g'$ are continuous, though, the two points become irrelevant as $\Delta t \to 0$ (a uniform-continuity argument you can take on trust), and the limit equals the integral $\int_\alpha^\beta \sqrt{[f'(t)]^2 + [g'(t)]^2}\,dt$. In Leibniz notation:

> **Theorem (6).** If a curve $C$ is given by $x = f(t)$, $y = g(t)$, $\alpha \le t \le \beta$, where $f'$ and $g'$ are continuous on $[\alpha, \beta]$, and $C$ is traversed **exactly once** as $t$ increases from $\alpha$ to $\beta$, then the length of $C$ is
> $$L = \int_\alpha^\beta \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$$
> $L$ is the length; $\alpha$, $\beta$ are the parameter's start and end values; $dx/dt$, $dy/dt$ are the derivatives of the coordinates with respect to $t$.

This is consistent with the shorthand of Section 8.1, $L = \int ds$ with $(ds)^2 = (dx)^2 + (dy)^2$: dividing by $(dt)^2$ gives $ds = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt$.

**Interpretation.** The integrand $\sqrt{(dx/dt)^2 + (dy/dt)^2}$ is the **speed** of the moving point. Theorem 6 says length = $\int$ speed $dt$, which is the familiar "distance = speed × time", summed over tiny time intervals. This is exactly how arc length of space curves is defined in Chapter 13.

### Example 4 — Two parametrizations of the unit circle

Use Theorem 6 with two parametrizations of the unit circle from Section 10.1.

*Solution.* With $x = \cos t$, $y = \sin t$, $0 \le t \le 2\pi$ (Example 2 of Section 10.1), $dx/dt = -\sin t$ and $dy/dt = \cos t$, so

$$L = \int_0^{2\pi}\sqrt{\sin^2 t + \cos^2 t}\,dt = \int_0^{2\pi} 1\,dt = 2\pi,$$

the circumference, as it should be.

Now use $x = \sin 2t$, $y = \cos 2t$, $0 \le t \le 2\pi$ (Example 3 of Section 10.1). Then $dx/dt = 2\cos 2t$ and $dy/dt = -2\sin 2t$, and the same integral gives

$$\int_0^{2\pi}\sqrt{4\cos^2 2t + 4\sin^2 2t}\,dt = \int_0^{2\pi}2\,dt = 4\pi.$$

> **Note.** The second answer is *twice* the circumference, because as $t$ goes from $0$ to $2\pi$ the point $(\sin 2t, \cos 2t)$ goes round the circle **twice**. Theorem 6 computes the distance the point travels, which equals the length of the curve only when the curve is traced exactly once. Before using the formula, always check that your parameter interval covers the curve once.

This distinction comes back in Exercises 51–52 (distance traveled versus length of the curve), and in Section 10.4 for polar curves, where it is easy to go round a loop twice by accident.

### Example 5 — The length of one arch of the cycloid

Find the length of one arch of $x = r(\theta - \sin\theta)$, $y = r(1 - \cos\theta)$.

*Solution.* As in Example 3, one arch is $0 \le \theta \le 2\pi$. The derivatives are

$$\frac{dx}{d\theta} = r(1 - \cos\theta), \qquad \frac{dy}{d\theta} = r\sin\theta,$$

so

$$L = \int_0^{2\pi}\sqrt{r^2(1 - \cos\theta)^2 + r^2\sin^2\theta}\,d\theta = \int_0^{2\pi}\sqrt{r^2\left(1 - 2\cos\theta + \cos^2\theta + \sin^2\theta\right)}\,d\theta = r\int_0^{2\pi}\sqrt{2(1 - \cos\theta)}\,d\theta.$$

(Here $\cos^2\theta + \sin^2\theta = 1$ turned $1 - 2\cos\theta + 1$ into $2(1 - \cos\theta)$.)

The root is the obstacle. Use the half-angle identity $\sin^2 x = \tfrac12(1 - \cos 2x)$ with $\theta = 2x$; it says $1 - \cos\theta = 2\sin^2(\theta/2)$. Then

$$\sqrt{2(1 - \cos\theta)} = \sqrt{4\sin^2(\theta/2)} = 2\,|\sin(\theta/2)|.$$

Because $0 \le \theta \le 2\pi$, we have $0 \le \theta/2 \le \pi$, where sine is nonnegative, so the absolute value can be dropped: $\sqrt{2(1-\cos\theta)} = 2\sin(\theta/2)$. Therefore

$$L = 2r\int_0^{2\pi}\sin(\theta/2)\,d\theta = 2r\Big[-2\cos(\theta/2)\Big]_0^{2\pi} = 2r\,[2 + 2] = 8r.$$

**Trap.** $\sqrt{a^2} = |a|$, not $a$. Dropping the absolute value without checking the sign on the whole interval is the classic way to get $0$ for a length (try integrating $\sin(\theta/2)$ over an interval where it changes sign).

> **Figure 5 — One arch of the cycloid has length 8r.** The arch $0 \le \theta \le 2\pi$ drawn with $r = 1$ from $(0,0)$ to $(2\pi r, 0)$, with its generating circle of radius $r$ shown sitting on the axis at the start; the arch is labelled $L = 8r$.

```plot
{ "title": "Figure 5 — L = 8r (r = 1)", "width": 460, "height": 240, "xRange": [-1.5, 7], "yRange": [-0.3, 2.6], "xStep": 1, "yStep": 1,
  "curves": [
    {"param": {"x": "t - sin(t)", "y": "1 - cos(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 2.4},
    {"param": {"x": "cos(t)", "y": "1 + sin(t)"}, "t": [0, 6.2832], "color": "#7a8597", "width": 1.2}
  ],
  "arrows": [{"from": [0, 1], "to": [-0.7071, 1.7071], "color": "#7a8597", "label": "r"}],
  "annotations": [{"x": 3.14, "y": 2.35, "text": "L = 8r", "color": "#1f6fb2"}, {"x": 6.28, "y": -0.2, "text": "2πr"}] }
```

> **Note (margin).** So the arch is eight times the radius of the wheel, slightly longer than the $2\pi r \approx 6.28r$ the wheel rolls forward. Christopher Wren, later the architect of St Paul's Cathedral, proved this in 1658.

---

## Surface Area

The surface-area formula of Section 8.2 (Formula 8.2.5) adapts in exactly the same way. Rotate the curve $x = f(t)$, $y = g(t)$, $\alpha \le t \le \beta$, about the $x$-axis, where $f'$ and $g'$ are continuous and $g(t) \ge 0$. The resulting surface has area

> **Formula (7).**
> $$S = \int_\alpha^\beta 2\pi y\,\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$$
> $S$ is the surface area; $y = g(t) \ge 0$ is the distance from the curve to the axis of rotation (so $2\pi y$ is the circumference of the circle each point sweeps out); the square root times $dt$ is the arc-length element $ds$; $\alpha$, $\beta$ are the parameter limits, and the curve must be traced once.

The symbolic forms from Section 8.2 still apply,

$$S = \int 2\pi y\,ds \quad(\text{rotation about the }x\text{-axis}), \qquad S = \int 2\pi x\,ds \quad(\text{rotation about the }y\text{-axis}),$$

where $2\pi y$ or $2\pi x$ is the circumference swept by a point, and for a parametric curve you simply use

$$ds = \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt.$$

The mental model: a thin band of the curve, of length $ds$, sweeps out a thin ribbon of width $ds$ and circumference $2\pi\times(\text{radius})$.

### Example 6 — The surface area of a sphere

Show that a sphere of radius $r$ has surface area $4\pi r^2$.

*Solution.* Rotating the upper semicircle $x = r\cos t$, $y = r\sin t$, $0 \le t \le \pi$, about the $x$-axis produces the sphere. Here $y = r\sin t \ge 0$ on $[0,\pi]$, and $dx/dt = -r\sin t$, $dy/dt = r\cos t$. Formula 7 gives

$$S = \int_0^\pi 2\pi\, r\sin t\,\sqrt{(-r\sin t)^2 + (r\cos t)^2}\,dt = 2\pi\int_0^\pi r\sin t\,\sqrt{r^2(\sin^2t + \cos^2 t)}\,dt = 2\pi\int_0^\pi r\sin t\cdot r\,dt.$$

So

$$S = 2\pi r^2\int_0^\pi \sin t\,dt = 2\pi r^2\Big[-\cos t\Big]_0^\pi = 2\pi r^2(1 + 1) = 4\pi r^2.$$

**Why the parametric route is nicer.** If you do this with $y = \sqrt{r^2 - x^2}$, the derivative $dy/dx$ blows up at $x = \pm r$ and the integral is improper at both ends. In parametric form both $dx/dt$ and $dy/dt$ stay bounded, the speed is the constant $r$, and the integral is one line.

---

*End of Unit 2 of Section 10.2. Unit 3 gives Exercises 1–74.*
