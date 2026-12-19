# Section 7.8 — Improper Integrals: Type 2 and the Comparison Theorem

*Covers pp. 511–515 of the book (PDF pp. 539–543). This unit handles integrands with infinite discontinuities (Type 2 integrals), including the classic trap of an asymptote hiding inside the interval, and then the Comparison Theorem for deciding convergence without finding an antiderivative. Examples 5–10, Tables 1–2.*

---

## Type 2: Discontinuous Integrands

Now the interval is finite but the function blows up. Suppose $f$ is positive and continuous on a finite interval $[a, b)$ but has a vertical asymptote at $b$. Let $S$ be the unbounded region under the graph of $f$, above the $x$-axis, between $a$ and $b$. For Type 1 integrals the region stretched forever *horizontally*; here it stretches forever *vertically*. The part of $S$ between $a$ and $t$ (Figure 7), where $a < t < b$, has area

$$A(t) = \int_a^t f(x)\,dx.$$

If $A(t)$ approaches a definite number $A$ as $t \to b^-$, we say the area of $S$ is $A$ and write

$$\int_a^b f(x)\,dx = \lim_{t \to b^-}\int_a^t f(x)\,dx.$$

> **Figure 7 — Approaching a vertical asymptote at $b$.** A positive curve $y = f(x)$ rising steeply towards the dashed vertical asymptote $x = b$. The region under the curve from $a$ to $t$, with $t$ just short of $b$, is shaded.

```plot
{ "title": "Figure 7 — area from a to t, asymptote at x = b", "width": 460, "height": 300,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1/sqrt(5 - x)", "domain": [0.5, 4.94], "label": "y = f(x)"}],
  "fills": [{"fn": "1/sqrt(5 - x)", "domain": [1, 4.3]}],
  "lines": [{"type": "vertical", "x": 5, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1, "y": -0.15, "text": "a"}, {"x": 4.3, "y": -0.15, "text": "t"}, {"x": 5, "y": -0.15, "text": "b"}, {"x": 5.4, "y": 3.6, "text": "x = b"}] }
```

Stewart takes this equation as the definition of a Type 2 improper integral even when $f$ is not positive, and whatever kind of discontinuity $f$ has at $b$.

> **Definition 3 (Improper integral of Type 2).**
>
> **(a)** If $f$ is continuous on $[a, b)$ and is discontinuous at $b$, then
> $$\int_a^b f(x)\,dx = \lim_{t \to b^-}\int_a^t f(x)\,dx$$
> if this limit exists (as a finite number).
>
> **(b)** If $f$ is continuous on $(a, b]$ and is discontinuous at $a$, then
> $$\int_a^b f(x)\,dx = \lim_{t \to a^+}\int_t^b f(x)\,dx$$
> if this limit exists (as a finite number).
>
> The improper integral $\int_a^b f(x)\,dx$ is called **convergent** if the corresponding limit exists and **divergent** if the limit does not exist.
>
> **(c)** If $f$ has a discontinuity at $c$, where $a < c < b$, and both $\int_a^c f(x)\,dx$ and $\int_c^b f(x)\,dx$ are convergent, then we define
> $$\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx.$$

The symbols: $[a, b]$ is the finite interval of integration; $t$ is a point that creeps towards the bad point from the side where $f$ is continuous ($t \to b^-$ from the left, $t \to a^+$ from the right); $c$ is an interior bad point. As in Type 1, part (c) demands that **each piece converge on its own**; one divergent piece makes the whole integral divergent.

*Margin note.* Parts (b) and (c) are illustrated in Figures 8 and 9 for the case $f(x) \ge 0$ with vertical asymptotes at $a$ and at $c$ respectively.

> **Figure 8 — Asymptote at the left endpoint $a$.** A positive curve shooting up as $x \to a^+$ (dashed asymptote at $x = a$), decreasing to the right. The region under it from $t$ (just right of $a$) to $b$ is shaded.

```plot
{ "title": "Figure 8 — Definition 3(b): asymptote at a", "width": 420, "height": 280,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1/sqrt(x - 1)", "domain": [1.06, 5.5]}],
  "fills": [{"fn": "1/sqrt(x - 1)", "domain": [1.4, 5]}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1, "y": -0.15, "text": "a"}, {"x": 1.4, "y": -0.15, "text": "t"}, {"x": 5, "y": -0.15, "text": "b"}] }
```

