# Section 4.6 — Graphing with Calculus and Calculators

*Covers pp. 315–318 of the book (PDF pp. 343–346). How a machine-drawn graph and the derivatives check each other: a polynomial whose features hide at two scales, a rational function you can finish exactly, and a rational function no single window can show. Examples 1–3.*

---

## A different point of view

In Section 4.5 the graph was the *last* thing you produced: domain, intercepts, symmetry, asymptotes, $f'$, $f''$, and only then a sketch. Section 4.6 turns that around. You **start** with a picture from a graphing calculator or computer, and you use calculus to interrogate it: is anything hidden? Is that wiggle real? Where exactly is the minimum the cursor is pointing at?

> **Note (margin).** If you skipped Section 1.4, go back to it now. It explains the traps of graphing devices (bad viewing rectangles, missed asymptotes, false joins across discontinuities) and how to choose a sensible window.

Two lessons run through the whole section:

1. **No single window shows everything.** Features of a curve can live at wildly different scales: an asymptote at size $10^{10}$, a local maximum of size $10^{-5}$.
2. **The derivatives tell you where to look.** $f'$ locates every horizontal tangent and every change of direction; $f''$ locates every change of concavity. When the graph of $f$ looks smooth and boring, the graph of $f'$ or $f''$ often reveals that it is not.

The same habit is valuable far beyond this chapter. Anyone who fits curves to data, prices options numerically or optimizes a loss function by computer faces the same question: "is what the screen shows the whole story?" Calculus is the audit.

---

### Example 1 — A polynomial with hidden structure near the origin

Graph $f(x) = 2x^6 + 3x^5 + 3x^3 - 2x^2$. Use the graphs of $f'$ and $f''$ to estimate all maximum and minimum points and intervals of concavity.

*Solution.* **First look.** Give a device only an $x$-interval, say $-5 \le x \le 5$, and it chooses the $y$-range from the values it computes. Since $f(5) = 40{,}950$, the result (Figure 1) is a tall, U-shaped curve. That picture is good for one thing: it confirms the **end behavior** is that of $y = 2x^6$ (both ends up, because the leading power is even and the leading coefficient positive). Everything else is crushed flat.

> **Figure 1 — $y = f(x)$ in an automatic window.** $x$ from $-5$ to $5$; the device picks $y$ from about $-1000$ to $41{,}000$. The curve looks like a steep bowl whose bottom is squashed onto the $x$-axis; no detail near the origin is visible.

```plot
{ "title": "Figure 1 — y = 2x⁶ + 3x⁵ + 3x³ − 2x², automatic window", "width": 460, "height": 300,
  "xRange": [-5, 5], "yRange": [-1000, 41000], "xStep": 1, "yStep": 10000,
  "curves": [{"fn": "2*x^6 + 3*x^5 + 3*x^3 - 2*x^2", "label": "y = f(x)"}] }
```

**Second look.** Shrink to the window $[-3, 2]$ by $[-50, 100]$ (Figure 2). Now you see a clear valley: with the cursor, an absolute minimum of about $-15.33$ at $x \approx -1.62$. The function appears to decrease on $(-\infty, -1.62)$ and increase on $(-1.62, \infty)$. There also seems to be a horizontal tangent at the origin, and the bending suggests inflection points at $x = 0$ and somewhere between $-2$ and $-1$.

> **Figure 2 — $y = f(x)$ on $[-3, 2]$ by $[-50, 100]$.** A single valley with lowest point near $(-1.62, -15.33)$; the curve flattens as it passes through the origin and then rises steeply for $x > 0.5$.

```plot
{ "title": "Figure 2 — y = f(x) on [−3, 2] × [−50, 100]", "width": 460, "height": 300,
  "xRange": [-3, 2], "yRange": [-50, 100], "xStep": 1, "yStep": 25,
  "curves": [{"fn": "2*x^6 + 3*x^5 + 3*x^3 - 2*x^2", "label": "y = f(x)"}],
  "points": [{"x": -1.62, "y": -15.33, "label": "(−1.62, −15.33)"}] }
```

