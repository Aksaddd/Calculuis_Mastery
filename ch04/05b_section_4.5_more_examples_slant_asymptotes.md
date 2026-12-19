# Section 4.5 — Periodic and Logarithmic Sketches; Slant Asymptotes

*Covers pp. 311–313 of the book (PDF pp. 339–341). The checklist A–H applied to a periodic trigonometric quotient and to a logarithm with a bounded domain, then the third kind of asymptote, the slant (oblique) asymptote, with a full sketch of $x^3/(x^2 + 1)$. Examples 4–6.*

---

### Example 4 — A periodic function: work on one period, then translate

Sketch the graph of $f(x) = \dfrac{\cos x}{2 + \sin x}$.

*Solution.*

**A.** Since $-1 \le \sin x \le 1$, the denominator satisfies $2 + \sin x \ge 1 > 0$: it never vanishes. The domain is $\mathbb{R}$.

**B.** The $y$-intercept is $f(0) = \dfrac{1}{2 + 0} = \dfrac12$. The $x$-intercepts are where $\cos x = 0$, namely $x = (2n + 1)\pi/2$, where $n$ is any integer.

**C.** $f$ is neither even nor odd (check $x = \pi/2$ and $x = -\pi/2$: $f(\pm\pi/2) = 0$ but the derivative values differ). However $\sin$ and $\cos$ both have period $2\pi$, so $f(x + 2\pi) = f(x)$ for all $x$: $f$ is periodic with period $2\pi$. So it is enough to analyze $0 \le x \le 2\pi$ and extend by translation in step H.

**D.** No asymptotes: $f$ is continuous on $\mathbb{R}$ (so no vertical asymptotes), and a nonconstant periodic function has no limit at $\pm\infty$ (so no horizontal ones).

**E.** Quotient Rule:
$$f'(x) = \frac{(2 + \sin x)(-\sin x) - \cos x\,(\cos x)}{(2 + \sin x)^2} = \frac{-2\sin x - (\sin^2 x + \cos^2 x)}{(2 + \sin x)^2} = -\frac{2\sin x + 1}{(2 + \sin x)^2}.$$
The identity $\sin^2 x + \cos^2 x = 1$ did the simplifying. The denominator is positive, so
$$f'(x) > 0 \iff 2\sin x + 1 < 0 \iff \sin x < -\tfrac12 \iff \frac{7\pi}{6} < x < \frac{11\pi}{6} \quad (\text{within } [0, 2\pi]).$$
So on $[0, 2\pi]$, $f$ is increasing on $(7\pi/6,\ 11\pi/6)$ and decreasing on $(0,\ 7\pi/6)$ and $(11\pi/6,\ 2\pi)$.

**F.** By E and the First Derivative Test: at $x = 7\pi/6$ the derivative changes from negative to positive, and at $x = 11\pi/6$ from positive to negative. With $\sin(7\pi/6) = -\tfrac12$, $\cos(7\pi/6) = -\tfrac{\sqrt3}{2}$ and $\sin(11\pi/6) = -\tfrac12$, $\cos(11\pi/6) = \tfrac{\sqrt3}{2}$:
$$\text{local minimum } f\!\left(\tfrac{7\pi}{6}\right) = \frac{-\sqrt3/2}{3/2} = -\frac{1}{\sqrt3}, \qquad \text{local maximum } f\!\left(\tfrac{11\pi}{6}\right) = \frac{\sqrt3/2}{3/2} = \frac{1}{\sqrt3}.$$
(Because of periodicity these are also the absolute minimum and maximum, $\pm 1/\sqrt3 \approx \pm 0.577$.)

