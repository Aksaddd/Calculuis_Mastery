# Section 5.5 — Definite Integrals by Substitution, and Symmetry

*Covers pp. 403–406 of the book (PDF pp. 431–434). This unit carries substitution over to definite integrals — changing the limits along with the variable — and then uses it to prove the even/odd shortcuts. Examples 7–11, Figures 2–4.*

---

## Definite integrals

There are two ways to evaluate a definite integral with a substitution.

**Method 1: antiderivative first, then the Fundamental Theorem.** Find the indefinite integral in terms of $x$, return to $x$, and evaluate between the original limits. Using the answer to Example 2,

$$\int_0^4 \sqrt{2x + 1}\,dx = \left[\tfrac13(2x + 1)^{3/2}\right]_0^4 = \tfrac13(9)^{3/2} - \tfrac13(1)^{3/2} = \tfrac13(27 - 1) = \tfrac{26}{3}$$

**Method 2: change the limits together with the variable.** This is usually better: you never have to translate back to $x$.

> **The Substitution Rule for Definite Integrals (6).** If $g'$ is continuous on $[a, b]$ and $f$ is continuous on the range of $u = g(x)$, then
> $$\int_a^b f(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du$$
> Here $a$ and $b$ are the original limits in $x$, $g$ is the substitution, $u = g(x)$ the new variable, and $g(a)$, $g(b)$ the new limits — the values of $u$ that correspond to $x = a$ and $x = b$.

In words: when you substitute in a definite integral, *everything* must be converted to $u$ — the integrand, the $dx$, **and the limits**. The commonest mistake in this section is to substitute in the integrand but keep the old $x$-limits.

*Proof.* Let $F$ be an antiderivative of $f$. By (3) in Unit 1, $F(g(x))$ is an antiderivative of $f(g(x))\,g'(x)$, so Part 2 of the Fundamental Theorem gives

$$\int_a^b f(g(x))\,g'(x)\,dx = F(g(x))\Big]_a^b = F(g(b)) - F(g(a))$$

Applying FTC2 a second time, this time in the variable $u$,

$$\int_{g(a)}^{g(b)} f(u)\,du = F(u)\Big]_{g(a)}^{g(b)} = F(g(b)) - F(g(a))$$

The two right-hand sides agree, which proves (6). ∎

### Example 7 — Example 2 again, with new limits

Evaluate $\displaystyle\int_0^4 \sqrt{2x + 1}\,dx$ using (6).

*Solution.* Use the substitution of Solution 1 of Example 2: $u = 2x + 1$, $dx = du/2$. The new limits:

$$\text{when } x = 0,\ u = 2(0) + 1 = 1; \qquad \text{when } x = 4,\ u = 2(4) + 1 = 9$$

Therefore

$$\int_0^4 \sqrt{2x + 1}\,dx = \int_1^9 \tfrac12\sqrt{u}\,du = \tfrac12\cdot\tfrac23 u^{3/2}\Big]_1^9 = \tfrac13\left(9^{3/2} - 1^{3/2}\right) = \tfrac{26}{3}$$

We never went back to $x$: once the limits are in $u$, you simply evaluate the $u$-antiderivative between them.

There is a nice geometric reading. The map $u = 2x + 1$ stretches the interval $[0, 4]$ by a factor $2$ and shifts it right by $1$, landing on $[1, 9]$. Stretching horizontally by $2$ would double the area, so the integrand has to be halved to compensate: $\sqrt{2x + 1}$ on $[0, 4]$ corresponds to $\tfrac12\sqrt{u}$ on $[1, 9]$. The Substitution Rule says the two regions have exactly the same area. The factor $g'(x)$ in the rule is precisely this local stretching factor — a one-dimensional version of the Jacobian you will meet with multiple integrals (Section 15.9) and with transformations of random variables in probability.

