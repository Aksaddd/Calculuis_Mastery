# Section 7.4 — Quadratic Factors and Rationalizing Substitutions

*Covers pp. 478–481 of the book (PDF pp. 506–509). This unit finishes the four cases of partial fractions (irreducible quadratic factors, single and repeated) and then shows how a substitution can turn some non-rational integrands into rational ones. Examples 5–9.*

---

## Case III — irreducible quadratic factors, none repeated

> **Case III.** $Q(x)$ contains irreducible quadratic factors, none of which is repeated.

If $Q(x)$ has the factor $ax^2 + bx + c$, where $b^2 - 4ac < 0$ (so the quadratic has no real roots), then, in addition to the partial fractions in Equations 2 and 7, the expression for $R(x)/Q(x)$ will have a term of the form

> **Partial fraction for an irreducible quadratic (9).**
> $$\frac{Ax + B}{ax^2 + bx + c}$$
> where $A$ and $B$ are constants to be determined and $a$, $b$, $c$ are the coefficients of the quadratic factor.

The numerator is linear, not constant: the rule of thumb is that the numerator of each partial fraction has degree one less than the factor beneath it. For instance, the function $f(x) = x/[(x-2)(x^2+1)(x^2+4)]$ has a decomposition of the form

$$\frac{x}{(x-2)(x^2+1)(x^2+4)} = \frac{A}{x-2} + \frac{Bx + C}{x^2+1} + \frac{Dx + E}{x^2+4}$$

Again five unknowns for a denominator of degree five.

A term like (9) is integrated by completing the square and using the formula

> **Formula (10).**
> $$\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\tan^{-1}\!\left(\frac{x}{a}\right) + C$$
> Here $a > 0$ is a constant (the square root of the constant term) and $C$ is the constant of integration.

You can verify (10) by the substitution $x = a\tan\theta$, or just by differentiating the right side.

### Example 5 — One linear and one irreducible quadratic factor

Evaluate $\displaystyle\int \frac{2x^2 - x + 4}{x^3 + 4x}\,dx$.

*Solution.* The integrand is proper. Since $x^3 + 4x = x(x^2 + 4)$ can't be factored further ($x^2 + 4$ has discriminant $-16 < 0$), write

$$\frac{2x^2 - x + 4}{x(x^2+4)} = \frac{A}{x} + \frac{Bx + C}{x^2 + 4}$$

Multiplying by $x(x^2 + 4)$:

$$2x^2 - x + 4 = A(x^2 + 4) + (Bx + C)x = (A + B)x^2 + Cx + 4A$$

Equating coefficients:

$$A + B = 2 \qquad C = -1 \qquad 4A = 4$$

Thus $A = 1$, $B = 1$, and $C = -1$, and so

$$\int \frac{2x^2 - x + 4}{x^3 + 4x}\,dx = \int \left( \frac1x + \frac{x - 1}{x^2 + 4} \right) dx$$

To integrate the second term, split it into two parts:

$$\int \frac{x - 1}{x^2 + 4}\,dx = \int \frac{x}{x^2 + 4}\,dx - \int \frac{1}{x^2 + 4}\,dx$$

Make the substitution $u = x^2 + 4$ in the first of these, so that $du = 2x\,dx$; it becomes $\tfrac12\int du/u$. Evaluate the second by Formula 10 with $a = 2$:

$$\int \frac{2x^2 - x + 4}{x(x^2+4)}\,dx = \int \frac1x\,dx + \int \frac{x}{x^2+4}\,dx - \int \frac{1}{x^2+4}\,dx$$

$$= \ln|x| + \tfrac12\ln(x^2 + 4) - \tfrac12\tan^{-1}(x/2) + K$$

No absolute value is needed in $\ln(x^2+4)$ because $x^2 + 4 > 0$ always. The split "numerator = (multiple of the derivative of the denominator) + constant" is the key move for every Case III term: the first piece is a log, the second an arctangent.

### Example 6 — An irreducible quadratic with a linear term

Evaluate $\displaystyle\int \frac{4x^2 - 3x + 2}{4x^2 - 4x + 3}\,dx$.

*Solution.* The degree of the numerator is not less than the degree of the denominator, so divide first:

$$\frac{4x^2 - 3x + 2}{4x^2 - 4x + 3} = 1 + \frac{x - 1}{4x^2 - 4x + 3}$$

Notice that the quadratic $4x^2 - 4x + 3$ is irreducible, because its discriminant is $b^2 - 4ac = 16 - 48 = -32 < 0$. So it can't be factored, and no partial-fraction splitting is needed: the remainder is already a single Case III term.

To integrate, complete the square in the denominator:

$$4x^2 - 4x + 3 = (2x - 1)^2 + 2$$

This suggests the substitution $u = 2x - 1$. Then $du = 2\,dx$ and $x = \tfrac12(u + 1)$, so

$$\int \frac{4x^2 - 3x + 2}{4x^2 - 4x + 3}\,dx = \int \left( 1 + \frac{x - 1}{4x^2 - 4x + 3} \right) dx$$

