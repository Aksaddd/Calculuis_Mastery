# Section 6.1 — Areas between Curves

*Covers pp. 414–419 of the book (PDF pp. 442–447): the Chapter 6 opener and the whole exposition of Section 6.1. We turn the "slice, approximate, sum, take a limit" idea of Chapter 5 into a working formula for the area trapped between two graphs, first slicing vertically (in $x$), then horizontally (in $y$). Examples 1–6.*

---

## Chapter 6 — Applications of Integration

Chapter 5 built the definite integral as a limit of Riemann sums and then gave you the Fundamental Theorem as the tool for evaluating it. Chapter 6 cashes that in. Areas between curves, volumes of solids, the work done by a force that changes as it acts, the average value of a function: each is a quantity you cannot get from a single multiplication, because the "height" or "force" or "cross-section" keeps changing.

The recipe is always the same, and it is worth memorising as a four-step pattern rather than as a list of separate formulas:

1. **Break** the quantity $Q$ into many small pieces.
2. **Approximate** each piece by something of the form $f(x_i^*)\,\Delta x$, a "height times thickness" that is easy to compute because, on a thin enough slice, nothing changes much.
3. **Add**: $Q \approx \sum_{i=1}^{n} f(x_i^*)\,\Delta x$, which is a Riemann sum.
4. **Take the limit** as $n \to \infty$, so $Q = \int_a^b f(x)\,dx$, and evaluate it by the Fundamental Theorem of Calculus, or numerically (Midpoint Rule) when there is no antiderivative or only data.

Here $Q$ is the quantity you want, $n$ is the number of pieces, $\Delta x = (b-a)/n$ is the thickness of each piece, $x_i^*$ is a sample point in the $i$th piece, and $f(x_i^*)$ is whatever per-unit-thickness measurement (height, cross-sectional area, force) you read off at that sample point.

If you learn to write down step 2 correctly, the rest of the chapter is mechanical. Almost every mistake students make in Chapter 6 is a mistake in step 2: the wrong height, the wrong radius, the wrong variable of slicing.

> **Chapter opener figure — Cylinders approximating a sphere.** Three solids stacked vertically. The top one is a sphere approximated by a few thick circular cylinders (discs) of different radii stacked side by side along a horizontal axis, giving a stepped, chunky outline. The middle one uses more, thinner cylinders, and the outline is visibly closer to round. The bottom one uses many thin cylinders and looks almost like a smooth ball. Caption: the volume of a sphere is the limit of sums of volumes of approximating cylinders.

The picture is three-dimensional, but its silhouette is a two-dimensional story you already know. Below, the upper half of the circle $x^2+y^2=1$ is drawn with midpoint rectangles: spin each rectangle about the $x$-axis and it becomes one of the opener's cylinders. That is exactly where Section 6.2 is headed.

```plot
{ "title": "Opener, in profile — semicircle with 8 midpoint rectangles", "width": 460, "height": 260,
  "xRange": [-1.2, 1.2], "yRange": [-0.1, 1.2], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "sqrt(max(0, 1 - x*x))", "domain": [-1, 1], "label": "y = √(1 − x²)"}],
  "riemann": [{"fn": "sqrt(max(0, 1 - x*x))", "domain": [-1, 1], "n": 8, "rule": "mid"}] }
```

---

## 6.1 Areas between Curves

In Section 5.1 we found areas *under* a graph, down to the $x$-axis. Now the lower boundary is another curve.

Set-up: $f$ and $g$ are continuous on $[a, b]$ and $f(x) \ge g(x)$ for every $x$ in $[a, b]$. Let $S$ be the region squeezed between the curves $y = f(x)$ (on top) and $y = g(x)$ (underneath), and between the vertical lines $x = a$ and $x = b$. In set notation,
$$S = \{(x, y) \mid a \le x \le b,\; g(x) \le y \le f(x)\}.$$

> **Figure 1 — The region S.** Axes $x$ and $y$. A curve labelled $y = f(x)$ runs across the top and a curve labelled $y = g(x)$ runs underneath it, both between the vertical lines $x = a$ and $x = b$. The region between them is shaded and labelled $S$. Caption: $S = \{(x, y) \mid a \le x \le b,\ g(x) \le y \le f(x)\}$.

```plot
{ "title": "Figure 1 — S lies between y = f(x) and y = g(x), a ≤ x ≤ b", "width": 460, "height": 300,
  "xRange": [0, 6], "yRange": [-1.5, 4.5], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "3.5 - 0.1*(x-3)^2", "fn2": "0.8*sin(1.3*x) - 0.2", "domain": [1, 5]}],
  "curves": [{"fn": "3.5 - 0.1*(x-3)^2", "label": "y = f(x)"}, {"fn": "0.8*sin(1.3*x) - 0.2", "color": "#1f6fb2", "label": "y = g(x)"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 5, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 3, "y": 1.8, "text": "S"}, {"x": 1, "y": -1.3, "text": "a"}, {"x": 5, "y": -1.3, "text": "b"}] }
```

Copy the Section 5.1 construction. Chop $[a, b]$ into $n$ strips of equal width $\Delta x = (b-a)/n$. On the $i$th strip pick a sample point $x_i^*$ (right endpoints $x_i^* = x_i$ are fine) and replace the strip by a rectangle of width $\Delta x$ and height $f(x_i^*) - g(x_i^*)$: the vertical distance from the bottom curve up to the top curve. Adding the rectangles gives the Riemann sum
$$\sum_{i=1}^{n} \bigl[f(x_i^*) - g(x_i^*)\bigr]\,\Delta x,$$
which is our approximation to the area of $S$. In it, $n$ is the number of strips, $\Delta x$ the width of each strip, $x_i^*$ the sample point in strip $i$, and $f(x_i^*) - g(x_i^*)$ the height of rectangle $i$.

