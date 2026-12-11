# Section 11.3 — Estimating Sums and the Proof of the Integral Test

*Covers pp. 700–703 of the book (PDF pp. 728–731). How the same rectangle pictures that prove the Integral Test also bound the error of a partial sum, how to choose $n$ for a required accuracy, a sharper two-sided estimate, and the formal proof of the test. Examples 5–6, Figures 3–6.*

---

## Estimating the sum of a series

Suppose the Integral Test has told you that $\sum a_n$ converges, with sum $s$. Now you want a number. Any partial sum $s_n = a_1 + \cdots + a_n$ is an approximation, since $s_n \to s$, but an approximation without an error bound is just a guess. What you need to control is the **remainder**

$$R_n = s - s_n = a_{n+1} + a_{n+2} + a_{n+3} + \cdots$$

Here $s$ is the (unknown) sum of the whole series, $s_n$ is the sum of the first $n$ terms, and $R_n$ is everything you left out: the tail of the series after term $n$. It is exactly the error committed when $s_n$ is used in place of $s$.

Use the setting of the Integral Test, with $f$ decreasing on $[n, \infty)$ and $a_k = f(k)$.

**Upper bound.** Place unit-width rectangles of heights $a_{n+1}, a_{n+2}, \ldots$ on $[n, n+1], [n+1, n+2], \ldots$, with height taken at the right endpoint. Each sits under the curve, so

$$R_n = a_{n+1} + a_{n+2} + \cdots \le \int_n^{\infty} f(x)\,dx.$$

> **Figure 3 — The tail $R_n$ lies under the curve from $n$ on.** A decreasing curve $y = f(x)$ (drawn here as $f(x) = 3/x$ with $n = 2$). Rectangles on $[n, n+1], [n+1, n+2], \ldots$ with heights $a_{n+1}, a_{n+2}, \ldots$ (right endpoints) sit beneath the curve, so their total area $R_n$ is at most the area under the curve to the right of $x = n$.

```plot
{ "title": "Figure 3 — R_n ≤ ∫ from n to ∞ of f", "width": 480, "height": 280,
  "xRange": [0, 9], "yRange": [0, 2.2], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "3/x", "domain": [1.4, 9], "label": "y = f(x)"}],
  "fills": [{"fn": "3/x", "domain": [2, 9], "opacity": 0.12}],
  "riemann": [{"fn": "3/x", "domain": [2, 8], "n": 6, "rule": "right"}],
  "lines": [{"type": "vertical", "x": 2, "color": "#888", "dash": "4 4"}],
  "annotations": [
    {"x": 2, "y": -0.12, "text": "n"},
    {"x": 2.5, "y": 0.5, "text": "a_{n+1}"},
    {"x": 3.5, "y": 0.4, "text": "a_{n+2}"},
    {"x": 5, "y": 0.25, "text": "…"},
    {"x": 1.9, "y": 2.0, "text": "y = f(x)"}
  ] }
```

**Lower bound.** Now shift the same rectangles one unit to the left: put the rectangle of height $a_{n+1}$ on $[n+1, n+2]$, the one of height $a_{n+2}$ on $[n+2, n+3]$, and so on, heights at left endpoints. Now each pokes above the curve, so

$$R_n = a_{n+1} + a_{n+2} + \cdots \ge \int_{n+1}^{\infty} f(x)\,dx.$$

> **Figure 4 — The tail $R_n$ lies over the curve from $n+1$ on.** The same decreasing curve; rectangles on $[n+1, n+2], [n+2, n+3], \ldots$ with heights $a_{n+1}, a_{n+2}, \ldots$ taken at left endpoints rise above the curve, so their total area $R_n$ is at least the area under the curve to the right of $x = n + 1$.

