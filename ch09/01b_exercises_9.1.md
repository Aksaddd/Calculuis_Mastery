# Section 9.1 — Exercises

*Covers pp. 571–572 of the book (PDF pp. 599–600). Full set: Exercises 1–14. Stewart gives them as one list; I keep his numbering and order, with the prompts stated briefly in my own words and the mathematics exactly as set.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Verifying solutions (Exercises 1–8)

**1.** Show that $y = x - x^{-1}$ solves the differential equation $xy' + y = 2x$.

**2.** Verify that $y = \sin x \cos x - \cos x$ solves the initial-value problem
$$y' + (\tan x)\,y = \cos^2 x, \qquad y(0) = -1$$
on the interval $-\pi/2 < x < \pi/2$.

**3.** `[HINT]` (a) Find the values of $r$ for which $y = e^{rx}$ satisfies $2y'' + y' - y = 0$.
(b) With $r_1$ and $r_2$ the values from part (a), show that every function $y = ae^{r_1x} + be^{r_2x}$ is also a solution.

**4.** (a) Find the values of $k$ for which $y = \cos kt$ satisfies $4y'' = -25y$.
(b) For those $k$, verify that every function $y = A\sin kt + B\cos kt$ is also a solution.

**5.** Decide which of these functions solve $y'' + y = \sin x$:
(a) $y = \sin x$ (b) $y = \cos x$ (c) $y = \tfrac12 x\sin x$ (d) $y = -\tfrac12 x\cos x$

**6.** (a) Show that each function $y = (\ln x + C)/x$ solves $x^2y' + xy = 1$.
(b) `[GRAPH]` Illustrate part (a) by graphing several members of the family together.
(c) Find the solution with $y(1) = 2$.
(d) Find the solution with $y(2) = 1$.

**7.** `[HINT]` (a) What can you tell about a solution of $y' = -y^2$ just from the equation itself?
(b) Verify that every function $y = 1/(x + C)$ solves the equation in part (a).
(c) Is there a solution of $y' = -y^2$ outside the family in part (b)?
(d) Solve the initial-value problem $y' = -y^2$, $y(0) = 0.5$.

**8.** (a) What does the equation $y' = xy^3$ tell you about the graph of a solution near $x = 0$? For large $x$?
(b) Verify that every function $y = (c - x^2)^{-1/2}$ solves $y' = xy^3$.
(c) `[GRAPH]` Graph several members of the family together. Do they agree with your prediction in part (a)?
(d) Solve the initial-value problem $y' = xy^3$, $y(0) = 2$.

## Reading equations qualitatively (Exercises 9–12)

**9.** `[HINT]` A population satisfies
$$\frac{dP}{dt} = 1.2P\left(1 - \frac{P}{4200}\right).$$
(a) For which $P$ is the population increasing? (b) For which $P$ is it decreasing? (c) Find the equilibrium solutions.

**10.** A function $y(t)$ satisfies
$$\frac{dy}{dt} = y^4 - 6y^3 + 5y^2.$$
(a) Find the constant solutions. (b) For which $y$ is $y$ increasing? (c) For which $y$ is $y$ decreasing?

**11.** `[HINT]` Explain why neither function graphed below can be a solution of
$$\frac{dy}{dt} = e^t(y - 1)^2.$$

> **Figure — Exercise 11(a).** Axes $t$ and $y$, with ticks at 1 on each. The curve passes through the origin rising steeply, flattens to a nearly horizontal stretch at height about 1 near $t \approx 1$, rises again to a maximum of about 1.75 near $t \approx 2.1$, then falls to about 1 at $t \approx 2.8$.

```plot
{ "title": "Exercise 11(a)", "width": 360, "height": 260, "xRange": [-0.5, 3], "yRange": [-1, 2.2], "xStep": 1, "yStep": 1,
  "xLabel": "t", "yLabel": "y",
  "curves": [{"data": [[-0.35,-0.75],[-0.15,-0.4],[0,0],[0.3,0.5],[0.6,0.85],[0.9,0.98],[1.2,1.02],[1.5,1.2],[1.8,1.55],[2.1,1.75],[2.4,1.6],[2.8,0.95]], "mode": "line", "color": "#d6246e"}] }
```

