# Section 7.5 — Strategy for Integration

*Covers pp. 483–488 of the book (PDF pp. 511–516). Sections 7.1–7.4 each taught one technique in isolation; this unit is about the harder skill of looking at an unlabelled integral and deciding which technique to reach for. It collects the basic formulas, lays out Stewart's four-step strategy, runs it on Examples 1–5, and ends with the sobering fact that many perfectly nice functions have no elementary antiderivative.*

---

## Why a strategy is needed

Differentiation is mechanical: the outermost operation in a formula tells you which rule to apply, and you keep going until nothing is left. Integration has no such guarantee. Up to now the exercise sets told you the method in advance (substitution in 5.5, parts in 7.1, partial fractions in 7.4). Real problems, and exam problems, arrive without a label. The exercises in this section are deliberately mixed, and the real skill being tested is *recognition*: which method is this integral asking for?

There is no algorithm that always works, but there is a reliable order in which to ask questions. Before that, you need the raw material: a set of formulas you know without looking up.

## The basic formulas

Stewart collects the integrals from earlier lists together with several new ones from this chapter. Learn these until they are automatic; the ones with an asterisk can be skipped because they are easy to rebuild (Formula 19 from partial fractions, Formula 20 from a trigonometric substitution).

**Table of Integration Formulas — constants of integration omitted.** In every row $x$ is the variable of integration, $n$ is a real exponent, $a$ is a constant (with $a > 0$, $a \neq 1$ in Formula 4 and $a > 0$ in 17–20), $\ln$ is the natural logarithm, and $\tan^{-1}$, $\sin^{-1}$ are the inverse tangent and inverse sine.

| # | Formula | # | Formula |
|---|---|---|---|
| 1 | $\displaystyle\int x^n\,dx = \frac{x^{n+1}}{n+1}\quad (n \neq -1)$ | 2 | $\displaystyle\int \frac{1}{x}\,dx = \ln\lvert x\rvert$ |
| 3 | $\displaystyle\int e^x\,dx = e^x$ | 4 | $\displaystyle\int a^x\,dx = \frac{a^x}{\ln a}$ |
| 5 | $\displaystyle\int \sin x\,dx = -\cos x$ | 6 | $\displaystyle\int \cos x\,dx = \sin x$ |
| 7 | $\displaystyle\int \sec^2 x\,dx = \tan x$ | 8 | $\displaystyle\int \csc^2 x\,dx = -\cot x$ |
| 9 | $\displaystyle\int \sec x\tan x\,dx = \sec x$ | 10 | $\displaystyle\int \csc x\cot x\,dx = -\csc x$ |
| 11 | $\displaystyle\int \sec x\,dx = \ln\lvert \sec x + \tan x\rvert$ | 12 | $\displaystyle\int \csc x\,dx = \ln\lvert \csc x - \cot x\rvert$ |
| 13 | $\displaystyle\int \tan x\,dx = \ln\lvert \sec x\rvert$ | 14 | $\displaystyle\int \cot x\,dx = \ln\lvert \sin x\rvert$ |
| 15 | $\displaystyle\int \sinh x\,dx = \cosh x$ | 16 | $\displaystyle\int \cosh x\,dx = \sinh x$ |
| 17 | $\displaystyle\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\tan^{-1}\!\left(\frac{x}{a}\right)$ | 18 | $\displaystyle\int \frac{dx}{\sqrt{a^2 - x^2}} = \sin^{-1}\!\left(\frac{x}{a}\right)$ |
| *19 | $\displaystyle\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left\lvert \frac{x - a}{x + a}\right\rvert$ | *20 | $\displaystyle\int \frac{dx}{\sqrt{x^2 \pm a^2}} = \ln\left\lvert x + \sqrt{x^2 \pm a^2}\right\rvert$ |

A few remarks that save marks:

- Formula 2 has the absolute value; Formula 1 explicitly excludes $n = -1$, which is exactly the case Formula 2 covers.
- The sign pattern in 5–10 mirrors differentiation: every "co-" function (cosine, cotangent, cosecant) picks up a minus sign.
- Formulas 11 and 13 are worth committing to memory even though they look odd. 11 came from the trick of multiplying by $(\sec x + \tan x)/(\sec x + \tan x)$ in Section 7.2, and 13 is $\int \sin x/\cos x\,dx$ with $u = \cos x$.
- In 17 and 18 the constant $a$ matters: forgetting the factor $1/a$ in 17 is the most common slip in this table.

