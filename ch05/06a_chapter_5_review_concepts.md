# Chapter 5 Review — Concept Check and True-False Quiz

*Covers pp. 408–409 of the book (PDF pp. 436–437): the Chapter 5 Review starts partway down p. 408, right after the last exercise of Section 5.5. This unit restates the eight Concept Check questions in my own words and answers each one as a compact summary of the chapter, then lists the fifteen True-False statements with a note on what each one is really testing. The Review Exercises are in the next unit.*

---

## Concept Check

The Concept Check is Stewart's list of things you should be able to say out loud, without notes, before you move on to Chapter 6. I paraphrase each question, then give a model answer. Try answering first; then compare.

### 1. Riemann sums

**(a)** Write down a Riemann sum for a function $f$ and explain every symbol in it.

A Riemann sum of $f$ on $[a, b]$ is

$$\sum_{i=1}^{n} f(x_i^*)\,\Delta x$$

where

- $n$ is the number of subintervals into which $[a, b]$ is cut;
- $\Delta x = \dfrac{b-a}{n}$ is the width of each subinterval (in the equal-width case Stewart uses);
- $x_0 = a,\ x_1,\ \dots,\ x_n = b$ are the endpoints of the subintervals, with $x_i = a + i\,\Delta x$, so the $i$th subinterval is $[x_{i-1}, x_i]$;
- $x_i^*$ is a **sample point**, any point you choose in $[x_{i-1}, x_i]$ (left endpoint, right endpoint, midpoint, or anything else);
- $f(x_i^*)$ is the height of the function at that sample point, so $f(x_i^*)\,\Delta x$ is "height times width" for the $i$th strip;
- $\sum_{i=1}^{n}$ adds the $n$ strip contributions.

**(b)** If $f(x) \ge 0$, what does a Riemann sum mean geometrically?

It is the total area of $n$ rectangles standing on the $x$-axis: the $i$th rectangle has base $[x_{i-1}, x_i]$ and height $f(x_i^*)$. It approximates the area of the region under $y = f(x)$ from $a$ to $b$.

> **Figure — Concept Check 1(b) (my sketch, not one of Stewart's figures).** The curve $y = 1 + 0.5x^2$ on $[0, 3]$ with six midpoint rectangles. Every rectangle lies above the $x$-axis, so every term of the sum is a positive area.

```plot
{ "title": "Concept Check 1(b) — midpoint rectangles for f ≥ 0", "width": 460, "height": 300,
  "xRange": [-0.3, 3.3], "yRange": [-0.3, 6], "xStep": 0.5, "yStep": 1,
  "riemann": [{"fn": "1 + 0.5*x*x", "domain": [0, 3], "n": 6, "rule": "mid"}],
  "curves": [{"fn": "1 + 0.5*x*x", "domain": [0, 3], "label": "y = f(x)"}] }
```

**(c)** If $f$ takes both positive and negative values, what does a Riemann sum mean?

Rectangles above the axis contribute $+$(area); rectangles that hang below the axis (where $f(x_i^*) < 0$) contribute $-$(area). So the Riemann sum is a **net area**: (sum of areas of rectangles above the $x$-axis) minus (sum of areas of rectangles below it).

> **Figure — Concept Check 1(c) (my sketch).** The curve $y = \sin x$ on $[0, 2\pi]$ with eight right-endpoint rectangles. The first half of the rectangles stand above the axis and count positively; the second half hang below it and count negatively.

```plot
{ "title": "Concept Check 1(c) — a sign-changing Riemann sum", "width": 460, "height": 300,
  "xRange": [-0.3, 6.6], "yRange": [-1.4, 1.4], "xStep": 1, "yStep": 0.5,
  "riemann": [{"fn": "sin(x)", "domain": [0, 6.2832], "n": 8, "rule": "right"}],
  "curves": [{"fn": "sin(x)", "domain": [0, 6.2832], "label": "y = sin x"}] }
```

### 2. The definite integral

**(a)** Define $\int_a^b f(x)\,dx$.

$$\int_a^b f(x)\,dx = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i^*)\,\Delta x$$

with $n$, $\Delta x$, $x_i^*$ exactly as in 1(a): $a$ is the lower limit, $b$ the upper limit, $f$ the integrand, and $dx$ records that $x$ is the variable of integration. The definition says: if these Riemann sums settle down to one number as the strips get thinner, no matter which sample points are chosen, that number is the integral, and $f$ is called integrable on $[a, b]$. Every continuous function (and every function with finitely many jump discontinuities) is integrable.

**(b)** If $f(x) \ge 0$, what is $\int_a^b f(x)\,dx$ geometrically? The area of the region under $y = f(x)$, above the $x$-axis, between $x = a$ and $x = b$.

**(c)** If $f$ changes sign? The **net area**

$$\int_a^b f(x)\,dx = A_1 - A_2$$

where $A_1$ is the area of the region above the $x$-axis and below the graph, and $A_2$ is the area of the region below the $x$-axis and above the graph.

