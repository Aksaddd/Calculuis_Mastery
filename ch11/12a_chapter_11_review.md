# Chapter 11 Review — Infinite Sequences and Series

*Covers pp. 758–760 of the book (PDF pp. 786–788). The chapter review in Stewart's order: Concept Check (questions 1–12, each followed by a model answer you can test yourself against), True-False Quiz (statements 1–20), and Review Exercises 1–62. Prompts are restated in my own words; the mathematics is exactly Stewart's.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (None appear in this review.)
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required. (None appear in this review.)

---

## Concept Check

Try to answer each question aloud before reading the model answer. The answers are deliberately compact: they are the statements you should be able to write from memory in an exam, with every symbol explained.

**1.** (a) What does it mean for a sequence to converge? (b) For a series to converge? (c) What is meant by $\lim_{n \to \infty} a_n = 3$? (d) What is meant by $\sum_{n=1}^{\infty} a_n = 3$?

*Model answer.* (a) A sequence $\{a_n\}$ (a list $a_1, a_2, a_3, \dots$ indexed by the positive integer $n$) converges if there is a number $L$ with $\lim_{n\to\infty} a_n = L$: the terms get, and stay, as close to $L$ as you like once $n$ is large. (b) A series $\sum a_n$ converges if its sequence of partial sums $s_n = a_1 + a_2 + \cdots + a_n$ converges; the limit $s = \lim s_n$ is the sum. (c) For every $\varepsilon > 0$ (a tolerance) there is an integer $N$ such that $|a_n - 3| < \varepsilon$ whenever $n > N$. (d) The partial sums $s_n$ approach 3: $\lim_{n\to\infty} s_n = 3$. Keep (c) and (d) apart: (c) is about the *terms*, (d) about the *running totals*.

**2.** (a) Bounded sequence? (b) Monotonic sequence? (c) What do you know about a sequence that is both?

*Model answer.* (a) $\{a_n\}$ is bounded above if some $M$ satisfies $a_n \le M$ for all $n$, bounded below if some $m$ satisfies $m \le a_n$ for all $n$, and bounded if both. (b) Monotonic means either increasing ($a_n < a_{n+1}$ for all $n$) or decreasing ($a_n > a_{n+1}$ for all $n$). (c) The Monotonic Sequence Theorem: every bounded, monotonic sequence converges. This is the tool for recursively defined sequences (Exercise 9 below).

**3.** (a) What is a geometric series, when does it converge, and what is its sum? (b) What is a $p$-series and when does it converge?

*Model answer.* (a) $\sum_{n=1}^{\infty} ar^{n-1} = a + ar + ar^2 + \cdots$, where $a$ is the first term and $r$ the common ratio (each term divided by the previous one). It converges exactly when $|r| < 1$, and then

$$\sum_{n=1}^{\infty} ar^{n-1} = \frac{a}{1 - r}, \qquad |r| < 1.$$

For $|r| \ge 1$ (and $a \ne 0$) it diverges. (b) $\sum_{n=1}^{\infty} \dfrac{1}{n^p}$, where $p$ is a fixed real exponent; it converges if $p > 1$ and diverges if $p \le 1$ (with $p = 1$ the harmonic series).

**4.** If $\sum a_n = 3$ and $s_n$ is the $n$th partial sum, what are $\lim_{n\to\infty} a_n$ and $\lim_{n\to\infty} s_n$?

*Model answer.* $\lim s_n = 3$ by definition of the sum, and $\lim a_n = 0$ because $a_n = s_n - s_{n-1} \to 3 - 3 = 0$.

**5.** State: (a) the Test for Divergence, (b) the Integral Test, (c) the Comparison Test, (d) the Limit Comparison Test, (e) the Alternating Series Test, (f) the Ratio Test, (g) the Root Test.

*Model answer.*

> **(a) Test for Divergence.** If $\lim_{n\to\infty} a_n$ does not exist or is not 0, then $\sum a_n$ diverges.

> **(b) Integral Test.** Suppose $f$ is continuous, positive and decreasing on $[1, \infty)$ and $a_n = f(n)$. Then $\sum_{n=1}^{\infty} a_n$ converges if and only if $\int_1^{\infty} f(x)\,dx$ converges.

> **(c) Comparison Test.** Let $\sum a_n$ and $\sum b_n$ have positive terms. If $\sum b_n$ converges and $a_n \le b_n$ for all $n$, then $\sum a_n$ converges. If $\sum b_n$ diverges and $a_n \ge b_n$ for all $n$, then $\sum a_n$ diverges.

