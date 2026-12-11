# Chapter 7 Review — Concept Check and True-False Quiz

*Covers p. 518 of the book (PDF p. 546). The review opens with eight concept questions and a fourteen-item true-false quiz. The questions are restated briefly in my own words with Stewart's numbering, and each one gets a model answer and commentary. The Review Exercises are in the next unit.*

---

## Concept Check

These eight questions test the whole chapter: integration by parts (7.1), trigonometric integrals (7.2), trigonometric substitution (7.3), partial fractions (7.4), approximate integration (7.7) and improper integrals (7.8). Try to answer each one without notes before you read the model answer. If you can't say an answer out loud, you haven't learned it yet.

### 1. Integration by parts

*State the rule and say how you use it in practice.*

> **Integration by Parts.** If $u = f(x)$ and $v = g(x)$ are differentiable, then
> $$\int u\,dv = uv - \int v\,du$$
> and for definite integrals
> $$\int_a^b f(x)\,g'(x)\,dx = f(x)\,g(x)\Big]_a^b - \int_a^b g(x)\,f'(x)\,dx$$

Here $u = f(x)$ is the factor you will **differentiate**, so $du = f'(x)\,dx$. $dv = g'(x)\,dx$ is the factor you will **integrate**, so $v = g(x)$ is any antiderivative of it. $a$ and $b$ are the limits of integration.

*In practice:* split the integrand into $u$ and $dv$ so that $u$ gets simpler when you differentiate it and $dv$ is something you can integrate. Then $\int v\,du$ is easier than what you started with. Typical choices:

- polynomial times $e^{kx}$, $\sin kx$ or $\cos kx$: take $u$ = the polynomial (each round lowers its degree);
- $\ln x$, $\tan^{-1} x$ or $\sin^{-1} x$ times something: take $u$ = the logarithm or inverse trig function, because its derivative is algebraic;
- $e^{ax}\sin bx$: integrate by parts twice and solve the resulting equation for the unknown integral.

Parts is the product rule run backwards: $(uv)' = u'v + uv'$, integrated and rearranged.

### 2. Integrals of the form $\int \sin^m x \cos^n x\,dx$

*How do you handle odd $m$? Odd $n$? Both even?*

Here $m$ and $n$ are nonnegative integer exponents.

- **$m$ odd** (odd power of sine): keep one factor $\sin x$, turn the rest into cosines with $\sin^2 x = 1 - \cos^2 x$, then substitute $u = \cos x$, $du = -\sin x\,dx$.
- **$n$ odd** (odd power of cosine): keep one factor $\cos x$, use $\cos^2 x = 1 - \sin^2 x$, and substitute $u = \sin x$.
- **Both even**: lower the powers with the half-angle identities
$$\sin^2 x = \tfrac12(1 - \cos 2x), \qquad \cos^2 x = \tfrac12(1 + \cos 2x), \qquad \sin x\cos x = \tfrac12 \sin 2x$$
and repeat as needed.

The mechanism is always the same: the one factor you keep becomes the $du$ of the substitution.

### 3. Trigonometric substitution

*Which substitution goes with $\sqrt{a^2 - x^2}$, $\sqrt{a^2 + x^2}$, $\sqrt{x^2 - a^2}$?*

Here $a > 0$ is a constant.

| Expression | Substitution | Identity used |
|---|---|---|
| $\sqrt{a^2 - x^2}$ | $x = a\sin\theta$, $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ | $1 - \sin^2\theta = \cos^2\theta$ |
| $\sqrt{a^2 + x^2}$ | $x = a\tan\theta$, $-\frac{\pi}{2} < \theta < \frac{\pi}{2}$ | $1 + \tan^2\theta = \sec^2\theta$ |
| $\sqrt{x^2 - a^2}$ | $x = a\sec\theta$, $0 \le \theta < \frac{\pi}{2}$ or $\pi \le \theta < \frac{3\pi}{2}$ | $\sec^2\theta - 1 = \tan^2\theta$ |

The intervals for $\theta$ make the substitution one-to-one, and they make the square root equal to $a\cos\theta$, $a\sec\theta$ or $a\tan\theta$ with no absolute value. A common trap is the expression $ax^2 + bx + c$ under a root: complete the square first so it takes one of the three forms.

### 4. Forms of a partial fraction expansion

*What does $\dfrac{P(x)}{Q(x)}$ expand into (with $\deg P < \deg Q$) when $Q$ has distinct linear factors, a repeated linear factor, an irreducible quadratic factor, or a repeated irreducible quadratic factor?*

Here $P$ and $Q$ are polynomials, and $A_i, B_i, C_i$ are constants you solve for.

