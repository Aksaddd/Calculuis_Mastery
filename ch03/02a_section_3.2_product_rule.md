# Section 3.2 — The Product and Quotient Rules (Part A): The Product Rule

*Covers pp. 183–185 of the book (PDF pp. 211–213), from the start of Section 3.2 (mid-page 183, right after the Applied Project "Building a Better Roller Coaster") down to the heading "The Quotient Rule." Why the "obvious" guess $(fg)' = f'g'$ fails, the rectangle picture that discovers the correct rule, its proof, and Examples 1–3.*

---

## Section 3.2 — The Product and Quotient Rules

The formulas of this section enable us to differentiate new functions formed from old functions by **multiplication** or **division**.

**Where we stand.** Section 3.1 gave us the Constant, Power, Constant Multiple, Sum and Difference Rules, and $\frac{d}{dx}(e^x) = e^x$. Those rules handle anything built by *adding* and *scaling* known functions. But most functions you meet in practice are built by *multiplying* or *dividing*: $xe^x$, $\sqrt{t}\,(a + bt)$, $\dfrac{x^2 + x - 2}{x^3 + 6}$, revenue $=$ price $\times$ quantity, a ratio of two growing quantities. Without the rules of this section we would have to go back to the limit definition every time.

---

## The Product Rule

*Margin icon (p. 183): the "warning" symbol — a common mistake follows.*

By analogy with the Sum and Difference Rules, one might be tempted to guess, as Leibniz did three centuries ago, that the derivative of a product is the product of the derivatives. We can see, however, that this guess is wrong by looking at a particular example. Let $f(x) = x$ and $g(x) = x^2$. Then the Power Rule gives $f'(x) = 1$ and $g'(x) = 2x$. But $(fg)(x) = x^3$, so $(fg)'(x) = 3x^2$. Thus

$$(fg)' \neq f'g'$$

(Here $f'g'$ would be $1 \cdot 2x = 2x$, which is not $3x^2$.) The correct formula was discovered by Leibniz (soon after his false start) and is called the **Product Rule**.

**Why the guess is even dimensionally wrong.** Think of $f$ as a length in meters and $g$ as a length in meters, both depending on time $x$ in seconds. Then $fg$ is an area (m²) and $(fg)'$ is in m²/s. But $f'g'$ is in (m/s)(m/s) = m²/s². The units don't match, so $f'g'$ can't possibly be the rate of change of the area. The correct rule must have terms like $f \cdot g'$ (m · m/s = m²/s): one factor differentiated, the other left alone.

### Discovering the rule: the rectangle picture

Before stating the Product Rule, let's see how we might discover it. We start by assuming that $u = f(x)$ and $v = g(x)$ are both positive differentiable functions. Then we can interpret the product $uv$ as an area of a rectangle (see Figure 1). If $x$ changes by an amount $\Delta x$, then the corresponding changes in $u$ and $v$ are

$$\Delta u = f(x + \Delta x) - f(x) \qquad \Delta v = g(x + \Delta x) - g(x)$$

where:
- $x$ is the input variable and $\Delta x$ is a small change in it;
- $u = f(x)$ and $v = g(x)$ are the two factors (the side lengths of the rectangle);
- $\Delta u$ and $\Delta v$ are the resulting changes in the two side lengths.

The new value of the product, $(u + \Delta u)(v + \Delta v)$, can be interpreted as the area of the large rectangle in Figure 1 (provided that $\Delta u$ and $\Delta v$ happen to be positive).

> **Figure 1 — The geometry of the Product Rule.** A large rectangle with horizontal side $u + \Delta u$ (the bottom edge is labelled $u$ for the long part and $\Delta u$ for the short part on the right) and vertical side $v + \Delta v$ (the left edge is labelled $v$ for the tall part and $\Delta v$ for the thin strip on top). Internal lines split it into four pieces:
> - the big white lower-left rectangle, labelled $uv$ (the original area);
> - a thin pink strip along the top, labelled $u\,\Delta v$;
> - a thin blue strip along the right side, labelled $v\,\Delta u$;
> - a tiny purple corner square at the top right, labelled $\Delta u\,\Delta v$.
>
> The three shaded pieces together are the change in area $\Delta(uv)$. Caption: *The geometry of the Product Rule.*

