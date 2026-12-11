# Section 11.1 — Sequences: Notation and Limits

*Covers pp. 674–680 of the book (PDF pp. 702–708): the Chapter 11 opener, then Section 11.1 from the idea of a sequence through limits, the Limit Laws, the Squeeze Theorem and Theorems 3, 6 and 7. Examples 1–8.*

---

## Chapter 11 — Infinite Sequences and Series

The chapter begins with a picture of $y = \sin x$ and a few of its Taylor polynomials $T_1, T_3, T_5, T_7$. Each one is a partial sum of the same infinite series. As you add more terms, the approximation hugs the sine curve over a wider interval. The point of Chapter 11 is to make that picture precise: what it means to add infinitely many numbers, and when the sum gives you back the function exactly.

> **Figure (chapter opener) — Taylor polynomials of sin x.** The graph of $y = \sin x$ over roughly $-2\pi \le x \le 2\pi$, with the polynomials $T_1(x) = x$, $T_3(x) = x - x^3/3!$, $T_5$ and $T_7$ drawn on top of it. Each polynomial follows the sine curve near the origin and then turns away. A polynomial of higher degree stays close over a wider stretch before it leaves.

```plot
{ "title": "Chapter 11 opener — sin x and its Taylor polynomials", "width": 520, "height": 320,
  "xRange": [-6.5, 6.5], "yRange": [-2.5, 2.5], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "sin(x)", "color": "#000", "width": 2.5, "label": "y = sin x"},
    {"fn": "x", "color": "#b04a2f", "label": "T₁"},
    {"fn": "x - x^3/6", "color": "#1f6fb2", "label": "T₃"},
    {"fn": "x - x^3/6 + x^5/120", "color": "#2e8b57", "label": "T₅"},
    {"fn": "x - x^3/6 + x^5/120 - x^7/5040", "color": "#8a4fb2", "label": "T₇"}
  ],
  "annotations": [
    {"x": 1.9, "y": 2.2, "text": "T₁", "color": "#b04a2f"},
    {"x": 3.1, "y": -2.2, "text": "T₃", "color": "#1f6fb2"},
    {"x": 4.4, "y": 2.2, "text": "T₅", "color": "#2e8b57"},
    {"x": 5.6, "y": -2.2, "text": "T₇", "color": "#8a4fb2"}
  ] }
```

Stewart's opening remarks set out why the chapter matters.

- **Zeno and decimals.** Infinite sums first appeared in the Preview of Calculus. Zeno's paradoxes and an expansion such as $0.333\ldots = \tfrac{3}{10} + \tfrac{3}{100} + \cdots$ are both infinite series.
- **Newton's idea.** Write a function as an infinite series, then integrate the series term by term. In Section 11.10 this lets you integrate $e^{-x^2}$, which has no elementary antiderivative. That integral is the heart of the normal distribution in probability, so this is not a curiosity.
- **Functions defined by series.** Many functions of physics and chemistry, Bessel functions for example, are *defined* as sums of series.
- **Approximation.** In Section 11.11 physicists replace a function by the first few terms of its series. Optics, special relativity and electromagnetism all use this move. You already know a small case of it: $\sin x \approx x$ for small $x$.

Everything rests on one idea, the **limit of a sequence**. A series converges exactly when its sequence of partial sums converges. That is why the chapter starts here.

---

## 11.1 Sequences

A **sequence** is an ordered list of numbers that never ends:

$$a_1,\ a_2,\ a_3,\ a_4,\ \ldots,\ a_n,\ \ldots$$

Here $a_1$ is the first term, $a_2$ the second, and $a_n$ the **$n$th term**. Every term $a_n$ has a successor $a_{n+1}$, because we only study infinite sequences.

The cleanest way to think of a sequence is as a **function whose domain is the positive integers**. The input is the position $n$ and the output is the number $a_n$. We write $a_n$ rather than $f(n)$, but nothing else changes. This view pays off at once, because it lets you borrow everything you know about $\lim_{x\to\infty} f(x)$ (Theorem 3 below).

