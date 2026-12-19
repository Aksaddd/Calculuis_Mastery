# Chapter 9 Review — Differential Equations

*Covers pp. 614–617 of the book (PDF pp. 642–645). The chapter review: Concept Check 1–9, True-False Quiz 1–7, Review Exercises 1–25. Stewart's numbering is kept throughout; the prompts are restated in my own words with all the mathematics, data and part structure intact, and each item gets a short note on what it is really testing.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (None in this review.)
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Concept Check

The Concept Check is a self-test on the vocabulary and the five solution tools of the chapter: direction fields (9.2), Euler's method (9.2), separation of variables (9.3), integrating factors (9.5), and the three population models (9.4, 9.6). Try to answer each item out loud before reading the summary under it.

**1.** (a) Define a differential equation. (b) What is meant by its order? (c) What is an initial condition?

*Summary.* A differential equation is an equation relating an unknown function to one or more of its derivatives. Its order is the order of the highest derivative that appears: $y'' + y = 0$ is second order, $y' = xy$ is first order. An initial condition is a prescribed value $y(t_0) = y_0$ of the solution at one point; it singles out one member of the family of solutions, and the equation together with the condition is an *initial-value problem*.

**2.** Looking only at the equation $y' = x^2 + y^2$ (without solving it), what can you conclude about its solutions?

*Summary.* The right side is a sum of squares, so $y' \ge 0$ everywhere and $y' = 0$ only at the origin. Every solution is therefore increasing. Moreover the slope grows like $y^2$ when $|y|$ is large, so solutions above the origin climb faster and faster (they in fact blow up in finite $x$).

**3.** What is a direction field for $y' = F(x, y)$?

*Summary.* At each point $(x, y)$ of a grid you draw a short segment of slope $F(x, y)$, here $F$ is the given right-hand side and $(x, y)$ is any point of the plane. A solution curve passing through a point must be tangent to the segment there, so you sketch solutions by following the segments.

**4.** Describe how Euler's method works.

*Summary.* Starting from the initial point $(x_0, y_0)$, walk along the tangent line for a short horizontal step $h$, recompute the slope at the new point, and repeat:

$$x_n = x_{n-1} + h, \qquad y_n = y_{n-1} + h\,F(x_{n-1}, y_{n-1})$$

Here $h$ is the step size, $(x_{n-1}, y_{n-1})$ is the current approximate point on the solution, $F$ is the right-hand side of $y' = F(x, y)$ (so $F(x_{n-1}, y_{n-1})$ is the slope there), and $y_n$ is the approximation to $y(x_n)$. Smaller $h$ gives better accuracy; for Euler's method the error is roughly proportional to $h$.

**5.** What is a separable differential equation, and how is it solved?

*Summary.* A first-order equation is separable if it can be written $\dfrac{dy}{dx} = g(x)\,f(y)$, a function of $x$ times a function of $y$. Divide by $f(y)$ (keeping track of the constant solutions where $f(y) = 0$), move $dx$ across and integrate both sides:

$$\int \frac{dy}{f(y)} = \int g(x)\,dx$$

Here $g$ is the factor depending only on $x$ and $f$ the factor depending only on $y$. The result defines $y$ implicitly; solve for $y$ if possible and use the initial condition to fix the constant.

**6.** What is a first-order linear differential equation, and how is it solved?

*Summary.* It has the form $\dfrac{dy}{dx} + P(x)\,y = Q(x)$, where $P$ and $Q$ are given continuous functions of $x$ alone. Multiply by the integrating factor $I(x) = e^{\int P(x)\,dx}$; the left side becomes the derivative of the product $I(x)\,y$, so

$$\big(I(x)\,y\big)' = I(x)\,Q(x) \quad\Longrightarrow\quad y = \frac{1}{I(x)}\left[\int I(x)\,Q(x)\,dx + C\right]$$

with $C$ an arbitrary constant fixed by an initial condition.

**7.** (a) State the differential equation of natural growth and interpret it in terms of the relative growth rate. (b) When is it a reasonable population model? (c) What are its solutions?

*Summary.* $\dfrac{dP}{dt} = kP$, where $P(t)$ is the population at time $t$ and $k$ is a constant. Equivalently $\dfrac{1}{P}\dfrac{dP}{dt} = k$: the relative growth rate is constant. It is appropriate when resources and space are effectively unlimited (early stages of a population, bacteria in a rich medium, continuously compounded money). Solutions: $P(t) = P(0)\,e^{kt}$, with $P(0)$ the initial population.

