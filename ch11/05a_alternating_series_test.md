# Section 11.5 — Alternating Series

*Covers pp. 710–713 of the book (PDF pp. 738–741). This unit takes you through the first test that works for series whose terms are not all positive: the Alternating Series Test, its proof, and the error bound that comes with it. Examples 1–4.*

---

## Why we need a new kind of test

Everything in Sections 11.3 and 11.4 (the Integral Test, the Comparison Test, the Limit Comparison Test) assumed the terms were positive. That assumption did real work: with positive terms the partial sums only go up, so the whole question was whether they stay bounded. Once negative terms appear, the partial sums can go up and down, and that argument breaks.

This section deals with the most orderly case of mixed signs: an **alternating series**, one whose terms switch sign every step, positive, negative, positive, and so on. Section 11.6 then handles signs that change irregularly.

Two typical alternating series:

$$1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \frac{1}{5} - \frac{1}{6} + \cdots = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n}$$

$$-\frac{1}{2} + \frac{2}{3} - \frac{3}{4} + \frac{4}{5} - \frac{5}{6} + \frac{6}{7} - \cdots = \sum_{n=1}^{\infty} (-1)^n \frac{n}{n+1}$$

In both, the $n$th term splits into a sign factor and a positive size:

$$a_n = (-1)^{n-1} b_n \qquad \text{or} \qquad a_n = (-1)^n b_n$$

Here $a_n$ is the $n$th term of the series (sign included), $b_n > 0$ is its size, and the power of $-1$ supplies the sign: $(-1)^{n-1}$ makes the first term positive, $(-1)^n$ makes it negative. In fact $b_n = |a_n|$. Whenever you meet an alternating series, your first move is to identify $b_n$: strip off the $(-1)$ factor and look at what remains.

## The Alternating Series Test

The test says: if the sizes $b_n$ shrink steadily to $0$, the series converges.

> **The Alternating Series Test.** If the alternating series
> $$\sum_{n=1}^{\infty} (-1)^{n-1} b_n = b_1 - b_2 + b_3 - b_4 + b_5 - b_6 + \cdots \qquad (b_n > 0)$$
> satisfies
> $$\text{(i)}\;\; b_{n+1} \le b_n \text{ for all } n \qquad\qquad \text{(ii)}\;\; \lim_{n \to \infty} b_n = 0$$
> then the series is convergent.

Here $b_n$ is the (positive) size of the $n$th term and $n$ is the term index. Condition (i) says the sizes never increase; condition (ii) says they die out. The same test applies verbatim to $\sum (-1)^n b_n$, which is just the negative of the series above.

Compare this with the Test for Divergence from Section 11.2. For an arbitrary series, $a_n \to 0$ is *necessary* but not sufficient: the harmonic series $\sum 1/n$ has terms going to $0$ and still diverges. The remarkable thing about alternating series is that "terms go to $0$" plus "terms shrink monotonically" *is* sufficient. The alternating harmonic series converges even though its positive cousin does not, because the cancellation between consecutive terms is strong enough.

### The picture behind the proof

Track the partial sums on a number line, writing $s_n = b_1 - b_2 + \cdots \pm b_n$ for the $n$th partial sum. Start at $0$ and step right by $b_1$ to reach $s_1$. Step left by $b_2$ to reach $s_2$. Step right by $b_3$ to reach $s_3$; since $b_3 \le b_2$, this step does not carry you back past $s_1$. Every step reverses direction and is no longer than the one before, so the partial sums zigzag inside a shrinking window. The even partial sums $s_2, s_4, s_6, \ldots$ creep rightward, the odd ones $s_1, s_3, s_5, \ldots$ creep leftward, and because the step lengths go to $0$ the two families squeeze onto a single number $s$, the sum.

> **Figure 1 — Partial sums of an alternating series on a number line.** A horizontal number line starting at 0. Arrows stacked above it show the steps: $b_1$ to the right (from 0 to $s_1$), then $-b_2$ to the left (to $s_2$), $+b_3$ right (to $s_3$), $-b_4$ left (to $s_4$), $+b_5$ right (to $s_5$), $-b_6$ left (to $s_6$). Along the axis, from left to right, the marks read $0,\ s_2,\ s_4,\ s_6,\ s,\ s_5,\ s_3,\ s_1$: even partial sums to the left of $s$, odd partial sums to the right. The plot below draws it for the alternating harmonic series $b_n = 1/n$.

