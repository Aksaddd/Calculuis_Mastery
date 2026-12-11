# Section 9.1 — Modeling with Differential Equations

*Covers pp. 566–570 of the book (PDF pp. 594–598): the Chapter 9 opener and the exposition of Section 9.1. How differential equations come out of modeling (population growth, the logistic equation, a mass on a spring), then the general vocabulary: order, solution, general solution, initial-value problem. Examples 1–2.*

---

## Chapter 9 opener — Differential Equations

The chapter opens with a full-page picture and a one-line promise: *direction fields* let you sketch solutions of a differential equation without ever finding a formula for them. Keep that promise in mind; it is the theme of the whole chapter.

> **Chapter opener — Photograph.** A full-page photograph with the caption about direction fields letting us sketch solutions without an explicit formula. It is decorative; nothing is plotted.

Stewart's opening paragraph makes a strong claim: of all the uses of calculus, differential equations may be the most important. When scientists (physical or social) build a model of something that changes, the model nearly always ends up as an equation relating an unknown function to its rates of change. And because explicit formulas for solutions are often out of reach, the chapter leans on two other tools as well: **graphical** methods (direction fields, Section 9.2) and **numerical** methods (Euler's method, Section 9.2).

A roadmap of the chapter, so you know where each idea is headed:

| Section | What it adds |
|---|---|
| 9.1 | Where differential equations come from; what "solution" and "initial-value problem" mean |
| 9.2 | Direction fields and Euler's method: qualitative and numerical solutions |
| 9.3 | Separable equations: the first exact solution technique |
| 9.4 | Exponential growth and the logistic equation solved explicitly |
| 9.5 | Linear first-order equations (integrating factors) |
| 9.6 | Predator–prey systems |

---

## Section 9.1 — Modeling with differential equations

Back in Section 1.2 (p. 24) Stewart described modeling as turning a real-world situation into mathematics, either by reasoning about the mechanism or by appealing to a physical law supported by experiment. Very often the mathematics that comes out is a **differential equation**: an equation involving an unknown function and one or more of its derivatives.

Why should that be so common? Because what we *observe* about the world is usually how things change: a population grows faster when it is bigger, a hot object cools faster when it is much hotter than the room, a stretched spring pulls back harder the further it is stretched. Laws stated in terms of rates of change are, by definition, statements about derivatives. Predicting the future from the present then means solving the equation.

## Models of population growth

**The first model.** Suppose a population grows at a rate proportional to its current size. That is a sensible assumption for bacteria or animals in an idealized world: unlimited space and food, no predators, no disease. Name the variables:

- $t$ = time (the **independent** variable);
- $P$ = the number of individuals in the population (the **dependent** variable, an unknown function of $t$).

The growth rate is $dP/dt$, so the assumption becomes

> **Equation (1) — The natural growth model.**
> $$\frac{dP}{dt} = kP$$
> where $P = P(t)$ is the population at time $t$, $dP/dt$ is its rate of growth, and $k$ is the constant of proportionality (the relative growth rate).

This is a differential equation because it involves the unknown function $P$ together with its derivative.

**Reading the equation before solving it.** If the population is never zero, then $P(t) > 0$ for every $t$. With $k > 0$, Equation 1 says $P'(t) = kP > 0$, so the population always increases. More than that: as $P$ grows, $kP$ grows, so the *rate* of growth itself increases. The bigger the population, the faster it gets bigger. That is the signature of exponential behaviour.

**Finding solutions.** Equation 1 asks for a function whose derivative is a constant multiple of itself. From Chapter 3 you know exactly which functions do that: exponentials. Try $P(t) = Ce^{kt}$, where $C$ is any constant:
$$P'(t) = C\,(ke^{kt}) = k\,(Ce^{kt}) = kP(t).$$
So every function $P(t) = Ce^{kt}$ solves Equation 1. Section 9.4 shows that there are no other solutions, which is worth noticing: guessing a family of solutions is not the same as proving you have found them all.

Letting $C$ range over all real numbers gives a whole **family of solutions**, drawn in Figure 1.

> **Figure 1 — The family of solutions of $dP/dt = kP$.** Axes $t$ (horizontal) and $P$ (vertical). Several curves $P = Ce^{kt}$ with $k > 0$: for $C > 0$ they lie above the $t$-axis and rise steeply to the right; for $C < 0$ they are mirror images below the axis, falling steeply; $C = 0$ is the $t$-axis itself. Every curve flattens toward the $t$-axis as $t \to -\infty$.

