# Section 4.2 — The Mean Value Theorem

*Covers pp. 280–285 of the book (PDF pp. 308–313). Rolle's Theorem, the Mean Value Theorem and its geometric and physical meaning, and the first big payoff: a function with zero derivative on an interval is constant. Examples 1–6.*

---

Section 4.1 told you *where* extreme values can hide. This section supplies the theorem that quietly powers almost everything else in Chapter 4: the increasing/decreasing test (4.3), the concavity test, L'Hospital's Rule (4.4, via a cousin of the MVT), error bounds in approximation, and — in Chapter 5 — the Fundamental Theorem of Calculus. Stewart builds it in two steps: first a special case (Rolle), then the general statement (Lagrange).

## Rolle's Theorem

> **Rolle's Theorem.** Suppose $f$ satisfies three hypotheses:
>
> 1. $f$ is continuous on the closed interval $[a, b]$.
> 2. $f$ is differentiable on the open interval $(a, b)$.
> 3. $f(a) = f(b)$.
>
> Then there is a number $c$ in $(a, b)$ such that $f'(c) = 0$.

Read the hypotheses carefully, because exercises love to break exactly one of them:

- **Continuity on the closed interval** is what lets us use the Extreme Value Theorem (Section 4.1). Without it the function could jump and never level off.
- **Differentiability on the open interval** is what lets us use Fermat's Theorem. A sharp corner (think $|x|$) can be a maximum without having a horizontal tangent. Notice the endpoints are excused: the function only needs one-sided behaviour there.
- **Equal endpoint values** is what forces the extreme value to occur *inside* the interval rather than at an end.

A historical aside from the margin: Michel Rolle (1652–1719) published the result in 1691, and was at first a loud critic of the new calculus before coming round to it — a nice reminder that the foundations you are learning were contested.

Before proving it, look at typical functions that satisfy all three hypotheses. In each case there is at least one point $(c, f(c))$ where the tangent line is horizontal.

> **Figure 1 — Four functions satisfying Rolle's hypotheses.** Four small graphs, each on an interval $[a, b]$ with $f(a) = f(b)$. (a) A curve that rises, turns, falls and turns again, with horizontal tangents at two numbers $c_1$ and $c_2$. (b) A single hump: the curve rises above the endpoint level and comes back down, with one horizontal tangent at $c$ (a maximum). (c) A curve with both a maximum at $c_1$ and a minimum at $c_2$. (d) A single valley: the curve dips below the endpoint level, horizontal tangent at the minimum $c$. Here I draw them with $a = 1$, $b = 5$ and endpoint height 2.

```plot
{ "title": "Figure 1(a) — two horizontal tangents", "width": 300, "height": 220, "xRange": [0, 6], "yRange": [0, 4],
  "curves": [{"fn": "2 + 0.9*sin(PI*(x-1)/2)", "domain": [1, 5]}],
  "points": [{"x": 1, "y": 2, "label": "a"}, {"x": 5, "y": 2, "label": "b"}, {"x": 2, "y": 2.9, "label": "c₁"}, {"x": 4, "y": 1.1, "label": "c₂"}],
  "lines": [{"type": "horizontal", "y": 2.9, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": 1.1, "color": "#888", "dash": "4 4"}] }
```

```plot
{ "title": "Figure 1(b) — one maximum", "width": 300, "height": 220, "xRange": [0, 6], "yRange": [0, 4],
  "curves": [{"fn": "2 + 0.3*(x-1)*(5-x)", "domain": [1, 5]}],
  "points": [{"x": 1, "y": 2, "label": "a"}, {"x": 5, "y": 2, "label": "b"}, {"x": 3, "y": 3.2, "label": "c"}],
  "lines": [{"type": "horizontal", "y": 3.2, "color": "#888", "dash": "4 4"}] }
```

```plot
{ "title": "Figure 1(c) — a maximum and a minimum", "width": 300, "height": 220, "xRange": [0, 6], "yRange": [0, 4],
  "curves": [{"fn": "2 + 0.4*(x-1)*(x-3)*(x-5)", "domain": [1, 5]}],
  "points": [{"x": 1, "y": 2, "label": "a"}, {"x": 5, "y": 2, "label": "b"}, {"x": 1.845, "y": 3.232, "label": "c₁"}, {"x": 4.155, "y": 0.768, "label": "c₂"}] }
```

