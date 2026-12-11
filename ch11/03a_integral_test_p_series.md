# Section 11.3 — The Integral Test and the p-Series

*Covers pp. 697–700 of the book (PDF pp. 725–728). Why comparing a series with an improper integral settles convergence, the Integral Test itself, the p-series that you will lean on for the rest of the chapter, and the warning that the sum is not the integral. Examples 1–4, Figures 1–2.*

---

## Why we need tests at all

In Section 11.2 you summed two kinds of series exactly: geometric series and the telescoping series $\sum 1/[n(n+1)]$. Both times the trick was the same: a closed formula for the partial sum $s_n$ (the sum of the first $n$ terms), followed by $\lim_{n\to\infty} s_n$. That luck rarely holds. For most series nobody can write $s_n$ in closed form, so asking "what is the sum?" is the wrong first question. The right first question is the yes-or-no one: **does the series converge at all?**

The next several sections build a toolkit of *convergence tests* that answer that question without ever finding the sum. Some of them, this one included, also give you a way to estimate the sum to any accuracy you like. The first test borrows from Section 7.8: improper integrals.

The idea you should hold on to for the whole section: **a series of positive, decreasing terms is a staircase of rectangles of width 1, and a staircase can be squeezed against the area under a curve.**

---

## A first look: $\sum 1/n^2$

Consider the sum of the reciprocals of the squares,

$$\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{1}{1^2} + \frac{1}{2^2} + \frac{1}{3^2} + \frac{1}{4^2} + \frac{1}{5^2} + \cdots$$

Here $n$ is the summation index (a positive integer) and the $n$th term is $a_n = 1/n^2$. There is no neat formula for

$$s_n = \sum_{i=1}^{n} \frac{1}{i^2},$$

the sum of the first $n$ terms ($i$ is a dummy index running from 1 to $n$). But a computer will happily add terms, and the values in the margin of the book creep upward toward something near $1.64$:

**Table (margin, p. 697) — Partial sums $s_n = \sum_{i=1}^{n} 1/i^2$**

| $n$ | $s_n$ |
|---:|---:|
| 5 | 1.4636 |
| 10 | 1.5498 |
| 50 | 1.6251 |
| 100 | 1.6350 |
| 500 | 1.6429 |
| 1000 | 1.6439 |
| 5000 | 1.6447 |

Numbers like these are *suggestive*, never conclusive: a series can look settled for thousands of terms and still diverge (the harmonic series is the classic culprit). So we want a proof, and a picture supplies one.

Draw $y = 1/x^2$ and, on each interval $[n-1, n]$ of length 1, a rectangle whose height is the value of the function at the **right** endpoint, $1/n^2$. Its area is height times width $= 1/n^2 \cdot 1 = 1/n^2$. Adding up all the rectangles therefore gives exactly the series:

$$\frac{1}{1^2} + \frac{1}{2^2} + \frac{1}{3^2} + \frac{1}{4^2} + \frac{1}{5^2} + \cdots = \sum_{n=1}^{\infty} \frac{1}{n^2}$$

> **Figure 1 — Right-endpoint rectangles under $y = 1/x^2$.** The curve $y = 1/x^2$ for $0 < x \le 5.5$, with unit-width rectangles on $[0,1], [1,2], \ldots, [4,5]$ whose heights are the curve's values at the right endpoints. The first rectangle has area $1/1^2$, the next ones $1/2^2, 1/3^2, 1/4^2, 1/5^2$. Because $1/x^2$ is decreasing, every rectangle from the second on lies entirely *below* the curve.

```plot
{ "title": "Figure 1 — rectangles of area 1/n² lie under y = 1/x²", "width": 480, "height": 300,
  "xRange": [0, 5.6], "yRange": [0, 1.4], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "1/(x*x)", "domain": [0.82, 5.6], "label": "y = 1/x²"}],
  "riemann": [{"fn": "1/(x*x)", "domain": [0, 5], "n": 5, "rule": "right"}],
  "annotations": [
    {"x": 0.5, "y": 1.1, "text": "area = 1/1²"},
    {"x": 1.5, "y": 0.4, "text": "1/2²"},
    {"x": 2.5, "y": 0.25, "text": "1/3²"},
    {"x": 3.5, "y": 0.2, "text": "1/4²"},
    {"x": 4.5, "y": 0.15, "text": "1/5²"},
    {"x": 2.3, "y": 1.0, "text": "y = 1/x²"}
  ] }
```