Notice the height is a *difference*, not $f$ alone. In Figure 2(a), $g(x_i^*)$ is negative, and the height $f(x_i^*) - g(x_i^*)$ is correctly *bigger* than $f(x_i^*)$: subtracting a negative bottom adds the part of the rectangle below the axis. The formula never cares where the $x$-axis is.

> **Figure 2 — Approximating S by rectangles.** (a) *Typical rectangle*: one thin vertical rectangle of width $\Delta x$ at the sample point $x_i^*$, reaching from the lower curve up to the upper curve. Its top is at height $f(x_i^*)$, its bottom at $g(x_i^*)$ (below the $x$-axis here, so its distance from the axis is $-g(x_i^*)$), and its height is labelled $f(x_i^*) - g(x_i^*)$. (b) *Approximating rectangles*: the whole interval $[a, b]$ filled with such rectangles side by side, their stepped outline hugging both curves.

```plot
{ "title": "Figure 2(a) — a typical rectangle, height f(xᵢ*) − g(xᵢ*), width Δx", "width": 460, "height": 300,
  "xRange": [0, 6], "yRange": [-1.5, 4.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[2.95, -0.881], [3.45, -0.881], [3.45, 3.496], [2.95, 3.496]], "opacity": 0.35}],
  "curves": [{"fn": "3.5 - 0.1*(x-3)^2", "domain": [1, 5], "label": "y = f(x)"}, {"fn": "0.8*sin(1.3*x) - 0.2", "domain": [1, 5], "color": "#1f6fb2", "label": "y = g(x)"}],
  "annotations": [{"x": 4.4, "y": 1.4, "text": "f(xᵢ*) − g(xᵢ*)"}, {"x": 3.2, "y": -1.25, "text": "Δx"}, {"x": 1, "y": -1.3, "text": "a"}, {"x": 5, "y": -1.3, "text": "b"}] }
```

```plot
{ "title": "Figure 2(b) — approximating rectangles (n = 8, right endpoints)", "width": 460, "height": 300,
  "xRange": [0, 6], "yRange": [-1.5, 4.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[1.0, 0.543], [1.5, 0.543], [1.5, 3.275], [1.0, 3.275]]}, {"polygon": [[1.5, 0.212], [2.0, 0.212], [2.0, 3.4], [1.5, 3.4]]}, {"polygon": [[2.0, -0.287], [2.5, -0.287], [2.5, 3.475], [2.0, 3.475]]}, {"polygon": [[2.5, -0.75], [3.0, -0.75], [3.0, 3.5], [2.5, 3.5]]}, {"polygon": [[3.0, -0.989], [3.5, -0.989], [3.5, 3.475], [3.0, 3.475]]}, {"polygon": [[3.5, -0.907], [4.0, -0.907], [4.0, 3.4], [3.5, 3.4]]}, {"polygon": [[4.0, -0.536], [4.5, -0.536], [4.5, 3.275], [4.0, 3.275]]}, {"polygon": [[4.5, -0.028], [5.0, -0.028], [5.0, 3.1], [4.5, 3.1]]}],
  "curves": [{"fn": "3.5 - 0.1*(x-3)^2", "domain": [1, 5]}, {"fn": "0.8*sin(1.3*x) - 0.2", "domain": [1, 5], "color": "#1f6fb2"}] }
```

As $n$ grows the rectangles fit better and better, so we *define* the area to be the limit.

> **Definition (1).** The area $A$ of the region $S$ is
> $$A = \lim_{n \to \infty} \sum_{i=1}^{n} \bigl[f(x_i^*) - g(x_i^*)\bigr]\,\Delta x$$
> where $n$ is the number of strips, $\Delta x = (b-a)/n$ their common width, and $x_i^*$ a sample point in the $i$th strip.

That limit is, by definition, the definite integral of $f - g$. So:

> **Formula (2) — Area between two curves.** The area $A$ of the region bounded by $y = f(x)$, $y = g(x)$, $x = a$ and $x = b$, where $f$ and $g$ are continuous and $f(x) \ge g(x)$ for all $x$ in $[a, b]$, is
> $$A = \int_a^b \bigl[f(x) - g(x)\bigr]\,dx$$
> Here $f$ is the upper boundary curve, $g$ the lower boundary curve, and $a$, $b$ the left and right ends of the region.

**Sanity check.** If $g(x) = 0$ the bottom curve is the $x$-axis, $S$ is just the region under $f$, and (1) collapses to the Section 5.1 definition of area under a graph (Definition 2 there). Formula (2) generalises what you already had.

**Why (2) is believable when both curves are above the axis.** Take the area under the top curve and remove the area under the bottom curve:
$$A = [\text{area under } y = f(x)] - [\text{area under } y = g(x)] = \int_a^b f(x)\,dx - \int_a^b g(x)\,dx = \int_a^b \bigl[f(x) - g(x)\bigr]\,dx.$$
The last step is just linearity of the integral (Section 5.2). The point of the Riemann-sum derivation is that (2) remains true even when the curves dip below the axis, where "area under" would be misleading.

> **Figure 3 — Big area minus small area.** Both curves lie above the $x$-axis. The upper curve $y = f(x)$ and the lower curve $y = g(x)$ start from a common point on the left and separate towards $x = b$; the region $S$ between them is shaded. Caption: $A = \int_a^b f(x)\,dx - \int_a^b g(x)\,dx$. Note that the right-hand boundary of $S$ is the segment of $x = b$, while the left-hand boundary has shrunk to a single point where the curves meet.

