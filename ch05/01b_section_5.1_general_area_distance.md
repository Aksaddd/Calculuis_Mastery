# Section 5.1 — Areas and Distances: General Regions and the Distance Problem

*Covers pp. 358–363 of the book (PDF pp. 386–391). This unit turns the $y = x^2$ computation into a definition of area for any continuous $f \ge 0$, introduces sample points and sigma notation, then shows that distance travelled is the same kind of limit. Definition 2, Equations 3–5, Examples 3–4, Figures 10–16.*

---

## From one parabola to any region

Take the general region $S$ of Figure 1: under the graph of a continuous $f \ge 0$ between $x = a$ and $x = b$. Cut it into $n$ vertical strips $S_1, S_2, \dots, S_n$ of **equal width** (Figure 10).

> **Figure 10 — $S$ cut into $n$ strips.** The region under $y = f(x)$ on $[a, b]$ divided by vertical lines at $x_1, x_2, x_3, \dots, x_{n-1}$ into strips $S_1, S_2, S_3, \dots, S_i, \dots, S_n$; the $i$th strip sits over $[x_{i-1}, x_i]$.

```plot
{ "title": "Figure 10 — strips S₁, S₂, …, Sₙ of equal width", "width": 480, "height": 300,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "color": "#24603a", "label": "y = f(x)"}],
  "fills": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "domain": [1, 5]}],
  "lines": [{"type": "vertical", "x": 1, "color": "#555"}, {"type": "vertical", "x": 1.5, "color": "#555"},
            {"type": "vertical", "x": 2, "color": "#555"}, {"type": "vertical", "x": 2.5, "color": "#555"},
            {"type": "vertical", "x": 3, "color": "#555"}, {"type": "vertical", "x": 3.5, "color": "#555"},
            {"type": "vertical", "x": 4, "color": "#555"}, {"type": "vertical", "x": 4.5, "color": "#555"},
            {"type": "vertical", "x": 5, "color": "#555"}],
  "annotations": [{"x": 1.25, "y": 0.4, "text": "S₁"}, {"x": 1.75, "y": 0.4, "text": "S₂"},
                  {"x": 2.25, "y": 0.4, "text": "S₃"}, {"x": 3.75, "y": 0.4, "text": "Sᵢ"},
                  {"x": 4.75, "y": 0.4, "text": "Sₙ"}, {"x": 1, "y": -0.25, "text": "a"}, {"x": 5, "y": -0.25, "text": "b"}] }
```

**The bookkeeping.** The interval $[a, b]$ has length $b - a$, so each strip has width

$$\Delta x = \frac{b - a}{n}$$

where $a$ and $b$ are the ends of the interval and $n$ is the number of strips. The strips split $[a,b]$ into the subintervals

$$[x_0, x_1],\ [x_1, x_2],\ [x_2, x_3],\ \dots,\ [x_{n-1}, x_n], \qquad x_0 = a,\ x_n = b,$$

and the **right endpoints** are

$$x_1 = a + \Delta x,\quad x_2 = a + 2\,\Delta x,\quad x_3 = a + 3\,\Delta x,\quad \dots,\quad x_i = a + i\,\Delta x.$$

*Commentary.* The formula $x_i = a + i\,\Delta x$ is the single most useful line in this chapter. Whenever you have to write a Riemann sum as a limit, write down $\Delta x$ and $x_i$ first; everything else is substitution.

Approximate the $i$th strip $S_i$ by a rectangle of width $\Delta x$ and height $f(x_i)$, the value at the right endpoint (Figure 11). Its area is $f(x_i)\,\Delta x$, and the total is

$$R_n = f(x_1)\,\Delta x + f(x_2)\,\Delta x + \cdots + f(x_n)\,\Delta x$$

> **Figure 11 — The $i$th rectangle.** Over each subinterval $[x_{i-1}, x_i]$ of width $\Delta x$ stands a rectangle of height $f(x_i)$, the curve's height at the right end.

