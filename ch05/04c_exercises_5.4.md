# Section 5.4 — Exercises

*Covers pp. 397–399 of the book (PDF pp. 425–427). Full set: Exercises 1–68, followed by the Writing Project on Newton, Leibniz and the invention of calculus. Stewart groups them by task; I preserve his groupings and numbering exactly. The integrands, limits, data and badges are Stewart's; the instructions of the word problems are restated in my own words.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Verify by differentiation (Exercises 1–4)

**1–4.** Verify by differentiation that the formula is correct.

**1.** $\displaystyle\int \frac{x}{\sqrt{x^2 + 1}}\,dx = \sqrt{x^2 + 1} + C$

**2.** `[HINT]` $\displaystyle\int x\cos x\,dx = x\sin x + \cos x + C$

**3.** $\displaystyle\int \cos^3 x\,dx = \sin x - \tfrac{1}{3}\sin^3 x + C$

**4.** $\displaystyle\int \frac{x}{\sqrt{a + bx}}\,dx = \frac{2}{3b^2}(bx - 2a)\sqrt{a + bx} + C$

---

## General indefinite integrals (Exercises 5–18)

**5–18.** Find the general indefinite integral.

**5.** $\displaystyle\int (x^2 + x^{-2})\,dx$

**6.** $\displaystyle\int \left(\sqrt{x^3} + \sqrt[3]{x^2}\right)dx$

**7.** $\displaystyle\int \left(x^4 - \tfrac{1}{2}x^3 + \tfrac{1}{4}x - 2\right)dx$

**8.** $\displaystyle\int (y^3 + 1.8y^2 - 2.4y)\,dy$

**9.** `[HINT]` $\displaystyle\int (1 - t)(2 + t^2)\,dt$

**10.** $\displaystyle\int v(v^2 + 2)^2\,dv$

**11.** $\displaystyle\int \frac{x^3 - 2\sqrt x}{x}\,dx$

**12.** $\displaystyle\int \left(x^2 + 1 + \frac{1}{x^2 + 1}\right)dx$

**13.** $\displaystyle\int (\sin x + \sinh x)\,dx$

**14.** $\displaystyle\int (\csc^2 t - 2e^t)\,dt$

**15.** $\displaystyle\int (\theta - \csc\theta\cot\theta)\,d\theta$

**16.** $\displaystyle\int \sec t\,(\sec t + \tan t)\,dt$

**17.** $\displaystyle\int (1 + \tan^2\alpha)\,d\alpha$

**18.** $\displaystyle\int \frac{\sin 2x}{\sin x}\,dx$

---

## Indefinite integrals with a graph of the family (Exercises 19–20)

**19–20.** `[GRAPH]` Find the general indefinite integral, and illustrate by graphing several members of the family on one screen.

**19.** `[GRAPH]` $\displaystyle\int \left(\cos x + \tfrac{1}{2}x\right)dx$

**20.** `[GRAPH]` $\displaystyle\int (e^x - 2x^2)\,dx$

---

## Evaluate the integral (Exercises 21–44)

**21–44.** Evaluate the integral.

**21.** $\displaystyle\int_0^2 (6x^2 - 4x + 5)\,dx$

**22.** $\displaystyle\int_1^3 (1 + 2x - 4x^3)\,dx$

**23.** `[HINT]` $\displaystyle\int_{-1}^0 (2x - e^x)\,dx$

**24.** $\displaystyle\int_{-2}^0 (u^5 - u^3 + u^2)\,du$

**25.** $\displaystyle\int_{-2}^2 (3u + 1)^2\,du$

**26.** $\displaystyle\int_0^4 (2v + 5)(3v - 1)\,dv$

**27.** $\displaystyle\int_1^4 \sqrt t\,(1 + t)\,dt$

**28.** $\displaystyle\int_0^9 \sqrt{2t}\,dt$

**29.** $\displaystyle\int_{-2}^{-1} \left(4y^3 + \frac{2}{y^3}\right)dy$

**30.** $\displaystyle\int_1^2 \frac{y + 5y^7}{y^3}\,dy$

