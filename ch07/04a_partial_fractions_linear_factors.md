# Section 7.4 — Integration of Rational Functions by Partial Fractions

*Covers pp. 473–477 of the book (PDF pp. 501–505). This unit sets up the general method (divide, factor, decompose) and works through the two linear-factor cases. Examples 1–4.*

---

## The idea: run "adding fractions" backwards

A **rational function** is a ratio of two polynomials. This section shows how to integrate *every* rational function, by splitting it into a sum of simpler fractions, called **partial fractions**, each of which you already know how to integrate.

Start with something you have done since high school. Put $2/(x-1)$ and $1/(x+2)$ over a common denominator:

$$\frac{2}{x-1} - \frac{1}{x+2} = \frac{2(x+2) - (x-1)}{(x-1)(x+2)} = \frac{x+5}{x^2+x-2}$$

Adding fractions destroys information that is useful for integration: the right-hand side has no obvious antiderivative, while each piece on the left is a logarithm. So reverse the procedure:

$$\int \frac{x+5}{x^2+x-2}\,dx = \int \left( \frac{2}{x-1} - \frac{1}{x+2} \right) dx = 2\ln|x-1| - \ln|x+2| + C$$

That is the whole method in one line. Everything that follows is bookkeeping: how to tell what the pieces should look like, and how to find their numerators.

## Proper and improper rational functions

Consider a rational function

$$f(x) = \frac{P(x)}{Q(x)}$$

where $P$ (the numerator) and $Q$ (the denominator) are polynomials. You can express $f$ as a sum of simpler fractions **provided that the degree of $P$ is less than the degree of $Q$**. Such a rational function is called **proper**.

Recall the meaning of degree: if

$$P(x) = a_n x^n + a_{n-1}x^{n-1} + \cdots + a_1 x + a_0$$

where $a_n \neq 0$ (here $a_0, a_1, \dots, a_n$ are the coefficients and $n$ is the highest power that actually appears), then the degree of $P$ is $n$, written $\deg(P) = n$.

If $f$ is **improper**, that is, $\deg(P) \ge \deg(Q)$, then you must take a preliminary step: divide $Q$ into $P$ by long division until you get a remainder $R(x)$ with $\deg(R) < \deg(Q)$. The division statement is

> **Division statement (1).**
> $$f(x) = \frac{P(x)}{Q(x)} = S(x) + \frac{R(x)}{Q(x)}$$
> where $S$ (the quotient) and $R$ (the remainder) are also polynomials, and $\deg(R) < \deg(Q)$.

This is exactly the polynomial version of writing an improper numerical fraction as a mixed number, $\tfrac{17}{5} = 3 + \tfrac{2}{5}$. The polynomial part $S(x)$ integrates by the power rule; all the work is in the proper part $R/Q$.

Sometimes the division is all you need.

### Example 1 — Division is enough

Find $\displaystyle\int \frac{x^3 + x}{x - 1}\,dx$.

*Solution.* The numerator has degree 3 and the denominator degree 1, so the integrand is improper: divide first. Stewart shows the long division in the margin:

$$\begin{array}{r|l} x^3 + 0x^2 + x + 0 & x - 1 \\ \hline -(x^3 - x^2) & x^2 + x + 2 \\ x^2 + x & \\ -(x^2 - x) & \\ 2x + 0 & \\ -(2x - 2) & \\ 2 & \end{array}$$

The quotient is $x^2 + x + 2$ and the remainder is $2$, so

$$\frac{x^3 + x}{x-1} = x^2 + x + 2 + \frac{2}{x-1}$$

You can check this by multiplying back: $(x-1)(x^2+x+2) + 2 = x^3 + x - 2 + 2 = x^3 + x$. Now integrate term by term:

$$\int \frac{x^3 + x}{x - 1}\,dx = \int \left( x^2 + x + 2 + \frac{2}{x-1} \right) dx = \frac{x^3}{3} + \frac{x^2}{2} + 2x + 2\ln|x-1| + C$$