**G.** Apply the Quotient Rule to $f'(x) = -\dfrac{2\sin x + 1}{(2 + \sin x)^2}$ and simplify; writing $s = \sin x$, $c = \cos x$ for short:
$$f''(x) = -\frac{2c(2 + s)^2 - (2s + 1)\cdot 2(2 + s)c}{(2 + s)^4} = -\frac{2c\left[(2 + s) - (2s + 1)\right]}{(2 + s)^3} = -\frac{2\cos x\,(1 - \sin x)}{(2 + \sin x)^3}.$$
Now $(2 + \sin x)^3 > 0$ and $1 - \sin x \ge 0$ for all $x$, so the sign of $f''$ is decided by $-\cos x$: $f''(x) > 0$ exactly when $\cos x < 0$, i.e. $\pi/2 < x < 3\pi/2$. Hence $f$ is concave upward on $(\pi/2,\ 3\pi/2)$ and concave downward on $(0,\ \pi/2)$ and $(3\pi/2,\ 2\pi)$. The inflection points are $(\pi/2, 0)$ and $(3\pi/2, 0)$, which are also $x$-intercepts.

(One subtlety: $1 - \sin x = 0$ at $x = \pi/2$, so $f''$ vanishes there "doubly", but $\cos x$ still changes sign at $\pi/2$ and $1 - \sin x$ does not, so concavity genuinely changes.)

**H.** Figure 9 shows the graph on $0 \le x \le 2\pi$; translating it by multiples of $2\pi$ gives the complete graph in Figure 10.

> **Figure 9 — One period, $0 \le x \le 2\pi$.** The curve starts at $(0, \tfrac12)$, falls through the inflection point $(\pi/2, 0)$ to its minimum $\left(\tfrac{7\pi}{6}, -\tfrac{1}{\sqrt3}\right)$, rises through $(3\pi/2, 0)$ to its maximum $\left(\tfrac{11\pi}{6}, \tfrac{1}{\sqrt3}\right)$, then descends slightly to $(2\pi, \tfrac12)$. The minimum and maximum are not at the midpoints of the period: the curve is lopsided, falling slowly and rising quickly.

```plot
{ "title": "Figure 9 — y = cos x/(2 + sin x), 0 ≤ x ≤ 2π", "width": 480, "height": 280, "xRange": [0, 6.2832], "yRange": [-0.8, 0.8], "xStep": 1.5708, "yStep": 0.5,
  "curves": [{"fn": "cos(x)/(2 + sin(x))"}],
  "points": [{"x": 3.6652, "y": -0.5774, "label": "(7π/6, −1/√3)"}, {"x": 5.7596, "y": 0.5774, "label": "(11π/6, 1/√3)"}, {"x": 1.5708, "y": 0, "style": "open", "label": "π/2"}, {"x": 4.7124, "y": 0, "style": "open", "label": "3π/2"}, {"x": 0, "y": 0.5, "label": "1/2"}] }
```

> **Figure 10 — The complete graph by translation.** The one-period piece of Figure 9 repeated on $-\pi \le x \le 3\pi$ (and in principle forever in both directions): a lopsided wave oscillating between $-1/\sqrt3$ and $1/\sqrt3$, crossing the $x$-axis at every odd multiple of $\pi/2$.

```plot
{ "title": "Figure 10 — y = cos x/(2 + sin x)", "width": 520, "height": 260, "xRange": [-3.1416, 9.4248], "yRange": [-0.8, 0.8], "xStep": 3.1416, "yStep": 0.5,
  "curves": [{"fn": "cos(x)/(2 + sin(x))"}] }
```

**Commentary.** The periodicity step turned an infinite problem into a finite one. Notice also how Stewart avoids computing $f''$ in full ugly form: he factors aggressively so the sign analysis needs only facts like $1 - \sin x \ge 0$. That is the general skill: simplify derivatives *for sign*, not for beauty.

---

### Example 5 — A logarithm on a bounded domain

Sketch the graph of $y = \ln(4 - x^2)$.

*Solution.*

**A.** The logarithm needs a positive argument:
$$\{x \mid 4 - x^2 > 0\} = \{x \mid x^2 < 4\} = \{x \mid |x| < 2\} = (-2, 2).$$

