# Section 7.7 — Approximate Integration: Midpoint and Trapezoidal Rules

*Covers pp. 495–500 of the book (PDF pp. 523–528). Why we approximate integrals at all, the endpoint, Midpoint and Trapezoidal approximations, what the error tables reveal, and the error bounds (3) that tell you how large $n$ must be. Examples 1–3.*

---

## Two reasons you cannot always get an exact answer

The Fundamental Theorem turns $\int_a^b f(x)\,dx$ into $F(b) - F(a)$, but only if you can write down an antiderivative $F$. Two things can break this.

1. **No elementary antiderivative exists.** Section 7.5 warned you that functions like these have antiderivatives that cannot be expressed with the usual functions:
   $$\int_0^1 e^{x^2}\,dx \qquad\qquad \int_{-1}^{1} \sqrt{1 + x^3}\,dx$$
   The integrals are perfectly good numbers (the integrands are continuous), we just cannot reach them through $F(b) - F(a)$.
2. **There is no formula at all.** The function comes from measurements: a sensor reading every hour, a table of speeds, a graph on a screen (Example 5 in the next unit).

In both cases the answer is the same: estimate the integral numerically. This is not a second-class activity. Almost every integral computed in practice (option prices without closed forms, expected values in probability, areas from survey data) is computed this way, and the methods in this section are the ancestors of the routines inside every calculator and library.

---

## Riemann sums as approximations

You already own one method. The definite integral is a limit of Riemann sums, so any single Riemann sum is an approximation. Cut $[a, b]$ into $n$ equal subintervals of width

$$\Delta x = \frac{b - a}{n}$$

where $a$ and $b$ are the limits of integration and $n$ is the number of subintervals. The grid points are $x_i = a + i\,\Delta x$ for $i = 0, 1, \dots, n$ (so $x_0 = a$ and $x_n = b$). Then

$$\int_a^b f(x)\,dx \approx \sum_{i=1}^{n} f(x_i^*)\,\Delta x$$

where $x_i^*$ is a sample point you choose anywhere in the $i$th subinterval $[x_{i-1}, x_i]$, and $f(x_i^*)\,\Delta x$ is the area (height times width) of the $i$th rectangle.

Choosing the left endpoint, $x_i^* = x_{i-1}$, gives the **left endpoint approximation**:

> **(1)** $$\int_a^b f(x)\,dx \approx L_n = \sum_{i=1}^{n} f(x_{i-1})\,\Delta x$$

Choosing the right endpoint, $x_i^* = x_i$, gives the **right endpoint approximation**:

> **(2)** $$\int_a^b f(x)\,dx \approx R_n = \sum_{i=1}^{n} f(x_i)\,\Delta x$$

When $f(x) \ge 0$ the integral is an area and these sums are the total areas of the rectangles in Figure 1(a) and (b).

> **Figure 1 — (a) Left endpoint approximation.** A hump-shaped curve over $[x_0, x_4]$ with four rectangles, each as tall as the curve at its *left* edge. On the rising part the rectangles fall short of the curve; on the falling part they poke above it.

```plot
{ "title": "Figure 1(a) — Left endpoint approximation L₄", "width": 420, "height": 260, "xRange": [-0.1, 1.15], "yRange": [0, 1.4],
  "curves": [{"fn": "0.6 + 2.2*x - 2.4*x*x", "domain": [0, 1]}],
  "riemann": [{"fn": "0.6 + 2.2*x - 2.4*x*x", "domain": [0, 1], "n": 4, "rule": "left"}],
  "annotations": [{"x": 0, "y": -0.08, "text": "x₀"}, {"x": 0.25, "y": -0.08, "text": "x₁"}, {"x": 0.5, "y": -0.08, "text": "x₂"}, {"x": 0.75, "y": -0.08, "text": "x₃"}, {"x": 1, "y": -0.08, "text": "x₄"}] }
```