> **(d) Limit Comparison Test.** Let $\sum a_n$ and $\sum b_n$ have positive terms. If $\lim_{n\to\infty} a_n/b_n = c$ with $0 < c < \infty$ (a finite positive number), then either both series converge or both diverge.

> **(e) Alternating Series Test.** If $\sum (-1)^{n-1} b_n$ with $b_n > 0$ satisfies $b_{n+1} \le b_n$ for all $n$ and $\lim_{n\to\infty} b_n = 0$, then the series converges.

> **(f) Ratio Test.** Let $L = \lim_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$. If $L < 1$, $\sum a_n$ converges absolutely; if $L > 1$ or $L = \infty$, it diverges; if $L = 1$ the test is inconclusive.

> **(g) Root Test.** Let $L = \lim_{n\to\infty} \sqrt[n]{|a_n|}$. The same three conclusions as the Ratio Test hold: $L < 1$ absolute convergence, $L > 1$ (or $\infty$) divergence, $L = 1$ no information.

**6.** (a) Absolutely convergent series? (b) What follows from absolute convergence? (c) Conditionally convergent series?

*Model answer.* (a) $\sum a_n$ is absolutely convergent if $\sum |a_n|$ converges. (b) An absolutely convergent series is convergent (Theorem 3 of Section 11.6), and every rearrangement of it has the same sum. (c) Conditionally convergent: $\sum a_n$ converges but $\sum |a_n|$ diverges, as with the alternating harmonic series.

**7.** How do you estimate the sum of a series shown convergent by (a) the Integral Test, (b) the Comparison Test, (c) the Alternating Series Test?

*Model answer.* Write $s$ for the true sum, $s_n$ for the $n$th partial sum and $R_n = s - s_n$ for the remainder (the error of stopping after $n$ terms).

(a) With $f$ as in the Integral Test,

$$\int_{n+1}^{\infty} f(x)\,dx \le R_n \le \int_{n}^{\infty} f(x)\,dx,$$

so $s_n + \int_{n+1}^{\infty} f \le s \le s_n + \int_n^{\infty} f$.

(b) If $a_n \le b_n$, the remainder of $\sum a_n$ is at most the remainder $T_n$ of $\sum b_n$: $R_n \le T_n$. Pick a comparison series whose tail you can bound (a geometric series or a $p$-series via the integral estimate).

(c) Alternating Series Estimation Theorem: $|R_n| = |s - s_n| \le b_{n+1}$, the size of the first omitted term.

**8.** (a) General form of a power series? (b) Radius of convergence? (c) Interval of convergence?

*Model answer.* (a) $\sum_{n=0}^{\infty} c_n (x - a)^n = c_0 + c_1(x - a) + c_2(x - a)^2 + \cdots$, where $x$ is the variable, $a$ the center and $c_n$ the coefficients. (b) The number $R \ge 0$ (possibly $\infty$) such that the series converges for $|x - a| < R$ and diverges for $|x - a| > R$; at $|x - a| = R$ anything can happen. (c) The set of all $x$ at which it converges: $(a - R, a + R)$ together with whichever endpoints work, so one of $(a-R,a+R)$, $(a-R,a+R]$, $[a-R,a+R)$, $[a-R,a+R]$; or the single point $\{a\}$ if $R = 0$, or $(-\infty,\infty)$ if $R = \infty$.

**9.** Let $f(x)$ be the sum of a power series with radius $R$. (a) How do you differentiate $f$, and what is the radius of the derivative's series? (b) How do you integrate $f$, and what is the radius of the series for $\int f(x)\,dx$?

*Model answer.* With $f(x) = \sum_{n=0}^{\infty} c_n(x - a)^n$ on $|x - a| < R$, work term by term:

$$f'(x) = \sum_{n=1}^{\infty} n c_n (x - a)^{n-1}, \qquad \int f(x)\,dx = C + \sum_{n=0}^{\infty} c_n \frac{(x - a)^{n+1}}{n + 1},$$

where $C$ is the constant of integration. Both new series have the same radius $R$ (endpoint behavior can change).

**10.** (a) The $n$th-degree Taylor polynomial of $f$ at $a$. (b) The Taylor series of $f$ at $a$. (c) The Maclaurin series of $f$. (d) How do you show that $f(x)$ equals its Taylor series? (e) Taylor's Inequality.

