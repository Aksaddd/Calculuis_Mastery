# Chapter 3 Review — Concept Check, True-False Quiz, Exercises 1–61

*Covers pp. 261–262 of the book (PDF pp. 289–290). The review starts partway down p. 261, right after the last Section 3.11 exercise (57). This unit gives the 5-question Concept Check and the 12-statement True-False Quiz, each followed by model answers written for these notes, and then the first half of the Review Exercises: the fifty "calculate $y'$" drills, higher derivatives, and tangent and normal lines (Exercises 1–61).*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (None in the Chapter 3 Review: the review pages carry no cyan boxes. The cyan "1–50" is only Stewart's label for a shared instruction.)
- `[GRAPH]` — graphing calculator or software recommended. (None in Exercises 1–61; they start at Exercise 62, in Unit 2.)
- `[CAS]` — computer algebra system required. (None in the review.)

---

## How to use this unit

Chapter 3 is the "machinery" chapter. Chapter 2 defined the derivative as a limit; Chapter 3 replaced the limit with a short list of rules (power, constant multiple, sum, product, quotient, chain), a table of derivatives of the elementary functions, and two techniques for awkward cases (implicit and logarithmic differentiation). It then put the machinery to work: rates of change in the sciences, exponential growth and decay, related rates, linear approximation, and hyperbolic functions.

The Concept Check asks you to *state* all of that. The True-False Quiz tests whether you know the rules exactly, including the places where a plausible-looking "rule" is wrong (the product rule is not $f'g'$; $e^2$ is a constant). The fifty drills that follow are the fluency test: by the end of Chapter 3 each one should take you a minute or two. Cover each answer below, write your own, then compare.

---

## Concept Check

**1.** State each differentiation rule both in symbols and in words.
- (a) The Power Rule &nbsp; (b) The Constant Multiple Rule
- (c) The Sum Rule &nbsp; (d) The Difference Rule
- (e) The Product Rule &nbsp; (f) The Quotient Rule
- (g) The Chain Rule

*Answer.* Throughout, $f$ and $g$ are differentiable functions of $x$, $c$ is a constant, and $n$ is any real number.

| Rule | In symbols | In words |
|:---|:---|:---|
| (a) Power | $\dfrac{d}{dx}(x^n) = nx^{n-1}$ | Bring the exponent down as a factor, then lower the exponent by 1. |
| (b) Constant Multiple | $\dfrac{d}{dx}[c\,f(x)] = c\,f'(x)$ | The derivative of a constant times a function is the constant times the derivative. |
| (c) Sum | $\dfrac{d}{dx}[f(x) + g(x)] = f'(x) + g'(x)$ | The derivative of a sum is the sum of the derivatives. |
| (d) Difference | $\dfrac{d}{dx}[f(x) - g(x)] = f'(x) - g'(x)$ | The derivative of a difference is the difference of the derivatives. |
| (e) Product | $\dfrac{d}{dx}[f(x)g(x)] = f(x)g'(x) + g(x)f'(x)$ | The first times the derivative of the second, plus the second times the derivative of the first. |
| (f) Quotient | $\dfrac{d}{dx}\!\left[\dfrac{f(x)}{g(x)}\right] = \dfrac{g(x)f'(x) - f(x)g'(x)}{[g(x)]^2}$ | The denominator times the derivative of the numerator, minus the numerator times the derivative of the denominator, all over the square of the denominator. |
| (g) Chain | $\dfrac{d}{dx}f(g(x)) = f'(g(x))\,g'(x)$; in Leibniz form $\dfrac{dy}{dx} = \dfrac{dy}{du}\dfrac{du}{dx}$ | Differentiate the outer function $f$ evaluated at the inner function $g(x)$, then multiply by the derivative of the inner function. |

In the Leibniz form of the Chain Rule, $y = f(u)$ is the outer function of the intermediate variable $u$, and $u = g(x)$ is the inner function of $x$.

**2.** State the derivative of each function.
- (a) $y = x^n$ &nbsp; (b) $y = e^x$ &nbsp; (c) $y = a^x$
- (d) $y = \ln x$ &nbsp; (e) $y = \log_a x$ &nbsp; (f) $y = \sin x$
- (g) $y = \cos x$ &nbsp; (h) $y = \tan x$ &nbsp; (i) $y = \csc x$
- (j) $y = \sec x$ &nbsp; (k) $y = \cot x$ &nbsp; (l) $y = \sin^{-1}x$
- (m) $y = \cos^{-1}x$ &nbsp; (n) $y = \tan^{-1}x$ &nbsp; (o) $y = \sinh x$
- (p) $y = \cosh x$ &nbsp; (q) $y = \tanh x$ &nbsp; (r) $y = \sinh^{-1}x$
- (s) $y = \cosh^{-1}x$ &nbsp; (t) $y = \tanh^{-1}x$

*Answer.* Here $n$ is any real exponent, $a$ is a positive base with $a \ne 1$, and $\ln a$ is the natural logarithm of that base. (Sections where each was derived are in brackets.)

| Function | Derivative | | Function | Derivative |
|:---|:---|:---|:---|:---|
| (a) $x^n$ | $nx^{n-1}$ [3.1, 3.6] | | (k) $\cot x$ | $-\csc^2 x$ [3.3] |
| (b) $e^x$ | $e^x$ [3.1] | | (l) $\sin^{-1}x$ | $\dfrac{1}{\sqrt{1 - x^2}}$ [3.5] |
| (c) $a^x$ | $a^x \ln a$ [3.4] | | (m) $\cos^{-1}x$ | $-\dfrac{1}{\sqrt{1 - x^2}}$ [3.5] |
| (d) $\ln x$ | $\dfrac{1}{x}$ [3.6] | | (n) $\tan^{-1}x$ | $\dfrac{1}{1 + x^2}$ [3.5] |
| (e) $\log_a x$ | $\dfrac{1}{x \ln a}$ [3.6] | | (o) $\sinh x$ | $\cosh x$ [3.11] |
| (f) $\sin x$ | $\cos x$ [3.3] | | (p) $\cosh x$ | $\sinh x$ [3.11] |
| (g) $\cos x$ | $-\sin x$ [3.3] | | (q) $\tanh x$ | $\operatorname{sech}^2 x$ [3.11] |
| (h) $\tan x$ | $\sec^2 x$ [3.3] | | (r) $\sinh^{-1}x$ | $\dfrac{1}{\sqrt{1 + x^2}}$ [3.11] |
| (i) $\csc x$ | $-\csc x \cot x$ [3.3] | | (s) $\cosh^{-1}x$ | $\dfrac{1}{\sqrt{x^2 - 1}}$ [3.11] |
| (j) $\sec x$ | $\sec x \tan x$ [3.3] | | (t) $\tanh^{-1}x$ | $\dfrac{1}{1 - x^2}$ [3.11] |

Two memory devices. First, the "co-" functions ($\cos$, $\cot$, $\csc$, $\cos^{-1}$) all carry a minus sign. Second, the hyperbolic table is the trigonometric table with signs adjusted: $\cosh' = +\sinh$ (no minus), and the inverse-hyperbolic derivatives replace $1 - x^2$ under the root by $1 + x^2$ or $x^2 - 1$. In practice every entry is used together with the Chain Rule: $\dfrac{d}{dx}\sin u = \cos u \,\dfrac{du}{dx}$, where $u$ is any differentiable function of $x$.

**3.**
- (a) How is the number $e$ defined?
- (b) Express $e$ as a limit.
- (c) Why is the natural exponential function $y = e^x$ used more often in calculus than the other exponential functions $y = a^x$?
- (d) Why is the natural logarithmic function $y = \ln x$ used more often in calculus than the other logarithmic functions $y = \log_a x$?

*Answer.*
- (a) $e$ is the unique positive base for which the exponential curve crosses the $y$-axis with slope exactly 1:
$$\lim_{h \to 0}\frac{e^h - 1}{h} = 1.$$
Here $h$ is the step in the difference quotient of $a^x$ at $x = 0$; for a general base $a$ this limit is some number (it turns out to be $\ln a$), and $e$ is the base that makes it 1. Numerically $e \approx 2.71828$.
- (b) $$e = \lim_{x \to 0}(1 + x)^{1/x} = \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n,$$
where $x$ is a real number tending to 0 and $n$ is a positive integer tending to infinity (Section 3.6). The second form is compound interest: one dollar at 100% annual interest compounded $n$ times a year grows to $(1 + 1/n)^n$ dollars, and continuous compounding gives $e$ dollars.
- (c) Because its derivative is itself: $\dfrac{d}{dx}e^x = e^x$, whereas $\dfrac{d}{dx}a^x = a^x \ln a$ carries the nuisance factor $\ln a$. Every other exponential can be written $a^x = e^{x\ln a}$, so nothing is lost by working with base $e$. This is why growth rates in science and finance are quoted as continuous rates $k$ in $y_0 e^{kt}$.
- (d) For the same reason: $\dfrac{d}{dx}\ln x = \dfrac{1}{x}$, whereas $\dfrac{d}{dx}\log_a x = \dfrac{1}{x\ln a}$. The natural log is the log with no conversion constant in its derivative.

**4.**
- (a) Explain how implicit differentiation works.
- (b) Explain how logarithmic differentiation works.

*Answer.*
- (a) When $y$ is defined implicitly by an equation $F(x, y) = 0$ (such as $x^3 + y^3 = 6xy$) and solving for $y$ is hard or impossible, assume $y$ is a differentiable function of $x$, differentiate **both sides** with respect to $x$, and treat every occurrence of $y$ with the Chain Rule: $\dfrac{d}{dx}[y^3] = 3y^2\,\dfrac{dy}{dx}$. The result is linear in $y'$, so collect the $y'$ terms on one side and solve. The answer generally contains both $x$ and $y$, which is fine: you evaluate it at a point $(x, y)$ on the curve.
- (b) For a function built from products, quotients and powers (especially variable powers like $x^{\sqrt x}$), (1) take natural logarithms of both sides of $y = f(x)$; (2) use the laws of logarithms to turn products into sums, quotients into differences and powers into multiples; (3) differentiate implicitly; (4) solve for $y'$ by multiplying through by $y$, then replace $y$ by $f(x)$. Since $\ln$ is only defined for positive values, for a function that can be negative one works with $\ln|y|$, and the rule $\dfrac{d}{dx}\ln|x| = \dfrac{1}{x}$ makes the steps identical.

**5.**
- (a) Write an expression for the linearization of $f$ at $a$.
- (b) If $y = f(x)$, write an expression for the differential $dy$.
- (c) If $dx = \Delta x$, draw a picture showing the geometric meanings of $\Delta y$ and $dy$.

*Answer.*
- (a) $$L(x) = f(a) + f'(a)(x - a),$$
where $a$ is the base point, $f(a)$ and $f'(a)$ are the function's value and slope there, $x$ is a nearby input, and $L$ is the tangent line at $(a, f(a))$ used as an approximation: $f(x) \approx L(x)$ for $x$ near $a$.
- (b) $$dy = f'(x)\,dx,$$
where $dx$ is an independent variable (any real number, thought of as a small change in $x$) and $dy$ is the resulting change along the tangent line.
- (c) Start at $P(x, f(x))$ and move a distance $dx = \Delta x$ to the right. The **actual** change in the function, $\Delta y = f(x + \Delta x) - f(x)$, is the rise from $P$ to the point $Q$ on the **curve**. The **differential** $dy$ is the rise from $P$ to the point $R$ on the **tangent line**. For a concave-up curve the tangent lies below the curve, so $dy < \Delta y$; the gap $\Delta y - dy$ shrinks faster than $\Delta x$ itself as $\Delta x \to 0$.

> **Figure (Concept Check 5c) — The meanings of $\Delta y$ and $dy$.** Drawn for $f(x) = \tfrac14 x^2 + 1$ at $x = 1$ with $dx = \Delta x = 2$. $P(1, 1.25)$ is on the curve; the tangent line at $P$ has slope $f'(1) = 0.5$. Moving 2 units right: $Q(3, 3.25)$ is on the curve and $R(3, 2.25)$ is on the tangent line. The horizontal segment from $P$ to $S(3, 1.25)$ is $dx$; the vertical segment $SR$ (length 1) is $dy$; the vertical segment $SQ$ (length 2) is $\Delta y$.

```plot
{ "title": "Δy (to the curve) versus dy (to the tangent line)", "width": 480, "height": 320,
  "xRange": [-0.5, 4], "yRange": [0, 4.5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x*x/4 + 1", "color": "#1f6fb2", "width": 2, "label": "y = f(x)"},
             {"fn": "1.25 + 0.5*(x - 1)", "color": "#b04a2f", "width": 2, "label": "tangent at P"},
             {"data": [[1, 1.25], [3, 1.25]], "mode": "line", "color": "#555"},
             {"data": [[3.08, 1.25], [3.08, 2.25]], "mode": "line", "color": "#b04a2f", "width": 3},
             {"data": [[2.92, 1.25], [2.92, 3.25]], "mode": "line", "color": "#1f6fb2", "width": 3}],
  "points": [{"x": 1, "y": 1.25, "label": "P"}, {"x": 3, "y": 3.25, "label": "Q"},
             {"x": 3, "y": 2.25, "label": "R"}, {"x": 3, "y": 1.25, "label": "S"}],
  "annotations": [{"x": 2, "y": 1.0, "text": "dx = Δx"}, {"x": 3.5, "y": 1.75, "text": "dy", "color": "#b04a2f"},
                  {"x": 2.45, "y": 2.6, "text": "Δy", "color": "#1f6fb2"}] }
```

---

## True-False Quiz

*Determine whether the statement is true or false. If it is true, explain why. If it is false, explain why or give an example that disproves the statement.*

**1.** If $f$ and $g$ are differentiable, then
$$\frac{d}{dx}[f(x) + g(x)] = f'(x) + g'(x)$$

**2.** If $f$ and $g$ are differentiable, then
$$\frac{d}{dx}[f(x)g(x)] = f'(x)g'(x)$$

**3.** If $f$ and $g$ are differentiable, then
$$\frac{d}{dx}[f(g(x))] = f'(g(x))\,g'(x)$$

**4.** If $f$ is differentiable, then $\dfrac{d}{dx}\sqrt{f(x)} = \dfrac{f'(x)}{2\sqrt{f(x)}}$.

**5.** If $f$ is differentiable, then $\dfrac{d}{dx}f\!\left(\sqrt{x}\right) = \dfrac{f'(x)}{2\sqrt{x}}$.

**6.** If $y = e^2$, then $y' = 2e$.

**7.** $\dfrac{d}{dx}(10^x) = x10^{x-1}$

**8.** $\dfrac{d}{dx}(\ln 10) = \dfrac{1}{10}$

**9.** $\dfrac{d}{dx}(\tan^2 x) = \dfrac{d}{dx}(\sec^2 x)$

**10.** $\dfrac{d}{dx}\left|x^2 + x\right| = \left|2x + 1\right|$

**11.** If $g(x) = x^5$, then $\displaystyle \lim_{x \to 2}\frac{g(x) - g(2)}{x - 2} = 80$.

**12.** An equation of the tangent line to the parabola $y = x^2$ at $(-2, 4)$ is $y - 4 = 2x(x + 2)$.

---

### True-False — answers with reasons

*Not from Stewart; compiled for your self-check.*

| # | T/F | Why |
|:---:|:---:|:---|
| 1 | **T** | The Sum Rule (Section 3.1). It follows from the Sum Law for limits applied to the difference quotient. |
| 2 | **F** | The Product Rule is $fg' + gf'$, not $f'g'$. Counterexample: $f(x) = g(x) = x$ gives $\frac{d}{dx}(x^2) = 2x$, but $f'g' = 1$. |
| 3 | **T** | This is the Chain Rule (Section 3.4). |
| 4 | **T** | Chain Rule with outer function $\sqrt{u}$ (derivative $\frac{1}{2\sqrt u}$) and inner function $u = f(x)$ (derivative $f'(x)$). Valid wherever $f(x) > 0$. |
| 5 | **F** | The outer derivative must be evaluated at the inner function: $\frac{d}{dx}f(\sqrt x) = f'(\sqrt x)\cdot\frac{1}{2\sqrt x}$. Counterexample: $f(x) = x^2$ gives $f(\sqrt x) = x$ with derivative 1, while $\frac{f'(x)}{2\sqrt x} = \frac{2x}{2\sqrt x} = \sqrt x$. |
| 6 | **F** | $e^2 \approx 7.39$ is a constant, so $y' = 0$. The Power Rule needs a *variable* base. |
| 7 | **F** | $10^x$ has a variable *exponent*; it is an exponential, not a power. $\frac{d}{dx}10^x = 10^x \ln 10$. |
| 8 | **F** | $\ln 10 \approx 2.303$ is a constant, so its derivative is 0. (The formula $1/x$ is for the *function* $\ln x$.) |
| 9 | **T** | $\sec^2 x = 1 + \tan^2 x$, so the two functions differ by the constant 1 and have the same derivative. Directly: both derivatives equal $2\tan x\sec^2 x$. |
| 10 | **F** | By the Chain Rule, $\frac{d}{dx}\lvert u\rvert = \frac{u}{\lvert u\rvert}u'$, so $\frac{d}{dx}\lvert x^2 + x\rvert = \frac{x^2 + x}{\lvert x^2 + x\rvert}(2x + 1)$, which is negative where $x^2 + x < 0$ and $2x + 1 > 0$. Counterexample: at $x = -\tfrac14$, $x^2 + x = -\tfrac{3}{16} < 0$, so near there $\lvert x^2 + x\rvert = -x^2 - x$ with derivative $-2x - 1 = -\tfrac12$, while $\lvert 2x + 1\rvert = \tfrac12$. Also, $\lvert x^2 + x\rvert$ is not differentiable at all at $x = 0$ and $x = -1$ (corners). |
| 11 | **T** | The limit is the definition of $g'(2)$. Since $g'(x) = 5x^4$, $g'(2) = 5 \cdot 16 = 80$. |
| 12 | **F** | $y - 4 = 2x(x + 2)$ is not even a line (it is quadratic in $x$). The slope must be the *number* $f'(-2) = 2(-2) = -4$, giving $y - 4 = -4(x + 2)$, that is, $y = -4x - 4$. The error is writing $f'(x) = 2x$ instead of $f'(a) = 2a$ evaluated at $a = -2$. |

The shared trap behind 6, 7 and 8: before differentiating, ask *where is the variable?* In the base only (power rule), in the exponent only (exponential rule), in both (logarithmic differentiation), or nowhere (a constant, derivative 0).

> **Figure (True-False 12) — The tangent line versus the wrong "tangent".** The parabola $y = x^2$ (blue) with the correct tangent line $y = -4x - 4$ at $(-2, 4)$ (red), and the curve $y = 4 + 2x(x + 2) = 2x^2 + 4x + 4$ from the false statement (grey). The grey curve happens to touch the parabola at $(-2, 4)$ with the same slope $-4$, but it is a parabola, not a line.

```plot
{ "title": "True-False 12: y = x², its tangent at (−2, 4), and y − 4 = 2x(x + 2)", "width": 480, "height": 320,
  "xRange": [-4.5, 1.5], "yRange": [-2, 14], "xStep": 1, "yStep": 2,
  "curves": [{"fn": "x*x", "color": "#1f6fb2", "width": 2, "label": "y = x²"},
             {"fn": "-4*x - 4", "color": "#b04a2f", "width": 2, "label": "y = −4x − 4"},
             {"fn": "2*x*x + 4*x + 4", "color": "#888", "width": 1.5, "label": "y = 2x² + 4x + 4"}],
  "points": [{"x": -2, "y": 4, "label": "(−2, 4)"}] }
```

---

## Review Exercises 1–61

*The cyan "1–50" in the book is a shared-instruction label, not a hint box.*

---

## Calculate the derivative (Exercises 1–50)

**1–50.** Calculate $y'$.

**1.** $y = (x^4 - 3x^2 + 5)^3$

**2.** $y = \cos(\tan x)$

**3.** $y = \sqrt{x} + \dfrac{1}{\sqrt[3]{x^4}}$

**4.** $y = \dfrac{3x - 2}{\sqrt{2x + 1}}$

**5.** $y = 2x\sqrt{x^2 + 1}$

**6.** $y = \dfrac{e^x}{1 + x^2}$

**7.** $y = e^{\sin 2\theta}$

**8.** $y = e^{-t}(t^2 - 2t + 2)$

**9.** $y = \dfrac{t}{1 - t^2}$

**10.** $y = e^{mx}\cos nx$

**11.** $y = \sqrt{x}\cos\sqrt{x}$

**12.** $y = (\arcsin 2x)^2$

**13.** $y = \dfrac{e^{1/x}}{x^2}$

**14.** $y = \dfrac{1}{\sin(x - \sin x)}$

**15.** $xy^4 + x^2y = x + 3y$

**16.** $y = \ln(\csc 5x)$

**17.** $y = \dfrac{\sec 2\theta}{1 + \tan 2\theta}$

**18.** $x^2\cos y + \sin 2y = xy$

**19.** $y = e^{cx}(c\sin x - \cos x)$

**20.** $y = \ln(x^2e^x)$

**21.** $y = 3^{x\ln x}$

**22.** $y = \sec(1 + x^2)$

**23.** $y = (1 - x^{-1})^{-1}$

**24.** $y = 1\big/\sqrt[3]{x + \sqrt{x}}$

**25.** $\sin(xy) = x^2 - y$

**26.** $y = \sqrt{\sin\sqrt{x}}$

**27.** $y = \log_5(1 + 2x)$

**28.** $y = (\cos x)^x$

**29.** $y = \ln\sin x - \tfrac12\sin^2 x$

**30.** $y = \dfrac{(x^2 + 1)^4}{(2x + 1)^3(3x - 1)^5}$

**31.** $y = x\tan^{-1}(4x)$

**32.** $y = e^{\cos x} + \cos(e^x)$

**33.** $y = \ln\lvert\sec 5x + \tan 5x\rvert$

**34.** $y = 10^{\tan \pi\theta}$

**35.** $y = \cot(3x^2 + 5)$

**36.** $y = \sqrt{t\ln(t^4)}$

**37.** $y = \sin\!\left(\tan\sqrt{1 + x^3}\right)$

**38.** $y = \arctan\!\left(\arcsin\sqrt{x}\right)$

**39.** $y = \tan^2(\sin\theta)$

**40.** $xe^y = y - 1$

**41.** $y = \dfrac{\sqrt{x + 1}\,(2 - x)^5}{(x + 3)^7}$

**42.** $y = \dfrac{(x + \lambda)^4}{x^4 + \lambda^4}$

**43.** $y = x\sinh(x^2)$

**44.** $y = \dfrac{\sin mx}{x}$

**45.** $y = \ln(\cosh 3x)$

**46.** $y = \ln\left|\dfrac{x^2 - 4}{2x + 5}\right|$

**47.** $y = \cosh^{-1}(\sinh x)$

**48.** $y = x\tanh^{-1}\sqrt{x}$

**49.** $y = \cos\!\left(e^{\sqrt{\tan 3x}}\right)$

**50.** $y = \sin^2\!\left(\cos\sqrt{\sin \pi x}\right)$

### Technique map for 1–50

*Not from Stewart; a sorting of the fifty drills by the main move each one needs, so you can practise one technique at a time. Almost every one also needs the Chain Rule.*

| Main technique | Exercises |
|:---|:---|
| Chain Rule on a power, root or nested composition | 1, 2, 3, 7, 22, 24, 26, 35, 37, 39, 49, 50 |
| Product Rule (with chain inside) | 5, 8, 10, 11, 19, 31, 43, 48 |
| Quotient Rule | 4, 6, 9, 13, 14, 17, 42, 44 |
| Implicit differentiation | 15, 18, 25, 40 |
| Simplify with log laws first, then differentiate | 16, 20, 29, 33, 36, 45, 46 |
| Logarithmic differentiation (variable base and exponent, or many factors) | 21 (or rewrite $3^{x\ln x} = e^{(x\ln x)\ln 3}$), 28, 30, 41 |
| Exponentials and logs to other bases | 21, 27, 34 |
| Inverse trigonometric | 12, 31, 38 |
| Hyperbolic and inverse hyperbolic | 43, 45, 47, 48 |
| Algebra first (a rewrite makes it trivial) | 23 (note $(1 - x^{-1})^{-1} = \frac{x}{x - 1}$), 20 ($\ln(x^2e^x) = 2\ln x + x$) |

**Notes and traps.**
- **Simplify before you differentiate.** In 20, $\ln(x^2e^x) = 2\ln x + x$ gives $y' = \frac{2}{x} + 1$ in one line. In 46, $\ln\left|\frac{x^2 - 4}{2x + 5}\right| = \ln|x^2 - 4| - \ln|2x + 5|$. In 36, $\ln(t^4) = 4\ln t$. In 16, $\ln(\csc 5x) = -\ln(\sin 5x)$. Each rewrite trades a quotient or product rule for a subtraction.
- **Look for planted cancellations.** Several drills are built so the answer collapses. In 8, $\frac{d}{dt}[e^{-t}(t^2 - 2t + 2)]$ simplifies to $-(t - 2)^2e^{-t}$. In 19, the product rule terms combine to $(c^2 + 1)e^{cx}\sin x$. In 29, $\cot x - \sin x\cos x$ simplifies to $\cos^2 x\cot x$ (write $\cot x(1 - \sin^2 x)$). In 33, the derivative of $\ln|\sec 5x + \tan 5x|$ is $5\sec 5x$: the same computation that will give $\int \sec x\,dx$ in Chapter 7. When an answer looks messy, factor before stopping.
- **Implicit differentiation (15, 18, 25, 40).** Every $y$ gets a $y'$ from the Chain Rule, and products such as $xy^4$ or $\sin(xy)$ need the Product Rule *inside*: $\frac{d}{dx}\sin(xy) = \cos(xy)\,(y + xy')$.
- **Variable base and variable exponent (21, 28).** Neither the Power Rule nor the exponential rule applies to $(\cos x)^x$. Take logs: $\ln y = x\ln\cos x$, differentiate, and multiply by $y$. This is the same move that differentiates a continuously compounded growth factor whose rate itself depends on time.
- **Long products and quotients (30, 41).** Logarithmic differentiation turns one huge quotient rule into a sum of simple fractions: for 30, $\frac{y'}{y} = \frac{8x}{x^2 + 1} - \frac{6}{2x + 1} - \frac{15}{3x - 1}$.
- **Hyperbolic compositions.** In 47, $\frac{d}{dx}\cosh^{-1}(\sinh x) = \frac{\cosh x}{\sqrt{\sinh^2 x - 1}}$; recall $\cosh^{-1}$ needs its argument at least 1, so this is defined only where $\sinh x > 1$. In 45, the derivative of $\ln\cosh 3x$ is $3\tanh 3x$.
- **Deep chains (37, 49, 50).** Peel one layer at a time from the outside in, writing one factor per layer. Exercise 50 has six layers: square, sine, cosine, square root, sine, and the linear function $\pi x$; the answer is a product of six factors.

---

## Higher derivatives and a limit (Exercises 51–56)

**51.** If $f(t) = \sqrt{4t + 1}$, find $f''(2)$.

**52.** If $g(\theta) = \theta\sin\theta$, find $g''(\pi/6)$.

**53.** Find $y''$ if $x^6 + y^6 = 1$.

**54.** Find $f^{(n)}(x)$ if $f(x) = 1/(2 - x)$.

**55.** Use mathematical induction (page 77) to show that if $f(x) = xe^x$, then $f^{(n)}(x) = (x + n)e^x$.

**56.** Evaluate $\displaystyle \lim_{t \to 0}\frac{t^3}{\tan^3(2t)}$.

**Notes.**
- **51–52.** Write $f(t) = (4t + 1)^{1/2}$, differentiate twice, then substitute. Do not substitute $t = 2$ before the second differentiation: $f'(2)$ is a number, and its derivative is 0.
- **53.** The implicit second derivative, as in Example 4 of Section 3.5. First $y' = -x^5/y^5$; then differentiate that quotient, replace $y'$ by $-x^5/y^5$, and use the original equation $x^6 + y^6 = 1$ to simplify the numerator. The answer comes out with $y^{11}$ in the denominator.
- **54.** Compute $f'$, $f''$, $f'''$ and look for the pattern. Write $f(x) = (2 - x)^{-1}$; each differentiation brings down an exponent and an extra factor $-1$ from the inner function, and the two minus signs cancel. The factorial $n!$ appears, exactly as in the Taylor coefficients of Chapter 11.
- **55.** Induction has two steps: check $n = 1$ ($f'(x) = e^x + xe^x = (x + 1)e^x$), then assume $f^{(k)}(x) = (x + k)e^x$ and differentiate once more to get $(x + k + 1)e^x$.
- **56.** Rewrite as $\left(\dfrac{t}{\tan 2t}\right)^3$ and write $\dfrac{t}{\tan 2t} = \dfrac{1}{2}\cdot\dfrac{2t}{\sin 2t}\cdot\cos 2t$, then use $\lim_{\theta \to 0}\frac{\sin\theta}{\theta} = 1$ from Section 3.3. The limit of a cube is the cube of the limit.

---

## Tangent lines (Exercises 57–59)

**57–59.** Find an equation of the tangent to the curve at the given point.

**57.** $y = 4\sin^2 x, \quad (\pi/6, 1)$

**58.** $y = \dfrac{x^2 - 1}{x^2 + 1}, \quad (0, -1)$

**59.** $y = \sqrt{1 + 4\sin x}, \quad (0, 1)$

**Notes.** Same recipe each time: confirm the point is on the curve, compute the slope $m = f'(a)$ as a *number*, write $y - y_1 = m(x - x_1)$. In 57, $\frac{d}{dx}4\sin^2 x = 8\sin x\cos x = 4\sin 2x$. In 58, the point $(0, -1)$ is the minimum of the curve, so expect a horizontal tangent.

---

## Tangent and normal lines (Exercises 60–61)

**60–61.** Find equations of the tangent line and normal line to the curve at the given point.

**60.** $x^2 + 4xy + y^2 = 13, \quad (2, 1)$

**61.** $y = (2 + x)e^{-x}, \quad (0, 2)$

**Notes.** The normal line is perpendicular to the tangent, so its slope is $-1/m$, where $m$ is the tangent slope (if $m = 0$ the normal is vertical). In 60 differentiate implicitly: $2x + 4y + 4xy' + 2yy' = 0$, then substitute $x = 2$, $y = 1$ *before* solving for $y'$; with numbers in place it is a one-step linear equation.

---

## Study guide for this unit

**Concept Check and True-False.** Be able to write out the two tables in Concept Check 1 and 2 from memory; they are the vocabulary for everything from Chapter 4 on. The quiz statements 2, 5, 6, 7, 8 and 12 are the classic exam errors: if you would have marked any of them "true", reread the relevant section.

**Must-do among Exercises 1–61:**
- **1, 4, 7, 12** — the Chain Rule with powers, quotients, exponentials and an inverse trig function.
- **8, 19, 29, 33** — answers that simplify dramatically; practise factoring the result.
- **15, 25** — implicit differentiation, with a product inside a sine in 25.
- **28, 30** — logarithmic differentiation, one for a variable exponent and one for a long quotient.
- **47** — an inverse hyperbolic function composed with a hyperbolic one.
- **50** — the six-layer chain; if you can do this cleanly you can do any composition.
- **53** — implicit second derivative, simplified using the original equation.
- **54, 55** — the $n$th-derivative pattern and the induction proof; preparation for Taylor series.
- **60** — tangent and normal lines from an implicit curve.

**Pick a few:** 2, 3, 5, 6, 9–11, 13, 14, 16–18, 20–24, 26, 27, 31, 32, 34–46, 48, 49, 51, 52, 56–59, 61.

**For quantitative work:** 21 and 28 (variable exponents, as in growth factors $(1 + r)^t$ with $r$ depending on $t$), 30 and 41 (logarithmic differentiation, the calculus behind "percentage changes add": the relative rate of change of a product is the sum of the relative rates), and 54 (the factorial pattern behind series expansions).

---

*End of Unit 1 of the Chapter 3 Review. Unit 2 covers Review Exercises 62–112: graphical checks, the rules applied to unknown functions $f$ and $g$ (including a graph), rates of change in physics, biology and economics, growth and decay, related rates, linear approximation, limits as derivatives, and four challenge problems.*