**Calculus check.** Differentiate:

$$f'(x) = 12x^5 + 15x^4 + 9x^2 - 4x, \qquad f''(x) = 60x^4 + 60x^3 + 18x - 4.$$

Graph $f'$ (Figure 3). It changes from negative to positive at $x \approx -1.62$, so the First Derivative Test confirms the minimum. But the graph of $f'$ also shows something Figure 2 hid: $f'$ goes from **positive to negative at $x = 0$** and from **negative to positive at $x \approx 0.35$**. So $f$ has a local maximum at $0$ and a local minimum near $0.35$.

> **Figure 3 — $y = f'(x)$ on $[-3, 2]$ by $[-5, 20]$.** The derivative crosses the axis upward near $x = -1.62$, then hugs the axis between about $-1$ and $0.5$, dipping slightly negative between $0$ and $0.35$, then shoots up.

```plot
{ "title": "Figure 3 — y = f′(x)", "width": 460, "height": 300,
  "xRange": [-3, 2], "yRange": [-5, 20], "xStep": 1, "yStep": 5,
  "curves": [{"fn": "12*x^5 + 15*x^4 + 9*x^2 - 4*x", "color": "#b04a2f", "label": "y = f′(x)"}],
  "points": [{"x": -1.62, "y": 0, "label": "−1.62"}, {"x": 0, "y": 0}, {"x": 0.35, "y": 0, "label": "0.35"}] }
```

Zoom in on the origin (Figure 4) and the missing features appear: a local maximum value $f(0) = 0$ and a local minimum value of about $-0.1$ at $x \approx 0.35$.

> **Figure 4 — $y = f(x)$ on $[-1, 1]$ by $[-1, 1]$.** Near the origin the curve rises to a small peak at $(0, 0)$, dips to a shallow trough near $(0.35, -0.1)$, and then climbs.

```plot
{ "title": "Figure 4 — zoom near the origin", "width": 460, "height": 300,
  "xRange": [-1, 1], "yRange": [-1, 1], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "2*x^6 + 3*x^5 + 3*x^3 - 2*x^2", "label": "y = f(x)"}],
  "points": [{"x": 0, "y": 0, "label": "local max (0, 0)"}, {"x": 0.35, "y": -0.097, "label": "local min ≈ (0.35, −0.1)"}] }
```

**Concavity.** Figures 2 and 4 suggest inflection points slightly left of $-1$ and slightly right of $0$, but inflection points are notoriously hard to read off a graph of $f$ itself: concavity changes are subtle to the eye. So graph $f''$ (Figure 5). It changes from positive to negative at $x \approx -1.23$ and from negative to positive at $x \approx 0.19$. To two decimal places:

- concave upward on $(-\infty, -1.23)$ and $(0.19, \infty)$;
- concave downward on $(-1.23, 0.19)$;
- inflection points $(-1.23, -10.18)$ and $(0.19, -0.05)$.

> **Figure 5 — $y = f''(x)$ on $[-3, 2]$ by $[-30, 10]$.** The second derivative is positive on the far left, crosses down through zero near $x = -1.23$, stays negative through a trough, and crosses back up near $x = 0.19$.

```plot
{ "title": "Figure 5 — y = f″(x)", "width": 460, "height": 300,
  "xRange": [-3, 2], "yRange": [-30, 10], "xStep": 1, "yStep": 10,
  "curves": [{"fn": "60*x^4 + 60*x^3 + 18*x - 4", "color": "#2f7d32", "label": "y = f″(x)"}],
  "points": [{"x": -1.23, "y": 0, "label": "−1.23"}, {"x": 0.19, "y": 0, "label": "0.19"}] }
```

**Moral.** No single graph shows every feature of this polynomial, but Figures 2 and 4 *together* give an accurate picture. Notice the logic: you didn't zoom on the origin because the picture looked suspicious; you zoomed because **$f'$ told you there were sign changes there**. That is the interaction the section is about.

---

### Example 2 — A rational function you can settle exactly

