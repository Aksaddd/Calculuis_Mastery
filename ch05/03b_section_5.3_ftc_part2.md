# Section 5.3 — The Fundamental Theorem of Calculus (Part 2)

*Covers pp. 384–387 of the book (PDF pp. 412–415). This unit proves Part 2 of the Fundamental Theorem (FTC2), the evaluation theorem that replaces Riemann-sum limits by "antiderivative at the top minus antiderivative at the bottom", works through Examples 5–9 (including a classic misuse), and states both parts together. Figure 9.*

---

## From Part 1 to Part 2

In Section 5.2 you computed integrals straight from the definition, as limits of Riemann sums. It worked, but even $\int_1^3 e^x\,dx$ took a page of algebra. Part 2 of the Fundamental Theorem follows from Part 1 in a few lines and turns that page into one line.

> **The Fundamental Theorem of Calculus, Part 2 (FTC2).** If $f$ is continuous on $[a, b]$, then
> $$\int_a^b f(x)\,dx = F(b) - F(a)$$
> where $F$ is any antiderivative of $f$, that is, any function with $F' = f$.

> **Note.** Here $f$ is the continuous integrand on $[a, b]$, $a$ and $b$ are the lower and upper limits, and $F$ is an antiderivative of $f$ (Section 4.9). This is the theorem you will use every time you evaluate a definite integral by hand from now on. Some books call it the **Evaluation Theorem**.

### Proof

Let $g(x) = \int_a^x f(t)\,dt$. By Part 1, $g'(x) = f(x)$: $g$ is one antiderivative of $f$. Now let $F$ be *any* antiderivative of $f$ on $[a, b]$. Two functions with the same derivative on an interval differ by a constant (Corollary 4.2.7, a consequence of the Mean Value Theorem), so

$$F(x) = g(x) + C \qquad (6)$$

for $a < x < b$, where $C$ is a constant. Both $F$ and $g$ are continuous on the closed interval $[a, b]$ (FTC1 gives this for $g$; $F$ is differentiable, hence continuous), so letting $x \to a^+$ and $x \to b^-$ in (6) shows that (6) holds at $x = a$ and $x = b$ too.

Put $x = a$ in the definition of $g$: an integral over an interval of zero width is zero,

$$g(a) = \int_a^a f(t)\,dt = 0$$

Then use (6) at $x = b$ and $x = a$:

$$F(b) - F(a) = [g(b) + C] - [g(a) + C] = g(b) - g(a) = g(b) = \int_a^b f(t)\,dt$$

The constant $C$ cancels — which is exactly why *any* antiderivative will do. $\blacksquare$

### Why it is surprising, and why it is natural

The integral $\int_a^b f(x)\,dx$ was defined through *every* value of $f$ on $[a, b]$ (a limit of sums over finer and finer partitions). FTC2 says you can get the same number from the values of $F$ at just **two points**. That is remarkable.

It stops being mysterious once you read it physically. Let $v(t)$ be the velocity of an object and $s(t)$ its position at time $t$. Then $s' = v$, so $s$ is an antiderivative of $v$. In Section 5.1 we guessed, for motion in one direction, that the area under the velocity curve equals the distance travelled:

$$\int_a^b v(t)\,dt = s(b) - s(a)$$

That is FTC2 in this setting: adding up "rate × tiny time" over $[a, b]$ gives the **total change** in the quantity whose rate it is. Section 5.4 calls this the Net Change Theorem; in finance it is "integrate the cash-flow rate to get the change in the balance", in probability "integrate the density to get the change in the CDF".

### Example 5 — An exponential integral

Evaluate $\displaystyle\int_1^3 e^x\,dx$.

*Solution.* The integrand $f(x) = e^x$ is continuous everywhere, and $F(x) = e^x$ is an antiderivative (it is its own derivative). By FTC2,

$$\int_1^3 e^x\,dx = F(3) - F(1) = e^3 - e$$

Compare with Example 3 of Section 5.2, where the same integral needed a limit of a geometric sum.

