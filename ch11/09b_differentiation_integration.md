# Section 11.9 — Differentiation and Integration of Power Series

*Covers pp. 729–732 of the book (PDF pp. 757–760). The second half of the section: a power series can be differentiated and integrated term by term inside its interval of convergence, which multiplies the stock of series you can build from Equation 1. Theorem 2, Notes 1–3, Examples 4–8.*

---

## Differentiation and integration of power series

A power series $\sum c_n (x-a)^n$ defines a function on its interval of convergence. The natural question is whether that function can be differentiated and integrated, and how. The answer is the best one you could hope for: *treat the series like a long polynomial and do it term by term.* Stewart states the theorem without proof (the proof needs uniform convergence, a topic for an analysis course).

> **Theorem 2.** If the power series $\sum c_n (x-a)^n$ has radius of convergence $R > 0$, then the function $f$ defined by
> $$f(x) = c_0 + c_1(x-a) + c_2(x-a)^2 + \cdots = \sum_{n=0}^{\infty} c_n (x-a)^n$$
> is differentiable (and therefore continuous) on the interval $(a - R,\, a + R)$, and
>
> (i) $\displaystyle f'(x) = c_1 + 2c_2(x-a) + 3c_3(x-a)^2 + \cdots = \sum_{n=1}^{\infty} n c_n (x-a)^{n-1}$
>
> (ii) $\displaystyle \int f(x)\,dx = C + c_0(x-a) + c_1\frac{(x-a)^2}{2} + c_2\frac{(x-a)^3}{3} + \cdots = C + \sum_{n=0}^{\infty} c_n \frac{(x-a)^{n+1}}{n+1}$
>
> The radii of convergence of the power series in (i) and (ii) are both $R$.
>
> Here $c_n$ is the coefficient of the $n$th term, $a$ is the center of the series, $R$ is its radius of convergence, $x$ is the variable, and $C$ is an arbitrary constant of integration.

Two small details in the statement deserve a comment.

- **The index in (i) starts at $n = 1$.** Differentiating the constant term $c_0$ gives $0$, so that term disappears. If you write $\sum_{n=0}^\infty n c_n (x-a)^{n-1}$ the $n = 0$ term is $0 \cdot c_0 (x-a)^{-1}$, which is zero but looks alarming at $x = a$; starting at $n = 1$ avoids the issue.
- **The constant in (ii).** Integrating $c_0$ naturally gives $c_0 x + C_1$. Stewart writes it as $c_0(x - a) + C$ with $C = C_1 + a c_0$, simply so that every term has the same shape $(x-a)^{n+1}/(n+1)$. Nothing is lost: $C$ is still an arbitrary constant.

> **Note 1.** Equations (i) and (ii) of Theorem 2 can be rewritten as
> $$\text{(iii)}\quad \frac{d}{dx}\left[\sum_{n=0}^{\infty} c_n (x-a)^n\right] = \sum_{n=0}^{\infty} \frac{d}{dx}\left[c_n (x-a)^n\right]$$
> $$\text{(iv)}\quad \int \left[\sum_{n=0}^{\infty} c_n (x-a)^n\right] dx = \sum_{n=0}^{\infty} \int c_n (x-a)^n\,dx$$
> For finite sums, "the derivative of a sum is the sum of the derivatives" and the same for integrals. Equations (iii) and (iv) say the rule survives the passage to infinite sums, **provided the series is a power series**. For other kinds of series of functions it can fail (Exercise 36).

Exercise 36 is worth doing just to see the failure: $\sum (\sin nx)/n^2$ converges everywhere, yet its term-by-term derivative $\sum (\cos nx)/n$ diverges at $x = 0$. Swapping "limit" operations (sum and derivative are both limits) is never automatic; power series are special because they converge so well inside their radius.

> **Note 2.** Theorem 2 says the *radius* of convergence is unchanged by differentiating or integrating. It does **not** say the *interval* is unchanged: a series may converge at an endpoint while its derivative series diverges there (Exercise 37).

The intuition: differentiating multiplies the $n$th coefficient by $n$, which makes the terms a little bigger; integrating divides by $n + 1$, making them a little smaller. A factor of $n$ cannot change the radius (because $\sqrt[n]{n} \to 1$), but at an endpoint, where convergence is a knife-edge question, it can tip the balance. So after differentiating or integrating, **always re-test the endpoints** if the question asks for the interval.

> **Note 3.** Differentiating a power series term by term is the basis of a powerful method for solving differential equations, developed in Chapter 17.

### Example 4 — Differentiating the Bessel function $J_0$

In Example 3 of Section 11.8 we saw that the Bessel function
$$J_0(x) = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{2^{2n}(n!)^2}$$
is defined for all $x$ (its radius of convergence is $R = \infty$). Find $J_0'(x)$.