Draw the graph of

$$f(x) = \frac{x^2 + 7x + 3}{x^2}$$

in a viewing rectangle containing all its important features. Estimate the maximum and minimum values and the intervals of concavity, then use calculus to find them exactly.

*Solution.* **Automatic scaling fails.** With $-5 \le x \le 5$ and automatic $y$-scaling, the computer samples points very near $x = 0$, where $f$ is enormous (on the order of $3 \times 10^{10}$), and scales the whole picture to that spike. Everything else is flattened to the axis (Figure 6): a disaster.

> **Figure 6 — automatic scaling, $-5 \le x \le 5$.** The $y$-axis runs up to about $3 \times 10^{10}$; the graph is a single spike at $x = 0$ and an apparently flat line elsewhere.

```plot
{ "title": "Figure 6 — automatic window: one spike", "width": 460, "height": 300,
  "xRange": [-5, 5], "yRange": [0, 3e10], "xStep": 1,
  "curves": [{"fn": "(x*x + 7*x + 3)/(x*x)", "domain": [-5, -0.00001]},
             {"fn": "(x*x + 7*x + 3)/(x*x)", "domain": [0.00001, 5]}] }
```

**A standard window.** Many calculators default to $[-10, 10]$ by $[-10, 10]$ (Figure 7), and that is already a big improvement. The $y$-axis looks like a vertical asymptote, and it is, because the numerator tends to $3 > 0$ while the denominator $x^2 \to 0^+$:

$$\lim_{x \to 0} \frac{x^2 + 7x + 3}{x^2} = \infty.$$

Figure 7 also lets you estimate the $x$-intercepts, about $-0.5$ and $-6.5$. Exactly, solve $x^2 + 7x + 3 = 0$ by the quadratic formula:

$$x = \frac{-7 \pm \sqrt{49 - 12}}{2} = \frac{-7 \pm \sqrt{37}}{2} \approx -0.46,\ -6.54.$$

> **Figure 7 — $[-10, 10]$ by $[-10, 10]$.** Two branches on either side of the $y$-axis, both shooting up along it. The left branch crosses the $x$-axis near $-6.5$, dips to a shallow trough near $x \approx -0.9$, crosses again near $-0.5$ and rises to $+\infty$; the right branch comes down from $+\infty$ and levels toward $y = 1$.

```plot
{ "title": "Figure 7 — y = (x² + 7x + 3)/x² on [−10, 10]²", "width": 460, "height": 320,
  "xRange": [-10, 10], "yRange": [-10, 10], "xStep": 2, "yStep": 2,
  "curves": [{"fn": "(x*x + 7*x + 3)/(x*x)", "domain": [-10, -0.05]},
             {"fn": "(x*x + 7*x + 3)/(x*x)", "domain": [0.05, 10]}],
  "points": [{"x": -6.54, "y": 0, "label": "−6.54"}, {"x": -0.46, "y": 0, "label": "−0.46"}] }
```

**Horizontal asymptote.** Widen to $[-20, 20]$ by $[-5, 10]$ (Figure 8). The curve seems to settle on $y = 1$, and dividing by $x^2$ confirms it:

$$\lim_{x \to \pm\infty} \frac{x^2 + 7x + 3}{x^2} = \lim_{x \to \pm\infty}\left(1 + \frac{7}{x} + \frac{3}{x^2}\right) = 1.$$

> **Figure 8 — $[-20, 20]$ by $[-5, 10]$, with the asymptote $y = 1$ dashed.** Both branches approach the dashed line: the left branch from below (it crosses $y = 1$ once, at $x = -3/7$, and the far-left part stays below 1), the right branch from above.

```plot
{ "title": "Figure 8 — horizontal asymptote y = 1", "width": 460, "height": 300,
  "xRange": [-20, 20], "yRange": [-5, 10], "xStep": 5, "yStep": 5,
  "curves": [{"fn": "(x*x + 7*x + 3)/(x*x)", "domain": [-20, -0.05]},
             {"fn": "(x*x + 7*x + 3)/(x*x)", "domain": [0.05, 20]}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 12, "y": 2, "text": "y = 1"}] }
```

