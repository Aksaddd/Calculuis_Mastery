# Chapter 5 Review — Exercises

*Covers pp. 409–411 of the book (PDF pp. 437–439). Full set: Review Exercises 1–71 (the review ends at the foot of p. 411; Problems Plus begins on p. 412). I keep Stewart's numbering, his groupings and his badges; the wording of each exercise is my own restatement, with all the data and math intact.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (None of the Chapter 5 Review exercises carries this badge.)
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Riemann sums, the definition, and the Fundamental Theorem (Exercises 1–8)

**1.** The graph of $f$ is given below. Compute the Riemann sum with six subintervals, using as sample points (a) left endpoints and (b) midpoints. For each, sketch the rectangles and say what the sum represents.

> **Figure — Exercise 1.** A grid with $x$ from $0$ to $6$ (gridlines every unit, ticks labeled $0$, $2$, $6$) and $y$ from about $-1$ to $3$ (tick labeled $2$). The curve $y = f(x)$ starts just above the axis at $x = 0$, climbs to a maximum a little above $2$ near $x = 1.5$, falls through the $x$-axis near $x = 4$, bottoms out near $y = -1$ around $x = 5.5$ and levels off at $x = 6$. The plot below is a smooth reconstruction of that shape; read the exact grid values from the book when you compute.

```plot
{ "title": "Exercise 1 — the given graph of f (reconstruction)", "width": 460, "height": 300,
  "xRange": [-0.3, 6.5], "yRange": [-1.5, 3], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0,0.3],[0.5,1.3],[1,1.9],[1.5,2.1],[2,2],[2.5,1.7],[3,1.2],[3.5,0.6],[4,0],[4.5,-0.6],[5,-0.9],[5.5,-1],[6,-1]], "mode": "line", "label": "y = f(x)"}] }
```

**2.** (a) For $f(x) = x - x^2$, $0 \le x \le 2$, evaluate the Riemann sum with four subintervals and right-endpoint sample points. Use a diagram to explain what that sum represents.

(b) Using the limit definition of the definite integral with right endpoints, find
$$\int_0^2 (x^2 - x)\,dx$$

(c) Check (b) with the Fundamental Theorem.

(d) Draw a diagram showing what the integral in (b) means geometrically.

**3.** Find the value of
$$\int_0^1 \left(x + \sqrt{1 - x^2}\right)dx$$
by reading it as a combination of areas.

**4.** Write
$$\lim_{n \to \infty} \sum_{i=1}^{n} \sin x_i\,\Delta x$$
as a definite integral over $[0, \pi]$, then evaluate it.

**5.** Given $\int_0^6 f(x)\,dx = 10$ and $\int_0^4 f(x)\,dx = 7$, find $\int_4^6 f(x)\,dx$.

**6.** `[CAS]` (a) Express $\displaystyle\int_1^5 (x + 2x^5)\,dx$ as a limit of Riemann sums with right-endpoint sample points. Have a computer algebra system evaluate the sum in closed form and then take the limit.

(b) Confirm (a) with the Fundamental Theorem.

**7.** The figure shows three graphs labeled $a$, $b$, $c$: they are $f$, $f'$ and $\int_0^x f(t)\,dt$ in some order. Decide which is which and justify your choice.