**8.** (a) Write the logistic equation. (b) When is it an appropriate population model?

*Summary.* $\dfrac{dP}{dt} = kP\left(1 - \dfrac{P}{M}\right)$, where $P$ is the population, $k$ the relative growth rate when $P$ is small, and $M$ the carrying capacity. It fits a population whose growth slows as it approaches the limit $M$ the environment can sustain: almost exponential at first, then levelling off.

**9.** (a) Write Lotka–Volterra equations for food fish $F$ and sharks $S$. (b) What do they predict for each species when the other is absent?

*Summary.*

$$\frac{dF}{dt} = kF - aFS, \qquad \frac{dS}{dt} = -rS + bFS$$

Here $F(t)$ and $S(t)$ are the prey and predator populations, $k$ is the prey's natural growth rate, $r$ the predators' natural death rate, and $a, b$ positive constants measuring how encounters (proportional to the product $FS$) reduce the prey and feed the predators. With no sharks ($S = 0$) the fish grow exponentially, $F' = kF$; with no fish ($F = 0$) the sharks die out exponentially, $S' = -rS$.

---

## True-False Quiz

For each statement decide true or false; justify a true statement, and refute a false one with a reason or a counterexample.

**1.** Every solution of $y' = -1 - y^4$ is a decreasing function.

*Answer: True.* $y^4 \ge 0$, so $y' = -1 - y^4 \le -1 < 0$ at every point.

**2.** $f(x) = (\ln x)/x$ solves $x^2 y' + xy = 1$.

*Answer: True.* By the Quotient Rule $f'(x) = \dfrac{1 - \ln x}{x^2}$, so $x^2 f' + x f = (1 - \ln x) + \ln x = 1$.

**3.** The equation $y' = x + y$ is separable.

*Answer: False.* If $x + y = g(x)f(y)$, then setting $y = 0$ and $x = 0$ in turn would force $g(x)$ and $f(y)$ to be multiples of $x$ and $y$, making the product a multiple of $xy$, which $x + y$ is not. The equation is, however, linear: $y' - y = x$.

**4.** The equation $y' = 3y - 2x + 6xy - 1$ is separable.

*Answer: True.* Group terms: $6xy + 3y - 2x - 1 = 3y(2x + 1) - (2x + 1) = (2x + 1)(3y - 1)$.

**5.** The equation $e^x y' = y$ is linear.

*Answer: True.* Divide by $e^x$: $y' - e^{-x} y = 0$, which has the form $y' + P(x)y = Q(x)$ with $P(x) = -e^{-x}$ and $Q(x) = 0$. (It is also separable.)

**6.** The equation $y' + xy = e^y$ is linear.

*Answer: False.* The term $e^y$ is not of the form (function of $x$)$\cdot y$ or a function of $x$ alone; the equation is nonlinear in $y$.

**7.** If $y$ solves $\dfrac{dy}{dt} = 2y\left(1 - \dfrac{y}{5}\right)$ with $y(0) = 1$, then $\lim_{t \to \infty} y = 5$.

*Answer: True.* This is a logistic equation with $k = 2$ and carrying capacity $M = 5$. Since $0 < y(0) = 1 < 5$, the solution $y = \dfrac{5}{1 + 4e^{-2t}}$ increases toward $5$.

Quiz items 3–6 are the classification drill: before solving anything, ask "separable? linear? neither?" That single habit decides which of Sections 9.3 or 9.5 applies.

---

## Exercises

### Direction fields and Euler's method (Exercises 1–4)

**1.** (a) The direction field below belongs to $y' = y(y - 2)(y - 4)$. Sketch the solutions satisfying (i) $y(0) = -0.3$, (ii) $y(0) = 1$, (iii) $y(0) = 3$, (iv) $y(0) = 4.3$.
(b) For the initial condition $y(0) = c$, which values of $c$ give a finite $\lim_{t \to \infty} y(t)$? Which constant functions are equilibrium solutions?

> **Figure — Direction field for Exercise 1.** Slope segments of $y' = y(y-2)(y-4)$ for $0 \le x \le 2.2$, $-1 \le y \le 6.5$. The segments are horizontal along $y = 0$, $y = 2$ and $y = 4$; between $0$ and $2$ they tilt upward, between $2$ and $4$ downward, and above $4$ or below $0$ they become nearly vertical.

