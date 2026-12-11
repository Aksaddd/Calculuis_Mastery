# Section 11.10 — The Binomial Series and Using Taylor Series

*Covers pp. 741–745 of the book (PDF pp. 769–773). Why indirectly found series are still Taylor series, the binomial series, Table 1 of standard expansions, and three uses: integrating, evaluating limits, and multiplying and dividing series. Examples 8–12.*

---

## Uniqueness: any power series for $f$ is its Taylor series

In Examples 5 and 6, and throughout Section 11.9, we found power series by indirect routes: differentiating, multiplying by $x$, substituting into the geometric series. Are those series really the Taylor (or Maclaurin) series of the functions? Yes, and the reason is Theorem 5. No matter how a representation $f(x) = \sum c_n(x-a)^n$ is obtained, it is always true that

$$c_n = \frac{f^{(n)}(a)}{n!},$$

where $c_n$ is the coefficient of $(x-a)^n$, $a$ is the center, and $f^{(n)}(a)$ the $n$th derivative at $a$. In other words, the coefficients are **uniquely determined** by $f$. This is what licenses all the shortcuts: if you can produce *a* power series for $f$ by any valid manipulation, you have *the* Taylor series.

It also runs the other way, which is a useful trick: if you know the series, you can read off derivatives. From Example 6, the coefficient of $x^5$ in $x\cos x$ is $1/4!$, so $f^{(5)}(0) = 5!/4! = 5$, with no differentiation at all.

## The binomial series

### Example 8 — The Maclaurin series of $(1+x)^k$

Find the Maclaurin series for $f(x) = (1+x)^k$, where $k$ is any real number.

*Solution.* Tabulate derivatives (the power rule and chain rule each time):

| $f^{(n)}(x)$ | $f^{(n)}(0)$ |
|---|---|
| $f(x) = (1+x)^k$ | $f(0) = 1$ |
| $f'(x) = k(1+x)^{k-1}$ | $f'(0) = k$ |
| $f''(x) = k(k-1)(1+x)^{k-2}$ | $f''(0) = k(k-1)$ |
| $f'''(x) = k(k-1)(k-2)(1+x)^{k-3}$ | $f'''(0) = k(k-1)(k-2)$ |
| $\vdots$ | $\vdots$ |
| $f^{(n)}(x) = k(k-1)\cdots(k-n+1)(1+x)^{k-n}$ | $f^{(n)}(0) = k(k-1)\cdots(k-n+1)$ |

The $n$th derivative brings down $n$ factors $k, k-1, \dots, k-n+1$ (the last one is $k-(n-1)$). So the Maclaurin series of $(1+x)^k$ is

$$\sum_{n=0}^{\infty}\frac{f^{(n)}(0)}{n!}x^n = \sum_{n=0}^{\infty}\frac{k(k-1)\cdots(k-n+1)}{n!}x^n.$$

This series is called the **binomial series**. To find where it converges, let $a_n$ be its $n$th term and apply the Ratio Test:

$$\left|\frac{a_{n+1}}{a_n}\right| = \left|\frac{k(k-1)\cdots(k-n+1)(k-n)x^{n+1}}{(n+1)!}\cdot\frac{n!}{k(k-1)\cdots(k-n+1)x^n}\right| = \frac{|k-n|}{n+1}|x| = \frac{\left|1 - \dfrac{k}{n}\right|}{1 + \dfrac1n}|x| \to |x| \quad\text{as } n\to\infty.$$

(In the last step, divide numerator and denominator by $n$; since $k$ is fixed, $k/n \to 0$.) By the Ratio Test the binomial series converges if $|x| < 1$ and diverges if $|x| > 1$. Its radius of convergence is $R = 1$ (unless the series terminates; see below).

The traditional notation for the coefficients is

$$\binom{k}{n} = \frac{k(k-1)(k-2)\cdots(k-n+1)}{n!},$$

