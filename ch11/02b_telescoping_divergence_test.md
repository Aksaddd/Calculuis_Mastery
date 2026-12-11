# Section 11.2 — Series: Telescoping Sums, the Harmonic Series and the Test for Divergence

*Covers pp. 691–694 of the book (PDF pp. 719–722). Two series that are not geometric (one converges by cancellation, one diverges despite tiny terms), the theorem that terms of a convergent series go to 0, the Test for Divergence, and the algebra of convergent series. Examples 6–9, Theorems 6–8, Notes 1–4.*

---

## Telescoping series

### Example 6 — A telescoping sum

Show that the series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n+1)}$ is convergent, and find its sum.

*Solution.* This is not geometric (the ratio of consecutive terms, $n/(n+2)$, is not constant), so formula (4) is useless. Go back to the definition and compute the partial sums:

$$s_n = \sum_{i=1}^{n} \frac{1}{i(i+1)} = \frac{1}{1\cdot 2} + \frac{1}{2\cdot 3} + \frac{1}{3\cdot 4} + \cdots + \frac{1}{n(n+1)}$$

The key move is the partial fraction decomposition (Section 7.4)

$$\frac{1}{i(i+1)} = \frac1i - \frac{1}{i+1}$$

(check: the right side is $\frac{(i+1) - i}{i(i+1)}$). Substituting,

$$\begin{aligned} s_n &= \sum_{i=1}^{n} \left(\frac1i - \frac1{i+1}\right) \\ &= \left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \left(\frac13 - \frac14\right) + \cdots + \left(\frac1n - \frac1{n+1}\right) \\ &= 1 - \frac{1}{n+1} \end{aligned}$$

Each $-\tfrac1k$ at the end of one bracket is cancelled by the $+\tfrac1k$ at the start of the next, so only the very first and the very last pieces survive. Then

$$\lim_{n \to \infty} s_n = \lim_{n \to \infty} \left(1 - \frac{1}{n+1}\right) = 1 - 0 = 1$$

Therefore the series converges and

$$\sum_{n=1}^{\infty} \frac{1}{n(n+1)} = 1$$

**Why "telescoping."** Because the terms cancel in pairs, the long sum collapses into two terms, the way an old collapsing spyglass folds down into its end pieces. The pattern to look for is a term that can be written as $b_i - b_{i+1}$; then $s_n = b_1 - b_{n+1}$, and the series converges exactly when $b_{n+1}$ has a limit. Exercises 35–40 drill this.

**Exact sums are rare.** Geometric and telescoping series are almost the only series whose sums you can find in closed form at this level. Most of the rest of Chapter 11 settles for deciding *whether* a series converges, not *to what*.

> **Figure 3 — Terms and partial sums for Example 6.** Two sequences of dots plotted against $n$: the terms $a_n = 1/[n(n+1)]$ (lower, falling from $\tfrac12$ toward 0) and the partial sums $s_n = n/(n+1)$ (upper, rising from $\tfrac12$ toward 1, shown with the dashed level 1). The picture shows the two typical behaviours of a convergent series side by side: $a_n \to 0$ and $s_n \to s$.

```plot
{ "title": "Figure 3 — {aₙ} → 0 and {sₙ} → 1", "width": 460, "height": 300,
  "xRange": [0, 21], "yRange": [0, 1.1], "xStep": 5, "yStep": 0.25, "xLabel": "n",
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}],
  "curves": [
    {"data": [[1,0.5],[2,0.6667],[3,0.75],[4,0.8],[5,0.8333],[6,0.8571],[7,0.875],[8,0.8889],[9,0.9],[10,0.9091],[11,0.9167],[12,0.9231],[13,0.9286],[14,0.9333],[15,0.9375],[16,0.9412],[17,0.9444],[18,0.9474],[19,0.95],[20,0.9524]], "mode": "scatter", "color": "#b04a2f", "label": "{sₙ}"},
    {"data": [[1,0.5],[2,0.1667],[3,0.0833],[4,0.05],[5,0.0333],[6,0.0238],[7,0.0179],[8,0.0139],[9,0.0111],[10,0.0091],[11,0.0076],[12,0.0064],[13,0.0055],[14,0.0048],[15,0.0042],[16,0.0037],[17,0.0033],[18,0.0029],[19,0.0026],[20,0.0024]], "mode": "scatter", "color": "#1f6fb2", "label": "{aₙ}"}
  ],
  "annotations": [{"x": 3, "y": 0.92, "text": "{sₙ}", "color": "#b04a2f"}, {"x": 4.5, "y": 0.12, "text": "{aₙ}", "color": "#1f6fb2"}] }
```