- **Distinct linear factors** $Q(x) = (a_1x + b_1)\cdots(a_kx + b_k)$: one term per factor,
$$\frac{A_1}{a_1x + b_1} + \cdots + \frac{A_k}{a_kx + b_k}$$
- **Repeated linear factor** $(a_1x + b_1)^r$: it contributes $r$ terms, one for each power from 1 to $r$,
$$\frac{A_1}{a_1x + b_1} + \frac{A_2}{(a_1x + b_1)^2} + \cdots + \frac{A_r}{(a_1x + b_1)^r}$$
- **Irreducible quadratic** $ax^2 + bx + c$ (with $b^2 - 4ac < 0$), not repeated: it contributes $\dfrac{Ax + B}{ax^2 + bx + c}$, a *linear* numerator.
- **Repeated irreducible quadratic** $(ax^2 + bx + c)^r$: it contributes
$$\frac{A_1x + B_1}{ax^2 + bx + c} + \frac{A_2x + B_2}{(ax^2 + bx + c)^2} + \cdots + \frac{A_rx + B_r}{(ax^2 + bx + c)^r}$$

If $\deg P \ge \deg Q$, divide first. True-False items 1–4 below test exactly this.

### 5. The three approximation rules and their errors

*State the Midpoint, Trapezoidal and Simpson's Rules for $\int_a^b f(x)\,dx$. Which should be best, and how do you estimate the error?*

Notation: $\Delta x = \dfrac{b - a}{n}$ is the width of each of the $n$ subintervals, $x_i = a + i\,\Delta x$ are the division points, and $\bar{x}_i = \frac12(x_{i-1} + x_i)$ is the midpoint of the $i$th subinterval.

> **Midpoint Rule.** $\displaystyle\int_a^b f(x)\,dx \approx M_n = \Delta x\,[f(\bar{x}_1) + f(\bar{x}_2) + \cdots + f(\bar{x}_n)]$

> **Trapezoidal Rule.** $\displaystyle\int_a^b f(x)\,dx \approx T_n = \frac{\Delta x}{2}\,[f(x_0) + 2f(x_1) + 2f(x_2) + \cdots + 2f(x_{n-1}) + f(x_n)]$

> **Simpson's Rule** ($n$ even). $\displaystyle\int_a^b f(x)\,dx \approx S_n = \frac{\Delta x}{3}\,[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + \cdots + 2f(x_{n-2}) + 4f(x_{n-1}) + f(x_n)]$

Usually Simpson's Rule is the most accurate. Its error shrinks like $1/n^4$, while the other two shrink like $1/n^2$.

> **Error bounds.** If $|f''(x)| \le K$ on $[a, b]$, then
> $$|E_T| \le \frac{K(b - a)^3}{12n^2}, \qquad |E_M| \le \frac{K(b - a)^3}{24n^2}$$
> If $|f^{(4)}(x)| \le K$ on $[a, b]$, then
> $$|E_S| \le \frac{K(b - a)^5}{180n^4}$$

Here $E_T$, $E_M$ and $E_S$ are the errors (exact value minus approximation) of the three rules, and $K$ is any upper bound for the relevant derivative on the interval. Since the midpoint bound is half the trapezoid bound, the Midpoint Rule *tends* to be about twice as accurate as the Trapezoidal Rule, but that is not guaranteed in every case (see True-False 8).

### 6. Improper integrals over infinite intervals

> **Definition.** (a) If $\int_a^t f(x)\,dx$ exists for every $t \ge a$, then $\displaystyle\int_a^\infty f(x)\,dx = \lim_{t \to \infty} \int_a^t f(x)\,dx$.
>
> (b) If $\int_t^b f(x)\,dx$ exists for every $t \le b$, then $\displaystyle\int_{-\infty}^b f(x)\,dx = \lim_{t \to -\infty} \int_t^b f(x)\,dx$.
>
> (c) $\displaystyle\int_{-\infty}^\infty f(x)\,dx = \int_{-\infty}^a f(x)\,dx + \int_a^\infty f(x)\,dx$ for any real number $a$, provided **both** pieces converge.

Here $t$ is the movable endpoint that runs off to infinity. The integral is *convergent* if the limit exists as a finite number, and *divergent* otherwise. Part (c) is where students slip: you need two separate limits, not one symmetric limit (True-False 7).

### 7. Improper integrals of unbounded functions

> **Definition.** (a) If $f$ is continuous on $[a, b)$ and discontinuous at $b$: $\displaystyle\int_a^b f(x)\,dx = \lim_{t \to b^-} \int_a^t f(x)\,dx$.
>
> (b) If $f$ is continuous on $(a, b]$ and discontinuous at $a$: $\displaystyle\int_a^b f(x)\,dx = \lim_{t \to a^+} \int_t^b f(x)\,dx$.
>
> (c) If $f$ has an infinite discontinuity at $c$, with $a < c < b$, and both $\int_a^c f(x)\,dx$ and $\int_c^b f(x)\,dx$ converge, then $\displaystyle\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$.

