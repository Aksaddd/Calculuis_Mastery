# Section 11.4 — The Comparison Test

*Covers pp. 705–706 of the book (PDF pp. 733–734). This unit builds the (direct) Comparison Test from the Monotonic Sequence Theorem, lists the two families of benchmark series you compare against, and works Examples 1–2 together with Notes 1 and 2. Unit 2 covers the Limit Comparison Test and estimating sums.*

---

## The idea: borrow a verdict from a series you already understand

By now you own two families of series whose behaviour is settled completely: geometric series (Section 11.2) and $p$-series (Section 11.3). The comparison tests let you transfer those verdicts to series that merely *look like* them.

Stewart's opening specimen is

$$\sum_{n=1}^{\infty} \frac{1}{2^n + 1} \tag{1}$$

which is visibly a close cousin of the geometric series $\sum_{n=1}^{\infty} \dfrac{1}{2^n}$ (first term $a = \tfrac12$, ratio $r = \tfrac12$, sum $1$). Since adding $1$ to the denominator can only shrink the fraction,

$$\frac{1}{2^n + 1} < \frac{1}{2^n} \qquad \text{for every } n \ge 1 .$$

Here is the whole argument in miniature. Every term of (1) is positive, so its partial sums go up at every step. Every partial sum of (1) is smaller than the matching partial sum of the geometric series, which is itself below $1$. So the partial sums of (1) form an **increasing sequence bounded above by 1**, and the Monotonic Sequence Theorem (Section 11.1) says such a sequence converges. As a bonus you even get a bound on the sum:

$$\sum_{n=1}^{\infty} \frac{1}{2^n + 1} < 1 .$$

The plot below shows both sequences of partial sums: the geometric one climbs toward $1$, and the series (1) climbs underneath it, levelling off near $0.764$.

```plot
{ "title": "Illustration — partial sums of Σ1/(2ⁿ+1) (lower) and Σ1/2ⁿ (upper)", "width": 480, "height": 300,
  "xRange": [0, 11], "yRange": [0, 1.1], "xStep": 1, "yStep": 0.2, "xLabel": "n", "yLabel": "partial sum",
  "curves": [
    {"data": [[1,0.5],[2,0.75],[3,0.875],[4,0.9375],[5,0.9688],[6,0.9844],[7,0.9922],[8,0.9961],[9,0.998],[10,0.999]], "mode": "scatter", "color": "#1f6fb2", "label": "tₙ for Σ 1/2ⁿ"},
    {"data": [[1,0.3333],[2,0.5333],[3,0.6444],[4,0.7033],[5,0.7336],[6,0.749],[7,0.7567],[8,0.7606],[9,0.7625],[10,0.7635]], "mode": "scatter", "color": "#b04a2f", "label": "sₙ for Σ 1/(2ⁿ+1)"}
  ],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 7.5, "y": 1.05, "text": "bound: 1", "color": "#555"}] }
```

Keep in mind the distinction Stewart flags in the margin: a **sequence** is a list, a **series** is a sum. Each series $\sum a_n$ carries two sequences, the terms $\{a_n\}$ and the partial sums $\{s_n\}$. The comparison is made term by term, but the conclusion is about the partial sums.

## The Comparison Test

> **The Comparison Test.** Suppose that $\sum a_n$ and $\sum b_n$ are series with positive terms.
>
> (i) If $\sum b_n$ is convergent and $a_n \le b_n$ for all $n$, then $\sum a_n$ is also convergent.
>
> (ii) If $\sum b_n$ is divergent and $a_n \ge b_n$ for all $n$, then $\sum a_n$ is also divergent.

In words: *smaller than something finite is finite; bigger than something infinite is infinite.* The variables: $a_n$ is the $n$th term of the series you are testing; $b_n$ is the $n$th term of the benchmark series whose behaviour you already know.

### Proof

(i) Write the partial sums and the benchmark sum as

$$s_n = \sum_{i=1}^{n} a_i, \qquad t_n = \sum_{i=1}^{n} b_i, \qquad t = \sum_{n=1}^{\infty} b_n ,$$

where $s_n$ is the $n$th partial sum of the tested series, $t_n$ the $n$th partial sum of the benchmark series, and $t$ the (finite) sum of the benchmark series.