and these numbers are called the **binomial coefficients**. Here $k$ is any real number, $n$ is a nonnegative integer, the numerator is a product of $n$ factors, and by convention $\binom{k}{0} = 1$. When $k$ is a positive integer this is the familiar "$k$ choose $n$" from counting and from the binomial distribution in probability; the point is that the formula makes sense for any real $k$, such as $k = \tfrac12$ or $k = -3$.

That $(1+x)^k$ actually *equals* this series can be proved by showing $R_n(x) \to 0$, but that route is surprisingly hard. Exercise 71 outlines an easier proof using a differential equation.

> **The Binomial Series (17).** If $k$ is any real number and $|x| < 1$, then
> $$(1+x)^k = \sum_{n=0}^{\infty}\binom{k}{n}x^n = 1 + kx + \frac{k(k-1)}{2!}x^2 + \frac{k(k-1)(k-2)}{3!}x^3 + \cdots$$
> Here $k$ is the exponent, $x$ the variable, and $\binom{k}{n}$ the binomial coefficient defined above.

Things to know about (17):

- **Endpoints.** The series always converges for $|x| < 1$, but behaviour at $x = \pm1$ depends on $k$. It converges at $x = 1$ if $-1 < k \le 0$, and at both endpoints if $k \ge 0$. (You rarely need this, but it explains, for example, why $\sqrt{1+x}$'s series still works at $x = \pm1$.)
- **Positive integer $k$.** If $k$ is a positive integer and $n > k$, the product in $\binom{k}{n}$ contains the factor $(k-k) = 0$, so $\binom{k}{n} = 0$ for all $n > k$. The series stops and is just the ordinary Binomial Theorem for $(1+x)^k$ (Reference Page 1), valid for all $x$.
- **The first two terms.** $(1+x)^k \approx 1 + kx$ for small $x$ is one of the most-used approximations in science and finance: for instance $(1+r)^{-1/2} \approx 1 - r/2$, and in relativity $1/\sqrt{1 - v^2/c^2} \approx 1 + \tfrac12 v^2/c^2$ (Section 11.11 takes this up).

### Example 9 — Expanding $1/\sqrt{4-x}$

Find the Maclaurin series for the function $f(x) = \dfrac{1}{\sqrt{4-x}}$ and its radius of convergence.

*Solution.* The binomial series needs the form $(1 + \text{something})^k$ with a leading $1$. Factor the $4$ out of the root:

$$\frac{1}{\sqrt{4-x}} = \frac{1}{\sqrt{4\left(1 - \dfrac{x}{4}\right)}} = \frac{1}{2\sqrt{1 - \dfrac{x}{4}}} = \frac12\left(1 - \frac{x}{4}\right)^{-1/2}.$$

Now use (17) with $k = -\tfrac12$ and with $x$ replaced by $-x/4$:

$$\frac{1}{\sqrt{4-x}} = \frac12\left(1 - \frac{x}{4}\right)^{-1/2} = \frac12\sum_{n=0}^{\infty}\binom{-\frac12}{n}\left(-\frac{x}{4}\right)^n$$

$$= \frac12\left[1 + \left(-\frac12\right)\left(-\frac{x}{4}\right) + \frac{\left(-\frac12\right)\left(-\frac32\right)}{2!}\left(-\frac{x}{4}\right)^2 + \frac{\left(-\frac12\right)\left(-\frac32\right)\left(-\frac52\right)}{3!}\left(-\frac{x}{4}\right)^3 + \cdots + \frac{\left(-\frac12\right)\left(-\frac32\right)\left(-\frac52\right)\cdots\left(-\frac12 - n + 1\right)}{n!}\left(-\frac{x}{4}\right)^n + \cdots\right]$$

Simplify the general term. The $n$ factors $-\tfrac12, -\tfrac32, \dots, -\tfrac{2n-1}{2}$ multiply to $(-1)^n\dfrac{1\cdot3\cdot5\cdots(2n-1)}{2^n}$, and $\left(-\dfrac{x}{4}\right)^n = (-1)^n\dfrac{x^n}{4^n}$. The two factors $(-1)^n$ cancel, and $2^n\cdot4^n = 8^n$. Therefore

$$\frac{1}{\sqrt{4-x}} = \frac12\left[1 + \frac18x + \frac{1\cdot3}{2!\,8^2}x^2 + \frac{1\cdot3\cdot5}{3!\,8^3}x^3 + \cdots + \frac{1\cdot3\cdot5\cdots(2n-1)}{n!\,8^n}x^n + \cdots\right].$$

By (17) the series converges when $|-x/4| < 1$, that is, $|x| < 4$, so the radius of convergence is $R = 4$.

The two habits Example 9 teaches: always factor to get a leading $1$ inside the bracket, and track the radius through the substitution (here $|-x/4| < 1$ rescales $R = 1$ to $R = 4$). All the coefficients are positive, which matches the fact that $1/\sqrt{4-x}$ and all its derivatives are positive near $0$.

## Table 1 — the series to know by heart

**Table 1 — Important Maclaurin series and their radii of convergence**

| Function | Maclaurin series | Expanded | $R$ |
|---|---|---|---|
| $\dfrac{1}{1-x}$ | $\displaystyle\sum_{n=0}^{\infty}x^n$ | $1 + x + x^2 + x^3 + \cdots$ | $1$ |
| $e^x$ | $\displaystyle\sum_{n=0}^{\infty}\frac{x^n}{n!}$ | $1 + \dfrac{x}{1!} + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \cdots$ | $\infty$ |
| $\sin x$ | $\displaystyle\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n+1}}{(2n+1)!}$ | $x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \dfrac{x^7}{7!} + \cdots$ | $\infty$ |
| $\cos x$ | $\displaystyle\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n}}{(2n)!}$ | $1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \dfrac{x^6}{6!} + \cdots$ | $\infty$ |
| $\tan^{-1}x$ | $\displaystyle\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n+1}}{2n+1}$ | $x - \dfrac{x^3}{3} + \dfrac{x^5}{5} - \dfrac{x^7}{7} + \cdots$ | $1$ |
| $(1+x)^k$ | $\displaystyle\sum_{n=0}^{\infty}\binom{k}{n}x^n$ | $1 + kx + \dfrac{k(k-1)}{2!}x^2 + \dfrac{k(k-1)(k-2)}{3!}x^3 + \cdots$ | $1$ |

