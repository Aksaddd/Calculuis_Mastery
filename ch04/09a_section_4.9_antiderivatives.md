# Section 4.9 — Antiderivatives

*Covers pp. 340–344 of the book (PDF pp. 368–372). Running differentiation backwards: what an antiderivative is, why they all differ by a constant, the table of basic antiderivatives, initial-value problems, sketching an antiderivative from a graph, and straight-line motion. Examples 1–7. The exposition is written in my own words; the mathematics follows Stewart's order.*

---

## Why run differentiation backwards?

So far in the course you have always been handed a function and asked for its rate of change. Real problems are very often the other way round: you *measure* a rate and want the quantity. A physicist knows a particle's velocity and wants its position; an engineer measures how fast water leaks from a tank and wants the total lost; a biologist knows how fast a colony grows and wants its future size. In every case you are looking for a function $F$ whose derivative is a known function $f$.

The same pattern is everywhere in quantitative work: a model gives you a *marginal* cost, an *instantaneous* interest rate or a probability *density*, and the quantity you care about (total cost, accumulated balance, a cumulative probability) is the thing whose derivative is that rate. This section builds the reverse operation by hand; Chapter 5 will connect it to areas through the Fundamental Theorem of Calculus.

> **Definition (antiderivative).** A function $F$ is an **antiderivative** of $f$ on an interval $I$ if
> $$F'(x) = f(x) \quad \text{for every } x \text{ in } I.$$

Note the phrase "on an interval". It is not decoration: the uniqueness result below uses the Mean Value Theorem, which needs an interval, and Example 1(b) shows what goes wrong without one.

### A first look: $f(x) = x^2$

Keep the Power Rule in mind and the guess is easy. Differentiating $x^3$ gives $3x^2$, one factor of 3 too many, so try $F(x) = \tfrac13 x^3$: indeed $F'(x) = x^2$. But $G(x) = \tfrac13 x^3 + 100$ works equally well, since the derivative kills the constant. So does $H(x) = \tfrac13 x^3 + C$ for any constant $C$. The natural question: *is that the complete list?*

### Every antiderivative is "one of them plus a constant"

Recall Corollary 4.2.7, a consequence of the Mean Value Theorem: if two functions have the same derivative at every point of an interval, they differ by a constant there. Now suppose $F$ and $G$ are both antiderivatives of $f$ on $I$. Then
$$F'(x) = f(x) = G'(x) \quad\text{for all } x \in I,$$
so $G(x) - F(x) = C$ for some constant $C$, that is, $G(x) = F(x) + C$. Here $F$ and $G$ are the two antiderivatives, $f$ is the given function, and $C$ is a single real number that does not depend on $x$.

> **Theorem 1.** If $F$ is an antiderivative of $f$ on an interval $I$, then the **most general antiderivative** of $f$ on $I$ is
> $$F(x) + C,$$
> where $C$ is an arbitrary constant.

In words: find *one* antiderivative, add "$+\,C$", and you have found them *all*. For $f(x) = x^2$, the general antiderivative is $\tfrac13 x^3 + C$. Each choice of $C$ picks out one member of a **family of curves**, and the members are vertical shifts of each other. That is exactly what you should expect: all of them must have the same slope $x^2$ above any given $x$, and sliding a curve straight up or down does not change any slope.

> **Figure 1 — Members of the family of antiderivatives of $f(x) = x^2$.** Six curves $y = \tfrac13 x^3 + C$ for $C = -2, -1, 0, 1, 2, 3$, drawn on the same axes. They are identical in shape, each one the previous one lifted by 1 unit; above any $x$ the tangent lines of all six are parallel.

```plot
{ "title": "Figure 1 — y = x³/3 + C for C = −2, …, 3", "width": 460, "height": 320, "xRange": [-3, 3], "yRange": [-5, 6], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "x^3/3 - 2", "color": "#7a8597", "label": "C = −2"},
    {"fn": "x^3/3 - 1", "color": "#5b8fd1", "label": "C = −1"},
    {"fn": "x^3/3", "color": "#b04a2f", "width": 2.5, "label": "y = x³/3"},
    {"fn": "x^3/3 + 1", "color": "#5b8fd1", "label": "C = 1"},
    {"fn": "x^3/3 + 2", "color": "#7a8597", "label": "C = 2"},
    {"fn": "x^3/3 + 3", "color": "#2e8b57", "label": "C = 3"}
  ] }
```

