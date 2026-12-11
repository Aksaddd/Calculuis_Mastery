# Section 4.5 — Summary of Curve Sketching

*Covers pp. 307–310 of the book (PDF pp. 335–338). Why calculus still matters when a machine can draw the graph, Stewart's eight-step checklist A–H for sketching $y = f(x)$ by hand, and the first three worked sketches: a rational function, a function with a square root, and $xe^x$. Examples 1–3.*

---

## Why sketch at all?

Section 4.5 is the point where everything from the first four chapters gets used at once. Domain, range and symmetry came from Chapter 1; limits, continuity and asymptotes from Chapter 2; derivatives and tangent lines from Chapters 2 and 3; and from this chapter, extreme values, monotonicity, concavity, inflection points and l'Hospital's Rule. The goal now is to assemble those pieces into one picture that shows *every* important feature of a function.

The natural objection is: why not just ask a calculator? Stewart's answer is that a graphing device is only as good as the window you give it (recall the viewing-rectangle disasters in Section 1.4). Calculus tells you *where to look*, and it gives you the exact coordinates of maxima, minima and inflection points rather than cursor estimates.

His cautionary example is the cubic

$$f(x) = 8x^3 - 21x^2 + 18x + 2.$$

Drawn on a wide window (Figure 1) it looks like a plain stretched copy of $y = x^3$: always rising, no turning points. But

$$f'(x) = 24x^2 - 42x + 18 = 6(4x^2 - 7x + 3) = 6(4x - 3)(x - 1),$$

which vanishes at $x = 0.75$ and $x = 1$. Since $f'$ is positive outside $[0.75, 1]$ and negative inside, there is a local maximum $f(0.75) = 7.0625$ and a local minimum $f(1) = 7$. The dip is only $0.0625$ deep, which is why it vanishes at the scale of Figure 1; zooming in (Figure 2) reveals it.

> **Figure 1 — The cubic on a wide window.** $y = 8x^3 - 21x^2 + 18x + 2$ for $-2 \le x \le 4$, $-10 \le y \le 30$. The curve looks monotonic: it climbs from the bottom left, flattens slightly near $x \approx 0.9$ (around height $7$), and rises steeply to the upper right. No maximum or minimum is visible.

```plot
{ "title": "Figure 1 — y = 8x³ − 21x² + 18x + 2 on [−2, 4] by [−10, 30]", "width": 460, "height": 300, "xRange": [-2, 4], "yRange": [-10, 30], "xStep": 1, "yStep": 10,
  "curves": [{"fn": "8*x*x*x - 21*x*x + 18*x + 2"}] }
```

> **Figure 2 — Zooming in on the hidden wiggle.** The same cubic on $0 \le x \le 2$, $6 \le y \le 8$. Now the curve clearly rises to a local maximum at $(0.75, 7.0625)$, dips to a local minimum at $(1, 7)$, and then rises again.

```plot
{ "title": "Figure 2 — y = 8x³ − 21x² + 18x + 2 on [0, 2] by [6, 8]", "width": 460, "height": 300, "xRange": [0, 2], "yRange": [6, 8], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "8*x*x*x - 21*x*x + 18*x + 2"}],
  "points": [{"x": 0.75, "y": 7.0625, "label": "local max (0.75, 7.0625)"}, {"x": 1, "y": 7, "label": "local min (1, 7)"}] }
```

**Takeaway.** The derivative found features that a plausible-looking picture concealed. That is the real job of this section: make your sketch *complete*, not merely pretty. In applied work (a cost curve, a payoff function, a probability density) the "invisible" local extremum is often exactly the thing that matters.

Section 4.6 will combine calculus with graphing technology. In this section the sketches are done from calculus alone; if you have a graphing device, use it afterwards as a check.

---

## Guidelines for sketching a curve

Stewart's checklist for sketching $y = f(x)$ by hand has eight items. Not every item applies to every function (many curves have no asymptote or no symmetry), but working through the list guarantees you have not missed anything essential.

**A. Domain.** Find the set $D$ of $x$-values for which $f(x)$ is defined. Everything else depends on it: endpoints of $D$ are where you look for vertical asymptotes, and critical numbers or inflection points outside $D$ do not count.

**B. Intercepts.** The $y$-intercept is $f(0)$ (if $0 \in D$). For $x$-intercepts, set $y = 0$ and solve for $x$; skip this if the equation is hopeless.

**C. Symmetry.**

