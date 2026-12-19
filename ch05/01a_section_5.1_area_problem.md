# Section 5.1 — Areas and Distances: The Area Problem

*Covers pp. 354–358 of the book (PDF pp. 382–386): the Chapter 5 opener and the first half of Section 5.1. This unit poses the area problem, estimates the area under $y = x^2$ with rectangles, and proves that the estimates converge to $\tfrac13$. Examples 1–2, Figures 1–9.*

---

## Chapter 5 — Integrals: the opener

Chapter 2 built the derivative out of two concrete questions: the slope of a tangent line and the instantaneous velocity of a moving object. Chapter 5 does the mirror-image thing for integral calculus. Two new concrete questions — **the area under a curve** and **the distance travelled by an object whose velocity changes** — both lead to one and the same kind of limit, and that limit is the **definite integral**.

The chapter's one-line motto is worth memorising, because it is the whole idea of integration:

> **The idea of the chapter.** To compute an area, approximate the region by rectangles, let the number of rectangles grow without bound, and take the limit of the sums of the rectangle areas. That limit *is* the area.

> **Figure (chapter opener) — Rectangles filling a region.** The opener image shows a region under a curve covered by many thin vertical rectangles, the picture that the motto above describes.

```plot
{ "title": "Chapter 5 opener — many thin rectangles under a curve", "width": 460, "height": 280,
  "xRange": [0, 4], "yRange": [0, 3], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1 + 0.6*sin(1.3*x) + 0.25*x", "color": "#24603a"}],
  "riemann": [{"fn": "1 + 0.6*sin(1.3*x) + 0.25*x", "domain": [0.3, 3.7], "n": 24, "rule": "mid"}] }
```

Stewart previews the payoff: in Chapters 6 and 8 the integral will compute volumes, lengths of curves, population predictions, cardiac output, forces on a dam, work, consumer surplus and even baseball trajectories. And the **Fundamental Theorem of Calculus** (Section 5.3) will connect integrals to derivatives, turning many hard limit computations into one-line antiderivative calculations.

*Why you care beyond the course:* every "accumulate a rate over time" quantity — total return from an instantaneous rate, expected value as an area under a density, total cost from marginal cost — is an integral. This section is where the machine is built.

---

## Section 5.1 — Areas and Distances

The section's claim is simple: when you try to find either the **area under a curve** or the **distance travelled by a car**, you end up computing the *same special type of limit*. Stewart's margin note suggests rereading *A Preview of Calculus* (p. 2) now, since it places areas, tangents and limits side by side.

## The Area Problem

**The problem.** Find the area of the region $S$ lying under the curve $y = f(x)$ from $a$ to $b$. Concretely, $S$ is bounded by the graph of a continuous function $f$ with $f(x) \ge 0$, the vertical lines $x = a$ and $x = b$, and the $x$-axis:

$$S = \{(x, y) \mid a \le x \le b,\ 0 \le y \le f(x)\}$$

Here $x$ and $y$ are the coordinates of a point in the plane, $a$ and $b$ are the left and right edges of the region, and $f(x)$ is the height of the curve above the point $x$.

> **Figure 1 — The region $S$ under $y = f(x)$.** A positive continuous curve $y = f(x)$ over an interval $[a, b]$ on the $x$-axis; the region $S$ between the curve and the axis, bounded on the sides by the vertical lines $x = a$ and $x = b$, is shaded.

```plot
{ "title": "Figure 1 — S = {(x, y) | a ≤ x ≤ b, 0 ≤ y ≤ f(x)}", "width": 460, "height": 300,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "color": "#24603a", "label": "y = f(x)"}],
  "fills": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "domain": [1, 5]}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"},
            {"type": "vertical", "x": 5, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 0.6, "y": 3.6, "text": "x = a"}, {"x": 5.4, "y": 3.6, "text": "x = b"},
                  {"x": 3, "y": 1, "text": "S"}, {"x": 1, "y": -0.25, "text": "a"}, {"x": 5, "y": -0.25, "text": "b"}] }
```

### What does "area" even mean?

For regions with straight sides, area is easy to define:

- a **rectangle** of length $l$ and width $w$ has area $A = lw$;
- a **triangle** with base $b$ and height $h$ has area $A = \tfrac12 bh$;
- a **polygon** is cut into triangles and the triangle areas are added, $A = A_1 + A_2 + A_3 + A_4$.

> **Figure 2 — Areas of straight-sided regions.** Left: a rectangle with sides $l$ and $w$, $A = lw$. Middle: a triangle with base $b$ and height $h$, $A = \tfrac12 bh$. Right: a polygon divided into four triangles of areas $A_1, A_2, A_3, A_4$, so $A = A_1 + A_2 + A_3 + A_4$.

