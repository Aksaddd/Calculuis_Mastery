# Section 5.5 — The Substitution Rule

*Covers pp. 400–403 of the book (PDF pp. 428–431). This unit builds the Substitution Rule out of the Chain Rule and drills it on indefinite integrals: polynomials inside roots, exponentials, an algebraic rewrite, and the integral of tangent. Examples 1–6, Figure 1.*

---

## Why we need a new technique

The Fundamental Theorem turned every definite integral into an antiderivative problem, so your power to integrate is now exactly your power to antidifferentiate. The table of Section 5.4 handles $x^n$, $e^x$, $\sin x$ and their linear combinations, but it is helpless against something as innocent-looking as

$$\int 2x\sqrt{1 + x^2}\,dx \tag{1}$$

No rule in the table mentions a square root of a *quadratic*. The trick Stewart reaches for is a classic problem-solving move: *introduce something extra* — here, a new variable.

Name the awkward inner quantity $u = 1 + x^2$. Its differential (Section 3.10) is $du = 2x\,dx$. Now look at (1) again: the factor $2x\,dx$ is sitting right there. If you are willing, for the moment, to treat the $dx$ inside an integral as a genuine differential, the integral collapses:

$$\int 2x\sqrt{1 + x^2}\,dx = \int \sqrt{1 + x^2}\;2x\,dx = \int \sqrt{u}\,du = \tfrac{2}{3}u^{3/2} + C = \tfrac{2}{3}(x^2 + 1)^{3/2} + C \tag{2}$$

Here $u$ is the new variable, $du$ its differential, and $C$ the arbitrary constant of integration.

We manipulated symbols without justification, so check the answer the honest way — differentiate it with the Chain Rule:

$$\frac{d}{dx}\left[\tfrac{2}{3}(x^2 + 1)^{3/2} + C\right] = \tfrac{2}{3}\cdot\tfrac{3}{2}(x^2 + 1)^{1/2}\cdot 2x = 2x\sqrt{x^2 + 1}$$

It works. The rest of the section explains *why* it works and turns the trick into a rule.

## From the Chain Rule to the Substitution Rule

The calculation in (2) succeeded because the integrand had the shape "a function of $g(x)$, times $g'(x)$". In general, suppose $F' = f$. Then the Chain Rule says

$$\frac{d}{dx}\big[F(g(x))\big] = F'(g(x))\,g'(x)$$

and reading that backwards gives an antiderivative formula:

$$\int F'(g(x))\,g'(x)\,dx = F(g(x)) + C \tag{3}$$

In (3), $g$ is the inner function, $g'$ its derivative, $F$ any antiderivative of the outer function, and $C$ an arbitrary constant.

Now make the change of variable $u = g(x)$. The right side of (3) is $F(u) + C$, which is also $\int F'(u)\,du$. Writing $f$ for $F'$:

$$\int f(g(x))\,g'(x)\,dx = \int f(u)\,du$$

That is the whole proof.

> **The Substitution Rule (4).** If $u = g(x)$ is a differentiable function whose range is an interval $I$ and $f$ is continuous on $I$, then
> $$\int f(g(x))\,g'(x)\,dx = \int f(u)\,du$$
> Here $x$ is the original variable, $g$ the inner function, $u = g(x)$ the new variable, $g'$ the derivative of $g$, and $f$ the outer function, which only has to be continuous on the set $I$ of values that $u$ takes.

Two things are worth carrying away:

- **The Substitution Rule is the Chain Rule run in reverse.** Every differentiation rule gives an integration rule; this is the one that comes from the Chain Rule (in Section 7.1 the Product Rule will give integration by parts).
- **The notation does the bookkeeping for you.** With $u = g(x)$ we have $du = g'(x)\,dx$, so the rule says you may *treat $dx$ and $du$ after an integral sign exactly as if they were differentials.* That is why Leibniz's notation has survived three centuries: the formal manipulation is always legal.