**B.** The $y$-intercept is $f(0) = \ln 4$. For $x$-intercepts set $\ln(4 - x^2) = 0$. Since $\ln 1 = 0$ and $\ln$ is one-to-one, this means $4 - x^2 = 1$, so $x^2 = 3$: the $x$-intercepts are $\pm\sqrt3$.

**C.** $f(-x) = f(x)$, so $f$ is even and the curve is symmetric about the $y$-axis.

**D.** Look for vertical asymptotes at the endpoints of the domain. As $x \to 2^-$ and as $x \to -2^+$, $4 - x^2 \to 0^+$, and $\ln t \to -\infty$ as $t \to 0^+$, so
$$\lim_{x \to 2^-} \ln(4 - x^2) = -\infty \qquad \lim_{x \to -2^+} \ln(4 - x^2) = -\infty.$$
Thus $x = 2$ and $x = -2$ are vertical asymptotes. (No horizontal asymptotes: the domain is bounded, so $x \to \pm\infty$ is meaningless.)

**E.** Chain Rule:
$$f'(x) = \frac{-2x}{4 - x^2}.$$
On the domain the denominator is positive, so $f'(x) > 0$ for $-2 < x < 0$ and $f'(x) < 0$ for $0 < x < 2$: $f$ is increasing on $(-2, 0)$ and decreasing on $(0, 2)$.

**F.** The only critical number is $x = 0$, where $f'$ changes from positive to negative; by the First Derivative Test, $f(0) = \ln 4 \approx 1.39$ is a local maximum (the absolute maximum).

**G.** Quotient Rule:
$$f''(x) = \frac{(4 - x^2)(-2) - (-2x)(-2x)}{(4 - x^2)^2} = \frac{-8 + 2x^2 - 4x^2}{(4 - x^2)^2} = \frac{-8 - 2x^2}{(4 - x^2)^2}.$$
The numerator is always negative and the denominator positive, so $f''(x) < 0$ for all $x$ in the domain: the curve is concave downward on $(-2, 2)$ and has no inflection point.

**H.** Figure 11.

> **Figure 11 — $y = \ln(4 - x^2)$.** An arch confined between the dashed vertical asymptotes $x = -2$ and $x = 2$, concave down throughout, with its top at $(0, \ln 4)$. It crosses the $x$-axis at $(-\sqrt3, 0)$ and $(\sqrt3, 0)$ and falls to $-\infty$ at both asymptotes.

```plot
{ "title": "Figure 11 — y = ln(4 − x²)", "width": 460, "height": 300, "xRange": [-3, 3], "yRange": [-4, 2.5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "log(4 - x*x)", "domain": [-1.996, 1.996]}],
  "lines": [{"type": "vertical", "x": -2, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 2, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": 1.3863, "label": "(0, ln 4)"}, {"x": -1.7321, "y": 0, "label": "(−√3, 0)"}, {"x": 1.7321, "y": 0, "label": "(√3, 0)"}],
  "annotations": [{"x": -2.75, "y": -3.6, "text": "x = −2"}, {"x": 2.1, "y": -3.6, "text": "x = 2"}] }
```

**Commentary.** For $\ln(g(x))$ the whole story is controlled by $g$: the domain is where $g > 0$, the vertical asymptotes are where $g \to 0^+$, and since $\ln$ is increasing, $\ln g$ rises and falls exactly when $g$ does. You could have predicted E and F from the parabola $4 - x^2$ alone. (Concavity does not transfer so simply, which is why G is still needed.)

---

## Slant asymptotes

Some curves approach a line that is neither horizontal nor vertical. If

$$\lim_{x \to \infty} \left[f(x) - (mx + b)\right] = 0,$$

where $m$ is the slope of the line and $b$ its $y$-intercept, then the line $y = mx + b$ is called a **slant asymptote** of $y = f(x)$: the vertical gap $f(x) - (mx + b)$ between the curve and the line shrinks to $0$ (Figure 12). The same definition with $x \to -\infty$ gives a slant asymptote on the left.