*Model answer.* Here $f^{(i)}(a)$ is the $i$th derivative of $f$ at the center $a$, and $i!$ is $i$ factorial.

(a) $$T_n(x) = \sum_{i=0}^{n} \frac{f^{(i)}(a)}{i!}(x - a)^i = f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots + \frac{f^{(n)}(a)}{n!}(x-a)^n.$$

(b) $$\sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}(x - a)^n.$$

(c) The case $a = 0$: $\displaystyle\sum_{n=0}^{\infty} \frac{f^{(n)}(0)}{n!}x^n$.

(d) Show that the remainder $R_n(x) = f(x) - T_n(x)$ tends to 0 as $n \to \infty$ for the $x$ in question (usually via Taylor's Inequality).

(e) If $|f^{(n+1)}(x)| \le M$ for $|x - a| \le d$, where $M$ is a bound on the $(n{+}1)$st derivative and $d$ the half-width of the interval, then

$$|R_n(x)| \le \frac{M}{(n+1)!}\,|x - a|^{n+1} \quad \text{for } |x - a| \le d.$$

**11.** Give the Maclaurin series and interval of convergence of (a) $1/(1-x)$, (b) $e^x$, (c) $\sin x$, (d) $\cos x$, (e) $\tan^{-1}x$.

*Model answer.*

| function | Maclaurin series | interval |
|---|---|---|
| $\dfrac{1}{1-x}$ | $\displaystyle\sum_{n=0}^{\infty} x^n = 1 + x + x^2 + \cdots$ | $(-1, 1)$ |
| $e^x$ | $\displaystyle\sum_{n=0}^{\infty} \frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \cdots$ | $(-\infty, \infty)$ |
| $\sin x$ | $\displaystyle\sum_{n=0}^{\infty} (-1)^n\frac{x^{2n+1}}{(2n+1)!} = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots$ | $(-\infty, \infty)$ |
| $\cos x$ | $\displaystyle\sum_{n=0}^{\infty} (-1)^n\frac{x^{2n}}{(2n)!} = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots$ | $(-\infty, \infty)$ |
| $\tan^{-1} x$ | $\displaystyle\sum_{n=0}^{\infty} (-1)^n\frac{x^{2n+1}}{2n+1} = x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots$ | $[-1, 1]$ |

**12.** Write the binomial series for $(1 + x)^k$ and give its radius of convergence.

*Model answer.* For any real exponent $k$,

$$(1 + x)^k = \sum_{n=0}^{\infty} \binom{k}{n} x^n = 1 + kx + \frac{k(k-1)}{2!}x^2 + \frac{k(k-1)(k-2)}{3!}x^3 + \cdots,$$

where $\dbinom{k}{n} = \dfrac{k(k-1)\cdots(k-n+1)}{n!}$ is the binomial coefficient (and $\binom{k}{0} = 1$). The radius of convergence is $R = 1$ (if $k$ is a nonnegative integer the series stops and is a polynomial valid for all $x$).

---

## True-False Quiz

Decide whether each statement is true or false. If true, say why; if false, say why or produce a counterexample. The habit this builds is the most valuable one in the chapter: every convergence test has hypotheses, and most false statements below are a test applied without them.

**1.** If $\lim_{n\to\infty} a_n = 0$, then $\sum a_n$ is convergent.

**2.** The series $\sum_{n=1}^{\infty} n^{-\sin 1}$ is convergent.

**3.** If $\lim_{n\to\infty} a_n = L$, then $\lim_{n\to\infty} a_{2n+1} = L$.

**4.** If $\sum c_n 6^n$ is convergent, then $\sum c_n (-2)^n$ is convergent.

**5.** If $\sum c_n 6^n$ is convergent, then $\sum c_n (-6)^n$ is convergent.

**6.** If $\sum c_n x^n$ diverges when $x = 6$, then it diverges when $x = 10$.

**7.** The Ratio Test can decide whether $\sum 1/n^3$ converges.

**8.** The Ratio Test can decide whether $\sum 1/n!$ converges.

**9.** If $0 \le a_n \le b_n$ and $\sum b_n$ diverges, then $\sum a_n$ diverges.

**10.** $\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n}{n!} = \frac{1}{e}$

**11.** If $-1 < \alpha < 1$, then $\lim_{n\to\infty} \alpha^n = 0$.

**12.** If $\sum a_n$ is divergent, then $\sum |a_n|$ is divergent.