> **Notation.** The sequence $\{a_1, a_2, a_3, \ldots\}$ is also written
> $$\{a_n\} \qquad\text{or}\qquad \{a_n\}_{n=1}^{\infty}$$
> where $a_n$ is the $n$th term and the subscript and superscript on the braces give the first and last index ($\infty$ meaning the list never stops).

### Example 1 — Three ways to describe a sequence

Some sequences are given by a formula for the $n$th term. Each sequence below is written three ways: in brace notation, by its defining formula, and by listing terms. The index does not have to start at 1.

| | Brace notation | Defining formula | Terms |
|---|---|---|---|
| (a) | $\left\{\dfrac{n}{n+1}\right\}_{n=1}^{\infty}$ | $a_n = \dfrac{n}{n+1}$ | $\left\{\dfrac12, \dfrac23, \dfrac34, \dfrac45, \ldots, \dfrac{n}{n+1}, \ldots\right\}$ |
| (b) | $\left\{\dfrac{(-1)^n (n+1)}{3^n}\right\}$ | $a_n = \dfrac{(-1)^n (n+1)}{3^n}$ | $\left\{-\dfrac23, \dfrac39, -\dfrac{4}{27}, \dfrac{5}{81}, \ldots\right\}$ |
| (c) | $\{\sqrt{n-3}\}_{n=3}^{\infty}$ | $a_n = \sqrt{n-3},\ n \ge 3$ | $\{0, 1, \sqrt2, \sqrt3, \ldots, \sqrt{n-3}, \ldots\}$ |
| (d) | $\left\{\cos\dfrac{n\pi}{6}\right\}_{n=0}^{\infty}$ | $a_n = \cos\dfrac{n\pi}{6},\ n \ge 0$ | $\left\{1, \dfrac{\sqrt3}{2}, \dfrac12, 0, \ldots\right\}$ |

*Checking the terms.* In (b), $n = 1$ gives $(-1)(2)/3 = -2/3$, and $n = 2$ gives $(+1)(3)/9 = 3/9$. The fraction is left unreduced (it equals $\tfrac13$) so that the pattern $(n+1)/3^n$ stays visible. In (c) the index starts at 3 because $\sqrt{n-3}$ is undefined for $n < 3$. In (d) the angle steps by $30^\circ$: $\cos 0 = 1$, $\cos 30^\circ = \sqrt3/2$, $\cos 60^\circ = 1/2$, $\cos 90^\circ = 0$.

The factor $(-1)^n$ in (b) is the standard device for **alternating signs**. It is $-1$ when $n$ is odd and $+1$ when $n$ is even. You will meet it constantly in Section 11.5.

### Example 2 — Finding the general term

Find a formula for $a_n$ for the sequence

$$\left\{\frac{3}{5},\ -\frac{4}{25},\ \frac{5}{125},\ -\frac{6}{625},\ \frac{7}{3125},\ \ldots\right\}$$

assuming the pattern of the first few terms continues.

*Solution.* Write the terms out by position:

$$a_1 = \frac35 \qquad a_2 = -\frac{4}{25} \qquad a_3 = \frac{5}{125} \qquad a_4 = -\frac{6}{625} \qquad a_5 = \frac{7}{3125}$$

Look at the three parts of each term one at a time.

- **Numerators:** $3, 4, 5, 6, 7$. They start at 3 and go up by 1, so the $n$th numerator is $n + 2$.
- **Denominators:** $5, 25, 125, \ldots$ are $5^1, 5^2, 5^3, \ldots$, so the $n$th denominator is $5^n$.
- **Signs:** $+, -, +, -, \ldots$. In Example 1(b), $(-1)^n$ made the *first* term negative. Here the first term is positive, so shift the exponent by one: use $(-1)^{n-1}$ (or equally $(-1)^{n+1}$).

Therefore

$$a_n = (-1)^{n-1}\,\frac{n+2}{5^n}$$

Check it at $n = 1$: $(-1)^0 \cdot 3/5 = 3/5$. Correct. Always test your formula on the first two terms. That is where off-by-one errors in the sign or the index show up.

### Example 3 — Sequences without a simple formula

Not every sequence has a closed formula.

(a) $\{p_n\}$, where $p_n$ is the world's population on January 1 of year $n$. It is a perfectly good sequence, but you can only read it from data.

