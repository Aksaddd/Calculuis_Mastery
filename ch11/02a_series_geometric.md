# Section 11.2 — Series: Partial Sums and Geometric Series

*Covers pp. 687–690 of the book (PDF pp. 715–718). What it means to add infinitely many numbers, the definition of convergence through partial sums, and the geometric series, the single most-used series in the subject. Examples 1–5.*

---

## From a sequence to a series

Section 11.1 was about sequences: an ordered list $a_1, a_2, a_3, \dots$ of numbers. Section 11.2 asks a different question about the same list: what happens if you try to **add** all of its terms? The expression

$$a_1 + a_2 + a_3 + \cdots + a_n + \cdots \tag{1}$$

is called an **infinite series**, or just a **series**, and is written compactly as

$$\sum_{n=1}^{\infty} a_n \qquad\text{or}\qquad \sum a_n$$

Here $a_n$ is the $n$th **term** of the series and $n$ is the index of summation, which runs through $1, 2, 3, \dots$ with no last value.

The real question is whether "the sum of infinitely many numbers" can mean anything at all. You cannot carry out infinitely many additions, so any meaning must come from a limit. Two quick experiments show that the answer depends on the series.

**A series with no finite sum.** Try

$$1 + 2 + 3 + 4 + 5 + \cdots + n + \cdots$$

The running totals are $1, 3, 6, 10, 15, 21, \dots$, and after $n$ terms you have $n(n+1)/2$ (the triangular numbers). These grow without bound, so there is no sensible number to call the sum.

**A series that settles down.** Now try

$$\frac12 + \frac14 + \frac18 + \frac1{16} + \frac1{32} + \frac1{64} + \cdots + \frac1{2^n} + \cdots$$

The running totals are $\tfrac12, \tfrac34, \tfrac78, \tfrac{15}{16}, \tfrac{31}{32}, \tfrac{63}{64}, \dots$, and after $n$ terms the total is exactly $1 - 1/2^n$. Each new term covers half of the gap that remains to 1, so the gap after $n$ terms is $1/2^n$.

**Table — Sums of the first $n$ terms of $\sum 1/2^n$**

| $n$ | Sum of first $n$ terms |
|---:|---:|
| 1 | 0.50000000 |
| 2 | 0.75000000 |
| 3 | 0.87500000 |
| 4 | 0.93750000 |
| 5 | 0.96875000 |
| 6 | 0.98437500 |
| 7 | 0.99218750 |
| 10 | 0.99902344 |
| 15 | 0.99996948 |
| 20 | 0.99999905 |
| 25 | 0.99999997 |

The totals get as close to 1 as you like once you take enough terms (Stewart points back to Figure 11 of *A Preview of Calculus*, p. 7, where the same halving is drawn as a square cut into smaller and smaller pieces). So it is reasonable to declare

$$\sum_{n=1}^{\infty} \frac1{2^n} = \frac12 + \frac14 + \frac18 + \frac1{16} + \cdots + \frac1{2^n} + \cdots = 1$$

The idea is the whole section in miniature: **do not try to add infinitely many terms; add finitely many and watch what the totals do.**

---

## Partial sums and the definition of convergence

For a general series (1), form the running totals

$$s_1 = a_1, \quad s_2 = a_1 + a_2, \quad s_3 = a_1 + a_2 + a_3, \quad s_4 = a_1 + a_2 + a_3 + a_4,$$

and in general

$$s_n = a_1 + a_2 + a_3 + \cdots + a_n = \sum_{i=1}^{n} a_i$$

These **partial sums** form a brand-new sequence $\{s_n\}$. Everything we learned about limits of sequences in 11.1 now applies to $\{s_n\}$.

> **Definition (2).** Given a series $\sum_{n=1}^{\infty} a_n = a_1 + a_2 + a_3 + \cdots$, let $s_n$ denote its $n$th partial sum:
> $$s_n = \sum_{i=1}^{n} a_i = a_1 + a_2 + \cdots + a_n$$
> If the sequence $\{s_n\}$ is convergent and $\lim_{n \to \infty} s_n = s$ exists as a real number, then the series $\sum a_n$ is called **convergent** and we write
> $$a_1 + a_2 + \cdots + a_n + \cdots = s \qquad\text{or}\qquad \sum_{n=1}^{\infty} a_n = s$$
> The number $s$ is called the **sum** of the series. Otherwise, the series is called **divergent**.

What the variables mean: $a_n$ is the $n$th term; $s_n$ is the sum of the first $n$ terms; $i$ is a dummy index inside the finite sum; $s$ is the limit of the partial sums (when it exists).

So **the sum of a series is the limit of its sequence of partial sums**:

$$\sum_{n=1}^{\infty} a_n = \lim_{n \to \infty} \sum_{i=1}^{n} a_i$$

Writing $\sum a_n = s$ is a promise that adding enough terms gets you within any tolerance of $s$; it is never a claim that infinitely many additions were literally performed.

**Compare with improper integrals.** The margin note draws the parallel you should keep in mind for all of Chapter 11:

$$\int_1^{\infty} f(x)\,dx = \lim_{t \to \infty} \int_1^{t} f(x)\,dx$$

For an integral you integrate from 1 to $t$ and then let $t \to \infty$; for a series you sum from 1 to $n$ and then let $n \to \infty$. Section 11.3 turns this analogy into an actual test (the Integral Test).

**Two sequences, never confuse them.** Every series carries two sequences: the terms $\{a_n\}$ and the partial sums $\{s_n\}$. "The series converges" is a statement about $\{s_n\}$. A very common exam mistake is to show $a_n \to 0$ and conclude the series converges; you will see in the next unit (Example 7, the harmonic series) why that is false.

---

## The geometric series

### Example 1 — The geometric series

An important example of an infinite series is the **geometric series**

$$a + ar + ar^2 + ar^3 + \cdots + ar^{n-1} + \cdots = \sum_{n=1}^{\infty} ar^{n-1}, \qquad a \neq 0$$

Each term is the previous one multiplied by the same **common ratio** $r$; $a$ is the first term. (The series $\tfrac12 + \tfrac14 + \cdots$ above is the case $a = \tfrac12$, $r = \tfrac12$.) Determine when it converges and find its sum.

*Solution.*

**Case $r = 1$.** Every term equals $a$, so $s_n = a + a + \cdots + a = na$. Since $a \neq 0$, $na \to \pm\infty$, the limit of $s_n$ does not exist, and the series diverges.

**Case $r \neq 1$.** Write the partial sum and $r$ times it, lined up so that equal terms sit above each other:

$$\begin{aligned} s_n &= a + ar + ar^2 + \cdots + ar^{n-1} \\ r s_n &= \phantom{a + {}} ar + ar^2 + \cdots + ar^{n-1} + ar^n \end{aligned}$$

Subtract: everything in the middle cancels, leaving only the first term of the top line and the last term of the bottom line.

$$s_n - r s_n = a - ar^n$$

Factor $s_n(1 - r)$ on the left and divide by $1 - r$ (allowed because $r \neq 1$):

$$s_n = \frac{a(1 - r^n)}{1 - r} \tag{3}$$

This closed form for the partial sums is worth memorizing in its own right: it is the formula behind annuities, loan payments and present values in finance.

Now let $n \to \infty$. The only part that depends on $n$ is $r^n$, and from (11.1.9) we know $r^n \to 0$ when $-1 < r < 1$. So

$$\lim_{n \to \infty} s_n = \lim_{n \to \infty} \frac{a(1 - r^n)}{1 - r} = \frac{a}{1 - r} - \frac{a}{1 - r}\lim_{n \to \infty} r^n = \frac{a}{1 - r}$$

Thus when $|r| < 1$ the geometric series converges and its sum is $a/(1 - r)$.

If $r \le -1$ or $r > 1$, the sequence $\{r^n\}$ diverges by (11.1.9), so by Equation 3 the partial sums $s_n$ have no limit and the series diverges. (For $r = -1$ the partial sums flip between $a$ and $0$ forever; for $|r| > 1$ they blow up.)

**A picture of the formula.** The margin figure gives a purely geometric proof of $s = a/(1 - r)$ when $0 < r < 1$. Stand a square of side $a$ in the corner; on top of it stack vertical pieces of lengths $ar, ar^2, ar^3, \dots$, so the total height of the stack is $s$. Draw the line from the bottom-left corner to the top of the stack. At the top of the square that line splits the side into $a - ar$ and $ar$, and the piece $ar$ is exactly what gets stacked next. The big triangle (legs $a$ and $s$) is similar to the small triangle on top of the square (legs $a - ar$ and $a$), so

$$\frac{s}{a} = \frac{a}{a - ar} \qquad\text{so}\qquad s = \frac{a}{1 - r}$$

Here $s$ is the sum of the series, $a$ the first term and $r$ the ratio.

> **Figure 1 — A geometric demonstration of the geometric-series sum.** A square of side $a$ sits on the base. Above its right side, segments of length $ar, ar^2, ar^3, \dots$ are stacked vertically, reaching total height $s$. A slanted line from the bottom-left corner of the square to the top of the stack cuts the top edge of the square into pieces $a - ar$ (left) and $ar$ (right); short horizontal segments of length $ar, ar^2, \dots$ run from the slanted line to the vertical stack at each level. Drawn here with $a = 1$, $r = \tfrac12$, so $s = 2$.

