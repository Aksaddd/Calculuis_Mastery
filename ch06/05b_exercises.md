# Section 6.5 — Exercises

*Covers p. 445 of the book (PDF p. 473), plus the applied project on p. 446 that closes the section. Full set: Exercises 1–24. I keep Stewart's numbering, groupings and badges; the word problems are given in my own phrasing with all of his data and formulas.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Find the average value (Exercises 1–8)

**1–8.** Find the average value of the function on the given interval.

**1.** $f(x) = 4x - x^2, \quad [0, 4]$

**2.** $f(x) = \sin 4x, \quad [-\pi, \pi]$

**3.** $g(x) = \sqrt[3]{x}, \quad [1, 8]$

**4.** $g(x) = x^2\sqrt{1 + x^3}, \quad [0, 2]$

**5.** $f(t) = t e^{-t^2}, \quad [0, 5]$

**6.** $f(\theta) = \sec^2(\theta/2), \quad [0, \pi/2]$

**7.** `[HINT]` $h(x) = \cos^4 x \sin x, \quad [0, \pi]$

**8.** $h(u) = (3 - 2u)^{-1}, \quad [-1, 1]$

---

## Average value, the point $c$, and the equal-area rectangle (Exercises 9–12)

**9–12.**
(a) Find the average value of $f$ on the given interval.
(b) Find $c$ such that $f_{\text{ave}} = f(c)$.
(c) Sketch the graph of $f$ and a rectangle whose area is the same as the area under the graph of $f$.

**9.** `[HINT]` $f(x) = (x - 3)^2, \quad [2, 5]$

**10.** $f(x) = \sqrt{x}, \quad [0, 4]$

**11.** `[GRAPH]` $f(x) = 2\sin x - \sin 2x, \quad [0, \pi]$

**12.** `[GRAPH]` $f(x) = 2x/(1 + x^2)^2, \quad [0, 2]$

---

## Theory and applications (Exercises 13–24)

**13.** `[HINT]` Suppose $f$ is continuous and $\displaystyle\int_1^3 f(x)\,dx = 8$. Show that $f$ takes the value 4 at least once on $[1, 3]$.

**14.** Find the numbers $b$ for which the average value of $f(x) = 2 + 6x - 3x^2$ on $[0, b]$ equals 3.

**15.** The table lists values of a continuous function $f$. Estimate the average value of $f$ on $[20, 50]$ using the Midpoint Rule.

**Table — Values of f for Exercise 15**

| $x$ | 20 | 25 | 30 | 35 | 40 | 45 | 50 |
|---|---|---|---|---|---|---|---|
| $f(x)$ | 42 | 38 | 31 | 29 | 35 | 48 | 60 |

**16.** The graph shows the velocity of an accelerating car.
(a) Estimate the car's average velocity over the first 12 seconds.
(b) At what time did the instantaneous velocity equal that average velocity?

> **Figure (Exercise 16) — Velocity of an accelerating car.** Axes $t$ (seconds, gridlines every 2 s, labels at 4, 8, 12) and $v$ (km/h, gridlines every 10, labels at 20, 40, 60). The curve starts at the origin and rises steeply, then bends over (concave down): roughly 33 km/h at $t = 4$, 54 km/h at $t = 8$, and about 62 km/h at $t = 12$, levelling off just above 60. The plot below is a smooth fit to the book's curve; read values from it as you would from the grid.

```plot
{ "title": "Exercise 16 — velocity of an accelerating car", "width": 440, "height": 300,
  "xRange": [0, 14], "yRange": [0, 70], "xStep": 2, "yStep": 10, "xLabel": "t (seconds)", "yLabel": "v (km/h)",
  "curves": [{"fn": "63 - 63*((13 - x)/13)^2", "domain": [0, 13], "color": "#c0306a"}] }
```

**17.** `[HINT]` In one city, the temperature (in °F) $t$ hours after 9 AM was modelled by
$$T(t) = 50 + 14\sin\frac{\pi t}{12}.$$
Find the average temperature between 9 AM and 9 PM.

**18.** (a) A cup of coffee at 95°C cools to 61°C in 30 minutes in a 20°C room. Use Newton's Law of Cooling (Section 3.8) to show that after $t$ minutes its temperature is
$$T(t) = 20 + 75e^{-kt}, \qquad k \approx 0.02.$$
(b) Find the average temperature of the coffee over the first half hour.

**19.** A rod 8 m long has linear density $12/\sqrt{x + 1}$ kg/m, where $x$ is the distance in meters from one end. Find the rod's average density.