**13.** If $f(x) = 2x - x^2 + \tfrac13 x^3 - \cdots$ converges for all $x$, then $f'''(0) = 2$.

**14.** If $\{a_n\}$ and $\{b_n\}$ are divergent, then $\{a_n + b_n\}$ is divergent.

**15.** If $\{a_n\}$ and $\{b_n\}$ are divergent, then $\{a_n b_n\}$ is divergent.

**16.** If $\{a_n\}$ is decreasing and $a_n > 0$ for all $n$, then $\{a_n\}$ is convergent.

**17.** If $a_n > 0$ and $\sum a_n$ converges, then $\sum (-1)^n a_n$ converges.

**18.** If $a_n > 0$ and $\lim_{n\to\infty} (a_{n+1}/a_n) < 1$, then $\lim_{n\to\infty} a_n = 0$.

**19.** $0.99999\ldots = 1$

**20.** If $\sum_{n=1}^{\infty} a_n = A$ and $\sum_{n=1}^{\infty} b_n = B$, then $\sum_{n=1}^{\infty} a_n b_n = AB$.

*How to work the quiz.* For each statement ask: which theorem would make it true, and does the statement supply all of that theorem's hypotheses? When it does not, the missing hypothesis points straight at a counterexample (the harmonic series, $a_n = (-1)^n$, and the alternating harmonic series between them break most of the false ones). For 4–6, recall that a power series centered at 0 converging at $x = 6$ forces $R \ge 6$, while diverging at $x = 6$ forces $R \le 6$. For 13, a convergent power series is its own Maclaurin series, so $c_3 = f'''(0)/3!$.

---

## Exercises

### Sequences (Exercises 1–10)

**1–8.** Decide whether the sequence converges or diverges; if it converges, find its limit.

**1.** $a_n = \dfrac{2 + n^3}{1 + 2n^3}$

**2.** $a_n = \dfrac{9^{n+1}}{10^n}$

**3.** $a_n = \dfrac{n^3}{1 + n^2}$

**4.** $a_n = \cos(n\pi/2)$

**5.** $a_n = \dfrac{n \sin n}{n^2 + 1}$

**6.** $a_n = \dfrac{\ln n}{\sqrt{n}}$

**7.** $\{(1 + 3/n)^{4n}\}$

**8.** $\{(-10)^n / n!\}$

**9.** A sequence is defined recursively by $a_1 = 1$, $a_{n+1} = \tfrac13(a_n + 4)$. Show that $\{a_n\}$ is increasing and that $a_n < 2$ for every $n$. Conclude that $\{a_n\}$ converges, and find its limit.

**10.** `[GRAPH]` Show that $\lim_{n\to\infty} n^4 e^{-n} = 0$, then use a graph to find the smallest $N$ that works for $\varepsilon = 0.1$ in the precise ($\varepsilon$–$N$) definition of a limit.

> **Graph for Exercise 10 — $y = x^4e^{-x}$ against the tolerance band.** The curve rises from the origin to its peak at $x = 4$ (height $256e^{-4} \approx 4.69$) and then decays toward 0; the dashed horizontal line is $y = 0.1$. You need the last $x$ where the curve is above the line; the smallest integer $N$ beyond it is the answer.

```plot
{ "title": "Exercise 10 — y = x⁴e^(−x) and y = 0.1", "width": 500, "height": 300, "xRange": [0, 20], "yRange": [0, 5], "xStep": 2, "yStep": 1,
  "curves": [{"fn": "x^4*exp(-x)", "color": "#24603a", "label": "y = x⁴e^(−x)"}],
  "lines": [{"type": "horizontal", "y": 0.1, "color": "#1f6fb2", "dash": "4 4"}],
  "annotations": [{"x": 15, "y": 0.45, "text": "y = 0.1", "color": "#1f6fb2"}] }
```

### Convergence or divergence of series (Exercises 11–22)

**11–22.** Decide whether the series converges or diverges.

**11.** $\displaystyle\sum_{n=1}^{\infty} \frac{n}{n^3 + 1}$

**12.** $\displaystyle\sum_{n=1}^{\infty} \frac{n^2 + 1}{n^3 + 1}$

**13.** $\displaystyle\sum_{n=1}^{\infty} \frac{n^3}{5^n}$

**14.** $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{\sqrt{n + 1}}$

**15.** $\displaystyle\sum_{n=2}^{\infty} \frac{1}{n\sqrt{\ln n}}$

