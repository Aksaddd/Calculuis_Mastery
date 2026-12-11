# Section 9.3 — Exercises

*Covers pp. 586–590 of the book (PDF pp. 614–618). Full set: Exercises 1–48, then the applied projects "How Fast Does a Tank Drain?" and "Which Is Faster, Going Up or Coming Down?". I keep Stewart's groupings and numbering; the mathematics of each exercise is given in full, and the longer word problems are restated in condensed form with all their data.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## General solutions (Exercises 1–10)

**1–10.** Solve the differential equation.

**1.** $\dfrac{dy}{dx} = \dfrac{y}{x}$

**2.** $\dfrac{dy}{dx} = \dfrac{\sqrt{x}}{e^y}$

**3.** $(x^2 + 1)y' = xy$

**4.** $y' = y^2 \sin x$

**5.** $(1 + \tan y)\,y' = x^2 + 1$

**6.** $\dfrac{du}{dr} = \dfrac{1 + \sqrt{r}}{1 + \sqrt{u}}$

**7.** $\dfrac{dy}{dt} = \dfrac{te^t}{y\sqrt{1 + y^2}}$

**8.** $\dfrac{dy}{d\theta} = \dfrac{e^y \sin^2\theta}{y\sec\theta}$

**9.** $\dfrac{du}{dt} = 2 + 2u + t + tu$

**10.** `[HINT]` $\dfrac{dz}{dt} + e^{t + z} = 0$

---

## Initial-value problems (Exercises 11–18)

**11–18.** Find the solution of the differential equation that satisfies the given initial condition.

**11.** $\dfrac{dy}{dx} = \dfrac{x}{y}, \quad y(0) = -3$

**12.** $\dfrac{dy}{dx} = \dfrac{y\cos x}{1 + y^2}, \quad y(0) = 1$

**13.** $x\cos x = (2y + e^{3y})\,y', \quad y(0) = 0$

**14.** $\dfrac{dP}{dt} = \sqrt{Pt}, \quad P(1) = 2$

**15.** `[HINT]` $\dfrac{du}{dt} = \dfrac{2t + \sec^2 t}{2u}, \quad u(0) = -5$

**16.** $xy' + y = y^2, \quad y(1) = -1$

**17.** $y'\tan x = a + y, \quad y(\pi/3) = a, \quad 0 < x < \pi/2$

**18.** $\dfrac{dL}{dt} = kL^2 \ln t, \quad L(1) = -1$

---

## Curves, substitutions and graphical exploration (Exercises 19–28)

**19.** Find an equation of the curve through the point $(0, 1)$ whose slope at $(x, y)$ is $xy$.

**20.** Find the function $f$ such that $f'(x) = f(x)\,(1 - f(x))$ and $f(0) = \tfrac12$.

**21.** Solve $y' = x + y$ by making the change of variable $u = x + y$.

**22.** Solve $xy' = y + xe^{y/x}$ by making the change of variable $v = y/x$.

**23.** `[GRAPH]` (a) Solve $y' = 2x\sqrt{1 - y^2}$.
(b) Solve the initial-value problem $y' = 2x\sqrt{1 - y^2}$, $y(0) = 0$, and graph the solution.
(c) Does the initial-value problem $y' = 2x\sqrt{1 - y^2}$, $y(0) = 2$, have a solution? Explain.

**24.** `[GRAPH]` Solve $e^{-y}y' + \cos x = 0$ and graph several members of the family of solutions. How does the solution curve change as the constant $C$ varies?

**25.** `[HINT]` `[CAS]` Solve the initial-value problem $y' = (\sin x)/\sin y$, $y(0) = \pi/2$, and graph the solution (if your CAS does implicit plots).

**26.** `[CAS]` Solve $y' = x\sqrt{x^2 + 1}\,/\,(ye^y)$ and graph several members of the family of solutions (if your CAS does implicit plots). How does the solution curve change as the constant $C$ varies?

**27–28.** `[CAS]` (a) Use a CAS to draw a direction field for the differential equation; print it and sketch some solution curves on it without solving the equation.
(b) Solve the differential equation.
(c) Use the CAS to draw several members of the family of solutions from part (b), and compare them with your curves from part (a).

**27.** $y' = 1/y$

**28.** $y' = x^2/y$

---

## Orthogonal trajectories (Exercises 29–32)

**29–32.** `[GRAPH]` Find the orthogonal trajectories of the family of curves. Use a graphing device to draw several members of each family on a common screen.

**29.** $x^2 + 2y^2 = k^2$