- *(i) Even functions.* If $f(-x) = f(x)$ for every $x$ in $D$ (the equation is unchanged when $x$ is replaced by $-x$), the graph is symmetric about the $y$-axis. You only need to work out the part with $x \ge 0$ and reflect it [Figure 3(a)]. Examples: $y = x^2$, $y = x^4$, $y = |x|$, $y = \cos x$.
- *(ii) Odd functions.* If $f(-x) = -f(x)$ for every $x$ in $D$, the graph is symmetric about the origin. Again sketch $x \ge 0$, then rotate that piece $180^\circ$ about the origin [Figure 3(b)]. Examples: $y = x$, $y = x^3$, $y = x^5$, $y = \sin x$.
- *(iii) Periodic functions.* If $f(x + p) = f(x)$ for every $x$ in $D$, where $p$ is a positive constant, $f$ is *periodic*; the smallest such $p$ is the *period*. For instance $\sin x$ has period $2\pi$ and $\tan x$ has period $\pi$. Sketch one interval of length $p$ and translate copies of it left and right (Figure 4).

Symmetry is pure labor-saving: it halves (or, for periodic functions, reduces to a single period) the region you must analyze. Always test it before computing derivatives.

> **Figure 3 — Symmetry.** (a) *Even function: reflectional symmetry.* A curve symmetric about the $y$-axis; the left half is the mirror image of the right half. (b) *Odd function: rotational symmetry.* A curve through the origin whose left half is the right half turned $180^\circ$ about the origin. The plots use $y = x^4 - 3x^2 + 1$ (even) and $y = x^3 - 3x$ (odd) as representatives.

```plot
{ "title": "Figure 3(a) — even function: reflectional symmetry", "width": 420, "height": 260, "xRange": [-2.3, 2.3], "yRange": [-2, 3], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x*x*x*x - 3*x*x + 1"}] }
```

```plot
{ "title": "Figure 3(b) — odd function: rotational symmetry", "width": 420, "height": 260, "xRange": [-2.3, 2.3], "yRange": [-3, 3], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x*x*x - 3*x"}],
  "points": [{"x": 0, "y": 0, "label": "O"}] }
```

> **Figure 4 — Periodic function: translational symmetry.** A wave that repeats every $p$ units. The axis is marked at $a - p$, $a$, $a + p$, $a + 2p$; the piece of graph over $[a, a + p]$ is copied unchanged onto every neighbouring interval of length $p$. The plot uses $p = 2\pi$ and a representative wave $y = \sin x + \tfrac12 \sin 2x + 1.5$.

```plot
{ "title": "Figure 4 — periodic function with period p = 2π", "width": 520, "height": 240, "xRange": [-7, 13], "yRange": [0, 3.2], "xStep": 3.1416, "yStep": 1,
  "curves": [{"fn": "sin(x) + 0.5*sin(2*x) + 1.5"}],
  "lines": [{"type": "vertical", "x": 0, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 6.2832, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": -6.28, "y": 0.2, "text": "a − p"}, {"x": 0, "y": 0.2, "text": "a"}, {"x": 6.28, "y": 0.2, "text": "a + p"}, {"x": 12.2, "y": 0.2, "text": "a + 2p"}] }
```

**D. Asymptotes.**

- *(i) Horizontal asymptotes* (Section 2.6). If $\lim_{x \to \infty} f(x) = L$ or $\lim_{x \to -\infty} f(x) = L$, where $L$ is a finite number, the line $y = L$ is a horizontal asymptote. If instead the limit is $\infty$ or $-\infty$, there is no asymptote on that side, but knowing the curve shoots up (or down) is still valuable for the sketch.
- *(ii) Vertical asymptotes* (Section 2.2). The line $x = a$ is a vertical asymptote if at least one of the following holds:

> **(1) Vertical asymptote conditions.**
> $$\lim_{x \to a^+} f(x) = \infty \qquad \lim_{x \to a^-} f(x) = \infty \qquad \lim_{x \to a^+} f(x) = -\infty \qquad \lim_{x \to a^-} f(x) = -\infty$$
> Here $a$ is the candidate $x$-value, and $x \to a^+$ ($x \to a^-$) means $x$ approaches $a$ from the right (left).

  For a rational function, cancel common factors first and then set the denominator equal to $0$; the survivors are the vertical asymptotes. (That shortcut does not apply to other kinds of function; for $\ln$, $\tan$, roots and so on you must think about where the function blows up.) For the sketch, it pays to know *which* of the four statements in (1) is true, because that tells you whether each branch heads up or down. And if $f(a)$ is undefined but $a$ is an endpoint of the domain, compute the one-sided limit there whether or not it turns out infinite; it tells you how the curve ends.
