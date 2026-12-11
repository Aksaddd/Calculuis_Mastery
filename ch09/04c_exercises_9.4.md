# Section 9.4 — Exercises

*Covers pp. 598–600 of the book (PDF pp. 626–628). Full set: Exercises 1–21. Stewart's numbering is preserved; the problem statements are given in condensed form with all of his data and mathematics.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Reading and solving logistic equations (Exercises 1–3)

**1.** `[HINT]` A population follows the logistic equation
$$\frac{dP}{dt} = 0.05P - 0.0005P^2$$
with $t$ in weeks.
(a) Find the carrying capacity and the value of $k$.
(b) The direction field below belongs to this equation. Where are the slopes near $0$? Where are they largest? Which solutions increase and which decrease?
(c) Using the field, sketch solutions with initial populations $20$, $40$, $60$, $80$, $120$ and $140$. What do these solutions share, and how do they differ? Which have inflection points, and at what population level?
(d) Identify the equilibrium solutions and describe how the other solutions relate to them.

> **Figure — Direction field for Exercise 1.** Horizontal axis $t$ from $0$ to about $70$ (labels at 20, 40, 60); vertical axis $P$ from $0$ to about $160$ (labels at 50, 100, 150). Slope segments are flat along $P = 0$ and $P = 100$, steepest upward around $P = 50$, and tilted downward above $P = 100$.

```plot
{ "title": "Exercise 1 — dP/dt = 0.05P − 0.0005P²", "width": 480, "height": 320,
  "xRange": [0, 70], "yRange": [0, 160], "xStep": 20, "yStep": 50, "xLabel": "t", "yLabel": "P",
  "field": {"dx": "1", "dy": "0.05*y - 0.0005*y*y", "grid": [15, 17], "mode": "slope", "color": "#4f86c6"} }
```

**2.** `[GRAPH]` A population grows logistically with carrying capacity $6000$ and $k = 0.0015$ per year.
(a) Write the logistic differential equation for these data.
(b) Draw a direction field (by hand or with a CAS). What does it reveal about the solution curves?
(c) From the field, sketch solutions for initial populations $1000$, $2000$, $4000$ and $8000$. Discuss their concavity and what the inflection points mean.
(d) Program Euler's method with step size $h = 1$ to estimate the population after $50$ years, starting from $1000$.
(e) With initial population $1000$, write a formula for the population after $t$ years; use it to find the population at $50$ years and compare with (d).
(f) Graph the solution from (e) and compare it with your sketch from (c).

**3.** `[HINT]` A model of the Pacific halibut fishery is
$$\frac{dy}{dt} = ky\left(1 - \frac{y}{K}\right)$$
where $y(t)$ is the biomass (total mass of the population) in kilograms at time $t$ in years, with estimated carrying capacity $K = 8 \times 10^7$ kg and $k = 0.71$ per year.
(a) If $y(0) = 2 \times 10^7$ kg, find the biomass one year later.
(b) How long until the biomass reaches $4 \times 10^7$ kg?

## Fitting models to data (Exercises 4–6)

**4.** Yeast cells counted in a new laboratory culture:

**Table — Yeast cells over time**

| Time (hours) | Yeast cells | Time (hours) | Yeast cells |
|---|---|---|---|
| 0 | 18 | 10 | 509 |
| 2 | 39 | 12 | 597 |
| 4 | 80 | 14 | 640 |
| 6 | 171 | 16 | 664 |
| 8 | 336 | 18 | 672 |

(a) Plot the data and estimate the carrying capacity from the plot.
(b) Estimate the initial relative growth rate from the data.
(c) Find an exponential model and a logistic model for the data.
(d) Compare predicted and observed values, in a table and graphically, and comment on the fit of each model.
(e) Use the logistic model to estimate the number of cells after $7$ hours.

> **Figure — Yeast data of Exercise 4.** Scatter plot of the ten observations: horizontal axis time $0$–$18$ hours, vertical axis cell count $0$–$700$. The points rise slowly, then steeply between about $4$ and $10$ hours, and level off in the high $600$s.

```plot
{ "title": "Exercise 4 — Yeast cells in a laboratory culture", "width": 460, "height": 300,
  "xRange": [0, 19], "yRange": [0, 720], "xStep": 2, "yStep": 100, "xLabel": "t (hours)", "yLabel": "cells",
  "curves": [{"data": [[0,18],[2,39],[4,80],[6,171],[8,336],[10,509],[12,597],[14,640],[16,664],[18,672]], "mode": "scatter", "color": "#333"}] }
```