> **Figure 2 — The same area before and after the substitution.** Left: the region under $y = \sqrt{2x + 1}$ for $0 \le x \le 4$, shaded; the curve starts at $(0, 1)$ and rises to $(4, 3)$. Right: the region under $y = \tfrac12\sqrt{u}$ for $1 \le u \le 9$, shaded; it starts at $(1, \tfrac12)$ and rises to $(9, \tfrac32)$. It is twice as wide and half as tall, and both areas equal $\tfrac{26}{3}$.

```plot
{ "title": "Figure 2 (left) — y = √(2x + 1), 0 ≤ x ≤ 4", "width": 420, "height": 260,
  "xRange": [0, 10], "yRange": [0, 3.5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "sqrt(2*x + 1)", "domain": [0, 4.5], "color": "#24603a", "width": 2}],
  "fills": [{"fn": "sqrt(2*x + 1)", "domain": [0, 4]}],
  "annotations": [{"x": 1.2, "y": 3.0, "text": "y = √(2x + 1)", "color": "#24603a"}] }
```

```plot
{ "title": "Figure 2 (right) — y = ½√u, 1 ≤ u ≤ 9", "width": 420, "height": 260,
  "xRange": [0, 10], "yRange": [0, 3.5], "xStep": 1, "yStep": 1, "xLabel": "u",
  "curves": [{"fn": "0.5*sqrt(x)", "domain": [0, 10], "color": "#24603a", "width": 2}],
  "fills": [{"fn": "0.5*sqrt(x)", "domain": [1, 9]}],
  "annotations": [{"x": 6.5, "y": 2.2, "text": "y = √u / 2", "color": "#24603a"}] }
```

### Example 8 — Limits that run backwards

Evaluate $\displaystyle\int_1^2 \frac{dx}{(3 - 5x)^2}$.

(This is shorthand for $\int_1^2 \frac{1}{(3 - 5x)^2}\,dx$.)

*Solution.* Let $u = 3 - 5x$. Then $du = -5\,dx$, so $dx = -du/5$. When $x = 1$, $u = -2$; when $x = 2$, $u = -7$. Thus

$$\begin{aligned}
\int_1^2 \frac{dx}{(3 - 5x)^2} &= -\frac15\int_{-2}^{-7} \frac{du}{u^2} = -\frac15\left[-\frac1u\right]_{-2}^{-7} = \left[\frac{1}{5u}\right]_{-2}^{-7} \\
&= \frac15\left(-\frac17 + \frac12\right) = \frac15\cdot\frac{5}{14} = \frac{1}{14}
\end{aligned}$$

Notice that the new lower limit $-2$ is *larger* than the new upper limit $-7$. Do not "fix" this by swapping them: the order is dictated by which $u$ goes with $x = 1$ and which with $x = 2$. The definite integral handles reversed limits automatically (Section 5.2), and here the sign from $du = -5\,dx$ and the sign from the reversed limits cancel, leaving a positive answer — as it must be, since the integrand is positive on $[1, 2]$. Also confirm the hypothesis: $u = 3 - 5x$ ranges over $[-7, -2]$, where $1/u^2$ is continuous, so (6) applies.

### Example 9 — The logarithm as the inner function

Calculate $\displaystyle\int_1^e \frac{\ln x}{x}\,dx$.

*Solution.* Let $u = \ln x$, because its differential $du = dx/x$ appears in the integral. When $x = 1$, $u = \ln 1 = 0$; when $x = e$, $u = \ln e = 1$. Thus

$$\int_1^e \frac{\ln x}{x}\,dx = \int_0^1 u\,du = \frac{u^2}{2}\Big]_0^1 = \frac12$$

Since $f(x) = (\ln x)/x$ is positive for $x > 1$, this integral is the area of the shaded region in Figure 3.

> **Figure 3 — The area under y = (ln x)/x from 1 to e.** The curve $y = (\ln x)/x$ is negative for $0 < x < 1$, crosses the axis at $(1, 0)$, climbs to a maximum of $1/e \approx 0.37$ at $x = e$, and then decays slowly toward $0$. The region between the curve and the $x$-axis for $1 \le x \le e$ is shaded; its area is $\tfrac12$.

