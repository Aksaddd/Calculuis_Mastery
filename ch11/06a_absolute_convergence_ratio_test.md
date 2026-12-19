# Section 11.6 — Absolute Convergence and the Ratio Test

*Covers pp. 714–717 of the book (PDF pp. 742–745). This unit defines absolute and conditional convergence, proves that absolute convergence implies convergence, and then states and proves the Ratio Test. Examples 1–4, Figure 1, and the Note on the inconclusive case.*

---

## Why a new idea is needed

Look at the tools you own so far. The Integral Test, the two Comparison Tests and the $p$-series/geometric benchmarks all assume **positive terms**. The Alternating Series Test assumes the signs **alternate strictly**: $+,-,+,-,\dots$ What about a series whose signs wander around with no pattern, like $\sum \cos n / n^2$? None of the earlier tests touches it directly.

The trick of this section is simple: throw the signs away. For any series $\sum a_n$ form the companion series of absolute values

$$\sum_{n=1}^{\infty} |a_n| = |a_1| + |a_2| + |a_3| + \cdots$$

This is a positive-term series, so the whole toolkit of Sections 11.3–11.4 applies to it. The question is what its behaviour tells you about the original series. The answer (Theorem 3 below) is: if the absolute-value series converges, so does the original one.

> **Definition 1 (Absolute convergence).** A series $\sum a_n$ is **absolutely convergent** if the series of absolute values $\sum |a_n|$ is convergent.

If every $a_n$ is already positive, then $|a_n| = a_n$, and absolute convergence just *is* convergence. The concept earns its keep only when negative terms are present.

### Example 1 — An alternating $p$-series with $p = 2$

Show that

$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^2} = 1 - \frac{1}{2^2} + \frac{1}{3^2} - \frac{1}{4^2} + \cdots$$

is absolutely convergent.

*Solution.* Strip the signs:

$$\sum_{n=1}^{\infty} \left| \frac{(-1)^{n-1}}{n^2} \right| = \sum_{n=1}^{\infty} \frac{1}{n^2} = 1 + \frac{1}{2^2} + \frac{1}{3^2} + \frac{1}{4^2} + \cdots$$

This is a $p$-series with $p = 2 > 1$, so it converges. By Definition 1 the original series is absolutely convergent. ∎

### Example 2 — The alternating harmonic series is not absolutely convergent

The alternating harmonic series

$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n} = 1 - \frac12 + \frac13 - \frac14 + \cdots$$

converges (Example 1 of Section 11.5, by the Alternating Series Test). Is it absolutely convergent?

*Solution.* Its series of absolute values is

$$\sum_{n=1}^{\infty} \left| \frac{(-1)^{n-1}}{n} \right| = \sum_{n=1}^{\infty} \frac{1}{n} = 1 + \frac12 + \frac13 + \frac14 + \cdots,$$

the harmonic series, a $p$-series with $p = 1$, which diverges. So the alternating harmonic series converges, but not absolutely. ∎

**Commentary.** Here the convergence depends entirely on cancellation between the positive and negative terms. The terms themselves shrink too slowly (like $1/n$) to add up to something finite on their own. That fragile kind of convergence gets its own name.

> **Definition 2 (Conditional convergence).** A series $\sum a_n$ is **conditionally convergent** if it is convergent but not absolutely convergent.

So every series falls into exactly one of three bins:

| | $\sum a_n$ converges | $\sum a_n$ diverges |
|---|---|---|
| $\sum \lvert a_n \rvert$ converges | **absolutely convergent** | impossible (Theorem 3) |
| $\sum \lvert a_n \rvert$ diverges | **conditionally convergent** | **divergent** |

Most exercises of this section ask you to put a series into one of these three bins. The "impossible" cell is the content of the next theorem.

> **Theorem 3.** If a series $\sum a_n$ is absolutely convergent, then it is convergent.

*Proof.* Since $|a_n|$ equals either $a_n$ or $-a_n$, the sum $a_n + |a_n|$ is either $2|a_n|$ or $0$. Either way,

$$0 \le a_n + |a_n| \le 2|a_n| .$$

Suppose $\sum |a_n|$ converges. Then $\sum 2|a_n|$ converges (a constant multiple of a convergent series). The series $\sum (a_n + |a_n|)$ has nonnegative terms bounded by those of $\sum 2|a_n|$, so it converges by the Comparison Test. Finally write

$$\sum a_n = \sum \bigl(a_n + |a_n|\bigr) - \sum |a_n| ,$$

