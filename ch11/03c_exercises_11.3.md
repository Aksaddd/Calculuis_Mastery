# Section 11.3 — Exercises

*Covers pp. 703–704 of the book (PDF pp. 731–732). Full set: Exercises 1–42. Stewart groups them by technique; I preserve his groupings and numbering exactly. Instructions are given in brief; the mathematics of each exercise is given in full.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Pictures that compare a series with an integral (Exercises 1–2)

**1.** Make a sketch that shows
$$\sum_{n=2}^{\infty} \frac{1}{n^{1.3}} < \int_1^{\infty} \frac{1}{x^{1.3}}\,dx.$$
What does this tell you about the series?

> **Figure (for Exercise 1) — the picture to draw.** $y = 1/x^{1.3}$ on $[1, 8]$ with right-endpoint rectangles on $[1,2], [2,3], \ldots$ of heights $1/2^{1.3}, 1/3^{1.3}, \ldots$, all under the curve.

```plot
{ "title": "Exercise 1 — rectangles of area 1/n^1.3 (n ≥ 2) under y = 1/x^1.3", "width": 460, "height": 260,
  "xRange": [0, 8.5], "yRange": [0, 1.2], "xStep": 1, "yStep": 0.25,
  "curves": [{"fn": "1/pow(x,1.3)", "domain": [0.9, 8.5], "label": "y = 1/x^1.3"}],
  "riemann": [{"fn": "1/pow(x,1.3)", "domain": [1, 8], "n": 7, "rule": "right"}] }
```

**2.** Let $f$ be continuous, positive and decreasing for $x \ge 1$, with $a_n = f(n)$. Using a sketch, put these three numbers in increasing order:
$$\int_1^{6} f(x)\,dx \qquad \sum_{i=1}^{5} a_i \qquad \sum_{i=2}^{6} a_i$$

---

## Use the Integral Test (Exercises 3–8)

**3–8.** Decide, by the Integral Test, whether the series converges or diverges.

**3.** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt[5]{n}}$

**4.** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^5}$

**5.** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{(2n+1)^3}$

**6.** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt{n+4}}$

**7.** `[HINT]` $\displaystyle\sum_{n=1}^{\infty} n e^{-n}$

**8.** $\displaystyle\sum_{n=1}^{\infty} \frac{n+2}{n+1}$

---

## Convergent or divergent? (Exercises 9–26)

**9–26.** Decide whether the series converges or diverges (any method from 11.2–11.3).

**9.** $\displaystyle\sum_{n=1}^{\infty} \frac{2}{n^{0.85}}$

**10.** $\displaystyle\sum_{n=1}^{\infty} \left(n^{-1.4} + 3n^{-1.2}\right)$

**11.** `[HINT]` $\displaystyle 1 + \frac18 + \frac1{27} + \frac1{64} + \frac1{125} + \cdots$

**12.** $\displaystyle 1 + \frac{1}{2\sqrt2} + \frac{1}{3\sqrt3} + \frac{1}{4\sqrt4} + \frac{1}{5\sqrt5} + \cdots$

**13.** $\displaystyle 1 + \frac13 + \frac15 + \frac17 + \frac19 + \cdots$

**14.** $\displaystyle \frac15 + \frac18 + \frac1{11} + \frac1{14} + \frac1{17} + \cdots$

**15.** $\displaystyle\sum_{n=1}^{\infty} \frac{5 - 2\sqrt n}{n^3}$

**16.** $\displaystyle\sum_{n=1}^{\infty} \frac{n^2}{n^3 + 1}$

**17.** `[HINT]` $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2 + 4}$

**18.** $\displaystyle\sum_{n=1}^{\infty} \frac{3n + 2}{n(n+1)}$

**19.** $\displaystyle\sum_{n=1}^{\infty} \frac{\ln n}{n^3}$

**20.** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2 - 4n + 5}$

**21.** `[HINT]` $\displaystyle\sum_{n=2}^{\infty} \frac{1}{n \ln n}$

**22.** $\displaystyle\sum_{n=2}^{\infty} \frac{1}{n(\ln n)^2}$

**23.** $\displaystyle\sum_{n=1}^{\infty} \frac{e^{1/n}}{n^2}$

**24.** $\displaystyle\sum_{n=3}^{\infty} \frac{n^2}{e^n}$

**25.** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^3 + n}$

**26.** $\displaystyle\sum_{n=1}^{\infty} \frac{n}{n^4 + 1}$

---

## Values of p (Exercises 27–31)

**27–30.** For which values of $p$ does the series converge?

**27.** $\displaystyle\sum_{n=2}^{\infty} \frac{1}{n(\ln n)^p}$

**28.** $\displaystyle\sum_{n=3}^{\infty} \frac{1}{n \ln n\,[\ln(\ln n)]^p}$

**29.** $\displaystyle\sum_{n=1}^{\infty} n(1 + n^2)^p$

**30.** $\displaystyle\sum_{n=1}^{\infty} \frac{\ln n}{n^p}$

**31.** The Riemann zeta function, a central object in the number theory of the primes, is
$$\zeta(x) = \sum_{n=1}^{\infty} \frac{1}{n^x}.$$
Find its domain.