**Common trap.** Forgetting "$+\,C$" is not a cosmetic slip. Without it you have *one* antiderivative, not *the general* one, and in the initial-value problems below the constant is precisely the thing the extra data determines.

### Example 1 — Three general antiderivatives

Find the most general antiderivative of (a) $f(x) = \sin x$, (b) $f(x) = 1/x$, (c) $f(x) = x^n$ with $n \neq -1$.

*Solution.*

**(a)** You need a function whose derivative is $\sin x$. Since $\dfrac{d}{dx}(\cos x) = -\sin x$, flip the sign: $F(x) = -\cos x$ gives $F'(x) = \sin x$. By Theorem 1 the general antiderivative is
$$G(x) = -\cos x + C.$$

**(b)** From Section 3.6, $\dfrac{d}{dx}(\ln x) = \dfrac1x$, so on the interval $(0, \infty)$ the general antiderivative of $1/x$ is $\ln x + C$. But $1/x$ is also defined for negative $x$, and Section 3.6 also gave
$$\frac{d}{dx}\bigl(\ln|x|\bigr) = \frac1x \qquad (x \neq 0).$$
So $\ln|x|$ is an antiderivative of $1/x$ on *any* interval not containing $0$, in particular on $(-\infty, 0)$ and on $(0, \infty)$. Theorem 1 applies to each interval *separately*, so the two constants need not be equal:
$$F(x) = \begin{cases} \ln x + C_1 & \text{if } x > 0 \\[2pt] \ln(-x) + C_2 & \text{if } x < 0 \end{cases}$$
Here $C_1$ and $C_2$ are two independent arbitrary constants.

This is the reason the definition says "on an interval". The domain of $1/x$ is two disjoint pieces, and the Mean Value Theorem cannot "see across" the gap at $0$, so the constant can jump.

**(c)** Read the Power Rule backwards. If $n \neq -1$,
$$\frac{d}{dx}\left(\frac{x^{n+1}}{n+1}\right) = \frac{(n+1)x^n}{n+1} = x^n,$$
so the general antiderivative of $x^n$ is
$$F(x) = \frac{x^{n+1}}{n+1} + C.$$
Here $n$ is the fixed exponent and $C$ the arbitrary constant. The restriction $n \neq -1$ is there because the formula would divide by $n + 1 = 0$; part (b) is exactly that missing case, and its answer is a logarithm, not a power. For $n \ge 0$ the formula holds on the whole real line; for negative $n$ (other than $-1$) it holds on any interval that avoids $0$.

---

## The table of antidifferentiation formulas

Example 1 shows the general recipe: **every differentiation formula, read from right to left, is an antidifferentiation formula.** Table 2 collects the ones you will use constantly. Each entry is verified by differentiating the right column and getting the left column. Notation: $F' = f$ and $G' = g$.

**Table 2 — Antidifferentiation formulas (particular antiderivatives)**

| Function | Particular antiderivative | Function | Particular antiderivative |
|---|---|---|---|
| $c\,f(x)$ | $c\,F(x)$ | $\sin x$ | $-\cos x$ |
| $f(x) + g(x)$ | $F(x) + G(x)$ | $\sec^2 x$ | $\tan x$ |
| $x^n \ (n \neq -1)$ | $\dfrac{x^{n+1}}{n+1}$ | $\sec x \tan x$ | $\sec x$ |
| $1/x$ | $\ln\lvert x\rvert$ | $\dfrac{1}{\sqrt{1 - x^2}}$ | $\sin^{-1} x$ |
| $e^x$ | $e^x$ | $\dfrac{1}{1 + x^2}$ | $\tan^{-1} x$ |
| $\cos x$ | $\sin x$ | | |