**31.** `[HINT]` $\displaystyle\int_0^1 x\left(\sqrt[3]{x} + \sqrt[4]{x}\right)dx$

**32.** $\displaystyle\int_0^5 (2e^x + 4\cos x)\,dx$

**33.** $\displaystyle\int_1^4 \sqrt{\frac{5}{x}}\,dx$

**34.** $\displaystyle\int_1^9 \frac{3x - 2}{\sqrt x}\,dx$

**35.** $\displaystyle\int_0^{\pi} (4\sin\theta - 3\cos\theta)\,d\theta$

**36.** $\displaystyle\int_{\pi/4}^{\pi/3} \sec\theta\tan\theta\,d\theta$

**37.** $\displaystyle\int_0^{\pi/4} \frac{1 + \cos^2\theta}{\cos^2\theta}\,d\theta$

**38.** $\displaystyle\int_0^{\pi/3} \frac{\sin\theta + \sin\theta\tan^2\theta}{\sec^2\theta}\,d\theta$

**39.** $\displaystyle\int_1^{64} \frac{1 + \sqrt[3]{x}}{\sqrt x}\,dx$

**40.** $\displaystyle\int_{-10}^{10} \frac{2e^x}{\sinh x + \cosh x}\,dx$

**41.** $\displaystyle\int_0^{1/\sqrt 3} \frac{t^2 - 1}{t^4 - 1}\,dt$

**42.** $\displaystyle\int_1^2 \frac{(x - 1)^3}{x^2}\,dx$

**43.** `[HINT]` $\displaystyle\int_{-1}^2 (x - 2|x|)\,dx$

**44.** $\displaystyle\int_0^{3\pi/2} |\sin x|\,dx$

---

## Areas estimated from a graph, and areas integrated in $y$ (Exercises 45–48)

**45.** `[GRAPH]` Estimate the $x$-intercepts of the curve $y = x + x^2 - x^4$ from a graph. Then use those estimates to estimate the area of the region under the curve and above the $x$-axis.

```plot
{ "title": "Exercise 45 — y = x + x² − x⁴", "width": 420, "height": 280, "xRange": [-1.5, 1.8], "yRange": [-1.5, 1.5], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "x + x*x - x^4", "color": "#24603a", "width": 2}] }
```

**46.** `[GRAPH]` Do the same as in Exercise 45 for the curve $y = 2x + 3x^4 - 2x^6$.

**47.** The region to the right of the $y$-axis and to the left of the parabola $x = 2y - y^2$ (shaded in the figure) has area $\int_0^2 (2y - y^2)\,dy$. (Rotate the picture a quarter-turn clockwise and the region looks like the area under the curve $x = 2y - y^2$ from $y = 0$ to $y = 2$.) Find the area of the region.

> **Figure — Exercise 47.** The parabola $x = 2y - y^2$, opening to the left, passing through $(0, 0)$, $(1, 1)$ (its rightmost point) and $(0, 2)$. The region between it and the $y$-axis, for $0 \le y \le 2$, is shaded.

```plot
{ "title": "Exercise 47 — region left of x = 2y − y²", "width": 360, "height": 320, "xRange": [-0.3, 1.5], "yRange": [-0.2, 2.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0,0],[0.36,0.2],[0.64,0.4],[0.84,0.6],[0.96,0.8],[1,1],[0.96,1.2],[0.84,1.4],[0.64,1.6],[0.36,1.8],[0,2]], "color": "#e0a030"}],
  "curves": [{"param": {"x": "2*t - t*t", "y": "t"}, "t": [0, 2], "color": "#24603a", "width": 2}],
  "annotations": [{"x": 1.1, "y": 1.6, "text": "x = 2y − y²"}] }
```

**48.** `[HINT]` The shaded region is bounded by the $y$-axis, the line $y = 1$ and the curve $y = \sqrt[4]{x}$. Find its area by writing $x$ as a function of $y$ and integrating with respect to $y$, as in Exercise 47.