In every row $x$ is the variable, $n$ the summation index and $R$ the radius of convergence; in the last row $k$ is any real exponent. Worth adding to your own list from Section 11.9: $\ln(1+x) = \sum_{n=1}^{\infty}(-1)^{n-1}x^n/n$, with $R = 1$.

How to remember the radii: the three entire functions ($e^x$, $\sin$, $\cos$) have factorials in the denominator and $R = \infty$; the others "break" at $x = \pm1$ (or at $x = -1$ for $(1+x)^k$ with negative $k$), and $R = 1$. Stewart's TEC Module 11.10/11.11 animates successive Taylor polynomials approaching each function.

## Integrating with Taylor series

One big payoff of Taylor series is that they let us integrate functions we otherwise could not. Newton did exactly this, as mentioned in the chapter introduction: expand as a power series, then integrate term by term. The function $f(x) = e^{-x^2}$, the bell curve at the heart of the normal distribution, has no elementary antiderivative (Section 7.5), so this is the natural test case.

### Example 10 — Integrating $e^{-x^2}$

(a) Evaluate $\displaystyle\int e^{-x^2}\,dx$ as an infinite series.

(b) Evaluate $\displaystyle\int_0^1 e^{-x^2}\,dx$ correct to within an error of $0.001$.

*Solution.* (a) First find the Maclaurin series for $e^{-x^2}$. Computing derivatives directly would be painful; instead replace $x$ by $-x^2$ in the series for $e^x$ from Table 1. For all $x$,

