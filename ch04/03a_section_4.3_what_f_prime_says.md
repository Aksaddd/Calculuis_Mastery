# Section 4.3 — How Derivatives Affect the Shape of a Graph (I): What f′ Says About f

*Covers pp. 287–289 of the book (PDF pp. 315–317). This unit turns the Mean Value Theorem into a working tool: the sign of $f'$ tells you where $f$ rises and falls, and a sign change of $f'$ at a critical number tells you whether you are at a peak, a valley, or neither. Examples 1–3, Figures 1–4.*

---

## Why the derivative should know the shape

At each point of the curve $y = f(x)$, the number $f'(x)$ is the slope of the tangent line, so it tells you which way the curve is heading at that instant: uphill, downhill, or (momentarily) level. If you know the heading at *every* point, you should be able to reconstruct the overall rise-and-fall pattern of the curve. That is the programme of this section, and it is the backbone of everything that follows in Chapter 4 (curve sketching in 4.5, optimization in 4.7, Newton's method in 4.8).

A practical way to think about it: $f'$ is a "local instrument reading", $f$ is the "global landscape". This section is about converting the readings into the landscape.

## What does f′ say about f?

> **Figure 1 — Tangent slopes and the rise and fall of a curve.** A smooth curve rises from a point $A$ to a peak at $B$, falls to a valley at $C$, then rises again to $D$. On the arcs $AB$ and $CD$ every tangent line slopes upward ($f'(x) > 0$); on the arc $BC$ every tangent slopes downward ($f'(x) < 0$).

```plot
{ "title": "Figure 1 — rising where f′ > 0, falling where f′ < 0", "width": 460, "height": 300,
  "xRange": [0, 5], "yRange": [0, 5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x*x*x/3 - 2.25*x*x + 4.5*x", "domain": [0.5, 4.3], "color": "#1f6fb2"}],
  "points": [{"x": 0.5, "y": 1.729, "label": "A"}, {"x": 1.5, "y": 2.8125, "label": "B"},
             {"x": 3, "y": 2.25, "label": "C"}, {"x": 4.3, "y": 4.25, "label": "D"}],
  "annotations": [{"x": 0.75, "y": 3.2, "text": "f′ > 0"}, {"x": 2.2, "y": 3.2, "text": "f′ < 0"}, {"x": 3.6, "y": 1.6, "text": "f′ > 0"}] }
```

Look at the picture and the guess is obvious: positive slope goes with rising, negative slope with falling. (Recall from Section 1.1: $f$ is *increasing* on an interval if $x_1 < x_2$ in the interval forces $f(x_1) < f(x_2)$, and *decreasing* if it forces $f(x_1) > f(x_2)$.) A picture is not a proof, though; the guess is turned into a theorem by the Mean Value Theorem of Section 4.2.

> **Increasing/Decreasing Test (I/D Test).**
> (a) If $f'(x) > 0$ on an interval, then $f$ is increasing on that interval.
> (b) If $f'(x) < 0$ on an interval, then $f$ is decreasing on that interval.

*Proof of (a).* Take any two numbers $x_1 < x_2$ in the interval. You must show $f(x_1) < f(x_2)$. Since $f'$ exists throughout the interval, $f$ is differentiable (hence continuous) on $[x_1, x_2]$, so the Mean Value Theorem supplies a number $c$ strictly between $x_1$ and $x_2$ with

$$f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) \tag{1}$$

On the right, $f'(c) > 0$ by hypothesis and $x_2 - x_1 > 0$ because $x_1 < x_2$. A positive times a positive is positive, so $f(x_2) - f(x_1) > 0$, that is $f(x_1) < f(x_2)$. Since $x_1, x_2$ were arbitrary, $f$ is increasing. Part (b) is the same argument with the sign of $f'(c)$ reversed. $\blacksquare$

**Why this matters.** Equation (1) is the whole trick: the MVT converts a statement about *one* point ($f'(c)$) into a statement about *two* points ($f(x_2) - f(x_1)$). Notice where the hypothesis "on an interval" is used: the MVT needs the entire segment $[x_1, x_2]$ inside the region where $f' > 0$. The test fails across a gap in the domain: $f(x) = -1/x$ has $f'(x) = 1/x^2 > 0$ everywhere it is defined, yet $f(-1) = 1 > f(1) = -1$. It is increasing on $(-\infty, 0)$ and on $(0, \infty)$ separately, not on their union.

### Example 1 — Intervals of increase and decrease for a quartic

Find where $f(x) = 3x^4 - 4x^3 - 12x^2 + 5$ is increasing and where it is decreasing.

*Solution.* Differentiate and factor completely:

$$f'(x) = 12x^3 - 12x^2 - 24x = 12x(x^2 - x - 2) = 12x(x - 2)(x + 1)$$

The I/D Test needs the sign of $f'$, and the sign of a product is decided by the signs of its factors $12x$, $x - 2$ and $x + 1$. Each factor changes sign only at its zero, so the critical numbers $-1$, $0$, $2$ cut the real line into four intervals on which every factor (and hence $f'$) has a constant sign. Record the signs in a chart:

**Table — Sign chart for f′(x) = 12x(x − 2)(x + 1)**

| Interval | $12x$ | $x-2$ | $x+1$ | $f'(x)$ | $f$ |
|---|---|---|---|---|---|
| $x < -1$ | $-$ | $-$ | $-$ | $-$ | decreasing on $(-\infty, -1)$ |
| $-1 < x < 0$ | $-$ | $-$ | $+$ | $+$ | increasing on $(-1, 0)$ |
| $0 < x < 2$ | $+$ | $-$ | $+$ | $-$ | decreasing on $(0, 2)$ |
| $x > 2$ | $+$ | $+$ | $+$ | $+$ | increasing on $(2, \infty)$ |

For instance, on $(0, 2)$ the factors have signs $+, -, +$, so $f' < 0$ and $f$ is decreasing there. (It is also correct to say $f$ decreases on the closed interval $[0, 2]$: adding endpoints where $f$ is continuous does not spoil monotonicity.)

**Quick check method.** Instead of tracking every factor, you can test one point per interval: $f'(-2) = 12(-2)(-4)(-1) < 0$, $f'(-\tfrac12) > 0$, $f'(1) < 0$, $f'(3) > 0$. The factor chart is more reliable when there are many factors or repeated roots.

> **Figure 2 — Graph of f(x) = 3x⁴ − 4x³ − 12x² + 5.** Viewing window $[-2, 3]$ by $[-30, 20]$. The curve falls to a valley at $(-1, 0)$, climbs to a peak at $(0, 5)$, falls to a deeper valley at $(2, -27)$, then climbs steeply.

```plot
{ "title": "Figure 2 — f(x) = 3x⁴ − 4x³ − 12x² + 5", "width": 460, "height": 320,
  "xRange": [-2, 3], "yRange": [-30, 20], "xStep": 1, "yStep": 10,
  "curves": [{"fn": "3*x^4 - 4*x^3 - 12*x^2 + 5", "color": "#1f6fb2"}],
  "points": [{"x": -1, "y": 0, "label": "(−1, 0)"}, {"x": 0, "y": 5, "label": "(0, 5)"}, {"x": 2, "y": -27, "label": "(2, −27)"}] }
```

The picture agrees with the chart. ∎

## The First Derivative Test

