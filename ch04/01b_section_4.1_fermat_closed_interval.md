# Section 4.1 — Maximum and Minimum Values: Fermat's Theorem and the Closed Interval Method

*Covers pp. 273–276 of the book (PDF pp. 301–304). This unit connects extreme values to derivatives (Fermat's Theorem), defines critical numbers, and turns everything into a three-step method for finding absolute extrema on a closed interval. Examples 5–10, Figures 8–13.*

---

## From extreme values to derivatives

The Extreme Value Theorem tells you that a maximum and a minimum *exist*, but not how to *find* them. The first step is to look for local extreme values.

> **Figure 8 — Horizontal tangents at a local maximum and a local minimum.** A smooth curve with a peak at $(c, f(c))$ and a valley at $(d, f(d))$, $c < d$. A short horizontal tangent segment is drawn at each of the two points.

```plot
{ "title": "Figure 8 — tangents are horizontal at (c, f(c)) and (d, f(d))", "width": 460, "height": 300,
  "xRange": [-2.3, 2.3], "yRange": [0, 6], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "x^3 - 3*x + 3", "domain": [-2.1, 2.1], "color": "#c2187a"},
    {"fn": "5", "domain": [-1.6, -0.4], "color": "#1f6fb2", "width": 2},
    {"fn": "1", "domain": [0.4, 1.6], "color": "#1f6fb2", "width": 2}
  ],
  "points": [{"x": -1, "y": 5, "label": "(c, f(c))"}, {"x": 1, "y": 1, "label": "(d, f(d))"}] }
```

At the peak and at the valley the tangent lines appear to be horizontal, that is, to have slope $0$. Since the derivative *is* the slope of the tangent line, this suggests $f'(c) = 0$ and $f'(d) = 0$. The next theorem says that this is always so for differentiable functions.

> **Theorem 4 — Fermat's Theorem.** If $f$ has a local maximum or minimum at $c$, and if $f'(c)$ exists, then $f'(c) = 0$.

*Historical note (margin).* Pierre Fermat (1601–1665) was a French lawyer who did mathematics as a hobby. He and Descartes independently invented analytic geometry. Fermat's methods for finding tangents and extreme values, worked out before limits and derivatives existed, make him a forerunner of Newton in the creation of calculus.

### Proof of Fermat's Theorem

The idea: at a local maximum, difference quotients are $\le 0$ on the right and $\ge 0$ on the left. The derivative is the common limit of both, so it must be $0$.

*Proof (local maximum case).* Suppose $f$ has a local maximum at $c$. By Definition 2, $f(c) \ge f(x)$ for every $x$ close enough to $c$. Write $x = c + h$. Then for every $h$ close enough to $0$, positive or negative,
$$f(c) \ge f(c + h),$$
which is the same as

$$f(c+h) - f(c) \le 0. \tag{5}$$

**Right side ($h > 0$).** Dividing an inequality by a positive number keeps its direction, so for small positive $h$
$$\frac{f(c+h) - f(c)}{h} \le 0.$$
Take the right-hand limit of both sides. Theorem 2.3.2 says that limits preserve $\le$:
$$\lim_{h \to 0^+} \frac{f(c+h) - f(c)}{h} \le \lim_{h \to 0^+} 0 = 0.$$
Since $f'(c)$ exists, the two-sided limit equals the right-hand limit:
$$f'(c) = \lim_{h \to 0} \frac{f(c+h) - f(c)}{h} = \lim_{h \to 0^+} \frac{f(c+h) - f(c)}{h},$$
so $f'(c) \le 0$.

**Left side ($h < 0$).** Dividing (5) by a negative $h$ *reverses* the inequality:
$$\frac{f(c+h) - f(c)}{h} \ge 0 \qquad (h < 0).$$
Taking the left-hand limit,
$$f'(c) = \lim_{h \to 0} \frac{f(c+h) - f(c)}{h} = \lim_{h \to 0^-} \frac{f(c+h) - f(c)}{h} \ge 0.$$

**Combine.** We have $f'(c) \ge 0$ and $f'(c) \le 0$, so $f'(c) = 0$.

For a local *minimum* you can repeat the argument with the inequalities reversed. Alternatively, note that if $f$ has a minimum at $c$ then $-f$ has a maximum at $c$ (Exercise 76) and apply the case just proved (Exercise 77). $\blacksquare$

**Where the hypotheses were used.** "Local extremum" gave (5) for $h$ on *both* sides of $0$. That is why the proof fails at an endpoint, where only one side is available. "$f'(c)$ exists" let us identify the two one-sided limits with the same number. Drop either hypothesis and the conclusion can fail, as the next two examples show.

---

## Don't read too much into Fermat's Theorem

You cannot find every extreme value just by solving $f'(x) = 0$. Here are two cautionary examples.

### Example 5 — A horizontal tangent that is not an extremum

If $f(x) = x^3$, then $f'(x) = 3x^2$, so $f'(0) = 0$. But $f$ has no maximum or minimum at $0$ (Figure 9). Directly: $x^3 > 0$ for $x > 0$ and $x^3 < 0$ for $x < 0$, so every neighbourhood of $0$ contains values both above and below $f(0) = 0$. All $f'(0) = 0$ tells you is that $y = x^3$ has a horizontal tangent at $(0, 0)$. The curve *crosses* its tangent there instead of turning around.

> **Figure 9 — If $f(x) = x^3$, then $f'(0) = 0$ but $f$ has no maximum or minimum.** The cubic $y = x^3$ with its horizontal tangent line $y = 0$ at the origin. The curve passes through the tangent from below to above.

```plot
{ "title": "Figure 9 — y = x³: f′(0) = 0 but no extremum at 0", "width": 420, "height": 300,
  "xRange": [-2, 2], "yRange": [-4, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x^3", "color": "#c2187a", "label": "y = x³"}, {"fn": "0", "domain": [-1, 1], "color": "#1f6fb2", "width": 2}],
  "points": [{"x": 0, "y": 0, "label": "(0, 0)"}] }
```

### Example 6 — An extremum with no derivative

The function $f(x) = |x|$ has its minimum value, local and absolute, at $0$. But you cannot find it by setting $f'(x) = 0$, because $f'(0)$ does not exist (Example 5 of Section 2.8: the left and right difference quotients tend to $-1$ and $+1$). See Figure 10.

> **Figure 10 — If $f(x) = |x|$, then $f(0) = 0$ is a minimum value, but $f'(0)$ does not exist.** The V-shaped graph of $y = |x|$ with its corner at the origin.

```plot
{ "title": "Figure 10 — y = |x|: minimum at a corner", "width": 420, "height": 280,
  "xRange": [-3, 3], "yRange": [-0.5, 3], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "abs(x)", "color": "#c2187a", "label": "y = |x|"}],
  "points": [{"x": 0, "y": 0, "label": "min, f′(0) undefined"}] }
```

> **Note — WARNING.** Examples 5 and 6 are the two ways Fermat's Theorem can be misused.
> - $f'(c) = 0$ does **not** force an extremum at $c$ (Example 5). The **converse** of Fermat's Theorem is false.
> - An extremum can occur where $f'(c)$ **does not exist** (Example 6).

What Fermat's Theorem *does* do is narrow the search. Extreme values can only occur where $f'$ is zero or where $f'$ fails to exist. Those numbers get a name.

> **Definition 6 — Critical number.** A **critical number** of $f$ is a number $c$ *in the domain of* $f$ such that either $f'(c) = 0$ or $f'(c)$ does not exist.

Two details to watch:
- $c$ must be in the domain. For $f(x) = 1/x$, the derivative fails to exist at $0$, but $0$ is not a critical number because $f(0)$ is undefined.
- "Does not exist" covers corners ($|x|$ at $0$), cusps, and vertical tangents ($\sqrt[3]{x}$ at $0$).

### Example 7 — Critical numbers of $x^{3/5}(4 - x)$

Find the critical numbers of $f(x) = x^{3/5}(4 - x)$.

*Solution.* Use the Product Rule. The derivative of $x^{3/5}$ is $\tfrac35 x^{-2/5}$ and the derivative of $(4 - x)$ is $-1$:
$$f'(x) = x^{3/5}(-1) + (4 - x)\left(\tfrac35 x^{-2/5}\right) = -x^{3/5} + \frac{3(4 - x)}{5x^{2/5}}.$$
Put everything over the common denominator $5x^{2/5}$, using $x^{3/5} = \dfrac{5x \cdot x^{-2/5}}{5} = \dfrac{5x}{5x^{2/5}}$:
$$f'(x) = \frac{-5x + 3(4 - x)}{5x^{2/5}} = \frac{12 - 8x}{5x^{2/5}}.$$
(You get the same result by first expanding $f(x) = 4x^{3/5} - x^{8/5}$ and differentiating term by term.)

- $f'(x) = 0$ when the numerator vanishes: $12 - 8x = 0$, so $x = \tfrac32$.
- $f'(x)$ does not exist when the denominator vanishes: $5x^{2/5} = 0$, so $x = 0$. Since $f(0) = 0$ is defined, $0$ is in the domain.

So the critical numbers are $\tfrac32$ and $0$.

**Technique to keep.** With fractional powers, always combine $f'$ into a single fraction. The zeros of the numerator give "$f' = 0$" and the zeros of the denominator, provided they lie in the domain of $f$, give "$f'$ does not exist".

> **Figure 11 — Graph of $f(x) = x^{3/5}(4 - x)$ in the viewing rectangle $[-0.5, 5]$ by $[-2, 3.5]$.** (Margin note.) The graph supports the answer to Example 7: it has a vertical tangent at $x = 0$, where it passes steeply through the origin, and a horizontal tangent at the peak near $x = 1.5$. It then falls, crossing the axis at $x = 4$.

```plot
{ "title": "Figure 11 — f(x) = x^(3/5)(4 − x)", "width": 440, "height": 300,
  "xRange": [-0.5, 5], "yRange": [-2, 3.5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "sign(x)*pow(abs(x), 0.6)*(4 - x)", "color": "#c2187a"}],
  "points": [{"x": 1.5, "y": 3.1, "label": "horizontal tangent, x = 1.5"}, {"x": 0, "y": 0, "label": "vertical tangent"}] }
```

Comparing Definition 6 with Theorem 4, Fermat's Theorem can be restated in terms of critical numbers:

> **(7)** If $f$ has a local maximum or minimum at $c$, then $c$ is a critical number of $f$.

(If $f'(c)$ exists, Fermat's Theorem makes it $0$. If $f'(c)$ does not exist, $c$ is critical by definition.) Statement (7) only goes one way: every local extremum is critical, but not every critical number is a local extremum (Example 5).

---

## The Closed Interval Method

Suppose $f$ is continuous on $[a, b]$. By the Extreme Value Theorem its absolute maximum exists. Either that maximum occurs at an interior point, in which case it is also a local maximum and so, by (7), it sits at a critical number, or it occurs at an endpoint. The same holds for the minimum. So the only candidates are the critical numbers and the two endpoints, and this procedure always works:

> **The Closed Interval Method.** To find the absolute maximum and minimum values of a *continuous* function $f$ on a *closed* interval $[a, b]$:
> 1. Find the values of $f$ at the critical numbers of $f$ in $(a, b)$.
> 2. Find the values of $f$ at the endpoints of the interval.
> 3. The largest of the values from Steps 1 and 2 is the absolute maximum value; the smallest is the absolute minimum value.

**Why you don't need to classify the critical points.** You never have to decide whether a critical number is a local max, a local min, or neither. You simply evaluate $f$ there. The comparison in Step 3 does all the sorting. A critical number that is not an extremum (like $0$ for $x^3$) just loses the comparison. This is what makes the method so reliable.

Common mistakes: forgetting the endpoints; including critical numbers that lie *outside* $[a, b]$; and reporting the location $x$ when the question asks for the value $f(x)$, or the other way round.

### Example 8 — A cubic on $[-\tfrac12, 4]$

Find the absolute maximum and minimum values of
$$f(x) = x^3 - 3x^2 + 1, \qquad -\tfrac12 \le x \le 4.$$

*Solution.* $f$ is a polynomial, so it is continuous on $[-\tfrac12, 4]$ and the Closed Interval Method applies. Differentiate:
$$f'(x) = 3x^2 - 6x = 3x(x - 2).$$
$f'(x)$ exists for every $x$, so the only critical numbers are where $f'(x) = 0$, namely $x = 0$ and $x = 2$. Both lie in $(-\tfrac12, 4)$.

*Step 1, critical numbers:*
$$f(0) = 1, \qquad f(2) = 8 - 12 + 1 = -3.$$
*Step 2, endpoints:*
$$f\!\left(-\tfrac12\right) = -\tfrac18 - \tfrac34 + 1 = \tfrac18, \qquad f(4) = 64 - 48 + 1 = 17.$$
*Step 3, compare* $\{1, -3, \tfrac18, 17\}$. The absolute maximum value is $f(4) = 17$ and the absolute minimum value is $f(2) = -3$.

In this example the maximum occurs at an **endpoint** and the minimum at a **critical number**. The local maximum $f(0) = 1$ is not the absolute maximum. The graph is in Figure 12.

> **Figure 12 — $y = x^3 - 3x^2 + 1$ on $[-\tfrac12, 4]$.** The curve rises from the left endpoint to a small hump at $(0, 1)$, falls to its lowest point $(2, -3)$, then climbs steeply to the right endpoint $(4, 17)$, the highest point.

```plot
{ "title": "Figure 12 — y = x³ − 3x² + 1, −½ ≤ x ≤ 4", "width": 440, "height": 340,
  "xRange": [-1.2, 4.6], "yRange": [-6, 20], "xStep": 1, "yStep": 5,
  "curves": [{"fn": "x^3 - 3*x^2 + 1", "domain": [-0.5, 4], "color": "#c2187a"}],
  "points": [
    {"x": -0.5, "y": 0.125, "style": "filled", "label": "(−½, ⅛)"},
    {"x": 0, "y": 1, "label": "(0, 1)"},
    {"x": 2, "y": -3, "label": "(2, −3)"},
    {"x": 4, "y": 17, "style": "filled", "label": "(4, 17)"}
  ] }
```

### Example 9 — Graphing estimate versus exact answer

(a) Use a graphing device to estimate the absolute minimum and maximum values of $f(x) = x - 2\sin x$, $0 \le x \le 2\pi$.
(b) Use calculus to find the exact minimum and maximum values.

*Solution.*

**(a)** Figure 13 shows $f$ in the viewing rectangle $[0, 2\pi]$ by $[-1, 8]$. If you trace with the cursor near the highest point, the $y$-values barely change, which is what happens near a horizontal tangent. The maximum is about $6.97$, at $x \approx 5.2$. In the same way the minimum is about $-0.68$, at $x \approx 1.0$. Zooming in would sharpen these estimates, but calculus gives exact values.

**(b)** $f$ is continuous on $[0, 2\pi]$, and
$$f'(x) = 1 - 2\cos x.$$
This exists everywhere, and $f'(x) = 0 \iff \cos x = \tfrac12 \iff x = \tfrac{\pi}{3}$ or $x = \tfrac{5\pi}{3}$ in $(0, 2\pi)$.

At the critical numbers:
$$f\!\left(\tfrac{\pi}{3}\right) = \tfrac{\pi}{3} - 2\sin\tfrac{\pi}{3} = \tfrac{\pi}{3} - 2\cdot\tfrac{\sqrt3}{2} = \tfrac{\pi}{3} - \sqrt3 \approx -0.684853,$$
$$f\!\left(\tfrac{5\pi}{3}\right) = \tfrac{5\pi}{3} - 2\sin\tfrac{5\pi}{3} = \tfrac{5\pi}{3} - 2\left(-\tfrac{\sqrt3}{2}\right) = \tfrac{5\pi}{3} + \sqrt3 \approx 6.968039.$$
At the endpoints:
$$f(0) = 0, \qquad f(2\pi) = 2\pi \approx 6.28.$$
Comparing the four numbers, the absolute minimum is $f(\pi/3) = \pi/3 - \sqrt3$ and the absolute maximum is $f(5\pi/3) = 5\pi/3 + \sqrt3$. The estimates from part (a) agree, which is a useful check.

**Lesson.** A graph gives you *approximate* extrema and tells you roughly where to look. Calculus gives *exact* ones. In practice you use both: the picture catches algebra slips, and the algebra gives answers you can trust.

> **Figure 13 — $y = x - 2\sin x$ in the viewing rectangle $[0, 2\pi]$ by $[-1, 8]$.** The graph dips slightly below the axis to a minimum near $x \approx 1.0$, then rises in an S-shape to a maximum near $x \approx 5.2$, and ends a little lower at $(2\pi, 2\pi)$.

```plot
{ "title": "Figure 13 — y = x − 2 sin x on [0, 2π]", "width": 460, "height": 320,
  "xRange": [0, 6.2832], "yRange": [-1, 8], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x - 2*sin(x)", "color": "#c2187a"}],
  "points": [
    {"x": 1.0472, "y": -0.6849, "label": "(π/3, π/3 − √3)"},
    {"x": 5.236, "y": 6.968, "label": "(5π/3, 5π/3 + √3)"},
    {"x": 6.2832, "y": 6.2832, "style": "filled"}
  ] }
```

### Example 10 — Maximum acceleration of the space shuttle

The Hubble Space Telescope was deployed on April 24, 1990, by the space shuttle *Discovery*. A model for the shuttle's velocity on that mission, from liftoff at $t = 0$ until the solid rocket boosters were jettisoned at $t = 126$ s, is
$$v(t) = 0.001302t^3 - 0.09029t^2 + 23.61t - 3.083 \quad \text{(ft/s)}.$$
Use this model to estimate the absolute maximum and minimum values of the shuttle's *acceleration* between liftoff and booster separation.

> **Figure (Example 10, margin photo) — The space shuttle at liftoff (NASA photo).** A photograph of the shuttle rising from the launch pad on its exhaust plume. It is shown for context and cannot be plotted.

*Solution.* Read the question carefully: it asks for the extremes of the **acceleration**, not of the velocity. So differentiate first:
$$a(t) = v'(t) = \frac{d}{dt}\left(0.001302t^3 - 0.09029t^2 + 23.61t - 3.083\right) = 0.003906t^2 - 0.18058t + 23.61.$$
Now apply the Closed Interval Method to the continuous function $a$ on $0 \le t \le 126$:
$$a'(t) = 0.007812t - 0.18058.$$
The only critical number is where $a'(t) = 0$:
$$t_1 = \frac{0.18058}{0.007812} \approx 23.12.$$
Evaluate $a$ at the critical number and at the endpoints:
$$a(0) = 23.61, \qquad a(t_1) \approx 21.52, \qquad a(126) \approx 62.87.$$
So the maximum acceleration is about $62.87\ \text{ft/s}^2$ (just before booster separation) and the minimum is about $21.52\ \text{ft/s}^2$ (about 23 s after launch).

**Sanity check.** $a(t)$ is an upward-opening parabola, so its single critical number is a minimum. The maximum therefore has to be at an endpoint, and since $t = 126$ is much farther from $t_1$ than $t = 0$ is, it is at $t = 126$. For comparison, $62.87\ \text{ft/s}^2 \approx 1.95\,g$, where $g \approx 32.2\ \text{ft/s}^2$ is the acceleration due to gravity, so this is roughly the load the astronauts feel.

> **Plot (Example 10) — The acceleration model $a(t) = 0.003906t^2 - 0.18058t + 23.61$ on $[0, 126]$.** It dips slightly to its minimum at $t_1 \approx 23.12$ and then rises to its maximum at the right endpoint.

```plot
{ "title": "Example 10 — a(t) = 0.003906t² − 0.18058t + 23.61, 0 ≤ t ≤ 126", "width": 460, "height": 300,
  "xRange": [0, 130], "yRange": [0, 70], "xStep": 20, "yStep": 10, "xLabel": "t (s)", "yLabel": "a (ft/s²)",
  "curves": [{"fn": "0.003906*x*x - 0.18058*x + 23.61", "domain": [0, 126], "color": "#c2187a"}],
  "points": [
    {"x": 0, "y": 23.61, "style": "filled", "label": "(0, 23.61)"},
    {"x": 23.12, "y": 21.52, "label": "min ≈ 21.52"},
    {"x": 126, "y": 62.87, "style": "filled", "label": "max ≈ 62.87"}
  ] }
```

---

## Summary of Section 4.1

| Idea | Statement | Watch out for |
|---|---|---|
| Absolute extremum | $f(c) \ge f(x)$ (or $\le$) for all $x$ in the domain | the value $f(c)$ versus the location $c$ |
| Local extremum | the same inequality on some open interval around $c$ | endpoints are never local extrema |
| Extreme Value Theorem | continuous on $[a, b]$ $\Rightarrow$ max and min are attained | it fails if the function is discontinuous or the interval is open |
| Fermat's Theorem | local extremum and $f'(c)$ exists $\Rightarrow f'(c) = 0$ | the converse is false ($x^3$) |
| Critical number | $c$ in the domain with $f'(c) = 0$ or $f'(c)$ undefined | it must be in the domain |
| Closed Interval Method | compare $f$ at the critical numbers in $(a, b)$ and at $a$, $b$ | don't forget the endpoints |

**Looking ahead.** Section 4.2 (the Mean Value Theorem) supplies the theory behind Section 4.3, where the sign of $f'$ around a critical number tells you whether it is a max, a min or neither: the First Derivative Test. Section 4.7 applies all of this to optimization on intervals that need not be closed.

---

*End of Unit 2 of Section 4.1. Unit 3 gives the full exercise set (Exercises 1–78) and the Applied Project on rainbows.*
