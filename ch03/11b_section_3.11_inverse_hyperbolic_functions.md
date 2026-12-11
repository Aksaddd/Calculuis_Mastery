# Section 3.11 — Hyperbolic Functions (Part B): Inverse Hyperbolic Functions

*Covers pp. 257–259 of the book (PDF pp. 285–287), from the heading "Inverse Hyperbolic Functions" to the end of the exposition, just before the Section 3.11 exercises. The definitions (2) of $\sinh^{-1}$, $\cosh^{-1}$, $\tanh^{-1}$, their graphs (Figures 8–10), the logarithmic formulas (3)–(5), Example 3, the derivative table (6), and Examples 4–5.*

---

## Inverse Hyperbolic Functions

You can see from Figures 1 and 3 that $\sinh$ and $\tanh$ are one-to-one functions and so they have inverse functions denoted by $\sinh^{-1}$ and $\tanh^{-1}$. Figure 2 shows that $\cosh$ is not one-to-one, but when restricted to the domain $[0, \infty)$ it becomes one-to-one. The inverse hyperbolic cosine function is defined as the inverse of this restricted function.

> **Definition (2) — Inverse hyperbolic sine, cosine, and tangent.**
> $$y = \sinh^{-1} x \iff \sinh y = x$$
> $$y = \cosh^{-1} x \iff \cosh y = x \quad\text{and}\quad y \ge 0$$
> $$y = \tanh^{-1} x \iff \tanh y = x$$

In each line, $x$ is the input of the inverse function (the *value* of the hyperbolic function) and $y$ is the output (the hyperbolic "angle" that produces it). The extra condition $y \ge 0$ for $\cosh^{-1}$ picks the right half of the U in Figure 2, exactly as $\cos^{-1}$ is defined by restricting $\cos$ to $[0, \pi]$ (Section 1.6).

**Notation warning.** $\sinh^{-1} x$ means the inverse function, *not* $\dfrac{1}{\sinh x}$ (that is $\operatorname{csch} x$). Many books and calculators write $\operatorname{arsinh}$, $\operatorname{arcosh}$, $\operatorname{artanh}$ ("area" functions, because the output is twice an area, Figure 7) or `asinh`, `acosh`, `atanh` in code.

**Why sinh and tanh are one-to-one.** Their derivatives, $\cosh x$ and $\operatorname{sech}^2 x$, are positive everywhere, so both functions are increasing on all of $\mathbb{R}$. The derivative of $\cosh$ is $\sinh x$, which changes sign at $0$, so $\cosh$ decreases then increases: not one-to-one, until we cut it at $0$.

The remaining inverse hyperbolic functions are defined similarly (see Exercise 28).

We can sketch the graphs of $\sinh^{-1}$, $\cosh^{-1}$, and $\tanh^{-1}$ in Figures 8, 9, and 10 by using Figures 1, 2, and 3. (Reflect each graph in the line $y = x$; domain and range trade places.)

> **Figure 8 — $y = \sinh^{-1} x$; domain $= \mathbb{R}$, range $= \mathbb{R}$.** Axes with origin $0$. A magenta curve passes through the origin with slope $1$, increasing everywhere, and bending over (concave down) to the right and (concave up) to the left: it keeps rising without bound but more and more slowly, like a logarithm in both directions. It is the reflection of Figure 1 in $y = x$.

```plot
{
  "title": "Figure 8 — y = sinh⁻¹x (domain ℝ, range ℝ)",
  "width": 460, "height": 300,
  "xRange": [-8, 8], "yRange": [-3.5, 3.5],
  "xStep": 2, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "asinh(x)", "color": "#c2185b", "width": 2.4, "label": "y = sinh⁻¹x"}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "color": "#c2185b"}
  ],
  "caption": "For large |x|, sinh⁻¹x ≈ ±ln(2|x|): it grows like a logarithm."
}
```