**16.** $\displaystyle\sum_{n=1}^{\infty} \ln\!\left(\frac{n}{3n + 1}\right)$

**17.** $\displaystyle\sum_{n=1}^{\infty} \frac{\cos 3n}{1 + (1.2)^n}$

**18.** $\displaystyle\sum_{n=1}^{\infty} \frac{n^{2n}}{(1 + 2n^2)^n}$

**19.** $\displaystyle\sum_{n=1}^{\infty} \frac{1 \cdot 3 \cdot 5 \cdot \cdots \cdot (2n - 1)}{5^n\, n!}$

**20.** $\displaystyle\sum_{n=1}^{\infty} \frac{(-5)^{2n}}{n^2\, 9^n}$

**21.** $\displaystyle\sum_{n=1}^{\infty} (-1)^{n-1}\frac{\sqrt{n}}{n + 1}$

**22.** $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt{n + 1} - \sqrt{n - 1}}{n}$

### Absolute, conditional or divergent (Exercises 23–26)

**23–26.** Classify the series as conditionally convergent, absolutely convergent, or divergent.

**23.** $\displaystyle\sum_{n=1}^{\infty} (-1)^{n-1} n^{-1/3}$

**24.** $\displaystyle\sum_{n=1}^{\infty} (-1)^{n-1} n^{-3}$

**25.** $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n (n + 1) 3^n}{2^{2n+1}}$

**26.** $\displaystyle\sum_{n=2}^{\infty} \frac{(-1)^n \sqrt{n}}{\ln n}$

### Sums of series (Exercises 27–31)

**27–31.** Find the sum.

**27.** $\displaystyle\sum_{n=1}^{\infty} \frac{(-3)^{n-1}}{2^{3n}}$

**28.** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n + 3)}$

**29.** $\displaystyle\sum_{n=1}^{\infty} \left[\tan^{-1}(n + 1) - \tan^{-1} n\right]$

**30.** $\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n \pi^n}{3^{2n}(2n)!}$

**31.** $1 - e + \dfrac{e^2}{2!} - \dfrac{e^3}{3!} + \dfrac{e^4}{4!} - \cdots$

### Assorted problems (Exercises 32–39)

**32.** Write the repeating decimal $4.17326326326\ldots$ as a fraction.

**33.** Prove that $\cosh x \ge 1 + \tfrac12 x^2$ for every $x$.

**34.** For which $x$ does $\sum_{n=1}^{\infty} (\ln x)^n$ converge?

**35.** Find $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^5}$ correct to four decimal places.

**36.** (a) Compute the partial sum $s_5$ of $\sum_{n=1}^{\infty} 1/n^6$ and estimate the error of using it in place of the full sum. (b) Find the sum correct to five decimal places.

**37.** Approximate $\sum_{n=1}^{\infty} (2 + 5^n)^{-1}$ by the sum of its first eight terms, and estimate the error.

**38.** (a) Prove that $\displaystyle\sum_{n=1}^{\infty} \frac{n^n}{(2n)!}$ converges. (b) Conclude that $\displaystyle\lim_{n\to\infty} \frac{n^n}{(2n)!} = 0$.

**39.** Prove that if $\sum_{n=1}^{\infty} a_n$ converges absolutely, then so does

$$\sum_{n=1}^{\infty} \left(\frac{n + 1}{n}\right) a_n.$$

### Power series (Exercises 40–44)

**40–43.** Find the radius of convergence and the interval of convergence.

**40.** $\displaystyle\sum_{n=1}^{\infty} (-1)^n \frac{x^n}{n^2 5^n}$

**41.** $\displaystyle\sum_{n=1}^{\infty} \frac{(x + 2)^n}{n\, 4^n}$

**42.** $\displaystyle\sum_{n=1}^{\infty} \frac{2^n (x - 2)^n}{(n + 2)!}$

**43.** $\displaystyle\sum_{n=0}^{\infty} \frac{2^n (x - 3)^n}{\sqrt{n + 3}}$

**44.** Find the radius of convergence of

$$\sum_{n=1}^{\infty} \frac{(2n)!}{(n!)^2}\, x^n.$$

### Taylor and Maclaurin series (Exercises 45–56)

**45.** Find the Taylor series of $f(x) = \sin x$ centered at $a = \pi/6$.

**46.** Find the Taylor series of $f(x) = \cos x$ centered at $a = \pi/3$.

