# Section 4.4 — Products, Differences and Powers

*Covers pp. 302–304 of the book (PDF pp. 330–332). L'Hospital's Rule only handles quotients, so this unit shows how to rewrite the other indeterminate forms (products $0 \cdot \infty$, differences $\infty - \infty$, and powers $0^0$, $\infty^0$, $1^\infty$) as quotients. Examples 6–9.*

---

## The big picture

Every technique in this unit has the same shape: **convert the expression into a quotient of type $\tfrac00$ or $\tfrac\infty\infty$, then apply Unit 1.** The table is worth memorizing.

**Table — Indeterminate forms and how to convert them**

| Form | Typical situation | Conversion |
|---|---|---|
| $0 \cdot \infty$ | $f \to 0$, $g \to \pm\infty$ | $fg = \dfrac{f}{1/g}$ or $fg = \dfrac{g}{1/f}$ |
| $\infty - \infty$ | $f \to \infty$, $g \to \infty$ | common denominator, rationalize, or factor |
| $0^0,\ \infty^0,\ 1^\infty$ | $[f(x)]^{g(x)}$ | take $\ln$: $g(x)\ln f(x)$ is $0\cdot\infty$ |

Here $f$ and $g$ are the two functions in the limit and $a$ (below) is the point approached. Forms that are **not** indeterminate, such as $0^\infty = 0$, $\infty \cdot \infty = \infty$, $\infty + \infty = \infty$, $\tfrac{0}{\infty} = 0$, are just as important to recognize; Exercises 1–4 drill exactly that distinction.

---

## Indeterminate Products

Suppose $\lim_{x \to a} f(x) = 0$ while $\lim_{x \to a} g(x) = \infty$ (or $-\infty$). What happens to $\lim_{x \to a} f(x)g(x)$? Another tug of war: if $f$ wins, the product goes to $0$; if $g$ wins, it goes to $\infty$ (or $-\infty$); or they may reach a compromise at a finite nonzero number.

> **Indeterminate form of type $0 \cdot \infty$.** A limit $\lim_{x \to a} f(x)g(x)$ with $f(x) \to 0$ and $g(x) \to \pm\infty$. Handle it by rewriting the product as a quotient:
> $$fg = \frac{f}{1/g} \qquad\text{or}\qquad fg = \frac{g}{1/f}$$
> The first turns it into type $\tfrac{0}{0}$, the second into type $\tfrac{\infty}{\infty}$, and then l'Hospital's Rule applies.

Which one to choose? Move the factor whose reciprocal is *easier to differentiate* into the denominator. Logs and inverse trig functions usually prefer to stay in the numerator, because their derivatives are simpler than they are.

### Example 6 — $x \ln x$ near zero

Evaluate $\displaystyle \lim_{x \to 0^+} x \ln x$.

*Solution.* As $x \to 0^+$ the first factor, $x$, goes to $0$ while the second, $\ln x$, goes to $-\infty$: type $0 \cdot \infty$. Write $x = \dfrac{1}{1/x}$; since $1/x \to \infty$ as $x \to 0^+$, the result is a $\tfrac{-\infty}{\infty}$ quotient, and the rule gives
$$\lim_{x \to 0^+} x \ln x = \lim_{x \to 0^+} \frac{\ln x}{1/x} = \lim_{x \to 0^+} \frac{1/x}{-1/x^2} = \lim_{x \to 0^+} (-x) = 0$$

So the factor $x$ wins: it goes to $0$ faster than $\ln x$ goes to $-\infty$. This little limit is everywhere. It is why information theory and statistics define $0 \log 0 = 0$ in the entropy $-\sum p_i \ln p_i$ (with $p_i$ the probabilities), and it powers Example 9 below.

> **Figure 5 — $y = x \ln x$.** Window roughly $0 \le x \le 1.5$, $-0.5 \le y \le 0.6$. The curve starts arbitrarily close to the origin (but the function is undefined at $x = 0$, so the graph approaches the origin without reaching it), dips to a minimum at $x = 1/e$ (value $-1/e \approx -0.37$), crosses the $x$-axis at $x = 1$, and then rises.

