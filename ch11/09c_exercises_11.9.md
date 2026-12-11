# Section 11.9 — Exercises

*Covers pp. 733–734 of the book (PDF pp. 761–762). Full set: Exercises 1–40. Stewart groups them by technique; I preserve his groupings and numbering exactly, with the instructions summarised in my own words and the mathematics as given.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Radius of convergence after manipulation (Exercises 1–2)

**1.** The power series $\sum_{n=0}^{\infty} c_n x^n$ has radius of convergence $10$. What is the radius of convergence of $\sum_{n=1}^{\infty} n c_n x^{n-1}$? Explain.

**2.** The series $\sum_{n=0}^{\infty} b_n x^n$ is known to converge for $|x| < 2$. What can be said about the series below, and why?
$$\sum_{n=0}^{\infty} \frac{b_n}{n+1}\, x^{n+1}$$

---

## Series from the geometric series, with interval of convergence (Exercises 3–10)

**3–10.** Find a power series representation for the function and determine the interval of convergence.

**3.** $f(x) = \dfrac{1}{1+x}$

**4.** $f(x) = \dfrac{3}{1-x^4}$

**5.** `[HINT]` $f(x) = \dfrac{2}{3-x}$

**6.** $f(x) = \dfrac{1}{x+10}$

**7.** $f(x) = \dfrac{x}{9+x^2}$

**8.** `[HINT]` $f(x) = \dfrac{x}{2x^2+1}$

**9.** $f(x) = \dfrac{1+x}{1-x}$

**10.** $f(x) = \dfrac{x^2}{a^3 - x^3}$

---

## Partial fractions first (Exercises 11–12)

**11–12.** Decompose into partial fractions, then write the function as the sum of a power series and find the interval of convergence.

**11.** $f(x) = \dfrac{3}{x^2 - x - 2}$

**12.** $f(x) = \dfrac{x+2}{2x^2 - x - 1}$

---

## Building series by differentiation and integration (Exercises 13–18)

**13.** `[HINT]` (a) By differentiating, find a power series representation for
$$f(x) = \frac{1}{(1+x)^2}.$$
What is its radius of convergence?
(b) Use part (a) to find a power series for $f(x) = \dfrac{1}{(1+x)^3}$.
(c) Use part (b) to find a power series for $f(x) = \dfrac{x^2}{(1+x)^3}$.

**14.** (a) Find a power series representation for $f(x) = \ln(1+x)$ and its radius of convergence.
(b) Use part (a) to find a power series for $f(x) = x\ln(1+x)$.
(c) Use part (a) to find a power series for $f(x) = \ln(x^2+1)$.

**15–18.** Find a power series representation for the function and determine the radius of convergence.

**15.** `[HINT]` $f(x) = \ln(5 - x)$

**16.** $f(x) = \dfrac{x^2}{(1-2x)^2}$

**17.** $f(x) = \dfrac{x^3}{(x-2)^2}$

**18.** $f(x) = \arctan(x/3)$

---

## Series and their partial sums on one screen (Exercises 19–22)

**19–22.** `[GRAPH]` Find a power series representation for $f$, then graph $f$ together with several partial sums $s_n(x)$ on one screen. Describe what happens as $n$ increases.

**19.** `[GRAPH]` $f(x) = \dfrac{x}{x^2 + 16}$

**20.** `[GRAPH]` $f(x) = \ln(x^2 + 4)$

**21.** `[HINT]` `[GRAPH]` $f(x) = \ln\left(\dfrac{1+x}{1-x}\right)$

**22.** `[GRAPH]` $f(x) = \tan^{-1}(2x)$

---

## Indefinite integrals as power series (Exercises 23–26)

**23–26.** Write the indefinite integral as a power series and state its radius of convergence.

**23.** `[HINT]` $\displaystyle\int \frac{t}{1-t^8}\,dt$

**24.** $\displaystyle\int \frac{\ln(1-t)}{t}\,dt$

**25.** $\displaystyle\int \frac{x - \tan^{-1}x}{x^3}\,dx$

**26.** $\displaystyle\int \tan^{-1}(x^2)\,dx$

---

## Definite integrals to six decimal places (Exercises 27–30)

**27–30.** Approximate the definite integral to six decimal places using a power series.

**27.** $\displaystyle\int_0^{0.2} \frac{1}{1+x^5}\,dx$

**28.** $\displaystyle\int_0^{0.4} \ln(1+x^4)\,dx$

**29.** $\displaystyle\int_0^{0.1} x\arctan(3x)\,dx$

**30.** $\displaystyle\int_0^{0.3} \frac{x^2}{1+x^4}\,dx$

---

## Numerical values, differential equations, special functions (Exercises 31–37)