Here $t$ approaches the bad point from inside the interval. Always look for points where the integrand blows up *inside* $[a, b]$ before you apply the Fundamental Theorem (True-False 5).

### 8. The Comparison Theorem

> **Comparison Theorem.** Suppose $f$ and $g$ are continuous with $f(x) \ge g(x) \ge 0$ for $x \ge a$.
> (a) If $\int_a^\infty f(x)\,dx$ converges, then $\int_a^\infty g(x)\,dx$ converges.
> (b) If $\int_a^\infty g(x)\,dx$ diverges, then $\int_a^\infty f(x)\,dx$ diverges.

Here $f$ is the larger function and $g$ the smaller. In words: a function below a convergent one converges, and a function above a divergent one diverges. Comparing in the other direction tells you nothing (True-False 14). The workhorse comparison functions are $1/x^p$ (convergent on $[1, \infty)$ exactly when $p > 1$) and $e^{-x}$.

---

## True-False Quiz

For each statement, decide whether it is true or false. If it is true, explain why. If it is false, explain why or give a counterexample. The statements are restated below. Cover the verdict and try each one first.

**1.** $\dfrac{x(x^2 + 4)}{x^2 - 4}$ can be written as $\dfrac{A}{x + 2} + \dfrac{B}{x - 2}$.

**False.** The numerator has degree 3 and the denominator degree 2, so the fraction is improper. Long division gives $\dfrac{x(x^2 + 4)}{x^2 - 4} = x + \dfrac{8x}{x^2 - 4}$. Only the proper remainder $\dfrac{8x}{x^2-4}$ has the form $\dfrac{A}{x+2} + \dfrac{B}{x-2}$; the polynomial part $x$ cannot be produced by such a sum.

**2.** $\dfrac{x^2 + 4}{x(x^2 - 4)}$ can be written as $\dfrac{A}{x} + \dfrac{B}{x + 2} + \dfrac{C}{x - 2}$.

**True.** The fraction is proper (degree 2 over degree 3), and $x(x^2 - 4) = x(x + 2)(x - 2)$ is a product of distinct linear factors. That is Case I of partial fractions. (In fact $A = -1$, $B = C = 1$.)

**3.** $\dfrac{x^2 + 4}{x^2(x - 4)}$ can be written as $\dfrac{A}{x^2} + \dfrac{B}{x - 4}$.

**False.** The repeated factor $x^2$ needs a term for every power: $\dfrac{A}{x} + \dfrac{B}{x^2} + \dfrac{C}{x - 4}$. Without the $\dfrac{A}{x}$ term there are generally not enough free constants. Here, clearing denominators gives $x^2 + 4 = A(x-4) + Bx^2$, and matching the $x$ coefficients forces $A = 0$ while the constant terms need $-4A = 4$. That is a contradiction.

**4.** $\dfrac{x^2 - 4}{x(x^2 + 4)}$ can be written as $\dfrac{A}{x} + \dfrac{B}{x^2 + 4}$.

**False.** An irreducible quadratic factor needs a linear numerator: $\dfrac{A}{x} + \dfrac{Bx + C}{x^2 + 4}$. (In fact $A = -1$, $B = 2$, $C = 0$, so the $x$ in the numerator is essential.)

**5.** $\displaystyle\int_0^4 \frac{x}{x^2 - 1}\,dx = \tfrac12 \ln 15$.

**False.** The integrand has an infinite discontinuity at $x = 1$, inside $[0, 4]$, so this is an improper integral. Blindly applying $\tfrac12\ln|x^2 - 1|\Big]_0^4$ gives $\tfrac12\ln 15$, but that is meaningless. Near $x = 1$, $\int_0^t \frac{x}{x^2 - 1}\,dx = \tfrac12 \ln|t^2 - 1| \to -\infty$ as $t \to 1^-$, so the integral **diverges**.

**6.** $\displaystyle\int_1^\infty \frac{1}{x^{\sqrt{2}}}\,dx$ is convergent.

**True.** $\int_1^\infty x^{-p}\,dx$ converges exactly when $p > 1$, and $p = \sqrt2 \approx 1.414 > 1$. Its value is $\dfrac{1}{p - 1} = \dfrac{1}{\sqrt2 - 1}$, where $p$ is the exponent.

**7.** If $f$ is continuous, then $\displaystyle\int_{-\infty}^{\infty} f(x)\,dx = \lim_{t \to \infty} \int_{-t}^{t} f(x)\,dx$.

**False.** Take $f(x) = x$. Then $\int_{-t}^t x\,dx = 0$ for every $t$, so the symmetric limit is $0$. But $\int_0^\infty x\,dx$ diverges, so by definition $\int_{-\infty}^\infty x\,dx$ diverges. The symmetric limit lets positive and negative infinities cancel. The definition forbids this by requiring both halves to converge on their own. (The symmetric limit has a name, the *Cauchy principal value*, and it does give the right answer when the integral actually converges.)