> **Figure 1 — (b) Right endpoint approximation.** The same curve; now each rectangle takes the height at its *right* edge, so the errors flip: under on the falling part, over on the rising part.

```plot
{ "title": "Figure 1(b) — Right endpoint approximation R₄", "width": 420, "height": 260, "xRange": [-0.1, 1.15], "yRange": [0, 1.4],
  "curves": [{"fn": "0.6 + 2.2*x - 2.4*x*x", "domain": [0, 1]}],
  "riemann": [{"fn": "0.6 + 2.2*x - 2.4*x*x", "domain": [0, 1], "n": 4, "rule": "right"}] }
```

In Section 5.2 you also met the **midpoint** choice, $x_i^* = \bar{x}_i$, the centre of each subinterval. Figure 1(c) suggests it does better than either endpoint: each rectangle overshoots on one side of its midpoint and undershoots on the other, and the two errors largely cancel.

> **Figure 1 — (c) Midpoint approximation.** Same curve; each rectangle's height is the curve's height at the midpoint $\bar{x}_i$ (dashed verticals in the book). The rectangle tops cross the curve in the middle of each strip.

```plot
{ "title": "Figure 1(c) — Midpoint approximation M₄", "width": 420, "height": 260, "xRange": [-0.1, 1.15], "yRange": [0, 1.4],
  "curves": [{"fn": "0.6 + 2.2*x - 2.4*x*x", "domain": [0, 1]}],
  "riemann": [{"fn": "0.6 + 2.2*x - 2.4*x*x", "domain": [0, 1], "n": 4, "rule": "mid"}],
  "lines": [{"type": "vertical", "x": 0.125, "color": "#1f6fb2", "dash": "4 4"}, {"type": "vertical", "x": 0.375, "color": "#1f6fb2", "dash": "4 4"}, {"type": "vertical", "x": 0.625, "color": "#1f6fb2", "dash": "4 4"}, {"type": "vertical", "x": 0.875, "color": "#1f6fb2", "dash": "4 4"}] }
```

> **Midpoint Rule.**
> $$\int_a^b f(x)\,dx \approx M_n = \Delta x\,\bigl[f(\bar{x}_1) + f(\bar{x}_2) + \cdots + f(\bar{x}_n)\bigr]$$
> where
> $$\Delta x = \frac{b - a}{n} \qquad\text{and}\qquad \bar{x}_i = \tfrac12 (x_{i-1} + x_i) = \text{midpoint of } [x_{i-1}, x_i]$$

Variables: $M_n$ is the midpoint approximation with $n$ subintervals; $\Delta x$ is the common width; $\bar{x}_i$ is the centre of the $i$th subinterval, whose endpoints are $x_{i-1}$ and $x_i$.

---

## The Trapezoidal Rule

Here is a second idea. $L_n$ and $R_n$ tend to err in opposite directions (look at Figure 1: where one is low the other is high). So average them:

$$\int_a^b f(x)\,dx \approx \frac12\left[\sum_{i=1}^n f(x_{i-1})\,\Delta x + \sum_{i=1}^n f(x_i)\,\Delta x\right] = \frac{\Delta x}{2}\left[\sum_{i=1}^n \bigl(f(x_{i-1}) + f(x_i)\bigr)\right]$$

Now write the sum out term by term:

$$= \frac{\Delta x}{2}\Bigl[\bigl(f(x_0) + f(x_1)\bigr) + \bigl(f(x_1) + f(x_2)\bigr) + \cdots + \bigl(f(x_{n-1}) + f(x_n)\bigr)\Bigr]$$

Every interior grid point $x_1, \dots, x_{n-1}$ appears in two neighbouring brackets, once as a right end and once as a left end, while $x_0$ and $x_n$ appear only once. Collecting:

$$= \frac{\Delta x}{2}\bigl[f(x_0) + 2f(x_1) + 2f(x_2) + \cdots + 2f(x_{n-1}) + f(x_n)\bigr]$$

