# Section 9.2 — Exercises

*Covers pp. 578–580 of the book (PDF pp. 606–608). Full set: Exercises 1–28. Stewart moves from reading given direction fields (1–8), to drawing them (9–18), to Euler's method (19–26), to two applied problems (27–28); I preserve his groupings and numbering exactly.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Reading a given direction field (Exercises 1–2)

**1.** A direction field for the differential equation $y' = y\left(1 - \tfrac14 y^2\right)$ is shown.
(a) Sketch the graphs of the solutions that satisfy the given initial conditions.
 (i) $y(0) = 1$ (ii) $y(0) = -1$ (iii) $y(0) = -3$ (iv) $y(0) = 3$
(b) Find all the equilibrium solutions.

> **Figure — Exercise 1.** Direction field for $y' = y(1 - \tfrac14 y^2)$ on $-3 \le x \le 3$, $-3 \le y \le 3$: identical rows, horizontal segments along $y = 0$ and $y = \pm 2$.

```plot
{ "title": "Exercise 1 — direction field", "width": 420, "height": 400,
  "xRange": [-3.2, 3.2], "yRange": [-3.2, 3.2], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "y*(1 - y*y/4)", "grid": [17, 17], "mode": "slope"} }
```

**2.** A direction field for the differential equation $y' = x\sin y$ is shown.
(a) Sketch the graphs of the solutions that satisfy the given initial conditions.
 (i) $y(0) = 1$ (ii) $y(0) = 2$ (iii) $y(0) = \pi$ (iv) $y(0) = 4$ (v) $y(0) = 5$
(b) Find all the equilibrium solutions.

> **Figure — Exercise 2.** Direction field for $y' = x\sin y$ on $-3 \le x \le 3$, $0 \le y \le 5$: horizontal segments along $y = 0$, $y = \pi$ and the $y$-axis.

```plot
{ "title": "Exercise 2 — direction field", "width": 420, "height": 400,
  "xRange": [-3.2, 3.2], "yRange": [0, 5.3], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "x*sin(y)", "grid": [15, 19], "mode": "slope"} }
```

## Matching equations to fields (Exercises 3–6)

**3–6.** Match the differential equation with its direction field (labeled I–IV). Give reasons for your answer.

**3.** `[HINT]` $y' = 2 - y$

**4.** $y' = x(2 - y)$

**5.** $y' = x + y - 1$

**6.** $y' = \sin x \sin y$

> **Figure — Direction fields I–IV (Exercises 3–8).** Four computer-drawn fields. I: $-2 \le x \le 2$, $0 \le y \le 4$; flat along $y = 2$ and along the $y$-axis, the pattern mirrored across $x = 0$. II: $-3 \le x \le 3$, $-3 \le y \le 3$; flat along $y = 0$ and near $y = \pm 3$, a wavy pattern. III: $-2 \le x \le 2$, $0 \le y \le 4$; flat along $y = 2$, every row identical, rising below $y = 2$ and falling above it. IV: $-3 \le x \le 3$, $-3 \le y \le 3$; flat along a slanted line running from upper left to lower right, steep elsewhere.

```plot
{ "title": "Field I", "width": 340, "height": 320,
  "xRange": [-2.3, 2.3], "yRange": [0, 4.3], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "x*(2 - y)", "grid": [15, 17], "mode": "slope"} }
```

```plot
{ "title": "Field II", "width": 340, "height": 320,
  "xRange": [-3.6, 3.6], "yRange": [-3.4, 3.4], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "sin(x)*sin(y)", "grid": [15, 15], "mode": "slope"} }
```

```plot
{ "title": "Field III", "width": 340, "height": 320,
  "xRange": [-2.3, 2.3], "yRange": [0, 4.3], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "2 - y", "grid": [15, 17], "mode": "slope"} }
```

```plot
{ "title": "Field IV", "width": 340, "height": 320,
  "xRange": [-3.3, 3.3], "yRange": [-3.3, 3.3], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "x + y - 1", "grid": [15, 15], "mode": "slope"} }
```

## Sketching solutions on fields I–IV (Exercises 7–8)

**7.** Use the direction field labeled II (above) to sketch the graphs of the solutions that satisfy the given initial conditions.
(a) $y(0) = 1$ (b) $y(0) = 2$ (c) $y(0) = -1$

**8.** Use the direction field labeled IV (above) to sketch the graphs of the solutions that satisfy the given initial conditions.
(a) $y(0) = -1$ (b) $y(0) = 0$ (c) $y(0) = 1$

## Drawing direction fields (Exercises 9–18)

**9–10.** Sketch a direction field for the differential equation. Then use it to sketch three solution curves.

