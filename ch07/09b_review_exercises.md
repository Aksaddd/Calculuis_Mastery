# Chapter 7 Review — Exercises

*Covers pp. 518–520 of the book (PDF pp. 546–548). Full set: Review Exercises 1–80. I keep Stewart's numbering and groupings. Every integral and all the data are given in full, and the instructions and word problems are restated briefly in my own words. Stewart notes that more practice in choosing a technique is in the exercises of Section 7.5.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (None in this set.)
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Evaluate the integral (Exercises 1–40)

**1–40.** Evaluate the integral.

Unlike the section exercises, these come with no label telling you which technique to use, so the first step is always to classify the integral. Before you compute anything, ask four questions: is there an easy substitution? Is the integrand a rational function? Is there a trig power or a square root of a quadratic? Is it a product that suggests parts?

**1.** $\displaystyle\int_0^5 \frac{x}{x + 10}\,dx$

**2.** $\displaystyle\int_0^5 y\,e^{-0.6y}\,dy$

**3.** $\displaystyle\int_0^{\pi/2} \frac{\cos\theta}{1 + \sin\theta}\,d\theta$

**4.** $\displaystyle\int_1^4 \frac{dt}{(2t + 1)^3}$

**5.** $\displaystyle\int_0^{\pi/2} \sin^3\theta\,\cos^2\theta\,d\theta$

**6.** $\displaystyle\int \frac{1}{y^2 - 4y - 12}\,dy$

**7.** $\displaystyle\int \frac{\sin(\ln t)}{t}\,dt$

**8.** $\displaystyle\int \frac{dx}{\sqrt{e^x - 1}}$

**9.** $\displaystyle\int_1^4 x^{3/2}\ln x\,dx$

**10.** $\displaystyle\int_0^1 \frac{\sqrt{\arctan x}}{1 + x^2}\,dx$

**11.** $\displaystyle\int_1^2 \frac{\sqrt{x^2 - 1}}{x}\,dx$

**12.** $\displaystyle\int_{-1}^{1} \frac{\sin x}{1 + x^2}\,dx$

**13.** $\displaystyle\int e^{\sqrt[3]{x}}\,dx$

**14.** $\displaystyle\int \frac{x^2 + 2}{x + 2}\,dx$

**15.** $\displaystyle\int \frac{x - 1}{x^2 + 2x}\,dx$

**16.** $\displaystyle\int \frac{\sec^6\theta}{\tan^2\theta}\,d\theta$

**17.** $\displaystyle\int x\sec x\tan x\,dx$

**18.** $\displaystyle\int \frac{x^2 + 8x - 3}{x^3 + 3x^2}\,dx$

**19.** $\displaystyle\int \frac{x + 1}{9x^2 + 6x + 5}\,dx$

**20.** $\displaystyle\int \tan^5\theta\,\sec^3\theta\,d\theta$

**21.** $\displaystyle\int \frac{dx}{\sqrt{x^2 - 4x}}$

**22.** $\displaystyle\int t\,e^{\sqrt{t}}\,dt$

**23.** $\displaystyle\int \frac{dx}{x\sqrt{x^2 + 1}}$

**24.** $\displaystyle\int e^x\cos x\,dx$

**25.** $\displaystyle\int \frac{3x^3 - x^2 + 6x - 4}{(x^2 + 1)(x^2 + 2)}\,dx$

**26.** $\displaystyle\int x\sin x\cos x\,dx$

**27.** $\displaystyle\int_0^{\pi/2} \cos^3 x\,\sin 2x\,dx$

**28.** $\displaystyle\int \frac{\sqrt[3]{x} + 1}{\sqrt[3]{x} - 1}\,dx$

**29.** $\displaystyle\int_{-1}^{1} x^5\sec x\,dx$

**30.** $\displaystyle\int \frac{dx}{e^x\sqrt{1 - e^{-2x}}}$

**31.** $\displaystyle\int_0^{\ln 10} \frac{e^x\sqrt{e^x - 1}}{e^x + 8}\,dx$

**32.** $\displaystyle\int_0^{\pi/4} \frac{x\sin x}{\cos^3 x}\,dx$

**33.** $\displaystyle\int \frac{x^2}{(4 - x^2)^{3/2}}\,dx$

**34.** $\displaystyle\int (\arcsin x)^2\,dx$

**35.** $\displaystyle\int \frac{1}{\sqrt{x + x^{3/2}}}\,dx$

**36.** $\displaystyle\int \frac{1 - \tan\theta}{1 + \tan\theta}\,d\theta$