Since FTC2 accepts any antiderivative, choose the simplest. You could use $e^x + 7$ or $e^x + C$, but the constant would only cancel: $(e^3 + C) - (e + C) = e^3 - e$.

### Bracket notation

To keep the work tidy, write

$$F(x)\Big]_a^b = F(b) - F(a)$$

so that FTC2 becomes

$$\int_a^b f(x)\,dx = F(x)\Big]_a^b \qquad\text{where } F' = f$$

Here $F$ is an antiderivative of $f$, and the bracket with limits $a$ (bottom) and $b$ (top) means "evaluate at $b$, subtract the value at $a$". You will also see $F(x)\big|_a^b$ and $\big[F(x)\big]_a^b$ for the same thing.

### Example 6 — The parabola area, at last the easy way

Find the area under the parabola $y = x^2$ from 0 to 1.

*Solution.* An antiderivative of $f(x) = x^2$ is $F(x) = \tfrac13 x^3$ (Power Rule backwards: raise the exponent by one, divide by the new exponent). The area $A$ is

$$A = \int_0^1 x^2\,dx = \frac{x^3}{3}\bigg]_0^1 = \frac{1^3}{3} - \frac{0^3}{3} = \frac13$$

> **Note.** In using FTC2 you need just one particular antiderivative $F$ of $f$; there is no need to carry the most general one, $F + C$.

Set this beside Example 2 of Section 5.1, where $\tfrac13$ emerged only after summing $\sum i^2$ and taking a limit. That contrast is the whole point of the theorem.

### Example 7 — A logarithm appears

Evaluate $\displaystyle\int_3^6 \frac{dx}{x}$.

*Solution.* First decode the notation: $\int_3^6 \frac{dx}{x}$ is shorthand for $\int_3^6 \frac{1}{x}\,dx$. An antiderivative of $f(x) = 1/x$ is $F(x) = \ln|x|$. On the interval of integration $3 \le x \le 6$ we have $x > 0$, so $|x| = x$ and we may use $F(x) = \ln x$. Then

$$\int_3^6 \frac1x\,dx = \ln x\Big]_3^6 = \ln 6 - \ln 3 = \ln\frac{6}{3} = \ln 2$$

The last step is the law $\ln A - \ln B = \ln(A/B)$. A pretty consequence: $\int_a^{2a} \frac{dx}{x} = \ln 2$ for every $a > 0$ — the area under $1/x$ is scale-invariant, which is the deep reason logarithms turn products into sums.

### Example 8 — Area under the cosine curve

Find the area under $y = \cos x$ from 0 to $b$, where $0 \le b \le \pi/2$.

*Solution.* On $[0, b]$ with $b \le \pi/2$, $\cos x \ge 0$, so the integral is a genuine area. An antiderivative of $\cos x$ is $\sin x$, so

$$A = \int_0^b \cos x\,dx = \sin x\Big]_0^b = \sin b - \sin 0 = \sin b$$

In particular, with $b = \pi/2$ the area under one quarter-wave of cosine is $\sin(\pi/2) = 1$ (Figure 9). Exactly one square unit — not obvious from the picture at all.

> **Figure 9 — The area under y = cos x from 0 to π/2 is exactly 1.** The graph of $y = \cos x$ for $0 \le x \le \pi$, with the region under the curve and above the $x$-axis from $x = 0$ to $x = \pi/2$ shaded and labelled "area = 1". The curve starts at $(0, 1)$, crosses the axis at $\pi/2$ and dips below it toward $(\pi, -1)$.

```plot
{ "title": "Figure 9 — ∫₀^{π/2} cos x dx = 1", "width": 460, "height": 280,
  "xRange": [-0.2, 3.3], "yRange": [-1.1, 1.2], "xStep": 0.5, "yStep": 0.5, "xLabel": "x", "yLabel": "y",
  "fills": [{"fn": "cos(x)", "domain": [0, 1.5708]}],
  "curves": [{"fn": "cos(x)", "domain": [0, 3.1416], "label": "y = cos x"}],
  "points": [{"x": 1.5708, "y": 0, "label": "π/2"}, {"x": 3.1416, "y": -1, "label": "π"}],
  "annotations": [{"x": 0.6, "y": 0.4, "text": "area = 1"}] }
```