> **Figure 9 — $y = \cosh^{-1} x$; domain $= [1, \infty)$, range $= [0, \infty)$.** Axes with origin $0$, a tick at $1$ on the $x$-axis. A magenta curve starts at the point $(1, 0)$ on the $x$-axis, rising vertically at first (vertical tangent), then bending to the right and climbing slowly without bound. It is the reflection in $y = x$ of the right half ($x \ge 0$) of Figure 2.

```plot
{
  "title": "Figure 9 — y = cosh⁻¹x (domain [1, ∞), range [0, ∞))",
  "width": 460, "height": 300,
  "xRange": [-1, 8], "yRange": [-0.5, 3.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "acosh(x)", "domain": [1, 8], "color": "#c2185b", "width": 2.4, "label": "y = cosh⁻¹x"}
  ],
  "points": [
    {"x": 1, "y": 0, "style": "filled", "color": "#c2185b", "label": "(1, 0)", "labelDy": 16}
  ],
  "caption": "Vertical tangent at (1, 0), mirroring the horizontal tangent of cosh at (0, 1)."
}
```

> **Figure 10 — $y = \tanh^{-1} x$; domain $= (-1, 1)$, range $= \mathbb{R}$.** Axes with origin $0$, ticks at $-1$ and $1$ on the $x$-axis, and dashed vertical lines $x = -1$ and $x = 1$. A magenta curve passes through the origin with slope $1$, rises steeply, and shoots up to $+\infty$ as $x \to 1^-$ and down to $-\infty$ as $x \to -1^+$: the two dashed lines are vertical asymptotes. It is the reflection of Figure 3 in $y = x$ (the horizontal asymptotes $y = \pm 1$ have become vertical ones).

```plot
{
  "title": "Figure 10 — y = tanh⁻¹x (domain (−1, 1), range ℝ)",
  "width": 460, "height": 320,
  "xRange": [-2, 2], "yRange": [-3.5, 3.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "atanh(x)", "domain": [-0.999, 0.999], "color": "#c2185b", "width": 2.4, "label": "y = tanh⁻¹x"}
  ],
  "lines": [
    {"type": "vertical", "x": -1, "color": "#1f2430", "dash": "6 4"},
    {"type": "vertical", "x": 1, "color": "#1f2430", "dash": "6 4"}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "color": "#c2185b"}
  ]
}
```

---

## Logarithmic formulas

Since the hyperbolic functions are defined in terms of exponential functions, it's not surprising to learn that the inverse hyperbolic functions can be expressed in terms of logarithms. In particular, we have:

> **Formulas (3), (4), (5).**
> $$\text{(3)} \qquad \sinh^{-1} x = \ln\!\left(x + \sqrt{x^2 + 1}\right) \qquad x \in \mathbb{R}$$
> $$\text{(4)} \qquad \cosh^{-1} x = \ln\!\left(x + \sqrt{x^2 - 1}\right) \qquad x \ge 1$$
> $$\text{(5)} \qquad \tanh^{-1} x = \tfrac{1}{2}\ln\!\left(\frac{1 + x}{1 - x}\right) \qquad -1 < x < 1$$

*Margin note: Formula 3 is proved in Example 3. The proofs of Formulas 4 and 5 are requested in Exercises 26 and 27.*

In each formula, $x$ is the input of the inverse function and $\ln$ is the natural logarithm. The stated conditions are the domains: $x^2 - 1 \ge 0$ with $x \ge 1$ for (4), and $\frac{1 + x}{1 - x} > 0$, which happens exactly when $-1 < x < 1$, for (5).

**Sanity checks you can do in your head.**
- $x = 0$ in (3): $\ln(0 + 1) = 0$, and $\sinh 0 = 0$. ✓
- $x = 1$ in (4): $\ln(1 + 0) = 0$, and $\cosh 0 = 1$. ✓
- $x \to 1^-$ in (5): $\frac{1 + x}{1 - x} \to \infty$, so $\tanh^{-1} x \to \infty$: the vertical asymptote of Figure 10. ✓
- Large $x$ in (3) and (4): $x + \sqrt{x^2 \pm 1} \approx 2x$, so both are about $\ln(2x)$, matching the logarithmic growth in Figures 8 and 9.