```plot
{ "title": "Figure 3 — y = (ln x)/x, area from 1 to e", "width": 460, "height": 280,
  "xRange": [0, 4], "yRange": [-0.6, 0.6], "xStep": 0.5, "yStep": 0.2,
  "curves": [{"fn": "log(x)/x", "domain": [0.65, 4], "color": "#24603a", "width": 2}],
  "fills": [{"fn": "log(x)/x", "domain": [1, 2.71828]}],
  "lines": [{"type": "vertical", "x": 2.71828, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 1, "y": 0, "label": "1"}, {"x": 2.71828, "y": 0.3679, "label": "(e, 1/e)"}],
  "annotations": [{"x": 3.3, "y": 0.45, "text": "y = ln x / x", "color": "#24603a"}, {"x": 1.85, "y": 0.1, "text": "area ½"}] }
```

The same substitution handles every integral of the form $\int (\ln x)^n/x\,dx$, and in the guise $\int \frac{1}{x\ln x}\,dx = \ln|\ln x| + C$ it reappears in Section 11.3 to show that $\sum 1/(n\ln n)$ diverges.

## Symmetry

The next theorem uses the Substitution Rule for Definite Integrals (6) to make integrals of symmetric functions on symmetric intervals much easier.

> **Theorem 7 — Integrals of Symmetric Functions.** Suppose $f$ is continuous on $[-a, a]$.
>
> (a) If $f$ is even $[f(-x) = f(x)]$, then $\displaystyle\int_{-a}^{a} f(x)\,dx = 2\int_0^a f(x)\,dx$.
>
> (b) If $f$ is odd $[f(-x) = -f(x)]$, then $\displaystyle\int_{-a}^{a} f(x)\,dx = 0$.
>
> Here $a > 0$ is the half-width of the interval $[-a, a]$, which is centred at $0$; "even" means the graph is symmetric about the $y$-axis, "odd" means it is symmetric about the origin.

*Proof.* Split the integral at $0$:

$$\int_{-a}^{a} f(x)\,dx = \int_{-a}^{0} f(x)\,dx + \int_0^a f(x)\,dx = -\int_0^{-a} f(x)\,dx + \int_0^a f(x)\,dx \tag{8}$$

In the first integral on the far right, substitute $u = -x$. Then $du = -dx$, and when $x = -a$, $u = a$. Therefore

$$-\int_0^{-a} f(x)\,dx = -\int_0^a f(-u)(-du) = \int_0^a f(-u)\,du$$

and Equation 8 becomes

$$\int_{-a}^{a} f(x)\,dx = \int_0^a f(-u)\,du + \int_0^a f(x)\,dx \tag{9}$$

(a) If $f$ is even, $f(-u) = f(u)$, so (9) gives

$$\int_{-a}^{a} f(x)\,dx = \int_0^a f(u)\,du + \int_0^a f(x)\,dx = 2\int_0^a f(x)\,dx$$

(b) If $f$ is odd, $f(-u) = -f(u)$, so (9) gives

$$\int_{-a}^{a} f(x)\,dx = -\int_0^a f(u)\,du + \int_0^a f(x)\,dx = 0 \qquad ∎$$

The name of the variable of integration is irrelevant — $\int_0^a f(u)\,du$ and $\int_0^a f(x)\,dx$ are the same number — and that is what lets the two pieces combine or cancel.

Figure 4 shows why the theorem is true. For a positive even function, the area from $-a$ to $0$ is the mirror image of the area from $0$ to $a$, so the whole is twice the half. For an odd function, recall that $\int_a^b f(x)\,dx$ is the area above the axis minus the area below it; the piece of the graph on $[-a, 0]$ is the piece on $[0, a]$ rotated half a turn about the origin, so an area above the axis on one side is matched by an equal area below it on the other, and they cancel.