```plot
{ "title": "Exercise 1 — y′ = y(y − 2)(y − 4)", "width": 420, "height": 380, "xRange": [0, 2.2], "yRange": [-1, 6.5],
  "xStep": 1, "yStep": 2, "field": {"dx": "1", "dy": "y*(y-2)*(y-4)", "grid": [12, 22], "color": "#3aa6c9"},
  "lines": [{"type": "horizontal", "y": 2, "color": "#24603a", "dash": "4 4"}, {"type": "horizontal", "y": 4, "color": "#24603a", "dash": "4 4"}] }
```

*What it tests:* reading an autonomous equation's equilibria ($y = 0, 2, 4$) and their stability. Since $y' = 0$ exactly there, $y = 2$ attracts (the factor signs give $y' > 0$ just below and $y' < 0$ just above), while $y = 0$ and $y = 4$ repel.

**2.** (a) Sketch a direction field for $y' = x/y$ and use it to draw the four solutions through $y(0) = 1$, $y(0) = -1$, $y(2) = 1$ and $y(-2) = 1$.
(b) Confirm part (a) by solving the equation exactly. What kind of curve is each solution?

> **Figure — A direction field for y′ = x/y.** Slope segments of $x/y$ on $-3 \le x \le 3$, $-3 \le y \le 3$ (the $x$-axis, where the slope is undefined, is skipped). The dashed lines $y = \pm x$ mark the asymptotes of the hyperbolas that solve the equation.

```plot
{ "title": "Exercise 2 — y′ = x/y", "width": 420, "height": 380, "xRange": [-3, 3], "yRange": [-3, 3],
  "field": {"dx": "y", "dy": "x", "grid": [16, 16], "color": "#3aa6c9"},
  "curves": [{"fn": "x", "color": "#999", "width": 1}, {"fn": "-x", "color": "#999", "width": 1}] }
```

*What it tests:* separating gives $y\,dy = x\,dx$, so $y^2 - x^2 = C$: hyperbolas (or, for $C = 0$, the lines $y = \pm x$). Each initial condition picks one branch.

**3.** (a) The figure shows a direction field for $y' = x^2 - y^2$. Sketch the solution of the initial-value problem

$$y' = x^2 - y^2, \qquad y(0) = 1$$

and estimate $y(0.3)$ from your sketch.
(b) Estimate $y(0.3)$ by Euler's method with step size $0.1$ and compare with your graphical estimate.
(c) On which lines do the centers of the horizontal segments of the field lie? What happens when a solution curve crosses those lines?

> **Figure — Direction field for Exercise 3.** Slope segments of $x^2 - y^2$ on $-3 \le x \le 3$, $-3 \le y \le 3$. Segments are horizontal along the diagonals $y = \pm x$, point upward in the left and right wedges $|x| > |y|$, and downward in the top and bottom wedges $|y| > |x|$. The initial point $(0, 1)$ is marked.

```plot
{ "title": "Exercise 3 — y′ = x² − y²", "width": 420, "height": 400, "xRange": [-3, 3], "yRange": [-3, 3],
  "field": {"dx": "1", "dy": "x*x - y*y", "grid": [17, 17], "color": "#3aa6c9"},
  "curves": [{"fn": "x", "color": "#bbb", "width": 1}, {"fn": "-x", "color": "#bbb", "width": 1}],
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}] }
```

*What it tests:* the zero-slope set $x^2 = y^2$ is the pair of lines $y = \pm x$; a solution has a horizontal tangent (a local maximum or minimum) where it crosses them. For (b), three Euler steps from $(0, 1)$ give $y(0.3) \approx 0.757$.

**4.** (a) Apply Euler's method with step size $0.2$ to estimate $y(0.4)$ for the initial-value problem

$$y' = 2xy^2, \qquad y(0) = 1$$

(b) Redo part (a) with step size $0.1$.
(c) Solve the equation exactly and compare the true value at $0.4$ with the estimates from (a) and (b).

*What it tests:* the equation is separable, $y^{-2}dy = 2x\,dx$, giving $y = 1/(1 - x^2)$ and $y(0.4) = 1/0.84 \approx 1.1905$. Euler underestimates here because the solution is concave up; halving $h$ roughly halves the error.

### Solving equations (Exercises 5–14)

**5–8.** Solve the differential equation.

**5.** $y' = xe^{-\sin x} - y\cos x$

**6.** $\dfrac{dx}{dt} = 1 - t + x - tx$

