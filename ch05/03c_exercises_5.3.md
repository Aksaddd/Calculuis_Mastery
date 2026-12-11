# Section 5.3 — Exercises

*Covers pp. 387–390 of the book (PDF pp. 415–418). Full set: Exercises 1–76. Stewart groups them by task; I keep his groupings and numbering, give every problem's mathematics in full, and state the instructions in my own words.*

*Legend:*
- `[HINT]` — exercise number boxed in colour; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Concepts and area functions read from graphs (Exercises 1–4)

**1.** Explain precisely what the statement "differentiation and integration are inverse processes" means.

**2.** Let $g(x) = \int_0^x f(t)\,dt$, with $f$ as graphed below.
(a) Evaluate $g(x)$ for $x = 0, 1, 2, 3, 4, 5, 6$.
(b) Estimate $g(7)$.
(c) Where does $g$ attain a maximum value? A minimum value?
(d) Sketch a rough graph of $g$.

> **Figure for Exercise 2 — The graph of f.** On a unit grid: a straight segment from $(0, 1)$ down to $(2, -1)$ (crossing the $t$-axis at $t = 1$), a straight segment from $(2, -1)$ up to $(6, 3)$ (crossing the axis at $t = 3$ and passing through $(4, 1)$), then a curve falling steeply from $(6, 3)$ to $(7, 0)$, like a quarter-ellipse.

```plot
{ "title": "Exercise 2 — y = f(t)", "width": 420, "height": 280, "xRange": [-0.3, 8], "yRange": [-1.5, 3.5],
  "xStep": 1, "yStep": 1, "xLabel": "t", "yLabel": "y",
  "curves": [{"piecewise": [{"fn": "1 - x", "domain": [0, 2]}, {"fn": "x - 3", "domain": [2, 6]},
     {"fn": "3*sqrt(max(0, 1 - (x-6)*(x-6)))", "domain": [6, 7]}], "label": "f"}] }
```

**3.** `[HINT]` Let $g(x) = \int_0^x f(t)\,dt$, with $f$ as graphed below.
(a) Evaluate $g(0)$, $g(1)$, $g(2)$, $g(3)$ and $g(6)$.
(b) On what interval is $g$ increasing?
(c) Where does $g$ have a maximum value?
(d) Sketch a rough graph of $g$.

> **Figure for Exercise 3 — The graph of f.** On a unit grid, a polygonal path: flat at height 2 from $(0, 2)$ to $(1, 2)$; up to $(2, 4)$; steeply down to $(3, 0)$; down to $(5, -2)$ (crossing $(4, -1)$); flat at $-2$ to $(6, -2)$; up to $(7, 0)$.

```plot
{ "title": "Exercise 3 — y = f(t)", "width": 420, "height": 300, "xRange": [-0.5, 8], "yRange": [-3, 5],
  "xStep": 1, "yStep": 1, "xLabel": "t", "yLabel": "y",
  "curves": [{"data": [[0,2],[1,2],[2,4],[3,0],[5,-2],[6,-2],[7,0]], "mode": "line", "label": "f"}] }
```

**4.** Let $g(x) = \int_{-3}^x f(t)\,dt$, with $f$ as graphed below.
(a) Evaluate $g(-3)$ and $g(3)$.
(b) Estimate $g(-2)$, $g(-1)$ and $g(0)$.
(c) On what interval is $g$ increasing?
(d) Where does $g$ have a maximum value?
(e) Sketch a rough graph of $g$.
(f) From your graph in (e), sketch $g'(x)$ and compare it with the graph of $f$.

> **Figure for Exercise 4 — The graph of f.** A smooth curve on $[-3, 3]$: it starts at $(-3, 0)$, rises (concave down) to a maximum of 2 at $t = -1$, falls through the origin to a minimum of $-2$ at $t = 1$, and rises back to $(3, 0)$. The two humps are mirror images of each other through the origin. (Drawn from sine arcs matched to the grid points.)