```plot
{ "title": "Figure 1 — Zigzag of partial sums (b_n = 1/n)", "width": 520, "height": 300,
  "xRange": [-0.05, 1.1], "yRange": [-0.6, 7], "xStep": 0.1, "yStep": 1, "xLabel": "", "yLabel": "",
  "arrows": [
    {"from": [0, 6], "to": [1, 6], "color": "#1f6fb2", "label": "b₁"},
    {"from": [1, 5], "to": [0.5, 5], "color": "#b04a2f", "label": "−b₂"},
    {"from": [0.5, 4], "to": [0.8333, 4], "color": "#1f6fb2", "label": "+b₃"},
    {"from": [0.8333, 3], "to": [0.5833, 3], "color": "#b04a2f", "label": "−b₄"},
    {"from": [0.5833, 2], "to": [0.7833, 2], "color": "#1f6fb2", "label": "+b₅"},
    {"from": [0.7833, 1], "to": [0.6167, 1], "color": "#b04a2f", "label": "−b₆"}
  ],
  "lines": [{"type": "vertical", "x": 0.6931, "color": "#888", "dash": "4 4"}],
  "points": [
    {"x": 0, "y": 0, "label": "0"},
    {"x": 0.5, "y": 0, "label": "s₂"},
    {"x": 0.5833, "y": 0, "label": "s₄"},
    {"x": 0.6167, "y": 0, "label": "s₆"},
    {"x": 0.6931, "y": 0, "style": "open", "label": "s"},
    {"x": 0.7833, "y": 0, "label": "s₅"},
    {"x": 0.8333, "y": 0, "label": "s₃"},
    {"x": 1, "y": 0, "label": "s₁"}
  ] }
```

### Proof of the Alternating Series Test

*Step 1: the even partial sums increase.* Group the terms of $s_{2n}$ in pairs:

$$s_2 = b_1 - b_2 \ge 0 \quad\text{since } b_2 \le b_1, \qquad s_4 = s_2 + (b_3 - b_4) \ge s_2 \quad\text{since } b_4 \le b_3,$$

and in general

$$s_{2n} = s_{2n-2} + (b_{2n-1} - b_{2n}) \ge s_{2n-2} \qquad \text{since } b_{2n} \le b_{2n-1}.$$

Each added pair $(b_{2n-1} - b_{2n})$ is nonnegative by condition (i). Hence

$$0 \le s_2 \le s_4 \le s_6 \le \cdots \le s_{2n} \le \cdots$$

*Step 2: the even partial sums are bounded above.* Group the same terms differently, peeling off $b_1$ first:

$$s_{2n} = b_1 - (b_2 - b_3) - (b_4 - b_5) - \cdots - (b_{2n-2} - b_{2n-1}) - b_{2n}$$

Every bracket is nonnegative (again by (i)), and so is $b_{2n}$, so everything after $b_1$ is subtracted: $s_{2n} \le b_1$ for every $n$.

*Step 3: the even partial sums converge.* An increasing sequence that is bounded above converges, by the Monotonic Sequence Theorem of Section 11.1. Call the limit $s$:

$$\lim_{n \to \infty} s_{2n} = s$$

*Step 4: the odd partial sums have the same limit.* An odd partial sum is the preceding even one plus one more term, $s_{2n+1} = s_{2n} + b_{2n+1}$. So

$$\lim_{n \to \infty} s_{2n+1} = \lim_{n \to \infty} s_{2n} + \lim_{n \to \infty} b_{2n+1} = s + 0 = s,$$

where the $0$ is exactly condition (ii).

*Step 5: conclude.* The even-indexed and odd-indexed partial sums both converge to $s$, and every index is one or the other, so $\lim_{n \to \infty} s_n = s$ (this is Exercise 80(a) of Section 11.1). The series converges. $\blacksquare$

Notice where each hypothesis was used: (i) gives both monotonicity and the upper bound, (ii) is only needed to glue the odd sums to the even ones. Drop (ii) and the even and odd sums can converge to *different* numbers, so the partial sums oscillate forever (Example 2 below).

### Example 1 — The alternating harmonic series

Show that
$$1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n}$$
converges.

*Solution.* Here $b_n = 1/n$. Check the two conditions.

(i) $b_{n+1} < b_n$, because $n + 1 > n$ gives $\dfrac{1}{n+1} < \dfrac{1}{n}$.

