# Section 17.4 — Series Solutions

*Covers pp. 1133–1137 of the book (PDF pp. 1161–1165), up to the start of the Chapter 17 Review. This unit teaches the last solution method of the chapter: guess a power series, substitute, and let the equation tell you the coefficients one at a time. Examples 1–2, Notes 1–4, Figures 1–2.*

---

## Why we need another method

Everything in Sections 17.1–17.3 relied on **constant coefficients**: the auxiliary equation $ar^2 + br + c = 0$ only makes sense when $a$, $b$, $c$ are numbers. As soon as a coefficient depends on $x$, that machinery collapses. Stewart's motivating equation is

$$y'' - 2xy' + y = 0 \tag{1}$$

The term $-2xy'$ has a variable coefficient $-2x$, so there is no auxiliary equation, and in fact no solution built from finitely many familiar functions (polynomials, exponentials, sines, logs) exists. Yet equations like (1) are not curiosities: variants of it (Hermite's equation) appear when you solve the Schrödinger equation for the quantum harmonic oscillator, and similar variable-coefficient equations (Bessel, Legendre, Airy) run through physics and engineering.

The idea is to stop insisting on a closed form and instead look for the solution as a **power series**:

$$y = f(x) = \sum_{n=0}^{\infty} c_n x^n = c_0 + c_1 x + c_2 x^2 + c_3 x^3 + \cdots$$

Here $x$ is the independent variable, $y = f(x)$ is the unknown solution, and $c_0, c_1, c_2, \dots$ are unknown constant coefficients. You plug the series into the differential equation and solve for the $c_n$. If that sounds familiar, it should: it is the method of undetermined coefficients from Section 17.2, except now there are infinitely many coefficients to determine.

Two facts from Chapter 11 make this legitimate:

- Inside its interval of convergence, a power series can be **differentiated term by term** (Theorem 11.9.2), so $y'$ and $y''$ are again power series.
- Two power series that are equal on an interval have **identical coefficients** (this is the uniqueness behind Theorem 11.10.5, which says $c_n = f^{(n)}(0)/n!$). This is what lets you turn one series equation into infinitely many ordinary equations for the $c_n$.

Stewart warms up on an equation you can already solve, $y'' + y = 0$, so you can check the series method against an answer you know.

### Example 1 — The power series method on y'' + y = 0

Use power series to solve $y'' + y = 0$.

*Solution.* Assume a solution of the form

$$y = c_0 + c_1 x + c_2 x^2 + c_3 x^3 + \cdots = \sum_{n=0}^{\infty} c_n x^n \tag{2}$$

Differentiating term by term:

$$y' = c_1 + 2c_2 x + 3c_3 x^2 + \cdots = \sum_{n=1}^{\infty} n c_n x^{n-1}$$

$$y'' = 2c_2 + 2\cdot 3\,c_3 x + \cdots = \sum_{n=2}^{\infty} n(n-1) c_n x^{n-2} \tag{3}$$