```plot
{ "title": "Exercise 4 — y = f(t)", "width": 420, "height": 300, "xRange": [-3.5, 3.5], "yRange": [-2.5, 2.5],
  "xStep": 1, "yStep": 1, "xLabel": "t", "yLabel": "y",
  "curves": [{"piecewise": [{"fn": "2*sin(PI*(x+3)/4)", "domain": [-3, -1]}, {"fn": "2*cos(PI*(x+1)/2)", "domain": [-1, 0]},
     {"fn": "-2*sin(PI*x/2)", "domain": [0, 1]}, {"fn": "-2*cos(PI*(x-1)/4)", "domain": [1, 3]}], "label": "f"}] }
```

## FTC1 versus FTC2 (Exercises 5–6)

**5–6.** Sketch the region whose area is $g(x)$. Then compute $g'(x)$ two ways: (a) with Part 1 of the Fundamental Theorem, and (b) by first evaluating the integral with Part 2 and then differentiating.

**5.** $g(x) = \displaystyle\int_1^x t^2\,dt$

**6.** $g(x) = \displaystyle\int_0^x \left(1 + \sqrt{t}\right) dt$

> **Figure for Exercises 5–6 — The regions g(x) (drawn for x = 2).** Left idea: the region under $y = t^2$ from $t = 1$ to $t = x$. Right idea: the region under $y = 1 + \sqrt t$ from $t = 0$ to $t = x$. Both are shown here with $x = 2$; as $x$ moves, the right edge of the shading moves with it.

```plot
{ "title": "Exercises 5 and 6 — g(2) as areas", "width": 440, "height": 280, "xRange": [-0.2, 2.6], "yRange": [0, 4.5],
  "xStep": 0.5, "yStep": 1, "xLabel": "t", "yLabel": "y",
  "fills": [{"fn": "x*x", "domain": [1, 2], "color": "#c2185b"}, {"fn": "1 + sqrt(x)", "domain": [0, 2]}],
  "curves": [{"fn": "x*x", "domain": [0, 2.1], "color": "#c2185b", "label": "y = t² (Ex. 5)"},
             {"fn": "1 + sqrt(x)", "domain": [0, 2.5], "label": "y = 1 + √t (Ex. 6)"}] }
```

## Derivatives by FTC1 (Exercises 7–18)

**7–18.** Use Part 1 of the Fundamental Theorem of Calculus to differentiate the function.

**7.** $g(x) = \displaystyle\int_1^x \frac{1}{t^3 + 1}\,dt$

**8.** $g(x) = \displaystyle\int_3^x e^{t^2 - t}\,dt$

**9.** `[HINT]` $g(y) = \displaystyle\int_2^y t^2 \sin t\,dt$

**10.** $g(r) = \displaystyle\int_0^r \sqrt{x^2 + 4}\,dx$

**11.** $F(x) = \displaystyle\int_x^{\pi} \sqrt{1 + \sec t}\,dt$
$\left[\text{Hint: } \displaystyle\int_x^{\pi} \sqrt{1 + \sec t}\,dt = -\int_{\pi}^x \sqrt{1 + \sec t}\,dt\right]$

**12.** $G(x) = \displaystyle\int_x^1 \cos\sqrt{t}\,dt$

**13.** `[HINT]` $h(x) = \displaystyle\int_2^{1/x} \arctan t\,dt$

**14.** $h(x) = \displaystyle\int_0^{x^2} \sqrt{1 + r^3}\,dr$

**15.** $y = \displaystyle\int_0^{\tan x} \sqrt{t + \sqrt{t}}\,dt$

**16.** $y = \displaystyle\int_1^{\cos x} (1 + v^2)^{10}\,dv$

**17.** `[HINT]` $y = \displaystyle\int_{1 - 3x}^{1} \frac{u^3}{1 + u^2}\,du$

**18.** $y = \displaystyle\int_{e^x}^{0} \sin^3 t\,dt$

## Evaluating integrals by FTC2 (Exercises 19–42)

**19–42.** Evaluate the integral.

**19.** $\displaystyle\int_{-1}^{2} (x^3 - 2x)\,dx$

**20.** $\displaystyle\int_{-2}^{5} 6\,dx$

**21.** $\displaystyle\int_{1}^{4} (5 - 2t + 3t^2)\,dt$

**22.** $\displaystyle\int_{0}^{1} \left(1 + \tfrac12 u^4 - \tfrac25 u^9\right) du$

**23.** $\displaystyle\int_{0}^{1} x^{4/5}\,dx$