Here the remainder's denominator $x - 1$ is already linear, so nothing more needs splitting.

## Factoring the denominator

The next step is to factor the denominator $Q(x)$ as far as possible. It can be shown (it is a consequence of the Fundamental Theorem of Algebra) that every polynomial $Q$ with real coefficients factors into a product of

- **linear factors**, of the form $ax + b$, and
- **irreducible quadratic factors**, of the form $ax^2 + bx + c$ with $b^2 - 4ac < 0$.

The condition $b^2 - 4ac < 0$ says the discriminant is negative, so the quadratic has no real roots and cannot be split further over the reals. For instance, if $Q(x) = x^4 - 16$, you could factor it as

$$Q(x) = (x^2 - 4)(x^2 + 4) = (x-2)(x+2)(x^2+4)$$

Here $x - 2$ and $x + 2$ are linear and $x^2 + 4$ is irreducible (discriminant $0 - 16 < 0$).

The third step is to express the proper rational function $R(x)/Q(x)$ from Equation 1 as a sum of **partial fractions** of the form

$$\frac{A}{(ax+b)^i} \qquad \text{or} \qquad \frac{Ax + B}{(ax^2 + bx + c)^j}$$

where $A$ and $B$ are constants to be found, and the exponents $i$, $j$ are positive integers up to the multiplicity of the factor in $Q$. A theorem in algebra guarantees that this can always be done. There are four cases, depending on which kinds of factors occur and whether they repeat.

So the recipe is: **(1) divide if improper, (2) factor $Q$, (3) decompose, (4) integrate each piece.** Keep this order; the most common error in this section is decomposing an improper fraction without dividing first, which produces a system of equations with no solution.

## Case I — distinct linear factors

> **Case I.** The denominator $Q(x)$ is a product of distinct linear factors.

This means that you can write

$$Q(x) = (a_1 x + b_1)(a_2 x + b_2) \cdots (a_k x + b_k)$$

where no factor is repeated (and no factor is a constant multiple of another). Each $a_i x + b_i$ is one linear factor, and $k$ is how many there are. In this case the partial fraction theorem states that there exist constants $A_1, A_2, \dots, A_k$ such that

> **Partial fractions, Case I (2).**
> $$\frac{R(x)}{Q(x)} = \frac{A_1}{a_1 x + b_1} + \frac{A_2}{a_2 x + b_2} + \cdots + \frac{A_k}{a_k x + b_k}$$

One unknown constant per linear factor. Each term integrates to a logarithm: $\int \frac{A}{ax+b}\,dx = \frac{A}{a}\ln|ax+b| + C$. Don't forget the $1/a$ from the inner derivative when $a \neq 1$.

### Example 2 — Three distinct linear factors

Evaluate $\displaystyle\int \frac{x^2 + 2x - 1}{2x^3 + 3x^2 - 2x}\,dx$.

*Solution.* The numerator has degree 2 and the denominator degree 3, so the integrand is proper and you don't need to divide. Factor the denominator:

$$2x^3 + 3x^2 - 2x = x(2x^2 + 3x - 2) = x(2x - 1)(x + 2)$$

The denominator has three distinct linear factors, so the decomposition (2) has the form

> **Equation (3).**
> $$\frac{x^2 + 2x - 1}{x(2x-1)(x+2)} = \frac{A}{x} + \frac{B}{2x-1} + \frac{C}{x+2}$$

To find $A$, $B$, and $C$, multiply both sides by the product of the denominators, $x(2x-1)(x+2)$:

> **Equation (4).**
> $$x^2 + 2x - 1 = A(2x-1)(x+2) + Bx(x+2) + Cx(2x-1)$$

Expanding the right side of Equation 4 and collecting powers of $x$:

> **Equation (5).**
> $$x^2 + 2x - 1 = (2A + B + 2C)x^2 + (3A + 2B - C)x - 2A$$

The polynomials in Equation 5 are identical, so their coefficients must be equal. The coefficient of $x^2$ on the right, $2A + B + 2C$, must equal the coefficient of $x^2$ on the left, namely $1$. Likewise the coefficients of $x$ match, and so do the constant terms. That gives the system

