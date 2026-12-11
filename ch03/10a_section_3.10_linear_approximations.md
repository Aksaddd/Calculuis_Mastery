# Section 3.10 — Linear Approximations and Differentials (Part A): Linearization, Its Accuracy, and Applications to Physics

*Covers pp. 247–250 top of the book (PDF pp. 275–278), from the start of Section 3.10 (bottom half of p. 247, right after the Section 3.9 exercises) up to the heading "Differentials." The tangent line approximation (Equation 1), the linearization (Equation 2), Example 1 with Figure 2 and the accuracy table, Example 2 with Figures 3 and 4, and the small-angle approximations of physics and optics.*

---

## Section 3.10 — Linear Approximations and Differentials

We have seen that a curve lies very close to its tangent line near the point of tangency. In fact, by zooming in toward a point on the graph of a differentiable function, we noticed that the graph looks more and more like its tangent line. (See Figure 2 in Section 2.7.) This observation is the basis for a method of finding approximate values of functions.

The idea is that it might be easy to calculate a value $f(a)$ of a function, but difficult (or even impossible) to compute nearby values of $f$. So we settle for the easily computed values of the linear function $L$ whose graph is the tangent line of $f$ at $(a, f(a))$. (See Figure 1.)

> **Figure 1 — A curve and its tangent line at $(a, f(a))$.** Axes $x$ and $y$ with origin $0$. A blue curve labelled $y = f(x)$ rises from left to right and bends upward (concave up). A magenta straight line labelled $y = L(x)$ touches the curve at the marked point $(a, f(a))$; near that point the two are almost indistinguishable, and they separate as you move away from it in either direction, the curve climbing above the line.

```plot
{
  "title": "Figure 1 — the tangent line y = L(x) hugs y = f(x) near (a, f(a))",
  "width": 460, "height": 320,
  "xRange": [0, 5], "yRange": [0, 4],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "0.4*exp(0.45*x)", "color": "#1f9bd1", "width": 2.4, "label": "y = f(x)"},
    {"fn": "0.4*exp(0.9) + 0.18*exp(0.9)*(x - 2)", "color": "#c2185b", "width": 2, "label": "y = L(x)"}
  ],
  "points": [
    {"x": 2, "y": 0.9838, "style": "filled", "color": "#1f2430", "label": "(a, f(a))", "labelDx": -60, "labelDy": -10}
  ],
  "caption": "Illustrative f with a = 2: close to a, reading values off the line costs almost nothing in accuracy."
}
```

In other words, we use the tangent line at $(a, f(a))$ as an approximation to the curve $y = f(x)$ when $x$ is near $a$. An equation of this tangent line is

$$y = f(a) + f'(a)(x - a)$$

and the approximation

> **Equation 1 — Linear (tangent line) approximation.**
> $$f(x) \approx f(a) + f'(a)(x - a)$$

