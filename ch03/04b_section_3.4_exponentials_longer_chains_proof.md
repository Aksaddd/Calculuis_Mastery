# Section 3.4 — The Chain Rule (Part B): Products of Compositions, $a^x$, Longer Chains, and the Proof

*Covers pp. 201–203 of the book (PDF pp. 229–231), from Example 6 through the end of the proof of the Chain Rule (just above the Section 3.4 exercises). Combining the Chain Rule with the Product Rule (Figure 1), exponentials of functions, the derivative of $a^x$ (Formulas 5 and 6), chains with three or more links (Examples 8 and 9), and the full proof via the "error function" $\varepsilon$ (Equations 7–9).*

---

### Example 6 — Product Rule first, then the Chain Rule

Differentiate $y = (2x + 1)^5(x^3 - x + 1)^4$.

***Solution.*** In this example we must use the Product Rule before using the Chain Rule:

$$\frac{dy}{dx} = (2x + 1)^5\,\frac{d}{dx}(x^3 - x + 1)^4 + (x^3 - x + 1)^4\,\frac{d}{dx}(2x + 1)^5$$

Why the Product Rule first: the **outermost** operation is the multiplication of two factors. Each factor is itself a power of a polynomial, so each of the two placeholder derivatives is a Rule 4 job:

$$= (2x + 1)^5 \cdot 4(x^3 - x + 1)^3\,\frac{d}{dx}(x^3 - x + 1)$$

$$\quad + (x^3 - x + 1)^4 \cdot 5(2x + 1)^4\,\frac{d}{dx}(2x + 1)$$

$$= 4(2x + 1)^5(x^3 - x + 1)^3(3x^2 - 1) + 5(x^3 - x + 1)^4(2x + 1)^4 \cdot 2$$

Noticing that each term has the common factor $2(2x + 1)^4(x^3 - x + 1)^3$, we could factor it out and write the answer as

$$\frac{dy}{dx} = 2(2x + 1)^4(x^3 - x + 1)^3(17x^3 + 6x^2 - 9x + 3)$$

∎

**Checking the factoring.** After pulling out $2(2x+1)^4(x^3 - x + 1)^3$, the first term leaves $2(2x + 1)(3x^2 - 1) = 2(6x^3 + 3x^2 - 2x - 1) = 12x^3 + 6x^2 - 4x - 2$ and the second leaves $5(x^3 - x + 1) = 5x^3 - 5x + 5$. Their sum is $17x^3 + 6x^2 - 9x + 3$. ✓

**Factor out the lowest power of each repeated base.** This is the standard tidy-up for Chain Rule answers: here the lowest powers present are $(2x+1)^4$ and $(x^3 - x + 1)^3$. The factored form tells you where $dy/dx = 0$: at $x = -\tfrac12$, at the real root of $x^3 - x + 1$ (near $x \approx -1.32$), and at the one real root of the cubic $17x^3 + 6x^2 - 9x + 3$ (near $x \approx -1.03$, where $y$ has its small dip). Exercise 87(b) asks you to compare this with what a computer algebra system produces.

*Margin note: The graphs of the functions $y$ and $y'$ in Example 6 are shown in Figure 1. Notice that $y'$ is large when $y$ increases rapidly and $y' = 0$ when $y$ has a horizontal tangent. So our answer appears to be reasonable.*

> **Figure 1 — $y = (2x + 1)^5(x^3 - x + 1)^4$ and its derivative.** Viewing rectangle $[-2, 1]$ by $[-10, 10]$ (tick labels $-2$ and $1$ on the $x$-axis, $10$ and $-10$ on the $y$-axis). The blue curve $y$ rises out of the bottom of the window near $x \approx -1.48$, flattens to touch the $x$-axis near $x \approx -1.32$ (the root of $x^3 - x + 1$, where it has a horizontal tangent), dips slightly to about $-1.02$ near $x \approx -1.04$, climbs back to the axis and lies along it almost flat around $x = -\tfrac12$ (a fifth-order root, so it flattens dramatically), then rises steadily through $(0, 1)$ and leaves the top of the window near $x \approx 0.65$. The pink curve $y'$ comes down steeply from the top near $x \approx -1.39$, dips to about $-6.5$ near $x \approx -1.15$, rises to a local maximum of about $4.7$ near $x \approx -0.9$, falls back to touch $0$ around $x = -\tfrac12$, climbs to about $6.6$ near $x \approx 0.1$, levels off slightly near $x \approx 0.25$, and then shoots out of the top of the window near $x \approx 0.42$. Labels "$y$" (blue) and "$y'$" (pink) mark the two curves.

