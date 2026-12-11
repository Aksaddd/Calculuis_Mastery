# Section 1.6 — Inverse Functions

*Covers pp. 59 bottom – 63 bottom of the book (PDF pp. 87 bottom – 91 bottom). What it means for a function to be reversible: one-to-one functions and the Horizontal Line Test, the definition of $f^{-1}$, the cancellation equations, the three-step recipe for finding an inverse, and the reflection about $y = x$ that gives its graph. Five worked examples (1–5).*

---

## Motivation: reading a table backwards

Stewart opens with a biology experiment. A bacteria culture starts with 100 bacteria in a limited nutrient medium, and the population is recorded every hour. The number of bacteria $N$ is a function of the time $t$ (in hours):

$$N = f(t)$$

Here $t$ is the input (hours since the start) and $N$ is the output (number of bacteria at time $t$).

Now suppose the biologist changes her point of view: she wants to know **how long it takes** for the population to reach various levels. She is now thinking of $t$ as a function of $N$. This new function is called the **inverse function of $f$**, written $f^{-1}$ and read "$f$ inverse." So

$$t = f^{-1}(N)$$

is the time required for the population to reach the level $N$. The values of $f^{-1}$ come from reading Table 1 **from right to left**, or equivalently from Table 2. For instance,

$$f^{-1}(550) = 6 \qquad \text{because} \qquad f(6) = 550.$$

**Table 1 — $N$ as a function of $t$.**

| $t$ (hours) | $N = f(t)$ = population at time $t$ |
|---|---|
| 0 | 100 |
| 1 | 168 |
| 2 | 259 |
| 3 | 358 |
| 4 | 445 |
| 5 | 509 |
| 6 | 550 |
| 7 | 573 |
| 8 | 586 |

**Table 2 — $t$ as a function of $N$.**

| $N$ | $t = f^{-1}(N)$ = time to reach $N$ bacteria |
|---|---|
| 100 | 0 |
| 168 | 1 |
| 259 | 2 |
| 358 | 3 |
| 445 | 4 |
| 509 | 5 |
| 550 | 6 |
| 573 | 7 |
| 586 | 8 |

**The two tables contain exactly the same pairs** — only the columns are swapped. That is the whole idea of an inverse: the same relationship, read in the other direction. Everything else in this unit (the definition, the cancellation equations, the reflection about $y = x$) is a formal version of "swap the columns."

**Why this works here.** The population is strictly increasing (each entry in the $N$ column is larger than the one above it), so every population level is reached at exactly **one** time. If the population had gone up, then down, then back up, a level like $N = 400$ could be hit at two different times, and "the time to reach 400" would be ambiguous. That is precisely the obstruction the next section names.

**Quant connection.** You already use inverses of this "read the table backwards" kind all the time: a quantile is the inverse of a cumulative distribution function ($\text{CDF}$ tells you the probability below a value; the quantile function tells you the value below which a given probability lies), and a bond yield is found by inverting the price–yield relationship. Both work only because the forward function is strictly monotone.

---

## One-to-one functions

Not all functions possess inverses. Compare the functions $f$ and $g$ whose arrow diagrams are shown in Figure 1.

> **Figure 1 — $f$ is one-to-one; $g$ is not.** Two arrow diagrams side by side. In each, an orange oval labeled $A$ (the domain) contains the inputs $1, 2, 3, 4$ stacked bottom to top, and a blue oval labeled $B$ (the target set) contains outputs, with magenta arrows from each input to its output.
> - **Left ($f$):** $B$ contains $2, 4, 7, 10$. The arrows go $1 \to 2$, $2 \to 4$, $3 \to 7$, $4 \to 10$: four different inputs, four different outputs. A horizontal arrow labeled $f$ under the diagrams points from $A$ to $B$.
> - **Right ($g$):** $B$ contains only $2, 4, 10$. The arrows go $1 \to 2$, $2 \to 4$, $3 \to 4$, $4 \to 10$: the arrows from $2$ and $3$ **converge** on the same output $4$. The arrow beneath is labeled $g$.

```plot
{
  "title": "Figure 1 — f is one-to-one (left); g is not (right)",
  "width": 560, "height": 300,
  "xRange": [0.5, 12.5], "yRange": [0.2, 4.8],
  "xStep": 20, "yStep": 20,
  "curves": [
    {"param": {"x": "2 + 0.7*cos(t)", "y": "2.4 + 1.8*sin(t)"}, "t": [0, 6.2832], "color": "#e3923a", "width": 1.6},
    {"param": {"x": "5 + 0.7*cos(t)", "y": "2.4 + 1.8*sin(t)"}, "t": [0, 6.2832], "color": "#3a9bd1", "width": 1.6},
    {"param": {"x": "8 + 0.7*cos(t)", "y": "2.4 + 1.8*sin(t)"}, "t": [0, 6.2832], "color": "#e3923a", "width": 1.6},
    {"param": {"x": "11 + 0.7*cos(t)", "y": "2.4 + 1.8*sin(t)"}, "t": [0, 6.2832], "color": "#3a9bd1", "width": 1.6}
  ],
  "points": [
    {"x": 2, "y": 1.2, "label": "1", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 2, "y": 2.0, "label": "2", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 2, "y": 2.8, "label": "3", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 2, "y": 3.6, "label": "4", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 5, "y": 1.2, "label": "2", "labelDx": 8, "labelDy": 4, "color": "#3a9bd1"},
    {"x": 5, "y": 2.0, "label": "4", "labelDx": 8, "labelDy": 4, "color": "#3a9bd1"},
    {"x": 5, "y": 2.8, "label": "7", "labelDx": 8, "labelDy": 4, "color": "#3a9bd1"},
    {"x": 5, "y": 3.6, "label": "10", "labelDx": 8, "labelDy": 4, "color": "#3a9bd1"},
    {"x": 8, "y": 1.2, "label": "1", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 8, "y": 2.0, "label": "2", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 8, "y": 2.8, "label": "3", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 8, "y": 3.6, "label": "4", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 11, "y": 1.2, "label": "2", "labelDx": 8, "labelDy": 4, "color": "#3a9bd1"},
    {"x": 11, "y": 2.4, "label": "4", "labelDx": 8, "labelDy": 4, "color": "#3a9bd1"},
    {"x": 11, "y": 3.6, "label": "10", "labelDx": 8, "labelDy": 4, "color": "#3a9bd1"}
  ],
  "arrows": [
    {"from": [2.1, 1.2], "to": [4.88, 1.2], "color": "#d6307a", "width": 1.3},
    {"from": [2.1, 2.0], "to": [4.88, 2.0], "color": "#d6307a", "width": 1.3},
    {"from": [2.1, 2.8], "to": [4.88, 2.8], "color": "#d6307a", "width": 1.3},
    {"from": [2.1, 3.6], "to": [4.88, 3.6], "color": "#d6307a", "width": 1.3},
    {"from": [8.1, 1.2], "to": [10.88, 1.2], "color": "#d6307a", "width": 1.3},
    {"from": [8.1, 2.0], "to": [10.88, 2.36], "color": "#d6307a", "width": 1.3},
    {"from": [8.1, 2.8], "to": [10.88, 2.44], "color": "#d6307a", "width": 1.3},
    {"from": [8.1, 3.6], "to": [10.88, 3.6], "color": "#d6307a", "width": 1.3},
    {"from": [3.0, 0.4], "to": [4.0, 0.4], "color": "#d6307a", "width": 1.3, "label": "f", "labelDx": -24, "labelDy": -6},
    {"from": [9.0, 0.4], "to": [10.0, 0.4], "color": "#d6307a", "width": 1.3, "label": "g", "labelDx": -24, "labelDy": -6}
  ],
  "annotations": [
    {"x": 1.9, "y": 0.35, "text": "A"},
    {"x": 4.9, "y": 0.35, "text": "B"},
    {"x": 7.9, "y": 0.35, "text": "A"},
    {"x": 10.9, "y": 0.35, "text": "B"}
  ],
  "caption": "Left: distinct inputs always give distinct outputs. Right: g(2) = g(3) = 4, two arrows land on the same output."
}
```