is called the **linear approximation** or **tangent line approximation** of $f$ at $a$. Here $a$ is the **base point** (where we know $f$ and $f'$ exactly), $x$ is the nearby input we care about, $f(a)$ is the known value, $f'(a)$ is the slope of the tangent at the base point, and $x - a$ is the step away from the base point. The linear function whose graph is this tangent line, that is,

> **Equation 2 — The linearization of $f$ at $a$.**
> $$L(x) = f(a) + f'(a)(x - a)$$

is called the **linearization** of $f$ at $a$.

**Reading Equation 2 in words.** "New value $\approx$ old value $+$ (rate of change) $\times$ (size of the step)." That sentence is the whole section. The term $f'(a)(x - a)$ is the change predicted by pretending the function keeps changing at the rate it has *at* $a$. It is the same idea as estimating tomorrow's balance from today's balance plus today's rate of growth times one day.

**What $L$ gets right, and what it gets wrong.** By construction, $L(a) = f(a)$ and $L'(a) = f'(a)$: the line matches the value and the slope at $a$. It does *not* match the bending: $L'' = 0$, while $f''(a)$ is usually not zero. So the error $f(x) - L(x)$ comes entirely from curvature, and it shrinks like $(x - a)^2$ as $x \to a$ (much faster than the step $x - a$ itself). Section 11.11 makes this exact with Taylor's Inequality: if $|f''| \le M$ near $a$, then $|f(x) - L(x)| \le \tfrac{M}{2}|x - a|^2$, where $M$ bounds the size of the second derivative between $a$ and $x$. The Laboratory Project at the end of this section's exercises is the first step in that direction.

**Over- or underestimate? Look at concavity.** If $f$ is concave up near $a$ ($f'' > 0$), the curve lies *above* its tangent, so $L(x)$ **underestimates** $f(x)$. If $f$ is concave down ($f'' < 0$), the curve lies *below* the tangent, so $L(x)$ **overestimates**. Figure 1 is the concave-up case; Example 1 is the concave-down case.

---

### Example 1 — Linearizing $\sqrt{x + 3}$ at $a = 1$

Find the linearization of the function $f(x) = \sqrt{x + 3}$ at $a = 1$ and use it to approximate the numbers $\sqrt{3.98}$ and $\sqrt{4.05}$. Are these approximations overestimates or underestimates?

***Solution.*** **Why $a = 1$?** We want square roots of numbers near $4$, and $\sqrt{x + 3} = \sqrt{4}$ exactly when $x = 1$. The base point is always chosen so that the function value there is easy ($\sqrt{4} = 2$) and the targets are close to it.

The derivative of $f(x) = (x + 3)^{1/2}$ is (Power Rule with the Chain Rule, inner function $x + 3$)

$$f'(x) = \tfrac{1}{2}(x + 3)^{-1/2} = \frac{1}{2\sqrt{x + 3}}$$

and so we have $f(1) = \sqrt{4} = 2$ and $f'(1) = \dfrac{1}{2\sqrt{4}} = \tfrac{1}{4}$. Putting these values into Equation 2, we see that the linearization is

$$L(x) = f(1) + f'(1)(x - 1) = 2 + \tfrac{1}{4}(x - 1) = 2 - \tfrac{1}{4} + \tfrac{x}{4} = \frac{7}{4} + \frac{x}{4}$$

The corresponding linear approximation (1) is

$$\sqrt{x + 3} \approx \frac{7}{4} + \frac{x}{4} \qquad \text{(when } x \text{ is near 1)}$$

In particular, $\sqrt{3.98} = \sqrt{0.98 + 3}$ corresponds to $x = 0.98$, and $\sqrt{4.05}$ to $x = 1.05$, so we have

$$\sqrt{3.98} \approx \frac{7}{4} + \frac{0.98}{4} = \frac{7.98}{4} = 1.995 \qquad \text{and} \qquad \sqrt{4.05} \approx \frac{7}{4} + \frac{1.05}{4} = \frac{8.05}{4} = 2.0125$$

The linear approximation is illustrated in Figure 2. We see that, indeed, the tangent line approximation is a good approximation to the given function when $x$ is near 1. We also see that our approximations are overestimates because the tangent line lies above the curve.

**Why the tangent lies above.** $f''(x) = -\tfrac{1}{4}(x + 3)^{-3/2} < 0$ for every $x > -3$, so $f$ is concave down everywhere on its domain, and a concave-down curve lies below each of its tangent lines. You do not need the picture: the sign of $f''$ answers the over/under question.

Of course, a calculator could give us approximations for $\sqrt{3.98}$ and $\sqrt{4.05}$, but the linear approximation gives an approximation *over an entire interval*. ∎

> **Figure 2 — $y = \sqrt{x + 3}$ and its tangent line at $(1, 2)$.** Axes with ticks at $-3$, $0$ and $1$ on the $x$-axis. A blue curve labelled $y = \sqrt{x + 3}$ starts at $(-3, 0)$ on the $x$-axis, rises steeply, and then flattens as it moves right. A magenta line labelled $y = \frac{7}{4} + \frac{x}{4}$ touches the curve at the marked point $(1, 2)$; the line lies above the curve everywhere else, the gap being widest near $x = -3$ (where the line is at height $1$ and the curve at $0$).

```plot
{
  "title": "Figure 2 — y = √(x + 3) and its linearization y = 7/4 + x/4",
  "width": 500, "height": 300,
  "xRange": [-3.5, 4], "yRange": [-0.5, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "sqrt(x + 3)", "domain": [-3, 4], "color": "#1f9bd1", "width": 2.4, "label": "y = √(x + 3)"},
    {"fn": "7/4 + x/4", "color": "#c2185b", "width": 2, "label": "y = 7/4 + x/4"}
  ],
  "points": [
    {"x": 1, "y": 2, "style": "filled", "color": "#1f2430", "label": "(1, 2)", "labelDx": -38, "labelDy": -10},
    {"x": -3, "y": 0, "style": "filled", "color": "#1f9bd1"}
  ],
  "caption": "The line is above the curve (concave down), so every estimate from L is an overestimate."
}
```

In the following table we compare the estimates from the linear approximation in Example 1 with the true values. Notice from this table, and also from Figure 2, that the tangent line approximation gives good estimates when $x$ is close to 1 but the accuracy of the approximation deteriorates when $x$ is farther away from 1.

**Table 1 — Linear approximation versus actual value for $\sqrt{x + 3}$ near $x = 1$**

| | $x$ | From $L(x)$ | Actual value |
|:---:|:---:|:---:|:---:|
| $\sqrt{3.9}$ | 0.9 | 1.975 | 1.97484176 . . . |
| $\sqrt{3.98}$ | 0.98 | 1.995 | 1.99499373 . . . |
| $\sqrt{4}$ | 1 | 2 | 2.00000000 . . . |
| $\sqrt{4.05}$ | 1.05 | 2.0125 | 2.01246117 . . . |
| $\sqrt{4.1}$ | 1.1 | 2.025 | 2.02484567 . . . |
| $\sqrt{5}$ | 2 | 2.25 | 2.23606797 . . . |
| $\sqrt{6}$ | 3 | 2.5 | 2.44948974 . . . |

**Reading the table like a numerical analyst.** The errors $L(x) - \sqrt{x + 3}$ are about $0.00016$ at $x = 0.9$, $0.0000063$ at $x = 0.98$, $0.000039$ at $x = 1.05$, $0.00015$ at $x = 1.1$, $0.014$ at $x = 2$ and $0.05$ at $x = 3$. Going from a step of $0.1$ to a step of $1$ (ten times larger) multiplies the error by roughly $100$: the error is **quadratic in the step**, exactly as the curvature argument predicted. Notice also that every error is positive: all overestimates, as concavity said.

---

### Example 2 — For which $x$ is the approximation accurate to within 0.5? to within 0.1?

How good is the approximation that we obtained in Example 1? The next example shows that by using a graphing calculator or computer we can determine an interval throughout which a linear approximation provides a specified accuracy.

For what values of $x$ is the linear approximation

$$\sqrt{x + 3} \approx \frac{7}{4} + \frac{x}{4}$$

accurate to within 0.5? What about accuracy to within 0.1?

***Solution.*** Accuracy to within 0.5 means that the functions should differ by less than 0.5:

$$\left|\sqrt{x + 3} - \left(\frac{7}{4} + \frac{x}{4}\right)\right| < 0.5$$

Equivalently, we could write

$$\sqrt{x + 3} - 0.5 < \frac{7}{4} + \frac{x}{4} < \sqrt{x + 3} + 0.5$$

(This is the usual unpacking $|A - B| < \varepsilon \iff B - \varepsilon < A < B + \varepsilon$, here with $A$ the linearization, $B$ the true value and $\varepsilon = 0.5$ the tolerance.) This says that the linear approximation should lie between the curves obtained by shifting the curve $y = \sqrt{x + 3}$ upward and downward by an amount 0.5. Figure 3 shows the tangent line $y = (7 + x)/4$ intersecting the upper curve $y = \sqrt{x + 3} + 0.5$ at $P$ and $Q$. Zooming in and using the cursor, we estimate that the $x$-coordinate of $P$ is about $-2.66$ and the $x$-coordinate of $Q$ is about $8.66$. Thus we see from the graph that the approximation

$$\sqrt{x + 3} \approx \frac{7}{4} + \frac{x}{4}$$

is accurate to within 0.5 when $-2.6 < x < 8.6$. (We have rounded to be safe.)

> **Figure 3 — The band of width 0.5 around $y = \sqrt{x + 3}$.** Viewing rectangle $[-4, 10]$ by $[-1, 4.3]$. Two blue curves, labelled $y = \sqrt{x + 3} + 0.5$ (upper) and $y = \sqrt{x + 3} - 0.5$ (lower), form a band around the (undrawn) square-root curve. The magenta line $L(x)$ runs inside the band and leaves it through the upper curve at two marked points: $P$ near the left end (about $x = -2.66$) and $Q$ near the right end (about $x = 8.66$), with an arrow pointing to $Q$.

```plot
{
  "title": "Figure 3 — L(x) stays within 0.5 of √(x + 3) between P and Q",
  "width": 520, "height": 320,
  "xRange": [-4, 10], "yRange": [-1, 4.3],
  "xStep": 2, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "sqrt(x + 3) + 0.5", "domain": [-3, 10], "color": "#1f9bd1", "width": 2, "label": "y = √(x+3) + 0.5"},
    {"fn": "sqrt(x + 3) - 0.5", "domain": [-3, 10], "color": "#1f9bd1", "width": 2, "label": "y = √(x+3) − 0.5"},
    {"fn": "(7 + x)/4", "color": "#c2185b", "width": 2, "label": "L(x)"}
  ],
  "points": [
    {"x": -2.657, "y": 1.086, "style": "filled", "color": "#c2185b", "label": "P", "labelDx": -14, "labelDy": -8},
    {"x": 8.657, "y": 3.914, "style": "filled", "color": "#c2185b", "label": "Q", "labelDx": -6, "labelDy": -10}
  ],
  "caption": "P ≈ (−2.66, 1.09) and Q ≈ (8.66, 3.91): inside [−2.6, 8.6] the line is within 0.5 of the curve."
}
```

Similarly, from Figure 4 we see that the approximation is accurate to within 0.1 when $-1.1 < x < 3.9$. ∎

> **Figure 4 — The band of width 0.1.** Viewing rectangle $[-2, 5]$ by $[1, 3]$ (the horizontal axis is drawn at height 1). Two close blue curves labelled $y = \sqrt{x + 3} + 0.1$ and $y = \sqrt{x + 3} - 0.1$, with the magenta tangent line between them; the line crosses the upper curve at $P$ (about $x = -1.13$) and $Q$ (about $x = 3.93$).

```plot
{
  "title": "Figure 4 — the tighter tolerance 0.1 gives a shorter interval",
  "width": 520, "height": 300,
  "xRange": [-2, 5], "yRange": [1, 3],
  "xStep": 1, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "sqrt(x + 3) + 0.1", "domain": [-2, 5], "color": "#1f9bd1", "width": 2, "label": "y = √(x+3) + 0.1"},
    {"fn": "sqrt(x + 3) - 0.1", "domain": [-2, 5], "color": "#1f9bd1", "width": 2, "label": "y = √(x+3) − 0.1"},
    {"fn": "(7 + x)/4", "color": "#c2185b", "width": 2, "label": "L(x)"}
  ],
  "points": [
    {"x": -1.130, "y": 1.4675, "style": "filled", "color": "#c2185b", "label": "P", "labelDx": -14, "labelDy": -8},
    {"x": 3.930, "y": 2.7325, "style": "filled", "color": "#c2185b", "label": "Q", "labelDx": -6, "labelDy": -10}
  ],
  "caption": "Accurate to within 0.1 for −1.1 < x < 3.9."
}
```

**Why only the upper curve matters.** Since $f$ is concave down, $L(x) \ge \sqrt{x + 3}$ always, so $L(x) > \sqrt{x + 3} - \varepsilon$ automatically. The only way to fail is for the line to climb *too high*, which is why both $P$ and $Q$ lie on the upper curve.

**The same answer without a graphing calculator.** Stewart reads $P$ and $Q$ off the screen, but this particular equation can be solved exactly. Put $u = \sqrt{x + 3}$, so $x = u^2 - 3$ and $L(x) = \frac{7 + x}{4} = \frac{u^2 + 4}{4}$. The boundary condition $L(x) = \sqrt{x + 3} + \varepsilon$ becomes

$$\frac{u^2 + 4}{4} = u + \varepsilon \iff u^2 - 4u + 4 = 4\varepsilon \iff (u - 2)^2 = 4\varepsilon \iff u = 2 \pm 2\sqrt{\varepsilon}$$

Here $\varepsilon$ is the tolerance. For $\varepsilon = 0.5$: $u = 2 \pm 1.4142$, so $x = u^2 - 3 \approx -2.657$ or $8.657$. For $\varepsilon = 0.1$: $u = 2 \pm 0.6325$, so $x \approx -1.130$ or $3.930$. These match the graphical estimates. Notice the structure: the half-width of the good interval in $u$ is $2\sqrt{\varepsilon}$, so **cutting the tolerance by a factor of 4 only halves the interval**. That square root is the quadratic error law seen from the other side.

**Where this goes.** "Find the interval where an approximation is good to a given tolerance" is the daily work of numerical methods: choosing a step size in Euler's method (Section 9.2), deciding how many terms of a Taylor series to keep (Section 11.11), or knowing over what range of market moves a delta-hedge (a linearization of an option price) can be trusted.

---

## Applications to Physics

Linear approximations are often used in physics. In analyzing the consequences of an equation, a physicist sometimes needs to simplify a function by replacing it with its linear approximation. For instance, in deriving a formula for the period of a pendulum, physics textbooks obtain the expression $a_T = -g\sin\theta$ for tangential acceleration (here $a_T$ is the acceleration of the bob along its circular path, $g$ the acceleration due to gravity and $\theta$ the angle of the string from the vertical) and then replace $\sin\theta$ by $\theta$ with the remark that $\sin\theta$ is very close to $\theta$ if $\theta$ is not too large. [See, for example, *Physics: Calculus*, 2d ed., by Eugene Hecht (Pacific Grove, CA: Brooks/Cole, 2000), p. 431.] You can verify that the linearization of the function $f(x) = \sin x$ at $a = 0$ is $L(x) = x$ and so the linear approximation at 0 is

$$\sin x \approx x$$

(see Exercise 42). So, in effect, the derivation of the formula for the period of a pendulum uses the tangent line approximation for the sine function.

**The verification.** With $f(x) = \sin x$: $f(0) = 0$ and $f'(0) = \cos 0 = 1$, so $L(x) = 0 + 1\cdot(x - 0) = x$. This is the geometric content of the limit $\lim_{\theta \to 0}\frac{\sin\theta}{\theta} = 1$ from Section 3.3. It only works in **radians**: in degrees the slope at 0 would be $\pi/180$.

**Why physicists want it.** With $\sin\theta$ the pendulum equation $\theta'' = -\frac{g}{L}\sin\theta$ (here $L$ is the length of the pendulum) has no elementary solution. With $\theta$ in its place it becomes $\theta'' = -\frac{g}{L}\theta$, whose solutions are sines and cosines (Section 17.3), giving the period $T = 2\pi\sqrt{L/g}$. Linearizing turns an unsolvable problem into a solvable one, at the cost of being valid only for small swings.

Another example occurs in the theory of optics, where light rays that arrive at shallow angles relative to the optical axis are called *paraxial rays*. In paraxial (or Gaussian) optics, both $\sin\theta$ and $\cos\theta$ are replaced by their linearizations. In other words, the linear approximations

$$\sin\theta \approx \theta \qquad \text{and} \qquad \cos\theta \approx 1$$

are used because $\theta$ is close to 0. The results of calculations made with these approximations became the basic theoretical tool used to design lenses. [See *Optics*, 4th ed., by Eugene Hecht (San Francisco: Addison-Wesley, 2002), p. 154.]

**Check $\cos\theta \approx 1$.** With $f(\theta) = \cos\theta$: $f(0) = 1$, $f'(0) = -\sin 0 = 0$, so $L(\theta) = 1$, a horizontal tangent. Because the slope is zero the error is entirely the curvature term, about $\theta^2/2$; the Laboratory Project after the exercises improves this to the quadratic approximation $\cos\theta \approx 1 - \frac{\theta^2}{2}$.

```plot
{
  "title": "The small-angle approximations sin θ ≈ θ and cos θ ≈ 1",
  "width": 500, "height": 300,
  "xRange": [-1.6, 1.6], "yRange": [-1.6, 1.6],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "θ (radians)", "yLabel": "y",
  "curves": [
    {"fn": "sin(x)", "color": "#1f9bd1", "width": 2.4, "label": "y = sin θ"},
    {"fn": "x", "color": "#c2185b", "width": 1.8, "dash": "6 4", "label": "y = θ"},
    {"fn": "cos(x)", "color": "#2e7d32", "width": 2.4, "label": "y = cos θ"},
    {"fn": "1 + 0*x", "color": "#e07b39", "width": 1.8, "dash": "6 4", "label": "y = 1"}
  ],
  "caption": "Not one of Stewart's figures: each linearization is excellent near θ = 0 and drifts away as |θ| grows."
}
```

In Section 11.11 we will present several other applications of the idea of linear approximations to physics.

**Linearization everywhere else.** The same move ("replace a curve by its tangent near the operating point") is behind:
- **Bond duration in finance.** If $P(y)$ is a bond's price as a function of its yield $y$, then $P(y + \Delta y) \approx P(y) + P'(y)\,\Delta y$, and the *modified duration* is $D = -P'(y)/P(y)$, so the percentage price change is about $-D\,\Delta y$. The curvature correction is called *convexity*.
- **Option delta.** A trader approximates the change in an option's value $V(S)$ for a small move $\Delta S$ in the stock price by $V'(S)\,\Delta S$; the derivative $V'(S)$ is the option's *delta*, and holding $-V'(S)$ shares cancels that first-order risk.
- **The delta method in statistics.** If an estimate $X$ has mean $\mu$ and small variance $\sigma^2$, then $g(X) \approx g(\mu) + g'(\mu)(X - \mu)$, so $g(X)$ has variance about $g'(\mu)^2\sigma^2$. This is how standard errors of transformed estimates (log-odds, ratios) are computed.
- **Newton's method (Section 4.8).** To solve $f(x) = 0$, solve $L(x) = 0$ instead, which is easy, and repeat.

---

*End of Unit 1 of Section 3.10. Unit 2 covers differentials: the definition $dy = f'(x)\,dx$ (Equation 3), its geometric meaning (Figure 5), $\Delta y$ versus $dy$ in Example 3 (Figure 6), error estimation in Example 4, and relative and percentage error.*