> **Trapezoidal Rule.**
> $$\int_a^b f(x)\,dx \approx T_n = \frac{\Delta x}{2}\bigl[f(x_0) + 2f(x_1) + 2f(x_2) + \cdots + 2f(x_{n-1}) + f(x_n)\bigr]$$
> where $\Delta x = (b - a)/n$ and $x_i = a + i\,\Delta x$.

Variables: $T_n$ is the trapezoidal approximation with $n$ subintervals; $x_i$ is the $i$th grid point; the coefficient pattern is $1, 2, 2, \dots, 2, 1$.

Why "trapezoidal"? Over the $i$th subinterval, join the two points $(x_{i-1}, f(x_{i-1}))$ and $(x_i, f(x_i))$ by a straight segment. The region under that segment is a trapezoid with parallel sides $f(x_{i-1})$ and $f(x_i)$ and width $\Delta x$, so its area is

$$\Delta x\left(\frac{f(x_{i-1}) + f(x_i)}{2}\right) = \frac{\Delta x}{2}\bigl[f(x_{i-1}) + f(x_i)\bigr]$$

(width times average height). Adding these $n$ trapezoids gives exactly $T_n$. So the Trapezoidal Rule replaces the curve by the polygonal path through the data points, which is also why it is the natural method when all you have is a table of values.

> **Figure 2 — Trapezoidal approximation.** The same hump-shaped curve over $[x_0, x_4]$; above each subinterval a trapezoid whose slanted top joins the two points of the curve at the subinterval's ends. Under the concave-down hump every chord lies below the curve, so each trapezoid is slightly too small.

```plot
{ "title": "Figure 2 — Trapezoidal approximation T₄", "width": 420, "height": 260, "xRange": [-0.1, 1.15], "yRange": [0, 1.4],
  "fills": [{"polygon": [[0,0],[0,0.6],[0.25,1],[0.25,0]], "opacity": 0.3}, {"polygon": [[0.25,0],[0.25,1],[0.5,1.1],[0.5,0]], "opacity": 0.3}, {"polygon": [[0.5,0],[0.5,1.1],[0.75,0.9],[0.75,0]], "opacity": 0.3}, {"polygon": [[0.75,0],[0.75,0.9],[1,0.4],[1,0]], "opacity": 0.3}],
  "curves": [{"fn": "0.6 + 2.2*x - 2.4*x*x", "domain": [0, 1]}, {"data": [[0,0.6],[0.25,1],[0.5,1.1],[0.75,0.9],[1,0.4]], "mode": "line", "color": "#1f6fb2", "width": 1.5}],
  "points": [{"x": 0, "y": 0.6}, {"x": 0.25, "y": 1}, {"x": 0.5, "y": 1.1}, {"x": 0.75, "y": 0.9}, {"x": 1, "y": 0.4}] }
```

### Example 1 — Trapezoidal and Midpoint Rules for $\int_1^2 dx/x$

Use (a) the Trapezoidal Rule and (b) the Midpoint Rule with $n = 5$ to approximate $\displaystyle\int_1^2 \frac{1}{x}\,dx$.

*Solution.* (a) Here $a = 1$, $b = 2$, $n = 5$, so $\Delta x = (2 - 1)/5 = 0.2$ and the grid points are $1, 1.2, 1.4, 1.6, 1.8, 2$. The Trapezoidal Rule gives

$$\int_1^2 \frac{1}{x}\,dx \approx T_5 = \frac{0.2}{2}\bigl[f(1) + 2f(1.2) + 2f(1.4) + 2f(1.6) + 2f(1.8) + f(2)\bigr]$$

$$= 0.1\left(\frac11 + \frac{2}{1.2} + \frac{2}{1.4} + \frac{2}{1.6} + \frac{2}{1.8} + \frac12\right) \approx 0.695635$$

Notice the $\tfrac{\Delta x}{2} = 0.1$ out front; forgetting to halve is the single most common slip with this rule.