**The minimum.** Zoom to $[-3, 0]$ by $[-4, 2]$ (Figure 9). The cursor gives an absolute minimum of about $-3.1$ at $x \approx -0.9$; $f$ appears to decrease on $(-\infty, -0.9)$ and on $(0, \infty)$, and to increase on $(-0.9, 0)$.

> **Figure 9 — $[-3, 0]$ by $[-4, 2]$.** A smooth trough with lowest point near $(-0.86, -3.08)$; to its right the curve climbs steeply toward the asymptote $x = 0$.

```plot
{ "title": "Figure 9 — zoom on the minimum", "width": 460, "height": 300,
  "xRange": [-3, 0], "yRange": [-4, 2], "xStep": 0.5, "yStep": 1,
  "curves": [{"fn": "(x*x + 7*x + 3)/(x*x)", "domain": [-3, -0.05]}],
  "points": [{"x": -0.857, "y": -3.083, "label": "(−6/7, −37/12)"}, {"x": -1.286, "y": -2.630, "label": "IP (−9/7, −71/27)"}] }
```

To get exact values, rewrite $f(x) = 1 + 7x^{-1} + 3x^{-2}$ and differentiate:

$$f'(x) = -\frac{7}{x^2} - \frac{6}{x^3} = -\frac{7x + 6}{x^3}.$$

Sign analysis: the numerator $7x + 6$ changes sign at $-\tfrac67$, the denominator $x^3$ at $0$. So $f'(x) > 0$ when $-\tfrac67 < x < 0$ and $f'(x) < 0$ when $x < -\tfrac67$ or $x > 0$. The exact minimum value is

$$f\!\left(-\tfrac67\right) = 1 + 7\left(-\tfrac76\right) + 3\left(\tfrac{49}{36}\right) = 1 - \tfrac{49}{6} + \tfrac{49}{12} = -\tfrac{37}{12} \approx -3.08.$$

**Concavity.** Figure 9 hints at an inflection point between $-2$ and $-1$. You could estimate it from the graph of $f''$, but here the exact computation is just as easy:

$$f''(x) = \frac{14}{x^3} + \frac{18}{x^4} = \frac{2(7x + 9)}{x^4}.$$

Since $x^4 > 0$ for $x \neq 0$, the sign of $f''$ is the sign of $7x + 9$: $f''(x) > 0$ when $x > -\tfrac97$ (with $x \ne 0$). Hence $f$ is concave upward on $\left(-\tfrac97, 0\right)$ and $(0, \infty)$, concave downward on $\left(-\infty, -\tfrac97\right)$, and the inflection point is

$$\left(-\tfrac97,\ f\!\left(-\tfrac97\right)\right) = \left(-\tfrac97,\ -\tfrac{71}{27}\right).$$

The two-derivative analysis certifies that Figures 7 and 8 together show every major feature of the curve.

**Trap to remember.** Asymptote at $x = 0$ means the function is *not* defined there, so "decreasing on $(-\infty, -0.9)$ and $(0, \infty)$" must be stated as two separate intervals, never merged.

---

### Example 3 — A rational function that needs three windows

Graph the function

$$f(x) = \frac{x^2 (x + 1)^3}{(x - 2)^2 (x - 4)^4}.$$

*Solution.* **Start with the standard window.** Based on Example 2, try $[-10, 10]$ by $[-10, 10]$ (Figure 10). You immediately sense that you'll need to zoom *in* for small details and *out* for the big picture. Before blind zooming, read the formula: it tells you where to look.

> **Figure 10 — $[-10, 10]$ by $[-10, 10]$.** The graph looks almost flat along the $x$-axis except for tall spikes at $x = 2$ and $x = 4$; between them the curve dips into a U that stays above the axis.