> **Figure 12 — A slant asymptote.** A curve $y = f(x)$ and a slanted dashed line $y = mx + b$. The vertical distance between them, labeled $f(x) - (mx + b)$, gets smaller and smaller as $x$ increases, so the curve merges visually with the line. The plot uses $f(x) = \tfrac12 x + 1 + \tfrac{1}{x}$ with $m = \tfrac12$, $b = 1$.

```plot
{ "title": "Figure 12 — the gap f(x) − (mx + b) tends to 0", "width": 460, "height": 300, "xRange": [0, 8], "yRange": [0, 6], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "0.5*x + 1 + 1/x", "domain": [0.25, 8], "label": "y = f(x)"}, {"fn": "0.5*x + 1", "color": "#888", "label": "y = mx + b"}],
  "arrows": [{"from": [1.5, 1.75], "to": [1.5, 2.42], "color": "#24603a", "label": "f(x) − (mx + b)"}] }
```

**When do they occur?** For a rational function $P(x)/Q(x)$ (with $P$, $Q$ polynomials), a slant asymptote appears exactly when $\deg P = \deg Q + 1$. Long division then writes
$$\frac{P(x)}{Q(x)} = (mx + b) + \frac{R(x)}{Q(x)}, \qquad \deg R < \deg Q,$$
where $mx + b$ is the quotient and $R(x)$ the remainder. The remainder term tends to $0$ as $x \to \pm\infty$, so the quotient $y = mx + b$ is the slant asymptote. (If $\deg P = \deg Q$ you get a horizontal asymptote instead, and if $\deg P \ge \deg Q + 2$ the curve approaches a polynomial of degree $\ge 2$, as in Exercises 70–71.)

**Where this shows up later.** The idea "subtract off the dominant part and see what remains" is the same idea behind asymptotic expansions, Taylor polynomials (Chapter 11) and, in applied work, detrending a time series: you remove the straight-line trend $mx + b$ and study the residual.

### Example 6 — Long division reveals a slant asymptote

Sketch the graph of $f(x) = \dfrac{x^3}{x^2 + 1}$.

*Solution.*

**A.** $x^2 + 1 \ge 1$ never vanishes, so the domain is $\mathbb{R} = (-\infty, \infty)$.

**B.** Both intercepts are $0$.

**C.** $f(-x) = \dfrac{-x^3}{x^2 + 1} = -f(x)$: $f$ is odd and its graph is symmetric about the origin.

**D.** No vertical asymptote, since the denominator is never $0$. As $x \to \infty$, $f(x) \to \infty$, and as $x \to -\infty$, $f(x) \to -\infty$ (the numerator has the higher degree), so no horizontal asymptote. But the numerator's degree is exactly one more than the denominator's, so divide:
$$\frac{x^3}{x^2 + 1} = x - \frac{x}{x^2 + 1}$$
(check: $x(x^2 + 1) - x = x^3$). The leftover term tends to $0$:
$$f(x) - x = -\frac{x}{x^2 + 1} = -\frac{1/x}{1 + 1/x^2} \to 0 \quad \text{as } x \to \pm\infty.$$
So the line $y = x$ is a slant asymptote. Bonus information: for $x > 0$ the remainder $-x/(x^2+1)$ is negative, so the curve approaches $y = x$ from *below* on the right (and, by oddness, from above on the left).

**E.**
$$f'(x) = \frac{3x^2(x^2 + 1) - x^3 \cdot 2x}{(x^2 + 1)^2} = \frac{x^4 + 3x^2}{(x^2 + 1)^2} = \frac{x^2(x^2 + 3)}{(x^2 + 1)^2}.$$
Every factor is nonnegative, and $f'(x) > 0$ for all $x \neq 0$. So $f$ is increasing on $(-\infty, \infty)$ (a single isolated zero of $f'$ does not interrupt increase).