```plot
{ "title": "Figure 2 — A = lw,  A = ½bh,  A = A₁ + A₂ + A₃ + A₄", "width": 520, "height": 220,
  "xRange": [0, 13], "yRange": [0, 4.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0.5,0.5],[3.5,0.5],[3.5,2.5],[0.5,2.5]], "color": "#5b8fd1"},
            {"polygon": [[4.5,0.5],[8,0.5],[6,3.5]], "color": "#5b8fd1"},
            {"polygon": [[10.5,2.2],[9,0.5],[11.5,0.5]], "color": "#5b8fd1", "opacity": 0.35},
            {"polygon": [[10.5,2.2],[11.5,0.5],[12.7,2]], "color": "#5b8fd1", "opacity": 0.2},
            {"polygon": [[10.5,2.2],[12.7,2],[11.8,4]], "color": "#5b8fd1", "opacity": 0.35},
            {"polygon": [[10.5,2.2],[11.8,4],[9.3,3.6]], "color": "#5b8fd1", "opacity": 0.2}],
  "lines": [{"type": "vertical", "x": 6, "color": "#888", "dash": "3 3"}],
  "annotations": [{"x": 2, "y": 0.2, "text": "l"}, {"x": 3.8, "y": 1.5, "text": "w"},
                  {"x": 6.3, "y": 0.2, "text": "b"}, {"x": 6.3, "y": 1.9, "text": "h"},
                  {"x": 10.4, "y": 1, "text": "A₁"}, {"x": 11.7, "y": 1.5, "text": "A₂"},
                  {"x": 11.6, "y": 2.8, "text": "A₃"}, {"x": 10.4, "y": 3.2, "text": "A₄"}] }
```

Curved boundaries are the real difficulty. Everyone has an intuitive sense of the area of a blob, but the area problem asks us to turn that intuition into an **exact definition**. The strategy copies the tangent problem: there, we approximated the tangent slope by secant slopes and took a limit; here, we **approximate the region by rectangles** and take the limit as the number of rectangles grows.

### Example 1 — Estimating the area under a parabola with rectangles

Use rectangles to estimate the area under the parabola $y = x^2$ from $0$ to $1$ (the parabolic region $S$ of Figure 3).

> **Figure 3 — The parabolic region $S$.** The curve $y = x^2$ from $(0, 0)$ to $(1, 1)$; the region $S$ between the curve and the $x$-axis for $0 \le x \le 1$ is shaded.

```plot
{ "title": "Figure 3 — region under y = x² from 0 to 1", "width": 360, "height": 300,
  "xRange": [0, 1.2], "yRange": [0, 1.2], "xStep": 0.25, "yStep": 0.25,
  "curves": [{"fn": "x*x", "domain": [0, 1.15], "color": "#24603a", "label": "y = x²"}],
  "fills": [{"fn": "x*x", "domain": [0, 1]}],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}],
  "annotations": [{"x": 0.72, "y": 0.18, "text": "S"}] }
```

*Solution.* **A first, crude bracket.** $S$ sits inside the unit square, so $0 < A < 1$. True, but useless — we can do much better.

**Four strips, right endpoints.** Draw the vertical lines $x = \tfrac14,\ \tfrac12,\ \tfrac34$, cutting $S$ into four strips $S_1, S_2, S_3, S_4$ (Figure 4(a)). Replace each strip by a rectangle with the same base whose height is the function value at the strip's **right edge** (Figure 4(b)). The subintervals are $[0,\tfrac14], [\tfrac14,\tfrac12], [\tfrac12,\tfrac34], [\tfrac34,1]$, each of width $\tfrac14$, and the heights are $f(x) = x^2$ evaluated at $\tfrac14, \tfrac12, \tfrac34, 1$.

> **Figure 4 — Four strips and four upper rectangles.** (a) The region under $y = x^2$ on $[0,1]$ divided by vertical lines at $x = \tfrac14, \tfrac12, \tfrac34$ into strips $S_1, \dots, S_4$. (b) Each strip replaced by a rectangle whose height is $f$ at the right endpoint; every rectangle pokes above the curve.