## The four-step strategy

If an integral does not match a formula on sight, work through these steps in order.

### Step 1 — Simplify the integrand if possible

Algebra or a trigonometric identity often turns a forbidding integrand into an obvious one. Three illustrations:

Expand a product of powers of $x$:

$$\int \sqrt{x}\,\left(1 + \sqrt{x}\right)dx = \int \left(\sqrt{x} + x\right)dx$$

Rewrite in sines and cosines (here $\theta$ is the variable of integration):

$$\int \frac{\tan\theta}{\sec^2\theta}\,d\theta = \int \frac{\sin\theta}{\cos\theta}\,\cos^2\theta\,d\theta = \int \sin\theta\cos\theta\,d\theta = \frac{1}{2}\int \sin 2\theta\,d\theta$$

Expand a square and use $\sin^2 x + \cos^2 x = 1$:

$$\int (\sin x + \cos x)^2\,dx = \int \left(\sin^2 x + 2\sin x\cos x + \cos^2 x\right)dx = \int (1 + 2\sin x\cos x)\,dx$$

Each of these is now a one-line integral. The lesson: before reaching for heavy machinery, spend ten seconds asking whether the integrand can be rewritten.

### Step 2 — Look for an obvious substitution

Scan for an inner function $u = g(x)$ whose derivative $du = g'(x)\,dx$ also appears in the integrand, up to a constant factor. In

$$\int \frac{x}{x^2 - 1}\,dx$$

the denominator $u = x^2 - 1$ has $du = 2x\,dx$, and $x\,dx$ is sitting in the numerator. So substitution gives $\tfrac12\ln\lvert x^2 - 1\rvert + C$ immediately. Partial fractions would also work (the integrand is rational), but it is far more labour for the same answer. This is the general point of Step 2: it comes *before* the classification in Step 3 because an obvious substitution almost always beats the "official" method for the integrand's type.

### Step 3 — Classify the integrand by its form

If Steps 1 and 2 did not finish the job, look at what kind of function $f(x)$ is.

**(a) Trigonometric functions.** Products of powers of $\sin x$ and $\cos x$, of $\tan x$ and $\sec x$, or of $\cot x$ and $\csc x$: use the substitution strategies of Section 7.2 (save one factor, convert the rest with a Pythagorean identity; or use half-angle formulas when both powers are even).

**(b) Rational functions.** Use the partial-fraction procedure of Section 7.4, starting with long division if the degree of the numerator is at least that of the denominator.

**(c) Integration by parts.** If $f(x)$ is a power of $x$ (or a polynomial) times a transcendental function (trigonometric, exponential or logarithmic), try parts with $u$ and $dv$ chosen as advised in Section 7.1: let $u$ be the factor that simplifies on differentiation. Most of the integrals in Exercises 7.1 are of this type.

**(d) Radicals.** Certain radicals call for specific substitutions:

1. If $\sqrt{\pm x^2 \pm a^2}$ occurs (with $a$ a positive constant), use the trigonometric substitution from the table in Section 7.3: $x = a\sin\theta$ for $\sqrt{a^2 - x^2}$, $x = a\tan\theta$ for $\sqrt{a^2 + x^2}$, $x = a\sec\theta$ for $\sqrt{x^2 - a^2}$.
2. If $\sqrt[n]{ax + b}$ occurs (with $a$, $b$ constants and $n$ a positive integer), use the rationalizing substitution $u = \sqrt[n]{ax + b}$. More generally this sometimes works for $\sqrt[n]{g(x)}$, i.e. set $u$ equal to the whole radical.

### Step 4 — Try again

If none of that worked, remember that at bottom there are only two integration methods, substitution and parts. Everything else (trigonometric integrals, trigonometric substitution, partial fractions) is these two plus algebra.

**(a) Try substitution.** Even when nothing is obvious, some ingenuity (or desperation) may suggest a $u$ that simplifies things. A good habit: try $u$ = "the most complicated piece".