- *(iii) Slant asymptotes* are treated at the end of the section (Unit 2).

**E. Intervals of increase or decrease.** Compute $f'(x)$ and use the Increasing/Decreasing Test: $f$ increases where $f'(x) > 0$ and decreases where $f'(x) < 0$.

**F. Local maximum and minimum values.** Find the critical numbers $c$ (where $f'(c) = 0$ or $f'(c)$ does not exist) and apply the First Derivative Test: if $f'$ changes from positive to negative at $c$, $f(c)$ is a local maximum; from negative to positive, a local minimum. The First Derivative Test is usually the better tool here because you already have the sign chart from E. Still, if $f'(c) = 0$ and $f''(c) \neq 0$, the Second Derivative Test works: $f''(c) > 0$ gives a local minimum, $f''(c) < 0$ a local maximum.

**G. Concavity and points of inflection.** Compute $f''(x)$ and use the Concavity Test: concave upward where $f''(x) > 0$, concave downward where $f''(x) < 0$. Inflection points are where the concavity actually changes (and where the function is defined and continuous).

**H. Sketch the curve.** Draw the asymptotes as dashed lines. Plot the intercepts, the maximum and minimum points and the inflection points. Then join them with a curve that rises and falls as E says, bends as G says, and hugs the asymptotes. Where you want more accuracy near a point, compute $f'$ there: the tangent's slope shows the direction in which the curve leaves the point.

**How to use the list efficiently.** Steps A–D are cheap and give you the *skeleton* (where the curve lives, where it crosses axes, what it does at the edges). Steps E–G give the *shape* in between. Doing A–D first often lets you predict E–G, which is a useful error check: if D says the curve approaches $y = 2$ from above as $x \to \infty$, then E had better say it is decreasing there.

---

### Example 1 — A rational function with three asymptotes

Use the guidelines to sketch the curve $y = \dfrac{2x^2}{x^2 - 1}$.

*Solution.*

**A.** The denominator vanishes at $x = \pm 1$, so the domain is
$$\{x \mid x^2 - 1 \neq 0\} = \{x \mid x \neq \pm 1\} = (-\infty, -1) \cup (-1, 1) \cup (1, \infty).$$

**B.** $f(0) = 0$, and $y = 0$ only when $x = 0$: both intercepts are $0$.

**C.** Replacing $x$ by $-x$ changes nothing, since only $x^2$ appears. So $f(-x) = f(x)$: $f$ is even and the curve is symmetric about the $y$-axis.

**D.** Divide numerator and denominator by $x^2$:
$$\lim_{x \to \pm\infty} \frac{2x^2}{x^2 - 1} = \lim_{x \to \pm\infty} \frac{2}{1 - 1/x^2} = 2,$$
so $y = 2$ is a horizontal asymptote. The denominator is $0$ at $x = \pm 1$ (and the numerator is not), so compute the one-sided limits. Near $x = 1$ the numerator is close to $2 > 0$, while $x^2 - 1$ is a small positive number for $x > 1$ and a small negative number for $x < 1$:
$$\lim_{x \to 1^+} \frac{2x^2}{x^2 - 1} = \infty \qquad \lim_{x \to 1^-} \frac{2x^2}{x^2 - 1} = -\infty$$
$$\lim_{x \to -1^+} \frac{2x^2}{x^2 - 1} = -\infty \qquad \lim_{x \to -1^-} \frac{2x^2}{x^2 - 1} = \infty$$
(the last two follow from the first two by evenness). Therefore $x = 1$ and $x = -1$ are vertical asymptotes. With just this limit information you can already draw the pieces of the curve near the asymptotes: the preliminary sketch of Figure 5.