> **Figure — Concept Check 2(c) (my sketch).** The line $y = x - 1$ on $[0, 3]$. The triangle on $[1, 3]$ above the axis (area $A_1 = 2$) is shaded blue; the triangle on $[0, 1]$ below the axis (area $A_2 = \tfrac12$) is shaded red. The integral is $A_1 - A_2 = \tfrac32$.

```plot
{ "title": "Concept Check 2(c) — net area A₁ − A₂", "width": 460, "height": 300,
  "xRange": [-0.3, 3.3], "yRange": [-1.3, 2.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "x - 1", "domain": [1, 3]}, {"fn": "x - 1", "domain": [0, 1], "color": "#c0392b"}],
  "curves": [{"fn": "x - 1", "domain": [0, 3], "label": "y = x − 1"}],
  "annotations": [{"x": 2.4, "y": 0.5, "text": "A₁"}, {"x": 0.55, "y": -0.3, "text": "A₂"}] }
```

Why this matters later: in probability, a density $f$ is never negative, so $\int_a^b f$ is always a genuine area and equals a probability. In finance, a cash-flow rate can be negative (outflows), and its integral is net cash, exactly the $A_1 - A_2$ picture.

### 3. The Fundamental Theorem of Calculus

State both parts.

> **The Fundamental Theorem of Calculus.** Suppose $f$ is continuous on $[a, b]$.
>
> **Part 1.** The function $g(x) = \displaystyle\int_a^x f(t)\,dt$, $a \le x \le b$, is continuous on $[a, b]$, differentiable on $(a, b)$, and $g'(x) = f(x)$.
>
> **Part 2.** $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$, where $F$ is any antiderivative of $f$, that is, any function with $F' = f$.

Variables: $t$ is a dummy variable of integration (it runs from $a$ up to $x$); $x$ is the moving upper limit; $g(x)$ is the accumulated area up to $x$; $F$ is any function whose derivative is $f$. Part 1 says "the rate at which accumulated area grows equals the height of the curve at the front edge." Part 2 says "to add up a rate, find any function it is the rate of, and subtract."

### 4. Net change

**(a)** State the Net Change Theorem.

> **Net Change Theorem.** The integral of a rate of change is the net change:
> $$\int_a^b F'(x)\,dx = F(b) - F(a)$$

Here $F(x)$ is a changing quantity, $F'(x)$ is its rate of change, and $F(b) - F(a)$ is how much $F$ changed between $x = a$ and $x = b$. It is just FTC Part 2 read as a statement about rates.

**(b)** If $r(t)$ is the rate (say liters per minute) at which water flows into a reservoir, what is $\int_{t_1}^{t_2} r(t)\,dt$? It is the net amount of water that flows in between times $t_1$ and $t_2$: the change in the volume of water over that time interval (negative values of $r$, outflow, are subtracted).

### 5. A particle on a line

A particle moves back and forth on a line with velocity $v(t)$ (ft/s) and acceleration $a(t)$ (ft/s²), $t$ in seconds.

- **(a)** $\displaystyle\int_{60}^{120} v(t)\,dt$ is the **displacement**: (position at $t = 120$) minus (position at $t = 60$), in feet. Back-and-forth motion cancels.
- **(b)** $\displaystyle\int_{60}^{120} |v(t)|\,dt$ is the **total distance traveled** in feet over that minute. Absolute value makes every leg count positively.
- **(c)** $\displaystyle\int_{60}^{120} a(t)\,dt$ is the **change in velocity**, $v(120) - v(60)$, in ft/s.

Trap: students often compute (a) when asked for (b). To get (b) by hand, find where $v(t) = 0$, split the interval there, and add the absolute values of the pieces.

### 6. Indefinite integrals

**(a)** What does $\int f(x)\,dx$ mean? It denotes the family of all antiderivatives of $f$: $\int f(x)\,dx = F(x)$ means $F'(x) = f(x)$. On an interval, any two antiderivatives differ by a constant, so we write $F(x) + C$ with $C$ an arbitrary constant.

**(b)** How does it connect with $\int_a^b f(x)\,dx$? The definite integral is a **number**; the indefinite integral is a **family of functions**. FTC 2 links them:

$$\int_a^b f(x)\,dx = \Big[\int f(x)\,dx\Big]_a^b$$

meaning: evaluate any antiderivative at $b$, subtract its value at $a$ (the $+C$ cancels).

### 7. "Differentiation and integration are inverse processes"

What does this mean exactly? Two statements, one per part of the FTC:

- Integrate, then differentiate: $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$ (Part 1). You get back exactly $f$.
- Differentiate, then integrate: $\displaystyle\int_a^b F'(x)\,dx = F(b) - F(a)$ (Part 2). You get back $F$, up to the constant $F(a)$ lost in differentiation.

So they undo each other, with the small asymmetry that differentiation destroys constants.

### 8. The Substitution Rule

