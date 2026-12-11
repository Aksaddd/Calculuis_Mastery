# Section 5.3 — The Fundamental Theorem of Calculus (Part 1)

*Covers pp. 379–383 of the book (PDF pp. 407–411). This unit builds the "area so far" function, uses it to discover and prove Part 1 of the Fundamental Theorem (FTC1), and practises differentiating integrals with a variable upper limit. Examples 1–4, Figures 1–8.*

*(The Discovery Project "Area Functions" at the top of p. 379 closes Section 5.2 and is not part of this section.)*

---

## Two branches, one bridge

Up to now calculus has had two halves that look unrelated. Differential calculus grew out of the **tangent problem** (Chapter 2–4): how steep is a curve at a point? Integral calculus grew out of the **area problem** (Sections 5.1–5.2): how much area lies under a curve? The Fundamental Theorem says these are the same subject seen from opposite ends: **differentiation and integration undo each other.**

The history is worth knowing because it tells you what was hard. Isaac Barrow (1630–1677), Newton's teacher at Cambridge, saw that the two problems are inverse to each other. Newton and Leibniz then turned that observation into a *method*: instead of evaluating an integral as a limit of Riemann sums (the painful computations of Sections 5.1 and 5.2), you find an antiderivative and plug in two numbers. Almost everything in Chapters 6–8 rests on this one shortcut.

## Functions defined by an integral

The first part of the theorem is about functions of the form

$$g(x) = \int_a^x f(t)\,dt \qquad (1)$$

Here:

- $f$ is a continuous function on $[a, b]$ (the **integrand**);
- $a$ is a fixed lower limit;
- $x$ is the **variable upper limit**, ranging over $[a, b]$;
- $t$ is the **dummy variable of integration** — it is used up inside the integral and does not appear in the answer;
- $g(x)$ is the number you get by integrating $f$ from $a$ to $x$.

The key mental shift: for a *fixed* $x$, $\int_a^x f(t)\,dt$ is just a number. Let $x$ move and that number moves too, so it defines a function of $x$. Notice that $g$ depends on $x$ only (never on $t$): $x$ is where you stop integrating.

When $f \ge 0$, $g(x)$ is the area under the graph of $f$ between $a$ and $x$. Think of $g$ as an **"area so far" function**: you sweep a vertical line rightward from $a$ and $g(x)$ records how much area has been swept up by the time the line reaches $x$.

> **Figure 1 — The area-so-far function.** A positive curve $y = f(t)$ over $[a, b]$ on the $t$-axis. The region under the curve from $t = a$ to a movable point $t = x$ is shaded and labelled "area $= g(x)$"; the rest of the curve, out to $t = b$, is unshaded.

```plot
{ "title": "Figure 1 — g(x) = area under f from a to x", "width": 460, "height": 280,
  "xRange": [0, 6], "yRange": [0, 3], "xStep": 1, "yStep": 1, "xLabel": "t", "yLabel": "y",
  "fills": [{"fn": "1.2 + 0.9*sin(1.1*x - 0.6)", "domain": [1, 4]}],
  "curves": [{"fn": "1.2 + 0.9*sin(1.1*x - 0.6)", "domain": [1, 5.5], "label": "y = f(t)"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"},
            {"type": "vertical", "x": 4, "color": "#888", "dash": "4 4"},
            {"type": "vertical", "x": 5.5, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 2.5, "y": 0.8, "text": "area = g(x)"}, {"x": 1, "y": 0.15, "text": "a"},
                  {"x": 4, "y": 0.15, "text": "x"}, {"x": 5.5, "y": 0.15, "text": "b"}] }
```

Probabilists will recognise this immediately: if $f$ is a probability density, then $g(x) = \int_{-\infty}^x f(t)\,dt$ is the **cumulative distribution function**. Finance has the same shape: if $f(t)$ is a rate of cash flow, $\int_0^x f(t)\,dt$ is the cash accumulated by time $x$. Integrals with a variable upper limit are "running totals".

### Example 1 — Reading an area function off a graph

