# Section 11.10 — Exercises

*Covers pp. 746–748 of the book (PDF pp. 774–776). Full set: Exercises 1–72, plus the Laboratory Project "An Elusive Limit" and the Writing Project "How Newton Discovered the Binomial Series". Stewart groups them by technique; I preserve his groupings and numbering exactly, with the instructions stated briefly.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Coefficients and the definition of a Taylor series (Exercises 1–4)

**1.** Suppose $f(x) = \sum_{n=0}^{\infty} b_n(x-5)^n$ for all $x$. Give a formula for $b_8$.

**2.** The graph of $f$ is shown below.

(a) Explain why the series $1.6 - 0.8(x-1) + 0.4(x-1)^2 - 0.1(x-1)^3 + \cdots$ is *not* the Taylor series of $f$ centered at $1$.

(b) Explain why the series $2.8 + 0.5(x-2) + 1.5(x-2)^2 - 0.1(x-2)^3 + \cdots$ is *not* the Taylor series of $f$ centered at $2$.

> **Figure (Exercise 2) — The graph of $f$.** A smooth hump: the curve starts low at the left edge (around $x = -0.5$), rises through about $(1, 1.6)$ while increasing and concave up, peaks near $x \approx 2.2$ at height about $2.8$, and then falls off to the right, levelling toward height about $1$ by $x \approx 4.5$. The axes show tick marks at $x = 1$ and $y = 1$. Near $x = 2$ the graph is close to its peak: almost flat and concave down.

```plot
{ "title": "Exercise 2 — the graph of f", "width": 440, "height": 280, "xRange": [-0.7, 4.8], "yRange": [-0.3, 3.4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "0.8 + 2*exp(-(x - 2.2)*(x - 2.2)/1.5)", "domain": [-0.5, 4.5], "color": "#c2185b", "width": 2, "label": "f"}] }
```

**3.** If $f^{(n)}(0) = (n+1)!$ for $n = 0, 1, 2, \dots$, find the Maclaurin series for $f$ and its radius of convergence.

**4.** Find the Taylor series for $f$ centered at $4$, given that
$$f^{(n)}(4) = \frac{(-1)^n\,n!}{3^n(n+1)}.$$
What is the radius of convergence of this Taylor series?

## Maclaurin series from the definition (Exercises 5–12)

**5–12.** Use the definition of a Maclaurin series to find the Maclaurin series of $f(x)$, and its radius of convergence. [Assume $f$ has a power series expansion; you need not show $R_n(x) \to 0$.]

**5.** `[HINT]` $f(x) = (1-x)^{-2}$

**6.** $f(x) = \ln(1+x)$

**7.** $f(x) = \sin \pi x$

**8.** $f(x) = \cos 3x$

**9.** $f(x) = e^{5x}$

**10.** $f(x) = xe^x$

**11.** $f(x) = \sinh x$

**12.** $f(x) = \cosh x$

## Taylor series at a given center (Exercises 13–20)

**13–20.** Find the Taylor series of $f(x)$ centered at the given $a$. [Assume $f$ has a power series expansion; you need not show $R_n(x) \to 0$.]

**13.** $f(x) = x^4 - 3x^2 + 1, \quad a = 1$

**14.** $f(x) = x - x^3, \quad a = -2$

**15.** `[HINT]` $f(x) = e^x, \quad a = 3$

**16.** $f(x) = 1/x, \quad a = -3$

**17.** $f(x) = \cos x, \quad a = \pi$

**18.** $f(x) = \sin x, \quad a = \pi/2$

**19.** $f(x) = 1/\sqrt{x}, \quad a = 9$

**20.** $f(x) = x^{-2}, \quad a = 1$

## Proving that a series represents its function (Exercises 21–24)

**21.** Prove that the series from Exercise 7 represents $\sin \pi x$ for all $x$.

**22.** Prove that the series from Exercise 18 represents $\sin x$ for all $x$.