```plot
{
  "title": "Figure 1 — y = (2x + 1)⁵(x³ − x + 1)⁴ and y′",
  "width": 480, "height": 340,
  "xRange": [-2, 1], "yRange": [-10, 10],
  "xStep": 0.5, "yStep": 5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "pow(2*x + 1, 5)*pow(x*x*x - x + 1, 4)", "domain": [-1.48, 0.651], "color": "#1f9bd1", "width": 2.2, "label": "y"},
    {"fn": "2*pow(2*x + 1, 4)*pow(x*x*x - x + 1, 3)*(17*x*x*x + 6*x*x - 9*x + 3)", "domain": [-1.39, 0.42], "color": "#c2185b", "width": 2.2, "label": "y′"}
  ],
  "points": [
    {"x": -0.5, "y": 0, "style": "open", "color": "#555", "label": "x = −1/2", "labelDx": -10, "labelDy": 16}
  ],
  "caption": "y′ is large where y climbs steeply and y′ = 0 where y has a horizontal tangent."
}
```

---

### Example 7 — $y = e^{\sin x}$

Differentiate $y = e^{\sin x}$.

***Solution.*** Here the inner function is $g(x) = \sin x$ and the outer function is the exponential function $f(x) = e^x$. So, by the Chain Rule,

$$\frac{dy}{dx} = \frac{d}{dx}\left(e^{\sin x}\right) = e^{\sin x}\,\frac{d}{dx}(\sin x) = e^{\sin x}\cos x$$

∎

The outer derivative is again $e^{(\cdot)}$ evaluated at the inner function, i.e., $e^{\sin x}$ itself, because $e^x$ is its own derivative.

*Margin note: More generally, the Chain Rule gives*

$$\frac{d}{dx}\left(e^u\right) = e^u\,\frac{du}{dx}$$

where $u$ is any differentiable function of $x$. **The exponential copies itself and then multiplies by the derivative of the exponent.** Examples worth knowing by heart:
- $\frac{d}{dx}e^{kx} = ke^{kx}$: continuous growth or decay at rate $k$; with $k = -\lambda$ this is the exponential decay of radioactive mass or the survival function $e^{-\lambda t}$ of an exponential waiting time.
- $\frac{d}{dx}e^{-x^2/2} = -x\,e^{-x^2/2}$: the derivative of the (unnormalized) standard normal density. It is positive for $x < 0$ and negative for $x > 0$, so the bell curve peaks at $0$; the factor $-x$ is also the reason $\int x\,e^{-x^2/2}\,dx$ is elementary.
- $\frac{d}{dt}e^{rt} = re^{rt}$: a balance growing under continuous compounding at rate $r$ grows at a rate proportional to itself (Section 3.8).

---

## The Derivative of $a^x$

We can use the Chain Rule to differentiate an exponential function with any base $a > 0$. Recall from Section 1.6 that $a = e^{\ln a}$. So

$$a^x = \left(e^{\ln a}\right)^x = e^{(\ln a)x}$$

and the Chain Rule gives

$$\frac{d}{dx}(a^x) = \frac{d}{dx}\left(e^{(\ln a)x}\right) = e^{(\ln a)x}\,\frac{d}{dx}(\ln a)x$$

$$= e^{(\ln a)x}\cdot\ln a = a^x\ln a$$

because $\ln a$ is a constant. So we have the formula

> **5.**
> $$\frac{d}{dx}(a^x) = a^x\ln a$$

where $a > 0$ is the constant base, $x$ is the variable exponent, and $\ln a$ is the natural logarithm of the base.

*Margin note: Don't confuse Formula 5 (where $x$ is the* exponent*) with the Power Rule (where $x$ is the* base*):*

