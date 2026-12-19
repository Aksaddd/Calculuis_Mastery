# Section 4.3 — How Derivatives Affect the Shape of a Graph (II): What f″ Says About f

*Covers pp. 290–294 of the book (PDF pp. 318–322). Knowing where a curve rises and falls is not enough to draw it: two increasing curves can bend in opposite directions. This unit defines concavity and inflection points, links them to the sign of $f''$, and adds the Second Derivative Test for extrema. Examples 4–8, Figures 5–13.*

---

## What does f″ say about f?

> **Figure 5 — Two increasing functions with different bending.** Both panels show a curve on $[a, b]$ joining a lower-left point $A$ to an upper-right point $B$. (a) The curve $f$ starts nearly flat and gets steeper, bowing below the chord $AB$. (b) The curve $g$ starts steep and flattens out, bowing above the chord.

```plot
{ "title": "Figure 5(a) — f increasing, bending up", "width": 260, "height": 220, "xRange": [0, 5], "yRange": [0, 5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1 + (x-1)^2/3", "domain": [1, 4], "color": "#24603a", "label": "f"}],
  "points": [{"x": 1, "y": 1, "label": "A"}, {"x": 4, "y": 4, "label": "B"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 4, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1, "y": 0.3, "text": "a"}, {"x": 4, "y": 0.3, "text": "b"}] }
```

```plot
{ "title": "Figure 5(b) — g increasing, bending down", "width": 260, "height": 220, "xRange": [0, 5], "yRange": [0, 5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1 + sqrt(3*(x-1))", "domain": [1, 4], "color": "#24603a", "label": "g"}],
  "points": [{"x": 1, "y": 1, "label": "A"}, {"x": 4, "y": 4, "label": "B"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 4, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1, "y": 0.3, "text": "a"}, {"x": 4, "y": 0.3, "text": "b"}] }
```

Both functions are increasing, so $f'$ alone cannot tell them apart. The difference shows up when you draw tangent lines (Figure 6): in (a) the curve sits *above* each of its tangents, in (b) it sits *below* them.

> **Figure 6 — Tangent lines expose the bending.** The same two curves with short tangent segments drawn at three points. (a) Concave upward: each tangent lies under the curve. (b) Concave downward: each tangent lies over the curve.

```plot
{ "title": "Figure 6(a) — concave upward: curve above its tangents", "width": 260, "height": 220, "xRange": [0, 5], "yRange": [0, 5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1 + (x-1)^2/3", "domain": [1, 4], "color": "#24603a"},
             {"fn": "1 + 0.25/3 + (1/3)*(x-1.5)", "domain": [1.0, 2.0], "color": "#1f6fb2"},
             {"fn": "1 + 2.25/3 + 1*(x-2.5)", "domain": [2.0, 3.0], "color": "#1f6fb2"},
             {"fn": "1 + 6.25/3 + (5/3)*(x-3.5)", "domain": [3.1, 3.9], "color": "#1f6fb2"}],
  "points": [{"x": 1, "y": 1, "label": "A"}, {"x": 4, "y": 4, "label": "B"}] }
```

```plot
{ "title": "Figure 6(b) — concave downward: curve below its tangents", "width": 260, "height": 220, "xRange": [0, 5], "yRange": [0, 5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1 + sqrt(3*(x-1))", "domain": [1, 4], "color": "#24603a"},
             {"fn": "1 + sqrt(1.5) + (1.5/sqrt(1.5))*(x-1.5)", "domain": [1.2, 1.8], "color": "#1f6fb2"},
             {"fn": "1 + sqrt(4.5) + (1.5/sqrt(4.5))*(x-2.5)", "domain": [2.0, 3.0], "color": "#1f6fb2"},
             {"fn": "1 + sqrt(7.5) + (1.5/sqrt(7.5))*(x-3.5)", "domain": [3.0, 4.0], "color": "#1f6fb2"}],
  "points": [{"x": 1, "y": 1, "label": "A"}, {"x": 4, "y": 4, "label": "B"}] }
```

> **Definition (Concavity).** If the graph of $f$ lies above all of its tangent lines on an interval $I$, it is **concave upward** on $I$. If the graph lies below all of its tangent lines on $I$, it is **concave downward** on $I$.