(b) $a_n$ is the digit in the $n$th decimal place of $e = 2.71828182845\ldots$ The sequence is well defined, and it begins

$$7,\ 1,\ 8,\ 2,\ 8,\ 1,\ 8,\ 2,\ 8,\ 4,\ 5,\ \ldots$$

(c) The **Fibonacci sequence** $\{f_n\}$ is defined **recursively**:

$$f_1 = 1 \qquad f_2 = 1 \qquad f_n = f_{n-1} + f_{n-2}, \quad n \ge 3$$

Each term after the second is the sum of the two terms before it:

$$1,\ 1,\ 2,\ 3,\ 5,\ 8,\ 13,\ 21,\ \ldots$$

Fibonacci, a 13th-century Italian mathematician, found it while solving a puzzle about breeding rabbits (Exercise 71).

A **recursive** (or recurrence) definition tells you how to get the next term from earlier ones, not how to jump straight to $a_n$. Many models in finance and population dynamics are of this kind: next year's balance or population is a function of this year's. Example 13 shows how to find the limit of such a sequence without a formula for $a_n$.

---

## Picturing a sequence

There are two ways to draw $a_n = n/(n+1)$:

1. Mark its terms on a **number line** (Figure 1).
2. Plot its **graph** (Figure 2). Because the domain is the positive integers, the graph is a set of *isolated points*
$$(1, a_1),\quad (2, a_2),\quad (3, a_3),\quad \ldots,\quad (n, a_n),\quad \ldots$$
and not a connected curve.

> **Figure 1 — The terms of aₙ = n/(n+1) on a number line.** A horizontal line from 0 to 1 with $a_1 = \tfrac12$, $a_2$, $a_3$, $a_4, \ldots$ marked. The dots move right and bunch up just to the left of 1 without ever reaching it.

```plot
{ "title": "Figure 1 — aₙ = n/(n+1) on a number line", "width": 520, "height": 140,
  "xRange": [0, 1.05], "yRange": [-0.5, 0.5], "xStep": 0.1, "yStep": 1,
  "lines": [{"type": "horizontal", "y": 0, "color": "#000"}],
  "curves": [{"data": [[0.5,0],[0.6667,0],[0.75,0],[0.8,0],[0.8333,0],[0.8571,0],[0.875,0],[0.8889,0]], "mode": "scatter"}],
  "annotations": [
    {"x": 0.5, "y": 0.25, "text": "a₁"}, {"x": 0.667, "y": 0.25, "text": "a₂"},
    {"x": 0.75, "y": 0.25, "text": "a₃"}, {"x": 0.8, "y": -0.3, "text": "a₄"}, {"x": 1.0, "y": 0.25, "text": "1"}
  ],
  "points": [{"x": 1, "y": 0, "style": "open"}] }
```

> **Figure 2 — The graph of aₙ = n/(n+1).** The points $(n, a_n)$ for $n = 1, \ldots, 10$, starting at $(1, \tfrac12)$ and rising toward the horizontal line $a_n = 1$. The seventh point is labelled $a_7 = \tfrac78$.

```plot
{ "title": "Figure 2 — graph of aₙ = n/(n+1)", "width": 480, "height": 300,
  "xRange": [0, 10.5], "yRange": [0, 1.15], "xStep": 1, "yStep": 0.25, "xLabel": "n", "yLabel": "aₙ",
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}],
  "curves": [{"data": [[1,0.5],[2,0.6667],[3,0.75],[4,0.8],[5,0.8333],[6,0.8571],[7,0.875],[8,0.8889],[9,0.9],[10,0.9091]], "mode": "scatter"}],
  "points": [{"x": 7, "y": 0.875, "style": "filled", "label": "a₇ = 7/8"}] }
```

Both pictures suggest that $a_n$ approaches 1. To see why, look at the gap:

$$1 - \frac{n}{n+1} = \frac{(n+1) - n}{n+1} = \frac{1}{n+1}$$

You can make $\dfrac{1}{n+1}$ as small as you like by taking $n$ large enough. We record this as

$$\lim_{n\to\infty} \frac{n}{n+1} = 1$$

In general, $\lim_{n\to\infty} a_n = L$ means the terms $a_n$ approach $L$ as $n$ grows. The definition is almost the same as the one for $\lim_{x\to\infty} f(x)$ in Section 2.6.

