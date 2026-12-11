# Section 11.6 — The Ratio Test at Work, the Root Test, and Rearrangements

*Covers pp. 718–719 of the book (PDF pp. 746–747). This unit finishes the Ratio Test with Example 5 and its Note, states the Root Test and works Example 6, and then shows why only absolutely convergent series can be reordered freely (Equations 6–8 and Riemann's theorem).*

---

## The Ratio Test on $n^n / n!$

### Example 5 — A factorial against $n^n$

Test the convergence of

$$\sum_{n=1}^{\infty} \frac{n^n}{n!} .$$

*Solution.* The terms $a_n = n^n / n!$ are positive, so no absolute-value bars are needed. Set up the ratio and use the two factorial facts $(n+1)! = (n+1)\,n!$ and $(n+1)^{n+1} = (n+1)(n+1)^n$:

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^{n+1}}{(n+1)!} \cdot \frac{n!}{n^n} = \frac{(n+1)(n+1)^n}{(n+1)\,n!} \cdot \frac{n!}{n^n} .$$

The factors $(n+1)$ and $n!$ cancel and leave

$$\frac{a_{n+1}}{a_n} = \left( \frac{n+1}{n} \right)^n = \left( 1 + \frac1n \right)^n \to e \quad \text{as } n \to \infty .$$

That last limit is the famous one from Equation 3.6.6, where $e \approx 2.71828$ is the base of the natural logarithm. Since $e > 1$, the series diverges by the Ratio Test. ∎

```plot
{ "title": "Illustration — Example 5: aₙ₊₁/aₙ = (1 + 1/n)ⁿ climbs toward e", "width": 480, "height": 290,
  "xRange": [0, 16], "yRange": [0, 3], "xStep": 1, "yStep": 0.5, "xLabel": "n",
  "curves": [{"data": [[1,2],[2,2.25],[3,2.3704],[4,2.4414],[5,2.4883],[6,2.5216],[7,2.5465],[8,2.5658],[9,2.5812],[10,2.5937],[11,2.6042],[12,2.613],[13,2.6206],[14,2.6272],[15,2.6329]], "mode": "scatter", "color": "#1f6fb2"}],
  "lines": [{"type": "horizontal", "y": 2.71828, "color": "#b04a2f", "dash": "4 4"}, {"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 3, "y": 2.85, "text": "L = e", "color": "#b04a2f"}, {"x": 12, "y": 1.12, "text": "ratio = 1", "color": "#888"}] }
```

> **Note (a quicker route for Example 5).** The Ratio Test works, but the Test for Divergence is easier. Write the numerator and denominator as products of $n$ factors each:
> $$a_n = \frac{n^n}{n!} = \frac{n \cdot n \cdot n \cdots n}{1 \cdot 2 \cdot 3 \cdots n} \ge n .$$
> Each factor $n/k$ in the product is at least $1$, and the first one is $n/1 = n$. So $a_n \to \infty$, in particular $a_n \not\to 0$, and the series diverges by the Test for Divergence.

**Commentary.** Always do a five-second check that $a_n \to 0$ before reaching for anything heavier. Whenever the Ratio Test gives $L > 1$, the terms are blowing up, and the Divergence Test would also have caught it. For the ranking of growth rates as $n \to \infty$: $\ln n \ll n^p \ll c^n \ll n! \ll n^n$. This tells you which term in a fraction wins.

---

## The Root Test

When the whole term is raised to the $n$th power, taking the $n$th root removes the exponent in one step. The proof works the same way as for the Ratio Test (comparison with a geometric series) and is left as Exercise 37.

> **The Root Test.**
>
> (i) If $\displaystyle \lim_{n \to \infty} \sqrt[n]{|a_n|} = L < 1$, then the series $\displaystyle\sum_{n=1}^{\infty} a_n$ is absolutely convergent (and therefore convergent).
>
> (ii) If $\displaystyle \lim_{n \to \infty} \sqrt[n]{|a_n|} = L > 1$ or $\displaystyle \lim_{n \to \infty} \sqrt[n]{|a_n|} = \infty$, then the series $\displaystyle\sum_{n=1}^{\infty} a_n$ is divergent.
>
> (iii) If $\displaystyle \lim_{n \to \infty} \sqrt[n]{|a_n|} = 1$, the Root Test is inconclusive.