**37.** $\displaystyle\int (\cos x + \sin x)^2\cos 2x\,dx$

**38.** $\displaystyle\int \frac{x^2}{(x + 2)^3}\,dx$

**39.** $\displaystyle\int_0^{1/2} \frac{x\,e^{2x}}{(1 + 2x)^2}\,dx$

**40.** $\displaystyle\int_{\pi/4}^{\pi/3} \frac{\sqrt{\tan\theta}}{\sin 2\theta}\,d\theta$

*Quick classification (check yourself after trying):* substitution: 3, 7, 10, 23, 30, 31; parts: 2, 9, 17, 24, 26, 32, 34, 39 (39 is parts with $u = xe^{2x}$, $dv = (1+2x)^{-2}dx$); partial fractions: 6, 15, 18, 25, 38; trig powers: 5, 16, 20, 27, 37; trig substitution or completing the square: 11, 19, 21, 33; rationalizing substitutions: 8, 13, 22, 28, 35; symmetry: 12 and 29 (odd integrands on $[-1, 1]$, so the value is $0$).

---

## Evaluate the integral or show that it is divergent (Exercises 41–50)

**41–50.** Evaluate the integral, or show that it diverges.

**41.** $\displaystyle\int_1^\infty \frac{1}{(2x + 1)^3}\,dx$

**42.** $\displaystyle\int_1^\infty \frac{\ln x}{x^4}\,dx$

**43.** $\displaystyle\int_2^\infty \frac{dx}{x\ln x}$

**44.** $\displaystyle\int_2^6 \frac{y}{\sqrt{y - 2}}\,dy$

**45.** $\displaystyle\int_0^4 \frac{\ln x}{\sqrt{x}}\,dx$

**46.** $\displaystyle\int_0^1 \frac{1}{2 - 3x}\,dx$

**47.** $\displaystyle\int_0^1 \frac{x - 1}{\sqrt{x}}\,dx$

**48.** $\displaystyle\int_{-1}^{1} \frac{dx}{x^2 - 2x}$

**49.** $\displaystyle\int_{-\infty}^{\infty} \frac{dx}{4x^2 + 4x + 5}$

**50.** $\displaystyle\int_1^\infty \frac{\tan^{-1}x}{x^2}\,dx$

Watch for hidden discontinuities: in 46 the integrand blows up at $x = \tfrac23$, inside $[0, 1]$, and in 48 at $x = 0$. Numbers 44, 45, 47 are improper at an endpoint.

---

## Indefinite integrals with graphical checks (Exercises 51–54)

**51–52.** `[GRAPH]` Find the indefinite integral. Then check that the answer is reasonable by graphing the integrand and the antiderivative (with $C = 0$) together.

**51.** `[GRAPH]` $\displaystyle\int \ln(x^2 + 2x + 2)\,dx$

**52.** `[GRAPH]` $\displaystyle\int \frac{x^3}{\sqrt{x^2 + 1}}\,dx$

**53.** `[GRAPH]` Graph $f(x) = \cos^2 x\,\sin^3 x$, use the graph to guess $\displaystyle\int_0^{2\pi} f(x)\,dx$, and then evaluate the integral to confirm your guess.

**54.** `[CAS]` Consider $\displaystyle\int x^5 e^{-2x}\,dx$.
(a) Describe how you would evaluate it by hand (without carrying it out).
(b) Describe how you would evaluate it with tables (without carrying it out).
(c) Evaluate it with a CAS.
(d) Graph the integrand and the indefinite integral together.

---

## Using the Table of Integrals (Exercises 55–60)

**55–58.** Evaluate the integral with the Table of Integrals on the Reference Pages.

**55.** $\displaystyle\int \sqrt{4x^2 - 4x - 3}\,dx$

**56.** $\displaystyle\int \csc^5 t\,dt$

**57.** $\displaystyle\int \cos x\,\sqrt{4 + \sin^2 x}\,dx$

**58.** $\displaystyle\int \frac{\cot x}{\sqrt{1 + 2\sin x}}\,dx$

**59.** Verify Formula 33 of the Table of Integrals (a) by differentiating and (b) with a trigonometric substitution.

**60.** Verify Formula 62 of the Table of Integrals.

---

## Improper integrals with parameters (Exercises 61–62)

**61.** Is there a number $n$ that makes $\displaystyle\int_0^\infty x^n\,dx$ convergent?

**62.** For which values of $a$ does $\displaystyle\int_0^\infty e^{ax}\cos x\,dx$ converge? Evaluate it for those $a$.

