# Section 3.1 — Derivatives of Polynomials and Exponential Functions (Part A): The Chapter 3 Opener, the Power Rule, Tangent and Normal Lines

*Covers pp. 172–176 top of the book (PDF pp. 200–204). The Chapter 3 opener page, then the first differentiation rules: the derivative of a constant, the Power Rule (two proofs), its extension to negative and fractional exponents, and the use of the Power Rule to write tangent and normal lines without ever taking a limit.*

---

## Chapter 3 — Differentiation Rules (opener, p. 172)

> **Opener figure — the derivative of $\sin x$, read off the graph.** Two stacked panels sharing the same $x$-axis, with thin vertical guide lines joining them.
> - **Top panel:** the curve $y = f(x) = \sin x$ drawn over roughly $[-2\pi, 2\pi]$, with short tangent segments marked at several points. At the peaks ($x = \pi/2$, $x = -3\pi/2$) and troughs ($x = -\pi/2$, $x = 3\pi/2$) the tangent is horizontal, labelled $m = 0$. At the origin the tangent has slope $m = 1$; at $x = \pi$ it has slope $m = -1$.
> - **Bottom panel:** the curve $y = f'(x)$ built by plotting those measured slopes. It is $0$ under every peak and trough, $1$ above $x = 0$, $-1$ above $x = \pi$ — and it looks exactly like $\cos x$.
> - **Caption:** *By measuring slopes at points on the sine curve, we get strong visual evidence that the derivative of the sine function is the cosine function.*

```plot
{
  "title": "Opener (top) — y = sin x with measured tangent slopes",
  "width": 560, "height": 240,
  "xRange": [-6.6, 7.2], "yRange": [-1.6, 1.8],
  "xStep": 1.5708, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "sin(x)", "color": "#1f9bd1", "width": 2.2, "label": "y = f(x) = sin x"},
    {"fn": "x", "domain": [-0.7, 0.7], "color": "#c2185b", "width": 2.2},
    {"fn": "-(x - PI)", "domain": [2.44, 3.84], "color": "#c2185b", "width": 2.2},
    {"fn": "1", "domain": [0.97, 2.17], "color": "#c2185b", "width": 2.2},
    {"fn": "1", "domain": [-5.31, -4.11], "color": "#c2185b", "width": 2.2},
    {"fn": "-1", "domain": [-2.17, -0.97], "color": "#c2185b", "width": 2.2},
    {"fn": "-1", "domain": [4.11, 5.31], "color": "#c2185b", "width": 2.2}
  ],
  "lines": [
    {"type": "vertical", "x": 1.5708, "color": "#aaa", "dash": "3 3"},
    {"type": "vertical", "x": 3.1416, "color": "#aaa", "dash": "3 3"},
    {"type": "vertical", "x": -1.5708, "color": "#aaa", "dash": "3 3"},
    {"type": "vertical", "x": 4.7124, "color": "#aaa", "dash": "3 3"},
    {"type": "vertical", "x": -4.7124, "color": "#aaa", "dash": "3 3"}
  ],
  "annotations": [
    {"x": 1.3, "y": 1.35, "text": "m = 0", "color": "#c2185b"},
    {"x": -1.1, "y": 0.55, "text": "m = 1", "color": "#c2185b"},
    {"x": 3.4, "y": 0.55, "text": "m = −1", "color": "#c2185b"}
  ],
  "caption": "Tick marks every π/2. Slopes: 1 at 0, 0 at the peaks and troughs, −1 at π."
}
```

```plot
{
  "title": "Opener (bottom) — the slopes plotted: y = f′(x)",
  "width": 560, "height": 220,
  "xRange": [-6.6, 7.2], "yRange": [-1.6, 1.6],
  "xStep": 1.5708, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "cos(x)", "color": "#c2185b", "width": 2.2, "label": "y = f′(x)"}
  ],
  "lines": [
    {"type": "vertical", "x": 1.5708, "color": "#aaa", "dash": "3 3"},
    {"type": "vertical", "x": 3.1416, "color": "#aaa", "dash": "3 3"},
    {"type": "vertical", "x": -1.5708, "color": "#aaa", "dash": "3 3"},
    {"type": "vertical", "x": 4.7124, "color": "#aaa", "dash": "3 3"},
    {"type": "vertical", "x": -4.7124, "color": "#aaa", "dash": "3 3"}
  ],
  "points": [
    {"x": 0, "y": 1, "style": "filled", "color": "#1f2430"},
    {"x": 3.1416, "y": -1, "style": "filled", "color": "#1f2430"},
    {"x": 1.5708, "y": 0, "style": "filled", "color": "#1f2430"},
    {"x": -1.5708, "y": 0, "style": "filled", "color": "#1f2430"},
    {"x": 4.7124, "y": 0, "style": "filled", "color": "#1f2430"},
    {"x": -4.7124, "y": 0, "style": "filled", "color": "#1f2430"}
  ],
  "caption": "The measured slopes trace out cos x — proved in Section 3.3."
}
```