Note that $f$ never takes on the same value twice (any two inputs in $A$ have different outputs), whereas $g$ does take on the same value twice (both $2$ and $3$ have the same output, $4$). In symbols,

$$g(2) = g(3)$$

but

$$f(x_1) \neq f(x_2) \qquad \text{whenever } x_1 \neq x_2.$$

Functions that share this property with $f$ are called *one-to-one functions*.

> **Definition 1 (One-to-one function).** A function $f$ is called a **one-to-one function** if it never takes on the same value twice; that is,
> $$f(x_1) \neq f(x_2) \qquad \text{whenever } x_1 \neq x_2.$$
> Here $x_1$ and $x_2$ stand for any two inputs from the domain of $f$.

*Margin note:* In the language of inputs and outputs, this definition says that $f$ is one-to-one if **each output corresponds to only one input**.

**The equivalent (and more useful) contrapositive form.** In proofs you almost always use Definition 1 in the form

$$f(x_1) = f(x_2) \quad \Longrightarrow \quad x_1 = x_2.$$

That is: assume two outputs agree, then show the inputs must have been equal. This is logically the same statement (a contrapositive), but it turns "show something is never equal" into "solve an equation," which is far easier. For example, for $f(x) = 3x - 2$: if $3x_1 - 2 = 3x_2 - 2$, then $3x_1 = 3x_2$, so $x_1 = x_2$. Done.

**Common trap.** "One-to-one" is about outputs not repeating. It is **not** the same as "every $x$ gives one $y$" — that is just the definition of a function (the Vertical Line Test from Section 1.1). Every function sends each input to one output; a one-to-one function also has each *output* coming from one input. The terminology is a little unfortunate; think "no collisions."

---

## The Horizontal Line Test

If a horizontal line intersects the graph of $f$ in more than one point, then we see from Figure 2 that there are numbers $x_1$ and $x_2$ such that $f(x_1) = f(x_2)$. This means that $f$ is not one-to-one.

> **Figure 2 — This function is not one-to-one because $f(x_1) = f(x_2)$.** A blue hump-shaped curve labeled $y = f(x)$ rises from the left, reaches a maximum, then falls toward the lower right. A horizontal line crosses the curve at two points. Dashed vertical segments drop from those two intersection points to the $x$-axis, landing at $x_1$ (left) and $x_2$ (right); the segments are labeled $f(x_1)$ and $f(x_2)$, and they have the same height.

```plot
{
  "title": "Figure 2 — one horizontal line, two intersections: f(x₁) = f(x₂)",
  "width": 500, "height": 320,
  "xRange": [-0.5, 8], "yRange": [-0.3, 3.6],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "1 + 2.2*exp(-((x - 3.2)^2)/5)", "domain": [0, 7.8], "color": "#3a9bd1", "width": 2.2, "label": "y = f(x)"}
  ],
  "lines": [
    {"type": "horizontal", "y": 2.6, "color": "#1f2430"},
    {"type": "vertical", "x": 1.938, "color": "#888", "dash": "4 4"},
    {"type": "vertical", "x": 4.462, "color": "#888", "dash": "4 4"}
  ],
  "points": [
    {"x": 1.938, "y": 2.6, "style": "filled"},
    {"x": 4.462, "y": 2.6, "style": "filled"},
    {"x": 1.938, "y": 0, "label": "x₁", "labelDx": 4, "labelDy": 16},
    {"x": 4.462, "y": 0, "label": "x₂", "labelDx": 4, "labelDy": 16}
  ],
  "annotations": [
    {"x": 2.0, "y": 1.3, "text": "f(x₁)"},
    {"x": 4.5, "y": 1.3, "text": "f(x₂)"}
  ],
  "caption": "The dashed heights f(x₁) and f(x₂) are equal, so two different inputs share an output."
}
```

Therefore we have the following geometric method for determining whether a function is one-to-one.

> **Horizontal Line Test.** A function is one-to-one **if and only if** no horizontal line intersects its graph more than once.

**Why "if and only if."** A horizontal line $y = c$ meets the graph at every point $(x, f(x))$ with $f(x) = c$. So "the line $y = c$ hits the graph twice" means exactly "the output $c$ comes from two different inputs." One picture, both directions.