```plot
{ "title": "Figure 4(a) — four strips S₁, …, S₄", "width": 360, "height": 300,
  "xRange": [0, 1.1], "yRange": [0, 1.1], "xStep": 0.25, "yStep": 0.25,
  "curves": [{"fn": "x*x", "domain": [0, 1.05], "color": "#24603a", "label": "y = x²"}],
  "fills": [{"fn": "x*x", "domain": [0, 1]}],
  "lines": [{"type": "vertical", "x": 0.25, "color": "#555"}, {"type": "vertical", "x": 0.5, "color": "#555"},
            {"type": "vertical", "x": 0.75, "color": "#555"}],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}],
  "annotations": [{"x": 0.14, "y": 0.06, "text": "S₁"}, {"x": 0.39, "y": 0.06, "text": "S₂"},
                  {"x": 0.64, "y": 0.1, "text": "S₃"}, {"x": 0.89, "y": 0.15, "text": "S₄"}] }
```

```plot
{ "title": "Figure 4(b) — right-endpoint rectangles, R₄ = 15/32", "width": 360, "height": 300,
  "xRange": [0, 1.1], "yRange": [0, 1.1], "xStep": 0.25, "yStep": 0.25,
  "curves": [{"fn": "x*x", "domain": [0, 1.05], "color": "#24603a", "label": "y = x²"}],
  "riemann": [{"fn": "x*x", "domain": [0, 1], "n": 4, "rule": "right"}],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}] }
```

Call the total rectangle area $R_4$ ($R$ for "right", $4$ for the number of rectangles):

$$R_4 = \tfrac14\left(\tfrac14\right)^2 + \tfrac14\left(\tfrac12\right)^2 + \tfrac14\left(\tfrac34\right)^2 + \tfrac14\,(1)^2 = \tfrac14\cdot\frac{1 + 4 + 9 + 16}{16} = \frac{30}{64} = \frac{15}{32} = 0.46875$$

Because $x^2$ is **increasing** on $[0, 1]$, the right edge is the highest point of each strip, so every rectangle contains its strip. Hence

$$A < 0.46875$$

**Four strips, left endpoints.** Now use the heights at the **left** endpoints (Figure 5). The first rectangle has height $f(0) = 0$ and collapses to nothing.

> **Figure 5 — Four lower rectangles.** Rectangles on $[0,\tfrac14], \dots, [\tfrac34, 1]$ with heights $f$ at the left endpoints; all of them lie under the curve $y = x^2$, and the leftmost has height $0$.

```plot
{ "title": "Figure 5 — left-endpoint rectangles, L₄ = 7/32", "width": 360, "height": 300,
  "xRange": [0, 1.1], "yRange": [0, 1.1], "xStep": 0.25, "yStep": 0.25,
  "curves": [{"fn": "x*x", "domain": [0, 1.05], "color": "#24603a", "label": "y = x²"}],
  "riemann": [{"fn": "x*x", "domain": [0, 1], "n": 4, "rule": "left"}],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}] }
```

$$L_4 = \tfrac14\,(0)^2 + \tfrac14\left(\tfrac14\right)^2 + \tfrac14\left(\tfrac12\right)^2 + \tfrac14\left(\tfrac34\right)^2 = \tfrac14\cdot\frac{0 + 1 + 4 + 9}{16} = \frac{14}{64} = \frac{7}{32} = 0.21875$$

These rectangles fit *inside* the strips, so $A > L_4$, and we have a two-sided bracket:

$$0.21875 < A < 0.46875$$

**Eight strips.** Halving the width (Figure 6) tightens the bracket. With $\Delta x = \tfrac18$,

$$L_8 = \frac18\sum_{i=0}^{7}\left(\frac{i}{8}\right)^2 = \frac{0+1+4+9+16+25+36+49}{512} = \frac{140}{512} = 0.2734375,$$

$$R_8 = \frac18\sum_{i=1}^{8}\left(\frac{i}{8}\right)^2 = \frac{140 + 64}{512} = \frac{204}{512} = 0.3984375,$$

so

$$0.2734375 < A < 0.3984375$$

> **Figure 6 — Approximating $S$ with eight rectangles.** (a) Eight rectangles of width $\tfrac18$ using left endpoints, all under $y = x^2$. (b) Eight rectangles using right endpoints, all reaching above the curve.

```plot
{ "title": "Figure 6(a) — eight rectangles, left endpoints", "width": 360, "height": 300,
  "xRange": [0, 1.1], "yRange": [0, 1.1], "xStep": 0.125, "yStep": 0.25,
  "curves": [{"fn": "x*x", "domain": [0, 1.05], "color": "#24603a", "label": "y = x²"}],
  "riemann": [{"fn": "x*x", "domain": [0, 1], "n": 8, "rule": "left"}],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}] }
```