```plot
{ "title": "Figure 11 — rectangle of width Δx and height f(xᵢ)", "width": 480, "height": 300,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "color": "#24603a", "label": "y = f(x)"}],
  "riemann": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "domain": [1, 5], "n": 8, "rule": "right"}],
  "annotations": [{"x": 1, "y": -0.25, "text": "a"}, {"x": 5, "y": -0.25, "text": "b"},
                  {"x": 3.25, "y": 3.6, "text": "Δx"}] }
```

Figure 12 shows the approximation for $n = 2, 4, 8, 12$: it visibly improves as $n \to \infty$. That motivates the definition.

> **Figure 12 — Right-endpoint approximations with $n = 2, 4, 8, 12$.** Four copies of the region under $y = f(x)$ on $[a, b]$; the rectangles hug the curve more and more closely as $n$ grows.

```plot
{ "title": "Figure 12(a) — n = 2", "width": 300, "height": 230,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "color": "#24603a"}],
  "riemann": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "domain": [1, 5], "n": 2, "rule": "right"}] }
```

```plot
{ "title": "Figure 12(b) — n = 4", "width": 300, "height": 230,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "color": "#24603a"}],
  "riemann": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "domain": [1, 5], "n": 4, "rule": "right"}] }
```

```plot
{ "title": "Figure 12(c) — n = 8", "width": 300, "height": 230,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "color": "#24603a"}],
  "riemann": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "domain": [1, 5], "n": 8, "rule": "right"}] }
```

```plot
{ "title": "Figure 12(d) — n = 12", "width": 300, "height": 230,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "color": "#24603a"}],
  "riemann": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "domain": [1, 5], "n": 12, "rule": "right"}] }
```

> **Definition 2 — Area.** The **area** $A$ of the region $S$ under the graph of a continuous function $f$ is the limit of the sum of the areas of approximating rectangles:
> $$A = \lim_{n\to\infty} R_n = \lim_{n\to\infty}\big[f(x_1)\,\Delta x + f(x_2)\,\Delta x + \cdots + f(x_n)\,\Delta x\big]$$
> Here $n$ is the number of rectangles, $\Delta x = (b-a)/n$ is their common width, and $x_i = a + i\,\Delta x$ is the right endpoint of the $i$th subinterval.

Because $f$ is continuous, this limit can be proved always to exist. It can also be shown that **left endpoints give the same value**:

> **Equation 3 — Area with left endpoints.**
> $$A = \lim_{n\to\infty} L_n = \lim_{n\to\infty}\big[f(x_0)\,\Delta x + f(x_1)\,\Delta x + \cdots + f(x_{n-1})\,\Delta x\big]$$
> Here $x_{i-1} = a + (i-1)\,\Delta x$ is the left endpoint of the $i$th subinterval.

### Sample points

Nothing forces the height to come from an endpoint. Pick **any** number $x_i^*$ in the $i$th subinterval $[x_{i-1}, x_i]$ and use $f(x_i^*)$ as the height. The numbers $x_1^*, x_2^*, \dots, x_n^*$ are called **sample points** (Figure 13).

> **Equation 4 — Area with arbitrary sample points.**
> $$A = \lim_{n\to\infty}\big[f(x_1^*)\,\Delta x + f(x_2^*)\,\Delta x + \cdots + f(x_n^*)\,\Delta x\big]$$
> Here $x_i^*$ is any point of the $i$th subinterval $[x_{i-1}, x_i]$, and $\Delta x$ is the subinterval width.

> **Figure 13 — Rectangles with sample points that are not endpoints.** Over each subinterval the height of the rectangle is $f(x_i^*)$ for some interior point $x_i^*$, so each rectangle crosses the curve somewhere along its top edge.