```plot
{ "title": "Figure 10 — first look on [−10, 10]²", "width": 460, "height": 300,
  "xRange": [-10, 10], "yRange": [-10, 10], "xStep": 2, "yStep": 2,
  "curves": [{"fn": "x*x*(x+1)^3/((x-2)^2*(x-4)^4)", "domain": [-10, 1.97]},
             {"fn": "x*x*(x+1)^3/((x-2)^2*(x-4)^4)", "domain": [2.03, 3.97]},
             {"fn": "x*x*(x+1)^3/((x-2)^2*(x-4)^4)", "domain": [4.03, 10]}],
  "lines": [{"type": "vertical", "x": 2, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 4, "color": "#888", "dash": "4 4"}] }
```

**Vertical asymptotes.** The factors $(x-2)^2$ and $(x-4)^4$ vanish at $2$ and $4$ while the numerator does not, so $x = 2$ and $x = 4$ are vertical asymptotes. Both factors are raised to *even* powers and the numerator is positive near $2$ and $4$, so

$$\lim_{x \to 2} \frac{x^2 (x + 1)^3}{(x - 2)^2 (x - 4)^4} = \infty \qquad \text{and} \qquad \lim_{x \to 4} \frac{x^2 (x + 1)^3}{(x - 2)^2 (x - 4)^4} = \infty$$

from both sides.

**Horizontal asymptote.** The numerator has degree $5$, the denominator degree $6$. Divide top and bottom by $x^6$, splitting $x^6 = x^3 \cdot x^3$ upstairs and $x^6 = x^2 \cdot x^4$ downstairs:

$$\frac{x^2 (x + 1)^3}{(x - 2)^2 (x - 4)^4}
= \frac{\dfrac{x^2}{x^3} \cdot \dfrac{(x+1)^3}{x^3}}{\dfrac{(x-2)^2}{x^2} \cdot \dfrac{(x-4)^4}{x^4}}
= \frac{\dfrac{1}{x}\left(1 + \dfrac1x\right)^3}{\left(1 - \dfrac2x\right)^2 \left(1 - \dfrac4x\right)^4}.$$

As $x \to \pm\infty$ the top goes to $0 \cdot 1$ and the bottom to $1$, so $f(x) \to 0$: the $x$-axis is a horizontal asymptote.

**Behavior at the $x$-intercepts** (the multiplicity analysis of Example 11 in Section 2.6):

- At $x = 0$ the factor is $x^2$, an even power. It never changes sign, so $f$ **touches** the axis at $0$ without crossing.
- At $x = -1$ the factor is $(x+1)^3$, an odd power. $f$ **crosses** the axis there, and because the power is greater than $1$, the crossing is flat (horizontal tangent), like $y = x^3$ at the origin.

Putting this together without a single derivative, the curve must look roughly like Figure 11. That is a deliberately exaggerated hand sketch, a map of what to search for.

> **Figure 11 — hand sketch from asymptotes and intercepts (not to scale).** Coming in from the far left just below the $x$-axis, the curve dips, then rises to cross the axis with a flat tangent at $x = -1$, bumps up slightly, comes back down to touch the axis at $x = 0$, then climbs to $+\infty$ at the asymptote $x = 2$. Between $2$ and $4$ it descends from $+\infty$ to a bottom and rises back to $+\infty$. Right of $4$ it falls from $+\infty$ toward the $x$-axis from above. The plot below is the *true* graph in a window chosen to resemble the sketch; it cannot show the tiny bump between $-1$ and $0$, which is exactly why Stewart exaggerates it.

```plot
{ "title": "Figure 11 — the shape to look for (true graph, ticks 1 unit)", "width": 460, "height": 300,
  "xRange": [-2, 6], "yRange": [-1, 5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x*x*(x+1)^3/((x-2)^2*(x-4)^4)", "domain": [-2, 1.95]},
             {"fn": "x*x*(x+1)^3/((x-2)^2*(x-4)^4)", "domain": [2.05, 3.95]},
             {"fn": "x*x*(x+1)^3/((x-2)^2*(x-4)^4)", "domain": [4.05, 6]}],
  "lines": [{"type": "vertical", "x": 2, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 4, "color": "#888", "dash": "4 4"}],
  "points": [{"x": -1, "y": 0, "label": "−1 (crosses, flat)"}, {"x": 0, "y": 0, "label": "0 (touches)"}] }
```