$$\frac{d}{dx}(x^n) = nx^{n-1}$$

In particular, if $a = 2$, we get

$$\tag{6} \frac{d}{dx}(2^x) = 2^x\ln 2$$

In Section 3.1 we gave the estimate

$$\frac{d}{dx}(2^x) \approx (0.69)2^x$$

This is consistent with the exact formula (6) because $\ln 2 \approx 0.693147$.

**What Formula 5 says.** Every exponential function is proportional to its own derivative, with proportionality constant $\ln a$:
- If $a > 1$, $\ln a > 0$ and $a^x$ is increasing; if $0 < a < 1$, $\ln a < 0$ and $a^x$ is decreasing; if $a = 1$, $\ln a = 0$ and $1^x$ is constant. All consistent with Section 1.5's graphs.
- $a = e$ is the unique base with $\ln a = 1$, which is precisely the definition of $e$ in Section 3.1 (the base whose exponential has slope 1 at the origin). This is why calculus prefers $e$: every other base carries the extra factor $\ln a$.
- **Finance and growth.** A quantity growing by a factor $a$ per period, $Q(t) = Q_0 a^t$, has instantaneous growth rate $Q'(t)/Q(t) = \ln a$. Growth of 5% per year ($a = 1.05$) corresponds to a continuously compounded rate of $\ln 1.05 \approx 0.0488$, i.e., 4.88% per year. The conversion between annual and continuously compounded rates is exactly Formula 5. Similarly, a doubling process $2^t$ grows at instantaneous rate $\ln 2 \approx 69.3\%$ per period, which gives the "rule of 70" for doubling times: a quantity growing at $r$% per period doubles in about $70/r$ periods.

---

## Longer Chains

The reason for the name "Chain Rule" becomes clear when we make a longer chain by adding another link. Suppose that $y = f(u)$, $u = g(x)$, and $x = h(t)$, where $f$, $g$, and $h$ are differentiable functions. Then, to compute the derivative of $y$ with respect to $t$, we use the Chain Rule twice:

$$\frac{dy}{dt} = \frac{dy}{dx}\,\frac{dx}{dt} = \frac{dy}{du}\,\frac{du}{dx}\,\frac{dx}{dt}$$

Here $t$ is the innermost variable, $x = h(t)$ the first link, $u = g(x)$ the second link, and $y = f(u)$ the outermost quantity; each factor is the rate of change of one link with respect to the next one in. In prime notation the same statement reads

$$\frac{d}{dt}f(g(h(t))) = f'(g(h(t)))\cdot g'(h(t))\cdot h'(t)$$

**The recipe for any number of links:** peel the functions from the outside in; at each layer write "derivative of this layer, evaluated at everything inside it," and multiply by the derivative of what remains inside. You stop when what remains inside is the bare variable.

---

### Example 8 — $f(x) = \sin(\cos(\tan x))$

*Marked with the "V" icon: a video of this example is available.*

If $f(x) = \sin(\cos(\tan x))$, then

$$f'(x) = \cos(\cos(\tan x))\,\frac{d}{dx}\cos(\tan x)$$

(outer layer: the derivative of $\sin$ is $\cos$, evaluated at the whole inside $\cos(\tan x)$)

$$= \cos(\cos(\tan x))\,[-\sin(\tan x)]\,\frac{d}{dx}(\tan x)$$

(middle layer: the derivative of $\cos$ is $-\sin$, evaluated at its inside $\tan x$)

$$= -\cos(\cos(\tan x))\sin(\tan x)\sec^2 x$$

(inner layer: $\frac{d}{dx}\tan x = \sec^2 x$; the minus sign is moved to the front).

Notice that we used the Chain Rule twice. ∎

**Count the factors.** Three functions composed give three factors in the derivative, one per layer. A quick check on any multi-layer answer: the number of factors (before simplification) should equal the number of layers.

---

### Example 9 — $y = e^{\sec 3\theta}$

Differentiate $y = e^{\sec 3\theta}$.

***Solution.*** The outer function is the exponential function, the middle function is the secant function and the inner function is the tripling function. So we have

$$\frac{dy}{d\theta} = e^{\sec 3\theta}\,\frac{d}{d\theta}(\sec 3\theta)$$