**(b) Try parts.** Parts is usually applied to products as in 3(c), but it also works on single functions. Section 7.1 used it on $\tan^{-1}x$, $\sin^{-1}x$ and $\ln x$, all inverse functions; take $u = $ the function and $dv = dx$.

**(c) Manipulate the integrand.** Heavier algebra than Step 1: rationalizing a denominator, multiplying by a conjugate, a clever identity. For example, multiply by the conjugate of $1 - \cos x$:

$$\int \frac{dx}{1 - \cos x} = \int \frac{1}{1 - \cos x}\cdot\frac{1 + \cos x}{1 + \cos x}\,dx = \int \frac{1 + \cos x}{1 - \cos^2 x}\,dx$$

$$= \int \frac{1 + \cos x}{\sin^2 x}\,dx = \int \left(\csc^2 x + \frac{\cos x}{\sin^2 x}\right)dx$$

The first piece is Formula 8; the second yields to $u = \sin x$. The result is $-\cot x - \csc x + C$. The conjugate trick works because $1 - \cos^2 x$ collapses to a single power of $\sin x$, the same reason it works with $\sec x \pm \tan x$ and $\csc x \pm \cot x$.

**(d) Relate the problem to previous problems.** With experience, you start recognising an integral as a relative of one you have already done, or you can rewrite it in terms of one. For instance $\int \tan^2 x\sec x\,dx$ looks hard, but with $\tan^2 x = \sec^2 x - 1$,

$$\int \tan^2 x\sec x\,dx = \int \sec^3 x\,dx - \int \sec x\,dx$$

and $\int \sec^3 x\,dx$ was already worked out (Example 8 in Section 7.2), while $\int \sec x\,dx$ is Formula 11. Keeping a mental (or physical) list of solved "building block" integrals pays off here.

**(e) Use several methods.** Some integrals need two or three techniques in a row: a substitution followed by another substitution, or a substitution that produces something you then do by parts. Example 2 below is a typical chain.

## Examples

In these examples Stewart only indicates the method of attack and does not carry the integral through, because the point is the *choice*. I add the finished computation after his reasoning so you can check your own follow-through.

### Example 1 — A trigonometric integral, two ways

$$\int \frac{\tan^3 x}{\cos^3 x}\,dx$$

*Solution.* Step 1: since $1/\cos x = \sec x$, rewrite the integral as

$$\int \frac{\tan^3 x}{\cos^3 x}\,dx = \int \tan^3 x\,\sec^3 x\,dx$$

This is $\int \tan^m x\sec^n x\,dx$ with $m$ (the power of tangent) odd, so the Section 7.2 rule applies: save a factor $\sec x\tan x$ and convert the remaining even power of $\tan x$ to secants.

Alternatively, Step 1 could have gone all the way to sines and cosines:

$$\int \frac{\tan^3 x}{\cos^3 x}\,dx = \int \frac{\sin^3 x}{\cos^3 x}\cdot\frac{1}{\cos^3 x}\,dx = \int \frac{\sin^3 x}{\cos^6 x}\,dx$$

Now substitute $u = \cos x$, so $du = -\sin x\,dx$. Write $\sin^3 x = \sin^2 x\cdot\sin x = (1 - \cos^2 x)\sin x$:

$$\int \frac{\sin^3 x}{\cos^6 x}\,dx = \int \frac{1 - \cos^2 x}{\cos^6 x}\,\sin x\,dx = \int \frac{1 - u^2}{u^6}\,(-du)$$

$$= \int \frac{u^2 - 1}{u^6}\,du = \int \left(u^{-4} - u^{-6}\right)du$$

*Finishing it.* By the power rule (Formula 1),

$$\int \left(u^{-4} - u^{-6}\right)du = -\frac{u^{-3}}{3} + \frac{u^{-5}}{5} + C = \frac{1}{5}\sec^5 x - \frac{1}{3}\sec^3 x + C$$

using $1/u = 1/\cos x = \sec x$. The first route gives the same thing: $\int (\sec^2 x - 1)\sec^2 x\,(\sec x\tan x)\,dx$ with $w = \sec x$ becomes $\int (w^4 - w^2)\,dw = \tfrac15 w^5 - \tfrac13 w^3 + C$. Check by differentiating: $\sec^5 x\tan x - \sec^3 x\tan x = \sec^3 x\tan x(\sec^2 x - 1) = \sec^3 x\tan^3 x$. ✓