(ii) $\displaystyle \lim_{n \to \infty} b_n = \lim_{n \to \infty} \frac{1}{n} = 0$.

Both hold, so the series converges by the Alternating Series Test.

This is the standard example to remember: $\sum 1/n$ diverges, but $\sum (-1)^{n-1}/n$ converges. Its sum is $\ln 2 \approx 0.693$, which you will prove in Exercise 36 (and which falls out again from the power series of $\ln(1 + x)$ in Section 11.9). The graph shows the partial sums hopping above and below a level near $0.7$.

> **Figure 2 — Terms and partial sums of the alternating harmonic series.** Horizontal axis $n$ (from 1 to about 20), vertical axis from about $-0.5$ to $1$. Two dotted sequences: the terms $\{a_n\}$ with $a_n = (-1)^{n-1}/n$, alternating above and below the axis and closing in on $0$; and the partial sums $\{s_n\}$, starting at $1$, then dropping to $0.5$, and zigzagging with ever smaller swings around a horizontal level of about $0.7$ (the sum $\ln 2 \approx 0.693$).

```plot
{ "title": "Figure 2 — a_n = (−1)^(n−1)/n and its partial sums s_n", "width": 520, "height": 320,
  "xRange": [0, 21], "yRange": [-0.6, 1.1], "xStep": 2, "yStep": 0.2, "xLabel": "n", "yLabel": "",
  "curves": [
    {"data": [[1,1],[2,0.5],[3,0.8333],[4,0.5833],[5,0.7833],[6,0.6167],[7,0.7595],[8,0.6345],[9,0.7456],[10,0.6456],[11,0.7365],[12,0.6532],[13,0.7301],[14,0.6587],[15,0.7254],[16,0.6629],[17,0.7217],[18,0.6661],[19,0.7188],[20,0.6688]], "mode": "scatter", "color": "#c2187a", "label": "{s_n}"},
    {"data": [[1,1],[2,-0.5],[3,0.3333],[4,-0.25],[5,0.2],[6,-0.1667],[7,0.1429],[8,-0.125],[9,0.1111],[10,-0.1],[11,0.0909],[12,-0.0833],[13,0.0769],[14,-0.0714],[15,0.0667],[16,-0.0625],[17,0.0588],[18,-0.0556],[19,0.0526],[20,-0.05]], "mode": "scatter", "color": "#1f6fb2", "label": "{a_n}"}
  ],
  "lines": [{"type": "horizontal", "y": 0.6931, "color": "#888", "dash": "4 4"}],
  "annotations": [
    {"x": 15, "y": 0.86, "text": "{s_n}", "color": "#c2187a"},
    {"x": 15, "y": 0.2, "text": "{a_n}", "color": "#1f6fb2"},
    {"x": 20, "y": 0.76, "text": "ln 2", "color": "#666"}
  ] }
```

### Example 2 — An alternating series that fails condition (ii)

Test $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^n\, 3n}{4n - 1}$.

*Solution.* The series is alternating with $b_n = \dfrac{3n}{4n - 1}$. Divide top and bottom by $n$:

$$\lim_{n \to \infty} b_n = \lim_{n \to \infty} \frac{3n}{4n - 1} = \lim_{n \to \infty} \frac{3}{4 - \dfrac{1}{n}} = \frac{3}{4}$$

That is not $0$, so condition (ii) fails and the Alternating Series Test says nothing. Do not stop there, though: switch to the Test for Divergence and look at the terms themselves,

$$\lim_{n \to \infty} a_n = \lim_{n \to \infty} \frac{(-1)^n\, 3n}{4n - 1}.$$

For large $n$ the terms are close to $+\tfrac34$ when $n$ is even and to $-\tfrac34$ when $n$ is odd, so this limit does not exist. The series **diverges** by the Test for Divergence.

The lesson: a failed hypothesis of the Alternating Series Test does not prove divergence by itself. But if the failure is in (ii), then $b_n \not\to 0$, so $a_n \not\to 0$, and the Test for Divergence finishes the job. In practice, check (ii) first; it is usually the quicker condition and tells you immediately which test to use.

### Example 3 — Checking "decreasing" with a derivative

Test $\displaystyle \sum_{n=1}^{\infty} (-1)^{n+1} \frac{n^2}{n^3 + 1}$ for convergence or divergence.