> **Figure 9 — Asymptote at an interior point $c$.** A positive curve with a dashed vertical asymptote at $x = c$ between $a$ and $b$; the curve rises towards it from both sides. The regions from $a$ to $c$ and from $c$ to $b$ are both shaded.

```plot
{ "title": "Figure 9 — Definition 3(c): asymptote at c", "width": 420, "height": 280,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1/sqrt(3 - x)", "domain": [0.5, 2.94]}, {"fn": "1/sqrt(x - 3)", "domain": [3.06, 5.5]}],
  "fills": [{"fn": "1/sqrt(3 - x)", "domain": [1, 2.94]}, {"fn": "1/sqrt(x - 3)", "domain": [3.06, 5]}],
  "lines": [{"type": "vertical", "x": 3, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1, "y": -0.15, "text": "a"}, {"x": 3, "y": -0.15, "text": "c"}, {"x": 5, "y": -0.15, "text": "b"}] }
```

### Example 5 — A square-root singularity at the left end

Find $\displaystyle\int_2^5 \frac{1}{\sqrt{x - 2}}\,dx$.

*Solution.* First note why this is improper: $f(x) = 1/\sqrt{x - 2}$ has the vertical asymptote $x = 2$. Since the infinite discontinuity is at the left endpoint of $[2, 5]$, use part (b) of Definition 3:

$$\int_2^5 \frac{dx}{\sqrt{x-2}} = \lim_{t \to 2^+}\int_t^5 \frac{dx}{\sqrt{x-2}} = \lim_{t \to 2^+} 2\sqrt{x-2}\,\Big]_t^5 = \lim_{t \to 2^+} 2\left(\sqrt{3} - \sqrt{t-2}\right) = 2\sqrt{3}.$$

(The antiderivative comes from $\int u^{-1/2}\,du = 2u^{1/2}$ with $u = x - 2$; and $\sqrt{t - 2} \to 0$ as $t \to 2^+$.) So the integral converges, and since the integrand is positive its value is the area of the shaded region in Figure 10. ∎

*Commentary.* Compare with Box (2): near the bad point the integrand behaves like $(x-2)^{-1/2}$, a power $p = \frac12 < 1$. For Type 2 singularities, *small* exponents are the integrable ones (the spike is thin enough), the reverse of the Type 1 rule.

> **Figure 10 — area $= 2\sqrt3$.** The curve $y = 1/\sqrt{x - 2}$ for $2 < x \le 5$, rising to infinity as $x \to 2^+$; the region under it from 2 to 5 is shaded and labelled "area $= 2\sqrt{3}$".

```plot
{ "title": "Figure 10 — y = 1/√(x − 2), area = 2√3", "width": 460, "height": 300,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1/sqrt(x - 2)", "domain": [2.062, 5.5], "label": "y = 1/√(x − 2)"}],
  "fills": [{"fn": "1/sqrt(x - 2)", "domain": [2.062, 5]}],
  "lines": [{"type": "vertical", "x": 2, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 3.8, "y": 0.35, "text": "area = 2√3"}] }
```

### Example 6 — $\sec x$ near $\pi/2$

Determine whether $\displaystyle\int_0^{\pi/2}\sec x\,dx$ converges or diverges.

*Solution.* The integral is improper because $\lim_{x \to (\pi/2)^-}\sec x = \infty$. Using Definition 3(a) and Formula 14 of the Table of Integrals ($\int \sec x\,dx = \ln|\sec x + \tan x| + C$),

$$\int_0^{\pi/2}\sec x\,dx = \lim_{t \to (\pi/2)^-}\int_0^t \sec x\,dx = \lim_{t \to (\pi/2)^-}\ln|\sec x + \tan x|\,\Big]_0^t = \lim_{t \to (\pi/2)^-}\left[\ln(\sec t + \tan t) - \ln 1\right] = \infty,$$

because $\sec t \to \infty$ and $\tan t \to \infty$ as $t \to (\pi/2)^-$. The integral is **divergent**. ∎

*Commentary.* Near $\pi/2$, $\sec x = 1/\cos x \approx 1/(\pi/2 - x)$, a $p = 1$ singularity, which is the borderline divergent case. That quick estimate predicts the answer before you integrate.