> **Figure 4 — Even and odd functions on [−a, a].** (a) A positive even function: the graph is symmetric about the $y$-axis, and the shaded area from $-a$ to $0$ (pink) equals the shaded area from $0$ to $a$ (orange), so $\int_{-a}^a f\,dx = 2\int_0^a f\,dx$. (b) An odd function: the graph is symmetric about the origin; the area below the axis on $[-a, 0]$ (pink) equals the area above the axis on $[0, a]$ (orange), so $\int_{-a}^a f\,dx = 0$. (Drawn with $a = 2$.)

```plot
{ "title": "Figure 4(a) — f even: ∫ from −a to a = 2 ∫ from 0 to a", "width": 420, "height": 260,
  "xRange": [-2.6, 2.6], "yRange": [-0.3, 1.8], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "1 + 0.4*cos(2.5*x)", "domain": [-2.4, 2.4], "color": "#1f2a44", "width": 2}],
  "fills": [
    {"fn": "1 + 0.4*cos(2.5*x)", "domain": [-2, 0], "color": "#d9468f", "opacity": 0.3},
    {"fn": "1 + 0.4*cos(2.5*x)", "domain": [0, 2], "color": "#e8912d", "opacity": 0.35}
  ],
  "annotations": [{"x": -2, "y": -0.18, "text": "−a"}, {"x": 2, "y": -0.18, "text": "a"}] }
```

```plot
{ "title": "Figure 4(b) — f odd: ∫ from −a to a = 0", "width": 420, "height": 260,
  "xRange": [-2.6, 2.6], "yRange": [-1.1, 1.1], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "0.8*sin(1.4*x)", "domain": [-2.4, 2.4], "color": "#1f2a44", "width": 2}],
  "fills": [
    {"fn": "0.8*sin(1.4*x)", "domain": [-2, 0], "color": "#d9468f", "opacity": 0.3},
    {"fn": "0.8*sin(1.4*x)", "domain": [0, 2], "color": "#e8912d", "opacity": 0.35}
  ],
  "annotations": [{"x": -2, "y": 0.15, "text": "−a"}, {"x": 2, "y": -0.15, "text": "a"}] }
```

### Example 10 — An even integrand

Since $f(x) = x^6 + 1$ satisfies $f(-x) = f(x)$, it is even, and so

$$\int_{-2}^{2} (x^6 + 1)\,dx = 2\int_0^2 (x^6 + 1)\,dx = 2\left[\tfrac17 x^7 + x\right]_0^2 = 2\left(\tfrac{128}{7} + 2\right) = \tfrac{284}{7}$$

The gain is modest here — evaluating at $0$ is easier than at $-2$ — but it also halves the chance of a sign slip.

### Example 11 — An odd integrand you could not otherwise integrate

Since $f(x) = (\tan x)/(1 + x^2 + x^4)$ satisfies $f(-x) = -f(x)$, it is odd, and so

$$\int_{-1}^{1} \frac{\tan x}{1 + x^2 + x^4}\,dx = 0$$

This is the real power of Theorem 7. The integrand has no elementary antiderivative you could find with our tools, yet the integral is exactly $0$. To check oddness: $\tan(-x) = -\tan x$, while the denominator involves only even powers and is unchanged; an odd function divided by an even one is odd. Also check continuity on $[-1, 1]$: $\tan x$ is continuous there because $1 < \pi/2$.

The odd-function principle is everywhere in applications. In probability, if a random variable has a density symmetric about $0$ (the standard normal, for instance), then every odd moment $E[X^{2k+1}] = \int_{-\infty}^{\infty} x^{2k+1}f(x)\,dx$ vanishes, where $X$ is the random variable, $f$ its (even) density and $k$ a nonnegative integer — the integrand $x^{2k+1}f(x)$ is odd. In Fourier analysis, the sine coefficients of an even function and the cosine coefficients of an odd function vanish for the same reason. Always look for symmetry *before* you start computing.

---

*End of Unit 2 of Section 5.5. Unit 3 gives Exercises 1–88.*
