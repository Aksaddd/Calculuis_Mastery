# Section 7.8 — Improper Integrals: Type 1 (Infinite Intervals)

*Covers pp. 508–511 of the book (PDF pp. 536–539). This unit extends the definite integral to unbounded intervals: the definition of a Type 1 improper integral, convergence and divergence, and the all-important $p$-integral test. Examples 1–4.*

---

## Why "improper"?

Every definite integral $\int_a^b f(x)\,dx$ you have met so far came with two silent assumptions (Section 5.2):

1. the interval $[a, b]$ is **finite**, and
2. $f$ has **no infinite discontinuity** on $[a, b]$.

Drop either assumption and the Riemann-sum definition breaks: you cannot chop an infinite interval into $n$ subintervals of finite width $\Delta x = (b-a)/n$, and if $f$ blows up somewhere then some Riemann sums are arbitrarily large. An integral that breaks one of the two assumptions is called an **improper integral**. The repair in both cases is the same idea: integrate over a region where everything is ordinary, then take a limit.

This is not a curiosity. Probability densities live on $(-\infty, \infty)$ or $[0, \infty)$ (Section 8.5), so every expected value, variance and normal-distribution probability is an improper integral. In finance, the present value of a perpetual income stream $\int_0^\infty c\,e^{-rt}\,dt$ (where $c$ is the payment rate and $r$ the continuous discount rate) is improper too. The Laplace transform in Exercises 71–73 is yet another.

---

## Type 1: Infinite Intervals

Look at the unbounded region $S$ under $y = 1/x^2$, above the $x$-axis, to the right of $x = 1$. Your instinct says "infinite extent, so infinite area." Test it. The part of $S$ to the left of the line $x = t$ has area

$$A(t) = \int_1^t \frac{1}{x^2}\,dx = -\frac{1}{x}\Big]_1^t = 1 - \frac{1}{t}.$$

Here $t > 1$ is the moving right-hand cut-off. Notice that $A(t) < 1$ **however large** $t$ is.

> **Figure 1 — The area under $y = 1/x^2$ from 1 to $t$.** The curve $y = 1/x^2$ for $x > 0$, the vertical line $x = 1$, and the region under the curve from $x = 1$ to $x = t$ shaded and labelled "area $= 1 - \frac{1}{t}$".

```plot
{ "title": "Figure 1 — area under y = 1/x² from 1 to t", "width": 460, "height": 300,
  "xRange": [0, 6], "yRange": [0, 2.5], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "1/(x*x)", "domain": [0.63, 6], "label": "y = 1/x²"}],
  "fills": [{"fn": "1/(x*x)", "domain": [1, 4]}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 2.2, "y": 0.75, "text": "area = 1 − 1/t"}, {"x": 4, "y": -0.12, "text": "t"}, {"x": 1.3, "y": 2.3, "text": "x = 1"}] }
```

Moreover

$$\lim_{t \to \infty} A(t) = \lim_{t \to \infty}\left(1 - \frac{1}{t}\right) = 1.$$

So as the cut-off marches to the right, the shaded area climbs towards 1 (Figure 2). It is natural to *define* the area of the infinite region $S$ to be 1 and write

$$\int_1^\infty \frac{1}{x^2}\,dx = \lim_{t \to \infty} \int_1^t \frac{1}{x^2}\,dx = 1.$$

> **Figure 2 — Areas approaching 1.** Four panels of the same curve $y = 1/x^2$: shaded from 1 to 2 (area $\frac12$), from 1 to 3 (area $\frac23$), from 1 to 5 (area $\frac45$), and finally the whole region to the right of 1 (area $1$). Below they are overlaid as nested bands; each extra band adds the area between consecutive cut-offs.

```plot
{ "title": "Figure 2 — cut-offs t = 2, 3, 5 and ∞", "width": 480, "height": 300,
  "xRange": [0, 10], "yRange": [0, 1.4], "xStep": 1, "yStep": 0.25,
  "curves": [{"fn": "1/(x*x)", "domain": [0.85, 10]}],
  "fills": [{"fn": "1/(x*x)", "domain": [1, 2], "opacity": 0.45},
            {"fn": "1/(x*x)", "domain": [2, 3], "opacity": 0.32, "color": "#2f8f5b"},
            {"fn": "1/(x*x)", "domain": [3, 5], "opacity": 0.32, "color": "#b04a2f"},
            {"fn": "1/(x*x)", "domain": [5, 10], "opacity": 0.25, "color": "#7a5bb0"}],
  "annotations": [{"x": 2.2, "y": 0.75, "text": "t = 2: area 1/2"}, {"x": 3.4, "y": 0.5, "text": "t = 3: area 2/3"},
                  {"x": 5.2, "y": 0.3, "text": "t = 5: area 4/5"}, {"x": 7.5, "y": 0.12, "text": "t → ∞: area 1"}] }
```