```plot
{ "title": "Figure 5 — y = x ln x", "width": 460, "height": 300, "xRange": [0, 1.5], "yRange": [-0.5, 0.6], "xStep": 0.5, "yStep": 0.2,
  "curves": [{"fn": "x*log(x)", "domain": [0.0005, 1.5], "label": "y = x ln x"}],
  "points": [{"x": 0, "y": 0, "style": "open"}, {"x": 1, "y": 0, "label": "1"}, {"x": 0.3679, "y": -0.3679, "label": "(1/e, −1/e)"}] }
```

> **Note.** In Example 6 you could instead have written
> $$\lim_{x \to 0^+} x \ln x = \lim_{x \to 0^+} \frac{x}{1/\ln x}$$
> which is type $\tfrac00$. But differentiating $1/\ln x$ gives $-\dfrac{1}{x(\ln x)^2}$, and the resulting limit is *more* complicated than the one you started with. When rewriting an indeterminate product, pick the option that leads to the simpler limit.

---

## Indeterminate Differences

> **Indeterminate form of type $\infty - \infty$.** A limit $\lim_{x \to a}[f(x) - g(x)]$ with $f(x) \to \infty$ and $g(x) \to \infty$. Will the difference go to $\infty$ ($f$ wins), to $-\infty$ ($g$ wins), or compromise at a finite number? Convert the difference into a quotient, for instance with a common denominator, by rationalizing, or by factoring out a common factor, to get a $\tfrac00$ or $\tfrac\infty\infty$ form.

### Example 7 — A common denominator

Compute $\displaystyle \lim_{x \to (\pi/2)^-} (\sec x - \tan x)$.

*Solution.* As $x \to (\pi/2)^-$, $\cos x \to 0^+$ and $\sin x \to 1$, so both $\sec x \to \infty$ and $\tan x \to \infty$: type $\infty - \infty$. Put everything over $\cos x$:
$$\lim_{x \to (\pi/2)^-}(\sec x - \tan x) = \lim_{x \to (\pi/2)^-}\left(\frac{1}{\cos x} - \frac{\sin x}{\cos x}\right) = \lim_{x \to (\pi/2)^-} \frac{1 - \sin x}{\cos x}$$
Now check the form: $1 - \sin x \to 0$ and $\cos x \to 0$, so the rule is justified:
$$\lim_{x \to (\pi/2)^-} \frac{1 - \sin x}{\cos x} = \lim_{x \to (\pi/2)^-} \frac{-\cos x}{-\sin x} = \frac{0}{1} = 0$$