**23.** Prove that the series from Exercise 11 represents $\sinh x$ for all $x$.

**24.** Prove that the series from Exercise 12 represents $\cosh x$ for all $x$.

## The binomial series (Exercises 25–28)

**25–28.** Expand the function as a power series using the binomial series, and state the radius of convergence.

**25.** $\sqrt{1+x}$

**26.** $\dfrac{1}{(1+x)^4}$

**27.** `[HINT]` $\dfrac{1}{(2+x)^3}$

**28.** $(1-x)^{2/3}$

## Building series from Table 1 (Exercises 29–38)

**29–38.** Obtain the Maclaurin series of the function from a series in Table 1.

**29.** $f(x) = \sin \pi x$

**30.** $f(x) = \cos(\pi x/2)$

**31.** $f(x) = e^x + e^{2x}$

**32.** $f(x) = e^x + 2e^{-x}$

**33.** `[HINT]` $f(x) = x\cos\left(\tfrac12x^2\right)$

**34.** $f(x) = x^2\tan^{-1}(x^3)$

**35.** `[HINT]` $f(x) = \dfrac{x}{\sqrt{4 + x^2}}$

**36.** $f(x) = \dfrac{x^2}{\sqrt{2 + x}}$

**37.** $f(x) = \sin^2 x \quad$ [*Hint:* Use $\sin^2 x = \tfrac12(1 - \cos 2x)$.]

**38.** $f(x) = \begin{cases} \dfrac{x - \sin x}{x^3} & \text{if } x \neq 0 \\[6pt] \dfrac16 & \text{if } x = 0 \end{cases}$

## Series and their Taylor polynomials, graphed (Exercises 39–42)

**39–42.** `[GRAPH]` Find the Maclaurin series of $f$ (any method) and its radius of convergence. Graph $f$ together with its first few Taylor polynomials. How do the polynomials relate to $f$?

**39.** `[HINT]` `[GRAPH]` $f(x) = \cos(x^2)$

**40.** `[GRAPH]` $f(x) = e^{-x^2} + \cos x$

**41.** `[GRAPH]` $f(x) = xe^{-x}$

**42.** `[GRAPH]` $f(x) = \ln(1 + x^2)$

## Numerical values from series (Exercises 43–46)

**43.** Using the Maclaurin series for $e^x$, compute $e^{-0.2}$ to five decimal places.

**44.** Using the Maclaurin series for $\sin x$, compute $\sin 3^\circ$ to five decimal places.

**45.** `[HINT]` (a) Expand $1/\sqrt{1 - x^2}$ by the binomial series.
(b) From part (a), find the Maclaurin series for $\sin^{-1}x$.

**46.** (a) Expand $1/\sqrt[4]{1 + x}$ as a power series.
(b) From part (a), estimate $1/\sqrt[4]{1.1}$ to three decimal places.

## Indefinite integrals as series (Exercises 47–50)

**47–50.** Write the indefinite integral as an infinite series.

**47.** $\displaystyle\int x\cos(x^3)\,dx$

**48.** $\displaystyle\int \frac{e^x - 1}{x}\,dx$

**49.** $\displaystyle\int \frac{\cos x - 1}{x}\,dx$

**50.** $\displaystyle\int \arctan(x^2)\,dx$

## Definite integrals to a given accuracy (Exercises 51–54)

**51–54.** Approximate the definite integral by series, to the accuracy indicated.

**51.** $\displaystyle\int_0^1 x\cos(x^3)\,dx \quad$ (three decimal places)

**52.** $\displaystyle\int_0^{0.2}\left[\tan^{-1}(x^3) + \sin(x^3)\right]dx \quad$ (five decimal places)

**53.** $\displaystyle\int_0^{0.4}\sqrt{1 + x^4}\,dx \quad$ ($|\text{error}| < 5\times10^{-6}$)