The lesson: an infinitely long region can have finite area, provided its height shrinks fast enough. Using this as a template, Stewart defines the integral of any $f$ (not necessarily positive) over an infinite interval as a limit of integrals over finite intervals.

> **Definition 1 (Improper integral of Type 1).**
>
> **(a)** If $\int_a^t f(x)\,dx$ exists for every number $t \ge a$, then
> $$\int_a^\infty f(x)\,dx = \lim_{t \to \infty} \int_a^t f(x)\,dx$$
> provided this limit exists (as a finite number).
>
> **(b)** If $\int_t^b f(x)\,dx$ exists for every number $t \le b$, then
> $$\int_{-\infty}^b f(x)\,dx = \lim_{t \to -\infty} \int_t^b f(x)\,dx$$
> provided this limit exists (as a finite number).
>
> The improper integrals $\int_a^\infty f(x)\,dx$ and $\int_{-\infty}^b f(x)\,dx$ are called **convergent** if the corresponding limit exists and **divergent** if the limit does not exist.
>
> **(c)** If both $\int_a^\infty f(x)\,dx$ and $\int_{-\infty}^a f(x)\,dx$ are convergent, then we define
> $$\int_{-\infty}^\infty f(x)\,dx = \int_{-\infty}^a f(x)\,dx + \int_a^\infty f(x)\,dx.$$
>
> In part (c) any real number $a$ can be used (see Exercise 74).

What the letters mean: $f$ is the integrand; $a$ (or $b$) is the fixed finite endpoint; $t$ is a finite stand-in for the infinite endpoint, and the limit sends it off to $\pm\infty$. "Divergent" covers both a limit of $\pm\infty$ and a limit that fails to exist by oscillating (as with $\int_0^\infty \cos x\,dx$, where $\sin t$ never settles).

**The trap in part (c).** Both halves must converge *separately*. You may **not** compute $\lim_{t\to\infty}\int_{-t}^{t} f(x)\,dx$ instead: for $f(x) = x$ that symmetric limit is $0$, yet $\int_{-\infty}^\infty x\,dx$ diverges because $\int_0^\infty x\,dx = \infty$. Exercise 61 makes exactly this point. (The symmetric limit has a name, the *Cauchy principal value*, and it matters in physics and signal processing, but it is not the improper integral.)

### Area interpretation

When $f$ is positive, each integral in Definition 1 is an area. In case (a), if $f(x) \ge 0$ and $\int_a^\infty f(x)\,dx$ converges, the area of

$$S = \{(x, y) \mid x \ge a,\ 0 \le y \le f(x)\}$$

(Figure 3) is defined to be

$$A(S) = \int_a^\infty f(x)\,dx.$$

This is the sensible choice, because $\int_a^\infty f(x)\,dx$ is the limit as $t \to \infty$ of the area under $f$ from $a$ to $t$.

> **Figure 3 — The region $S$ under $y = f(x)$ to the right of $a$.** A positive, decreasing curve $y = f(x)$ starting at $x = a$ and tailing off towards the $x$-axis; everything under it to the right of $a$ is shaded and labelled $S$.

```plot
{ "title": "Figure 3 — S = {(x, y) | x ≥ a, 0 ≤ y ≤ f(x)}", "width": 460, "height": 280,
  "xRange": [0, 10], "yRange": [0, 1.5], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "1.2/(1 + 0.35*(x-1)*(x-1))", "domain": [0, 10], "label": "y = f(x)"}],
  "fills": [{"fn": "1.2/(1 + 0.35*(x-1)*(x-1))", "domain": [1, 10]}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 2.2, "y": 0.35, "text": "S"}, {"x": 1, "y": -0.07, "text": "a"}] }
```

### Example 1 — The harmonic integral diverges

Determine whether the integral $\int_1^\infty (1/x)\,dx$ is convergent or divergent.

*Solution.* By part (a) of Definition 1,

$$\int_1^\infty \frac{1}{x}\,dx = \lim_{t \to \infty} \int_1^t \frac{1}{x}\,dx = \lim_{t \to \infty} \ln|x|\,\Big]_1^t = \lim_{t \to \infty}(\ln t - \ln 1) = \lim_{t \to \infty} \ln t = \infty.$$

The limit does not exist as a finite number, so the improper integral $\int_1^\infty (1/x)\,dx$ is **divergent**. ∎