$$= e^{\sec 3\theta}\sec 3\theta\tan 3\theta\,\frac{d}{d\theta}(3\theta)$$

$$= 3e^{\sec 3\theta}\sec 3\theta\tan 3\theta$$

∎

Layer by layer: $\frac{d}{dw}e^w = e^w$ at $w = \sec 3\theta$; $\frac{d}{dv}\sec v = \sec v\tan v$ at $v = 3\theta$; $\frac{d}{d\theta}3\theta = 3$. The variable here is $\theta$, so every derivative is "with respect to $\theta$"; nothing changes in the method.

---

## How to Prove the Chain Rule

Recall that if $y = f(x)$ and $x$ changes from $a$ to $a + \Delta x$, we defined the increment of $y$ as

$$\Delta y = f(a + \Delta x) - f(a)$$

According to the definition of a derivative, we have

$$\lim_{\Delta x \to 0}\frac{\Delta y}{\Delta x} = f'(a)$$

So if we denote by $\varepsilon$ the difference between the difference quotient and the derivative, we obtain

$$\lim_{\Delta x \to 0}\varepsilon = \lim_{\Delta x \to 0}\left(\frac{\Delta y}{\Delta x} - f'(a)\right) = f'(a) - f'(a) = 0$$

But

$$\varepsilon = \frac{\Delta y}{\Delta x} - f'(a) \quad\Rightarrow\quad \Delta y = f'(a)\,\Delta x + \varepsilon\,\Delta x$$

(multiply through by $\Delta x$). If we define $\varepsilon$ to be 0 when $\Delta x = 0$, then $\varepsilon$ becomes a continuous function of $\Delta x$. Thus, for a differentiable function $f$, we can write

> **7.**
> $$\Delta y = f'(a)\,\Delta x + \varepsilon\,\Delta x \qquad \text{where} \quad \varepsilon \to 0 \text{ as } \Delta x \to 0$$

and $\varepsilon$ is a continuous function of $\Delta x$. This property of differentiable functions is what enables us to prove the Chain Rule.

In Equation 7:
- $a$ is the base point and $\Delta x$ the increment in the input;
- $\Delta y$ is the actual change in output;
- $f'(a)\,\Delta x$ is the change predicted by the tangent line (the **linear approximation**);
- $\varepsilon\,\Delta x$ is the error of that prediction, and since $\varepsilon \to 0$ the error is small *even compared with* $\Delta x$.

**Why Equation 7 is the right way to think about differentiability.** It says "change in output = (slope) × (change in input) + something negligible." Crucially, it is a *multiplication*, not a division: it stays true when $\Delta x = 0$ (both sides are 0), and the same form applied to the inner function stays true when $\Delta u = 0$. That is exactly the case where the tempting proof (1) of Part A broke down. Section 3.10 (linear approximations) and Section 14.4 (differentiability of functions of two variables) are built on this same equation.

---

> **Proof of the Chain Rule.** Suppose $u = g(x)$ is differentiable at $a$ and $y = f(u)$ is differentiable at $b = g(a)$. If $\Delta x$ is an increment in $x$ and $\Delta u$ and $\Delta y$ are the corresponding increments in $u$ and $y$, then we can use Equation 7 to write
> $$\tag{8} \Delta u = g'(a)\,\Delta x + \varepsilon_1\,\Delta x = [g'(a) + \varepsilon_1]\,\Delta x$$
> where $\varepsilon_1 \to 0$ as $\Delta x \to 0$. Similarly
> $$\tag{9} \Delta y = f'(b)\,\Delta u + \varepsilon_2\,\Delta u = [f'(b) + \varepsilon_2]\,\Delta u$$
> where $\varepsilon_2 \to 0$ as $\Delta u \to 0$. If we now substitute the expression for $\Delta u$ from Equation 8 into Equation 9, we get
> $$\Delta y = [f'(b) + \varepsilon_2][g'(a) + \varepsilon_1]\,\Delta x$$
> so
> $$\frac{\Delta y}{\Delta x} = [f'(b) + \varepsilon_2][g'(a) + \varepsilon_1]$$
> As $\Delta x \to 0$, Equation 8 shows that $\Delta u \to 0$. So both $\varepsilon_1 \to 0$ and $\varepsilon_2 \to 0$ as $\Delta x \to 0$. Therefore
> $$\frac{dy}{dx} = \lim_{\Delta x \to 0}\frac{\Delta y}{\Delta x} = \lim_{\Delta x \to 0}[f'(b) + \varepsilon_2][g'(a) + \varepsilon_1]$$
> $$= f'(b)\,g'(a) = f'(g(a))\,g'(a)$$
> This proves the Chain Rule. ∎