**9.** $y' = 1 + y$

**10.** $y' = x^2 - y^2$

**11–14.** Sketch the direction field of the differential equation. Then use it to sketch a solution curve that passes through the given point.

**11.** `[HINT]` $y' = y - 2x$, $(1, 0)$

**12.** $y' = 1 - xy$, $(0, 0)$

**13.** `[HINT]` $y' = y + xy$, $(0, 1)$

**14.** $y' = x - xy$, $(1, 0)$

**15–16.** `[CAS]` Use a computer algebra system to draw a direction field for the given differential equation. Print it out and sketch on it the solution curve through $(0, 1)$. Then have the CAS draw that solution curve and compare it with your sketch.

**15.** `[CAS]` $y' = x^2 \sin y$

**16.** `[CAS]` $y' = x(y^2 - 4)$

**17.** `[CAS]` Use a computer algebra system to draw a direction field for $y' = y^3 - 4y$. Print it out and sketch on it solutions with initial condition $y(0) = c$ for various values of $c$. For which values of $c$ does $\lim_{t \to \infty} y(t)$ exist? What are the possible values of this limit?

**18.** `[HINT]` Make a rough sketch of a direction field for the autonomous differential equation $y' = f(y)$, where the graph of $f$ is as shown. How does the limiting behavior of solutions depend on the value of $y(0)$?

> **Figure — Exercise 18.** Graph of $f(y)$ against $y$ for $-2.5 \le y \le 2.5$: a W-shaped curve with zeros at $y = -2, -1, 1, 2$, a local maximum on the vertical axis at $y = 0$, minima between $-2$ and $-1$ and between $1$ and $2$, and positive values beyond $\pm 2$. (Drawn with the shape-alike $f(y) = \tfrac14(y^2 - 1)(y^2 - 4)$; Stewart gives no formula.)

```plot
{ "title": "Exercise 18 — graph of f(y)", "width": 420, "height": 280,
  "xRange": [-2.6, 2.6], "yRange": [-1, 2], "xStep": 1, "yStep": 1, "xLabel": "y", "yLabel": "f(y)",
  "curves": [{"fn": "(x*x - 1)*(x*x - 4)/4", "color": "#c2185b", "width": 2}] }
```

## Euler's method (Exercises 19–26)

**19.** `[HINT]`
(a) Use Euler's method with each of the following step sizes to estimate $y(0.4)$, where $y$ is the solution of the initial-value problem $y' = y$, $y(0) = 1$.
 (i) $h = 0.4$ (ii) $h = 0.2$ (iii) $h = 0.1$
(b) The exact solution of the problem in part (a) is $y = e^x$. Draw, as accurately as you can, the graph of $y = e^x$, $0 \le x \le 0.4$, together with the Euler approximations for the step sizes in part (a) (your sketches should resemble Figures 12, 13 and 14). Use them to decide whether your estimates in part (a) are underestimates or overestimates.
(c) The error in Euler's method is the exact value minus the approximate value. Find the errors made in part (a) in estimating the true value $y(0.4) = e^{0.4}$. What happens to the error each time the step size is halved?

**20.** A direction field for a differential equation is shown. Using a ruler, draw the graphs of the Euler approximations to the solution curve through the origin with step sizes $h = 1$ and $h = 0.5$. Will the Euler estimates be underestimates or overestimates? Explain.