**What the opener says.** We have seen how to interpret derivatives as slopes and rates of change. We have seen how to estimate derivatives of functions given by tables of values. We have learned how to graph derivatives of functions that are defined graphically. We have used the definition of a derivative to calculate the derivatives of functions defined by formulas. **But it would be tedious if we always had to use the definition**, so in this chapter we develop rules for finding derivatives without having to use the definition directly. These **differentiation rules** enable us to calculate with relative ease the derivatives of polynomials, rational functions, algebraic functions, exponential and logarithmic functions, and trigonometric and inverse trigonometric functions. We then use these rules to solve problems involving rates of change and the approximation of functions.

**How to read Chapter 3.** Chapter 2 built one machine: the limit $f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$. Chapter 3 runs that machine *once* on each building block ($c$, $x^n$, $e^x$, $\sin x$, $\ln x$, …) and *once* on each way of combining blocks (sum, product, quotient, composition). After that, differentiating any elementary function is bookkeeping: break it into blocks, apply the rule for each combination. That is exactly how symbolic-differentiation software and automatic-differentiation libraries (the engines behind gradient-based optimization and model calibration in quantitative finance) work.

---

## Section 3.1 — Derivatives of Polynomials and Exponential Functions

In this section we learn how to differentiate constant functions, power functions, polynomials, and exponential functions.

### The constant function

Let's start with the simplest of all functions, the constant function $f(x) = c$. The graph of this function is the horizontal line $y = c$, which has slope $0$, so we must have $f'(x) = 0$ (see Figure 1). A formal proof, from the definition of a derivative, is also easy:

$$f'(x) = \lim_{h \to 0}\frac{f(x + h) - f(x)}{h} = \lim_{h \to 0}\frac{c - c}{h} = \lim_{h \to 0} 0 = 0$$

> **Figure 1 — The graph of $f(x) = c$ is the line $y = c$, so $f'(x) = 0$.** A horizontal line at height $c$ (marked on the positive $y$-axis), labelled $y = c$, with the annotation "slope $= 0$" beneath it. Origin $0$ marked; axes $x$ and $y$.

```plot
{
  "title": "Figure 1 — y = c has slope 0 everywhere",
  "width": 420, "height": 260,
  "xRange": [-0.5, 5], "yRange": [-0.5, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "2", "domain": [0, 5], "color": "#c2185b", "width": 2.2, "label": "y = c"}
  ],
  "annotations": [
    {"x": 2.2, "y": 1.6, "text": "slope = 0", "color": "#1f2430"},
    {"x": -0.4, "y": 2.15, "text": "c", "color": "#1f2430"}
  ],
  "caption": "Here c = 2 for concreteness; any constant gives the same picture."
}
```

In Leibniz notation, we write this rule as follows.

> **Derivative of a Constant Function.**
> $$\frac{d}{dx}(c) = 0$$
> Here $c$ is any fixed real number (it does not change as $x$ changes).

**Why the proof is so short.** The difference quotient $\frac{f(x+h) - f(x)}{h}$ has numerator $c - c = 0$ *before* we take any limit, so it is $0$ for every $h \neq 0$. There's no $0/0$ indeterminacy to fight. **Interpretation:** a quantity that doesn't change has zero rate of change — a fixed cash balance earns no drift, a parked car has zero velocity.

---

## Power Functions

We next look at the functions $f(x) = x^n$, where $n$ is a positive integer. If $n = 1$, the graph of $f(x) = x$ is the line $y = x$, which has slope $1$ (see Figure 2). So

$$\tag{1} \frac{d}{dx}(x) = 1$$

> **Figure 2 — The graph of $f(x) = x$ is the line $y = x$, so $f'(x) = 1$.** The 45° line through the origin, labelled $y = x$, with the annotation "slope $= 1$".