The takeaway: converting everything to sines and cosines is never wrong, merely sometimes slower. When you can't remember the special tan/sec rules, it is a safe fallback.

### Example 2 — Rationalize, then integrate by parts

$$\int e^{\sqrt{x}}\,dx$$

*Solution.* The radical $\sqrt{x}$ is case (ii) of Step 3(d) with $n = 2$, $a = 1$, $b = 0$, so substitute $u = \sqrt{x}$. Then $x = u^2$ and $dx = 2u\,du$, giving

$$\int e^{\sqrt{x}}\,dx = 2\int u\,e^u\,du$$

The new integrand is a power of $u$ times the transcendental function $e^u$, which is exactly the shape of Step 3(c): integrate by parts.

*Finishing it.* With $U = u$, $dV = e^u\,du$ (so $dU = du$, $V = e^u$):

$$2\int u e^u\,du = 2\left(u e^u - \int e^u\,du\right) = 2(u - 1)e^u + C = 2\left(\sqrt{x} - 1\right)e^{\sqrt{x}} + C$$

This is Step 4(e) in action: one substitution to remove the radical, then parts. Notice that neither method alone would have done it.

### Example 3 — A rational function: divide first

$$\int \frac{x^5 + 1}{x^3 - 3x^2 - 10x}\,dx$$

*Solution.* No simplification or obvious substitution is visible, so Steps 1 and 2 are out. The integrand is a rational function, so Step 3(b) says to use partial fractions, remembering that the first move is long division because the numerator has degree 5 and the denominator degree 3.

*Finishing it.* Long division gives

$$\frac{x^5 + 1}{x^3 - 3x^2 - 10x} = x^2 + 3x + 19 + \frac{87x^2 + 190x + 1}{x^3 - 3x^2 - 10x}$$

The denominator factors as $x(x - 5)(x + 2)$. Write

$$\frac{87x^2 + 190x + 1}{x(x - 5)(x + 2)} = \frac{A}{x} + \frac{B}{x - 5} + \frac{C}{x + 2}$$

where $A$, $B$, $C$ are constants to be found. Clearing denominators and substituting the roots ("cover-up"): at $x = 0$, $A = \dfrac{1}{(-5)(2)} = -\dfrac{1}{10}$; at $x = 5$, $B = \dfrac{87\cdot 25 + 950 + 1}{5\cdot 7} = \dfrac{3126}{35}$; at $x = -2$, $C = \dfrac{348 - 380 + 1}{(-2)(-7)} = -\dfrac{31}{14}$. (Check: $A + B + C = 87$, the coefficient of $x^2$.) Therefore

$$\int \frac{x^5 + 1}{x^3 - 3x^2 - 10x}\,dx = \frac{x^3}{3} + \frac{3x^2}{2} + 19x - \frac{1}{10}\ln\lvert x\rvert + \frac{3126}{35}\ln\lvert x - 5\rvert - \frac{31}{14}\ln\lvert x + 2\rvert + C$$

Ugly coefficients, but the procedure is completely mechanical once you've committed to it. That is the virtue of partial fractions: it never fails on a rational function, so it is the method of last resort that is always available.

### Example 4 — Step 2 is the whole story

$$\int \frac{dx}{x\sqrt{\ln x}}$$

*Solution.* Here only Step 2 is needed. Take $u = \ln x$; its differential $du = dx/x$ appears in the integral exactly.

*Finishing it.*

$$\int \frac{dx}{x\sqrt{\ln x}} = \int u^{-1/2}\,du = 2u^{1/2} + C = 2\sqrt{\ln x} + C$$

Whenever you see $\ln x$ together with a factor $1/x$, $u = \ln x$ should be your first thought.

### Example 5 — Manipulation beats the "official" substitution

$$\int \sqrt{\frac{1 - x}{1 + x}}\,dx$$

*Solution.* The rationalizing substitution

$$u = \sqrt{\frac{1 - x}{1 + x}}$$