The hypotheses matter more than they look. The rule needs $f$ continuous on the range of $g$; if your substitution sends $x$ through a point where $f$ blows up, the "answer" can be meaningless. This bites later with improper integrals (Section 7.8).

### Example 1 — The differential is there, up to a constant

Find $\displaystyle\int x^3\cos(x^4 + 2)\,dx$.

*Solution.* The cosine has the composite argument $x^4 + 2$, so try $u = x^4 + 2$. Its differential is $du = 4x^3\,dx$, and the integrand contains $x^3\,dx$ — the differential except for the constant factor $4$. So $x^3\,dx = \tfrac14\,du$, and the Substitution Rule gives

$$\int x^3\cos(x^4 + 2)\,dx = \int \cos u\cdot\tfrac14\,du = \tfrac14\int \cos u\,du = \tfrac14\sin u + C = \tfrac14\sin(x^4 + 2) + C$$

Notice the last step: the question was asked in $x$, so the answer must be returned to $x$. Check by differentiating: $\tfrac14\cos(x^4 + 2)\cdot 4x^3 = x^3\cos(x^4 + 2)$. ✓

Constant factors never block a substitution: you can always divide by $4$. A *non-constant* mismatch is a different story — if the integrand had been $x^2\cos(x^4 + 2)$, the leftover $1/x$ could not be pulled outside the integral, and this substitution would fail.

## How to choose $u$

The point of substituting is to trade a complicated integral for a simpler one: in Example 1, $\int x^3\cos(x^4 + 2)\,dx$ became $\tfrac14\int\cos u\,du$. The art is in picking $u$. Stewart's guidance, in priority order:

1. **Choose $u$ to be a part of the integrand whose differential also appears** (up to a constant factor). This is what happened in Example 1.
2. **Failing that, let $u$ be some complicated part of the integrand** — very often the inner function of a composition (the thing under a root, inside a power, in an exponent, inside a trig function).
3. **If your guess does not simplify things, guess again.** Choosing a substitution is a skill learned by doing; a wrong first guess is normal, not a failure.

A quick test you can run in your head: after substituting, *every* $x$ must be gone. If an $x$ survives that you cannot express through $u$, either rewrite it (Example 5) or change the substitution.

### Example 2 — Two different substitutions, one answer

Evaluate $\displaystyle\int \sqrt{2x + 1}\,dx$.

*Solution 1.* Take $u = 2x + 1$, the inside of the root. Then $du = 2\,dx$, so $dx = du/2$, and

$$\int \sqrt{2x + 1}\,dx = \int \sqrt{u}\,\frac{du}{2} = \frac12\int u^{1/2}\,du = \frac12\cdot\frac{u^{3/2}}{3/2} + C = \frac13 u^{3/2} + C = \frac13(2x + 1)^{3/2} + C$$

*Solution 2.* Be bolder and take $u = \sqrt{2x + 1}$, the whole root. Then

$$du = \frac{dx}{\sqrt{2x + 1}}, \qquad\text{so}\qquad dx = \sqrt{2x + 1}\,du = u\,du$$

(Or square first: $u^2 = 2x + 1$, so $2u\,du = 2\,dx$ — often the cleaner way to get $dx$.) Therefore

$$\int \sqrt{2x + 1}\,dx = \int u\cdot u\,du = \int u^2\,du = \frac{u^3}{3} + C = \frac13(2x + 1)^{3/2} + C$$

The two routes agree, as they must. Solution 2 is a preview of a powerful idea: substituting for the *whole* awkward expression (here, the radical) and solving for $x$ in terms of $u$ when needed. You will use that heavily in Exercises 44–46 and 65–66, and in Section 7.5.

### Example 3 — A negative constant, and a graphical check

Find $\displaystyle\int \frac{x}{\sqrt{1 - 4x^2}}\,dx$.

*Solution.* Let $u = 1 - 4x^2$. Then $du = -8x\,dx$, so $x\,dx = -\tfrac18\,du$, and