```plot
{
  "title": "Figure 2 — y = x has slope 1 everywhere",
  "width": 420, "height": 280,
  "xRange": [-1, 4], "yRange": [-1, 4],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x", "color": "#c2185b", "width": 2.2, "label": "y = x"}
  ],
  "annotations": [
    {"x": 2.0, "y": 1.3, "text": "slope = 1", "color": "#1f2430"}
  ]
}
```

(You can also verify Equation 1 from the definition of a derivative: $\frac{(x+h) - x}{h} = \frac{h}{h} = 1$ for every $h \neq 0$.) We have already investigated the cases $n = 2$ and $n = 3$. In fact, in Section 2.8 (Exercises 17 and 18) we found that

$$\tag{2} \frac{d}{dx}(x^2) = 2x \qquad\qquad \frac{d}{dx}(x^3) = 3x^2$$

For $n = 4$ we find the derivative of $f(x) = x^4$ as follows:

$$f'(x) = \lim_{h \to 0}\frac{f(x + h) - f(x)}{h} = \lim_{h \to 0}\frac{(x + h)^4 - x^4}{h}$$

Expand $(x + h)^4 = x^4 + 4x^3h + 6x^2h^2 + 4xh^3 + h^4$ (binomial coefficients $1, 4, 6, 4, 1$ from Pascal's triangle):

$$= \lim_{h \to 0}\frac{x^4 + 4x^3h + 6x^2h^2 + 4xh^3 + h^4 - x^4}{h}$$

The $x^4$ terms cancel:

$$= \lim_{h \to 0}\frac{4x^3h + 6x^2h^2 + 4xh^3 + h^4}{h}$$

Every remaining term contains $h$, so divide it out:

$$= \lim_{h \to 0}\left(4x^3 + 6x^2h + 4xh^2 + h^3\right) = 4x^3$$

Thus

$$\tag{3} \frac{d}{dx}(x^4) = 4x^3$$

---

## The Power Rule

Comparing the equations in (1), (2), and (3), we see a pattern emerging. It seems to be a reasonable guess that, when $n$ is a positive integer, $(d/dx)(x^n) = nx^{n-1}$. This turns out to be true.

> **The Power Rule.** If $n$ is a positive integer, then
> $$\frac{d}{dx}(x^n) = nx^{n-1}$$
> In words: bring the exponent $n$ down in front as a coefficient, and lower the exponent by one.

### First proof (factoring $x^n - a^n$)

The formula

$$x^n - a^n = (x - a)\left(x^{n-1} + x^{n-2}a + \cdots + xa^{n-2} + a^{n-1}\right)$$

can be verified simply by multiplying out the right-hand side (or by summing the second factor as a geometric series). If $f(x) = x^n$, we can use Equation 2.7.5 for $f'(a)$ and the equation above to write

$$f'(a) = \lim_{x \to a}\frac{f(x) - f(a)}{x - a} = \lim_{x \to a}\frac{x^n - a^n}{x - a}$$

$$= \lim_{x \to a}\left(x^{n-1} + x^{n-2}a + \cdots + xa^{n-2} + a^{n-1}\right)$$

Now the expression is a polynomial in $x$, so we may simply substitute $x = a$ (direct substitution, Section 2.3):

$$= a^{n-1} + a^{n-2}a + \cdots + aa^{n-2} + a^{n-1}$$

Each of the $n$ terms simplifies to $a^{n-1}$, so

$$= na^{n-1} \qquad \blacksquare$$

**Why the factorization holds.** Multiply out: $(x - a)(x^{n-1} + x^{n-2}a + \cdots + a^{n-1})$. The $x$ times the bracket gives $x^n + x^{n-1}a + \cdots + xa^{n-1}$; the $-a$ times the bracket gives $-x^{n-1}a - \cdots - xa^{n-1} - a^n$. Everything telescopes except $x^n - a^n$. For $n = 2$ this is $x^2 - a^2 = (x-a)(x+a)$, which you used in Section 2.7 Example 1; for $n = 3$ it's the difference of cubes $x^3 - a^3 = (x - a)(x^2 + xa + a^2)$.

### Second proof (Binomial Theorem)

$$f'(x) = \lim_{h \to 0}\frac{f(x + h) - f(x)}{h} = \lim_{h \to 0}\frac{(x + h)^n - x^n}{h}$$

In finding the derivative of $x^4$ we had to expand $(x + h)^4$. Here we need to expand $(x + h)^n$ and we use the Binomial Theorem to do so.

*Margin note: The Binomial Theorem is given on Reference Page 1.*

$$f'(x) = \lim_{h \to 0}\frac{\left[x^n + nx^{n-1}h + \dfrac{n(n-1)}{2}x^{n-2}h^2 + \cdots + nxh^{n-1} + h^n\right] - x^n}{h}$$

The $x^n$ terms cancel:

$$= \lim_{h \to 0}\frac{nx^{n-1}h + \dfrac{n(n-1)}{2}x^{n-2}h^2 + \cdots + nxh^{n-1} + h^n}{h}$$

Divide each term by $h$:

$$= \lim_{h \to 0}\left[nx^{n-1} + \frac{n(n-1)}{2}x^{n-2}h + \cdots + nxh^{n-2} + h^{n-1}\right]$$

$$= nx^{n-1}$$

because every term except the first has $h$ as a factor and therefore approaches $0$. $\blacksquare$

**The idea behind the second proof, in one line.** $(x + h)^n = x^n + nx^{n-1}h + (\text{terms with } h^2 \text{ or higher})$. Subtract $x^n$, divide by $h$: only the *linear-in-$h$ coefficient* $nx^{n-1}$ survives the limit. This is the general principle of differentiation: **the derivative is the coefficient of $h$ in the expansion of $f(x + h)$.** It reappears as the first-order Taylor term (Chapter 11) and as the "delta" in a first-order risk expansion $V(S + \Delta S) \approx V(S) + V'(S)\,\Delta S$.

We illustrate the Power Rule using various notations in Example 1.

### Example 1 — The Power Rule in four notations

- (a) If $f(x) = x^6$, then $f'(x) = 6x^5$.
- (b) If $y = x^{1000}$, then $y' = 1000x^{999}$.
- (c) If $y = t^4$, then $\dfrac{dy}{dt} = 4t^3$.
- (d) $\dfrac{d}{dr}(r^3) = 3r^2$.

**Reading the notations.** (a) prime notation on a named function; (b) prime notation on a dependent variable $y$; (c) Leibniz notation, where the independent variable is $t$ instead of $x$; (d) the operator $\frac{d}{dr}$ applied directly to an expression in $r$. The variable's name is irrelevant — only the *exponent* matters. **Part (b) is the point of the rule:** computing $(x + h)^{1000}$ from the definition would be hopeless by hand; the rule gives the answer instantly.

---

## Negative and Fractional Exponents

What about power functions with negative integer exponents? In Exercise 61 we ask you to verify from the definition of a derivative that

$$\frac{d}{dx}\left(\frac{1}{x}\right) = -\frac{1}{x^2}$$

We can rewrite this equation as

$$\frac{d}{dx}\left(x^{-1}\right) = (-1)x^{-2}$$

and so the Power Rule is true when $n = -1$. In fact, we will show in the next section [Exercise 58(c)] that it holds for all negative integers.

What if the exponent is a fraction? In Example 3 in Section 2.8 we found that

$$\frac{d}{dx}\sqrt{x} = \frac{1}{2\sqrt{x}}$$

which can be written as

$$\frac{d}{dx}\left(x^{1/2}\right) = \tfrac{1}{2}x^{-1/2}$$

This shows that the Power Rule is true even when $n = \tfrac{1}{2}$. In fact, we will show in Section 3.6 that it is true for all real numbers $n$.

> **The Power Rule (General Version).** If $n$ is any real number, then
> $$\frac{d}{dx}(x^n) = nx^{n-1}$$
> (valid wherever $x^n$ and $x^{n-1}$ are defined; for non-integer $n$ that typically means $x > 0$, and for negative $n$ it excludes $x = 0$.)

**The roadmap of proofs.** Stewart states the general rule now so you can use it immediately, but its proof arrives in stages: positive integers (this section), negative integers (Section 3.2, via the Quotient Rule), all real $n$ (Section 3.6, via logarithmic differentiation: $x^n = e^{n\ln x}$). **This is common in mathematics — use a tool before its full proof, as long as you know where the proof lives.**

### Example 2 — Rewrite as a power, then differentiate

Differentiate: **(a)** $f(x) = \dfrac{1}{x^2}$ **(b)** $y = \sqrt[3]{x^2}$

***Solution.*** In each case we rewrite the function as a power of $x$.

**(a)** Since $f(x) = x^{-2}$, we use the Power Rule with $n = -2$:

$$f'(x) = \frac{d}{dx}\left(x^{-2}\right) = -2x^{-2-1} = -2x^{-3} = -\frac{2}{x^3}$$

**(b)** Since $\sqrt[3]{x^2} = x^{2/3}$, we use the Power Rule with $n = \tfrac{2}{3}$:

$$\frac{dy}{dx} = \frac{d}{dx}\left(\sqrt[3]{x^2}\right) = \frac{d}{dx}\left(x^{2/3}\right) = \tfrac{2}{3}x^{(2/3)-1} = \tfrac{2}{3}x^{-1/3}$$

*Margin note: Figure 3 shows the function $y$ in Example 2(b) and its derivative $y'$. Notice that $y$ is not differentiable at $0$ ($y'$ is not defined there). Observe that $y'$ is positive when $y$ increases and is negative when $y$ decreases.*