---

## The limit of a sequence

> **Definition 1.** A sequence $\{a_n\}$ has the **limit** $L$, written
> $$\lim_{n\to\infty} a_n = L \qquad\text{or}\qquad a_n \to L \text{ as } n \to \infty,$$
> if you can make the terms $a_n$ as close to $L$ as you like by taking $n$ large enough. Here $a_n$ is the $n$th term and $L$ is a real number.
> If $\lim_{n\to\infty} a_n$ exists, the sequence **converges** (is **convergent**). Otherwise it **diverges** (is **divergent**).

> **Figure 3 — Two sequences with limit L.** Two graphs side by side, each showing a horizontal level $L$. On the left the points rise toward $L$ from below. On the right they jump above and below $L$ by smaller and smaller amounts. In both, the points end up close to $L$.

```plot
{ "title": "Figure 3 (left) — approaching L from one side", "width": 400, "height": 240,
  "xRange": [0, 15], "yRange": [0, 1.5], "xStep": 2, "yStep": 0.5, "xLabel": "n", "yLabel": "aₙ",
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 14.2, "y": 1.08, "text": "L"}],
  "curves": [{"data": [[1,0.1],[2,0.55],[3,0.7],[4,0.775],[5,0.82],[6,0.85],[7,0.8714],[8,0.8875],[9,0.9],[10,0.91],[11,0.9182],[12,0.925],[13,0.9308],[14,0.9357]], "mode": "scatter"}] }
```

```plot
{ "title": "Figure 3 (right) — oscillating about L", "width": 400, "height": 240,
  "xRange": [0, 15], "yRange": [0, 1.5], "xStep": 2, "yStep": 0.5, "xLabel": "n", "yLabel": "aₙ",
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 14.2, "y": 0.9, "text": "L"}],
  "curves": [{"data": [[1,0.2],[2,1.4],[3,0.7333],[4,1.2],[5,0.84],[6,1.1333],[7,0.8857],[8,1.1],[9,0.9111],[10,1.08],[11,0.9273],[12,1.0667],[13,0.9385],[14,1.0571]], "mode": "scatter"}] }
```

Definition 1 says "as close as you like" without saying how close. The precise version makes this exact.

> **Definition 2.** A sequence $\{a_n\}$ has the limit $L$, written $\lim_{n\to\infty} a_n = L$ or $a_n \to L$ as $n\to\infty$, if for every $\varepsilon > 0$ there is a corresponding integer $N$ such that
> $$\text{if } n > N \quad\text{then}\quad |a_n - L| < \varepsilon$$
> Here $\varepsilon$ is the allowed error (any positive number, however small), $N$ is the cut-off index that works for that $\varepsilon$, and $|a_n - L|$ is the distance from the $n$th term to $L$.

Compare this with Definition 2.6.7 for $\lim_{x\to\infty} f(x) = L$. The only change is that $n$ runs through integers.

Think of it as a game. Your opponent names a tolerance $\varepsilon$. You must answer with an index $N$ such that *every* term past $N$ lies within $\varepsilon$ of $L$. If you can always answer, whatever $\varepsilon$ is named, the limit is $L$. For $a_n = n/(n+1)$ and $L = 1$, you need $1/(n+1) < \varepsilon$, that is $n > 1/\varepsilon - 1$. So $N = \lceil 1/\varepsilon \rceil$ works.

> **Figure 4 — Definition 2 on a number line.** The terms $a_1, a_2, a_3, \ldots$ are marked on a line, with the interval $(L - \varepsilon, L + \varepsilon)$ around $L$. Some early terms lie outside the interval. From $a_{N+1}$ onward every term lies inside it. However short the interval, some $N$ like this exists.

