# Section 3.1 — Derivatives of Polynomials and Exponential Functions (Part B): New Derivatives from Old, Exponential Functions, and the Number $e$

*Covers pp. 176–180 of the book (PDF pp. 204–208). The linearity rules (Constant Multiple, Sum, Difference) that let us differentiate every polynomial, then the derivative of $a^x$, the definition of $e$ as the base whose exponential has slope exactly 1 at the origin, and the headline formula $\frac{d}{dx}(e^x) = e^x$.*

---

## New Derivatives from Old

When new functions are formed from old functions by addition, subtraction, or multiplication by a constant, their derivatives can be calculated in terms of derivatives of the old functions. In particular, the following formula says that ***the derivative of a constant times a function is the constant times the derivative of the function.***

> **The Constant Multiple Rule.** If $c$ is a constant and $f$ is a differentiable function, then
> $$\frac{d}{dx}\left[cf(x)\right] = c\,\frac{d}{dx}f(x)$$

***Proof.*** Let $g(x) = cf(x)$. Then

$$g'(x) = \lim_{h \to 0}\frac{g(x + h) - g(x)}{h} = \lim_{h \to 0}\frac{cf(x + h) - cf(x)}{h}$$

Factor out the constant:

$$= \lim_{h \to 0} c\left[\frac{f(x + h) - f(x)}{h}\right]$$

$$= c\lim_{h \to 0}\frac{f(x + h) - f(x)}{h} \qquad \text{(by Law 3 of limits)}$$

$$= cf'(x) \qquad \blacksquare$$

(Law 3 is the Constant Multiple Law of limits from Section 2.3: $\lim [c\,F] = c \lim F$ whenever $\lim F$ exists — which it does here because $f$ is differentiable.)

> **Margin figure — Geometric interpretation of the Constant Multiple Rule.** Two increasing, concave-down curves: the lower one is $y = f(x)$ and the upper one is $y = 2f(x)$, its vertical stretch by a factor of 2. On each curve a small right-triangle "rise over run" marker is drawn at the same $x$: the runs are equal, the rise on $y = 2f(x)$ is twice the rise on $y = f(x)$. *Caption: Multiplying by $c = 2$ stretches the graph vertically by a factor of 2. All the rises have been doubled but the runs stay the same. So the slopes are doubled, too.*

```plot
{
  "title": "Constant Multiple Rule — y = f(x) and y = 2f(x)",
  "width": 460, "height": 300,
  "xRange": [0, 5], "yRange": [0, 2.6],
  "xStep": 1, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "1 - exp(-0.7*x) + 0.1", "domain": [0.5, 5], "color": "#1f9bd1", "width": 2.2, "label": "y = f(x)"},
    {"fn": "2*(1 - exp(-0.7*x) + 0.1)", "domain": [0.5, 5], "color": "#c2185b", "width": 2.2, "label": "y = 2f(x)"},
    {"fn": "1.1 - exp(-0.7) + 0.7*exp(-0.7)*(x - 1)", "domain": [0.6, 1.6], "color": "#1f2430", "width": 1.4},
    {"fn": "2*(1.1 - exp(-0.7)) + 1.4*exp(-0.7)*(x - 1)", "domain": [0.6, 1.6], "color": "#1f2430", "width": 1.4}
  ],
  "points": [
    {"x": 1, "y": 0.6034, "style": "filled", "color": "#1f2430"},
    {"x": 1, "y": 1.2068, "style": "filled", "color": "#1f2430"}
  ],
  "caption": "Same run, doubled rise: the tangent to 2f at x = 1 is twice as steep."
}
```

### Example 4 — Using the Constant Multiple Rule

**(a)**
$$\frac{d}{dx}(3x^4) = 3\frac{d}{dx}(x^4) = 3(4x^3) = 12x^3$$

**(b)**
$$\frac{d}{dx}(-x) = \frac{d}{dx}\left[(-1)x\right] = (-1)\frac{d}{dx}(x) = -1(1) = -1$$