```plot
{ "title": "Figure 1(d) — one minimum", "width": 300, "height": 220, "xRange": [0, 6], "yRange": [0, 4],
  "curves": [{"fn": "2 - 0.3*(x-1)*(5-x)", "domain": [1, 5]}],
  "points": [{"x": 1, "y": 2, "label": "a"}, {"x": 5, "y": 2, "label": "b"}, {"x": 3, "y": 0.8, "label": "c"}],
  "lines": [{"type": "horizontal", "y": 0.8, "color": "#888", "dash": "4 4"}] }
```

**Proof.** Split into three cases (Stewart's margin note: *take cases*).

*Case I: $f(x) = k$, a constant.* Then $f'(x) = 0$ everywhere, so any $c$ in $(a, b)$ works.

*Case II: $f(x) > f(a)$ for some $x$ in $(a, b)$* (as in Figure 1(b) or (c)). By hypothesis 1 the Extreme Value Theorem applies, so $f$ attains a maximum value somewhere on $[a, b]$. That maximum is bigger than $f(a) = f(b)$, so it cannot occur at either endpoint; it occurs at some $c$ in the open interval $(a, b)$. Then $f$ has a local maximum at $c$, and by hypothesis 2 $f$ is differentiable there, so Fermat's Theorem gives $f'(c) = 0$.

*Case III: $f(x) < f(a)$ for some $x$ in $(a, b)$* (as in Figure 1(c) or (d)). Same argument with "minimum" in place of "maximum": the EVT gives a minimum on $[a, b]$, it is below the endpoint value so it sits at some $c$ in $(a, b)$, and Fermat gives $f'(c) = 0$. $\blacksquare$

Notice how the proof is just two earlier theorems glued together: **EVT** (existence of an extreme) + **Fermat** (an interior extreme with a derivative has a horizontal tangent). The three hypotheses of Rolle are exactly what those two theorems need.

### Example 1 — Rolle's Theorem for motion

Apply Rolle's Theorem to the position function $s = f(t)$ of a moving object.

*Solution.* If the object occupies the same position at two different times $t = a$ and $t = b$, then $f(a) = f(b)$. Position functions are continuous and differentiable, so Rolle's Theorem produces a time $t = c$ strictly between $a$ and $b$ at which $f'(c) = 0$ — the velocity is zero at that instant. A ball thrown straight up and caught at the same height is the classic picture: at the top of its flight it is momentarily at rest.

### Example 2 — Exactly one real root

Prove that the equation $x^3 + x - 1 = 0$ has exactly one real root.

*Solution.* "Exactly one" means two separate claims: **at least one** and **at most one**. Different tools handle each.

*Existence (Intermediate Value Theorem, 2.5.10).* Let $f(x) = x^3 + x - 1$. Then $f(0) = -1 < 0$ and $f(1) = 1 > 0$. As a polynomial, $f$ is continuous, so the IVT gives a number $c$ between 0 and 1 with $f(c) = 0$. So there is a root.

*Uniqueness (Rolle, by contradiction).* Suppose there were two roots $a < b$. Then $f(a) = 0 = f(b)$, and since $f$ is a polynomial it is continuous on $[a, b]$ and differentiable on $(a, b)$. Rolle's Theorem then gives a $c$ in $(a, b)$ with $f'(c) = 0$. But
$$f'(x) = 3x^2 + 1 \ge 1 \quad \text{for all } x$$
because $x^2 \ge 0$. So $f'$ is never zero — a contradiction. Hence the equation cannot have two real roots, and together with existence it has exactly one.

The template is worth memorising: **IVT for "at least one", Rolle for "at most one"**. More generally, if $f'$ is never zero, $f$ has at most one root; if $f'$ has at most $k$ roots, $f$ has at most $k + 1$ (Exercises 19–22 push on this).

> **Figure 2 — $f(x) = x^3 + x - 1$.** The graph in the viewing rectangle $[-2, 2]$ by $[-3, 2]$. The curve increases throughout, crossing the $x$-axis once, between 0 and 1 (near $x \approx 0.68$). Stewart's margin remark: however much you enlarge the window, you will never find a second $x$-intercept — Rolle's Theorem guarantees it.

```plot
{ "title": "Figure 2 — y = x³ + x − 1", "width": 420, "height": 300, "xRange": [-2, 2], "yRange": [-3, 2],
  "curves": [{"fn": "x^3 + x - 1"}],
  "points": [{"x": 0.6823, "y": 0, "label": "root ≈ 0.68"}, {"x": 0, "y": -1, "style": "open", "label": "(0, −1)"}] }
```

## The Mean Value Theorem

Rolle's Theorem is the special case where the chord joining the endpoints is horizontal. Tilt the picture and you get the main result, first stated by Joseph-Louis Lagrange.

> **The Mean Value Theorem.** Suppose $f$ satisfies:
>
> 1. $f$ is continuous on the closed interval $[a, b]$.
> 2. $f$ is differentiable on the open interval $(a, b)$.
>
> Then there is a number $c$ in $(a, b)$ such that
> $$f'(c) = \frac{f(b) - f(a)}{b - a} \tag{1}$$
> or, equivalently,
> $$f(b) - f(a) = f'(c)\,(b - a) \tag{2}$$

Here $a$ and $b$ are the endpoints of the interval, $f(b) - f(a)$ is the total change in the function, $b - a$ is the length of the interval, and $c$ is some (unspecified) interior number. Form (1) is the "slopes" version; form (2) is the "increments" version, and it is form (2) you will use most in proofs, because it converts a difference of function values into a derivative times a difference of inputs.

> **Note — existence theorems.** Like the IVT, the EVT and Rolle's Theorem, the MVT is an *existence theorem*: it guarantees a number with a certain property but gives no recipe for finding it. In most applications you never need to know $c$ — only that it exists and lies between $a$ and $b$.

### Geometric meaning

Let $A(a, f(a))$ and $B(b, f(b))$ be the endpoints of the graph. The slope of the secant line $AB$ is
$$m_{AB} = \frac{f(b) - f(a)}{b - a} \tag{3}$$
which is exactly the right side of Equation 1. Since $f'(c)$ is the slope of the tangent at $(c, f(c))$, the MVT says: **somewhere strictly between $A$ and $B$ there is a point $P$ where the tangent line is parallel to the secant line $AB$.** Slide a ruler parallel to $AB$ until it last touches the curve — that touching point is a $P$.

> **Figure 3 — One point of parallel tangency.** A smooth, concave-down curve from $A(a, f(a))$ down to the lower point $B(b, f(b))$, the secant $AB$ drawn, and a point $P(c, f(c))$ near the top of the arch whose tangent line is parallel to $AB$. Drawn here with $f(x) = -\tfrac14 x^2 + 1.2x + 1$ on $[1, 5]$: the secant slope is $-0.3$ and the parallel tangent touches at $c = 3$.

```plot
{ "title": "Figure 3 — tangent at P parallel to secant AB", "width": 460, "height": 300, "xRange": [0, 6], "yRange": [0, 3.5],
  "curves": [{"fn": "-0.25*x*x + 1.2*x + 1", "domain": [1, 5], "label": "y = f(x)"},
             {"fn": "1.95 - 0.3*(x-1)", "domain": [0.5, 5.5], "color": "#888"},
             {"fn": "2.35 - 0.3*(x-3)", "domain": [1, 5], "color": "#b04a2f"}],
  "points": [{"x": 1, "y": 1.95, "label": "A(a, f(a))"}, {"x": 5, "y": 0.75, "label": "B(b, f(b))"}, {"x": 3, "y": 2.35, "label": "P(c, f(c))"}],
  "lines": [{"type": "vertical", "x": 3, "color": "#bbb", "dash": "4 4"}] }
```

> **Figure 4 — Two points of parallel tangency.** A curve that rises from $A$, levels off, dips and rises again to the higher point $B$. There are two points $P_1$ (at $c_1$) and $P_2$ (at $c_2$) whose tangents are parallel to $AB$. Drawn with $f(x) = 0.2(x-3)^3 - 0.8(x-3) + 3 + 0.3(x-1)$ on $[1, 5]$: secant slope $0.3$, and $f'(x) = 0.3$ at $c = 3 \pm 2/\sqrt3$, i.e. $c_1 \approx 1.85$, $c_2 \approx 4.15$. The MVT promises *at least* one such $c$, not exactly one.

```plot
{ "title": "Figure 4 — two values of c", "width": 460, "height": 300, "xRange": [0, 6], "yRange": [2, 5],
  "curves": [{"fn": "0.2*(x-3)^3 - 0.8*(x-3) + 3 + 0.3*(x-1)", "domain": [1, 5]},
             {"fn": "3 + 0.3*(x-1)", "domain": [0.5, 5.5], "color": "#888"},
             {"fn": "3.8695 + 0.3*(x-1.8453)", "domain": [0.6, 3.2], "color": "#b04a2f"},
             {"fn": "3.3305 + 0.3*(x-4.1547)", "domain": [2.8, 5.5], "color": "#b04a2f"}],
  "points": [{"x": 1, "y": 3, "label": "A"}, {"x": 5, "y": 4.2, "label": "B"}, {"x": 1.8453, "y": 3.8695, "label": "P₁"}, {"x": 4.1547, "y": 3.3305, "label": "P₂"}] }
```

### Proof of the MVT

The trick: subtract off the secant line, so the new function has equal endpoint values, then apply Rolle. Using (3), the secant line $AB$ is
$$y - f(a) = \frac{f(b) - f(a)}{b - a}\,(x - a) \qquad\text{or}\qquad y = f(a) + \frac{f(b) - f(a)}{b - a}\,(x - a)$$
Define $h$ as the vertical distance from the secant line up to the curve (Figure 5):
$$h(x) = f(x) - f(a) - \frac{f(b) - f(a)}{b - a}\,(x - a) \tag{4}$$

> **Figure 5 — The auxiliary function h.** The graph of $y = f(x)$ and the secant line from $A$ to $B$, with a vertical segment at a typical $x$ joining the line, at height $f(a) + \frac{f(b)-f(a)}{b-a}(x-a)$, to the curve at height $f(x)$. The length of that segment is $h(x)$. Shaded below: the gap between curve and secant, which closes up at both ends — that is why $h(a) = h(b) = 0$.

```plot
{ "title": "Figure 5 — h(x) = curve minus secant", "width": 460, "height": 300, "xRange": [0, 6], "yRange": [0, 3.5],
  "fills": [{"fn": "-0.25*x*x + 1.2*x + 1", "fn2": "1.95 - 0.3*(x-1)", "domain": [1, 5]}],
  "curves": [{"fn": "-0.25*x*x + 1.2*x + 1", "domain": [1, 5], "label": "y = f(x)"},
             {"fn": "1.95 - 0.3*(x-1)", "domain": [1, 5], "color": "#888"}],
  "points": [{"x": 1, "y": 1.95, "label": "A"}, {"x": 5, "y": 0.75, "label": "B"}, {"x": 2, "y": 2.4, "label": "f(x)"}, {"x": 2, "y": 1.65}],
  "arrows": [{"from": [2, 1.65], "to": [2, 2.4], "color": "#b04a2f", "label": "h(x)"}] }
```

Check Rolle's three hypotheses for $h$:

1. $h$ is continuous on $[a, b]$: it is $f$ plus a first-degree polynomial, and both are continuous.
2. $h$ is differentiable on $(a, b)$, for the same reason. Directly from (4),
$$h'(x) = f'(x) - \frac{f(b) - f(a)}{b - a}$$
(the quantities $f(a)$ and $\frac{f(b) - f(a)}{b - a}$ are just constants).
3. At the endpoints,
$$h(a) = f(a) - f(a) - \frac{f(b) - f(a)}{b - a}(a - a) = 0$$
$$h(b) = f(b) - f(a) - \frac{f(b) - f(a)}{b - a}(b - a) = f(b) - f(a) - [f(b) - f(a)] = 0$$
so $h(a) = h(b)$.

Rolle's Theorem gives $c$ in $(a, b)$ with $h'(c) = 0$, i.e.
$$0 = h'(c) = f'(c) - \frac{f(b) - f(a)}{b - a} \quad\Longrightarrow\quad f'(c) = \frac{f(b) - f(a)}{b - a}. \qquad \blacksquare$$

The idea of "subtract a simple function to reduce to a known case" recurs constantly — Cauchy's Mean Value Theorem (used for L'Hospital's Rule in 4.4) and Taylor's remainder estimate (Chapter 11) are proved the same way.

> **Lagrange and the Mean Value Theorem (margin biography).** Joseph-Louis Lagrange (1736–1813), born in Italy to a French father and Italian mother, was a child prodigy who became a professor in Turin at 19. He contributed to number theory, the theory of functions and equations, and analytical and celestial mechanics — including using calculus to study the stability of the solar system. He succeeded Euler at the Berlin Academy at Frederick the Great's invitation, later moved to Paris at Louis XVI's invitation, and taught at the École Polytechnique; by Stewart's account a kind, quiet man devoted to science.

### Example 3 — Finding c for a specific function

Illustrate the MVT with $f(x) = x^3 - x$, $a = 0$, $b = 2$.

*Solution.* As a polynomial, $f$ is continuous and differentiable everywhere, in particular continuous on $[0, 2]$ and differentiable on $(0, 2)$. So the MVT guarantees a $c$ in $(0, 2)$ with
$$f(2) - f(0) = f'(c)(2 - 0).$$
Compute the pieces: $f(2) = 8 - 2 = 6$, $f(0) = 0$, and $f'(x) = 3x^2 - 1$. The equation becomes
$$6 = (3c^2 - 1)\cdot 2 = 6c^2 - 2,$$
so $6c^2 = 8$, $c^2 = \tfrac43$, and $c = \pm 2/\sqrt3$. Only the positive value lies in $(0, 2)$, so
$$c = \frac{2}{\sqrt3} \approx 1.155.$$
The step people forget is the last one: **always discard solutions outside the open interval.**

> **Figure 6 — The MVT for $y = x^3 - x$ on $[0, 2]$.** The curve from $O(0, 0)$ to $B(2, 6)$, the secant line $OB$ (slope 3, i.e. $y = 3x$), and the tangent at $x = c = 2/\sqrt3$, which is parallel to $OB$.

```plot
{ "title": "Figure 6 — y = x³ − x, secant OB and the parallel tangent", "width": 440, "height": 320, "xRange": [-0.5, 2.5], "yRange": [-1, 7],
  "curves": [{"fn": "x^3 - x", "domain": [-0.5, 2.2], "label": "y = x³ − x"},
             {"fn": "3*x", "domain": [0, 2], "color": "#888"},
             {"fn": "0.3849 + 3*(x - 1.1547)", "domain": [0.4, 2.2], "color": "#b04a2f"}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 2, "y": 6, "label": "B(2, 6)"}, {"x": 1.1547, "y": 0.3849, "label": "c = 2/√3"}] }
```

### Example 4 — Average velocity equals instantaneous velocity

*Solution / discussion.* For an object moving on a line with position $s = f(t)$, the average velocity from $t = a$ to $t = b$ is
$$\frac{f(b) - f(a)}{b - a},$$
while the velocity at $t = c$ is $f'(c)$. Equation 1 says that at some instant $c$ between $a$ and $b$ the instantaneous velocity equals the average velocity. If a car covers 180 km in 2 hours, its average speed is 90 km/h, so at least once the speedometer read exactly 90 km/h. (This is the logic behind "average-speed" traffic cameras: two time-stamped photos prove you were, at some moment, doing at least the average speed.)

In general: **the MVT says there is a point where the instantaneous rate of change equals the average rate of change over the interval.** In economics language: if revenue rose by \$12k over 4 months, at some moment the marginal growth rate was exactly \$3k per month.

### Example 5 — Bounding a function from a bound on its derivative

The real power of the MVT is that it lets you learn about $f$ from information about $f'$. Suppose $f(0) = -3$ and $f'(x) \le 5$ for all $x$. How large can $f(2)$ possibly be?

*Solution.* We are told $f$ is differentiable everywhere, hence also continuous everywhere, so the MVT applies on $[0, 2]$: there is a $c$ with
$$f(2) - f(0) = f'(c)(2 - 0),$$
that is,
$$f(2) = f(0) + 2f'(c) = -3 + 2f'(c).$$
Since $f'(x) \le 5$ for every $x$, in particular $f'(c) \le 5$; multiplying by 2 gives $2f'(c) \le 10$. Hence
$$f(2) = -3 + 2f'(c) \le -3 + 10 = 7.$$
The largest possible value of $f(2)$ is $7$ (attained by the line $f(x) = 5x - 3$).

This "speed limit" argument is the prototype of every error bound you will meet: in Newton's method, in Taylor remainders, and in numerical finance, where the sensitivity (derivative) of a price to an input bounds how far the price can move when the input changes. The general inequality is
$$|f(b) - f(a)| \le M\,|b - a| \quad\text{whenever } |f'(x)| \le M \text{ between } a \text{ and } b,$$
where $M$ is a bound on the size of the derivative, and $a$, $b$ are any two inputs.

## Consequences: zero derivative means constant

The MVT can be used to prove basic facts of differential calculus that might seem "obvious" but actually need proof. Here is the first; more follow in Section 4.3.

> **Theorem 5.** If $f'(x) = 0$ for all $x$ in an interval $(a, b)$, then $f$ is constant on $(a, b)$.

**Proof.** Take any two numbers $x_1 < x_2$ in $(a, b)$. Because $f$ is differentiable on $(a, b)$, it is differentiable on $(x_1, x_2)$ and continuous on $[x_1, x_2]$. The MVT on $[x_1, x_2]$ gives a $c$ with $x_1 < c < x_2$ and
$$f(x_2) - f(x_1) = f'(c)(x_2 - x_1). \tag{6}$$
But $f'(c) = 0$, so (6) becomes $f(x_2) - f(x_1) = 0$, i.e. $f(x_2) = f(x_1)$. Since $x_1$ and $x_2$ were arbitrary, $f$ takes the same value everywhere in $(a, b)$: it is constant. $\blacksquare$

Why is this not trivial? Because "derivative zero" is a statement about each point *in isolation* (a limit at each point), while "constant" is a statement linking *different* points. The MVT is the bridge between local and global information.

> **Corollary 7.** If $f'(x) = g'(x)$ for all $x$ in an interval $(a, b)$, then $f - g$ is constant on $(a, b)$; that is, $f(x) = g(x) + c$ where $c$ is a constant.

**Proof.** Let $F(x) = f(x) - g(x)$. Then
$$F'(x) = f'(x) - g'(x) = 0$$
for all $x$ in $(a, b)$, so by Theorem 5, $F$ is constant; that is, $f - g$ is constant. $\blacksquare$

Corollary 7 is the reason antiderivatives are unique "up to $+C$" — it underlies Section 4.9 and the whole of integration in Chapter 5. When you write $\int 2x\,dx = x^2 + C$, Corollary 7 is the theorem that says there is nothing else you could have missed.

> **Note — the interval matters.** Care is needed when applying Theorem 5. Let
> $$f(x) = \frac{x}{|x|} = \begin{cases} 1 & \text{if } x > 0 \\ -1 & \text{if } x < 0 \end{cases}$$
> The domain is $D = \{x \mid x \neq 0\}$ and $f'(x) = 0$ for every $x$ in $D$, yet $f$ is obviously not constant. There is no contradiction: $D$ is not an interval. What *is* true is that $f$ is constant on $(0, \infty)$ and constant on $(-\infty, 0)$ — separately, with different constants.

> **Figure (Note) — $f(x) = x/|x|$.** Two horizontal rays: $y = 1$ for $x > 0$ and $y = -1$ for $x < 0$, each with an open circle at $x = 0$. Derivative zero everywhere on the domain, but the function jumps across the gap.

```plot
{ "title": "f(x) = x/|x| — zero derivative, not constant", "width": 420, "height": 240, "xRange": [-3, 3], "yRange": [-2, 2],
  "curves": [{"piecewise": [{"fn": "-1", "domain": [-3, 0], "endpoints": ["closed", "open"]},
                            {"fn": "1", "domain": [0, 3], "endpoints": ["open", "closed"]}]}] }
```

This trap reappears in integration: an antiderivative of $1/x$ is $\ln|x| + C_1$ for $x > 0$ and $\ln|x| + C_2$ for $x < 0$, with possibly *different* constants on each piece.

### Example 6 — An identity proved by differentiation

Prove the identity $\tan^{-1} x + \cot^{-1} x = \pi/2$.

*Solution.* Calculus is not essential here (a right-triangle argument works), but the calculus proof is very short. Let $f(x) = \tan^{-1} x + \cot^{-1} x$. Using the derivatives from Section 3.5,
$$f'(x) = \frac{1}{1 + x^2} - \frac{1}{1 + x^2} = 0$$
for all $x$. The domain is all of $\mathbb{R}$, an interval, so by Theorem 5 $f(x) = C$, a constant. To find $C$, evaluate at a convenient point — $x = 1$, where both inverse functions are known exactly:
$$C = f(1) = \tan^{-1} 1 + \cot^{-1} 1 = \frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2}.$$
Therefore $\tan^{-1} x + \cot^{-1} x = \pi/2$.

The method — **show the derivative is zero, check the domain is an interval, then pin down the constant at one convenient point** — is exactly what Exercises 32 and 33 ask for. Watch the interval condition: in Exercise 33 the domain is $x \ge 0$, and in Exercise 32 the restriction $x \ge 0$ is essential.

---

*End of Unit 1 of Section 4.2. Unit 2 gives Exercises 1–36.*
