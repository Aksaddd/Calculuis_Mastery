# Section 4.8 — Newton's Method

*Covers pp. 334–338 of the book (PDF pp. 362–366). This unit builds Newton's method out of tangent lines, shows when it fails, and works through Stewart's three examples. Examples 1–3, Figures 1–7.*

---

## Why we need a numerical rootfinder

Stewart opens with a money problem. A dealer will sell you a car for $\$18{,}000$ cash, or for $\$375$ a month over five years. What monthly interest rate is hidden inside the payment plan? Turning that into algebra (Exercise 41 does the derivation from the annuity formula) produces the equation

$$48x(1+x)^{60} - (1+x)^{60} + 1 = 0 \qquad (1)$$

where $x$ is the monthly interest rate written as a decimal (so $x = 0.01$ means 1% per month), and the exponent $60$ is the number of monthly payments in five years.

How would you solve that? Take stock of what algebra gives you:

- Degree 2: the quadratic formula.
- Degrees 3 and 4: closed-form formulas exist but are monstrous.
- Degree 5 and higher: no general formula in radicals exists at all (the note on p. 210 mentions this; it is the Abel–Ruffini theorem).
- Transcendental equations such as $\cos x = x$: no formula, period.

So for most equations you meet in practice (Equation 1 is a degree-61 polynomial) you need a *numerical* method. One honest first attempt is to graph the left-hand side and read off where it crosses zero.

> **Figure 1 — Graph of the left side of Equation 1.** The curve $y = 48x(1+x)^{60} - (1+x)^{60} + 1$ on $0 \le x \le 0.012$, with $y$ from $-0.05$ to $0.15$. It starts at $0$ when $x = 0$, dips slightly below the axis, and climbs back through zero between $0.007$ and $0.008$.

```plot
{ "title": "Figure 1 — y = 48x(1+x)^60 − (1+x)^60 + 1", "width": 460, "height": 300,
  "xRange": [0, 0.012], "yRange": [-0.05, 0.15], "xStep": 0.002, "yStep": 0.05,
  "curves": [{"fn": "48*x*pow(1+x,60) - pow(1+x,60) + 1"}],
  "points": [{"x": 0, "y": 0, "label": "x = 0 (not useful)"}, {"x": 0.0076286, "y": 0, "label": "root ≈ 0.0076"}] }
```

The root $x = 0$ is economically meaningless (a zero interest rate would make 60 payments of $\$375$ total $\$22{,}500$, not $\$18{,}000$). The interesting root sits between $0.007$ and $0.008$; zooming in gives about $0.0076$, and a calculator's numerical solver gives $0.007628603$ to nine decimals. That is roughly $0.76\%$ per month, or about $9.2\%$ a year compounded monthly.

Stewart's margin note: try this on your own calculator's solver. Some machines fail outright; others succeed only if you give them a starting point. That second behaviour is a strong clue about what is going on inside: most of those solvers use some form of **Newton's method** (also called the **Newton–Raphson method**), and Newton's method needs a starting guess.

> **Note (where this connects).** Newton's method is linear approximation (Section 3.10) used over and over. Every step replaces the curve by its tangent line and solves the easy linear problem instead of the hard one. The same idea, in more dimensions, is how optimizers, implied-volatility solvers in finance, and maximum-likelihood fits in statistics find their answers.

---

## The geometry: follow the tangent down to the axis

You want a root $r$ of $f(x) = 0$. Start with a first guess $x_1$ (from a sketch, a graph, or just a sensible number). At the point $(x_1, f(x_1))$ draw the tangent line $L$. A tangent line hugs the curve near the point of tangency, so where $L$ crosses the $x$-axis should be close to where the curve crosses it. Call that crossing $x_2$. Lines are easy to solve, so $x_2$ is easy to find.

> **Figure 2 — One Newton step.** A curve $y = f(x)$ crossing the $x$-axis at $r$. At the point $(x_1, f(x_1))$ to the right of $r$, the tangent line $L$ is drawn; it meets the $x$-axis at $x_2$, which lies between $r$ and $x_1$ and is much closer to $r$ than $x_1$ was. (Drawn here with $f(x) = \tfrac12 x^2 - 1$, $r = \sqrt2$, $x_1 = 3$, so $x_2 = 11/6 \approx 1.833$.)

