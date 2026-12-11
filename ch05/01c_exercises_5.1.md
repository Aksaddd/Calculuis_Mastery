# Section 5.1 — Exercises

*Covers pp. 364–365 of the book (PDF pp. 392–393). Full set: Exercises 1–24. Stewart groups them as graph-reading and endpoint estimates (1–6), machine sums (7–10), distance and accumulation from data or graphs (11–16), limits of sums (17–21) and exact areas via sum formulas or a CAS (22–24); I preserve his groupings and numbering exactly. Statements are given in condensed form with all the data and math.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Estimating areas with rectangles (Exercises 1–6)

**1.** (a) Read values from the graph of $f$ below and use five rectangles to get a lower estimate and an upper estimate of the area under $f$ from $x = 0$ to $x = 10$. Sketch the rectangles you use in each case.
(b) Repeat with ten rectangles in each case.

> **Figure — Exercise 1: the graph of $y = f(x)$, $0 \le x \le 10$.** An increasing, concave-down curve on a unit grid ($0 \le y \le 8$), from $(0, 1)$ to $(10, 7)$; it passes about $y \approx 3$ at $x = 2$, $y \approx 4.9$ at $x = 5$ and $y \approx 6.3$ at $x = 8$. The plot below is traced from the book's figure, so its grid readings match the book's to within about $0.1$.

```plot
{ "title": "Exercise 1 — y = f(x)", "width": 420, "height": 300,
  "xRange": [0, 10.5], "yRange": [0, 8], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0,1.0],[10,7.0]], "mode": "line", "color": "#b04a2f", "width": 2, "label": "y = f(x)"}] }
```

**2.** `[HINT]` (a) Using six rectangles, estimate the area under the graph of $f$ below from $x = 0$ to $x = 12$ in three ways:
(i) $L_6$ (left endpoints as sample points), (ii) $R_6$ (right endpoints), (iii) $M_6$ (midpoints).
(b) Is $L_6$ an underestimate or an overestimate of the true area?
(c) Is $R_6$ an underestimate or an overestimate?
(d) Which of $L_6$, $R_6$, $M_6$ is the best estimate? Explain.

> **Figure — Exercise 2: the graph of $y = f(x)$, $0 \le x \le 12$.** A decreasing, concave-down curve on a unit grid, starting at $y = 9$ at $x = 0$ (nearly flat at first), passing about $y \approx 8.8$ at $x = 2$, $8.3$ at $x = 4$, $7.3$ at $x = 6$, $6.0$ at $x = 8$ and $4.1$ at $x = 10$, and dropping steeply to $y = 1$ at $x = 12$. The plot below is traced from the book's figure.

```plot
{ "title": "Exercise 2 — y = f(x)", "width": 440, "height": 320,
  "xRange": [0, 12.5], "yRange": [0, 10], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0,9.0],[12,1.0]], "mode": "line", "color": "#b04a2f", "width": 2, "label": "y = f(x)"}] }
```

**3.** (a) Estimate the area under $f(x) = \cos x$ from $x = 0$ to $x = \pi/2$ with four rectangles and right endpoints. Sketch the graph and rectangles. Is the estimate an under- or overestimate?
(b) Repeat part (a) with left endpoints.

**4.** (a) Estimate the area under $f(x) = \sqrt{x}$ from $x = 0$ to $x = 4$ with four rectangles and right endpoints. Sketch the graph and rectangles. Is the estimate an under- or overestimate?
(b) Repeat part (a) with left endpoints.

**5.** `[HINT]` (a) Estimate the area under $f(x) = 1 + x^2$ from $x = -1$ to $x = 2$ with three rectangles and right endpoints; then improve the estimate with six rectangles. Sketch the curve and the rectangles.
(b) Repeat part (a) with left endpoints.
(c) Repeat part (a) with midpoints.
(d) From your sketches, which appears to be the best estimate?

**6.** `[GRAPH]` (a) Graph $f(x) = e^{-x^2}$ for $-2 \le x \le 2$.
(b) Estimate the area under the graph using four rectangles with sample points (i) right endpoints and (ii) midpoints. Sketch the curve and rectangles in each case.
(c) Improve the estimates in part (b) using 8 rectangles.

---