**24.** $\displaystyle\int_{1}^{8} \sqrt[3]{x}\,dx$

**25.** $\displaystyle\int_{1}^{2} \frac{3}{t^4}\,dt$

**26.** $\displaystyle\int_{\pi}^{2\pi} \cos\theta\,d\theta$

**27.** $\displaystyle\int_{0}^{2} x(2 + x^5)\,dx$

**28.** $\displaystyle\int_{0}^{1} \left(3 + x\sqrt{x}\right) dx$

**29.** $\displaystyle\int_{1}^{9} \frac{x - 1}{\sqrt{x}}\,dx$

**30.** $\displaystyle\int_{0}^{2} (y - 1)(2y + 1)\,dy$

**31.** $\displaystyle\int_{0}^{\pi/4} \sec^2 t\,dt$

**32.** $\displaystyle\int_{0}^{\pi/4} \sec\theta\tan\theta\,d\theta$

**33.** $\displaystyle\int_{1}^{2} (1 + 2y)^2\,dy$

**34.** $\displaystyle\int_{0}^{1} \cosh t\,dt$

**35.** $\displaystyle\int_{1}^{9} \frac{1}{2x}\,dx$

**36.** $\displaystyle\int_{0}^{1} 10^x\,dx$

**37.** $\displaystyle\int_{1/2}^{\sqrt3/2} \frac{6}{\sqrt{1 - t^2}}\,dt$

**38.** $\displaystyle\int_{0}^{1} \frac{4}{t^2 + 1}\,dt$

**39.** $\displaystyle\int_{-1}^{1} e^{u + 1}\,du$

**40.** $\displaystyle\int_{1}^{2} \frac{4 + u^2}{u^3}\,du$

**41.** $\displaystyle\int_{0}^{\pi} f(x)\,dx$, where $f(x) = \begin{cases} \sin x & \text{if } 0 \le x < \pi/2 \\ \cos x & \text{if } \pi/2 \le x \le \pi \end{cases}$

**42.** $\displaystyle\int_{-2}^{2} f(x)\,dx$, where $f(x) = \begin{cases} 2 & \text{if } -2 \le x \le 0 \\ 4 - x^2 & \text{if } 0 < x \le 2 \end{cases}$

## Misapplications of FTC2 (Exercises 43–46)

**43–46.** `[GRAPH]` Find the mistake in the equation.

**43.** $\displaystyle\int_{-2}^{1} x^{-4}\,dx = \frac{x^{-3}}{-3}\bigg]_{-2}^{1} = -\frac38$

**44.** $\displaystyle\int_{-1}^{2} \frac{4}{x^3}\,dx = -\frac{2}{x^2}\bigg]_{-1}^{2} = \frac32$

**45.** $\displaystyle\int_{\pi/3}^{\pi} \sec\theta\tan\theta\,d\theta = \sec\theta\Big]_{\pi/3}^{\pi} = -3$

**46.** $\displaystyle\int_{0}^{\pi} \sec^2 x\,dx = \tan x\Big]_{0}^{\pi} = 0$

## Areas: estimate, then compute exactly (Exercises 47–52)

**47–50.** `[GRAPH]` From a graph, make a rough estimate of the area of the region under the given curve; then find the exact area.

**47.** $y = \sqrt[3]{x}$, $\ 0 \le x \le 27$

**48.** $y = x^{-4}$, $\ 1 \le x \le 6$

**49.** $y = \sin x$, $\ 0 \le x \le \pi$

**50.** $y = \sec^2 x$, $\ 0 \le x \le \pi/3$

**51–52.** Evaluate the integral and interpret the result as a difference of areas, with a sketch.

**51.** `[HINT]` $\displaystyle\int_{-1}^{2} x^3\,dx$

**52.** $\displaystyle\int_{\pi/4}^{5\pi/2} \sin x\,dx$

## Derivatives with variable limits (Exercises 53–58)

**53–56.** Differentiate the function.

**53.** `[HINT]` $g(x) = \displaystyle\int_{2x}^{3x} \frac{u^2 - 1}{u^2 + 1}\,du$
$\left[\text{Hint: } \displaystyle\int_{2x}^{3x} f(u)\,du = \int_{2x}^{0} f(u)\,du + \int_{0}^{3x} f(u)\,du\right]$

