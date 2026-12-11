# Section 11.1 — Sequences: Geometric, Monotonic and Recursive Sequences

*Covers pp. 680–684 of the book (PDF pp. 708–712). This unit handles sequences that l'Hospital's Rule cannot reach, the geometric sequence $\{r^n\}$, monotonic and bounded sequences, the Monotonic Sequence Theorem and its use on a recursive sequence. Examples 9–13.*

---

## When there is no function to differentiate

### Example 9 — The sequence n!/nⁿ

Discuss the convergence of $a_n = \dfrac{n!}{n^n}$, where $n! = 1 \cdot 2 \cdot 3 \cdots n$.

*Solution.* Both numerator and denominator go to $\infty$. This time there is no function to move to: $x!$ has no meaning when $x$ is not an integer, so l'Hospital's Rule is out. (The gamma function extends the factorial, but that is far more machinery than needed.) Start by writing out a few terms:

$$a_1 = 1 \qquad a_2 = \frac{1\cdot 2}{2\cdot 2} \qquad a_3 = \frac{1\cdot2\cdot3}{3\cdot3\cdot3}$$

and in general

> **(8)** $$a_n = \frac{1 \cdot 2 \cdot 3 \cdots n}{n \cdot n \cdot n \cdots n}$$
> with $n$ factors on top (the integers $1$ to $n$) and $n$ factors on the bottom (each equal to $n$).

> **Figure 10 — The sequence aₙ = n!/nⁿ.** The points $(n, a_n)$ for $n = 1$ to $10$, with the vertical axis from 0 to 1. The first point is at height 1, the second at $\tfrac12$, the third at about $0.22$, and after that the points drop almost onto the axis.

```plot
{ "title": "Figure 10 — aₙ = n!/nⁿ", "width": 460, "height": 280,
  "xRange": [0, 10.5], "yRange": [0, 1.1], "xStep": 1, "yStep": 0.25, "xLabel": "n", "yLabel": "aₙ",
  "curves": [{"data": [[1,1],[2,0.5],[3,0.2222],[4,0.0938],[5,0.0384],[6,0.0154],[7,0.0061],[8,0.0024],[9,0.0009],[10,0.0004]], "mode": "scatter"}] }
```

The written-out terms and the graph both suggest the terms decrease and perhaps go to 0. To prove it, split off the first factor in (8):

$$a_n = \frac1n \left( \frac{2 \cdot 3 \cdots n}{n \cdot n \cdots n} \right)$$

The bracket has $n - 1$ factors on top and $n - 1$ on the bottom. Each factor on top ($2, 3, \ldots, n$) is at most the matching factor $n$ on the bottom, so the bracket lies between 0 and 1. Hence

$$0 < a_n \le \frac1n$$

Since $1/n \to 0$, the Squeeze Theorem gives $a_n \to 0$.

The technique is worth naming: **bound a product by keeping one small factor and replacing the rest by something no bigger than 1**. Factorials against powers come back in the Ratio Test (Section 11.6), where $n^n$ is shown to beat $n!$ by an exponential factor.

> **Note — graphing sequences on a calculator.** Some computer algebra systems plot sequences directly. On most graphing calculators you can fake it with parametric equations: enter $x = t$, $y = t!/t^t$, use *dot mode*, start at $t = 1$ and set the $t$-step to 1. That is how Figure 10 was made. In the plot blocks of these notes, a sequence is drawn as a `scatter` data set for the same reason: only the integer points exist.

---

## The geometric sequence {rⁿ}

### Example 10 — For which r does rⁿ converge?

For what values of $r$ is the sequence $\{r^n\}$ convergent?

*Solution.* Split by cases on $r$.

**Case $r > 0$.** From Section 2.6 and the graphs of exponential functions (Section 1.5), $\lim_{x\to\infty} a^x = \infty$ when $a > 1$ and $\lim_{x\to\infty} a^x = 0$ when $0 < a < 1$. Put $a = r$ and use Theorem 3:

$$\lim_{n\to\infty} r^n = \begin{cases} \infty & \text{if } r > 1 \\ 0 & \text{if } 0 < r < 1 \end{cases}$$