**5.** World population was about $5.3$ billion in 1990. In the 1990s, births ran at $35$ to $40$ million per year and deaths at $15$ to $20$ million per year. Assume a carrying capacity of $100$ billion.
(a) Write the logistic differential equation for these data. (Since the initial population is small relative to the carrying capacity, take $k$ to be an estimate of the initial relative growth rate.)
(b) Use the model to estimate world population in 2000 and compare with the actual $6.1$ billion.
(c) Predict world population in 2100 and in 2500.
(d) What do the predictions become if the carrying capacity is $50$ billion?

**6.** (a) Guess a carrying capacity for the US population. Combine it with the 1990 population of $250$ million to set up a logistic model.
(b) Find $k$ using the 2000 population of $275$ million.
(c) Predict the US population in 2100 and 2200.
(d) Predict the year in which the US population passes $350$ million.

## Logistic models in disguise (Exercises 7–10)

**7.** `[HINT]` In one model of how a rumor spreads, the rate of spread is proportional to the product of the fraction $y$ of the population who have heard the rumor and the fraction who have not.
(a) Write a differential equation satisfied by $y$.
(b) Solve it.
(c) A town has $1000$ residents. At 8 AM, $80$ have heard a rumor; by noon, half the town has. When will $90\%$ have heard it?

**8.** A lake is stocked with $400$ fish; biologists estimate the carrying capacity (the largest population of that species the lake can hold) at $10{,}000$. The number of fish triples in the first year.
(a) Assuming logistic growth, find an expression for the population after $t$ years.
(b) How long until the population reaches $5000$?

**9.** `[HINT]` (a) Show that if $P$ satisfies the logistic equation (4), then
$$\frac{d^2P}{dt^2} = k^2P\left(1 - \frac{P}{K}\right)\left(1 - \frac{2P}{K}\right)$$
(b) Conclude that a population grows fastest when it reaches half its carrying capacity.

**10.** `[GRAPH]` Fix $K$ (say $K = 10$). The logistic functions of Equation 7 then form a family depending on $P_0$ and $k$. Graph several members. How does the graph change as $P_0$ varies? As $k$ varies?

```plot
{ "title": "Exercise 10 — logistic family with K = 10 (sample members)", "width": 460, "height": 300,
  "xRange": [0, 10], "yRange": [0, 14], "xStep": 2, "yStep": 2, "xLabel": "t", "yLabel": "P",
  "curves": [
    {"fn": "10/(1 + 9*exp(-1*x))", "color": "#1f6fb2", "label": "P0 = 1, k = 1"},
    {"fn": "10/(1 + 9*exp(-0.5*x))", "color": "#2f8f5b", "label": "P0 = 1, k = 0.5"},
    {"fn": "10/(1 + 1.5*exp(-1*x))", "color": "#7a4fb2", "label": "P0 = 4, k = 1"},
    {"fn": "10/(1 - (3/13)*exp(-1*x))", "color": "#b04a2f", "label": "P0 = 13, k = 1"}
  ],
  "lines": [{"type": "horizontal", "y": 10, "color": "#888", "dash": "4 4"}] }
```

## Fitting with a baseline shift (Exercises 11–12)

**11.** `[GRAPH]` Midyear population of Japan, in thousands, 1960–2005:

**Table — Population of Japan (thousands)**

| Year | Population | Year | Population |
|---|---|---|---|
| 1960 | 94,092 | 1985 | 120,754 |
| 1965 | 98,883 | 1990 | 123,537 |
| 1970 | 104,345 | 1995 | 125,341 |
| 1975 | 111,573 | 2000 | 126,700 |
| 1980 | 116,807 | 2005 | 127,417 |

