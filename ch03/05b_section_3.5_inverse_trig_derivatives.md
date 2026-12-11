# Section 3.5 — Implicit Differentiation (Part B): Derivatives of the Inverse Trigonometric Functions

*Covers pp. 211–213 of the book (PDF pp. 239–241), from the heading "Derivatives of Inverse Trigonometric Functions" (bottom of p. 211) to the table on p. 213, just before the Section 3.5 exercises. Implicit differentiation turns $\sin y = x$ and $\tan y = x$ into the derivatives of arcsine and arctangent; Figure 8 compares $\tan^{-1}x$ with its derivative; Example 5 puts the new formulas to work with the Chain and Product Rules; and the table collects the derivatives of all six inverse trigonometric functions.*

---

## Derivatives of Inverse Trigonometric Functions

The inverse trigonometric functions were reviewed in Section 1.6. We discussed their continuity in Section 2.5 and their asymptotes in Section 2.6. Here we use implicit differentiation to find the derivatives of the inverse trigonometric functions, assuming that these functions are differentiable. [In fact, if $f$ is any one-to-one differentiable function, it can be proved that its inverse function $f^{-1}$ is also differentiable, except where its tangents are vertical. This is plausible because the graph of a differentiable function has no corner or kink and so if we reflect it about $y = x$, the graph of its inverse function also has no corner or kink.]

**Why "except where its tangents are vertical."** Reflecting a graph in the line $y = x$ swaps rise and run, so a tangent of slope $m$ becomes a tangent of slope $1/m$. A *horizontal* tangent of $f$ (slope 0) therefore becomes a *vertical* tangent of $f^{-1}$, where no derivative exists. Example: $f(x) = x^3$ has $f'(0) = 0$, and its inverse $\sqrt[3]{x}$ has a vertical tangent at the origin. For $\sin x$ on $[-\pi/2, \pi/2]$, the horizontal tangents are at the endpoints $x = \pm\pi/2$; so we should expect $\sin^{-1}x$ to have vertical tangents at $x = \pm 1$. The formula below confirms this.

**The strategy (the same for every inverse function).** We cannot differentiate $y = \sin^{-1}x$ directly with our rules, but we *can* differentiate the equivalent equation $\sin y = x$, because that only involves $\sin$, whose derivative we know (Section 3.3). Implicit differentiation is exactly the tool for "an equation linking $x$ and $y$ that we would rather not solve for $y$."

### The derivative of arcsine

Recall the definition of the arcsine function:

$$y = \sin^{-1}x \qquad \text{means} \qquad \sin y = x \quad \text{and} \quad -\frac{\pi}{2} \le y \le \frac{\pi}{2}$$

Here $x \in [-1, 1]$ is the input (a sine value), and $y$ is the unique angle in $[-\pi/2, \pi/2]$ whose sine is $x$.

Differentiating $\sin y = x$ implicitly with respect to $x$, we obtain

$$\cos y\,\frac{dy}{dx} = 1 \qquad \text{or} \qquad \frac{dy}{dx} = \frac{1}{\cos y}$$

(The left side is the Chain Rule on $\sin(y(x))$; the right side is $\frac{d}{dx}x = 1$.)

Now $\cos y \ge 0$, since $-\pi/2 \le y \le \pi/2$, so

$$\cos y = \sqrt{1 - \sin^2 y} = \sqrt{1 - x^2}$$

Therefore

$$\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\sqrt{1 - x^2}}$$

> **Derivative of the arcsine function.**
> $$\frac{d}{dx}\left(\sin^{-1}x\right) = \frac{1}{\sqrt{1 - x^2}}$$

*Margin note: The same method can be used to find a formula for the derivative of* any *inverse function. See Exercise 67.*

**Why the sign of the square root matters.** From $\sin^2 y + \cos^2 y = 1$ we only know $\cos y = \pm\sqrt{1 - x^2}$. The restriction $-\pi/2 \le y \le \pi/2$ (the defining range of arcsine) puts $y$ in the first or fourth quadrant, where cosine is nonnegative, so the $+$ sign is correct. Every inverse-trig derivation has this step, and it is exactly where the *choice of range* in the definition shows up in the answer (see the note on $\sec^{-1}$ below).

**Reading the formula.**
- The domain of the derivative is $-1 < x < 1$: at $x = \pm 1$ the denominator is $0$, which is the vertical tangent predicted above.
- The derivative is always positive: arcsine is increasing.
- It is smallest at $x = 0$ (value 1, matching the fact that $\sin y \approx y$ near $0$) and blows up near $\pm 1$.