```plot
{ "title": "Figure 2 — the tangent at x₁ meets the axis at x₂", "width": 460, "height": 300,
  "xRange": [0, 3.6], "yRange": [-1.5, 4.5], "xStep": 0.5, "yStep": 1,
  "curves": [{"fn": "0.5*x*x - 1", "label": "y = f(x)"},
             {"fn": "3.5 + 3*(x - 3)", "domain": [1.5, 3.4], "color": "#b04a2f", "label": "L"}],
  "points": [{"x": 3, "y": 3.5, "label": "(x₁, f(x₁))"}, {"x": 3, "y": 0, "style": "open", "label": "x₁"},
             {"x": 1.8333, "y": 0, "label": "x₂"}, {"x": 1.4142, "y": 0, "label": "r"}],
  "lines": [{"type": "vertical", "x": 3, "color": "#888", "dash": "4 4"}] }
```

### Deriving the formula

The tangent line at $(x_1, f(x_1))$ has slope $f'(x_1)$, so by point-slope form its equation is

$$y - f(x_1) = f'(x_1)(x - x_1)$$

Here $x$ and $y$ are the coordinates of a general point on the tangent line, $x_1$ is the current guess, $f(x_1)$ is the height of the curve there, and $f'(x_1)$ is the slope of the curve there.

The $x$-intercept is where $y = 0$, and we named it $x_2$:

$$0 - f(x_1) = f'(x_1)(x_2 - x_1)$$

As long as $f'(x_1) \ne 0$ (the tangent is not horizontal), divide by $f'(x_1)$ and rearrange:

$$x_2 = x_1 - \frac{f(x_1)}{f'(x_1)}$$

Read the correction term $f(x_1)/f'(x_1)$ as "height divided by slope": it is exactly the horizontal distance you must slide along the tangent to drop from height $f(x_1)$ to height $0$. If $f(x_1) > 0$ and the curve is rising, you move left; if $f(x_1) < 0$ and the curve is rising, you move right. The sign takes care of itself.

Now do it again from $x_2$, using the tangent at $(x_2, f(x_2))$:

$$x_3 = x_2 - \frac{f(x_2)}{f'(x_2)}$$

and keep going. This generates a sequence $x_1, x_2, x_3, x_4, \dots$ of approximations.

> **Figure 3 — Repeated steps.** The same curve with three successive tangent lines: from $(x_1, f(x_1))$ down to $x_2$, from $(x_2, f(x_2))$ down to $x_3$, and from $(x_3, f(x_3))$ down to $x_4$. The intercepts march toward $r$ from the right, each much closer than the last. (Values: $x_1 = 3$, $x_2 \approx 1.833$, $x_3 \approx 1.462$, $x_4 \approx 1.415$, $r = \sqrt2 \approx 1.4142$.)

```plot
{ "title": "Figure 3 — x₁, x₂, x₃, x₄ approach r", "width": 460, "height": 300,
  "xRange": [0, 3.6], "yRange": [-1.5, 4.5], "xStep": 0.5, "yStep": 1,
  "curves": [{"fn": "0.5*x*x - 1", "label": "y = f(x)"},
             {"fn": "3.5 + 3*(x - 3)", "domain": [1.7, 3.3], "color": "#b04a2f"},
             {"fn": "0.6806 + 1.8333*(x - 1.8333)", "domain": [1.35, 2.1], "color": "#b04a2f"},
             {"fn": "0.0689 + 1.4621*(x - 1.4621)", "domain": [1.3, 1.6], "color": "#b04a2f"}],
  "points": [{"x": 3, "y": 3.5, "label": "(x₁, f(x₁))"}, {"x": 1.8333, "y": 0.6806, "label": "(x₂, f(x₂))"},
             {"x": 3, "y": 0, "style": "open", "label": "x₁"}, {"x": 1.8333, "y": 0, "style": "open", "label": "x₂"},
             {"x": 1.4621, "y": 0, "style": "open", "label": "x₃"}, {"x": 1.4142, "y": 0, "label": "r"}] }
```

> **Newton's Method (2).** If $x_n$ is the $n$th approximation to a root of $f(x) = 0$ and $f'(x_n) \ne 0$, the next approximation is
> $$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$$
> Here $n = 1, 2, 3, \dots$ counts the steps, $x_n$ is the current approximation, $x_{n+1}$ the next one, $f(x_n)$ the value of the function at the current approximation, and $f'(x_n)$ its derivative (the slope of the tangent) there.

If the $x_n$ get closer and closer to $r$ as $n$ grows, the sequence **converges** to $r$, written

$$\lim_{n \to \infty} x_n = r$$

where $n \to \infty$ means "as the number of steps grows without bound". Sequences and their limits were previewed on p. 6 and get a full treatment from Section 11.1 on.

**Why it is so fast (a preview).** When Newton's method converges to a simple root (one where $f'(r) \ne 0$), the error roughly *squares* each step: if $x_n$ is off by $10^{-3}$, then $x_{n+1}$ is typically off by something like $10^{-6}$. In practice the number of correct decimal places roughly doubles per step once you are close. You will see this in every example below. (Exercise 37 in Section 11.11 makes the accuracy statement precise.)

---

## When Newton's method goes wrong

Convergence is not guaranteed. The danger sign is a tangent that is nearly horizontal: if $f'(x_1)$ is close to $0$, the correction $f(x_1)/f'(x_1)$ is huge and the tangent line throws you far away, possibly to a worse spot than where you started. It can even throw you outside the domain of $f$, at which point the method simply breaks.

> **Figure 4 — A bad starting point.** A rising curve with root $r$. The first guess $x_1$ sits to the left of $r$ where the curve is fairly flat, so its tangent line is shallow and crosses the axis at $x_2$, far to the right of $r$ and farther from $r$ than $x_1$ was. The tangent at $x_2$ then overshoots back to $x_3$, which lands to the left of $0$; if $f$ were only defined for $x > 0$, the method would now be dead. (Drawn with $f(x) = \arctan(x - 2)$, $r = 2$, $x_1 = 0.5$, $x_2 \approx 3.694$, $x_3 \approx -0.321$.)

```plot
{ "title": "Figure 4 — x₂ is worse than x₁, and x₃ escapes to the left", "width": 480, "height": 300,
  "xRange": [-1, 4.6], "yRange": [-1.6, 1.6], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "atan(x - 2)", "label": "y = f(x)"},
             {"fn": "-0.9828 + 0.3077*(x - 0.5)", "domain": [0.3, 4.0], "color": "#b04a2f"},
             {"fn": "1.0375 + 0.2584*(x - 3.6941)", "domain": [-0.5, 4.0], "color": "#7a4fb0"}],
  "points": [{"x": 0.5, "y": -0.9828, "label": "(x₁, f(x₁))"}, {"x": 3.6941, "y": 1.0375, "label": "(x₂, f(x₂))"},
             {"x": 0.5, "y": 0, "style": "open", "label": "x₁"}, {"x": 3.6941, "y": 0, "style": "open", "label": "x₂"},
             {"x": -0.3211, "y": 0, "style": "open", "label": "x₃"}, {"x": 2, "y": 0, "label": "r"}] }
```

The cure is a better $x_1$: graph $f$ first and start close to the root, away from places where the curve flattens out. Exercises 31–34 give concrete cases where the method crawls or fails outright.

**Common traps.**
- Starting at or near a critical number ($f'(x_1) = 0$ or close to it).
- Forgetting to put the calculator in radian mode for trig equations.
- Writing the equation as "something $=$ something" and never moving everything to one side; Newton's method needs the form $f(x) = 0$.

---

## Worked examples

### Example 1 — Newton's own test equation

Starting with $x_1 = 2$, find the third approximation $x_3$ to the root of $x^3 - 2x - 5 = 0$.

*Solution.* Put the equation in the form $f(x) = 0$ with

$$f(x) = x^3 - 2x - 5, \qquad f'(x) = 3x^2 - 2$$

This is the very equation Newton used to show off his method. He picked $x_1 = 2$ after a quick check of values: $f(1) = -6$, $f(2) = -1$, $f(3) = 16$. The sign change between $2$ and $3$ (and the fact that $f(2)$ is much closer to $0$ than $f(3)$) says the root is just above $2$.

Formula 2 becomes

$$x_{n+1} = x_n - \frac{x_n^3 - 2x_n - 5}{3x_n^2 - 2}$$

With $n = 1$:

$$x_2 = x_1 - \frac{x_1^3 - 2x_1 - 5}{3x_1^2 - 2} = 2 - \frac{2^3 - 2(2) - 5}{3(2)^2 - 2} = 2 - \frac{-1}{10} = 2.1$$

With $n = 2$:

$$x_3 = x_2 - \frac{x_2^3 - 2x_2 - 5}{3x_2^2 - 2} = 2.1 - \frac{(2.1)^3 - 2(2.1) - 5}{3(2.1)^2 - 2} = 2.1 - \frac{0.061}{11.23} \approx 2.0946$$

This $x_3 \approx 2.0946$ is already correct to four decimal places (the true root is $2.0945515\ldots$). Notice the error went from about $0.095$ ($x_1$) to about $0.0054$ ($x_2$) to about $0.000017$ ($x_3$): roughly squaring each time.

Stewart's margin note shows the first step geometrically. Since $f'(2) = 10$ and $f(2) = -1$, the tangent at $(2, -1)$ is $y + 1 = 10(x - 2)$, i.e. $y = 10x - 21$, which meets the axis at $x = 2.1 = x_2$.

> **Figure 5 — The first step in Example 1.** The curve $y = x^3 - 2x - 5$ for $1.8 \le x \le 2.2$, $-2 \le y \le 1$, with its tangent line $y = 10x - 21$ at $(2, -1)$. The tangent crosses the $x$-axis at $x_2 = 2.1$; the curve crosses just to the left, near $2.0946$.

```plot
{ "title": "Figure 5 — y = x³ − 2x − 5 and its tangent y = 10x − 21", "width": 460, "height": 300,
  "xRange": [1.8, 2.2], "yRange": [-2, 1], "xStep": 0.1, "yStep": 0.5,
  "curves": [{"fn": "x^3 - 2*x - 5", "label": "y = x³ − 2x − 5"},
             {"fn": "10*x - 21", "color": "#b04a2f", "label": "y = 10x − 21"}],
  "points": [{"x": 2, "y": -1, "label": "(2, −1)"}, {"x": 2.1, "y": 0, "label": "x₂ = 2.1"},
             {"x": 2.09455, "y": 0, "style": "open"}] }
```

The interactive module TEC 4.8 lets you watch the method for several functions and change $x_1$ yourself; worth five minutes to build intuition for when it misbehaves.

### When to stop

Suppose you need eight correct decimal places. The working rule: **stop when two successive approximations $x_n$ and $x_{n+1}$ agree to eight decimal places.** It is a rule of thumb, not a theorem, but because the error shrinks so quickly near a simple root it is very reliable in practice.

The step from $x_n$ to $x_{n+1}$ is the same computation every time; such a procedure is called an **iterative process**. That is why Newton's method is ideal for a programmable calculator, a spreadsheet (one column, one formula filled down) or a three-line loop in code.

### Example 2 — A sixth root

Use Newton's method to find $\sqrt[6]{2}$ correct to eight decimal places.

*Solution.* The trick is to turn "compute a number" into "solve an equation". $\sqrt[6]{2}$ is the positive root of

$$x^6 - 2 = 0$$

so take $f(x) = x^6 - 2$, with $f'(x) = 6x^5$. Formula 2 becomes

$$x_{n+1} = x_n - \frac{x_n^6 - 2}{6x_n^5}$$

Start with $x_1 = 1$ (since $1^6 = 1$ is near $2$). Iterating:

| $n$ | $x_n$ |
|---|---|
| 1 | $1$ |
| 2 | $1.16666667$ |
| 3 | $1.12644368$ |
| 4 | $1.12249707$ |
| 5 | $1.12246205$ |
| 6 | $1.12246205$ |

The first step by hand: $x_2 = 1 - \dfrac{1 - 2}{6} = 1 + \dfrac16 \approx 1.16666667$.

Because $x_5$ and $x_6$ agree to eight decimal places,

$$\sqrt[6]{2} \approx 1.12246205$$

to eight decimal places. Look at how the digits lock in: $x_3$ has two right, $x_4$ four, $x_5$ eight. That is the doubling of correct digits in action.

### Example 3 — The equation cos x = x

Find, correct to six decimal places, the root of $\cos x = x$.

*Solution.* First move everything to one side:

$$\cos x - x = 0$$

so $f(x) = \cos x - x$ and $f'(x) = -\sin x - 1$. Formula 2 becomes

$$x_{n+1} = x_n - \frac{\cos x_n - x_n}{-\sin x_n - 1} = x_n + \frac{\cos x_n - x_n}{\sin x_n + 1}$$

(the second form just pulls the minus sign out of the denominator).

To choose $x_1$, sketch $y = \cos x$ and $y = x$ together; the root is where they cross.

> **Figure 6 — Rough sketch for a starting value.** The graphs of $y = \cos x$ and $y = x$ for $-0.5 \le x \le 3.5$, with $\pi/2$ and $\pi$ marked on the $x$-axis. The line and the cosine curve cross once, at an $x$-value a bit less than $1$.

```plot
{ "title": "Figure 6 — y = cos x and y = x", "width": 460, "height": 300,
  "xRange": [-0.5, 3.5], "yRange": [-1.2, 2], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "cos(x)", "label": "y = cos x"}, {"fn": "x", "color": "#b04a2f", "label": "y = x"}],
  "points": [{"x": 1.5708, "y": 0, "label": "π/2"}, {"x": 3.1416, "y": 0, "label": "π"},
             {"x": 0.739085, "y": 0.739085, "style": "open"}] }
```

So $x_1 = 1$ is a convenient start. In radian mode:

| $n$ | $x_n$ |
|---|---|
| 1 | $1$ |
| 2 | $0.75036387$ |
| 3 | $0.73911289$ |
| 4 | $0.73908513$ |
| 5 | $0.73908513$ |

Since $x_4$ and $x_5$ agree to six decimal places (in fact to eight), the root, correct to six decimal places, is

$$x \approx 0.739085$$

(This number is sometimes called the Dottie number: press "cos" over and over on a calculator in radian mode and you converge to it, much more slowly than Newton does.)

### A better starting value from a better graph

Instead of the rough sketch, a calculator or computer graph zoomed in on $[0, 1]$ shows the crossing more precisely.

> **Figure 7 — A computer graph of y = cos x and y = x on [0, 1].** Both curves on the square $0 \le x \le 1$, $0 \le y \le 1$; they cross close to $x = 0.75$.

```plot
{ "title": "Figure 7 — the crossing is near x = 0.75", "width": 380, "height": 320,
  "xRange": [0, 1], "yRange": [0, 1], "xStep": 0.25, "yStep": 0.25,
  "curves": [{"fn": "cos(x)", "label": "y = cos x"}, {"fn": "x", "color": "#b04a2f", "label": "y = x"}],
  "points": [{"x": 0.739085, "y": 0.739085, "label": "≈ (0.739, 0.739)"}] }
```

Starting from $x_1 = 0.75$:

$$x_2 \approx 0.73911114, \qquad x_3 \approx 0.73908513, \qquad x_4 \approx 0.73908513$$

Same answer, one step sooner. A better start buys you a step; near the root each step is cheap anyway.

---

## Graphing device or Newton's method?

If you have a grapher, why bother with Newton? Stewart's answer is about precision. For one or two decimal places, zooming on a graph (as in Section 1.4) is perfectly fine and Newton is overkill. For six or eight places, repeated zooming is tedious, while Newton's method nails it in a handful of steps. The efficient workflow uses both: **graph to find a good $x_1$, then let Newton finish.**

**Takeaways for the exercises.**
1. Always rewrite the problem as $f(x) = 0$ first (computing $\sqrt[5]{20}$ means solving $x^5 - 20 = 0$; finding where two curves meet means solving their difference $= 0$).
2. Get $x_1$ from a graph or a sign change.
3. Iterate $x_{n+1} = x_n - f(x_n)/f'(x_n)$ until two successive values agree to the accuracy you need.
4. "Find all roots" means: graph first to count them, then run Newton once per root.
5. Optimization problems (Exercises 35–39) become root-finding problems for $f'$, so Newton is applied to $f'$ and needs $f''$.

---

*End of the exposition unit of Section 4.8. The next unit gives the Exercises 1–42.*