---

## Approximate integration (Exercises 63–70)

**63–64.** Approximate the integral with (a) the Trapezoidal Rule, (b) the Midpoint Rule and (c) Simpson's Rule, each with $n = 10$. Round to six decimal places.

**63.** $\displaystyle\int_2^4 \frac{1}{\ln x}\,dx$

**64.** $\displaystyle\int_1^4 \sqrt{x}\cos x\,dx$

**65.** Estimate the errors in parts (a) and (b) of Exercise 63. How large must $n$ be in each case to guarantee an error below $0.00001$?

**66.** Estimate the area under $y = e^x/x$ from $x = 1$ to $x = 4$ with Simpson's Rule and $n = 6$.

**67.** A car's speedometer reading $v$ was recorded once a minute (table below). Estimate the distance traveled with Simpson's Rule.

**Table — Speedometer readings (Exercise 67)**

| $t$ (min) | $v$ (mi/h) | $t$ (min) | $v$ (mi/h) |
|---|---|---|---|
| 0 | 40 | 6 | 56 |
| 1 | 42 | 7 | 57 |
| 2 | 45 | 8 | 57 |
| 3 | 49 | 9 | 55 |
| 4 | 52 | 10 | 56 |
| 5 | 54 | | |

(Watch the units: $t$ is in minutes and $v$ in miles per hour, so convert $\Delta t = 1$ min $= \tfrac{1}{60}$ h. With $n = 10$, $\Delta t$ is the step between readings.)

```plot
{ "title": "Exercise 67 — speedometer readings", "width": 460, "height": 280, "xRange": [0, 10.5], "yRange": [0, 60], "xStep": 1, "yStep": 10,
  "xLabel": "t (min)", "yLabel": "v (mi/h)",
  "curves": [{"data": [[0,40],[1,42],[2,45],[3,49],[4,52],[5,54],[6,56],[7,57],[8,57],[9,55],[10,56]], "mode": "scatter"}] }
```

**68.** A honeybee population grew at a rate of $r(t)$ bees per week, where $r$ is graphed below. Estimate the increase in the population over the first 24 weeks with Simpson's Rule and six subintervals.

> **Figure — The rate r(t) for Exercise 68.** Axes: $t$ in weeks from 0 to 24 (grid every 4 weeks); $r$ from 0 to 12000 (grid every 2000, labels at 4000, 8000, 12000). The curve is a symmetric bell shape. It is nearly 0 up to $t \approx 4$, rises through roughly 2400 at $t = 8$ to a peak of about 11,000 at $t = 12$, falls to roughly 2500 at $t = 16$, and is back near 0 by $t = 20$–24. The plot below is a smooth fit to the book's curve; read values from it only approximately.

```plot
{ "title": "Exercise 68 — rate of increase r(t) of the bee population", "width": 480, "height": 300, "xRange": [0, 26], "yRange": [0, 13000], "xStep": 4, "yStep": 2000,
  "xLabel": "t (weeks)", "yLabel": "r",
  "curves": [{"fn": "11200*exp(-((x-12)^2)/9.7)", "domain": [0, 24], "color": "#c2185b"}],
  "points": [{"x": 12, "y": 11200, "label": "peak ≈ 11,000 at t = 12"}] }
```

**69.** `[CAS]` Let $f(x) = \sin(\sin x)$.
(a) Use a graph to find an upper bound for $|f^{(4)}(x)|$.
(b) Approximate $\int_0^\pi f(x)\,dx$ with Simpson's Rule and $n = 10$, and use part (a) to estimate the error.
(c) How large must $n$ be to guarantee that $|E_S| < 0.00001$, where $E_S$ is the error of $S_n$?

**70.** Estimate the volume of a football with Simpson's Rule. The ball is 28 cm long. Its circumference is 53 cm at the widest point (the middle) and 45 cm at points 7 cm from each end.

> **Figure — A football, 28 cm long.** A photograph of an American football lying horizontally, with a dimension line underneath marking its length, 28 cm. It cannot be plotted. Below is a schematic profile built from the stated data instead.

Treat the ball as a solid of revolution about its long axis. Put $x$ along the axis from $-14$ to $14$. The radius at each station is circumference $/2\pi$: $r(\pm 14) = 0$, $r(\pm 7) = 45/(2\pi) \approx 7.16$, $r(0) = 53/(2\pi) \approx 8.44$ cm. The volume is $\int_{-14}^{14} \pi r(x)^2\,dx$, so Simpson's Rule uses the cross-section areas $\pi r^2$ at the 5 stations ($n = 4$, $\Delta x = 7$).