> **Figure — Exercise 48.** The curve $y = \sqrt[4]{x}$ for $0 \le x \le 1$, rising steeply from the origin to $(1, 1)$, and the horizontal line $y = 1$. The thin region between the $y$-axis, the line $y = 1$ and the curve (above the curve) is shaded.

```plot
{ "title": "Exercise 48 — between y = ⁴√x, y = 1 and the y-axis", "width": 360, "height": 300, "xRange": [-0.1, 1.3], "yRange": [-0.1, 1.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "1", "fn2": "x^0.25", "domain": [0, 1], "color": "#e0a030"}],
  "curves": [{"fn": "x^0.25", "domain": [0, 1.3], "color": "#24603a", "width": 2, "label": "y = ⁴√x"}, {"fn": "1", "color": "#1f6fb2"}],
  "annotations": [{"x": 0.6, "y": 1.1, "text": "y = 1"}] }
```

---

## What does the integral represent? (Exercises 49–56)

**49.** If $w'(t)$ is a child's rate of growth, in pounds per year, what is the meaning of $\int_5^{10} w'(t)\,dt$?

**50.** Current is the derivative of charge, $I(t) = Q'(t)$ (see Example 3 in Section 3.7). What is the meaning of $\int_a^b I(t)\,dt$?

**51.** `[HINT]` Oil leaks out of a tank at $r(t)$ gallons per minute at time $t$. What is the meaning of $\int_0^{120} r(t)\,dt$?

**52.** A population of honeybees starts at 100 bees and grows at $n'(t)$ bees per week. What is the meaning of $100 + \int_0^{15} n'(t)\,dt$?

**53.** The marginal revenue function $R'(x)$ (Section 4.7) is the derivative of the revenue $R(x)$ from selling $x$ units. What is the meaning of $\int_{1000}^{5000} R'(x)\,dx$?

**54.** If $f(x)$ is the slope of a trail $x$ miles from its start, what is the meaning of $\int_3^5 f(x)\,dx$?

**55.** With $x$ in meters and $f(x)$ in newtons, what are the units of $\int_0^{100} f(x)\,dx$?

**56.** With $x$ in feet and $a(x)$ in pounds per foot, what are the units of $da/dx$? What are the units of $\int_2^8 a(x)\,dx$?

---

## Displacement and distance (Exercises 57–60)

**57–58.** A particle moves along a line with the given velocity function (meters per second). Find (a) its displacement and (b) the distance it travels over the given time interval.

**57.** `[HINT]` $v(t) = 3t - 5, \quad 0 \le t \le 3$

**58.** $v(t) = t^2 - 2t - 8, \quad 1 \le t \le 6$

**59–60.** A particle moves along a line with the given acceleration function (in m/s²) and initial velocity. Find (a) the velocity at time $t$ and (b) the distance traveled over the given time interval.

**59.** `[HINT]` $a(t) = t + 4, \quad v(0) = 5, \quad 0 \le t \le 10$

**60.** $a(t) = 2t + 3, \quad v(0) = -4, \quad 0 \le t \le 3$

---

## Net change in applications (Exercises 61–68)

**61.** A rod 4 m long has linear density $\rho(x) = 9 + 2\sqrt x$ kilograms per meter, where $x$ is the distance in meters from one end. Find the rod's total mass.

**62.** Water drains from the bottom of a tank at $r(t) = 200 - 4t$ liters per minute, for $0 \le t \le 50$. How much water leaves the tank in the first 10 minutes?

**63.** A car's speedometer was read every 10 seconds, giving the table below. Estimate the distance the car traveled using the Midpoint Rule.

**Table — Exercise 63: speedometer readings**

| $t$ (s) | $v$ (mi/h) | $t$ (s) | $v$ (mi/h) |
|---|---|---|---|
| 0 | 0 | 60 | 56 |
| 10 | 38 | 70 | 53 |
| 20 | 52 | 80 | 50 |
| 30 | 58 | 90 | 47 |
| 40 | 55 | 100 | 45 |
| 50 | 51 | | |

**64.** During a volcanic eruption, the rate $r(t)$ at which solid material is thrown into the atmosphere is measured in tonnes (metric tons) per second, with $t$ in seconds:

**Table — Exercise 64: eruption rate**

| $t$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $r(t)$ | 2 | 10 | 24 | 36 | 46 | 54 | 60 |

(a) Give upper and lower estimates for the total amount $Q(6)$ of material erupted in the first 6 seconds.
(b) Estimate $Q(6)$ with the Midpoint Rule.

**65.** The marginal cost of producing $x$ yards of a fabric is $C'(x) = 3 - 0.01x + 0.000006x^2$ dollars per yard. By how much does the cost rise when production goes from 2000 yards to 4000 yards?

**66.** Water flows into and out of a storage tank; the graph shows the rate $r(t)$ at which the volume changes, in liters per day. The tank holds 25,000 L at $t = 0$. Use the Midpoint Rule to estimate how much water is in the tank four days later.

> **Figure — Exercise 66.** The rate $r(t)$ (L/day) for $0 \le t \le 4$, vertical axis from $-1000$ to $2000$. The curve starts positive at $t = 0$, rises to a peak of roughly $2000$ L/day a little after $t = 1$, falls through zero somewhere between $t = 2$ and $t = 3$, and ends near $-1000$ L/day at $t = 4$. The plot below is a smooth sketch of that shape; read the four midpoint values $r(0.5), r(1.5), r(2.5), r(3.5)$ from the book's graph when you solve the exercise.

```plot
{ "title": "Exercise 66 — rate of change of volume r(t) (sketch of the shape)", "width": 440, "height": 280,
  "xRange": [0, 4.3], "yRange": [-1200, 2300], "xStep": 1, "yStep": 1000, "xLabel": "t (days)", "yLabel": "r (L/day)",
  "curves": [{"data": [[0,1500],[0.5,1760],[1,1950],[1.5,1850],[2,1300],[2.5,500],[3,-250],[3.5,-750],[4,-1000]], "mode": "line", "color": "#24603a", "width": 2}] }
```

**67.** A **Lorenz curve** $y = L(x)$ summarizes how a country's income is shared among households. It lives on $[0, 1]$, runs from $(0, 0)$ to $(1, 1)$, and is continuous, increasing and concave upward. It is built by ranking households by income: the point $(a/100,\ b/100)$ lies on the curve when the poorest $a\%$ of households receive at most $b\%$ of total income. Perfect equality (the poorest $a\%$ always get exactly $a\%$) corresponds to the line $y = x$. The area between the Lorenz curve and $y = x$ therefore measures how far the distribution is from equality, and the **coefficient of inequality** is defined as that area divided by the area under $y = x$.

> **Figure — Exercise 67.** The unit square with the diagonal $y = x$ from $(0, 0)$ to $(1, 1)$, and below it a concave-up Lorenz curve $y = L(x)$ joining the same two endpoints.

```plot
{ "title": "Exercise 67 — a Lorenz curve below y = x", "width": 340, "height": 320, "xRange": [-0.05, 1.15], "yRange": [-0.05, 1.15], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "x", "fn2": "5*x*x/12 + 7*x/12", "domain": [0, 1], "color": "#5bb0d9"}],
  "curves": [{"fn": "x", "domain": [0, 1], "color": "#1f6fb2", "label": "y = x"}, {"fn": "5*x*x/12 + 7*x/12", "domain": [0, 1], "color": "#24603a", "width": 2, "label": "y = L(x)"}],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}] }
```

(a) Show that the coefficient of inequality equals twice the area between the Lorenz curve and $y = x$, that is,
$$\text{coefficient of inequality} = 2\int_0^1 [x - L(x)]\,dx .$$

(b) A certain country's income distribution has Lorenz curve
$$L(x) = \tfrac{5}{12}x^2 + \tfrac{7}{12}x .$$
What percentage of total income goes to the poorest 50% of households? Find the coefficient of inequality.

**68.** `[GRAPH]` The space shuttle *Endeavour* was launched on May 7, 1992, on mission STS-49 (installing a new perigee kick motor in an Intelsat communications satellite). The table gives its velocity from liftoff until the solid rocket boosters were jettisoned.

