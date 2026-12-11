# Section 11.4 — The Limit Comparison Test and Estimating Sums

*Covers pp. 707–708 of the book (PDF pp. 735–736). This unit proves the Limit Comparison Test, uses it in Examples 3–4, and then shows how a comparison also bounds the error when you approximate a sum (Example 5).*

---

## The Limit Comparison Test

Unit 1 ended with $\sum 1/(2^n - 1)$: its terms are *slightly bigger* than those of the convergent series $\sum 1/2^n$, so the direct Comparison Test is silent. What really matters is not which term is bigger but that the two terms are **of the same size in the long run**. The Limit Comparison Test measures that with a ratio.

> **The Limit Comparison Test.** Suppose that $\sum a_n$ and $\sum b_n$ are series with positive terms. If
> $$\lim_{n \to \infty} \frac{a_n}{b_n} = c$$
> where $c$ is a finite number and $c > 0$, then either both series converge or both diverge.

Variables: $a_n$ is the term of the series you are testing, $b_n$ the term of a benchmark series you understand, and $c$ is the limiting ratio of the two. The condition $0 < c < \infty$ says "$a_n \approx c\, b_n$ for large $n$": the two series differ, asymptotically, only by a constant factor, and a constant factor cannot turn a finite sum into an infinite one or vice versa.