> **Figure 5 — Preliminary sketch.** Dashed asymptotes $y = 2$, $x = -1$, $x = 1$. Only the bits of the curve near the asymptotes are drawn: for $|x| > 1$ near the vertical asymptotes the curve shoots up to $+\infty$; for $|x| < 1$ next to them it plunges to $-\infty$; and far out on both sides it hugs $y = 2$ from above. (Stewart's margin note: approaching $y = 2$ from above is confirmed later by the intervals of increase and decrease.)

```plot
{ "title": "Figure 5 — preliminary sketch of y = 2x²/(x² − 1)", "width": 460, "height": 320, "xRange": [-4, 4], "yRange": [-6, 8], "xStep": 1, "yStep": 2,
  "curves": [
    {"fn": "2*x*x/(x*x - 1)", "domain": [-4, -3]},
    {"fn": "2*x*x/(x*x - 1)", "domain": [-1.35, -1.1]},
    {"fn": "2*x*x/(x*x - 1)", "domain": [-0.93, -0.8]},
    {"fn": "2*x*x/(x*x - 1)", "domain": [0.8, 0.93]},
    {"fn": "2*x*x/(x*x - 1)", "domain": [1.1, 1.35]},
    {"fn": "2*x*x/(x*x - 1)", "domain": [3, 4]}],
  "lines": [{"type": "horizontal", "y": 2, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": -1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 3.3, "y": 2.6, "text": "y = 2"}, {"x": -1.6, "y": -5.3, "text": "x = −1"}, {"x": 1.15, "y": -5.3, "text": "x = 1"}] }
```

**E.** By the Quotient Rule,
$$f'(x) = \frac{(x^2 - 1)(4x) - 2x^2 \cdot 2x}{(x^2 - 1)^2} = \frac{4x^3 - 4x - 4x^3}{(x^2 - 1)^2} = \frac{-4x}{(x^2 - 1)^2}.$$
The denominator is positive wherever $f$ is defined, so the sign of $f'$ is the sign of $-4x$: $f'(x) > 0$ for $x < 0$ ($x \neq -1$) and $f'(x) < 0$ for $x > 0$ ($x \neq 1$). Hence $f$ is increasing on $(-\infty, -1)$ and $(-1, 0)$, and decreasing on $(0, 1)$ and $(1, \infty)$.

*Watch the wording:* do **not** say "increasing on $(-\infty, 0)$". The point $x = -1$ is not in the domain, and the function jumps from $+\infty$ to $-\infty$ across it; list the intervals separately.

**F.** The only critical number is $x = 0$ ($x = \pm 1$ make $f'$ undefined but are not in the domain, so they are not critical numbers). $f'$ changes from positive to negative at $0$, so $f(0) = 0$ is a local maximum by the First Derivative Test.

**G.** Differentiate $f'(x) = -4x(x^2-1)^{-2}$ again (Quotient Rule, numerator $-4x$, denominator $(x^2 - 1)^2$):
$$f''(x) = \frac{(x^2 - 1)^2(-4) + 4x \cdot 2(x^2 - 1)(2x)}{(x^2 - 1)^4} = \frac{(x^2-1)\left[-4(x^2 - 1) + 16x^2\right]}{(x^2-1)^4} = \frac{12x^2 + 4}{(x^2 - 1)^3}.$$
The numerator $12x^2 + 4$ is positive for every $x$, so the sign of $f''$ is the sign of $(x^2 - 1)^3$, i.e. of $x^2 - 1$:
$$f''(x) > 0 \iff x^2 - 1 > 0 \iff |x| > 1, \qquad f''(x) < 0 \iff |x| < 1.$$
So the curve is concave upward on $(-\infty, -1)$ and $(1, \infty)$ and concave downward on $(-1, 1)$. Concavity does change at $x = \pm 1$, but those numbers are not in the domain, so there is **no** inflection point.

**H.** Combining E–G with the preliminary sketch gives Figure 6.

> **Figure 6 — Finished sketch of $y = \dfrac{2x^2}{x^2 - 1}$.** Three branches. The middle branch, on $(-1, 1)$, is an upside-down cup with its peak at the origin (local maximum $(0, 0)$), plunging to $-\infty$ at both vertical asymptotes. The outer branches are concave up: each comes down from $+\infty$ next to its vertical asymptote and flattens toward $y = 2$ from above as $|x|$ grows. Dashed asymptotes $x = \pm 1$, $y = 2$.

```plot
{ "title": "Figure 6 — y = 2x²/(x² − 1)", "width": 460, "height": 320, "xRange": [-4, 4], "yRange": [-6, 8], "xStep": 1, "yStep": 2,
  "curves": [
    {"fn": "2*x*x/(x*x - 1)", "domain": [-4, -1.08]},
    {"fn": "2*x*x/(x*x - 1)", "domain": [-0.93, 0.93]},
    {"fn": "2*x*x/(x*x - 1)", "domain": [1.08, 4]}],
  "lines": [{"type": "horizontal", "y": 2, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": -1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": 0, "label": "(0, 0) local max"}] }
```

**Commentary.** Notice how much of the picture came from the cheap steps. The asymptote analysis in D essentially forced the shape of the outer branches; E–G confirmed it and nailed down the single extremum. Also notice the classic trap in G: a sign change of $f''$ across a vertical asymptote is *not* an inflection point.

---

### Example 2 — A square root in the denominator

Sketch the graph of $f(x) = \dfrac{x^2}{\sqrt{x + 1}}$.

*Solution.*

**A.** We need $x + 1 > 0$ (strictly, since the root is in a denominator):
$$D = \{x \mid x + 1 > 0\} = \{x \mid x > -1\} = (-1, \infty).$$

**B.** $f(0) = 0$ and $f(x) = 0$ only at $x = 0$: both intercepts are $0$.

**C.** No symmetry: the domain itself is not symmetric about $0$, and $f$ has no period.

**D.** As $x \to \infty$ the numerator grows like $x^2$ and the denominator only like $\sqrt{x}$, so
$$\lim_{x \to \infty} \frac{x^2}{\sqrt{x + 1}} = \infty$$
and there is no horizontal asymptote. At the left end of the domain, $\sqrt{x + 1} \to 0^+$ as $x \to -1^+$ while the numerator tends to $1$, and $f$ is always positive there, so
$$\lim_{x \to -1^+} \frac{x^2}{\sqrt{x + 1}} = \infty,$$
and $x = -1$ is a vertical asymptote. (This is guideline D(ii)'s advice in action: $-1$ is an endpoint of the domain, so compute the one-sided limit there.)

**E.** Quotient Rule, with $\dfrac{d}{dx}\sqrt{x+1} = \dfrac{1}{2\sqrt{x+1}}$:
$$f'(x) = \frac{2x\sqrt{x+1} - x^2 \cdot \dfrac{1}{2\sqrt{x+1}}}{x + 1}.$$
Multiply numerator and denominator by $2\sqrt{x+1}$:
$$f'(x) = \frac{4x(x + 1) - x^2}{2(x + 1)^{3/2}} = \frac{3x^2 + 4x}{2(x + 1)^{3/2}} = \frac{x(3x + 4)}{2(x + 1)^{3/2}}.$$
$f'(x) = 0$ when $x = 0$ or $x = -\tfrac43$; but $-\tfrac43$ is not in the domain, so the only critical number is $0$. On the domain, $3x + 4 > 0$ and the denominator is positive, so $f'$ has the sign of $x$: $f'(x) < 0$ for $-1 < x < 0$ and $f'(x) > 0$ for $x > 0$. Thus $f$ is decreasing on $(-1, 0)$ and increasing on $(0, \infty)$.

**F.** $f'(0) = 0$ and $f'$ changes from negative to positive at $0$, so $f(0) = 0$ is a local minimum by the First Derivative Test. Since $f \ge 0$ everywhere, it is in fact the absolute minimum.

**G.** Differentiate $f'(x) = \dfrac{3x^2 + 4x}{2(x+1)^{3/2}}$:
$$f''(x) = \frac{2(x + 1)^{3/2}(6x + 4) - (3x^2 + 4x)\cdot 3(x + 1)^{1/2}}{4(x + 1)^3}.$$
Factor $(x + 1)^{1/2}$ out of the numerator:
$$f''(x) = \frac{(x+1)^{1/2}\left[2(x+1)(6x+4) - 3(3x^2 + 4x)\right]}{4(x+1)^3} = \frac{12x^2 + 20x + 8 - 9x^2 - 12x}{4(x+1)^{5/2}} = \frac{3x^2 + 8x + 8}{4(x + 1)^{5/2}}.$$
The denominator is positive on the domain. The numerator $3x^2 + 8x + 8$ is a quadratic $ax^2 + bx + c$ with $a = 3$, $b = 8$, $c = 8$; its discriminant is $b^2 - 4ac = 64 - 96 = -32 < 0$, so it has no real roots, and since the leading coefficient $a = 3$ is positive it is positive for all $x$. Hence $f''(x) > 0$ on the whole domain: $f$ is concave upward on $(-1, \infty)$ and has no inflection point.

**H.** The curve is sketched in Figure 7.

> **Figure 7 — $y = \dfrac{x^2}{\sqrt{x + 1}}$.** A single concave-up branch living to the right of the dashed vertical asymptote $x = -1$. It comes down from $+\infty$ just right of $x = -1$, touches the origin (absolute minimum $(0, 0)$), and climbs without bound as $x \to \infty$.

```plot
{ "title": "Figure 7 — y = x²/√(x + 1)", "width": 460, "height": 300, "xRange": [-1.5, 3], "yRange": [0, 5], "xStep": 0.5, "yStep": 1,
  "curves": [{"fn": "x*x/sqrt(x + 1)", "domain": [-0.985, 3]}],
  "lines": [{"type": "vertical", "x": -1, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": 0, "label": "(0, 0)"}],
  "annotations": [{"x": -1.45, "y": 4.6, "text": "x = −1"}] }
```

**Commentary.** Two habits worth copying. First, solving $f'(x) = 0$ produced a "critical number" outside the domain, which must be thrown away; always check candidates against step A. Second, the discriminant test is the quickest way to show a quadratic never changes sign. The same trick reappears constantly in optimization and in completing the square for integrals (Chapter 7).

---

### Example 3 — $xe^x$: l'Hospital's Rule inside a sketch

Sketch the graph of $f(x) = xe^x$.

*Solution.*

**A.** The domain is $\mathbb{R}$.

**B.** $f(0) = 0$, and $xe^x = 0$ only when $x = 0$ (because $e^x > 0$): both intercepts are $0$.

**C.** No symmetry.

**D.** As $x \to \infty$, both $x$ and $e^x$ grow without bound, so $\lim_{x \to \infty} xe^x = \infty$. As $x \to -\infty$, $x \to -\infty$ but $e^x \to 0$: an indeterminate product of type $\infty \cdot 0$. Rewrite it as a quotient and apply l'Hospital's Rule (type $\tfrac{-\infty}{\infty}$):
$$\lim_{x \to -\infty} xe^x = \lim_{x \to -\infty} \frac{x}{e^{-x}} = \lim_{x \to -\infty} \frac{1}{-e^{-x}} = \lim_{x \to -\infty} \left(-e^{x}\right) = 0.$$
So the $x$-axis ($y = 0$) is a horizontal asymptote on the left.

**E.** By the Product Rule,
$$f'(x) = xe^x + e^x = (x + 1)e^x.$$
Since $e^x > 0$ always, $f'$ has the sign of $x + 1$: $f'(x) > 0$ when $x > -1$ and $f'(x) < 0$ when $x < -1$. So $f$ is increasing on $(-1, \infty)$ and decreasing on $(-\infty, -1)$.

**F.** $f'(-1) = 0$ and $f'$ changes from negative to positive there, so $f(-1) = -e^{-1} = -1/e \approx -0.37$ is a local minimum, and in fact the absolute minimum.

**G.** Differentiate again:
$$f''(x) = (x + 1)e^x + e^x = (x + 2)e^x.$$
$f''(x) > 0$ for $x > -2$ and $f''(x) < 0$ for $x < -2$: concave upward on $(-2, \infty)$, concave downward on $(-\infty, -2)$. The inflection point is $(-2, -2e^{-2}) \approx (-2, -0.27)$.

**H.** Figure 8.

> **Figure 8 — $y = xe^x$.** Far to the left the curve lies just below the $x$-axis, approaching it as $x \to -\infty$. It is concave down until the inflection point $(-2, -2e^{-2})$, then concave up, dips to its minimum $(-1, -1/e)$, rises through the origin, and shoots up steeply for $x > 0$ (it passes height $1$ near $x \approx 0.57$).

```plot
{ "title": "Figure 8 — y = xeˣ", "width": 460, "height": 300, "xRange": [-6, 1.2], "yRange": [-0.6, 2], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "x*exp(x)"}],
  "points": [{"x": -1, "y": -0.3679, "label": "(−1, −1/e)"}, {"x": -2, "y": -0.2707, "style": "open", "label": "inflection (−2, −2/e²)"}] }
```

**Commentary.** The pattern "$e^x$ times a polynomial" is everywhere (gamma and exponential distributions in probability, damped responses in physics), and the structure you just saw is typical: each derivative is $e^x$ times a polynomial of the same degree, so every sign question reduces to a polynomial sign chart. The asymptote on the left is the "exponentials beat powers" principle from Section 4.4.

---

*End of Unit 1 of Section 4.5. Unit 2 covers Examples 4–6: a periodic function, a logarithmic function with two vertical asymptotes, and slant asymptotes.*