### Example 7 — An asymptote inside the interval

Evaluate $\displaystyle\int_0^3 \frac{dx}{x - 1}$ if possible.

*Solution.* The line $x = 1$ is a vertical asymptote of the integrand, and it sits in the middle of $[0, 3]$. So use Definition 3(c) with $c = 1$:

$$\int_0^3 \frac{dx}{x-1} = \int_0^1 \frac{dx}{x-1} + \int_1^3 \frac{dx}{x-1},$$

where

$$\int_0^1 \frac{dx}{x-1} = \lim_{t \to 1^-}\int_0^t \frac{dx}{x-1} = \lim_{t \to 1^-}\ln|x - 1|\,\Big]_0^t = \lim_{t \to 1^-}\left(\ln|t - 1| - \ln|-1|\right) = \lim_{t \to 1^-}\ln(1 - t) = -\infty,$$

because $1 - t \to 0^+$ as $t \to 1^-$. Thus $\int_0^1 dx/(x-1)$ is divergent, which already makes $\int_0^3 dx/(x-1)$ divergent. There is no need to evaluate $\int_1^3 dx/(x-1)$. ∎

> **Warning.** Had you not noticed the asymptote at $x = 1$ and treated the integral as ordinary, you might have written
> $$\int_0^3 \frac{dx}{x-1} = \ln|x - 1|\,\Big]_0^3 = \ln 2 - \ln 1 = \ln 2.$$
> This is **wrong**: the integral is improper and must be computed with limits. The Fundamental Theorem of Calculus needs $f$ continuous on all of $[a, b]$, and here it is not.
>
> From now on, whenever you meet $\int_a^b f(x)\,dx$ you must decide, by examining $f$ on $[a, b]$, whether it is an ordinary definite integral or an improper one.

The practical habit: before integrating, scan the integrand for zeros of a denominator, logs of zero, $\tan$ or $\sec$ at odd multiples of $\pi/2$, and so on, *inside or at the ends of* the interval. Exercises 1 and 2 drill exactly this.

### Example 8 — $\ln x$ near 0

Evaluate $\displaystyle\int_0^1 \ln x\,dx$.

*Solution.* The function $f(x) = \ln x$ has a vertical asymptote at 0 since $\lim_{x \to 0^+}\ln x = -\infty$. So the integral is improper and

$$\int_0^1 \ln x\,dx = \lim_{t \to 0^+}\int_t^1 \ln x\,dx.$$

Integrate by parts with $u = \ln x$, $dv = dx$, $du = dx/x$, $v = x$:

$$\int_t^1 \ln x\,dx = x\ln x\,\Big]_t^1 - \int_t^1 dx = 1\ln 1 - t\ln t - (1 - t) = -t\ln t - 1 + t.$$

For the first term (type $0 \cdot (-\infty)$), use l'Hospital's Rule:

$$\lim_{t \to 0^+} t\ln t = \lim_{t \to 0^+}\frac{\ln t}{1/t} = \lim_{t \to 0^+}\frac{1/t}{-1/t^2} = \lim_{t \to 0^+}(-t) = 0.$$

Therefore

$$\int_0^1 \ln x\,dx = \lim_{t \to 0^+}(-t\ln t - 1 + t) = -0 - 1 + 0 = -1.$$

Figure 11 gives the geometric meaning: the shaded region above $y = \ln x$ and below the $x$-axis, for $0 < x \le 1$, has area 1. ∎

*Commentary.* The log singularity is milder than any power: $|\ln x|$ grows more slowly than $x^{-p}$ for every $p > 0$ as $x \to 0^+$, which is why it is integrable. In statistics, $-\int_0^1 \ln x\,dx = 1$ is the expected value of $-\ln U$ for $U$ uniform on $(0, 1)$, the standard trick for generating exponential random numbers.

> **Figure 11 — area $= 1$.** The curve $y = \ln x$ for $0 < x \le 3$, crossing the $x$-axis at $(1, 0)$ and plunging to $-\infty$ as $x \to 0^+$. The region between the curve and the $x$-axis for $0 < x \le 1$ (below the axis) is shaded and labelled "area $= 1$".