```plot
{ "title": "Figure 4 — R_n ≥ ∫ from n+1 to ∞ of f", "width": 480, "height": 280,
  "xRange": [0, 9], "yRange": [0, 2.2], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "3/x", "domain": [1.4, 9], "label": "y = f(x)"}],
  "fills": [{"fn": "3/x", "domain": [3, 9], "opacity": 0.12}],
  "riemann": [{"fn": "3/x", "domain": [3, 9], "n": 6, "rule": "left"}],
  "lines": [{"type": "vertical", "x": 3, "color": "#888", "dash": "4 4"}],
  "annotations": [
    {"x": 3, "y": -0.12, "text": "n+1"},
    {"x": 3.5, "y": 0.5, "text": "a_{n+1}"},
    {"x": 4.5, "y": 0.4, "text": "a_{n+2}"},
    {"x": 6, "y": 0.25, "text": "…"},
    {"x": 1.9, "y": 2.0, "text": "y = f(x)"}
  ] }
```

Together these give Stewart's boxed estimate.

> **(2) Remainder Estimate for the Integral Test.** Suppose $f(k) = a_k$, where $f$ is a continuous, positive, decreasing function for $x \ge n$, and $\sum a_n$ is convergent. If $R_n = s - s_n$, then
> $$\int_{n+1}^{\infty} f(x)\,dx \;\le\; R_n \;\le\; \int_n^{\infty} f(x)\,dx.$$
>
> Here $s$ is the sum of the series, $s_n$ its $n$th partial sum, $R_n$ the remainder (error), and $f$ the function whose values at the integers are the terms.

Memory aid: the upper bound starts the integral at $n$ (the last term you *kept*); the lower bound starts it at $n+1$ (the first term you *dropped*). Getting these swapped is the most common slip.

### Example 5 — How good is $s_{10}$ for $\sum 1/n^3$, and how many terms do we need?

(a) Approximate $\sum 1/n^3$ by the sum of its first 10 terms and estimate the error.
(b) How many terms guarantee accuracy to within $0.0005$?

*Solution.* Both parts need $\int_n^{\infty} f(x)\,dx$ for $f(x) = 1/x^3$, which is continuous, positive and decreasing for $x \ge 1$:

$$\int_n^{\infty} \frac{1}{x^3}\,dx = \lim_{t\to\infty}\left[-\frac{1}{2x^2}\right]_n^{t} = \lim_{t\to\infty}\left(-\frac{1}{2t^2} + \frac{1}{2n^2}\right) = \frac{1}{2n^2}.$$

(a) Adding ten terms,

$$\sum_{n=1}^{\infty} \frac{1}{n^3} \approx s_{10} = \frac{1}{1^3} + \frac{1}{2^3} + \frac{1}{3^3} + \cdots + \frac{1}{10^3} \approx 1.1975.$$

By the upper half of (2) with $n = 10$,

$$R_{10} \le \int_{10}^{\infty} \frac{1}{x^3}\,dx = \frac{1}{2(10)^2} = \frac{1}{200} = 0.005.$$

So the error is at most $0.005$.

(b) "Accurate to within $0.0005$" means we need an $n$ with $R_n \le 0.0005$. Since $R_n \le \int_n^\infty x^{-3}\,dx = \dfrac{1}{2n^2}$, it suffices to make

$$\frac{1}{2n^2} < 0.0005.$$

Multiply out: $n^2 > \dfrac{1}{0.001} = 1000$, i.e. $n > \sqrt{1000} \approx 31.6$. Since $n$ is an integer, **32 terms** guarantee accuracy within $0.0005$.

*Commentary.* Notice the logic in (b): we do not solve $R_n = 0.0005$ (we cannot compute $R_n$); we force an *upper bound* for $R_n$ below the tolerance. This "bound the error, then solve for $n$" pattern recurs with the Alternating Series Estimation Theorem (11.5) and Taylor's Inequality (11.10). It is also how numerical analysts and quants size a computation: decide the tolerance first, then derive the work needed.

---

## A sharper estimate: sandwich the sum

Add $s_n$ to every part of (2). Because $s_n + R_n = s$, you get bounds on the sum itself:

> **(3)** $\displaystyle s_n + \int_{n+1}^{\infty} f(x)\,dx \;\le\; s \;\le\; s_n + \int_n^{\infty} f(x)\,dx$
>
> where $s$ is the sum of the series, $s_n$ the $n$th partial sum, and $f$ is as in (2).

This is a real improvement over using $s_n$ alone. The partial sum $s_n$ always *underestimates* a positive series; (3) adds back an estimate of the missing tail from both sides, so the interval it produces is very narrow.

### Example 6 — Pinning down $\sum 1/n^3$ with only ten terms

Use (3) with $n = 10$ to estimate $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^3}$.

*Solution.* With $n = 10$, (3) reads

$$s_{10} + \int_{11}^{\infty} \frac{1}{x^3}\,dx \;\le\; s \;\le\; s_{10} + \int_{10}^{\infty} \frac{1}{x^3}\,dx.$$

From Example 5, $\int_n^\infty x^{-3}\,dx = \dfrac{1}{2n^2}$, so

$$s_{10} + \frac{1}{2(11)^2} \;\le\; s \;\le\; s_{10} + \frac{1}{2(10)^2}.$$

With $s_{10} \approx 1.197532$, $\frac{1}{242} \approx 0.004132$ and $\frac{1}{200} = 0.005$:

$$1.201664 \le s \le 1.202532.$$

Take the midpoint of this interval as the estimate. Any number in an interval is within half the interval's length of its midpoint, and the length here is $0.000868$, so the error is below $0.000434 < 0.0005$:

$$\sum_{n=1}^{\infty} \frac{1}{n^3} \approx 1.2021 \quad \text{with error} < 0.0005.$$