Notice how the starting index climbs: the constant term $c_0$ dies on the first differentiation (so $y'$ starts at $n=1$), and $c_1x$ dies on the second (so $y''$ starts at $n=2$).

To add $y''$ to $y$ we need both series written in terms of the *same power* $x^n$. So shift the index in (3): replace $n$ by $n+2$, which turns $x^{n-2}$ into $x^n$ and moves the lower limit from $2$ down to $0$:

$$y'' = \sum_{n=0}^{\infty} (n+2)(n+1) c_{n+2}\, x^n \tag{4}$$

> **Note (margin) — Reindexing.** Write out the first few terms of (4): $n = 0$ gives $2\cdot 1\,c_2$, $n = 1$ gives $3\cdot 2\,c_3 x$, and so on, exactly the terms of (3). Shifting the index changes the bookkeeping, never the series.

Substituting (2) and (4) into $y'' + y = 0$:

$$\sum_{n=0}^{\infty} (n+2)(n+1) c_{n+2}\, x^n + \sum_{n=0}^{\infty} c_n x^n = 0$$

Both sums now start at $0$ and carry $x^n$, so combine them:

$$\sum_{n=0}^{\infty} \big[(n+2)(n+1) c_{n+2} + c_n\big] x^n = 0 \tag{5}$$

The right side is the zero series, whose coefficients are all $0$. Since equal power series have equal coefficients, every bracket in (5) must vanish:

$$(n+2)(n+1)c_{n+2} + c_n = 0$$

Solving for the coefficient with the highest index:

$$c_{n+2} = -\frac{c_n}{(n+1)(n+2)} \qquad n = 0, 1, 2, 3, \dots \tag{6}$$

Equation (6) is a **recursion relation**: it expresses each coefficient in terms of one two steps earlier. Once $c_0$ and $c_1$ are chosen, everything else follows. Feed in $n = 0, 1, 2, \dots$ in turn:

| $n$ | Recursion | Result |
|---|---|---|
| $0$ | $c_2 = -\dfrac{c_0}{1\cdot 2}$ | $-\dfrac{c_0}{2!}$ |
| $1$ | $c_3 = -\dfrac{c_1}{2\cdot 3}$ | $-\dfrac{c_1}{3!}$ |
| $2$ | $c_4 = -\dfrac{c_2}{3\cdot 4} = \dfrac{c_0}{1\cdot2\cdot3\cdot4}$ | $\dfrac{c_0}{4!}$ |
| $3$ | $c_5 = -\dfrac{c_3}{4\cdot 5} = \dfrac{c_1}{2\cdot3\cdot4\cdot5}$ | $\dfrac{c_1}{5!}$ |
| $4$ | $c_6 = -\dfrac{c_4}{5\cdot 6} = -\dfrac{c_0}{4!\,5\cdot6}$ | $-\dfrac{c_0}{6!}$ |
| $5$ | $c_7 = -\dfrac{c_5}{6\cdot 7} = -\dfrac{c_1}{5!\,6\cdot7}$ | $-\dfrac{c_1}{7!}$ |

The recursion jumps by $2$, so the even-indexed coefficients are all tied to $c_0$ and the odd-indexed ones to $c_1$; the two chains never mix. Each step multiplies by two more consecutive integers in the denominator (building a factorial) and flips the sign. The pattern is:

$$\text{even coefficients: } c_{2n} = (-1)^n \frac{c_0}{(2n)!} \qquad \text{odd coefficients: } c_{2n+1} = (-1)^n \frac{c_1}{(2n+1)!}$$

Here $n = 0, 1, 2, \dots$ counts how many steps along each chain you are; $(-1)^n$ is the alternating sign.

Substituting back into (2) and grouping the $c_0$ terms and the $c_1$ terms:

$$\begin{aligned}
y &= c_0 + c_1 x + c_2 x^2 + c_3 x^3 + c_4 x^4 + c_5 x^5 + \cdots \\
&= c_0\left(1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \cdots + (-1)^n \frac{x^{2n}}{(2n)!} + \cdots\right) \\
&\quad + c_1\left(x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \cdots + (-1)^n \frac{x^{2n+1}}{(2n+1)!} + \cdots\right) \\
&= c_0 \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n}}{(2n)!} + c_1 \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{(2n+1)!}
\end{aligned}$$

The two constants $c_0$ and $c_1$ are arbitrary, exactly as a second-order equation demands. Better still, they have a meaning: $c_0 = y(0)$ and $c_1 = y'(0)$. So the series method hands you the initial conditions at $x = 0$ as its free parameters.

> **Note 1.** The two series in Example 1 are the Maclaurin series of $\cos x$ and $\sin x$ (Equations 11.10.16 and 11.10.15). So the solution is
> $$y(x) = c_0 \cos x + c_1 \sin x$$
> which matches what the auxiliary equation $r^2 + 1 = 0$, $r = \pm i$, gave in Section 17.1. Do not expect this luck in general: most series solutions do **not** collapse to known functions.

That last remark is the whole point of the section. The method works whether or not you recognize the answer; recognition is a bonus.

---

## The equation we could not solve

### Example 2 — Solving y'' − 2xy' + y = 0

Solve $y'' - 2xy' + y = 0$.

*Solution.* Again assume

$$y = \sum_{n=0}^{\infty} c_n x^n, \qquad y' = \sum_{n=1}^{\infty} n c_n x^{n-1}, \qquad y'' = \sum_{n=2}^{\infty} n(n-1)c_n x^{n-2} = \sum_{n=0}^{\infty} (n+2)(n+1)c_{n+2}\, x^n$$

where the last form of $y''$ is the reindexing from Example 1. Substituting:

$$\sum_{n=0}^{\infty} (n+2)(n+1)c_{n+2}\, x^n - 2x\sum_{n=1}^{\infty} n c_n x^{n-1} + \sum_{n=0}^{\infty} c_n x^n = 0$$

The new ingredient is the factor $-2x$. Move it inside the sum: $x \cdot x^{n-1} = x^n$, so the middle term becomes a sum of $x^n$ terms with no reindexing needed:

$$\sum_{n=0}^{\infty} (n+2)(n+1)c_{n+2}\, x^n - \sum_{n=1}^{\infty} 2n c_n x^n + \sum_{n=0}^{\infty} c_n x^n = 0$$

The middle sum starts at $n = 1$, but the $n = 0$ term would be $2\cdot 0\cdot c_0 x^0 = 0$, so you may start it at $n = 0$ for free:

$$\sum_{n=1}^{\infty} 2n c_n x^n = \sum_{n=0}^{\infty} 2n c_n x^n$$

(Margin note in the book; this "add a zero term" move is one you will use constantly.) Now all three sums match and combine:

$$\sum_{n=0}^{\infty} \big[(n+2)(n+1)c_{n+2} - (2n-1)c_n\big] x^n = 0$$

Here $-2n c_n + c_n = -(2n-1)c_n$. Setting every coefficient to zero:

$$(n+2)(n+1)c_{n+2} - (2n-1)c_n = 0$$

$$c_{n+2} = \frac{2n-1}{(n+1)(n+2)}\, c_n \qquad n = 0, 1, 2, 3, \dots \tag{7}$$

Run the recursion:

| $n$ | Recursion | In terms of $c_0$ or $c_1$ |
|---|---|---|
| $0$ | $c_2 = \dfrac{-1}{1\cdot2}c_0$ | $-\dfrac{1}{2!}c_0$ |
| $1$ | $c_3 = \dfrac{1}{2\cdot3}c_1$ | $\dfrac{1}{3!}c_1$ |
| $2$ | $c_4 = \dfrac{3}{3\cdot4}c_2 = -\dfrac{3}{1\cdot2\cdot3\cdot4}c_0$ | $-\dfrac{3}{4!}c_0$ |
| $3$ | $c_5 = \dfrac{5}{4\cdot5}c_3 = \dfrac{1\cdot5}{2\cdot3\cdot4\cdot5}c_1$ | $\dfrac{1\cdot5}{5!}c_1$ |
| $4$ | $c_6 = \dfrac{7}{5\cdot6}c_4 = -\dfrac{3\cdot7}{4!\,5\cdot6}c_0$ | $-\dfrac{3\cdot7}{6!}c_0$ |
| $5$ | $c_7 = \dfrac{9}{6\cdot7}c_5 = \dfrac{1\cdot5\cdot9}{5!\,6\cdot7}c_1$ | $\dfrac{1\cdot5\cdot9}{7!}c_1$ |
| $6$ | $c_8 = \dfrac{11}{7\cdot8}c_6$ | $-\dfrac{3\cdot7\cdot11}{8!}c_0$ |
| $7$ | $c_9 = \dfrac{13}{8\cdot9}c_7$ | $\dfrac{1\cdot5\cdot9\cdot13}{9!}c_1$ |

Read off the pattern. The denominators are factorials as before. The numerators pick up the factor $2n - 1$ from (7) at each step, and since the recursion steps $n$ by $2$, that factor grows by $4$ each time: $3, 7, 11, 15, \dots$ on the even chain (with one leading minus sign from $c_2$, after which all factors are positive) and $1, 5, 9, 13, \dots$ on the odd chain. In general, for $n \ge 2$ on the even chain and $n \ge 1$ on the odd chain,

$$c_{2n} = -\frac{3\cdot 7\cdot 11 \cdots (4n-5)}{(2n)!}\, c_0 \qquad\qquad c_{2n+1} = \frac{1\cdot 5\cdot 9 \cdots (4n-3)}{(2n+1)!}\, c_1$$

In these formulas $n$ is the position along the chain; the last factor of the numerator, $4n-5$ or $4n-3$, is what $2k-1$ becomes at the final step $k = 2n-2$ or $k = 2n-1$ of the recursion. (Check: $n = 2$ gives $4n - 5 = 3$, so $c_4 = -3c_0/4!$. Correct.)

The solution is

