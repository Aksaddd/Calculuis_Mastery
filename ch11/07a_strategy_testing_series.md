# Section 11.7 — Strategy for Testing Series

*Covers pp. 721–722 of the book (PDF pp. 749–750). This unit turns the toolbox of Sections 11.2–11.6 into a decision procedure: read the shape of the series, pick the test that shape calls for. Examples 1–6.*

---

## Why a strategy at all?

By now you own a lot of tests: the Test for Divergence, geometric and $p$-series facts, the Integral Test, the Comparison and Limit Comparison Tests, the Alternating Series Test, the Ratio Test and the Root Test. The hard part is no longer *running* a test; it is *choosing* one. Stewart draws the parallel with Section 7.5 (strategy for integration): there is no algorithm, and the worst possible approach is to march down a fixed list of tests until something sticks. That wastes time, and on an exam it wastes the time you need for the problems that are actually hard.

The working principle is the same as for integrals: **classify the series by its form.** The form of $a_n$ (what kind of expression it is, what grows fastest in it, whether it alternates) almost always tells you which test will succeed in two or three lines.

Throughout, $\sum a_n$ is the series being tested and $a_n$ is its $n$th term (the expression being summed, as a function of the index $n$).

---

## The eight-point classification

Here is Stewart's checklist, restated with the reasoning behind each item.

> **Strategy for testing series.**
>
> 1. **$p$-series.** If the series is $\sum 1/n^p$ (with $p$ a fixed real number), it converges when $p > 1$ and diverges when $p \le 1$.
> 2. **Geometric series.** If the series is $\sum a r^{n-1}$ or $\sum a r^n$ (with $a \ne 0$ the first-term constant and $r$ the common ratio), it converges when $|r| < 1$ and diverges when $|r| \ge 1$. Some algebra may be needed to put it in this form.
> 3. **Comparison tests.** If the series *looks like* a $p$-series or a geometric series, try the Comparison Test or the Limit Comparison Test. In particular, when $a_n$ is a rational function of $n$, or an algebraic one (built from roots of polynomials), compare with a $p$-series, choosing $p$ by keeping only the highest powers of $n$ in the numerator and denominator. These tests need positive terms; if some terms are negative, apply them to $\sum |a_n|$ and test for absolute convergence.
> 4. **Test for Divergence.** If you can see at a glance that $\lim_{n\to\infty} a_n \ne 0$, use the Test for Divergence.
> 5. **Alternating Series Test.** If the series is $\sum (-1)^{n-1} b_n$ or $\sum (-1)^n b_n$ (with $b_n > 0$), the Alternating Series Test is the natural candidate.
> 6. **Ratio Test.** Series with factorials or other long products (including a constant raised to the $n$th power, such as $5^n$) are usually handled by the Ratio Test. But $|a_{n+1}/a_n| \to 1$ for every $p$-series, hence for every rational or algebraic $a_n$, so the Ratio Test is useless on those.
> 7. **Root Test.** If $a_n = (b_n)^n$ (an entire expression $b_n$ raised to the $n$th power), the Root Test may be the quickest route.
> 8. **Integral Test.** If $a_n = f(n)$, where $\int_1^\infty f(x)\,dx$ is easy to evaluate, the Integral Test works well, provided its hypotheses hold ($f$ continuous, positive and decreasing on $[1, \infty)$, at least eventually).

### Commentary on the checklist

- **Items 1 and 2 are the "reference library".** Almost every comparison argument ends by comparing with one of these two families, so you must know them cold. When you meet a new series, ask first: *is it already one of them?*
- **Item 3 is the workhorse.** Most series in the exercises are "a rational or algebraic expression in $n$". The dominant-power trick is mechanical: in
  $$\frac{3n^2 + \sqrt{n}}{n^4 - 7},$$
  keep $3n^2$ on top and $n^4$ on the bottom; the series behaves like $\sum 3/n^2$, a convergent $p$-series ($p = 2$). Then use the Limit Comparison Test with $b_n = 1/n^2$ to make that rigorous. The Limit Comparison Test is usually easier than the direct Comparison Test because you do not need an inequality, only a limit.
- **Item 4 should be checked *first*, mentally.** It costs nothing. If the terms obviously do not shrink to $0$, you are done, whatever else the series looks like. But remember the asymmetry: $a_n \to 0$ proves *nothing* (think of the harmonic series).
- **Item 5:** when the series alternates, try the Alternating Series Test, but also ask whether it converges *absolutely*. If $\sum |a_n|$ converges (by comparison, say), you get the stronger conclusion and do not need to check that $b_n$ decreases.
- **Item 6, and its warning.** Factorials and exponentials make $a_{n+1}/a_n$ simplify beautifully: $\dfrac{(n+1)!}{n!} = n + 1$ and $\dfrac{5^{n+1}}{5^n} = 5$. But on anything polynomial-like, the ratio tends to $1$ and the test is inconclusive. Seeing "limit $= 1$" in a Ratio Test is a signal that you chose the wrong tool, not that you have an answer.
- **Item 7:** the Root Test is designed for "everything to the $n$th power", since $\sqrt[n]{(b_n)^n} = |b_n|$ strips the exponent away.
- **Item 8:** the Integral Test needs an antiderivative you can actually find. Typical candidates contain $\ln n$ or a function together with its derivative, such as $\dfrac{1}{n \ln n}$ or $n e^{-n^2}$.