**Historical aside.** Gilles de Roberval found the areas under the sine and cosine curves in 1635, and it was a hard problem demanding real ingenuity. Without FTC2 you would have to evaluate a nasty limit of Riemann sums with obscure trigonometric identities (or hand it to a computer algebra system, as in Exercise 25 of Section 5.1) — and Roberval did not even have limits. Once Barrow, Newton and Leibniz had the Fundamental Theorem in the 1660s and 1670s, it became the one-line calculation above.

### Example 9 — A calculation that cannot be right

What is wrong with this calculation?

$$\int_{-1}^3 \frac{1}{x^2}\,dx = \frac{x^{-1}}{-1}\bigg]_{-1}^3 = -\frac13 - 1 = -\frac43$$

*Solution.* **First, a sanity check:** the answer cannot be correct. The integrand $f(x) = 1/x^2$ satisfies $f(x) \ge 0$ wherever it is defined, and Property 6 of integrals says $\int_a^b f(x)\,dx \ge 0$ whenever $f \ge 0$. A negative answer is impossible.

**The actual error:** FTC2 has a hypothesis — $f$ must be continuous on $[a, b]$ — and here it fails. $f(x) = 1/x^2$ has an **infinite discontinuity** at $x = 0$, which lies inside $[-1, 3]$. So FTC2 cannot be applied, and in fact

$$\int_{-1}^3 \frac{1}{x^2}\,dx \quad\text{does not exist}$$

(The area near $x = 0$ is infinite; Section 7.8 on improper integrals makes this precise.) The trap is that $-1/x$ *looks* like a perfectly good antiderivative — and it is, on each side of 0 separately — but not on an interval containing 0. **Always check continuity on the whole interval before plugging in.** Exercises 43–46 drill exactly this.

## Differentiation and integration as inverse processes

Putting both parts side by side:

> **The Fundamental Theorem of Calculus.** Suppose $f$ is continuous on $[a, b]$.
> 1. If $g(x) = \displaystyle\int_a^x f(t)\,dt$, then $g'(x) = f(x)$.
> 2. $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$, where $F$ is any antiderivative of $f$, that is, $F' = f$.

In both statements $f$ is the continuous integrand, $a$ and $b$ are the limits, $x$ in Part 1 is the variable upper limit with dummy variable $t$, and $F$ in Part 2 is an antiderivative.

Each part says "one operation undoes the other", in opposite orders:

- **Part 1** in Leibniz form, $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$: integrate $f$, then differentiate, and you get $f$ back.
- **Part 2**, rewritten using $F' = f$ as
$$\int_a^b F'(x)\,dx = F(b) - F(a)$$
says: differentiate $F$, then integrate, and you get $F$ back — not quite as a function, but in the form of its change $F(b) - F(a)$.

Together they make precise the slogan that **differentiation and integration are inverse processes**: each undoes what the other does. (The "not quite" in Part 2 is the constant of integration, the information differentiation destroys.)

It is hard to overstate the importance of this theorem. From Eudoxus and Archimedes to Galileo and Fermat, finding areas, volumes and arc lengths was work for a genius, one problem at a time. Newton and Leibniz built from the Fundamental Theorem a systematic method that makes those problems routine — and the next chapters (areas between curves, volumes, work, arc length, probability, centres of mass) are that method in action.

**Self-check before the exercises.**

1. In $\int_a^x f(t)\,dt$, which letter is the variable of the resulting function, and which is a dummy?
2. Why can you ignore the "$+C$" when using FTC2?
3. What extra factor appears when the upper limit is $h(x)$ instead of $x$?
4. Which hypothesis fails in Example 9, and how would you have caught the error without knowing the theorem?

---

*End of Unit 2 of Section 5.3. Unit 3 is the exercise set (Exercises 1–76).*