From Section 4.1: if $f$ has a local maximum or minimum at $c$, then $c$ is a critical number (Fermat's Theorem). The converse is false — $x^3$ has the critical number $0$ but no extremum there. So you need a way to *classify* critical numbers.

Figure 2 suggests one. $f(0) = 5$ is a local maximum because $f$ rises on $(-1, 0)$ and falls on $(0, 2)$; in derivative language, $f'$ is positive just to the left of $0$ and negative just to the right. The sign of $f'$ flips from $+$ to $-$ at the peak.

> **The First Derivative Test.** Suppose $c$ is a critical number of a continuous function $f$.
> (a) If $f'$ changes from positive to negative at $c$, then $f$ has a local maximum at $c$.
> (b) If $f'$ changes from negative to positive at $c$, then $f$ has a local minimum at $c$.
> (c) If $f'$ does not change sign at $c$ (positive on both sides, or negative on both sides), then $f$ has no local maximum or minimum at $c$.

This is the I/D Test applied on each side of $c$. In case (a), $f$ is increasing just left of $c$ and decreasing just right of it, so $f(c)$ beats every nearby value. Continuity of $f$ at $c$ matters: without it, a function can jump at $c$ and the comparison breaks (think of a step function).

> **Figure 3 — Picturing the First Derivative Test.** Four small sketches near a critical number $c$: (a) rising then falling ($f' > 0$ then $f' < 0$): local maximum; (b) falling then rising: local minimum; (c) rising on both sides with a level moment at $c$: no extremum; (d) falling on both sides: no extremum.

```plot
{ "title": "Figure 3(a) — f′: + then −, local maximum", "width": 230, "height": 180, "xRange": [0, 4], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "3 - (x-2)^2", "domain": [0.4, 3.6]}], "points": [{"x": 2, "y": 3, "label": "c"}] }
```

```plot
{ "title": "Figure 3(b) — f′: − then +, local minimum", "width": 230, "height": 180, "xRange": [0, 4], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1 + (x-2)^2", "domain": [0.4, 3.6]}], "points": [{"x": 2, "y": 1, "label": "c"}] }
```

```plot
{ "title": "Figure 3(c) — f′ > 0 on both sides, no extremum", "width": 230, "height": 180, "xRange": [0, 4], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "2 + 0.5*(x-2)^3", "domain": [0.5, 3.5]}], "points": [{"x": 2, "y": 2, "label": "c"}] }
```

```plot
{ "title": "Figure 3(d) — f′ < 0 on both sides, no extremum", "width": 230, "height": 180, "xRange": [0, 4], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "2 - 0.5*(x-2)^3", "domain": [0.5, 3.5]}], "points": [{"x": 2, "y": 2, "label": "c"}] }
```

**Common trap.** Students often find $f'(c) = 0$ and immediately announce "maximum". A zero derivative is only a candidate; the sign *change* is what decides. And remember critical numbers also include points where $f'$ does not exist (corners, cusps, vertical tangents) — those are classified by exactly the same sign test (see Example 7 in the next unit).

### Example 2 — Local extremes of the quartic

Find the local maximum and minimum values of the function $f$ of Example 1.

*Solution.* Read the $f'$ column of the chart in Example 1.

- At $x = -1$, $f'$ changes from $-$ to $+$: by the First Derivative Test, $f(-1) = 3 + 4 - 12 + 5 = 0$ is a **local minimum** value.
- At $x = 0$, $f'$ changes from $+$ to $-$: $f(0) = 5$ is a **local maximum** value.
- At $x = 2$, $f'$ changes from $-$ to $+$: $f(2) = 48 - 32 - 48 + 5 = -27$ is a **local minimum** value.

Since $f(x) \to \infty$ as $x \to \pm\infty$, the lower of the two valleys, $-27$, is in fact the absolute minimum, and there is no absolute maximum. ∎

### Example 3 — A trigonometric function on a closed interval

Find the local maximum and minimum values of

$$g(x) = x + 2\sin x, \qquad 0 \le x \le 2\pi.$$

*Solution.* Differentiate:

$$g'(x) = 1 + 2\cos x.$$

$g'(x) = 0$ exactly when $\cos x = -\tfrac12$, whose solutions in $[0, 2\pi]$ are $x = 2\pi/3$ and $x = 4\pi/3$. Since $g$ is differentiable everywhere, these are the only critical numbers. Now determine the sign of $g'$ between them. $g'(x) > 0$ exactly when $\cos x > -\tfrac12$; from the graph of $\cos$ on $[0, 2\pi]$, this happens on $[0, 2\pi/3)$ and on $(4\pi/3, 2\pi]$, while $\cos x < -\tfrac12$ on $(2\pi/3, 4\pi/3)$.

**Table — Sign of g′(x) = 1 + 2 cos x**

| Interval | $g'(x) = 1 + 2\cos x$ | $g$ |
|---|---|---|
| $0 < x < 2\pi/3$ | $+$ | increasing on $(0, 2\pi/3)$ |
| $2\pi/3 < x < 4\pi/3$ | $-$ | decreasing on $(2\pi/3, 4\pi/3)$ |
| $4\pi/3 < x < 2\pi$ | $+$ | increasing on $(4\pi/3, 2\pi)$ |

At $2\pi/3$ the sign of $g'$ switches from $+$ to $-$, so the First Derivative Test gives a local maximum, with value

$$g\!\left(\tfrac{2\pi}{3}\right) = \frac{2\pi}{3} + 2\sin\frac{2\pi}{3} = \frac{2\pi}{3} + 2\left(\frac{\sqrt3}{2}\right) = \frac{2\pi}{3} + \sqrt3 \approx 3.83.$$

At $4\pi/3$ the sign switches from $-$ to $+$, so there is a local minimum, with value

$$g\!\left(\tfrac{4\pi}{3}\right) = \frac{4\pi}{3} + 2\sin\frac{4\pi}{3} = \frac{4\pi}{3} + 2\left(-\frac{\sqrt3}{2}\right) = \frac{4\pi}{3} - \sqrt3 \approx 2.46.$$

Notice something worth pausing on: the local *minimum* value $2.46$ is not much smaller than the local *maximum* value $3.83$, and both are dwarfed by the endpoint value $g(2\pi) = 2\pi \approx 6.28$. "Local" really means local. ∎

> **Figure 4 — y = x + 2 sin x on [0, 2π].** Window $[0, 2\pi]$ by $[0, 7]$. The curve climbs to a modest crest near $x \approx 2.09$, dips to a shallow trough near $x \approx 4.19$, then climbs to $(2\pi, 2\pi)$. It oscillates around the line $y = x$.

```plot
{ "title": "Figure 4 — y = x + 2 sin x", "width": 460, "height": 300,
  "xRange": [0, 6.2832], "yRange": [0, 7], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x + 2*sin(x)", "color": "#1f6fb2"}, {"fn": "x", "color": "#aaa", "label": "y = x"}],
  "points": [{"x": 2.0944, "y": 3.826, "label": "local max ≈ 3.83"}, {"x": 4.1888, "y": 2.457, "label": "local min ≈ 2.46"}] }
```

**Where this leads.** The First Derivative Test is the workhorse of optimization (Section 4.7): in an economics problem with a profit function, the "local max" is where marginal profit $P'(q)$ switches from positive to negative. In probability (Chapter 8), the *mode* of a density is found exactly this way.

---

*End of Unit 1 of Section 4.3. Unit 2 covers concavity, inflection points, the Concavity Test, the Second Derivative Test, and Examples 4–8.*