```plot
{ "title": "Figure 1 — a = 1, r = 1/2, total height s = a/(1 − r) = 2", "width": 380, "height": 460,
  "xRange": [-0.3, 1.5], "yRange": [-0.1, 2.15], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0,0],[1,0],[1,1],[0,1]], "opacity": 0.12}],
  "curves": [
    {"data": [[0,0],[1,0],[1,1],[0,1],[0,0]], "mode": "line", "color": "#1f6fb2"},
    {"data": [[0,0],[1,2]], "mode": "line", "color": "#24603a"},
    {"data": [[1,0],[1,2]], "mode": "line", "color": "#333"},
    {"data": [[0.5,1],[1,1]], "mode": "line", "color": "#333"},
    {"data": [[0.75,1.5],[1,1.5]], "mode": "line", "color": "#333"},
    {"data": [[0.875,1.75],[1,1.75]], "mode": "line", "color": "#333"},
    {"data": [[0.9375,1.875],[1,1.875]], "mode": "line", "color": "#333"}
  ],
  "annotations": [
    {"x": 0.5, "y": -0.07, "text": "a"},
    {"x": -0.12, "y": 0.5, "text": "a"},
    {"x": 0.25, "y": 1.07, "text": "a − ar"},
    {"x": 0.75, "y": 0.93, "text": "ar"},
    {"x": 1.12, "y": 1.25, "text": "ar"},
    {"x": 1.13, "y": 1.62, "text": "ar²"},
    {"x": 1.13, "y": 1.81, "text": "ar³"},
    {"x": 1.35, "y": 1.0, "text": "s"}
  ] }
```

Stewart collects the result in a box.

> **The geometric series (4).** The geometric series
> $$\sum_{n=1}^{\infty} ar^{n-1} = a + ar + ar^2 + \cdots$$
> is convergent if $|r| < 1$ and its sum is
> $$\sum_{n=1}^{\infty} ar^{n-1} = \frac{a}{1 - r} \qquad |r| < 1$$
> If $|r| \ge 1$, the geometric series is divergent.

Variables: $a$ is the first term (the term with exponent 0 on $r$), $r$ is the common ratio (each term divided by the one before it).

**In words:** the sum of a convergent geometric series is

$$\frac{\text{first term}}{1 - \text{common ratio}}$$

That verbal form is the safest way to use the formula, because the index does not always start at 1 and the exponent is not always $n - 1$. Whatever the notation, find the actual first term and the actual ratio.

### Example 2 — Summing a geometric series

Find the sum of the geometric series

$$5 - \frac{10}{3} + \frac{20}{9} - \frac{40}{27} + \cdots$$

*Solution.* The first term is $a = 5$. Dividing any term by the one before it gives the ratio: $(-10/3)/5 = -\tfrac23$, and the same for the next pairs, so $r = -\tfrac23$. Since $|r| = \tfrac23 < 1$, the series converges by (4), and

$$5 - \frac{10}{3} + \frac{20}{9} - \frac{40}{27} + \cdots = \frac{5}{1 - \left(-\tfrac23\right)} = \frac{5}{\tfrac53} = 3$$

**What "the sum is 3" really means.** You cannot add the terms one by one forever. By Definition 2, the sum is the limit of the partial sums: by adding enough terms you get as close to 3 as you wish. Because the ratio is negative, the partial sums **overshoot and undershoot** in turn, closing in on 3 from both sides. The table lists the first ten; Figure 2 plots twenty.

**Table — Partial sums of the series in Example 2**

| $n$ | $s_n$ |
|---:|---:|
| 1 | 5.000000 |
| 2 | 1.666667 |
| 3 | 3.888889 |
| 4 | 2.407407 |
| 5 | 3.395062 |
| 6 | 2.736626 |
| 7 | 3.175583 |
| 8 | 2.882945 |
| 9 | 3.078037 |
| 10 | 2.947975 |

> **Figure 2 — The partial sums of Example 2 approaching 3.** Points $(n, s_n)$ for $n = 1, \dots, 20$, with $n$ on the horizontal axis (marked at 20) and $s_n$ on the vertical axis (marked at 3). The dots alternate above and below the level 3 and close in on it; the dashed line shows the sum.