**Table — Exercise 68: Endeavour launch data**

| Event | Time (s) | Velocity (ft/s) |
|---|---|---|
| Launch | 0 | 0 |
| Begin roll maneuver | 10 | 185 |
| End roll maneuver | 15 | 319 |
| Throttle to 89% | 20 | 447 |
| Throttle to 67% | 32 | 742 |
| Throttle to 104% | 59 | 1325 |
| Maximum dynamic pressure | 62 | 1445 |
| Solid rocket booster separation | 125 | 4151 |

(a) With a graphing calculator or computer, fit a third-degree polynomial to these data.
(b) Use the model from (a) to estimate the height *Endeavour* had reached 125 seconds after liftoff.

```plot
{ "title": "Exercise 68 — Endeavour velocity data", "width": 440, "height": 280, "xRange": [0, 130], "yRange": [0, 4500], "xStep": 25, "yStep": 1000, "xLabel": "t (s)", "yLabel": "v (ft/s)",
  "curves": [{"data": [[0,0],[10,185],[15,319],[20,447],[32,742],[59,1325],[62,1445],[125,4151]], "mode": "scatter", "color": "#24603a"}] }
```

---

## Writing Project — Newton, Leibniz, and the Invention of Calculus

After the exercises Stewart sets a short research essay. The idea behind it: Newton and Leibniz did not discover integration or tangents from nothing (the Greeks, notably Eudoxus and Archimedes, computed areas by exhaustion, and Fermat and Barrow worked out tangents; Barrow, Newton's teacher at Cambridge, already saw that the two problems are inverse to each other). What Newton and Leibniz did was to turn that inverse relationship, the Fundamental Theorem, into a systematic calculus with general methods and notation.

You are asked to write on one of three topics, concentrating on methods and notation rather than biography, and ideally using a sourcebook of translated original texts:

- Newton's role in the development of calculus;
- Leibniz's role in the development of calculus;
- the priority dispute between their followers.

Stewart lists standard histories of mathematics (Boyer and Merzbach, Boyer, Edwards, Eves, Katz, Kline, the *Dictionary of Scientific Biography*) and sourcebooks (Fauvel and Gray, Smith, Struik) as references. A good angle for the notation question: compare Newton's dot notation $\dot x$ with Leibniz's $dy/dx$ and $\int$, and ask why the Leibniz symbols (the ones this whole chapter uses, down to the $dx$ in $\int f(x)\,dx$) won out.

---

## Study guide

**Must-do list.**

- **1, 4** — Verifying an antiderivative by differentiating is the universal answer check; 4 also drills the product and chain rules.
- **9, 11, 18** — Integrands that must be expanded, divided out, or simplified by an identity ($\sin 2x = 2\sin x\cos x$) before any table entry applies. This is the main skill of the section.
- **16, 17, 37, 38** — Trig integrands that collapse under $1 + \tan^2 = \sec^2$; exactly the Example 2 move.
- **29, 30, 33, 39** — Negative and fractional powers; the place most sign and arithmetic errors live.
- **40, 41** — Hidden simplifications ($\sinh x + \cosh x = e^x$; $t^4 - 1 = (t^2 - 1)(t^2 + 1)$). Spotting these is what separates a two-line answer from a dead end.
- **43, 44** — Integrals of absolute values: split at the sign change, as in Example 6(b). This is the distance-traveled skill in disguise.
- **47, 48** — Integrating with respect to $y$; preparation for areas between curves in Section 6.1.
- **49–56** — Interpretation and units. Expect these on exams; answer in a full sentence with units.
- **57–60** — Displacement versus distance; 59–60 add the step of building $v$ from $a$ and an initial condition.
- **63, 64, 66** — Net change from data with numerical rules (Midpoint, left/right bounds), exactly as in Example 7.
- **67** — The Lorenz curve and Gini-type coefficient: a direct link to economics and inequality measures.

**If short on time:** 9, 18, 37, 41, 43, 53, 58, 59, 63, 67.
