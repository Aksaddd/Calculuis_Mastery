# Section 7.7 — Exercises

*Covers pp. 505–507 of the book (PDF pp. 533–535). Full set: Exercises 1–48. I keep Stewart's groupings and numbering; the instructions are restated in condensed form, with every integral, value of $n$, table and graph given in full.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Reading approximations off a graph (Exercises 1–4)

**1.** `[HINT]` Let $I = \displaystyle\int_0^4 f(x)\,dx$, where $f$ is the function graphed below.
(a) Use the graph to find $L_2$, $R_2$ and $M_2$.
(b) Is each of these an underestimate or an overestimate of $I$?
(c) Use the graph to find $T_2$. How does it compare with $I$?
(d) For an arbitrary $n$, put the numbers $L_n$, $R_n$, $M_n$, $T_n$ and $I$ in increasing order.

> **Figure — Exercise 1.** An increasing, concave-down curve $f$ on $[0, 4]$ drawn on a grid with squares $0.5$ wide and $0.5$ tall; $y$-axis marked $1, 2, 3$. The curve starts at $(0, 0.5)$ and passes through about $(1, 1.6)$, $(2, 2.5)$, $(3, 3.1)$, ending near $(4, 3.5)$.

```plot
{ "title": "Exercise 1 — y = f(x)", "width": 400, "height": 300, "xRange": [0, 4.2], "yRange": [0, 3.6], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"data": [[0,0.5],[0.5,1.07],[1,1.6],[1.5,2.08],[2,2.5],[2.5,2.84],[3,3.12],[3.5,3.34],[4,3.5]], "mode": "line", "label": "f"}] }
```

**2.** Estimates of $\displaystyle\int_0^2 f(x)\,dx$ by the left endpoint, right endpoint, Trapezoidal and Midpoint Rules (all with the same number of subintervals) came out as $0.7811$, $0.8675$, $0.8632$ and $0.9540$, in some order. Here $f$ is the function graphed below.
(a) Match each rule with its estimate.
(b) The true value of $\int_0^2 f(x)\,dx$ lies between which two of the approximations?

> **Figure — Exercise 2.** A positive, decreasing, concave-up curve $y = f(x)$ on $[0, 2]$, starting at height $1$ on the $y$-axis and falling to roughly $0.25$ at $x = 2$; the region beneath it is shaded.

```plot
{ "title": "Exercise 2 — y = f(x)", "width": 400, "height": 260, "xRange": [0, 2.4], "yRange": [0, 1.2],
  "fills": [{"fn": "exp(-0.7*x)", "domain": [0, 2], "color": "#e8a33d", "opacity": 0.35}],
  "curves": [{"fn": "exp(-0.7*x)", "domain": [0, 2], "label": "y = f(x)"}] }
```

**3.** `[HINT]` `[GRAPH]` Estimate $\displaystyle\int_0^1 \cos(x^2)\,dx$ by (a) the Trapezoidal Rule and (b) the Midpoint Rule, each with $n = 4$. Using a graph of the integrand, decide whether each answer is too small or too large. What does that tell you about the true value?

**4.** `[HINT]` `[GRAPH]` Graph $f(x) = \sin\!\left(\tfrac12 x^2\right)$ in the viewing rectangle $[0, 1]$ by $[0, 0.5]$, and let $I = \displaystyle\int_0^1 f(x)\,dx$.
(a) From the graph, decide whether $L_2$, $R_2$, $M_2$ and $T_2$ underestimate or overestimate $I$.
(b) For an arbitrary $n$, put $L_n$, $R_n$, $M_n$, $T_n$ and $I$ in increasing order.
(c) Compute $L_5$, $R_5$, $M_5$ and $T_5$. Judging from the graph, which do you expect to be the best estimate of $I$?

## Midpoint vs. Simpson against the exact value (Exercises 5–6)

**5–6.** Approximate the integral with the given $n$ by (a) the Midpoint Rule and (b) Simpson's Rule, rounding to six decimal places. Then compare with the exact value to find the error of each approximation.