**Note on (b).** Negation is just multiplication by the constant $c = -1$. So the derivative of $-f$ is $-f'$, which is what you'd expect from reflecting a graph across the $x$-axis: every slope flips sign.

The next rule tells us that ***the derivative of a sum of functions is the sum of the derivatives.***

> **The Sum Rule.** If $f$ and $g$ are both differentiable, then
> $$\frac{d}{dx}\left[f(x) + g(x)\right] = \frac{d}{dx}f(x) + \frac{d}{dx}g(x)$$

*Margin note: Using prime notation, we can write the Sum Rule as $(f + g)' = f' + g'$.*

***Proof.*** Let $F(x) = f(x) + g(x)$. Then

$$F'(x) = \lim_{h \to 0}\frac{F(x + h) - F(x)}{h}$$

$$= \lim_{h \to 0}\frac{\left[f(x + h) + g(x + h)\right] - \left[f(x) + g(x)\right]}{h}$$

Regroup the four terms into two difference quotients:

$$= \lim_{h \to 0}\left[\frac{f(x + h) - f(x)}{h} + \frac{g(x + h) - g(x)}{h}\right]$$

$$= \lim_{h \to 0}\frac{f(x + h) - f(x)}{h} + \lim_{h \to 0}\frac{g(x + h) - g(x)}{h} \qquad \text{(by Law 1)}$$

$$= f'(x) + g'(x) \qquad \blacksquare$$

(Law 1 is the Sum Law of limits; it applies because each of the two limits exists, by the differentiability of $f$ and $g$.)

The Sum Rule can be extended to the sum of any number of functions. For instance, using this theorem twice, we get

$$(f + g + h)' = \left[(f + g) + h\right]' = (f + g)' + h' = f' + g' + h'$$

By writing $f - g$ as $f + (-1)g$ and applying the Sum Rule and the Constant Multiple Rule, we get the following formula.

> **The Difference Rule.** If $f$ and $g$ are both differentiable, then
> $$\frac{d}{dx}\left[f(x) - g(x)\right] = \frac{d}{dx}f(x) - \frac{d}{dx}g(x)$$

**Linearity, the big picture.** Together, the Constant Multiple and Sum Rules say that differentiation is a **linear operator**:

$$\frac{d}{dx}\left[\alpha f(x) + \beta g(x)\right] = \alpha f'(x) + \beta g'(x)$$

for any constants $\alpha, \beta$ and differentiable functions $f, g$. This is the same linearity that expectation has in probability ($E[\alpha X + \beta Y] = \alpha E[X] + \beta E[Y]$) and that integration will have in Chapter 5. In finance it is why the delta of a portfolio is the position-weighted sum of the deltas of its holdings: if $V = \sum_i w_i V_i(S)$, then $V'(S) = \sum_i w_i V_i'(S)$.

**The trap that linearity sets.** Linearity is about *sums* and *constant multiples* only. It does **not** say $(fg)' = f'g'$ or $(f/g)' = f'/g'$ — both are false, and Section 3.2 gives the correct Product and Quotient Rules.

The Constant Multiple Rule, the Sum Rule, and the Difference Rule can be combined with the Power Rule to differentiate any polynomial, as the following examples demonstrate.

### Example 5 — Differentiating a polynomial term by term

$$\frac{d}{dx}\left(x^8 + 12x^5 - 4x^4 + 10x^3 - 6x + 5\right)$$

Split by the Sum and Difference Rules and pull out the constants:

$$= \frac{d}{dx}(x^8) + 12\frac{d}{dx}(x^5) - 4\frac{d}{dx}(x^4) + 10\frac{d}{dx}(x^3) - 6\frac{d}{dx}(x) + \frac{d}{dx}(5)$$

Apply the Power Rule to each term and the constant rule to the last:

$$= 8x^7 + 12(5x^4) - 4(4x^3) + 10(3x^2) - 6(1) + 0$$

$$= 8x^7 + 60x^4 - 16x^3 + 30x^2 - 6$$