$$\begin{aligned}
y &= c_0 + c_1 x + c_2 x^2 + c_3 x^3 + c_4 x^4 + \cdots \\
&= c_0\left(1 - \frac{1}{2!}x^2 - \frac{3}{4!}x^4 - \frac{3\cdot7}{6!}x^6 - \frac{3\cdot7\cdot11}{8!}x^8 - \cdots\right) \\
&\quad + c_1\left(x + \frac{1}{3!}x^3 + \frac{1\cdot5}{5!}x^5 + \frac{1\cdot5\cdot9}{7!}x^7 + \frac{1\cdot5\cdot9\cdot13}{9!}x^9 + \cdots\right)
\end{aligned}$$

or, in sigma notation,

$$y = c_0\left(1 - \frac{1}{2!}x^2 - \sum_{n=2}^{\infty} \frac{3\cdot 7\cdots(4n-5)}{(2n)!}x^{2n}\right) + c_1\left(x + \sum_{n=1}^{\infty} \frac{1\cdot5\cdot9\cdots(4n-3)}{(2n+1)!}x^{2n+1}\right) \tag{8}$$

The $x^2$ term is written separately in the first bracket because the product $3\cdot7\cdots(4n-5)$ is empty (it would have to stop at $-1$) when $n = 1$; the sum starts at $n = 2$.

**How far do these series converge?** Use the Ratio Test on the recursion (7). For consecutive terms of either chain,

$$\left|\frac{c_{n+2}x^{n+2}}{c_n x^n}\right| = \frac{|2n-1|}{(n+1)(n+2)}\,|x|^2 \to 0 \quad\text{as } n\to\infty$$

because the numerator grows like $n$ and the denominator like $n^2$. So both series converge for **every** $x$: the solution is defined on all of $\mathbb{R}$. This check is not in Stewart's text, but it is worth doing every time; a recursion is useless if the series it produces diverges.

> **Note 2.** In Example 2 we *assumed* a power series solution exists. Having found (8), you can now verify directly that it satisfies the equation (differentiate the series term by term and substitute), which retroactively justifies the assumption.

> **Note 3.** Unlike Example 1, the series in Example 2 do not define elementary functions. The functions
> $$y_1(x) = 1 - \frac{1}{2!}x^2 - \sum_{n=2}^{\infty} \frac{3\cdot7\cdots(4n-5)}{(2n)!}x^{2n} \qquad\text{and}\qquad y_2(x) = x + \sum_{n=1}^{\infty} \frac{1\cdot5\cdot9\cdots(4n-3)}{(2n+1)!}x^{2n+1}$$
> are perfectly good functions with no closed form in familiar terms. Their series let you compute values numerically and graph them.

This is a mindset shift worth absorbing. A function does not need a name like "sin" to be real; a convergent series is a complete description. Indeed $\sin$, $\cos$, $e^x$ and the Bessel functions in Exercise 12 are, in a sense, just series that turned up often enough to be given names.

Figure 1 shows how the partial sums of $y_1$ (its Taylor polynomials $T_0, T_2, T_4, \dots, T_{10}$) close in on $y_1$. Using the coefficients above,

$$T_{2k}(x) = 1 - \frac{x^2}{2} - \frac{x^4}{8} - \frac{21x^6}{720} - \frac{231x^8}{40320} - \frac{3465x^{10}}{3628800} - \cdots \quad(\text{stopping at } x^{2k})$$

where each $T_{2k}$ keeps the terms up to degree $2k$. Near $0$ they all agree; farther out, each added term bends the curve further down, and the polynomials settle on $y_1$ over a wider and wider interval.

> **Figure 1 — Taylor polynomials of y₁.** Window $-2 \le x \le 2$, $-8 \le y \le 2$. The horizontal line $T_0 = 1$ at the top, then the parabola $T_2$, and the higher partial sums $T_4, T_6, T_8, T_{10}$, each dropping more steeply at the ends; $T_{10}$ is labelled at the bottom right. All curves coincide near $x = 0$ (value $1$) and fan apart as $|x|$ grows.