**30.** $y^2 = kx^3$

**31.** `[HINT]` $y = \dfrac{k}{x}$

**32.** $y = \dfrac{x}{1 + kx}$

---

## Applications (Exercises 33–48)

**33.** Solve the initial-value problem of Exercise 27 in Section 9.2 (the RC circuit $R\,dQ/dt + Q/C = E(t)$ with $R = 5\ \Omega$, $C = 0.05$ F, $E = 60$ V, $Q(0) = 0$) to find the charge at time $t$. Find the limiting value of the charge.

**34.** Exercise 28 in Section 9.2 modelled the temperature of a 95°C cup of coffee in a 20°C room (Newton's Law of Cooling, with the coffee cooling at 1°C per minute when it is at 70°C). Solve that differential equation to find the coffee's temperature at time $t$.

**35.** `[HINT]` Exercise 13 in Section 9.1 modelled learning by
$$\frac{dP}{dt} = k(M - P)$$
where $P(t)$ is the performance level after training time $t$, $M$ is the maximum level of performance and $k > 0$ is a constant. Solve for $P(t)$. What is its limit?

**36.** `[CAS]` In an elementary reaction $\mathrm{A} + \mathrm{B} \to \mathrm{C}$, the law of mass action says the rate of reaction is proportional to the product of the concentrations: $\dfrac{d[\mathrm{C}]}{dt} = k[\mathrm{A}][\mathrm{B}]$ (see Example 4 in Section 3.7). With initial concentrations $[\mathrm{A}] = a$ and $[\mathrm{B}] = b$ moles/L, and $x = [\mathrm{C}]$, this becomes
$$\frac{dx}{dt} = k(a - x)(b - x)$$
(a) Assuming $a \neq b$, find $x$ as a function of $t$, using the fact that the initial concentration of C is 0.
(b) Find $x(t)$ assuming $a = b$. How does it simplify if $[\mathrm{C}] = \tfrac12 a$ after 20 seconds?

**37.** By contrast, the reaction $\mathrm{H_2} + \mathrm{Br_2} \to 2\mathrm{HBr}$ obeys the rate law $\dfrac{d[\mathrm{HBr}]}{dt} = k[\mathrm{H_2}][\mathrm{Br_2}]^{1/2}$, so with $x = [\mathrm{HBr}]$ and initial concentrations $a$ (hydrogen) and $b$ (bromine),
$$\frac{dx}{dt} = k(a - x)(b - x)^{1/2}$$
(a) Find $x$ as a function of $t$ when $a = b$, using $x(0) = 0$.
(b) If $a > b$, find $t$ as a function of $x$. [Hint: in the integration, substitute $u = \sqrt{b - x}$.]

**38.** A sphere of radius 1 m at 15°C sits inside a concentric sphere of radius 2 m at 25°C. The temperature $T(r)$ at distance $r$ from the common centre satisfies
$$\frac{d^2T}{dr^2} + \frac{2}{r}\frac{dT}{dr} = 0$$
Letting $S = dT/dr$ turns this into a first-order equation for $S$. Solve it to find $T(r)$ between the spheres.

**39.** `[HINT]` Glucose is infused into the bloodstream at a constant rate $r$ and is removed at a rate proportional to its concentration, so the concentration $C = C(t)$ satisfies
$$\frac{dC}{dt} = r - kC$$
with $k$ a positive constant.
(a) If $C(0) = C_0$, find the concentration at any time $t$.
(b) Assuming $C_0 < r/k$, find $\lim_{t \to \infty} C(t)$ and interpret it.

**40.** A small country has \$10 billion of paper currency in circulation, and \$50 million of it reaches the banks each day. The government replaces every old bill that comes into a bank with a new one. Let $x = x(t)$ be the amount of new currency in circulation at time $t$, with $x(0) = 0$.
(a) Write an initial-value problem modelling the flow of new currency into circulation.
(b) Solve it.
(c) How long until new bills make up 90% of the currency in circulation?

**41.** A tank holds 1000 L of brine with 15 kg of dissolved salt. Pure water enters at 10 L/min; the solution is kept well mixed and drains at the same rate. How much salt is in the tank (a) after $t$ minutes and (b) after 20 minutes?

**42.** A 180 m³ room initially contains 0.15% carbon dioxide. Air with 0.05% carbon dioxide flows in at 2 m³/min and the mixed air flows out at the same rate. Find the percentage of carbon dioxide as a function of time. What happens in the long run?

**43.** A vat of 500 gallons of beer is 4% alcohol by volume. Beer that is 6% alcohol is pumped in at 5 gal/min and the mixture is pumped out at the same rate. What is the alcohol percentage after an hour?

**44.** A tank starts with 1000 L of pure water. Brine with 0.05 kg of salt per litre enters at 5 L/min, and brine with 0.04 kg/L enters at 10 L/min; the well-mixed solution drains at 15 L/min. How much salt is in the tank (a) after $t$ minutes and (b) after one hour?

**45.** `[HINT]` A falling raindrop grows, so its mass is a function $m(t)$; suppose the mass grows at rate $km(t)$ for a positive constant $k$. Newton's Law of Motion gives $(mv)' = gm$, where $v$ is the (downward) velocity and $g$ the acceleration due to gravity. The *terminal velocity* is $\lim_{t \to \infty} v(t)$. Express it in terms of $g$ and $k$.

**46.** An object of mass $m$ moves horizontally through a medium that resists the motion with a force depending on velocity:
$$m\frac{d^2s}{dt^2} = m\frac{dv}{dt} = f(v)$$
where $v = v(t)$ and $s = s(t)$ are the velocity and position at time $t$ (think of a boat in water).
(a) Suppose $f(v) = -kv$ with $k > 0$ (suitable for small $v$), and $v(0) = v_0$, $s(0) = s_0$. Find $v$ and $s$ at any time $t$. What total distance does the object travel from $t = 0$?
(b) For larger $v$ a better model is $f(v) = -kv^2$, $k > 0$ (first proposed by Newton). With initial values $v_0$ and $s_0$, find $v$ and $s$ at any time $t$. What total distance does it travel in this case?

**47.** Let $A(t)$ be the area of a tissue culture at time $t$ and $M$ its final area. Most cell divisions happen on the periphery, where the number of cells is proportional to $\sqrt{A(t)}$, so assume the growth rate of the area is jointly proportional to $\sqrt{A(t)}$ and $M - A(t)$.
(a) Write the differential equation and use it to show that the tissue grows fastest when $A(t) = \tfrac13 M$.
(b) `[CAS]` Solve the differential equation for $A(t)$, using a CAS for the integration.

**48.** By Newton's Law of Universal Gravitation, an object of mass $m$ projected straight up from the earth's surface feels the force
$$F = -\frac{mgR^2}{(x + R)^2}$$
where $x = x(t)$ is its height above the surface, $R$ the earth's radius and $g$ the acceleration due to gravity. With $F = m\,dv/dt$,
$$m\frac{dv}{dt} = -\frac{mgR^2}{(x + R)^2}$$
(a) A rocket is fired straight up with initial velocity $v_0$ and reaches maximum height $h$. Show that
$$v_0 = \sqrt{\frac{2gRh}{R + h}}$$
[Hint: by the Chain Rule, $m\,(dv/dt) = mv\,(dv/dx)$.]
(b) Compute $v_e = \lim_{h \to \infty} v_0$, the *escape velocity* of the earth.
(c) With $R = 3960$ mi and $g = 32$ ft/s², compute $v_e$ in ft/s and in mi/s.

---

## Applied Project — How Fast Does a Tank Drain?

*Summary of the project (pp. 588–589).* Torricelli's Law says that when water drains through a hole of area $a$ in the bottom of a tank,

$$\frac{dV}{dt} = -a\sqrt{2gh} \qquad (1)$$

where $V(t)$ is the volume of water, $h(t)$ its height above the hole and $g$ the acceleration due to gravity: the outflow rate is proportional to the square root of the depth.

1. A cylindrical tank 6 ft high with radius 2 ft drains through a circular hole of radius 1 in; with $g = 32$ ft/s², show $dh/dt = -\tfrac{1}{72}\sqrt{h}$, solve for $h(t)$ with the tank full at $t = 0$, and find how long it takes to empty.
2. Because of rotation and viscosity, the empirical model $dh/dt = k\sqrt{h}$ (2) is often used instead, with $k$ fitted to data. (a) In a bottle whose water level above a side hole falls from 10 cm to 3 cm in 68 s, find $h(t)$ and evaluate it at $t = 10, 20, \dots, 60$. (b) A hands-on version with a two-litre bottle and a 4-mm hole compares measured heights with the model. *(Best done as a group demonstration: a timekeeper, a bottle keeper reading heights every 10 s, and a recorder.)*
3. A rooftop cylindrical sprinkler tank of radius 10 ft has a 2.5-in outlet and must keep water pressure at least 2160 lb/ft² for 10 minutes (the time an emergency pump may need to start). Using pressure $P = 62.5d$ at depth $d$ ft (Section 8.3), what tank height must the engineer specify?
4. For a tank with cross-sectional area $A(h)$ at height $h$, $V = \int_0^h A(u)\,du$, so $dV/dt = A(h)\,dh/dt$ and Torricelli's Law becomes $A(h)\,dh/dt = -a\sqrt{2gh}$. (a) For a spherical tank of radius 2 m, initially half full, with a hole of radius 1 cm and $g = 10$ m/s², show $(4h - h^2)\,dh/dt = -0.0001\sqrt{20h}$. (b) How long does it take to drain?

**Strategy note.** Every part is a separable equation in $h$: write $dV/dt$ in terms of $dh/dt$ using the tank's geometry, separate $h^{-1/2}$ (times $A(h)$) from $dt$, and use the full/empty heights as limits of integration. Watch the units (inches versus feet, centimetres versus metres).

---

## Applied Project — Which Is Faster, Going Up or Coming Down?

*Summary of the project (p. 590).* Guess first: does a ball thrown upward take longer to rise or to fall back? A ball of mass $m$ is thrown up with speed $v_0 > 0$; air resistance has magnitude $p|v|$ opposing the motion, so in both directions the total force is $-pv - mg$ and

$$mv' = -pv - mg$$

where $p > 0$ is the resistance constant and $g$ the acceleration due to gravity.

1. Solve to show $v(t) = \left(v_0 + \dfrac{mg}{p}\right)e^{-pt/m} - \dfrac{mg}{p}$.
2. Show the height is $y(t) = \left(v_0 + \dfrac{mg}{p}\right)\dfrac{m}{p}\left(1 - e^{-pt/m}\right) - \dfrac{mgt}{p}$.
3. Show the time $t_1$ to reach maximum height is $t_1 = \dfrac{m}{p}\ln\left(\dfrac{mg + pv_0}{mg}\right)$, and evaluate it for $m = 1$ kg, $v_0 = 20$ m/s and resistance $\tfrac{1}{10}$ of the speed.
4. `[GRAPH]` Estimate the landing time $t_2$ for that ball from a graph of $y(t)$. Which is faster, going up or coming down?
5. Since $y(t) = 0$ cannot be solved explicitly, decide the question indirectly via the sign of $y(2t_1)$: show $y(2t_1) = \dfrac{m^2 g}{p^2}\left(x - \dfrac1x - 2\ln x\right)$ where $x = e^{pt_1/m}$, show $x > 1$ and that $f(x) = x - 1/x - 2\ln x$ is increasing for $x > 1$, and conclude.

*Margin note in the book:* other resistance laws are used too (quadratic, $\mp pv^2$, at higher speeds, as in Exercise 46; $|v|^{1.3}$ for golf balls), but the answer to the question is the same for any resistance $-f(v)$ with $f(v) > 0$ for $v > 0$ and $f(v) < 0$ for $v < 0$ (F. Brauer, *Amer. Math. Monthly* 108 (2001), pp. 437–440).

**Strategy note.** The velocity equation is separable (or linear); integrate $v$ for the height. For part 5, $f(1) = 0$ and $f'(x) = (1 - 1/x)^2 \ge 0$, so the sign of $y(2t_1)$ tells you whether the ball is still in the air at time $2t_1$.

---

## Study guide

- **Core technique, must-do:** 1, 3, 4, 9 (factor by grouping first), 10, 11, 15, 16, 17. They drill separation, the $\pm e^C \to A$ tidy-up and applying the initial condition at the end.
- **Lost equilibrium solutions:** 3, 4, 20, 23. Each has constant solutions that division throws away; 23(c) is a lesson in where solutions can and cannot exist.
- **Substitutions that create separability:** 21 and 22 preview a technique used for homogeneous equations.
- **Orthogonal trajectories:** 29 and 31 are the standard ones; follow Example 5's three steps exactly.
- **Modelling:** do 35 and 39 (the $y' = a - by$ relaxation pattern), 41 and 44 (mixing; in 44 the inflow is a sum of two streams), 40 (a disguised mixing problem) and 48 (escape velocity, via the Chain Rule trick $dv/dt = v\,dv/dx$).
- **Harder:** 36, 37 (partial fractions and substitution) and 46 (two resistance models) are worth doing if you have time; they connect to Section 7.4.

---

*End of Unit 2 of Section 9.3. Section 9.4 (Models for Population Growth) follows.*
