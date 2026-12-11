# Section 7.7 — Approximate Integration: Simpson's Rule

*Covers pp. 500–504 of the book (PDF pp. 528–532). Replacing straight segments by parabolas: the derivation of Simpson's Rule, its link to $T_n$ and $M_n$, integrating measured data, and the error bound (4). Examples 4–7.*

---

## Simpson's Rule

The Trapezoidal Rule approximates the curve by straight segments. A natural upgrade is to use pieces of **parabolas**, which can bend along with the curve. As before, cut $[a, b]$ into $n$ subintervals of equal length

$$h = \Delta x = \frac{b - a}{n}$$

but now require $n$ to be **even**, because each parabola will cover a *pair* of consecutive subintervals. Write $y_i = f(x_i)$ for the height of the curve above the grid point $x_i$, so $P_i(x_i, y_i)$ is the point of the curve over $x_i$. Over each pair of subintervals, the curve $y = f(x)$ (taken $\ge 0$ for the picture) is replaced by the unique parabola through three consecutive points $P_i$, $P_{i+1}$, $P_{i+2}$.

> **Figure 7 — Parabolic arcs over pairs of subintervals.** A curve over $[a, b] = [x_0, x_6]$ with the seven points $P_0, \dots, P_6$ marked on it. Three parabolic arcs (dashed) are drawn: through $P_0P_1P_2$ over $[x_0, x_2]$, through $P_2P_3P_4$ over $[x_2, x_4]$, and through $P_4P_5P_6$ over $[x_4, x_6]$; each arc is nearly indistinguishable from the curve.

```plot
{ "title": "Figure 7 — Simpson's Rule: one parabola per pair of strips (n = 6)", "width": 500, "height": 300, "xRange": [0, 5.5], "yRange": [0, 3.5],
  "fills": [{"fn": "2.2 + 0.8*sin(1.3*x + 0.6) - 0.1*x", "domain": [0.5, 5], "opacity": 0.15}],
  "curves": [{"fn": "2.2 + 0.8*sin(1.3*x + 0.6) - 0.1*x", "domain": [0.3, 5.2]},
    {"fn": "(2.9092)*(x-1.25)*(x-2)/(1.125) + (2.7098)*(x-0.5)*(x-2)/(-0.5625) + (1.9533)*(x-0.5)*(x-1.25)/(1.125)", "domain": [0.5, 2], "color": "#1f6fb2", "width": 1.5},
    {"fn": "(1.9533)*(x-2.75)*(x-3.5)/(1.125) + (1.2378)*(x-2)*(x-3.5)/(-0.5625) + (1.1254)*(x-2)*(x-2.75)/(1.125)", "domain": [2, 3.5], "color": "#1f6fb2", "width": 1.5},
    {"fn": "(1.1254)*(x-4.25)*(x-5)/(1.125) + (1.649)*(x-3.5)*(x-5)/(-0.5625) + (2.2832)*(x-3.5)*(x-4.25)/(1.125)", "domain": [3.5, 5], "color": "#1f6fb2", "width": 1.5}],
  "points": [{"x": 0.5, "y": 2.9092, "label": "P₀"}, {"x": 1.25, "y": 2.7098, "label": "P₁"}, {"x": 2, "y": 1.9533, "label": "P₂"}, {"x": 2.75, "y": 1.2378, "label": "P₃"}, {"x": 3.5, "y": 1.1254, "label": "P₄"}, {"x": 4.25, "y": 1.649, "label": "P₅"}, {"x": 5, "y": 2.2832, "label": "P₆"}],
  "lines": [{"type": "vertical", "x": 0.5, "color": "#bbb", "dash": "3 3"}, {"type": "vertical", "x": 2, "color": "#bbb", "dash": "3 3"}, {"type": "vertical", "x": 3.5, "color": "#bbb", "dash": "3 3"}, {"type": "vertical", "x": 5, "color": "#bbb", "dash": "3 3"}],
  "annotations": [{"x": 0.5, "y": 0.15, "text": "a = x₀"}, {"x": 1.25, "y": 0.15, "text": "x₁"}, {"x": 2, "y": 0.15, "text": "x₂"}, {"x": 2.75, "y": 0.15, "text": "x₃"}, {"x": 3.5, "y": 0.15, "text": "x₄"}, {"x": 4.25, "y": 0.15, "text": "x₅"}, {"x": 5, "y": 0.15, "text": "x₆ = b"}] }
```