```plot
{ "title": "Figure 4 — all terms after a_N lie in (L − ε, L + ε)", "width": 520, "height": 150,
  "xRange": [0, 2], "yRange": [-0.6, 0.6], "xStep": 0.25, "yStep": 1,
  "lines": [{"type": "horizontal", "y": 0, "color": "#000"},
            {"type": "vertical", "x": 0.85, "color": "#b04a2f", "dash": "4 4"},
            {"type": "vertical", "x": 1.15, "color": "#b04a2f", "dash": "4 4"}],
  "fills": [{"polygon": [[0.85,-0.15],[1.15,-0.15],[1.15,0.15],[0.85,0.15]], "color": "#b04a2f", "opacity": 0.15}],
  "curves": [{"data": [[0.2,0],[1.4,0],[0.73,0],[1.2,0],[0.84,0],[1.13,0],[0.89,0],[1.1,0],[0.91,0],[1.08,0],[0.93,0],[1.06,0]], "mode": "scatter"}],
  "annotations": [{"x": 0.85, "y": -0.4, "text": "L − ε"}, {"x": 1.0, "y": -0.4, "text": "L"}, {"x": 1.15, "y": -0.4, "text": "L + ε"},
                  {"x": 0.2, "y": 0.3, "text": "a₁"}, {"x": 1.4, "y": 0.3, "text": "a₂"}, {"x": 0.73, "y": 0.3, "text": "a₃"}] }
```

> **Figure 5 — Definition 2 on a graph.** The graph of $\{a_n\}$ with the horizontal lines $y = L + \varepsilon$ and $y = L - \varepsilon$ drawn. Past the index $N$ every point lies in the band between the lines. The picture has to work for every $\varepsilon$. A narrower band usually needs a larger $N$.

```plot
{ "title": "Figure 5 — past N the points stay in the ε-band", "width": 480, "height": 280,
  "xRange": [0, 15], "yRange": [0.4, 2], "xStep": 1, "yStep": 0.5, "xLabel": "n", "yLabel": "y",
  "fills": [{"polygon": [[0,0.85],[15,0.85],[15,1.15],[0,1.15]], "color": "#b04a2f", "opacity": 0.12}],
  "lines": [{"type": "horizontal", "y": 1.15, "color": "#b04a2f", "dash": "4 4"},
            {"type": "horizontal", "y": 1, "color": "#888"},
            {"type": "horizontal", "y": 0.85, "color": "#b04a2f", "dash": "4 4"},
            {"type": "vertical", "x": 6, "color": "#1f6fb2", "dash": "3 3"}],
  "curves": [{"data": [[1,1.8415],[2,1.4546],[3,1.047],[4,0.8108],[5,0.8082],[6,0.9534],[7,1.0939],[8,1.1237],[9,1.0458],[10,0.9456],[11,0.9091],[12,0.9553],[13,1.0323],[14,1.0708]], "mode": "scatter"}],
  "annotations": [{"x": 13.5, "y": 1.22, "text": "y = L + ε"}, {"x": 13.5, "y": 0.78, "text": "y = L − ε"}, {"x": 0.5, "y": 1.05, "text": "L"}, {"x": 6, "y": 0.5, "text": "N"}] }
```

---

## Borrowing limits from functions

Definition 2 and Definition 2.6.7 differ only in that $n$ must be an integer. So if a function $f(x)$ tends to $L$ as $x \to \infty$ through *all* real numbers, its values at the integers do too.

> **Theorem 3.** If $\lim_{x\to\infty} f(x) = L$ and $f(n) = a_n$ whenever $n$ is an integer, then $\lim_{n\to\infty} a_n = L$.
> Here $f$ is a function of a real variable $x$, $a_n$ is the $n$th term of the sequence, and $L$ is the common limit.

> **Figure 6 — Theorem 3.** The graph of a continuous function $y = f(x)$ that levels off toward the horizontal line $y = L$, with the points $(n, f(n))$ for $n = 1, 2, 3, 4, \ldots$ marked on it. The points are trapped on the curve, so they go where the curve goes.

```plot
{ "title": "Figure 6 — aₙ = f(n) inherits the limit of f(x)", "width": 480, "height": 280,
  "xRange": [0, 10], "yRange": [0, 2.2], "xStep": 1, "yStep": 0.5, "xLabel": "x",
  "curves": [{"fn": "2 - 1.5/x", "domain": [0.75, 10], "color": "#1f6fb2", "label": "y = f(x)"},
             {"data": [[1,0.5],[2,1.25],[3,1.5],[4,1.625],[5,1.7],[6,1.75],[7,1.7857],[8,1.8125],[9,1.8333]], "mode": "scatter", "color": "#b04a2f"}],
  "lines": [{"type": "horizontal", "y": 2, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 0.4, "y": 2.08, "text": "L"}, {"x": 7.5, "y": 1.55, "text": "y = f(x)", "color": "#1f6fb2"}] }
```