The graph of $f$ is given in Figure 2, and $g(x) = \int_0^x f(t)\,dt$. Find $g(0), g(1), g(2), g(3), g(4), g(5)$, and sketch a rough graph of $g$.

> **Figure 2 — The integrand of Example 1.** On $[0, 1]$ the graph of $f$ is the straight line from $(0, 0)$ up to $(1, 2)$; on $[1, 2]$ it is flat at height 2; on $[2, 3]$ it bends down to the $t$-axis, reaching 0 at $t = 3$; on $[3, 5]$ it dips below the axis in a symmetric trough of depth about 2 at $t = 4$, returning to 0 at $t = 5$. (The curved pieces are drawn here as parabolas, which reproduce Stewart's estimated areas 1.3 and −1.3.)

```plot
{ "title": "Figure 2 — y = f(t)", "width": 460, "height": 300, "xRange": [-0.3, 5.5], "yRange": [-2.3, 2.6],
  "xStep": 1, "yStep": 1, "xLabel": "t", "yLabel": "y",
  "curves": [{"piecewise": [
     {"fn": "2*x", "domain": [0, 1]},
     {"fn": "2", "domain": [1, 2]},
     {"fn": "2*(1 - (x-2)*(x-2))", "domain": [2, 3]},
     {"fn": "-2*(1 - (x-4)*(x-4))", "domain": [3, 5]}], "label": "y = f(t)"}] }
```

*Solution.* Work left to right, adding the signed area of each new piece to the running total.

- **$g(0)$.** The interval $[0, 0]$ has no width, so $g(0) = \int_0^0 f(t)\,dt = 0$.
- **$g(1)$.** From 0 to 1 the region is a triangle with base 1 and height 2 (Figure 3, first panel):
$$g(1) = \int_0^1 f(t)\,dt = \tfrac12(1\cdot 2) = 1$$
- **$g(2)$.** Keep what you had and add the rectangle on $[1, 2]$, of width 1 and height 2. This splitting is Property 5 of Section 5.2:
$$g(2) = \int_0^1 f(t)\,dt + \int_1^2 f(t)\,dt = 1 + (1\cdot 2) = 3$$
- **$g(3)$.** The piece on $[2, 3]$ is curved, so you estimate its area by eye (count grid squares): about 1.3. Then
$$g(3) = g(2) + \int_2^3 f(t)\,dt \approx 3 + 1.3 = 4.3$$
- **$g(4)$.** Once $t > 3$, $f(t) < 0$, so each new piece *subtracts* area. The trough on $[3, 4]$ has area about 1.3 below the axis:
$$g(4) = g(3) + \int_3^4 f(t)\,dt \approx 4.3 + (-1.3) = 3.0$$
- **$g(5)$.** By the symmetry of the trough, the piece on $[4, 5]$ contributes about $-1.3$ again:
$$g(5) = g(4) + \int_4^5 f(t)\,dt \approx 3 + (-1.3) = 1.7$$

> **Figure 3 — Building up g one piece at a time.** Five copies of the graph of $f$. In each, the region between $f$ and the $t$-axis from 0 to $x$ is shaded, for $x = 1, 2, 3, 4, 5$: a triangle ($g(1) = 1$); triangle plus square ($g(2) = 3$); plus the curved cap ($g(3) \approx 4.3$); then the part of the trough below the axis, shaded in a second colour with a minus sign, which is subtracted ($g(4) \approx 3$, $g(5) \approx 1.7$).

```plot
{ "title": "Figure 3(a) — g(1) = 1", "width": 220, "height": 170, "xRange": [-0.2, 5.2], "yRange": [-2.2, 2.4],
  "xStep": 1, "yStep": 1, "xLabel": "t",
  "fills": [{"fn": "2*x", "domain": [0, 1]}],
  "curves": [{"piecewise": [{"fn": "2*x", "domain": [0, 1]}, {"fn": "2", "domain": [1, 2]},
     {"fn": "2*(1 - (x-2)*(x-2))", "domain": [2, 3]}, {"fn": "-2*(1 - (x-4)*(x-4))", "domain": [3, 5]}]}] }
```

```plot
{ "title": "Figure 3(b) — g(2) = 3", "width": 220, "height": 170, "xRange": [-0.2, 5.2], "yRange": [-2.2, 2.4],
  "xStep": 1, "yStep": 1, "xLabel": "t",
  "fills": [{"fn": "2*x", "domain": [0, 1]}, {"fn": "2", "domain": [1, 2]}],
  "curves": [{"piecewise": [{"fn": "2*x", "domain": [0, 1]}, {"fn": "2", "domain": [1, 2]},
     {"fn": "2*(1 - (x-2)*(x-2))", "domain": [2, 3]}, {"fn": "-2*(1 - (x-4)*(x-4))", "domain": [3, 5]}]}] }
```

```plot
{ "title": "Figure 3(c) — g(3) ≈ 4.3", "width": 220, "height": 170, "xRange": [-0.2, 5.2], "yRange": [-2.2, 2.4],
  "xStep": 1, "yStep": 1, "xLabel": "t",
  "fills": [{"fn": "2*x", "domain": [0, 1]}, {"fn": "2", "domain": [1, 2]}, {"fn": "2*(1 - (x-2)*(x-2))", "domain": [2, 3]}],
  "curves": [{"piecewise": [{"fn": "2*x", "domain": [0, 1]}, {"fn": "2", "domain": [1, 2]},
     {"fn": "2*(1 - (x-2)*(x-2))", "domain": [2, 3]}, {"fn": "-2*(1 - (x-4)*(x-4))", "domain": [3, 5]}]}] }
```

```plot
{ "title": "Figure 3(d) — g(4) ≈ 3", "width": 220, "height": 170, "xRange": [-0.2, 5.2], "yRange": [-2.2, 2.4],
  "xStep": 1, "yStep": 1, "xLabel": "t",
  "fills": [{"fn": "2*x", "domain": [0, 1]}, {"fn": "2", "domain": [1, 2]}, {"fn": "2*(1 - (x-2)*(x-2))", "domain": [2, 3]},
            {"fn": "-2*(1 - (x-4)*(x-4))", "domain": [3, 4], "color": "#2a9fd6", "opacity": 0.35}],
  "curves": [{"piecewise": [{"fn": "2*x", "domain": [0, 1]}, {"fn": "2", "domain": [1, 2]},
     {"fn": "2*(1 - (x-2)*(x-2))", "domain": [2, 3]}, {"fn": "-2*(1 - (x-4)*(x-4))", "domain": [3, 5]}]}],
  "annotations": [{"x": 3.6, "y": -0.8, "text": "−"}] }
```

```plot
{ "title": "Figure 3(e) — g(5) ≈ 1.7", "width": 220, "height": 170, "xRange": [-0.2, 5.2], "yRange": [-2.2, 2.4],
  "xStep": 1, "yStep": 1, "xLabel": "t",
  "fills": [{"fn": "2*x", "domain": [0, 1]}, {"fn": "2", "domain": [1, 2]}, {"fn": "2*(1 - (x-2)*(x-2))", "domain": [2, 3]},
            {"fn": "-2*(1 - (x-4)*(x-4))", "domain": [3, 5], "color": "#2a9fd6", "opacity": 0.35}],
  "curves": [{"piecewise": [{"fn": "2*x", "domain": [0, 1]}, {"fn": "2", "domain": [1, 2]},
     {"fn": "2*(1 - (x-2)*(x-2))", "domain": [2, 3]}, {"fn": "-2*(1 - (x-4)*(x-4))", "domain": [3, 5]}]}],
  "annotations": [{"x": 4, "y": -0.8, "text": "−"}] }
```

Plotting these six values and joining them smoothly gives Figure 4. The shape is explained entirely by the *sign* of $f$: while $f(t) > 0$ (that is, $t < 3$) every step adds area, so $g$ climbs; at $x = 3$, where $f$ changes sign from positive to negative, $g$ peaks; for $x > 3$, $f < 0$ and $g$ falls.

> **Figure 4 — The area function g(x) = ∫₀ˣ f(t) dt.** A smooth curve on $[0, 5]$ starting at the origin, rising through $(1, 1)$ and $(2, 3)$ to a maximum of about 4.3 at $x = 3$, then falling through $(4, 3)$ to about 1.7 at $x = 5$. (Drawn by integrating the model of $f$ in Figure 2 exactly.)

```plot
{ "title": "Figure 4 — g(x) = ∫₀ˣ f(t) dt", "width": 460, "height": 300, "xRange": [-0.2, 5.5], "yRange": [0, 4.8],
  "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "curves": [{"piecewise": [
     {"fn": "x*x", "domain": [0, 1]},
     {"fn": "1 + 2*(x-1)", "domain": [1, 2]},
     {"fn": "3 + 2*((x-2) - (x-2)*(x-2)*(x-2)/3)", "domain": [2, 3]},
     {"fn": "13/3 - 2*((x-4) - (x-4)*(x-4)*(x-4)/3 + 2/3)", "domain": [3, 5]}], "label": "g"}],
  "points": [{"x": 1, "y": 1}, {"x": 2, "y": 3}, {"x": 3, "y": 4.333, "label": "max at x = 3"}, {"x": 4, "y": 3}, {"x": 5, "y": 1.667}] }
```

**What to take from Example 1.** You never needed a formula for $f$; you needed *areas* and *signs*. That skill is what Exercises 2–4 and 63–64 test.

## Guessing the theorem

Try the simplest possible integrand: $f(t) = t$ with $a = 0$. By Exercise 27 of Section 5.2 (the triangle area),

$$g(x) = \int_0^x t\,dt = \frac{x^2}{2}$$

and so $g'(x) = x = f(x)$. In words, **$g$ is an antiderivative of $f$.** The same thing seems to happen in Example 1: if you sketch the slopes of the curve in Figure 4 (steep near $x = 1$–$2$, zero at $x = 3$, negative afterwards) you get a curve that looks like Figure 2. So we conjecture $g' = f$ in general.

Here is why it should be true. Take $f$ continuous with $f(x) \ge 0$, so that $g(x)$ is the area under $f$ from $a$ to $x$. To find $g'(x)$ from the definition of the derivative, look at the numerator $g(x + h) - g(x)$ for a small $h > 0$. It is the area up to $x + h$ minus the area up to $x$, i.e. the area of the thin strip under $f$ between $x$ and $x + h$ (Figure 5). When $h$ is small, that strip is almost a rectangle of height $f(x)$ and width $h$:

$$g(x + h) - g(x) \approx h\,f(x) \qquad\text{so}\qquad \frac{g(x+h) - g(x)}{h} \approx f(x)$$

Letting $h \to 0$ should make the approximation exact:

$$g'(x) = \lim_{h \to 0} \frac{g(x + h) - g(x)}{h} = f(x)$$

> **Figure 5 — The thin strip.** A positive curve $y = f(t)$ over $[a, b]$. The thin vertical strip under the curve between $t = x$ and $t = x + h$ is shaded (gold); its height is about $f(x)$ and its width is $h$. The strip is the difference $g(x + h) - g(x)$ of two area-so-far values.

```plot
{ "title": "Figure 5 — g(x+h) − g(x) ≈ h·f(x)", "width": 460, "height": 280,
  "xRange": [0, 6], "yRange": [0, 3], "xStep": 1, "yStep": 1, "xLabel": "t", "yLabel": "y",
  "fills": [{"fn": "1.3 + 0.9*sin(1.1*x - 0.6)", "domain": [3, 3.4], "color": "#e0a526", "opacity": 0.6}],
  "curves": [{"fn": "1.3 + 0.9*sin(1.1*x - 0.6)", "domain": [0.8, 5.5], "label": "y = f(t)"}],
  "lines": [{"type": "vertical", "x": 0.8, "color": "#000"}, {"type": "vertical", "x": 5.5, "color": "#000"}],
  "annotations": [{"x": 0.8, "y": 0.15, "text": "a"}, {"x": 5.5, "y": 0.15, "text": "b"},
                  {"x": 2.9, "y": 0.15, "text": "x"}, {"x": 3.7, "y": 0.15, "text": "x+h"}, {"x": 3.2, "y": 2.4, "text": "h"}] }
```

The proof below shows that the conclusion survives even when $f$ takes negative values; positivity was only needed for the picture.

## The Fundamental Theorem, Part 1

> **The Fundamental Theorem of Calculus, Part 1 (FTC1).** If $f$ is continuous on $[a, b]$, then the function $g$ defined by
> $$g(x) = \int_a^x f(t)\,dt \qquad a \le x \le b$$
> is continuous on $[a, b]$ and differentiable on $(a, b)$, and $g'(x) = f(x)$.

> **Note.** In words: the derivative of an integral with respect to its upper limit is the integrand evaluated at that upper limit. Here $f$ is the integrand, $a$ the fixed lower limit, $x$ the variable upper limit, $t$ the dummy variable and $g$ the area-so-far function.

Two hidden payoffs. First, **every continuous function has an antiderivative** — namely $\int_a^x f(t)\,dt$ — even when you cannot write that antiderivative with elementary functions (Example 3). Second, an integral with variable upper limit is automatically *smoother* than its integrand: $f$ only needs to be continuous, but $g$ is differentiable.

### Proof

Let $x$ and $x + h$ both lie in $(a, b)$, with $h \ne 0$. By the definition of $g$ and Property 5 of integrals (splitting an interval at an interior point),

$$g(x+h) - g(x) = \int_a^{x+h} f(t)\,dt - \int_a^x f(t)\,dt = \left(\int_a^x f(t)\,dt + \int_x^{x+h} f(t)\,dt\right) - \int_a^x f(t)\,dt = \int_x^{x+h} f(t)\,dt$$

Dividing by $h$:

$$\frac{g(x+h) - g(x)}{h} = \frac{1}{h}\int_x^{x+h} f(t)\,dt \qquad (2)$$

The right side is the **average value** of $f$ on $[x, x + h]$ (Section 6.5 will make this official). The plan is to trap it between two values of $f$ that both tend to $f(x)$.

Assume first $h > 0$. Because $f$ is continuous on the closed interval $[x, x + h]$, the **Extreme Value Theorem** (Section 4.1) gives numbers $u$ and $v$ in $[x, x + h]$ with $f(u) = m$ and $f(v) = M$, where $m$ is the absolute minimum and $M$ the absolute maximum of $f$ on that interval (Figure 6).

> **Figure 6 — Trapping the strip.** A curve $y = f(x)$ over a short interval $[x, x + h]$ on the horizontal axis. Inside the interval, the lowest point of the curve occurs at $t = u$ (height $m$) and the highest at $t = v$, here at the right endpoint $v = x + h$ (height $M$). Horizontal dashed lines at heights $m$ and $M$ show the short rectangle (area $mh$) and the tall rectangle (area $Mh$) between which the strip's area must lie.

```plot
{ "title": "Figure 6 — m h ≤ ∫ f ≤ M h on [x, x+h]", "width": 460, "height": 280,
  "xRange": [0, 5], "yRange": [0, 3], "xStep": 1, "yStep": 1, "xLabel": "t", "yLabel": "y",
  "fills": [{"fn": "1.2 + 0.25*(x-2.6)*(x-2.6) + 0.3*(x-2.6)", "domain": [2, 3.6]}],
  "curves": [{"fn": "1.2 + 0.25*(x-2.6)*(x-2.6) + 0.3*(x-2.6)", "domain": [0.3, 4.6], "label": "y = f(t)"}],
  "lines": [{"type": "horizontal", "y": 1.11, "color": "#888", "dash": "4 4"},
            {"type": "horizontal", "y": 1.75, "color": "#888", "dash": "4 4"},
            {"type": "vertical", "x": 2, "color": "#888", "dash": "2 3"},
            {"type": "vertical", "x": 3.6, "color": "#888", "dash": "2 3"}],
  "points": [{"x": 2, "y": 1.11, "label": "u = x, m"}, {"x": 3.6, "y": 1.75, "label": "v = x+h, M"}],
  "annotations": [{"x": 0.3, "y": 1.25, "text": "m"}, {"x": 0.3, "y": 1.9, "text": "M"}] }
```

By Property 8 of integrals (comparison with constants),

$$mh \le \int_x^{x+h} f(t)\,dt \le Mh \qquad\text{that is}\qquad f(u)\,h \le \int_x^{x+h} f(t)\,dt \le f(v)\,h$$

Since $h > 0$ you can divide by $h$ without flipping the inequalities:

$$f(u) \le \frac{1}{h}\int_x^{x+h} f(t)\,dt \le f(v)$$

and Equation 2 lets you replace the middle term:

$$f(u) \le \frac{g(x+h) - g(x)}{h} \le f(v) \qquad (3)$$

Inequality 3 holds for $h < 0$ as well, by a similar argument (that is Exercise 67; the interval becomes $[x + h, x]$ and you have to watch the sign of $h$).

Now let $h \to 0$. Both $u$ and $v$ are squeezed between $x$ and $x + h$, so $u \to x$ and $v \to x$. Because $f$ is continuous at $x$,

$$\lim_{h \to 0} f(u) = \lim_{u \to x} f(u) = f(x) \qquad\text{and}\qquad \lim_{h \to 0} f(v) = \lim_{v \to x} f(v) = f(x)$$

The outer terms of (3) share the limit $f(x)$, so the **Squeeze Theorem** forces

$$g'(x) = \lim_{h \to 0}\frac{g(x + h) - g(x)}{h} = f(x) \qquad (4)$$

At the endpoints $x = a$ or $x = b$, read (4) as a one-sided limit; then Theorem 2.8.4 (differentiable implies continuous, in its one-sided form) shows $g$ is continuous on all of $[a, b]$. $\blacksquare$

**Where continuity was used.** Twice: to get $u$ and $v$ from the Extreme Value Theorem, and to send $f(u), f(v) \to f(x)$. If $f$ has a jump at $x$, $g$ still exists but has a corner there (Exercise 72 shows this).

### Leibniz form

In Leibniz notation FTC1 reads

$$\frac{d}{dx}\int_a^x f(t)\,dt = f(x) \qquad (5)$$

for continuous $f$. Loosely: **integrate, then differentiate, and you are back where you started.** Note that the lower limit $a$ has vanished: changing $a$ only shifts $g$ by a constant, which differentiation kills.

### Example 2 — A direct application of FTC1

Find the derivative of $g(x) = \displaystyle\int_0^x \sqrt{1 + t^2}\,dt$.

*Solution.* The integrand $f(t) = \sqrt{1 + t^2}$ is continuous everywhere (the radicand is always at least 1). So FTC1 applies directly: replace $t$ by the upper limit $x$.

$$g'(x) = \sqrt{1 + x^2}$$

Note that you never had to evaluate the integral — which is lucky, since it needs techniques from Chapter 7.

### Example 3 — The Fresnel function

Functions of the form $g(x) = \int_a^x f(t)\,dt$ are not a classroom curiosity: physics, chemistry and statistics define many important functions this way, usually because no elementary formula exists. A famous one is the **Fresnel function**

$$S(x) = \int_0^x \sin\!\left(\frac{\pi t^2}{2}\right) dt$$

named after Augustin Fresnel (1788–1827), who met it in his wave theory of light diffraction. It has since been used in highway and railway design: the "clothoid" transition curves that let a car's steering change smoothly are built from Fresnel integrals.

FTC1 differentiates $S$ instantly:

$$S'(x) = \sin\!\left(\frac{\pi x^2}{2}\right)$$

So although $S$ has no formula, all of differential calculus — increasing/decreasing tests, extrema, concavity — applies to it (Exercise 61).

> **Figure 7 — The Fresnel integrand and the Fresnel function on [0, 3].** Two curves. The integrand $f(x) = \sin(\pi x^2/2)$ oscillates between $-1$ and $1$ ever faster as $x$ grows (first zero after the origin at $x = \sqrt2 \approx 1.41$). The Fresnel function $S(x) = \int_0^x f(t)\,dt$ starts at 0, rises while $f > 0$ to a maximum of about 0.71 at $x \approx 1.41$, then wiggles with shrinking amplitude about the level 0.5. ($S$ here is computed numerically by a midpoint sum, as the book's computer did.)

```plot
{ "title": "Figure 7 — f(x) = sin(πx²/2) and S(x) = ∫₀ˣ f(t) dt", "width": 480, "height": 300,
  "xRange": [0, 3], "yRange": [-1.1, 1.1], "xStep": 0.5, "yStep": 0.5, "xLabel": "x", "yLabel": "y",
  "curves": [{"fn": "sin(PI*x*x/2)", "color": "#2a9fd6", "label": "f"},
             {"fn": "((n)=>{let s=0;for(let i=0;i<n;i++){const t=(i+0.5)*x/n;s+=sin(PI*t*t/2)}return s*x/n})(300)", "color": "#c2185b", "width": 2.5, "label": "S"}],
  "lines": [{"type": "vertical", "x": 1.4142, "color": "#888", "dash": "4 4"}] }
```

> **Figure 8 — The Fresnel function on a wider window.** $S(x)$ for $-5 \le x \le 5$. It is an odd function: it oscillates around $0.5$ for large positive $x$ and around $-0.5$ for large negative $x$, the oscillations becoming faster and smaller far from the origin.

```plot
{ "title": "Figure 8 — The Fresnel function S(x) = ∫₀ˣ sin(πt²/2) dt", "width": 480, "height": 260,
  "xRange": [-5, 5], "yRange": [-1, 1], "xStep": 1, "yStep": 0.5, "xLabel": "x", "yLabel": "y",
  "curves": [{"fn": "((n)=>{let s=0;for(let i=0;i<n;i++){const t=(i+0.5)*x/n;s+=sin(PI*t*t/2)}return s*x/n})(600)", "color": "#c2185b", "width": 2}],
  "lines": [{"type": "horizontal", "y": 0.5, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": -0.5, "color": "#888", "dash": "4 4"}] }
```

Look at Figure 7 with the theorem in mind. Up to $x \approx 1.4$, $S(x)$ really is the area under $f$; beyond that it becomes a difference of areas. And the graph of $S$ behaves exactly as $S' = f$ predicts: $S$ rises where $f > 0$, falls where $f < 0$, and has horizontal tangents where $f$ crosses zero. That is a visual confirmation of FTC1.

### Example 4 — FTC1 with the Chain Rule

Find $\dfrac{d}{dx}\displaystyle\int_1^{x^4} \sec t\,dt$.

*Solution.* The upper limit is $x^4$, not $x$, so FTC1 does not apply as is: the integral is a **composition**. Its outer function is $u \mapsto \int_1^u \sec t\,dt$ and its inner function is $u = x^4$. Let $u = x^4$. Then

$$\frac{d}{dx}\int_1^{x^4}\sec t\,dt = \frac{d}{dx}\int_1^{u}\sec t\,dt = \frac{d}{du}\left[\int_1^u \sec t\,dt\right]\frac{du}{dx} \qquad\text{(Chain Rule)}$$

$$= \sec u\,\frac{du}{dx} \qquad\text{(FTC1)}$$

$$= \sec(x^4)\cdot 4x^3$$

**The general pattern**, worth memorising (it is Exercise 68):

$$\frac{d}{dx}\int_a^{h(x)} f(t)\,dt = f\big(h(x)\big)\,h'(x)$$

where $f$ is the continuous integrand, $a$ a constant, and $h(x)$ the differentiable upper limit. If the *lower* limit varies, flip the integral first ($\int_{v(x)}^a = -\int_a^{v(x)}$); if both vary, split at a constant (Exercises 53–56). Forgetting the factor $h'(x)$ is the single most common error in this section.

(Caution about the domain: $\sec t$ is continuous only away from odd multiples of $\pi/2$, so the formula holds for $x$ near the origin where $[1, x^4]$ avoids those points. Stewart passes over this, but it is the same continuity hypothesis as in the theorem.)

---

*End of Unit 1 of Section 5.3. Unit 2 covers Part 2 of the Fundamental Theorem (evaluating integrals with antiderivatives, Examples 5–9) and the summary of differentiation and integration as inverse processes.*