$$\int \frac{x}{\sqrt{1 - 4x^2}}\,dx = -\frac18\int \frac{1}{\sqrt{u}}\,du = -\frac18\int u^{-1/2}\,du = -\frac18\left(2\sqrt{u}\right) + C = -\frac14\sqrt{1 - 4x^2} + C$$

Keep track of the minus sign: losing it is the single most common error with substitutions like this.

You could check this by differentiation, but Stewart checks it with a picture instead. Figure 1 graphs the integrand $f(x) = x/\sqrt{1 - 4x^2}$ together with its antiderivative $g(x) = -\tfrac14\sqrt{1 - 4x^2}$ (taking $C = 0$). Read it the way you learned in Section 4.3: $g$ falls where $f < 0$ (for $x < 0$), rises where $f > 0$ (for $x > 0$), and bottoms out exactly where $f = 0$ (at $x = 0$). The graphs are consistent with $g' = f$, which is good evidence the antiderivative is right.

> **Figure 1 — An integrand and its antiderivative.** Both curves live on $-\tfrac12 < x < \tfrac12$, where $1 - 4x^2 > 0$. The integrand $f(x) = x/\sqrt{1 - 4x^2}$ is odd, passes through the origin, and shoots to $\pm\infty$ at the ends of the interval (vertical asymptotes at $x = \pm\tfrac12$). The antiderivative $g(x) = \int f(x)\,dx = -\tfrac14\sqrt{1 - 4x^2}$ is the lower half of an ellipse: it starts at $0$ at $x = -\tfrac12$, decreases to its minimum $-\tfrac14$ at $x = 0$, and rises back to $0$ at $x = \tfrac12$.

```plot
{ "title": "Figure 1 — f(x) = x/√(1 − 4x²) and g(x) = −¼√(1 − 4x²)", "width": 480, "height": 320,
  "xRange": [-0.6, 0.6], "yRange": [-1, 1], "xStep": 0.25, "yStep": 0.25,
  "curves": [
    {"fn": "x/sqrt(1 - 4*x*x)", "domain": [-0.44, 0.44], "color": "#b04a2f", "width": 2, "label": "f"},
    {"fn": "-0.25*sqrt(1 - 4*x*x)", "domain": [-0.5, 0.5], "color": "#1f6fb2", "width": 2, "label": "g"}
  ],
  "lines": [
    {"type": "vertical", "x": -0.5, "color": "#888", "dash": "4 4"},
    {"type": "vertical", "x": 0.5, "color": "#888", "dash": "4 4"}
  ],
  "points": [{"x": 0, "y": -0.25, "label": "min of g at f = 0"}],
  "annotations": [
    {"x": 0.3, "y": 0.75, "text": "f = x/√(1 − 4x²)", "color": "#b04a2f"},
    {"x": -0.3, "y": -0.45, "text": "g = −¼√(1 − 4x²)", "color": "#1f6fb2"}
  ] }
```

This kind of graph check is genuinely useful in practice. When a computer algebra system hands you an antiderivative in an unfamiliar form, plotting it against the integrand is a fast sanity test.

### Example 4 — The exponential with a linear exponent

Calculate $\displaystyle\int e^{5x}\,dx$.

*Solution.* Let $u = 5x$. Then $du = 5\,dx$, so $dx = \tfrac15\,du$, and

$$\int e^{5x}\,dx = \frac15\int e^u\,du = \frac15 e^u + C = \frac15 e^{5x} + C$$

The pattern is worth memorizing outright: for any constant $k \neq 0$,

$$\int e^{kx}\,dx = \frac1k e^{kx} + C, \qquad \int \cos kx\,dx = \frac1k\sin kx + C, \qquad \int \sin kx\,dx = -\frac1k\cos kx + C$$

where $k$ is the constant multiplying $x$ and $C$ is the constant of integration. A linear inner function only ever costs a factor $1/k$. In finance this is the integral behind continuous discounting: the present value of a constant income stream of $P$ dollars per year for $T$ years at continuous rate $r$ is $\int_0^T Pe^{-rt}\,dt = \frac{P}{r}\left(1 - e^{-rT}\right)$, where $P$ is the payment rate, $r$ the interest rate, $t$ time in years and $T$ the horizon.