Because all terms are positive, both $\{s_n\}$ and $\{t_n\}$ are increasing: $s_{n+1} = s_n + a_{n+1} \ge s_n$, and likewise for $t_n$. An increasing sequence that converges to $t$ never exceeds $t$, so $t_n \le t$ for all $n$. Adding the inequalities $a_i \le b_i$ for $i = 1, \dots, n$ gives $s_n \le t_n$. Chaining,

$$s_n \le t_n \le t \qquad \text{for all } n .$$

So $\{s_n\}$ is increasing and bounded above, hence convergent by the Monotonic Sequence Theorem; that is, $\sum a_n$ converges.

(ii) If $\sum b_n$ diverges, then, since $\{t_n\}$ is increasing, it must grow without bound: $t_n \to \infty$. (An increasing sequence either converges or runs off to infinity; it has no other option.) Now $a_i \ge b_i$ gives $s_n \ge t_n$, so $s_n \to \infty$ as well, and $\sum a_n$ diverges. $\blacksquare$

**Why positivity matters.** The proof leans on "partial sums increase", which is false once negative terms are allowed. For instance $a_n = -1$ satisfies $a_n \le 1/n^2$, yet $\sum(-1)$ diverges. Series with mixed signs are handled in Sections 11.5–11.6.

## The benchmark series

You need a stock of known series to compare with. Nearly always you reach for one of these two:

> **Standard series for use with the Comparison Test.**
>
> - A **$p$-series**: $\displaystyle\sum \frac{1}{n^p}$ converges if $p > 1$ and diverges if $p \le 1$ (see 11.3.1). Here $p$ is a fixed real exponent.
> - A **geometric series**: $\displaystyle\sum a r^{n-1}$ converges if $|r| < 1$ and diverges if $|r| \ge 1$ (see 11.2.4). Here $a$ is the first term and $r$ the common ratio.

A rough rule of thumb you will use constantly: rational and algebraic expressions in $n$ behave like a power of $n$ (compare with a $p$-series); expressions dominated by $c^n$ behave like a geometric series.

### Example 1 — A rational function of $n$

Determine whether the series $\displaystyle\sum_{n=1}^{\infty} \frac{5}{2n^2 + 4n + 3}$ converges or diverges.

*Solution.* For large $n$ the term $2n^2$ dominates the denominator ($4n + 3$ is negligible next to it), so the natural benchmark is $\sum \dfrac{5}{2n^2}$. The inequality goes the right way:

$$\frac{5}{2n^2 + 4n + 3} < \frac{5}{2n^2}$$

because the left side has the bigger denominator (and both numerators are $5$). In the notation of the test, $a_n$ is the left side and $b_n$ the right side. The benchmark series is

$$\sum_{n=1}^{\infty} \frac{5}{2n^2} = \frac{5}{2}\sum_{n=1}^{\infty} \frac{1}{n^2},$$

a constant multiple of the $p$-series with $p = 2 > 1$, so it converges. By part (i) of the Comparison Test, $\displaystyle\sum_{n=1}^{\infty} \frac{5}{2n^2 + 4n + 3}$ converges. $\blacksquare$

**Commentary.** Notice the strategy: *throw away* the lower-order terms in the denominator. Throwing away positive pieces of a denominator makes the fraction larger, which is exactly the direction you need for convergence. Had the lower-order terms been negative (say $2n^2 - 4n$), dropping them would make the fraction *smaller*, and the inequality would point the useless way; that situation is what the Limit Comparison Test (Unit 2) is for.

> **Note 1.** The hypothesis $a_n \le b_n$ (or $a_n \ge b_n$) is stated "for all $n$", but it is enough that it holds for $n \ge N$, where $N$ is some fixed integer: the convergence of a series is not affected by a finite number of terms.

The reason: deleting or changing finitely many terms shifts every later partial sum by the same fixed constant, which cannot change whether the partial sums converge (although it does change the value of the sum).

### Example 2 — Comparing with the harmonic series

Test the series $\displaystyle\sum_{n=1}^{\infty} \frac{\ln n}{n}$ for convergence or divergence.

*Solution.* This series was already shown to diverge by the Integral Test (Example 4 in Section 11.3), but comparison is quicker. Since $\ln n > 1$ as soon as $n > e \approx 2.718$, that is, for $n \ge 3$,

$$\frac{\ln n}{n} > \frac{1}{n} \qquad n \ge 3 .$$