$$e^{-x^2} = \sum_{n=0}^{\infty}\frac{(-x^2)^n}{n!} = \sum_{n=0}^{\infty}(-1)^n\frac{x^{2n}}{n!} = 1 - \frac{x^2}{1!} + \frac{x^4}{2!} - \frac{x^6}{3!} + \cdots$$

Integrate term by term (Theorem 11.9.2):

$$\int e^{-x^2}\,dx = \int\left(1 - \frac{x^2}{1!} + \frac{x^4}{2!} - \frac{x^6}{3!} + \cdots + (-1)^n\frac{x^{2n}}{n!} + \cdots\right)dx$$

$$= C + x - \frac{x^3}{3\cdot1!} + \frac{x^5}{5\cdot2!} - \frac{x^7}{7\cdot3!} + \cdots + (-1)^n\frac{x^{2n+1}}{(2n+1)\,n!} + \cdots$$

where $C$ is the constant of integration. This series converges for all $x$ because the series for $e^{-x^2}$ does (integration does not change the radius of convergence).

(b) By the Fundamental Theorem of Calculus (we may take $C = 0$ in the antiderivative from part (a)):

$$\int_0^1 e^{-x^2}\,dx = \left[x - \frac{x^3}{3\cdot1!} + \frac{x^5}{5\cdot2!} - \frac{x^7}{7\cdot3!} + \frac{x^9}{9\cdot4!} - \cdots\right]_0^1$$

$$= 1 - \frac13 + \frac1{10} - \frac1{42} + \frac1{216} - \cdots \approx 1 - \frac13 + \frac1{10} - \frac1{42} + \frac1{216} \approx 0.7475.$$

The series of numbers is alternating with decreasing terms tending to $0$, so the Alternating Series Estimation Theorem bounds the error by the first omitted term:

$$\frac{1}{11\cdot5!} = \frac{1}{1320} < 0.001.$$

Why stop where we did: the term $1/216 \approx 0.0046$ is still larger than $0.001$, so it must be included; the next term $1/1320 \approx 0.00076$ is below the tolerance, so it can be dropped. In probability language, this computes $P(0 \le Z \le \sqrt2) = \frac{1}{\sqrt\pi}\int_0^1 e^{-x^2}\,dx$ for a standard normal $Z$, which is precisely how normal tables can be generated.

## Evaluating limits with Taylor series

A second use: limits of indeterminate forms. The limit below could be done with l'Hospital's Rule, but series show you *why* the answer is what it is.

### Example 11 — A limit by series

Evaluate $\displaystyle\lim_{x\to 0}\frac{e^x - 1 - x}{x^2}$.

*Solution.* Substitute the Maclaurin series for $e^x$:

$$\lim_{x\to0}\frac{e^x - 1 - x}{x^2} = \lim_{x\to0}\frac{\left(1 + \dfrac{x}{1!} + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \cdots\right) - 1 - x}{x^2} = \lim_{x\to0}\frac{\dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \dfrac{x^4}{4!} + \cdots}{x^2}$$

The $1$ and the $x$ cancel exactly, which is the whole point: the numerator starts at $x^2$, the same order as the denominator. Divide through by $x^2$:

$$= \lim_{x\to0}\left(\frac12 + \frac{x}{3!} + \frac{x^2}{4!} + \frac{x^3}{5!} + \cdots\right) = \frac12$$

because power series are continuous functions, so the limit is found by setting $x = 0$.

Stewart notes in the margin that some computer algebra systems compute limits in exactly this way. The general principle: subtract off the known part of the expansion, and the first surviving power tells you the order of the numerator. If it matches the denominator's order, the limit is the ratio of leading coefficients.

## Multiplication and division of power series

Adding and subtracting power series works like adding polynomials (Theorem 11.2.8). It turns out they can also be multiplied and divided like polynomials. We usually compute only the first few terms, because later terms get tedious and the early terms matter most for approximation.

### Example 12 — Products and quotients of series

Find the first three nonzero terms in the Maclaurin series for (a) $e^x\sin x$ and (b) $\tan x$.

