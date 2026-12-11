# Section 3.2 — The Product and Quotient Rules (Part B): The Quotient Rule and the Table of Differentiation Formulas

*Covers pp. 185–187 of the book (PDF pp. 213–215), from the heading "The Quotient Rule" to the Table of Differentiation Formulas just above the exercises. The Quotient Rule is discovered by the same increment argument as the Product Rule, then used on a rational function (Example 4) and to find a horizontal tangent (Example 5); a Note warns when not to use it.*

---

## The Quotient Rule

We find a rule for differentiating the quotient of two differentiable functions $u = f(x)$ and $v = g(x)$ in much the same way that we found the Product Rule. If $x$, $u$, and $v$ change by amounts $\Delta x$, $\Delta u$, and $\Delta v$, then the corresponding change in the quotient $u/v$ is

$$\Delta\left(\frac{u}{v}\right) = \frac{u + \Delta u}{v + \Delta v} - \frac{u}{v} = \frac{(u + \Delta u)v - u(v + \Delta v)}{v(v + \Delta v)} = \frac{v\,\Delta u - u\,\Delta v}{v(v + \Delta v)}$$

where $u = f(x)$ is the numerator, $v = g(x)$ the denominator (assumed nonzero), and $\Delta u$, $\Delta v$ are their changes when $x$ changes by $\Delta x$.

**The algebra in the middle step.** Over the common denominator $v(v + \Delta v)$, the numerator is $(u + \Delta u)v - u(v + \Delta v) = uv + v\,\Delta u - uv - u\,\Delta v = v\,\Delta u - u\,\Delta v$. The $uv$ terms cancel — and, unlike the product case, there is no $\Delta u\,\Delta v$ term at all.

So

$$\frac{d}{dx}\left(\frac{u}{v}\right) = \lim_{\Delta x \to 0}\frac{\Delta(u/v)}{\Delta x} = \lim_{\Delta x \to 0}\frac{v\,\dfrac{\Delta u}{\Delta x} - u\,\dfrac{\Delta v}{\Delta x}}{v(v + \Delta v)}$$

(dividing the numerator $v\,\Delta u - u\,\Delta v$ by $\Delta x$ term by term).

As $\Delta x \to 0$, $\Delta v \to 0$ also, because $v = g(x)$ is differentiable and therefore continuous. Thus, using the Limit Laws, we get

$$\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{v\displaystyle\lim_{\Delta x \to 0}\frac{\Delta u}{\Delta x} - u\lim_{\Delta x \to 0}\frac{\Delta v}{\Delta x}}{v\displaystyle\lim_{\Delta x \to 0}(v + \Delta v)} = \frac{v\,\dfrac{du}{dx} - u\,\dfrac{dv}{dx}}{v^2}$$

**Why each step is legal.** The Quotient Law for limits (Law 5, Section 2.3) requires the limit of the denominator to be nonzero; here it is $v \cdot v = v^2 \neq 0$ because we assumed $g(x) \neq 0$. The denominator's limit is $v^2$ only because $\Delta v \to 0$ — continuity of $g$ again, exactly as $\Delta u \to 0$ was needed in the Product Rule.

> **The Quotient Rule.** If $f$ and $g$ are differentiable, then
> $$\frac{d}{dx}\left[\frac{f(x)}{g(x)}\right] = \frac{g(x)\,\dfrac{d}{dx}\big[f(x)\big] - f(x)\,\dfrac{d}{dx}\big[g(x)\big]}{\big[g(x)\big]^2}$$

*Margin note — in prime notation:*

$$\left(\frac{f}{g}\right)' = \frac{gf' - fg'}{g^2}$$

where $f$ is the numerator, $g$ the denominator (with $g(x) \neq 0$ at the point in question), $f'$ and $g'$ their derivatives, and $g^2 = [g(x)]^2$ the square of the denominator.

In words, the Quotient Rule says that ***the derivative of a quotient is the denominator times the derivative of the numerator minus the numerator times the derivative of the denominator, all divided by the square of the denominator.***

**Memory device.** "Low d-high minus high d-low, over the square of what's below" — with "high" $= f$ (numerator), "low" $= g$ (denominator), "d-" meaning "derivative of." **Start with the denominator.** Because of the minus sign, order matters: swapping the two terms gives the *negative* of the right answer, and that is the single most common Quotient Rule error. A quick sanity check: if $g$ is a constant $c$, the rule must reduce to $f'/c$; indeed $(c f' - f \cdot 0)/c^2 = f'/c$. ✓