Here $\sqrt[n]{|a_n|}$ is the $n$th root of the size of the $n$th term, and $L$ is its limit. Read it the same way as the Ratio Test: if $|a_n|$ is roughly $L^n$ for large $n$, the series behaves like the geometric series $\sum L^n$.

If $\lim \sqrt[n]{|a_n|} = 1$, part (iii) says the test tells you nothing, and $\sum a_n$ could converge or diverge. The two tests also fail together. If $L = 1$ in the Ratio Test, the Root Test will also give $1$, and the reverse holds as well. So when one of them returns $1$, do not try the other: move on to a comparison, integral or alternating-series argument.

**Commentary.** Why do they fail together? It can be shown that whenever $\lim |a_{n+1}/a_n|$ exists, $\lim \sqrt[n]{|a_n|}$ exists and equals it. The Root Test is in fact slightly more powerful, since its limit can exist when the ratio limit does not, but for the series in this book the two give the same $L$. Choose by convenience: factorials point to the Ratio Test (they cancel neatly in quotients), and whole $n$th powers point to the Root Test.

### Example 6 — A rational expression to the $n$th power

Test the convergence of

$$\sum_{n=1}^{\infty} \left( \frac{2n + 3}{3n + 2} \right)^n .$$

*Solution.* Here

$$a_n = \left( \frac{2n + 3}{3n + 2} \right)^n ,$$

and the terms are positive. Taking the $n$th root removes the outer power. Then divide the top and bottom by $n$:

$$\sqrt[n]{|a_n|} = \frac{2n + 3}{3n + 2} = \frac{2 + \dfrac3n}{3 + \dfrac2n} \to \frac23 < 1 .$$

The series converges by the Root Test. ∎

```plot
{ "title": "Illustration — Example 6: ⁿ√aₙ = (2n+3)/(3n+2) → 2/3", "width": 480, "height": 280,
  "xRange": [0, 16], "yRange": [0, 1.2], "xStep": 1, "yStep": 0.2, "xLabel": "n",
  "curves": [{"data": [[1,1],[2,0.875],[3,0.8182],[4,0.7857],[5,0.7647],[6,0.75],[7,0.7391],[8,0.7308],[9,0.7241],[10,0.7188],[11,0.7143],[12,0.7105],[13,0.7073],[14,0.7045],[15,0.7021]], "mode": "scatter", "color": "#1f6fb2"},
             {"fn": "2/3", "color": "#b04a2f", "width": 1.5}],
  "annotations": [{"x": 13, "y": 0.6, "text": "L = 2/3", "color": "#b04a2f"}] }
```

**Commentary.** The Ratio Test would also work here in principle, but $a_{n+1}/a_n$ would be a messy quotient of two different $n$th powers. Let the shape of the term choose the test.

---

## Rearrangements

Whether a convergent series is absolutely or conditionally convergent matters for a practical question: do infinite sums obey the same algebra as finite ones?

Reordering a finite sum never changes its value, since addition is commutative. A **rearrangement** of an infinite series $\sum a_n$ is a series made of the same terms taken in a different order. For example, a rearrangement of $\sum a_n$ might begin

$$a_1 + a_2 + a_5 + a_3 + a_4 + a_{15} + a_6 + a_7 + a_{20} + \cdots$$

For absolutely convergent series the finite rule survives:

> **Rearrangement of absolutely convergent series.** If $\sum a_n$ is an absolutely convergent series with sum $s$, then any rearrangement of $\sum a_n$ has the same sum $s$.

For conditionally convergent series it breaks down completely: a suitable rearrangement can produce a different sum. The alternating harmonic series shows this. From Exercise 36 in Section 11.5,

$$1 - \frac12 + \frac13 - \frac14 + \frac15 - \frac16 + \frac17 - \frac18 + \cdots = \ln 2 . \tag{6}$$

Multiply every term by $\tfrac12$ (Theorem 11.2.8 allows constant multiples):

$$\frac12 - \frac14 + \frac16 - \frac18 + \cdots = \frac12 \ln 2 .$$

Now put a $0$ in front of each term:

$$0 + \frac12 + 0 - \frac14 + 0 + \frac16 + 0 - \frac18 + \cdots = \frac12 \ln 2 . \tag{7}$$

> **Note (inserting zeros, margin).** The zeros do not change the sum. Each partial sum simply appears twice in a row, and a sequence with every value repeated has the same limit.