> **Figure 3 — The trapezoids for $T_5$.** The curve $y = 1/x$ on $[1, 2]$ with five shaded trapezoids. Because $1/x$ is concave up, every chord sits above the curve and each trapezoid is a little too big; the overshoot is barely visible.

```plot
{ "title": "Figure 3 — T₅ for y = 1/x on [1, 2]", "width": 440, "height": 280, "xRange": [0.8, 2.2], "yRange": [0, 1.15],
  "fills": [{"polygon": [[1,0],[1,1],[1.2,0.8333],[1.2,0]], "opacity": 0.3}, {"polygon": [[1.2,0],[1.2,0.8333],[1.4,0.7143],[1.4,0]], "opacity": 0.3}, {"polygon": [[1.4,0],[1.4,0.7143],[1.6,0.625],[1.6,0]], "opacity": 0.3}, {"polygon": [[1.6,0],[1.6,0.625],[1.8,0.5556],[1.8,0]], "opacity": 0.3}, {"polygon": [[1.8,0],[1.8,0.5556],[2,0.5],[2,0]], "opacity": 0.3}],
  "curves": [{"fn": "1/x", "domain": [0.85, 2.15], "label": "y = 1/x"}, {"data": [[1,1],[1.2,0.8333],[1.4,0.7143],[1.6,0.625],[1.8,0.5556],[2,0.5]], "mode": "line", "color": "#1f6fb2", "width": 1.2}] }
```

(b) The midpoints of the five subintervals are $1.1, 1.3, 1.5, 1.7, 1.9$, so

$$\int_1^2 \frac{1}{x}\,dx \approx M_5 = \Delta x\bigl[f(1.1) + f(1.3) + f(1.5) + f(1.7) + f(1.9)\bigr]$$

$$= \frac15\left(\frac{1}{1.1} + \frac{1}{1.3} + \frac{1}{1.5} + \frac{1}{1.7} + \frac{1}{1.9}\right) \approx 0.691908$$

> **Figure 4 — The rectangles for $M_5$.** The curve $y = 1/x$ on $[1, 2]$ with five rectangles, each as tall as the curve at the midpoint of its base. Each rectangle top crosses the curve at the centre of its strip.

```plot
{ "title": "Figure 4 — M₅ for y = 1/x on [1, 2]", "width": 440, "height": 280, "xRange": [0.8, 2.2], "yRange": [0, 1.15],
  "curves": [{"fn": "1/x", "domain": [0.85, 2.15], "label": "y = 1/x"}],
  "riemann": [{"fn": "1/x", "domain": [1, 2], "n": 5, "rule": "mid"}] }
```

---

## Measuring the error

Example 1 was chosen because we *can* compute the integral exactly, so we can grade the approximations:

$$\int_1^2 \frac1x\,dx = \ln x\,\Big]_1^2 = \ln 2 = 0.693147\ldots$$

The **error** of an approximation is what you must *add* to the approximation to get the true value:

$$\int_a^b f(x)\,dx = \text{approximation} + \text{error}$$

In general

$$E_T = \int_a^b f(x)\,dx - T_n \qquad\text{and}\qquad E_M = \int_a^b f(x)\,dx - M_n$$

where $E_T$ and $E_M$ are the errors of the Trapezoidal and Midpoint approximations. So in Example 1, with $n = 5$,

$$E_T = 0.693147 - 0.695635 \approx -0.002488 \qquad\text{and}\qquad E_M = 0.693147 - 0.691908 \approx 0.001239$$

Mind the sign convention: a *positive* error means the approximation was too *small* (an underestimate), a negative one that it was too large. The two rules err in opposite directions, exactly as Figures 3 and 4 suggest: for the concave-up $1/x$ the chords lie above the curve (trapezoids too big), while the midpoint rectangles come out slightly too small in net.

**Table — Approximations to $\int_1^2 \frac{1}{x}\,dx$**