```plot
{
  "title": "Figure 1 — the geometry of the Product Rule",
  "width": 460, "height": 320,
  "xRange": [-0.6, 4.6], "yRange": [-0.6, 3.3],
  "xStep": 10, "yStep": 10,
  "xLabel": "", "yLabel": "",
  "fills": [
    {"polygon": [[0, 2], [3, 2], [3, 2.8], [0, 2.8]], "color": "#e07ab0", "opacity": 0.35},
    {"polygon": [[3, 0], [4, 0], [4, 2], [3, 2]], "color": "#4fb3e0", "opacity": 0.35},
    {"polygon": [[3, 2], [4, 2], [4, 2.8], [3, 2.8]], "color": "#8a5cc2", "opacity": 0.45}
  ],
  "curves": [
    {"data": [[0, 0], [4, 0], [4, 2.8], [0, 2.8], [0, 0]], "mode": "line", "color": "#1f2430", "width": 1.6},
    {"data": [[0, 2], [4, 2]], "mode": "line", "color": "#1f2430", "width": 1.2},
    {"data": [[3, 0], [3, 2.8]], "mode": "line", "color": "#1f2430", "width": 1.2}
  ],
  "annotations": [
    {"x": 1.3, "y": 1, "text": "uv", "color": "#1f2430"},
    {"x": 1.2, "y": 2.35, "text": "u Δv", "color": "#a3125a"},
    {"x": 3.15, "y": 1, "text": "v Δu", "color": "#1a6f99"},
    {"x": 3.08, "y": 2.35, "text": "Δu Δv", "color": "#5b2f94"},
    {"x": 1.4, "y": -0.3, "text": "u", "color": "#1f2430"},
    {"x": 3.35, "y": -0.3, "text": "Δu", "color": "#1f2430"},
    {"x": -0.45, "y": 1, "text": "v", "color": "#1f2430"},
    {"x": -0.5, "y": 2.35, "text": "Δv", "color": "#1f2430"}
  ],
  "caption": "Old area uv; new area (u + Δu)(v + Δv). The change is the three shaded pieces."
}
```

The change in the area of the rectangle is

$$\tag{1} \Delta(uv) = (u + \Delta u)(v + \Delta v) - uv = u\,\Delta v + v\,\Delta u + \Delta u\,\Delta v$$

$$= \text{the sum of the three shaded areas}$$

(Expanding: $(u + \Delta u)(v + \Delta v) = uv + u\,\Delta v + v\,\Delta u + \Delta u\,\Delta v$; subtracting $uv$ leaves the three extra pieces.)

If we divide by $\Delta x$, we get

$$\frac{\Delta(uv)}{\Delta x} = u\,\frac{\Delta v}{\Delta x} + v\,\frac{\Delta u}{\Delta x} + \Delta u\,\frac{\Delta v}{\Delta x}$$

*Margin note: Recall that in Leibniz notation the definition of a derivative can be written as*
$$\frac{dy}{dx} = \lim_{\Delta x \to 0}\frac{\Delta y}{\Delta x}$$

If we now let $\Delta x \to 0$, we get the derivative of $uv$:

$$\frac{d}{dx}(uv) = \lim_{\Delta x \to 0}\frac{\Delta(uv)}{\Delta x} = \lim_{\Delta x \to 0}\left(u\,\frac{\Delta v}{\Delta x} + v\,\frac{\Delta u}{\Delta x} + \Delta u\,\frac{\Delta v}{\Delta x}\right)$$

$$= u\lim_{\Delta x \to 0}\frac{\Delta v}{\Delta x} + v\lim_{\Delta x \to 0}\frac{\Delta u}{\Delta x} + \left(\lim_{\Delta x \to 0}\Delta u\right)\left(\lim_{\Delta x \to 0}\frac{\Delta v}{\Delta x}\right)$$

$$= u\,\frac{dv}{dx} + v\,\frac{du}{dx} + 0 \cdot \frac{dv}{dx}$$

$$\tag{2} \frac{d}{dx}(uv) = u\,\frac{dv}{dx} + v\,\frac{du}{dx}$$

(Notice that $\Delta u \to 0$ as $\Delta x \to 0$ since $f$ is differentiable and therefore continuous.)

**Why each step is legal.**
- $u$ and $v$ do not depend on $\Delta x$ (they are the values at the fixed point $x$), so they come out of the limits as constants — Limit Laws 3 and 4 of Section 2.3.
- The limit of a sum is the sum of the limits and the limit of a product is the product of the limits, *provided each limit exists*. Here $\lim \Delta v/\Delta x = dv/dx$ and $\lim \Delta u/\Delta x = du/dx$ exist because $f$ and $g$ are differentiable.
- $\lim_{\Delta x \to 0}\Delta u = \lim_{\Delta x \to 0}[f(x + \Delta x) - f(x)] = 0$ is exactly the statement that $f$ is continuous at $x$ — which is guaranteed by Theorem 4 of Section 2.8 (differentiable $\Rightarrow$ continuous). **That is the one place the proof needs more than algebra.**