```plot
{ "title": "Figure 13 — heights f(xᵢ*) at sample points x₁*, …, x₄*", "width": 480, "height": 300,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1.6 + 0.9*sin(0.9*x) + 0.2*x", "color": "#24603a", "label": "y = f(x)"}],
  "fills": [{"polygon": [[1,0],[2,0],[2,2.689],[1,2.689]], "opacity": 0.3},
            {"polygon": [[2,0],[3,0],[3,2.728],[2,2.728]], "opacity": 0.3},
            {"polygon": [[3,0],[4,0],[4,2.292],[3,2.292]], "opacity": 0.3},
            {"polygon": [[4,0],[5,0],[5,1.763],[4,1.763]], "opacity": 0.3}],
  "points": [{"x": 1.3, "y": 2.689}, {"x": 2.7, "y": 2.728}, {"x": 3.5, "y": 2.292}, {"x": 4.6, "y": 1.763}],
  "lines": [{"type": "vertical", "x": 1.3, "color": "#888", "dash": "3 3"}, {"type": "vertical", "x": 2.7, "color": "#888", "dash": "3 3"},
            {"type": "vertical", "x": 3.5, "color": "#888", "dash": "3 3"}, {"type": "vertical", "x": 4.6, "color": "#888", "dash": "3 3"}],
  "annotations": [{"x": 1.3, "y": -0.25, "text": "x₁*"}, {"x": 2.7, "y": -0.25, "text": "x₂*"},
                  {"x": 3.5, "y": -0.25, "text": "x₃*"}, {"x": 4.6, "y": -0.25, "text": "x₄*"}] }
```

*Commentary.* The freedom to choose sample points is what makes the definition robust — and practically useful. Two choices will matter later: **midpoints** (the Midpoint Rule of Section 7.7, usually far more accurate than either endpoint rule), and the points where $f$ takes its minimum or maximum on each subinterval, which give the *lower* and *upper* sums that sandwich the area. Stewart's margin: *the area is the number that is smaller than all upper sums and larger than all lower sums.*

### Sigma notation

Sums with many terms are written compactly with the Greek capital sigma:

$$\sum_{i=1}^{n} f(x_i)\,\Delta x = f(x_1)\,\Delta x + f(x_2)\,\Delta x + \cdots + f(x_n)\,\Delta x$$

Read it as: $\sum$ means "add"; the index $i$ **starts** at the value under the sigma (here $1$, in general some $m$) and **ends** at the value on top ($n$); and $f(x_i)\,\Delta x$ is the term that is added for each $i$. (Appendix E has practice if this is new.)

In this notation, Equations 2, 3 and 4 become

$$A = \lim_{n\to\infty}\sum_{i=1}^{n} f(x_i)\,\Delta x, \qquad A = \lim_{n\to\infty}\sum_{i=1}^{n} f(x_{i-1})\,\Delta x, \qquad A = \lim_{n\to\infty}\sum_{i=1}^{n} f(x_i^*)\,\Delta x$$

and Formula 1 (the sum of squares) reads

$$\sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}$$

where $i$ is the summation index running over the integers $1, 2, \dots, n$.

---

### Example 3 — The area under $y = e^{-x}$ on $[0, 2]$

Let $A$ be the area of the region under $f(x) = e^{-x}$ between $x = 0$ and $x = 2$.

(a) Using right endpoints, write $A$ as a limit. Do not evaluate the limit.

(b) Estimate $A$ using midpoints as sample points, first with four subintervals and then with ten.

*Solution.* **(a)** With $a = 0$ and $b = 2$, the width is

$$\Delta x = \frac{2 - 0}{n} = \frac2n$$

so the right endpoints are $x_1 = 2/n,\ x_2 = 4/n,\ x_3 = 6/n,\ \dots,\ x_i = 2i/n,\ \dots,\ x_n = 2n/n$. The rectangle sum is

$$R_n = f(x_1)\,\Delta x + \cdots + f(x_n)\,\Delta x = e^{-x_1}\Delta x + \cdots + e^{-x_n}\Delta x = e^{-2/n}\left(\frac2n\right) + e^{-4/n}\left(\frac2n\right) + \cdots + e^{-2n/n}\left(\frac2n\right)$$