$$\begin{aligned} 2A + B + 2C &= 1 \\ 3A + 2B - C &= 2 \\ -2A &= -1 \end{aligned}$$

The last equation gives $A = \tfrac12$ at once. Substituting into the first two: $B + 2C = 0$ and $2B - C = \tfrac12$. From the first, $B = -2C$; then $-4C - C = \tfrac12$, so $C = -\tfrac{1}{10}$ and $B = \tfrac15$. Therefore

$$\int \frac{x^2 + 2x - 1}{2x^3 + 3x^2 - 2x}\,dx = \int \left( \frac12\cdot\frac1x + \frac15\cdot\frac{1}{2x-1} - \frac{1}{10}\cdot\frac{1}{x+2} \right) dx$$

$$= \tfrac12 \ln|x| + \tfrac{1}{10}\ln|2x-1| - \tfrac{1}{10}\ln|x+2| + K$$

In integrating the middle term we made the mental substitution $u = 2x - 1$, which gives $du = 2\,dx$ and $dx = du/2$; that is where $\tfrac15 \cdot \tfrac12 = \tfrac1{10}$ comes from. (Stewart uses $K$ for the constant here because $C$ is already taken by a coefficient.)

Stewart's margin suggests checking your work by taking the three terms to a common denominator and adding them; you should recover the original integrand. That check costs a minute and catches nearly every arithmetic slip.

> **Figure 1 — The integrand of Example 2 and its antiderivative.** Window $-3 \le x \le 3$, $-2 \le y \le 2$. Two curves are drawn: the integrand $f(x) = \dfrac{x^2+2x-1}{2x^3+3x^2-2x}$, with vertical asymptotes at $x = -2$, $x = 0$, and $x = \tfrac12$ (the three zeros of the denominator), and its antiderivative $F(x) = \tfrac12\ln|x| + \tfrac1{10}\ln|2x-1| - \tfrac1{10}\ln|x+2|$ (with $K = 0$), which plunges to $-\infty$ at $x = 0$ and drifts at the other two asymptotes. Stewart asks: which is which? Answer: $F$ is increasing exactly where $f > 0$ and decreasing where $f < 0$; for example on $(\tfrac12, 3)$ the integrand is positive and the antiderivative rises.

```plot
{ "title": "Figure 1 — Example 2: integrand f (blue) and antiderivative F (red)", "width": 480, "height": 320,
  "xRange": [-3, 3], "yRange": [-2, 2], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "(x*x + 2*x - 1)/(2*x*x*x + 3*x*x - 2*x)", "domain": [-3, -2.02], "color": "#1f6fb2", "label": "f"},
    {"fn": "(x*x + 2*x - 1)/(2*x*x*x + 3*x*x - 2*x)", "domain": [-1.98, -0.01], "color": "#1f6fb2"},
    {"fn": "(x*x + 2*x - 1)/(2*x*x*x + 3*x*x - 2*x)", "domain": [0.01, 0.49], "color": "#1f6fb2"},
    {"fn": "(x*x + 2*x - 1)/(2*x*x*x + 3*x*x - 2*x)", "domain": [0.51, 3], "color": "#1f6fb2"},
    {"fn": "0.5*log(abs(x)) + 0.1*log(abs(2*x - 1)) - 0.1*log(abs(x + 2))", "domain": [-3, -2.001], "color": "#24603a", "label": "F"},
    {"fn": "0.5*log(abs(x)) + 0.1*log(abs(2*x - 1)) - 0.1*log(abs(x + 2))", "domain": [-1.999, -0.001], "color": "#24603a"},
    {"fn": "0.5*log(abs(x)) + 0.1*log(abs(2*x - 1)) - 0.1*log(abs(x + 2))", "domain": [0.001, 0.499], "color": "#24603a"},
    {"fn": "0.5*log(abs(x)) + 0.1*log(abs(2*x - 1)) - 0.1*log(abs(x + 2))", "domain": [0.501, 3], "color": "#24603a"}
  ],
  "lines": [
    {"type": "vertical", "x": -2, "color": "#888", "dash": "4 4"},
    {"type": "vertical", "x": 0.5, "color": "#888", "dash": "4 4"}
  ] }
```