Here $c$ is any constant, $f$ and $g$ are functions with antiderivatives $F$ and $G$, and $n$ is a real exponent.

The first two rows say that antidifferentiation is **linear**: constants factor out and sums split up. That is what lets you take polynomials, and more generally linear combinations of table entries, term by term.

> **Note (margin).** The table gives *particular* antiderivatives. To get the *most general* antiderivative, add an arbitrary constant (or one constant per interval of the domain), as in Example 1.

A useful habit: after every antidifferentiation, differentiate your answer in your head. It takes five seconds and catches most sign errors (the classic is $\sin x \mapsto +\cos x$).

### Example 2 — All functions with a given derivative

Find every function $g$ with
$$g'(x) = 4\sin x + \frac{2x^5 - \sqrt{x}}{x}.$$

*Solution.* The fraction is not in the table, so first split it into powers of $x$:
$$g'(x) = 4\sin x + \frac{2x^5}{x} - \frac{\sqrt x}{x} = 4\sin x + 2x^4 - \frac{1}{\sqrt x} = 4\sin x + 2x^4 - x^{-1/2}.$$
Now each term is a constant times a table entry. Using linearity, the sine row, the power rule (with $n = 4$ and $n = -\tfrac12$) and Theorem 1:
$$g(x) = 4(-\cos x) + 2\cdot\frac{x^5}{5} - \frac{x^{1/2}}{\tfrac12} + C = -4\cos x + \tfrac25 x^5 - 2\sqrt{x} + C.$$
Here $C$ is an arbitrary constant; since the domain of $g'$ is $(0, \infty)$, a single constant suffices.

**Why the rewrite matters.** There is no "quotient rule in reverse". The working strategy is algebraic: expand, divide term by term, convert roots to fractional powers, until every piece is a table entry.

---

## Differential equations and initial conditions

An equation involving the derivatives of an unknown function, like $g'(x) = 4\sin x + \dots$ above, is a **differential equation**. Chapter 9 studies them seriously; for now you can solve the simplest kind, where the derivative is given outright. The **general solution** carries an arbitrary constant (or several, if you antidifferentiate several times). Extra data, such as the value of the function at one point, pins the constants down and gives a unique **particular solution**. Such a problem is called an *initial-value problem*.

### Example 3 — Fixing the constant with one condition

Find $f$ given $f'(x) = e^x + 20(1 + x^2)^{-1}$ and $f(0) = -2$.

*Solution.* Write $f'(x) = e^x + \dfrac{20}{1 + x^2}$. Both pieces are table entries, so the general antiderivative is
$$f(x) = e^x + 20\tan^{-1}x + C.$$
Use the condition at $x = 0$:
$$f(0) = e^0 + 20\tan^{-1}0 + C = 1 + 0 + C = -2,$$
so $C = -3$, and the particular solution is
$$f(x) = e^x + 20\tan^{-1}x - 3.$$

> **Figure 2 — $f'$ and $f$ from Example 3.** Viewing window $-2 \le x \le 3$, $-25 \le y \le 40$. The derivative $f'(x) = e^x + 20/(1+x^2)$ (blue) is positive everywhere, with a local maximum near $x \approx 0.3$ and a local minimum near $x \approx 1.5$ before $e^x$ takes over. Its antiderivative $f(x) = e^x + 20\tan^{-1}x - 3$ (red) passes through $(0, -2)$ and is increasing throughout.

```plot
{ "title": "Figure 2 — f′ and f from Example 3", "width": 460, "height": 320, "xRange": [-2, 3], "yRange": [-25, 40], "xStep": 1, "yStep": 5,
  "curves": [
    {"fn": "exp(x) + 20/(1 + x*x)", "color": "#1f6fb2", "width": 2, "label": "f′"},
    {"fn": "exp(x) + 20*atan(x) - 3", "color": "#b04a2f", "width": 2, "label": "f"}
  ],
  "points": [{"x": 0, "y": -2, "label": "(0, −2)"}] }
```