Exercises 62 and 63 give two more geometric pictures of $\sum 1/[n(n+1)] = 1$ (areas between the curves $y = x^n$, and a chain of circles squeezed between two others).

---

## The harmonic series

### Example 7 — The harmonic series diverges

Show that the **harmonic series**

$$\sum_{n=1}^{\infty} \frac1n = 1 + \frac12 + \frac13 + \frac14 + \cdots$$

is divergent.

*Solution.* There is no closed form for $s_n$ here, so the trick is to look only at the partial sums $s_2, s_4, s_8, s_{16}, s_{32}, \dots$ (index a power of 2) and show they grow without bound. Group the terms in blocks that end at powers of 2, and replace every term of a block by the *smallest* term in that block, which makes the total smaller:

$$\begin{aligned} s_1 &= 1 \\ s_2 &= 1 + \tfrac12 \\ s_4 &= 1 + \tfrac12 + \left(\tfrac13 + \tfrac14\right) > 1 + \tfrac12 + \left(\tfrac14 + \tfrac14\right) = 1 + \tfrac22 \\ s_8 &= 1 + \tfrac12 + \left(\tfrac13 + \tfrac14\right) + \left(\tfrac15 + \tfrac16 + \tfrac17 + \tfrac18\right) \\ &> 1 + \tfrac12 + \left(\tfrac14 + \tfrac14\right) + \left(\tfrac18 + \tfrac18 + \tfrac18 + \tfrac18\right) \\ &= 1 + \tfrac12 + \tfrac12 + \tfrac12 = 1 + \tfrac32 \\ s_{16} &= 1 + \tfrac12 + \left(\tfrac13 + \tfrac14\right) + \left(\tfrac15 + \cdots + \tfrac18\right) + \left(\tfrac19 + \cdots + \tfrac1{16}\right) \\ &> 1 + \tfrac12 + \left(\tfrac14 + \tfrac14\right) + \left(\tfrac18 + \cdots + \tfrac18\right) + \left(\tfrac1{16} + \cdots + \tfrac1{16}\right) \\ &= 1 + \tfrac12 + \tfrac12 + \tfrac12 + \tfrac12 = 1 + \tfrac42 \end{aligned}$$

Each block from $\tfrac1{2^{k-1}+1}$ to $\tfrac1{2^k}$ has $2^{k-1}$ terms, each at least $\tfrac1{2^k}$, so each block contributes more than $\tfrac12$. Similarly $s_{32} > 1 + \tfrac52$, $s_{64} > 1 + \tfrac62$, and in general

$$s_{2^n} > 1 + \frac n2$$

Since $1 + n/2 \to \infty$, $s_{2^n} \to \infty$, so $\{s_n\}$ is divergent (it is increasing and unbounded). Therefore the harmonic series diverges.

This argument goes back to the medieval French scholar Nicole Oresme (1323–1382). Keep in mind how *slowly* it diverges: the partial sums grow roughly like $\ln n$, so you need about 12,000 terms just to pass 10. Numerically it looks convergent; only the argument shows otherwise. The harmonic series is the standard counterexample of the chapter, and Section 11.3 recovers its divergence from the integral $\int_1^\infty dx/x$.

---

## Terms of a convergent series tend to 0

> **Theorem (6).** If the series $\displaystyle\sum_{n=1}^{\infty} a_n$ is convergent, then $\displaystyle\lim_{n \to \infty} a_n = 0$.