**F.** $f'(0) = 0$, but $f'$ does not change sign at $0$ (positive on both sides), so there is no local maximum or minimum. The tangent at the origin is horizontal, a "pause" in the climb, just like $y = x^3$ at $0$.

**G.** Differentiate $f'(x) = \dfrac{x^4 + 3x^2}{(x^2 + 1)^2}$:
$$f''(x) = \frac{(4x^3 + 6x)(x^2 + 1)^2 - (x^4 + 3x^2)\cdot 2(x^2 + 1)\cdot 2x}{(x^2 + 1)^4}.$$
Cancel one factor of $x^2 + 1$:
$$f''(x) = \frac{(4x^3 + 6x)(x^2 + 1) - 4x(x^4 + 3x^2)}{(x^2 + 1)^3} = \frac{4x^5 + 10x^3 + 6x - 4x^5 - 12x^3}{(x^2+1)^3} = \frac{2x(3 - x^2)}{(x^2 + 1)^3}.$$
$f''(x) = 0$ at $x = 0$ and $x = \pm\sqrt3$. A sign chart (Stewart's table):

**Table — Sign of $f''(x) = \dfrac{2x(3 - x^2)}{(x^2+1)^3}$**

| Interval | $x$ | $3 - x^2$ | $(x^2 + 1)^3$ | $f''(x)$ | $f$ |
|---|---|---|---|---|---|
| $x < -\sqrt3$ | $-$ | $-$ | $+$ | $+$ | CU on $(-\infty, -\sqrt3)$ |
| $-\sqrt3 < x < 0$ | $-$ | $+$ | $+$ | $-$ | CD on $(-\sqrt3, 0)$ |
| $0 < x < \sqrt3$ | $+$ | $+$ | $+$ | $+$ | CU on $(0, \sqrt3)$ |
| $x > \sqrt3$ | $+$ | $-$ | $+$ | $-$ | CD on $(\sqrt3, \infty)$ |

(CU = concave upward, CD = concave downward.) Concavity changes at all three zeros, so the inflection points are
$$\left(-\sqrt3,\ -\tfrac34\sqrt3\right), \qquad (0, 0), \qquad \left(\sqrt3,\ \tfrac34\sqrt3\right),$$
using $f(\sqrt3) = \dfrac{3\sqrt3}{4}$.

**H.** Figure 13.

> **Figure 13 — $y = \dfrac{x^3}{x^2 + 1}$ with its slant asymptote $y = x$.** An always-rising S-shaped curve through the origin, where it has a horizontal tangent and an inflection point. Two further inflection points, $(\pm\sqrt3, \pm\tfrac34\sqrt3) \approx (\pm 1.73, \pm 1.30)$, are marked. Far out the curve hugs the dashed line $y = x$: below it on the right, above it on the left.

```plot
{ "title": "Figure 13 — y = x³/(x² + 1) and the slant asymptote y = x", "width": 480, "height": 340, "xRange": [-4, 4], "yRange": [-4, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x*x*x/(x*x + 1)"}, {"fn": "x", "color": "#888", "label": "y = x"}],
  "points": [{"x": -1.7321, "y": -1.299, "label": "(−√3, −¾√3)"}, {"x": 0, "y": 0, "label": "(0, 0)"}, {"x": 1.7321, "y": 1.299, "label": "(√3, ¾√3)"}],
  "annotations": [{"x": 0.3, "y": -2.6, "text": "inflection points marked"}] }
```

**Commentary.** This example is a good model of the whole method. Symmetry (C) meant only $x \ge 0$ needed thought; long division (D) supplied the long-range shape; $f'$ showed the function never turns around; and $f''$ supplied the three bends. Note too that the horizontal tangent at $0$ coincides with an inflection point: a critical number need not be an extremum.

---

*End of Unit 2 of Section 4.5. Unit 3 lists the exercises: sketching curves 1–52, applications 53–56, slant asymptotes 57–66, and asymptotic behavior 67–72.*