**A probability connection.** The function $\dfrac{1}{\pi\sqrt{1 - x^2}}$ on $(-1, 1)$ is the density of the **arcsine distribution**: if an angle $\Theta$ is uniformly distributed, then $\sin\Theta$ has this density, piled up near $\pm 1$ where the sine curve is flat. A rescaled copy of it, $\dfrac{1}{\pi\sqrt{t(1 - t)}}$ on $(0, 1)$, describes the fraction of time a random walk spends ahead (the "arcsine law" of Lévy), a classic surprise in trading and gambling: long leads by one side are the *rule*, not the exception. The reason the derivative of $\sin^{-1}$ appears is that the cumulative distribution function of $\sin\Theta$ is built from $\sin^{-1}x$.

### The derivative of arctangent

The formula for the derivative of the arctangent function is derived in a similar way. If $y = \tan^{-1}x$, then $\tan y = x$ (with $-\pi/2 < y < \pi/2$). Differentiating this latter equation implicitly with respect to $x$, we have

$$\sec^2 y\,\frac{dy}{dx} = 1$$

$$\frac{dy}{dx} = \frac{1}{\sec^2 y} = \frac{1}{1 + \tan^2 y} = \frac{1}{1 + x^2}$$

(The middle step is the Pythagorean identity $\sec^2 y = 1 + \tan^2 y$, which lets us replace the unknown $y$ by the known $x = \tan y$. No sign issue arises here, because $1 + \tan^2 y$ is automatically positive.)

> **Derivative of the arctangent function.**
> $$\frac{d}{dx}\left(\tan^{-1}x\right) = \frac{1}{1 + x^2}$$

**This is the most important formula of the unit.** Reading it backwards (Chapters 5 and 7), it says that an antiderivative of the rational function $\dfrac{1}{1 + x^2}$ is $\tan^{-1}x$, a transcendental function. That is why $\pi$ shows up in integrals of rational functions: $\int_0^1 \frac{dx}{1 + x^2} = \tan^{-1}1 - \tan^{-1}0 = \frac{\pi}{4}$, and expanding $\frac{1}{1+x^2} = 1 - x^2 + x^4 - \cdots$ leads to Leibniz's series $\frac{\pi}{4} = 1 - \frac13 + \frac15 - \cdots$ (Chapter 11).

*Margin note: Figure 8 shows the graph of $f(x) = \tan^{-1}x$ and its derivative $f'(x) = 1/(1 + x^2)$. Notice that $f$ is increasing and $f'(x)$ is always positive. The fact that $\tan^{-1}x \to \pm\pi/2$ as $x \to \pm\infty$ is reflected in the fact that $f'(x) \to 0$ as $x \to \pm\infty$.*

> **Figure 8 — $y = \tan^{-1}x$ and its derivative $y = \dfrac{1}{1 + x^2}$, in the viewing rectangle $[-6, 6] \times [-1.5, 1.5]$.** Two curves on the same axes. The arctangent (magenta) is an S-shaped curve rising through the origin with slope 1, levelling off toward the horizontal asymptotes $y = \pm\pi/2 \approx \pm 1.57$ (just outside the window) at the right and left. Its derivative (blue) is a symmetric bell-shaped bump with maximum value 1 at $x = 0$, decaying toward $0$ on both sides; it stays above the $x$-axis everywhere. Labels: $y = \tan^{-1}x$ near the upper right, $y = \dfrac{1}{1 + x^2}$ at the left.

```plot
{
  "title": "Figure 8 — y = tan⁻¹x and y = 1/(1 + x²)",
  "width": 520, "height": 300,
  "xRange": [-6, 6], "yRange": [-1.5, 1.5],
  "xStep": 1, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "atan(x)", "color": "#c2185b", "width": 2.2, "label": "y = tan⁻¹x"},
    {"fn": "1/(1 + x*x)", "color": "#1f9bd1", "width": 2.2, "label": "y = 1/(1 + x²)"}
  ],
  "lines": [
    {"type": "horizontal", "y": 1.5708, "color": "#999", "dash": "4 4"},
    {"type": "horizontal", "y": -1.5708, "color": "#999", "dash": "4 4"}
  ]
}
```

**Reading Figure 8 as "graph of $f$ vs. graph of $f'$" (Section 2.8).** Where the magenta curve is steepest ($x = 0$), the blue curve peaks. As the magenta curve flattens toward its asymptotes, the blue curve sinks toward 0. The blue curve never touches 0, because arctangent never stops rising, but it gets arbitrarily close, because the rise becomes arbitrarily slow.

