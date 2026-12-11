# Section 3.6 — Derivatives of Logarithmic Functions (Part A): $\log_a x$, $\ln x$, the Chain Rule Form, and $\ln|x|$

*Covers pp. 215–217 of the book (PDF pp. 243–245), from the start of Section 3.6 (bottom half of p. 215, right after the Section 3.5 exercises) through Formula 4. The derivative of $\log_a x$ by implicit differentiation (Formula 1), the special case $\ln x$ (Formula 2), its Chain Rule form (Formula 3), Examples 1–6 with Figures 1 and 2, and the derivative of $\ln|x|$ (Formula 4).*

---

## Section 3.6 — Derivatives of Logarithmic Functions

In this section we use implicit differentiation to find the derivatives of the logarithmic functions $y = \log_a x$ and, in particular, the natural logarithmic function $y = \ln x$. [It can be proved that logarithmic functions are differentiable; this is certainly plausible from their graphs (see Figure 12 in Section 1.6).]

**Why implicit differentiation is the right tool.** We already know how to differentiate exponentials: $\frac{d}{dx}(a^x) = a^x \ln a$ (Formula 3.4.5). A logarithm is defined as the *inverse* of an exponential: $y = \log_a x$ means exactly $a^y = x$. So instead of attacking $\log_a x$ head-on with a difference quotient (which would need the awkward limit $\lim_{h\to0}\frac{\log_a(x+h) - \log_a x}{h}$), we rewrite the relation in exponential form, where we already have a rule, and differentiate *both sides* with respect to $x$. This is the same trick Section 3.5 used for the inverse trigonometric functions, and it works for the inverse of any differentiable function whose derivative we know.

**The bracketed caveat matters.** Implicit differentiation *assumes* $dy/dx$ exists and then finds its value; it does not prove existence. The book takes differentiability of $\log_a x$ on faith here (the graph is a smooth curve with no corners). A full proof uses the theorem on inverse functions (proved in Appendix F; Exercise 67 of Section 3.5 derives the formula it produces): if $f$ is differentiable and one-to-one with $f'$ never zero, then $f^{-1}$ is differentiable. Since $(a^x)' = a^x\ln a \neq 0$ for $a \neq 1$, $\log_a x$ qualifies.

---

## The Derivative of $\log_a x$

> **Formula 1 — Derivative of the logarithm to base $a$.**
> $$\frac{d}{dx}\left(\log_a x\right) = \frac{1}{x \ln a}$$

Here $a > 0$, $a \neq 1$ is the constant base, $x > 0$ is the variable (the domain of $\log_a$), and $\ln a$ is the natural logarithm of the base, a constant.

***Proof.*** Let $y = \log_a x$. Then

$$a^y = x$$

*Margin note: Formula 3.4.5 says that*

$$\frac{d}{dx}\left(a^x\right) = a^x \ln a$$

Differentiating this equation implicitly with respect to $x$, using Formula 3.4.5, we get

$$a^y(\ln a)\,\frac{dy}{dx} = 1$$

(The left side is the Chain Rule at work: $y$ is a function of $x$, so the derivative of $a^{y}$ with respect to $x$ is $a^y \ln a$ times $dy/dx$. The right side is $\frac{d}{dx}(x) = 1$.) And so

$$\frac{dy}{dx} = \frac{1}{a^y \ln a} = \frac{1}{x \ln a}$$

where in the last step we replaced $a^y$ by $x$, which is what $a^y$ equals. ∎

**The last substitution is the whole point.** After implicit differentiation the answer is naturally in terms of $y$; it becomes useful only once we use the defining relation $a^y = x$ to express it in terms of $x$. The same move appears in every inverse-function derivative: for $y = \sin^{-1}x$ we got $\frac{1}{\cos y}$ and then rewrote $\cos y = \sqrt{1 - x^2}$.