**31.** Using the series from Example 6, compute $\ln 1.1$ correct to five decimal places.

**32.** Show that
$$f(x) = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{(2n)!}$$
satisfies the differential equation $f''(x) + f(x) = 0$.

**33.** (a) Show that $J_0$, the Bessel function of order $0$ from Example 4, satisfies
$$x^2 J_0''(x) + x J_0'(x) + x^2 J_0(x) = 0.$$
(b) Evaluate $\displaystyle\int_0^1 J_0(x)\,dx$ correct to three decimal places.

**34.** The Bessel function of order $1$ is
$$J_1(x) = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{n!\,(n+1)!\,2^{2n+1}}.$$
(a) Show that $J_1$ satisfies $x^2 J_1''(x) + x J_1'(x) + (x^2 - 1)J_1(x) = 0$.
(b) Show that $J_0'(x) = -J_1(x)$.

**35.** `[HINT]` (a) Show that
$$f(x) = \sum_{n=0}^{\infty} \frac{x^n}{n!}$$
solves the differential equation $f'(x) = f(x)$.
(b) Show that $f(x) = e^x$.

**36.** Let $f_n(x) = (\sin nx)/n^2$. Show that $\sum f_n(x)$ converges for every $x$, but that the series of derivatives $\sum f_n'(x)$ diverges at $x = 2n\pi$ ($n$ an integer). For which $x$ does $\sum f_n''(x)$ converge?

**37.** `[HINT]` Let
$$f(x) = \sum_{n=1}^{\infty} \frac{x^n}{n^2}.$$
Find the intervals of convergence of $f$, $f'$ and $f''$.

---

## Summing series and formulas for $\pi$ (Exercises 38–40)

**38.** (a) Starting from the geometric series $\sum_{n=0}^{\infty} x^n$, find the sum of
$$\sum_{n=1}^{\infty} n x^{n-1}, \qquad |x| < 1.$$
(b) Find the sum of each series: (i) $\displaystyle\sum_{n=1}^{\infty} n x^n$, $|x| < 1$; (ii) $\displaystyle\sum_{n=1}^{\infty} \frac{n}{2^n}$.
(c) Find the sum of each series: (i) $\displaystyle\sum_{n=2}^{\infty} n(n-1)x^n$, $|x| < 1$; (ii) $\displaystyle\sum_{n=2}^{\infty} \frac{n^2 - n}{2^n}$; (iii) $\displaystyle\sum_{n=1}^{\infty} \frac{n^2}{2^n}$.

**39.** From the power series for $\tan^{-1}x$, prove that
$$\pi = 2\sqrt{3}\sum_{n=0}^{\infty} \frac{(-1)^n}{(2n+1)\,3^n}.$$

**40.** (a) Complete the square to show that
$$\int_0^{1/2} \frac{dx}{x^2 - x + 1} = \frac{\pi}{3\sqrt3}.$$
(b) Factor $x^3 + 1$ as a sum of cubes and rewrite the integral of part (a). Then expand $1/(x^3+1)$ as a power series and use it to prove
$$\pi = \frac{3\sqrt3}{4}\sum_{n=0}^{\infty} \frac{(-1)^n}{8^n}\left(\frac{2}{3n+1} + \frac{1}{3n+2}\right).$$

---

## Study guide

**Must-do list.**

- **1 and 2** — a thirty-second check that you understand Theorem 2: differentiating and integrating keep the *radius*.
- **5, 7, 10** — the core skill of Unit 1: factor out the constant, substitute into Equation 1, read off the interval. Exercise 10 is the same thing with a parameter $a$, a good test that you understand rather than pattern-match.
- **11** — partial fractions plus two geometric series; the interval is the *smaller* of the two, a point students often miss.
- **13 and 14** — differentiating (13) and integrating (14) Equation 1, then multiplying by powers of $x$. These produce series you will reuse in Section 11.10.
- **15 and 18** — integration with a constant to determine; check by evaluating at $x = 0$.
- **23 or 25** — indefinite integrals as series; 25 needs an index shift after dividing by $x^3$.
- **27 and 29** — the Example 8 recipe with the Alternating Series Estimation Theorem; learn how many terms "six decimal places" really needs.
- **35** — the cleanest example of solving a differential equation with a series, and the bridge to $e^x$ in Section 11.10.
- **37** — Note 2 made concrete: three series with the same radius but different intervals.
- **38** — summing $\sum n x^n$ and $\sum n^2/2^n$; exactly the computation behind means and variances of the geometric distribution.

**Worth it if you have time.** 32–34 (Bessel functions and $\cos x$ via differential equations), 36 (why term-by-term differentiation can fail for non-power series), 39–40 (fast series for $\pi$, and a nice combination of partial fractions with power series).