```plot
{ "title": "Figure 3 — A = ∫ f dx − ∫ g dx (area under f minus area under g)", "width": 460, "height": 300,
  "xRange": [0, 6], "yRange": [0, 5], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "1 + 0.75*sqrt(x - 1) + 0.25*(x-1)", "fn2": "1 + 0.12*(x-1)^2", "domain": [1, 5], "opacity": 0.3},
            {"fn": "1 + 0.12*(x-1)^2", "domain": [1, 5], "color": "#999", "opacity": 0.12}],
  "curves": [{"fn": "1 + 0.75*sqrt(x - 1) + 0.25*(x-1)", "domain": [1, 5.5], "label": "y = f(x)"}, {"fn": "1 + 0.12*(x-1)^2", "domain": [0.5, 5.5], "color": "#1f6fb2", "label": "y = g(x)"}],
  "lines": [{"type": "vertical", "x": 5, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 3.6, "y": 2.4, "text": "S"}, {"x": 1, "y": 0.25, "text": "a"}, {"x": 5, "y": 0.25, "text": "b"}] }
```

### Example 1 — Exponential over a line

Find the area of the region bounded above by $y = e^x$, below by $y = x$, and on the sides by $x = 0$ and $x = 1$.

*Solution.* Figure 4 shows the region. The top boundary is $y = e^x$ and the bottom is $y = x$ (indeed $e^x > x$ for every $x$, since $e^x \ge 1 + x$). So formula (2) applies with $f(x) = e^x$, $g(x) = x$, $a = 0$, $b = 1$:
$$A = \int_0^1 (e^x - x)\,dx = \Bigl[e^x - \tfrac12 x^2\Bigr]_0^1 = \Bigl(e - \tfrac12\Bigr) - (1 - 0) = e - 1.5 \approx 1.218.$$

A quick plausibility check: at $x = 0$ the gap is $1$, at $x = 1$ it is $e - 1 \approx 1.72$, so an average height around $1.2$ over an interval of width $1$ is exactly what you would guess.

> **Figure 4 — Region of Example 1.** The curve $y = e^x$ rises from $(0, 1)$; below it the line $y = x$ rises from the origin. The region between them, from the $y$-axis to the dashed line $x = 1$, is shaded, and one thin vertical approximating rectangle of width $\Delta x$ is drawn inside it, reaching from the line up to the exponential.

```plot
{ "title": "Figure 4 — between y = eˣ and y = x, 0 ≤ x ≤ 1", "width": 440, "height": 320,
  "xRange": [-0.3, 1.5], "yRange": [-0.3, 3.2], "xStep": 0.5, "yStep": 1,
  "fills": [{"fn": "exp(x)", "fn2": "x", "domain": [0, 1]},
            {"polygon": [[0.55, 0.6], [0.65, 0.6], [0.65, 1.86], [0.55, 1.86]], "opacity": 0.45}],
  "curves": [{"fn": "exp(x)", "label": "y = eˣ"}, {"fn": "x", "color": "#1f6fb2", "label": "y = x"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1.12, "y": 0.3, "text": "x = 1"}, {"x": 0.6, "y": 0.45, "text": "Δx"}] }
```

### The top-minus-bottom recipe

The rectangle in Figure 4 is not decoration. Every time you set up an area integral, sketch the region and mark three things: the top curve $y_T$, the bottom curve $y_B$, and one typical rectangle (Figure 5). The rectangle has height $y_T - y_B$ and width $\Delta x$, so its area is $(y_T - y_B)\,\Delta x$, and
$$A = \lim_{n \to \infty} \sum_{i=1}^{n} (y_T - y_B)\,\Delta x = \int_a^b (y_T - y_B)\,dx,$$
where $y_T$ is the $y$-value on the top curve, $y_B$ the $y$-value on the bottom curve (both as functions of $x$), $\Delta x$ the rectangle width, and $a$, $b$ the leftmost and rightmost $x$-values of the region. The integral is literally "add up all the typical rectangles, in the limit".

This one picture is the habit that makes the rest of the chapter easy: the volume formulas of 6.2 and 6.3 are the same move with a disc or a shell in place of the rectangle.

> **Figure 5 — Top curve, bottom curve, typical rectangle.** A region whose left side pinches to a point at $x = a$ and whose right side is a vertical segment at $x = b$. The upper boundary is labelled $y_T$, the lower $y_B$, and a vertical rectangle of width $\Delta x$ is drawn with its height labelled $y_T - y_B$.

```plot
{ "title": "Figure 5 — rectangle of height y_T − y_B and width Δx", "width": 460, "height": 300,
  "xRange": [0, 5], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "1 + 1.2*sqrt(x - 1)", "fn2": "1 + 0.1*(x-1)^2", "domain": [1, 4]},
            {"polygon": [[2.6, 1.256], [2.8, 1.256], [2.8, 2.61], [2.6, 2.61]], "opacity": 0.45}],
  "curves": [{"fn": "1 + 1.2*sqrt(x - 1)", "domain": [1, 4], "label": "y_T"}, {"fn": "1 + 0.1*(x-1)^2", "domain": [1, 4], "color": "#1f6fb2", "label": "y_B"}],
  "lines": [{"type": "vertical", "x": 4, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 3.35, "y": 2.0, "text": "y_T − y_B"}, {"x": 2.7, "y": 1.05, "text": "Δx"}, {"x": 1, "y": 0.25, "text": "a"}, {"x": 4, "y": 0.25, "text": "b"}] }
```

