# Section 9.5 — Exercises

*Covers pp. 606–608 of the book (PDF pp. 634–636). Full set: Exercises 1–36. Stewart groups them by task; I preserve his groupings and numbering exactly. The equations are given as in the book; the longer applied problems are restated in my own words with all their data.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Is it linear? (Exercises 1–4)

**1–4.** Decide whether each differential equation is linear.

**1.** $y' + \cos x = y$

**2.** $y' + \cos y = \tan x$

**3.** $yy' + xy = x^2$

**4.** $xy + \sqrt{x} = e^x y'$

*Test to apply:* rewrite as $y' + P(x)y = Q(x)$. Anything like $\cos y$, $y\,y'$ or $y^2$ disqualifies it; arbitrary functions of $x$ do not.

---

## Solve the differential equation (Exercises 5–14)

**5–14.** Solve the differential equation.

**5.** `[HINT]` $y' + 2y = 2e^x$

**6.** $y' = x + 5y$

**7.** $xy' - 2y = x^2$

**8.** $x^2y' + 2xy = \cos^2 x$

**9.** `[HINT]` $xy' + y = \sqrt{x}$

**10.** $y' + y = \sin(e^x)$

**11.** $\sin x\,\dfrac{dy}{dx} + (\cos x)\,y = \sin(x^2)$

**12.** $x\,\dfrac{dy}{dx} - 4y = x^4e^x$

**13.** $(1 + t)\,\dfrac{du}{dt} + u = 1 + t, \quad t > 0$

**14.** $t\ln t\,\dfrac{dr}{dt} + r = te^t$

*Watch for:* Exercises 8, 9, 11 and 13 already have a left side that is an exact Product-Rule derivative ($(x^2y)'$, $(xy)'$, $(y\sin x)'$, $((1+t)u)'$) — spotting this saves the integrating-factor computation. In 10 the right-hand integral needs the substitution $w = e^x$.

---

## Initial-value problems (Exercises 15–20)

**15–20.** Solve the initial-value problem.

**15.** $y' = x + y, \quad y(0) = 2$

**16.** $t\,\dfrac{dy}{dt} + 2y = t^3, \quad t > 0, \quad y(1) = 0$

**17.** $\dfrac{dv}{dt} - 2tv = 3t^2e^{t^2}, \quad v(0) = 5$

**18.** $2xy' + y = 6x, \quad x > 0, \quad y(4) = 20$

**19.** `[HINT]` $xy' = y + x^2\sin x, \quad y(\pi) = 0$

**20.** $(x^2 + 1)\,\dfrac{dy}{dx} + 3x(y - 1) = 0, \quad y(0) = 2$

---

## Families of solutions (Exercises 21–22)

**21–22.** `[GRAPH]` Solve the differential equation, then graph several members of the family of solutions with a graphing calculator or computer. Describe how the solution curve changes as $C$ varies.

**21.** $xy' + 2y = e^x$

**22.** $y' + (\cos x)\,y = \cos x$

For checking your graphs: the general solutions are $y = \dfrac{(x-1)e^x + C}{x^2}$ for 21 and $y = 1 + Ce^{-\sin x}$ for 22. Here they are for a few values of $C$.

> **Figure — Exercise 21 family.** $y = ((x-1)e^x + C)/x^2$ for $C = -2, 0, 1, 2$ on $-3 \le x \le 3$ ($x \neq 0$), $-6 \le y \le 6$. For $C \neq 1$ every curve has a vertical asymptote at $x = 0$ (up if $C > 1$, down if $C < 1$); the special member $C = 1$ stays finite there, passing through $(0, \tfrac12)$.