> **Note (margin).** The graph is a check on the algebra. Because $f'(x) > 0$ everywhere, $f$ must be increasing, and it is. Where $f'$ has its local maximum and minimum, $f$ appears to have inflection points, as it must, since $f'' = (f')'$ changes sign there.

### Example 4 — Two conditions for a second-order problem

Find $f$ given $f''(x) = 12x^2 + 6x - 4$, $f(0) = 4$ and $f(1) = 1$.

*Solution.* Antidifferentiate once to get $f'$, with a constant $C$:
$$f'(x) = 12\cdot\frac{x^3}{3} + 6\cdot\frac{x^2}{2} - 4x + C = 4x^3 + 3x^2 - 4x + C.$$
Antidifferentiate again; the constant $C$ becomes $Cx$, and a new constant $D$ appears:
$$f(x) = 4\cdot\frac{x^4}{4} + 3\cdot\frac{x^3}{3} - 4\cdot\frac{x^2}{2} + Cx + D = x^4 + x^3 - 2x^2 + Cx + D.$$
Two unknown constants need two conditions. From $f(0) = 4$: $f(0) = 0 + D = 4$, so $D = 4$. From $f(1) = 1$:
$$f(1) = 1 + 1 - 2 + C + 4 = 1 \quad\Longrightarrow\quad C = -3.$$
Therefore
$$f(x) = x^4 + x^3 - 2x^2 - 3x + 4.$$

**Pattern to remember.** An $n$th-order equation $f^{(n)} = \text{(known)}$ produces $n$ constants, so you need $n$ independent conditions. Here the conditions are at two different points (a *boundary-value* flavour); in Example 6 both will be at $t = 0$.

---

## Sketching an antiderivative from a graph

Suppose all you have is the *graph* of $f$, perhaps from experimental data with no formula, and a starting value such as $F(0) = 1$. You can still sketch $F$: start at the given point and let $f$ tell you, at every $x$, the slope of the curve you are drawing. Everything from Sections 4.3 and 4.5 transfers:

- $f > 0$ means $F$ is increasing; $f < 0$ means $F$ is decreasing;
- zeros of $f$ where $f$ changes sign are local extrema of $F$;
- local maxima and minima of $f$ (where $f' = F''$ changes sign) are inflection points of $F$;
- $f \to 0$ means $F$ flattens out.

### Example 5 — Sketching $F$ with $F(0) = 2$

The graph of $f$ in Figure 3 is given. Sketch an antiderivative $F$ with $F(0) = 2$.

> **Figure 3 — The graph of $y = f(x)$.** Over $0 \le x \le 7$: $f$ starts negative at $x = 0$, rises through $0$ at $x = 1$, reaches a positive maximum at $x = 2$, falls through $0$ at $x = 3$, bottoms out at a negative minimum near $x = 4$, then rises back toward $0$ as $x \to \infty$ without crossing again. (Redrawn with the model curve $f(x) = -(x-1)(x-3)e^{-(x-2)^2/4}$, which has these features.)

```plot
{ "title": "Figure 3 — y = f(x)", "width": 460, "height": 260, "xRange": [0, 7], "yRange": [-1.5, 1.5], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "-(x-1)*(x-3)*exp(-((x-2)^2)/4)", "color": "#1f6fb2", "width": 2, "label": "y = f(x)"}],
  "points": [{"x": 1, "y": 0, "label": "1"}, {"x": 3, "y": 0, "label": "3"}] }
```

*Solution.* The slope of $y = F(x)$ at $x$ is $f(x)$, so read the graph of $f$ as a list of slopes.

- Start at $(0, 2)$. On $0 < x < 1$, $f < 0$, so $F$ *decreases* at first.
- $f(1) = f(3) = 0$, so $F$ has horizontal tangents at $x = 1$ and $x = 3$.
- On $1 < x < 3$, $f > 0$, so $F$ increases. Hence $F$ has a local minimum at $x = 1$ ($f$ changes from $-$ to $+$) and a local maximum at $x = 3$ ($f$ changes from $+$ to $-$).
- For $x > 3$, $f < 0$, so $F$ decreases on $(3, \infty)$; and since $f(x) \to 0$ as $x \to \infty$, the graph of $F$ becomes flatter and flatter.
- $F'' = f'$ changes from positive to negative at $x = 2$ and from negative to positive at $x = 4$ (where $f$ has its maximum and minimum), so $F$ has inflection points at $x = 2$ and $x = 4$.

Putting these together gives Figure 4.

> **Figure 4 — The antiderivative $y = F(x)$ with $F(0) = 2$.** Starts at $(0, 2)$, dips to a local minimum at $x = 1$, climbs (steepest at the inflection point $x = 2$) to a local maximum at $x = 3$, falls (steepest at the inflection point $x = 4$) and levels off as $x$ grows. (Computed numerically from the model $f$ of Figure 3.)

```plot
{ "title": "Figure 4 — y = F(x), F(0) = 2", "width": 460, "height": 280, "xRange": [0, 7], "yRange": [0, 3], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0,2],[0.2,1.79],[0.4,1.61],[0.6,1.46],[0.8,1.37],[1,1.34],[1.2,1.37],[1.4,1.46],[1.6,1.6],[1.8,1.78],[2,1.98],[2.2,2.17],[2.4,2.35],[2.6,2.49],[2.8,2.58],[3,2.61],[3.2,2.58],[3.4,2.49],[3.6,2.35],[3.8,2.17],[4,1.96],[4.2,1.73],[4.4,1.5],[4.6,1.28],[4.8,1.08],[5,0.9],[5.2,0.74],[5.4,0.61],[5.6,0.51],[5.8,0.42],[6,0.36],[6.2,0.31],[6.4,0.28],[6.6,0.25],[6.8,0.24],[7,0.23]], "mode": "line", "color": "#b04a2f", "width": 2, "label": "y = F(x)"}],
  "points": [{"x": 0, "y": 2, "label": "(0, 2)"}, {"x": 1, "y": 1.34, "label": "min"}, {"x": 3, "y": 2.61, "label": "max"}, {"x": 2, "y": 1.98, "style": "open", "label": "IP"}, {"x": 4, "y": 1.96, "style": "open", "label": "IP"}] }
```

This is the graphical heart of the Fundamental Theorem you will meet in Chapter 5: $F(x) - F(0)$ will turn out to be the *net area* under $f$ from $0$ to $x$. Watch for it: the dip of $F$ on $(0,1)$ corresponds to the area below the axis there.

---

## Rectilinear motion

Antidifferentiation is the natural tool for motion along a line. If an object has position $s = f(t)$ at time $t$, its velocity is $v(t) = s'(t)$ and its acceleration is $a(t) = v'(t)$. Read backwards:

- position is an antiderivative of velocity;
- velocity is an antiderivative of acceleration.

So if you know $a(t)$ together with the initial velocity $v(0)$ and the initial position $s(0)$, two antidifferentiations recover the full position function.

### Example 6 — Position from acceleration

A particle moves on a line with acceleration $a(t) = 6t + 4$ (in cm/s²). Its initial velocity is $v(0) = -6$ cm/s and its initial displacement is $s(0) = 9$ cm. Find $s(t)$.

*Solution.* Since $v'(t) = a(t) = 6t + 4$,
$$v(t) = 6\cdot\frac{t^2}{2} + 4t + C = 3t^2 + 4t + C.$$
Setting $t = 0$ gives $v(0) = C$; we are told $v(0) = -6$, so $C = -6$ and
$$v(t) = 3t^2 + 4t - 6.$$
Since $s'(t) = v(t)$, antidifferentiate again:
$$s(t) = 3\cdot\frac{t^3}{3} + 4\cdot\frac{t^2}{2} - 6t + D = t^3 + 2t^2 - 6t + D.$$
Then $s(0) = D = 9$, so
$$s(t) = t^3 + 2t^2 - 6t + 9.$$

Notice the convenience of data at $t = 0$: each constant equals the initial value directly ($C = v(0)$, $D = s(0)$). That is why physicists like to write $s = s_0 + v_0 t + \dots$; Exercise 64 makes this precise.

### Free fall near the earth's surface

Close to the ground, gravity produces a downward acceleration of constant size, conventionally written $g$, approximately $9.8$ m/s² or $32$ ft/s². Here $g$ is the magnitude of gravitational acceleration; its sign in an equation depends on which direction you choose as positive.

### Example 7 — A ball thrown up from a cliff

A ball is thrown straight up at 48 ft/s from the edge of a cliff 432 ft above the ground. Find its height $t$ seconds later, the time at which it is highest, and the time at which it lands.

*Solution.* Take *upward* as positive and let $s(t)$ be the height above the ground (in ft) and $v(t)$ the velocity (in ft/s). Gravity slows the ball down, so the acceleration is negative:
$$a(t) = \frac{dv}{dt} = -32.$$
Antidifferentiating, $v(t) = -32t + C$. The initial speed upward is $v(0) = 48$, so $48 = 0 + C$ and
$$v(t) = -32t + 48.$$
The ball is highest when it momentarily stops, $v(t) = 0$, i.e. at $t = 1.5$ s.

Since $s'(t) = v(t)$, antidifferentiate again: $s(t) = -16t^2 + 48t + D$. The ball starts at the cliff edge, $s(0) = 432$, so $D = 432$ and
$$s(t) = -16t^2 + 48t + 432.$$

This formula is valid until impact, when $s(t) = 0$:
$$-16t^2 + 48t + 432 = 0 \quad\Longleftrightarrow\quad t^2 - 3t - 27 = 0.$$
By the quadratic formula,
$$t = \frac{3 \pm \sqrt{9 + 108}}{2} = \frac{3 \pm 3\sqrt{13}}{2}.$$
The minus sign gives a negative time, which is meaningless here, so the ball lands at
$$t = \frac{3\bigl(1 + \sqrt{13}\bigr)}{2} \approx 6.9 \text{ s}.$$

> **Figure 5 — Height of the ball in Example 7.** $s(t) = -16t^2 + 48t + 432$ for $0 \le t \le 6.9$, in the window $0 \le t \le 8$, $0 \le s \le 500$. A downward parabola starting at $(0, 432)$, peaking at $(1.5, 468)$ and meeting the ground at $t \approx 6.9$.

```plot
{ "title": "Figure 5 — s(t) = −16t² + 48t + 432", "width": 460, "height": 300, "xRange": [0, 8], "yRange": [0, 500], "xStep": 1, "yStep": 100, "xLabel": "t", "yLabel": "s",
  "curves": [{"fn": "-16*x*x + 48*x + 432", "domain": [0, 6.908], "color": "#b04a2f", "width": 2}],
  "points": [{"x": 0, "y": 432, "label": "(0, 432)"}, {"x": 1.5, "y": 468, "label": "max at t = 1.5"}, {"x": 6.908, "y": 0, "label": "t ≈ 6.9"}] }
```

> **Note (margin).** The graph agrees with the algebra: the peak is at $1.5$ s (height $468$ ft) and the ball hits the ground at about $6.9$ s.

**Sanity check worth keeping.** The ball rises for 1.5 s, but it falls for about 5.4 s, because it has to fall the extra 432 ft of the cliff as well as the 36 ft it climbed. Asymmetric times are a good sign you have the initial height in the right place.

---

## Summary

- An antiderivative of $f$ on an interval is any $F$ with $F' = f$; all of them are $F + C$ (Theorem 1), a family of vertical translates.
- Table 2 is the differentiation table read backwards; antidifferentiation is linear, so rewrite expressions as sums of table entries first.
- The power rule $x^n \mapsto x^{n+1}/(n+1)$ fails only at $n = -1$, where the answer is $\ln|x|$, with a separate constant on each side of $0$.
- Each antidifferentiation adds one constant; each initial or boundary condition removes one.
- From a graph of $f$: signs of $f$ give where $F$ rises and falls, zeros of $f$ give extrema of $F$, extrema of $f$ give inflection points of $F$.
- Motion: $a \to v \to s$ by two antidifferentiations, with $v(0)$ and $s(0)$ as the constants.

---

*End of Unit 1 of Section 4.9. Unit 2 gives the exercises.*