The two infinities cancel almost perfectly. (Without l'Hospital: multiply top and bottom by $1 + \sin x$ to get $\dfrac{\cos x}{1 + \sin x} \to \dfrac{0}{2} = 0$.)

---

## Indeterminate Powers

Limits of the form $\displaystyle \lim_{x \to a}[f(x)]^{g(x)}$ produce three indeterminate forms:

> **Indeterminate powers.**
> 1. $\lim_{x \to a} f(x) = 0$ and $\lim_{x \to a} g(x) = 0$: type $0^0$
> 2. $\lim_{x \to a} f(x) = \infty$ and $\lim_{x \to a} g(x) = 0$: type $\infty^0$
> 3. $\lim_{x \to a} f(x) = 1$ and $\lim_{x \to a} g(x) = \pm\infty$: type $1^\infty$
>
> Each can be handled either by taking the natural logarithm,
> $$\text{let } y = [f(x)]^{g(x)}, \quad\text{then}\quad \ln y = g(x) \ln f(x)$$
> or by writing the function as an exponential,
> $$[f(x)]^{g(x)} = e^{g(x)\ln f(x)}$$
> Either way you are led to the indeterminate product $g(x)\ln f(x)$, of type $0 \cdot \infty$.

These are the same two devices used for logarithmic differentiation in Section 3.6 (for derivatives of things like $x^x$). Why are these forms genuinely indeterminate? In $1^\infty$ the base being *close to* $1$ pulls the power toward $1$, while the huge exponent amplifies any deviation from $1$; the winner depends on how fast each happens. The finance example is the classic one: $(1 + r/n)^n$ is of type $1^\infty$ as $n \to \infty$ and its limit is $e^r$, not $1$ (Exercise 73).

**The last step you must not forget.** The logarithm method gives you $\lim \ln y = L$. What you want is $\lim y$, which by continuity of the exponential is $e^L$.

### Example 8 — A $1^\infty$ limit

Calculate $\displaystyle \lim_{x \to 0^+} (1 + \sin 4x)^{\cot x}$.

*Solution.* As $x \to 0^+$ the base $1 + \sin 4x \to 1$ and the exponent $\cot x \to \infty$: type $1^\infty$. Let
$$y = (1 + \sin 4x)^{\cot x}$$
Then
$$\ln y = \ln\!\left[(1 + \sin 4x)^{\cot x}\right] = \cot x \,\ln(1 + \sin 4x) = \frac{\ln(1 + \sin 4x)}{\tan x}$$
Both $\ln(1 + \sin 4x) \to \ln 1 = 0$ and $\tan x \to 0$, so the rule applies. By the Chain Rule the numerator's derivative is $\dfrac{4\cos 4x}{1 + \sin 4x}$, and the denominator's is $\sec^2 x$:
$$\lim_{x \to 0^+} \ln y = \lim_{x \to 0^+} \frac{\ln(1 + \sin 4x)}{\tan x} = \lim_{x \to 0^+} \frac{\dfrac{4\cos 4x}{1 + \sin 4x}}{\sec^2 x} = \frac{4 \cdot 1 / 1}{1} = 4$$
That is the limit of $\ln y$. To get the limit of $y$, use $y = e^{\ln y}$ and continuity of $e^x$:
$$\lim_{x \to 0^+} (1 + \sin 4x)^{\cot x} = \lim_{x \to 0^+} y = \lim_{x \to 0^+} e^{\ln y} = e^4$$

**Sanity check by intuition.** Near $0$, $\sin 4x \approx 4x$ and $\cot x \approx 1/x$, so the expression looks like $(1 + 4x)^{1/x}$, which is the familiar $e^4$ limit from Section 3.6.

### Example 9 — $0^0$: the function $x^x$

Find $\displaystyle \lim_{x \to 0^+} x^x$.

*Solution.* Why is this indeterminate? Two competing rules pull in opposite directions: $0^x = 0$ for every $x > 0$, but $x^0 = 1$ for every $x \neq 0$. So "$0^0$" could plausibly be $0$ or $1$ (or something else).

This time use the exponential form:
$$x^x = \left(e^{\ln x}\right)^x = e^{x \ln x}$$
Example 6 already showed, using l'Hospital's Rule, that
$$\lim_{x \to 0^+} x \ln x = 0$$
Therefore, by continuity of the exponential function,
$$\lim_{x \to 0^+} x^x = \lim_{x \to 0^+} e^{x \ln x} = e^0 = 1$$

> **Figure 6 — $y = x^x$, $x > 0$.** Window $-1 \le x \le 2$, $0 \le y \le 2$. Although $0^0$ is not defined, the curve heads toward height $1$ as $x \to 0^+$ (open circle at $(0, 1)$), confirming Example 9. It dips to a minimum at $x = 1/e$ (value $e^{-1/e} \approx 0.69$), passes through $(1, 1)$, and then rises steeply, leaving the window near $x \approx 1.56$.

```plot
{ "title": "Figure 6 — y = xˣ", "width": 460, "height": 300, "xRange": [-1, 2], "yRange": [0, 2], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "pow(x, x)", "domain": [0.001, 2], "label": "y = xˣ"}],
  "points": [{"x": 0, "y": 1, "style": "open"}, {"x": 0.3679, "y": 0.6922, "label": "min at 1/e"}, {"x": 1, "y": 1, "label": "(1, 1)"}] }
```

---

## Summary of the strategy

1. **Substitute first.** If you get a number (or a non-indeterminate form like $\tfrac{2}{0^+}$ or $0^\infty$), you are done or nearly done. Example 5 is what happens if you skip this.
2. **Classify the form:** $\tfrac00$, $\tfrac\infty\infty$, $0\cdot\infty$, $\infty-\infty$, $0^0$, $\infty^0$, $1^\infty$.
3. **Convert to a quotient** using the table at the top of this unit.
4. **Look for an easier route** (factor, rationalize, known limits such as $\tfrac{\sin x}{x} \to 1$).
5. **Apply the rule**, differentiating top and bottom separately; **simplify** after every round and split off factors with nonzero limits.
6. For powers, **exponentiate at the end**: $\lim y = e^{\lim \ln y}$.

---

*End of Unit 2 of Section 4.4. Unit 3 gives the full exercise set, Exercises 1–84.*