```plot
{ "title": "Figure 1 — P = Ce^{kt} (k = 0.5)", "width": 460, "height": 320, "xRange": [-4, 4], "yRange": [-6, 6],
  "xLabel": "t", "yLabel": "P",
  "curves": [
    {"fn": "0.5*exp(0.5*x)", "color": "#1f6fb2"},
    {"fn": "1*exp(0.5*x)", "color": "#2a9d8f"},
    {"fn": "2*exp(0.5*x)", "color": "#b04a2f", "label": "C = 2"},
    {"fn": "-0.5*exp(0.5*x)", "color": "#1f6fb2"},
    {"fn": "-1*exp(0.5*x)", "color": "#2a9d8f"},
    {"fn": "-2*exp(0.5*x)", "color": "#b04a2f", "label": "C = −2"},
    {"fn": "0", "color": "#555"}
  ] }
```

Physically, a population is positive, so only $C > 0$ matters, and we usually care only about times after the start, $t \ge 0$. Those physically meaningful solutions are in Figure 2. Setting $t = 0$ gives $P(0) = Ce^{k\cdot 0} = C$: **the constant $C$ is the initial population**. That interpretation of the arbitrary constant is something you will see again and again: constants in a general solution are fixed by the state of the system at some known moment.

> **Figure 2 — The family of solutions $P(t) = Ce^{kt}$ with $C > 0$ and $t \ge 0$.** First quadrant only. Several increasing exponential curves starting on the $P$-axis at different heights $C$ and rising ever more steeply.

```plot
{ "title": "Figure 2 — P = Ce^{kt}, C > 0, t ≥ 0", "width": 460, "height": 300, "xRange": [0, 4], "yRange": [0, 8],
  "xLabel": "t", "yLabel": "P",
  "curves": [
    {"fn": "0.5*exp(0.5*x)", "color": "#1f6fb2"},
    {"fn": "1*exp(0.5*x)", "color": "#2a9d8f"},
    {"fn": "1.5*exp(0.5*x)", "color": "#e76f51"},
    {"fn": "2*exp(0.5*x)", "color": "#b04a2f"},
    {"fn": "3*exp(0.5*x)", "color": "#6a4c93"}
  ],
  "points": [{"x": 0, "y": 2, "label": "P(0) = C"}] }
```

**The logistic model.** Pure exponential growth cannot last: an environment has limited resources. Real populations often grow exponentially at first but then level off as they approach a **carrying capacity** $K$ (or decline toward $K$ if they ever exceed it). A model should therefore build in two features:

- $\dfrac{dP}{dt} \approx kP$ when $P$ is small (early on, growth is proportional to $P$);
- $\dfrac{dP}{dt} < 0$ when $P > K$ (an overshooting population shrinks).

The simplest expression with both features is

> **Equation (2) — The logistic differential equation.**
> $$\frac{dP}{dt} = kP\left(1 - \frac{P}{K}\right)$$
> where $P = P(t)$ is the population at time $t$, $k > 0$ is the growth rate when the population is small, and $K$ is the carrying capacity (the largest population the environment can sustain).

Check the two features. If $P$ is small compared with $K$, then $P/K \approx 0$ and $dP/dt \approx kP$. If $P > K$, then $1 - P/K < 0$, so $dP/dt < 0$. The factor $1 - P/K$ is best read as a "fraction of room left": it is near 1 when the environment is empty and drops to 0 when it is full.

Equation 2 was proposed in the 1840s by the Dutch mathematical biologist Pierre-François Verhulst as a model of world population. You will solve it explicitly in Section 9.4; for now, extract as much as possible *qualitatively*, straight from the equation.

**Equilibrium solutions.** The constant functions $P(t) = 0$ and $P(t) = K$ both satisfy Equation 2, because each makes one factor of the right side zero (and a constant has derivative zero). That makes physical sense: an empty habitat stays empty, and a population exactly at capacity stays there. Constant solutions of this kind are called **equilibrium solutions**.

**Behaviour of other solutions.**

- If $0 < P(0) < K$, the right side of Equation 2 is positive, so $P$ increases.
- If $P(0) > K$, then $1 - P/K < 0$, so $P$ decreases.
- Either way, as $P \to K$ the right side tends to 0, so $dP/dt \to 0$ and the graph levels off.

So the solution curves should look like Figure 3: they move away from the equilibrium $P = 0$ and toward the equilibrium $P = K$. In the language of Section 9.2 and of dynamical systems, $P = 0$ is *unstable* and $P = K$ is *stable*. Notice also the S-shape of the curves that start below $K/2$: they bend upward until $P = K/2$ and then bend over. That inflection point is where growth is fastest, a fact that matters in harvesting and in the adoption curves of finance and marketing.