*Solution.* The series alternates, so try to verify (i) and (ii) with $b_n = \dfrac{n^2}{n^3 + 1}$.

*Condition (i).* Unlike $1/n$, it is not obvious that $b_n$ decreases: the numerator grows too. Pass to the related function $f(x) = \dfrac{x^2}{x^3 + 1}$, so that $b_n = f(n)$, and differentiate with the Quotient Rule:

$$f'(x) = \frac{2x(x^3 + 1) - x^2 \cdot 3x^2}{(x^3 + 1)^2} = \frac{2x^4 + 2x - 3x^4}{(x^3 + 1)^2} = \frac{x(2 - x^3)}{(x^3 + 1)^2}$$

For $x > 0$ the factor $x$ and the denominator are positive, so the sign of $f'(x)$ is the sign of $2 - x^3$. Thus $f'(x) < 0$ when $x^3 > 2$, that is, $x > \sqrt[3]{2} \approx 1.26$. So $f$ is decreasing on $(\sqrt[3]{2}, \infty)$, which gives $f(n+1) < f(n)$, i.e. $b_{n+1} < b_n$, for $n \ge 2$.

What about $b_2 < b_1$? You can check it directly ($b_1 = \tfrac12$, $b_2 = \tfrac49$), but it does not matter. Convergence is unaffected by finitely many terms, so it is enough that $\{b_n\}$ is **eventually** decreasing; apply the test to the tail starting at $n = 2$.

*Condition (ii).* Divide numerator and denominator by $n^3$:

$$\lim_{n \to \infty} b_n = \lim_{n \to \infty} \frac{n^2}{n^3 + 1} = \lim_{n \to \infty} \frac{1/n}{1 + 1/n^3} = \frac{0}{1} = 0$$

Both conditions hold (from $n = 2$ on), so the series **converges** by the Alternating Series Test.

> **Note — a derivative-free way to check (i).** Instead of computing $f'$, you can show $b_{n+1} < b_n$ directly by cross-multiplying and simplifying the inequality, as in Solution 1 of Example 12 in Section 11.1. Here: $\dfrac{(n+1)^2}{(n+1)^3 + 1} < \dfrac{n^2}{n^3+1}$ is, after cross-multiplying and expanding, equivalent to $n^4 + 2n^3 + n^2 - 2n - 1 > 0$, which holds for every $n \ge 1$ (at $n = 1$ the left side is $1$, and it only grows).

The derivative trick is worth having as a reflex. Whenever $b_n$ is a formula in $n$, replace $n$ by a real variable $x$, find where $f'(x) < 0$, and you have (i) on that range. Traps to avoid: forgetting that only the *eventual* behaviour matters (so a few early increases are harmless), and confusing $f' < 0$ with $f < 0$.

---

## Estimating Sums

Any partial sum $s_n$ of a convergent series is an approximation to the sum $s$, but an approximation is only useful if you can bound its error. The error in using $s \approx s_n$ is the **remainder**

$$R_n = s - s_n,$$

where $s$ is the exact sum and $s_n$ is the sum of the first $n$ terms. For positive series we needed integrals (Section 11.3) or comparisons (Section 11.4) to bound $R_n$. For alternating series satisfying the test's conditions, the bound is almost free: the error is no larger than the first term you left out.

> **Alternating Series Estimation Theorem.** If $s = \sum (-1)^{n-1} b_n$ is the sum of an alternating series that satisfies
> $$\text{(i)}\;\; 0 \le b_{n+1} \le b_n \qquad \text{and} \qquad \text{(ii)}\;\; \lim_{n \to \infty} b_n = 0$$
> then
> $$|R_n| = |s - s_n| \le b_{n+1}$$

Variables: $s$ is the sum of the series, $s_n$ the $n$th partial sum, $R_n = s - s_n$ the remainder after $n$ terms, and $b_{n+1}$ the size of the first omitted term.

Why it is true, geometrically: look back at Figure 1. The sum $s$ always sits between two consecutive partial sums, so, for example, $|s - s_4| < b_5$ and $|s - s_5| < b_6$. Two bonuses come from the same picture. First, the sign of the error is known: if the last term you kept was positive you have overshot ($s_n > s$), and if it was negative you have undershot. Second, $s$ is trapped in the interval between $s_n$ and $s_{n+1}$, which is often a sharper statement than the bound alone.