By Definition 2,

$$A = \lim_{n\to\infty} R_n = \lim_{n\to\infty}\frac2n\left(e^{-2/n} + e^{-4/n} + e^{-6/n} + \cdots + e^{-2n/n}\right) = \lim_{n\to\infty}\frac2n\sum_{i=1}^{n} e^{-2i/n}$$

This limit is awkward by hand (a CAS handles it — see Exercise 24), and Section 5.3 will give $A$ far more easily.

*Commentary.* It is not actually hopeless by hand: $\sum_{i=1}^n r^i$ with $r = e^{-2/n}$ is a **geometric sum**, $\dfrac{r(1 - r^n)}{1 - r}$, and $r^n = e^{-2}$. Then $\dfrac{2}{n}\cdot\dfrac{r}{1-r} \to 1$ (use $1 - e^{-h} \approx h$ with $h = 2/n$), so $A = 1 - e^{-2} \approx 0.8647$. Keep this in mind when you do Exercise 24.

**(b)** With $n = 4$, $\Delta x = 0.5$ and the subintervals are $[0, 0.5], [0.5, 1], [1, 1.5], [1.5, 2]$, whose midpoints are $x_1^* = 0.25,\ x_2^* = 0.75,\ x_3^* = 1.25,\ x_4^* = 1.75$. The four rectangles (Figure 14) have total area

$$M_4 = \sum_{i=1}^{4} f(x_i^*)\,\Delta x = f(0.25)\,\Delta x + f(0.75)\,\Delta x + f(1.25)\,\Delta x + f(1.75)\,\Delta x$$

$$= e^{-0.25}(0.5) + e^{-0.75}(0.5) + e^{-1.25}(0.5) + e^{-1.75}(0.5) = \tfrac12\left(e^{-0.25} + e^{-0.75} + e^{-1.25} + e^{-1.75}\right) \approx 0.8557$$

So $A \approx 0.8557$.

> **Figure 14 — Four midpoint rectangles under $y = e^{-x}$.** The curve $y = e^{-x}$ decreasing from $1$ at $x = 0$; four rectangles of width $0.5$ on $[0, 2]$ whose heights are the curve's values at $0.25, 0.75, 1.25, 1.75$.

```plot
{ "title": "Figure 14 — M₄ ≈ 0.8557 for y = e^(−x)", "width": 400, "height": 280,
  "xRange": [0, 2.3], "yRange": [0, 1.15], "xStep": 0.5, "yStep": 0.25,
  "curves": [{"fn": "exp(-x)", "color": "#24603a", "label": "y = e^(−x)"}],
  "riemann": [{"fn": "exp(-x)", "domain": [0, 2], "n": 4, "rule": "mid"}] }
```

With $n = 10$ the subintervals are $[0, 0.2], [0.2, 0.4], \dots, [1.8, 2]$ with midpoints $0.1, 0.3, 0.5, \dots, 1.9$, so

$$A \approx M_{10} = f(0.1)\,\Delta x + f(0.3)\,\Delta x + \cdots + f(1.9)\,\Delta x = 0.2\left(e^{-0.1} + e^{-0.3} + e^{-0.5} + \cdots + e^{-1.9}\right) \approx 0.8632$$

Figure 15 suggests this is a better estimate than $M_4$. ∎

> **Figure 15 — Ten midpoint rectangles under $y = e^{-x}$.** Same curve, ten rectangles of width $0.2$ with heights at the midpoints $0.1, 0.3, \dots, 1.9$; the fit is visibly tighter than in Figure 14.

```plot
{ "title": "Figure 15 — M₁₀ ≈ 0.8632 for y = e^(−x)", "width": 400, "height": 280,
  "xRange": [0, 2.3], "yRange": [0, 1.15], "xStep": 0.5, "yStep": 0.25,
  "curves": [{"fn": "exp(-x)", "color": "#24603a", "label": "y = e^(−x)"}],
  "riemann": [{"fn": "exp(-x)", "domain": [0, 2], "n": 10, "rule": "mid"}] }
```