> **The Substitution Rule.** If $u = g(x)$ is a differentiable function whose range is an interval $I$ and $f$ is continuous on $I$, then
> $$\int f(g(x))\,g'(x)\,dx = \int f(u)\,du$$
> and for definite integrals, if $g'$ is continuous on $[a, b]$,
> $$\int_a^b f(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du$$

Variables: $g$ is the "inside" function, $u = g(x)$ the new variable, $du = g'(x)\,dx$ its differential, $f$ the "outside" function; $g(a)$ and $g(b)$ are the new limits.

How you use it: look for a piece of the integrand whose derivative also appears (up to a constant factor) as a factor. Call that piece $u$, compute $du$, rewrite the whole integral in $u$ (nothing in $x$ may remain), integrate, and then either substitute back (indefinite) or change the limits (definite). It is the chain rule run backward.

---

## True-False Quiz

Stewart's instructions, paraphrased: decide whether each statement is true or false. If true, say why; if false, say why or produce a specific counterexample. Answers are deliberately not given; the line under each statement says what the item is testing.

**1.** If $f$ and $g$ are continuous on $[a, b]$, then
$$\int_a^b [f(x) + g(x)]\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx$$

*Tests:* the sum property of integrals (Section 5.2).

**2.** If $f$ and $g$ are continuous on $[a, b]$, then
$$\int_a^b [f(x)\,g(x)]\,dx = \left(\int_a^b f(x)\,dx\right)\left(\int_a^b g(x)\,dx\right)$$

*Tests:* whether you think integrals respect products. Try $f = g = x$ on $[0, 1]$.

**3.** If $f$ is continuous on $[a, b]$, then
$$\int_a^b 5f(x)\,dx = 5\int_a^b f(x)\,dx$$

*Tests:* pulling a constant out.

**4.** If $f$ is continuous on $[a, b]$, then
$$\int_a^b x\,f(x)\,dx = x\int_a^b f(x)\,dx$$

*Tests:* the difference between a constant and the variable of integration. Notice what the right side depends on.

**5.** If $f$ is continuous on $[a, b]$ and $f(x) \ge 0$, then
$$\int_a^b \sqrt{f(x)}\,dx = \sqrt{\int_a^b f(x)\,dx}$$

*Tests:* whether integrals commute with nonlinear operations. Try $f(x) = x^2$ on $[0, 1]$.

**6.** If $f'$ is continuous on $[1, 3]$, then $\displaystyle\int_1^3 f'(v)\,dv = f(3) - f(1)$.

*Tests:* the Net Change Theorem, with a different letter for the dummy variable.

**7.** If $f$ and $g$ are continuous and $f(x) \ge g(x)$ for $a \le x \le b$, then
$$\int_a^b f(x)\,dx \ge \int_a^b g(x)\,dx$$

*Tests:* the comparison properties of the integral.

**8.** If $f$ and $g$ are differentiable and $f(x) \ge g(x)$ for $a < x < b$, then $f'(x) \ge g'(x)$ for $a < x < b$.

*Tests:* whether the comparison property runs the other way for derivatives. Picture a large constant and a small increasing function.

**9.**
$$\int_{-1}^{1}\left(x^5 - 6x^9 + \frac{\sin x}{(1 + x^4)^2}\right)dx = 0$$

*Tests:* symmetry (Section 5.5): check whether each term is odd or even.

**10.**
$$\int_{-5}^{5}(ax^2 + bx + c)\,dx = 2\int_0^5 (ax^2 + c)\,dx$$

*Tests:* splitting a polynomial into odd and even parts on a symmetric interval.

**11.**
$$\int_{-2}^{1}\frac{1}{x^4}\,dx = -\frac38$$

*Tests:* the hypotheses of FTC 2. Look at the sign of the integrand and at what happens inside $[-2, 1]$.

**12.** $\displaystyle\int_0^2 (x - x^3)\,dx$ represents the area under the curve $y = x - x^3$ from $0$ to $2$.

*Tests:* area versus net area. Where is $x - x^3$ negative?

**13.** All continuous functions have derivatives.

*Tests:* continuity versus differentiability (Section 2.8). Think of a corner.

**14.** All continuous functions have antiderivatives.

*Tests:* FTC Part 1 as an existence theorem.

**15.** If $f$ is continuous on $[a, b]$, then
$$\frac{d}{dx}\left(\int_a^b f(x)\,dx\right) = f(x)$$

*Tests:* the difference between $\int_a^b$ (fixed limits, a number) and $\int_a^x$ (a function of $x$).

---

## Study guide for this unit

- If you could answer Concept Check 1–3 and 5 cleanly, you own the chapter's ideas; 6–8 are about mechanics.
- In the quiz, items 2, 4, 5, 8, 11, 12 and 15 are the classic traps: each one looks like a rule that "should" hold. Building one concrete counterexample is the fastest way to settle each.
- Items 9 and 10 reward the odd/even shortcut from Section 5.5, which you will use constantly with probability densities symmetric about $0$ (the normal distribution).

---

*End of Unit 1 of the Chapter 5 Review. Unit 2 covers the Review Exercises 1–71.*