**54.** $\displaystyle\int_0^{0.5}x^2e^{-x^2}\,dx \quad$ ($|\text{error}| < 0.001$)

## Limits by series (Exercises 55–58)

**55–57.** Evaluate the limit using series.

**55.** $\displaystyle\lim_{x\to0}\frac{x - \tan^{-1}x}{x^3}$

**56.** $\displaystyle\lim_{x\to0}\frac{1 - \cos x}{1 + x - e^x}$

**57.** `[HINT]` $\displaystyle\lim_{x\to0}\frac{\sin x - x + \frac16x^3}{x^5}$

**58.** Evaluate
$$\lim_{x\to0}\frac{\tan x - x}{x^3}$$
with the series of Example 12(b). (Example 4 of Section 4.4 found this limit by applying l'Hospital's Rule three times.) Which method do you prefer?

## Multiplying and dividing series (Exercises 59–62)

**59–62.** Find the first three nonzero terms of the Maclaurin series by multiplying or dividing power series.

**59.** `[HINT]` $y = e^{-x^2}\cos x$

**60.** $y = \sec x$

**61.** $y = \dfrac{x}{\sin x}$

**62.** $y = e^x\ln(1 - x)$

## Recognizing sums (Exercises 63–68)

**63–68.** Find the sum of the series.

**63.** `[HINT]` $\displaystyle\sum_{n=0}^{\infty}(-1)^n\frac{x^{4n}}{n!}$

**64.** $\displaystyle\sum_{n=0}^{\infty}\frac{(-1)^n\pi^{2n}}{6^{2n}(2n)!}$

**65.** $\displaystyle\sum_{n=0}^{\infty}\frac{(-1)^n\pi^{2n+1}}{4^{2n+1}(2n+1)!}$

**66.** $\displaystyle\sum_{n=0}^{\infty}\frac{3^n}{5^n\,n!}$

**67.** $3 + \dfrac{9}{2!} + \dfrac{27}{3!} + \dfrac{81}{4!} + \cdots$

**68.** $1 - \ln 2 + \dfrac{(\ln 2)^2}{2!} - \dfrac{(\ln 2)^3}{3!} + \cdots$

## Theory (Exercises 69–72)

**69.** Prove Taylor's Inequality in the case $n = 2$: if $|f'''(x)| \le M$ for $|x - a| \le d$, then
$$|R_2(x)| \le \frac{M}{6}|x - a|^3 \qquad\text{for } |x - a| \le d.$$

**70.** (a) Show that
$$f(x) = \begin{cases} e^{-1/x^2} & \text{if } x \neq 0 \\ 0 & \text{if } x = 0 \end{cases}$$
is not equal to its Maclaurin series.
(b) `[GRAPH]` Graph this function and describe its behaviour near the origin.

> **Figure (Exercise 70) — $y = e^{-1/x^2}$.** Not drawn in the book; included so you can see the phenomenon. The graph is extremely flat at the origin (every derivative there is $0$), rises toward the horizontal asymptote $y = 1$ for large $|x|$, and is symmetric about the $y$-axis.

```plot
{ "title": "Exercise 70 — y = e^(−1/x²)", "width": 440, "height": 260, "xRange": [-4, 4], "yRange": [-0.1, 1.1],
  "curves": [{"fn": "x == 0 ? 0 : exp(-1/(x*x))", "color": "#1f6fb2", "width": 2}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": 0, "label": "(0, 0)"}] }
```

**71.** Prove the binomial series (17) by the following steps.
(a) Set $g(x) = \sum_{n=0}^{\infty}\binom{k}{n}x^n$. Differentiate to show that
$$g'(x) = \frac{k\,g(x)}{1 + x} \qquad -1 < x < 1.$$
(b) With $h(x) = (1 + x)^{-k}g(x)$, show that $h'(x) = 0$.
(c) Conclude that $g(x) = (1 + x)^k$.