---

## Estimating sums (Exercises 32–38)

**32.** (a) Compute the partial sum $s_{10}$ of $\sum_{n=1}^{\infty} 1/n^4$ and bound the error of using it for the sum.
(b) Improve the estimate with (3), taking $n = 10$.
(c) Find an $n$ for which $s_n$ is within $0.00001$ of the sum.

**33.** `[HINT]` (a) Estimate $\sum_{n=1}^{\infty} 1/n^2$ by its first 10 terms. How accurate is this?
(b) Improve the estimate with (3), taking $n = 10$.
(c) Find an $n$ that makes the error of $s \approx s_n$ less than $0.001$.

**34.** Find $\sum_{n=1}^{\infty} 1/n^5$ correct to three decimal places.

**35.** Estimate $\sum_{n=1}^{\infty} (2n+1)^{-6}$ correct to five decimal places.

**36.** How many terms of $\sum_{n=2}^{\infty} 1/[n(\ln n)^2]$ must be added to get its sum within $0.01$?

**37.** Show that approximating $\sum_{n=1}^{\infty} n^{-1.001}$ with an error under 5 in the ninth decimal place requires adding more than $10^{11,301}$ terms.

**38.** `[CAS]` (a) Show that $\sum_{n=1}^{\infty} (\ln n)^2/n^2$ converges.
(b) Give an upper bound for the error of $s \approx s_n$.
(c) Find the least $n$ for which that bound is below $0.05$.
(d) Compute $s_n$ for that $n$.

---

## The harmonic series and Euler's constant (Exercises 39–40)

**39.** `[HINT]` (a) Let $s_n$ be the $n$th partial sum of the harmonic series. Use (4) to show
$$s_n \le 1 + \ln n.$$
(b) The harmonic series diverges, but extremely slowly. Deduce from (a) that the first million terms add to less than 15, and the first billion to less than 22.

**40.** Show, in the steps below, that the sequence
$$t_n = 1 + \frac12 + \frac13 + \cdots + \frac1n - \ln n$$
has a limit. (The limit is Euler's constant, written $\gamma$.)
(a) Sketch a figure like Figure 6 for $f(x) = 1/x$ and read $t_n$ as an area [or use (5)] to show $t_n > 0$ for every $n$.
(b) Read
$$t_n - t_{n+1} = [\ln(n+1) - \ln n] - \frac{1}{n+1}$$
as a difference of two areas and conclude $t_n - t_{n+1} > 0$, so $\{t_n\}$ decreases.
(c) Conclude from the Monotonic Sequence Theorem that $\{t_n\}$ converges.

> **Figure (for Exercise 40) — the area $t_n$.** $y = 1/x$ on $[1, 7]$ with left-endpoint rectangles on $[1,2], \ldots, [6,7]$. The rectangles' total area is $1 + \frac12 + \cdots + \frac16$; the area under the curve from 1 to 7 is $\ln 7$; the slivers of rectangle above the curve, plus the last rectangle's extra, make up $t_n$.

```plot
{ "title": "Exercise 40 — rectangles over y = 1/x", "width": 460, "height": 260,
  "xRange": [0, 7.5], "yRange": [0, 1.2], "xStep": 1, "yStep": 0.25,
  "curves": [{"fn": "1/x", "domain": [0.85, 7.5], "label": "y = 1/x"}],
  "riemann": [{"fn": "1/x", "domain": [1, 7], "n": 6, "rule": "left"}] }
```

---

## Two parameter problems (Exercises 41–42)

**41.** For which positive $b$ does $\displaystyle\sum_{n=1}^{\infty} b^{\ln n}$ converge?

**42.** For which $c$ does the series below converge?
$$\sum_{n=1}^{\infty} \left(\frac{c}{n} - \frac{1}{n+1}\right)$$

---

## Study guide

**Must-do list.**

- **1–2:** draw the pictures. If you can draw Figures 1–6 from memory, you can reconstruct both the Integral Test and the remainder estimate in an exam.
- **7, 19, 24:** you must show the function is *ultimately* decreasing by differentiating; this is the step graders look for.
- **11–14:** recognize p-series written out term by term ($n^3$, $n^{3/2}$) and series that behave like the harmonic series ($1/(2n-1)$, $1/(3n+2)$).
- **21, 22, 27, 28:** the $n(\ln n)^p$ family; the substitution $u = \ln x$ turns it into a p-type integral. These are the standard examples of series that sit right on the convergence boundary.
- **29, 30, 41:** reduce to a p-series by algebra ($b^{\ln n} = n^{\ln b}$ is the key identity for 41).
- **32–33:** the full estimate workflow: partial sum, error bound from (2), improved interval from (3), choosing $n$.
- **39–40:** the harmonic series and Euler's constant. Short, beautiful, and they reappear in analysis of algorithms (the average cost of quicksort involves $H_n \approx \ln n + \gamma$).

**Common traps.** Forgetting to check "decreasing"; concluding that the sum equals the integral; putting the integral at $n+1$ instead of $n$ in the upper error bound; for 15 and 18, applying the Integral Test to a function that is not positive or not decreasing, when splitting into simpler series is easier.