> **Figure 3 — Solutions of the logistic equation.** Axes $t$ and $P$, first quadrant. Two horizontal lines labeled as equilibrium solutions: $P = 0$ (the $t$-axis) and $P = K$. Curves starting between 0 and $K$ rise in S-shapes toward $P = K$; curves starting above $K$ decrease toward $P = K$. All non-equilibrium curves approach $P = K$ as $t$ grows.

```plot
{ "title": "Figure 3 — Logistic solutions (k = 1, K = 1)", "width": 460, "height": 320, "xRange": [0, 8], "yRange": [0, 2.2],
  "xLabel": "t", "yLabel": "P",
  "curves": [
    {"fn": "1/(1 + 19*exp(-x))", "color": "#1f6fb2"},
    {"fn": "1/(1 + 5.667*exp(-x))", "color": "#2a9d8f"},
    {"fn": "1/(1 + 1.5*exp(-x))", "color": "#e76f51"},
    {"fn": "1/(1 - 0.375*exp(-x))", "color": "#b04a2f"},
    {"fn": "1/(1 - 0.545*exp(-x))", "color": "#6a4c93"}
  ],
  "lines": [
    {"type": "horizontal", "y": 1, "color": "#888", "dash": "5 4"},
    {"type": "horizontal", "y": 0, "color": "#888", "dash": "5 4"}
  ],
  "annotations": [
    {"x": 0.6, "y": 1.08, "text": "P = K"},
    {"x": 6.2, "y": 0.1, "text": "P = 0"},
    {"x": 5.6, "y": 0.75, "text": "equilibrium solutions"}
  ] }
```

## A model for the motion of a spring

Now a model from physics. An object of mass $m$ hangs on the end of a vertical spring (Figure 4). Let $x$ be the displacement of the object from its equilibrium position, measured downward, at time $t$. Hooke's Law (Section 6.4) says a spring stretched or compressed $x$ units from its natural length pushes back with a force proportional to $x$:
$$\text{restoring force} = -kx,$$
where $k > 0$ is the **spring constant** (stiffness) and the minus sign says the force points back toward equilibrium.

> **Figure 4 — A mass on a vertical spring.** Two sketches side by side. Left: a mass $m$ hanging at rest, with the level marked "equilibrium position" and labeled 0. Right: the same spring with the mass displaced downward by a distance $x$, the vertical $x$-axis pointing down. A physical set-up, not a graph.

Ignoring friction and air resistance, Newton's Second Law (force = mass × acceleration, and acceleration is $d^2x/dt^2$) gives

> **Equation (3) — Undamped spring.**
> $$m\frac{d^2x}{dt^2} = -kx$$
> where $m$ is the mass, $x = x(t)$ the displacement from equilibrium at time $t$, $d^2x/dt^2$ the acceleration, and $k$ the spring constant.

Because a second derivative appears, this is a **second-order** differential equation. Rewrite it as
$$\frac{d^2x}{dt^2} = -\frac{k}{m}\,x :$$
the second derivative is proportional to $x$ with the *opposite* sign. You know two functions that behave like that: $\sin$ and $\cos$ (for example $(\cos \omega t)'' = -\omega^2 \cos \omega t$, where $\omega$ is a constant). In fact every solution of Equation 3 is a combination of a sine and a cosine (Exercise 4 has you check this for a specific equation). That matches intuition: an undamped spring oscillates forever about its equilibrium, and oscillation means trigonometric functions. Second-order linear equations are developed fully in Chapter 17.

## General differential equations

Now the general vocabulary.

> **Definition — Differential equation; order.** A **differential equation** is an equation containing an unknown function and one or more of its derivatives. Its **order** is the order of the highest derivative that appears.

So Equations 1 and 2 are first-order, Equation 3 is second-order. In those three equations the independent variable was time $t$, but it need not be. In

> **Equation (4).**
> $$y' = xy$$
> the unknown is a function $y$ of the independent variable $x$, and $y' = dy/dx$.

> **Definition — Solution.** A function $f$ is a **solution** of a differential equation if the equation is satisfied when $y = f(x)$ and its derivatives are substituted into it. For example, $f$ solves Equation 4 if $f'(x) = x\,f(x)$ for all $x$ in some interval.