**Where (5) shows up in practice.** Fisher's $z$-transformation in statistics is exactly $z = \tanh^{-1} r = \frac{1}{2}\ln\frac{1 + r}{1 - r}$, applied to a sample correlation coefficient $r \in (-1, 1)$. It stretches the bounded interval $(-1, 1)$ onto the whole real line so that the sampling distribution becomes approximately normal, which is how confidence intervals for correlations are built. The same shape is the *log-odds* (logit) of probability: with $p = \frac{1 + x}{2}$, formula (5) is half the logit $\ln\frac{p}{1 - p}$.

---

### Example 3 — The logarithmic formula for $\sinh^{-1}$

Show that $\sinh^{-1} x = \ln\!\left(x + \sqrt{x^2 + 1}\right)$.

***Solution.*** **Strategy:** write the defining equation $\sinh y = x$ in exponential form, and solve for $y$. Let $y = \sinh^{-1} x$. Then

$$x = \sinh y = \frac{e^y - e^{-y}}{2}$$

so, multiplying by $2$ and moving $2x$ to the right,

$$e^y - 2x - e^{-y} = 0$$

or, multiplying by $e^y$ (which turns $e^{-y}$ into $e^{-y}e^{y} = 1$ and $e^y$ into $e^{2y}$),

$$e^{2y} - 2xe^y - 1 = 0$$

This is really a quadratic equation in $e^y$:

$$(e^y)^2 - 2x(e^y) - 1 = 0$$

**Why that observation is the key.** Set $u = e^y$. The equation is $u^2 - 2xu - 1 = 0$: a quadratic in $u$ with coefficients $a = 1$, $b = -2x$, $c = -1$. Solving by the quadratic formula $u = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$, we get

$$e^y = \frac{2x \pm \sqrt{4x^2 + 4}}{2} = x \pm \sqrt{x^2 + 1}$$

(the simplification uses $\sqrt{4x^2 + 4} = \sqrt{4(x^2 + 1)} = 2\sqrt{x^2 + 1}$, then divides each term by $2$).

Note that $e^y > 0$, but $x - \sqrt{x^2 + 1} < 0$ (because $x < \sqrt{x^2 + 1}$). Thus the minus sign is inadmissible and we have

$$e^y = x + \sqrt{x^2 + 1}$$

**Why $x < \sqrt{x^2 + 1}$ for every $x$.** If $x < 0$ it is obvious (a negative number is less than a positive one). If $x \ge 0$, then $x = \sqrt{x^2} < \sqrt{x^2 + 1}$ because the square root is increasing. So the "minus" root is always negative and an exponential can never equal it.

Therefore, taking natural logarithms of both sides,

$$y = \ln(e^y) = \ln\!\left(x + \sqrt{x^2 + 1}\right)$$

(See Exercise 25 for another method.) ∎

**The general recipe for inverting an exponential combination.** (1) Write $x = $ (the hyperbolic function of $y$) in terms of $e^y$; (2) clear $e^{-y}$ by multiplying through by $e^y$; (3) solve the resulting quadratic in $e^y$; (4) discard any root that is not positive; (5) take $\ln$. Exercises 26, 27(a) and 28 all run on this recipe. For $\cosh^{-1}$ (Exercise 26) both roots $x \pm \sqrt{x^2 - 1}$ are positive, and the condition $y \ge 0$ (that is, $e^y \ge 1$) is what selects the plus sign.

---

## Derivatives of inverse hyperbolic functions

> **Table 6 — Derivatives of Inverse Hyperbolic Functions.**
> $$\frac{d}{dx}(\sinh^{-1} x) = \frac{1}{\sqrt{1 + x^2}} \qquad\qquad \frac{d}{dx}(\operatorname{csch}^{-1} x) = -\frac{1}{|x|\sqrt{x^2 + 1}}$$
> $$\frac{d}{dx}(\cosh^{-1} x) = \frac{1}{\sqrt{x^2 - 1}} \qquad\qquad \frac{d}{dx}(\operatorname{sech}^{-1} x) = -\frac{1}{x\sqrt{1 - x^2}}$$
> $$\frac{d}{dx}(\tanh^{-1} x) = \frac{1}{1 - x^2} \qquad\qquad \frac{d}{dx}(\coth^{-1} x) = \frac{1}{1 - x^2}$$