Add (6) and (7) term by term, again using Theorem 11.2.8. Position by position: $1 + 0$, $-\tfrac12 + \tfrac12 = 0$, $\tfrac13 + 0$, $-\tfrac14 - \tfrac14 = -\tfrac12$, $\tfrac15 + 0$, $-\tfrac16 + \tfrac16 = 0$, $\tfrac17 + 0$, $-\tfrac18 - \tfrac18 = -\tfrac14$, and so on. Dropping the zeros leaves

$$1 + \frac13 - \frac12 + \frac15 + \frac17 - \frac14 + \cdots = \frac32 \ln 2 . \tag{8}$$

Series (8) uses exactly the terms of (6): every $1/\text{odd}$ with a plus sign and every $1/\text{even}$ with a minus sign. Only the order differs, with two positive terms followed by one negative term each time. Yet its sum is $\tfrac32 \ln 2 \approx 1.0397$ instead of $\ln 2 \approx 0.6931$.

```plot
{ "title": "Illustration — partial sums of (6) (blue, → ln 2) and of the rearrangement (8) (red, → (3/2) ln 2)", "width": 520, "height": 320,
  "xRange": [0, 25], "yRange": [0.4, 1.4], "xStep": 2, "yStep": 0.1, "xLabel": "number of terms",
  "curves": [
    {"data": [[1,1],[2,0.5],[3,0.8333],[4,0.5833],[5,0.7833],[6,0.6167],[7,0.7595],[8,0.6345],[9,0.7456],[10,0.6456],[11,0.7365],[12,0.6532],[13,0.7301],[14,0.6587],[15,0.7254],[16,0.6629],[17,0.7217],[18,0.6661],[19,0.7188],[20,0.6688],[21,0.7164],[22,0.6709],[23,0.7144],[24,0.6727]], "mode": "line", "color": "#1f6fb2"},
    {"data": [[1,1],[2,1.3333],[3,0.8333],[4,1.0333],[5,1.1762],[6,0.9262],[7,1.0373],[8,1.1282],[9,0.9615],[10,1.0385],[11,1.1051],[12,0.9801],[13,1.039],[14,1.0916],[15,0.9916],[16,1.0392],[17,1.0827],[18,0.9994],[19,1.0394],[20,1.0764],[21,1.005],[22,1.0394],[23,1.0717],[24,1.0092]], "mode": "line", "color": "#b04a2f"}
  ],
  "lines": [{"type": "horizontal", "y": 0.6931, "color": "#1f6fb2", "dash": "4 4"}, {"type": "horizontal", "y": 1.0397, "color": "#b04a2f", "dash": "4 4"}],
  "annotations": [{"x": 21, "y": 0.62, "text": "ln 2", "color": "#1f6fb2"}, {"x": 21, "y": 1.12, "text": "(3/2) ln 2", "color": "#b04a2f"}] }
```

Riemann proved something much stronger:

> **Riemann's Rearrangement Theorem.** If $\sum a_n$ is a conditionally convergent series and $r$ is any real number whatsoever, then there is a rearrangement of $\sum a_n$ that has a sum equal to $r$.

Exercise 40 outlines the proof.

**Commentary.** Here is why. In a conditionally convergent series the positive terms alone add up to $+\infty$, and so do the negative terms in absolute value (Exercise 39(b)). So you have unlimited "budget" in both directions. To reach a target $r$, add positive terms until you pass $r$, then negative terms until you drop below it, and repeat. Because the terms themselves go to $0$, the overshoots shrink to nothing, and the partial sums close in on $r$. An absolutely convergent series has a finite total budget on each side, so the order cannot matter.

The practical lesson is to be careful whenever you manipulate a series term by term: regrouping, reordering, splitting into "positive part minus negative part". These moves are safe for absolutely convergent series and possibly wrong otherwise. The same concern returns in Chapter 11's power series, which are absolutely convergent inside their radius of convergence. That is why they can be added, multiplied and reordered freely there. It also arises in probability, where an expected value $E[X] = \sum x_k\,p_k$ (with $x_k$ the possible values and $p_k$ their probabilities) is defined only when the sum converges absolutely, so that the answer cannot depend on the order in which the outcomes are listed.

---

*End of Unit 2 of Section 11.6. Unit 3 gives the full exercise set (Exercises 1–40).*