**54.** $g(x) = \displaystyle\int_{\tan x}^{x^2} \frac{1}{\sqrt{2 + t^4}}\,dt$

**55.** $y = \displaystyle\int_{\sqrt{x}}^{x^3} \sqrt{t}\,\sin t\,dt$

**56.** $y = \displaystyle\int_{\cos x}^{5x} \cos(u^2)\,du$

**57.** Given $F(x) = \displaystyle\int_1^x f(t)\,dt$ with $f(t) = \displaystyle\int_1^{t^2} \frac{\sqrt{1 + u^4}}{u}\,du$, find $F''(2)$.

**58.** On what interval is the curve
$$y = \int_0^x \frac{1}{1 + t + t^2}\,dt$$
concave upward?

## Applications and special functions (Exercises 59–62)

**59.** Suppose $f(1) = 12$, $f'$ is continuous, and $\displaystyle\int_1^4 f'(x)\,dx = 17$. Find $f(4)$.

**60.** The **error function**
$$\operatorname{erf}(x) = \frac{2}{\sqrt{\pi}}\int_0^x e^{-t^2}\,dt$$
appears throughout probability, statistics and engineering.
(a) Prove that $\displaystyle\int_a^b e^{-t^2}\,dt = \tfrac12\sqrt{\pi}\,[\operatorname{erf}(b) - \operatorname{erf}(a)]$.
(b) Prove that $y = e^{x^2}\operatorname{erf}(x)$ satisfies the differential equation $y' = 2xy + 2/\sqrt{\pi}$.

**61.** Recall the Fresnel function $S$ from Example 3 (Figures 7 and 8 of Unit 1).
(a) Find the values of $x$ at which $S$ has local maxima.
(b) On which intervals is $S$ concave upward?
(c) `[CAS]` Using a graph, solve the following equation to two decimal places:
$$\int_0^x \sin(\pi t^2/2)\,dt = 0.2$$

**62.** `[HINT]` `[CAS]` The **sine integral function**
$$\operatorname{Si}(x) = \int_0^x \frac{\sin t}{t}\,dt$$
matters in electrical engineering. [The integrand $f(t) = (\sin t)/t$ is undefined at $t = 0$, but its limit there is 1; defining $f(0) = 1$ makes $f$ continuous everywhere.]
(a) Graph $\operatorname{Si}$.
(b) Find the values of $x$ at which $\operatorname{Si}$ has local maxima.
(c) Find the coordinates of the first inflection point to the right of the origin.
(d) Does $\operatorname{Si}$ have horizontal asymptotes?
(e) Solve, to one decimal place:
$$\int_0^x \frac{\sin t}{t}\,dt = 1$$

## Area functions of oscillating graphs (Exercises 63–64)

**63–64.** Let $g(x) = \int_0^x f(t)\,dt$, with $f$ as graphed.
(a) At which values of $x$ do the local maximum and minimum values of $g$ occur?
(b) Where does $g$ reach its absolute maximum value?
(c) On which intervals is $g$ concave downward?
(d) Sketch the graph of $g$.

**63.** `[HINT]`