**8.** The Midpoint Rule is always more accurate than the Trapezoidal Rule.

**False.** The error bounds suggest $M_n$ is *usually* better, but a bound is not a guarantee. Counterexample: on $[0, 2]$ with $n = 1$, let $f$ be a narrow tent, $f(x) = \max(0,\, 1 - 10|x - 1|)$. The exact integral is the area of a triangle, $\tfrac12(0.2)(1) = 0.1$. Then $T_1 = \tfrac{2}{2}[f(0) + f(2)] = 0$ (error $0.1$), while $M_1 = 2f(1) = 2$ (error $1.9$). The midpoint happened to land on the spike.

```plot
{ "title": "True-False 8 — a function where M₁ is worse than T₁", "width": 460, "height": 260, "xRange": [0, 2], "yRange": [0, 1.2], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "Math.max(0, 1 - 10*Math.abs(x - 1))", "label": "y = f(x)"}],
  "fills": [{"polygon": [[0,0],[2,0],[2,1],[0,1]], "color": "#d08a2f", "opacity": 0.15}],
  "points": [{"x": 1, "y": 1, "label": "midpoint value f(1) = 1"}, {"x": 0, "y": 0}, {"x": 2, "y": 0}],
  "annotations": [{"x": 0.35, "y": 0.6, "text": "M₁ rectangle, area 2"}] }
```

**9.** (a) Every elementary function has an elementary derivative. (b) Every elementary function has an elementary antiderivative.

(a) **True.** The sum, product, quotient, chain and inverse-function rules turn derivatives of elementary functions into elementary functions. (b) **False.** $e^{x^2}$, $\dfrac{\sin x}{x}$, $\sin(x^2)$ and $\dfrac{1}{\ln x}$ are elementary, but they have no elementary antiderivatives (Section 7.5). That is why the numerical methods of Section 7.7 matter.

**10.** If $f$ is continuous on $[0, \infty)$ and $\int_1^\infty f(x)\,dx$ converges, then $\int_0^\infty f(x)\,dx$ converges.

**True.** $\int_0^\infty f = \int_0^1 f + \int_1^\infty f$. The first piece is an ordinary definite integral of a continuous function on a closed interval, so it is a finite number. Adding a finite number to a convergent integral keeps it convergent.

**11.** If $f$ is continuous and decreasing on $[1, \infty)$ and $\lim_{x \to \infty} f(x) = 0$, then $\int_1^\infty f(x)\,dx$ converges.

**False.** $f(x) = 1/x$ satisfies all three hypotheses, but $\int_1^\infty \frac{dx}{x} = \lim_{t\to\infty} \ln t = \infty$. Decaying to zero is necessary for convergence, not sufficient: the function has to decay *fast enough*. The same lesson returns in Chapter 11, where the harmonic series diverges even though its terms go to zero.

**12.** If $\int_a^\infty f(x)\,dx$ and $\int_a^\infty g(x)\,dx$ both converge, then $\int_a^\infty [f(x) + g(x)]\,dx$ converges.

**True.** For each $t$, $\int_a^t (f + g) = \int_a^t f + \int_a^t g$, and the limit of a sum is the sum of the limits when both exist.

**13.** If $\int_a^\infty f(x)\,dx$ and $\int_a^\infty g(x)\,dx$ both diverge, then $\int_a^\infty [f(x) + g(x)]\,dx$ diverges.

**False.** With $f(x) = 1/x$ and $g(x) = -1/x$ on $[1, \infty)$, both integrals diverge, but $f + g = 0$ integrates to $0$.

**14.** If $f(x) \le g(x)$ and $\int_0^\infty g(x)\,dx$ diverges, then $\int_0^\infty f(x)\,dx$ also diverges.

**False.** The comparison goes the wrong way: knowing the *bigger* function diverges says nothing about the smaller one. Take $f(x) = e^{-x}$ and $g(x) = 1$. Then $f \le g$, $\int_0^\infty 1\,dx$ diverges, but $\int_0^\infty e^{-x}\,dx = 1$. (Compare Concept Check 8(b), which needs the divergent function to be the *smaller* one.)

---

## How to use this unit

- Questions 3, 4, 5, 8 of the Concept Check are the ones most often tested on exams. Make sure you can write the substitution table, the four partial-fraction shapes and the three error bounds from memory.
- True-False items 5, 7, 11 and 14 are four versions of one lesson: **check that a step is legitimate before you compute.** Look for discontinuities inside the interval, use two independent limits, remember that decay is not convergence, and run comparisons in the right direction.

---

*End of Unit 1 of the Chapter 7 Review. Unit 2 covers the Review Exercises 1–80.*