### The area under one parabola

Start with the simplest placement: $x_0 = -h$, $x_1 = 0$, $x_2 = h$ (Figure 8). The parabola through $P_0$, $P_1$, $P_2$ has an equation $y = Ax^2 + Bx + C$ for some constants $A$, $B$, $C$.

> **Figure 8 — One parabola, centred at the origin.** The parabola through $P_0(-h, y_0)$, $P_1(0, y_1)$, $P_2(h, y_2)$, with the region under it from $x = -h$ to $x = h$ shaded. (Drawn with $h = 1$.)

```plot
{ "title": "Figure 8 — Parabola through P₀(−h, y₀), P₁(0, y₁), P₂(h, y₂)", "width": 440, "height": 280, "xRange": [-1.6, 1.6], "yRange": [0, 3.4],
  "fills": [{"fn": "-0.7*x*x - 0.1*x + 2.8", "domain": [-1, 1]}],
  "curves": [{"fn": "-0.7*x*x - 0.1*x + 2.8", "domain": [-1.4, 1.4]}],
  "points": [{"x": -1, "y": 2.2, "label": "P₀(−h, y₀)"}, {"x": 0, "y": 2.8, "label": "P₁(0, y₁)"}, {"x": 1, "y": 2.0, "label": "P₂(h, y₂)"}],
  "lines": [{"type": "vertical", "x": -1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": -1, "y": -0.15, "text": "−h"}, {"x": 1, "y": -0.15, "text": "h"}] }
```

The area under it is

$$\int_{-h}^{h} (Ax^2 + Bx + C)\,dx = 2\int_0^h (Ax^2 + C)\,dx = 2\left[A\frac{x^3}{3} + Cx\right]_0^h = 2\left(A\frac{h^3}{3} + Ch\right) = \frac{h}{3}\,(2Ah^2 + 6C)$$

The first step uses the symmetry rule for integrals over $[-h, h]$ (Theorem 5.5.7): $Ax^2 + C$ is even, so its integral is twice the integral over $[0, h]$; $Bx$ is odd, so its integral is $0$. The linear term never matters, which is a small preview of why Simpson's Rule is more accurate than its construction suggests (Exercise 46).

Now get rid of $A$ and $C$, which we do not know, in favour of the heights $y_0, y_1, y_2$, which we do. Since the parabola passes through the three points,

$$y_0 = A(-h)^2 + B(-h) + C = Ah^2 - Bh + C$$
$$y_1 = C$$
$$y_2 = Ah^2 + Bh + C$$

and therefore

$$y_0 + 4y_1 + y_2 = (Ah^2 - Bh + C) + 4C + (Ah^2 + Bh + C) = 2Ah^2 + 6C$$

(the $B$ terms cancel again). This is exactly the bracket in the area formula, so

$$\text{area under the parabola} = \frac{h}{3}\,(y_0 + 4y_1 + y_2)$$