```plot
{ "title": "Figure 11 — y = ln x, shaded area = 1", "width": 420, "height": 300,
  "xRange": [0, 3], "yRange": [-4, 1.5], "xStep": 0.5, "yStep": 1,
  "curves": [{"fn": "log(x)", "domain": [0.019, 3], "label": "y = ln x"}],
  "fills": [{"fn": "log(x)", "domain": [0.019, 1]}],
  "points": [{"x": 1, "y": 0, "label": "1"}],
  "annotations": [{"x": 0.55, "y": -0.35, "text": "area = 1"}] }
```

---

## A Comparison Test for Improper Integrals

Often you cannot find the exact value of an improper integral (no elementary antiderivative), yet you still need to know whether it converges. The following theorem handles that. Stewart states it for Type 1 integrals; a similar theorem holds for Type 2.

> **Comparison Theorem.** Suppose that $f$ and $g$ are continuous functions with $f(x) \ge g(x) \ge 0$ for $x \ge a$.
>
> **(a)** If $\int_a^\infty f(x)\,dx$ is convergent, then $\int_a^\infty g(x)\,dx$ is convergent.
>
> **(b)** If $\int_a^\infty g(x)\,dx$ is divergent, then $\int_a^\infty f(x)\,dx$ is divergent.

Here $f$ is the larger function and $g$ the smaller, both non-negative from $a$ onward. Stewart omits the proof but Figure 12 makes it plausible: if the area under the top curve $y = f(x)$ is finite, so is the area under the bottom curve $y = g(x)$; if the area under $y = g(x)$ is infinite, so is the area under $y = f(x)$.

(The proof idea, if you want it: $G(t) = \int_a^t g(x)\,dx$ is increasing in $t$ because $g \ge 0$, and it is bounded above by $\int_a^\infty f(x)\,dx$. An increasing, bounded function has a finite limit, a fact you will see formalised for sequences in Section 11.1.)

**The reverse is not necessarily true.** If $\int_a^\infty g(x)\,dx$ converges, $\int_a^\infty f(x)\,dx$ may or may not converge; and if $\int_a^\infty f(x)\,dx$ diverges, $\int_a^\infty g(x)\,dx$ may or may not diverge. Being smaller than something divergent tells you nothing; being bigger than something convergent tells you nothing. The skill is choosing the right comparison, and Box (2) supplies the candidates: $1/x^p$ and, often, $e^{-x}$.

> **Figure 12 — Comparison.** Two positive curves to the right of $x = a$: the upper one labelled $f$, the lower one labelled $g$, with $f \ge g \ge 0$. Both tail off towards the $x$-axis.

```plot
{ "title": "Figure 12 — f(x) ≥ g(x) ≥ 0 for x ≥ a", "width": 460, "height": 280,
  "xRange": [0, 10], "yRange": [0, 2], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "1.8/(x - 0.2)", "domain": [1, 10], "label": "f"}, {"fn": "1.2/((x-0.2)*(x-0.2))", "domain": [1, 10], "color": "#24603a", "label": "g"}],
  "fills": [{"fn": "1.2/((x-0.2)*(x-0.2))", "domain": [1, 10], "color": "#24603a", "opacity": 0.18}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1, "y": -0.08, "text": "a"}, {"x": 3, "y": 0.85, "text": "f"}, {"x": 2.4, "y": 0.13, "text": "g"}] }
```

### Example 9 — The Gaussian integral converges

Show that $\displaystyle\int_0^\infty e^{-x^2}\,dx$ is convergent.

*Solution.* You cannot evaluate this directly: the antiderivative of $e^{-x^2}$ is not an elementary function (Section 7.5). Write

$$\int_0^\infty e^{-x^2}\,dx = \int_0^1 e^{-x^2}\,dx + \int_1^\infty e^{-x^2}\,dx.$$

The first integral on the right is an ordinary definite integral (continuous integrand on a finite interval), so it is a finite number. For the second, note that for $x \ge 1$ we have $x^2 \ge x$, hence $-x^2 \le -x$, and since the exponential is increasing,

$$e^{-x^2} \le e^{-x} \qquad (x \ge 1).$$

(See Figure 13.) The integral of $e^{-x}$ is easy:

$$\int_1^\infty e^{-x}\,dx = \lim_{t \to \infty}\int_1^t e^{-x}\,dx = \lim_{t \to \infty}\left(e^{-1} - e^{-t}\right) = e^{-1}.$$