**Pattern.** Every polynomial $p(x) = a_nx^n + \cdots + a_1x + a_0$ has derivative $p'(x) = na_nx^{n-1} + \cdots + 2a_2x + a_1$: the degree drops by one and the constant term $a_0$ disappears. **Consequence:** two polynomials that differ only by a constant have the same derivative — a fact that will matter enormously for antiderivatives ("$+C$") in Sections 4.9 and 5.3.

### Example 6 — Horizontal tangents on $y = x^4 - 6x^2 + 4$

Find the points on the curve $y = x^4 - 6x^2 + 4$ where the tangent line is horizontal.

***Solution.*** Horizontal tangents occur where the derivative is zero. We have

$$\frac{dy}{dx} = \frac{d}{dx}(x^4) - 6\frac{d}{dx}(x^2) + \frac{d}{dx}(4)$$

$$= 4x^3 - 12x + 0 = 4x(x^2 - 3)$$

Thus $dy/dx = 0$ if $x = 0$ or $x^2 - 3 = 0$, that is, $x = \pm\sqrt{3}$. So the given curve has horizontal tangents when $x = 0$, $\sqrt{3}$, and $-\sqrt{3}$. The corresponding points are found by substituting back into $y$:

- $x = 0$: $y = 0 - 0 + 4 = 4$
- $x = \pm\sqrt{3}$: $y = (\sqrt3)^4 - 6(\sqrt3)^2 + 4 = 9 - 18 + 4 = -5$

The points are $(0, 4)$, $(\sqrt{3}, -5)$, and $(-\sqrt{3}, -5)$. (See Figure 5.)

> **Figure 5 — The curve $y = x^4 - 6x^2 + 4$ and its horizontal tangents.** A "W"-shaped quartic, symmetric about the $y$-axis: a local maximum at $(0, 4)$ and two minima at $(-\sqrt3, -5)$ and $(\sqrt3, -5)$. Short horizontal pink tangent segments are drawn at all three points, which are labelled.

```plot
{
  "title": "Figure 5 — y = x⁴ − 6x² + 4 and its horizontal tangents",
  "width": 460, "height": 340,
  "xRange": [-3, 3], "yRange": [-7, 8],
  "xStep": 1, "yStep": 2,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x^4 - 6*x^2 + 4", "color": "#1f9bd1", "width": 2.2},
    {"fn": "4", "domain": [-0.6, 0.6], "color": "#c2185b", "width": 2.2},
    {"fn": "-5", "domain": [-2.33, -1.13], "color": "#c2185b", "width": 2.2},
    {"fn": "-5", "domain": [1.13, 2.33], "color": "#c2185b", "width": 2.2}
  ],
  "points": [
    {"x": 0, "y": 4, "style": "filled", "color": "#1f2430", "label": "(0, 4)", "labelDx": 8, "labelDy": -8},
    {"x": -1.7321, "y": -5, "style": "filled", "color": "#1f2430", "label": "(−√3, −5)", "labelDx": -30, "labelDy": 16},
    {"x": 1.7321, "y": -5, "style": "filled", "color": "#1f2430", "label": "(√3, −5)", "labelDx": -20, "labelDy": 16}
  ]
}
```

**Why this matters.** Setting $f'(x) = 0$ to find "flat spots" is the first step of every optimization problem in Chapter 4 (critical numbers, Section 4.1). Here the flat spots turn out to be one local max and two local mins. **Factoring the derivative** — $4x(x^2 - 3)$ — is the key algebraic move; never divide both sides by $x$, or you lose the root $x = 0$.

### Example 7 — Velocity and acceleration of a particle

The equation of motion of a particle is $s = 2t^3 - 5t^2 + 3t + 4$, where $s$ is measured in centimeters and $t$ in seconds. Find the acceleration as a function of time. What is the acceleration after 2 seconds?

***Solution.*** The velocity and acceleration are

$$v(t) = \frac{ds}{dt} = 6t^2 - 10t + 3$$

$$a(t) = \frac{dv}{dt} = 12t - 10$$