$$= x + \tfrac12 \int \frac{\tfrac12(u + 1) - 1}{u^2 + 2}\,du = x + \tfrac14 \int \frac{u - 1}{u^2 + 2}\,du$$

$$= x + \tfrac14 \int \frac{u}{u^2 + 2}\,du - \tfrac14 \int \frac{1}{u^2 + 2}\,du$$

$$= x + \tfrac18\ln(u^2 + 2) - \frac14\cdot\frac{1}{\sqrt2}\tan^{-1}\!\left(\frac{u}{\sqrt2}\right) + C$$

$$= x + \tfrac18\ln(4x^2 - 4x + 3) - \frac{1}{4\sqrt2}\tan^{-1}\!\left(\frac{2x - 1}{\sqrt2}\right) + C$$

In the last integral Formula 10 was used with $a = \sqrt2$. Note that $u^2 + 2 = (2x-1)^2 + 2 = 4x^2 - 4x + 3$ when you substitute back.

> **Note (the general procedure for an irreducible quadratic term).** Example 6 illustrates how to integrate any partial fraction of the form
> $$\frac{Ax + B}{ax^2 + bx + c} \qquad \text{where } b^2 - 4ac < 0$$
> Complete the square in the denominator and then make a substitution that brings the integral into the form
> $$\int \frac{Cu + D}{u^2 + a^2}\,du = C\int \frac{u}{u^2 + a^2}\,du + D\int \frac{1}{u^2 + a^2}\,du$$
> where $C$ and $D$ are the new constants produced by the substitution. The first integral is a logarithm, $\tfrac{C}{2}\ln(u^2 + a^2)$, and the second is expressed in terms of $\tan^{-1}$.

## Case IV — a repeated irreducible quadratic factor

> **Case IV.** $Q(x)$ contains a repeated irreducible quadratic factor.

If $Q(x)$ has the factor $(ax^2 + bx + c)^r$, where $b^2 - 4ac < 0$, then instead of the single partial fraction (9), the sum

> **Partial fractions for a repeated quadratic factor (11).**
> $$\frac{A_1 x + B_1}{ax^2 + bx + c} + \frac{A_2 x + B_2}{(ax^2 + bx + c)^2} + \cdots + \frac{A_r x + B_r}{(ax^2 + bx + c)^r}$$
> where $r$ is the multiplicity of the quadratic factor and the $A_i$, $B_i$ are constants,

occurs in the decomposition of $R(x)/Q(x)$. Each of the terms in (11) can be integrated by first completing the square. It is the quadratic analogue of (7): one term for each power, each with a linear numerator. The higher powers usually need a trigonometric substitution ($u = a\tan\theta$, Section 7.3) for the constant part of the numerator.

### Example 7 — Writing out the form

Write out the form of the partial fraction decomposition of the function

$$\frac{x^3 + x^2 + 1}{x(x-1)(x^2 + x + 1)(x^2 + 1)^3}$$

*Solution.* The factors are: $x$ and $x - 1$ (distinct linear, Case I); $x^2 + x + 1$ (irreducible, discriminant $1 - 4 < 0$, appearing once, Case III); and $x^2 + 1$ (irreducible, cubed, Case IV). So

$$\frac{x^3 + x^2 + 1}{x(x-1)(x^2 + x + 1)(x^2 + 1)^3} = \frac{A}{x} + \frac{B}{x - 1} + \frac{Cx + D}{x^2 + x + 1} + \frac{Ex + F}{x^2 + 1} + \frac{Gx + H}{(x^2 + 1)^2} + \frac{Ix + J}{(x^2 + 1)^3}$$

Ten unknowns, matching the degree $1 + 1 + 2 + 6 = 10$ of the denominator.

> **Note (computer algebra).** Working out these ten coefficients by hand would be extremely tedious. A computer algebra system does it instantly: in Maple the command is `convert(f, parfrac, x)`, in Mathematica `Apart[f]`. They give
> $$A = -1,\quad B = \tfrac18,\quad C = D = -1,\quad E = \tfrac{15}{8},\quad F = -\tfrac18,\quad G = H = \tfrac34,\quad I = -\tfrac12,\quad J = \tfrac12$$

