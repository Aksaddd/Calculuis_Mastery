# Section 3.6 — Derivatives of Logarithmic Functions (Part B): Logarithmic Differentiation, the General Power Rule, and $e$ as a Limit

*Covers pp. 217–220 of the book (PDF pp. 245–248), from the heading "Logarithmic Differentiation" on p. 217 through Formula 6 at the top of p. 220 (just above the Section 3.6 exercises). The method of logarithmic differentiation (Example 7 and the three-step recipe), the proof of the Power Rule for every real exponent, the four cases of variable and constant bases and exponents, Example 8 ($y = x^{\sqrt{x}}$, Figure 3), and the number $e$ as the limit of $(1 + x)^{1/x}$ (Formulas 5 and 6, Figure 4 and its table).*

---

## Logarithmic Differentiation

The calculation of derivatives of complicated functions involving products, quotients, or powers can often be simplified by taking logarithms. The method used in the following example is called **logarithmic differentiation**.

**The idea in one line.** Logarithms convert multiplication into addition. Differentiating a sum is easy (term by term); differentiating a product of five factors with the Product Rule is miserable. So take $\ln$ of both sides, expand with the log laws, differentiate implicitly, and solve for $y'$. It is Example 5, Solution 2 of Part A, upgraded to the case where we take the logarithm ourselves.

---

### Example 7 — A product–quotient of powers

Differentiate $y = \dfrac{x^{3/4}\sqrt{x^2 + 1}}{(3x + 2)^5}$.

***Solution.*** We take logarithms of both sides of the equation and use the Laws of Logarithms to simplify:

$$\ln y = \tfrac{3}{4}\ln x + \tfrac{1}{2}\ln(x^2 + 1) - 5\ln(3x + 2)$$

(The three log laws at work: the product $x^{3/4}\cdot\sqrt{x^2+1}$ becomes a sum, the quotient by $(3x+2)^5$ becomes a subtraction, and each exponent, $\tfrac34$, $\tfrac12$ and $5$, comes down as a coefficient.)

Differentiating implicitly with respect to $x$ gives

$$\frac{1}{y}\,\frac{dy}{dx} = \frac{3}{4}\cdot\frac{1}{x} + \frac{1}{2}\cdot\frac{2x}{x^2 + 1} - 5\cdot\frac{3}{3x + 2}$$

On the left, $\ln y$ is a composite ($y$ depends on $x$), so Formula 3 gives $\frac{1}{y}\frac{dy}{dx}$. On the right, each term is Formula 3 applied to its own inside: $\frac{d}{dx}\ln(x^2+1) = \frac{2x}{x^2+1}$ and $\frac{d}{dx}\ln(3x+2) = \frac{3}{3x+2}$.

Solving for $dy/dx$, we get

$$\frac{dy}{dx} = y\left(\frac{3}{4x} + \frac{x}{x^2 + 1} - \frac{15}{3x + 2}\right)$$

Because we have an explicit expression for $y$, we can substitute and write

$$\frac{dy}{dx} = \frac{x^{3/4}\sqrt{x^2 + 1}}{(3x + 2)^5}\left(\frac{3}{4x} + \frac{x}{x^2 + 1} - \frac{15}{3x + 2}\right)$$

∎

*Margin note: If we hadn't used logarithmic differentiation in Example 7, we would have had to use both the Quotient Rule and the Product Rule. The resulting calculation would have been horrendous.*

**What the bracket means.** The bracket is the *relative* rate of change $y'/y$, and it is the sum of the relative rates of the factors, each weighted by its exponent: $x^{3/4}$ contributes $\tfrac34\cdot\frac{1}{x}$, $\sqrt{x^2+1}$ contributes $\tfrac12\cdot\frac{2x}{x^2+1}$, and dividing by $(3x+2)^5$ contributes $-5\cdot\frac{3}{3x+2}$. **Percentage changes of a product add; of a quotient, subtract; of a power, scale by the exponent.** That is the same rule of thumb used in error propagation in the lab sciences (relative errors of a product add) and in finance, where the growth rate of real GDP is approximately the growth rate of nominal GDP minus the inflation rate.