> **Figure 3 — $y = \sqrt[3]{x^2}$ and its derivative.** Viewing window $[-3, 3]$ by $[-2, 2]$. The blue curve $y = x^{2/3}$ is a "cusp" shape: it comes down to $0$ at the origin from both sides with a vertical tangent there, rising to about $2.1$ at $x = \pm 3$. The pink curve $y' = \tfrac{2}{3}x^{-1/3}$ has two branches: for $x > 0$ it is positive, plunging from $+\infty$ near $0^+$ toward about $0.46$ at $x = 3$; for $x < 0$ it is negative, coming up from $-\infty$ near $0^-$ to about $-0.46$ at $x = -3$. The $y$-axis is a vertical asymptote of $y'$.

```plot
{
  "title": "Figure 3 — y = ∛(x²) and y′ = (2/3)x^(−1/3)",
  "width": 460, "height": 320,
  "xRange": [-3, 3], "yRange": [-2, 2],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "cbrt(x*x)", "color": "#1f9bd1", "width": 2.2, "label": "y"},
    {"fn": "2/(3*cbrt(x))", "domain": [0.04, 3], "color": "#c2185b", "width": 2.2, "label": "y′"},
    {"fn": "2/(3*cbrt(x))", "domain": [-3, -0.04], "color": "#c2185b", "width": 2.2}
  ],
  "caption": "y′ > 0 where y rises (x > 0), y′ < 0 where y falls (x < 0); y′ undefined at 0 (cusp)."
}
```