*Commentary.* The exact value is $1 - e^{-2} \approx 0.86466$, so the errors are about $0.0090$ for $M_4$ and $0.0015$ for $M_{10}$. Going from $4$ to $10$ subintervals ($2.5$ times as many) cut the error by roughly $2.5^2 \approx 6$. That "error $\propto 1/n^2$" behaviour of midpoint sums, versus "error $\propto 1/n$" for endpoint sums, is proved in Section 7.7 and is why numerical integration in practice never uses plain left or right sums.

---

## The Distance Problem

**The problem.** Find the distance travelled by an object over a time period when its velocity is known at every moment. (This is the **inverse** of the velocity problem of Section 2.1: there we had positions and wanted velocity; now we have velocity and want distance.) For constant velocity it is trivial:

$$\text{distance} = \text{velocity} \times \text{time}$$

When the velocity varies, it is not. The next example shows how to proceed.

### Example 4 — Estimating distance from speedometer readings

The odometer of a car is broken. To estimate the distance driven over a 30-second interval we read the speedometer every five seconds:

**Table — Speedometer readings (mi/h)**

| Time (s) | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
|---|---|---|---|---|---|---|---|
| Velocity (mi/h) | 17 | 21 | 24 | 29 | 32 | 31 | 28 |

*Solution.* **Consistent units first.** Time is in seconds, so convert velocities to ft/s using $1 \text{ mi/h} = \tfrac{5280}{3600}$ ft/s (5280 feet per mile, 3600 seconds per hour), and round:

**Table — The same readings in ft/s**

| Time (s) | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
|---|---|---|---|---|---|---|---|
| Velocity (ft/s) | 25 | 31 | 35 | 43 | 47 | 46 | 41 |

**Left-endpoint estimate.** Over the first five seconds the velocity barely changes, so treat it as constant at its initial value, $25$ ft/s:

$$25 \text{ ft/s} \times 5 \text{ s} = 125 \text{ ft}$$

For $5 \le t \le 10$ use the velocity at $t = 5$:

$$31 \text{ ft/s} \times 5 \text{ s} = 155 \text{ ft}$$

Doing the same on every interval and adding,

$$(25 \times 5) + (31 \times 5) + (35 \times 5) + (43 \times 5) + (47 \times 5) + (46 \times 5) = 5 \times 227 = 1135 \text{ ft}$$

**Right-endpoint estimate.** Using the velocity at the *end* of each period instead,

$$(31 \times 5) + (35 \times 5) + (43 \times 5) + (47 \times 5) + (46 \times 5) + (41 \times 5) = 5 \times 243 = 1215 \text{ ft}$$

For a more accurate estimate we would read the speedometer more often — every two seconds, or every second. ∎

*Commentary.* The two answers bracket the truth only if velocity is monotonic; here the car speeds up and then slows down (peak at $t = 20$), so neither estimate is guaranteed to be an under- or overestimate. Their average, $1175$ ft, is the **trapezoidal** estimate you will meet in Section 7.7.

### Distance is an area

The arithmetic of Example 4 is exactly the arithmetic of rectangle sums. Sketch the velocity graph and draw rectangles whose heights are the initial velocities on each interval (Figure 16). The first rectangle has area $25 \times 5 = 125$ — the distance estimate for the first five seconds. Every rectangle's area is a distance, because its height is a velocity and its width a time. The total area is $L_6 = 1135$, our first distance estimate.

> **Figure 16 — Velocity graph of the car with left-endpoint rectangles.** Velocity $v$ (ft/s) against time $t$ (s) for $0 \le t \le 30$: the data points $(0,25), (5,31), (10,35), (15,43), (20,47), (25,46), (30,41)$ joined by a smooth-looking curve, and six rectangles of width $5$ whose heights are the velocities at the start of each interval. Their total area is $L_6 = 1135$.