**Watch the direction.** Theorem 3 runs one way only. If $f(x)$ has a limit, so does $a_n = f(n)$. But $a_n = \sin(\pi n)$ is $0$ for every integer $n$, so it converges to 0, while $f(x) = \sin(\pi x)$ has no limit as $x\to\infty$. The sequence can converge even when the function does not.

Since $\lim_{x\to\infty} 1/x^r = 0$ for $r > 0$ (Theorem 2.6.5), Theorem 3 gives at once

> **(4)** $$\lim_{n\to\infty} \frac{1}{n^r} = 0 \qquad \text{if } r > 0$$
> where $r$ is any fixed positive exponent.

Sequences can also grow without bound. The precise statement is modelled on Definition 2.6.9.

> **Definition 5.** $\lim_{n\to\infty} a_n = \infty$ means that for every positive number $M$ there is an integer $N$ such that
> $$\text{if } n > N \quad\text{then}\quad a_n > M$$
> Here $M$ is any height you choose, and $N$ is the index past which every term clears that height.

A sequence with $\lim a_n = \infty$ is still **divergent**. Writing "$=\infty$" just says *how* it diverges. We say $\{a_n\}$ **diverges to $\infty$**.

---

## Limit Laws and the Squeeze Theorem

The Limit Laws of Section 2.3 carry over to sequences, with essentially the same proofs.

> **Limit Laws for Sequences.** If $\{a_n\}$ and $\{b_n\}$ are convergent sequences and $c$ is a constant, then
> $$\lim_{n\to\infty}(a_n + b_n) = \lim_{n\to\infty} a_n + \lim_{n\to\infty} b_n$$
> $$\lim_{n\to\infty}(a_n - b_n) = \lim_{n\to\infty} a_n - \lim_{n\to\infty} b_n$$
> $$\lim_{n\to\infty} c\,a_n = c\lim_{n\to\infty} a_n \qquad\qquad \lim_{n\to\infty} c = c$$
> $$\lim_{n\to\infty}(a_n b_n) = \lim_{n\to\infty} a_n \cdot \lim_{n\to\infty} b_n$$
> $$\lim_{n\to\infty} \frac{a_n}{b_n} = \frac{\lim_{n\to\infty} a_n}{\lim_{n\to\infty} b_n} \quad\text{if } \lim_{n\to\infty} b_n \ne 0$$
> $$\lim_{n\to\infty} a_n^{\,p} = \left[\lim_{n\to\infty} a_n\right]^p \quad\text{if } p > 0 \text{ and } a_n > 0$$
> Here $a_n, b_n$ are the $n$th terms of the two sequences, $c$ is a fixed real number and $p$ is a fixed positive exponent.

The key hypothesis is that both sequences **converge**. You cannot split $\lim (n - n)$ into $\lim n - \lim n$, because neither piece exists.

> **Squeeze Theorem for Sequences.** If $a_n \le b_n \le c_n$ for $n \ge n_0$ and $\lim_{n\to\infty} a_n = \lim_{n\to\infty} c_n = L$, then $\lim_{n\to\infty} b_n = L$.
> Here $\{b_n\}$ is the sequence you care about, $\{a_n\}$ and $\{c_n\}$ are a lower and an upper bound with the same limit $L$, and $n_0$ is the index from which the inequalities hold (the first few terms do not matter).

> **Figure 7 — The Squeeze Theorem.** Three sequences plotted together. The points of $\{c_n\}$ come down from above, the points of $\{a_n\}$ come up from below, and the points of $\{b_n\}$ stay between them. All three close in on the same level, so $\{b_n\}$ has nowhere else to go.