The acceleration after 2 s is $a(2) = 12(2) - 10 = 14 \text{ cm/s}^2$.

**Units and the chain of derivatives.** Position $s$ (cm) → velocity $v = s'$ (cm/s) → acceleration $a = v' = s''$ (cm/s²). Each derivative divides the units by one more factor of time. The same hierarchy in finance: price → rate of change (drift) → convexity/second-order effects (gamma is $\partial^2 V/\partial S^2$).

---

## Exponential Functions

Let's try to compute the derivative of the exponential function $f(x) = a^x$ (with base $a > 0$) using the definition of a derivative:

$$f'(x) = \lim_{h \to 0}\frac{f(x + h) - f(x)}{h} = \lim_{h \to 0}\frac{a^{x+h} - a^x}{h}$$

Use the exponent law $a^{x+h} = a^xa^h$ and factor:

$$= \lim_{h \to 0}\frac{a^xa^h - a^x}{h} = \lim_{h \to 0}\frac{a^x(a^h - 1)}{h}$$

The factor $a^x$ doesn't depend on $h$, so we can take it in front of the limit:

$$f'(x) = a^x\lim_{h \to 0}\frac{a^h - 1}{h}$$

Notice that the limit is the value of the derivative of $f$ at $0$, that is,

$$\lim_{h \to 0}\frac{a^h - 1}{h} = f'(0)$$

(since $f(0) = a^0 = 1$, the difference quotient at $0$ is exactly $\frac{a^h - 1}{h}$).

Therefore we have shown that if the exponential function $f(x) = a^x$ is differentiable at $0$, then it is differentiable everywhere and

$$\tag{4} f'(x) = f'(0)\,a^x$$

This equation says that ***the rate of change of any exponential function is proportional to the function itself.*** (The slope is proportional to the height.)

**Why Equation 4 is the defining property of exponential growth.** "Rate of change proportional to current size" is exactly the law for continuously compounded money, unchecked population growth and radioactive decay. In Section 3.8 Stewart turns it around: *any* function with $y' = ky$ must be an exponential. This is also the backbone of continuous-time finance: a bond account $B(t) = B_0e^{rt}$ satisfies $B' = rB$, with $r$ the continuously compounded interest rate.

### Numerical evidence for $f'(0)$

Numerical evidence for the existence of $f'(0)$ is given in the table for the cases $a = 2$ and $a = 3$. (Values are stated correct to four decimal places.)

| $h$ | $\dfrac{2^h - 1}{h}$ | $\dfrac{3^h - 1}{h}$ |
|:---:|:---:|:---:|
| 0.1 | 0.7177 | 1.1612 |
| 0.01 | 0.6956 | 1.1047 |
| 0.001 | 0.6934 | 1.0992 |
| 0.0001 | 0.6932 | 1.0987 |

It appears that the limits exist and

$$\text{for } a = 2, \quad f'(0) = \lim_{h \to 0}\frac{2^h - 1}{h} \approx 0.69$$

$$\text{for } a = 3, \quad f'(0) = \lim_{h \to 0}\frac{3^h - 1}{h} \approx 1.10$$

In fact, it can be proved that these limits exist and, correct to six decimal places, the values are

$$\left.\frac{d}{dx}(2^x)\right|_{x=0} \approx 0.693147 \qquad\qquad \left.\frac{d}{dx}(3^x)\right|_{x=0} \approx 1.098612$$

Thus, from Equation 4, we have

$$\tag{5} \frac{d}{dx}(2^x) \approx (0.69)2^x \qquad\qquad \frac{d}{dx}(3^x) \approx (1.10)3^x$$

**Spoiler.** Those six-decimal numbers are $\ln 2 = 0.693147\ldots$ and $\ln 3 = 1.098612\ldots$. Section 3.4 proves $\frac{d}{dx}(a^x) = a^x\ln a$, so the mysterious proportionality constant $f'(0)$ in Equation 4 is just $\ln a$.

### The definition of $e$