> **Figure — Exercise 11(b).** Same axes. The curve passes through the origin and rises steadily, crossing the level $y = 1$ near $t = 1$ with clearly positive slope, and continues up to about $y = 2.7$ at $t \approx 2.5$.

```plot
{ "title": "Exercise 11(b)", "width": 360, "height": 260, "xRange": [-0.5, 3], "yRange": [-1, 3], "xStep": 1, "yStep": 1,
  "xLabel": "t", "yLabel": "y",
  "curves": [{"data": [[-0.25,-0.75],[0,0],[0.3,0.35],[0.6,0.65],[1,1],[1.4,1.45],[1.8,2.0],[2.2,2.45],[2.55,2.7]], "mode": "line", "color": "#d6246e"}] }
```

**12.** The function graphed below solves one of the following equations. Decide which one, and justify your choice.

A. $y' = 1 + xy$ B. $y' = -2xy$ C. $y' = 1 - 2xy$

> **Figure — Exercise 12.** Axes $x$ and $y$. A positive, hump-shaped curve: it rises from low on the left, reaches its maximum slightly to the *right* of the $y$-axis, then decays toward the $x$-axis for large $x$ without reaching it.

```plot
{ "title": "Exercise 12", "width": 380, "height": 260, "xRange": [-1.5, 4], "yRange": [0, 4.2], "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [{"data": [[-1.2,0.35],[-1,0.793],[-0.8,1.376],[-0.6,2.05],[-0.4,2.723],[-0.2,3.282],[0,3.618],[0.2,3.671],[0.4,3.443],[0.6,2.999],[0.8,2.44],[1,1.869],[1.2,1.365],[1.4,0.966],[1.6,0.68],[1.8,0.488],[2,0.368],[2.2,0.293],[2.4,0.247],[2.6,0.216],[2.8,0.195],[3,0.179],[3.2,0.166],[3.4,0.155],[3.6,0.145],[3.8,0.137],[4,0.129]], "mode": "line", "color": "#d6246e"}] }
```

## Building models (Exercises 13–14)

**13.** `[HINT]` In learning theory a **learning curve** is the graph of $P(t)$, a learner's performance after training time $t$; $dP/dt$ is the rate at which performance improves.
(a) When should $P$ increase fastest? How should $dP/dt$ behave as $t$ grows? Explain.
(b) Let $M$ be the highest performance level the learner can reach. Explain why
$$\frac{dP}{dt} = k(M - P), \qquad k \text{ a positive constant}$$
is a reasonable model of learning.
(c) Sketch a plausible solution of this equation.

**14.** A freshly brewed cup of coffee at $95^\circ$C is placed in a room at $20^\circ$C.
(a) When does the coffee cool fastest? How does the rate of cooling change over time? Explain.
(b) Newton's Law of Cooling says an object cools at a rate proportional to the difference between its temperature and that of its surroundings (provided the difference is not too large). Write the differential equation for this situation and state the initial condition. Given part (a), is the model appropriate?
(c) Sketch the graph of the solution of the initial-value problem in part (b).

---

## Study guide

- **Must-do: 1, 3, 5, 7, 9, 12, 14.** Exercises 1 and 5 drill the verify-a-solution routine (compute both sides, compare). Exercise 3 is the template for every constant-coefficient linear equation in Chapter 17: substitute $e^{rx}$, get a polynomial in $r$. Exercise 7 shows an equilibrium solution ($y = 0$) hiding outside a formula's family. Exercise 9 is the logistic equation of this section with numbers in it.
- **Qualitative reading (8a, 10, 11, 12):** these prepare you for direction fields in Section 9.2. The question is always "what does the equation force the slope to be at this point?", and in particular "what is the slope on an equilibrium line?"
- **Modeling (13, 14):** both lead to an equation of the form "rate proportional to distance from a limit", the same shape as Newton's Law of Cooling; you will solve it in Sections 9.3–9.4. Do part (c) of each as a sketch before you know the formula.
- **Graphing (6b, 8c):** worth doing with software; 8(c) in particular shows solutions blowing up at $x = \pm\sqrt{c}$.

---

*End of Unit 2 of Section 9.1. Section 9.2 (Direction Fields and Euler's Method) follows.*