```plot
{ "title": "Figure 16 — rectangles with left-endpoint velocities, L₆ = 1135", "width": 460, "height": 300,
  "xRange": [0, 32], "yRange": [0, 50], "xStep": 5, "yStep": 10, "xLabel": "t", "yLabel": "v",
  "curves": [{"data": [[0,25],[5,31],[10,35],[15,43],[20,47],[25,46],[30,41]], "mode": "line", "color": "#24603a"}],
  "fills": [{"polygon": [[0,0],[5,0],[5,25],[0,25]], "opacity": 0.3},
            {"polygon": [[5,0],[10,0],[10,31],[5,31]], "opacity": 0.3},
            {"polygon": [[10,0],[15,0],[15,35],[10,35]], "opacity": 0.3},
            {"polygon": [[15,0],[20,0],[20,43],[15,43]], "opacity": 0.3},
            {"polygon": [[20,0],[25,0],[25,47],[20,47]], "opacity": 0.3},
            {"polygon": [[25,0],[30,0],[30,46],[25,46]], "opacity": 0.3}],
  "points": [{"x": 0, "y": 25}, {"x": 5, "y": 31}, {"x": 10, "y": 35}, {"x": 15, "y": 43},
             {"x": 20, "y": 47}, {"x": 25, "y": 46}, {"x": 30, "y": 41}] }
```

**The general setup.** Let an object move with velocity $v = f(t)$ for $a \le t \le b$, with $f(t) \ge 0$ (it always moves forward). Read the velocity at times $t_0\,(= a), t_1, t_2, \dots, t_n\,(= b)$ close enough that the velocity is nearly constant between readings. With equal spacing the gap between readings is

$$\Delta t = \frac{b - a}{n}$$

where $a$ and $b$ are the start and end times and $n$ the number of intervals. On the first interval the velocity is about $f(t_0)$, so the distance is about $f(t_0)\,\Delta t$; on the second, about $f(t_1)\,\Delta t$; and so on. Totals:

$$\text{left endpoints:}\quad f(t_0)\,\Delta t + f(t_1)\,\Delta t + \cdots + f(t_{n-1})\,\Delta t = \sum_{i=1}^{n} f(t_{i-1})\,\Delta t$$

$$\text{right endpoints:}\quad f(t_1)\,\Delta t + f(t_2)\,\Delta t + \cdots + f(t_n)\,\Delta t = \sum_{i=1}^{n} f(t_i)\,\Delta t$$

More frequent readings give better estimates, so the exact distance $d$ should be the limit:

> **Equation 5 — Distance as a limit.**
> $$d = \lim_{n\to\infty}\sum_{i=1}^{n} f(t_{i-1})\,\Delta t = \lim_{n\to\infty}\sum_{i=1}^{n} f(t_i)\,\Delta t$$
> Here $f(t) \ge 0$ is the velocity at time $t$, $\Delta t = (b-a)/n$ is the time between readings, and $t_i = a + i\,\Delta t$ are the reading times.

Section 5.4 confirms that this is correct.

**The punchline.** Equation 5 has exactly the form of the area formulas in Equations 2 and 3. So:

> **The distance travelled equals the area under the graph of the velocity function.**

In Chapters 6 and 8 many other quantities — work done by a variable force, cardiac output of the heart, and more — turn out to be areas under curves too. Whenever you compute an area in this chapter, remember that it can stand for any accumulated quantity: rate × time, summed and refined.

*Commentary — quantitative angle.* Replace "velocity" by "instantaneous cash flow rate" and "distance" by "total cash received", and Example 4 becomes the discrete approximation of a continuous cash-flow integral. Replace it by "probability density" and the area becomes a probability. The rectangle sum is the same object in all three settings.

---

*End of Unit 2 of Section 5.1. Unit 3 lists Exercises 1–24.*