Now set the first rectangle aside. All the others fit under the curve to the right of $x = 1$, so their total area is less than

$$\int_1^{\infty} \frac{1}{x^2}\,dx = 1,$$

an integral you showed converges in Section 7.8. Put the first rectangle (area 1) back and every partial sum is trapped:

$$s_n < \frac{1}{1^2} + \int_1^{\infty} \frac{1}{x^2}\,dx = 1 + 1 = 2.$$

Two facts now finish the job:

1. **The partial sums are bounded above** (by 2).
2. **The partial sums are increasing**, because every term $1/n^2$ is positive, so each new term pushes $s_n$ up.

An increasing sequence that is bounded above converges: that is the Monotonic Sequence Theorem of Section 11.1. So $\sum 1/n^2$ converges, and its sum (the limit of the $s_n$) is also below 2:

$$\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{1}{1^2} + \frac{1}{2^2} + \frac{1}{3^2} + \frac{1}{4^2} + \cdots < 2$$

**A historical aside worth knowing.** The exact value is $\pi^2/6 \approx 1.6449$, found by Leonhard Euler (1707–1783). This was the famous *Basel problem*; the proof is genuinely hard (Stewart points to Problem 6 of the Problems Plus after Chapter 15, which does it with a double integral). Notice that the table's $s_{5000} = 1.6447$ is still about $0.0002$ short: these sums converge *slowly*, which is exactly why the error estimates later in this section matter.

---

## A second look: $\sum 1/\sqrt{n}$

Now try

$$\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}} = \frac{1}{\sqrt{1}} + \frac{1}{\sqrt{2}} + \frac{1}{\sqrt{3}} + \frac{1}{\sqrt{4}} + \frac{1}{\sqrt{5}} + \cdots$$

with partial sums $s_n = \sum_{i=1}^{n} 1/\sqrt{i}$:

**Table (margin, p. 698) — Partial sums $s_n = \sum_{i=1}^{n} 1/\sqrt{i}$**

| $n$ | $s_n$ |
|---:|---:|
| 5 | 3.2317 |
| 10 | 5.0210 |
| 50 | 12.7524 |
| 100 | 18.5896 |
| 500 | 43.2834 |
| 1000 | 61.8010 |
| 5000 | 139.9681 |

These show no sign of levelling off (roughly, $s_n$ grows like $2\sqrt{n}$), so we suspect divergence. To prove it, flip the picture: this time put each rectangle's height at the **left** endpoint, so the rectangle on $[n, n+1]$ has height $1/\sqrt{n}$ and pokes *above* the curve.

> **Figure 2 — Left-endpoint rectangles over $y = 1/\sqrt{x}$.** The curve $y = 1/\sqrt{x}$ for $x$ from about $0.5$ to $5.5$, with unit-width rectangles on $[1,2], [2,3], [3,4], [4,5]$ whose heights are the curve's values at the left endpoints: areas $1/\sqrt1, 1/\sqrt2, 1/\sqrt3, 1/\sqrt4$. Because the function decreases, each rectangle's top lies above the curve.

```plot
{ "title": "Figure 2 — rectangles of area 1/√n lie above y = 1/√x", "width": 480, "height": 300,
  "xRange": [0, 5.6], "yRange": [0, 1.4], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "1/sqrt(x)", "domain": [0.52, 5.6], "label": "y = 1/√x"}],
  "riemann": [{"fn": "1/sqrt(x)", "domain": [1, 5], "n": 4, "rule": "left"}],
  "annotations": [
    {"x": 1.5, "y": 1.1, "text": "1/√1"},
    {"x": 2.5, "y": 0.8, "text": "1/√2"},
    {"x": 3.5, "y": 0.66, "text": "1/√3"},
    {"x": 4.5, "y": 0.58, "text": "1/√4"},
    {"x": 0.9, "y": 1.3, "text": "y = 1/√x"}
  ] }
```