*Solution.* Since $R = \infty$, Theorem 2 applies on the whole real line: $J_0$ is differentiable for all $x$, and we may differentiate term by term. The $n = 0$ term is the constant $1$, whose derivative is $0$, so the sum now starts at $n = 1$. Differentiating $x^{2n}$ gives $2n x^{2n-1}$:
$$J_0'(x) = \sum_{n=0}^{\infty} \frac{d}{dx}\, \frac{(-1)^n x^{2n}}{2^{2n}(n!)^2} = \sum_{n=1}^{\infty} \frac{(-1)^n\, 2n\, x^{2n-1}}{2^{2n}(n!)^2}$$

This is the point of the example: $J_0$ is not built from familiar functions, so the series is the *only* handle you have on it, and Theorem 2 guarantees that handle is good enough for calculus. Exercise 34(b) shows that this derivative simplifies to $-J_1(x)$.

### Example 5 — Differentiating Equation 1

Express $1/(1-x)^2$ as a power series by differentiating Equation 1. What is the radius of convergence?

*Solution.* Start from
$$\frac{1}{1-x} = 1 + x + x^2 + x^3 + \cdots = \sum_{n=0}^{\infty} x^n, \qquad |x| < 1.$$
The derivative of the left side is $\dfrac{d}{dx}(1-x)^{-1} = (1-x)^{-2}$ (the chain rule contributes $(-1)\cdot(-1) = 1$). Differentiating the right side term by term:
$$\frac{1}{(1-x)^2} = 1 + 2x + 3x^2 + \cdots = \sum_{n=1}^{\infty} n x^{n-1}$$

If you prefer the general term to carry $x^n$, replace $n$ by $n + 1$ (so the sum starts at $n = 0$):
$$\frac{1}{(1-x)^2} = \sum_{n=0}^{\infty} (n+1) x^n$$

By Theorem 2 the differentiated series has the same radius of convergence as the original: $R = 1$.

**Where you will meet this again.** The series $\sum n x^{n-1}$ is exactly what you need to compute the mean of a geometric probability distribution: if $P(N = n) = p(1-p)^{n-1}$, then $E[N] = p\sum n(1-p)^{n-1} = p/p^2 = 1/p$. Exercise 38 develops the same trick for $\sum n/2^n$ and $\sum n^2/2^n$. In finance the same sum prices a growing annuity and gives the duration of a perpetuity.

### Example 6 — Integrating Equation 1: the series for $\ln(1-x)$

Find a power series representation for $\ln(1-x)$ and its radius of convergence.

*Solution.* Apart from a factor of $-1$, the derivative of $\ln(1-x)$ is $1/(1-x)$: indeed $\dfrac{d}{dx}[-\ln(1-x)] = \dfrac{1}{1-x}$. So integrate both sides of Equation 1:
$$-\ln(1-x) = \int \frac{1}{1-x}\,dx = \int (1 + x + x^2 + \cdots)\,dx$$
$$= x + \frac{x^2}{2} + \frac{x^3}{3} + \cdots + C = \sum_{n=0}^{\infty} \frac{x^{n+1}}{n+1} + C = \sum_{n=1}^{\infty} \frac{x^n}{n} + C, \qquad |x| < 1$$
(The last step shifts the index: put $n+1 \to n$.)

To find $C$, put $x = 0$: the left side is $-\ln(1 - 0) = 0$ and every term of the series vanishes, so $C = 0$. Therefore
$$\ln(1-x) = -x - \frac{x^2}{2} - \frac{x^3}{3} - \cdots = -\sum_{n=1}^{\infty} \frac{x^n}{n}, \qquad |x| < 1$$

The radius of convergence is the same as for Equation 1: $R = 1$.

**Never skip the constant.** Every series found by integration carries a $+C$, and the way to pin it down is always the same: evaluate both sides at the center, where the series collapses to $C$.

**A bonus.** Put $x = \tfrac12$. Since $\ln\tfrac12 = -\ln 2$,
$$\ln 2 = \frac12 + \frac18 + \frac1{24} + \frac1{64} + \cdots = \sum_{n=1}^{\infty} \frac{1}{n\,2^n}.$$
This converges quickly (terms shrink by roughly half each time), unlike the alternating harmonic series $1 - \tfrac12 + \tfrac13 - \cdots$ which also sums to $\ln 2$ but crawls. For log-returns: with $x$ replaced by $-x$, the result says $\ln(1+x) \approx x - x^2/2$ for small $x$, which is precisely why a log-return is approximately the simple return minus half its square.

### Example 7 — Gregory's series for $\tan^{-1}x$

Find a power series representation for $f(x) = \tan^{-1}x$.

*Solution.* Here $f'(x) = 1/(1+x^2)$, whose series we found in Example 1. Integrate it term by term:
$$\tan^{-1}x = \int \frac{1}{1+x^2}\,dx = \int (1 - x^2 + x^4 - x^6 + \cdots)\,dx = C + x - \frac{x^3}{3} + \frac{x^5}{5} - \frac{x^7}{7} + \cdots$$