```plot
{ "title": "Figure 2 — partial sums of 5 − 10/3 + 20/9 − ⋯", "width": 460, "height": 300,
  "xRange": [0, 21], "yRange": [0, 5.5], "xStep": 5, "yStep": 1, "xLabel": "n", "yLabel": "sₙ",
  "lines": [{"type": "horizontal", "y": 3, "color": "#888", "dash": "4 4"}],
  "curves": [{"data": [[1,5],[2,1.6667],[3,3.8889],[4,2.4074],[5,3.3951],[6,2.7366],[7,3.1756],[8,2.8829],[9,3.078],[10,2.948],[11,3.0347],[12,2.9769],[13,3.0154],[14,2.9897],[15,3.0069],[16,2.9954],[17,3.003],[18,2.998],[19,3.0014],[20,2.9991]], "mode": "scatter", "color": "#24603a"}],
  "annotations": [{"x": 19, "y": 3.4, "text": "s = 3"}] }
```

### Example 3 — Recognizing a geometric series in disguise

Is the series $\displaystyle\sum_{n=1}^{\infty} 2^{2n} 3^{1-n}$ convergent or divergent?

*Solution.* Rewrite the $n$th term in the standard shape $ar^{n-1}$ by pulling the exponents apart:

$$\sum_{n=1}^{\infty} 2^{2n} 3^{1-n} = \sum_{n=1}^{\infty} (2^2)^n 3^{-(n-1)} = \sum_{n=1}^{\infty} \frac{4^n}{3^{n-1}} = \sum_{n=1}^{\infty} 4\left(\frac43\right)^{n-1}$$

(In the last step $4^n = 4 \cdot 4^{n-1}$.) This is geometric with $a = 4$ and $r = \tfrac43$. Since $|r| > 1$, the series diverges by (4).

**A faster route** (Stewart's margin tip): write out a few terms, $4 + \tfrac{16}{3} + \tfrac{64}{9} + \cdots$. The first term is 4 and each term is $\tfrac43$ times the previous one. Reading $a$ and $r$ off the actual terms avoids exponent-shuffling mistakes.

### Example 4 — A repeating decimal as a fraction

Write the number $2.3\overline{17} = 2.3171717\ldots$ as a ratio of integers.

*Solution.* Split off the non-repeating part and write the repeating blocks as a series:

$$2.3171717\ldots = 2.3 + \frac{17}{10^3} + \frac{17}{10^5} + \frac{17}{10^7} + \cdots$$

After the first term this is a geometric series with $a = 17/10^3$ (the first block, sitting in the 3rd and 4th decimal places) and $r = 1/10^2$ (each block sits two places further right). Therefore

$$2.3\overline{17} = 2.3 + \frac{\dfrac{17}{10^3}}{1 - \dfrac{1}{10^2}} = 2.3 + \frac{\dfrac{17}{1000}}{\dfrac{99}{100}} = \frac{23}{10} + \frac{17}{990} = \frac{1147}{495}$$

Check: $1147/495 = 2.31717\ldots$. Every repeating decimal is a geometric series, which is exactly why every repeating decimal is rational. (This also settles the old puzzle: $0.999\ldots = \tfrac{9/10}{1 - 1/10} = 1$.)

### Example 5 — The series $\sum x^n$

Find the sum of the series $\displaystyle\sum_{n=0}^{\infty} x^n$, where $|x| < 1$.

*Solution.* Watch the starting index: it is $n = 0$, so the first term is $x^0 = 1$. (For series we adopt the convention $x^0 = 1$ even when $x = 0$.) Thus

$$\sum_{n=0}^{\infty} x^n = 1 + x + x^2 + x^3 + x^4 + \cdots$$

This is geometric with $a = 1$ and $r = x$. Since $|r| = |x| < 1$, it converges, and (4) gives

$$\sum_{n=0}^{\infty} x^n = \frac{1}{1 - x}, \qquad |x| < 1 \tag{5}$$

Equation 5 is far more important than it looks. Read right to left, it says the function $1/(1 - x)$ **equals** an infinite polynomial on the interval $(-1, 1)$. Section 11.9 builds whole families of power series out of this single formula by substituting, differentiating and integrating; in probability, the same identity sums geometric distributions; in finance, it is the perpetuity formula (a payment of 1 every period, discounted by factor $x$ per period, is worth $1/(1-x)$).

*TEC Module 11.2 (the book's online Tools for Enriching Calculus) explores a geometric series that depends on an angle $\theta$ in a triangle and lets you see how the speed of convergence changes as $\theta$ varies. Exercise 64 is a static version of the same idea.*

---

*End of Unit 1 of Section 11.2. Unit 2 covers telescoping sums (Example 6), the divergence of the harmonic series (Example 7), Theorem 6 and the Test for Divergence, and the algebra of convergent series (Theorem 8, Notes 1–4).*