*Proof.* Let $s_n = a_1 + a_2 + \cdots + a_n$. Then each term is the difference of two consecutive partial sums:

$$a_n = s_n - s_{n-1}$$

Since $\sum a_n$ converges, $\{s_n\}$ converges; call its limit $s$. As $n \to \infty$, also $n - 1 \to \infty$, so $\lim_{n\to\infty} s_{n-1} = s$ as well. Therefore

$$\lim_{n \to \infty} a_n = \lim_{n \to \infty} (s_n - s_{n-1}) = \lim_{n \to \infty} s_n - \lim_{n \to \infty} s_{n-1} = s - s = 0 \qquad\blacksquare$$

Intuitively: if the running total is settling at $s$, the amount added at each step has to shrink to nothing.

> **Note 1.** Every series $\sum a_n$ comes with two sequences: the sequence $\{s_n\}$ of partial sums and the sequence $\{a_n\}$ of terms. If $\sum a_n$ converges, the limit of $\{s_n\}$ is $s$, the sum of the series, and by Theorem 6 the limit of $\{a_n\}$ is 0.

> **Note 2.** The converse of Theorem 6 is false in general. Knowing $\lim_{n\to\infty} a_n = 0$ does **not** let you conclude that $\sum a_n$ converges. The harmonic series is the witness: $a_n = 1/n \to 0$, yet $\sum 1/n$ diverges (Example 7).

## The Test for Divergence

Theorem 6 is usually used through its contrapositive, which is the first test you should apply to any series.

> **The Test for Divergence (7).** If $\displaystyle\lim_{n \to \infty} a_n$ does not exist or if $\displaystyle\lim_{n \to \infty} a_n \neq 0$, then the series $\displaystyle\sum_{n=1}^{\infty} a_n$ is divergent.

It follows from Theorem 6: if the series were not divergent it would be convergent, and then $\lim a_n$ would have to be 0.

### Example 8 — Using the Test for Divergence

Show that the series $\displaystyle\sum_{n=1}^{\infty} \frac{n^2}{5n^2 + 4}$ diverges.

*Solution.* Compute the limit of the terms, dividing numerator and denominator by the highest power $n^2$:

$$\lim_{n \to \infty} a_n = \lim_{n \to \infty} \frac{n^2}{5n^2 + 4} = \lim_{n \to \infty} \frac{1}{5 + 4/n^2} = \frac15 \neq 0$$

So the series diverges by the Test for Divergence. (In plain terms, you are adding roughly $0.2$ forever, and the totals pass any bound.)

> **Note 3.** If you find $\lim_{n\to\infty} a_n \neq 0$, you know $\sum a_n$ diverges. If you find $\lim_{n\to\infty} a_n = 0$, you know **nothing** about convergence or divergence. Remember Note 2: when $a_n \to 0$ the series might converge or might diverge, and some other test must decide.

**Trap to avoid.** The Test for Divergence can only ever say "diverges." There is no such thing as "converges by the Test for Divergence." Students who write that lose the marks on the spot.

---

## The algebra of convergent series

> **Theorem (8).** If $\sum a_n$ and $\sum b_n$ are convergent series, then so are the series $\sum c a_n$ (where $c$ is a constant), $\sum (a_n + b_n)$, and $\sum (a_n - b_n)$, and
> $$\text{(i)}\ \sum_{n=1}^{\infty} c a_n = c \sum_{n=1}^{\infty} a_n$$
> $$\text{(ii)}\ \sum_{n=1}^{\infty} (a_n + b_n) = \sum_{n=1}^{\infty} a_n + \sum_{n=1}^{\infty} b_n$$
> $$\text{(iii)}\ \sum_{n=1}^{\infty} (a_n - b_n) = \sum_{n=1}^{\infty} a_n - \sum_{n=1}^{\infty} b_n$$

Here $c$ is any real constant, and $a_n$, $b_n$ are the terms of the two given series.

These come straight from the Limit Laws for Sequences (Section 11.1) applied to partial sums. Stewart proves part (ii) as a model.