**5.** $\displaystyle\int_0^{\pi} x^2 \sin x\,dx,\quad n = 8$

**6.** $\displaystyle\int_0^1 e^{-\sqrt{x}}\,dx,\quad n = 6$

## Trapezoidal, Midpoint and Simpson (Exercises 7–18)

**7–18.** Approximate the integral with the given $n$ by (a) the Trapezoidal Rule, (b) the Midpoint Rule and (c) Simpson's Rule, rounding to six decimal places.

**7.** $\displaystyle\int_0^2 \sqrt[4]{1 + x^2}\,dx,\quad n = 8$

**8.** $\displaystyle\int_0^{1/2} \sin(x^2)\,dx,\quad n = 4$

**9.** $\displaystyle\int_1^2 \frac{\ln x}{1 + x}\,dx,\quad n = 10$

**10.** $\displaystyle\int_0^3 \frac{dt}{1 + t^2 + t^4},\quad n = 6$

**11.** $\displaystyle\int_0^{1/2} \sin(e^{t/2})\,dt,\quad n = 8$

**12.** $\displaystyle\int_0^4 \sqrt{1 + \sqrt{x}}\,dx,\quad n = 8$

**13.** $\displaystyle\int_0^4 e^{\sqrt{t}} \sin t\,dt,\quad n = 8$

**14.** $\displaystyle\int_0^1 \sqrt{z}\,e^{-z}\,dz,\quad n = 10$

**15.** $\displaystyle\int_1^5 \frac{\cos x}{x}\,dx,\quad n = 8$

**16.** $\displaystyle\int_4^6 \ln(x^3 + 2)\,dx,\quad n = 10$

**17.** $\displaystyle\int_0^3 \frac{1}{1 + y^5}\,dy,\quad n = 6$

**18.** $\displaystyle\int_0^4 \cos\sqrt{x}\,dx,\quad n = 10$

## Error estimates and choosing n (Exercises 19–24)

**19.** (a) Compute $T_8$ and $M_8$ for $\displaystyle\int_0^1 \cos(x^2)\,dx$.
(b) Estimate the errors of the approximations in part (a).
(c) How large must $n$ be so that $T_n$ and $M_n$ for this integral are accurate to within $0.0001$?

**20.** (a) Compute $T_{10}$ and $M_{10}$ for $\displaystyle\int_1^2 e^{1/x}\,dx$.
(b) Estimate the errors of the approximations in part (a).
(c) How large must $n$ be so that $T_n$ and $M_n$ for this integral are accurate to within $0.0001$?

**21.** (a) Compute $T_{10}$, $M_{10}$ and $S_{10}$ for $\displaystyle\int_0^{\pi} \sin x\,dx$, together with the actual errors $E_T$, $E_M$ and $E_S$.
(b) Compare these actual errors with the bounds from (3) and (4).
(c) How large must $n$ be so that $T_n$, $M_n$ and $S_n$ for this integral are accurate to within $0.00001$?

**22.** How large must $n$ be to guarantee that Simpson's Rule approximates $\displaystyle\int_0^1 e^{x^2}\,dx$ to within $0.00001$?

**23.** `[CAS]` By hand, computing four derivatives and finding a good bound $K$ for $|f^{(4)}(x)|$ is often very hard; a CAS can compute $f^{(4)}$ and graph it, and the graph gives $K$. Use this for $I = \displaystyle\int_0^{2\pi} f(x)\,dx$, where $f(x) = e^{\cos x}$.
(a) Get a good upper bound for $|f''(x)|$ from a graph.
(b) Approximate $I$ by $M_{10}$.
(c) Use part (a) to estimate the error in part (b).
(d) Approximate $I$ with your CAS's built-in numerical integrator.
(e) How does the actual error compare with the estimate in part (c)?
(f) Get a good upper bound for $|f^{(4)}(x)|$ from a graph.
(g) Approximate $I$ by $S_{10}$.
(h) Use part (f) to estimate the error in part (g).
(i) How does the actual error compare with the estimate in part (h)?
(j) How large must $n$ be to guarantee that the error of $S_n$ is less than $0.0001$ in size?