The total rectangle area is the series itself,

$$\frac{1}{\sqrt1} + \frac{1}{\sqrt2} + \frac{1}{\sqrt3} + \frac{1}{\sqrt4} + \frac{1}{\sqrt5} + \cdots = \sum_{n=1}^{\infty} \frac{1}{\sqrt n},$$

and it is **larger** than the area under $y = 1/\sqrt{x}$ for $x \ge 1$, namely $\int_1^{\infty} x^{-1/2}\,dx$. Section 7.8 told you that integral diverges: $\int_1^t x^{-1/2}\,dx = 2\sqrt t - 2 \to \infty$. Something bigger than an infinite area is infinite, so the series diverges.

**The pattern to remember.** For a convergence proof, put the rectangles *under* the curve (right endpoints) and bound the series above by an integral. For a divergence proof, put them *over* the curve (left endpoints) and bound the series below by an integral. Both pictures need the function to be decreasing; otherwise the rectangles would not sit neatly on one side of the curve.

---

## The Integral Test

The two pictures generalize word for word into a theorem. Its proof, written out with the same two pictures for a general $f$, is at the end of this section (Unit 2).

> **The Integral Test.** Let $f$ be a function that is **continuous, positive and decreasing** on $[1, \infty)$, and set $a_n = f(n)$ (so the $n$th term of the series is the value of $f$ at the integer $n$). Then the series $\sum_{n=1}^{\infty} a_n$ converges **if and only if** the improper integral $\int_1^{\infty} f(x)\,dx$ converges. Spelled out:
>
> (i) If $\displaystyle\int_1^{\infty} f(x)\,dx$ is convergent, then $\displaystyle\sum_{n=1}^{\infty} a_n$ is convergent.
>
> (ii) If $\displaystyle\int_1^{\infty} f(x)\,dx$ is divergent, then $\displaystyle\sum_{n=1}^{\infty} a_n$ is divergent.

Before you use it, check the three hypotheses out loud: **continuous, positive, decreasing**. Students lose marks constantly by skipping "decreasing". If $f$ wiggles, the rectangle-versus-area comparison breaks: think of $f(x) = \sin^2(\pi x)$, which is $0$ at every integer (so $\sum f(n) = 0$ converges) while $\int_1^\infty \sin^2(\pi x)\,dx = \infty$.

> **Note (where to start, and "ultimately decreasing").** Neither the series nor the integral has to start at 1. To test
> $$\sum_{n=4}^{\infty} \frac{1}{(n-3)^2} \quad \text{you use} \quad \int_4^{\infty} \frac{1}{(x-3)^2}\,dx.$$
> And $f$ need not decrease everywhere: it is enough that it be **ultimately decreasing**, i.e. decreasing for all $x$ larger than some number $N$. The test then shows $\sum_{n=N}^{\infty} a_n$ converges, and adding or dropping finitely many terms never changes convergence (Note 4 of Section 11.2), so $\sum_{n=1}^{\infty} a_n$ converges too.

That second point is what makes the test practical: you only care about the *tail* of a series. What happens in the first hundred terms affects the value of the sum but never whether it exists.

### Example 1 — A series that sums to an arctangent-type integral

Test $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2 + 1}$ for convergence or divergence.

*Solution.* Take $f(x) = \dfrac{1}{x^2+1}$. It is continuous everywhere (the denominator never vanishes), positive, and decreasing on $[1,\infty)$ because its denominator increases. So the Integral Test applies. Recall that an improper integral is defined as a limit of ordinary integrals with a finite upper limit $t$:

$$\int_1^{\infty} \frac{1}{x^2+1}\,dx = \lim_{t\to\infty} \int_1^{t} \frac{1}{x^2+1}\,dx = \lim_{t\to\infty} \Big[\tan^{-1} x\Big]_1^{t}$$