```plot
{ "title": "Figure 6(b) — eight rectangles, right endpoints", "width": 360, "height": 300,
  "xRange": [0, 1.1], "yRange": [0, 1.1], "xStep": 0.125, "yStep": 0.25,
  "curves": [{"fn": "x*x", "domain": [0, 1.05], "color": "#24603a", "label": "y = x²"}],
  "riemann": [{"fn": "x*x", "domain": [0, 1], "n": 8, "rule": "right"}],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}] }
```

**Many strips, by computer.** Repeating the computation with $n$ rectangles of width $1/n$ gives the following.

**Table — Left and right sums for $y = x^2$ on $[0, 1]$**

| $n$ | $L_n$ | $R_n$ |
|---|---|---|
| 10 | 0.2850000 | 0.3850000 |
| 20 | 0.3087500 | 0.3587500 |
| 30 | 0.3168519 | 0.3501852 |
| 50 | 0.3234000 | 0.3434000 |
| 100 | 0.3283500 | 0.3383500 |
| 1000 | 0.3328335 | 0.3338335 |

With 50 strips, $0.3234 < A < 0.3434$; with 1000 strips, $0.3328335 < A < 0.3338335$. Averaging the last pair gives the estimate $A \approx 0.3333335$.

*Commentary.* Notice that $R_n - L_n$ in the table is always exactly $1/n$. That is not luck: the two sums share every rectangle except the tallest right one, of area $f(1)\cdot\tfrac1n = \tfrac1n$, and the zero-height left one. For any increasing $f$ on $[a,b]$, $R_n - L_n = [f(b) - f(a)]\,\Delta x$, which is exactly how fast the bracket closes. ∎

---

### Example 2 — The right sums converge to $\tfrac13$

For the region $S$ of Example 1, show that the upper sums approach $\tfrac13$:

$$\lim_{n \to \infty} R_n = \frac13$$

> **Figure 7 — $n$ right-endpoint rectangles.** The region under $y = x^2$ on $[0, 1]$ covered by $n$ rectangles of width $\tfrac1n$; the $i$th rectangle has height $(i/n)^2$.

```plot
{ "title": "Figure 7 — R_n: rectangles of width 1/n (drawn with n = 12)", "width": 360, "height": 300,
  "xRange": [0, 1.1], "yRange": [0, 1.1], "xStep": 0.25, "yStep": 0.25,
  "curves": [{"fn": "x*x", "domain": [0, 1.05], "color": "#24603a", "label": "y = x²"}],
  "riemann": [{"fn": "x*x", "domain": [0, 1], "n": 12, "rule": "right"}],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}] }
```

*Solution.* $R_n$ is the total area of the $n$ rectangles in Figure 7. Each has width $1/n$, and the heights are $f(x) = x^2$ at the right endpoints $\tfrac1n, \tfrac2n, \dots, \tfrac nn$, namely $(1/n)^2, (2/n)^2, \dots, (n/n)^2$. So

$$R_n = \frac1n\left(\frac1n\right)^2 + \frac1n\left(\frac2n\right)^2 + \cdots + \frac1n\left(\frac nn\right)^2 = \frac1n\cdot\frac1{n^2}\left(1^2 + 2^2 + \cdots + n^2\right) = \frac{1}{n^3}\left(1^2 + 2^2 + \cdots + n^2\right)$$

The step that makes the problem tractable is a closed form for the sum of squares:

> **Formula (1) — Sum of the first $n$ squares.**
> $$1^2 + 2^2 + 3^2 + \cdots + n^2 = \frac{n(n+1)(2n+1)}{6}$$
> Here $n$ is any positive integer (the number of terms). Proved in Appendix E, Example 5 (by induction).

Substituting Formula 1,

$$R_n = \frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} = \frac{(n+1)(2n+1)}{6n^2}$$

Now take the limit as $n \to \infty$. Dividing each factor in the numerator by one factor of $n$:

$$\lim_{n\to\infty} R_n = \lim_{n\to\infty}\frac{(n+1)(2n+1)}{6n^2} = \lim_{n\to\infty}\frac16\left(\frac{n+1}{n}\right)\left(\frac{2n+1}{n}\right) = \lim_{n\to\infty}\frac16\left(1 + \frac1n\right)\left(2 + \frac1n\right) = \frac16\cdot1\cdot2 = \frac13$$

using $\lim_{n\to\infty} 1/n = 0$. ∎

> **Note — Limits of sequences.** $R_n$ is defined only for positive integers $n$, so this is the limit of a **sequence** $\{R_n\}$. Sequences were met in *A Preview of Calculus* and are studied properly in Chapter 11, but their limits are computed exactly like limits at infinity (Section 2.6); in particular $\lim_{n\to\infty} 1/n = 0$.