**The geometric meaning of the vanishing corner.** In Figure 1 the two strips $u\,\Delta v$ and $v\,\Delta u$ are *first-order* small (proportional to $\Delta x$), while the corner $\Delta u\,\Delta v$ is *second-order* small (proportional to $(\Delta x)^2$). After dividing by $\Delta x$, the strips survive and the corner shrinks to nothing. The Product Rule is literally "the two strips."

Although we started by assuming (for the geometric interpretation) that all the quantities are positive, we notice that Equation 1 is always true. (The algebra is valid whether $u$, $v$, $\Delta u$, and $\Delta v$ are positive or negative.) So we have proved Equation 2, known as the Product Rule, for all differentiable functions $u$ and $v$.

> **The Product Rule.** If $f$ and $g$ are both differentiable, then
> $$\frac{d}{dx}\big[f(x)\,g(x)\big] = f(x)\,\frac{d}{dx}\big[g(x)\big] + g(x)\,\frac{d}{dx}\big[f(x)\big]$$

*Margin note — in prime notation:*

$$(fg)' = fg' + gf'$$

where $f$ and $g$ are the two differentiable factors, $f'$ and $g'$ their derivatives, and $(fg)'$ the derivative of their product, all evaluated at the same $x$.

In words, the Product Rule says that ***the derivative of a product of two functions is the first function times the derivative of the second function plus the second function times the derivative of the first function.***

**Memory device.** "Differentiate one factor at a time, leave the other alone, and add." This version generalizes instantly: for three factors, $(fgh)' = f'gh + fg'h + fgh'$ (Exercise 55), and for $n$ factors you get $n$ terms, each with exactly one factor differentiated. Order doesn't matter in the Product Rule ($fg' + gf' = f'g + fg'$), which is *not* true of the Quotient Rule — keep that in mind for Part B.

**Common traps.**
1. **Writing $(fg)' = f'g'$.** The Leibniz error. Check against $x \cdot x^2$ any time you doubt yourself.
2. **Forgetting one term.** Both factors change, so both must be differentiated (one at a time).
3. **Using the Product Rule when a constant is a factor.** $(5x^3)'$ is just the Constant Multiple Rule; the Product Rule gives the same answer ($5 \cdot 3x^2 + x^3 \cdot 0$) but with extra work.

**Application — the rate of change of revenue (and of a position's value).** If a firm sells $q(t)$ units at price $p(t)$, revenue is $R = pq$ and

$$R'(t) = p(t)\,q'(t) + q(t)\,p'(t)$$

where $R$ is revenue (dollars), $p$ the price per unit, $q$ the quantity sold, and $t$ time: revenue changes because more units are sold at today's price ($p\,q'$) and because today's units sell at a changing price ($q\,p'$). The same decomposition describes the dollar value $V = NS$ of a stock position with $N$ shares at price $S$: $dV = N\,dS + S\,dN$ (P&L from price moves plus P&L from trading). Exercise 53 does exactly this with population $\times$ per-capita income. **A quant aside:** in stochastic calculus (Itô calculus), when $u$ and $v$ are random processes like stock prices, the corner term $\Delta u\,\Delta v$ is of size $\Delta x$, not $(\Delta x)^2$, so it does *not* vanish; the Itô product rule is $d(uv) = u\,dv + v\,du + du\,dv$. The rectangle picture shows you exactly which term is the new one.

---

### Example 1 — $f(x) = xe^x$ and all its derivatives

(a) If $f(x) = xe^x$, find $f'(x)$.
(b) Find the $n$th derivative, $f^{(n)}(x)$.

***Solution.***

**(a)** By the Product Rule, with first factor $x$ and second factor $e^x$, we have

$$f'(x) = \frac{d}{dx}(xe^x) = x\,\frac{d}{dx}(e^x) + e^x\,\frac{d}{dx}(x)$$

$$= xe^x + e^x \cdot 1 = (x + 1)e^x$$

(We used $\frac{d}{dx}(e^x) = e^x$ from Section 3.1 and $\frac{d}{dx}(x) = 1$ from the Power Rule, then factored out $e^x$.)

**(b)** Using the Product Rule a second time, now with factors $x + 1$ and $e^x$, we get

$$f''(x) = \frac{d}{dx}\big[(x + 1)e^x\big] = (x + 1)\,\frac{d}{dx}(e^x) + e^x\,\frac{d}{dx}(x + 1)$$