**47–54.** Find the Maclaurin series of $f$ and its radius of convergence. Either the definition of a Maclaurin series or known series (geometric, binomial, or the Maclaurin series of $e^x$, $\sin x$, $\tan^{-1}x$) may be used.

**47.** $f(x) = \dfrac{x^2}{1 + x}$

**48.** $f(x) = \tan^{-1}(x^2)$

**49.** $f(x) = \ln(1 - x)$

**50.** $f(x) = xe^{2x}$

**51.** $f(x) = \sin(x^4)$

**52.** $f(x) = 10^x$

**53.** $f(x) = 1/\sqrt[4]{16 - x}$

**54.** $f(x) = (1 - 3x)^{-5}$

**55.** Write $\displaystyle\int \frac{e^x}{x}\,dx$ as an infinite series.

**56.** Use series to approximate $\displaystyle\int_0^1 \sqrt{1 + x^4}\,dx$ to two decimal places.

### Taylor polynomials and their accuracy (Exercises 57–58)

**57–58.** (a) Approximate $f$ by its Taylor polynomial of degree $n$ centered at $a$.
`[GRAPH]` (b) Graph $f$ and $T_n$ together.
(c) Use Taylor's Inequality to bound the error of $f(x) \approx T_n(x)$ on the given interval.
`[GRAPH]` (d) Check (c) by graphing $|R_n(x)|$.

**57.** $f(x) = \sqrt{x}$, $a = 1$, $n = 3$, $0.9 \le x \le 1.1$

**58.** $f(x) = \sec x$, $a = 0$, $n = 2$, $0 \le x \le \pi/6$

### Applications and theory (Exercises 59–62)

**59.** Evaluate by series:

$$\lim_{x\to 0} \frac{\sin x - x}{x^3}$$

**60.** `[GRAPH]` An object of mass $m$ at height $h$ above the earth's surface feels the gravitational force

$$F = \frac{mgR^2}{(R + h)^2},$$

where $R$ is the earth's radius and $g$ the acceleration due to gravity at the surface.
(a) Write $F$ as a series in powers of $h/R$.
(b) Keeping only the first term gives the familiar $F \approx mg$, used when $h$ is much smaller than $R$. Use the Alternating Series Estimation Theorem to find the heights $h$ for which $F \approx mg$ is accurate to within one percent. (Take $R = 6400$ km.)

**61.** Suppose $f(x) = \sum_{n=0}^{\infty} c_n x^n$ for every $x$.
(a) If $f$ is odd, prove that $c_0 = c_2 = c_4 = \cdots = 0$.
(b) If $f$ is even, prove that $c_1 = c_3 = c_5 = \cdots = 0$.

**62.** For $f(x) = e^{x^2}$, prove that $f^{(2n)}(0) = \dfrac{(2n)!}{n!}$.

---

## Study guide

The review mixes every idea of the chapter, so the real skill being tested is *choosing* the tool. A short must-do list:

- **Sequences: 1, 7, 9.** Exercise 7 is the $(1 + x/n)^n \to e^x$ limit in disguise (take logarithms and use l'Hospital); Exercise 9 is the template for every recursive sequence (induction for monotone and bounded, then solve $L = \tfrac13(L + 4)$).
- **Choosing a test: 15, 18, 19, 22.** 15 needs the Integral Test (substitute $u = \ln x$); 18 is built for the Root Test; 19 for the Ratio Test (the odd-number product gains one factor $2n+1$ per step); 22 is a rationalize-then-Limit-Comparison problem.
- **Classification: 25, 26.** In 25 the Ratio Test settles everything at once; in 26 check the Test for Divergence before anything else.
- **Sums: 28, 30, 31.** Telescoping (partial fractions), then recognizing $\cos x$ and $e^x$ at specific inputs. Recognition of the five standard series in Concept Check 11 is what these reward.
- **Error estimates: 35, 36, 37.** One each for the alternating, integral and comparison remainders of Concept Check 7.
- **Power series and Maclaurin series: 41, 43, 49, 53, 56.** Always test both endpoints separately; for 53 factor out $16^{-1/4}$ before using the binomial series.
- **Applications: 59, 60.** Series turn limits and physics formulas into polynomials: 59 is the cleanest example of replacing l'Hospital by a series, and 60 shows why $F \approx mg$ is a one-term Taylor approximation.

If you only have an hour, do 9, 19, 26, 36, 41, 53 and 59: together they touch every major theorem of Chapter 11.

---

*End of the Chapter 11 Review. The Problems Plus set that follows on p. 761 is covered in its own unit.*