**Compare with the Vertical Line Test (Section 1.1).** The VLT asks whether a *curve* is the graph of a function (each $x$ gives at most one $y$). The HLT asks whether a *function* is one-to-one (each $y$ comes from at most one $x$). They are mirror images, and the mirror is the line $y = x$, which is exactly the reflection that produces the graph of $f^{-1}$ at the end of this unit: a function passes the HLT precisely when its reflection passes the VLT.

**A sufficient condition you'll use constantly.** If $f$ is **strictly increasing** or **strictly decreasing** on its domain (Section 1.1), it passes the HLT automatically: moving right always moves the graph strictly up (or strictly down), so it can never return to a height it already visited. In Section 2.8 you'll see monotonicity read off from the sign of $f'$, and in Section 4.3 (the Increasing/Decreasing Test), "$f' > 0$ on an interval" becomes the standard certificate that a function is invertible there. The converse fails for functions with gaps in their domain: $f(x) = 1/x$ is one-to-one but not increasing or decreasing on its whole domain.

### Example 1 — Is $f(x) = x^3$ one-to-one?

***Solution 1 (algebra, using Definition 1).*** If $x_1 \neq x_2$, then $x_1^3 \neq x_2^3$ (two different numbers can't have the same cube). Therefore, by Definition 1, $f(x) = x^3$ is one-to-one.

*Why "two different numbers can't have the same cube" is true.* Factor the difference of cubes:

$$x_1^3 - x_2^3 = (x_1 - x_2)(x_1^2 + x_1 x_2 + x_2^2).$$

The second factor equals $\left(x_1 + \tfrac{1}{2}x_2\right)^2 + \tfrac{3}{4}x_2^2$, a sum of squares, which is zero only when $x_1 = x_2 = 0$. So if $x_1 \neq x_2$, both factors are nonzero and $x_1^3 \neq x_2^3$.

***Solution 2 (picture, using the Horizontal Line Test).*** From Figure 3 we see that no horizontal line intersects the graph of $f(x) = x^3$ more than once. Therefore, by the Horizontal Line Test, $f$ is one-to-one. $\blacksquare$

> **Figure 3 — $f(x) = x^3$ is one-to-one.** The blue cubic $y = x^3$ through the origin, flat at $0$ and rising steeply on both sides. Three magenta horizontal lines (one above the $x$-axis, one just below it, one well below it) each cross the curve exactly once.

```plot
{
  "title": "Figure 3 — f(x) = x³ is one-to-one",
  "width": 420, "height": 320,
  "xRange": [-2, 2], "yRange": [-3, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x^3", "domain": [-1.5, 1.5], "color": "#3a9bd1", "width": 2.2, "label": "y = x³"}
  ],
  "lines": [
    {"type": "horizontal", "y": 2, "color": "#d6307a"},
    {"type": "horizontal", "y": -0.5, "color": "#d6307a"},
    {"type": "horizontal", "y": -2.3, "color": "#d6307a"}
  ],
  "points": [
    {"x": 1.26, "y": 2, "color": "#d6307a"},
    {"x": -0.794, "y": -0.5, "color": "#d6307a"},
    {"x": -1.32, "y": -2.3, "color": "#d6307a"}
  ],
  "caption": "Every horizontal line meets the graph exactly once (the cube root of its height)."
}
```

**Takeaway.** Solution 2 is fast but relies on trusting a picture; Solution 1 is a proof. On exams and in later work, the picture tells you what to prove and the algebra proves it. Notice also that the single intersection point of the line $y = c$ with $y = x^3$ is at $x = \sqrt[3]{c}$: the HLT is already computing the inverse for you.

### Example 2 — Is $g(x) = x^2$ one-to-one?

***Solution 1.*** This function is not one-to-one because, for instance,

$$g(1) = 1 = g(-1)$$

and so $1$ and $-1$ have the same output.

***Solution 2.*** From Figure 4 we see that there are horizontal lines that intersect the graph of $g$ more than once. Therefore, by the Horizontal Line Test, $g$ is not one-to-one. $\blacksquare$

> **Figure 4 — $g(x) = x^2$ is not one-to-one.** The blue parabola $y = x^2$ with vertex at the origin. Two magenta horizontal lines above the $x$-axis each cut the parabola at two points, one on each side of the $y$-axis.

```plot
{
  "title": "Figure 4 — g(x) = x² is not one-to-one",
  "width": 420, "height": 320,
  "xRange": [-2.2, 2.2], "yRange": [-0.5, 4],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x^2", "domain": [-1.95, 1.95], "color": "#3a9bd1", "width": 2.2, "label": "y = x²"}
  ],
  "lines": [
    {"type": "horizontal", "y": 1, "color": "#d6307a"},
    {"type": "horizontal", "y": 2.5, "color": "#d6307a"}
  ],
  "points": [
    {"x": -1, "y": 1, "color": "#d6307a", "label": "(−1, 1)", "labelDx": -8, "labelDy": -8},
    {"x": 1, "y": 1, "color": "#d6307a", "label": "(1, 1)"},
    {"x": -1.581, "y": 2.5, "color": "#d6307a"},
    {"x": 1.581, "y": 2.5, "color": "#d6307a"}
  ],
  "caption": "The line y = 1 meets the parabola at x = −1 and x = 1: g(1) = g(−1)."
}
```

**To disprove one-to-one, one counterexample suffices.** Solution 1 is the cleanest possible argument: exhibit two specific inputs with the same output. You do not need a general argument.

**Repairing a non-invertible function by restricting its domain.** $g(x) = x^2$ *is* one-to-one if we restrict the domain to $[0, \infty)$ (the right half of the parabola passes the HLT). Its inverse on that domain is $\sqrt{x}$. This "restrict, then invert" move is exactly how Stewart will define $\sin^{-1}$, $\cos^{-1}$ and $\tan^{-1}$ in Unit 3 of this section: $\sin x$ fails the HLT badly, so we keep only the piece on $[-\pi/2, \pi/2]$. It is also why $\sqrt{x^2} = |x|$, not $x$: the square root only undoes squaring on the restricted domain $x \geq 0$.

---

## Inverse functions

One-to-one functions are important because they are precisely the functions that possess inverse functions according to the following definition.

> **Definition 2 (Inverse function).** Let $f$ be a one-to-one function with domain $A$ and range $B$. Then its **inverse function** $f^{-1}$ has domain $B$ and range $A$ and is defined by
> $$f^{-1}(y) = x \quad \Longleftrightarrow \quad f(x) = y$$
> for any $y$ in $B$.

Here $x$ is an element of $A$ (an input of $f$) and $y$ is an element of $B$ (an output of $f$, hence an input of $f^{-1}$). The double arrow $\Longleftrightarrow$ means each statement implies the other.

This definition says that if $f$ maps $x$ into $y$, then $f^{-1}$ maps $y$ back into $x$. (If $f$ were not one-to-one, then $f^{-1}$ would not be uniquely defined.) The arrow diagram in Figure 5 indicates that $f^{-1}$ reverses the effect of $f$.

> **Figure 5 — $f^{-1}$ reverses $f$.** Two parallel horizontal arrows (number lines), the upper labeled $A$ and the lower labeled $B$. A point $x$ sits on line $A$ and a point $y$ sits directly below it on line $B$. A blue curved arrow labeled $f$ bows to the left and goes down from $x$ to $y$; a magenta curved arrow labeled $f^{-1}$ bows to the right and goes back up from $y$ to $x$.

```plot
{
  "title": "Figure 5 — f takes x to y; f⁻¹ takes y back to x",
  "width": 440, "height": 260,
  "xRange": [0.5, 9.5], "yRange": [0.3, 3.7],
  "xStep": 20, "yStep": 20,
  "curves": [
    {"param": {"x": "5 - 0.8*sin(3.1416*t)", "y": "3 - 2*t"}, "t": [0, 0.97], "color": "#3a9bd1", "width": 1.8, "arrow": true},
    {"param": {"x": "5 + 0.8*sin(3.1416*t)", "y": "1 + 2*t"}, "t": [0, 0.97], "color": "#d6307a", "width": 1.8, "arrow": true}
  ],
  "arrows": [
    {"from": [1, 3], "to": [9.2, 3], "color": "#1f2430", "width": 1.2},
    {"from": [1, 1], "to": [9.2, 1], "color": "#1f2430", "width": 1.2}
  ],
  "points": [
    {"x": 5, "y": 3, "label": "x", "labelDx": -3, "labelDy": -9},
    {"x": 5, "y": 1, "label": "y", "labelDx": -3, "labelDy": 18}
  ],
  "annotations": [
    {"x": 0.7, "y": 3.15, "text": "A"},
    {"x": 0.7, "y": 1.15, "text": "B"},
    {"x": 3.8, "y": 2, "text": "f", "color": "#3a9bd1"},
    {"x": 5.95, "y": 2, "text": "f⁻¹", "color": "#d6307a"}
  ]
}
```

Note that

> $$\text{domain of } f^{-1} = \text{range of } f$$
> $$\text{range of } f^{-1} = \text{domain of } f$$

**Why these hold.** $f^{-1}$ accepts exactly the values that $f$ produces (you can only ask "what input gave this output?" about an output that actually occurs), and it returns exactly the inputs of $f$. This pair of identities is the quickest way to get the domain of an inverse without ever computing it: in Unit 2, the domain of $\log_a$ will be read off as the range of $a^x$, namely $(0, \infty)$.

For example, the inverse function of $f(x) = x^3$ is $f^{-1}(x) = x^{1/3}$ because if $y = x^3$, then

$$f^{-1}(y) = f^{-1}(x^3) = (x^3)^{1/3} = x.$$

> **Caution.** Do not mistake the $-1$ in $f^{-1}$ for an exponent. Thus
> $$f^{-1}(x) \quad \text{does } \textit{not} \text{ mean} \quad \frac{1}{f(x)}.$$
> The reciprocal $1/f(x)$ could, however, be written as $[f(x)]^{-1}$.

**This notation clash is the single most common error with inverses.** For $f(x) = x^3$: $f^{-1}(8) = 2$ (the cube root), while $[f(8)]^{-1} = 1/512$. The clash gets worse with trigonometric functions: $\sin^{-1} x$ means the inverse sine (arcsine), but $\sin^2 x$ means $(\sin x)^2$. Stewart uses $\sin^{-1}$ throughout; some books write $\arcsin$ precisely to dodge this ambiguity.

### Example 3 — Reading values of $f^{-1}$ from values of $f$

If $f(1) = 5$, $f(3) = 7$, and $f(8) = -10$, find $f^{-1}(7)$, $f^{-1}(5)$, and $f^{-1}(-10)$.

***Solution.*** From the definition of $f^{-1}$ we have

$$f^{-1}(7) = 3 \qquad \text{because} \qquad f(3) = 7$$
$$f^{-1}(5) = 1 \qquad \text{because} \qquad f(1) = 5$$
$$f^{-1}(-10) = 8 \qquad \text{because} \qquad f(8) = -10$$

The diagram in Figure 6 makes it clear how $f^{-1}$ reverses the effect of $f$ in this case. $\blacksquare$

> **Figure 6 — The inverse function reverses inputs and outputs.** Two arrow diagrams side by side, each with an orange set $A = \{1, 3, 8\}$ on the left and a blue set $B = \{5, 7, -10\}$ on the right.
> - **Left ($f$):** magenta arrows curve from $A$ to $B$: $1 \to 5$, $3 \to 7$, $8 \to -10$. A small arrow labeled $f$ underneath points right.
> - **Right ($f^{-1}$):** the same pairs, but the arrows curve from $B$ back to $A$: $5 \to 1$, $7 \to 3$, $-10 \to 8$. A small arrow labeled $f^{-1}$ underneath points left.

```plot
{
  "title": "Figure 6 — f (left) and f⁻¹ (right): same pairs, arrows reversed",
  "width": 560, "height": 280,
  "xRange": [0.5, 12.5], "yRange": [0.2, 4.4],
  "xStep": 20, "yStep": 20,
  "curves": [
    {"param": {"x": "2 + 0.7*cos(t)", "y": "2.4 + 1.5*sin(t)"}, "t": [0, 6.2832], "color": "#e3923a", "width": 1.6},
    {"param": {"x": "5 + 0.7*cos(t)", "y": "2.4 + 1.5*sin(t)"}, "t": [0, 6.2832], "color": "#3a9bd1", "width": 1.6},
    {"param": {"x": "8 + 0.7*cos(t)", "y": "2.4 + 1.5*sin(t)"}, "t": [0, 6.2832], "color": "#e3923a", "width": 1.6},
    {"param": {"x": "11 + 0.7*cos(t)", "y": "2.4 + 1.5*sin(t)"}, "t": [0, 6.2832], "color": "#3a9bd1", "width": 1.6}
  ],
  "points": [
    {"x": 2, "y": 3.3, "label": "1", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 2, "y": 2.4, "label": "3", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 2, "y": 1.5, "label": "8", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 5, "y": 3.3, "label": "5", "labelDx": 8, "labelDy": 4, "color": "#3a9bd1"},
    {"x": 5, "y": 2.4, "label": "7", "labelDx": 8, "labelDy": 4, "color": "#3a9bd1"},
    {"x": 5, "y": 1.5, "label": "−10", "labelDx": 8, "labelDy": 4, "color": "#3a9bd1"},
    {"x": 8, "y": 3.3, "label": "1", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 8, "y": 2.4, "label": "3", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 8, "y": 1.5, "label": "8", "labelDx": -14, "labelDy": 4, "color": "#e3923a"},
    {"x": 11, "y": 3.3, "label": "5", "labelDx": 8, "labelDy": 4, "color": "#3a9bd1"},
    {"x": 11, "y": 2.4, "label": "7", "labelDx": 8, "labelDy": 4, "color": "#3a9bd1"},
    {"x": 11, "y": 1.5, "label": "−10", "labelDx": 8, "labelDy": 4, "color": "#3a9bd1"}
  ],
  "arrows": [
    {"from": [2.1, 3.3], "to": [4.88, 3.3], "color": "#d6307a", "width": 1.3},
    {"from": [2.1, 2.4], "to": [4.88, 2.4], "color": "#d6307a", "width": 1.3},
    {"from": [2.1, 1.5], "to": [4.88, 1.5], "color": "#d6307a", "width": 1.3},
    {"from": [10.9, 3.3], "to": [8.12, 3.3], "color": "#d6307a", "width": 1.3},
    {"from": [10.9, 2.4], "to": [8.12, 2.4], "color": "#d6307a", "width": 1.3},
    {"from": [10.9, 1.5], "to": [8.12, 1.5], "color": "#d6307a", "width": 1.3},
    {"from": [3.0, 0.45], "to": [4.0, 0.45], "color": "#d6307a", "width": 1.3, "label": "f", "labelDx": -24, "labelDy": -6},
    {"from": [10.0, 0.45], "to": [9.0, 0.45], "color": "#d6307a", "width": 1.3, "label": "f⁻¹", "labelDx": 10, "labelDy": -6}
  ],
  "annotations": [
    {"x": 1.9, "y": 4.15, "text": "A"},
    {"x": 4.9, "y": 4.15, "text": "B"},
    {"x": 7.9, "y": 4.15, "text": "A"},
    {"x": 10.9, "y": 4.15, "text": "B"}
  ]
}
```

**Two things to notice.**
1. We never needed a formula for $f$. An inverse is a statement about pairs; Definition 2 converts every fact "$f(a) = b$" into the fact "$f^{-1}(b) = a$." This is exactly how inverse values are tabulated in practice (Table 2 above, normal-distribution quantile tables, yield tables).
2. The question "find $f^{-1}(7)$" really means "solve $f(x) = 7$ for $x$." Whenever you're asked to evaluate an inverse, rephrase it as an equation for the forward function. This trick reappears in Chapter 3 when you compute $(f^{-1})'(a)$: you first need the $x$ with $f(x) = a$.

---

## Renaming the variable: Equation 3 and the cancellation equations

The letter $x$ is traditionally used as the independent variable, so when we concentrate on $f^{-1}$ rather than on $f$, we usually reverse the roles of $x$ and $y$ in Definition 2 and write

> **Equation 3.**
> $$f^{-1}(x) = y \quad \Longleftrightarrow \quad f(y) = x$$

Now $x$ is the input of $f^{-1}$ (an element of $B$) and $y$ is its output (an element of $A$). Nothing mathematical changed; only the letters did. Equation 3 is the form Unit 2 uses to *define* the logarithm: $\log_a x = y \Leftrightarrow a^y = x$.

By substituting for $y$ in Definition 2 and substituting for $x$ in (3), we get the following **cancellation equations**:

> **Equation 4 (Cancellation equations).**
> $$f^{-1}(f(x)) = x \quad \text{for every } x \text{ in } A$$
> $$f(f^{-1}(x)) = x \quad \text{for every } x \text{ in } B$$
> Here $A$ is the domain of $f$ and $B$ is the range of $f$ (the domain of $f^{-1}$).

**Where they come from, concretely.**
- In Definition 2, put $y = f(x)$. The right-hand side "$f(x) = y$" is then true, so the left-hand side must be true too: $f^{-1}(f(x)) = x$.
- In Equation 3, let $y = f^{-1}(x)$. The left-hand side is then true, so the right-hand side is too: $f(y) = x$, i.e. $f(f^{-1}(x)) = x$.

The first cancellation equation says that if we start with $x$, apply $f$, and then apply $f^{-1}$, we arrive back at $x$, where we started (see the machine diagram in Figure 7). Thus $f^{-1}$ undoes what $f$ does. The second equation says that $f$ undoes what $f^{-1}$ does.

> **Figure 7 — Machine diagram for the first cancellation equation.** A horizontal chain read left to right: the input $x$, an arrow into a blue box labeled $f$, an arrow out carrying $f(x)$ into an orange box labeled $f^{-1}$, and an arrow out of that box carrying $x$ again. The input that went in is the output that comes out.

```plot
{
  "title": "Figure 7 — x → [ f ] → f(x) → [ f⁻¹ ] → x",
  "width": 540, "height": 150,
  "xRange": [0, 13], "yRange": [0, 2],
  "xStep": 20, "yStep": 20,
  "padL": 10, "padR": 10, "padB": 10,
  "fills": [
    {"polygon": [[2.6, 0.5], [4.8, 0.5], [4.8, 1.5], [2.6, 1.5]], "color": "#3a9bd1", "opacity": 0.35},
    {"polygon": [[7.8, 0.5], [10.0, 0.5], [10.0, 1.5], [7.8, 1.5]], "color": "#e3923a", "opacity": 0.35}
  ],
  "arrows": [
    {"from": [0.9, 1], "to": [2.55, 1], "color": "#1f2430", "width": 1.3},
    {"from": [4.85, 1], "to": [6.2, 1], "color": "#1f2430", "width": 1.3},
    {"from": [7.0, 1], "to": [7.75, 1], "color": "#1f2430", "width": 1.3},
    {"from": [10.05, 1], "to": [11.7, 1], "color": "#1f2430", "width": 1.3}
  ],
  "annotations": [
    {"x": 0.3, "y": 1.05, "text": "x"},
    {"x": 3.55, "y": 1.05, "text": "f"},
    {"x": 6.25, "y": 1.05, "text": "f(x)"},
    {"x": 8.65, "y": 1.05, "text": "f⁻¹"},
    {"x": 11.9, "y": 1.05, "text": "x"}
  ]
}
```

For example, if $f(x) = x^3$, then $f^{-1}(x) = x^{1/3}$ and so the cancellation equations become

$$f^{-1}(f(x)) = (x^3)^{1/3} = x$$
$$f(f^{-1}(x)) = (x^{1/3})^3 = x$$

These equations simply say that the cube function and the cube root function cancel each other when applied in succession.

**The domain qualifiers are not decoration.** Take $f(x) = x^2$ restricted to $A = [0, \infty)$, so $f^{-1}(x) = \sqrt{x}$. Then $\sqrt{x^2} = x$ only for $x \geq 0$; for $x = -3$, $\sqrt{(-3)^2} = 3 \neq -3$, because $-3$ was never in $A$. The same issue bites with inverse trig functions (Unit 3): $\sin^{-1}(\sin \pi) = \sin^{-1}(0) = 0$, not $\pi$, since $\pi$ lies outside $[-\pi/2, \pi/2]$.

**The cancellation equations as a test.** They characterize inverses: if $g(f(x)) = x$ for every $x$ in $A$ and $f(g(x)) = x$ for every $x$ in $B$, then $g = f^{-1}$. So after computing an inverse, verify it by composing both ways (as in the check after Example 4 below).

**Why this matters downstream.** Cancellation is what makes logarithms solve exponential equations: from $e^{kt} = 2$, apply $\ln$ to both sides and cancel, $kt = \ln 2$, which gives the doubling time $t = (\ln 2)/k$ used in compound interest and population growth. Every "solve for the exponent" or "solve for the rate" problem in finance (continuously compounded yields, half-lives, implied rates) is an application of Equation 4.

---

## How to compute inverse functions

Now let's see how to compute inverse functions. If we have a function $y = f(x)$ and are able to solve this equation for $x$ in terms of $y$, then according to Definition 2 we must have $x = f^{-1}(y)$. If we want to call the independent variable $x$, we then interchange $x$ and $y$ and arrive at the equation $y = f^{-1}(x)$.

> **Box 5 — How to find the inverse function of a one-to-one function $f$.**
> - **Step 1.** Write $y = f(x)$.
> - **Step 2.** Solve this equation for $x$ in terms of $y$ (if possible).
> - **Step 3.** To express $f^{-1}$ as a function of $x$, interchange $x$ and $y$. The resulting equation is $y = f^{-1}(x)$.

**Comments on the recipe.**
- **Step 2 is where the work is, and "if possible" is real.** For $f(x) = x^5 + x$, the function is one-to-one (strictly increasing), so $f^{-1}$ exists, but no algebraic formula for it exists. The inverse is still a perfectly good function; we just can't write it in closed form. In Chapter 3 you'll still be able to compute its derivative at a point. In practice such inverses are computed numerically (Newton's method, Section 4.8), exactly as implied volatility is backed out of an option price.
- **Step 2 also reveals whether $f$ was one-to-one.** If solving for $x$ produces two answers (a $\pm$), then $f$ was not one-to-one on the stated domain, and you must use the domain to pick a sign (see Example 5).
- **Step 3 is purely cosmetic.** Interchanging $x$ and $y$ changes no information; it only lets you write the inverse with $x$ as input so it can be graphed on the same axes as $f$.

### Example 4 — Find the inverse function of $f(x) = x^3 + 2$

***Solution.*** According to (5) we first write

$$y = x^3 + 2$$

Then we solve this equation for $x$. Subtract $2$ from both sides:

$$x^3 = y - 2$$

Take the cube root of both sides (legitimate for every real number, positive or negative, since cubing is one-to-one):

$$x = \sqrt[3]{y - 2}$$

Finally, we interchange $x$ and $y$:

$$y = \sqrt[3]{x - 2}$$

Therefore the inverse function is $f^{-1}(x) = \sqrt[3]{x - 2}$. $\blacksquare$

*Margin note:* In Example 4, notice how $f^{-1}$ reverses the effect of $f$. The function $f$ is the rule "Cube, then add 2"; $f^{-1}$ is the rule "Subtract 2, then take the cube root."

**Check with the cancellation equations.**

$$f^{-1}(f(x)) = \sqrt[3]{(x^3 + 2) - 2} = \sqrt[3]{x^3} = x, \qquad f(f^{-1}(x)) = \left(\sqrt[3]{x - 2}\right)^3 + 2 = (x - 2) + 2 = x.$$

**The "socks and shoes" principle.** The margin note is a general rule: to undo a composition, undo the steps **in reverse order**. If $f = h \circ g$ (do $g$ first, then $h$), then $f^{-1} = g^{-1} \circ h^{-1}$. Here $g(x) = x^3$ and $h(x) = x + 2$, so $f^{-1} = g^{-1} \circ h^{-1}$: first subtract 2, then take the cube root. You put on socks, then shoes; you take off shoes, then socks. The same reverse-order rule holds for inverse matrices, $(AB)^{-1} = B^{-1}A^{-1}$, in linear algebra.

---

## The graph of $f^{-1}$

The principle of interchanging $x$ and $y$ to find the inverse function also gives us the method for obtaining the graph of $f^{-1}$ from the graph of $f$. Since $f(a) = b$ if and only if $f^{-1}(b) = a$, the point $(a, b)$ is on the graph of $f$ if and only if the point $(b, a)$ is on the graph of $f^{-1}$. But we get the point $(b, a)$ from $(a, b)$ by reflecting about the line $y = x$. (See Figure 8.)

> **Figure 8 — $(a, b)$ and $(b, a)$ are mirror images in the line $y = x$.** The orange line $y = x$ through the origin. A point $(a, b)$ below the line (to the right) and a point $(b, a)$ above it (to the left), each joined to the origin by a dashed segment. A dashed blue segment joins $(b, a)$ to $(a, b)$; it crosses $y = x$ at a right angle (a small square marks the right angle), and tick marks show that the two halves of this segment are equal in length. Short dashed tick segments with small right-angle corners near each point hint at the coordinates.

```plot
{
  "title": "Figure 8 — reflecting (a, b) about y = x gives (b, a)",
  "width": 420, "height": 380,
  "xRange": [-1.5, 5], "yRange": [-1.5, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x", "domain": [-1.5, 5], "color": "#e3923a", "width": 2, "label": "y = x"},
    {"data": [[0, 0], [4, 2]], "mode": "line", "color": "#555", "width": 1.2, "dash": "5 4"},
    {"data": [[0, 0], [2, 4]], "mode": "line", "color": "#555", "width": 1.2, "dash": "5 4"},
    {"data": [[4, 2], [2, 4]], "mode": "line", "color": "#3a9bd1", "width": 1.4, "dash": "5 4"},
    {"data": [[2.8, 2.8], [2.65, 2.95], [2.8, 3.1], [2.95, 2.95]], "mode": "line", "color": "#3a9bd1", "width": 1}
  ],
  "points": [
    {"x": 4, "y": 2, "label": "(a, b)", "labelDx": 8, "labelDy": 4},
    {"x": 2, "y": 4, "label": "(b, a)", "labelDx": -8, "labelDy": -8},
    {"x": 3, "y": 3, "style": "open", "color": "#3a9bd1"}
  ],
  "caption": "Example with a = 4, b = 2: the segment from (4, 2) to (2, 4) is perpendicular to y = x and is bisected by it at (3, 3)."
}
```

**Why reflection about $y = x$ swaps coordinates.** The midpoint of $(a, b)$ and $(b, a)$ is $\left(\frac{a+b}{2}, \frac{a+b}{2}\right)$, which lies on $y = x$. The segment joining them has slope $\frac{a - b}{b - a} = -1$, which is perpendicular to the line $y = x$ (slope $1$, and $1 \cdot (-1) = -1$). A segment perpendicular to a line and bisected by it is exactly what "mirror image in that line" means.

Therefore, as illustrated by Figure 9:

> **The graph of $f^{-1}$ is obtained by reflecting the graph of $f$ about the line $y = x$.**

> **Figure 9 — A graph and its reflection.** The orange line $y = x$. A blue increasing curve labeled $f$ in the lower right (mostly in the fourth quadrant, rising steeply, flattening, then rising again into the first quadrant), and a magenta curve labeled $f^{-1}$ in the upper left (mostly in the second quadrant), its mirror image across $y = x$.

```plot
{
  "title": "Figure 9 — f and f⁻¹ are mirror images in y = x",
  "width": 420, "height": 400,
  "xRange": [-2.5, 3.2], "yRange": [-2.5, 3.2],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x", "color": "#e3923a", "width": 2, "label": "y = x"},
    {"fn": "0.5*(x - 1.6)^3 - 0.4", "domain": [0.2, 2.9], "color": "#3a9bd1", "width": 2.2, "label": "f"},
    {"param": {"x": "0.5*(t - 1.6)^3 - 0.4", "y": "t"}, "t": [0.2, 2.9], "color": "#d6307a", "width": 2.2, "label": "f⁻¹"}
  ],
  "caption": "Each point (a, b) of the blue curve has its partner (b, a) on the magenta curve."
}
```

**Practical consequences of the reflection picture.**
- **Increasing stays increasing.** Reflection about $y = x$ preserves "increasing" and "decreasing" (if $f$ is increasing, so is $f^{-1}$). Visually: the reflection of an uphill curve is an uphill curve.
- **Intercepts swap.** A $y$-intercept $(0, c)$ of $f$ becomes an $x$-intercept $(c, 0)$ of $f^{-1}$. In Unit 2, the $y$-intercept $(0, 1)$ of $a^x$ becomes the $x$-intercept $(1, 0)$ of $\log_a x$.
- **Asymptotes swap.** A horizontal asymptote of $f$ becomes a vertical asymptote of $f^{-1}$: the horizontal asymptote $y = 0$ of $e^x$ becomes the vertical asymptote $x = 0$ of $\ln x$.
- **Slopes become reciprocals.** A tangent line of slope $m$ at $(a, b)$ reflects to a line of slope $1/m$ at $(b, a)$ (swapping rise and run). This is the geometric content of the Chapter 3 formula $(f^{-1})'(b) = \dfrac{1}{f'(a)}$, where $b = f(a)$. It also explains why steep parts of $f$ become flat parts of $f^{-1}$, and why a horizontal tangent of $f$ becomes a vertical tangent of $f^{-1}$.
- **Where they meet.** If $f$ is increasing, any intersection of the graphs of $f$ and $f^{-1}$ lies on $y = x$. (A decreasing $f$ can meet its inverse off the line.)

### Example 5 — Graph $f(x) = \sqrt{-1 - x}$ and its inverse on the same axes

Sketch the graphs of $f(x) = \sqrt{-1 - x}$ and its inverse function using the same coordinate axes.

***Solution.*** First we sketch the curve $y = \sqrt{-1 - x}$ (the top half of the parabola $y^2 = -1 - x$, or $x = -y^2 - 1$) and then we reflect about the line $y = x$ to get the graph of $f^{-1}$. (See Figure 10.)

*Unpacking that first step.* The domain requires $-1 - x \geq 0$, i.e. $x \leq -1$, and the range is $[0, \infty)$ (a square root is never negative). Squaring $y = \sqrt{-1 - x}$ gives $y^2 = -1 - x$, i.e. $x = -y^2 - 1$: a parabola opening to the **left** with vertex $(-1, 0)$. The square root keeps only the half with $y \geq 0$.

As a check on our graph, notice that the expression for $f^{-1}$ is

$$f^{-1}(x) = -x^2 - 1, \qquad x \geq 0.$$

*Deriving it with Box 5.* Step 1: $y = \sqrt{-1 - x}$, with $y \geq 0$. Step 2: square both sides, $y^2 = -1 - x$, so $x = -y^2 - 1$. Step 3: interchange, $y = -x^2 - 1$. The restriction $x \geq 0$ is **essential**: the inputs of $f^{-1}$ are the outputs of $f$, which are $\geq 0$ (domain of $f^{-1}$ = range of $f$). Without the restriction, $y = -x^2 - 1$ is a whole downward parabola, which fails the HLT and is not the inverse of anything.

So the graph of $f^{-1}$ is the right half of the parabola $y = -x^2 - 1$, and this seems reasonable from Figure 10. $\blacksquare$

> **Figure 10 — $f(x) = \sqrt{-1-x}$ and $f^{-1}(x) = -x^2 - 1$, $x \geq 0$.** The orange line $y = x$. In the second quadrant, the blue curve $y = f(x)$ comes in from the upper left and descends, flattening less and less, to end at the point $(-1, 0)$ on the negative $x$-axis. In the fourth quadrant, the magenta curve $y = f^{-1}(x)$ starts at $(0, -1)$ on the negative $y$-axis and curves downward to the right. The two curves are mirror images across $y = x$, and the endpoints $(-1, 0)$ and $(0, -1)$ are swaps of each other.

```plot
{
  "title": "Figure 10 — y = √(−1 − x) and its inverse y = −x² − 1, x ≥ 0",
  "width": 440, "height": 420,
  "xRange": [-4, 3], "yRange": [-4, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x", "color": "#e3923a", "width": 2, "label": "y = x"},
    {"fn": "sqrt(-1 - x)", "domain": [-4, -1], "color": "#3a9bd1", "width": 2.2, "label": "y = f(x)"},
    {"fn": "-x*x - 1", "domain": [0, 1.732], "color": "#d6307a", "width": 2.2, "label": "y = f⁻¹(x)"}
  ],
  "points": [
    {"x": -1, "y": 0, "label": "(−1, 0)", "labelDx": -10, "labelDy": 16},
    {"x": 0, "y": -1, "label": "(0, −1)", "labelDx": 8, "labelDy": 4}
  ],
  "caption": "Domain of f = (−∞, −1] = range of f⁻¹; range of f = [0, ∞) = domain of f⁻¹."
}
```

**What Example 5 teaches beyond the picture.**
1. **Graphing $f^{-1}$ never requires a formula for $f^{-1}$.** Reflect, and you're done. That is how Unit 2 will produce the graph of $\log_a x$ before saying anything algebraic about it, and how Unit 3 graphs $\sin^{-1}$ and $\tan^{-1}$.
2. **Squaring can introduce extra points; the domain restriction removes them.** The algebra produced $y = -x^2 - 1$ for all $x$, but only the $x \geq 0$ half is genuinely $f^{-1}$. Whenever Step 2 involves squaring both sides, carry the sign information ($y \geq 0$ here) forward explicitly.
3. **The swap of the endpoints** $(-1, 0) \leftrightarrow (0, -1)$ is a quick sanity check you can run on any inverse graph.

---

## Summary of the unit

| Idea | Statement | Use |
|---|---|---|
| One-to-one (Def. 1) | $f(x_1) \neq f(x_2)$ whenever $x_1 \neq x_2$ | Prove via $f(x_1) = f(x_2) \Rightarrow x_1 = x_2$; disprove with one counterexample |
| Horizontal Line Test | One-to-one $\Leftrightarrow$ no horizontal line meets the graph twice | Visual check; strictly monotone $\Rightarrow$ passes |
| Inverse (Def. 2 / Eq. 3) | $f^{-1}(y) = x \Leftrightarrow f(x) = y$ | Evaluate $f^{-1}(c)$ by solving $f(x) = c$ |
| Domain/range swap | domain $f^{-1}$ = range $f$, range $f^{-1}$ = domain $f$ | Get the domain of an inverse for free |
| Cancellation (Eq. 4) | $f^{-1}(f(x)) = x$ on $A$; $f(f^{-1}(x)) = x$ on $B$ | Verify an inverse; solve equations by "applying $f^{-1}$ to both sides" |
| Recipe (Box 5) | $y = f(x)$, solve for $x$, swap $x$ and $y$ | Compute formulas for inverses |
| Graph | Reflect the graph of $f$ about $y = x$ | Graph inverses without formulas |

**Looking ahead.** Unit 2 applies all of this to $f(x) = a^x$ to define $\log_a x$; Unit 3 applies it, after restricting domains, to the trigonometric functions. In Chapter 3 the reflection picture underlies the derivatives of inverse functions: $\sin^{-1} x$ is differentiated in Section 3.5 and $\ln x$ in Section 3.6, both by differentiating the defining relation $f(y) = x$ implicitly. And in probability, the same ideas give inverse-transform sampling: if $F$ is a continuous, strictly increasing CDF and $U$ is uniform on $(0, 1)$, then $F^{-1}(U)$ has distribution $F$ — the inverse function turns uniform random numbers into draws from any distribution you like.

---

*End of Unit 1 of Section 1.6. Unit 2 covers LOGARITHMIC FUNCTIONS, starting at the bottom of page 63.*