```plot
{ "title": "Exercise 70 — measured radius of the football (schematic)", "width": 480, "height": 260, "xRange": [-15, 15], "yRange": [-10, 10], "xStep": 7, "yStep": 5,
  "xLabel": "x (cm)", "yLabel": "radius (cm)",
  "curves": [
    {"data": [[-14,0],[-7,7.16],[0,8.44],[7,7.16],[14,0]], "mode": "line", "color": "#a0522d"},
    {"data": [[-14,0],[-7,-7.16],[0,-8.44],[7,-7.16],[14,0]], "mode": "line", "color": "#a0522d"}],
  "points": [{"x": -7, "y": 7.16, "label": "r ≈ 7.16"}, {"x": 0, "y": 8.44, "label": "r ≈ 8.44"}, {"x": 7, "y": 7.16}] }
```

---

## Comparison, area, volume and applications (Exercises 71–80)

**71.** Decide with the Comparison Theorem whether $\displaystyle\int_1^\infty \frac{x^3}{x^5 + 2}\,dx$ converges or diverges.

**72.** Find the area of the region bounded by the hyperbola $y^2 - x^2 = 1$ and the line $y = 3$.

**73.** Find the area between $y = \cos x$ and $y = \cos^2 x$ from $x = 0$ to $x = \pi$.

**74.** Find the area of the region bounded by $y = 1/(2 + \sqrt{x})$, $y = 1/(2 - \sqrt{x})$ and $x = 1$.

**75.** The region under $y = \cos^2 x$, $0 \le x \le \pi/2$, is rotated about the $x$-axis. Find the volume of the solid.

**76.** The same region as in Exercise 75 is rotated about the $y$-axis. Find the volume.

**77.** If $f'$ is continuous on $[0, \infty)$ and $\lim_{x\to\infty} f(x) = 0$, show that
$$\int_0^\infty f'(x)\,dx = -f(0)$$

**78.** The average value of a continuous $f$ on $[a, \infty)$ can be defined as
$$\lim_{t \to \infty} \frac{1}{t - a}\int_a^t f(x)\,dx$$
where $a$ is the fixed left endpoint and $t$ is a movable right endpoint, so $\frac{1}{t-a}\int_a^t f$ is the ordinary average over $[a, t]$.
(a) Find the average value of $y = \tan^{-1}x$ on $[0, \infty)$.
(b) If $f(x) \ge 0$ and $\int_a^\infty f(x)\,dx$ diverges, show that the average value of $f$ on $[a, \infty)$ equals $\lim_{x\to\infty} f(x)$, if that limit exists.
(c) If $\int_a^\infty f(x)\,dx$ converges, what is the average value of $f$ on $[a, \infty)$?
(d) Find the average value of $y = \sin x$ on $[0, \infty)$.

**79.** Show with the substitution $u = 1/x$ that
$$\int_0^\infty \frac{\ln x}{1 + x^2}\,dx = 0$$

**80.** Two point charges of the same sign, of sizes 1 and $q$, repel with force of magnitude
$$F = \frac{q}{4\pi\varepsilon_0 r^2}$$
where $q$ is the second charge, $r$ is the distance between the charges, and $\varepsilon_0$ is a constant (the permittivity of free space). The *potential* $V$ at a point $P$ due to $q$ is the work done in bringing a unit charge from infinity to $P$ along the line through $q$ and $P$. Find a formula for $V$.

---

## Study guide

The review set is your rehearsal for a mixed-technique test, so do the integrals in random order rather than by number.

- **Must-do integrals:** 6, 9, 11, 13, 18, 20, 21, 25, 28, 33, 36, 40. Between them they cover every technique of the chapter, and several (13, 28, 40) need you to *invent* a substitution.
- **Free points:** 12 and 29. Spot the odd integrand on a symmetric interval and write $0$.
- **Improper integrals:** 43, 45, 46, 48, 49, plus 61–62. Number 46 is the classic trap: it looks like a routine $\ln$ integral, but $x = \tfrac23$ lies inside the interval.
- **Numerical work:** 63 and 65 together (approximation *and* error bound), 67 (watch the units) and 69 (an error bound read off a graph).
- **Theory and applications:** 77, 78 and 79 are short proofs that reward understanding over computation. 80 links improper integrals to physics: set up the work as an integral of $F$ out to infinity.

---

*End of Unit 2 of the Chapter 7 Review. The Problems Plus that follow the review (p. 521 onward) are covered separately.*