**7.** $2ye^{y^2}\,y' = 2x + 3\sqrt{x}$

**8.** $x^2 y' - y = 2x^3 e^{-1/x}$

*Classify first:* 5 and 8 are linear (integrating factors $e^{\sin x}$ and $e^{1/x}$); 6 factors as $(1 + x)(1 - t)$ and is separable; 7 is separable with $\int 2ye^{y^2}dy = e^{y^2}$.

**9–11.** Solve the initial-value problem.

**9.** $\dfrac{dr}{dt} + 2tr = r, \qquad r(0) = 5$

**10.** $(1 + \cos x)\,y' = (1 + e^{-y})\sin x, \qquad y(0) = 0$

**11.** $xy' - y = x\ln x, \qquad y(1) = 2$

**12.** `[GRAPH]` Solve $y' = 3x^2 e^{y}$ with $y(0) = 1$, and graph the solution.

*Note on 12:* separating gives $-e^{-y} = x^3 + C$, so $y = -\ln(e^{-1} - x^3)$, which exists only for $x^3 < e^{-1}$, i.e. $x < e^{-1/3} \approx 0.717$; the graph has a vertical asymptote there.

> **Figure — Solution of Exercise 12.** The curve $y = -\ln(e^{-1} - x^3)$ for $-2 \le x < e^{-1/3}$, passing through $(0, 1)$ and rising to a vertical asymptote at $x = e^{-1/3} \approx 0.717$ (dashed).

```plot
{ "title": "Exercise 12 — y = −ln(e⁻¹ − x³)", "width": 440, "height": 320, "xRange": [-2, 1.2], "yRange": [-3, 6],
  "curves": [{"fn": "-log(exp(-1) - x*x*x)", "domain": [-2, 0.7165]}],
  "lines": [{"type": "vertical", "x": 0.7165, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}] }
```

**13–14.** Find the orthogonal trajectories of the given family of curves.

**13.** $y = ke^x$

**14.** $y = e^{kx}$

*Method:* eliminate $k$ to get the family's slope as a function of $(x, y)$ alone, take the negative reciprocal, and solve that new (separable) equation. For 13, $y' = y$, so trajectories satisfy $y' = -1/y$, i.e. $y^2 = -2x + C$: parabolas opening left.

### Growth models (Exercises 15–21)

**15.** (a) Write down the solution of

$$\frac{dP}{dt} = 0.1P\left(1 - \frac{P}{2000}\right), \qquad P(0) = 100$$

and use it to find the population at $t = 20$.
(b) At what time does the population reach $1200$?

*Formula to use:* $P(t) = \dfrac{M}{1 + Ae^{-kt}}$ with $A = \dfrac{M - P_0}{P_0}$, where $M$ is the carrying capacity ($2000$), $k$ the growth constant ($0.1$), $P_0$ the initial population ($100$) and so $A = 19$.

**16.** World population data: $5.28$ billion in $1990$ and $6.07$ billion in $2000$.
(a) Fit an exponential model to these two values and use it to predict the population in $2020$.
(b) Under that model, in what year does the population pass $10$ billion?
(c) Fit a logistic model to the same data, taking the carrying capacity to be $100$ billion, and predict the $2020$ population. How does it compare with (a)?
(d) Under the logistic model, when does the population pass $10$ billion? Compare with (b).

**17.** The von Bertalanffy model for the length $L(t)$ of a fish assumes that the growth rate of the length is proportional to $L_\infty - L$, where $L_\infty$ is the maximum length the species attains (so $L_\infty - L$ is the growth still to come).
(a) Set up and solve the differential equation for $L(t)$.
(b) For North Sea haddock, $L_\infty = 53$ cm, $L(0) = 10$ cm and the proportionality constant is $0.2$. Write $L(t)$ explicitly.

*Structure:* $L' = k(L_\infty - L)$ is the same equation as Newton's Law of Cooling; the solution is $L = L_\infty - (L_\infty - L(0))e^{-kt}$, where $k$ is the proportionality constant.

**18.** A tank starts with $100$ L of pure water. Brine with $0.1$ kg of salt per liter flows in at $10$ L/min; the mixture is kept uniform and flows out at the same rate. Find the amount of salt in the tank after $6$ minutes.

*Set-up:* rate in $= 0.1 \times 10 = 1$ kg/min, rate out $= \dfrac{y}{100}\times 10$ kg/min, where $y(t)$ is the salt (kg) in the tank at time $t$ (minutes). So $y' = 1 - y/10$, $y(0) = 0$.