$$= (x + 1)e^x + e^x \cdot 1 = (x + 2)e^x$$

Further applications of the Product Rule give

$$f'''(x) = (x + 3)e^x \qquad f^{(4)}(x) = (x + 4)e^x$$

In fact, each successive differentiation adds another term $e^x$, so

$$f^{(n)}(x) = (x + n)e^x$$

where $n = 1, 2, 3, \ldots$ is the order of the derivative. ∎

**Why the pattern holds (the induction step).** Suppose $f^{(k)}(x) = (x + k)e^x$ for some $k$. Then by the Product Rule

$$f^{(k+1)}(x) = (x + k)e^x + e^x \cdot 1 = (x + k + 1)e^x$$

which is the same formula with $k$ replaced by $k + 1$. Since it holds for $k = 1$, it holds for every $n$ — this is a proof by **mathematical induction** (see the Principles of Problem Solving at the end of Chapter 1). Exercise 57 asks you to do the same for $x^2e^x$, and Exercise 42 for $x/e^x = xe^{-x}$.

*Margin note: Figure 2 shows the graphs of the function $f$ of Example 1 and its derivative $f'$. Notice that $f'(x)$ is positive when $f$ is increasing and negative when $f$ is decreasing.*

> **Figure 2 — $f(x) = xe^x$ and $f'(x) = (x + 1)e^x$.** Viewing window $[-3, 1.5]$ by $[-1, 3]$. The blue curve $f$ starts just below the $x$-axis at the left, dips to a minimum of about $-0.37$ at $x = -1$, passes through the origin, and rises steeply on the right, leaving the top of the window near $x \approx 1.05$. The pink curve $f'$ starts slightly below the axis, has a shallow minimum of about $-0.14$ near $x = -2$, crosses the $x$-axis exactly at $x = -1$ (where $f$ has its minimum), and climbs more steeply than $f$, leaving the window near $x \approx 0.6$. Labels "$f$" and "$f'$" sit next to the two curves.

```plot
{
  "title": "Figure 2 — f(x) = xeˣ and f′(x) = (x + 1)eˣ",
  "width": 460, "height": 320,
  "xRange": [-3, 1.5], "yRange": [-1, 3],
  "xStep": 0.5, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x*exp(x)", "domain": [-3, 1.05], "color": "#1f9bd1", "width": 2.2, "label": "f(x) = xeˣ"},
    {"fn": "(x + 1)*exp(x)", "domain": [-3, 0.62], "color": "#c2185b", "width": 2.2, "label": "f′(x) = (x + 1)eˣ"}
  ],
  "points": [
    {"x": -1, "y": -0.3679, "style": "filled", "color": "#1f9bd1", "label": "min of f at x = −1", "labelDx": -40, "labelDy": 18},
    {"x": -1, "y": 0, "style": "open", "color": "#c2185b"}
  ],
  "lines": [
    {"type": "vertical", "x": -1, "color": "#aaa", "dash": "3 3"}
  ],
  "caption": "f′ < 0 for x < −1 (f falling), f′ = 0 at x = −1 (f's minimum), f′ > 0 for x > −1 (f rising)."
}
```

**Reading Figure 2.** This is the first payoff of having a formula for $f'$: we can locate the lowest point of $xe^x$ exactly. Solve $f'(x) = (x + 1)e^x = 0$; since $e^x > 0$ always, the only solution is $x = -1$, giving the minimum value $f(-1) = -1/e \approx -0.368$. Chapter 4 turns this observation into a method. **A probability connection:** with $x$ replaced by $-x$, the function $xe^{-x}$ ($x \geq 0$) is the density of a Gamma(2, 1) random variable (the waiting time for the second event of a rate-1 Poisson process); its derivatives come from exactly this Product Rule calculation, and its peak (the mode) is at $x = 1$.

---

### Example 2 — $f(t) = \sqrt{t}\,(a + bt)$, two ways

Differentiate the function $f(t) = \sqrt{t}\,(a + bt)$.

*Margin note: In Example 2, $a$ and $b$ are constants. It is customary in mathematics to use letters near the beginning of the alphabet to represent constants and letters near the end of the alphabet to represent variables.*

Here $t$ is the variable (with $t > 0$ for the derivative to exist), and $a$ and $b$ are fixed constants.

***Solution 1.*** Using the Product Rule, with factors $\sqrt{t}$ and $a + bt$, we have

$$f'(t) = \sqrt{t}\,\frac{d}{dt}(a + bt) + (a + bt)\,\frac{d}{dt}\big(\sqrt{t}\,\big)$$

$$= \sqrt{t} \cdot b + (a + bt) \cdot \tfrac{1}{2}t^{-1/2}$$

$$= b\sqrt{t} + \frac{a + bt}{2\sqrt{t}} = \frac{a + 3bt}{2\sqrt{t}}$$

(The last step puts everything over the common denominator $2\sqrt t$: $b\sqrt{t} = \dfrac{2bt}{2\sqrt{t}}$, and $2bt + a + bt = a + 3bt$.)

***Solution 2.*** If we first use the laws of exponents to rewrite $f(t)$, then we can proceed directly without using the Product Rule.

$$f(t) = a\sqrt{t} + bt\sqrt{t} = at^{1/2} + bt^{3/2}$$

$$f'(t) = \tfrac{1}{2}at^{-1/2} + \tfrac{3}{2}bt^{1/2}$$

which is equivalent to the answer given in Solution 1. ∎

**Checking the equivalence.** Put Solution 2 over the denominator $2\sqrt{t} = 2t^{1/2}$:

$$\tfrac{1}{2}at^{-1/2} + \tfrac{3}{2}bt^{1/2} = \frac{a}{2\sqrt t} + \frac{3bt}{2\sqrt t} = \frac{a + 3bt}{2\sqrt{t}}$$

Same answer. Being able to show two forms are equal is a real skill: textbook answers, CAS output and your own work often disagree in *form* only (Exercises 1 and 2 drill it).

Example 2 shows that it is sometimes easier to simplify a product of functions than to use the Product Rule. In Example 1, however, the Product Rule is the only possible method.

**When to multiply out first.** If both factors are powers of $x$ (or sums of them), multiply out and use the Power Rule term by term — fewer chances for error. If one factor is "a different kind of function" ($e^x$ now; $\sin x$, $\ln x$, an unknown $g(x)$ later), there is nothing to multiply out, and the Product Rule is required.

---

### Example 3 — A product with an unknown factor $g$

If $f(x) = \sqrt{x}\,g(x)$, where $g(4) = 2$ and $g'(4) = 3$, find $f'(4)$.

Here $g$ is some differentiable function we know only through two numbers: its value $g(4) = 2$ and its slope $g'(4) = 3$ at $x = 4$.

***Solution.*** Applying the Product Rule, we get

$$f'(x) = \frac{d}{dx}\big[\sqrt{x}\,g(x)\big] = \sqrt{x}\,\frac{d}{dx}\big[g(x)\big] + g(x)\,\frac{d}{dx}\big[\sqrt{x}\,\big]$$

$$= \sqrt{x}\,g'(x) + g(x) \cdot \tfrac{1}{2}x^{-1/2} = \sqrt{x}\,g'(x) + \frac{g(x)}{2\sqrt{x}}$$

So

$$f'(4) = \sqrt{4}\,g'(4) + \frac{g(4)}{2\sqrt{4}} = 2 \cdot 3 + \frac{2}{2 \cdot 2} = 6.5$$

∎

**The lesson of Example 3.** To differentiate a product *at a point* you need four numbers: both factors' values and both factors' slopes there. You never need the formula for $g$. This is exactly the situation in Exercises 43–48, where $f$ and $g$ are given by a table of values or by their graphs. **Trap:** don't plug in $x = 4$ before differentiating — $\sqrt{4}\,g(4) = 4$ is a constant whose derivative is $0$, which is meaningless. Differentiate the general expression first, then evaluate.

---

## Summary of the Product Rule (Part A)

| Statement | Formula | Variables |
|:---|:---|:---|
| Change in a product (Eq. 1) | $\Delta(uv) = u\,\Delta v + v\,\Delta u + \Delta u\,\Delta v$ | $u = f(x)$, $v = g(x)$; $\Delta u$, $\Delta v$ their changes when $x$ changes by $\Delta x$ |
| Product Rule, Leibniz form (Eq. 2) | $\dfrac{d}{dx}(uv) = u\,\dfrac{dv}{dx} + v\,\dfrac{du}{dx}$ | $u, v$ differentiable functions of $x$ |
| Product Rule, prime form | $(fg)' = fg' + gf'$ | $f, g$ differentiable at the point |
| Example 1 pattern | $\dfrac{d^n}{dx^n}(xe^x) = (x + n)e^x$ | $n$ the order of the derivative |

**The wrong rule** $(fg)' = f'g'$ fails already for $f = x$, $g = x^2$.

---

*End of Unit 1 of Section 3.2. Unit 2 covers the Quotient Rule (derivation, Examples 4–5, Figures 3–4), the Note on when not to use it, and the Table of Differentiation Formulas.*