*Proof.* The proof of the Alternating Series Test showed that $s$ lies between any two consecutive partial sums $s_n$ and $s_{n+1}$. The distance from $s$ to $s_n$ is therefore at most the distance from $s_{n+1}$ to $s_n$:

$$|s - s_n| \le |s_{n+1} - s_n| = b_{n+1}. \qquad \blacksquare$$

### Example 4 — Summing $\sum (-1)^n / n!$ to three decimals

Find the sum of $\displaystyle \sum_{n=0}^{\infty} \frac{(-1)^n}{n!}$ correct to three decimal places. (Recall $0! = 1$.)

*Solution.* **First, confirm convergence** with $b_n = 1/n!$:

(i) $\dfrac{1}{(n+1)!} = \dfrac{1}{n!\,(n+1)} < \dfrac{1}{n!}$, since we divide by $n + 1 > 1$.

(ii) $0 < \dfrac{1}{n!} \le \dfrac{1}{n} \to 0$, so $\dfrac{1}{n!} \to 0$ as $n \to \infty$ by the Squeeze Theorem.

So the Alternating Series Test applies, and with it the Estimation Theorem.

**Next, see how fast the terms shrink.** Writing out the beginning,

$$s = \frac{1}{0!} - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \frac{1}{5!} + \frac{1}{6!} - \frac{1}{7!} + \cdots = 1 - 1 + \frac12 - \frac16 + \frac1{24} - \frac1{120} + \frac1{720} - \frac1{5040} + \cdots$$

For three-decimal accuracy we want the error well below $0.0005$. The term $\tfrac{1}{5040}$ is the first one small enough:

$$b_7 = \frac{1}{5040} < \frac{1}{5000} = 0.0002$$

**Then add up to just before it.** The terms through $\tfrac1{720}$ (indices $n = 0$ to $6$) give

$$s_6 = 1 - 1 + \frac12 - \frac16 + \frac1{24} - \frac1{120} + \frac1{720} \approx 0.368056$$

(Careful with the indexing: because this series starts at $n = 0$, the notes follow Stewart in calling this sum $s_6$, and the first neglected term is then $b_7 = 1/7!$.)

**Finally, bound the error.** By the Alternating Series Estimation Theorem,

$$|s - s_6| \le b_7 < 0.0002$$

An error under $0.0002$ cannot move $0.368056$ out of the interval $[0.3678, 0.3683]$, so the third decimal place is safe: $s \approx 0.368$ to three decimal places.

**Connection forward.** In Section 11.10 you will show that $e^x = \sum_{n=0}^{\infty} x^n/n!$ for every $x$. Setting $x = -1$, the series of this example is exactly $e^{-1} = 0.367879\ldots$, so you have just computed $1/e$ with seven terms and a certified error bar. This is how calculators and numerical libraries think: sum a series until the remainder bound is below the tolerance, and stop.

> **Note — the "first neglected term" rule is special.** The statement that the error is smaller than the first omitted term holds, in general, only for alternating series that meet the conditions of the Alternating Series Estimation Theorem. Do not use it for other kinds of series.

To see why this warning matters, try it on a positive series: for $\sum 1/n^2$, the first neglected term after $s_{10}$ is $1/121 \approx 0.0083$, but the true remainder is about $0.095$, more than ten times larger. For positive series the omitted terms all pile up on the same side; nothing cancels.

### Summary of the method

- Identify $b_n = |a_n|$ by removing the $(-1)^n$ or $(-1)^{n-1}$ factor.
- Check (ii), $b_n \to 0$, first. If it fails, the series diverges by the Test for Divergence.
- Check (i), $b_{n+1} \le b_n$, at least from some index on: directly, by ratio $b_{n+1}/b_n \le 1$, or by a derivative of the related function.
- For estimates: the error after $n$ terms is at most $b_{n+1}$, and its sign is opposite to the sign of the first omitted term.

**Where it shows up later.** Alternating series appear constantly in the Taylor series of Section 11.10 ($\sin x$, $\cos x$, $\ln(1+x)$, $\arctan x$, $e^{-x}$), and the Estimation Theorem is the cheapest way to get an error bar on those approximations. In applied work, any expansion whose terms alternate and shrink (a series for a probability, a perturbation series, an option-price expansion) lets you stop as soon as the next term is below your tolerance, and know which side of the truth you are on.

---

*End of Unit 1 of Section 11.5. Unit 2 covers the Section 11.5 exercises (1–36).*