**19.** In one epidemic model the rate at which a disease spreads is jointly proportional to the numbers of infected and uninfected people. An isolated town has $5000$ residents; $160$ are infected at the start of a week and $1200$ by its end. How long until $80\%$ of the town is infected?

*Recognize it:* with $y$ infected, $y' = ky(5000 - y)$ is logistic with $M = 5000$. Use the two data points to find the constants, then solve $y = 4000$ for $t$.

**20.** The Brentano–Stevens law in psychology relates the reaction $R$ of a subject to the amount $S$ of a stimulus by requiring the relative rates of increase to be proportional:

$$\frac{1}{R}\frac{dR}{dt} = \frac{k}{S}\frac{dS}{dt}$$

with $k$ a positive constant. Express $R$ as a function of $S$.

*Idea:* integrate both sides with respect to $t$: $\ln R = k\ln S + C$, giving a power law $R = AS^k$.

**21.** A model of how a substance crosses a capillary wall in the lungs is

$$\frac{dh}{dt} = -\frac{R}{V}\left(\frac{h}{k + h}\right)$$

where $h$ is the hormone concentration in the blood, $t$ is time, $R$ the maximum transport rate, $V$ the capillary volume, and $k$ a positive constant measuring the affinity between the hormones and the enzymes that help the process. Solve the equation to obtain a relation between $h$ and $t$.

*Idea:* separate: $\dfrac{k + h}{h}\,dh = -\dfrac{R}{V}\,dt$, so $k\ln h + h = -\dfrac{R}{V}t + C$ (an implicit relation; it cannot be solved for $h$ in elementary terms). This is Michaelis–Menten kinetics.

### Predator–prey systems (Exercises 22–23)

**22.** Bird and insect populations follow

$$\frac{dx}{dt} = 0.4x - 0.002xy, \qquad \frac{dy}{dt} = -0.2y + 0.000008xy$$

(a) Which variable, $x$ or $y$, is the bird population and which the insects? Justify.
(b) Find the equilibrium solutions and interpret them.
(c) Find $dy/dx$.
(d) The direction field of the equation in (c) is shown. Use it to sketch the phase trajectory starting from $100$ birds and $40{,}000$ insects, and describe how both populations change.
(e) Use (d) to sketch both populations as functions of time. How are the two graphs related?

> **Figure — Direction field for Exercise 22(d).** Slope segments of $\dfrac{dy}{dx} = \dfrac{-0.2y + 0.000008xy}{0.4x - 0.002xy}$ for $0 \le x \le 65{,}000$ (insects) and $0 \le y \le 420$ (birds). The segments circulate around the equilibrium $(25{,}000,\ 200)$; the starting point $(40{,}000,\ 100)$ is marked.

```plot
{ "title": "Exercise 22(d) — dy/dx for the bird–insect model", "width": 460, "height": 360, "xRange": [0, 65000], "yRange": [0, 420],
  "xStep": 20000, "yStep": 100, "xLabel": "x", "yLabel": "y",
  "field": {"dx": "0.4*x - 0.002*x*y", "dy": "-0.2*y + 0.000008*x*y", "grid": [14, 12], "color": "#3aa6c9"},
  "points": [{"x": 40000, "y": 100, "label": "start"}, {"x": 25000, "y": 200, "style": "open", "label": "(25000, 200)"}] }
```

*Key reasoning for (a):* $x$ grows on its own ($+0.4x$) and is reduced by encounters, so $x$ is the prey (insects); $y$ dies out on its own ($-0.2y$) and is fed by encounters, so $y$ is the predator (birds). Equilibria: $(0, 0)$ and $(25{,}000,\ 200)$.

**23.** Replace the model of Exercise 22 by

$$\frac{dx}{dt} = 0.4x(1 - 0.000005x) - 0.002xy, \qquad \frac{dy}{dt} = -0.2y + 0.000008xy$$

(a) Under these equations, what happens to the insects if there are no birds?
(b) Find the equilibrium solutions and interpret them.
(c) The figure shows the phase trajectory starting from $100$ birds and $40{,}000$ insects. Describe the long-run behavior of both populations.
(d) Sketch the bird and insect populations as functions of time.