Figure 5 has a pinched left side; Figure 3 had a pinched right side. When *both* sides pinch, nobody hands you $a$ and $b$: they are where the curves cross, and finding them is step one.

### Example 2 — Two parabolas `[V]`

Find the area of the region enclosed by the parabolas $y = x^2$ and $y = 2x - x^2$.

*Solution.* **Find the intersections.** Set the two expressions equal:
$$x^2 = 2x - x^2 \;\Longrightarrow\; 2x^2 - 2x = 0 \;\Longrightarrow\; 2x(x - 1) = 0,$$
so $x = 0$ or $x = 1$, and the curves meet at $(0, 0)$ and $(1, 1)$.

**Identify top and bottom.** From Figure 6 (or by testing $x = \tfrac12$: $2x - x^2 = 0.75 > 0.25 = x^2$),
$$y_T = 2x - x^2, \qquad y_B = x^2.$$

**Typical rectangle.** Its area is $(y_T - y_B)\,\Delta x = (2x - x^2 - x^2)\,\Delta x$, and the rectangles run from $x = 0$ to $x = 1$.

**Integrate.**
$$A = \int_0^1 (2x - 2x^2)\,dx = 2\int_0^1 (x - x^2)\,dx = 2\Bigl[\frac{x^2}{2} - \frac{x^3}{3}\Bigr]_0^1 = 2\Bigl(\frac12 - \frac13\Bigr) = \frac13.$$

Trap: do not integrate $2x - x^2$ and $x^2$ separately and then "add the pieces you see". The integrand is the *gap*. If you ever get a negative answer from (2), you had top and bottom reversed.

> **Figure 6 — Region of Example 2.** The upward parabola $y_B = x^2$ and the downward parabola $y_T = 2x - x^2$ cross at $(0, 0)$ and $(1, 1)$, enclosing a lens-shaped region, which is shaded. A thin vertical rectangle of width $\Delta x$ is drawn across the lens.

```plot
{ "title": "Figure 6 — between y = 2x − x² and y = x²", "width": 440, "height": 320,
  "xRange": [-0.5, 1.8], "yRange": [-0.5, 1.6], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "2*x - x*x", "fn2": "x*x", "domain": [0, 1]},
            {"polygon": [[0.42, 0.176], [0.5, 0.176], [0.5, 0.75], [0.42, 0.75]], "opacity": 0.45}],
  "curves": [{"fn": "2*x - x*x", "label": "y_T = 2x − x²"}, {"fn": "x*x", "color": "#1f6fb2", "label": "y_B = x²"}],
  "points": [{"x": 0, "y": 0, "label": "(0, 0)"}, {"x": 1, "y": 1, "label": "(1, 1)"}],
  "annotations": [{"x": 0.46, "y": 0.05, "text": "Δx"}] }
```

### Example 3 — When the intersection cannot be found exactly

Find the approximate area of the region bounded by $y = \dfrac{x}{\sqrt{x^2 + 1}}$ and $y = x^4 - x$.