from Step 3(d)(ii) does work, but solving for $x$ gives $x = (1 - u^2)/(1 + u^2)$ and the resulting rational function is very messy. Algebra is quicker (think of it as Step 1 or Step 4(c)): multiply numerator and denominator inside the root by $1 - x$, which makes the numerator a perfect square and the denominator $1 - x^2$. For $-1 < x < 1$, $\sqrt{(1 - x)^2} = 1 - x$, so

$$\int \sqrt{\frac{1 - x}{1 + x}}\,dx = \int \frac{1 - x}{\sqrt{1 - x^2}}\,dx$$

$$= \int \frac{1}{\sqrt{1 - x^2}}\,dx - \int \frac{x}{\sqrt{1 - x^2}}\,dx$$

$$= \sin^{-1}x + \sqrt{1 - x^2} + C$$

The first integral is Formula 18 with $a = 1$; the second is the substitution $w = 1 - x^2$, $dw = -2x\,dx$, giving $-\int x(1 - x^2)^{-1/2}dx = \tfrac12\int w^{-1/2}dw = \sqrt{1 - x^2}$.

Moral: the strategy is a guide to *what to try*, not an order to follow blindly. If the recommended method produces a monster, back up and look for algebra.

## Can we integrate all continuous functions?

Will this strategy find the integral of *every* continuous function? Take $\int e^{x^2}\,dx$. The answer is no, at least not in terms of the functions we already know.

The functions used throughout the book are the **elementary functions**: polynomials, rational functions, power functions $x^a$ (with $a$ a constant), exponential functions $a^x$, logarithmic functions, trigonometric and inverse trigonometric functions, hyperbolic and inverse hyperbolic functions, and everything you can build from these by addition, subtraction, multiplication, division and composition. Something as baroque as

$$f(x) = \sqrt{\frac{x^2 - 1}{x^3 + 2x - 1}} + \ln(\cosh x) - x e^{\sin 2x}$$

is still elementary.

Differentiation never leaves this class: if $f$ is elementary, so is $f'$. Integration can. Consider $f(x) = e^{x^2}$. It is continuous, so its integral exists, and we can define

$$F(x) = \int_0^x e^{t^2}\,dt$$

where $t$ is a dummy variable of integration. Part 1 of the Fundamental Theorem of Calculus says $F'(x) = e^{x^2}$, so $F$ *is* an antiderivative of $f$. But it has been proved that $F$ is not an elementary function. No amount of cleverness will express $\int e^{x^2}dx$ in terms of the functions we know. (Chapter 11 will express it as an infinite series instead.) The same is true of

$$\int \frac{e^x}{x}\,dx \qquad \int \sin(x^2)\,dx \qquad \int \cos(e^x)\,dx$$

$$\int \sqrt{x^3 + 1}\,dx \qquad \int \frac{1}{\ln x}\,dx \qquad \int \frac{\sin x}{x}\,dx$$

In fact, most elementary functions do not have elementary antiderivatives. The integrals in the exercises below have all been chosen so that they do.

Some context for why this matters well beyond this chapter:

- **Probability and statistics.** The normal density is proportional to $e^{-x^2/2}$, so the normal cumulative distribution function $\Phi(x)$ is a non-elementary integral of exactly this type. That is why it is tabulated or computed numerically, and why the error function $\operatorname{erf}$ is a named special function. Every option price in the Black–Scholes formula is written in terms of $\Phi$ for this reason.
- **Special functions.** $\int \sin x/x\,dx$ defines the sine integral $\operatorname{Si}(x)$ (signal processing), $\int dx/\ln x$ the logarithmic integral $\operatorname{li}(x)$ (which estimates how many primes there are below $x$), and $\int \sin(x^2)\,dx$ a Fresnel integral (optics, road and rail curve design).
- **Numerical methods.** When no formula exists, we approximate definite integrals numerically. That is the subject of Section 7.7, and it is how computers actually evaluate $\Phi$.

So "non-elementary" does not mean "unknown": it means the antiderivative is a genuinely new function, which we study through its defining integral, its series, or numerical approximation.

---

*End of the exposition for Section 7.5. The next unit gives the full mixed exercise set (Exercises 1–81), where you practise choosing a method without being told which one.*
