# Chapter 8 — Review

*Covers pp. 562–563 of the book (PDF pp. 590–591). The Chapter 8 Review: the ten Concept Check questions, each followed by a model answer that collects the key formulas of Sections 8.1–8.5, then Review Exercises 1–21. Chapter 8 has no True-False Quiz.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

*None of the Chapter 8 Review exercises carries a badge.*

---

## Concept Check

Try to answer each question aloud or on paper before reading the model answer. Every formula below is one you should be able to write from memory, and, more importantly, *rebuild* from the idea "slice, approximate, add up, take a limit" that runs through the whole chapter.

### 1. Arc length

**(a)** How is the length of a curve defined?
**(b)** Write an expression for the length of a smooth curve given by $y = f(x)$, $a \le x \le b$.
**(c)** What if $x$ is given as a function of $y$?

*Model answer.* (a) The length is the **limit of the lengths of inscribed polygons**: choose points $P_0, P_1, \dots, P_n$ on the curve, join consecutive ones with line segments, and let $n \to \infty$ so that the largest segment shrinks to $0$:
$$L = \lim_{n \to \infty} \sum_{i=1}^{n} |P_{i-1}P_i|$$
Here $|P_{i-1}P_i|$ is the straight-line distance between consecutive points. If the limit exists the curve is *rectifiable*.