Mnemonics: concave up "holds water" like a cup ($\cup$); concave down "spills" like a cap ($\cap$). Concavity is completely independent of increasing/decreasing: all four combinations occur (rising and cupped, rising and capped, falling and cupped, falling and capped).

> **Figure 7 — A curve with many changes of concavity.** One continuous curve over $[a, q]$, with marked points $B$ (at $x = b$), $C$ (at $c$), $D$ (at $d$), a sharp peak at $x = e$, and $P$ (at $p$). A strip below the axis labels the pieces: CD on $(a, b)$, CU on $(b, c)$, CD on $(c, d)$, CU on $(d, e)$, CU on $(e, p)$, CD on $(p, q)$. The curve is drawn here to the same pattern (the exact shape is illustrative).

```plot
{ "title": "Figure 7 — concave down (CD) and concave up (CU) pieces", "width": 520, "height": 300,
  "xRange": [0, 8.2], "yRange": [0, 5.5], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0.3,1],[0.4,1.17],[0.6,1.49],[0.8,1.75],[1,1.97],[1.2,2.13],[1.4,2.25],[1.6,2.33],[1.8,2.35],[2,2.33],[2.2,2.25],[2.4,2.13],[2.6,2.04],[2.8,2.04],[3,2.13],[3.2,2.33],[3.4,2.61],[3.6,3],[3.8,3.38],[4,3.67],[4.2,3.86],[4.4,3.96],[4.6,3.96],[4.8,3.86],[5,3.78],[5.2,3.81],[5.4,3.97],[5.6,4.25],[5.8,4.64],[6,4.26],[6.2,4],[6.4,3.86],[6.6,3.84],[6.8,3.94],[7,4.04],[7.2,4.02],[7.4,3.88],[7.6,3.62],[7.8,3.24]], "mode": "line", "color": "#24603a"}],
  "points": [{"x": 2.4, "y": 2.13, "label": "B"}, {"x": 3.6, "y": 3, "label": "C"}, {"x": 4.8, "y": 3.86, "label": "D"}, {"x": 6.8, "y": 3.94, "label": "P"}],
  "lines": [{"type": "vertical", "x": 2.4, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 3.6, "color": "#888", "dash": "4 4"},
            {"type": "vertical", "x": 4.8, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 5.8, "color": "#888", "dash": "4 4"},
            {"type": "vertical", "x": 6.8, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1.35, "y": 0.5, "text": "CD"}, {"x": 3.0, "y": 0.5, "text": "CU"}, {"x": 4.2, "y": 0.5, "text": "CD"},
                  {"x": 5.3, "y": 0.5, "text": "CU"}, {"x": 6.3, "y": 0.5, "text": "CU"}, {"x": 7.3, "y": 0.5, "text": "CD"},
                  {"x": 0.3, "y": 0.15, "text": "a"}, {"x": 2.4, "y": 0.15, "text": "b"}, {"x": 3.6, "y": 0.15, "text": "c"},
                  {"x": 4.8, "y": 0.15, "text": "d"}, {"x": 5.8, "y": 0.15, "text": "e"}, {"x": 6.8, "y": 0.15, "text": "p"}, {"x": 7.8, "y": 0.15, "text": "q"}] }
```

Note that $(d, e)$ and $(e, p)$ are listed separately even though both are CU: at $e$ the curve has a corner, there is no tangent line, so the definition says nothing at that single point.

### From pictures to the second derivative

