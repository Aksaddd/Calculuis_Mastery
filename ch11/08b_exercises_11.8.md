# Section 11.8 — Exercises

*Covers pp. 727–728 of the book (PDF pp. 755–756). Full set: Exercises 1–42. Stewart's numbering and grouping are kept exactly. The instructions are given here in condensed form, and the series are given in full.*

*Legend:*
- `[HINT]`: exercise number boxed in cyan; homework hint available online.
- `[GRAPH]`: small tree icon; graphing calculator or software recommended.
- `[CAS]`: computer algebra system required.

---

## Concepts (Exercises 1–2)

**1.** What is a power series?

**2.** (a) What is the radius of convergence of a power series? How do you find it?
(b) What is the interval of convergence of a power series? How do you find it?

---

## Radius and interval of convergence (Exercises 3–28)

**3–28.** Find the radius of convergence and the interval of convergence of the series.

**3.** `[HINT]` $\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{\sqrt{n}}$

**4.** $\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n x^n}{n+1}$

**5.** $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n-1} x^n}{n^3}$

**6.** $\displaystyle\sum_{n=1}^{\infty} \sqrt{n}\, x^n$

**7.** `[HINT]` $\displaystyle\sum_{n=0}^{\infty} \frac{x^n}{n!}$

**8.** $\displaystyle\sum_{n=1}^{\infty} n^n x^n$

**9.** $\displaystyle\sum_{n=1}^{\infty} (-1)^n \frac{n^2 x^n}{2^n}$

**10.** $\displaystyle\sum_{n=1}^{\infty} \frac{10^n x^n}{n^3}$

**11.** $\displaystyle\sum_{n=1}^{\infty} \frac{(-2)^n x^n}{\sqrt[4]{n}}$

**12.** $\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{5^n n^5}$

**13.** $\displaystyle\sum_{n=2}^{\infty} (-1)^n \frac{x^n}{4^n \ln n}$

**14.** $\displaystyle\sum_{n=0}^{\infty} (-1)^n \frac{x^{2n}}{(2n)!}$

**15.** `[HINT]` $\displaystyle\sum_{n=0}^{\infty} \frac{(x-2)^n}{n^2+1}$

**16.** $\displaystyle\sum_{n=0}^{\infty} (-1)^n \frac{(x-3)^n}{2n+1}$

**17.** $\displaystyle\sum_{n=1}^{\infty} \frac{3^n (x+4)^n}{\sqrt{n}}$

**18.** $\displaystyle\sum_{n=1}^{\infty} \frac{n}{4^n} (x+1)^n$

**19.** $\displaystyle\sum_{n=1}^{\infty} \frac{(x-2)^n}{n^n}$

**20.** $\displaystyle\sum_{n=1}^{\infty} \frac{(3x-2)^n}{n\, 3^n}$

**21.** $\displaystyle\sum_{n=1}^{\infty} \frac{n}{b^n} (x-a)^n, \quad b > 0$

**22.** $\displaystyle\sum_{n=1}^{\infty} \frac{n (x-4)^n}{n^3+1}$

**23.** `[HINT]` $\displaystyle\sum_{n=1}^{\infty} n!\,(2x-1)^n$

**24.** `[HINT]` $\displaystyle\sum_{n=1}^{\infty} \frac{n^2 x^n}{2 \cdot 4 \cdot 6 \cdot \cdots \cdot (2n)}$

**25.** $\displaystyle\sum_{n=1}^{\infty} \frac{(4x+1)^n}{n^2}$

**26.** $\displaystyle\sum_{n=2}^{\infty} \frac{x^{2n}}{n (\ln n)^2}$

**27.** $\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{1 \cdot 3 \cdot 5 \cdot \cdots \cdot (2n-1)}$

**28.** $\displaystyle\sum_{n=1}^{\infty} \frac{n!\, x^n}{1 \cdot 3 \cdot 5 \cdot \cdots \cdot (2n-1)}$

---

## Reasoning with Theorem 3 (Exercises 29–33)

**29.** `[HINT]` Given that $\sum_{n=0}^{\infty} c_n 4^n$ converges, must the following series converge?
(a) $\displaystyle\sum_{n=0}^{\infty} c_n (-2)^n$  (b) $\displaystyle\sum_{n=0}^{\infty} c_n (-4)^n$

**30.** Suppose $\sum_{n=0}^{\infty} c_n x^n$ converges at $x = -4$ and diverges at $x = 6$. What can you conclude about convergence or divergence of each series?
(a) $\displaystyle\sum_{n=0}^{\infty} c_n$  (b) $\displaystyle\sum_{n=0}^{\infty} c_n 8^n$
(c) $\displaystyle\sum_{n=0}^{\infty} c_n (-3)^n$  (d) $\displaystyle\sum_{n=0}^{\infty} (-1)^n c_n 9^n$

**31.** For a positive integer $k$, find the radius of convergence of
$$\sum_{n=0}^{\infty} \frac{(n!)^k}{(kn)!} x^n .$$

**32.** Let $p < q$ be real numbers. Find a power series whose interval of convergence is
(a) $(p, q)$  (b) $(p, q]$  (c) $[p, q)$  (d) $[p, q]$

**33.** Can a power series have interval of convergence $[0, \infty)$? Explain.

---

## Graphing partial sums; special functions (Exercises 34–36)

**34.** `[GRAPH]` On one screen, graph several partial sums $s_n(x)$ of $\sum_{n=0}^{\infty} x^n$ together with the sum $f(x) = 1/(1-x)$. On what interval do the partial sums seem to converge to $f(x)$?