> **Figure — Phase trajectory for Exercise 23(c).** The trajectory in the $xy$-plane ($x$ = insects, $15{,}000$ to $45{,}000$; $y$ = birds, $100$ to $260$) starting at $(40{,}000,\ 100)$, marked by a dot. It swings up and to the left in a large loop and then spirals inward, ever more tightly, toward the equilibrium point $(25{,}000,\ 175)$. (Drawn here by numerical integration of the system.)

```plot
{ "title": "Exercise 23(c) — phase trajectory", "width": 460, "height": 340, "xRange": [10000, 50000], "yRange": [90, 270],
  "xStep": 10000, "yStep": 20, "xLabel": "x", "yLabel": "y",
  "curves": [{"data": [[40000,100],[44282,114.8],[46977,135.6],[47372,162.2],[45182,192.6],[40802,222.6],[35215,247.2],[29539,262.1],[24572,266.3],[20653,261.1],[17788,249.1],[15836,233.2],[14630,215.6],[14030,197.8],[13938,181.1],[14292,166],[15060,152.8],[16228,141.7],[17789,132.9],[19731,126.4],[22027,122.3],[24611,120.6],[27372,121.6],[30133,125.3],[32658,131.9],[34669,141.4],[35892,153.6],[36128,167.9],[35323,183.1],[33603,197.6],[31246,209.7],[28602,218.2],[25993,222.2],[23655,221.8],[21720,217.7],[20238,210.7],[19207,202],[18601,192.3],[18386,182.5],[18527,173.1],[18993,164.7],[19757,157.4],[20787,151.5],[22044,147.2],[23477,144.6],[25016,143.7],[26571,144.6],[28036,147.4],[29291,151.8],[30220,157.7],[30727,164.8],[30761,172.6],[30325,180.5],[29480,187.7],[28336,193.7],[27024,197.9],[25678,200.1],[24410,200.2],[23303,198.3],[22409,194.9],[21757,190.4],[21354,185.2],[21197,179.7],[21272,174.3],[21563,169.4],[22044,165.1],[22686,161.6],[23453,159.1],[24302,157.7],[25182,157.4],[26037,158.2],[26807,160],[27435,162.7],[27870,166.3],[28081,170.3],[28052,174.6],[27796,178.7],[27343,182.4],[26744,185.5],[26058,187.6],[25344,188.6],[24660,188.6],[24049,187.6],[23546,185.8],[23173,183.4],[22941,180.5],[22854,177.5],[22906,174.5],[23087,171.7],[23380,169.3],[23764,167.4],[24215,166],[24701,165.3],[25193,165.2],[25657,165.8],[26061,166.9],[26379,168.6],[26587,170.6],[26674,172.9],[26637,175.2],[26485,177.4],[26233,179.3],[25908,180.9],[25538,182],[25153,182.5],[24782,182.4],[24448,181.8],[24173,180.8],[23968,179.5],[23844,177.9],[23802,176.2],[23840,174.6],[23951,173],[24126,171.7],[24350,170.6],[24608,169.9],[24882,169.6],[25153,169.6],[25403,170],[25616,170.7],[25778,171.6],[25879,172.8],[25915,174],[25884,175.3],[25793,176.5],[25651,177.5],[25472,178.3],[25269,178.9],[25059,179.1],[24857,179],[24676,178.7],[24527,178.1],[24418,177.4],[24354,176.5],[24335,175.6],[24362,174.7],[24430,173.8],[24532,173.1],[24661,172.5],[24807,172.2],[24959,172],[25108,172],[25243,172.3],[25355,172.7],[25438,173.3],[25487,173.9],[25501,174.6],[25479,175.3],[25425,175.9],[25344,176.5],[25244,176.9],[25133,177.1],[25018,177.3],[24908,177.2],[24810,177],[24730,176.7],[24672,176.2],[24640,175.8],[24633,175.2],[24651,174.7],[24692,174.3],[24751,173.9],[24824,173.6],[24906,173.4],[24991,173.3],[25072,173.4],[25144,173.5],[25204,173.8],[25246,174.1],[25270,174.5],[25274,174.8],[25260,175.2],[25228,175.6],[25182,175.8],[25126,176.1],[25064,176.2],[25001,176.2],[24941,176.2],[24889,176.1],[24846,175.9],[24816,175.7],[24800,175.4],[24798,175.1],[24810,174.8],[24834,174.6],[24868,174.4],[24910,174.2],[24955,174.1],[25002,174.1],[25046,174.1],[25085,174.2],[25116,174.3],[25138,174.5],[25150,174.7],[25150,174.9],[25141,175.1],[25122,175.3],[25096,175.5],[25065,175.6],[25030,175.7],[24996,175.7]], "mode": "line", "color": "#3aa6c9"}],
  "points": [{"x": 40000, "y": 100, "label": "t = 0"}, {"x": 25000, "y": 175, "style": "open", "label": "(25000, 175)"}] }
```