Return to Figure 6(a). Sliding left to right, the tangent lines get steeper: the slope $f'$ is *increasing*. By the I/D Test applied to $f'$, that is what you get when $(f')' = f'' > 0$. In Figure 6(b) the slopes decrease, matching $f'' < 0$. Running this reasoning backwards gives the test (the proof, which again rests on the Mean Value Theorem, is in Stewart's Appendix F).

> **Concavity Test.**
> (a) If $f''(x) > 0$ for all $x$ in $I$, then the graph of $f$ is concave upward on $I$.
> (b) If $f''(x) < 0$ for all $x$ in $I$, then the graph of $f$ is concave downward on $I$.

**Interpretation in applied language.** If $f$ is position, $f''$ is acceleration: concave up means "speeding up in the positive direction". In finance, a convex (concave-up) payoff is one whose sensitivity grows as the price moves — the "gamma" of an option is exactly a second derivative. In economics, *diminishing marginal returns* means the output curve is concave down: each extra unit of input adds less than the one before.

### Example 4 — Reading concavity from a population graph

Figure 8 shows the population $P(t)$ (in thousands) of a colony of Cyprian honeybees raised in an apiary, over $18$ weeks. How does the rate of population increase change over time? When is it largest? Where is $P$ concave upward or downward?

> **Figure 8 — Honeybee population.** Horizontal axis: time $t$ in weeks, $0$ to $18$; vertical axis: number of bees in thousands, $0$ to $80$. An S-shaped curve: almost flat near $0$ for the first few weeks, rising most steeply around $t = 12$ (height about $38$), then flattening toward roughly $75$. (Plotted here as a logistic curve with the same features.)

```plot
{ "title": "Figure 8 — bee population P(t) (thousands)", "width": 460, "height": 300,
  "xRange": [0, 19], "yRange": [0, 80], "xStep": 3, "yStep": 20, "xLabel": "t (weeks)", "yLabel": "P",
  "curves": [{"fn": "75/(1 + exp(-0.5*(x - 12)))", "domain": [0, 18], "color": "#24603a"}],
  "points": [{"x": 12, "y": 37.5, "label": "inflection ≈ (12, 38)"}],
  "lines": [{"type": "horizontal", "y": 75, "color": "#888", "dash": "4 4"}] }
```

*Solution.* Read the steepness of the curve, which is the rate of increase $P'(t)$. Early on the curve is nearly flat, so the growth rate is tiny. The slope then grows, peaking at about $t = 12$ weeks, after which it shrinks as the population levels off near its maximum of roughly $75{,}000$ — the **carrying capacity** of the hive. As the population approaches that ceiling, $P'(t) \to 0$. Because the slope is increasing before $t \approx 12$ and decreasing after, the curve appears concave upward on $(0, 12)$ and concave downward on $(12, 18)$. ∎

The point where the bending switches, about $(12, 38{,}000)$, is where the growth *rate* is largest. That is the general meaning of the next definition.

> **Definition (Inflection point).** A point $P$ on a curve $y = f(x)$ is an **inflection point** if $f$ is continuous there and the curve changes from concave upward to concave downward, or from concave downward to concave upward, at $P$.

In Figure 7 the inflection points are $B$, $C$, $D$, and $P$. The sharp peak at $e$ is *not* one: the concavity is upward on both sides. Two consequences worth remembering:

- If the curve has a tangent line at an inflection point, the curve *crosses* that tangent there (it switches from being above its tangents to below them).
- By the Concavity Test, wherever $f''$ changes sign (and $f$ is continuous), there is an inflection point.

**Trap.** "$f''(c) = 0$" does *not* by itself give an inflection point; the sign must change. $f(x) = x^4$ has $f''(0) = 0$ but is concave up on both sides (Exercise 80). Conversely, an inflection point can occur where $f''$ does not exist (Example 7; Exercise 81).

**Application note.** In epidemiology and marketing (adoption of a new product), the inflection point of an S-curve is the moment of fastest spread — often the quantity forecasters most want to locate.

### Example 5 — Sketching from sign information alone

Sketch a possible graph of a function $f$ satisfying:

(i) $f'(x) > 0$ on $(-\infty, 1)$, $\ f'(x) < 0$ on $(1, \infty)$;
(ii) $f''(x) > 0$ on $(-\infty, -2)$ and $(2, \infty)$, $\ f''(x) < 0$ on $(-2, 2)$;
(iii) $\displaystyle\lim_{x \to -\infty} f(x) = -2$, $\ \displaystyle\lim_{x \to \infty} f(x) = 0$.

*Solution.* Translate each condition into geometry.

- (i): $f$ increases on $(-\infty, 1)$ and decreases on $(1, \infty)$, so $x = 1$ is the location of the maximum.
- (ii): the curve is concave upward on $(-\infty, -2)$ and on $(2, \infty)$, concave downward on $(-2, 2)$; hence inflection points at $x = -2$ and $x = 2$.
- (iii): two horizontal asymptotes, $y = -2$ on the far left and $y = 0$ (the $x$-axis) on the far right.

Now draw: put in the dashed asymptote $y = -2$. Start at the far left hugging it from above, rising and bending upward; switch to bending downward at $x = -2$; peak at $x = 1$; come down still bending downward until $x = 2$; then bend upward while decaying toward the $x$-axis. Many curves fit; the conditions fix the *shape*, not the exact heights. ∎

> **Figure 9 — One graph satisfying Example 5.** Dashed horizontal asymptote $y = -2$ on the left; the curve rises from it, inflects at $x = -2$, peaks at $x = 1$, inflects at $x = 2$, and decays toward the $x$-axis. (The curve below was built so that $f' = 0$ only at $1$ and $f''$ changes sign exactly at $\pm 2$; its peak is low, which is fine — Stewart's freehand sketch exaggerates it for visibility.)

```plot
{ "title": "Figure 9 — a possible f for Example 5", "width": 480, "height": 300,
  "xRange": [-6, 6], "yRange": [-2.5, 0.5], "xStep": 1, "yStep": 0.5,
  "curves": [{"data": [[-6,-1.985],[-5.5,-1.967],[-5,-1.931],[-4.5,-1.867],[-4,-1.763],[-3.5,-1.607],[-3,-1.397],[-2.5,-1.139],[-2,-0.851],[-1.5,-0.564],[-1,-0.309],[-0.5,-0.11],[0,0.021],[0.5,0.088],[1,0.107],[1.5,0.095],[2,0.071],[2.5,0.046],[3,0.027],[3.5,0.014],[4,0.007],[4.5,0.003],[5,0.001],[5.5,0],[6,0]], "mode": "line", "color": "#24603a"}],
  "lines": [{"type": "horizontal", "y": -2, "color": "#888", "dash": "4 4"}],
  "points": [{"x": -2, "y": -0.851, "label": "IP"}, {"x": 1, "y": 0.107, "label": "max"}, {"x": 2, "y": 0.071, "label": "IP"}],
  "annotations": [{"x": -4.8, "y": -2.25, "text": "y = −2"}] }
```

## The Second Derivative Test

The Concavity Test also gives a quick way to classify critical numbers where the tangent is horizontal.

> **The Second Derivative Test.** Suppose $f''$ is continuous near $c$.
> (a) If $f'(c) = 0$ and $f''(c) > 0$, then $f$ has a local minimum at $c$.
> (b) If $f'(c) = 0$ and $f''(c) < 0$, then $f$ has a local maximum at $c$.

Why (a) holds: $f''(c) > 0$ and continuity of $f''$ force $f'' > 0$ on a small interval around $c$, so the graph is concave upward there and lies above its tangent lines — in particular above the horizontal tangent $y = f(c)$ at $c$. Every nearby value $f(x)$ is therefore at least $f(c)$.

> **Figure 10 — Second Derivative Test, case (a).** A cup-shaped curve $y = f(x)$ with a horizontal tangent ($f'(c) = 0$) at the point $P = (c, f(c))$. Because $f''(c) > 0$, the curve is concave upward near $c$, sits above that horizontal line, and so $f(x) \ge f(c)$ for $x$ near $c$.

```plot
{ "title": "Figure 10 — f′(c) = 0, f″(c) > 0: local minimum", "width": 400, "height": 280,
  "xRange": [0, 4], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1 + 0.8*(x-2)^2", "domain": [0.2, 3.8], "color": "#24603a", "label": "f"}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#1f6fb2", "dash": "4 4"}],
  "points": [{"x": 2, "y": 1, "label": "P = (c, f(c))"}, {"x": 3.2, "y": 2.152, "label": "f(x)"}],
  "annotations": [{"x": 0.7, "y": 1.25, "text": "f′(c) = 0"}] }
```

**Quant connection.** In optimization of many variables (Chapter 14), the second derivative becomes the Hessian matrix, and "$f'' > 0$" becomes "Hessian positive definite". In statistics, maximum-likelihood estimates are checked with exactly this test, and the size of $f''$ at the maximum measures how precisely the parameter is pinned down.

### Example 6 — Concavity, inflection points and extrema of x⁴ − 4x³

Discuss the curve $y = x^4 - 4x^3$ with respect to concavity, points of inflection, and local maxima and minima, and use the information to sketch it.

*Solution.* With $f(x) = x^4 - 4x^3$,

$$f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3), \qquad f''(x) = 12x^2 - 24x = 12x(x - 2).$$

**Critical numbers.** $f'(x) = 0$ gives $x = 0$ and $x = 3$. Apply the Second Derivative Test:

$$f''(0) = 0, \qquad f''(3) = 12 \cdot 3 \cdot 1 = 36 > 0.$$

Since $f'(3) = 0$ and $f''(3) > 0$, the value $f(3) = 81 - 108 = -27$ is a **local minimum**. At $0$ the test is silent ($f''(0) = 0$). Fall back on the First Derivative Test: $f'(x) = 4x^2(x - 3)$, and $4x^2 \ge 0$ while $x - 3 < 0$ for $x < 3$, so $f'(x) < 0$ both for $x < 0$ and for $0 < x < 3$. No sign change at $0$, hence **no extremum at $0$**. (Indeed the factored form shows $f$ falls all the way to $3$ and rises after.)

**Concavity.** $f''(x) = 0$ at $x = 0$ and $x = 2$. Chart the sign of $f''$:

**Table — Concavity of y = x⁴ − 4x³**

| Interval | $f''(x) = 12x(x-2)$ | Concavity |
|---|---|---|
| $(-\infty, 0)$ | $+$ | upward |
| $(0, 2)$ | $-$ | downward |
| $(2, \infty)$ | $+$ | upward |

The concavity flips at $x = 0$ (up to down) and at $x = 2$ (down to up), so the inflection points are $(0, 0)$ and $(2, f(2)) = (2, 16 - 32) = (2, -16)$.

**Sketch.** Combine: falling from the upper left while cupped up; passing through the origin with a horizontal tangent and switching to capped down (a horizontal inflection point); still falling, switching back to cupped up at $(2, -16)$; bottoming out at $(3, -27)$; then rising steeply. ∎

> **Figure 11 — y = x⁴ − 4x³.** Window about $[-1.5, 4.5]$ by $[-30, 15]$. Marked: inflection points $(0, 0)$ and $(2, -16)$, and the local (and absolute) minimum $(3, -27)$. At the origin the tangent is horizontal but the curve keeps falling.

```plot
{ "title": "Figure 11 — y = x⁴ − 4x³", "width": 460, "height": 320,
  "xRange": [-1.5, 4.5], "yRange": [-30, 15], "xStep": 1, "yStep": 5,
  "curves": [{"fn": "x^4 - 4*x^3", "color": "#24603a"}],
  "points": [{"x": 0, "y": 0, "label": "(0, 0) IP"}, {"x": 2, "y": -16, "label": "(2, −16) IP"}, {"x": 3, "y": -27, "label": "(3, −27) min"}] }
```

> **Note.** The Second Derivative Test is **inconclusive** when $f''(c) = 0$: a maximum, a minimum, or neither may occur (Example 6 shows "neither"; $x^4$ at $0$ gives a minimum; $-x^4$ gives a maximum). The test is also unusable when $f''(c)$ does not exist. In those cases use the First Derivative Test — which, even when both tests apply, is frequently the easier of the two.

### Example 7 — A graph with cusps and vertical tangents

Sketch the graph of $f(x) = x^{2/3}(6 - x)^{1/3}$.

*Solution.* With the Product and Chain Rules (worth doing yourself as practice), the first two derivatives simplify to

$$f'(x) = \frac{4 - x}{x^{1/3}(6 - x)^{2/3}}, \qquad f''(x) = \frac{-8}{x^{4/3}(6 - x)^{5/3}}.$$

*(Derivation of $f'$: $f' = \tfrac23 x^{-1/3}(6-x)^{1/3} - \tfrac13 x^{2/3}(6-x)^{-2/3}$; put over the common denominator $3x^{1/3}(6-x)^{2/3}$ to get $\dfrac{2(6-x) - x}{3x^{1/3}(6-x)^{2/3}} = \dfrac{12 - 3x}{3x^{1/3}(6-x)^{2/3}}$.)*

**Critical numbers.** $f'(x) = 0$ when $x = 4$; $f'(x)$ fails to exist at $x = 0$ and $x = 6$ (zero denominator) while $f$ itself is defined there. So the critical numbers are $0, 4, 6$.

**Table — Sign of f′(x) for x^{2/3}(6 − x)^{1/3}**

| Interval | $4 - x$ | $x^{1/3}$ | $(6-x)^{2/3}$ | $f'(x)$ | $f$ |
|---|---|---|---|---|---|
| $x < 0$ | $+$ | $-$ | $+$ | $-$ | decreasing on $(-\infty, 0)$ |
| $0 < x < 4$ | $+$ | $+$ | $+$ | $+$ | increasing on $(0, 4)$ |
| $4 < x < 6$ | $-$ | $+$ | $+$ | $-$ | decreasing on $(4, 6)$ |
| $x > 6$ | $-$ | $+$ | $+$ | $-$ | decreasing on $(6, \infty)$ |

(The factor $(6-x)^{2/3} = \big((6-x)^{1/3}\big)^2$ is a square, hence never negative.)

**Extremes, by the First Derivative Test.**

- At $0$: $f'$ goes from $-$ to $+$, so $f(0) = 0$ is a local minimum.
- At $4$: $f'$ goes from $+$ to $-$, so $f(4) = 4^{2/3} \cdot 2^{1/3} = 2^{4/3} \cdot 2^{1/3} = 2^{5/3} \approx 3.17$ is a local maximum.
- At $6$: $f'$ is negative on both sides — no extremum.

The Second Derivative Test would work at $4$, but not at $0$ or $6$, where $f''$ does not exist — a concrete case where only the first-derivative test can be used.

**Concavity.** $x^{4/3} = (x^{1/3})^4 \ge 0$ always, so the sign of $f''$ is the sign of $-8/(6-x)^{5/3}$, which is negative when $x < 6$ and positive when $x > 6$ (excluding $x = 0$). Hence $f$ is concave downward on $(-\infty, 0)$ and on $(0, 6)$, concave upward on $(6, \infty)$; the only inflection point is $(6, 0)$. ($x = 0$ is not an inflection point: concavity is downward on both sides.)

**Vertical tangents.** As $x \to 0$ and as $x \to 6$, the denominator of $f'$ tends to $0$ while the numerator does not, so $|f'(x)| \to \infty$: the curve has vertical tangents at $(0, 0)$ and $(6, 0)$. At $(0,0)$ the slope jumps from $-\infty$ to $+\infty$, giving a **cusp**. ∎

> **Figure 12 — y = x^{2/3}(6 − x)^{1/3}.** Window about $[-2, 8]$ by $[-5, 4]$. The curve comes down from the upper left into a sharp cusp at the origin, rises to a rounded peak at $(4, 2^{5/3}) \approx (4, 3.17)$, falls through $(6, 0)$ with a vertical tangent (and a change from capped to cupped), and continues down to the right.

```plot
{ "title": "Figure 12 — y = x^(2/3) (6 − x)^(1/3)", "width": 460, "height": 320,
  "xRange": [-2, 8], "yRange": [-5, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "cbrt(x*x)*cbrt(6 - x)", "color": "#24603a"}],
  "points": [{"x": 0, "y": 0, "label": "cusp (0, 0)"}, {"x": 4, "y": 3.175, "label": "(4, 2^(5/3))"}, {"x": 6, "y": 0, "label": "IP (6, 0)"}] }
```

**Technology warning.** Many calculators and plotting libraries evaluate $x^{1/3}$ as `exp(log(x)/3)`, which fails for negative $x$; they then draw only part of the graph (only $x > 0$, or only $0 < x < 6$). Section 1.4 explains the fix: rewrite with an odd-root function that accepts negatives, e.g.
$$y = (x^2)^{1/3} \cdot \frac{6 - x}{|6 - x|}\,|6 - x|^{1/3},$$
or, in code, use a real cube root (`Math.cbrt`, as the plot above does).

### Example 8 — Using asymptotes as well: f(x) = e^{1/x}

Use the first and second derivatives of $f(x) = e^{1/x}$, together with asymptotes, to sketch its graph.

*Solution.* **Domain and asymptotes.** The domain is $\{x \mid x \ne 0\}$, so look for a vertical asymptote at $0$ by taking one-sided limits. Substitute $t = 1/x$.

As $x \to 0^+$, $t \to \infty$, so
$$\lim_{x \to 0^+} e^{1/x} = \lim_{t \to \infty} e^t = \infty,$$
and $x = 0$ is a vertical asymptote. As $x \to 0^-$, $t \to -\infty$, so
$$\lim_{x \to 0^-} e^{1/x} = \lim_{t \to -\infty} e^t = 0.$$
From the left the curve does *not* blow up; it heads to the origin (which is not on the graph). As $x \to \pm\infty$, $1/x \to 0$, so
$$\lim_{x \to \pm\infty} e^{1/x} = e^0 = 1,$$
and $y = 1$ is a horizontal asymptote in both directions.

**First derivative.** By the Chain Rule,
$$f'(x) = e^{1/x}\cdot\left(-\frac{1}{x^2}\right) = -\frac{e^{1/x}}{x^2}.$$
Both $e^{1/x} > 0$ and $x^2 > 0$ for $x \ne 0$, so $f'(x) < 0$ throughout the domain: $f$ is decreasing on $(-\infty, 0)$ and on $(0, \infty)$. There are no critical numbers, hence no local extrema. (Again: "decreasing on each piece" does not mean decreasing overall — $f(-1) = e^{-1} < f(1) = e$.)

**Second derivative.** Quotient Rule on $-e^{1/x}/x^2$:
$$f''(x) = -\frac{x^2 e^{1/x}(-1/x^2) - e^{1/x}(2x)}{x^4} = \frac{e^{1/x} + 2x\,e^{1/x}}{x^4} = \frac{e^{1/x}(2x + 1)}{x^4}.$$
Since $e^{1/x} > 0$ and $x^4 > 0$, the sign of $f''$ is the sign of $2x + 1$: $f''(x) > 0$ for $x > -\tfrac12$ ($x \ne 0$) and $f''(x) < 0$ for $x < -\tfrac12$. So the curve is concave downward on $(-\infty, -\tfrac12)$ and concave upward on $(-\tfrac12, 0)$ and on $(0, \infty)$. The inflection point is $\left(-\tfrac12, e^{-2}\right) \approx (-0.5, 0.135)$.

**Sketch.** First the skeleton: draw the dashed line $y = 1$ and the pieces of curve near the asymptotes — approaching $1$ from below on the far left (because $1/x < 0$ there), shooting up along the $y$-axis just right of $0$, approaching $1$ from above on the far right, and heading into the origin from the left (an open point, since $f(0)$ is undefined). Then fill in: on the left branch, the curve bends downward until $x = -\tfrac12$ and upward after, sliding into the origin; the right branch is cupped up throughout. Finally confirm with a graphing device. ∎

> **Figure 13 — Building the graph of y = e^{1/x}.** (a) *Preliminary sketch*: dashed asymptote $y = 1$, short arcs showing the behaviour near the asymptotes — rising toward $1$ on the far left, tending to the origin as $x \to 0^-$, shooting upward as $x \to 0^+$, settling down to $1$ on the far right. (b) *Finished sketch*: both branches joined up, with the inflection point $(-\tfrac12, e^{-2})$ marked on the left branch. (c) *Computer confirmation*: the graph in the window $[-3, 3]$ by $[0, 4]$, shown below.

```plot
{ "title": "Figure 13(b, c) — y = e^(1/x)", "width": 460, "height": 320,
  "xRange": [-3, 3], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "exp(1/x)", "domain": [-3, -0.005], "color": "#24603a"},
             {"fn": "exp(1/x)", "domain": [0.7, 3], "color": "#24603a"}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": 0, "style": "open"}, {"x": -0.5, "y": 0.1353, "label": "inflection (−1/2, e^−2)"}],
  "annotations": [{"x": 2.4, "y": 1.2, "text": "y = 1"}] }
```

(The right branch is clipped at the top of the window: $e^{1/x} = 4$ when $x = 1/\ln 4 \approx 0.72$.)

**Takeaway — the sketching checklist this section builds.** For any $f$: (1) domain and asymptotes (limits); (2) $f'$, critical numbers, sign chart $\Rightarrow$ increase/decrease and local extrema; (3) $f''$, sign chart $\Rightarrow$ concavity and inflection points; (4) assemble, then check with technology. Section 4.5 formalizes this into a full curve-sketching guideline.

> **Note (TEC Module 4.3).** Stewart's companion software has an interactive module for practising the reverse direction: reading the shape of $f$ off a picture of $f'$. Exercises 5–8 and 31–32 below train the same skill.

---

*End of Unit 2 of Section 4.3. Unit 3 lists Exercises 1–83.*