**Cases $r = 1$ and $r = 0$.** These are immediate: $1^n = 1$ and $0^n = 0$ for every $n$, so

$$\lim_{n\to\infty} 1^n = 1 \qquad\text{and}\qquad \lim_{n\to\infty} 0^n = 0$$

**Case $-1 < r < 0$.** Now $0 < |r| < 1$, so by the first case

$$\lim_{n\to\infty} |r^n| = \lim_{n\to\infty} |r|^n = 0$$

and Theorem 6 gives $\lim_{n\to\infty} r^n = 0$.

**Case $r \le -1$.** The terms alternate in sign and $|r^n| = |r|^n \ge 1$, so they jump back and forth across 0 by at least 1 every time. As in Example 6, $\{r^n\}$ diverges. (For $r < -1$ the swings even grow.)

> **Figure 11 — The sequence aₙ = rⁿ for several r.** Two panels. Left: $r > 1$ (points rising without bound), $r = 1$ (a level row at height 1) and $0 < r < 1$ (points decaying to 0). Right: $-1 < r < 0$ (points alternating in sign and shrinking to 0) and $r < -1$ (points alternating in sign with growing size). The case $r = -1$ is Figure 8.

```plot
{ "title": "Figure 11 (left) — r > 1, r = 1, 0 < r < 1", "width": 420, "height": 280,
  "xRange": [0, 10.5], "yRange": [0, 4.5], "xStep": 1, "yStep": 1, "xLabel": "n", "yLabel": "aₙ",
  "curves": [
    {"data": [[1,1.2],[2,1.44],[3,1.728],[4,2.0736],[5,2.4883],[6,2.986],[7,3.5832],[8,4.2998]], "mode": "scatter", "color": "#b04a2f"},
    {"data": [[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,1]], "mode": "scatter", "color": "#2e8b57"},
    {"data": [[1,0.7],[2,0.49],[3,0.343],[4,0.2401],[5,0.1681],[6,0.1176],[7,0.0824],[8,0.0576],[9,0.0404],[10,0.0282]], "mode": "scatter", "color": "#1f6fb2"}
  ],
  "annotations": [{"x": 7.2, "y": 4.2, "text": "r > 1", "color": "#b04a2f"}, {"x": 9.3, "y": 1.25, "text": "r = 1", "color": "#2e8b57"}, {"x": 8.6, "y": 0.35, "text": "0 < r < 1", "color": "#1f6fb2"}] }
```

```plot
{ "title": "Figure 11 (right) — −1 < r < 0 and r < −1", "width": 420, "height": 280,
  "xRange": [0, 10.5], "yRange": [-4, 4.5], "xStep": 1, "yStep": 1, "xLabel": "n", "yLabel": "aₙ",
  "curves": [
    {"data": [[1,-0.6],[2,0.36],[3,-0.216],[4,0.1296],[5,-0.0778],[6,0.0467],[7,-0.028],[8,0.0168],[9,-0.0101],[10,0.006]], "mode": "scatter", "color": "#1f6fb2"},
    {"data": [[1,-1.15],[2,1.3225],[3,-1.5209],[4,1.749],[5,-2.0114],[6,2.3131],[7,-2.66],[8,3.059],[9,-3.5179],[10,4.0456]], "mode": "scatter", "color": "#b04a2f"}
  ],
  "annotations": [{"x": 2.6, "y": 0.75, "text": "−1 < r < 0", "color": "#1f6fb2"}, {"x": 8, "y": -3.6, "text": "r < −1", "color": "#b04a2f"}] }
```

Example 10 is used so often that Stewart boxes it.

> **(9)** The sequence $\{r^n\}$ is convergent if $-1 < r \le 1$ and divergent for every other value of $r$:
> $$\lim_{n\to\infty} r^n = \begin{cases} 0 & \text{if } -1 < r < 1 \\ 1 & \text{if } r = 1 \end{cases}$$
> Here $r$ is a fixed real number (the common ratio) and $r^n$ is its $n$th power.