### Comparing $1/x^2$ and $1/x$

Put the opening example next to Example 1:

$$\int_1^\infty \frac{1}{x^2}\,dx \ \text{ converges}, \qquad \int_1^\infty \frac{1}{x}\,dx \ \text{ diverges}.$$

Geometrically, the curves $y = 1/x^2$ and $y = 1/x$ look much alike for $x > 0$, yet the region under $y = 1/x^2$ to the right of $x = 1$ (Figure 4) has finite area while the corresponding region under $y = 1/x$ (Figure 5) has infinite area. Both functions tend to 0 as $x \to \infty$, but $1/x^2$ does so *faster*. The values of $1/x$ simply do not shrink quickly enough for the accumulated area to level off.

This is the single most important intuition of the section: **tending to zero is not enough; the rate matters.** You will meet the identical story with series in Chapter 11, where $\sum 1/n^2$ converges and the harmonic series $\sum 1/n$ diverges; the Integral Test (Section 11.3) makes the connection exact.

> **Figure 4 — Finite area.** The curve $y = 1/x^2$, with the region under it to the right of $x = 1$ shaded and labelled "finite area".

```plot
{ "title": "Figure 4 — y = 1/x²: finite area", "width": 420, "height": 260,
  "xRange": [0, 8], "yRange": [0, 2], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "1/(x*x)", "domain": [0.71, 8], "label": "y = 1/x²"}],
  "fills": [{"fn": "1/(x*x)", "domain": [1, 8]}],
  "annotations": [{"x": 3.5, "y": 0.55, "text": "finite area"}] }
```

> **Figure 5 — Infinite area.** The curve $y = 1/x$, with the region under it to the right of $x = 1$ shaded and labelled "infinite area".

```plot
{ "title": "Figure 5 — y = 1/x: infinite area", "width": 420, "height": 260,
  "xRange": [0, 8], "yRange": [0, 2], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "1/x", "domain": [0.5, 8], "label": "y = 1/x"}],
  "fills": [{"fn": "1/x", "domain": [1, 8], "color": "#b04a2f"}],
  "annotations": [{"x": 3.5, "y": 0.6, "text": "infinite area"}] }
```

*Margin note in the book:* TEC Module 7.8 lets you investigate visually and numerically whether several improper integrals converge.

### Example 2 — An integral over $(-\infty, 0]$ by parts

Evaluate $\displaystyle\int_{-\infty}^0 x e^x\,dx$.

*Solution.* By part (b) of Definition 1,

$$\int_{-\infty}^0 x e^x\,dx = \lim_{t \to -\infty} \int_t^0 x e^x\,dx.$$

Integrate by parts with $u = x$, $dv = e^x\,dx$, so that $du = dx$ and $v = e^x$:

$$\int_t^0 x e^x\,dx = x e^x\Big]_t^0 - \int_t^0 e^x\,dx = (0 - t e^t) - (e^0 - e^t) = -t e^t - 1 + e^t.$$

Now take $t \to -\infty$ term by term. We know $e^t \to 0$ as $t \to -\infty$. The term $t e^t$ is an indeterminate product of type $(-\infty)\cdot 0$, so rewrite it as a quotient and use l'Hospital's Rule:

$$\lim_{t \to -\infty} t e^t = \lim_{t \to -\infty} \frac{t}{e^{-t}} = \lim_{t \to -\infty} \frac{1}{-e^{-t}} = \lim_{t \to -\infty}(-e^t) = 0.$$

Therefore

$$\int_{-\infty}^0 x e^x\,dx = \lim_{t \to -\infty}(-t e^t - 1 + e^t) = -0 - 1 + 0 = -1. \quad ∎$$

*Commentary.* The answer is negative, which is right: $x e^x < 0$ for $x < 0$, so the integral measures area *below* the axis. The key fact used is that the exponential beats any power: $t^n e^{t} \to 0$ as $t \to -\infty$ (equivalently $x^n e^{-x} \to 0$ as $x \to \infty$) for every $n$. You will use this constantly, for instance when computing the mean of an exponential distribution, $\int_0^\infty x\,\lambda e^{-\lambda x}\,dx = 1/\lambda$ (with $\lambda > 0$ the rate).

### Example 3 — An integral over the whole line

Evaluate $\displaystyle\int_{-\infty}^\infty \frac{1}{1 + x^2}\,dx$.

*Solution.* It is convenient to choose $a = 0$ in Definition 1(c):

$$\int_{-\infty}^\infty \frac{1}{1 + x^2}\,dx = \int_{-\infty}^0 \frac{1}{1 + x^2}\,dx + \int_0^\infty \frac{1}{1 + x^2}\,dx.$$