$$= \lim_{t\to\infty}\left(\tan^{-1} t - \frac{\pi}{4}\right) = \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4}.$$

Here we used $\tan^{-1} 1 = \pi/4$ and $\tan^{-1} t \to \pi/2$ as $t \to \infty$ (the horizontal asymptote of arctangent). The integral converges, so by the Integral Test the series $\sum 1/(n^2+1)$ converges.

*Commentary.* Do not conclude that the sum is $\pi/4$; see the Note after Example 3. (The true sum is about $1.0767$; the integral starting at 1 has thrown away the area that corresponds to the first term.)

### Example 2 — The p-series

For which values of $p$ is $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^p}$ convergent? (Here $p$ is a fixed real number, the exponent.)

*Solution.* Split by the sign of $p$.

- **$p < 0$.** Then $1/n^p = n^{-p} = n^{|p|} \to \infty$, so $\lim_{n\to\infty} 1/n^p = \infty$.
- **$p = 0$.** Then every term is $1/n^0 = 1$, and $\lim_{n\to\infty} 1/n^p = 1$.

In both cases the terms do not tend to 0, so the series diverges by the Test for Divergence (11.2.7).

- **$p > 0$.** Now $f(x) = 1/x^p$ is continuous, positive and decreasing on $[1,\infty)$ (a positive power of $x$ in the denominator grows). From Chapter 7, formula (7.8.2):
$$\int_1^{\infty} \frac{1}{x^p}\,dx \text{ converges if } p > 1 \text{ and diverges if } p \le 1.$$

By the Integral Test, $\sum 1/n^p$ converges if $p > 1$ and diverges if $0 < p \le 1$. The case $p = 1$ is the harmonic series of Example 7 in Section 11.2, now proved divergent a second way.

*Commentary.* Stewart's margin note makes an honest point: the Integral Test is only as good as your ability to find an antiderivative. For $f(x) = 1/x^p$ that is easy, but for something like $e^{-x^2}$ or $1/(x^3+\sin^2 x+1)$ it is hopeless, which is why Sections 11.4–11.6 build tests that need no integration.

The series of Example 2 is the **p-series**, and it is the single most-used benchmark in the chapter, so Stewart boxes the result.

> **(1) The p-series.** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^p}$ is **convergent if $p > 1$** and **divergent if $p \le 1$**.
>
> Here $n$ is the summation index and $p$ is a fixed real exponent.

How to read it at a glance: the borderline is $p = 1$, and the borderline case itself (the harmonic series) **diverges**. "Bigger power in the denominator means smaller terms means convergence." In the comparison tests of Section 11.4 you will constantly ask, "which $p$-series does this series look like for large $n$?"

**Where this shows up later.** The p-series with $p$ allowed to vary is the Riemann zeta function $\zeta(p) = \sum 1/n^p$ (Exercise 31). In probability, the fact that $\sum 1/n^p$ converges only for $p > 1$ is exactly what decides whether power-law ("heavy-tailed") distributions such as $P(X = n) \propto 1/n^{p}$ can be normalized, and whether they have a finite mean ($p > 2$) or variance ($p > 3$). That is the mathematics behind the "fat tails" that quantitative finance worries about.

### Example 3 — Reading off p-series

(a) $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^3} = \frac{1}{1^3} + \frac{1}{2^3} + \frac{1}{3^3} + \frac{1}{4^3} + \cdots$ is convergent: it is a p-series with $p = 3 > 1$.

(b) $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{1/3}} = \sum_{n=1}^{\infty} \frac{1}{\sqrt[3]{n}} = 1 + \frac{1}{\sqrt[3]{2}} + \frac{1}{\sqrt[3]{3}} + \frac{1}{\sqrt[3]{4}} + \cdots$ is divergent: it is a p-series with $p = \tfrac13 < 1$.

*Commentary.* The skill here is rewriting roots as powers: $\sqrt[3]{n} = n^{1/3}$, $n\sqrt n = n^{3/2}$, $\sqrt[4]{n^3} = n^{3/4}$. Once the exponent is visible the verdict is instant.