*Solution.* Setting the curves equal gives
$$\frac{x}{\sqrt{x^2 + 1}} = x^4 - x,$$
which has no closed-form solution apart from the obvious $x = 0$. So we let technology do the one thing algebra cannot. Graphing the two curves (Figure 7) shows they cross at the origin and once more; zooming in on the second crossing gives $x \approx 1.18$. (Newton's method from Section 4.8, or a calculator root-finder, would sharpen this.) On $[0, 1.18]$ the curve $x/\sqrt{x^2+1}$ is on top, so
$$A \approx \int_0^{1.18} \Bigl[\frac{x}{\sqrt{x^2 + 1}} - (x^4 - x)\Bigr]\,dx.$$

For the first term substitute $u = x^2 + 1$, $du = 2x\,dx$; the limits become $u = 1$ (at $x = 0$) and $u \approx 1.18^2 + 1 \approx 2.39$ (at $x = 1.18$). Hence
$$A \approx \frac12\int_1^{2.39} \frac{du}{\sqrt{u}} - \int_0^{1.18} (x^4 - x)\,dx = \Bigl[\sqrt{u}\Bigr]_1^{2.39} - \Bigl[\frac{x^5}{5} - \frac{x^2}{2}\Bigr]_0^{1.18}$$
$$= \sqrt{2.39} - 1 - \frac{(1.18)^5}{5} + \frac{(1.18)^2}{2} \approx 1.546 - 1 - 0.458 + 0.696 \approx 0.785.$$

The lesson is about division of labour: the computer finds the endpoints, the Fundamental Theorem still does the integral. Only the endpoints are approximate.

> **Figure 7 — Graphs for Example 3.** Viewing window $[-1, 2]$ by $[-1, 1.5]$. The S-shaped curve $y = x/\sqrt{x^2+1}$ passes through the origin, levelling off towards $\pm 1$. The quartic $y = x^4 - x$ dips below the $x$-axis between $0$ and $1$ (minimum near $x \approx 0.63$) and then shoots up. They cross at the origin and at $x \approx 1.18$; the region between them is shaded.

```plot
{ "title": "Figure 7 — y = x/√(x²+1) and y = x⁴ − x, crossing at 0 and ≈ 1.18", "width": 460, "height": 320,
  "xRange": [-1, 2], "yRange": [-1, 1.5], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "x/sqrt(x*x + 1)", "fn2": "x^4 - x", "domain": [0, 1.18]}],
  "curves": [{"fn": "x/sqrt(x*x + 1)", "label": "y = x/√(x²+1)"}, {"fn": "x^4 - x", "color": "#1f6fb2", "label": "y = x⁴ − x"}],
  "points": [{"x": 0, "y": 0}, {"x": 1.18, "y": 0.763, "label": "x ≈ 1.18"}] }
```

### Example 4 — Area between velocity curves

Figure 8 shows the velocity curves of two cars, A and B, that start side by side and drive along the same road. What does the area between the curves represent? Estimate it with the Midpoint Rule.

*Solution.* From Section 5.4 (the Net Change Theorem), the area under car A's velocity curve over $0 \le t \le 16$ is the distance A travels in those 16 seconds; likewise for B. The area *between* the curves is the difference of those two distances, which, because the cars started together, is **how far apart the cars are after 16 seconds**.

Read the velocities off the graph and convert to feet per second using $1\ \text{mi/h} = \tfrac{5280}{3600}\ \text{ft/s}$:

**Table — Velocities of the two cars (ft/s)**

| $t$ (s) | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 |
|---|---|---|---|---|---|---|---|---|---|
| $v_A$ | 0 | 34 | 54 | 67 | 76 | 84 | 89 | 92 | 95 |
| $v_B$ | 0 | 21 | 34 | 44 | 51 | 56 | 60 | 63 | 65 |
| $v_A - v_B$ | 0 | 13 | 20 | 23 | 25 | 28 | 29 | 29 | 30 |

Use the Midpoint Rule with $n = 4$, so $\Delta t = 16/4 = 4$ and the midpoints are $\bar t_1 = 2$, $\bar t_2 = 6$, $\bar t_3 = 10$, $\bar t_4 = 14$:
$$\int_0^{16} (v_A - v_B)\,dt \approx \Delta t\,\bigl[13 + 23 + 28 + 29\bigr] = 4(93) = 372\ \text{ft}.$$
Here $v_A$, $v_B$ are the velocities in ft/s, $\Delta t$ is the subinterval width in seconds, and each bracketed number is $v_A - v_B$ at a midpoint.

This is the template for every "area between rate curves" problem you will meet: births minus deaths (Exercise 44), marginal revenue minus marginal cost (Exercise 46), two pipes filling a tank. The area between two *rates* is the gap that opens up between the two *accumulated totals*. In finance it is the cumulative profit, in a race it is the lead.

> **Figure 8 — Velocity curves of cars A and B.** Horizontal axis $t$ in seconds, $0$ to $16$ in steps of 2; vertical axis $v$ in mi/h, $0$ to $60$ in steps of 10. Both curves start at the origin and rise, concave down. Curve A climbs faster and levels off near 65 mi/h; curve B stays below it, ending near 44 mi/h at $t = 16$. (Below, the table values are plotted in ft/s; the shaded band between them is the distance between the cars.)

```plot
{ "title": "Figure 8 — v_A and v_B (ft/s); shaded area ≈ 372 ft", "width": 480, "height": 320,
  "xRange": [0, 17], "yRange": [0, 100], "xStep": 2, "yStep": 20, "xLabel": "t (s)", "yLabel": "v (ft/s)",
  "fills": [{"polygon": [[0,0],[2,34],[4,54],[6,67],[8,76],[10,84],[12,89],[14,92],[16,95],[16,65],[14,63],[12,60],[10,56],[8,51],[6,44],[4,34],[2,21],[0,0]]}],
  "curves": [{"data": [[0,0],[2,34],[4,54],[6,67],[8,76],[10,84],[12,89],[14,92],[16,95]], "mode": "line", "label": "A"},
             {"data": [[0,0],[2,21],[4,34],[6,44],[8,51],[10,56],[12,60],[14,63],[16,65]], "mode": "line", "color": "#1f6fb2", "label": "B"}] }
```

---

## Curves that cross: integrating |f − g|

Formula (2) assumed one curve stays on top. Suppose instead that $f \ge g$ on part of $[a, b]$ and $g \ge f$ on another part. Then split $S$ into pieces $S_1, S_2, \dots$ on which one curve is consistently on top, find each area $A_1, A_2, \dots$ by (2), and define the total area as $A = A_1 + A_2 + \cdots$ (Figure 9).

> **Figure 9 — Curves that cross.** Two curves $y = f(x)$ and $y = g(x)$ between $x = a$ and $x = b$ cross twice, cutting the region into three pieces $S_1$, $S_2$, $S_3$. On $S_1$ and $S_3$ the curve $g$ is on top; on $S_2$ the curve $f$ is on top.

```plot
{ "title": "Figure 9 — S split into S₁, S₂, S₃ where the curves cross", "width": 480, "height": 300,
  "xRange": [-1, 5.5], "yRange": [0, 3.5], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "2.2", "fn2": "2 + sin(x)", "domain": [-0.5, 0.2014]},
            {"fn": "2 + sin(x)", "fn2": "2.2", "domain": [0.2014, 2.9402], "color": "#d08a2c"},
            {"fn": "2.2", "fn2": "2 + sin(x)", "domain": [2.9402, 5]}],
  "curves": [{"fn": "2 + sin(x)", "domain": [-0.5, 5], "label": "y = f(x)"}, {"fn": "2.2", "domain": [-0.5, 5], "color": "#1f6fb2", "label": "y = g(x)"}],
  "lines": [{"type": "vertical", "x": -0.5, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 5, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": -0.25, "y": 2.0, "text": "S₁"}, {"x": 1.6, "y": 2.55, "text": "S₂"}, {"x": 4.2, "y": 1.6, "text": "S₃"}, {"x": -0.5, "y": 0.2, "text": "a"}, {"x": 5, "y": 0.2, "text": "b"}] }
```

Since
$$|f(x) - g(x)| = \begin{cases} f(x) - g(x) & \text{when } f(x) \ge g(x) \\ g(x) - f(x) & \text{when } g(x) \ge f(x) \end{cases}$$
the absolute value always picks "top minus bottom" automatically, and we get one compact formula:

> **Formula (3) — Area between curves that may cross.** The area between $y = f(x)$ and $y = g(x)$ from $x = a$ to $x = b$ is
> $$A = \int_a^b |f(x) - g(x)|\,dx$$
> where $f$, $g$ are continuous on $[a, b]$ and $a$, $b$ are the left and right ends.

Formula (3) is a definition you *write down*, not a calculation you can *do* directly: the Fundamental Theorem needs an antiderivative of $|f - g|$, which you get only by splitting at the crossing points into integrals for $A_1, A_2, \dots$. Contrast this with $\int_a^b (f - g)\,dx$, which would let the pieces where $g$ is on top cancel against the pieces where $f$ is on top: that is a *net* signed area, useful for net change but wrong for geometric area.

### Example 5 — Sine and cosine `[V]`

Find the area of the region bounded by $y = \sin x$, $y = \cos x$, $x = 0$ and $x = \pi/2$.

*Solution.* The curves meet where $\sin x = \cos x$, which on $0 \le x \le \pi/2$ means $x = \pi/4$. From Figure 10, $\cos x \ge \sin x$ on $[0, \pi/4]$ and $\sin x \ge \cos x$ on $[\pi/4, \pi/2]$. So
$$A = \int_0^{\pi/2} |\cos x - \sin x|\,dx = A_1 + A_2 = \int_0^{\pi/4} (\cos x - \sin x)\,dx + \int_{\pi/4}^{\pi/2} (\sin x - \cos x)\,dx$$
$$= \Bigl[\sin x + \cos x\Bigr]_0^{\pi/4} + \Bigl[-\cos x - \sin x\Bigr]_{\pi/4}^{\pi/2}$$
$$= \Bigl(\frac{1}{\sqrt2} + \frac{1}{\sqrt2} - 0 - 1\Bigr) + \Bigl(-0 - 1 + \frac{1}{\sqrt2} + \frac{1}{\sqrt2}\Bigr) = 2\sqrt2 - 2 \approx 0.828.$$

**Shortcut by symmetry.** Reflecting in the line $x = \pi/4$ swaps $\sin x$ and $\cos x$ (because $\sin(\pi/2 - x) = \cos x$), so $A_1 = A_2$ and
$$A = 2A_1 = 2\int_0^{\pi/4} (\cos x - \sin x)\,dx.$$
Look for symmetry before you start splitting; it halves the arithmetic and the chances of a sign slip.

> **Figure 10 — Region of Example 5.** On $0 \le x \le \pi/2$: $y = \cos x$ falls from 1 to 0, $y = \sin x$ rises from 0 to 1, and they cross at $x = \pi/4$. The region between them is in two parts: $A_1$ on the left (cosine on top), bounded by $x = 0$, and $A_2$ on the right (sine on top), bounded by $x = \pi/2$.

```plot
{ "title": "Figure 10 — A₁ (cos on top) and A₂ (sin on top), crossing at π/4", "width": 460, "height": 300,
  "xRange": [-0.2, 1.9], "yRange": [-0.2, 1.3], "xStep": 0.25, "yStep": 0.5,
  "fills": [{"fn": "cos(x)", "fn2": "sin(x)", "domain": [0, 0.7854]}, {"fn": "sin(x)", "fn2": "cos(x)", "domain": [0.7854, 1.5708], "color": "#d08a2c"}],
  "curves": [{"fn": "cos(x)", "label": "y = cos x"}, {"fn": "sin(x)", "color": "#1f6fb2", "label": "y = sin x"}],
  "lines": [{"type": "vertical", "x": 1.5708, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 0.7854, "color": "#bbb", "dash": "2 4"}],
  "annotations": [{"x": 0.3, "y": 0.6, "text": "A₁"}, {"x": 1.3, "y": 0.6, "text": "A₂"}, {"x": 0.79, "y": -0.12, "text": "π/4"}, {"x": 1.57, "y": -0.12, "text": "π/2"}] }
```

---

## Integrating with respect to y

Some regions are much easier to slice horizontally. Suppose the region is bounded by $x = f(y)$, $x = g(y)$, $y = c$ and $y = d$, with $f$ and $g$ continuous and $f(y) \ge g(y)$ for $c \le y \le d$ (Figure 11). Then, by exactly the same argument with the roles of $x$ and $y$ swapped,
$$A = \int_c^d \bigl[f(y) - g(y)\bigr]\,dy,$$
where $f(y)$ is the $x$-coordinate of the right-hand curve, $g(y)$ the $x$-coordinate of the left-hand curve, and $c$, $d$ the lowest and highest $y$-values of the region.

> **Figure 11 — A region bounded by curves x = g(y) and x = f(y).** The left boundary is a curve $x = g(y)$, the right boundary a curve $x = f(y)$, and the region is cut off below by the horizontal line $y = c$ and above by $y = d$. A thin horizontal strip of thickness $\Delta y$ is marked.

```plot
{ "title": "Figure 11 — left curve x = g(y), right curve x = f(y), c ≤ y ≤ d", "width": 440, "height": 320,
  "xRange": [-0.5, 5], "yRange": [0, 5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[4.181, 1.0], [4.124, 1.1], [4.065, 1.2], [4.005, 1.3], [3.946, 1.4], [3.886, 1.5], [3.829, 1.6], [3.774, 1.7], [3.722, 1.8], [3.674, 1.9], [3.631, 2.0], [3.594, 2.1], [3.562, 2.2], [3.536, 2.3], [3.517, 2.4], [3.505, 2.5], [3.5, 2.6], [3.502, 2.7], [3.512, 2.8], [3.528, 2.9], [3.552, 3.0], [3.581, 3.1], [3.617, 3.2], [3.658, 3.3], [3.704, 3.4], [3.755, 3.5], [3.809, 3.6], [3.865, 3.7], [3.924, 3.8], [3.984, 3.9], [4.044, 4.0], [0.888, 4.0], [0.832, 3.9], [0.78, 3.8], [0.732, 3.7], [0.691, 3.6], [0.656, 3.5], [0.63, 3.4], [0.611, 3.3], [0.602, 3.2], [0.601, 3.1], [0.609, 3.0], [0.626, 2.9], [0.651, 2.8], [0.685, 2.7], [0.725, 2.6], [0.771, 2.5], [0.823, 2.4], [0.879, 2.3], [0.937, 2.2], [0.997, 2.1], [1.056, 2.0], [1.115, 1.9], [1.171, 1.8], [1.223, 1.7], [1.27, 1.6], [1.311, 1.5], [1.345, 1.4], [1.372, 1.3], [1.39, 1.2], [1.399, 1.1], [1.399, 1.0]]}],
  "curves": [{"param": {"x": "1 + 0.4*sin(1.5*t)", "y": "t"}, "t": [0.7, 4.3], "color": "#1f6fb2", "label": "x = g(y)"},
             {"param": {"x": "4 + 0.5*cos(1.2*t)", "y": "t"}, "t": [0.7, 4.3], "label": "x = f(y)"}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": 4, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": -0.25, "y": 1, "text": "c"}, {"x": -0.25, "y": 4, "text": "d"}, {"x": 2.3, "y": 1.2, "text": "y = c"}, {"x": 2.3, "y": 4.2, "text": "y = d"}] }
```

In the right-left language that mirrors $y_T$ and $y_B$, write $x_R$ for the right boundary and $x_L$ for the left boundary. A typical approximating rectangle is now horizontal, with length $x_R - x_L$ and thickness $\Delta y$ (Figure 12), and
$$A = \int_c^d (x_R - x_L)\,dy,$$
with $x_R$, $x_L$ written as functions of $y$, and $c$, $d$ the bottom and top $y$-values.

Mnemonic: vertical slices give **top minus bottom, $dx$**; horizontal slices give **right minus left, $dy$**. Everything in the integrand must be in the variable of integration.

> **Figure 12 — A horizontal rectangle.** The same kind of region between $y = c$ and $y = d$. The left boundary is labelled $x_L$, the right boundary $x_R$, and a thin horizontal rectangle of thickness $\Delta y$ stretches across, its length labelled $x_R - x_L$.

```plot
{ "title": "Figure 12 — horizontal rectangle: length x_R − x_L, thickness Δy", "width": 440, "height": 320,
  "xRange": [-0.5, 5], "yRange": [0, 5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0.823, 2.3], [3.517, 2.3], [3.517, 2.5], [0.823, 2.5]], "opacity": 0.45}],
  "curves": [{"param": {"x": "1 + 0.4*sin(1.5*t)", "y": "t"}, "t": [1, 4], "color": "#1f6fb2", "label": "x_L"},
             {"param": {"x": "4 + 0.5*cos(1.2*t)", "y": "t"}, "t": [1, 4], "label": "x_R"}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": 4, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 2.2, "y": 2.75, "text": "x_R − x_L"}, {"x": 3.85, "y": 2.4, "text": "Δy"}, {"x": -0.25, "y": 1, "text": "c"}, {"x": -0.25, "y": 4, "text": "d"}] }
```

### Example 6 — Line and sideways parabola `[V]`

Find the area enclosed by the line $y = x - 1$ and the parabola $y^2 = 2x + 6$.

*Solution.* **Intersections.** From the line, $x = y + 1$; substitute into the parabola: $y^2 = 2(y + 1) + 6 = 2y + 8$, so $y^2 - 2y - 8 = 0$, $(y - 4)(y + 2) = 0$, giving $y = 4$ or $y = -2$. The points are $(5, 4)$ and $(-1, -2)$.

**Left and right.** Solve the parabola for $x$: $x = \tfrac12 y^2 - 3$. Figure 13 shows this is the left boundary and the line is the right one:
$$x_L = \tfrac12 y^2 - 3, \qquad x_R = y + 1.$$

**Integrate in $y$ from $-2$ to $4$.**
$$A = \int_{-2}^{4} (x_R - x_L)\,dy = \int_{-2}^{4} \Bigl[(y + 1) - \bigl(\tfrac12 y^2 - 3\bigr)\Bigr]\,dy = \int_{-2}^{4} \Bigl(-\tfrac12 y^2 + y + 4\Bigr)\,dy$$
$$= -\frac12\Bigl(\frac{y^3}{3}\Bigr) + \frac{y^2}{2} + 4y\,\Bigr]_{-2}^{4} = \Bigl(-\tfrac16(64) + 8 + 16\Bigr) - \Bigl(\tfrac43 + 2 - 8\Bigr) = 18.$$