**24.** `[CAS]` Do Exercise 23 for the integral $\displaystyle\int_{-1}^{1} \sqrt{4 - x^3}\,dx$.

## Watching the errors shrink (Exercises 25–28)

**25–26.** Compute $L_n$, $R_n$, $T_n$ and $M_n$ for $n = 5$, $10$ and $20$, and the matching errors $E_L$, $E_R$, $E_T$, $E_M$, rounding to six decimal places (a CAS sum command helps). What patterns do you see? In particular, what happens to each error when $n$ doubles?

**25.** $\displaystyle\int_0^1 x e^x\,dx$

**26.** $\displaystyle\int_1^2 \frac{1}{x^2}\,dx$

**27–28.** Compute $T_n$, $M_n$ and $S_n$ for $n = 6$ and $12$, and the matching errors $E_T$, $E_M$, $E_S$, rounding to six decimal places (a CAS sum command helps). What patterns do you see? In particular, what happens to each error when $n$ doubles?

**27.** $\displaystyle\int_0^2 x^4\,dx$

**28.** $\displaystyle\int_1^4 \frac{1}{\sqrt{x}}\,dx$

## Integrals from graphs and data (Exercises 29–38)

**29.** Estimate the area under the curve graphed below by (a) the Trapezoidal Rule, (b) the Midpoint Rule and (c) Simpson's Rule, each with $n = 6$.

> **Figure — Exercise 29.** A wavy positive curve on $[0, 6]$ on a grid with squares $0.5$ wide and $1$ tall, region beneath shaded. Approximate heights: $3.0$ at $x = 0$, a peak of about $5$ at $x = 1$, $4.0$ at $x = 2$, a trough of $2.0$ at $x = 3$, $3.0$ at $x = 4$, a second peak of about $4$ at $x = 5$, dropping to $1.0$ at $x = 6$.

```plot
{ "title": "Exercise 29 — the curve", "width": 460, "height": 280, "xRange": [0, 6.5], "yRange": [0, 6], "xStep": 0.5, "yStep": 1,
  "fills": [{"polygon": [[0,0],[0,3.0],[0.5,4.3],[1,5.0],[1.5,4.7],[2,4.0],[2.5,2.9],[3,2.0],[3.5,2.3],[4,3.0],[4.5,3.6],[5,4.0],[5.5,3.1],[6,1.0],[6,0]], "color": "#e8a33d", "opacity": 0.35}],
  "curves": [{"data": [[0,3.0],[0.5,4.3],[1,5.0],[1.5,4.7],[2,4.0],[2.5,2.9],[3,2.0],[3.5,2.3],[4,3.0],[4.5,3.6],[5,4.0],[5.5,3.1],[6,1.0]], "mode": "line"}] }
```

**30.** A kidney-shaped swimming pool was measured across at 2-meter intervals, giving the widths shown (in meters). Estimate the pool's area by Simpson's Rule.

> **Figure — Exercise 30.** Outline of a kidney-shaped pool with seven parallel width measurements (double-headed arrows) spaced 2 m apart. From left to right the widths are $6.2$, $7.2$, $6.8$, $5.6$, $5.0$, $4.8$, $4.8$ m; the outline closes at the outer measurements.

**31.** (a) Use the Midpoint Rule and the tabulated data to estimate $\displaystyle\int_0^{3.2} f(x)\,dx$.

**Table — Data for Exercise 31**

| $x$ | $f(x)$ | $x$ | $f(x)$ |
|---|---|---|---|
| 0.0 | 6.8 | 2.0 | 7.6 |
| 0.4 | 6.5 | 2.4 | 8.4 |
| 0.8 | 6.3 | 2.8 | 8.8 |
| 1.2 | 6.4 | 3.2 | 9.0 |
| 1.6 | 6.9 | | |