(b) For a smooth curve ($f'$ continuous) on $[a, b]$:
$$L = \int_a^b \sqrt{1 + [f'(x)]^2}\,dx = \int_a^b \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx$$
where $f'(x) = dy/dx$ is the slope of the curve at $x$, and $a, b$ are the $x$-limits of the arc.

(c) If the curve is $x = g(y)$, $c \le y \le d$, swap the roles of the variables:
$$L = \int_c^d \sqrt{1 + [g'(y)]^2}\,dy = \int_c^d \sqrt{1 + \left(\frac{dx}{dy}\right)^2}\,dy$$
where $g'(y) = dx/dy$ and $c, d$ are the $y$-limits. A compact way to remember both: $L = \int ds$ with $ds = \sqrt{dx^2 + dy^2}$.

### 2. Surface area of revolution

**(a)** Write an expression for the surface area of the surface obtained by rotating the curve $y = f(x)$, $a \le x \le b$, about the $x$-axis.
**(b)** What if $x$ is given as a function of $y$?
**(c)** What if the curve is rotated about the $y$-axis?

*Model answer.* (a) With $f(x) \ge 0$ and $f'$ continuous:
$$S = \int_a^b 2\pi f(x)\sqrt{1 + [f'(x)]^2}\,dx$$
Read it as $S = \int 2\pi\,(\text{radius})\,ds$: each tiny piece of arc of length $ds = \sqrt{1 + [f'(x)]^2}\,dx$ sweeps out a thin band of circumference $2\pi f(x)$, because $f(x)$ is its distance from the $x$-axis.

(b) If the curve is $x = g(y)$, $c \le y \le d$, the radius about the $x$-axis is still $y$:
$$S = \int_c^d 2\pi y\sqrt{1 + [g'(y)]^2}\,dy = \int_c^d 2\pi y\sqrt{1 + \left(\frac{dx}{dy}\right)^2}\,dy$$

(c) About the $y$-axis the radius is $x$ (distance to the $y$-axis):
$$S = \int 2\pi x\,ds = \int_a^b 2\pi x\sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx \quad\text{or}\quad \int_c^d 2\pi x\sqrt{1 + \left(\frac{dx}{dy}\right)^2}\,dy$$
(in the second form, $x = g(y)$ is written in terms of $y$). The trap: students write $2\pi y$ by habit when the axis is the $y$-axis. Always ask "how far is this piece from the axis?"

### 3. Hydrostatic force

Describe how we can find the hydrostatic force against a vertical wall submersed in a fluid.

*Model answer.* Pressure at depth $d$ is $P = \rho g d$ (or $\delta d$ with weight density $\delta = \rho g$), where $\rho$ is the fluid's mass density and $g$ the acceleration due to gravity. Pressure varies with depth, so slice the wall into **thin horizontal strips**, on each of which depth is almost constant. Put the $x$-axis pointing *down* from the surface; a strip at depth $x_i^*$ with width $w(x_i^*)$ and thickness $\Delta x$ has area $\approx w(x_i^*)\,\Delta x$ and feels force $\approx \rho g\,x_i^*\,w(x_i^*)\,\Delta x$. Adding and taking the limit:
$$F = \int_a^b \rho g\,x\,w(x)\,dx$$
where $x$ is depth, $w(x)$ the width of the wall at depth $x$ (read off its shape), and $[a, b]$ the range of depths the wall occupies. For water, $\rho g \approx 1000 \cdot 9.8 = 9800\ \text{N/m}^3$, or $\delta \approx 62.5\ \text{lb/ft}^3$.

### 4. Centers of mass

**(a)** What is the physical significance of the center of mass of a thin plate?
**(b)** If the plate lies between $y = f(x)$ and $y = 0$, where $a \le x \le b$, write expressions for the coordinates of the center of mass.

*Model answer.* (a) The center of mass is the point at which the plate **balances horizontally**: it behaves, for translation and balance, as if all of its mass were concentrated there. For a plate of uniform density it depends only on the shape and is called the *centroid*.

(b) With uniform density and area $A = \int_a^b f(x)\,dx$:
$$\bar{x} = \frac{1}{A}\int_a^b x\,f(x)\,dx, \qquad \bar{y} = \frac{1}{A}\int_a^b \tfrac{1}{2}[f(x)]^2\,dx$$
Here $\bar{x}$ and $\bar{y}$ are the coordinates of the centroid, $x$ is the position of a thin vertical strip, $f(x)$ is its height (so $f(x)\,dx$ is its area), and $\tfrac12 f(x)$ is the height of the strip's own midpoint, which explains the $\tfrac12[f(x)]^2 = \tfrac12 f(x)\cdot f(x)$ in $\bar y$. The numerators are the moments $M_y = \rho\int x f(x)\,dx$ and $M_x = \rho\int \tfrac12 [f(x)]^2\,dx$ divided by the mass $m = \rho A$ ($\rho$ = density), and the $\rho$'s cancel.

### 5. The Theorem of Pappus

What does the Theorem of Pappus say?

*Model answer.* Let $\mathcal{R}$ be a plane region lying entirely on one side of a line $l$ in its plane. If $\mathcal{R}$ is rotated about $l$, the volume of the resulting solid is
$$V = A\,d = 2\pi \bar{r} A$$
where $A$ is the area of $\mathcal{R}$, $\bar{r}$ is the distance from the centroid of $\mathcal{R}$ to $l$, and $d = 2\pi\bar{r}$ is the distance travelled by the centroid during one full revolution. It works in both directions: know the centroid, get the volume (Exercise 15), or know the volume, get the centroid (Exercise 16).

### 6. Consumer surplus

Given a demand function $p(x)$, explain what is meant by the consumer surplus when the amount of a commodity currently available is $X$ and the current selling price is $P$. Illustrate with a sketch.

*Model answer.* The demand function $p(x)$ gives the price at which $x$ units can be sold; it decreases with $x$. Some consumers would have paid more than the market price $P = p(X)$: for the $i$-th small batch of units, buyers were willing to pay about $p(x_i)$ but paid only $P$, saving $[p(x_i) - P]\,\Delta x$. Adding up these savings over all units sold gives the **consumer surplus**
$$\text{CS} = \int_0^X [p(x) - P]\,dx$$
where $x$ is the number of units, $X$ the number currently sold, and $P = p(X)$ the selling price. It is the total amount of money consumers save by buying at the market price, and geometrically it is the area between the demand curve and the horizontal line $p = P$, from $x = 0$ to $x = X$.

> **Figure (sketch for Concept Check 6) — Consumer surplus.** A decreasing demand curve $p = p(x)$ (here, for illustration, $p = 20 - 0.15x^2$, $0 \le x \le 10$). The horizontal line $p = P = 11.6$ meets it at $(X, P) = (\,\approx 7.5,\ 11.6)$. The shaded region between the curve and the line, for $0 \le x \le X$, is the consumer surplus.

```plot
{ "title": "Consumer surplus = area between p(x) and p = P", "width": 460, "height": 300, "xRange": [0, 10], "yRange": [0, 22],
  "xLabel": "x", "yLabel": "p",
  "fills": [{"fn": "20 - 0.15*x*x", "fn2": "11.5625", "domain": [0, 7.5]}],
  "curves": [{"fn": "20 - 0.15*x*x", "domain": [0, 10], "label": "p = p(x)"}],
  "lines": [{"type": "horizontal", "y": 11.5625, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 7.5, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 7.5, "y": 11.5625, "label": "(X, P)"}],
  "annotations": [{"x": 2.2, "y": 15, "text": "consumer surplus"}, {"x": 0.4, "y": 10.3, "text": "p = P"}] }
```

### 7. Cardiac output

**(a)** What is the cardiac output of the heart?
**(b)** Explain how the cardiac output can be measured by the dye dilution method.

*Model answer.* (a) The cardiac output $F$ is the **volume of blood pumped by the heart per unit time**, i.e., the rate of flow into the aorta (typically litres per minute).

(b) An amount $A$ of dye is injected into the right atrium; it flows through the heart and lungs into the aorta, where the concentration $c(t)$ is measured at regular intervals over a time interval $[0, T]$ until the dye has cleared. On a short interval $[t_{i-1}, t_i]$ the amount of dye passing the sensor is about $c(t_i)\,F\,\Delta t$ (concentration times volume of blood); summing, the total dye is $A \approx F\int_0^T c(t)\,dt$. Hence
$$F = \frac{A}{\displaystyle\int_0^T c(t)\,dt}$$
where $A$ is the amount of dye injected (mg), $c(t)$ is the dye concentration in the aorta at time $t$ (mg/L), and $T$ is the time by which the dye has passed. In practice the integral is estimated from the table of readings with Simpson's Rule (Exercise 18).

### 8. Probability density functions

What is a probability density function? What properties does such a function have?

*Model answer.* A **probability density function** (pdf) of a continuous random variable $X$ is a function $f$ such that probabilities are areas under its graph:
$$P(a \le X \le b) = \int_a^b f(x)\,dx$$
for all $a \le b$. It must satisfy
$$f(x) \ge 0 \ \text{for all } x, \qquad \int_{-\infty}^{\infty} f(x)\,dx = 1$$
The first says probabilities are never negative; the second says that $X$ takes *some* value with certainty. Note that $f(x)$ itself is not a probability (it can exceed $1$); only areas under $f$ are.

### 9. Interpreting a density

Suppose $f(x)$ is the probability density function for the weight of a female college student, where $x$ is measured in pounds.
**(a)** What is the meaning of the integral $\int_0^{130} f(x)\,dx$?
**(b)** Write an expression for the mean of this density function.
**(c)** How can we find the median of this density function?

*Model answer.* (a) $\int_0^{130} f(x)\,dx = P(0 \le X \le 130)$ is the probability that a randomly chosen female college student weighs less than 130 lb (equivalently, the fraction of such students who do).

(b) The mean (expected weight) is
$$\mu = \int_{-\infty}^{\infty} x f(x)\,dx = \int_0^{\infty} x f(x)\,dx$$
(weights are positive, so $f(x) = 0$ for $x < 0$). Here $x$ is a weight and $f(x)\,dx$ the probability of a weight near $x$: the mean is a probability-weighted average, which is also the $x$-coordinate of the centroid of the region under $f$.

(c) The median is the number $m$ that splits the probability in half:
$$\int_m^{\infty} f(x)\,dx = \tfrac{1}{2} \quad \left(\text{equivalently } \int_0^m f(x)\,dx = \tfrac12\right)$$
Solve this equation for $m$: half the students weigh less than $m$ pounds and half weigh more.

### 10. Normal distributions

What is a normal distribution? What is the significance of the standard deviation?

*Model answer.* A random variable is **normally distributed** if its pdf is the bell curve
$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\,e^{-(x - \mu)^2/(2\sigma^2)}$$
where $\mu$ is the mean (the center of symmetry and the location of the peak), $\sigma > 0$ is the standard deviation, $e$ is the base of natural logarithms, and the factor $1/(\sigma\sqrt{2\pi})$ makes the total area equal to $1$. The **standard deviation** measures how spread out the values of $X$ are: small $\sigma$ gives a tall, narrow bell (values cluster near $\mu$); large $\sigma$ a low, wide one. Roughly 68% of the probability lies within $\sigma$ of $\mu$, 95% within $2\sigma$ (Exercise 17 of Section 8.5), and 99.7% within $3\sigma$. Normal probabilities have no elementary antiderivative, so they are computed numerically (Simpson's Rule, tables, or software).

> **Figure (sketch for Concept Check 10) — Effect of σ.** Three normal densities with mean $\mu = 0$ and $\sigma = 0.5$, $1$, $2$, on $-5 \le x \le 5$. The smaller $\sigma$, the taller and narrower the curve; every curve encloses area $1$.

```plot
{ "title": "Normal densities, μ = 0", "width": 460, "height": 300, "xRange": [-5, 5], "yRange": [0, 0.85],
  "curves": [
    {"fn": "exp(-x*x/(2*0.25))/(0.5*sqrt(2*PI))", "color": "#b04a2f", "label": "σ = 0.5"},
    {"fn": "exp(-x*x/2)/sqrt(2*PI)", "color": "#1f6fb2", "label": "σ = 1"},
    {"fn": "exp(-x*x/8)/(2*sqrt(2*PI))", "color": "#2f8a4a", "label": "σ = 2"}
  ],
  "annotations": [{"x": 0.6, "y": 0.75, "text": "σ = 0.5", "color": "#b04a2f"}, {"x": 1.2, "y": 0.33, "text": "σ = 1", "color": "#1f6fb2"}, {"x": 2.8, "y": 0.15, "text": "σ = 2", "color": "#2f8a4a"}] }
```

---

## Exercises

### Arc length (Exercises 1–2)

**1–2.** Find the length of the curve.

**1.** $y = \tfrac{1}{6}(x^2 + 4)^{3/2}$, $\quad 0 \le x \le 3$

**2.** $y = 2\ln\!\left(\sin \tfrac{1}{2}x\right)$, $\quad \pi/3 \le x \le \pi$

### Arc length, surface area, and Simpson's Rule (Exercises 3–8)

**3.** (a) Find the length of the curve
$$y = \frac{x^4}{16} + \frac{1}{2x^2} \qquad 1 \le x \le 2$$
(b) Find the area of the surface obtained by rotating the curve in part (a) about the $y$-axis.

**4.** (a) The curve $y = x^2$, $0 \le x \le 1$, is rotated about the $y$-axis. Find the area of the resulting surface.
(b) Find the area of the surface obtained by rotating the curve in part (a) about the $x$-axis.

**5.** Use Simpson's Rule with $n = 6$ to estimate the length of the curve $y = e^{-x^2}$, $0 \le x \le 3$.

**6.** Use Simpson's Rule with $n = 6$ to estimate the area of the surface obtained by rotating the curve in Exercise 5 about the $x$-axis.

**7.** Find the length of the curve
$$y = \int_1^x \sqrt{\sqrt{t} - 1}\,dt \qquad 1 \le x \le 16$$

**8.** Find the area of the surface obtained by rotating the curve in Exercise 7 about the $y$-axis.

### Hydrostatic force (Exercises 9–10)

**9.** A gate in an irrigation canal is constructed in the form of a trapezoid 3 ft wide at the bottom, 5 ft wide at the top, and 2 ft high. It is placed vertically in the canal so that the water just covers the gate. Find the hydrostatic force on one side of the gate.

**10.** A trough is filled with water and its vertical ends have the shape of the parabolic region in the figure. Find the hydrostatic force on one end of the trough.

> **Figure (Exercise 10) — End of the trough.** A parabolic region opening upward, filled with water to the top: 8 ft wide across the top (the water surface) and 4 ft deep from the surface to the vertex. Drawn with the vertex at the origin, the parabola is $y = x^2/4$, $-4 \le x \le 4$, and the water surface is $y = 4$.

```plot
{ "title": "Exercise 10 — parabolic end, 8 ft wide, 4 ft deep", "width": 420, "height": 260, "xRange": [-5, 5], "yRange": [-0.5, 5],
  "xLabel": "x (ft)", "yLabel": "y (ft)",
  "fills": [{"fn": "4", "fn2": "x*x/4", "domain": [-4, 4]}],
  "curves": [{"fn": "x*x/4", "domain": [-4, 4]}],
  "lines": [{"type": "horizontal", "y": 4, "color": "#1f6fb2"}],
  "annotations": [{"x": -0.6, "y": 4.5, "text": "8 ft"}, {"x": 4.2, "y": 2, "text": "4 ft"}] }
```

### Centroids (Exercises 11–14)

**11–12.** Find the centroid of the region bounded by the given curves.

**11.** $y = \tfrac{1}{2}x$, $\quad y = \sqrt{x}$

**12.** $y = \sin x$, $\quad y = 0$, $\quad x = \pi/4$, $\quad x = 3\pi/4$

**13–14.** Find the centroid of the region shown.

**13.**

> **Figure (Exercise 13) — A right triangle.** The shaded triangle with vertices $(0, 0)$, $(3, 0)$ and $(3, 2)$: its base lies on the $x$-axis from $0$ to $3$, its vertical side is $x = 3$, and its hypotenuse runs from the origin to the labeled point $(3, 2)$.

```plot
{ "title": "Exercise 13", "width": 360, "height": 250, "xRange": [-0.5, 4], "yRange": [-0.5, 3],
  "fills": [{"polygon": [[0,0],[3,0],[3,2]], "color": "#e8a040", "opacity": 0.4}],
  "curves": [{"data": [[0,0],[3,0],[3,2],[0,0]], "mode": "line", "color": "#d07a10"}],
  "points": [{"x": 3, "y": 2, "label": "(3, 2)"}] }
```

**14.**

> **Figure (Exercise 14) — A rectangle with a rectangular hole.** The shaded rectangle $-2 \le x \le 4$, $0 \le y \le 3$, from which the unshaded rectangle $0 \le x \le 3$, $1 \le y \le 2$ has been removed. The axes are marked at $x = -2$, $0$, $3$ and $y = 1$, $2$, $3$.

```plot
{ "title": "Exercise 14", "width": 400, "height": 250, "xRange": [-3, 5], "yRange": [-0.5, 3.6],
  "fills": [{"polygon": [[-2,0],[4,0],[4,3],[-2,3],[-2,0],[0,1],[0,2],[3,2],[3,1],[0,1]], "color": "#e8a040", "opacity": 0.4}],
  "curves": [
    {"data": [[-2,0],[4,0],[4,3],[-2,3],[-2,0]], "mode": "line", "color": "#d07a10"},
    {"data": [[0,1],[3,1],[3,2],[0,2],[0,1]], "mode": "line", "color": "#d07a10"}
  ] }
```

### Pappus, economics, and biology (Exercises 15–18)

**15.** Find the volume obtained when the circle of radius 1 with center $(1, 0)$ is rotated about the $y$-axis.

**16.** Use the Theorem of Pappus and the fact that the volume of a sphere of radius $r$ is $\tfrac{4}{3}\pi r^3$ to find the centroid of the semicircular region bounded by the curve $y = \sqrt{r^2 - x^2}$ and the $x$-axis.

**17.** The demand function for a commodity is given by
$$p = 2000 - 0.1x - 0.01x^2$$
Find the consumer surplus when the sales level is 100.

**18.** After a 6-mg injection of dye into a heart, the readings of dye concentration at two-second intervals are as shown in the table. Use Simpson's Rule to estimate the cardiac output.

**Table (Exercise 18) — Dye concentration $c(t)$ (mg/L) at time $t$ (seconds)**

| $t$ | $c(t)$ | $t$ | $c(t)$ |
|---|---|---|---|
| 0 | 0 | 14 | 4.7 |
| 2 | 1.9 | 16 | 3.3 |
| 4 | 3.3 | 18 | 2.1 |
| 6 | 5.1 | 20 | 1.1 |
| 8 | 7.6 | 22 | 0.5 |
| 10 | 7.1 | 24 | 0 |
| 12 | 5.8 | | |

### Probability (Exercises 19–21)

**19.** (a) Explain why the function
$$f(x) = \begin{cases} \dfrac{\pi}{20}\sin\!\left(\dfrac{\pi x}{10}\right) & \text{if } 0 \le x \le 10 \\[2mm] 0 & \text{if } x < 0 \text{ or } x > 10 \end{cases}$$
is a probability density function.
(b) Find $P(X < 4)$.
(c) Calculate the mean. Is the value what you would expect?

**20.** Lengths of human pregnancies are normally distributed with mean 268 days and standard deviation 15 days. What percentage of pregnancies last between 250 days and 280 days?

**21.** The length of time spent waiting in line at a certain bank is modeled by an exponential density function with mean 8 minutes.
(a) What is the probability that a customer is served in the first 3 minutes?
(b) What is the probability that a customer has to wait more than 10 minutes?
(c) What is the median waiting time?

---

## Study guide

The review set touches every section of the chapter once or twice, so it makes a good timed self-test. If you are short of time, do these:

- **1 and 3(a)** — the two classic "the square root collapses" arc lengths. In both, $1 + (y')^2$ turns into a perfect square; spotting that is the whole skill of Section 8.1. **7** is the same idea with the Fundamental Theorem doing the differentiation for you.
- **3(b), 4(a), 4(b)** — the same curve rotated about the two different axes. Getting the radius right ($x$ versus $y$) is the most common error in Section 8.2.
- **5–6** — arc length and surface area integrals usually have no elementary antiderivative; these practise setting up the integrand correctly before handing it to Simpson's Rule.
- **9 or 10** — the strip-by-strip setup of hydrostatic force: depth, width as a function of depth, and $\delta = 62.5\ \text{lb/ft}^3$.
- **11 and 14** — centroid between two curves, and the "subtract the hole" trick using moments (moments add and subtract; coordinates do not).
- **15–16** — Pappus forwards and backwards; 16 gives the famous $\bar y = 4r/(3\pi)$ for a semicircle in two lines.
- **18** — the cardiac output recipe with a data table: Simpson's Rule with $n = 12$, $\Delta t = 2$, then $F = A/\int c\,dt$. Watch the units (seconds versus minutes).
- **19–21** — one pdf check, one normal-distribution computation (numerical), and one exponential computation including a median. Together they cover every probability skill in Section 8.5.

---

*End of the Chapter 8 Review. The Problems Plus for Chapter 8 begin on p. 564.*