> **Figure 13 — Region of Example 6, sliced horizontally.** The parabola $x_L = \tfrac12 y^2 - 3$ opens to the right with vertex $(-3, 0)$; the line $x_R = y + 1$ cuts it at $(-1, -2)$ and $(5, 4)$. The region between them, from $y = -2$ to $y = 4$, is shaded. Every horizontal line across the region enters through the parabola and leaves through the line.

```plot
{ "title": "Figure 13 — x_L = ½y² − 3, x_R = y + 1, −2 ≤ y ≤ 4", "width": 460, "height": 340,
  "xRange": [-4, 6], "yRange": [-3, 5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[-1.0, -2.0], [5.0, 4.0], [4.22, 3.8], [3.48, 3.6], [2.78, 3.4], [2.12, 3.2], [1.5, 3.0], [0.92, 2.8], [0.38, 2.6], [-0.12, 2.4], [-0.58, 2.2], [-1.0, 2.0], [-1.38, 1.8], [-1.72, 1.6], [-2.02, 1.4], [-2.28, 1.2], [-2.5, 1.0], [-2.68, 0.8], [-2.82, 0.6], [-2.92, 0.4], [-2.98, 0.2], [-3.0, 0.0], [-2.98, -0.2], [-2.92, -0.4], [-2.82, -0.6], [-2.68, -0.8], [-2.5, -1.0], [-2.28, -1.2], [-2.02, -1.4], [-1.72, -1.6], [-1.38, -1.8], [-1.0, -2.0]]}],
  "curves": [{"param": {"x": "t*t/2 - 3", "y": "t"}, "t": [-2.8, 4.4], "color": "#1f6fb2", "label": "x_L = ½y² − 3"},
             {"fn": "x - 1", "domain": [-2, 6], "label": "x_R = y + 1"}],
  "points": [{"x": 5, "y": 4, "label": "(5, 4)"}, {"x": -1, "y": -2, "label": "(−1, −2)"}] }
```