**72.** Exercise 53 of Section 10.2 showed that the ellipse $x = a\sin\theta$, $y = b\cos\theta$, where $a > b > 0$, has length
$$L = 4a\int_0^{\pi/2}\sqrt{1 - e^2\sin^2\theta}\,d\theta,$$
with eccentricity $e = \sqrt{a^2 - b^2}/a$. Expand the integrand by the binomial series and use Exercise 46 of Section 7.1 (the integrals of $\sin^{2n}\theta$ over $[0, \pi/2]$) to write $L$ as a series in powers of $e$ through the $e^6$ term.

---

## Laboratory Project `[CAS]` — An Elusive Limit

The project studies
$$f(x) = \frac{\sin(\tan x) - \tan(\sin x)}{\arcsin(\arctan x) - \arctan(\arcsin x)}.$$
In outline, it asks you to: (1) evaluate $f$ numerically with a CAS at $x = 1, 0.1, 0.01, 0.001, 0.0001$ and judge whether a limit at $0$ seems to exist; (2) graph $f$ near $0$ and judge again; (3) attempt the limit with l'Hospital's Rule, letting the CAS differentiate, and count how many applications are needed; (4) find the limit from enough terms of the Taylor series of numerator and denominator (Maple's `taylor`, Mathematica's `Series`); (5) ask the CAS's limit command directly; and (6) reconcile the answers of (4)–(5) with what you saw in (1)–(2).

*Strategy note.* Both numerator and denominator agree with each other to very high order, so massive cancellation occurs; floating-point evaluation near $0$ loses all significant digits, which is why the numbers and the graph mislead. Expect to need terms up through about $x^7$ in each expansion.

## Writing Project — How Newton Discovered the Binomial Series

The project asks for a report on how Newton, in 1665, found the series for $(a + b)^k$ with fractional exponents, as described in his two 1676 letters to Leibniz via Oldenburg (the *epistola prior* and *epistola posterior*). The report should state the series in Newton's notation and show it matches Theorem 17; explain the patterns Newton saw in the areas under $y = (1 - x^2)^{n/2}$ from $0$ to $x$ (easy for even $n$), how he interpolated to guess the odd cases and checked them, and how this led to the binomial series. Stewart's suggested sources are C. H. Edwards, *The Historical Development of the Calculus*; Fauvel and Gray, eds., *The History of Mathematics: A Reader*; Victor Katz, *A History of Mathematics*; and D. J. Struik, ed., *A Sourcebook in Mathematics, 1200–1800*.

*Strategy note.* The heart of the story is interpolation: tabulate the polynomial areas for $n = 0, 2, 4, \dots$, write the coefficients as a table, and look for a rule that still makes sense when $n$ is odd; that rule is the generalized binomial coefficient.

---

## Study guide

Must-do, in order:

- **1, 3, 4** — the coefficient formula $c_n = f^{(n)}(a)/n!$ in its barest form; 2 tests whether you can read $f(a)$, $f'(a)$ and $f''(a)$ off a graph.
- **5, 6, 9, 11, 15, 18** — the derivative-table method; learn to spot the cycle or pattern and write the general term.
- **21 or 22** — one full remainder proof with Taylor's Inequality, so the method of Example 4 becomes yours.
- **25, 27, 45** — binomial series, including the "factor out to get a leading 1" step (27) and the route to $\sin^{-1}x$ (45).
- **29–36 (any four), 37** — the working technique: substitute, multiply, differentiate known series.
- **47, 51, 54** — integrating series and the Alternating Series Estimation Theorem for error control (Example 10).
- **55, 57, 58** — limits by series; 58 shows how much easier it is than three rounds of l'Hospital.
- **59, 60** — multiplication and division (Example 12).
- **63, 66, 68** — reading a known function back from its series.
- **70** — the cautionary example; understand why every Maclaurin coefficient is $0$.
- **71** — a beautiful proof worth reading even if you do not write it out.