> **Figure — Exercise 20.** Direction field on $0 \le x \le 2$, $0 \le y \le 2$, columns at $x = 0, 0.25, \dots, 2$. Every column is the same: the slope depends only on $y$, about 1 along the $x$-axis and decreasing steadily to about 0.3 at $y = 2$. (Stewart gives no formula; the plot uses slope $1/(1 + y)$, read off the book's figure, to reproduce the picture.)

```plot
{ "title": "Exercise 20 — direction field", "width": 420, "height": 400,
  "xRange": [0, 2.1], "yRange": [0, 2.1], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "1/(1 + y)", "grid": [9, 21], "mode": "slope"} }
```

**21.** `[HINT]` Use Euler's method with step size $0.5$ to compute the approximate $y$-values $y_1$, $y_2$, $y_3$ and $y_4$ of the solution of the initial-value problem $y' = y - 2x$, $y(1) = 0$.

**22.** Use Euler's method with step size $0.2$ to estimate $y(1)$, where $y(x)$ is the solution of the initial-value problem $y' = 1 - xy$, $y(0) = 0$.

**23.** `[HINT]` Use Euler's method with step size $0.1$ to estimate $y(0.5)$, where $y(x)$ is the solution of the initial-value problem $y' = y + xy$, $y(0) = 1$.

**24.**
(a) Use Euler's method with step size $0.2$ to estimate $y(1.4)$, where $y(x)$ is the solution of the initial-value problem $y' = x - xy$, $y(1) = 0$.
(b) Repeat part (a) with step size $0.1$.

**25.** `[GRAPH]`
(a) Program a calculator or computer to use Euler's method to compute $y(1)$, where $y(x)$ is the solution of the initial-value problem
$$\frac{dy}{dx} + 3x^2 y = 6x^2 \qquad y(0) = 3$$
 (i) $h = 1$ (ii) $h = 0.1$ (iii) $h = 0.01$ (iv) $h = 0.001$
(b) Verify that $y = 2 + e^{-x^3}$ is the exact solution of the differential equation.
(c) Find the errors in using Euler's method to compute $y(1)$ with the step sizes in part (a). What happens to the error when the step size is divided by 10?

**26.** `[CAS]`
(a) Program your computer algebra system to use Euler's method with step size $0.01$ to calculate $y(2)$, where $y$ is the solution of the initial-value problem
$$y' = x^3 - y^3 \qquad y(0) = 1$$
(b) Check your work by having the CAS draw the solution curve.

## Applications (Exercises 27–28)

**27.** The figure shows a circuit with an electromotive force, a capacitor of capacitance $C$ farads (F) and a resistor of resistance $R$ ohms ($\Omega$). The voltage drop across the capacitor is $Q/C$, where $Q$ is the charge in coulombs, so here Kirchhoff's Law gives
$$RI + \frac{Q}{C} = E(t)$$
Since $I = dQ/dt$, this becomes
$$R\,\frac{dQ}{dt} + \frac{1}{C}\,Q = E(t)$$
Suppose $R = 5\ \Omega$, $C = 0.05$ F, and a battery supplies a constant $60$ V.
(a) Draw a direction field for this differential equation.
(b) What is the limiting value of the charge?
(c) Is there an equilibrium solution?
(d) If the initial charge is $Q(0) = 0$ C, use the direction field to sketch the solution curve.
(e) If the initial charge is $Q(0) = 0$ C, use Euler's method with step size $0.1$ to estimate the charge after half a second.

> **Figure — Exercise 27.** An RC circuit: a loop with the electromotive force $E$ (circle) on the left, the capacitor $C$ (two parallel plates) on the top wire, the resistor $R$ (zig-zag) on the right, and a switch on the bottom wire. (Circuit diagram; not plottable.)

**28.** In Exercise 14 of Section 9.1 a $95^\circ$C cup of coffee sits in a $20^\circ$C room. Suppose the coffee is known to cool at a rate of $1^\circ$C per minute when its temperature is $70^\circ$C.
(a) What does the differential equation become in this case?
(b) Sketch a direction field and use it to sketch the solution curve for the initial-value problem. What is the limiting value of the temperature?
(c) Use Euler's method with step size $h = 2$ minutes to estimate the temperature of the coffee after 10 minutes.

---

## Study guide

**Must-do list.**

- **1, 2** — reading a field and spotting equilibria (where the segments are horizontal all the way across). Exercise 2 is the subtle one: $x\sin y = 0$ along the whole line $x = 0$ too, but only the *horizontal* lines $y = n\pi$ are equilibrium solutions.
- **3–6** — matching is pure reasoning about $F(x, y)$: Does it depend on $x$? Where is it zero? What sign does it have in each region? This is exactly the skill exams test.
- **11, 13** — the standard "draw a field, thread a curve" task; locate the zero-slope curve of $F$ first.
- **17, 18** — autonomous equations: stable versus unstable equilibria, decided by the sign of $f$ on either side. This is the qualitative core of Section 9.4 (logistic growth) and of phase-line analysis in any later ODE course.
- **19, 25** — run Euler at several step sizes and watch the error shrink in proportion to $h$; 19(b) connects concavity to under- or overestimation.
- **21, 23** — routine Euler tables; do at least one fully by hand with an $n, x_n, y_n, F, hF$ table.
- **27** — the RC circuit mirrors Example 2 and Example 4 step for step; a perfect self-test.

**Skippable on a first pass:** 15–16 and 26 (CAS mechanics), 9–10 and 14 once you have done 11 and 13.

**Common traps.** Using $F(x_n, y_n)$ instead of $F(x_{n-1}, y_{n-1})$ in an Euler step; starting at the wrong $x_0$ when the initial condition is not at $0$ (Exercises 21 and 24 start at $x = 1$); drawing solution curves that cross an equilibrium line.

---

*End of Section 9.2. Section 9.3 solves separable equations exactly.*
