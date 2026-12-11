# Section 5.2 — The Midpoint Rule and Properties of the Integral

*Covers pp. 372–376 of the book (PDF pp. 400–404). This unit gives the Midpoint Rule for approximating integrals and the algebraic and comparison properties that let you compute and bound integrals without limits. Examples 5–8.*

---

## The Midpoint Rule

Right endpoints are the convenient choice when you want to compute a *limit* exactly. When you want a good *approximation* with a fixed $n$, midpoints are usually much better: a midpoint rectangle overshoots on one half of the strip roughly as much as it undershoots on the other, so errors largely cancel. The midpoint of $[x_{i-1}, x_i]$ is written $\bar{x}_i$.

> **Midpoint Rule.**
> $$\int_a^b f(x)\,dx \approx \sum_{i=1}^{n} f(\bar{x}_i)\,\Delta x = \Delta x\,\big[f(\bar{x}_1) + \cdots + f(\bar{x}_n)\big]$$
> where $\Delta x = \dfrac{b - a}{n}$ and $\bar{x}_i = \tfrac12(x_{i-1} + x_i)$ = midpoint of $[x_{i-1}, x_i]$.

Variables: $a$, $b$ are the limits of integration; $n$ is the number of subintervals; $\Delta x$ is their width; $x_{i-1}$ and $x_i$ are the ends of the $i$th subinterval; $\bar{x}_i$ is its midpoint, where the height is sampled. (TEC Module 5.2/7.7 animates how the estimates improve as $n$ grows.)

### Example 5 — Midpoint estimate of $\int_1^2 dx/x$

Use the Midpoint Rule with $n = 5$ to approximate $\displaystyle\int_1^2 \frac{1}{x}\,dx$.

*Solution.* The width is $\Delta x = (2 - 1)/5 = \tfrac15$. The endpoints of the five subintervals are $1, 1.2, 1.4, 1.6, 1.8, 2.0$, so the midpoints are $1.1, 1.3, 1.5, 1.7, 1.9$. The Midpoint Rule gives

$$\int_1^2 \frac{1}{x}\,dx \approx \Delta x\,\big[f(1.1) + f(1.3) + f(1.5) + f(1.7) + f(1.9)\big] = \frac15\left(\frac{1}{1.1} + \frac{1}{1.3} + \frac{1}{1.5} + \frac{1}{1.7} + \frac{1}{1.9}\right) \approx 0.691908.$$

Numerically: $0.909091 + 0.769231 + 0.666667 + 0.588235 + 0.526316 = 3.459540$, and one fifth of that is $0.691908$. Since $1/x > 0$ on $[1, 2]$, the integral is an area and the estimate is the total area of the five rectangles in Figure 11.