**20.** A body falling freely from rest has displacement $s = \frac12 g t^2$. Let $v_T$ be its velocity after time $T$. Show that averaging the velocities with respect to $t$ gives $v_{\text{ave}} = \frac12 v_T$, whereas averaging them with respect to $s$ gives $v_{\text{ave}} = \frac23 v_T$.

**21.** Using the result of Exercise 79 in Section 5.5, compute the average volume of inhaled air in the lungs over one respiratory cycle.

**22.** Blood flowing in a vessel of radius $R$ and length $l$ has velocity, at distance $r$ from the central axis,
$$v(r) = \frac{P}{4\eta l}\,(R^2 - r^2),$$
where $P$ is the pressure difference between the ends of the vessel and $\eta$ is the viscosity of the blood (see Example 7 in Section 3.7). Find the average velocity with respect to $r$ over $0 \le r \le R$, and compare it with the maximum velocity.

**23.** `[HINT]` Prove the Mean Value Theorem for Integrals by applying the Mean Value Theorem for derivatives (Section 4.2) to the function $F(x) = \displaystyle\int_a^x f(t)\,dt$.

**24.** Write $f_{\text{ave}}[a, b]$ for the average value of $f$ on $[a, b]$, and let $a < c < b$. Show that
$$f_{\text{ave}}[a, b] = \frac{c - a}{b - a}\,f_{\text{ave}}[a, c] + \frac{b - c}{b - a}\,f_{\text{ave}}[c, b].$$

---

## Applied Project — Where to Sit at the Movies `[CAS]`

*p. 446 (PDF p. 474). Summarised in my own words; formulas as in the book.*

A screen 25 ft tall has its bottom edge 10 ft above the floor. The seating floor starts 9 ft from the screen and slopes upward at angle $\alpha = 20^\circ$; you sit a distance $x$ up the incline, with $0 \le x \le 60$ (21 rows, 3 ft apart), and your eyes are 4 ft above the floor. Let $\theta$ be the angle the screen subtends at your eyes; the "best" seat maximises $\theta$. (Exercise 70 in Section 4.7 was the flat-floor version.)

> **Figure (Applied Project) — Theater cross-section.** A vertical screen on the left, its bottom 10 ft above the floor and its height 25 ft. The floor is level for 9 ft, then rises at angle $\alpha$; a seated viewer at distance $x$ up the slope has eyes 4 ft above the floor, and two lines from the eyes to the top and bottom of the screen form the viewing angle $\theta$. (Physical set-up; not plotted.)

1. Show that
$$\theta = \arccos\left(\frac{a^2 + b^2 - 625}{2ab}\right),$$
where $a^2 = (9 + x\cos\alpha)^2 + (31 - x\sin\alpha)^2$ and $b^2 = (9 + x\cos\alpha)^2 + (x\sin\alpha - 6)^2$. Here $a$ and $b$ are the distances from the eyes to the top and bottom of the screen, 625 is $25^2$ (the screen height squared), and the formula is the Law of Cosines.
2. From a graph of $\theta$ against $x$, estimate the maximising $x$. Which row is that, and what is the viewing angle there?
3. With a CAS, differentiate $\theta$ and solve $d\theta/dx = 0$ numerically. Does it confirm your estimate?
4. Estimate the average value of $\theta$ on $0 \le x \le 60$ from the graph, then compute it with your CAS. Compare with the maximum and minimum of $\theta$.

*Strategy note:* part 4 is this section's definition in action, $\theta_{\text{ave}} = \frac{1}{60}\int_0^{60}\theta(x)\,dx$; no antiderivative is available, so this is a numerical integration.

---

## Study guide

- **Must-do:** 1, 3, 7 (substitution practice inside the average-value formula); 9 and 10 (all three parts: average, $c$, and the rectangle, which is the whole section in miniature); 13 (the MVT for Integrals used as an existence argument); 17 (a real-world periodic average); 23 (the proof, which shows why the two mean value theorems are the same theorem).
- **Numerical skill:** 15 (Midpoint Rule from a table: with $n = 3$ the midpoints are 25, 35, 45) and 16 (estimating an integral from a graph, then finding where the curve meets a horizontal line).
- **Worth thinking about:** 20, where "average with respect to $t$" and "average with respect to $s$" give different answers. The variable you average over matters; in probability language, you are using a different weighting (distribution) each time. 24 says an average over a whole interval is the length-weighted average of the averages over its pieces, the continuous form of combining group means.
- **Applications:** 18, 19, 21, 22 (temperature, density, physiology, blood flow). In 22, compare the answer with the maximum velocity $v(0)$; the ratio is a clean number.