*Proof of (ii).* Let

$$s_n = \sum_{i=1}^{n} a_i, \qquad s = \sum_{n=1}^{\infty} a_n, \qquad t_n = \sum_{i=1}^{n} b_i, \qquad t = \sum_{n=1}^{\infty} b_n$$

The $n$th partial sum of $\sum (a_n + b_n)$ is

$$u_n = \sum_{i=1}^{n} (a_i + b_i)$$

A finite sum can be split term by term (Equation 5.2.10), so

$$\lim_{n\to\infty} u_n = \lim_{n\to\infty} \sum_{i=1}^{n} (a_i + b_i) = \lim_{n\to\infty}\left(\sum_{i=1}^{n} a_i + \sum_{i=1}^{n} b_i\right) = \lim_{n\to\infty}\sum_{i=1}^{n} a_i + \lim_{n\to\infty}\sum_{i=1}^{n} b_i = \lim_{n\to\infty} s_n + \lim_{n\to\infty} t_n = s + t$$

(the third equality is the sum law for limits of sequences, valid because both limits exist). Therefore $\sum(a_n + b_n)$ converges and

$$\sum_{n=1}^{\infty}(a_n + b_n) = s + t = \sum_{n=1}^{\infty} a_n + \sum_{n=1}^{\infty} b_n \qquad\blacksquare$$

**The hypothesis matters.** You may split a series into two only when both pieces converge. Exercise 69 shows that convergent + divergent is always divergent, and Exercise 70 asks what happens with divergent + divergent (think of $\sum 1$ and $\sum(-1)$).

### Example 9 — Combining known sums

Find the sum of the series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{3}{n(n+1)} + \frac{1}{2^n}\right)$.

*Solution.* Handle the two pieces separately. The series $\sum 1/2^n$ is geometric with $a = \tfrac12$ and $r = \tfrac12$, so

$$\sum_{n=1}^{\infty} \frac1{2^n} = \frac{\tfrac12}{1 - \tfrac12} = 1$$

In Example 6 we found

$$\sum_{n=1}^{\infty} \frac{1}{n(n+1)} = 1$$

Both converge, so Theorem 8 applies, and the given series converges with

$$\sum_{n=1}^{\infty} \left(\frac{3}{n(n+1)} + \frac1{2^n}\right) = 3\sum_{n=1}^{\infty} \frac{1}{n(n+1)} + \sum_{n=1}^{\infty} \frac1{2^n} = 3 \cdot 1 + 1 = 4$$

---

## Finitely many terms do not matter

> **Note 4.** A finite number of terms does not affect whether a series converges or diverges. For instance, suppose we could show that $\displaystyle\sum_{n=4}^{\infty} \frac{n}{n^3 + 1}$ converges. Since
> $$\sum_{n=1}^{\infty} \frac{n}{n^3 + 1} = \frac12 + \frac29 + \frac3{28} + \sum_{n=4}^{\infty} \frac{n}{n^3 + 1}$$
> the whole series $\sum_{n=1}^{\infty} n/(n^3 + 1)$ converges too. Likewise, if $\sum_{n=N+1}^{\infty} a_n$ converges, then so does the full series
> $$\sum_{n=1}^{\infty} a_n = \sum_{n=1}^{N} a_n + \sum_{n=N+1}^{\infty} a_n$$

Adding or deleting finitely many terms changes the **sum** (by a fixed finite amount) but never the **convergence**. This is why later tests only need their hypotheses (positive terms, decreasing terms, and so on) to hold "eventually," from some index on. It is also why you must be careful with formula (4) when the index starts somewhere other than 1: the starting index changes the first term $a$, and so changes the sum.

**Where this goes next.** Sections 11.3–11.7 build tests that decide convergence without finding sums (integral, comparison, alternating, ratio and root tests). Every one of them is ultimately a statement about the partial sums $\{s_n\}$ introduced here, and the geometric series of Unit 1 is the benchmark most of them compare against.

---

*End of Unit 2 of Section 11.2. Unit 3 lists Exercises 1–73.*