**A probability connection, again.** The blue bump, divided by $\pi$, is the density of the **Cauchy distribution**, $\dfrac{1}{\pi(1 + x^2)}$, and $\tfrac12 + \tfrac{1}{\pi}\tan^{-1}x$ is its cumulative distribution function. Its tails decay only like $1/x^2$, so slowly that the Cauchy distribution has no mean and no variance: the standard "heavy-tailed" counterexample in statistics, and a warning for anyone who models returns with a bell curve whose tails are too thin.

---

### Example 5 — Using the new formulas with the Chain and Product Rules

Differentiate (a) $y = \dfrac{1}{\sin^{-1}x}$ and (b) $f(x) = x\arctan\sqrt{x}$.

***Solution.***

**(a)** Write $y = (\sin^{-1}x)^{-1}$ and use the Power Rule combined with the Chain Rule (Rule 4 of Section 3.4), with inner function $u = \sin^{-1}x$:

$$\frac{dy}{dx} = \frac{d}{dx}\left(\sin^{-1}x\right)^{-1} = -\left(\sin^{-1}x\right)^{-2}\frac{d}{dx}\left(\sin^{-1}x\right)$$

$$= -\frac{1}{\left(\sin^{-1}x\right)^2\sqrt{1 - x^2}}$$

**Notation trap.** $\dfrac{1}{\sin^{-1}x}$ is **not** $\sin x$, and $(\sin^{-1}x)^{-1}$ is **not** $\sin^{-1}$ applied twice. The superscript $-1$ on $\sin^{-1}$ means "inverse function"; the outer exponent $-1$ means "reciprocal." This is why many people prefer the notation $\arcsin x$.

**(b)** Use the Product Rule on $x \cdot \arctan\sqrt{x}$; to differentiate the second factor, use the arctangent formula with the Chain Rule (outer function $\arctan u$, inner function $u = \sqrt{x} = x^{1/2}$):

$$f'(x) = x\,\frac{1}{1 + \left(\sqrt{x}\right)^2}\left(\tfrac{1}{2}x^{-1/2}\right) + \arctan\sqrt{x}$$

The first term is (first factor) × (derivative of the second factor); the second term is (derivative of the first factor, which is 1) × (second factor). Now simplify: $\left(\sqrt{x}\right)^2 = x$ and $x\cdot\tfrac12 x^{-1/2} = \tfrac12 x^{1/2} = \tfrac12\sqrt{x}$, so

$$= \frac{\sqrt{x}}{2(1 + x)} + \arctan\sqrt{x}$$

∎

*Margin note: Recall that $\arctan x$ is an alternative notation for $\tan^{-1}x$.*

**The general Chain Rule forms** worth memorizing, where $u = g(x)$ is any differentiable inner function and $u' = g'(x)$ its derivative:

$$\frac{d}{dx}\sin^{-1}u = \frac{u'}{\sqrt{1 - u^2}} \qquad\qquad \frac{d}{dx}\tan^{-1}u = \frac{u'}{1 + u^2}$$

In (b), $u = \sqrt{x}$, $u^2 = x$ and $u' = \frac{1}{2\sqrt{x}}$, which gives $\frac{1}{(1 + x)\,2\sqrt{x}}$ for the derivative of $\arctan\sqrt{x}$.

---

## The Table of All Six

The inverse trigonometric functions that occur most frequently are the ones that we have just discussed. The derivatives of the remaining four are given in the following table. The proofs of the formulas are left as exercises.

> **Derivatives of Inverse Trigonometric Functions.**
> $$\frac{d}{dx}\left(\sin^{-1}x\right) = \frac{1}{\sqrt{1 - x^2}} \qquad\qquad \frac{d}{dx}\left(\csc^{-1}x\right) = -\frac{1}{x\sqrt{x^2 - 1}}$$
> $$\frac{d}{dx}\left(\cos^{-1}x\right) = -\frac{1}{\sqrt{1 - x^2}} \qquad\qquad \frac{d}{dx}\left(\sec^{-1}x\right) = \frac{1}{x\sqrt{x^2 - 1}}$$
> $$\frac{d}{dx}\left(\tan^{-1}x\right) = \frac{1}{1 + x^2} \qquad\qquad \frac{d}{dx}\left(\cot^{-1}x\right) = -\frac{1}{1 + x^2}$$

*Margin note: The formulas for the derivatives of $\csc^{-1}x$ and $\sec^{-1}x$ depend on the definitions that are used for these functions. See Exercise 58.*

**How to remember the table: three pairs.** Each "co-" function's derivative is the negative of its partner's:

| Pair | Derivatives | Why the minus sign |
|:---|:---|:---|
| $\sin^{-1}$, $\cos^{-1}$ | $\pm\dfrac{1}{\sqrt{1 - x^2}}$ | $\sin^{-1}x + \cos^{-1}x = \dfrac{\pi}{2}$ for $-1 \le x \le 1$ |
| $\tan^{-1}$, $\cot^{-1}$ | $\pm\dfrac{1}{1 + x^2}$ | $\tan^{-1}x + \cot^{-1}x = \dfrac{\pi}{2}$ |
| $\sec^{-1}$, $\csc^{-1}$ | $\pm\dfrac{1}{x\sqrt{x^2 - 1}}$ | $\sec^{-1}x + \csc^{-1}x$ is constant on each of the intervals $x \ge 1$ and $x \le -1$ (it equals $\dfrac{\pi}{2}$ for $x \ge 1$) |

In each case the two functions add up to a constant (on each interval of the domain), so their derivatives add up to 0. (The identity $\sin^{-1}x + \cos^{-1}x = \pi/2$ says that the two acute angles of a right triangle are complementary: if one has sine $x$, the other has cosine $x$.) So you really only need $\sin^{-1}$, $\tan^{-1}$ and $\sec^{-1}$.

**Two derivations not in the exercises, for practice with the method.**

*$\cot^{-1}$.* If $y = \cot^{-1}x$ (with $0 < y < \pi$), then $\cot y = x$. Differentiating implicitly, $-\csc^2 y\,\dfrac{dy}{dx} = 1$, so
$$\frac{dy}{dx} = -\frac{1}{\csc^2 y} = -\frac{1}{1 + \cot^2 y} = -\frac{1}{1 + x^2}$$
using the identity $\csc^2 y = 1 + \cot^2 y$.

*$\csc^{-1}$.* If $y = \csc^{-1}x$, then $\csc y = x$ and $-\csc y\cot y\,\dfrac{dy}{dx} = 1$, so $\dfrac{dy}{dx} = -\dfrac{1}{\csc y\cot y}$. Here $\csc y = x$ and $\cot^2 y = \csc^2 y - 1 = x^2 - 1$, so $\cot y = \pm\sqrt{x^2 - 1}$; which sign is correct depends on the range chosen in the definition of $\csc^{-1}$, exactly as for $\sec^{-1}$ in Exercise 58. With a range on which $\cot y \ge 0$ (the analogue of Exercise 58(a)), we get $-\dfrac{1}{x\sqrt{x^2 - 1}}$, the table entry.

The other two, $\cos^{-1}$ and $\sec^{-1}$, are Exercises 57 and 58, and the general inverse-function formula is Exercise 67:

$$\left(f^{-1}\right)'(x) = \frac{1}{f'\!\left(f^{-1}(x)\right)}$$

where $f$ is the original one-to-one function, $f^{-1}$ its inverse, $x$ a point in the domain of $f^{-1}$ (that is, an *output* of $f$), and $f^{-1}(x)$ the corresponding input of $f$. In words: **the slope of the inverse at a point is the reciprocal of the slope of the original function at the mirror-image point.** The arcsine computation above is this formula with $f = \sin$: $\left(\sin^{-1}\right)'(x) = 1/\cos(\sin^{-1}x) = 1/\sqrt{1 - x^2}$.

---

## Summary of Section 3.5

1. **Implicit differentiation:** differentiate both sides with respect to $x$, treating $y$ as $y(x)$ (every $y$-term picks up a factor $y'$ by the Chain Rule); then solve the resulting linear equation for $y'$.
2. **The answer is a formula in $x$ and $y$**, valid on every branch of the curve (Note 1). Plug in a point to get a slope.
3. **Horizontal tangents:** numerator of $y'$ equals 0. **Vertical tangents:** denominator equals 0. **$0/0$:** singular point, look at the graph.
4. **Second derivatives:** differentiate $y'$ implicitly, substitute $y'$, simplify with the original equation (Example 4).
5. **Inverse functions** are the prime application: $y = f^{-1}(x) \iff f(y) = x$, so differentiate $f(y) = x$ implicitly.
6. **The essential new formulas:** $(\sin^{-1}x)' = \dfrac{1}{\sqrt{1 - x^2}}$ and $(\tan^{-1}x)' = \dfrac{1}{1 + x^2}$; the "co-" versions just flip the sign.

**Looking ahead.** Section 3.6 uses the same trick on $y = \log_a x \iff a^y = x$ to get $(\ln x)' = 1/x$, and then uses logarithms to differentiate messy products and powers like $x^{\sqrt{x}}$. Section 3.9 (related rates) is implicit differentiation with respect to *time*: both $x$ and $y$ depend on $t$, and differentiating an equation linking them links their rates.

---

*End of Unit 2 of Section 3.5. Unit 3 gives all the Section 3.5 exercises (1–69), with the five exercise figures (cardioid, astroid, lemniscate, devil's curve, and the lamp and elliptical shadow).*
