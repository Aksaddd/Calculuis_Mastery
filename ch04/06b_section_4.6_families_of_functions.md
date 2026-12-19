# Section 4.6 — Periodic Functions and Families of Curves

*Covers pp. 318–320 of the book (PDF pp. 346–348). A trigonometric function whose graph hides near-identical peaks and troughs, then the main new idea: watching a whole family of graphs change as a constant varies. Examples 4–5.*

---

## A function from FM synthesis

> **Note (margin).** Functions of the form
> $$f(x) = \sin(x + \sin cx),$$
> with $c$ a constant, show up in **frequency modulation (FM) synthesis** of sound: one sine wave is modulated by another wave of a different frequency, $\sin cx$. Example 4 studies $c = 2$; Exercise 25 explores $c = 3$.

The physics is worth a sentence. A pure tone is $\sin x$. Feeding a second oscillation $\sin cx$ *inside* the argument makes the instantaneous frequency wobble, which produces a richer timbre. FM radio uses the same idea, and so do the synthesizers in a lot of 1980s pop music. For us the point is that this composite is easy to write down but its graph has structure that is hard to see.

### Example 4 — $f(x) = \sin(x + \sin 2x)$

Graph $f(x) = \sin(x + \sin 2x)$. For $0 \le x \le \pi$, estimate all maximum and minimum values, intervals of increase and decrease, and inflection points, correct to one decimal place.

*Solution.* **Choosing the window is easy here.** Three structural facts settle it before any graphing:

- $f$ is **periodic with period $2\pi$**: replacing $x$ by $x + 2\pi$ adds $2\pi$ to $x$ and leaves $\sin 2x$ unchanged, so the argument grows by $2\pi$.
- $f$ is **odd**: $f(-x) = \sin(-x + \sin(-2x)) = \sin(-(x + \sin 2x)) = -f(x)$.
- $|f(x)| \le 1$ for all $x$, since it is a sine.

Oddness plus period $2\pi$ means $[0, \pi]$ determines everything. Start with the window $[0, \pi]$ by $[-1.1, 1.1]$ (Figure 15).

> **Figure 15 — $y = \sin(x + \sin 2x)$ on $[0, \pi]$ by $[-1.1, 1.1]$.** The curve rises quickly from the origin to a value very near $1$, then runs along almost at height $1$ with three slight peaks and two slight dips, and finally falls back to $0$ at $x = \pi$.

```plot
{ "title": "Figure 15 — y = sin(x + sin 2x) on [0, π]", "width": 460, "height": 300,
  "xRange": [0, 3.1416], "yRange": [-1.1, 1.1], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "sin(x + sin(2*x))", "label": "y = f(x)"}] }
```

There appear to be three local maxima and two local minima in that window. To confirm and locate them, use the Chain Rule:

$$f'(x) = \cos(x + \sin 2x)\cdot \frac{d}{dx}(x + \sin 2x) = \cos(x + \sin 2x)\,(1 + 2\cos 2x).$$

The factored form is informative: $f'(x) = 0$ either when $1 + 2\cos 2x = 0$ (that is, $\cos 2x = -\tfrac12$, so $x = \pi/3$ or $2\pi/3$ in $[0,\pi]$) or when $\cos(x + \sin 2x) = 0$ (the argument equals $\pi/2$, where $f = 1$). Graph $f$ and $f'$ together (Figure 16).

> **Figure 16 — $f$ and $f'$ on $[0, \pi]$ by $[-1.2, 1.2]$.** $f$ (blue) as in Figure 15. $f'$ (red) starts at $3$ (off the top), drops through zero five times in $[0, \pi]$, at about $0.6, 1.0, 1.6, 2.1, 2.5$, and ends at $-3$ (off the bottom).

```plot
{ "title": "Figure 16 — f and f′", "width": 460, "height": 300,
  "xRange": [0, 3.1416], "yRange": [-1.2, 1.2], "xStep": 0.5, "yStep": 0.4,
  "curves": [{"fn": "sin(x + sin(2*x))", "label": "y = f(x)"},
             {"fn": "cos(x + sin(2*x))*(1 + 2*cos(2*x))", "color": "#24603a", "label": "y = f′(x)"}] }
```

Zooming in on each zero of $f'$ and applying the First Derivative Test gives, to one decimal place:

| | |
|---|---|
| Intervals of increase | $(0, 0.6)$, $(1.0, 1.6)$, $(2.1, 2.5)$ |
| Intervals of decrease | $(0.6, 1.0)$, $(1.6, 2.1)$, $(2.5, \pi)$ |
| Local maximum values | $f(0.6) = 1$, $f(1.6) = 1$, $f(2.5) = 1$ |
| Local minimum values | $f(1.0) \approx 0.94$, $f(2.1) \approx 0.94$ |

(The exact local minima are at $x = \pi/3$ and $x = 2\pi/3$, the zeros of $1 + 2\cos 2x$, where $f = \sin(\pi/3 + \sqrt3/2) \approx 0.94$. The maxima are where the argument $x + \sin 2x$ passes through $\pi/2$; each gives exactly $f = 1$.)

The dips are only $6\%$ deep, which is why the eye barely notices them in Figure 15: a textbook case of $f'$ revealing what $f$ hides.

**Second derivative.** Differentiate $f'$ by the Product Rule (each factor in turn):

$$f''(x) = -(1 + 2\cos 2x)^2 \sin(x + \sin 2x) - 4\sin 2x\,\cos(x + \sin 2x).$$

Graph $f$ and $f''$ together (Figure 17) and read off:

| | |
|---|---|
| Concave upward on | $(0.8, 1.3)$, $(1.8, 2.3)$ |
| Concave downward on | $(0, 0.8)$, $(1.3, 1.8)$, $(2.3, \pi)$ |
| Inflection points | $(0, 0)$, $(0.8, 0.97)$, $(1.3, 0.97)$, $(1.8, 0.97)$, $(2.3, 0.97)$ |

> **Figure 17 — $f$ and $f''$ on $[0, \pi]$ by $[-1.2, 1.2]$.** $f$ (blue) as before. $f''$ (green) is large in size and leaves the window often; its zeros in $(0, \pi)$ sit near $0.8, 1.3, 1.8, 2.3$, and it is positive exactly around the two shallow dips of $f$.

```plot
{ "title": "Figure 17 — f and f″", "width": 460, "height": 300,
  "xRange": [0, 3.1416], "yRange": [-1.2, 1.2], "xStep": 0.5, "yStep": 0.4,
  "curves": [{"fn": "sin(x + sin(2*x))", "label": "y = f(x)"},
             {"fn": "-((1 + 2*cos(2*x))^2)*sin(x + sin(2*x)) - 4*sin(2*x)*cos(x + sin(2*x))", "color": "#2f7d32", "label": "y = f″(x)"}] }
```

Having checked that Figure 15 represents $f$ accurately on $[0, \pi]$, oddness and periodicity let you trust the extended graph on $[-2\pi, 2\pi]$ (Figure 18).

> **Figure 18 — $y = \sin(x + \sin 2x)$ on $[-2\pi, 2\pi]$ by $[-1.2, 1.2]$.** Two full periods. Each positive arch is a flat-topped plateau near $y = 1$ with tiny ripples, each negative arch its mirror image near $y = -1$; the curve is symmetric about the origin.

```plot
{ "title": "Figure 18 — two full periods", "width": 520, "height": 280,
  "xRange": [-6.2832, 6.2832], "yRange": [-1.2, 1.2], "xStep": 1.5708, "yStep": 0.4,
  "curves": [{"fn": "sin(x + sin(2*x))"}] }
```

**Technique worth keeping.** For a periodic function, use symmetry and period to reduce the analysis to the smallest possible window, do the careful work there, and *then* extend by symmetry. This is exactly how signal analysts treat waveforms, and it's how you will handle Fourier-type integrals later.

---

## Families of functions

Section 1.4 introduced **families of functions**: functions linked by one formula containing one or more arbitrary constants (parameters). Each value of the constant picks out one member. The question is now: *how does the graph change as the constant changes?* In particular, look for **transitional values** of the parameter, where the basic shape (number of asymptotes, of extrema, of inflection points) suddenly changes.

This is the calculus version of what scientists call sensitivity analysis or bifurcation analysis: a model has a parameter (an interest rate, a growth rate, a dosage), and you want to know which qualitative behaviors are possible and where the switches occur.

### Example 5 — $f(x) = 1/(x^2 + 2x + c)$

How does the graph of $f(x) = \dfrac{1}{x^2 + 2x + c}$ vary as $c$ varies?

*Solution.* **Two very different members.** Compare $c = 2$ (Figure 19) and $c = -2$ (Figure 20).