### Example 5 — When $x$ survives the substitution, rewrite it

Find $\displaystyle\int \sqrt{1 + x^2}\,x^5\,dx$.

*Solution.* The natural choice is $u = 1 + x^2$, with $du = 2x\,dx$. But the integrand has $x^5$, not $x$. The way forward is to see $x^5$ as $x^4\cdot x$: the single $x$ pairs with $dx$ to make $\tfrac12\,du$, and the leftover $x^4$ can be written in terms of $u$ because $x^2 = u - 1$, so $x^4 = (u - 1)^2$. Then

$$\begin{aligned}
\int \sqrt{1 + x^2}\,x^5\,dx &= \int \sqrt{1 + x^2}\,x^4\cdot x\,dx \\
&= \int \sqrt{u}\,(u - 1)^2\,\frac{du}{2} = \frac12\int \sqrt{u}\,(u^2 - 2u + 1)\,du \\
&= \frac12\int \left(u^{5/2} - 2u^{3/2} + u^{1/2}\right)du \\
&= \frac12\left(\tfrac27 u^{7/2} - 2\cdot\tfrac25 u^{5/2} + \tfrac23 u^{3/2}\right) + C \\
&= \tfrac17(1 + x^2)^{7/2} - \tfrac25(1 + x^2)^{5/2} + \tfrac13(1 + x^2)^{3/2} + C
\end{aligned}$$

The lesson: a substitution does not require the integrand to contain *exactly* $g'(x)$. It requires that, after you pull out $g'(x)\,dx$, what remains can be expressed in $u$. Odd powers of $x$ next to $\sqrt{1 + x^2}$, and odd powers of $\sin$ or $\cos$ (Section 7.2), are the standard places this happens.

### Example 6 — The integral of tangent

Calculate $\displaystyle\int \tan x\,dx$.

*Solution.* Nothing in the table covers $\tan x$, so rewrite it in sines and cosines:

$$\int \tan x\,dx = \int \frac{\sin x}{\cos x}\,dx$$

Now the substitution is visible: let $u = \cos x$, because then $du = -\sin x\,dx$, i.e. $\sin x\,dx = -du$. So

$$\int \tan x\,dx = -\int \frac{du}{u} = -\ln|u| + C = -\ln|\cos x| + C$$

The absolute value comes from $\int du/u = \ln|u| + C$ (Section 5.4) and is not optional: $\cos x$ is negative on half its domain.

By the laws of logarithms, $-\ln|\cos x| = \ln\left(|\cos x|^{-1}\right) = \ln\left(1/|\cos x|\right) = \ln|\sec x|$, so the result of Example 6 is usually quoted as

> **Formula (5).**
> $$\int \tan x\,dx = \ln|\sec x| + C$$
> Here $x$ is any number with $\cos x \neq 0$ (so that $\tan x$ and $\sec x$ are defined), and $C$ is the arbitrary constant; strictly, $C$ may differ on each interval between consecutive asymptotes of $\tan x$.

The move in Example 6 generalizes into a pattern you will meet constantly:

$$\int \frac{g'(x)}{g(x)}\,dx = \ln|g(x)| + C$$

with $g$ any differentiable function that is nonzero on the interval, $g'$ its derivative and $C$ the constant. Whenever the numerator is (a constant times) the derivative of the denominator, the answer is a logarithm. Exercises 13, 16, 20, 32, 37 and 69 are all instances. In probability this is the integral behind log-likelihoods and the hazard rate: if $S(t)$ is a survival function, $-\int S'(t)/S(t)\,dt = -\ln S(t) + C$.

---

*End of Unit 1 of Section 5.5. Unit 2 covers definite integrals by substitution (Rule 6, Examples 7–9) and integrals of symmetric functions (Theorem 7, Examples 10–11).*