**Why not slice vertically?** You could, but it costs more. A vertical line at $x < -1$ enters and leaves the region through the parabola (top $\sqrt{2x+6}$, bottom $-\sqrt{2x+6}$), while for $x > -1$ the bottom switches to the line $y = x - 1$. So you would have to split the region at $x = -1$ into two pieces $A_1$ and $A_2$ (Figure 14):
$$A = \int_{-3}^{-1} 2\sqrt{2x + 6}\,dx + \int_{-1}^{5} \Bigl[\sqrt{2x + 6} - (x - 1)\Bigr]\,dx,$$
which also gives 18 but with twice the work. **Rule of thumb:** slice in the direction in which a typical rectangle always hits the *same two* boundary curves. If a boundary formula changes partway along, switch variables.

> **Figure 14 — The same region sliced vertically.** The upper half of the parabola, $y = \sqrt{2x+6}$, and the lower half, $y = -\sqrt{2x+6}$, meet at $(-3, 0)$. The line $y = x - 1$ runs from $(-1, -2)$ to $(5, 4)$. The region is divided by the vertical line through $(-1, -2)$ into $A_1$ (between the two halves of the parabola, $-3 \le x \le -1$) and $A_2$ (between the upper half and the line, $-1 \le x \le 5$).

```plot
{ "title": "Figure 14 — vertical slicing needs two pieces, A₁ and A₂", "width": 460, "height": 340,
  "xRange": [-4, 6], "yRange": [-3, 5], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "sqrt(max(0, 2*x + 6))", "fn2": "-sqrt(max(0, 2*x + 6))", "domain": [-3, -1]},
            {"fn": "sqrt(2*x + 6)", "fn2": "x - 1", "domain": [-1, 5], "color": "#d08a2c"}],
  "curves": [{"fn": "sqrt(2*x + 6)", "domain": [-3, 6], "label": "y = √(2x+6)"}, {"fn": "-sqrt(2*x + 6)", "domain": [-3, 6], "label": "y = −√(2x+6)"},
             {"fn": "x - 1", "domain": [-2, 6], "color": "#1f6fb2", "label": "y = x − 1"}],
  "lines": [{"type": "vertical", "x": -1, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 5, "y": 4, "label": "(5, 4)"}, {"x": -1, "y": -2, "label": "(−1, −2)"}],
  "annotations": [{"x": -2, "y": 0.2, "text": "A₁"}, {"x": 1.3, "y": 1.3, "text": "A₂"}, {"x": -3.2, "y": -0.4, "text": "−3"}] }
```

---

## Summary of the section

| Situation | Formula | What each symbol is |
|---|---|---|
| One curve on top throughout | $A = \int_a^b (y_T - y_B)\,dx$ | $y_T$ top curve, $y_B$ bottom curve, $a$, $b$ left/right ends |
| Curves cross | $A = \int_a^b \lvert f(x) - g(x)\rvert\,dx$, split at crossings | $f$, $g$ the two curves; split where $f = g$ |
| Slicing horizontally | $A = \int_c^d (x_R - x_L)\,dy$ | $x_R$ right curve, $x_L$ left curve (functions of $y$), $c$, $d$ bottom/top |
| Only data or no antiderivative | Midpoint Rule on $y_T - y_B$ | $\Delta x$ width, heights at midpoints |

Checklist for any area problem: sketch, find the intersections, decide $dx$ or $dy$ (which direction gives the same two boundaries all the way?), draw a typical rectangle, write its area, integrate, and check that the answer is positive and of a plausible size.

---

*End of Unit 1 of Section 6.1. Unit 2 gives the Section 6.1 exercises (1–53) with a study guide.*