So taking $f(x) = e^{-x}$ and $g(x) = e^{-x^2}$ in the Comparison Theorem, $\int_1^\infty e^{-x^2}\,dx$ is convergent. It follows that $\int_0^\infty e^{-x^2}\,dx$ is convergent. ∎

*Commentary.* Why split at 1? On $[0, 1)$ the inequality runs the wrong way ($x^2 < x$, so $e^{-x^2} > e^{-x}$). Splitting off a finite piece where the integrand is harmless is a standard move: convergence of an improper integral depends only on the tail (and on the bad points), never on a bounded stretch where the function is continuous.

> **Figure 13 — $e^{-x^2}$ lies under $e^{-x}$ for $x \ge 1$.** The curves $y = e^{-x}$ and $y = e^{-x^2}$ for $x \ge 0$. Both start at $(0, 1)$; the Gaussian is above on $(0, 1)$, they cross at $x = 1$, and to the right of 1 the Gaussian is below and dies off much faster.

```plot
{ "title": "Figure 13 — y = e^(−x) and y = e^(−x²)", "width": 460, "height": 280,
  "xRange": [0, 3], "yRange": [0, 1.2], "xStep": 0.5, "yStep": 0.25,
  "curves": [{"fn": "exp(-x)", "label": "y = e^(−x)"}, {"fn": "exp(-x*x)", "color": "#24603a", "label": "y = e^(−x²)"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 1, "y": 0.3679, "label": "(1, 1/e)"}] }
```

In Example 9, convergence was established without computing the value. Exercise 70 shows how to estimate the value as about $0.8862$. In probability theory the exact value matters (Section 8.5); multivariable calculus (Section 15.4) shows it is $\sqrt{\pi}/2$. Table 1 illustrates the definition: computer-generated values of $\int_0^t e^{-x^2}\,dx$ approach $\sqrt{\pi}/2$ as $t$ grows, and they converge very quickly because $e^{-x^2} \to 0$ extremely fast as $x \to \infty$.

**Table 1 — Partial integrals $\int_0^t e^{-x^2}\,dx$**

| $t$ | $\int_0^t e^{-x^2}\,dx$ |
|---|---|
| 1 | 0.7468241328 |
| 2 | 0.8820813908 |
| 3 | 0.8862073483 |
| 4 | 0.8862269118 |
| 5 | 0.8862269255 |
| 6 | 0.8862269255 |

*Commentary.* This integral is the heart of the normal distribution: $\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$, so $\frac{1}{\sqrt{2\pi}}e^{-z^2/2}$ (with $z$ the standardised variable) has total area 1. Every option-pricing formula of Black–Scholes type ultimately rests on it. Table 1 also shows why numerical truncation of light-tailed integrals is safe: by $t = 5$ the remaining tail is below $10^{-10}$.

### Example 10 — Divergence by comparison with $1/x$

The integral $\displaystyle\int_1^\infty \frac{1 + e^{-x}}{x}\,dx$ is divergent by the Comparison Theorem, because

$$\frac{1 + e^{-x}}{x} > \frac{1}{x}$$

and $\int_1^\infty (1/x)\,dx$ is divergent by Example 1 [or by (2) with $p = 1$]. ∎

Table 2 illustrates the divergence: the values of $\int_1^t [(1 + e^{-x})/x]\,dx$ do not appear to approach any fixed number.

**Table 2 — Partial integrals $\int_1^t [(1 + e^{-x})/x]\,dx$**

| $t$ | $\int_1^t [(1 + e^{-x})/x]\,dx$ |
|---|---|
| 2 | 0.8636306042 |
| 5 | 1.8276735512 |
| 10 | 2.5219648704 |
| 100 | 4.8245541204 |
| 1000 | 7.1271392134 |
| 10000 | 9.4297243064 |

*Commentary.* Read the table carefully: each tenfold increase in $t$ adds about $2.3026 = \ln 10$. That is the signature of logarithmic growth, $\int_1^t \frac{dx}{x} = \ln t$, and it is slow enough that a careless numerical experiment could mistake it for convergence. Divergence of this kind is exactly why you need theorems, not just tables. The comparison worked because $e^{-x}/x$ is a small, harmless perturbation; for large $x$ the integrand behaves like $1/x$.

---

*End of Unit 2 of Section 7.8. Unit 3 gives Exercises 1–80.*
