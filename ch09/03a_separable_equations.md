# Section 9.3 — Separable Equations

*Covers pp. 580–585 of the book (PDF pp. 608–613). Direction fields and Euler's method gave you pictures and numbers; this unit gives you formulas, for the one large class of first-order equations that can be solved by two ordinary integrations. Examples 1–6, Figures 1–10, Equations 1–5, orthogonal trajectories and mixing problems.*

---

Section 9.2 attacked first-order equations geometrically (direction fields) and numerically (Euler's method). Both work for essentially any equation, but neither hands you a formula. The third point of view is **symbolic**: find an explicit expression for the solution. For most equations that is impossible, so the art is to recognise the special shapes for which it *is* possible. The first and most important of those shapes is the separable equation.

---

## Separable Equations

A **separable equation** is a first-order differential equation whose right-hand side factors as (a function of $x$ alone) times (a function of $y$ alone):

$$\frac{dy}{dx} = g(x)\,f(y)$$

Here $x$ is the independent variable, $y = y(x)$ is the unknown function, $g$ is any function of $x$ only and $f$ is any function of $y$ only. The name says what you can do: the $x$-part and the $y$-part can be pulled apart onto opposite sides of the equation.

Where $f(y) \neq 0$, divide through and set $h(y) = 1/f(y)$:

> **Equation (1).**
> $$\frac{dy}{dx} = \frac{g(x)}{h(y)}$$
> where $h(y) = 1/f(y)$ is a function of $y$ only and $g(x)$ is a function of $x$ only.

Now multiply out the denominators as if $dy/dx$ were a genuine fraction, getting the **differential form**

$$h(y)\,dy = g(x)\,dx$$

with every $y$ on the left and every $x$ on the right. Integrate each side with respect to its own variable:

> **Equation (2).**
> $$\int h(y)\,dy = \int g(x)\,dx$$
> The left side is an antiderivative of $h$ in the variable $y$; the right side is an antiderivative of $g$ in the variable $x$; one arbitrary constant $C$ absorbs both constants of integration.

Equation 2 is usually an *implicit* description of $y$ as a function of $x$: a relation $H(y) = G(x) + C$, where $H$ and $G$ are antiderivatives of $h$ and $g$. Sometimes you can then solve for $y$ explicitly; sometimes you cannot, and the implicit relation is the answer.

> **Note (history).** The technique was used by James Bernoulli in 1690 (a pendulum problem) and by Leibniz in a 1691 letter to Huygens; John Bernoulli published the general method in 1694.

### Why the "fraction trick" is legitimate

Treating $dy/dx$ as a fraction looks like sleight of hand, so check it with the Chain Rule. Suppose $y(x)$ satisfies Equation 2. Differentiate both sides with respect to $x$:

$$\frac{d}{dx}\left(\int h(y)\,dy\right) = \frac{d}{dx}\left(\int g(x)\,dx\right)$$

On the right, the derivative of an antiderivative of $g$ is $g(x)$. On the left, the integral is a function of $y$, and $y$ depends on $x$, so the Chain Rule gives (derivative with respect to $y$) times $dy/dx$:

$$\frac{d}{dy}\left(\int h(y)\,dy\right)\frac{dy}{dx} = g(x) \qquad\Longrightarrow\qquad h(y)\,\frac{dy}{dx} = g(x)$$

That is exactly Equation 1. So the notation is not magic: separation of variables is the Chain Rule run backwards, the same mechanism as substitution in integrals (Section 5.5).

**A trap to remember.** Dividing by $f(y)$ assumes $f(y) \neq 0$. Every root $y = c$ of $f$ gives a **constant (equilibrium) solution** $y \equiv c$ that the division silently throws away. Always check those separately (Examples 3 and 4 show how).

### Example 1 — Explicit solution and an initial condition

(a) Solve $\dfrac{dy}{dx} = \dfrac{x^2}{y^2}$. (b) Find the solution with $y(0) = 2$.

*Solution.* (a) The right side is $x^2 \cdot (1/y^2)$, which is separable. In differential form,

$$y^2\,dy = x^2\,dx$$

Integrate each side:

$$\int y^2\,dy = \int x^2\,dx \qquad\Longrightarrow\qquad \tfrac13 y^3 = \tfrac13 x^3 + C$$

where $C$ is an arbitrary constant. (You could put a constant $C_1$ on the left and $C_2$ on the right, but only their difference $C = C_2 - C_1$ matters, so one constant is enough.) Multiply by 3 and take the cube root:

$$y = \sqrt[3]{x^3 + 3C}$$

Since $C$ is arbitrary, so is $K = 3C$, and the general solution reads more cleanly as

$$y = \sqrt[3]{x^3 + K}$$

with $K$ any real constant.

(b) Put $x = 0$: $y(0) = \sqrt[3]{K}$. The condition $y(0) = 2$ forces $\sqrt[3]{K} = 2$, so $K = 8$, and the solution of the initial-value problem is

$$y = \sqrt[3]{x^3 + 8}$$

Renaming constants ($3C \to K$) is routine and harmless as long as the new constant still ranges over all the values the old one did.

> **Figure 1 — Solutions of $dy/dx = x^2/y^2$.** Axes $-3 \le x \le 3$, $-3 \le y \le 3$. Several members $y = \sqrt[3]{x^3 + K}$ of the family; the one through $(0, 2)$, $K = 8$, is drawn in red. Each curve has a vertical tangent where it crosses the $x$-axis (there $y = 0$ and the slope $x^2/y^2$ blows up).

```plot
{ "title": "Figure 1 — y = ∛(x³ + K)", "width": 460, "height": 340, "xRange": [-3, 3], "yRange": [-3, 3],
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "cbrt(x^3 - 8)", "color": "#5b8fd1"},
    {"fn": "cbrt(x^3 - 1)", "color": "#5b8fd1"},
    {"fn": "cbrt(x^3)", "color": "#5b8fd1"},
    {"fn": "cbrt(x^3 + 1)", "color": "#5b8fd1"},
    {"fn": "cbrt(x^3 + 8)", "color": "#b04a2f", "width": 2.5, "label": "K = 8"}
  ],
  "points": [{"x": 0, "y": 2, "label": "(0, 2)"}] }
```

### Example 2 — A solution that stays implicit

Solve $\dfrac{dy}{dx} = \dfrac{6x^2}{2y + \cos y}$.

*Solution.* Separate and integrate:

$$(2y + \cos y)\,dy = 6x^2\,dx$$

$$\int (2y + \cos y)\,dy = \int 6x^2\,dx$$

> **Equation (3).**
> $$y^2 + \sin y = 2x^3 + C$$
> where $C$ is an arbitrary constant.

Equation 3 is the general solution, given implicitly. There is no way to isolate $y$ here: $y^2 + \sin y = $ (something) has no closed-form inverse. That is normal, and the implicit relation is a perfectly good answer. Note that you *can* solve for $x$: $x = \sqrt[3]{(y^2 + \sin y - C)/2}$, which is how the curves below are drawn.

> **Figure 2 — Solutions of Example 2.** Axes roughly $-2 \le x \le 2$, $-4 \le y \le 4$. Seven members of the family $y^2 + \sin y = 2x^3 + C$; from left to right the constants are $C = 3, 2, 1, 0, -1, -2, -3$. Each is a sideways, C-shaped curve opening to the right. (Some CAS can plot implicit equations directly.)

```plot
{ "title": "Figure 2 — y² + sin y = 2x³ + C, C = 3, 2, …, −3", "width": 460, "height": 360,
  "xRange": [-2, 2], "yRange": [-4, 4], "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "cbrt((t*t + sin(t) - 3)/2)", "y": "t"}, "t": [-4, 4], "color": "#5b8fd1"},
    {"param": {"x": "cbrt((t*t + sin(t) - 2)/2)", "y": "t"}, "t": [-4, 4], "color": "#5b8fd1"},
    {"param": {"x": "cbrt((t*t + sin(t) - 1)/2)", "y": "t"}, "t": [-4, 4], "color": "#5b8fd1"},
    {"param": {"x": "cbrt((t*t + sin(t))/2)", "y": "t"}, "t": [-4, 4], "color": "#b04a2f", "label": "C = 0"},
    {"param": {"x": "cbrt((t*t + sin(t) + 1)/2)", "y": "t"}, "t": [-4, 4], "color": "#5b8fd1"},
    {"param": {"x": "cbrt((t*t + sin(t) + 2)/2)", "y": "t"}, "t": [-4, 4], "color": "#5b8fd1"},
    {"param": {"x": "cbrt((t*t + sin(t) + 3)/2)", "y": "t"}, "t": [-4, 4], "color": "#5b8fd1"}
  ] }
```

### Example 3 — Recovering the lost solution $y = 0$

Solve $y' = x^2 y$.

*Solution.* In Leibniz notation, $\dfrac{dy}{dx} = x^2 y$. Assuming $y \neq 0$, separate and integrate:

$$\int \frac{dy}{y} = \int x^2\,dx \qquad\Longrightarrow\qquad \ln|y| = \frac{x^3}{3} + C$$

Exponentiate both sides:

$$|y| = e^{\ln|y|} = e^{(x^3/3) + C} = e^C e^{x^3/3}$$

so $y = \pm e^C e^{x^3/3}$. Now look at what the division excluded: $y \equiv 0$ is obviously a solution too ($0' = x^2 \cdot 0$). All of these fit in one formula,

$$y = A e^{x^3/3}$$

where $A$ is an arbitrary constant: $A = e^C > 0$, $A = -e^C < 0$, or $A = 0$.

> **Note.** You might worry that some solution is zero at a few points and nonzero elsewhere, slipping between the cases. It cannot: a uniqueness theorem for differential equations says that if a solution satisfies $y(x) = 0$ at even one $x$, it is identically zero. Solution curves of a well-behaved equation never cross, so none can touch the equilibrium $y = 0$ without being it.

The move "$\pm e^C$ together with $0$ becomes one constant $A$" is the standard way to tidy up any equation of the form $y' = g(x)\,y$; you will use it constantly, starting with the law of natural growth in Section 9.4.

> **Figure 3 — Direction field for $dy/dx = x^2 y$.** Axes $-2 \le x \le 2$, $-6 \le y \le 6$. Segments are horizontal along both axes ($x = 0$ or $y = 0$ makes the slope zero) and become steep for large $|x|$ and $|y|$, pointing up-and-out above the $x$-axis and down-and-out below it.

```plot
{ "title": "Figure 3 — direction field of y′ = x²y", "width": 420, "height": 380,
  "xRange": [-2, 2], "yRange": [-6, 6], "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "x*x*y", "grid": [17, 17], "mode": "slope"} }
```

> **Figure 4 — Solutions $y = Ae^{x^3/3}$.** Same window as Figure 3. Curves with $y$-intercepts $A = 5, 2, 1, -1, -2$: each flattens near $x = 0$, decays slowly toward $0$ as $x \to -\infty$ and explodes as $x$ grows. If you sketch solutions by following the field in Figure 3 from these intercepts, you get these curves.

```plot
{ "title": "Figure 4 — y = A e^{x³/3}", "width": 420, "height": 380,
  "xRange": [-2, 2], "yRange": [-6, 6], "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "5*exp(x^3/3)", "label": "A = 5"},
    {"fn": "2*exp(x^3/3)", "label": "A = 2"},
    {"fn": "exp(x^3/3)", "label": "A = 1"},
    {"fn": "-exp(x^3/3)", "label": "A = −1"},
    {"fn": "-2*exp(x^3/3)", "label": "A = −2"}
  ],
  "field": {"dx": "1", "dy": "x*x*y", "grid": [13, 13], "mode": "slope", "color": "#c8ced8"} }
```

### Example 4 — The RL circuit, solved exactly

In Section 9.2 the current $I(t)$ in the circuit of Figure 5 was modelled by

$$L\frac{dI}{dt} + RI = E(t)$$

where $L$ is the inductance (henries), $R$ the resistance (ohms), $E(t)$ the applied voltage (volts) and $t$ time (seconds). Take $R = 12\ \Omega$, $L = 4$ H, a constant 60-V battery, and the switch closed at $t = 0$. Find $I(t)$ and its limiting value.

> **Figure 5 — An RL circuit.** A battery (voltage $E$), a resistor ($R$), an inductor ($L$) and a switch in a single loop. (A circuit diagram, not a graph.)

*Solution.* With $L = 4$, $R = 12$, $E(t) = 60$:

$$4\frac{dI}{dt} + 12I = 60 \qquad\text{or}\qquad \frac{dI}{dt} = 15 - 3I$$

Before the switch is closed no current flows, so $I(0) = 0$. The right side depends on $I$ only, so the equation is separable (every **autonomous** equation $y' = f(y)$ is). Assuming $15 - 3I \neq 0$:

$$\int \frac{dI}{15 - 3I} = \int dt \qquad\Longrightarrow\qquad -\tfrac13 \ln|15 - 3I| = t + C$$

(The $-\tfrac13$ comes from the inner derivative $-3$, as in a $u$-substitution with $u = 15 - 3I$.) Solve for $I$:

$$|15 - 3I| = e^{-3(t + C)} \qquad\Longrightarrow\qquad 15 - 3I = \pm e^{-3C} e^{-3t} = A e^{-3t}$$

$$I = 5 - \tfrac13 A e^{-3t}$$

The condition $I(0) = 0$ gives $5 - \tfrac13 A = 0$, so $A = 15$ and

$$I(t) = 5 - 5e^{-3t}$$

The limiting current, in amperes, is

$$\lim_{t \to \infty} I(t) = \lim_{t \to \infty} (5 - 5e^{-3t}) = 5 - 5\lim_{t \to \infty} e^{-3t} = 5 - 0 = 5$$

The excluded value $15 - 3I = 0$, i.e. $I \equiv 5$, is the equilibrium solution, and it is exactly the limit. That is the general pattern for $y' = a - by$ with $b > 0$: every solution relaxes exponentially to the equilibrium $a/b$, at rate $b$. The same equation reappears as Newton's Law of Cooling, drug clearance (Exercise 39), and the mixing problems below.

> **Figure 6 — The current in Example 4.** Axes $0 \le t \le 2.5$, $0 \le I \le 6$. The curve $I = 5 - 5e^{-3t}$ rises from $0$ and levels off under the dashed asymptote $I = 5$. Comparing with Figure 11 of Section 9.2 shows that the solution curve sketched there from the direction field was quite accurate.

```plot
{ "title": "Figure 6 — I(t) = 5 − 5e^{−3t}", "width": 460, "height": 300, "xRange": [0, 2.5], "yRange": [0, 6],
  "xLabel": "t", "yLabel": "I",
  "curves": [{"fn": "5 - 5*exp(-3*x)", "color": "#b04a2f", "width": 2}],
  "lines": [{"type": "horizontal", "y": 5, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 2.1, "y": 5.35, "text": "y = 5"}] }
```

---

## Orthogonal Trajectories

An **orthogonal trajectory** of a family of curves is a curve that crosses every member of the family at right angles (Figure 7). The standard example: each line $y = mx$ through the origin meets every circle $x^2 + y^2 = r^2$ centred at the origin perpendicularly, because a radius is perpendicular to the tangent of a circle (Figure 8). The two families are **orthogonal trajectories of each other**.

> **Figure 7 — An orthogonal trajectory.** A family of curves (blue) and one curve (red) that cuts each of them at a right angle. (Drawn here with the family $y = ce^x$ and its orthogonal trajectory $y = \sqrt{4 - 2x}$; check: the family has slope $y$, the red curve has slope $-1/y$.)

```plot
{ "title": "Figure 7 — an orthogonal trajectory (red)", "width": 440, "height": 320,
  "xRange": [-3, 2], "yRange": [0, 4], "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "0.25*exp(x)", "color": "#5b8fd1"}, {"fn": "0.5*exp(x)", "color": "#5b8fd1"},
    {"fn": "exp(x)", "color": "#5b8fd1"}, {"fn": "2*exp(x)", "color": "#5b8fd1"},
    {"fn": "4*exp(x)", "color": "#5b8fd1"}, {"fn": "8*exp(x)", "color": "#5b8fd1"},
    {"fn": "sqrt(4 - 2*x)", "domain": [-3, 2], "color": "#b04a2f", "width": 2.5, "label": "orthogonal trajectory"}
  ] }
```

> **Figure 8 — Lines and circles.** Concentric circles $x^2 + y^2 = r^2$ ($r = 1, 2, 3$) and lines $y = mx$ through the origin; every line meets every circle at right angles.

```plot
{ "title": "Figure 8 — y = mx and x² + y² = r²", "width": 400, "height": 400,
  "xRange": [-3.5, 3.5], "yRange": [-3.5, 3.5], "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#5b8fd1"},
    {"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 6.2832], "color": "#5b8fd1"},
    {"param": {"x": "3*cos(t)", "y": "3*sin(t)"}, "t": [0, 6.2832], "color": "#5b8fd1"},
    {"fn": "0", "color": "#b04a2f"}, {"fn": "0.5*x", "color": "#b04a2f"}, {"fn": "x", "color": "#b04a2f"},
    {"fn": "3*x", "color": "#b04a2f"}, {"fn": "-0.5*x", "color": "#b04a2f"}, {"fn": "-x", "color": "#b04a2f"},
    {"fn": "-3*x", "color": "#b04a2f"}
  ],
  "lines": [{"type": "vertical", "x": 0, "color": "#b04a2f"}] }
```

The recipe for finding orthogonal trajectories has three steps:

1. Differentiate the family's equation to get a slope formula.
2. Eliminate the parameter (the constant that labels the curves), so you have **one** differential equation $y' = F(x, y)$ that every member satisfies.
3. Replace the slope by its negative reciprocal, $y' = -1/F(x, y)$, and solve that equation. (Perpendicular lines have slopes $m$ and $-1/m$.)

### Example 5 — Orthogonal trajectories of a family of parabolas

Find the orthogonal trajectories of the family $x = ky^2$, where $k$ is an arbitrary constant.

*Solution.* These are parabolas with the $x$-axis as axis of symmetry. Step 1: differentiate $x = ky^2$ implicitly with respect to $x$:

$$1 = 2ky\frac{dy}{dx} \qquad\text{or}\qquad \frac{dy}{dx} = \frac{1}{2ky}$$

Step 2: this still contains $k$, which differs from curve to curve; we need an equation that holds for all of them at once. From $x = ky^2$, $k = x/y^2$, so

$$\frac{dy}{dx} = \frac{1}{2ky} = \frac{1}{2\dfrac{x}{y^2}\,y} \qquad\text{or}\qquad \frac{dy}{dx} = \frac{y}{2x}$$

So at any point $(x, y)$ of any of the parabolas the tangent slope is $y' = y/(2x)$. Step 3: the orthogonal trajectories must have the negative reciprocal slope,

$$\frac{dy}{dx} = -\frac{2x}{y}$$

which is separable:

$$\int y\,dy = -\int 2x\,dx \qquad\Longrightarrow\qquad \frac{y^2}{2} = -x^2 + C$$

> **Equation (4).**
> $$x^2 + \frac{y^2}{2} = C$$
> where $C$ is an arbitrary positive constant.

The orthogonal trajectories are this family of ellipses, centred at the origin, twice as tall (by a factor $\sqrt2$) as they are wide.

> **Figure 9 — Parabolas $x = ky^2$ and their orthogonal ellipses.** Axes roughly $-2 \le x \le 2$, $-2 \le y \le 2$. Parabolas opening right ($k > 0$) and left ($k < 0$), and ellipses $x^2 + y^2/2 = C$ cutting all of them at right angles.

```plot
{ "title": "Figure 9 — x = ky² and x² + y²/2 = C", "width": 420, "height": 420,
  "xRange": [-2, 2], "yRange": [-2, 2], "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "2*t*t", "y": "t"}, "t": [-2, 2], "color": "#5b8fd1"},
    {"param": {"x": "0.5*t*t", "y": "t"}, "t": [-2, 2], "color": "#5b8fd1"},
    {"param": {"x": "0.2*t*t", "y": "t"}, "t": [-2, 2], "color": "#5b8fd1"},
    {"param": {"x": "-2*t*t", "y": "t"}, "t": [-2, 2], "color": "#5b8fd1"},
    {"param": {"x": "-0.5*t*t", "y": "t"}, "t": [-2, 2], "color": "#5b8fd1"},
    {"param": {"x": "-0.2*t*t", "y": "t"}, "t": [-2, 2], "color": "#5b8fd1"},
    {"param": {"x": "0.5*cos(t)", "y": "0.7071*sin(t)"}, "t": [0, 6.2832], "color": "#b04a2f"},
    {"param": {"x": "cos(t)", "y": "1.4142*sin(t)"}, "t": [0, 6.2832], "color": "#b04a2f"},
    {"param": {"x": "1.3*cos(t)", "y": "1.8385*sin(t)"}, "t": [0, 6.2832], "color": "#b04a2f"}
  ] }
```

Physics is full of orthogonal families: in an electrostatic field the lines of force cross the equipotential curves at right angles, and in aerodynamics the streamlines are orthogonal trajectories of the velocity-equipotential curves. The same "gradient is perpendicular to level curves" idea returns in Section 14.6.

---

## Mixing Problems

The typical set-up: a tank holds a well-stirred solution of some substance (say salt). Solution of a known concentration flows in at a fixed rate, and the mixture flows out at a fixed rate (possibly different). If $y(t)$ is the amount of substance in the tank at time $t$, then $y'(t)$ is the rate at which substance comes in minus the rate at which it goes out. This bookkeeping usually produces a first-order separable equation, and it models far more than tanks: chemical reactions, pollutants discharged into a lake, a drug infused into the bloodstream, even money flowing through an account.

The key modelling fact is that the outflow carries the *current* concentration: if the tank holds volume $V$ with $y$ units dissolved, every litre leaving carries $y/V$ units.

### Example 6 — Salt in a tank

A tank holds 20 kg of salt dissolved in 5000 L of water. Brine with 0.03 kg of salt per litre enters at 25 L/min; the tank is kept well mixed and drains at the same 25 L/min. How much salt is left after half an hour?

*Solution.* Let $y(t)$ be the amount of salt (kg) after $t$ minutes. We know $y(0) = 20$ and want $y(30)$. Balance the flows:

> **Equation (5).**
> $$\frac{dy}{dt} = (\text{rate in}) - (\text{rate out})$$
> where "rate in" is the rate at which salt enters and "rate out" the rate at which salt leaves, both in kg/min.

Salt enters at

$$\text{rate in} = \left(0.03\ \frac{\text{kg}}{\text{L}}\right)\left(25\ \frac{\text{L}}{\text{min}}\right) = 0.75\ \frac{\text{kg}}{\text{min}}$$

The volume stays at 5000 L (inflow equals outflow), so the concentration at time $t$ is $y(t)/5000$ kg/L, and

$$\text{rate out} = \left(\frac{y(t)}{5000}\ \frac{\text{kg}}{\text{L}}\right)\left(25\ \frac{\text{L}}{\text{min}}\right) = \frac{y(t)}{200}\ \frac{\text{kg}}{\text{min}}$$

Equation 5 becomes

$$\frac{dy}{dt} = 0.75 - \frac{y(t)}{200} = \frac{150 - y(t)}{200}$$

Separate and integrate:

$$\int \frac{dy}{150 - y} = \int \frac{dt}{200} \qquad\Longrightarrow\qquad -\ln|150 - y| = \frac{t}{200} + C$$

At $t = 0$, $y = 20$: $-\ln 130 = C$. Hence

$$-\ln|150 - y| = \frac{t}{200} - \ln 130 \qquad\Longrightarrow\qquad |150 - y| = 130 e^{-t/200}$$

To drop the absolute value: $y$ is continuous, $150 - y(0) = 130 > 0$, and the right side is never zero, so $150 - y(t)$ can never change sign. It stays positive, $|150 - y| = 150 - y$, and

$$y(t) = 150 - 130e^{-t/200}$$

After 30 minutes,

$$y(30) = 150 - 130e^{-30/200} \approx 38.1\ \text{kg}$$

Sanity checks worth making a habit: the equilibrium is $y = 150$ kg, which is exactly $0.03$ kg/L times 5000 L, the amount the tank would hold if it were full of incoming brine; and the time constant $200$ min is volume divided by flow rate (5000/25), the average time a litre spends in the tank.

> **Figure 10 — Salt in the tank.** Axes $0 \le t \le 400$ min, $0 \le y \le 160$ kg. The curve $y = 150 - 130e^{-t/200}$ starts at 20 and rises toward the dashed line $y = 150$; as time goes on the amount of salt approaches 150 kg.

```plot
{ "title": "Figure 10 — y(t) = 150 − 130e^{−t/200}", "width": 460, "height": 300,
  "xRange": [0, 400], "yRange": [0, 160], "xStep": 100, "yStep": 50, "xLabel": "t", "yLabel": "y",
  "curves": [{"fn": "150 - 130*exp(-x/200)", "color": "#b04a2f", "width": 2}],
  "lines": [{"type": "horizontal", "y": 150, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": 20, "label": "(0, 20)"}, {"x": 30, "y": 38.1, "label": "(30, 38.1)"}] }
```

---

## Summary

- **Recognise:** $y' = g(x)f(y)$. Autonomous equations $y' = f(y)$ and pure antiderivative problems $y' = g(x)$ are special cases.
- **Solve:** $\int dy/f(y) = \int g(x)\,dx$, one constant, then solve for $y$ if you can.
- **Check the zeros of $f$:** each gives a constant solution lost in the division; often it can be folded back into the constant ($A = \pm e^C$ or $0$).
- **Apply the initial condition last**, after the general solution, and use continuity to remove absolute values.
- **Orthogonal trajectories:** differentiate, eliminate the parameter, take $-1/\text{slope}$, solve.
- **Mixing:** $y' = \text{rate in} - \text{rate out}$, with rate out $=$ (amount/volume) $\times$ outflow rate.

---

*End of Unit 1 of Section 9.3. Unit 2 covers the Section 9.3 exercises (1–48) and the two applied projects.*