> **Note (the sum is not the integral).** The Integral Test tells you *whether* a series converges; it does **not** say the sum equals the integral. For instance
> $$\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6} \quad\text{whereas}\quad \int_1^{\infty} \frac{1}{x^2}\,dx = 1.$$
> So in general
> $$\sum_{n=1}^{\infty} a_n \ne \int_1^{\infty} f(x)\,dx.$$

Look back at Figure 1 to see why: the rectangles and the region under the curve are different shapes. The series and the integral rise or fall together, but their values differ. Unit 2 shows how to turn the difference into a precise error bound.

### Example 4 — A function that is only ultimately decreasing

Determine whether $\displaystyle\sum_{n=1}^{\infty} \frac{\ln n}{n}$ converges or diverges.

*Solution.* Let $f(x) = \dfrac{\ln x}{x}$. For $x > 1$ it is positive (since $\ln x > 0$) and continuous (logarithm is continuous). Whether it decreases is not obvious, because the numerator grows too, so differentiate with the Quotient Rule:

$$f'(x) = \frac{(1/x)\cdot x - \ln x \cdot 1}{x^2} = \frac{1 - \ln x}{x^2}.$$

The denominator $x^2$ is positive, so the sign of $f'$ is the sign of $1 - \ln x$. Thus $f'(x) < 0$ exactly when $\ln x > 1$, i.e. when $x > e$. So $f$ is decreasing for $x > e$: it is ultimately decreasing, which is all the Integral Test (via the Note above) requires. Now integrate, using the substitution $u = \ln x$, $du = dx/x$:

$$\int_1^{\infty} \frac{\ln x}{x}\,dx = \lim_{t\to\infty} \int_1^{t} \frac{\ln x}{x}\,dx = \lim_{t\to\infty} \left[\frac{(\ln x)^2}{2}\right]_1^{t} = \lim_{t\to\infty} \frac{(\ln t)^2}{2} = \infty.$$

(At the lower limit, $(\ln 1)^2/2 = 0$.) The improper integral diverges, so by the Integral Test $\sum (\ln n)/n$ diverges.

*Commentary.* There is a faster sanity check: for $n \ge 3$, $\ln n > 1$, so $\dfrac{\ln n}{n} > \dfrac1n$, a term of the divergent harmonic series. That is the Comparison Test of Section 11.4 in disguise. Notice too that the starting point of the integral did not matter: integrating from 1 or from 3, the divergence comes from the tail.

> **Figure (for Example 4) — $f(x) = (\ln x)/x$ rises, peaks at $x = e$, then decreases.** The curve on $(0.6, 20]$, with its maximum point $(e, 1/e)$ marked. Only the part to the right of $e$ is used by the Integral Test. This is an added illustration, not one of Stewart's figures.

```plot
{ "title": "f(x) = ln x / x is decreasing only for x > e", "width": 480, "height": 280,
  "xRange": [0, 20], "yRange": [-0.3, 0.5], "xStep": 2, "yStep": 0.1,
  "curves": [{"fn": "log(x)/x", "domain": [0.75, 20], "label": "y = ln x / x"}],
  "points": [{"x": 2.71828, "y": 0.36788, "label": "(e, 1/e)"}],
  "lines": [{"type": "vertical", "x": 2.71828, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 11, "y": 0.3, "text": "decreasing for x > e"}] }
```

---

## Summary of Unit 1

- Positive decreasing terms $a_n = f(n)$ form a staircase that can be compared with $\int f$.
- **Integral Test:** $f$ continuous, positive, (ultimately) decreasing; then $\sum a_n$ and $\int_1^\infty f$ converge or diverge together.
- **p-series:** $\sum 1/n^p$ converges iff $p > 1$.
- The sum and the integral are different numbers.

---

*End of Unit 1 of Section 11.3. Unit 2 covers estimating the sum of a series (the remainder estimate (2), the sandwich (3), Examples 5–6) and the proof of the Integral Test (Figures 3–6).*