> **Figure 19 — $c = 2$: $y = 1/(x^2 + 2x + 2)$ on $[-5, 4]$ by $[-2, 2]$.** A single smooth bump, maximum $1$ at $x = -1$, decaying toward the $x$-axis on both sides; no vertical asymptotes.

```plot
{ "title": "Figure 19 — c = 2", "width": 420, "height": 260,
  "xRange": [-5, 4], "yRange": [-2, 2], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1/(x*x + 2*x + 2)", "label": "y = 1/(x² + 2x + 2)"}],
  "points": [{"x": -1, "y": 1, "label": "(−1, 1)"}] }
```

> **Figure 20 — $c = -2$: $y = 1/(x^2 + 2x - 2)$ on $[-5, 4]$ by $[-2, 2]$.** Two vertical asymptotes at $x = -1 \pm \sqrt3 \approx -2.73,\ 0.73$. Outside them the graph is positive and decays to $0$; between them it is a downward-opening arch with top at $(-1, -\tfrac13)$.

```plot
{ "title": "Figure 20 — c = −2", "width": 420, "height": 260,
  "xRange": [-5, 4], "yRange": [-2, 2], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1/(x*x + 2*x - 2)", "domain": [-5, -2.76]},
             {"fn": "1/(x*x + 2*x - 2)", "domain": [-2.70, 0.70]},
             {"fn": "1/(x*x + 2*x - 2)", "domain": [0.76, 4]}],
  "lines": [{"type": "vertical", "x": -2.732, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 0.732, "color": "#888", "dash": "4 4"}],
  "points": [{"x": -1, "y": -0.3333, "label": "(−1, −1/3)"}] }
```

Before drawing more pictures, find what all members **share**.

**Horizontal asymptote (every $c$).**

$$\lim_{x \to \pm\infty} \frac{1}{x^2 + 2x + c} = 0,$$

so the $x$-axis is a horizontal asymptote for every member.

**Vertical asymptotes (depends on $c$).** They occur where $x^2 + 2x + c = 0$, i.e.

$$x = \frac{-2 \pm \sqrt{4 - 4c}}{2} = -1 \pm \sqrt{1 - c}.$$

- $c > 1$: no real roots, **no** vertical asymptote (Figure 19).
- $c = 1$: a double root and a **single** vertical asymptote $x = -1$, since
$$\lim_{x \to -1} \frac{1}{x^2 + 2x + 1} = \lim_{x \to -1} \frac{1}{(x+1)^2} = \infty.$$
- $c < 1$: **two** vertical asymptotes $x = -1 \pm \sqrt{1 - c}$ (Figure 20).

So $c = 1$ is a transitional value. Completing the square shows why: $x^2 + 2x + c = (x+1)^2 + (c - 1)$, a parabola with vertex height $c - 1$. The denominator has zeros exactly when that vertex is at or below the axis.

**First derivative.** With $f = (x^2 + 2x + c)^{-1}$,

$$f'(x) = -\frac{2x + 2}{(x^2 + 2x + c)^2}.$$

The denominator is a square, so the sign of $f'$ is the sign of $-(2x + 2)$: $f'(x) = 0$ at $x = -1$ (when $c \ne 1$), $f'(x) > 0$ for $x < -1$, and $f'(x) < 0$ for $x > -1$.

- For $c \ge 1$: $f$ increases on $(-\infty, -1)$ and decreases on $(-1, \infty)$ (with $x = -1$ itself excluded when $c = 1$).
- For $c > 1$: an **absolute maximum** value $f(-1) = \dfrac{1}{c - 1}$.
- For $c < 1$: $f(-1) = \dfrac{1}{c - 1}$ is a **local maximum** value (negative, the top of the middle arch), and the intervals of increase and decrease are broken at the vertical asymptotes.

**The slide show.** Figure 21 shows five members in the same window $[-5, 4]$ by $[-2, 2]$. As predicted, $c = 1$ is where two vertical asymptotes merge into one and then disappear.

- As $c$ increases from $1$, the maximum point drops, because $\dfrac{1}{c - 1} \to 0$ as $c \to \infty$.
- As $c$ decreases from $1$, the asymptotes move apart, because their distance $2\sqrt{1 - c}$ grows without bound as $c \to -\infty$. The local maximum point again approaches the $x$-axis, because $\dfrac{1}{c-1} \to 0$ as $c \to -\infty$.