**Common traps in Example 2.**
- **Rewrite first.** The Power Rule applies to $x^n$, not to $\frac{1}{x^2}$ or $\sqrt[3]{x^2}$ as written. Convert radicals with $\sqrt[m]{x^k} = x^{k/m}$ and reciprocals with $\frac{1}{x^k} = x^{-k}$, *then* differentiate.
- **Subtracting 1 from a negative exponent makes it more negative:** $-2 - 1 = -3$, not $-1$. The most common sign slip in this section.
- **$\frac{d}{dx}\frac{1}{x^2} \neq \frac{1}{2x}$.** You cannot differentiate a denominator and keep it in the denominator.

**Why differentiability fails at $0$ in (b).** $y' = \frac{2}{3\sqrt[3]{x}}$ blows up as $x \to 0$: the tangent becomes vertical. This is the **cusp** case of non-differentiability from Section 2.8 (the other two being corners and discontinuities).

---

## Tangent Lines and Normal Lines

The Power Rule enables us to find tangent lines without having to resort to the definition of a derivative. It also enables us to find normal lines.

> **Definition (Normal line).** The **normal line** to a curve $C$ at a point $P$ is the line through $P$ that is perpendicular to the tangent line at $P$.

(In the study of optics, one needs to consider the angle between a light ray and the normal line to a lens.)

**The slope recipe.** Two non-vertical lines with slopes $m_1$ and $m_2$ are perpendicular exactly when $m_1 m_2 = -1$. So if the tangent at $P = (a, f(a))$ has slope $m = f'(a) \neq 0$, the normal has slope $-\dfrac{1}{f'(a)}$ (the *negative reciprocal*), and its equation is