Learn (9) by heart. It is the engine behind the geometric series in Section 11.2: $\sum r^n$ converges exactly when $r^n \to 0$ quickly enough, which happens precisely when $|r| < 1$. In finance, $r^n$ with $r = 1/(1 + i)$ is a discount factor. It tends to 0 for any positive interest rate $i$, which is why a perpetuity has a finite present value. In probability, $(1-p)^n \to 0$ says a repeated independent trial with success chance $p > 0$ eventually succeeds.

---

## Monotonic sequences

> **Definition 10.** A sequence $\{a_n\}$ is **increasing** if $a_n < a_{n+1}$ for all $n \ge 1$, that is, $a_1 < a_2 < a_3 < \cdots$. It is **decreasing** if $a_n > a_{n+1}$ for all $n \ge 1$. It is **monotonic** if it is either increasing or decreasing.
> Here $a_n$ and $a_{n+1}$ are any two neighbouring terms.

Note that Stewart's "increasing" is *strict*. Some books say "strictly increasing" for this and use "increasing" for $a_n \le a_{n+1}$. Theorem 12 below works with either version.

### Example 11 — Comparing neighbours directly

The sequence $\left\{\dfrac{3}{n+5}\right\}$ is decreasing because

$$\frac{3}{n+5} > \frac{3}{(n+1)+5} = \frac{3}{n+6}$$

The numerators are equal and the right-hand fraction has the larger denominator, so it is smaller. Thus $a_n > a_{n+1}$ for all $n \ge 1$.

### Example 12 — Two ways to show a sequence decreases

Show that $a_n = \dfrac{n}{n^2 + 1}$ is decreasing.

*Solution 1 (algebra on neighbours).* We must show $a_{n+1} < a_n$, that is,

$$\frac{n+1}{(n+1)^2 + 1} < \frac{n}{n^2 + 1}$$

All denominators are positive, so cross-multiplying gives an equivalent inequality. Expand and simplify, each line equivalent to the one before:

$$\begin{aligned}
\frac{n+1}{(n+1)^2 + 1} < \frac{n}{n^2+1}
&\iff (n+1)(n^2+1) < n\big[(n+1)^2 + 1\big] \\
&\iff n^3 + n^2 + n + 1 < n^3 + 2n^2 + 2n \\
&\iff 1 < n^2 + n
\end{aligned}$$

Since $n \ge 1$, $n^2 + n \ge 2 > 1$, so the last inequality is true. Therefore $a_{n+1} < a_n$, and $\{a_n\}$ is decreasing.

*Solution 2 (calculus on the matching function).* Let $f(x) = \dfrac{x}{x^2 + 1}$. By the Quotient Rule,

$$f'(x) = \frac{(x^2 + 1) - x(2x)}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2} < 0 \qquad\text{whenever } x^2 > 1$$