You can confirm two of these with the cover-up trick: at $x = 0$ the rest of the fraction is $\frac{1}{(-1)(1)(1)} = -1 = A$, and at $x = 1$ it is $\frac{3}{(1)(3)(8)} = \frac18 = B$. (Python's SymPy does the same job with `apart(f)`.)

### Example 8 — A repeated quadratic factor, worked through

Evaluate $\displaystyle\int \frac{1 - x + 2x^2 - x^3}{x(x^2 + 1)^2}\,dx$.

*Solution.* The integrand is proper (degree 3 over degree 5). The form of the decomposition is

$$\frac{1 - x + 2x^2 - x^3}{x(x^2+1)^2} = \frac{A}{x} + \frac{Bx + C}{x^2 + 1} + \frac{Dx + E}{(x^2 + 1)^2}$$

Multiplying by $x(x^2 + 1)^2$, you have

$$-x^3 + 2x^2 - x + 1 = A(x^2 + 1)^2 + (Bx + C)x(x^2 + 1) + (Dx + E)x$$

$$= A(x^4 + 2x^2 + 1) + B(x^4 + x^2) + C(x^3 + x) + Dx^2 + Ex$$

$$= (A + B)x^4 + Cx^3 + (2A + B + D)x^2 + (C + E)x + A$$

Equating coefficients gives the system

$$A + B = 0 \qquad C = -1 \qquad 2A + B + D = 2 \qquad C + E = -1 \qquad A = 1$$

which has the solution $A = 1$, $B = -1$, $C = -1$, $D = 1$, and $E = 0$. Thus

$$\int \frac{1 - x + 2x^2 - x^3}{x(x^2+1)^2}\,dx = \int \left( \frac1x - \frac{x + 1}{x^2 + 1} + \frac{x}{(x^2 + 1)^2} \right) dx$$

$$= \int \frac{dx}{x} - \int \frac{x}{x^2 + 1}\,dx - \int \frac{dx}{x^2 + 1} + \int \frac{x\,dx}{(x^2 + 1)^2}$$

$$= \ln|x| - \tfrac12\ln(x^2 + 1) - \tan^{-1}x - \frac{1}{2(x^2 + 1)} + K$$

In the second and fourth terms the mental substitution $u = x^2 + 1$ was made: the fourth becomes $\tfrac12\int u^{-2}\,du = -\tfrac{1}{2u}$. Because $E = 0$ here, no trigonometric substitution was needed; if $E$ had been nonzero you would face $\int dx/(x^2+1)^2$, which yields to $x = \tan\theta$.

## Spotting a shortcut

Partial fractions always work, but they are not always the fastest route. For instance, the integral

$$\int \frac{x^2 + 1}{x(x^2 + 3)}\,dx$$

could be evaluated by the method of Case III, but it's much easier to observe that if $u = x(x^2 + 3) = x^3 + 3x$, then $du = (3x^2 + 3)\,dx = 3(x^2+1)\,dx$, and so

$$\int \frac{x^2 + 1}{x(x^2 + 3)}\,dx = \tfrac13\ln|x^3 + 3x| + C$$

Before decomposing, always glance at whether the numerator is (a multiple of) the derivative of the denominator. That check takes two seconds.

## Rationalizing substitutions

Some nonrational functions can be changed into rational functions by means of appropriate substitutions. In particular, when an integrand contains an expression of the form $\sqrt[n]{g(x)}$, the substitution $u = \sqrt[n]{g(x)}$ may be effective. Here $n$ is the index of the root and $g$ is the function under it. Other instances (such as $u = e^x$, $u = \tan x$, and the Weierstrass substitution $t = \tan(x/2)$) appear in the exercises.

### Example 9 — Removing a square root

Evaluate $\displaystyle\int \frac{\sqrt{x + 4}}{x}\,dx$.

*Solution.* Let $u = \sqrt{x + 4}$. Then $u^2 = x + 4$, so $x = u^2 - 4$ and $dx = 2u\,du$. Therefore

$$\int \frac{\sqrt{x + 4}}{x}\,dx = \int \frac{u}{u^2 - 4}\,2u\,du = 2\int \frac{u^2}{u^2 - 4}\,du = 2\int \left( 1 + \frac{4}{u^2 - 4} \right) du$$

(The last step is the division $u^2 \div (u^2 - 4)$: the integrand in $u$ was improper.) You can evaluate this either by factoring $u^2 - 4$ as $(u - 2)(u + 2)$ and using partial fractions, or by using Formula 6 with $a = 2$:

$$\int \frac{\sqrt{x + 4}}{x}\,dx = 2\int du + 8\int \frac{du}{u^2 - 4} = 2u + 8\cdot\frac{1}{2\cdot2}\ln\left|\frac{u - 2}{u + 2}\right| + C$$

$$= 2\sqrt{x + 4} + 2\ln\left|\frac{\sqrt{x + 4} - 2}{\sqrt{x + 4} + 2}\right| + C$$

The pattern is general: after a rationalizing substitution you are back in the world of this section, so divide, factor, decompose, integrate.

## Summary: the complete algorithm

| Step | What you do | Watch out for |
|---|---|---|
| 1. Divide | If $\deg P \ge \deg Q$, long-divide to get $S + R/Q$ | Skipping this makes the coefficient system unsolvable |
| 2. Factor | Split $Q$ into linear and irreducible quadratic factors | Check discriminants: $b^2 - 4ac < 0$ means irreducible |
| 3. Decompose | $A/(ax+b)^i$ per linear power, $(Ax+B)/(\text{quad})^j$ per quadratic power | Include every power up to the multiplicity |
| 4. Solve | Equate coefficients, or plug in convenient $x$ values | The number of unknowns equals $\deg Q$ |
| 5. Integrate | Logs, power rule, $\tan^{-1}$ after completing the square | Factor $1/a$ from inner derivatives |

---

*End of Unit 2 of Section 7.4. Unit 3 gives the full set of Exercises 1–70.*