> **Note (an alternative method for the coefficients).** Equation 4 is an *identity*: it is true for every value of $x$. So choose values of $x$ that make most terms vanish. Putting $x = 0$ in Equation 4 kills the second and third terms on the right and leaves $-2A = -1$, so $A = \tfrac12$. Likewise $x = \tfrac12$ gives $5B/4 = \tfrac14$, and $x = -2$ gives $10C = -1$, so $B = \tfrac15$ and $C = -\tfrac1{10}$.
>
> (You may object that Equation 3 is not valid for $x = 0, \tfrac12$, or $-2$, so why should Equation 4 be valid for those values? In fact Equation 4 is true for *all* $x$, even $x = 0, \tfrac12$, and $-2$. See Exercise 69 for the reason: two polynomials that agree everywhere except at finitely many points agree everywhere, by continuity.)

This "plug in the roots" trick is often called the **Heaviside cover-up method** in engineering courses: to find the coefficient of $\frac{1}{x - r}$, cover that factor in the original denominator and evaluate what remains at $x = r$. It is the fastest route in Case I, and you will meet it again with Laplace transforms in differential equations.

### Example 3 — The formula for $\int dx/(x^2 - a^2)$

Find $\displaystyle\int \frac{dx}{x^2 - a^2}$, where $a \neq 0$.

*Solution.* The denominator is a difference of squares, so the method of partial fractions gives

$$\frac{1}{x^2 - a^2} = \frac{1}{(x-a)(x+a)} = \frac{A}{x-a} + \frac{B}{x+a}$$

and therefore, clearing denominators,

$$A(x+a) + B(x-a) = 1$$

Using the method of the preceding note, put $x = a$ in this equation: $A(2a) = 1$, so $A = 1/(2a)$. Put $x = -a$: $B(-2a) = 1$, so $B = -1/(2a)$. Thus

$$\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\int \left( \frac{1}{x-a} - \frac{1}{x+a} \right) dx = \frac{1}{2a}\big(\ln|x-a| - \ln|x+a|\big) + C$$

Since $\ln x - \ln y = \ln(x/y)$, you can write the integral as

> **Formula (6).**
> $$\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C$$
> Here $a$ is any nonzero constant and $C$ is the constant of integration.

See Exercises 55–56 for ways of using Formula 6: after completing the square, many quadratics with real roots turn into $u^2 - a^2$. Compare it with Formula 10 in the next unit, $\int dx/(x^2 + a^2)$, which gives an inverse tangent instead. The sign in the denominator decides between a logarithm and an arctangent.

## Case II — repeated linear factors

> **Case II.** $Q(x)$ is a product of linear factors, some of which are repeated.

Suppose the first linear factor $(a_1 x + b_1)$ is repeated $r$ times; that is, $(a_1 x + b_1)^r$ occurs in the factorization of $Q(x)$. Then instead of the single term $A_1/(a_1 x + b_1)$ in Equation 2, you would use

> **Partial fractions for a repeated linear factor (7).**
> $$\frac{A_1}{a_1 x + b_1} + \frac{A_2}{(a_1 x + b_1)^2} + \cdots + \frac{A_r}{(a_1 x + b_1)^r}$$
> where $r$ is the multiplicity of the factor and $A_1, \dots, A_r$ are constants.

One term for every power from 1 up to $r$; skipping the lower powers is the classic mistake. By way of illustration, you could write

$$\frac{x^3 - x + 1}{x^2(x-1)^3} = \frac{A}{x} + \frac{B}{x^2} + \frac{C}{x-1} + \frac{D}{(x-1)^2} + \frac{E}{(x-1)^3}$$