*Commentary — the general pattern.* Every "limit of a Riemann sum" computation in this chapter follows the same three moves: (i) write the sum with $\Delta x$ and $x_i$ in terms of $n$ and $i$; (ii) pull all the $n$'s out of the sum and replace $\sum i$, $\sum i^2$ or $\sum i^3$ by its closed form; (iii) take a limit at infinity of a rational function of $n$, which is just "compare leading coefficients". Here the leading coefficient of $(n+1)(2n+1)$ is $2$, against $6$ in the denominator, giving $\tfrac26 = \tfrac13$.

### The area is the common limit

One can show similarly that the lower sums also converge to $\tfrac13$:

$$\lim_{n\to\infty} L_n = \frac13$$

(Quick check from the commentary above: $L_n = R_n - \tfrac1n \to \tfrac13 - 0$.) Figures 8 and 9 show both kinds of sums improving as $n$ grows. So we **define** the area of $S$ to be this common limit:

$$A = \lim_{n\to\infty} R_n = \lim_{n\to\infty} L_n = \frac13$$

Stewart's margin puts it memorably: *the area is the number that is smaller than all upper sums and larger than all lower sums.* (TEC Visual 5.1 lets you build pictures like Figures 8 and 9 for other $n$.)

> **Figure 8 — Right sums for $n = 10, 30, 50$.** Rectangles above $y = x^2$ on $[0,1]$: $R_{10} = 0.385$, $R_{30} \approx 0.3502$, $R_{50} = 0.3434$. As $n$ grows the overshoot above the curve shrinks.

```plot
{ "title": "Figure 8 — n = 10, R₁₀ = 0.385", "width": 300, "height": 260,
  "xRange": [0, 1.05], "yRange": [0, 1.1], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "x*x", "domain": [0, 1], "color": "#24603a"}],
  "riemann": [{"fn": "x*x", "domain": [0, 1], "n": 10, "rule": "right"}] }
```

```plot
{ "title": "Figure 8 — n = 30, R₃₀ ≈ 0.3502", "width": 300, "height": 260,
  "xRange": [0, 1.05], "yRange": [0, 1.1], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "x*x", "domain": [0, 1], "color": "#24603a"}],
  "riemann": [{"fn": "x*x", "domain": [0, 1], "n": 30, "rule": "right"}] }
```

```plot
{ "title": "Figure 8 — n = 50, R₅₀ = 0.3434", "width": 300, "height": 260,
  "xRange": [0, 1.05], "yRange": [0, 1.1], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "x*x", "domain": [0, 1], "color": "#24603a"}],
  "riemann": [{"fn": "x*x", "domain": [0, 1], "n": 50, "rule": "right"}] }
```

> **Figure 9 — Left sums for $n = 10, 30, 50$.** Rectangles under $y = x^2$ on $[0,1]$: $L_{10} = 0.285$, $L_{30} \approx 0.3169$, $L_{50} = 0.3234$. As $n$ grows the gap under the curve fills in.

```plot
{ "title": "Figure 9 — n = 10, L₁₀ = 0.285", "width": 300, "height": 260,
  "xRange": [0, 1.05], "yRange": [0, 1.1], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "x*x", "domain": [0, 1], "color": "#24603a"}],
  "riemann": [{"fn": "x*x", "domain": [0, 1], "n": 10, "rule": "left"}] }
```

```plot
{ "title": "Figure 9 — n = 30, L₃₀ ≈ 0.3169", "width": 300, "height": 260,
  "xRange": [0, 1.05], "yRange": [0, 1.1], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "x*x", "domain": [0, 1], "color": "#24603a"}],
  "riemann": [{"fn": "x*x", "domain": [0, 1], "n": 30, "rule": "left"}] }
```

```plot
{ "title": "Figure 9 — n = 50, L₅₀ = 0.3234", "width": 300, "height": 260,
  "xRange": [0, 1.05], "yRange": [0, 1.1], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "x*x", "domain": [0, 1], "color": "#24603a"}],
  "riemann": [{"fn": "x*x", "domain": [0, 1], "n": 50, "rule": "left"}] }
```

*Commentary.* Hold on to the number $\tfrac13$: in Section 5.3 you will get it in one line as $\left[\tfrac{x^3}{3}\right]_0^1$. The point of this section is that the answer means something *before* you have that shortcut — it is a limit of honest rectangle areas.

---

*End of Unit 1 of Section 5.1. Unit 2 generalises the construction to any continuous $f \ge 0$ on $[a, b]$ (Definition 2, sample points, sigma notation), works Example 3 with $e^{-x}$, and shows that the distance problem leads to the same limit.*