$$y - f(a) = -\frac{1}{f'(a)}(x - a)$$

where $a$ is the $x$-coordinate of the point of tangency and $f(a)$ its $y$-coordinate. (If $f'(a) = 0$, the tangent is horizontal and the normal is the vertical line $x = a$.)

### Example 3 — Tangent and normal to $y = x\sqrt{x}$ at $(1, 1)$

Find equations of the tangent line and normal line to the curve $y = x\sqrt{x}$ at the point $(1, 1)$. Illustrate by graphing the curve and these lines.

***Solution.*** First rewrite as a power. The derivative of $f(x) = x\sqrt{x} = xx^{1/2} = x^{3/2}$ is

$$f'(x) = \tfrac{3}{2}x^{(3/2)-1} = \tfrac{3}{2}x^{1/2} = \tfrac{3}{2}\sqrt{x}$$

So the slope of the tangent line at $(1, 1)$ is $f'(1) = \tfrac{3}{2}$. Therefore an equation of the tangent line is

$$y - 1 = \tfrac{3}{2}(x - 1) \qquad \text{or} \qquad y = \tfrac{3}{2}x - \tfrac{1}{2}$$

The normal line is perpendicular to the tangent line, so its slope is the negative reciprocal of $\tfrac{3}{2}$, that is, $-\tfrac{2}{3}$. Thus an equation of the normal line is

$$y - 1 = -\tfrac{2}{3}(x - 1) \qquad \text{or} \qquad y = -\tfrac{2}{3}x + \tfrac{5}{3}$$

We graph the curve and its tangent line and normal line in Figure 4.

> **Figure 4 — The curve $y = x\sqrt{x}$ with its tangent and normal at $(1, 1)$.** Viewing window $[-1, 3]$ by $[-1, 3]$. The blue curve $y = x^{3/2}$ starts at the origin and bends upward; the pink line labelled "tangent" ($y = \tfrac32 x - \tfrac12$) grazes it at $(1, 1)$; the orange line labelled "normal" ($y = -\tfrac23 x + \tfrac53$) crosses it at right angles at the same point, falling to the right.

```plot
{
  "title": "Figure 4 — y = x√x, tangent and normal at (1, 1)",
  "width": 420, "height": 360,
  "xRange": [-1, 3], "yRange": [-1, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x*sqrt(x)", "domain": [0, 3], "color": "#1f9bd1", "width": 2.2, "label": "y = x√x"},
    {"fn": "1.5*x - 0.5", "color": "#c2185b", "width": 2, "label": "tangent"},
    {"fn": "-2*x/3 + 5/3", "color": "#e08a1e", "width": 2, "label": "normal"}
  ],
  "points": [
    {"x": 1, "y": 1, "style": "filled", "color": "#1f2430", "label": "(1, 1)", "labelDx": 8, "labelDy": 14}
  ],
  "caption": "Slopes 3/2 and −2/3 multiply to −1: the lines are perpendicular (with equal axis scales)."
}
```

**Check your normal.** Always verify $m_{\text{tan}} \cdot m_{\text{norm}} = \tfrac32 \cdot (-\tfrac23) = -1$, and that both lines pass through the point: $\tfrac32(1) - \tfrac12 = 1$ ✓, $-\tfrac23(1) + \tfrac53 = 1$ ✓. **Graphing caveat:** the lines only *look* perpendicular when the $x$- and $y$-axes use the same scale — a stretched window distorts angles.

**Where normals show up later.** Normal lines give the direction of steepest change off a curve; in several variables the normal becomes the **gradient vector** (Chapter 14), which points perpendicular to level curves. In optimization (e.g., portfolio optimization under a budget constraint) the Lagrange-multiplier condition says the gradient of the objective is *normal* to the constraint surface at the optimum.

---

## Summary of Part A

| Function | Derivative | Comment |
|:---|:---|:---|
| $c$ (constant) | $0$ | horizontal line, slope 0 |
| $x$ | $1$ | Equation 1 |
| $x^2$, $x^3$, $x^4$ | $2x$, $3x^2$, $4x^3$ | Equations 2, 3 |
| $x^n$, $n$ any real | $nx^{n-1}$ | Power Rule (general version) |
| $1/x = x^{-1}$ | $-1/x^2$ | $n = -1$ |
| $\sqrt{x} = x^{1/2}$ | $\frac{1}{2\sqrt{x}}$ | $n = \frac12$ |

Here $x$ is the independent variable, $c$ a constant, and $n$ the (fixed) exponent. **Workflow:** rewrite as $x^n$ → apply $nx^{n-1}$ → rewrite back into radical/fraction form if the answer is cleaner that way → for a tangent at $x = a$, use slope $f'(a)$ and point $(a, f(a))$; for the normal, use slope $-1/f'(a)$.

---

*End of Unit 1 of Section 3.1. Unit 2 covers the Constant Multiple, Sum and Difference Rules (Examples 4–7), derivatives of exponential functions, the definition of the number $e$, and $\frac{d}{dx}(e^x) = e^x$ (Examples 8–9).*