For the record, Section 5.3 will show the exact value is $\ln 2 \approx 0.693147$, so five midpoint rectangles are already within about $0.0012$. Section 7.7 gives an error bound for the Midpoint Rule and other numerical methods (Trapezoidal, Simpson's).

> **Figure 11 — Midpoint rectangles for $y = 1/x$ on $[1, 2]$, $n = 5$.** The decreasing curve $y = 1/x$; five rectangles of width $0.2$ whose tops meet the curve at the midpoints $1.1, 1.3, 1.5, 1.7, 1.9$.

```plot
{ "title": "Figure 11 — M₅ for ∫₁² (1/x) dx", "width": 440, "height": 300,
  "xRange": [0, 2.4], "yRange": [0, 1.4], "xStep": 0.5, "yStep": 0.5,
  "riemann": [{"fn": "1/x", "domain": [1, 2], "n": 5, "rule": "mid"}],
  "curves": [{"fn": "1/x", "domain": [0.6, 2.4], "label": "y = 1/x"}] }
```

Apply the Midpoint Rule to Example 2 and the improvement is dramatic: $M_{40} \approx -6.7563$, against the right sum $R_{40} \approx -6.3998$ and the true value $-6.75$ (Figure 12). The midpoint error is about $0.006$; the right-endpoint error is about $0.35$, nearly 60 times larger.

> **Figure 12 — $M_{40} \approx -6.7563$ for $\int_0^3 (x^3 - 6x)\,dx$.** Forty midpoint rectangles on $y = x^3 - 6x$ over $[0, 3]$; visually indistinguishable from the region itself. (TEC Visual 5.2 lets you compare left, right and midpoint sums for this integral.)

```plot
{ "title": "Figure 12 — M₄₀ ≈ −6.7563", "width": 460, "height": 320,
  "xRange": [-0.3, 3.3], "yRange": [-6.5, 10], "xStep": 0.5, "yStep": 2,
  "riemann": [{"fn": "x^3 - 6*x", "domain": [0, 3], "n": 40, "rule": "mid"}],
  "curves": [{"fn": "x^3 - 6*x", "label": "y = x³ − 6x"}] }
```

---

## Properties of the definite integral

So far $\int_a^b$ assumed $a < b$. The Riemann-sum definition still makes sense if $a > b$: swapping $a$ and $b$ turns $\Delta x = (b - a)/n$ into $(a - b)/n$, i.e. flips its sign. That forces two conventions:

> **Reversing and collapsing the limits.**
> $$\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx \qquad\qquad \int_a^a f(x)\,dx = 0$$

The second comes from $\Delta x = 0$ when $a = b$: a strip of zero width has zero area.

The following rules let you evaluate integrals by assembling known pieces. Assume $f$ and $g$ are continuous.

> **Properties of the Integral.**
> 1. $\displaystyle\int_a^b c\,dx = c(b - a)$, where $c$ is any constant.
> 2. $\displaystyle\int_a^b [f(x) + g(x)]\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx$
> 3. $\displaystyle\int_a^b c\,f(x)\,dx = c\int_a^b f(x)\,dx$, where $c$ is any constant.
> 4. $\displaystyle\int_a^b [f(x) - g(x)]\,dx = \int_a^b f(x)\,dx - \int_a^b g(x)\,dx$

Here $a$, $b$ are the limits of integration, $c$ is a fixed real number, and $f$, $g$ are the integrands.

**Property 1** says the integral of a constant is the constant times the length of the interval. For $c > 0$ and $a < b$ this is just the area of a rectangle of height $c$ and width $b - a$ (Figure 13).

> **Figure 13 — $\int_a^b c\,dx = c(b - a)$.** The horizontal line $y = c$ above the $x$-axis; the rectangle under it from $x = a$ to $x = b$ is shaded, with area $c(b - a)$.

```plot
{ "title": "Figure 13 — ∫ₐᵇ c dx = c(b − a)", "width": 400, "height": 260,
  "xRange": [0, 5], "yRange": [0, 3], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "2", "domain": [1, 4]}],
  "curves": [{"fn": "2", "label": "y = c"}],
  "annotations": [{"x": 2.5, "y": 1, "text": "area = c(b − a)"}, {"x": 1, "y": 0.15, "text": "a"}, {"x": 4, "y": 0.15, "text": "b"}] }
```

**Property 2** says the integral of a sum is the sum of the integrals. For positive functions: the area under $f + g$ equals the area under $f$ plus the area under $g$. Figure 14 shows why: graphical addition stacks the height $g(x)$ on top of $f(x)$, so corresponding vertical segments match. In general, Property 2 follows from Theorem 4 and "the limit of a sum is the sum of the limits":

$$\int_a^b [f(x) + g(x)]\,dx = \lim_{n \to \infty}\sum_{i=1}^{n}[f(x_i) + g(x_i)]\,\Delta x = \lim_{n \to \infty}\left[\sum_{i=1}^{n} f(x_i)\,\Delta x + \sum_{i=1}^{n} g(x_i)\,\Delta x\right]$$
$$= \lim_{n \to \infty}\sum_{i=1}^{n} f(x_i)\,\Delta x + \lim_{n \to \infty}\sum_{i=1}^{n} g(x_i)\,\Delta x = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx.$$

> **Figure 14 — $\int_a^b [f + g]\,dx = \int_a^b f\,dx + \int_a^b g\,dx$.** Three positive curves on $[a, b]$: $g$ (lowest), $f$, and $f + g$ (highest), whose height at each $x$ is the sum of the other two.

```plot
{ "title": "Figure 14 — area under f + g = area under f + area under g", "width": 440, "height": 300,
  "xRange": [0, 6], "yRange": [0, 5], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "1 + 0.4*sin(x)", "fn2": "2.2 + 0.3*x - 0.6*cos(x) + 0.4*sin(x)", "domain": [1, 5], "color": "#d9a400"}, {"fn": "1 + 0.4*sin(x)", "domain": [1, 5]}],
  "curves": [{"fn": "1 + 0.4*sin(x)", "label": "g"}, {"fn": "1.2 + 0.3*x - 0.6*cos(x)", "label": "f"}, {"fn": "2.2 + 0.3*x - 0.6*cos(x) + 0.4*sin(x)", "label": "f + g"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 5, "color": "#888", "dash": "4 4"}] }
```

**Property 3** is proved the same way: a constant (and *only* a constant) can move across the integral sign. Geometrically, multiplying $f$ by $c > 0$ stretches every approximating rectangle vertically by $c$, so it multiplies the area by $c$. Do not try to pull $x$ out: $\int x f(x)\,dx \ne x\int f(x)\,dx$, because $x$ is the variable being summed over. **Property 4** follows by writing $f - g = f + (-g)$ and using Properties 2 and 3 with $c = -1$.

Properties 2–4 together are called *linearity*. The same structure underlies linearity of expectation in probability ($E[aX + bY] = aE[X] + bE[Y]$), which is no coincidence: an expectation is an integral.

### Example 6 — Using linearity

Use the properties of integrals to evaluate $\displaystyle\int_0^1 (4 + 3x^2)\,dx$.

*Solution.* Split with Property 2 and pull out the constant with Property 3:

$$\int_0^1 (4 + 3x^2)\,dx = \int_0^1 4\,dx + \int_0^1 3x^2\,dx = \int_0^1 4\,dx + 3\int_0^1 x^2\,dx.$$

By Property 1, $\int_0^1 4\,dx = 4(1 - 0) = 4$. Example 2 of Section 5.1 found $\int_0^1 x^2\,dx = \tfrac13$ (the parabola area). So

$$\int_0^1 (4 + 3x^2)\,dx = 4 + 3\cdot\tfrac13 = 5.$$

No limits were taken: every piece was already known. That is the whole point of the properties.

The next property glues integrals of the same function over adjacent intervals:

> **Property 5.**
> $$\int_a^c f(x)\,dx + \int_c^b f(x)\,dx = \int_a^b f(x)\,dx$$

Here $c$ is any intermediate (or even outside) point. The general proof is not easy, but for $f(x) \ge 0$ and $a < c < b$ it is the obvious statement of Figure 15: area from $a$ to $c$ plus area from $c$ to $b$ is the area from $a$ to $b$.

> **Figure 15 — Adding integrals over adjacent intervals.** A positive curve $y = f(x)$ over $[a, b]$ with a dividing point $c$ inside; the region from $a$ to $c$ and the region from $c$ to $b$ are shaded in two tones, together making the whole region.

```plot
{ "title": "Figure 15 — ∫ₐᶜ f + ∫ᶜᵇ f = ∫ₐᵇ f", "width": 440, "height": 280,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "1.5 + 0.8*sin(0.9*x) + 0.15*x", "domain": [1, 3.2]}, {"fn": "1.5 + 0.8*sin(0.9*x) + 0.15*x", "domain": [3.2, 5.2], "color": "#d9a400"}],
  "curves": [{"fn": "1.5 + 0.8*sin(0.9*x) + 0.15*x", "label": "y = f(x)"}],
  "annotations": [{"x": 1, "y": 0.15, "text": "a"}, {"x": 3.2, "y": 0.15, "text": "c"}, {"x": 5.2, "y": 0.15, "text": "b"}] }
```

### Example 7 — Subtracting over intervals

If $\int_0^{10} f(x)\,dx = 17$ and $\int_0^8 f(x)\,dx = 12$, find $\int_8^{10} f(x)\,dx$.

*Solution.* Property 5 with $a = 0$, $c = 8$, $b = 10$:

$$\int_0^8 f(x)\,dx + \int_8^{10} f(x)\,dx = \int_0^{10} f(x)\,dx,$$

so

$$\int_8^{10} f(x)\,dx = \int_0^{10} f(x)\,dx - \int_0^8 f(x)\,dx = 17 - 12 = 5.$$

This "big piece minus small piece" move is exactly how $F(b) - F(a)$ will appear in the Fundamental Theorem.

Properties 1–5 hold no matter how $a$, $b$, $c$ are ordered ($a < b$, $a = b$, or $a > b$). The next three compare sizes and need $a \le b$, because with reversed limits the sign of $\Delta x$ flips every inequality.

> **Comparison Properties of the Integral.** Assume $a \le b$.
> 6. If $f(x) \ge 0$ for $a \le x \le b$, then $\displaystyle\int_a^b f(x)\,dx \ge 0$.
> 7. If $f(x) \ge g(x)$ for $a \le x \le b$, then $\displaystyle\int_a^b f(x)\,dx \ge \int_a^b g(x)\,dx$.
> 8. If $m \le f(x) \le M$ for $a \le x \le b$, then
> $$m(b - a) \le \int_a^b f(x)\,dx \le M(b - a).$$

In Property 8, $m$ is any lower bound and $M$ any upper bound for $f$ on $[a, b]$, and $b - a$ is the length of the interval.

**Property 6**: when $f \ge 0$ the integral is an area, and areas are not negative; it can also be proved directly from the definition (Exercise 64). **Property 7**: a bigger function has a bigger integral; it follows from Properties 6 and 4 applied to $f - g \ge 0$. **Property 8** (Figure 16, for $f \ge 0$): if $f$ is continuous you may take $m$ and $M$ to be the absolute minimum and maximum of $f$ on $[a, b]$ (the Extreme Value Theorem guarantees they exist); then the area under $f$ is trapped between a short rectangle of height $m$ and a tall one of height $M$.

> **Figure 16 — $m(b - a) \le \int_a^b f(x)\,dx \le M(b - a)$.** A positive curve on $[a, b]$ lying between the horizontal lines $y = m$ (touching the curve's lowest point) and $y = M$ (touching its highest point); the rectangle of height $m$ is inside the region, the rectangle of height $M$ contains it.

```plot
{ "title": "Figure 16 — bounding an integral by rectangles", "width": 440, "height": 280,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[1,0],[5,0],[5,3.3],[1,3.3]], "color": "#d9a400", "opacity": 0.12}, {"polygon": [[1,0],[5,0],[5,1.3],[1,1.3]], "opacity": 0.3}],
  "curves": [{"fn": "2.3 + sin(1.2*x - 1)", "domain": [1, 5], "label": "y = f(x)"}],
  "lines": [{"type": "horizontal", "y": 3.3, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": 1.3, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 0.4, "y": 3.45, "text": "M"}, {"x": 0.4, "y": 1.45, "text": "m"}, {"x": 1, "y": -0.2, "text": "a"}, {"x": 5, "y": -0.2, "text": "b"}] }
```

**Proof of Property 8.** Since $m \le f(x) \le M$ on $[a, b]$, Property 7 (applied twice) gives

$$\int_a^b m\,dx \le \int_a^b f(x)\,dx \le \int_a^b M\,dx.$$

Evaluating the outer integrals by Property 1,

$$m(b - a) \le \int_a^b f(x)\,dx \le M(b - a). \qquad \blacksquare$$

Property 8 is the quick sanity check: a rough size estimate without the labour of the Midpoint Rule. It is also the seed of the Mean Value Theorem for Integrals (Section 6.5).

### Example 8 — A quick bound for a Gaussian integral

Use Property 8 to estimate $\displaystyle\int_0^1 e^{-x^2}\,dx$.

*Solution.* $f(x) = e^{-x^2}$ is decreasing on $[0, 1]$ (its derivative $-2xe^{-x^2}$ is $\le 0$ there), so its absolute maximum is at the left end, $M = f(0) = 1$, and its absolute minimum is at the right end, $m = f(1) = e^{-1}$. Property 8 with $b - a = 1$ gives

$$e^{-1}(1 - 0) \le \int_0^1 e^{-x^2}\,dx \le 1(1 - 0), \qquad\text{that is,}\qquad e^{-1} \le \int_0^1 e^{-x^2}\,dx \le 1.$$

Since $e^{-1} \approx 0.3679$, we can write

$$0.367 \le \int_0^1 e^{-x^2}\,dx \le 1.$$

(Rounding $0.3679$ *down* to $0.367$ keeps the inequality true.) In Figure 17 the integral is larger than the lower rectangle and smaller than the unit square.

This integral matters well beyond calculus class: $e^{-x^2}$ is the shape of the normal (Gaussian) density, and it has no elementary antiderivative, so bounds and numerical methods are the only way in. (Its true value is about $0.7468$.)

> **Figure 17 — $e^{-1} \le \int_0^1 e^{-x^2}\,dx \le 1$.** The curve $y = e^{-x^2}$ falling from $(0, 1)$ to $(1, 1/e)$; the region under it is shaded; the lines $y = 1$ and $y = 1/e$ mark the square of area 1 (above) and the rectangle of area $1/e$ (below).

```plot
{ "title": "Figure 17 — bounds for ∫₀¹ e^(−x²) dx", "width": 380, "height": 320,
  "xRange": [-0.2, 1.4], "yRange": [0, 1.2], "xStep": 0.5, "yStep": 0.25,
  "fills": [{"fn": "exp(-x*x)", "domain": [0, 1], "color": "#d6337a"}, {"polygon": [[0,0],[1,0],[1,0.3679],[0,0.3679]], "color": "#1f6fb2", "opacity": 0.3}],
  "curves": [{"fn": "exp(-x*x)", "domain": [0, 1.4], "label": "y = e^(−x²)"}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": 0.3679, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1.2, "y": 1.04, "text": "y = 1"}, {"x": 1.2, "y": 0.41, "text": "y = 1/e"}] }
```

---

## Summary of the section's tools

| Tool | When to use it |
|---|---|
| Definition 2 / Theorem 4 (right endpoints) | Evaluating an integral exactly from scratch; recognising a limit of sums as an integral |
| Geometry (net area) | Integrands that are lines, semicircles, absolute values |
| Midpoint Rule | A numerical approximation with fixed $n$ |
| Properties 1–5 | Assembling integrals from known pieces |
| Properties 6–8 | Bounding or comparing integrals without computing them |

---

*End of Unit 2 of Section 5.2. Unit 3 lists Exercises 1–71.*