**Intelligent zooming.** Knowing what to look for, zoom in (several times) to get Figures 12 and 13, and zoom out to get Figure 14.

> **Figure 12 — $[-100, 1]$ by $[-0.05, 0.05]$.** Far to the left the curve sits just below the $x$-axis, sinks to a broad shallow minimum of about $-0.02$ near $x = -20$, and comes back up to the axis as $x \to -1$.

```plot
{ "title": "Figure 12 — zoom: the absolute minimum near x = −20", "width": 460, "height": 300,
  "xRange": [-100, 1], "yRange": [-0.05, 0.05], "xStep": 20, "yStep": 0.025,
  "curves": [{"fn": "x*x*(x+1)^3/((x-2)^2*(x-4)^4)"}],
  "points": [{"x": -20.1, "y": -0.0171, "label": "min ≈ −0.02 at x ≈ −20"}] }
```

> **Figure 13 — $[-1.5, 0.5]$ by $[-0.0001, 0.0001]$.** Between $-1$ and $0$ a tiny hump appears: the curve leaves $-1$ with a flat tangent, rises to a local maximum of about $0.00002$ near $x = -0.3$, and falls back to touch the axis at $0$.

```plot
{ "title": "Figure 13 — zoom: the hidden hump between −1 and 0", "width": 460, "height": 300,
  "xRange": [-1.5, 0.5], "yRange": [-0.0001, 0.0001], "xStep": 0.5, "yStep": 0.00005,
  "curves": [{"fn": "x*x*(x+1)^3/((x-2)^2*(x-4)^4)"}],
  "points": [{"x": -0.322, "y": 0.0000172, "label": "local max ≈ 0.00002"}] }
```

> **Figure 14 — $[-1, 10]$ by $[-10, 500]$.** The large-scale view: spikes at $x = 2$ and $x = 4$, a valley between them with bottom near $(2.5, 211)$, and a decaying tail to the right of $4$.

```plot
{ "title": "Figure 14 — zoom out: the asymptotes and the valley", "width": 460, "height": 300,
  "xRange": [-1, 10], "yRange": [-10, 500], "xStep": 1, "yStep": 100,
  "curves": [{"fn": "x*x*(x+1)^3/((x-2)^2*(x-4)^4)", "domain": [-1, 1.99]},
             {"fn": "x*x*(x+1)^3/((x-2)^2*(x-4)^4)", "domain": [2.01, 3.99]},
             {"fn": "x*x*(x+1)^3/((x-2)^2*(x-4)^4)", "domain": [4.01, 10]}],
  "lines": [{"type": "vertical", "x": 2, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 4, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 2.47, "y": 210.6, "label": "local min ≈ 211"}] }
```

**Reading off the features.**

- Absolute minimum about $-0.02$, at $x \approx -20$.
- Local maximum about $0.00002$, at $x \approx -0.3$.
- Local minimum about $211$, at $x \approx 2.5$.
- Inflection points: three near $-35$, $-5$ and $-1$, and two more between $-1$ and $0$.

Pinning the inflection points down would need a graph of $f''$, and computing $f''$ of this function by hand is a miserable chore; with a computer algebra system it is easy (Exercise 15).

**Moral.** For this function, *three* windows (Figures 12, 13, 14) are needed to convey all the useful information. The only way to put everything on one picture is a hand drawing like Figure 11: distorted and exaggerated, but faithful to the *shape*. That is a real point about communication: a sketch that is wrong in scale but right in structure often tells a reader more than an accurate plot in which the key feature is a few pixels high. The same holds for charts of financial or scientific data that span many orders of magnitude, which is why log scales and inset panels exist.

---

*End of Unit 1 of Section 4.6. Unit 2 covers the trigonometric Example 4 (FM synthesis) and Example 5, the family $f(x) = 1/(x^2 + 2x + c)$.*