(b) Given that $-4 \le f''(x) \le 1$ for all $x$, estimate the error of the approximation in part (a).

**32.** A radar gun recorded a runner's speed over the first 5 seconds of a race (table). Estimate by Simpson's Rule the distance covered in those 5 seconds.

**Table — Runner's speed**

| $t$ (s) | $v$ (m/s) | $t$ (s) | $v$ (m/s) |
|---|---|---|---|
| 0 | 0 | 3.0 | 10.51 |
| 0.5 | 4.67 | 3.5 | 10.67 |
| 1.0 | 7.34 | 4.0 | 10.76 |
| 1.5 | 8.86 | 4.5 | 10.81 |
| 2.0 | 9.73 | 5.0 | 10.81 |
| 2.5 | 10.22 | | |

**33.** `[HINT]` The acceleration $a(t)$ of a car, in ft/s², is graphed below. Estimate by Simpson's Rule the increase in the car's velocity over the 6-second interval.

> **Figure — Exercise 33.** Acceleration $a$ (ft/s², axis marked $4, 8, 12$; grid squares $1$ s by $2$ ft/s²) against $t$ in seconds on $[0, 6]$. The curve starts at $0$, rises slowly then steeply through about $a(1) \approx 0.7$, $a(2) \approx 4.5$, $a(3) \approx 10$, peaks near $13$ at $t = 4$, and falls through $a(5) \approx 9$ back to $0$ at $t = 6$.

```plot
{ "title": "Exercise 33 — a(t)", "width": 400, "height": 280, "xRange": [0, 7], "yRange": [0, 14], "xStep": 1, "yStep": 2, "xLabel": "t (seconds)", "yLabel": "a",
  "curves": [{"data": [[0,0],[0.5,0.15],[1,0.7],[1.5,2.3],[2,4.5],[2.5,7.2],[3,10],[3.5,12.2],[4,13],[4.5,12],[5,9.2],[5.5,5],[6,0]], "mode": "line"}] }
```

**34.** Water leaked out of a tank at a rate of $r(t)$ liters per hour, with $r$ graphed below. Estimate by Simpson's Rule the total amount that leaked out during the first 6 hours.