> **Figure for Exercise 63 — The graph of f.** An oscillating curve on $[0, 9]$ whose swings grow: it starts at the origin, makes a small positive hump (height about 0.5) on $[0, 1]$, a negative trough (depth about 1.5) on $[1, 3]$, a large positive hump on $[3, 5]$ (rising past 3), a deep trough (about $-2.5$) on $[5, 7]$ and another large positive hump on $[7, 9]$. Its zeros are at $t = 0, 1, 3, 5, 7, 9$. (Heights are read approximately from the book's figure; the sign pattern and the zeros are what the exercise needs.)

```plot
{ "title": "Exercise 63 — y = f(t) (approximate)", "width": 440, "height": 300, "xRange": [-0.3, 9.5], "yRange": [-3, 3.5],
  "xStep": 1, "yStep": 1, "xLabel": "t", "yLabel": "y",
  "curves": [{"piecewise": [{"fn": "0.5*sin(PI*x)", "domain": [0, 1]}, {"fn": "-1.5*sin(PI*(x-1)/2)", "domain": [1, 3]},
     {"fn": "3.2*sin(PI*(x-3)/2)", "domain": [3, 5]}, {"fn": "-2.5*sin(PI*(x-5)/2)", "domain": [5, 7]},
     {"fn": "3.2*sin(PI*(x-7)/2)", "domain": [7, 9]}], "label": "f"}] }
```

**64.**

> **Figure for Exercise 64 — The graph of f.** A damped oscillation on $[0, 10]$: it starts at 0, rises to a peak of about 0.5 near $t = 1$, crosses zero near $t = 2$, dips to about $-0.25$ near $t = 3$, then alternates with peaks near $t = 5$ and $t = 9$ (about 0.17 and 0.1) and a trough near $t = 7$ (about $-0.12$), returning to 0 at $t = 10$. (Modelled here by $\sin(\pi t/2)/(1 + t)$, which matches the readable features.)

```plot
{ "title": "Exercise 64 — y = f(t) (approximate)", "width": 440, "height": 280, "xRange": [-0.3, 10.5], "yRange": [-0.3, 0.6],
  "xStep": 1, "yStep": 0.2, "xLabel": "t", "yLabel": "y",
  "curves": [{"fn": "sin(PI*x/2)/(1 + x)", "domain": [0, 10], "label": "f"}] }
```

## Riemann sums recognised (Exercises 65–66)

**65–66.** Recognise the sum as a Riemann sum for a function on $[0, 1]$ and use that to evaluate the limit.

**65.** $\displaystyle\lim_{n \to \infty} \sum_{i=1}^{n} \frac{i^3}{n^4}$

**66.** $\displaystyle\lim_{n \to \infty} \frac1n\left(\sqrt{\frac1n} + \sqrt{\frac2n} + \sqrt{\frac3n} + \cdots + \sqrt{\frac nn}\right)$

## Theory and inequalities (Exercises 67–74)

**67.** Prove Inequality (3) of the proof of FTC1 when $h < 0$.

**68.** For continuous $f$ and differentiable $g$ and $h$, find a formula for
$$\frac{d}{dx}\int_{g(x)}^{h(x)} f(t)\,dt$$

**69.** (a) Prove that $1 \le \sqrt{1 + x^3} \le 1 + x^3$ for $x \ge 0$.
(b) Prove that $1 \le \displaystyle\int_0^1 \sqrt{1 + x^3}\,dx \le 1.25$.

**70.** (a) Prove that $\cos(x^2) \ge \cos x$ for $0 \le x \le 1$.
(b) Conclude that $\displaystyle\int_0^{\pi/6} \cos(x^2)\,dx \ge \tfrac12$.

**71.** By comparing the integrand with a simpler function, prove that
$$0 \le \int_5^{10} \frac{x^2}{x^4 + x^2 + 1}\,dx \le 0.1$$

**72.** `[HINT]` Let
$$f(x) = \begin{cases} 0 & \text{if } x < 0 \\ x & \text{if } 0 \le x \le 1 \\ 2 - x & \text{if } 1 < x \le 2 \\ 0 & \text{if } x > 2 \end{cases} \qquad\text{and}\qquad g(x) = \int_0^x f(t)\,dt$$
(a) Write $g(x)$ piecewise, in the style of the formula for $f(x)$.
(b) Sketch $f$ and $g$.
(c) Where is $f$ differentiable? Where is $g$ differentiable?

**73.** `[HINT]` Find a function $f$ and a number $a$ with
$$6 + \int_a^x \frac{f(t)}{t^2}\,dt = 2\sqrt{x} \qquad\text{for all } x > 0$$

**74.** `[HINT]` In the figures below, area $B$ is three times area $A$. Express $b$ in terms of $a$.

> **Figure for Exercise 74 — Two regions under y = eˣ.** Left panel: the region $A$ under $y = e^x$ from $x = 0$ to $x = a$. Right panel: the region $B$ under the same curve from $x = 0$ to $x = b$, with $b > a$. Both regions are shaded. (Drawn with the sample values $a = 1$, $b = \ln(3e - 2) \approx 1.82$.)

```plot
{ "title": "Exercise 74 — A (pink) and B (blue) under y = eˣ", "width": 440, "height": 300, "xRange": [-0.5, 2.2], "yRange": [0, 7],
  "xStep": 0.5, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "fills": [{"fn": "exp(x)", "domain": [0, 1.82]}, {"fn": "exp(x)", "domain": [0, 1], "color": "#c2185b", "opacity": 0.35}],
  "curves": [{"fn": "exp(x)", "domain": [-0.5, 2], "label": "y = eˣ"}],
  "annotations": [{"x": 0.5, "y": 0.7, "text": "A"}, {"x": 1.4, "y": 1.5, "text": "B ⊃ A"}, {"x": 1, "y": -0.3, "text": "a"}, {"x": 1.82, "y": -0.3, "text": "b"}] }
```

*(In the book $A$ and $B$ are drawn in two separate panels; overlaid here, $B$ is the whole blue region from 0 to $b$, which contains $A$.)*

## Optimal replacement problems (Exercises 75–76)

**75.** *(Summary of the set-up.)* A machine loses value continuously at rate $f(t)$, where $t$ is the number of months since its last overhaul, and each overhaul costs a fixed amount $A$. The company wants the optimal time $T$ (months) between overhauls.
(a) Explain why $\int_0^t f(s)\,ds$ is the loss in value over the $t$ months since the last overhaul.
(b) Let
$$C(t) = \frac1t\left[A + \int_0^t f(s)\,ds\right]$$
What does $C$ represent, and why would the company want to minimise it?
(c) Show that $C$ has a minimum at the values $t = T$ where $C(T) = f(T)$.

**76.** *(Summary of the set-up.)* A computing system bought at initial value $V$ depreciates at rate $f(t)$ and accumulates maintenance costs at rate $g(t)$, with $t$ in months. The company wants the best time to replace it.
(a) With
$$C(t) = \frac1t\int_0^t [f(s) + g(s)]\,ds$$
show that the critical numbers of $C$ are the values $t$ where $C(t) = f(t) + g(t)$.
(b) Take
$$f(t) = \begin{cases} \dfrac{V}{15} - \dfrac{V}{450}\,t & \text{if } 0 < t \le 30 \\ 0 & \text{if } t > 30 \end{cases} \qquad\text{and}\qquad g(t) = \frac{Vt^2}{12{,}900}, \quad t > 0$$
Find the time $T$ at which the total depreciation $D(t) = \int_0^t f(s)\,ds$ equals the initial value $V$.
(c) Find the absolute minimum of $C$ on $(0, T]$.
(d) Sketch $C$ and $f + g$ on the same axes and check the result of part (a) in this case.

---

## Study guide

**Must-do list.**

- **2, 3, 4, 63, 64** — reading an area function from a graph: signs of $f$ give where $g$ rises and falls, zeros of $f$ give extrema of $g$, and the slope of $f$ gives the concavity of $g$ (since $g'' = f'$). Exam favourites.
- **5–6** — do both methods once; seeing FTC1 and FTC2 agree is the best way to believe the theorem.
- **11, 12, 13, 14, 17, 18** — variable lower limits (flip the integral, change sign) and composite upper limits (Chain Rule factor). Then **53–56** and **68** for both limits variable; 68 is the general formula you should be able to derive.
- **19–42** — pick a spread: 21, 24, 29, 31, 37, 38, 41, 42. The last two teach you to split at the break point of a piecewise function. Rewrite every integrand as a sum of powers before integrating (29, 30, 33).
- **43–46** — every one of these has a discontinuity hiding inside the interval; learn to spot it before integrating. This prevents the commonest serious error on exams.
- **51–52** — net signed area versus geometric area: an important distinction for Section 5.4 and for probability.
- **59** — the one-line version of FTC2: $f(4) = f(1) + \int_1^4 f'$. This is the Net Change Theorem in disguise.
- **60** — the error function and the normal distribution; essential if you will do any statistics or quantitative finance ($\Phi(x) = \tfrac12[1 + \operatorname{erf}(x/\sqrt2)]$).
- **72** — why $g$ is smoother than $f$: corners in $f$ become smooth points of $g$.
- **75–76** — a genuine optimisation-with-integrals model (average cost per unit time is minimised where it equals the marginal cost), the same logic as in economics' average-versus-marginal cost.

**If short of time:** 3, 9, 13, 17, 21, 29, 37, 41, 43, 51, 53, 59, 63, 68.