*Solution.* (a) Using the series for $e^x$ and $\sin x$ in Table 1,

$$e^x\sin x = \left(1 + \frac{x}{1!} + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots\right)\left(x - \frac{x^3}{3!} + \cdots\right).$$

Multiply like polynomials, keeping only terms up to $x^3$ (which is enough to get three nonzero terms). Multiply the first factor by $x$ and by $-\tfrac16x^3$ separately, then add columns:

$$\begin{array}{rcccccc}
& 1 & + & x & + & \tfrac12x^2 & + \tfrac16x^3 + \cdots \\
\times & & & x & & & - \tfrac16x^3 + \cdots \\ \hline
& & & x & + & x^2 & + \tfrac12x^3 + \tfrac16x^4 + \cdots \\
& & & & & & - \tfrac16x^3 - \tfrac16x^4 - \cdots \\ \hline
& & & x & + & x^2 & + \tfrac13x^3 + \cdots
\end{array}$$

Thus

$$e^x\sin x = x + x^2 + \tfrac13x^3 + \cdots$$

Check the $x^3$ coefficient by hand: from $\tfrac12x^2\cdot x$ we get $\tfrac12$, from $1\cdot(-\tfrac16x^3)$ we get $-\tfrac16$, total $\tfrac13$.

(b) Using Table 1,

$$\tan x = \frac{\sin x}{\cos x} = \frac{x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots}{1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots}.$$

Do long division, ordering terms by *increasing* powers (the opposite of polynomial long division you learned in algebra, because we want the small-$x$ terms first):

$$\begin{array}{l}
\text{Divisor: } 1 - \tfrac12x^2 + \tfrac1{24}x^4 - \cdots \qquad \text{Dividend: } x - \tfrac16x^3 + \tfrac1{120}x^5 - \cdots \\[4pt]
\text{1st quotient term } x:\quad x\cdot(\text{divisor}) = x - \tfrac12x^3 + \tfrac1{24}x^5 - \cdots \\
\quad\text{remainder: } \left(-\tfrac16 + \tfrac12\right)x^3 + \left(\tfrac1{120} - \tfrac1{24}\right)x^5 + \cdots = \tfrac13x^3 - \tfrac1{30}x^5 + \cdots \\[4pt]
\text{2nd quotient term } \tfrac13x^3:\quad \tfrac13x^3\cdot(\text{divisor}) = \tfrac13x^3 - \tfrac16x^5 + \cdots \\
\quad\text{remainder: } \left(-\tfrac1{30} + \tfrac16\right)x^5 + \cdots = \tfrac2{15}x^5 + \cdots \\[4pt]
\text{3rd quotient term } \tfrac2{15}x^5.
\end{array}$$

Thus

$$\tan x = x + \tfrac13x^3 + \tfrac2{15}x^5 + \cdots$$

A consistency check: $\tan$ is odd and only odd powers appear; and $\tan x \approx x + x^3/3$ is larger than $x$ for small positive $x$, as it should be since $\tan x > x$ on $(0, \pi/2)$.

**Are these manipulations legitimate?** Stewart did not justify them, but they are valid. There is a theorem saying that if $f(x) = \sum c_nx^n$ and $g(x) = \sum b_nx^n$ both converge for $|x| < R$, and the series are multiplied as if they were polynomials, then the product series also converges for $|x| < R$ and represents $f(x)g(x)$. (Here $c_n$ and $b_n$ are the coefficients of $f$ and $g$, and $R$ is a common radius of convergence.) For division we need $b_0 \neq 0$, so that the divisor does not vanish at $0$; the resulting series then converges for $|x|$ sufficiently small. For $\tan x$ the true radius turns out to be $\pi/2$, the distance to the nearest zero of $\cos x$, which is a hint of the complex-variable theory that governs radii of convergence.

---

*End of Unit 2 of Section 11.10. Unit 3 gives the exercises (1–72) and the two projects at the end of the section.*