Put $x = 0$: $C = \tan^{-1}0 = 0$. Therefore
$$\tan^{-1}x = x - \frac{x^3}{3} + \frac{x^5}{5} - \frac{x^7}{7} + \cdots = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{2n+1}$$

Since the series for $1/(1+x^2)$ has radius of convergence $1$, so does this one: $R = 1$.

> **Note — Gregory's series and the Leibniz formula.** This series is named after the Scottish mathematician James Gregory (1638–1675). The derivation above proves it for $-1 < x < 1$; it is also true at $x = \pm 1$, though that is harder to prove (it needs Abel's theorem, beyond this course). At $x = 1$ it gives the Leibniz formula
> $$\frac{\pi}{4} = 1 - \frac13 + \frac15 - \frac17 + \cdots$$

Note 2 in action: the series for $1/(1+x^2)$ diverges at $x = \pm 1$, yet after integration the series for $\tan^{-1}x$ converges there (at $x = 1$ it is an alternating series with terms decreasing to $0$). Integration can *gain* endpoints. The Leibniz series is beautiful but practically useless for computing $\pi$ (thousands of terms per few digits); Exercise 39 gives a much faster variant by evaluating at $x = 1/\sqrt3$ instead.

### Example 8 — Integrating a function with no nice antiderivative

(a) Evaluate $\displaystyle\int \frac{1}{1+x^7}\,dx$ as a power series.

(b) Use part (a) to approximate $\displaystyle\int_0^{0.5} \frac{1}{1+x^7}\,dx$ correct to within $10^{-7}$.

*Solution.* (a) First write the integrand as a power series. As in Example 1, substitute $-x^7$ for $x$ in Equation 1:
$$\frac{1}{1+x^7} = \frac{1}{1-(-x^7)} = \sum_{n=0}^{\infty} (-x^7)^n = \sum_{n=0}^{\infty} (-1)^n x^{7n} = 1 - x^7 + x^{14} - \cdots$$
Now integrate term by term ($\int x^{7n}\,dx = x^{7n+1}/(7n+1)$):
$$\int \frac{dx}{1+x^7} = \int \sum_{n=0}^{\infty} (-1)^n x^{7n}\,dx = C + \sum_{n=0}^{\infty} (-1)^n \frac{x^{7n+1}}{7n+1} = C + x - \frac{x^8}{8} + \frac{x^{15}}{15} - \frac{x^{22}}{22} + \cdots$$
The integrand series converges when $|-x^7| < 1$, i.e. $|x| < 1$, and by Theorem 2 so does the integrated series.

(b) For the Fundamental Theorem of Calculus any antiderivative will do, so take $C = 0$:
$$\int_0^{0.5} \frac{dx}{1+x^7} = \left[x - \frac{x^8}{8} + \frac{x^{15}}{15} - \frac{x^{22}}{22} + \cdots\right]_0^{1/2}$$
$$= \frac12 - \frac{1}{8\cdot 2^8} + \frac{1}{15\cdot 2^{15}} - \frac{1}{22\cdot 2^{22}} + \cdots + \frac{(-1)^n}{(7n+1)\,2^{7n+1}} + \cdots$$

This infinite series is the *exact* value of the integral. It alternates, and its terms decrease to $0$, so the Alternating Series Estimation Theorem (Section 11.5) applies: stopping after a term leaves an error smaller than the first omitted term. If we stop after the $n = 3$ term, the error is less than the $n = 4$ term,
$$\frac{1}{29 \cdot 2^{29}} \approx 6.4 \times 10^{-11},$$
far inside the required $10^{-7}$. Hence
$$\int_0^{0.5} \frac{dx}{1+x^7} \approx \frac12 - \frac{1}{8\cdot 2^8} + \frac{1}{15\cdot 2^{15}} - \frac{1}{22\cdot 2^{22}} \approx 0.49951374$$

Numerically: $\tfrac12 = 0.5$, $\tfrac{1}{2048} \approx 0.00048828$, $\tfrac{1}{491520} \approx 0.00000203$, $\tfrac{1}{92274688} \approx 0.00000001$, and $0.5 - 0.00048828 + 0.00000203 - 0.00000001 = 0.49951374$.

> **Note — why the series answer is the better one.** Integrating $1/(1+x^7)$ by hand is extremely laborious (partial fractions over seven complex roots), and computer algebra systems return long, messy closed forms that differ from one system to another. The power series answer is simpler to state and far easier to evaluate to any required accuracy.

**The general recipe for Exercises 27–30.** (1) Build the integrand's series from Equation 1 or a known series. (2) Integrate term by term over $[0, b]$. (3) If the result alternates, keep adding terms until the next one is below the tolerance (for "six decimal places", below $5 \times 10^{-7}$). (4) Check that $b$ lies inside the radius of convergence.

---

*End of Unit 2 of Section 11.9. Unit 3 lists Exercises 1–40.*