```plot
{ "title": "Figure 7 — {bₙ} squeezed between {aₙ} and {cₙ}", "width": 480, "height": 280,
  "xRange": [0, 15], "yRange": [0, 2.2], "xStep": 1, "yStep": 0.5, "xLabel": "n",
  "curves": [
    {"fn": "1 + 1/x", "domain": [1, 14], "color": "#2e8b57", "dash": "3 3"},
    {"fn": "1 - 1/x", "domain": [1, 14], "color": "#b04a2f", "dash": "3 3"},
    {"data": [[1,2],[2,1.5],[3,1.333],[4,1.25],[5,1.2],[6,1.167],[7,1.143],[8,1.125],[9,1.111],[10,1.1],[11,1.091],[12,1.083],[13,1.077],[14,1.071]], "mode": "scatter", "color": "#2e8b57"},
    {"data": [[1,0],[2,0.5],[3,0.667],[4,0.75],[5,0.8],[6,0.833],[7,0.857],[8,0.875],[9,0.889],[10,0.9],[11,0.909],[12,0.917],[13,0.923],[14,0.929]], "mode": "scatter", "color": "#b04a2f"},
    {"data": [[1,1.8415],[2,1.4546],[3,1.047],[4,0.8108],[5,0.8082],[6,0.9534],[7,1.0939],[8,1.1237],[9,1.0458],[10,0.9456],[11,0.9091],[12,0.9553],[13,1.0323],[14,1.0708]], "mode": "scatter", "color": "#1f6fb2"}
  ],
  "annotations": [{"x": 14.4, "y": 1.2, "text": "cₙ", "color": "#2e8b57"}, {"x": 14.4, "y": 1.0, "text": "bₙ", "color": "#1f6fb2"}, {"x": 14.4, "y": 0.8, "text": "aₙ", "color": "#b04a2f"}] }
```

One more fact is used all the time with alternating signs.

> **Theorem 6.** If $\lim_{n\to\infty} |a_n| = 0$, then $\lim_{n\to\infty} a_n = 0$.
> Here $|a_n|$ is the distance of the $n$th term from 0.

*Why it is true.* $-|a_n| \le a_n \le |a_n|$, and both outer sequences tend to 0, so the Squeeze Theorem finishes it. (The proof is Exercise 75.) The theorem works **only for the limit 0**. The sequence $(-1)^n$ has $|a_n| = 1 \to 1$ but does not converge.

### Example 4 — A rational sequence

Find $\displaystyle\lim_{n\to\infty} \frac{n}{n+1}$.

*Solution.* Use the method of Section 2.6: divide numerator and denominator by the highest power of $n$ in the denominator, then apply the Limit Laws.

$$\lim_{n\to\infty} \frac{n}{n+1} = \lim_{n\to\infty} \frac{1}{1 + \dfrac1n} = \frac{\lim_{n\to\infty} 1}{\lim_{n\to\infty} 1 + \lim_{n\to\infty} \dfrac1n} = \frac{1}{1 + 0} = 1$$

The step $\lim 1/n = 0$ is Equation 4 with $r = 1$. The quotient law is allowed because the denominator's limit, 1, is not 0. This confirms the guess from Figures 1 and 2.

### Example 5 — l'Hospital's Rule through the back door

Calculate $\displaystyle\lim_{n\to\infty} \frac{\ln n}{n}$.

*Solution.* Numerator and denominator both go to $\infty$, so the form is $\infty/\infty$. You **cannot** apply l'Hospital's Rule to the sequence itself: the rule needs derivatives, and a function defined only on the integers has none. Instead, move to the related function of a real variable, $f(x) = (\ln x)/x$, and apply the rule there:

$$\lim_{x\to\infty} \frac{\ln x}{x} = \lim_{x\to\infty} \frac{1/x}{1} = 0$$

Because $f(n) = (\ln n)/n$ at every integer, Theorem 3 transfers the limit:

$$\lim_{n\to\infty} \frac{\ln n}{n} = 0$$

Write this step out in exams: "Let $f(x) = \ldots$; by l'Hospital ...; so by Theorem 3 ...". The result also says that the logarithm grows more slowly than any power, a fact that comes back in the comparison tests of Section 11.4.

### Example 6 — An oscillating sequence

Is the sequence $a_n = (-1)^n$ convergent or divergent?

*Solution.* Its terms are

$$-1,\ 1,\ -1,\ 1,\ -1,\ 1,\ -1,\ \ldots$$