*Commentary.* Compare the cost. Example 5 needed **32** terms of the plain partial sum for accuracy $0.0005$; Example 6 reached the same accuracy with **10**. The integral correction does work that would otherwise take dozens of extra terms. (For the record, the true value is $\zeta(3) \approx 1.2020569$, Apéry's constant.)

---

## Proof of the Integral Test

The proof is Figures 1 and 2 again, drawn for a general decreasing $f$.

> **Figure 5 — Right-endpoint rectangles under a decreasing $f$ on $[1, n]$.** A decreasing curve $y = f(x)$ with unit rectangles on $[1,2], [2,3], \ldots, [n-1, n]$ of heights $a_2, a_3, \ldots, a_n$ (right endpoints), all lying under the curve. (Drawn with $f(x) = 3/x$, $n = 6$.)

```plot
{ "title": "Figure 5 — a₂ + … + aₙ ≤ ∫₁ⁿ f(x) dx", "width": 480, "height": 280,
  "xRange": [0, 7], "yRange": [0, 3.4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "3/x", "domain": [0.9, 7], "label": "y = f(x)"}],
  "riemann": [{"fn": "3/x", "domain": [1, 6], "n": 5, "rule": "right"}],
  "annotations": [
    {"x": 1.5, "y": 0.6, "text": "a₂"}, {"x": 2.5, "y": 0.5, "text": "a₃"},
    {"x": 3.5, "y": 0.4, "text": "a₄"}, {"x": 4.5, "y": 0.3, "text": "a₅"},
    {"x": 5.5, "y": 0.25, "text": "aₙ"}, {"x": 6, "y": -0.2, "text": "n"},
    {"x": 1.6, "y": 3.1, "text": "y = f(x)"}
  ] }
```

Comparing the shaded rectangles of Figure 5 with the area under $y = f(x)$ from 1 to $n$ (the first rectangle is on $[1,2]$ with height $f(2) = a_2$):

> **(4)** $\displaystyle a_2 + a_3 + \cdots + a_n \le \int_1^{n} f(x)\,dx$

This inequality uses the fact that $f$ is decreasing: on $[k-1, k]$ the smallest value of $f$ is at the right end, $f(k) = a_k$.

> **Figure 6 — Left-endpoint rectangles over a decreasing $f$ on $[1, n]$.** The same curve with unit rectangles on $[1,2], \ldots, [n-1, n]$ of heights $a_1, a_2, \ldots, a_{n-1}$ (left endpoints), all rising above the curve.

```plot
{ "title": "Figure 6 — ∫₁ⁿ f(x) dx ≤ a₁ + … + aₙ₋₁", "width": 480, "height": 280,
  "xRange": [0, 7], "yRange": [0, 3.4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "3/x", "domain": [0.9, 7], "label": "y = f(x)"}],
  "riemann": [{"fn": "3/x", "domain": [1, 6], "n": 5, "rule": "left"}],
  "annotations": [
    {"x": 1.5, "y": 0.6, "text": "a₁"}, {"x": 2.5, "y": 0.5, "text": "a₂"},
    {"x": 3.5, "y": 0.4, "text": "a₃"}, {"x": 4.5, "y": 0.3, "text": "a₄"},
    {"x": 5.5, "y": 0.75, "text": "aₙ₋₁"}, {"x": 6, "y": -0.2, "text": "n"},
    {"x": 1.6, "y": 3.3, "text": "y = f(x)"}
  ] }
```

> **(5)** $\displaystyle \int_1^{n} f(x)\,dx \le a_1 + a_2 + \cdots + a_{n-1}$

**(i) The integral converges, so the series converges.** From (4), and since $f(x) \ge 0$ means extending the integral to $\infty$ can only add area,

$$\sum_{i=2}^{n} a_i \le \int_1^{n} f(x)\,dx \le \int_1^{\infty} f(x)\,dx.$$

Hence

$$s_n = a_1 + \sum_{i=2}^{n} a_i \le a_1 + \int_1^{\infty} f(x)\,dx = M, \text{ say,}$$

where $M$ is a fixed finite number, the same for every $n$. So $\{s_n\}$ is bounded above. It is also increasing,

$$s_{n+1} = s_n + a_{n+1} \ge s_n, \quad \text{since } a_{n+1} = f(n+1) \ge 0.$$

An increasing, bounded sequence converges by the Monotonic Sequence Theorem (11.1.12), so $\sum a_n$ converges.

**(ii) The integral diverges, so the series diverges.** If $\int_1^\infty f(x)\,dx$ diverges then, because $f(x) \ge 0$, the integrals $\int_1^{n} f(x)\,dx$ grow without bound: $\int_1^{n} f(x)\,dx \to \infty$ as $n \to \infty$. (A nonnegative integrand cannot diverge by oscillating.) Then (5) gives

$$\int_1^{n} f(x)\,dx \le \sum_{i=1}^{n-1} a_i = s_{n-1},$$

so $s_{n-1} \to \infty$, hence $s_n \to \infty$, and $\sum a_n$ diverges. $\blacksquare$

*Commentary.* Inequalities (4) and (5) are worth more than the proof they serve. Added together they trap a partial sum between two integrals, which is exactly how Exercise 39 shows the harmonic sum $s_n$ satisfies $s_n \le 1 + \ln n$, and how Exercise 40 builds Euler's constant $\gamma \approx 0.5772$. The same rectangle-versus-integral sandwich is the elementary form of the Euler–Maclaurin formula, the tool behind Stirling's approximation of $n!$ that you meet in probability.

---

## Summary of Unit 2

- Remainder $R_n = s - s_n$ is the error of the partial sum.
- **(2):** $\int_{n+1}^\infty f \le R_n \le \int_n^\infty f$. Use the right half to choose $n$ for a given tolerance.
- **(3):** $s_n + \int_{n+1}^\infty f \le s \le s_n + \int_n^\infty f$; the midpoint estimate has error at most half the interval's length.
- The proof: right-endpoint rectangles bound the series above, left-endpoint rectangles bound it below, plus the Monotonic Sequence Theorem.

---

*End of Unit 2 of Section 11.3. Unit 3 covers the exercises, 1–42.*