> **Figure — Exercise 34.** Leak rate $r$ (axis marked $2, 4$; grid squares $1$ by $1$) against $t$ on $[0, 6]$ (the book's axis label reads "$t$ (seconds)"). A decreasing, concave-up curve from $r(0) = 4$ through about $r(1) = 3$, $r(2) \approx 2.3$, $r(3) \approx 1.9$, $r(4) \approx 1.4$, $r(5) \approx 1.1$ to $r(6) = 1$.

```plot
{ "title": "Exercise 34 — r(t)", "width": 400, "height": 260, "xRange": [0, 7], "yRange": [0, 5], "xStep": 1, "yStep": 1, "xLabel": "t", "yLabel": "r",
  "curves": [{"data": [[0,4],[0.5,3.4],[1,3.0],[1.5,2.6],[2,2.3],[2.5,2.1],[3,1.9],[3.5,1.65],[4,1.4],[4.5,1.25],[5,1.1],[5.5,1.03],[6,1.0]], "mode": "line"}] }
```

**35.** `[HINT]` The table (from San Diego Gas and Electric) lists the power consumption $P$, in megawatts, of San Diego County from midnight to 6:00 AM on December 8, 1999. Estimate by Simpson's Rule the energy used over that period, using the fact that power is the derivative of energy.

**Table — Power consumption**

| $t$ | $P$ | $t$ | $P$ |
|---|---|---|---|
| 0:00 | 1814 | 3:30 | 1611 |
| 0:30 | 1735 | 4:00 | 1621 |
| 1:00 | 1686 | 4:30 | 1666 |
| 1:30 | 1646 | 5:00 | 1745 |
| 2:00 | 1637 | 5:30 | 1886 |
| 2:30 | 1609 | 6:00 | 2052 |
| 3:00 | 1604 | | |

**36.** The graph shows traffic on an Internet service provider's T1 data line from midnight to 8:00 AM; $D$ is the throughput in megabits per second. Estimate by Simpson's Rule the total amount of data transmitted in that period.

> **Figure — Exercise 36.** Throughput $D$ (axis marked $0.4$, $0.8$; grid squares $1$ hour by $0.1$) against $t$ in hours on $[0, 8]$. A jagged, generally rising curve: about $0.35$ at $t = 0$, dipping to about $0.32$ at $t = 1$ (minimum near $0.28$ just after), $0.40$ at $t = 2$, $0.50$ at $t = 3$ and $t = 4$, a small spike near $0.59$ just before $t = 5$, about $0.56$ at $t = 5$ and $t = 6$, then a steep climb to about $0.80$ at $t = 7$ and $0.88$ at $t = 8$.

```plot
{ "title": "Exercise 36 — D(t)", "width": 400, "height": 320, "xRange": [0, 8.5], "yRange": [0, 0.9], "xStep": 1, "yStep": 0.1, "xLabel": "t (hours)", "yLabel": "D",
  "curves": [{"data": [[0,0.35],[0.5,0.355],[1,0.315],[1.3,0.28],[1.6,0.35],[2,0.40],[2.3,0.40],[2.5,0.43],[3,0.50],[3.2,0.49],[3.5,0.505],[4,0.50],[4.5,0.57],[4.7,0.59],[4.8,0.56],[5,0.555],[5.5,0.565],[6,0.55],[6.5,0.625],[7,0.80],[7.5,0.84],[8,0.88]], "mode": "line"}] }
```

**37.** The region graphed below is rotated about the $y$-axis to form a solid. Estimate its volume by Simpson's Rule with $n = 8$.

> **Figure — Exercise 37.** A region under a curve on $[2, 10]$ (grid squares $1$ by $1$; $x$-axis marked $2, 4, 6, 8, 10$, $y$-axis marked $2, 4$), shaded. The curve starts at $0$ at $x = 2$ and passes through about $(3, 1.5)$, $(4, 1.9)$, $(5, 2.2)$, $(6, 3.0)$, $(7, 3.8)$, $(8, 4.0)$, $(9, 3.0)$, returning to $0$ at $x = 10$.

```plot
{ "title": "Exercise 37 — the region", "width": 460, "height": 260, "xRange": [0, 11], "yRange": [0, 5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[2,0],[2.5,1.0],[3,1.5],[4,1.9],[5,2.2],[6,3.0],[7,3.8],[8,4.0],[8.5,3.7],[9,3.0],[9.5,1.8],[10,0]], "color": "#e8a33d", "opacity": 0.35}],
  "curves": [{"data": [[2,0],[2.5,1.0],[3,1.5],[4,1.9],[5,2.2],[6,3.0],[7,3.8],[8,4.0],[8.5,3.7],[9,3.0],[9.5,1.8],[10,0]], "mode": "line"}] }
```

**38.** The table gives a force $f(x)$ in newtons at positions $x$ in meters. Estimate by Simpson's Rule the work the force does in moving an object 18 m.

**Table — Force data**

| $x$ | 0 | 3 | 6 | 9 | 12 | 15 | 18 |
|---|---|---|---|---|---|---|---|
| $f(x)$ | 9.8 | 9.1 | 8.5 | 8.0 | 7.7 | 7.5 | 7.4 |

## Applications with formulas (Exercises 39–42)

**39.** The region bounded by $y = e^{-1/x}$, $y = 0$, $x = 1$ and $x = 5$ is rotated about the $x$-axis. Estimate the volume of the solid by Simpson's Rule with $n = 8$.

**40.** `[CAS]` A pendulum of length $L$ swings out to a maximum angle $\theta_0$ from the vertical. Newton's Second Law leads to the period $T$ (time for one complete swing)
$$T = 4\sqrt{\frac{L}{g}} \int_0^{\pi/2} \frac{dx}{\sqrt{1 - k^2 \sin^2 x}}$$
where $k = \sin\!\left(\tfrac12 \theta_0\right)$ and $g$ is the acceleration due to gravity. For $L = 1$ m and $\theta_0 = 42^\circ$, find the period using Simpson's Rule with $n = 10$.

> **Figure — Exercise 40.** A pendulum hanging from a hatched ceiling: a dashed vertical line marks the rest position, the rod is drawn swung out to angle $\theta_0$ from it with the bob at its end, and a dashed arc shows the bob's path. (A physical set-up; no plot.)

**41.** Light of wavelength $\lambda$ passing through a diffraction grating with $N$ slits at angle $\theta$ has intensity $I(\theta) = N^2 \sin^2 k / k^2$, where $k = (\pi N d \sin\theta)/\lambda$ and $d$ is the spacing between adjacent slits. A helium–neon laser of wavelength $\lambda = 632.8 \times 10^{-9}$ m emits a narrow band of light, $-10^{-6} < \theta < 10^{-6}$, through a grating with $10{,}000$ slits spaced $10^{-4}$ m apart. Estimate the total intensity $\displaystyle\int_{-10^{-6}}^{10^{-6}} I(\theta)\,d\theta$ leaving the grating by the Midpoint Rule with $n = 10$.

**42.** Approximate $\displaystyle\int_0^{20} \cos(\pi x)\,dx$ by the Trapezoidal Rule with $n = 10$ and compare with the exact value. Explain the discrepancy.

## Theory (Exercises 43–48)

**43.** Sketch a continuous function on $[0, 2]$ for which the Trapezoidal Rule with $n = 2$ is more accurate than the Midpoint Rule.

**44.** Sketch a continuous function on $[0, 2]$ for which the right endpoint approximation with $n = 2$ is more accurate than Simpson's Rule.

**45.** `[HINT]` Show that if $f$ is positive and $f''(x) < 0$ for $a \le x \le b$, then
$$T_n < \int_a^b f(x)\,dx < M_n$$

**46.** Show that Simpson's Rule gives the exact value of $\displaystyle\int_a^b f(x)\,dx$ whenever $f$ is a polynomial of degree at most $3$.

**47.** Show that $\tfrac12 (T_n + M_n) = T_{2n}$.

**48.** Show that $\tfrac13 T_n + \tfrac23 M_n = S_{2n}$.

---

## Study guide

Must-do list, and why:

- **1, 3, 4** — the concavity logic. Increasing or decreasing decides how $L_n$ and $R_n$ err; concave up or down decides how $T_n$ and $M_n$ err. Being able to order $L_n, R_n, M_n, T_n, I$ from a picture is the most frequently tested idea of this section.
- **2** — the same logic run backwards: identify the rule from the size of its estimate.
- **7, 13 or 15** — one full $T_n$/$M_n$/$S_n$ computation by hand (or with a careful table). Get the coefficient patterns $1,2,\dots,2,1$ and $1,4,2,\dots,4,1$ into your fingers.
- **19 and 22** — the "how large must $n$ be" question for both kinds of bound; this is where the error bounds (3) and (4) earn their keep. Remember to round up, and to an even number for Simpson.
- **27** — a polynomial of degree 4: watch $E_S$ drop by a factor of 16 and see the exact value to compare with.
- **32, 35, 38** — rate data to totals (distance, energy, work). Watch units, especially time in hours vs. seconds, and check that $n$ is even before using Simpson.
- **42** — a cautionary tale: sampling a periodic function exactly at its period can fool any rule. Worth five minutes of thought.
- **45–48** — short proofs that explain the section: 45 formalises Figure 5, 46 explains Simpson's extra accuracy, and 47–48 show how $T$, $M$ and $S$ are built from one another (the idea behind Romberg integration).

---

*End of Section 7.7.*