```plot
{ "title": "Exercise 21 — y = ((x − 1)eˣ + C)/x²", "width": 460, "height": 320, "xRange": [-3, 3], "yRange": [-6, 6],
  "xStep": 1, "yStep": 2,
  "curves": [
    {"piecewise": [{"fn": "((x-1)*exp(x) + 2)/(x*x)", "domain": [-3, -0.05]}, {"fn": "((x-1)*exp(x) + 2)/(x*x)", "domain": [0.05, 3]}], "color": "#24603a", "label": "C = 2"},
    {"piecewise": [{"fn": "((x-1)*exp(x) + 1)/(x*x)", "domain": [-3, -0.002]}, {"fn": "((x-1)*exp(x) + 1)/(x*x)", "domain": [0.002, 3]}], "color": "#3c9a4a", "label": "C = 1"},
    {"piecewise": [{"fn": "((x-1)*exp(x))/(x*x)", "domain": [-3, -0.05]}, {"fn": "((x-1)*exp(x))/(x*x)", "domain": [0.05, 3]}], "color": "#2f7ab0", "label": "C = 0"},
    {"piecewise": [{"fn": "((x-1)*exp(x) - 2)/(x*x)", "domain": [-3, -0.05]}, {"fn": "((x-1)*exp(x) - 2)/(x*x)", "domain": [0.05, 3]}], "color": "#5a3fb0", "label": "C = −2"}
  ] }
```

> **Figure — Exercise 22 family.** $y = 1 + Ce^{-\sin x}$ for $C = -1, -0.5, 0, 0.5, 1$ on $-2\pi \le x \le 2\pi$, $-2 \le y \le 4$. All curves are $2\pi$-periodic and oscillate around the equilibrium $y = 1$ (the $C = 0$ member); larger $|C|$ means larger swings.

```plot
{ "title": "Exercise 22 — y = 1 + Ce^(−sin x)", "width": 460, "height": 300, "xRange": [-6.2832, 6.2832], "yRange": [-2, 4],
  "xStep": 1.5708, "yStep": 1,
  "curves": [
    {"fn": "1 + exp(-sin(x))", "color": "#24603a", "label": "C = 1"},
    {"fn": "1 + 0.5*exp(-sin(x))", "color": "#d07a2f"},
    {"fn": "1", "color": "#333333", "label": "C = 0"},
    {"fn": "1 - 0.5*exp(-sin(x))", "color": "#2f7ab0"},
    {"fn": "1 - exp(-sin(x))", "color": "#5a3fb0", "label": "C = −1"}
  ] }
```

---

## Bernoulli equations (Exercises 23–25)

**23.** A **Bernoulli differential equation** (after James Bernoulli) has the form
$$\frac{dy}{dx} + P(x)\,y = Q(x)\,y^n,$$
where $n$ is a constant. When $n = 0$ or $n = 1$ it is already linear. For any other $n$, show that substituting $u = y^{1-n}$ turns it into the linear equation
$$\frac{du}{dx} + (1 - n)P(x)\,u = (1 - n)\,Q(x).$$

**24–25.** Solve the differential equation using the method of Exercise 23.

**24.** $xy' + y = -xy^2$

**25.** `[HINT]` $y' + \dfrac{2}{x}\,y = \dfrac{y^3}{x^2}$

---

## A second-order equation by reduction (Exercise 26)

**26.** Solve the second-order equation $xy'' + 2y' = 12x^2$ by substituting $u = y'$.

---

## Circuits (Exercises 27–30)

**27.** For the RL circuit of Figure 4 (Unit 1): a battery gives a constant $40$ V, $L = 2$ H, $R = 10\ \Omega$, and $I(0) = 0$.
(a) Find $I(t)$.
(b) Find the current after $0.1$ s.

**28.** For the RL circuit of Figure 4: a generator gives $E(t) = 40\sin 60t$ volts, $L = 1$ H, $R = 20\ \Omega$, and $I(0) = 1$ A.
(a) Find $I(t)$.
(b) Find the current after $0.1$ s.
(c) `[GRAPH]` Graph the current function with a graphing device.

**29.** An RC circuit (figure below) contains an electromotive force $E(t)$, a capacitor of capacitance $C$ farads (F), and a resistor of resistance $R$ ohms ($\Omega$). The voltage drop across the capacitor is $Q/C$, where $Q$ is the charge in coulombs, so Kirchhoff's law gives
$$RI + \frac{Q}{C} = E(t).$$
Since the current is the rate of change of charge, $I = dQ/dt$ (Example 3 of Section 3.7), this becomes
$$R\frac{dQ}{dt} + \frac{1}{C}\,Q = E(t).$$
Take $R = 5\ \Omega$, $C = 0.05$ F, a constant $60$ V battery, and initial charge $Q(0) = 0$ C. Find the charge and the current at time $t$.