**Reading Formula 1.**
- **Sign of the slope.** If $a > 1$ then $\ln a > 0$ and the derivative $\frac{1}{x\ln a}$ is positive for $x > 0$: $\log_a x$ is increasing. If $0 < a < 1$ then $\ln a < 0$ and $\log_a x$ is decreasing. Both agree with the graphs in Section 1.6.
- **Size of the slope.** The slope is inversely proportional to $x$: large near $0$, tiny for large $x$. Logarithms grow, but ever more slowly, which is exactly why they are used to compress scales (decibels, the Richter scale, pH, log-scale charts of stock prices).
- **Base change.** Formula 1 is consistent with the change-of-base formula $\log_a x = \frac{\ln x}{\ln a}$: dividing $\ln x$ by the constant $\ln a$ divides its derivative by $\ln a$.

If we put $a = e$ in Formula 1, then the factor $\ln a$ on the right side becomes $\ln e = 1$ and we get the formula for the derivative of the natural logarithmic function $\log_e x = \ln x$:

> **Formula 2 — Derivative of the natural logarithm.**
> $$\frac{d}{dx}\left(\ln x\right) = \frac{1}{x}$$

valid for every $x > 0$.

By comparing Formulas 1 and 2, we see one of the main reasons that natural logarithms (logarithms with base $e$) are used in calculus: **The differentiation formula is simplest when $a = e$ because $\ln e = 1$.**

**The same reason, seen twice.** In Section 3.1 we *defined* $e$ as the base whose exponential has slope exactly $1$ at $x = 0$, so that $(e^x)' = e^x$ without an extra factor. Formula 2 is the mirror image: the inverse of the "cleanest" exponential is the "cleanest" logarithm. Every other base drags along a factor of $\ln a$ (for exponentials) or $1/\ln a$ (for logarithms).

**A quick check of Formula 2.** At $x = 1$, $\ln x$ has slope $1/1 = 1$. Since $\ln$ is the reflection of $e^x$ in the line $y = x$, and $e^x$ has slope $1$ at $(0, 1)$, the reflected curve has slope $1/1 = 1$ at $(1, 0)$. Reflection in $y = x$ turns a slope $m$ into a slope $1/m$; at a general point $(x, \ln x)$ the exponential's slope at the mirror point $(\ln x, x)$ is $e^{\ln x} = x$, so the logarithm's slope is $1/x$. That is Formula 2 again, derived geometrically.