> **Figure — Exercise 7.** Three oscillating curves drawn on the same axes for $x \ge 0$, labeled $a$, $b$ and $c$. Curve $b$ starts high on the $y$-axis and has the largest swings; curve $c$ starts at the origin and rises; curve $a$ also starts at the origin with smaller, slower swings. The plot is a reconstruction with the same qualitative relationships (it is not Stewart's exact drawing); decide from slopes and turning points, not from formulas.

```plot
{ "title": "Exercise 7 — curves a, b, c (reconstruction)", "width": 460, "height": 300,
  "xRange": [-0.2, 6.5], "yRange": [-2.4, 2.4], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "(1 - cos(1.2*x))/1.2", "domain": [0, 6.3], "color": "#2e7d32", "label": "a"},
    {"fn": "1.2*cos(1.2*x)", "domain": [0, 6.3], "color": "#1f6fb2", "label": "b"},
    {"fn": "sin(1.2*x)", "domain": [0, 6.3], "color": "#b04a2f", "label": "c"}] }
```

**8.** Evaluate each:

(a) $\displaystyle\int_0^1 \frac{d}{dx}\left(e^{\arctan x}\right)dx$ (b) $\displaystyle\frac{d}{dx}\int_0^1 e^{\arctan x}\,dx$ (c) $\displaystyle\frac{d}{dx}\int_0^x e^{\arctan t}\,dt$

---

## Evaluate the integral, if it exists (Exercises 9–38)

**9–38.** Evaluate the integral, or explain why it does not exist.

**9.** $\displaystyle\int_1^2 (8x^3 + 3x^2)\,dx$

**10.** $\displaystyle\int_0^T (x^4 - 8x + 7)\,dx$

**11.** $\displaystyle\int_0^1 (1 - x^9)\,dx$

**12.** $\displaystyle\int_0^1 (1 - x)^9\,dx$

**13.** $\displaystyle\int_1^9 \frac{\sqrt{u} - 2u^2}{u}\,du$

**14.** $\displaystyle\int_0^1 \left(\sqrt[4]{u} + 1\right)^2 du$

**15.** $\displaystyle\int_0^1 y\,(y^2 + 1)^5\,dy$

**16.** $\displaystyle\int_0^2 y^2\sqrt{1 + y^3}\,dy$

**17.** $\displaystyle\int_1^5 \frac{dt}{(t - 4)^2}$

**18.** $\displaystyle\int_0^1 \sin(3\pi t)\,dt$

**19.** $\displaystyle\int_0^1 v^2\cos(v^3)\,dv$

**20.** $\displaystyle\int_{-1}^{1} \frac{\sin x}{1 + x^2}\,dx$

**21.** $\displaystyle\int_{-\pi/4}^{\pi/4} \frac{t^4\tan t}{2 + \cos t}\,dt$

**22.** $\displaystyle\int_0^1 \frac{e^x}{1 + e^{2x}}\,dx$

**23.** $\displaystyle\int \left(\frac{1 - x}{x}\right)^2 dx$

**24.** $\displaystyle\int_1^{10} \frac{x}{x^2 - 4}\,dx$

**25.** $\displaystyle\int \frac{x + 2}{\sqrt{x^2 + 4x}}\,dx$

**26.** $\displaystyle\int \frac{\csc^2 x}{1 + \cot x}\,dx$

**27.** $\displaystyle\int \sin \pi t\,\cos \pi t\,dt$

**28.** $\displaystyle\int \sin x\,\cos(\cos x)\,dx$

**29.** $\displaystyle\int \frac{e^{\sqrt{x}}}{\sqrt{x}}\,dx$

**30.** $\displaystyle\int \frac{\cos(\ln x)}{x}\,dx$

**31.** $\displaystyle\int \tan x\,\ln(\cos x)\,dx$

**32.** $\displaystyle\int \frac{x}{\sqrt{1 - x^4}}\,dx$

**33.** $\displaystyle\int \frac{x^3}{1 + x^4}\,dx$

**34.** $\displaystyle\int \sinh(1 + 4x)\,dx$

**35.** $\displaystyle\int \frac{\sec\theta\,\tan\theta}{1 + \sec\theta}\,d\theta$

**36.** $\displaystyle\int_0^{\pi/4} (1 + \tan t)^3\sec^2 t\,dt$

**37.** $\displaystyle\int_0^3 |x^2 - 4|\,dx$

**38.** $\displaystyle\int_0^4 |\sqrt{x} - 1|\,dx$

Watch 17 and 24: before reaching for an antiderivative, check whether the integrand is even defined (and bounded) on the whole interval of integration.

---

## Indefinite integrals checked by graphing (Exercises 39–40)

**39–40.** `[GRAPH]` Find the indefinite integral. Then check that the answer is plausible by graphing the integrand together with your antiderivative (take $C = 0$).

**39.** `[GRAPH]` $\displaystyle\int \frac{\cos x}{\sqrt{1 + \sin x}}\,dx$

**40.** `[GRAPH]` $\displaystyle\int \frac{x^3}{\sqrt{x^2 + 1}}\,dx$

---

## Areas and guesses from graphs (Exercises 41–42)

**41.** `[GRAPH]` From a graph, roughly estimate the area of the region under $y = x\sqrt{x}$, $0 \le x \le 4$. Then compute the area exactly.

**42.** `[GRAPH]` Graph $f(x) = \cos^2 x\,\sin^3 x$, use the picture to guess the value of $\int_0^{2\pi} f(x)\,dx$, and then evaluate the integral to confirm the guess.

---

## Find the derivative of the function (Exercises 43–48)

**43–48.** Differentiate the function.

**43.** $\displaystyle F(x) = \int_0^x \frac{t^2}{1 + t^3}\,dt$

**44.** $\displaystyle F(x) = \int_x^1 \sqrt{t + \sin t}\,dt$

**45.** $\displaystyle g(x) = \int_0^{x^4} \cos(t^2)\,dt$

**46.** $\displaystyle g(x) = \int_1^{\sin x} \frac{1 - t^2}{1 + t^4}\,dt$

**47.** $\displaystyle y = \int_{\sqrt{x}}^{x} \frac{e^t}{t}\,dt$

**48.** $\displaystyle y = \int_{2x}^{3x + 1} \sin(t^4)\,dt$

---

## Estimate with Property 8 (Exercises 49–50)

**49–50.** Estimate the integral using Property 8 of integrals ($m(b-a) \le \int_a^b f(x)\,dx \le M(b-a)$, where $m$ and $M$ are the minimum and maximum of $f$ on $[a, b]$, and $b - a$ is the length of the interval).

**49.** $\displaystyle\int_1^3 \sqrt{x^2 + 3}\,dx$

**50.** $\displaystyle\int_3^5 \frac{1}{x + 1}\,dx$

---

## Verify the inequality (Exercises 51–54)

**51–54.** Use properties of integrals to verify the inequality.

**51.** $\displaystyle\int_0^1 x^2\cos x\,dx \le \frac13$

**52.** $\displaystyle\int_{\pi/4}^{\pi/2} \frac{\sin x}{x}\,dx \le \frac{\sqrt{2}}{2}$

**53.** $\displaystyle\int_0^1 e^x\cos x\,dx \le e - 1$

**54.** $\displaystyle\int_0^1 x\sin^{-1}x\,dx \le \frac{\pi}{4}$

---

## Applications and further problems (Exercises 55–71)

**55.** Approximate $\displaystyle\int_0^3 \sin(x^3)\,dx$ with the Midpoint Rule, $n = 6$.

**56.** A particle on a line has velocity $v(t) = t^2 - t$ (meters per second). Over $0 \le t \le 5$, find (a) its displacement and (b) the total distance it travels.

**57.** Let $r(t)$ be the world's rate of oil consumption in barrels per year, with $t$ in years and $t = 0$ at January 1, 2000. Interpret $\displaystyle\int_0^8 r(t)\,dt$.

**58.** A runner's speed was measured with a radar gun at the times in the table. Estimate, by the Midpoint Rule, how far the runner went in those 5 seconds.

**Table — Exercise 58: radar-gun speeds**

| $t$ (s) | $v$ (m/s) | $t$ (s) | $v$ (m/s) |
|---|---|---|---|
| 0 | 0 | 3.0 | 10.51 |
| 0.5 | 4.67 | 3.5 | 10.67 |
| 1.0 | 7.34 | 4.0 | 10.76 |
| 1.5 | 8.86 | 4.5 | 10.81 |
| 2.0 | 9.73 | 5.0 | 10.81 |
| 2.5 | 10.22 | | |

**59.** A honeybee population grew at the rate of $r(t)$ bees per week, with the graph of $r$ shown. Use the Midpoint Rule with six subintervals to estimate how much the population grew over the first 24 weeks.

> **Figure — Exercise 59.** The rate $r$ (bees per week, vertical axis marked $4000$, $8000$, $12000$) against $t$ (weeks, horizontal axis marked $4, 8, \dots, 24$). The curve is near $0$ for the first few weeks, rises steeply after about week 8 to a single peak of roughly $12000$ in the low-to-mid teens of weeks, then falls back to almost $0$ by week 22–24. The plot is a smooth reconstruction of that bump; take the actual midpoint values from the book's graph.

```plot
{ "title": "Exercise 59 — r(t), bees per week (reconstruction)", "width": 460, "height": 300,
  "xRange": [0, 25], "yRange": [0, 13500], "xStep": 4, "yStep": 4000, "xLabel": "t (weeks)", "yLabel": "r",
  "curves": [{"fn": "12000*exp(-((x-14)*(x-14))/(2*2.8*2.8))", "domain": [0, 24]}] }
```

**60.** Let
$$f(x) = \begin{cases} -x - 1 & \text{if } -3 \le x \le 0 \\ -\sqrt{1 - x^2} & \text{if } 0 \le x \le 1 \end{cases}$$
Find $\displaystyle\int_{-3}^{1} f(x)\,dx$ by interpreting it as a difference of areas.

> **Figure — Exercise 60 (graph of the given f; Stewart gives only the formula).** A line from $(-3, 2)$ down to $(0, -1)$, then the lower quarter of the unit circle from $(0, -1)$ up to $(1, 0)$.

```plot
{ "title": "Exercise 60 — the piecewise function f", "width": 460, "height": 300,
  "xRange": [-3.3, 1.3], "yRange": [-1.4, 2.4], "xStep": 1, "yStep": 1,
  "curves": [{"piecewise": [
    {"fn": "-x - 1", "domain": [-3, 0], "endpoints": ["closed", "closed"]},
    {"fn": "-sqrt(max(0, 1 - x*x))", "domain": [0, 1], "endpoints": ["closed", "closed"]}]}] }
```

**61.** If $f$ is continuous and $\int_0^2 f(x)\,dx = 6$, find $\displaystyle\int_0^{\pi/2} f(2\sin\theta)\cos\theta\,d\theta$.

**62.** Section 5.3 introduced the Fresnel function $S(x) = \int_0^x \sin\!\left(\tfrac12\pi t^2\right)dt$. Fresnel's theory of light diffraction also uses
$$C(x) = \int_0^x \cos\!\left(\tfrac12\pi t^2\right)dt$$

(a) Find the intervals on which $C$ is increasing.

(b) Find the intervals on which $C$ is concave upward.

(c) `[CAS]` From a graph, solve
$$\int_0^x \cos\!\left(\tfrac12\pi t^2\right)dt = 0.7$$
to two decimal places.

(d) `[CAS]` Graph $C$ and $S$ together. How do the two graphs relate?

**63.** `[GRAPH]` Estimate the number $c$ for which the area under $y = \sinh cx$ from $x = 0$ to $x = 1$ equals $1$.

**64.** A long thin rod lies along the $x$-axis; its initial temperature is $C/(2a)$ for $|x| \le a$ and $0$ for $|x| > a$. If the rod's heat diffusivity is $k$, its temperature at position $x$ and time $t$ turns out to be
$$T(x, t) = \frac{C}{a\sqrt{4\pi k t}}\int_0^a e^{-(x-u)^2/(4kt)}\,du$$
The temperature profile produced by an initial hot spot concentrated at the origin is $\lim_{a \to 0} T(x, t)$. Compute this limit with l'Hospital's Rule.

**65.** Suppose $f$ is continuous and, for every $x$,
$$\int_0^x f(t)\,dt = x e^{2x} + \int_0^x e^{-t} f(t)\,dt$$
Find a formula for $f(x)$.

**66.** A function $h$ has $h(1) = -2$, $h'(1) = 2$, $h''(1) = 3$, $h(2) = 6$, $h'(2) = 5$, $h''(2) = 13$, and $h''$ is continuous everywhere. Find $\displaystyle\int_1^2 h''(u)\,du$.

**67.** Show that if $f'$ is continuous on $[a, b]$, then
$$2\int_a^b f(x)\,f'(x)\,dx = [f(b)]^2 - [f(a)]^2$$

**68.** Find
$$\lim_{h \to 0} \frac{1}{h}\int_2^{2+h} \sqrt{1 + t^3}\,dt$$

**69.** Prove that if $f$ is continuous on $[0, 1]$, then
$$\int_0^1 f(x)\,dx = \int_0^1 f(1 - x)\,dx$$

**70.** Evaluate
$$\lim_{n \to \infty} \frac1n\left[\left(\frac1n\right)^9 + \left(\frac2n\right)^9 + \left(\frac3n\right)^9 + \cdots + \left(\frac nn\right)^9\right]$$

**71.** Let $f$ be continuous with $f(0) = 0$, $f(1) = 1$, $f'(x) > 0$, and $\int_0^1 f(x)\,dx = \tfrac13$. Find $\displaystyle\int_0^1 f^{-1}(y)\,dy$.

---

## Study guide

**Must-do list.**

- **2** — the full loop of the chapter in one problem: a finite Riemann sum, the limit definition, FTC as a check, and the net-area picture.
- **7** and **8** — the two directions of "differentiation and integration are inverse processes"; 8(b) is the classic trap (the derivative of a number).
- **17, 24, 37, 38** — integrals that punish autopilot: a non-integrable integrand, and absolute values that force you to split the interval where the inside changes sign.
- **20, 21, 42** — odd-function symmetry kills the whole integral before you compute anything.
- **45–48** — FTC 1 with the chain rule, including variable lower limits (split at a constant).
- **56** — displacement versus distance (Concept Check 5).
- **58, 59** — numerical integration from data, the form integrals take in experimental work and in finance (integrating a measured rate).
- **61, 69, 71** — substitution as a tool for proofs and for moving between integrals, not just for computing antiderivatives. Exercise 71 is worth a picture: the area under $f$ plus the area to the left of it fill the unit square.
- **65, 68, 70** — recognizing FTC 1 or a Riemann sum hidden inside an unfamiliar expression.

**Applications.** Exercise 64 is the heat equation's fundamental solution, the same Gaussian kernel that appears as the normal density in probability and in option-pricing models; Exercise 62's Fresnel integrals come back in optics and signal processing.

---

*End of the Chapter 5 Review. Next: Problems Plus (p. 412).*