> **Figure 21 — The family $f(x) = 1/(x^2 + 2x + c)$ for $c = -1, 0, 1, 2, 3$, each on $[-5, 4]$ by $[-2, 2]$.** $c = -1$: asymptotes at $-1 \pm \sqrt2$, a downward arch between them with top $(-1, -\tfrac12)$. $c = 0$: asymptotes at $-2$ and $0$, arch top $(-1, -1)$. $c = 1$: one asymptote at $x = -1$, both branches positive and rising to $+\infty$ there. $c = 2$: a bump of height $1$. $c = 3$: a lower, wider bump of height $\tfrac12$. (The book's TEC note points to an animation of this figure in Visual 4.6.)

```plot
{ "title": "Figure 21 — c = −1", "width": 230, "height": 190,
  "xRange": [-5, 4], "yRange": [-2, 2], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1/(x*x + 2*x - 1)", "domain": [-5, -2.44]},
             {"fn": "1/(x*x + 2*x - 1)", "domain": [-2.39, 0.39]},
             {"fn": "1/(x*x + 2*x - 1)", "domain": [0.44, 4]}],
  "lines": [{"type": "vertical", "x": -2.414, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 0.414, "color": "#888", "dash": "4 4"}] }
```

```plot
{ "title": "Figure 21 — c = 0", "width": 230, "height": 190,
  "xRange": [-5, 4], "yRange": [-2, 2], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1/(x*x + 2*x)", "domain": [-5, -2.03]},
             {"fn": "1/(x*x + 2*x)", "domain": [-1.97, -0.03]},
             {"fn": "1/(x*x + 2*x)", "domain": [0.03, 4]}],
  "lines": [{"type": "vertical", "x": -2, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 0, "color": "#888", "dash": "4 4"}] }
```

```plot
{ "title": "Figure 21 — c = 1", "width": 230, "height": 190,
  "xRange": [-5, 4], "yRange": [-2, 2], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1/(x*x + 2*x + 1)", "domain": [-5, -1.05]},
             {"fn": "1/(x*x + 2*x + 1)", "domain": [-0.95, 4]}],
  "lines": [{"type": "vertical", "x": -1, "color": "#888", "dash": "4 4"}] }
```

```plot
{ "title": "Figure 21 — c = 2", "width": 230, "height": 190,
  "xRange": [-5, 4], "yRange": [-2, 2], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1/(x*x + 2*x + 2)"}] }
```

```plot
{ "title": "Figure 21 — c = 3", "width": 230, "height": 190,
  "xRange": [-5, 4], "yRange": [-2, 2], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1/(x*x + 2*x + 3)"}] }
```

**Inflection points.** For $c \le 1$ there are clearly none. On each piece of the domain $f$ has a single sign and keeps one concavity: upward on the outer branches, downward on the middle arch. For $c > 1$, differentiate $f'$ by the Quotient Rule and simplify (factor out $2(x^2+2x+c)$):

$$f''(x) = \frac{2(3x^2 + 6x + 4 - c)}{(x^2 + 2x + c)^3}.$$

Here the denominator is positive, so inflection points occur where $3x^2 + 6x + 4 - c = 0$:

$$x = \frac{-6 \pm \sqrt{36 - 12(4 - c)}}{6} = -1 \pm \frac{\sqrt{12(c-1)}}{6} = -1 \pm \frac{\sqrt{3(c - 1)}}{3}.$$

So the two inflection points spread out as $c$ increases. That matches the last two panels of Figure 21, where the $c = 3$ bump is visibly wider than the $c = 2$ bump.

**Summary of the family.**

| $c$ | vertical asymptotes | extreme value at $x = -1$ | inflection points |
|---|---|---|---|
| $c < 1$ | two, at $-1 \pm \sqrt{1-c}$ | local max $1/(c-1) < 0$ | none |
| $c = 1$ | one, at $-1$ | none ($f$ undefined at $-1$) | none |
| $c > 1$ | none | absolute max $1/(c-1) > 0$ | two, at $-1 \pm \sqrt{3(c-1)}/3$ |

**How to attack any family problem** (Exercises 26–38 are all of this type):

1. Find what is common to every member: domain pattern, symmetry, end behavior.
2. Find where asymptotes, critical numbers and inflection points sit, *as formulas in $c$*.
3. Note where those formulas change character (a square root's argument changes sign, a denominator vanishes, a discriminant is zero). Those are the transitional values.
4. Only then graph several members, one on each side of each transitional value, to confirm.

---

*End of Unit 2 of Section 4.6. Unit 3 lists the exercises (1–38).*