Applied context: in probability and quantitative work these same questions appear as "does this expected value exist?" (is $\sum x_k\,p_k$ absolutely convergent?), or "does a present-value stream of payments have a finite value?" (a geometric series with $r = 1/(1+i)$, where $i$ is the interest rate per period). Recognizing the form fast is exactly the skill you are building here.

In the examples, Stewart does not carry out every detail; he only names the right test. Below I follow his choice and then finish the argument, so you can check that the choice really works.

---

### Example 1 — Terms that do not go to zero

$$\sum_{n=1}^{\infty} \frac{n - 1}{2n + 1}$$

*Solution.* The term $a_n$ is a ratio of two polynomials of the *same* degree, so it approaches the ratio of the leading coefficients:
$$\lim_{n\to\infty} a_n = \lim_{n\to\infty} \frac{n-1}{2n+1} = \lim_{n\to\infty} \frac{1 - 1/n}{2 + 1/n} = \frac{1}{2} \ne 0 .$$
So the **Test for Divergence** applies: the series **diverges**.

Why not a comparison test? You could compare with $\sum 1$, but that is longer and gives nothing more. When the degrees of top and bottom are equal, the terms cannot tend to $0$; spot it instantly.

> **Illustration — the terms of Example 1 level off at 1/2.** The points $(n, a_n)$ for $n = 1, \dots, 20$, with $a_n = (n-1)/(2n+1)$, and the horizontal line $y = 1/2$. Adding up infinitely many numbers close to $1/2$ cannot give a finite total.

```plot
{ "title": "Terms a_n = (n − 1)/(2n + 1) of Example 1", "width": 460, "height": 280,
  "xRange": [0, 21], "yRange": [0, 0.6], "xStep": 2, "yStep": 0.1, "xLabel": "n", "yLabel": "a_n",
  "curves": [{"data": [[1,0],[2,0.2],[3,0.2857],[4,0.3333],[5,0.3636],[6,0.3846],[7,0.4],[8,0.4118],[9,0.4211],[10,0.4286],[11,0.4348],[12,0.44],[13,0.4444],[14,0.4483],[15,0.4516],[16,0.4545],[17,0.4571],[18,0.4595],[19,0.4615],[20,0.4634]], "mode": "scatter", "color": "#1f6fb2"}],
  "lines": [{"type": "horizontal", "y": 0.5, "color": "#24603a", "dash": "4 4"}],
  "annotations": [{"x": 15, "y": 0.54, "text": "y = 1/2", "color": "#24603a"}] }
```

### Example 2 — An algebraic term: compare with a $p$-series

$$\sum_{n=1}^{\infty} \frac{\sqrt{n^3 + 1}}{3n^3 + 4n^2 + 2}$$

*Solution.* Here $a_n$ is an algebraic function of $n$ (a root of a polynomial divided by a polynomial), so item 3 says: compare with a $p$-series. Keep only the highest powers: $\sqrt{n^3+1}$ behaves like $\sqrt{n^3} = n^{3/2}$, and the denominator like $3n^3$. So the comparison series for the **Limit Comparison Test** is $\sum b_n$ with
$$b_n = \frac{\sqrt{n^3}}{3n^3} = \frac{n^{3/2}}{3n^3} = \frac{1}{3n^{3/2}} .$$

Finishing the argument:
$$\lim_{n\to\infty} \frac{a_n}{b_n} = \lim_{n\to\infty} \frac{\sqrt{n^3+1}\cdot 3n^{3/2}}{3n^3 + 4n^2 + 2} = \lim_{n\to\infty} \frac{3\sqrt{1 + 1/n^3}}{3 + 4/n + 2/n^3} = \frac{3}{3} = 1 ,$$
(divide top and bottom by $n^3$, writing $n^{3/2}\sqrt{n^3+1} = n^3\sqrt{1 + 1/n^3}$). The limit is a positive finite number, and $\sum b_n = \tfrac13 \sum 1/n^{3/2}$ is a convergent $p$-series ($p = \tfrac32 > 1$). Therefore the given series **converges**.

Trap: do not reach for the Ratio Test here. The term is algebraic, so $a_{n+1}/a_n \to 1$ and the Ratio Test says nothing (item 6).

### Example 3 — An integral you can do: the Integral Test

$$\sum_{n=1}^{\infty} n e^{-n^2}$$