**An alternative derivation (for later).** Write $f/g = f \cdot (1/g)$ and use the Product Rule together with the Reciprocal Rule $\left(1/g\right)' = -g'/g^2$ (Exercise 58): $(f/g)' = f'/g + f\cdot(-g'/g^2) = (gf' - fg')/g^2$. After the Chain Rule (Section 3.4) this becomes a two-line proof.

**Relative rates — a finance connection.** Dividing the Quotient Rule by $f/g$ gives

$$\frac{(f/g)'}{f/g} = \frac{f'}{f} - \frac{g'}{g}$$

where each ratio $h'/h$ is the *relative* (percentage) rate of change of $h$. So the growth rate of a ratio is the difference of the growth rates. Real wages $=$ nominal wages / price level grow at (nominal wage growth) $-$ (inflation); a price-to-earnings ratio grows at (price growth) $-$ (earnings growth). The product version is $\frac{(fg)'}{fg} = \frac{f'}{f} + \frac{g'}{g}$. These identities become effortless with logarithmic differentiation (Section 3.6).

The Quotient Rule and the other differentiation formulas enable us to compute the derivative of any rational function, as the next example illustrates.

---

### Example 4 — The derivative of a rational function

*Marked with the "V" icon: a video of this example is available.*

Let

$$y = \frac{x^2 + x - 2}{x^3 + 6}$$

Then, with numerator $x^2 + x - 2$ and denominator $x^3 + 6$,

$$y' = \frac{(x^3 + 6)\,\dfrac{d}{dx}(x^2 + x - 2) - (x^2 + x - 2)\,\dfrac{d}{dx}(x^3 + 6)}{(x^3 + 6)^2}$$

$$= \frac{(x^3 + 6)(2x + 1) - (x^2 + x - 2)(3x^2)}{(x^3 + 6)^2}$$

$$= \frac{(2x^4 + x^3 + 12x + 6) - (3x^4 + 3x^3 - 6x^2)}{(x^3 + 6)^2}$$

$$= \frac{-x^4 - 2x^3 + 6x^2 + 12x + 6}{(x^3 + 6)^2}$$

∎

**The expansion, line by line.** $(x^3 + 6)(2x + 1) = 2x^4 + x^3 + 12x + 6$ and $(x^2 + x - 2)(3x^2) = 3x^4 + 3x^3 - 6x^2$. Subtracting: $x^4$ terms give $2 - 3 = -1$; $x^3$ terms $1 - 3 = -2$; $x^2$ terms $0 - (-6) = +6$; then $12x$ and $6$ carry over. **Keep the parentheses around the second product** until you distribute the minus sign — dropping them is the classic sign error here. And **don't expand the denominator**: $(x^3 + 6)^2$ in factored form shows at a glance where $y'$ is undefined (at $x = -\sqrt[3]{6} \approx -1.82$).

*Margin note: We can use a graphing device to check that the answer to Example 4 is plausible. Figure 3 shows the graphs of the function of Example 4 and its derivative. Notice that when $y$ grows rapidly (near $-2$), $y'$ is large. And when $y$ grows slowly, $y'$ is near 0.*

> **Figure 3 — $y = \dfrac{x^2 + x - 2}{x^3 + 6}$ and its derivative $y'$.** Viewing window $[-4, 4]$ by $[-1.5, 1.5]$. The blue curve $y$ has a vertical asymptote at $x = -\sqrt[3]{6} \approx -1.82$. To the left of it, $y$ starts at about $-0.17$ at $x = -4$, sags to a shallow minimum of about $-0.19$ near $x \approx -2.9$, crosses the $x$-axis at $x = -2$ and shoots up off the top as $x \to -1.82^-$. To the right of the asymptote it comes up from far below, crosses the $x$-axis at $x = 1$, reaches a low hump (maximum about $0.31$ near $x \approx 2.55$), then decays slowly toward $0$. The pink curve $y'$ hugs the $x$-axis at the far left (slightly negative, then slightly positive after $x \approx -2.9$), shoots up as $x$ approaches $-1.82$ from either side (both branches of $y$ climb steeply there — the "near $-2$" of the margin note), then falls back, crosses $0$ at $y$'s hump and stays slightly negative, approaching $0$. Labels "$y$" and "$y'$" are next to the curves.

```plot
{
  "title": "Figure 3 — y = (x² + x − 2)/(x³ + 6) and y′",
  "width": 480, "height": 320,
  "xRange": [-4, 4], "yRange": [-1.5, 1.5],
  "xStep": 1, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "(x*x + x - 2)/(x*x*x + 6)", "domain": [-4, -1.86], "color": "#1f9bd1", "width": 2.2, "label": "y"},
    {"fn": "(x*x + x - 2)/(x*x*x + 6)", "domain": [-1.74, 4], "color": "#1f9bd1", "width": 2.2},
    {"fn": "(-(x^4) - 2*x^3 + 6*x*x + 12*x + 6)/((x*x*x + 6)^2)", "domain": [-4, -1.93], "color": "#c2185b", "width": 2.2, "label": "y′"},
    {"fn": "(-(x^4) - 2*x^3 + 6*x*x + 12*x + 6)/((x*x*x + 6)^2)", "domain": [-1.68, 4], "color": "#c2185b", "width": 2.2}
  ],
  "lines": [
    {"type": "vertical", "x": -1.8171, "color": "#aaa", "dash": "4 4"}
  ],
  "points": [
    {"x": -2, "y": 0, "style": "filled", "color": "#1f9bd1", "label": "(−2, 0)", "labelDx": -50, "labelDy": 16},
    {"x": 1, "y": 0, "style": "filled", "color": "#1f9bd1", "label": "(1, 0)", "labelDy": 16}
  ],
  "caption": "Dashed line: the vertical asymptote x = −∛6 ≈ −1.82. Where y climbs steeply, y′ is large; where y is flat, y′ ≈ 0."
}
```

**What Figure 3 checks.** A graph can't prove a derivative formula, but it catches most errors: wherever the blue curve has a horizontal tangent, the pink curve must cross zero; wherever blue rises, pink must be positive. A sign error in Example 4 would flip the pink curve and be obvious at once.

---

### Example 5 — A horizontal tangent on $y = e^x/(1 + x^2)$

*Marked with the "V" icon.*

Find an equation of the tangent line to the curve $y = e^x/(1 + x^2)$ at the point $\left(1, \tfrac{1}{2}e\right)$.

(The point is on the curve: at $x = 1$, $y = e^1/(1 + 1) = \tfrac12 e$.)

***Solution.*** According to the Quotient Rule, with numerator $e^x$ and denominator $1 + x^2$, we have

$$\frac{dy}{dx} = \frac{(1 + x^2)\,\dfrac{d}{dx}(e^x) - e^x\,\dfrac{d}{dx}(1 + x^2)}{(1 + x^2)^2}$$

$$= \frac{(1 + x^2)e^x - e^x(2x)}{(1 + x^2)^2} = \frac{e^x(1 - x)^2}{(1 + x^2)^2}$$

(Factor $e^x$ out of the numerator: $e^x(1 + x^2 - 2x) = e^x(1 - x)^2$, a perfect square.)

So the slope of the tangent line at $\left(1, \tfrac{1}{2}e\right)$ is

$$\left.\frac{dy}{dx}\right|_{x=1} = 0$$

This means that the tangent line at $\left(1, \tfrac{1}{2}e\right)$ is horizontal and its equation is $y = \tfrac{1}{2}e$. [See Figure 4. Notice that the function is increasing and crosses its tangent line at $\left(1, \tfrac{1}{2}e\right)$.] ∎

Here $\left.\dfrac{dy}{dx}\right|_{x=1}$ means "the derivative evaluated at $x = 1$."

> **Figure 4 — $y = \dfrac{e^x}{1 + x^2}$ and its horizontal tangent $y = \tfrac12 e$.** Viewing window $[-2, 3.5]$ by $[0, 2.5]$. The blue curve rises from near $0$ at $x = -2$, passes through $(0, 1)$, flattens out at $\left(1, \tfrac12 e\right) \approx (1, 1.36)$, and then rises again, reaching the top corner of the window (about $2.5$) at $x = 3.5$. The pink horizontal line $y = \tfrac12 e$ touches the curve at $x = 1$ — the curve is *below* it on the left and *above* it on the right, so the curve crosses its own tangent there. Labels: "$y = \dfrac{e^x}{1 + x^2}$" on the curve, "$y = \tfrac12 e$" on the line.

```plot
{
  "title": "Figure 4 — y = eˣ/(1 + x²) and its tangent y = e/2 at (1, e/2)",
  "width": 480, "height": 300,
  "xRange": [-2, 3.5], "yRange": [0, 2.5],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "exp(x)/(1 + x*x)", "color": "#1f9bd1", "width": 2.2, "label": "y = eˣ/(1 + x²)"},
    {"fn": "E/2", "color": "#c2185b", "width": 2, "label": "y = ½e"}
  ],
  "points": [
    {"x": 1, "y": 1.3591, "style": "filled", "color": "#1f2430", "label": "(1, ½e)", "labelDx": 6, "labelDy": -10}
  ],
  "caption": "dy/dx = eˣ(1 − x)²/(1 + x²)² ≥ 0: the curve never decreases, and its slope touches 0 only at x = 1."
}
```

**A point worth noticing.** The tangent at $x = 1$ is horizontal, yet $(1, \tfrac12 e)$ is neither a maximum nor a minimum. The derivative $\dfrac{e^x(1 - x)^2}{(1 + x^2)^2}$ is $\geq 0$ everywhere (a positive exponential times a square, over a square), so the function is increasing on both sides; the derivative just touches zero at $x = 1$ without changing sign. **"$f'(a) = 0$" does not imply "extreme value at $a$"** — compare $y = x^3$ at $0$. Chapter 4 (the First Derivative Test, inflection points) makes this precise; here you already have the picture.

---

## A Note on when not to use the Quotient Rule

> **Note.** Don't use the Quotient Rule *every* time you see a quotient. Sometimes it's easier to rewrite a quotient first to put it in a form that is simpler for the purpose of differentiation. For instance, although it is possible to differentiate the function
> $$F(x) = \frac{3x^2 + 2\sqrt{x}}{x}$$
> using the Quotient Rule, it is much easier to perform the division first and write the function as
> $$F(x) = 3x + 2x^{-1/2}$$
> before differentiating.

**Completing the Note's example both ways.** By division: $\dfrac{3x^2}{x} = 3x$ and $\dfrac{2x^{1/2}}{x} = 2x^{-1/2}$, so

$$F'(x) = 3 - x^{-3/2} = 3 - \frac{1}{x^{3/2}}$$

By the Quotient Rule (with $f = 3x^2 + 2x^{1/2}$, $f' = 6x + x^{-1/2}$, $g = x$, $g' = 1$):

$$F'(x) = \frac{x(6x + x^{-1/2}) - (3x^2 + 2x^{1/2})(1)}{x^2} = \frac{6x^2 + x^{1/2} - 3x^2 - 2x^{1/2}}{x^2} = \frac{3x^2 - x^{1/2}}{x^2} = 3 - x^{-3/2}$$

Same answer, three times the work. **Rule of thumb:** if the denominator is a *single term* (a monomial such as $x$, $\sqrt{x}$, $t^{1/3}$, $x^2$), divide it into each term of the numerator and use the Power Rule. Use the Quotient Rule when the denominator is a sum ($1 + x^2$, $x^3 + 6$, $B + Ce^x$) or an unknown function $g(x)$. Exercises 2, 19 and 22 are of the "divide first" type.

---

## Table of Differentiation Formulas

We summarize the differentiation formulas we have learned so far as follows.

> **Table of Differentiation Formulas.**
>
> | | | |
> |:---:|:---:|:---:|
> | $\dfrac{d}{dx}(c) = 0$ | $\dfrac{d}{dx}(x^n) = nx^{n-1}$ | $\dfrac{d}{dx}(e^x) = e^x$ |
> | $(cf)' = cf'$ | $(f + g)' = f' + g'$ | $(f - g)' = f' - g'$ |
> | $(fg)' = fg' + gf'$ | $\left(\dfrac{f}{g}\right)' = \dfrac{gf' - fg'}{g^2}$ | |

**What every symbol means.**
- $x$ — the independent variable; $\dfrac{d}{dx}$ means "the derivative with respect to $x$."
- $c$ — any constant (a fixed real number).
- $n$ — any real exponent (Section 3.1 extended the Power Rule to all real $n$).
- $e \approx 2.71828$ — the base of the natural exponential function.
- $f$, $g$ — differentiable functions of $x$; $f'$, $g'$ are their derivatives; $g \neq 0$ in the quotient formula.

With this table you can differentiate every polynomial, every rational function, every algebraic function built from powers and roots by $+$, $-$, $\times$, $\div$, and every such combination with $e^x$. Still missing: trigonometric functions (Section 3.3), compositions like $e^{x^2}$ or $\sqrt{1 + x^2}$ (the Chain Rule, Section 3.4), and logarithms (Section 3.6).

---

## Summary of the Quotient Rule (Part B)

| Statement | Formula | Variables |
|:---|:---|:---|
| Change in a quotient | $\Delta\!\left(\dfrac{u}{v}\right) = \dfrac{v\,\Delta u - u\,\Delta v}{v(v + \Delta v)}$ | $u = f(x)$, $v = g(x) \neq 0$; $\Delta u$, $\Delta v$ their changes |
| Quotient Rule, Leibniz form | $\dfrac{d}{dx}\!\left(\dfrac{u}{v}\right) = \dfrac{v\,\frac{du}{dx} - u\,\frac{dv}{dx}}{v^2}$ | $u$ numerator, $v$ denominator |
| Quotient Rule, prime form | $\left(\dfrac{f}{g}\right)' = \dfrac{gf' - fg'}{g^2}$ | $f$ numerator, $g$ denominator, $g \neq 0$ |
| Relative-rate form | $\dfrac{(f/g)'}{f/g} = \dfrac{f'}{f} - \dfrac{g'}{g}$ | growth rates; needs $f \neq 0$ too |
| Reciprocal Rule (Ex. 58) | $\left(\dfrac{1}{g}\right)' = -\dfrac{g'}{g^2}$ | the case $f = 1$ |

**Order matters:** $gf' - fg'$, denominator first. **Simplify first** when the denominator is a single term.

---

*End of Unit 2 of Section 3.2. Unit 3 covers all Section 3.2 exercises (1–58), including the graph-reading Exercises 47–48.*