*Margin note: Notice that the formulas for the derivatives of $\tanh^{-1} x$ and $\coth^{-1} x$ appear to be identical. But the domains of these functions have no numbers in common: $\tanh^{-1} x$ is defined for $|x| < 1$, whereas $\coth^{-1} x$ is defined for $|x| > 1$.*

The domains, for reference: $\sinh^{-1}$ on $\mathbb{R}$; $\cosh^{-1}$ differentiable for $x > 1$ (vertical tangent at $x = 1$); $\tanh^{-1}$ on $(-1, 1)$; $\operatorname{csch}^{-1}$ for $x \ne 0$; $\operatorname{sech}^{-1}$ on $(0, 1)$ for the derivative (defined on $(0, 1]$); $\coth^{-1}$ for $|x| > 1$.

The inverse hyperbolic functions are all differentiable because the hyperbolic functions are differentiable. The formulas in Table 6 can be proved either by the method for inverse functions or by differentiating Formulas 3, 4, and 5.

**Compare with the inverse trig derivatives (Section 3.5).**

| Inverse trigonometric | Inverse hyperbolic |
|:---|:---|
| $(\sin^{-1} x)' = \dfrac{1}{\sqrt{1 - x^2}}$ | $(\sinh^{-1} x)' = \dfrac{1}{\sqrt{1 + x^2}}$ |
| $(\cos^{-1} x)' = -\dfrac{1}{\sqrt{1 - x^2}}$ | $(\cosh^{-1} x)' = \dfrac{1}{\sqrt{x^2 - 1}}$ |
| $(\tan^{-1} x)' = \dfrac{1}{1 + x^2}$ | $(\tanh^{-1} x)' = \dfrac{1}{1 - x^2}$ |

**Why these matter so much: integration.** Read Table 6 backwards and it says
$$\int \frac{dx}{\sqrt{1 + x^2}} = \sinh^{-1} x + C, \qquad \int \frac{dx}{\sqrt{x^2 - 1}} = \cosh^{-1} x + C, \qquad \int \frac{dx}{1 - x^2} = \tanh^{-1} x + C$$
($C$ an arbitrary constant). Together with $\int \frac{dx}{\sqrt{1 - x^2}} = \sin^{-1} x + C$ and $\int \frac{dx}{1 + x^2} = \tan^{-1} x + C$, these cover every integrand of the form $1/\sqrt{\pm x^2 \pm 1}$ and $1/(1 \pm x^2)$. Chapter 7 (trigonometric substitution, Section 7.3, and partial fractions, Section 7.4) reaches the same answers in their logarithmic form (3)–(5).

---

### Example 4 — The derivative of $\sinh^{-1}$, two ways

Prove that $\dfrac{d}{dx}(\sinh^{-1} x) = \dfrac{1}{\sqrt{1 + x^2}}$.

***Solution 1 (implicit differentiation, the inverse-function method).*** Let $y = \sinh^{-1} x$. Then $\sinh y = x$. If we differentiate this equation implicitly with respect to $x$, we get

$$\cosh y\,\frac{dy}{dx} = 1$$

(the left side by the Chain Rule: the derivative of $\sinh$ is $\cosh$, evaluated at $y$, times $dy/dx$).

Since $\cosh^2 y - \sinh^2 y = 1$ and $\cosh y \ge 0$, we have $\cosh y = \sqrt{1 + \sinh^2 y}$, so

$$\frac{dy}{dx} = \frac{1}{\cosh y} = \frac{1}{\sqrt{1 + \sinh^2 y}} = \frac{1}{\sqrt{1 + x^2}}$$