(Stewart's margin note: Exercises 40 and 41 deal with the boundary cases $c = 0$ and $c = \infty$, where only one direction of the conclusion survives.)

### Proof

Choose positive numbers $m$ and $M$ with $m < c < M$ (a little below and a little above $c$). Because $a_n/b_n$ approaches $c$, it eventually lies strictly between them: there is an integer $N$ with

$$m < \frac{a_n}{b_n} < M \qquad \text{when } n > N,$$

and multiplying through by the positive number $b_n$,

$$m\,b_n < a_n < M\,b_n \qquad \text{when } n > N .$$

- If $\sum b_n$ converges, so does $\sum M b_n$, and $a_n < M b_n$ for $n > N$; part (i) of the Comparison Test (with Note 1) gives convergence of $\sum a_n$.
- If $\sum b_n$ diverges, so does $\sum m b_n$ (this is where $m > 0$, i.e. $c > 0$, is needed), and $a_n > m b_n$; part (ii) gives divergence of $\sum a_n$. $\blacksquare$

**Why you will prefer this test.** With the direct test you must prove an inequality, and you must get its direction right. With the limit test you only compute a limit, and lower-order terms of either sign simply wash out.

### Example 3 — Settling the series from Note 2

Test the series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{2^n - 1}$ for convergence or divergence.

*Solution.* Use the Limit Comparison Test with

$$a_n = \frac{1}{2^n - 1}, \qquad b_n = \frac{1}{2^n}.$$

Then

$$\lim_{n \to \infty} \frac{a_n}{b_n} = \lim_{n \to \infty} \frac{1/(2^n - 1)}{1/2^n} = \lim_{n \to \infty} \frac{2^n}{2^n - 1} = \lim_{n \to \infty} \frac{1}{1 - 1/2^n} = 1 > 0 .$$

(The third equality divides numerator and denominator by $2^n$; then $1/2^n \to 0$.) The limit exists, is positive and finite, and $\sum 1/2^n$ is a convergent geometric series ($r = \tfrac12$). By the Limit Comparison Test, $\sum \dfrac{1}{2^n - 1}$ converges. $\blacksquare$

The ratio $a_n/b_n = 2^n/(2^n - 1)$ starts at $2$ and drops quickly to $1$:

```plot
{ "title": "Illustration — the ratio aₙ/bₙ = 2ⁿ/(2ⁿ − 1) in Example 3", "width": 460, "height": 280,
  "xRange": [0, 11], "yRange": [0, 2.2], "xStep": 1, "yStep": 0.5, "xLabel": "n", "yLabel": "aₙ / bₙ",
  "curves": [
    {"data": [[1,2],[2,1.3333],[3,1.1429],[4,1.0667],[5,1.0323],[6,1.0159],[7,1.0079],[8,1.0039],[9,1.002],[10,1.001]], "mode": "scatter", "color": "#b04a2f"}
  ],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 8, "y": 1.2, "text": "c = 1", "color": "#555"}] }
```

### Example 4 — Keeping only the dominant powers

Determine whether the series $\displaystyle\sum_{n=1}^{\infty} \frac{2n^2 + 3n}{\sqrt{5 + n^5}}$ converges or diverges.

*Solution.* The dominant part of the numerator is $2n^2$; the dominant part of the denominator is $\sqrt{n^5} = n^{5/2}$. That suggests

$$a_n = \frac{2n^2 + 3n}{\sqrt{5 + n^5}}, \qquad b_n = \frac{2n^2}{n^{5/2}} = \frac{2}{n^{1/2}} .$$

Now compute the ratio:

$$\lim_{n \to \infty} \frac{a_n}{b_n} = \lim_{n \to \infty} \frac{2n^2 + 3n}{\sqrt{5 + n^5}} \cdot \frac{n^{1/2}}{2} = \lim_{n \to \infty} \frac{2n^{5/2} + 3n^{3/2}}{2\sqrt{5 + n^5}} .$$

Divide numerator and denominator by $n^{5/2}$, writing $n^{5/2} = \sqrt{n^5}$ inside the root:

$$= \lim_{n \to \infty} \frac{2 + \dfrac{3}{n}}{2\sqrt{\dfrac{5}{n^5} + 1}} = \frac{2 + 0}{2\sqrt{0 + 1}} = 1 .$$

Since $\sum b_n = 2\sum 1/n^{1/2}$ is divergent ($p$-series with $p = \tfrac12 < 1$), the given series diverges by the Limit Comparison Test. $\blacksquare$

**Commentary.** The ratio here approaches $1$ slowly (it is about $1.1$ at $n = 15$), but the test only needs the limit. A direct comparison would also work, since $a_n \ge \dfrac{2n^2}{\sqrt{6n^5}}$ for $n \ge 1$, but finding that inequality takes some fiddling; the limit test skips it.

```plot
{ "title": "Illustration — the ratio aₙ/bₙ in Example 4 tends to 1", "width": 460, "height": 280,
  "xRange": [0, 16], "yRange": [0, 2], "xStep": 1, "yStep": 0.5, "xLabel": "n", "yLabel": "aₙ / bₙ",
  "curves": [
    {"data": [[1,1.0206],[2,1.6275],[3,1.4848],[4,1.3717],[5,1.299],[6,1.2496],[7,1.2141],[8,1.1874],[9,1.1666],[10,1.15],[11,1.1363],[12,1.125],[13,1.1154],[14,1.1071],[15,1.1]], "mode": "scatter", "color": "#b04a2f"}
  ],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}] }
```

> **Rule of thumb.** For many series you can find a suitable comparison series $\sum b_n$ by keeping only the highest powers of $n$ in the numerator and in the denominator.

For example, $\dfrac{n^2 - 5n}{n^3 + n + 1}$ behaves like $\dfrac{n^2}{n^3} = \dfrac1n$, and $\dfrac{n + 4^n}{n + 6^n}$ behaves like $\left(\tfrac46\right)^n$. Once the dominant-term guess is made, the Limit Comparison Test is the quickest way to make it rigorous.

**Connection to asymptotics.** Writing $a_n \sim b_n$ for $a_n/b_n \to 1$ (or to any positive constant), the test says: *asymptotically equivalent positive series share their fate.* This is the same language used for tail behaviour of distributions in probability: whether $E[X] = \sum k\,P(X = k)$ is finite depends only on how fast $P(X = k)$ decays, i.e. on which $p$-series it resembles.

## Estimating Sums

A comparison proves convergence, but it can also say *how close* a partial sum is to the true sum. As in Section 11.3, let $s$ be the sum of $\sum a_n$ and $s_n$ its $n$th partial sum, and define the **remainder** (the error of stopping after $n$ terms)

$$R_n = s - s_n = a_{n+1} + a_{n+2} + \cdots$$

For the comparison series $\sum b_n$, with sum $t$ and partial sums $t_n$, the corresponding remainder is

$$T_n = t - t_n = b_{n+1} + b_{n+2} + \cdots$$

If $a_n \le b_n$ for all $n$, adding term by term gives

$$R_n \le T_n .$$

So any bound on the comparison series' tail is automatically a bound on your error. Two cases are easy:

- $\sum b_n$ is a **$p$-series**: bound $T_n$ with the Remainder Estimate for the Integral Test (Section 11.3), $T_n \le \displaystyle\int_n^\infty f(x)\,dx$.
- $\sum b_n$ is a **geometric series**: $T_n$ is itself a geometric series, which you can sum exactly (see Exercises 35 and 36).

Either way, $R_n$ is at most $T_n$.

### Example 5 — Approximating $\sum 1/(n^3 + 1)$

Use the sum of the first 100 terms to approximate the sum of the series $\sum 1/(n^3 + 1)$. Estimate the error involved in this approximation.

*Solution.* Since

$$\frac{1}{n^3 + 1} < \frac{1}{n^3},$$

the given series converges by the Comparison Test (benchmark: $p$-series with $p = 3$). The remainder $T_n$ for the comparison series $\sum 1/n^3$ was estimated in Example 5 of Section 11.3 with the Integral Test remainder estimate:

$$T_n \le \int_n^\infty \frac{1}{x^3}\,dx = \left[-\frac{1}{2x^2}\right]_n^\infty = \frac{1}{2n^2}.$$

Therefore the remainder for the given series satisfies

$$R_n \le T_n \le \frac{1}{2n^2}.$$

With $n = 100$,

$$R_{100} \le \frac{1}{2(100)^2} = 0.00005 .$$

A programmable calculator or computer gives

$$\sum_{n=1}^{\infty} \frac{1}{n^3 + 1} \approx \sum_{n=1}^{100} \frac{1}{n^3 + 1} \approx 0.6864538$$

with error less than $0.00005$. $\blacksquare$

**Commentary.** Because every term is positive, $s_{100}$ is an *underestimate*: the true sum lies in $[0.6864538,\ 0.6865038]$. The partial sums climb fast at first and then flatten, as the first ten show:

```plot
{ "title": "Illustration — partial sums of Σ 1/(n³ + 1), n = 1…10", "width": 460, "height": 280,
  "xRange": [0, 11], "yRange": [0.4, 0.72], "xStep": 1, "yStep": 0.05, "xLabel": "n", "yLabel": "sₙ",
  "curves": [
    {"data": [[1,0.5],[2,0.6111],[3,0.6468],[4,0.6622],[5,0.6701],[6,0.6748],[7,0.6777],[8,0.6796],[9,0.681],[10,0.682]], "mode": "scatter", "color": "#b04a2f"}
  ],
  "lines": [{"type": "horizontal", "y": 0.6864538, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 3, "y": 0.70, "text": "s ≈ 0.68645", "color": "#555"}] }
```

**Practical note.** This "truncate and bound the tail" pattern is exactly how infinite sums are evaluated in practice, from pricing perpetuities and long-dated bonds (tail bounded by a geometric series) to computing normalising constants of discrete distributions.

---

*End of Unit 2 of Section 11.4. Unit 3 lists Exercises 1–46.*