*Solution.* The function $f(x) = x e^{-x^2}$ has an obvious antiderivative (substitute $u = x^2$, $du = 2x\,dx$), so use the **Integral Test**:
$$\int_1^\infty x e^{-x^2}\,dx = \lim_{t\to\infty} \left[ -\tfrac12 e^{-x^2} \right]_1^t = \lim_{t\to\infty}\left( -\tfrac12 e^{-t^2} + \tfrac12 e^{-1} \right) = \frac{1}{2e} .$$
The hypotheses hold: $f$ is continuous and positive on $[1,\infty)$, and $f'(x) = e^{-x^2}(1 - 2x^2) < 0$ for $x \ge 1$, so $f$ is decreasing. The integral converges, hence the series **converges**.

Stewart notes that the **Ratio Test** also works:
$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{(n+1)e^{-(n+1)^2}}{n e^{-n^2}} = \frac{n+1}{n}\, e^{-(2n+1)} \to 1 \cdot 0 = 0 < 1 .$$
Here the exponential $e^{-n^2}$ is the "constant to a power" kind of factor that item 6 has in mind (it is even stronger, since the exponent grows like $n^2$).

### Example 4 — An alternating series

$$\sum_{n=1}^{\infty} (-1)^n \frac{n^3}{n^4 + 1}$$

*Solution.* The series has the form $\sum (-1)^n b_n$ with $b_n = \dfrac{n^3}{n^4+1} > 0$, so use the **Alternating Series Test**.

- $b_n \to 0$: divide by $n^4$ to get $b_n = \dfrac{1/n}{1 + 1/n^4} \to 0$.
- $b_n$ is decreasing (eventually): with $f(x) = \dfrac{x^3}{x^4 + 1}$,
  $$f'(x) = \frac{3x^2(x^4+1) - x^3\cdot 4x^3}{(x^4+1)^2} = \frac{x^2(3 - x^4)}{(x^4+1)^2} < 0 \quad\text{when } x^4 > 3,$$
  that is, for $x \ge 2$. So $b_{n+1} \le b_n$ for $n \ge 2$, which is enough (the first term does not affect convergence).

Hence the series **converges**. Note the convergence is only *conditional*: $\sum |a_n| = \sum b_n$ behaves like $\sum 1/n$ (keep $n^3$ over $n^4$), so the absolute series diverges by Limit Comparison with the harmonic series. That is why the Alternating Series Test, and not an absolute-convergence argument, is the right tool here.

### Example 5 — A factorial: the Ratio Test

$$\sum_{k=1}^{\infty} \frac{2^k}{k!}$$

*Solution.* The term contains $k!$, so item 6 points to the **Ratio Test**:
$$\left|\frac{a_{k+1}}{a_k}\right| = \frac{2^{k+1}}{(k+1)!}\cdot\frac{k!}{2^k} = \frac{2}{k+1} \to 0 < 1 .$$
So the series **converges** (absolutely). In Section 11.10 you will see that its sum is $e^2 - 1$, since $e^x = \sum_{k=0}^\infty x^k/k!$; factorials in the denominator are the signature of the exponential function, and they beat every power $c^k$.

### Example 6 — Close to a geometric series: the Comparison Test

$$\sum_{n=1}^{\infty} \frac{1}{2 + 3^n}$$

*Solution.* For large $n$ the $2$ is negligible next to $3^n$, so the series is closely related to the geometric series $\sum 1/3^n$. Use the **Comparison Test**: for every $n \ge 1$,
$$0 < \frac{1}{2 + 3^n} < \frac{1}{3^n} = \left(\frac13\right)^n ,$$
and $\sum (1/3)^n$ is geometric with ratio $r = \tfrac13$, $|r| < 1$, so it converges. Therefore the given series **converges**.

The inequality goes the right way because we *enlarged* the denominator's partner: removing the $+2$ makes the fraction bigger. If the sign were $3^n - 2$ instead, the direct inequality would point the wrong way and the Limit Comparison Test would be the cleaner choice.

---

## A quick decision table

**Table 1 — First glance at $a_n$ and the test it suggests (summary of the strategy and Examples 1–6)**

| What you see in $a_n$ | First test to try | Example |
|---|---|---|
| $\lim a_n \ne 0$ obvious (e.g. equal degrees top and bottom) | Test for Divergence | 1 |
| Rational or algebraic in $n$ | Limit Comparison with $\sum 1/n^p$ | 2 |
| $f(n)$ with an easy antiderivative ($\ln n$, $x e^{-x^2}$, ...) | Integral Test | 3 |
| $(-1)^n b_n$ or $(-1)^{n-1} b_n$ | Alternating Series Test (check absolute convergence too) | 4 |
| Factorials, products, $c^n$ | Ratio Test | 5 |
| Close to $a r^n$ | Comparison with a geometric series | 6 |
| $(b_n)^n$ | Root Test | (item 7) |

A practical order of thought: (1) glance at the limit of $a_n$; (2) is it a known series (geometric, $p$-series)? (3) what dominates $a_n$ as $n \to \infty$, a power of $n$, an exponential, a factorial? (4) does it alternate? Answering these four questions picks the test in almost every exercise of Section 11.7.

---

*End of Unit 1 of Section 11.7. Unit 2 gives Exercises 1–38, a mixed set where the main skill is choosing the test.*