> **Figure 8 — The sequence aₙ = (−1)ⁿ.** Points at height $-1$ for odd $n$ and $+1$ for even $n$, alternating for ever.

```plot
{ "title": "Figure 8 — aₙ = (−1)ⁿ", "width": 460, "height": 240,
  "xRange": [0, 10.5], "yRange": [-1.5, 1.5], "xStep": 1, "yStep": 1, "xLabel": "n", "yLabel": "aₙ",
  "curves": [{"data": [[1,-1],[2,1],[3,-1],[4,1],[5,-1],[6,1],[7,-1],[8,1],[9,-1],[10,1]], "mode": "scatter"}] }
```

The terms flip between 1 and $-1$ infinitely often, so they do not approach any single number. To see this with Definition 2, take $\varepsilon = \tfrac12$. No number $L$ is within $\tfrac12$ of both $1$ and $-1$, so no $N$ can work. Thus $\lim_{n\to\infty}(-1)^n$ does not exist, and $\{(-1)^n\}$ is **divergent**.

This sequence is bounded but still diverges. Keep it in mind as the standard counterexample when you reach Theorem 12.

### Example 7 — Using Theorem 6

Evaluate $\displaystyle\lim_{n\to\infty} \frac{(-1)^n}{n}$ if it exists.

*Solution.* Take absolute values to get rid of the sign:

$$\lim_{n\to\infty} \left|\frac{(-1)^n}{n}\right| = \lim_{n\to\infty} \frac1n = 0$$

So by Theorem 6,

$$\lim_{n\to\infty} \frac{(-1)^n}{n} = 0$$

> **Figure 9 — The sequence aₙ = (−1)ⁿ/n.** The points alternate above and below the $n$-axis: $-1, \tfrac12, -\tfrac13, \tfrac14, \ldots$. The swings get smaller and the points close in on the axis, which supports the answer 0.

```plot
{ "title": "Figure 9 — aₙ = (−1)ⁿ/n", "width": 460, "height": 260,
  "xRange": [0, 14.5], "yRange": [-1.2, 1.2], "xStep": 1, "yStep": 0.5, "xLabel": "n", "yLabel": "aₙ",
  "curves": [{"data": [[1,-1],[2,0.5],[3,-0.3333],[4,0.25],[5,-0.2],[6,0.1667],[7,-0.1429],[8,0.125],[9,-0.1111],[10,0.1],[11,-0.0909],[12,0.0833],[13,-0.0769],[14,0.0714]], "mode": "scatter"}] }
```

Compare Example 6. The sign factor $(-1)^n$ alone diverges, but multiplied by something that shrinks to 0 it is pulled to 0 as well.

---

## Continuous functions and limits

> **Theorem 7.** If $\lim_{n\to\infty} a_n = L$ and the function $f$ is continuous at $L$, then
> $$\lim_{n\to\infty} f(a_n) = f(L)$$
> Here $a_n$ is the $n$th term of a convergent sequence, $L$ is its limit, and $f$ is any function continuous at the point $L$.

So you can move a limit inside a continuous function. This is the sequence version of the composition rule in Section 2.5. The proof is Exercise 76.

### Example 8 — Moving the limit inside the sine

Find $\displaystyle\lim_{n\to\infty} \sin(\pi/n)$.

*Solution.* By Equation 4, $\pi/n \to 0$. The sine function is continuous at 0, so Theorem 7 lets you write

$$\lim_{n\to\infty} \sin\!\left(\frac{\pi}{n}\right) = \sin\!\left(\lim_{n\to\infty} \frac{\pi}{n}\right) = \sin 0 = 0$$

Theorem 7 explains why you can work out things like $\lim e^{1/n} = e^0 = 1$ (Exercise 21) or $\lim \tan\!\big(\tfrac{2n\pi}{1+8n}\big) = \tan(\pi/4) = 1$ (Exercise 23) in one line. Find the limit of the inside, then apply the continuous function.

---

*End of Unit 1 of Section 11.1. Unit 2 covers Examples 9–13: the sequence $n!/n^n$, the geometric sequence $\{r^n\}$, monotonic and bounded sequences, the Monotonic Sequence Theorem and recursive sequences.*