**Walking through the proof.**
1. **Two linearizations.** Equation 8 is Equation 7 for the inner function at $a$; Equation 9 is Equation 7 for the outer function at $b = g(a)$, with the input increment now $\Delta u$. Here $\varepsilon_1$ is the error function of $g$ (a function of $\Delta x$) and $\varepsilon_2$ is the error function of $f$ (a function of $\Delta u$), each set to 0 when its increment is 0.
2. **Substitute.** Plugging (8) into (9) gives $\Delta y$ as (something) × $\Delta x$. No division by $\Delta u$ ever happens, so the case $\Delta u = 0$ causes no trouble: then $\varepsilon_2 = 0$ by definition and both sides of (9) are $0$.
3. **Divide by $\Delta x$** (allowed: $\Delta x \neq 0$ in a limit as $\Delta x \to 0$).
4. **Take the limit.** $\varepsilon_1 \to 0$ directly. For $\varepsilon_2$: by (8), $\Delta u = [g'(a) + \varepsilon_1]\Delta x \to 0$, and $\varepsilon_2$ is a continuous function of $\Delta u$ with value 0 at $\Delta u = 0$, so $\varepsilon_2 \to 0$ as well. The product of limits then gives $f'(b)g'(a)$.

**The structure to remember.** "Differentiable" means "locally linear with a vanishing relative error." A composition of two locally linear maps is locally linear, and the slope of the composition is the product of the slopes, because composing two lines $u \approx g'(a)\,\Delta x$ and $\Delta y \approx f'(b)\,\Delta u$ multiplies their slopes. In several variables (Chapter 14) the slopes become matrices (Jacobians) and the Chain Rule becomes matrix multiplication; this is the form used in backpropagation and in the "delta method" of statistics, which approximates the variance of $g(\bar X)$ by $[g'(\mu)]^2\,\sigma^2/n$, where $\bar X$ is a sample mean with mean $\mu$, variance $\sigma^2/n$ and $n$ observations.

---

## Summary of Section 3.4

| Rule | Formula |
|:---|:---|
| Chain Rule (prime) | $(f \circ g)'(x) = f'(g(x))\,g'(x)$ |
| Chain Rule (Leibniz) | $\dfrac{dy}{dx} = \dfrac{dy}{du}\,\dfrac{du}{dx}$ |
| Power + Chain (Rule 4) | $\dfrac{d}{dx}[g(x)]^n = n[g(x)]^{n-1}g'(x)$ |
| Sine of a function | $\dfrac{d}{dx}\sin u = \cos u\,\dfrac{du}{dx}$ |
| Exponential of a function | $\dfrac{d}{dx}e^u = e^u\,\dfrac{du}{dx}$ |
| General exponential (Formula 5) | $\dfrac{d}{dx}a^x = a^x\ln a$ |
| Three links | $\dfrac{dy}{dt} = \dfrac{dy}{du}\,\dfrac{du}{dx}\,\dfrac{dx}{dt}$ |

In every row, $u$ is a differentiable function of $x$, $g$ is the inner function, $n$ is a real constant, and $a > 0$ is a constant base.

**Order of operations for a complicated function.** Identify the outermost operation (sum, product, quotient, power, or a named function) and apply its rule, leaving placeholders $\frac{d}{dx}(\text{inside})$; then recurse on each placeholder. Example 6 (product outermost) and Example 5 (power outermost, quotient inside) are the two models.

---

*End of Unit 2 of Section 3.4. Unit 3 gives all the Section 3.4 exercises (1–96) and the Applied Project "Where Should a Pilot Start Descent?"*