**Why we needed $\cosh y \ge 0$.** Solving $\cosh^2 y = 1 + \sinh^2 y$ gives $\cosh y = \pm\sqrt{1 + \sinh^2 y}$; the sign is settled because $\cosh$ is always positive. The last step substitutes $\sinh y = x$, which is the whole point: we want the answer in terms of $x$, and the identity converts $\cosh y$ (unknown in terms of $x$) into $\sinh y$ (which *is* $x$). This is the same move as in the derivative of $\sin^{-1}$ in Section 3.5, where $\cos y = \sqrt{1 - \sin^2 y}$.

***Solution 2 (differentiate the logarithmic formula).*** From Equation 3 (proved in Example 3), we have

$$\frac{d}{dx}(\sinh^{-1} x) = \frac{d}{dx}\ln\!\left(x + \sqrt{x^2 + 1}\right)$$

By the Chain Rule with $\frac{d}{dx}\ln u = \frac{1}{u}\frac{du}{dx}$, where $u = x + \sqrt{x^2 + 1}$:

$$= \frac{1}{x + \sqrt{x^2 + 1}}\,\frac{d}{dx}\!\left(x + \sqrt{x^2 + 1}\right)$$

The inner derivative is $1 + \frac{1}{2}(x^2 + 1)^{-1/2}(2x) = 1 + \frac{x}{\sqrt{x^2 + 1}}$:

$$= \frac{1}{x + \sqrt{x^2 + 1}}\left(1 + \frac{x}{\sqrt{x^2 + 1}}\right)$$

Combine the bracket over the common denominator $\sqrt{x^2 + 1}$:

$$= \frac{\sqrt{x^2 + 1} + x}{\left(x + \sqrt{x^2 + 1}\right)\sqrt{x^2 + 1}}$$

The numerator $\sqrt{x^2 + 1} + x$ is the same as the first factor of the denominator, so it cancels:

$$= \frac{1}{\sqrt{x^2 + 1}} \qquad ∎$$

**Which solution to prefer.** Solution 1 is shorter and generalizes to every row of Table 6 (Exercise 29); it only needs an identity linking the hyperbolic function to its derivative. Solution 2 needs the logarithmic formula first but is pure mechanical differentiation. The "miraculous" cancellation in Solution 2 is no miracle: it happens because the answer has to agree with Solution 1.

---

### Example 5 — Inverse hyperbolic tangent with the Chain Rule

Find $\dfrac{d}{dx}\left[\tanh^{-1}(\sin x)\right]$.

***Solution.*** Using Table 6 and the Chain Rule (outer function $\tanh^{-1} u$, inner $u = \sin x$), we have

$$\frac{d}{dx}\left[\tanh^{-1}(\sin x)\right] = \frac{1}{1 - (\sin x)^2}\,\frac{d}{dx}(\sin x)$$

$$= \frac{1}{1 - \sin^2 x}\cos x = \frac{\cos x}{\cos^2 x} = \sec x$$

The simplification uses the Pythagorean identity $1 - \sin^2 x = \cos^2 x$, then cancels one factor of $\cos x$. ∎

**Domain check.** $\tanh^{-1} u$ needs $|u| < 1$, so $\tanh^{-1}(\sin x)$ is defined wherever $\sin x \ne \pm 1$, that is, wherever $\cos x \ne 0$: exactly where $\sec x$ is defined. The formula and the domain agree, which is a good sign.

**A connection worth noticing.** Since $(\tanh^{-1}(\sin x))' = \sec x$, reading backwards gives $\int \sec x\,dx = \tanh^{-1}(\sin x) + C$. Using (5), $\tanh^{-1}(\sin x) = \frac{1}{2}\ln\frac{1 + \sin x}{1 - \sin x}$, which simplifies to the familiar $\ln|\sec x + \tan x|$ of Section 7.2. The function $\tanh^{-1}(\sin x)$ (the "Gudermannian inverse") is also the vertical coordinate on a Mercator map at latitude $x$, which is why the integral of $\sec$ was first tabulated by navigators. Exercise 56 is the same relationship seen from the other side.

---

*End of Unit 2 of Section 3.11. Unit 3 gives all the Section 3.11 exercises (1–57).*