The phrase "in some interval" matters: a solution is a function on an interval, and a formula can be a solution on one interval but not across a point where it blows up (Example 1's family shows this).

**What "solve" means.** To *solve* a differential equation is to find **all** of its solutions. You have done this already for the simplest type, $y' = f(x)$, where the right side does not involve $y$: that is just antidifferentiation. For instance, the general solution of
$$y' = x^3 \quad\text{is}\quad y = \frac{x^4}{4} + C,$$
with $C$ an arbitrary constant. In general, though, there is no universal technique that solves every differential equation. Section 9.2 shows how to sketch solutions anyway and how to approximate them numerically; Sections 9.3–9.5 give exact methods for important special types.

### Example 1 — Verifying a family of solutions

Show that every member of the family
$$y = \frac{1 + ce^t}{1 - ce^t}$$
is a solution of the differential equation $y' = \tfrac12(y^2 - 1)$. (Here $c$ is an arbitrary constant and $y$ is a function of $t$.)

*Solution.* "Verify a solution" always means the same two-step routine: compute the left side from the proposed function, compute the right side from it, and show the two agree. Nothing needs to be solved.

**Left side.** Differentiate with the Quotient Rule (numerator $1 + ce^t$ has derivative $ce^t$; denominator $1 - ce^t$ has derivative $-ce^t$):
$$y' = \frac{(1 - ce^t)(ce^t) - (1 + ce^t)(-ce^t)}{(1 - ce^t)^2}
= \frac{ce^t - c^2e^{2t} + ce^t + c^2e^{2t}}{(1 - ce^t)^2}
= \frac{2ce^t}{(1 - ce^t)^2}.$$

**Right side.** Substitute the formula for $y$ and put everything over one denominator:
$$\tfrac12(y^2 - 1) = \frac12\left[\left(\frac{1 + ce^t}{1 - ce^t}\right)^2 - 1\right]
= \frac12\left[\frac{(1 + ce^t)^2 - (1 - ce^t)^2}{(1 - ce^t)^2}\right].$$
The numerator is a difference of squares; expanding, $(1 + 2ce^t + c^2e^{2t}) - (1 - 2ce^t + c^2e^{2t}) = 4ce^t$. Hence
$$\tfrac12(y^2 - 1) = \frac12\cdot\frac{4ce^t}{(1 - ce^t)^2} = \frac{2ce^t}{(1 - ce^t)^2}.$$

Both sides equal $\dfrac{2ce^t}{(1 - ce^t)^2}$, so for every value of $c$ the function solves the equation (on any interval where $1 - ce^t \ne 0$). $\blacksquare$

**Reading the equation against the graphs.** The equation says that when $y \approx \pm 1$, $y' = \tfrac12(y^2 - 1) \approx 0$. That is visible in Figure 5: the curves are flat near the lines $y = 1$ and $y = -1$. In fact $y = 1$ ($c = 0$) and $y = -1$ (the limit as $c \to \pm\infty$) are equilibrium solutions, and the other curves either sit between them or run off to infinity. For $c > 0$ the denominator vanishes at $t = -\ln c$, so each such formula gives *two* solution curves, one on each side of a vertical asymptote. A useful habit: always ask where a formula for a solution is actually defined.

> **Figure 5 — Seven members of the family in Example 1.** Viewing window $[-5, 5]$ by $[-5, 5]$. Curves with $c < 0$ stay between $y = -1$ and $y = 1$, decreasing from near 1 (left) to near $-1$ (right). The line $y = 1$ ($c = 0$). Curves with $c > 0$ have a vertical asymptote at $t = -\ln c$: to its left they rise from near 1 to $+\infty$; to its right they come up from $-\infty$ and flatten toward $-1$.

```plot
{ "title": "Figure 5 — y = (1 + ce^t)/(1 − ce^t), c = 0, ±0.5, ±1, ±2", "width": 460, "height": 400, "xRange": [-5, 5], "yRange": [-5, 5],
  "xLabel": "t", "yLabel": "y",
  "curves": [
    {"fn": "1", "color": "#555", "label": "c = 0"},
    {"fn": "(1 - 0.5*exp(x))/(1 + 0.5*exp(x))", "color": "#2a9d8f"},
    {"fn": "(1 - exp(x))/(1 + exp(x))", "color": "#1f6fb2"},
    {"fn": "(1 - 2*exp(x))/(1 + 2*exp(x))", "color": "#6a4c93"},
    {"fn": "(1 + 0.5*exp(x))/(1 - 0.5*exp(x))", "domain": [-5, 0.6], "color": "#e76f51"},
    {"fn": "(1 + 0.5*exp(x))/(1 - 0.5*exp(x))", "domain": [0.79, 5], "color": "#e76f51"},
    {"fn": "(1 + exp(x))/(1 - exp(x))", "domain": [-5, -0.08], "color": "#b04a2f"},
    {"fn": "(1 + exp(x))/(1 - exp(x))", "domain": [0.08, 5], "color": "#b04a2f"},
    {"fn": "(1 + 2*exp(x))/(1 - 2*exp(x))", "domain": [-5, -0.77], "color": "#d4a017"},
    {"fn": "(1 + 2*exp(x))/(1 - 2*exp(x))", "domain": [-0.6, 5], "color": "#d4a017"}
  ],
  "lines": [{"type": "horizontal", "y": -1, "color": "#aaa", "dash": "4 4"}] }
```

## Initial conditions and initial-value problems

In applications you rarely want the whole family of solutions (the **general solution**). You want the one solution that matches what you know about the system at a particular moment. A requirement of the form
$$y(t_0) = y_0,$$
where $t_0$ is a specified time and $y_0$ the known value of $y$ then, is an **initial condition**. A differential equation together with an initial condition is an **initial-value problem**, and the solution that satisfies both is the **particular solution**.

Geometrically, imposing $y(t_0) = y_0$ picks out, from the family of solution curves, the one through the point $(t_0, y_0)$. Physically, you measure the state of the system at time $t_0$ and use the solution to predict what happens next. This is the same logic as pricing models in finance or forecasting in any quantitative field: a law of motion plus a measured starting state gives a forecast.

### Example 2 — Solving an initial-value problem

Find a solution of $y' = \tfrac12(y^2 - 1)$ that satisfies the initial condition $y(0) = 2$.

*Solution.* Example 1 already supplied a family of solutions, $y = \dfrac{1 + ce^t}{1 - ce^t}$, so all that remains is to choose $c$. Put $t = 0$ and $y = 2$ into the formula:
$$2 = \frac{1 + ce^0}{1 - ce^0} = \frac{1 + c}{1 - c}.$$
Cross-multiply: $2 - 2c = 1 + c$, so $3c = 1$ and $c = \tfrac13$. The solution of the initial-value problem is
$$y = \frac{1 + \tfrac13 e^t}{1 - \tfrac13 e^t} = \frac{3 + e^t}{3 - e^t},$$
where the second form comes from multiplying numerator and denominator by 3. $\blacksquare$

Two remarks. First, the step "plug in the initial condition and solve for the constant" is the whole method once a general solution is known; the hard part is always finding the general solution. Second, this solution blows up at $t = \ln 3 \approx 1.10$, where the denominator vanishes, so as a solution of the initial-value problem it lives on the interval $(-\infty, \ln 3)$, the interval that contains $t_0 = 0$. A model whose solution reaches infinity in finite time is telling you something drastic (or that the model has stopped being valid).

> **Figure — The solution of Example 2 (not in the book).** The curve $y = (3 + e^t)/(3 - e^t)$ through $(0, 2)$, rising from near 1 on the left to a vertical asymptote at $t = \ln 3$.

```plot
{ "title": "Example 2 — y = (3 + e^t)/(3 − e^t)", "width": 460, "height": 300, "xRange": [-4, 2], "yRange": [0, 10],
  "xLabel": "t", "yLabel": "y",
  "curves": [{"fn": "(3 + exp(x))/(3 - exp(x))", "domain": [-4, 1.03], "color": "#b04a2f"}],
  "lines": [
    {"type": "vertical", "x": 1.0986, "color": "#888", "dash": "4 4"},
    {"type": "horizontal", "y": 1, "color": "#aaa", "dash": "4 4"}
  ],
  "points": [{"x": 0, "y": 2, "label": "(0, 2)"}],
  "annotations": [{"x": 1.2, "y": 8.5, "text": "t = ln 3"}] }
```

---

**Summary of the vocabulary.**

| Term | Meaning |
|---|---|
| Differential equation | Equation involving an unknown function and its derivatives |
| Order | Highest derivative that appears |
| Solution | Function that makes the equation true on an interval |
| General solution | The whole family of solutions (arbitrary constants included) |
| Equilibrium solution | A constant solution |
| Initial condition | $y(t_0) = y_0$ |
| Initial-value problem | Equation + initial condition; its solution is the particular solution |

---

*End of Unit 1 of Section 9.1. Unit 2 covers the Section 9.1 exercises (1–14).*