```plot
{ "title": "Exercise 34 — partial sums of Σ xⁿ and f(x) = 1/(1 − x)", "width": 480, "height": 320,
  "xRange": [-2, 2], "yRange": [-3, 6], "xStep": 0.5, "yStep": 1,
  "curves": [
    {"fn": "1/(1-x)", "domain": [-2, 0.84], "color": "#000000", "width": 2.5, "label": "f"},
    {"fn": "1/(1-x)", "domain": [1.15, 2], "color": "#000000", "width": 2.5},
    {"fn": "1 + x", "color": "#b04a2f", "label": "s₁"},
    {"fn": "1 + x + x^2 + x^3", "color": "#1f6fb2", "label": "s₃"},
    {"fn": "1 + x + x^2 + x^3 + x^4 + x^5 + x^6", "color": "#2e8b57", "label": "s₆"},
    {"fn": "(1 - x^11)/(1 - x)", "color": "#8e44ad", "label": "s₁₀"}
  ],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": -1, "color": "#888", "dash": "4 4"}] }
```
*(Plot added here for checking your answer: $f$ in black, $s_1, s_3, s_6, s_{10}$ in colour; dashed lines at $x = \pm 1$.)*

**35.** The **Bessel function of order 1** is
$$J_1(x) = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{n!\,(n+1)!\,2^{2n+1}} .$$
(a) Find its domain.
(b) `[GRAPH]` Graph several partial sums on one screen.
(c) `[CAS]` If your CAS has Bessel functions built in, graph $J_1$ on the same screen as the partial sums from (b) and see how they approximate $J_1$.

**36.** The **Airy function**, named after the English mathematician and astronomer Sir George Airy (1801–1892), is
$$A(x) = 1 + \frac{x^3}{2 \cdot 3} + \frac{x^6}{2 \cdot 3 \cdot 5 \cdot 6} + \frac{x^9}{2 \cdot 3 \cdot 5 \cdot 6 \cdot 8 \cdot 9} + \cdots$$
(a) Find the domain of $A$.
(b) `[GRAPH]` Graph several partial sums on one screen.
(c) `[CAS]` If your CAS has Airy functions built in, graph $A$ on the same screen as the partial sums from (b) and see how they approximate $A$.

---

## Coefficient patterns and general facts (Exercises 37–42)

**37.** `[HINT]` Let
$$f(x) = 1 + 2x + x^2 + 2x^3 + x^4 + \cdots,$$
so its coefficients are $c_{2n} = 1$ and $c_{2n+1} = 2$ for every $n \ge 0$. Find the interval of convergence and an explicit formula for $f(x)$.

**38.** Let $f(x) = \sum_{n=0}^{\infty} c_n x^n$ with $c_{n+4} = c_n$ for all $n \ge 0$. Find the interval of convergence and a formula for $f(x)$.

**39.** Prove: if $\lim_{n \to \infty} \sqrt[n]{|c_n|} = c$ with $c \ne 0$, then $\sum c_n x^n$ has radius of convergence $R = 1/c$.

**40.** Suppose $\sum c_n (x-a)^n$ has $c_n \ne 0$ for every $n$. Prove that if $\lim_{n \to \infty} |c_n / c_{n+1}|$ exists, it equals the radius of convergence.

**41.** $\sum c_n x^n$ has radius of convergence $2$ and $\sum d_n x^n$ has radius of convergence $3$. What is the radius of convergence of $\sum (c_n + d_n) x^n$?

**42.** If $\sum c_n x^n$ has radius of convergence $R$, what is the radius of convergence of $\sum c_n x^{2n}$?

---

## Study guide

**Must-do list.**

- **1–2.** Say the definitions out loud, including the endpoint warning: the Ratio Test cannot decide $x = a \pm R$.
- **3, 4, 5, 6.** The four endpoint behaviours on $(-1, 1)$: one closed end, the other closed end, both closed, neither. Compare the coefficient's growth with the $p$-series to predict each.
- **7, 8, 14.** The extreme cases $R = \infty$ and $R = 0$. Exercise 7 is the series of $e^x$ (Section 11.10) and 14 is the series of $\cos x$.
- **15, 16, 17, 20, 25.** Series centred away from $0$. In 20 and 25 the inner expression $3x - 2$ or $4x + 1$ shrinks the radius: factor out the coefficient of $x$ to find the true centre and $R$.
- **19, 23, 24, 27, 28.** Factorials, $n^n$ and long products. Write $a_{n+1}$ as $a_n$ times one new factor and cancel.
- **26.** Only even powers appear: the Ratio Test gives a limit in $x^2$, and the endpoints need the Integral Test with $\ln n$.
- **29, 30.** Pure Theorem 3 reasoning with no computation: convergence at a point gives convergence at every point closer to the centre; divergence gives divergence farther out.
- **32, 33.** Building examples. Start from series with known endpoint behaviour on $(-1, 1)$, then shift and rescale $x$.
- **37, 38.** Split the series by coefficient pattern into geometric series; these lead straight into Section 11.9.
- **39–42.** The general rules for $R$ that you will use from now on: $R = 1/\lim \sqrt[n]{|c_n|}$, $R = \lim |c_n/c_{n+1}|$, $R$ of a sum is at least the smaller radius, and replacing $x$ by $x^2$ changes $R$ to $\sqrt{R}$.

**The standard routine.** Ratio Test on $|a_n|$, solve $L < 1$ for $|x - a| < R$, then test both endpoints with the Divergence Test, a $p$-series comparison, or the Alternating Series Test. Write the answer as both $R$ and an interval with the correct brackets.