Count the unknowns: five, which equals the degree of the denominator. That count always matches, and it is a quick check that you have written the right form. The higher-power terms integrate by the power rule rather than to logarithms: $\int (x-1)^{-2}\,dx = -(x-1)^{-1} + C$.

Stewart prefers to work out a simpler example in detail.

### Example 4 — Divide, then a repeated factor

Find $\displaystyle\int \frac{x^4 - 2x^2 + 4x + 1}{x^3 - x^2 - x + 1}\,dx$.

*Solution.* The first step is to divide, since the numerator has degree 4 and the denominator degree 3. Long division gives quotient $x + 1$ and remainder $4x$ (check: $(x+1)(x^3 - x^2 - x + 1) = x^4 - 2x^2 + 1$, and adding $4x$ restores the numerator):

$$\frac{x^4 - 2x^2 + 4x + 1}{x^3 - x^2 - x + 1} = x + 1 + \frac{4x}{x^3 - x^2 - x + 1}$$

The second step is to factor the denominator $Q(x) = x^3 - x^2 - x + 1$. Since $Q(1) = 0$, you know that $x - 1$ is a factor (Factor Theorem), and you obtain

$$x^3 - x^2 - x + 1 = (x-1)(x^2 - 1) = (x-1)(x-1)(x+1) = (x-1)^2(x+1)$$

(Factoring by grouping works too: $x^2(x-1) - (x-1)$.) Since the linear factor $x - 1$ occurs twice, the decomposition is

$$\frac{4x}{(x-1)^2(x+1)} = \frac{A}{x-1} + \frac{B}{(x-1)^2} + \frac{C}{x+1}$$

Multiplying by the least common denominator, $(x-1)^2(x+1)$, you get

> **Equation (8).**
> $$4x = A(x-1)(x+1) + B(x+1) + C(x-1)^2 = (A + C)x^2 + (B - 2C)x + (-A + B + C)$$

Now equate coefficients:

$$\begin{aligned} A + C &= 0 \\ B - 2C &= 4 \\ -A + B + C &= 0 \end{aligned}$$

Solving: from the first, $A = -C$; the third becomes $C + B + C = 0$, so $B = -2C$; then the second gives $-2C - 2C = 4$, so $C = -1$, and hence $A = 1$, $B = 2$.

Stewart's margin shows the faster route through Equation 8: put $x = 1$ to get $4 = 2B$, so $B = 2$; put $x = -1$ to get $-4 = 4C$, so $C = -1$; put $x = 0$ to get $0 = -A + B + C$, so $A = B + C = 1$. With a repeated factor, plugging in roots finds the top-power coefficient and the other linear factors, but you need one extra value (any convenient $x$) for the rest.

So

$$\int \frac{x^4 - 2x^2 + 4x + 1}{x^3 - x^2 - x + 1}\,dx = \int \left[ x + 1 + \frac{1}{x-1} + \frac{2}{(x-1)^2} - \frac{1}{x+1} \right] dx$$

$$= \frac{x^2}{2} + x + \ln|x-1| - \frac{2}{x-1} - \ln|x+1| + K$$

$$= \frac{x^2}{2} + x - \frac{2}{x-1} + \ln\left|\frac{x-1}{x+1}\right| + K$$

Notice the term $2/(x-1)^2$ produced $-2/(x-1)$, not a logarithm. Only first powers of linear factors give logs.

**Why this matters beyond the textbook.** Partial fractions are the standard tool whenever a rate is a ratio of polynomials: the logistic equation $dP/dt = kP(1 - P/M)$ in Chapter 9 separates into $\int \frac{dP}{P(M-P)}$, a Case I integral; inverting Laplace transforms in control theory and circuit analysis is partial fractions; and in probability, decomposing generating functions like $\frac{1}{(1-x)(1-2x)}$ into simple fractions gives closed formulas for the coefficients.

---

*End of Unit 1 of Section 7.4. Unit 2 covers Cases III and IV (irreducible quadratic factors), Examples 5–8, and rationalizing substitutions (Example 9).*