Variables: $h$ is the width of each subinterval (half the width of the parabola's base); $y_0, y_1, y_2$ are the heights at the left end, the middle and the right end. The middle height gets weight $4$.

### Adding up

Sliding a parabola sideways does not change the area under it, so the parabola through $P_0, P_1, P_2$ in Figure 7, over $[x_0, x_2]$, also has area $\frac{h}{3}(y_0 + 4y_1 + y_2)$. Likewise the parabola through $P_2, P_3, P_4$ over $[x_2, x_4]$ has area $\frac{h}{3}(y_2 + 4y_3 + y_4)$, and so on. Summing all $n/2$ parabolas:

$$\int_a^b f(x)\,dx \approx \frac{h}{3}(y_0 + 4y_1 + y_2) + \frac{h}{3}(y_2 + 4y_3 + y_4) + \cdots + \frac{h}{3}(y_{n-2} + 4y_{n-1} + y_n)$$

$$= \frac{h}{3}\,(y_0 + 4y_1 + 2y_2 + 4y_3 + 2y_4 + \cdots + 2y_{n-2} + 4y_{n-1} + y_n)$$

The even-indexed interior points $y_2, y_4, \dots$ are shared by two neighbouring parabolas, which is why they get coefficient $2$. Although we drew $f \ge 0$, the formula is a sound approximation for any continuous $f$, and it carries the name of the English mathematician Thomas Simpson (1710–1761).

> **Simpson's Rule.**
> $$\int_a^b f(x)\,dx \approx S_n = \frac{\Delta x}{3}\bigl[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + \cdots + 2f(x_{n-2}) + 4f(x_{n-1}) + f(x_n)\bigr]$$
> where $n$ is even and $\Delta x = (b - a)/n$.

Variables: $S_n$ is Simpson's approximation with $n$ subintervals; $\Delta x$ is the subinterval width (the $h$ of the derivation); $x_i = a + i\,\Delta x$ are the grid points. Memorise the coefficient pattern
$$1, 4, 2, 4, 2, 4, \dots, 2, 4, 1$$
and check it two ways: it starts and ends with $1$, and the coefficients add up to $3n$ (so that a constant function $f = c$ gives $\frac{\Delta x}{3}\cdot 3n\cdot c = c(b - a)$, as it must).

**Historical aside (book's margin).** Simpson was a weaver who taught himself mathematics and became one of the leading English mathematicians of the eighteenth century. The rule was already known to Cavalieri and Gregory in the seventeenth century; Simpson popularised it through his widely read textbook *A New Treatise of Fluxions*.

### Example 4 — Simpson's Rule for $\int_1^2 dx/x$

Use Simpson's Rule with $n = 10$ to approximate $\displaystyle\int_1^2 \frac1x\,dx$.

*Solution.* Put $f(x) = 1/x$, $n = 10$, $\Delta x = 0.1$. The grid points are $1, 1.1, \dots, 2$, and

$$\int_1^2 \frac1x\,dx \approx S_{10} = \frac{\Delta x}{3}\bigl[f(1) + 4f(1.1) + 2f(1.2) + 4f(1.3) + \cdots + 2f(1.8) + 4f(1.9) + f(2)\bigr]$$

$$= \frac{0.1}{3}\left(\frac11 + \frac{4}{1.1} + \frac{2}{1.2} + \frac{4}{1.3} + \frac{2}{1.4} + \frac{4}{1.5} + \frac{2}{1.6} + \frac{4}{1.7} + \frac{2}{1.8} + \frac{4}{1.9} + \frac12\right) \approx 0.693150$$

Compare with the truth, $\ln 2 \approx 0.693147\ldots$: Simpson's $S_{10} \approx 0.693150$ is off by about $3\times 10^{-6}$, while $T_{10} \approx 0.693771$ and $M_{10} \approx 0.692835$ are off by hundreds of times more. Same eleven function values, vastly better answer.

### Simpson as a weighted average

The reason is the observation from Unit 1 that $E_T$ and $E_M$ usually have opposite signs with $|E_M| \approx \frac12|E_T|$. A weighted average that gives $M_n$ twice the weight of $T_n$ cancels the leading error, and it turns out (Exercise 48) to be exactly Simpson's Rule with twice as many subintervals:

$$S_{2n} = \tfrac13 T_n + \tfrac23 M_n$$

Variables: $T_n$ and $M_n$ use $n$ subintervals; $S_{2n}$ uses $2n$ subintervals, because the midpoints of the $n$ strips become the odd-numbered grid points of the finer grid. This trick (combining two cruder estimates whose errors you understand to cancel the leading error) is called extrapolation, and it is the idea behind Romberg integration and many modern numerical methods.

---

## Integrating data

Often there is no formula for $y$ in terms of $x$ at all, only a graph or a table of measured values. If the evidence suggests the values do not change wildly between measurements, the Trapezoidal Rule or Simpson's Rule still gives a sensible estimate of $\int_a^b y\,dx$. You simply use the measured values as the $f(x_i)$.

### Example 5 — Total data transmitted over a network link

Figure 9 records the data traffic on the link from the United States to SWITCH, the Swiss academic and research network, on February 10, 1998. $D(t)$ is the data throughput in megabits per second (Mb/s). Use Simpson's Rule to estimate the total amount of data transmitted on the link up to noon that day.

> **Figure 9 — Data throughput $D(t)$ on February 10, 1998.** Throughput $D$ (Mb/s, axis $0$ to $8$) against time $t$ in hours. In the book the graph runs over the whole day, $0 \le t \le 24$; it starts near $3.2$, dips to about $1$ in the early morning hours (around 5 a.m.), then climbs steeply to about $8$ by noon. Plotted here: the hourly values up to noon read off the graph in the solution.

```plot
{ "title": "Figure 9 — D(t), hourly readings to noon", "width": 480, "height": 300, "xRange": [0, 12.5], "yRange": [0, 9], "xStep": 1, "yStep": 2,
  "xLabel": "t (hours)", "yLabel": "D (Mb/s)",
  "curves": [{"data": [[0,3.2],[1,2.7],[2,1.9],[3,1.7],[4,1.3],[5,1.0],[6,1.1],[7,1.3],[8,2.8],[9,5.7],[10,7.1],[11,7.7],[12,7.9]], "mode": "line"}],
  "fills": [{"polygon": [[0,0],[0,3.2],[1,2.7],[2,1.9],[3,1.7],[4,1.3],[5,1.0],[6,1.1],[7,1.3],[8,2.8],[9,5.7],[10,7.1],[11,7.7],[12,7.9],[12,0]]}],
  "points": [{"x": 0, "y": 3.2}, {"x": 1, "y": 2.7}, {"x": 2, "y": 1.9}, {"x": 3, "y": 1.7}, {"x": 4, "y": 1.3}, {"x": 5, "y": 1.0}, {"x": 6, "y": 1.1}, {"x": 7, "y": 1.3}, {"x": 8, "y": 2.8}, {"x": 9, "y": 5.7}, {"x": 10, "y": 7.1}, {"x": 11, "y": 7.7}, {"x": 12, "y": 7.9}] }
```

*Solution.* **Units first.** $D$ is in megabits per *second*, so measure $t$ in seconds to keep units consistent. Let $A(t)$ be the amount of data (in megabits) transmitted by time $t$ seconds. Then $A'(t) = D(t)$: throughput is the rate of change of the total. Noon is $t = 12 \cdot 60^2 = 43{,}200$ seconds, so by the Net Change Theorem (Section 5.4)

$$A(43{,}200) = \int_0^{43{,}200} D(t)\,dt$$

Read $D$ off the graph at hourly intervals:

**Table — Hourly readings of $D(t)$**

| $t$ (hours) | $t$ (seconds) | $D(t)$ | $t$ (hours) | $t$ (seconds) | $D(t)$ |
|---|---|---|---|---|---|
| 0 | 0 | 3.2 | 7 | 25,200 | 1.3 |
| 1 | 3,600 | 2.7 | 8 | 28,800 | 2.8 |
| 2 | 7,200 | 1.9 | 9 | 32,400 | 5.7 |
| 3 | 10,800 | 1.7 | 10 | 36,000 | 7.1 |
| 4 | 14,400 | 1.3 | 11 | 39,600 | 7.7 |
| 5 | 18,000 | 1.0 | 12 | 43,200 | 7.9 |
| 6 | 21,600 | 1.1 | | | |

Now Simpson's Rule with $n = 12$ (even, good) and $\Delta t = 3600$:

$$\int_0^{43{,}200} D(t)\,dt \approx \frac{\Delta t}{3}\bigl[D(0) + 4D(3600) + 2D(7200) + \cdots + 4D(39{,}600) + D(43{,}200)\bigr]$$

$$\approx \frac{3600}{3}\bigl[3.2 + 4(2.7) + 2(1.9) + 4(1.7) + 2(1.3) + 4(1.0) + 2(1.1) + 4(1.3) + 2(2.8) + 4(5.7) + 2(7.1) + 4(7.7) + 7.9\bigr]$$

$$= 1200 \times 119.9 = 143{,}880$$

So about $144{,}000$ megabits, or $144$ gigabits, were transmitted up to noon.

The structure here is the one to carry into applications: **rate data + Net Change Theorem + a numerical rule = total**. Velocity readings give distance (Exercise 32), power readings give energy (Exercise 35), leak rates give volume lost (Exercise 34), cash-flow rates give accumulated money. The one judgment call is the units of the time variable.

---

## Simpson's error bound

For $\int_1^2 (1/x)\,dx \approx 0.69314718$ the book compares Simpson with the Midpoint Rule:

**Table — $M_n$ vs. $S_n$ for $\int_1^2 \frac1x\,dx$**

| $n$ | $M_n$ | $S_n$ |
|---|---|---|
| 4 | 0.69121989 | 0.69315453 |
| 8 | 0.69266055 | 0.69314765 |
| 16 | 0.69302521 | 0.69314721 |

**Table — The errors**

| $n$ | $E_M$ | $E_S$ |
|---|---|---|
| 4 | 0.00192729 | −0.00000735 |
| 8 | 0.00048663 | −0.00000047 |
| 16 | 0.00012197 | −0.00000003 |

Doubling $n$ divides $E_M$ by about $4$ but divides $E_S$ by about $16$: Simpson's error behaves like $1/n^4$. (Exercises 27 and 28 ask you to check this on two more integrals.) The matching guarantee involves the *fourth* derivative:

> **(4) Error Bound for Simpson's Rule.** Suppose that $|f^{(4)}(x)| \le K$ for $a \le x \le b$. If $E_S$ is the error involved in using Simpson's Rule, then
> $$|E_S| \le \frac{K(b - a)^5}{180n^4}$$

Variables: $K$ is an upper bound for the size of the fourth derivative $|f^{(4)}(x)|$ on $[a, b]$; $b - a$ is the interval's length; $n$ is the (even) number of subintervals; $E_S$ is the actual error of $S_n$.

Two consequences. First, if $f$ is a polynomial of degree at most $3$, then $f^{(4)} = 0$, so $K = 0$ and Simpson's Rule is *exact*, even though it was built from parabolas (degree 2); this is Exercise 46 and goes back to the cancellation of odd terms in the derivation. Second, the $n^4$ makes Simpson dramatically cheaper for smooth integrands, as the next example shows.

### Example 6 — How large must $n$ be for Simpson?

How large should we take $n$ in order to guarantee that the Simpson's Rule approximation for $\displaystyle\int_1^2 (1/x)\,dx$ is accurate to within $0.0001$?

*Solution.* For $f(x) = 1/x$ the derivatives are $-1/x^2$, $2/x^3$, $-6/x^4$, $24/x^5$, so $f^{(4)}(x) = 24/x^5$. Since $x \ge 1$ on the interval, $1/x \le 1$, and

$$|f^{(4)}(x)| = \left|\frac{24}{x^5}\right| \le 24$$

so take $K = 24$ in (4). For an error less than $0.0001$ it suffices that

$$\frac{24(1)^5}{180n^4} < 0.0001 \qquad\Longrightarrow\qquad n^4 > \frac{24}{180(0.0001)} \qquad\Longrightarrow\qquad n > \frac{1}{\sqrt[4]{0.00075}} \approx 6.04$$

The next integer is $7$, but Simpson requires $n$ to be **even**, so $n = 8$ guarantees the accuracy. Compare Example 2: $41$ subintervals for the Trapezoidal Rule and $29$ for the Midpoint Rule.

**Margin note, in substance.** Calculators and computer algebra systems have built-in numerical integrators. Some use Simpson's Rule; others use *adaptive* methods, which subdivide more finely only where the function fluctuates a lot and leave smooth stretches coarse. This reaches a prescribed accuracy with far fewer function evaluations, and it is what `quad`-type routines in numerical libraries do.

### Example 7 — Simpson's Rule for $\int_0^1 e^{x^2}dx$, with an error bound

(a) Use Simpson's Rule with $n = 10$ to approximate $\displaystyle\int_0^1 e^{x^2}\,dx$.
(b) Estimate the error involved in this approximation.

*Solution.* (a) With $n = 10$, $\Delta x = 0.1$, and the grid points are $0, 0.1, \dots, 1$; squaring them gives the exponents:

$$\int_0^1 e^{x^2}dx \approx \frac{\Delta x}{3}\bigl[f(0) + 4f(0.1) + 2f(0.2) + \cdots + 2f(0.8) + 4f(0.9) + f(1)\bigr]$$

$$= \frac{0.1}{3}\bigl[e^0 + 4e^{0.01} + 2e^{0.04} + 4e^{0.09} + 2e^{0.16} + 4e^{0.25} + 2e^{0.36} + 4e^{0.49} + 2e^{0.64} + 4e^{0.81} + e^1\bigr] \approx 1.462681$$

> **Figure 10 — Simpson's Rule for $y = e^{x^2}$.** The curve $y = e^{x^2}$ on $[0, 1]$ with the region under it shaded and the eleven grid points marked. The five parabolic arcs used by $S_{10}$ hug the graph so closely that they cannot be told apart from it at this scale, which is the book's point.

```plot
{ "title": "Figure 10 — S₁₀ for y = e^(x²)", "width": 440, "height": 300, "xRange": [-0.05, 1.1], "yRange": [0, 3],
  "fills": [{"fn": "exp(x*x)", "domain": [0, 1]}],
  "curves": [{"fn": "exp(x*x)", "domain": [0, 1.05], "label": "y = e^(x²)"}],
  "points": [{"x": 0, "y": 1}, {"x": 0.1, "y": 1.0101}, {"x": 0.2, "y": 1.0408}, {"x": 0.3, "y": 1.0942}, {"x": 0.4, "y": 1.1735}, {"x": 0.5, "y": 1.284}, {"x": 0.6, "y": 1.4333}, {"x": 0.7, "y": 1.6323}, {"x": 0.8, "y": 1.8965}, {"x": 0.9, "y": 2.2479}, {"x": 1, "y": 2.7183}] }
```

(b) Differentiating $f(x) = e^{x^2}$ four times (keep applying the Product Rule to the polynomial-times-$e^{x^2}$ form) gives

$$f^{(4)}(x) = (12 + 48x^2 + 16x^4)\,e^{x^2}$$

On $0 \le x \le 1$ every term is increasing, so the maximum is at $x = 1$:

$$0 \le f^{(4)}(x) \le (12 + 48 + 16)e^1 = 76e$$

Put $K = 76e$, $a = 0$, $b = 1$, $n = 10$ in (4):

$$|E_S| \le \frac{76e(1)^5}{180(10)^4} \approx 0.000115$$

Compare Example 3, where the Midpoint Rule with the same $n$ had a bound of $0.007$. Since the error is below $0.0005$, the approximation is reliable to three decimal places:

$$\int_0^1 e^{x^2}\,dx \approx 1.463$$

---

*End of Unit 2 of Section 7.7. Unit 3 is the exercise set (Exercises 1–48).*