The harmonic series $\sum 1/n$ diverges ($p$-series with $p = 1$). The inequality holds only from $n = 3$ on, but by Note 1 that is enough, so part (ii) of the Comparison Test shows that $\sum \dfrac{\ln n}{n}$ diverges. $\blacksquare$

**Commentary.** At $n = 1$ and $n = 2$ the inequality actually fails ($\ln 1 = 0$, $\ln 2 \approx 0.69$). This is the typical use of Note 1: you need the inequality only eventually. The plot shows the two term sequences as curves: $\ln x / x$ crosses above $1/x$ at $x = e$ and stays above.

```plot
{ "title": "Illustration — y = ln x / x versus y = 1/x", "width": 480, "height": 300,
  "xRange": [0.5, 20], "yRange": [0, 1.2], "xStep": 2, "yStep": 0.2,
  "curves": [
    {"fn": "log(x)/x", "domain": [1, 20], "color": "#b04a2f", "label": "y = ln x / x"},
    {"fn": "1/x", "domain": [0.85, 20], "color": "#1f6fb2", "label": "y = 1/x"}
  ],
  "lines": [{"type": "vertical", "x": 2.71828, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 2.71828, "y": 0.3679, "label": "x = e"}] }
```

Both sequences of partial sums grow without bound; from $n = 3$ on the tested series climbs faster:

```plot
{ "title": "Illustration — partial sums of Σ ln n / n and of the harmonic series", "width": 480, "height": 300,
  "xRange": [0, 21], "yRange": [0, 5], "xStep": 2, "yStep": 1, "xLabel": "n", "yLabel": "partial sum",
  "curves": [
    {"data": [[1,0],[2,0.3466],[3,0.7128],[4,1.0594],[5,1.3812],[6,1.6799],[7,1.9579],[8,2.2178],[9,2.4619],[10,2.6922],[11,2.9102],[12,3.1172],[13,3.3145],[14,3.5031],[15,3.6836],[16,3.8569],[17,4.0235],[18,4.1841],[19,4.3391],[20,4.4889]], "mode": "scatter", "color": "#b04a2f", "label": "Σ ln k / k"},
    {"data": [[1,1],[2,1.5],[3,1.8333],[4,2.0833],[5,2.2833],[6,2.45],[7,2.5929],[8,2.7179],[9,2.829],[10,2.929],[11,3.0199],[12,3.1032],[13,3.1801],[14,3.2516],[15,3.3182],[16,3.3807],[17,3.4396],[18,3.4951],[19,3.5477],[20,3.5977]], "mode": "scatter", "color": "#1f6fb2", "label": "Σ 1/k"}
  ] }
```

## When the Comparison Test fails to apply

> **Note 2.** The terms of the series being tested must be **smaller than those of a convergent series** or **larger than those of a divergent series**. If they are larger than the terms of a convergent series, or smaller than those of a divergent series, the Comparison Test says nothing.

Stewart's illustration is

$$\sum_{n=1}^{\infty} \frac{1}{2^n - 1}.$$

The obvious inequality is

$$\frac{1}{2^n - 1} > \frac{1}{2^n},$$

and it is useless: here $b_n = (\tfrac12)^n$ gives a *convergent* series and $a_n > b_n$. Being bigger than something finite tells you nothing (bigger than $1$ could be $2$ or could be $\infty$). Still, the series surely ought to converge, since for large $n$ the "$-1$" is negligible against $2^n$. The tool that turns that instinct into a proof is the Limit Comparison Test, which opens Unit 2 (and Example 3 settles this very series).

**Common traps.**

- Getting the direction backwards: always ask "is my series *below a convergent* one or *above a divergent* one?" before quoting the test.
- Forgetting positivity: check that the terms are positive (at least eventually) before comparing.
- Comparing with the wrong benchmark: $\sum 1/n$ and $\sum 1/n^{1.0001}$ look alike but give opposite verdicts, so keep the exponent exact.

**Where this goes.** The same "bound the tail by something summable" logic is the backbone of many existence arguments in probability (for example, showing that $\sum P(A_n) < \infty$ in the Borel–Cantelli lemma by comparison with a geometric or $p$-series bound) and of error control in numerical finance, where an infinite discounted cash-flow sum is truncated and the tail bounded by a geometric series.

---

*End of Unit 1 of Section 11.4. Unit 2 covers the Limit Comparison Test (Examples 3–4) and estimating sums by comparing remainders (Example 5).*