```plot
{ "title": "Figure 1 — Taylor polynomials T₀, T₂, …, T₁₀ of y₁", "width": 460, "height": 320,
  "xRange": [-2, 2], "yRange": [-8, 2], "xStep": 1, "yStep": 2,
  "curves": [
    {"fn": "1", "color": "#1f6fb2", "label": "T₀"},
    {"fn": "1 - x^2/2", "color": "#5b8fd1"},
    {"fn": "1 - x^2/2 - x^4/8", "color": "#d4a017"},
    {"fn": "1 - x^2/2 - x^4/8 - 21*x^6/720", "color": "#e07b39"},
    {"fn": "1 - x^2/2 - x^4/8 - 21*x^6/720 - 231*x^8/40320", "color": "#b04a2f"},
    {"fn": "1 - x^2/2 - x^4/8 - 21*x^6/720 - 231*x^8/40320 - 3465*x^10/3628800", "color": "#2e8b57", "label": "T₁₀"}
  ] }
```

> **Figure 2 — Graphs of y₁ and y₂.** Window $-2.5 \le x \le 2.5$, $-15 \le y \le 15$. $y_1$ (even function, value $1$ at the origin) is nearly flat near $0$ and plunges downward at both ends. $y_2$ (odd function, through the origin with slope $1$) is nearly flat near $0$ and shoots up for $x > 0$ and down for $x < 0$. Both were computed from enough terms of their series.

```plot
{ "title": "Figure 2 — y₁ and y₂, the two basic solutions of y″ − 2xy′ + y = 0", "width": 460, "height": 320,
  "xRange": [-2.5, 2.5], "yRange": [-15, 15], "xStep": 0.5, "yStep": 5,
  "curves": [
    {"fn": "(()=>{let s=0,c=1;for(let n=0;n<80;n+=2){s+=c*x**n;c*=(2*n-1)/((n+1)*(n+2));}return s})()", "color": "#c2185b", "label": "y₁"},
    {"fn": "(()=>{let s=0,c=1;for(let n=1;n<81;n+=2){s+=c*x**n;c*=(2*n-1)/((n+1)*(n+2));}return s})()", "color": "#1f9bd1", "label": "y₂"}
  ] }
```

Why do the solutions grow so fast? For large $|x|$ the term $-2xy'$ dominates, and the equation behaves like $y'' \approx 2xy'$, whose solutions have $y' \approx e^{x^2}$. That Gaussian-type growth is why the quantum-mechanics version of this equation only gives physically acceptable (normalizable) solutions for special parameter values, where the series terminates and becomes a polynomial (the Hermite polynomials).

---

## Initial-value problems

> **Note 4.** To solve the initial-value problem
> $$y'' - 2xy' + y = 0 \qquad y(0) = 0 \qquad y'(0) = 1$$
> use Theorem 11.10.5 ($c_n = f^{(n)}(0)/n!$):
> $$c_0 = y(0) = 0 \qquad c_1 = y'(0) = 1$$
> Then every even coefficient is a multiple of $c_0 = 0$, so the whole even chain vanishes, and the solution is
> $$y(x) = x + \sum_{n=1}^{\infty} \frac{1\cdot5\cdot9\cdots(4n-3)}{(2n+1)!}x^{2n+1}$$

In other words, this IVP's solution is exactly $y_2$ from Note 3. In general, with the series centered at $0$, the initial data $y(0)$ and $y'(0)$ *are* $c_0$ and $c_1$, so you can plug them in before running the recursion and save half the work (or more, as here).

---

## Method summary

1. **Assume** $y = \sum_{n=0}^\infty c_n x^n$; write $y'$ and $y''$ by term-by-term differentiation.
2. **Absorb** any polynomial coefficients ($x$, $x^2$, $x-1$, …) into the sums by multiplying powers.
3. **Reindex** so every sum carries $x^n$. Shifting the index by $k$ (replace $n$ by $n+k$) lowers the starting value by $k$.
4. **Align starting indices**: peel off the first few terms of any sum that starts later, or add zero terms to start earlier.
5. **Set each coefficient of $x^n$ to $0$**; the lower-$n$ peeled-off terms give separate equations (often forcing a coefficient like $c_2 = 0$).
6. **Solve the recursion** for the highest-index coefficient, compute several terms, spot the pattern for each chain.
7. **Use initial conditions** $c_0 = y(0)$, $c_1 = y'(0)$, and check convergence with the Ratio Test.

Common traps: forgetting to change the lower limit when you reindex; combining sums whose starting indices differ; and assuming a two-step recursion always splits neatly into even and odd chains (a three-term recursion, as in Exercise 8, links $c_{n+3}$ to $c_n$ and produces three chains, one of them often identically zero).

---

*End of Unit 1 of Section 17.4. Unit 2 gives the Section 17.4 exercises.*