Of all possible choices for the base $a$ in Equation 4, the simplest differentiation formula occurs when $f'(0) = 1$. In view of the estimates of $f'(0)$ for $a = 2$ and $a = 3$, it seems reasonable that there is a number $a$ between 2 and 3 for which $f'(0) = 1$. It is traditional to denote this value by the letter $e$. (In fact, that is how we introduced $e$ in Section 1.5.) Thus we have the following definition.

> **Definition of the Number $e$.**
> $$e \text{ is the number such that } \lim_{h \to 0}\frac{e^h - 1}{h} = 1$$

*Margin note: In Exercise 1 we will see that $e$ lies between 2.7 and 2.8. Later we will be able to show that, correct to five decimal places, $e \approx 2.71828$.*

**Why "between 2 and 3" is believable.** The function $a \mapsto f'(0) = \lim_{h\to0}\frac{a^h - 1}{h}$ increases with $a$ (steeper bases have steeper slopes at the origin), and it is about $0.69$ at $a = 2$ and $1.10$ at $a = 3$. By an Intermediate-Value-type argument (Section 2.5) it must pass through $1$ somewhere in between — and $1$ is a little closer to $1.10$ than to $0.69$, so $e$ is closer to 3 than to 2.

Geometrically, this means that of all the possible exponential functions $y = a^x$, the function $f(x) = e^x$ is the one whose tangent line at $(0, 1)$ has a slope $f'(0)$ that is exactly $1$. (See Figures 6 and 7.)

> **Figure 6 — Three exponentials through $(0, 1)$.** The curves $y = 2^x$, $y = e^x$ and $y = 3^x$ all pass through $(0, 1)$ (marked "1" on the $y$-axis). To the right of the $y$-axis $3^x$ is on top, $2^x$ at the bottom and $e^x$ in between; to the left the order reverses, and all three approach the $x$-axis. At $(0,1)$ each has its own slope: about $0.69$ for $2^x$, exactly $1$ for $e^x$, about $1.10$ for $3^x$.

```plot
{
  "title": "Figure 6 — y = 2^x, y = e^x, y = 3^x",
  "width": 460, "height": 340,
  "xRange": [-2, 2], "yRange": [0, 6],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "3^x", "color": "#c2185b", "width": 2, "label": "y = 3^x"},
    {"fn": "exp(x)", "color": "#1f9bd1", "width": 2.2, "label": "y = e^x"},
    {"fn": "2^x", "color": "#7b4fb0", "width": 2, "label": "y = 2^x"}
  ],
  "points": [
    {"x": 0, "y": 1, "style": "filled", "color": "#1f2430", "label": "(0, 1)", "labelDx": 8, "labelDy": 14}
  ],
  "caption": "All pass through (0, 1); only e^x has slope exactly 1 there."
}
```

> **Figure 7 — The tangent lines of $y = e^x$.** The curve $y = e^x$ with its tangent at $(0, 1)$, labelled "slope $= 1$" (the line $y = x + 1$), and its tangent at a general point $(x, e^x)$ higher up, labelled "slope $= e^x$".

```plot
{
  "title": "Figure 7 — y = e^x: slope at (x, e^x) equals e^x",
  "width": 460, "height": 340,
  "xRange": [-2.5, 2], "yRange": [-0.5, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "exp(x)", "color": "#1f9bd1", "width": 2.2, "label": "y = e^x"},
    {"fn": "x + 1", "domain": [-1.4, 1.2], "color": "#c2185b", "width": 1.8},
    {"fn": "exp(1.2) + exp(1.2)*(x - 1.2)", "domain": [0.65, 1.75], "color": "#c2185b", "width": 1.8}
  ],
  "points": [
    {"x": 0, "y": 1, "style": "filled", "color": "#1f2430"},
    {"x": 1.2, "y": 3.3201, "style": "filled", "color": "#1f2430", "label": "(x, e^x)", "labelDx": -70, "labelDy": -6}
  ],
  "annotations": [
    {"x": 0.35, "y": 0.85, "text": "slope = 1", "color": "#c2185b"},
    {"x": 1.3, "y": 4.4, "text": "slope = e^x", "color": "#c2185b"}
  ]
}
```