**Where you meet Formula 2 outside calculus class.**
- **Log returns in finance.** If a price moves from $S$ to $S + \Delta S$, the log return is $\ln(S + \Delta S) - \ln S \approx \frac{1}{S}\Delta S$, by Formula 2 (the tangent-line approximation). So for small moves the log return and the ordinary percentage return agree; they diverge for large moves.
- **Relative rates of change.** For any positive quantity $Q(t)$, the Chain Rule with Formula 2 gives $\frac{d}{dt}\ln Q(t) = \frac{Q'(t)}{Q(t)}$, the *relative* (percentage) growth rate. This is how economists and biologists measure growth, and it is the idea behind logarithmic differentiation in Part B.
- **Log-likelihood in statistics.** Maximum-likelihood estimation maximizes $\ln L(\theta)$ instead of $L(\theta)$. Because $\ln$ is increasing, both have the same maximizer, and the derivative $\frac{d}{d\theta}\ln L = \frac{L'(\theta)}{L(\theta)}$ (the "score") turns products of probabilities into sums.

---

### Example 1 — $y = \ln(x^3 + 1)$

Differentiate $y = \ln(x^3 + 1)$.

***Solution.*** To use the Chain Rule, we let $u = x^3 + 1$. Then $y = \ln u$, so

$$\frac{dy}{dx} = \frac{dy}{du}\,\frac{du}{dx} = \frac{1}{u}\,\frac{du}{dx} = \frac{1}{x^3 + 1}\left(3x^2\right) = \frac{3x^2}{x^3 + 1}$$

∎

**Pattern spotted: "derivative of the inside over the inside."** The answer is the derivative of $x^3 + 1$ divided by $x^3 + 1$ itself. Note the domain: $\ln(x^3 + 1)$ is defined only where $x^3 + 1 > 0$, i.e., $x > -1$, and the derivative formula is valid there. At $x = -1$ the denominator vanishes; the graph has a vertical asymptote.

In general, if we combine Formula 2 with the Chain Rule as in Example 1, we get

> **Formula 3 — The Chain Rule form of Formula 2.**
> $$\frac{d}{dx}\left(\ln u\right) = \frac{1}{u}\,\frac{du}{dx} \qquad\text{or}\qquad \frac{d}{dx}\left[\ln g(x)\right] = \frac{g'(x)}{g(x)}$$

where $u = g(x)$ is a differentiable function of $x$ with $g(x) > 0$, and $g'(x)$ is its derivative.

**Read the second form aloud: "the logarithmic derivative of $g$ is $g'/g$."** This quotient is so useful it has its own name, the **logarithmic derivative** of $g$. It measures the rate of change of $g$ *relative to its current size*: if $g(t)$ is the size of a population or the balance of an account, $g'(t)/g(t)$ is its percentage growth rate per unit time. An account growing at a continuously compounded rate $r$ has $\frac{d}{dt}\ln B(t) = r$ exactly.

---

### Example 2 — $\dfrac{d}{dx}\ln(\sin x)$

Find $\dfrac{d}{dx}\ln(\sin x)$.

***Solution.*** Using (3), we have

$$\frac{d}{dx}\ln(\sin x) = \frac{1}{\sin x}\,\frac{d}{dx}(\sin x) = \frac{1}{\sin x}\cos x = \cot x$$

∎

**Remember this one.** $\frac{d}{dx}\ln(\sin x) = \cot x$ reads backwards as an antiderivative in Chapter 7: $\int \cot x\,dx = \ln|\sin x| + C$. Similarly $\frac{d}{dx}\ln(\cos x) = \frac{-\sin x}{\cos x} = -\tan x$ gives $\int \tan x\,dx = -\ln|\cos x| + C = \ln|\sec x| + C$. **Domain trap:** $\ln(\sin x)$ exists only where $\sin x > 0$, i.e., on the intervals $(2n\pi, (2n+1)\pi)$; the formula $\cot x$ applies on those intervals only.

---

### Example 3 — $f(x) = \sqrt{\ln x}$

Differentiate $f(x) = \sqrt{\ln x}$.

***Solution.*** This time the logarithm is the inner function, so the Chain Rule gives

$$f'(x) = \tfrac{1}{2}(\ln x)^{-1/2}\,\frac{d}{dx}(\ln x) = \frac{1}{2\sqrt{\ln x}}\cdot\frac{1}{x} = \frac{1}{2x\sqrt{\ln x}}$$

∎

**Contrast Examples 2 and 3.** In Example 2 the logarithm is the *outer* function (apply Formula 3 to the inside $\sin x$); in Example 3 the logarithm is the *inner* function (the outer function is the square root, and $\frac{d}{dx}\ln x = \frac1x$ is the inner derivative). Always identify which layer the $\ln$ sits in before you write anything. The domain is $x \ge 1$ (we need $\ln x \ge 0$), and the derivative exists only for $x > 1$; at $x = 1$ the graph starts with a vertical tangent, because the denominator $2x\sqrt{\ln x}$ is $0$ there.

---

### Example 4 — $f(x) = \log_{10}(2 + \sin x)$

Differentiate $f(x) = \log_{10}(2 + \sin x)$.

***Solution.*** Using Formula 1 with $a = 10$, we have

$$f'(x) = \frac{d}{dx}\log_{10}(2 + \sin x) = \frac{1}{(2 + \sin x)\ln 10}\,\frac{d}{dx}(2 + \sin x)$$

$$= \frac{\cos x}{(2 + \sin x)\ln 10}$$

∎

**The general Chain Rule form of Formula 1** is $\frac{d}{dx}\log_a u = \frac{1}{u\ln a}\frac{du}{dx}$, which is what was used here with $u = 2 + \sin x$. Notice that $2 + \sin x \ge 1 > 0$ for all $x$, so this function is defined everywhere. A common slip is to forget the constant $\ln 10$; another is to write $\ln(10)$ inside the logarithm's argument. If in doubt, convert first: $\log_{10}(2 + \sin x) = \frac{\ln(2 + \sin x)}{\ln 10}$, and differentiate the numerator.

---

### Example 5 — $\dfrac{d}{dx}\ln\dfrac{x + 1}{\sqrt{x - 2}}$, two ways

Find $\dfrac{d}{dx}\ln\dfrac{x + 1}{\sqrt{x - 2}}$.

***Solution 1.*** Apply Formula 3 directly with $u = \dfrac{x+1}{\sqrt{x-2}}$, then use the Quotient Rule for $du/dx$:

$$\frac{d}{dx}\ln\frac{x + 1}{\sqrt{x - 2}} = \frac{1}{\dfrac{x + 1}{\sqrt{x - 2}}}\;\frac{d}{dx}\,\frac{x + 1}{\sqrt{x - 2}}$$

$$= \frac{\sqrt{x - 2}}{x + 1}\cdot\frac{\sqrt{x - 2}\cdot 1 - (x + 1)\left(\tfrac{1}{2}\right)(x - 2)^{-1/2}}{x - 2}$$

The first factor is the reciprocal of $u$; the second is the Quotient Rule (denominator $\sqrt{x-2}$, whose derivative is $\tfrac12(x-2)^{-1/2}$; the square of the denominator is $x - 2$). Now multiply the factor $\sqrt{x-2}$ into the bracket: $\sqrt{x-2}\cdot\sqrt{x-2} = x - 2$ and $\sqrt{x-2}\cdot(x-2)^{-1/2} = 1$. So

$$= \frac{x - 2 - \tfrac{1}{2}(x + 1)}{(x + 1)(x - 2)} = \frac{x - 5}{2(x + 1)(x - 2)}$$

(The numerator: $x - 2 - \tfrac12 x - \tfrac12 = \tfrac12 x - \tfrac52 = \tfrac12(x - 5)$.)

*Margin note: Figure 1 shows the graph of the function $f$ of Example 5 together with the graph of its derivative. It gives a visual check on our calculation. Notice that $f'(x)$ is large negative when $f$ is rapidly decreasing.*

> **Figure 1 — $f(x) = \ln\dfrac{x+1}{\sqrt{x-2}}$ and its derivative.** Axes $x$ and $y$, origin marked $0$, a tick labelled $1$ on the $y$-axis; the curves live only to the right of $x = 2$ (the domain). The pink curve $f$ comes down from $+\infty$ just to the right of $x = 2$ (a vertical asymptote), falls steeply, bottoms out at its lowest point near height $1.24$ at $x = 5$, and then rises very slowly to the right (about $1.6$ at the right edge, near $x = 21$). The blue curve $f'$ comes up from $-\infty$ just right of $x = 2$, rises steeply toward the $x$-axis, crosses it at $x = 5$ (exactly where $f$ has its horizontal tangent), and then stays just above the axis, tending to $0$. Labels "$f$" and "$f'$" mark the two curves.

```plot
{
  "title": "Figure 1 — f(x) = ln[(x + 1)/√(x − 2)] and f′",
  "width": 480, "height": 340,
  "xRange": [0, 21], "yRange": [-3, 3],
  "xStep": 5, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "log((x + 1)/sqrt(x - 2))", "domain": [2.023, 21], "color": "#c2185b", "width": 2.2, "label": "f"},
    {"fn": "(x - 5)/(2*(x + 1)*(x - 2))", "domain": [2.152, 21], "color": "#1f9bd1", "width": 2.2, "label": "f′"}
  ],
  "lines": [
    {"type": "vertical", "x": 2, "color": "#999", "dash": "4 4"}
  ],
  "points": [
    {"x": 5, "y": 1.2425, "style": "filled", "label": "minimum at x = 5"},
    {"x": 5, "y": 0, "style": "open", "label": "f′(5) = 0", "labelDy": 16}
  ],
  "caption": "f′ is large negative where f falls steeply, and f′ = 0 at the low point x = 5."
}
```

***Solution 2.*** If we first simplify the given function using the laws of logarithms, then the differentiation becomes easier:

$$\frac{d}{dx}\ln\frac{x + 1}{\sqrt{x - 2}} = \frac{d}{dx}\left[\ln(x + 1) - \tfrac{1}{2}\ln(x - 2)\right]$$

$$= \frac{1}{x + 1} - \frac{1}{2}\left(\frac{1}{x - 2}\right)$$

(This answer can be left as written, but if we used a common denominator we would see that it gives the same answer as in Solution 1.) ∎

**Checking the claim.** Over the common denominator $2(x+1)(x-2)$:

$$\frac{1}{x+1} - \frac{1}{2(x-2)} = \frac{2(x - 2) - (x + 1)}{2(x + 1)(x - 2)} = \frac{x - 5}{2(x + 1)(x - 2)}$$ ✓

**The lesson: simplify with log laws *before* differentiating.** The three laws

$$\ln(AB) = \ln A + \ln B, \qquad \ln\frac{A}{B} = \ln A - \ln B, \qquad \ln(A^r) = r\ln A$$

(for $A, B > 0$ and any real exponent $r$) turn products into sums, quotients into differences and powers into coefficients. Sums are trivial to differentiate; products and quotients are not. Solution 2 needs no Quotient Rule at all. **Legal here because** the domain of the original function is $x > 2$, where both $x + 1$ and $x - 2$ are positive, so every logarithm in the expanded form is defined. (If a factor could be negative you would need absolute values; see Formula 4 below.) This "expand first" idea is the seed of logarithmic differentiation in Part B.

---

### Example 6 — $f(x) = \ln|x|$

Find $f'(x)$ if $f(x) = \ln|x|$.

***Solution.*** Since

$$f(x) = \begin{cases} \ln x & \text{if } x > 0 \\ \ln(-x) & \text{if } x < 0 \end{cases}$$

it follows that

$$f'(x) = \begin{cases} \dfrac{1}{x} & \text{if } x > 0 \\[2ex] \dfrac{1}{-x}(-1) = \dfrac{1}{x} & \text{if } x < 0 \end{cases}$$

Thus $f'(x) = 1/x$ for all $x \neq 0$. ∎

**Why the minus signs cancel.** On the left branch, $\ln(-x)$ is a composite with inner function $u = -x$ (positive when $x < 0$), whose derivative is $-1$. Formula 3 gives $\frac{1}{u}\cdot u' = \frac{1}{-x}\cdot(-1) = \frac1x$. Geometrically, the left branch of $\ln|x|$ is the mirror image of the right branch in the $y$-axis; reflection in the $y$-axis turns every slope $m$ at $x$ into slope $-m$ at $-x$. The right branch has slope $\frac{1}{|x|}$ at $|x|$, so the left branch has slope $-\frac{1}{|x|} = \frac1x$ (since $x < 0$). An even function always has an odd derivative, and $1/x$ is odd.

*Margin note: Figure 2 shows the graph of the function $f(x) = \ln|x|$ in Example 6 and its derivative $f'(x) = 1/x$. Notice that when $x$ is small, the graph of $y = \ln|x|$ is steep and so $f'(x)$ is large (positive or negative).*

> **Figure 2 — $f(x) = \ln|x|$ and $f'(x) = 1/x$.** Viewing window $[-3, 3]$ by $[-3, 3]$ (tick labels $-3$, $3$ on both axes). The pink curve $f$ has two branches, symmetric about the $y$-axis: each plunges to $-\infty$ as $x \to 0$ (the $y$-axis is a vertical asymptote), crosses the $x$-axis at $x = \pm 1$, and rises slowly to about $1.1$ at $x = \pm 3$. The blue curve $f' = 1/x$ is the hyperbola: positive and decreasing on the right (from $+\infty$ near $0^+$ to $\tfrac13$ at $x = 3$), negative on the left (from $-\tfrac13$ at $x = -3$ down to $-\infty$ near $0^-$). Labels "$f$" and "$f'$". Where $f$ is steep (near $x = 0$), $|f'|$ is large.

```plot
{
  "title": "Figure 2 — f(x) = ln|x| and f′(x) = 1/x",
  "width": 420, "height": 420,
  "xRange": [-3, 3], "yRange": [-3, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "log(x)", "domain": [0.05, 3], "color": "#c2185b", "width": 2.2, "label": "f"},
    {"fn": "log(-x)", "domain": [-3, -0.05], "color": "#c2185b", "width": 2.2},
    {"fn": "1/x", "domain": [0.334, 3], "color": "#1f9bd1", "width": 2.2, "label": "f′"},
    {"fn": "1/x", "domain": [-3, -0.334], "color": "#1f9bd1", "width": 2.2}
  ],
  "points": [
    {"x": 1, "y": 0, "style": "filled", "label": "(1, 0)"},
    {"x": -1, "y": 0, "style": "filled", "label": "(−1, 0)"}
  ],
  "caption": "ln|x| is even, so its derivative 1/x is odd."
}
```

The result of Example 6 is worth remembering:

> **Formula 4 — Derivative of $\ln|x|$.**
> $$\frac{d}{dx}\ln|x| = \frac{1}{x}$$

valid for every $x \neq 0$ (both positive and negative $x$).

**Why Formula 4 is so important.**
- **Integration.** Read backwards, Formula 4 says $\int \frac{1}{x}\,dx = \ln|x| + C$ on any interval not containing $0$. This fills the famous gap in the Power Rule for antiderivatives: $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$ fails exactly when $n = -1$, and $\ln|x|$ is the answer there (Chapters 4 and 5).
- **Chain Rule version.** Combining with the Chain Rule, $\frac{d}{dx}\ln|g(x)| = \frac{g'(x)}{g(x)}$ wherever $g(x) \neq 0$: the same $g'/g$ as Formula 3, but now valid whether $g$ is positive or negative. This is what makes logarithmic differentiation work for functions that take negative values (Part B), and it is needed for Exercise 17 ($\ln|2 - x - 5x^2|$).
- **Trap.** Formula 4 does not say $\ln|x|$ is differentiable at $0$; it isn't even defined there. And $\frac{d}{dx}\ln|x|$ is $\frac1x$, *not* $\frac{1}{|x|}$: the derivative is negative on the left branch, where the curve decreases as $x$ increases toward $0$.

---

## Summary of Part A

| Function | Derivative | Valid for |
|---|---|---|
| $\log_a x$ | $\dfrac{1}{x\ln a}$ | $x > 0$ |
| $\ln x$ | $\dfrac{1}{x}$ | $x > 0$ |
| $\ln u$, $u = g(x)$ | $\dfrac{1}{u}\dfrac{du}{dx} = \dfrac{g'(x)}{g(x)}$ | $g(x) > 0$ |
| $\log_a u$ | $\dfrac{1}{u\ln a}\dfrac{du}{dx}$ | $u > 0$ |
| $\ln\lvert x\rvert$ | $\dfrac{1}{x}$ | $x \neq 0$ |
| $\ln\lvert g(x)\rvert$ | $\dfrac{g'(x)}{g(x)}$ | $g(x) \neq 0$ |

Here $a > 0$, $a \neq 1$ is a constant base, and $u = g(x)$ is any differentiable function of $x$.

**Three habits to take into the exercises.**
1. **Locate the $\ln$.** Outer function (Formula 3: inside's derivative over the inside) or inner function (outer derivative times $\frac1x$)?
2. **Simplify with log laws first** whenever the argument is a product, quotient, power or root (Example 5, Solution 2).
3. **Check the domain.** The derivative formula is only valid where the original function is defined.

---

*End of Unit 1 of Section 3.6. Unit 2 covers logarithmic differentiation (Example 7 and the three-step recipe), the proof of the general Power Rule, the four cases of bases and exponents, Example 8 ($x^{\sqrt{x}}$, Figure 3), and the number $e$ as a limit (Formulas 5 and 6, Figure 4 and its table). Unit 3 gives all the Section 3.6 exercises (1–54).*