## Sums by machine (Exercises 7–10)

**7–8.** A programmable calculator or computer can evaluate rectangle sums for large $n$ with a loop (Stewart mentions the TI `Is>` command or a For–EndFor loop, Casio's `Isz`, and a FOR–NEXT loop on an HP or in BASIC). Using equal subintervals and right endpoints, compute the sum of the rectangle areas for $n = 10, 30, 50$ and $100$, then guess the exact area.

**7.** The region under $y = x^4$ from $0$ to $1$.

**8.** The region under $y = \cos x$ from $0$ to $\pi/2$.

**9.** `[CAS]` Some computer algebra systems can draw approximating rectangles and evaluate their sums when $x_i^*$ is a left or right endpoint (in Maple: `leftbox`, `rightbox`, `leftsum`, `rightsum`).
(a) For $f(x) = 1/(x^2 + 1)$, $0 \le x \le 1$, find the left and right sums for $n = 10, 30$ and $50$.
(b) Illustrate by graphing the rectangles in part (a).
(c) Show that the exact area under $f$ lies between $0.780$ and $0.791$.

**10.** `[CAS]` (a) For $f(x) = \ln x$, $1 \le x \le 4$, use the commands of Exercise 9 to find the left and right sums for $n = 10, 30$ and $50$.
(b) Illustrate by graphing the rectangles in part (a).
(c) Show that the exact area under $f$ lies between $2.50$ and $2.59$.

---

## Distances and accumulated amounts (Exercises 11–16)

**11.** `[HINT]` A runner's speed increased steadily over the first three seconds of a race. Her speed every half second is given below. Find lower and upper estimates for the distance she covered in those three seconds.

| $t$ (s) | 0 | 0.5 | 1.0 | 1.5 | 2.0 | 2.5 | 3.0 |
|---|---|---|---|---|---|---|---|
| $v$ (ft/s) | 0 | 6.2 | 10.8 | 14.9 | 18.1 | 19.4 | 20.2 |

**12.** A motorcycle's speedometer was read every 12 seconds (table below).
(a) Estimate the distance travelled over this period using the velocities at the beginning of the time intervals.
(b) Give another estimate using the velocities at the end of the intervals.
(c) Are your estimates in (a) and (b) upper and lower estimates? Explain.

| $t$ (s) | 0 | 12 | 24 | 36 | 48 | 60 |
|---|---|---|---|---|---|---|
| $v$ (ft/s) | 30 | 28 | 25 | 22 | 24 | 27 |

**13.** Oil leaked from a tank at a rate of $r(t)$ liters per hour; the rate decreased over time, and its values every two hours are tabulated. Find lower and upper estimates for the total amount of oil that leaked.

| $t$ (h) | 0 | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|
| $r(t)$ (L/h) | 8.7 | 7.6 | 6.8 | 6.2 | 5.7 | 5.3 |

**14.** Velocity data are sometimes recorded at unequally spaced times $t_0, t_1, t_2, t_3, \dots$; distances can still be estimated using the time periods $\Delta t_i = t_i - t_{i-1}$. Example: the space shuttle *Endeavour*, launched May 7, 1992 on mission STS-49 to install a new perigee kick motor in an Intelsat communications satellite. NASA's velocity data from liftoff to jettison of the solid rocket boosters are below. Use them to estimate the *Endeavour*'s height above the earth's surface 62 seconds after liftoff.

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

**15.** `[HINT]` The velocity graph of a braking car is shown. Use it to estimate the distance the car travels while the brakes are applied.

> **Figure — Exercise 15: velocity of a braking car.** $v$ (ft/s) from $0$ to $80$ on the vertical axis (gridlines every $10$, labelled at $20, 40, 60$), $t$ (seconds) from $0$ to $6$ on the horizontal (gridlines every second); a decreasing, concave-up curve from $v = 70$ at $t = 0$ through about $47, 33, 23, 14, 6.5$ at $t = 1, \dots, 5$, reaching $0$ at $t = 6$. The plot below is traced from the book's figure.

```plot
{ "title": "Exercise 15 — velocity of a braking car", "width": 400, "height": 300,
  "xRange": [0, 6.5], "yRange": [0, 80], "xStep": 1, "yStep": 10, "xLabel": "t (s)", "yLabel": "v (ft/s)",
  "curves": [{"data": [[0,70],[6,0]], "mode": "line", "color": "#b04a2f", "width": 2}] }
```

**16.** The velocity graph of a car accelerating from rest to $120$ km/h over $30$ seconds is shown. Estimate the distance travelled in this period.

> **Figure — Exercise 16: velocity of an accelerating car.** $v$ (km/h) from $0$ to $140$ (gridlines every $20$, labelled at $40$ and $80$), $t$ (seconds) from $0$ to $30$ (gridlines every $5$ s, labelled at $10, 20, 30$); an increasing, concave-down curve from the origin through about $52, 78, 97, 109, 117$ km/h at $t = 5, 10, 15, 20, 25$, levelling off at $v = 120$ by $t = 30$. The plot below is traced from the book's figure. Watch the units: hours versus seconds.

```plot
{ "title": "Exercise 16 — velocity of an accelerating car", "width": 420, "height": 300,
  "xRange": [0, 32], "yRange": [0, 140], "xStep": 5, "yStep": 20, "xLabel": "t (s)", "yLabel": "v (km/h)",
  "curves": [{"data": [[0,0],[27,119.5],[28,120],[29,120],[30,120]], "mode": "line", "color": "#b04a2f", "width": 2}] }
```

---

## Area as a limit of sums (Exercises 17–21)

**17–19.** Use Definition 2 to write the area under the graph of $f$ as a limit. Do not evaluate the limit.

**17.** $f(x) = \sqrt[4]{x}$, $\quad 1 \le x \le 16$

**18.** $f(x) = \dfrac{\ln x}{x}$, $\quad 3 \le x \le 10$

**19.** $f(x) = x\cos x$, $\quad 0 \le x \le \pi/2$

**20–21.** Find a region whose area equals the given limit. Do not evaluate the limit.

**20.** $\displaystyle \lim_{n\to\infty}\sum_{i=1}^{n}\frac{2}{n}\left(5 + \frac{2i}{n}\right)^{10}$

**21.** `[HINT]` $\displaystyle \lim_{n\to\infty}\sum_{i=1}^{n}\frac{\pi}{4n}\tan\frac{i\pi}{4n}$

---

## Exact areas (Exercises 22–24)

**22.** (a) Use Definition 2 to write the area under $y = x^3$ from $0$ to $1$ as a limit.
(b) Appendix E proves the sum-of-cubes formula below. Use it to evaluate the limit in part (a).
$$1^3 + 2^3 + 3^3 + \cdots + n^3 = \left[\frac{n(n+1)}{2}\right]^2$$
(Here $n$ is the number of terms; note the right side is the square of $1 + 2 + \cdots + n$.)

**23.** `[CAS]` (a) Write the area under $y = x^5$ from $0$ to $2$ as a limit.
(b) Use a computer algebra system to find the sum in your expression from part (a).
(c) Evaluate the limit in part (a).

**24.** `[CAS]` Find the exact area under $y = e^{-x}$ from $0$ to $2$ by using a computer algebra system to evaluate the sum and then the limit in Example 3(a). Compare with the estimate from Example 3(b).

---

## Study guide

**Must-do (in this order):**

- **3 or 4** — the cleanest check that you know when right endpoints over- or underestimate: it depends only on whether $f$ is increasing or decreasing.
- **5** — left, right and midpoint sums side by side on a function that is *not* monotonic on $[-1, 2]$, so "over vs under" stops being automatic.
- **12** — same lesson for data: velocity first falls then rises, so the two estimates need not bracket the distance.
- **14** — unequal subintervals; this is how real data (and trapezoid-style numerical integration) work.
- **17 and 20** — the two directions of the core skill: sum ↔ region. Always identify $\Delta x$ and $x_i = a + i\,\Delta x$ first.
- **22** — the full Example 2 pipeline on a new power; the answer should match $\int_0^1 x^3\,dx$ once you reach Section 5.3.

**If time is short:** do 4, 12, 17, 20, 22. **For extra insight:** 24 (compare with the geometric-sum commentary under Example 3) and 7–8 (watch $R_n$ converge numerically).

---

*End of Section 5.1. Section 5.2 turns these limits into the definite integral.*