a difference of two convergent series, which converges (Theorem 11.2.8). ∎

**Commentary.** The clever step is adding $|a_n|$ to $a_n$. That turns a series with mixed signs into one with nonnegative terms, which you *can* compare, and you subtract the $|a_n|$ back off at the end. The theorem gives you a strategy for any series with mixed signs: test $\sum |a_n|$ with your positive-term tools first. If it converges, you are done.

### Example 3 — A series whose signs change irregularly

Determine whether

$$\sum_{n=1}^{\infty} \frac{\cos n}{n^2} = \frac{\cos 1}{1^2} + \frac{\cos 2}{2^2} + \frac{\cos 3}{3^2} + \cdots$$

is convergent or divergent.

*Solution.* The signs of $\cos n$ follow no regular pattern. The first term is positive, the next three are negative, the following three positive, and so on irregularly, because $n$ radians wraps around the unit circle without repeating. So the Alternating Series Test does not apply. Instead look at the absolute values:

$$\sum_{n=1}^{\infty} \left| \frac{\cos n}{n^2} \right| = \sum_{n=1}^{\infty} \frac{|\cos n|}{n^2} .$$

Because $|\cos n| \le 1$ for every $n$,

$$\frac{|\cos n|}{n^2} \le \frac{1}{n^2} .$$

The series $\sum 1/n^2$ converges ($p$-series, $p = 2$), so $\sum |\cos n|/n^2$ converges by the Comparison Test. Hence $\sum (\cos n)/n^2$ is absolutely convergent, and therefore convergent by Theorem 3. ∎

**Commentary.** Bounding the oscillating factor ($|\sin|, |\cos| \le 1$, $|\arctan| < \pi/2$) and comparing with a $p$-series is the standard move for these series. You will use it in Exercises 12 and 15.

> **Figure 1 — Terms and partial sums for Example 3.** Two sequences plotted as dots against $n$ (horizontal axis, $n = 1$ to about $24$; vertical axis from about $-0.15$ to $0.55$): the terms $\{a_n\} = \{\cos n / n^2\}$, which start at $\cos 1 \approx 0.54$ and then cluster close to $0$, some above and some below the axis; and the partial sums $\{s_n\}$, which drop from $0.54$ and settle near $0.32$. The margin note stresses that the series is not alternating: it has positive and negative terms in an irregular pattern.

```plot
{ "title": "Figure 1 — aₙ = cos n / n² and its partial sums sₙ", "width": 500, "height": 320,
  "xRange": [0, 25], "yRange": [-0.15, 0.6], "xStep": 2, "yStep": 0.1, "xLabel": "n",
  "curves": [
    {"data": [[1,0.5403],[2,-0.104],[3,-0.11],[4,-0.0409],[5,0.0113],[6,0.0267],[7,0.0154],[8,-0.0023],[9,-0.0112],[10,-0.0084],[11,0],[12,0.0059],[13,0.0054],[14,0.0007],[15,-0.0034],[16,-0.0037],[17,-0.001],[18,0.002],[19,0.0027],[20,0.001],[21,-0.0012],[22,-0.0021],[23,-0.001],[24,0.0007]], "mode": "scatter", "color": "#1f6fb2", "label": "{aₙ}"},
    {"data": [[1,0.5403],[2,0.4363],[3,0.3263],[4,0.2854],[5,0.2968],[6,0.3234],[7,0.3388],[8,0.3365],[9,0.3253],[10,0.3169],[11,0.3169],[12,0.3228],[13,0.3282],[14,0.3289],[15,0.3255],[16,0.3218],[17,0.3208],[18,0.3228],[19,0.3256],[20,0.3266],[21,0.3254],[22,0.3233],[23,0.3223],[24,0.323]], "mode": "scatter", "color": "#24603a", "label": "{sₙ}"}
  ],
  "lines": [{"type": "horizontal", "y": 0, "color": "#000"}],
  "annotations": [{"x": 14, "y": 0.38, "text": "{sₙ}", "color": "#24603a"}, {"x": 14, "y": 0.05, "text": "{aₙ}", "color": "#1f6fb2"}] }
```

---

## The Ratio Test

The next test is the workhorse for series built from factorials and exponentials. It measures how fast the terms shrink by asking how much smaller each term is than the one before.