So $f$ is decreasing on $(1, \infty)$, which gives $f(n) > f(n+1)$ for $n \ge 1$. (At $n = 1$, compare directly: $a_1 = \tfrac12 > a_2 = \tfrac25$. The function is decreasing on $[1, \infty)$ because $f' \le 0$ there with equality only at $x = 1$.) Therefore $\{a_n\}$ is decreasing.

**Which method?** Solution 2 is usually faster for messy formulas. Solution 1 is the only option for sequences with factorials or a recursion. A third method, useful when $a_n > 0$ and there are products, is to show $a_{n+1}/a_n < 1$.

---

## Bounded sequences

> **Definition 11.** A sequence $\{a_n\}$ is **bounded above** if there is a number $M$ such that
> $$a_n \le M \qquad \text{for all } n \ge 1$$
> It is **bounded below** if there is a number $m$ such that
> $$m \le a_n \qquad \text{for all } n \ge 1$$
> If it is bounded above and below, then $\{a_n\}$ is a **bounded sequence**.
> Here $M$ is an upper bound and $m$ a lower bound, fixed numbers that do not depend on $n$.

For example, $a_n = n$ is bounded below ($a_n > 0$) but not above. The sequence $a_n = n/(n+1)$ is bounded, since $0 < a_n < 1$ for all $n$.

Neither property alone forces convergence:

- **Bounded is not enough.** $a_n = (-1)^n$ satisfies $-1 \le a_n \le 1$ but diverges (Example 6).
- **Monotonic is not enough.** $a_n = n$ increases but goes to $\infty$.

Together, though, they do force convergence. Picture an increasing sequence that can never pass a ceiling $M$. Each term is at least as high as the last, and none can go above $M$, so the terms have to bunch up below some level $L \le M$.

> **Figure 12 — An increasing sequence bounded above.** Points $(n, a_n)$ rising from left to right, with a dashed horizontal line at height $M$ that they never cross. The points pile up just under a lower level $L$, which is the limit.

```plot
{ "title": "Figure 12 — increasing and bounded above by M", "width": 460, "height": 280,
  "xRange": [0, 15], "yRange": [0, 2.6], "xStep": 1, "yStep": 0.5, "xLabel": "n", "yLabel": "aₙ",
  "lines": [{"type": "horizontal", "y": 2.4, "color": "#b04a2f", "dash": "4 4"}, {"type": "horizontal", "y": 2, "color": "#888", "dash": "2 3"}],
  "curves": [{"data": [[1,0.5],[2,1.25],[3,1.5],[4,1.625],[5,1.7],[6,1.75],[7,1.7857],[8,1.8125],[9,1.8333],[10,1.85],[11,1.8636],[12,1.875],[13,1.8846],[14,1.8929]], "mode": "scatter"}],
  "annotations": [{"x": 0.5, "y": 2.5, "text": "M", "color": "#b04a2f"}, {"x": 0.5, "y": 2.1, "text": "L"}] }
```

The proof rests on the **Completeness Axiom** for the real numbers $\mathbb{R}$: if $S$ is a nonempty set of real numbers with an upper bound $M$ (that is, $x \le M$ for all $x$ in $S$), then $S$ has a **least upper bound** $b$. That means $b$ is an upper bound for $S$, and $b \le M$ for every other upper bound $M$. The axiom says the real line has no gaps or holes. It is exactly what fails for the rationals: the increasing rational sequence $1, 1.4, 1.41, 1.414, \ldots$ has no rational limit, because its limit $\sqrt2$ is missing from $\mathbb{Q}$.

> **Theorem 12 — Monotonic Sequence Theorem.** Every bounded, monotonic sequence is convergent.

*Proof.* Suppose $\{a_n\}$ is increasing. It is bounded, so the set $S = \{a_n \mid n \ge 1\}$ has an upper bound. By the Completeness Axiom, $S$ has a least upper bound $L$. Let $\varepsilon > 0$. Then $L - \varepsilon$ is *not* an upper bound for $S$, because $L$ is the least one. So some term pokes above it:

$$a_N > L - \varepsilon \qquad\text{for some integer } N$$

The sequence is increasing, so $a_n \ge a_N$ for every $n > N$. Hence, for $n > N$,

$$a_n > L - \varepsilon$$

and, since $L$ is an upper bound ($a_n \le L$),

$$0 \le L - a_n < \varepsilon$$

Therefore

$$|L - a_n| < \varepsilon \qquad\text{whenever } n > N$$

which is Definition 2 for $\lim_{n\to\infty} a_n = L$. For a decreasing sequence the same argument works with the greatest lower bound. $\blacksquare$

The proof actually shows something sharper, which is the form you will use most:

- an **increasing** sequence that is **bounded above** converges (to its least upper bound);
- a **decreasing** sequence that is **bounded below** converges (to its greatest lower bound).

This drives the series tests ahead. A series of positive terms has increasing partial sums, so it converges exactly when those partial sums are bounded above. The Integral Test and the Comparison Tests (Sections 11.3–11.4) both come from this.

---

## A recursive sequence

### Example 13 — a₁ = 2, aₙ₊₁ = ½(aₙ + 6)

Investigate the sequence $\{a_n\}$ defined by the recurrence relation

$$a_1 = 2 \qquad a_{n+1} = \tfrac12(a_n + 6) \quad\text{for } n = 1, 2, 3, \ldots$$

*Solution.* **Step 1: compute.** Work out the first several terms.

$$a_1 = 2 \qquad a_2 = \tfrac12(2 + 6) = 4 \qquad a_3 = \tfrac12(4 + 6) = 5$$
$$a_4 = \tfrac12(5 + 6) = 5.5 \qquad a_5 = 5.75 \qquad a_6 = 5.875$$
$$a_7 = 5.9375 \qquad a_8 = 5.96875 \qquad a_9 = 5.984375$$

The terms seem to increase toward 6. Each one closes half the remaining gap to 6.

> **Figure (Example 13) — The first ten terms of aₙ₊₁ = ½(aₙ + 6).** Points rising from $(1, 2)$ to $(2, 4)$ and $(3, 5)$, then levelling off just under the dashed line at height 6. (This plot is not in the book; it pictures the computed terms.)

```plot
{ "title": "Example 13 — aₙ₊₁ = ½(aₙ + 6), a₁ = 2", "width": 460, "height": 260,
  "xRange": [0, 10.5], "yRange": [0, 7], "xStep": 1, "yStep": 1, "xLabel": "n", "yLabel": "aₙ",
  "lines": [{"type": "horizontal", "y": 6, "color": "#888", "dash": "4 4"}],
  "curves": [{"data": [[1,2],[2,4],[3,5],[4,5.5],[5,5.75],[6,5.875],[7,5.9375],[8,5.9688],[9,5.9844],[10,5.9922]], "mode": "scatter"}],
  "annotations": [{"x": 0.5, "y": 6.3, "text": "6"}] }
```

**Step 2: increasing, by induction.** (Mathematical induction is reviewed on page 77; it is the natural tool for recursive sequences.) We show $a_{n+1} > a_n$ for all $n \ge 1$.

*Base case.* $a_2 = 4 > 2 = a_1$.

*Inductive step.* Suppose $a_{k+1} > a_k$. Then

$$a_{k+1} + 6 > a_k + 6$$

$$\tfrac12(a_{k+1} + 6) > \tfrac12(a_k + 6)$$

$$a_{k+2} > a_{k+1}$$

So the inequality holds for $n = k + 1$, and by induction it holds for all $n$. The step works because the map $x \mapsto \tfrac12(x + 6)$ is increasing: it keeps inequalities in the same order.

**Step 3: bounded, by induction.** Since the sequence increases, it is already bounded below by $a_1 = 2$. We show $a_n < 6$ for all $n$.

*Base case.* $a_1 = 2 < 6$.

*Inductive step.* Suppose $a_k < 6$. Then

$$a_k + 6 < 12$$

$$\tfrac12(a_k + 6) < \tfrac12(12) = 6$$

$$a_{k+1} < 6$$

So $a_n < 6$ for all $n$.

**Step 4: the limit exists.** $\{a_n\}$ is increasing and bounded, so by Theorem 12 it has a limit $L$. The theorem says nothing about the *value* of $L$.

**Step 5: find L from the recursion.** Take limits on both sides of the recurrence, using the Limit Laws:

$$\lim_{n\to\infty} a_{n+1} = \lim_{n\to\infty} \tfrac12(a_n + 6) = \tfrac12\left(\lim_{n\to\infty} a_n + 6\right) = \tfrac12(L + 6)$$

If $a_n \to L$, then $a_{n+1} \to L$ as well: as $n \to \infty$, so does $n + 1$, and $\{a_{n+1}\}$ is the same list with the first term dropped. (Exercise 58 asks for a proof.) So

$$L = \tfrac12(L + 6)$$

which solves to $2L = L + 6$, that is, $L = 6$, as predicted.

**The order matters.** Step 5 is valid *only after* Step 4. If you skip the existence proof, the trick can "prove" false limits. For instance, $a_{n+1} = 2a_n$ with $a_1 = 1$ gives $L = 2L$, so "$L = 0$", but the sequence is $1, 2, 4, 8, \ldots \to \infty$. The equation only tells you what the limit *must be if it exists*.

The pattern of Example 13 (compute, prove monotonic, prove bounded, apply Theorem 12, solve $L = f(L)$) is the template for Exercises 54, 58(b), 67–72 and 80. In applied work, the same fixed-point idea gives the steady state of a population model (Exercise 81) or the long-run balance of a loan schedule.

---

*End of Unit 2 of Section 11.1. Unit 3 lists Exercises 1–81.*