> **Figure — RC circuit (Exercise 29).** A single loop with the voltage source $E$ on the left, the capacitor $C$ (two parallel plates) in the top wire, and the resistor $R$ (zig-zag) on the right side.

**30.** Same circuit as Exercise 29, now with $R = 2\ \Omega$, $C = 0.01$ F, $Q(0) = 0$, and $E(t) = 10\sin 60t$. Find the charge and the current at time $t$.

---

## Learning curves (Exercises 31–32)

**31.** `[HINT]` Let $P(t)$ be the performance level of someone learning a skill after training time $t$; the graph of $P$ is a **learning curve**. Exercise 13 of Section 9.1 proposed the model
$$\frac{dP}{dt} = k\,[M - P(t)],$$
where $k$ is a positive constant (and $M$ is the maximum attainable performance level). Solve this as a linear differential equation and use the solution to graph the learning curve.

**32.** Two new assembly-line workers are hired. Jim processes $25$ units in the first hour and $45$ in the second; Mark processes $35$ in the first hour and $50$ in the second. Using the model of Exercise 31 with $P(0) = 0$, estimate the maximum number of units per hour each worker can eventually process.

---

## Mixing with changing volume (Exercises 33–34)

**33.** `[HINT]` In Section 9.3 (Example 6) the volume in the mixing tank stayed constant and the equation was separable. If the inflow and outflow rates differ, the volume changes with time and the equation becomes linear but not separable.

A tank starts with $100$ L of water. Brine with salt concentration $0.4$ kg/L flows in at $5$ L/min; the well-stirred mixture drains out at $3$ L/min. With $y(t)$ the amount of salt (kg) after $t$ minutes, show that
$$\frac{dy}{dt} = 2 - \frac{3y}{100 + 2t}.$$
Solve this equation and find the salt concentration after $20$ minutes.

**34.** A $400$-L tank is full of water containing chlorine at $0.05$ g/L. To lower the concentration, fresh water is pumped in at $4$ L/s while the stirred mixture is pumped out at $10$ L/s. Find the amount of chlorine in the tank as a function of time.

---

## Falling with air resistance (Exercises 35–36)

**35.** An object of mass $m$ falls from rest, with air resistance proportional to its speed. Let $s(t)$ be the distance fallen after $t$ seconds, so $v = s'(t)$ is the speed and $a = v'(t)$ the acceleration. With $g$ the acceleration due to gravity and $c$ a positive drag constant, the net downward force is $mg - cv$, and Newton's Second Law gives
$$m\frac{dv}{dt} = mg - cv.$$
(a) Solve this as a linear equation to show that
$$v = \frac{mg}{c}\left(1 - e^{-ct/m}\right).$$
(b) What is the limiting velocity?
(c) Find the distance fallen after $t$ seconds.

**36.** Without air resistance, heavier objects fall no faster than lighter ones. Show that with air resistance this changes: using the velocity formula from Exercise 35(a), compute $dv/dm$ and show that heavier objects *do* fall faster than lighter ones.

---

## Study guide

**Must-do core.**
- **1–4** — two minutes each, and they fix in your mind what "linear in $y$" means.
- **7, 9, 13** — practice putting the equation in standard form (dividing by the coefficient of $y'$) before computing $I(x)$; this is where most errors happen.
- **15, 18, 19** — initial-value problems; 19 combines the method with integration by parts.
- **17** — a case where $I(x)Q(x)$ simplifies beautifully; good for confidence.

**Applications (pick at least one from each group).**
- **27 or 29** — circuits with a constant source; identify the time constant ($L/R$ or $RC$) and the steady state.
- **28 or 30** — sinusoidal source: transient plus steady state, exactly like Example 5.
- **33** — the single most instructive problem in the set: you must build the equation (volume $100 + 2t$) before solving it.
- **35–36** — linear drag; the terminal velocity $mg/c$ reappears in physics and engineering courses.

**Stretch.**
- **23–25** (Bernoulli) — a substitution that linearizes a nonlinear equation; the same idea powers the logistic equation in Section 9.4 ($n = 2$).
- **26** — reduction of order: a first look at how second-order problems (Chapter 17) can be cut down to first-order ones.
- **31–32** — fitting a model to two data points; the same exponential-approach-to-a-limit curve appears in learning theory and in finance (an account with steady deposits and withdrawals).