> **The Ratio Test.**
>
> (i) If $\displaystyle \lim_{n \to \infty} \left| \frac{a_{n+1}}{a_n} \right| = L < 1$, then the series $\displaystyle\sum_{n=1}^{\infty} a_n$ is absolutely convergent (and therefore convergent).
>
> (ii) If $\displaystyle \lim_{n \to \infty} \left| \frac{a_{n+1}}{a_n} \right| = L > 1$ or $\displaystyle \lim_{n \to \infty} \left| \frac{a_{n+1}}{a_n} \right| = \infty$, then the series $\displaystyle\sum_{n=1}^{\infty} a_n$ is divergent.
>
> (iii) If $\displaystyle \lim_{n \to \infty} \left| \frac{a_{n+1}}{a_n} \right| = 1$, the Ratio Test is inconclusive: no conclusion can be drawn about the convergence or divergence of $\sum a_n$.

Here $a_n$ is the $n$th term of the series, $a_{n+1}$ is the next term, and $L$ is the limiting size of the ratio between consecutive terms. The intuition: if each term is eventually about $L$ times the previous one, the series behaves like a geometric series with ratio $L$. Geometric series converge exactly when the ratio has size less than $1$, and that is the dividing line here too.

*Proof.* (i) The plan is to compare with a convergent geometric series. Because $L < 1$, there is room to pick a number $r$ with $L < r < 1$. Since $|a_{n+1}/a_n| \to L$ and $L < r$, the ratio eventually drops below $r$: there is an integer $N$ with

$$\left| \frac{a_{n+1}}{a_n} \right| < r \qquad \text{whenever } n \ge N,$$

that is,

$$|a_{n+1}| < |a_n|\, r \qquad \text{whenever } n \ge N. \tag{4}$$

Apply (4) with $n = N, N+1, N+2, \dots$ in turn:

$$|a_{N+1}| < |a_N|\, r$$
$$|a_{N+2}| < |a_{N+1}|\, r < |a_N|\, r^2$$
$$|a_{N+3}| < |a_{N+2}|\, r < |a_N|\, r^3$$

and in general

$$|a_{N+k}| < |a_N|\, r^k \qquad \text{for all } k \ge 1. \tag{5}$$

Now

$$\sum_{k=1}^{\infty} |a_N|\, r^k = |a_N|\, r + |a_N|\, r^2 + |a_N|\, r^3 + \cdots$$

is a geometric series with ratio $r$, $0 < r < 1$, so it converges. Inequality (5) and the Comparison Test show that

$$\sum_{n=N+1}^{\infty} |a_n| = \sum_{k=1}^{\infty} |a_{N+k}| = |a_{N+1}| + |a_{N+2}| + |a_{N+3}| + \cdots$$

converges too. Adding back the finitely many terms $|a_1|, \dots, |a_N|$ does not affect convergence, so $\sum_{n=1}^{\infty} |a_n|$ converges: $\sum a_n$ is absolutely convergent.

(ii) If $|a_{n+1}/a_n| \to L > 1$ or $\to \infty$, the ratio is eventually bigger than $1$: there is an $N$ with

$$\left| \frac{a_{n+1}}{a_n} \right| > 1 \qquad \text{whenever } n \ge N .$$

Then $|a_{n+1}| > |a_n|$ for $n \ge N$. From $N$ on, the sizes of the terms keep growing, so they cannot approach $0$:

$$\lim_{n \to \infty} a_n \ne 0 .$$

Hence $\sum a_n$ diverges by the Test for Divergence. ∎

**Commentary.** Two things to take from the proof. First, the "breathing room" number $r$ between $L$ and $1$ is the key step. You cannot compare directly with ratio $L$, because the actual ratios may sit slightly above $L$ for a long time. Second, in case (ii) the divergence is always the blunt kind: the terms do not go to $0$. So the Ratio Test never detects the delicate divergence of something like $\sum 1/n$. That is exactly why it is silent when $L = 1$.

> **Note (the case $L = 1$).** Part (iii) means that a limit of $1$ gives no information. For the **convergent** series $\sum 1/n^2$:
> $$\left| \frac{a_{n+1}}{a_n} \right| = \frac{1/(n+1)^2}{1/n^2} = \frac{n^2}{(n+1)^2} = \frac{1}{\left(1 + \dfrac1n\right)^2} \to 1 \quad \text{as } n \to \infty,$$
> while for the **divergent** series $\sum 1/n$:
> $$\left| \frac{a_{n+1}}{a_n} \right| = \frac{1/(n+1)}{1/n} = \frac{n}{n+1} = \frac{1}{1 + \dfrac1n} \to 1 \quad \text{as } n \to \infty.$$
> Both give $L = 1$, yet one converges and one diverges. When $L = 1$ you must switch to another test.