**Domain note.** Strictly, $\ln y$ requires $y > 0$. Here $y > 0$ on the whole domain $x > 0$ (where $x^{3/4}$ is defined and $3x + 2 > 0$), so taking logarithms is legitimate. The paragraph after the recipe explains what to do when $y$ can be negative.

> **Steps in Logarithmic Differentiation**
> 1. Take natural logarithms of both sides of an equation $y = f(x)$ and use the Laws of Logarithms to simplify.
> 2. Differentiate implicitly with respect to $x$.
> 3. Solve the resulting equation for $y'$.

**When to reach for it.** Use logarithmic differentiation when the function is (a) a product or quotient of many factors, especially with roots and powers, or (b) a variable base raised to a variable exponent, $[f(x)]^{g(x)}$, where it is the only practical method (Example 8). For a single product of two simple factors, the Product Rule is quicker. **Don't forget Step 3's last move:** the derivative is $y$ times the bracket, and $y$ should be replaced by the original formula unless the question accepts an answer in terms of $y$.

If $f(x) < 0$ for some values of $x$, then $\ln f(x)$ is not defined, but we can write $|y| = |f(x)|$ and use Equation 4. We illustrate this procedure by proving the general version of the Power Rule, as promised in Section 3.1.

**Why the absolute value changes nothing.** By Formula 4 (Chain Rule form), $\frac{d}{dx}\ln|y| = \frac{y'}{y}$, exactly the same expression as $\frac{d}{dx}\ln y$ when $y > 0$. So the recipe works verbatim with $\ln|y|$; you just have to write the bars to keep every logarithm defined. In practice people often skip the bars, knowing the final formula is the same; the bars are the justification.

---

## The Power Rule for Any Real Exponent

> **The Power Rule.** If $n$ is any real number and $f(x) = x^n$, then
> $$f'(x) = nx^{n-1}$$

Here $n$ is a constant (integer, fraction or irrational number such as $\sqrt2$ or $\pi$) and $x$ is the variable base.

***Proof.*** Let $y = x^n$ and use logarithmic differentiation:

$$\ln|y| = \ln|x|^n = n\ln|x| \qquad x \neq 0$$

*Margin note: If $x = 0$, we can show that $f'(0) = 0$ for $n > 1$ directly from the definition of a derivative.*

Therefore

$$\frac{y'}{y} = \frac{n}{x}$$

(Left side by Formula 4 with the Chain Rule; right side by Formula 4, times the constant $n$.) Hence

$$y' = n\,\frac{y}{x} = n\,\frac{x^n}{x} = nx^{n-1}$$

∎

**What this proof accomplishes.** In Section 3.1 the Power Rule was proved only for positive integers $n$ (by the binomial expansion of $(x+h)^n$), then stated for all real $n$ with the proof postponed. Now it is complete. Two remarks:
- **Why $|x|$.** For $n = \tfrac13$ or $n = -2$, $x^n$ is defined for negative $x$ too, and $x^n$ may be negative, so $\ln y$ need not exist. The absolute values cover all such cases at once. (For irrational $n$, $x^n$ is defined only for $x > 0$, and then the bars are harmless.)
- **The case $x = 0$**, from the margin note: for $n > 1$, $f'(0) = \lim_{h\to0}\frac{h^n - 0}{h} = \lim_{h\to0}h^{n-1} = 0 = n\cdot 0^{n-1}$, so the formula still holds at $0$ (whenever $h^n$ makes sense for the $h$ in question; for $n \le 1$ the derivative at $0$ generally fails to exist, as with $\sqrt{x}$ or $x^{1/3}$).

> **Caution.** You should distinguish carefully between the Power Rule $\left[(x^n)' = nx^{n-1}\right]$, where the base is variable and the exponent is constant, and the rule for differentiating exponential functions $\left[(a^x)' = a^x\ln a\right]$, where the base is constant and the exponent is variable.

**The classic error.** Writing $(2^x)' = x\cdot 2^{x-1}$ (Power Rule applied to an exponential) or $(x^2)' = x^2\ln x$ (exponential rule applied to a power). Ask one question: *where is the variable?* In the base → Power Rule. In the exponent → exponential rule. In both → logarithmic differentiation.

In general there are four cases for exponents and bases:

> **The four cases** ($a$ and $b$ are constants; $f$ and $g$ are differentiable functions of $x$):
> 1. $\dfrac{d}{dx}\left(a^b\right) = 0$ (constant base, constant exponent)
> 2. $\dfrac{d}{dx}\left[f(x)\right]^b = b\left[f(x)\right]^{b-1}f'(x)$ (variable base, constant exponent: Power Rule with Chain Rule)
> 3. $\dfrac{d}{dx}\left[a^{g(x)}\right] = a^{g(x)}(\ln a)\,g'(x)$ (constant base, variable exponent: Formula 3.4.5 with Chain Rule)
> 4. To find $(d/dx)\left[f(x)\right]^{g(x)}$, logarithmic differentiation can be used, as in the next example.

**Case 1 is not a joke.** Expressions such as $e^\pi$, $\pi^e$, $2^{\sqrt2}$ or $\ln 5$ are constants; their derivative is $0$. A frequent mistake is to "differentiate" $\pi^3$ as $3\pi^2$.

**The general formula for Case 4.** Writing $[f(x)]^{g(x)} = e^{g(x)\ln f(x)}$ (for $f(x) > 0$) and using the Chain Rule and Product Rule,

$$\frac{d}{dx}[f(x)]^{g(x)} = [f(x)]^{g(x)}\left[g'(x)\ln f(x) + g(x)\frac{f'(x)}{f(x)}\right]$$

where $f(x)$ is the base, $g(x)$ the exponent, and $f'$, $g'$ their derivatives. Notice that it is the **sum of Cases 2 and 3**: the first term $[f]^{g}\,g'\ln f$ is what you get treating the base as constant (Case 3), and the second, $g[f]^{g-1}f'$, is what you get treating the exponent as constant (Case 2). That is a general principle (when a quantity depends on $x$ in two places, its rate of change is the sum of the two partial effects), and it is the multivariable chain rule of Chapter 14 in miniature. Don't memorize the formula; re-derive it with the recipe each time.

---

### Example 8 — $y = x^{\sqrt{x}}$

Differentiate $y = x^{\sqrt{x}}$.

***Solution 1.*** Using logarithmic differentiation, we have

$$\ln y = \ln x^{\sqrt{x}} = \sqrt{x}\,\ln x$$

$$\frac{y'}{y} = \sqrt{x}\cdot\frac{1}{x} + (\ln x)\,\frac{1}{2\sqrt{x}}$$

(Product Rule on $\sqrt{x}\cdot\ln x$: first times derivative of second, plus second times derivative of first.)

$$y' = y\left(\frac{1}{\sqrt{x}} + \frac{\ln x}{2\sqrt{x}}\right) = x^{\sqrt{x}}\left(\frac{2 + \ln x}{2\sqrt{x}}\right)$$

(We used $\sqrt{x}\cdot\frac1x = \frac{1}{\sqrt x}$ and the common denominator $2\sqrt{x}$.)

*Margin note: Figure 3 illustrates Example 8 by showing the graphs of $f(x) = x^{\sqrt{x}}$ and its derivative.*

> **Figure 3 — $f(x) = x^{\sqrt{x}}$ and its derivative.** Axes $x$ and $y$, origin $0$, tick labels $1$ on both axes; window roughly $0 \le x \le 2.5$, $-1 \le y \le 4$. The pink curve $f$ starts at height $1$ on the $y$-axis (since $x^{\sqrt x} \to 1$ as $x \to 0^+$), dips quickly to a minimum of about $0.48$ at $x = e^{-2} \approx 0.135$, then rises, passing through $(1, 1)$ and curving upward steeply, to about $3.9$ at $x = 2.4$. The blue curve $f'$ comes up from $-\infty$ just right of the $y$-axis, crosses the $x$-axis at $x = e^{-2}$ (where $f$ has its horizontal tangent), and then rises almost on top of $f$, staying just below it except at $(1, 1)$, where the two graphs touch ($f(1) = f'(1) = 1$). Labels "$f$" and "$f'$".

```plot
{
  "title": "Figure 3 — f(x) = x^√x and f′",
  "width": 440, "height": 380,
  "xRange": [0, 2.5], "yRange": [-1, 4],
  "xStep": 0.5, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "pow(x, sqrt(x))", "domain": [0.0001, 2.4], "color": "#c2185b", "width": 2.2, "label": "f"},
    {"fn": "pow(x, sqrt(x))*(2 + log(x))/(2*sqrt(x))", "domain": [0.0541, 2.4], "color": "#1f9bd1", "width": 2.2, "label": "f′"}
  ],
  "points": [
    {"x": 1, "y": 1, "style": "filled", "label": "(1, 1)"},
    {"x": 0.1353, "y": 0, "style": "open", "label": "x = e⁻²", "labelDy": 16}
  ],
  "caption": "f′ = 0 where f has its low point, x = e⁻² ≈ 0.135; for larger x the two graphs nearly coincide."
}
```

***Solution 2.*** Another method is to write $x^{\sqrt{x}} = \left(e^{\ln x}\right)^{\sqrt{x}}$:

$$\frac{d}{dx}\left(x^{\sqrt{x}}\right) = \frac{d}{dx}\left(e^{\sqrt{x}\ln x}\right) = e^{\sqrt{x}\ln x}\,\frac{d}{dx}\left(\sqrt{x}\ln x\right)$$

$$= x^{\sqrt{x}}\left(\frac{2 + \ln x}{2\sqrt{x}}\right) \qquad \text{(as in Solution 1)}$$

∎

**Two equivalent routes.** Solution 2 is the "rewrite with base $e$" method: any power $A^B$ with $A > 0$ equals $e^{B\ln A}$, and then only the Chain Rule for $e^u$ is needed. Solution 1 does the same computation in implicit form. Both rely on $x > 0$ (the domain of $x^{\sqrt{x}}$).

**Why neither standard rule works.** Treating the exponent as constant would give $\sqrt{x}\,x^{\sqrt{x} - 1}$ (only the second term of the answer: $x^{\sqrt x}\cdot\frac{\sqrt x}{x}$); treating the base as constant gives $x^{\sqrt{x}}\ln x\cdot\frac{1}{2\sqrt{x}}$ (only the other term). The correct answer is their sum, as the Case 4 remark predicted.

**Reading Figure 3.** $f'$ is negative for $x < e^{-2}$ ($2 + \ln x < 0$) and positive after, so $f$ has its minimum at $x = e^{-2}$, with value $(e^{-2})^{e^{-1}} = e^{-2/e} \approx 0.479$. (The dip from height $1$ down to $0.48$ happens entirely within $0 < x < 0.14$, so it is squeezed against the $y$-axis in the picture. The ratio $f'/f = \frac{2 + \ln x}{2\sqrt{x}}$ has its maximum value $1$ at $x = 1$, which is why $f'$ hugs $f$ from below and touches it there.) A similar function, $x^x$, appears in Exercise 41 and has its minimum at $x = 1/e$.

---

## The Number $e$ as a Limit

We have shown that if $f(x) = \ln x$, then $f'(x) = 1/x$. Thus $f'(1) = 1$. We now use this fact to express the number $e$ as a limit.

From the definition of a derivative as a limit, we have

$$f'(1) = \lim_{h \to 0}\frac{f(1 + h) - f(1)}{h} = \lim_{x \to 0}\frac{f(1 + x) - f(1)}{x}$$

(renaming the increment $h$ as $x$)

$$= \lim_{x \to 0}\frac{\ln(1 + x) - \ln 1}{x} = \lim_{x \to 0}\frac{1}{x}\ln(1 + x)$$

(because $\ln 1 = 0$)

$$= \lim_{x \to 0}\ln(1 + x)^{1/x}$$

(by the log law $r\ln A = \ln A^r$ with $r = 1/x$). Because $f'(1) = 1$, we have

$$\lim_{x \to 0}\ln(1 + x)^{1/x} = 1$$

Then, by Theorem 2.5.8 and the continuity of the exponential function, we have

$$e = e^1 = e^{\lim_{x\to0}\ln(1 + x)^{1/x}} = \lim_{x\to0}e^{\ln(1 + x)^{1/x}} = \lim_{x\to0}(1 + x)^{1/x}$$

Theorem 2.5.8 says that if $g$ is continuous at $L = \lim g(\text{inner})$, the limit can be moved inside $g$: $\lim g(u) = g(\lim u)$. Here $g$ is $\exp$, which is continuous everywhere; and $e^{\ln A} = A$ for $A > 0$.

> **Formula 5 — $e$ as a limit.**
> $$e = \lim_{x \to 0}(1 + x)^{1/x}$$

where $x \to 0$ from both sides (with $x > -1$ so that $1 + x > 0$).

Formula 5 is illustrated by the graph of the function $y = (1 + x)^{1/x}$ in Figure 4 and a table of values for small values of $x$. This illustrates the fact that, correct to seven decimal places,

$$e \approx 2.7182818$$

> **Figure 4 — $y = (1 + x)^{1/x}$.** Axes $x$ and $y$ with origin $0$ and $y$-tick labels $1$, $2$, $3$. Two dashed asymptotes: the vertical line $x = -1$ (the left end of the domain) and the horizontal line $y = 1$. The pink curve, labelled $y = (1 + x)^{1/x}$, comes down from high up just to the right of $x = -1$ (about $5$ at $x \approx -0.65$, rising without bound as $x \to -1^+$), passes through an **open circle at $(0, e)$** on the $y$-axis (the function is undefined at $x = 0$, but the limit there is $e \approx 2.718$, just below the tick $3$), and continues to decrease slowly toward the asymptote $y = 1$ as $x$ increases (about $1.43$ at $x = 5$).

```plot
{
  "title": "Figure 4 — y = (1 + x)^(1/x)",
  "width": 460, "height": 360,
  "xRange": [-2, 5], "yRange": [-1, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "pow(1 + x, 1/x)", "domain": [-0.648, -0.001], "color": "#c2185b", "width": 2.2},
    {"fn": "pow(1 + x, 1/x)", "domain": [0.001, 5], "color": "#c2185b", "width": 2.2, "label": "y = (1 + x)^(1/x)"}
  ],
  "lines": [
    {"type": "vertical", "x": -1, "color": "#555", "dash": "6 5"},
    {"type": "horizontal", "y": 1, "color": "#555", "dash": "6 5"}
  ],
  "points": [
    {"x": 0, "y": 2.71828, "style": "open", "label": "(0, e)"}
  ],
  "caption": "The hole at x = 0 is filled by the limit value e ≈ 2.718."
}
```

The table printed beside Figure 4:

| $x$ | $(1 + x)^{1/x}$ |
|---|---|
| 0.1 | 2.59374246 |
| 0.01 | 2.70481383 |
| 0.001 | 2.71692393 |
| 0.0001 | 2.71814593 |
| 0.00001 | 2.71826824 |
| 0.000001 | 2.71828047 |
| 0.0000001 | 2.71828169 |
| 0.00000001 | 2.71828181 |

**Why the limit is subtle (an "indeterminate form $1^\infty$").** As $x \to 0^+$, the base $1 + x \to 1$ (which pulls toward $1$, since $1$ to any power is $1$) while the exponent $1/x \to \infty$ (which pushes toward $\infty$ for any base bigger than $1$). Neither effect wins; they balance at $e$. The logarithm converts the tug-of-war into the derivative $\frac{\ln(1+x)}{x} \to 1$, which is exactly what made the computation above work. Chapter 4 (l'Hospital's Rule) treats such forms systematically.

**Slow convergence.** The table shows the error at $x = 0.1$ is about $0.12$ and at $x = 0.01$ about $0.0135$: the error shrinks roughly in proportion to $x$ (in fact $(1+x)^{1/x} \approx e\left(1 - \tfrac{x}{2}\right)$ for small $x$). So each extra correct digit costs a factor of $10$ in $x$. The last entries are also limited by round-off in floating-point arithmetic, a reminder that numerically evaluating limits by brute force is fragile.

If we put $n = 1/x$ in Formula 5, then $n \to \infty$ as $x \to 0^+$ and so an alternative expression for $e$ is

> **Formula 6 — $e$ as the limit of a sequence.**
> $$e = \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n$$

where $n$ grows without bound (through positive real numbers, or in particular through the integers $1, 2, 3, \ldots$).

**Compound interest: where $e$ was discovered.** Invest $\$1$ at an annual interest rate of $100\%$, compounded $n$ times per year. Each period adds $\frac1n$ of the balance, so after one year the balance is $\left(1 + \frac1n\right)^n$: $\$2$ for annual compounding, $\$2.25$ semiannual, about $\$2.613$ monthly, about $\$2.7146$ daily. Formula 6 says that as compounding becomes continuous the balance tends to $\$e \approx \$2.718$, not to infinity. More generally (Exercise 54), $\left(1 + \frac{r}{n}\right)^{n} \to e^{r}$, which gives the continuous-compounding formula $A = Pe^{rt}$ of Section 3.8, where $P$ is the principal, $r$ the annual rate and $t$ the time in years.

**In probability.** The same limit drives the **Poisson approximation**: the chance of zero successes in $n$ independent trials, each with success probability $\lambda/n$, is $\left(1 - \frac{\lambda}{n}\right)^n \to e^{-\lambda}$. And the probability that a random permutation of $n$ items has no fixed point tends to $1/e$. Formulas 5 and 6 are why $e$ turns up wherever many small independent effects compound.

**How the two formulas relate.** Formula 5 lets $x \to 0$ from both sides through real numbers; Formula 6 is the one-sided version $x = 1/n \to 0^+$. A limit that exists as $x \to 0$ automatically exists along any route, so Formula 6 follows from Formula 5. (The converse direction, from sequence limits to function limits, would not be automatic.)

---

## Summary of Part B

- **Logarithmic differentiation** (three steps): take $\ln$ (with $|\;|$ if needed) and expand; differentiate implicitly, $\frac{d}{dx}\ln y = \frac{y'}{y}$; multiply by $y$.
- **Power Rule** $\frac{d}{dx}x^n = nx^{n-1}$ now holds for **every real** $n$.
- **Four cases:** constant$^{\text{constant}}$ → $0$; variable$^{\text{constant}}$ → Power Rule; constant$^{\text{variable}}$ → $a^{g}\ln a\cdot g'$; variable$^{\text{variable}}$ → logarithmic differentiation (or rewrite as $e^{g\ln f}$).
- **The number $e$:** $e = \lim_{x\to0}(1+x)^{1/x} = \lim_{n\to\infty}\left(1 + \frac1n\right)^n \approx 2.7182818$, a consequence of $\frac{d}{dx}\ln x\big|_{x=1} = 1$.

---

*End of Unit 2 of Section 3.6. Unit 3 gives all the Section 3.6 exercises (1–54).*