| $n$ | $L_n$ | $R_n$ | $T_n$ | $M_n$ |
|---|---|---|---|---|
| 5 | 0.745635 | 0.645635 | 0.695635 | 0.691908 |
| 10 | 0.718771 | 0.668771 | 0.693771 | 0.692835 |
| 20 | 0.705803 | 0.680803 | 0.693303 | 0.693069 |

**Table — Corresponding errors**

| $n$ | $E_L$ | $E_R$ | $E_T$ | $E_M$ |
|---|---|---|---|---|
| 5 | −0.052488 | 0.047512 | −0.002488 | 0.001239 |
| 10 | −0.025624 | 0.024376 | −0.000624 | 0.000312 |
| 20 | −0.012656 | 0.012344 | −0.000156 | 0.000078 |

(The book's TEC Module 5.2/7.7 lets you run these comparisons interactively.) Read the tables slowly; they hold five lessons, and the margin note in the book adds that these patterns hold for most well-behaved integrands, not just this one.

1. **Larger $n$ helps every method.** The caveat: enormous $n$ means enormous numbers of arithmetic operations, and round-off error can accumulate.
2. **Endpoint errors have opposite signs and halve when $n$ doubles.** $0.0525 \to 0.0256 \to 0.0127$: error proportional to $1/n$. That is slow; ten times the work buys one more correct digit.
3. **Trapezoidal and Midpoint are far more accurate** than the endpoint rules, at essentially the same cost (one function evaluation per point).
4. **$E_T$ and $E_M$ have opposite signs and drop by about 4 when $n$ doubles.** $0.002488 \to 0.000624 \to 0.000156$: error proportional to $1/n^2$. Ten times the work buys two more digits.
5. **$|E_M| \approx \tfrac12 |E_T|$.** The midpoint rule is roughly twice as accurate as the trapezoidal rule for the same $n$.

Observations 4 and 5 together hint at something clever: since $E_T \approx -2E_M$, the combination $\tfrac13 T_n + \tfrac23 M_n$ should cancel most of the error. That combination turns out to be Simpson's Rule (next unit).

### Why the midpoint beats the trapezoid

> **Figure 5 — Midpoint vs. trapezoid on one strip.** Two copies of a single subinterval $[x_{i-1}, x_i]$ under a concave-down curve, with $\bar{x}_i$ the midpoint and $P$ the point of the curve above it. *Left:* the trapezoid $ABCD$ whose top $BC$ is the tangent line at $P$; *right:* the trapezoid $AQRD$ whose top $QR$ is the chord joining the curve's endpoints. The thin sliver between curve and tangent (midpoint error, red in the book) is visibly smaller than the sliver between curve and chord (trapezoidal error, blue in the book).

```plot
{ "title": "Figure 5 — Tangent trapezoid ABCD (midpoint) vs. chord trapezoid AQRD", "width": 460, "height": 300, "xRange": [0, 3], "yRange": [0, 3.6],
  "fills": [{"polygon": [[0.5,0],[0.5,1.25],[2.5,3.25],[2.5,0]], "color": "#c0392b", "opacity": 0.12}, {"polygon": [[0.5,0],[0.5,0.9167],[2.5,2.9167],[2.5,0]], "color": "#1f6fb2", "opacity": 0.18}],
  "curves": [{"fn": "3 - (x-3)^2/3", "domain": [0.2, 2.8]}, {"fn": "2.25 + (x - 1.5)", "domain": [0.5, 2.5], "color": "#c0392b", "width": 1.5, "label": "tangent at P"}, {"fn": "0.9167 + (x - 0.5)", "domain": [0.5, 2.5], "color": "#1f6fb2", "width": 1.5, "label": "chord QR"}],
  "lines": [{"type": "vertical", "x": 1.5, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 1.5, "y": 2.25, "label": "P"}, {"x": 0.5, "y": 0, "label": "A"}, {"x": 0.5, "y": 1.25, "label": "B"}, {"x": 2.5, "y": 3.25, "label": "C"}, {"x": 2.5, "y": 0, "label": "D"}, {"x": 0.5, "y": 0.9167, "label": "Q"}, {"x": 2.5, "y": 2.9167, "label": "R"}],
  "annotations": [{"x": 0.5, "y": -0.2, "text": "xᵢ₋₁"}, {"x": 1.5, "y": -0.2, "text": "x̄ᵢ"}, {"x": 2.5, "y": -0.2, "text": "xᵢ"}] }
```

The key geometric fact: the midpoint rectangle and the tangent trapezoid $ABCD$ have the *same area*. The tangent line at $P$ passes through the top-centre of the rectangle, so it cuts off a triangle on one side and adds a congruent triangle on the other; the average height of $ABCD$ is still $f(\bar{x}_i)$. Now compare the slivers: the tangent hugs the curve near $P$ and only drifts away quadratically, while the chord is pinned to the curve only at the ends and sags (here) all the way across. That is why the midpoint error is smaller, and also why the two errors have opposite signs: for a concave-down curve the tangent lies above the curve, the chord below.

---

## Error bounds

The tables are evidence; the following estimates are the guarantee. They are proved in numerical analysis courses. Their shape matches what you have seen: the $n^2$ in the denominator is Observation 4 (doubling $n$ divides $n^2$ by $(2n)^2/n^2 = 4$), and the presence of $f''$ is Figure 5 in formula form, since $f''$ measures how fast the slope changes, that is, how much the graph bends away from straight lines. A straight-line function ($f'' = 0$) is integrated exactly by both rules.

> **(3) Error Bounds.** Suppose $|f''(x)| \le K$ for $a \le x \le b$. If $E_T$ and $E_M$ are the errors in the Trapezoidal and Midpoint Rules, then
> $$|E_T| \le \frac{K(b - a)^3}{12n^2} \qquad\text{and}\qquad |E_M| \le \frac{K(b - a)^3}{24n^2}$$

Variables: $K$ is any upper bound for the size of the second derivative $|f''(x)|$ on the whole interval; $a$ and $b$ are the limits of integration, so $b - a$ is the interval's length; $n$ is the number of subintervals; $E_T$, $E_M$ are the actual errors. Note the $12$ versus $24$: the guaranteed bound for the midpoint rule is half the trapezoidal one, matching Observation 5.

**Applying (3) to Example 1.** With $f(x) = 1/x$ we have $f'(x) = -1/x^2$ and $f''(x) = 2/x^3$. On $1 \le x \le 2$ we have $1/x \le 1$, so

$$|f''(x)| = \left|\frac{2}{x^3}\right| \le \frac{2}{1^3} = 2$$

Take $K = 2$, $a = 1$, $b = 2$, $n = 5$:

$$|E_T| \le \frac{2(2 - 1)^3}{12(5)^2} = \frac{1}{150} \approx 0.006667$$

The actual error was about $0.002488$, less than half the bound. That is normal: (3) is a worst-case guarantee, not a prediction.

A margin note in the book makes a point worth internalising: $K$ may be *any* number at least as large as every value of $|f''(x)|$ on $[a, b]$; you do not need the least such number. But the smaller (sharper) the $K$ you can justify, the better the bound. In practice: find where $|f''|$ is largest (often at an endpoint, by monotonicity), and do not lazily overestimate.

### Example 2 — How large must $n$ be?

How large should we take $n$ in order to guarantee that the Trapezoidal and Midpoint Rule approximations for $\displaystyle\int_1^2 (1/x)\,dx$ are accurate to within $0.0001$?

*Solution.* From the calculation above, $|f''(x)| \le 2$ on $[1, 2]$, so take $K = 2$, $a = 1$, $b = 2$ in (3). "Accurate to within $0.0001$" means the size of the error must be less than $0.0001$. It is enough to make the *bound* that small, so choose $n$ with

$$\frac{2(1)^3}{12n^2} < 0.0001$$

Solve for $n$:

$$n^2 > \frac{2}{12(0.0001)} \qquad\Longrightarrow\qquad n > \frac{1}{\sqrt{0.0006}} \approx 40.8$$

Since $n$ must be a whole number, $n = 41$ guarantees the accuracy for the Trapezoidal Rule.

For the Midpoint Rule the same reasoning with $24$ in place of $12$ gives

$$\frac{2(1)^3}{24n^2} < 0.0001 \qquad\Longrightarrow\qquad n > \frac{1}{\sqrt{0.0012}} \approx 29$$

so $n = 29$ suffices for the Midpoint Rule.

The book's margin note is the logical point to absorb: a smaller $n$ may well work in fact (the actual errors are smaller than the bounds), but $41$ is the smallest value for which the *bound* certifies the accuracy. Questions phrased "guarantee" are always about the bound. Also: always round *up* to the next integer, never to the nearest.

### Example 3 — Midpoint Rule for $\int_0^1 e^{x^2}dx$, with an error bound

(a) Use the Midpoint Rule with $n = 10$ to approximate $\displaystyle\int_0^1 e^{x^2}\,dx$.
(b) Give an upper bound for the error involved in this approximation.

*Solution.* (a) Here $a = 0$, $b = 1$, $n = 10$, so $\Delta x = 0.1$ and the midpoints are $0.05, 0.15, \dots, 0.95$:

$$\int_0^1 e^{x^2}\,dx \approx \Delta x\bigl[f(0.05) + f(0.15) + \cdots + f(0.85) + f(0.95)\bigr]$$

$$= 0.1\bigl[e^{0.0025} + e^{0.0225} + e^{0.0625} + e^{0.1225} + e^{0.2025} + e^{0.3025} + e^{0.4225} + e^{0.5625} + e^{0.7225} + e^{0.9025}\bigr] \approx 1.460393$$

(each exponent is a midpoint squared, e.g. $0.05^2 = 0.0025$).

> **Figure 6 — $M_{10}$ for $y = e^{x^2}$.** The rising, concave-up curve $y = e^{x^2}$ on $[0, 1]$ (from height $1$ up to $e \approx 2.72$) with ten midpoint rectangles; the rectangles track the curve so closely that the gaps are slivers.

```plot
{ "title": "Figure 6 — M₁₀ for y = e^(x²)", "width": 440, "height": 300, "xRange": [-0.05, 1.1], "yRange": [0, 3],
  "curves": [{"fn": "exp(x*x)", "domain": [0, 1.05], "label": "y = e^(x²)"}],
  "riemann": [{"fn": "exp(x*x)", "domain": [0, 1], "n": 10, "rule": "mid"}] }
```

(b) Differentiate twice: $f(x) = e^{x^2}$, $f'(x) = 2xe^{x^2}$, and by the Product Rule

$$f''(x) = 2e^{x^2} + 2x\cdot 2xe^{x^2} = (2 + 4x^2)e^{x^2}$$

On $0 \le x \le 1$ we have $x^2 \le 1$, so both factors are largest at $x = 1$:

$$0 \le f''(x) = (2 + 4x^2)e^{x^2} \le 6e$$

Take $K = 6e$, $a = 0$, $b = 1$, $n = 10$ in (3):

$$|E_M| \le \frac{6e(1)^3}{24(10)^2} = \frac{e}{400} \approx 0.007$$

Margin note, in substance: error bounds are worst-case ceilings. The actual error here is only about $0.0023$.

Notice that this time we have no exact value to compare against. That is the whole point of an error bound: it certifies an approximation to an integral you *cannot* evaluate. Here it tells you $\int_0^1 e^{x^2}dx$ lies within $0.007$ of $1.460393$, which is information you could get no other way. (Integrals of $e^{-x^2}$ of exactly this kind are what the normal-distribution tables in statistics are built from.)

---

*End of Unit 1 of Section 7.7. Unit 2 covers Simpson's Rule, its error bound (4), and integrating data (Examples 4–7).*