**Commentary.** A practical rule of thumb: for every series whose terms are rational functions of $n$, or built from powers of $n$ and logarithms (all the $p$-series cousins), the Ratio Test returns $L = 1$. Do not waste time on it there. Reach for it when you see $n!$, $c^n$ or $n^n$.

### Example 4 — An alternating series with $n^3$ against $3^n$

Test

$$\sum_{n=1}^{\infty} (-1)^n \frac{n^3}{3^n}$$

for absolute convergence.

*Solution.* Use the Ratio Test with $a_n = (-1)^n n^3 / 3^n$. Write the quotient of consecutive terms and flip the lower fraction:

$$\left| \frac{a_{n+1}}{a_n} \right| = \left| \frac{\dfrac{(-1)^{n+1}(n+1)^3}{3^{n+1}}}{\dfrac{(-1)^n n^3}{3^n}} \right| = \frac{(n+1)^3}{3^{n+1}} \cdot \frac{3^n}{n^3} .$$

The absolute value removes the signs. The powers of $3$ cancel down to a single $\tfrac13$, and the cube of $\tfrac{n+1}{n}$ remains:

$$= \frac13 \left( \frac{n+1}{n} \right)^3 = \frac13 \left( 1 + \frac1n \right)^3 \to \frac13 < 1 .$$

By the Ratio Test the series is absolutely convergent, and therefore convergent. ∎

**Commentary.** Note how the exponential beats the polynomial: the ratio of the $n^3$ parts tends to $1$, and the ratio of the $3^n$ parts is exactly $\tfrac13$, so the $3^n$ settles the question on its own. The first plot shows the ratio $\tfrac13(1 + 1/n)^3$ falling toward $\tfrac13$. It starts above $1$ (the first few terms grow), but only the limit matters. The second plot shows the partial sums oscillating and settling near $0.023$.

```plot
{ "title": "Illustration — Example 4: |aₙ₊₁/aₙ| = (1 + 1/n)³/3 → 1/3", "width": 480, "height": 290,
  "xRange": [0, 16], "yRange": [0, 2.8], "xStep": 1, "yStep": 0.5, "xLabel": "n",
  "curves": [{"data": [[1,2.6667],[2,1.125],[3,0.7901],[4,0.651],[5,0.576],[6,0.5293],[7,0.4976],[8,0.4746],[9,0.4572],[10,0.4437],[11,0.4328],[12,0.4238],[13,0.4163],[14,0.41],[15,0.4045]], "mode": "scatter", "color": "#1f6fb2"}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": 0.3333, "color": "#24603a", "dash": "4 4"}],
  "annotations": [{"x": 12, "y": 1.12, "text": "ratio = 1", "color": "#888"}, {"x": 12, "y": 0.22, "text": "L = 1/3", "color": "#24603a"}] }
```

```plot
{ "title": "Illustration — Example 4: partial sums of Σ(−1)ⁿ n³/3ⁿ", "width": 480, "height": 290,
  "xRange": [0, 16], "yRange": [-0.5, 0.6], "xStep": 1, "yStep": 0.1, "xLabel": "n", "yLabel": "sₙ",
  "curves": [{"data": [[1,-0.3333],[2,0.5556],[3,-0.4444],[4,0.3457],[5,-0.1687],[6,0.1276],[7,-0.0293],[8,0.0488],[9,0.0117],[10,0.0287],[11,0.0212],[12,0.0244],[13,0.023],[14,0.0236],[15,0.0234]], "mode": "line", "color": "#24603a"}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#000"}] }
```

> **Note (Estimating sums, margin).** In Sections 11.3–11.5 the way to estimate a sum depended on which test proved convergence. For a series handled by the Ratio Test there are two cases. If the series happens to be alternating, as in Example 4, use the remainder estimate of Section 11.5 (the error is at most the first omitted term). If all its terms are positive, use the geometric-series bounds developed in Exercise 34 of this section.

**Commentary.** For Example 4, the alternating estimate needs the term sizes $n^3/3^n$ to be eventually decreasing. That holds from $n = 3$ on, as the ratio plot shows (the ratio is below $1$ from $n = 3$). The Section 11.5 estimate is then valid for the tail, even though the first few terms grow.

---

*End of Unit 1 of Section 11.6. Unit 2 covers Example 5 (where the Test for Divergence is quicker), the Root Test with Example 6, and rearrangements of series.*