If we put $a = e$ and, therefore, $f'(0) = 1$ in Equation 4, it becomes the following important differentiation formula.

> **Derivative of the Natural Exponential Function.**
> $$\frac{d}{dx}(e^x) = e^x$$

*Margin note: TEC Visual 3.1 uses the slope-a-scope to illustrate this formula.*

Thus the exponential function $f(x) = e^x$ has the property that it is its own derivative. The geometrical significance of this fact is that the slope of a tangent line to the curve $y = e^x$ is equal to the $y$-coordinate of the point (see Figure 7).

**Why $e$ is "natural".** For a general base, $\frac{d}{dx}(a^x) = (\text{const})\cdot a^x$ with an ugly constant. Base $e$ is the unique base making the constant $1$. That is the same reason $e$ appears in continuous compounding: $\left(1 + \frac{r}{n}\right)^{n} \to e^{r}$ (Sections 3.6 and 3.8), in the normal density $\frac{1}{\sqrt{2\pi}}e^{-x^2/2}$, and in every solution of a linear differential equation. **Trap:** $\frac{d}{dx}(e^x) = e^x$, *not* $xe^{x-1}$. The Power Rule is for a variable base and constant exponent ($x^n$); here the base is constant and the exponent is variable. Exercise 2(b) contrasts $e^x$ with $x^e$ exactly on this point.

### Example 8 — $f(x) = e^x - x$: first and second derivatives

If $f(x) = e^x - x$, find $f'$ and $f''$. Compare the graphs of $f$ and $f'$.

***Solution.*** Using the Difference Rule, we have

$$f'(x) = \frac{d}{dx}(e^x - x) = \frac{d}{dx}(e^x) - \frac{d}{dx}(x) = e^x - 1$$

In Section 2.8 we defined the second derivative as the derivative of $f'$, so

$$f''(x) = \frac{d}{dx}(e^x - 1) = \frac{d}{dx}(e^x) - \frac{d}{dx}(1) = e^x$$

The function $f$ and its derivative $f'$ are graphed in Figure 8. Notice that $f$ has a horizontal tangent when $x = 0$; this corresponds to the fact that $f'(0) = 0$. Notice also that, for $x > 0$, $f'(x)$ is positive and $f$ is increasing. When $x < 0$, $f'(x)$ is negative and $f$ is decreasing.

> **Figure 8 — $f(x) = e^x - x$ and $f'(x) = e^x - 1$.** Viewing window $[-1.5, 1.5]$ by $[-1, 3]$. The pink curve $f$ is U-shaped with its lowest point at $(0, 1)$ (horizontal tangent there). The blue curve $f'$ rises from about $-0.78$ at $x = -1.5$, crosses the $x$-axis exactly at $x = 0$, and climbs to about $3.5$ (off the top) near $x = 1.5$.

```plot
{
  "title": "Figure 8 — f(x) = eˣ − x and f′(x) = eˣ − 1",
  "width": 440, "height": 320,
  "xRange": [-1.5, 1.5], "yRange": [-1, 3],
  "xStep": 0.5, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "exp(x) - x", "color": "#c2185b", "width": 2.2, "label": "f"},
    {"fn": "exp(x) - 1", "color": "#1f9bd1", "width": 2.2, "label": "f′"}
  ],
  "points": [
    {"x": 0, "y": 1, "style": "filled", "color": "#1f2430"},
    {"x": 0, "y": 0, "style": "filled", "color": "#1f2430"}
  ],
  "caption": "f′ < 0 where f falls, f′ = 0 at f's minimum, f′ > 0 where f rises."
}
```