With a graphing calculator, fit both an exponential and a logistic function to the data. Graph the data together with both functions and comment on how accurate each model is. [Stewart's suggestion: subtract $94{,}000$ from each figure, fit, then add $94{,}000$ back to the model; taking $t = 0$ at 1960 or 1980 may help.]

```plot
{ "title": "Exercise 11 — Population of Japan (thousands)", "width": 460, "height": 300,
  "xRange": [1957, 2008], "yRange": [90000, 130000], "xStep": 10, "yStep": 10000, "xLabel": "year", "yLabel": "P",
  "curves": [{"data": [[1960,94092],[1965,98883],[1970,104345],[1975,111573],[1980,116807],[1985,120754],[1990,123537],[1995,125341],[2000,126700],[2005,127417]], "mode": "scatter", "color": "#333"}] }
```

**12.** `[HINT]` `[GRAPH]` Midyear population of Spain, in thousands, 1955–2000:

**Table — Population of Spain (thousands)**

| Year | Population | Year | Population |
|---|---|---|---|
| 1955 | 29,319 | 1980 | 37,488 |
| 1960 | 30,641 | 1985 | 38,535 |
| 1965 | 32,085 | 1990 | 39,351 |
| 1970 | 33,876 | 1995 | 39,750 |
| 1975 | 35,564 | 2000 | 40,016 |

Fit an exponential and a logistic function with a graphing calculator, graph the data with both, and comment on their accuracy. [Stewart's suggestion: subtract $29{,}000$ from each figure, fit, then add $29{,}000$ back; taking $t = 0$ at 1955 or 1975 may help.]

```plot
{ "title": "Exercise 12 — Population of Spain (thousands)", "width": 460, "height": 300,
  "xRange": [1952, 2003], "yRange": [28000, 41000], "xStep": 10, "yStep": 2000, "xLabel": "year", "yLabel": "P",
  "curves": [{"data": [[1955,29319],[1960,30641],[1965,32085],[1970,33876],[1975,35564],[1980,37488],[1985,38535],[1990,39351],[1995,39750],[2000,40016]], "mode": "scatter", "color": "#333"}] }
```

## Emigration, doomsday and harvesting (Exercises 13–16)

**13.** A population $P = P(t)$ has constant relative birth rate $\alpha$, constant relative death rate $\beta$ and constant emigration rate $m$, all positive, with $\alpha > \beta$. Its rate of change is modeled by
$$\frac{dP}{dt} = kP - m \qquad\text{where } k = \alpha - \beta$$
(a) Find the solution with $P(0) = P_0$.
(b) What condition on $m$ produces exponential expansion of the population?
(c) What condition on $m$ gives a constant population? A declining one?
(d) In 1847 Ireland had about $8$ million people, and the relative birth rate exceeded the relative death rate by $1.6\%$ of the population. During the potato famine of the 1840s and 1850s roughly $210{,}000$ people per year emigrated. Was the population growing or shrinking then?

**14.** `[HINT]` Let $c > 0$. An equation of the form
$$\frac{dy}{dt} = ky^{1+c}$$
with $k > 0$ is called a **doomsday equation**, because the exponent $1 + c$ exceeds the exponent $1$ of natural growth.
(a) Find the solution with $y(0) = y_0$.
(b) Show that there is a finite time $t = T$ (doomsday) with $\displaystyle\lim_{t \to T^-} y(t) = \infty$.
(c) A very prolific rabbit breed has growth term $ky^{1.01}$. Starting from $2$ rabbits, the warren holds $16$ after three months. When is doomsday?

**15.** `[HINT]` Modify the logistic equation of Example 1 to
$$\frac{dP}{dt} = 0.08P\left(1 - \frac{P}{1000}\right) - 15$$
(a) If $P(t)$ is a fish population at time $t$ in weeks, interpret the term $-15$.
(b) Draw a direction field for this equation.
(c) Find the equilibrium solutions.
(d) Sketch several solution curves from the field and describe the fate of the fish population for different initial populations.
(e) `[CAS]` Solve the equation explicitly, by partial fractions or a CAS, for initial populations $200$ and $300$. Graph the solutions and compare with your sketches from (d).

```plot
{ "title": "Exercise 15 — dP/dt = 0.08P(1 − P/1000) − 15", "width": 480, "height": 320,
  "xRange": [0, 80], "yRange": [0, 1200], "xStep": 20, "yStep": 200, "xLabel": "t", "yLabel": "P",
  "field": {"dx": "1", "dy": "0.08*y*(1 - y/1000) - 15", "grid": [17, 13], "mode": "slope", "color": "#7a8597"} }
```

**16.** `[CAS]` Consider
$$\frac{dP}{dt} = 0.08P\left(1 - \frac{P}{1000}\right) - c$$
as a model for a fish population, with $t$ in weeks and $c$ constant.
(a) Use a CAS to draw direction fields for several values of $c$.
(b) From these fields, find the values of $c$ for which at least one equilibrium solution exists. For which $c$ does the population always die out?
(c) Prove your graphical conclusion from (b) using the differential equation.
(d) What weekly catch limit would you recommend for this fish population?

## Extinction thresholds and other growth laws (Exercises 17–21)

**17.** `[HINT]` For some species there is evidence of a minimum population $m$ below which the species goes extinct. Building in the factor $(1 - m/P)$ gives the modified logistic model
$$\frac{dP}{dt} = kP\left(1 - \frac{P}{K}\right)\left(1 - \frac{m}{P}\right)$$
(a) Show from the equation that every solution increases when $m < P < K$ and decreases when $0 < P < m$.
(b) With $k = 0.08$, $K = 1000$ and $m = 200$, draw a direction field and sketch several solutions. Describe the population's behaviour for various initial populations. What are the equilibrium solutions?
(c) Solve the equation explicitly (partial fractions or a CAS) with initial population $P_0$.
(d) Using (c), show that if $P_0 < m$ the species becomes extinct. [Stewart's suggestion: show that the numerator of your formula for $P(t)$ vanishes for some $t$.]

```plot
{ "title": "Exercise 17(b) — dP/dt = 0.08P(1 − P/1000)(1 − 200/P)", "width": 480, "height": 320,
  "xRange": [0, 80], "yRange": [0, 1200], "xStep": 20, "yStep": 200, "xLabel": "t", "yLabel": "P",
  "field": {"dx": "1", "dy": "0.08*y*(1 - y/1000)*(1 - 200/y)", "grid": [17, 13], "mode": "slope", "color": "#7a8597"} }
```

**18.** The **Gompertz function** is another growth model for a limited population; it solves
$$\frac{dP}{dt} = c\ln\left(\frac{K}{P}\right)P$$
where $c$ is a constant and $K$ is the carrying capacity.
(a) Solve this differential equation.
(b) Find $\displaystyle\lim_{t \to \infty} P(t)$.
(c) Graph the Gompertz function for $K = 1000$, $P_0 = 100$ and $c = 0.05$, and compare it with the logistic function of Example 2. How are they alike, and how do they differ?
(d) Exercise 9 shows that logistic growth is fastest at $P = K/2$. Use the Gompertz equation to show that Gompertz growth is fastest at $P = K/e$.

**19.** A **seasonal-growth model** adds a periodic function of time to capture seasonal changes in the growth rate (for instance, seasonal food supply).
(a) Solve the seasonal-growth model
$$\frac{dP}{dt} = kP\cos(rt - \phi) \qquad P(0) = P_0$$
where $k$, $r$ and $\phi$ are positive constants.
(b) `[GRAPH]` Graph the solution for several choices of $k$, $r$ and $\phi$ and explain how each constant affects it. What can you say about $\displaystyle\lim_{t \to \infty} P(t)$?

**20.** Change the equation of Exercise 19 to
$$\frac{dP}{dt} = kP\cos^2(rt - \phi) \qquad P(0) = P_0$$
(a) Solve it with a table of integrals or a CAS.
(b) `[GRAPH]` Graph the solution for several values of $k$, $r$ and $\phi$. How do these constants affect the solution? What can you say about $\displaystyle\lim_{t \to \infty} P(t)$ now?

**21.** Logistic curves (Figures 2 and 3) look a lot like the graph of the hyperbolic tangent (Figure 3 in Section 3.11). Explain why by showing that the logistic function of Equation 7 can be written as
$$P(t) = \tfrac{1}{2}K\left[1 + \tanh\left(\tfrac{1}{2}k(t - c)\right)\right]$$
where $c = (\ln A)/k$. So a logistic function is just a shifted hyperbolic tangent.

---

## Study guide

**Must-do list.**

- **Exercise 1** — the whole qualitative toolkit in one problem: read $K$ and $k$ off an expanded right-hand side ($0.05P - 0.0005P^2 = 0.05P(1 - P/100)$), find equilibria, classify increasing/decreasing solutions, locate inflection points at $K/2$.
- **Exercises 3 and 8** — direct use of Equation 7, including solving for $k$ from a second data point (Exercise 8) and solving for a time (both). These are the exam staples.
- **Exercise 7** — the rumor model is logistic with $K = 1$; recognising a logistic equation in disguise is the real skill.
- **Exercise 9** — the proof behind "fastest growth at half capacity"; differentiate $dP/dt$ implicitly with the chain rule.
- **Exercise 13** — natural growth with emigration (Equation 3): equilibrium at $P = m/k$ and what decides growth versus decline.
- **Exercises 15–16** — harvesting: the most important applied extension (maximum sustainable yield is $kK/4$).
- **Exercise 17** — an extinction threshold; a good drill in three-factor sign analysis and partial fractions.

**Worth doing if you have time.** Exercise 14 (finite-time blow-up, a phenomenon with no analogue in linear equations), Exercise 18 (Gompertz, used in medicine and actuarial science), Exercise 21 (ties the logistic curve to $\tanh$ and to the sigmoid of statistics). Exercises 4–6 and 10–12 are modeling and technology practice: do at least one fitting problem to see how "estimate $k$ from early relative growth" and "subtract a baseline" work on real numbers.

**Common traps.**

- Writing $A = P_0/(K - P_0)$ instead of $A = (K - P_0)/P_0$. Check: $P(0)$ must equal $P_0$.
- Forgetting the minus sign in $\int \dfrac{dP}{K - P} = -\ln|K - P|$.
- Using the exponential-model $k$ in a logistic model when $P_0$ is *not* small relative to $K$.
- In harvesting problems, solving $f(P) = 0$ and forgetting that the equilibria can disappear (negative discriminant) when the catch is too large.

---

*End of Section 9.4. Section 9.5 turns to linear first-order equations and integrating factors.*