*Contrast with 22:* the logistic term $1 - 0.000005x$ (carrying capacity $200{,}000$ insects) turns the closed cycles of Exercise 22 into a damped spiral; the oscillations die out and both populations settle at $x = 25{,}000$, $y = 175$.

### Applications (Exercises 24–25)

**24.** A person weighing $60$ kg eats $1600$ calories per day, of which $850$ go automatically to basal metabolism. Exercise uses about $15$ cal/kg/day times her weight. One kilogram of fat holds $10{,}000$ cal; assume calories are stored as fat with $100\%$ efficiency. Set up and solve a differential equation for her weight as a function of time. Does her weight approach an equilibrium?

*Set-up:* with $w(t)$ the weight (kg) after $t$ days, net calories per day are $1600 - 850 - 15w$, and each $10{,}000$ cal is $1$ kg, so

$$\frac{dw}{dt} = \frac{750 - 15w}{10{,}000}, \qquad w(0) = 60$$

The equilibrium is $w = 50$ kg, approached exponentially.

**25.** A flexible cable of uniform density, hanging under its own weight between two fixed points, has a shape $y = f(x)$ satisfying

$$\frac{d^2y}{dx^2} = k\sqrt{1 + \left(\frac{dy}{dx}\right)^2}$$

with $k$ a positive constant. Consider the cable in the figure, with lowest point $(0, a)$ and endpoints $(\pm b, h)$.
(a) Substitute $z = dy/dx$, solve the resulting first-order equation for $z$, then integrate to find $y$.
(b) Find the length of the cable.

> **Figure — The hanging cable of Exercise 25.** A symmetric U-shaped curve with lowest point $(0, a)$ on the $y$-axis and endpoints $(-b, h)$ and $(b, h)$; $-b$ and $b$ are marked on the $x$-axis. Drawn here with the illustrative values $k = 1$, $a = 1$, $b = 1$, so $h = \cosh 1 \approx 1.54$.

```plot
{ "title": "Exercise 25 — a catenary (k = 1, a = 1, b = 1)", "width": 420, "height": 300, "xRange": [-1.6, 1.6], "yRange": [0, 2],
  "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "cosh(x)", "domain": [-1, 1], "color": "#c2185b"}],
  "points": [{"x": -1, "y": 1.5431, "label": "(−b, h)"}, {"x": 1, "y": 1.5431, "label": "(b, h)"}, {"x": 0, "y": 1, "label": "(0, a)"}] }
```

*Idea:* $z' = k\sqrt{1 + z^2}$ is separable; $\int \dfrac{dz}{\sqrt{1 + z^2}} = \sinh^{-1} z$, and $z(0) = 0$ at the lowest point gives $z = \sinh(kx)$, so $y = a + \dfrac{1}{k}\big(\cosh(kx) - 1\big)$: a catenary. The arc length then collapses neatly because $\sqrt{1 + \sinh^2(kx)} = \cosh(kx)$.

---

## Study guide

- **Classification first.** True-False 3–6 and Exercises 5–11: decide separable or linear before anything else. If you can do these quickly, the chapter's algebra is under control.
- **Must-do exercises:** 1 (stability of equilibria from a field), 4 (Euler versus exact, and the direction of the error), 6 and 8 (one separable, one linear in disguise), 15 (logistic formula fluency), 18 (mixing problem set-up), 22 and 23 (predator–prey reading, and how one logistic term changes cycles into spirals), 25 (substitution $z = y'$ reduces a second-order equation to first order).
- **Modeling translations** (17, 19, 20, 21, 24) are where exam marks are lost: practice writing "rate of change $=$ rate in $-$ rate out" or "proportional to ..." as an equation before solving.
- **Links ahead:** the catenary in 25 reappears with hyperbolic functions and arc length; Lotka–Volterra systems are the prototype for the systems of differential equations studied in later courses, and the logistic curve is the same sigmoid used in logistic regression.

---

*End of the Chapter 9 Review. Problems Plus for Chapter 9 follows (pp. 618–619).*