Evaluate the two halves separately. For the right half,

$$\int_0^\infty \frac{dx}{1 + x^2} = \lim_{t \to \infty} \int_0^t \frac{dx}{1 + x^2} = \lim_{t \to \infty} \tan^{-1}x\,\Big]_0^t = \lim_{t \to \infty}(\tan^{-1}t - \tan^{-1}0) = \lim_{t \to \infty}\tan^{-1}t = \frac{\pi}{2}.$$

For the left half,

$$\int_{-\infty}^0 \frac{dx}{1 + x^2} = \lim_{t \to -\infty} \int_t^0 \frac{dx}{1 + x^2} = \lim_{t \to -\infty} \tan^{-1}x\,\Big]_t^0 = \lim_{t \to -\infty}(\tan^{-1}0 - \tan^{-1}t) = 0 - \left(-\frac{\pi}{2}\right) = \frac{\pi}{2}.$$

Both integrals converge, so the given integral converges and

$$\int_{-\infty}^\infty \frac{1}{1 + x^2}\,dx = \frac{\pi}{2} + \frac{\pi}{2} = \pi.$$

Since $1/(1 + x^2) > 0$, the value is the area of the infinite region under $y = 1/(1 + x^2)$ and above the $x$-axis (Figure 6). ∎

*Commentary.* Dividing by $\pi$ gives a function with total area 1, the **Cauchy density** $\frac{1}{\pi(1 + x^2)}$. It is a famous warning in probability: the area converges, but $\int_{-\infty}^\infty \frac{x}{\pi(1 + x^2)}\,dx$ diverges (Exercise 11), so the Cauchy distribution has no mean. Heavy tails that decay like $1/x^2$ are exactly on the edge.

> **Figure 6 — area $= \pi$.** The bell-shaped curve $y = 1/(1 + x^2)$, peak 1 at $x = 0$, with the entire region between it and the $x$-axis shaded and labelled "area $= \pi$".

```plot
{ "title": "Figure 6 — y = 1/(1 + x²), area = π", "width": 480, "height": 260,
  "xRange": [-6, 6], "yRange": [0, 1.3], "xStep": 1, "yStep": 0.25,
  "curves": [{"fn": "1/(1 + x*x)", "label": "y = 1/(1 + x²)"}],
  "fills": [{"fn": "1/(1 + x*x)", "domain": [-6, 6]}],
  "annotations": [{"x": 2.6, "y": 0.5, "text": "area = π"}] }
```

### Example 4 — The $p$-integrals

For what values of $p$ is the integral $\displaystyle\int_1^\infty \frac{1}{x^p}\,dx$ convergent?

*Solution.* By Example 1, the integral diverges when $p = 1$, so assume $p \ne 1$. Then

$$\int_1^\infty \frac{1}{x^p}\,dx = \lim_{t \to \infty}\int_1^t x^{-p}\,dx = \lim_{t \to \infty}\left[\frac{x^{-p+1}}{-p+1}\right]_{x=1}^{x=t} = \lim_{t \to \infty}\frac{1}{1-p}\left[\frac{1}{t^{p-1}} - 1\right].$$

*If $p > 1$*, then $p - 1 > 0$, so $t^{p-1} \to \infty$ and $1/t^{p-1} \to 0$ as $t \to \infty$. Therefore

$$\int_1^\infty \frac{1}{x^p}\,dx = \frac{1}{1-p}(0 - 1) = \frac{1}{p - 1} \qquad \text{if } p > 1,$$

and the integral converges.

*If $p < 1$*, then $p - 1 < 0$ and

$$\frac{1}{t^{p-1}} = t^{1-p} \to \infty \quad \text{as } t \to \infty,$$

so the integral diverges. ∎

Stewart boxes the result for future reference.

> **(2)** $\displaystyle\int_1^\infty \frac{1}{x^p}\,dx$ is convergent if $p > 1$ and divergent if $p \le 1$.

Here $p$ is any real exponent. Check it against what you know: $p = 2$ gives $\frac{1}{2-1} = 1$, matching Figure 2; $p = 1$ is the divergent harmonic case. Box (2) is the yardstick for the Comparison Theorem in the next unit: to decide whether a messy integrand's tail is integrable, ask which power of $x$ it behaves like for large $x$. Its twin for Type 2 integrals, $\int_0^1 x^{-p}\,dx$, converges exactly when $p < 1$ (Exercise 57); note how the inequality flips.

---

*End of Unit 1 of Section 7.8. Unit 2 covers Type 2 improper integrals (discontinuous integrands) and the Comparison Theorem, Examples 5–10.*