**The sign of $f'$ tells the direction of $f$.** This is the visual version of the Increasing/Decreasing Test (Section 4.3). Also $f''(x) = e^x > 0$ everywhere, which means $f'$ is always increasing and $f$ is concave upward everywhere — so the horizontal tangent at $0$ is a global minimum. **Consequence:** $e^x - x \geq 1$, i.e., $e^x \geq 1 + x$ for all $x$: the exponential always lies above its tangent line at $0$. This inequality is used constantly in probability (e.g., $1 - p \leq e^{-p}$ in union bounds and Chernoff-type estimates).

### Example 9 — Tangent to $y = e^x$ parallel to $y = 2x$

At what point on the curve $y = e^x$ is the tangent line parallel to the line $y = 2x$?

***Solution.*** Since $y = e^x$, we have $y' = e^x$. Let the $x$-coordinate of the point in question be $a$. Then the slope of the tangent line at that point is $e^a$. This tangent line will be parallel to the line $y = 2x$ if it has the same slope, that is, $2$. Equating slopes, we get

$$e^a = 2 \qquad\Longrightarrow\qquad a = \ln 2$$

Therefore the required point is $(a, e^a) = (\ln 2, 2)$. (See Figure 9.)

> **Figure 9 — The tangent to $y = e^x$ at $(\ln 2, 2)$ is parallel to $y = 2x$.** The curve $y = e^x$ (blue, labelled on the left), the line $y = 2x$ through the origin (orange), and the tangent line at the labelled point $(\ln 2, 2)$ (pink), which runs parallel to $y = 2x$. Axes marked $1, 2, 3$ on the $y$-axis and $1$ on the $x$-axis.

```plot
{
  "title": "Figure 9 — tangent to y = eˣ parallel to y = 2x",
  "width": 420, "height": 360,
  "xRange": [-1.5, 1.6], "yRange": [-0.6, 3.6],
  "xStep": 0.5, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "exp(x)", "color": "#1f9bd1", "width": 2.2, "label": "y = eˣ"},
    {"fn": "2*x", "color": "#e08a1e", "width": 2, "label": "y = 2x"},
    {"fn": "2 + 2*(x - log(2))", "color": "#c2185b", "width": 2}
  ],
  "points": [
    {"x": 0.6931, "y": 2, "style": "filled", "color": "#1f2430", "label": "(ln 2, 2)", "labelDx": -72, "labelDy": -6}
  ],
  "caption": "Tangent: y = 2x + 2 − 2 ln 2 ≈ 2x + 0.614, same slope 2 as y = 2x."
}
```

**The method generalizes.** "Find where the tangent is parallel to a given line" always means: compute the slope $m$ of the given line, solve $f'(a) = m$, then report $(a, f(a))$. Exercises 54–57 drill this. **Interpretation:** $\ln 2 \approx 0.693$ is the time at which $e^t$ is growing at rate 2 — equivalently, the doubling time of continuous growth at rate 1 (the "rule of 70" in finance comes from $\ln 2 \approx 0.70$).

---

## Summary of Section 3.1 rules

| Rule | Formula | Variables |
|:---|:---|:---|
| Constant | $\frac{d}{dx}(c) = 0$ | $c$ a fixed number |
| Power | $\frac{d}{dx}(x^n) = nx^{n-1}$ | $n$ any real exponent |
| Constant Multiple | $(cf)' = cf'$ | $c$ constant, $f$ differentiable |
| Sum / Difference | $(f \pm g)' = f' \pm g'$ | $f, g$ differentiable |
| General exponential | $\frac{d}{dx}(a^x) = f'(0)\,a^x$ (Eq. 4) | $a > 0$ the base; $f'(0) = \lim_{h\to0}\frac{a^h-1}{h}$ |
| Natural exponential | $\frac{d}{dx}(e^x) = e^x$ | $e \approx 2.71828$ |

**What's still missing:** products, quotients (Section 3.2), trig functions (3.3), compositions — the Chain Rule (3.4), implicit functions (3.5), logarithms (3.6).

---

*End of Unit 2 of Section 3.1. Unit 3 covers all Section 3.1 exercises (1–80) and the Applied Project "Building a Better Roller Coaster."*
