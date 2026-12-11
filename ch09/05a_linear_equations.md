# Section 9.5 — Linear Equations

*Covers pp. 602–606 of the book (PDF pp. 630–634). The integrating-factor method for first-order linear equations, derived from the Product Rule, then applied to RL circuits. Examples 1–5, Figures 1–6.*

---

## What makes a first-order equation "linear"

A first-order differential equation is **linear** when, after some algebra, it can be written so that $y$ and $y'$ appear only to the first power, multiplied by functions of $x$ alone:

> **Definition (1) — First-order linear equation.**
> $$\frac{dy}{dx} + P(x)\,y = Q(x)$$
> Here $x$ is the independent variable, $y = y(x)$ is the unknown function, $P(x)$ is the coefficient multiplying $y$, and $Q(x)$ is the "forcing" or right-hand-side term. $P$ and $Q$ are assumed continuous on some interval.

This shape is called the **standard form**. Before applying any method you must reach it: the coefficient of $y'$ has to be exactly $1$. Many mistakes in this section come from computing an integrating factor from an equation that is not yet in standard form.

What "linear" rules out: products like $y\,y'$, powers like $y^2$, and nonlinear functions of $y$ like $\cos y$ or $e^{y}$. What it allows: anything at all in $x$ — $e^{x^3}$, $\ln x$, $\sin(x^2)$ — as long as it multiplies $y$ or $y'$ linearly or stands alone.

These equations show up everywhere: electric circuits (later in this unit), mixing tanks with unequal in- and out-flow, falling bodies with linear drag, learning curves, and, in finance, a continuously compounded account with deposits $\dfrac{dA}{dt} - rA = d(t)$ (here $A$ is the balance, $r$ the interest rate and $d(t)$ the deposit rate). The method below handles all of them in one stroke.

### A motivating example: $xy' + y = 2x$

Take $xy' + y = 2x$. For $x \neq 0$ divide by $x$ to get the standard form

> **Equation (2).**
> $$y' + \frac{1}{x}\,y = 2$$
> with $P(x) = 1/x$ and $Q(x) = 2$.

This equation is **not separable**: $y' = 2 - y/x$ cannot be factored as (function of $x$) $\times$ (function of $y$). So the method of Section 9.3 fails.

But look at the original left side. By the Product Rule,
$$xy' + y = (xy)'.$$
So the equation is really
$$(xy)' = 2x.$$
Both sides are now derivatives of something we know, and integrating gives
$$xy = x^2 + C \qquad\text{or}\qquad y = x + \frac{C}{x},$$
where $C$ is an arbitrary constant.

The lesson: if we had started from Equation 2, the winning first move would have been to **multiply both sides by $x$**, turning the left side into an exact derivative. That multiplier is the whole idea of the section.

## The integrating factor

Every equation of the form (1) can be solved the same way: multiply through by a cleverly chosen function $I(x)$, called an **integrating factor**, so that the left side collapses into the derivative of the product $I(x)\,y$.

We want

> **Equation (3).**
> $$I(x)\big(y' + P(x)\,y\big) = \big(I(x)\,y\big)'$$

If such an $I$ exists, Equation 1 becomes $\big(I(x)\,y\big)' = I(x)\,Q(x)$, and integrating both sides gives $I(x)\,y = \displaystyle\int I(x)\,Q(x)\,dx + C$. Dividing by $I(x)$:

> **Equation (4) — General solution.**
> $$y(x) = \frac{1}{I(x)}\left[\int I(x)\,Q(x)\,dx + C\right]$$
> where $I(x)$ is the integrating factor, $Q(x)$ is the right side of the standard form, and $C$ is an arbitrary constant.

**Finding $I$.** Expand both sides of Equation 3 (Product Rule on the right):
$$I(x)\,y' + I(x)P(x)\,y = I'(x)\,y + I(x)\,y'.$$
The $I\,y'$ terms cancel, leaving
$$I(x)\,P(x) = I'(x).$$
That is a *separable* equation for the unknown $I$. Separate and integrate:
$$\int \frac{dI}{I} = \int P(x)\,dx \quad\Longrightarrow\quad \ln|I| = \int P(x)\,dx \quad\Longrightarrow\quad I = A\,e^{\int P(x)\,dx},$$
with $A = \pm e^{C}$. We only need **one** integrating factor, not all of them, so take $A = 1$:

> **Equation (5) — The integrating factor.**
> $$I(x) = e^{\int P(x)\,dx}$$
> where $P(x)$ is the coefficient of $y$ in the standard form (1). Any antiderivative of $P$ will do; drop the constant of integration.

Two remarks worth absorbing:

- **Don't memorize Equation 4.** Remember only the recipe in the box below and carry out the steps each time. The steps are short, and the formula is easy to misremember.
- **Why the constant of integration can be dropped in (5).** Using $\int P\,dx + K$ instead would multiply $I$ by $e^K$, and that constant factor cancels from both sides of the equation. Different integrating factors give the same solution set.

> **Method — Solving a linear equation.** To solve $y' + P(x)\,y = Q(x)$:
> 1. Put the equation in standard form (coefficient of $y'$ equal to $1$).
> 2. Compute $I(x) = e^{\int P(x)\,dx}$.
> 3. Multiply both sides by $I(x)$; the left side is now $\big(I(x)\,y\big)'$.
> 4. Integrate both sides (don't forget $+C$), then divide by $I(x)$.

A useful self-check after step 3: expand $(I y)'$ with the Product Rule and confirm you get back exactly the left side you multiplied. If you don't, $I$ was computed from a non-standard form or with a sign error.

### Example 1 — Integrating factor $e^{x^3}$

Solve $\dfrac{dy}{dx} + 3x^2 y = 6x^2$.

*Solution.* The equation is already in standard form with $P(x) = 3x^2$ and $Q(x) = 6x^2$. (It happens to be separable too, but we use the linear method.)

The integrating factor is
$$I(x) = e^{\int 3x^2\,dx} = e^{x^3}.$$

Multiply both sides by $e^{x^3}$:
$$e^{x^3}\frac{dy}{dx} + 3x^2 e^{x^3}\,y = 6x^2 e^{x^3}.$$
The left side is precisely the Product-Rule expansion of $\big(e^{x^3}y\big)'$, since $\big(e^{x^3}\big)' = 3x^2e^{x^3}$. So
$$\frac{d}{dx}\big(e^{x^3}y\big) = 6x^2 e^{x^3}.$$

Integrate both sides. The right side yields to the substitution $u = x^3$, $du = 3x^2\,dx$:
$$e^{x^3}y = \int 6x^2 e^{x^3}\,dx = 2e^{x^3} + C.$$

Divide by $e^{x^3}$:
$$y = 2 + Ce^{-x^3}.$$

Interpretation: $y = 2$ is an equilibrium (put $y = 2$ in the equation: $0 + 6x^2 = 6x^2$). Every other solution differs from it by $Ce^{-x^3}$, which dies out as $x \to \infty$. So all solutions are drawn to $2$ for large $x$ — but notice they blow up as $x \to -\infty$, because $e^{-x^3}$ grows explosively there.

> **Figure 1 — The family $y = 2 + Ce^{-x^3}$.** Graphs for $C = 2, 1, 0, -1, -2$ on $-1.5 \le x \le 1.8$, $-3 \le y \le 6$. The $C = 0$ member is the horizontal line $y = 2$; curves with $C > 0$ lie above it and come down toward it, curves with $C < 0$ lie below and rise toward it. All of them approach $2$ as $x \to \infty$.

```plot
{ "title": "Figure 1 — y = 2 + Ce^(−x³)", "width": 460, "height": 320, "xRange": [-1.5, 1.8], "yRange": [-3, 6],
  "xStep": 0.5, "yStep": 1,
  "curves": [
    {"fn": "2 + 2*exp(-x*x*x)", "color": "#b04a2f", "label": "C = 2"},
    {"fn": "2 + 1*exp(-x*x*x)", "color": "#d07a2f", "label": "C = 1"},
    {"fn": "2", "color": "#333333", "label": "C = 0"},
    {"fn": "2 - 1*exp(-x*x*x)", "color": "#2f7ab0", "label": "C = −1"},
    {"fn": "2 - 2*exp(-x*x*x)", "color": "#5a3fb0", "label": "C = −2"}
  ] }
```

### Example 2 — An initial-value problem that needs rearranging first

Solve $x^2y' + xy = 1$, $x > 0$, with $y(1) = 2$.

*Solution.* This is the classic trap: the coefficient of $y'$ is $x^2$, not $1$. Divide both sides by $x^2$ to reach standard form:

> **Equation (6).**
> $$y' + \frac{1}{x}\,y = \frac{1}{x^2}, \qquad x > 0$$

Now $P(x) = 1/x$, and the integrating factor is
$$I(x) = e^{\int (1/x)\,dx} = e^{\ln x} = x.$$
(Because $x > 0$ we can write $\ln x$ instead of $\ln|x|$; this is why the problem specifies $x > 0$.)

Multiply Equation 6 by $x$:
$$xy' + y = \frac{1}{x} \qquad\text{or}\qquad (xy)' = \frac{1}{x}.$$

Integrate:
$$xy = \int \frac{1}{x}\,dx = \ln x + C, \qquad\text{so}\qquad y = \frac{\ln x + C}{x}.$$

Apply the initial condition $y(1) = 2$:
$$2 = \frac{\ln 1 + C}{1} = C.$$

Therefore the solution of the initial-value problem is
$$y = \frac{\ln x + 2}{x}.$$

Sanity check: as $x \to 0^+$, $\ln x \to -\infty$ so $y \to -\infty$; as $x \to \infty$, $y \to 0$ (logarithms lose to $x$). In between there is a maximum: by the Quotient Rule
$$y' = \frac{x\cdot\frac1x - (\ln x + 2)}{x^2} = \frac{-1-\ln x}{x^2},$$
which vanishes at $x = e^{-1} \approx 0.37$, where $y = e \approx 2.72$. So the peak lies to the *left* of the initial point $(1, 2)$, and the solution is already decreasing when it passes through it (indeed $y'(1) = -1$). Running such a check yourself is the best way to make sure a picture matches the formula.

> **Figure 2 — Solution of Example 2.** The curve $y = (\ln x + 2)/x$ on $0 < x \le 4$, $-5 \le y \le 5$, passing through the marked initial point $(1, 2)$. It comes up from $-\infty$ near the $y$-axis, peaks near $x \approx 0.37$, and decays toward $0$.

```plot
{ "title": "Figure 2 — y = (ln x + 2)/x", "width": 460, "height": 300, "xRange": [0, 4], "yRange": [-5, 5],
  "xStep": 1, "yStep": 1,
  "curves": [{"fn": "(log(x) + 2)/x", "domain": [0.08, 4], "color": "#b04a2f"}],
  "points": [{"x": 1, "y": 2, "style": "filled", "label": "(1, 2)"}] }
```

### Example 3 — A solution left as an integral

Solve $y' + 2xy = 1$.

*Solution.* Standard form, with $P(x) = 2x$, $Q(x) = 1$. The integrating factor is
$$e^{\int 2x\,dx} = e^{x^2}.$$

Multiplying through:
$$e^{x^2}y' + 2xe^{x^2}y = e^{x^2} \qquad\text{or}\qquad \big(e^{x^2}y\big)' = e^{x^2}.$$

Therefore
$$e^{x^2}y = \int e^{x^2}\,dx + C.$$

Here we hit a wall that has nothing to do with differential equations: as noted in Section 7.5, $\int e^{x^2}\,dx$ has no elementary antiderivative. That doesn't make the solution any less real. It is a perfectly good function (continuous integrand, so an antiderivative exists by the Fundamental Theorem), and we leave the answer as
$$y = e^{-x^2}\int e^{x^2}\,dx + Ce^{-x^2}.$$

A cleaner way to write it uses a definite integral with a variable upper limit:
$$y = e^{-x^2}\int_0^x e^{t^2}\,dt + Ce^{-x^2},$$
where $t$ is a dummy variable of integration. Any fixed number could serve as the lower limit; changing it just shifts the value of $C$. The definite-integral form is better in practice: it pins down exactly which antiderivative is meant, it makes initial conditions easy (here $y(0) = C$ immediately), and it is what you'd type into software to evaluate or plot the solution numerically.

(Aside for later: the function $e^{-x^2}\int_0^x e^{t^2}\,dt$ has a name — Dawson's function — and appears in probability and physics alongside the error function.)

> **Figure 3 — Solutions of $y' + 2xy = 1$.** Several members of the family $y = e^{-x^2}\int_0^x e^{t^2}\,dt + Ce^{-x^2}$, drawn numerically, on $-2.5 \le x \le 2.5$, $-2.5 \le y \le 2.5$; the top curve has $C = 2$ and the bottom curve $C = -2$. Each curve has a hump (or dip) near $x = 0$ of height about $C$, and all of them flatten toward $0$ as $|x|$ grows, approaching it from above on the right and from below on the left.

```plot
{ "title": "Figure 3 — y = e^(−x²)∫₀ˣ e^(t²) dt + Ce^(−x²)", "width": 460, "height": 320, "xRange": [-2.5, 2.5], "yRange": [-2.5, 2.5],
  "xStep": 0.5, "yStep": 0.5,
  "curves": [
    {"fn": "(()=>{const n=60,h=x/n;let s=0;for(let i=0;i<=n;i++){const t=i*h;s+=(i===0||i===n?1:(i%2?4:2))*exp(t*t-x*x);}return s*h/3 + 2*exp(-x*x);})()", "color": "#b04a2f", "label": "C = 2"},
    {"fn": "(()=>{const n=60,h=x/n;let s=0;for(let i=0;i<=n;i++){const t=i*h;s+=(i===0||i===n?1:(i%2?4:2))*exp(t*t-x*x);}return s*h/3 + 1*exp(-x*x);})()", "color": "#d07a2f"},
    {"fn": "(()=>{const n=60,h=x/n;let s=0;for(let i=0;i<=n;i++){const t=i*h;s+=(i===0||i===n?1:(i%2?4:2))*exp(t*t-x*x);}return s*h/3;})()", "color": "#3c9a4a"},
    {"fn": "(()=>{const n=60,h=x/n;let s=0;for(let i=0;i<=n;i++){const t=i*h;s+=(i===0||i===n?1:(i%2?4:2))*exp(t*t-x*x);}return s*h/3 - 1*exp(-x*x);})()", "color": "#2f7ab0"},
    {"fn": "(()=>{const n=60,h=x/n;let s=0;for(let i=0;i<=n;i++){const t=i*h;s+=(i===0||i===n?1:(i%2?4:2))*exp(t*t-x*x);}return s*h/3 - 2*exp(-x*x);})()", "color": "#5a3fb0", "label": "C = −2"}
  ] }
```

---

## Application to electric circuits

Section 9.2 introduced the simple RL circuit of Figure 4. An electromotive force (a battery or generator) supplies a voltage of $E(t)$ volts (V) and drives a current of $I(t)$ amperes (A) at time $t$. The loop also contains a resistor of resistance $R$ ohms ($\Omega$) and an inductor of inductance $L$ henries (H).

> **Figure 4 — Simple RL circuit.** A single loop: a voltage source $E$ on the left side, a resistor $R$ (zig-zag) along the top, an inductor $L$ (coil) on the right side, and a switch in the bottom wire. Closing the switch at $t = 0$ starts the current.

Two physical laws give the equation:

- **Ohm's Law**: the voltage drop across the resistor is $RI$.
- The voltage drop across the inductor is $L\,\dfrac{dI}{dt}$ — an inductor resists *changes* in current.
- **Kirchhoff's voltage law**: the drops around the loop add up to the supplied voltage $E(t)$.

Hence

> **Equation (7) — RL circuit.**
> $$L\frac{dI}{dt} + RI = E(t)$$
> where $I(t)$ is the current (A) at time $t$ (s), $L$ the inductance (H), $R$ the resistance ($\Omega$), and $E(t)$ the applied voltage (V).

This is first-order linear in $I$. In standard form it reads $\dfrac{dI}{dt} + \dfrac{R}{L}I = \dfrac{E(t)}{L}$, so the integrating factor is always $e^{(R/L)t}$. The ratio $L/R$ (in seconds) is the circuit's **time constant**: it sets how fast the current settles.

### Example 4 — Battery-driven RL circuit

In the circuit of Figure 4 let $R = 12\ \Omega$, $L = 4$ H, and let a battery supply a constant $60$ V. The switch is closed at $t = 0$, so $I(0) = 0$. Find (a) $I(t)$, (b) the current after $1$ s, (c) the limiting current.

*Solution.*

(a) Substituting $L = 4$, $R = 12$, $E(t) = 60$ into Equation 7 gives the initial-value problem
$$4\frac{dI}{dt} + 12I = 60, \quad I(0) = 0 \qquad\text{or}\qquad \frac{dI}{dt} + 3I = 15, \quad I(0) = 0.$$

The integrating factor is $e^{\int 3\,dt} = e^{3t}$. Multiply through:
$$e^{3t}\frac{dI}{dt} + 3e^{3t}I = 15e^{3t} \qquad\Longrightarrow\qquad \frac{d}{dt}\big(e^{3t}I\big) = 15e^{3t}.$$

Integrate:
$$e^{3t}I = \int 15e^{3t}\,dt = 5e^{3t} + C \qquad\Longrightarrow\qquad I(t) = 5 + Ce^{-3t}.$$

From $I(0) = 0$: $5 + C = 0$, so $C = -5$ and
$$I(t) = 5\big(1 - e^{-3t}\big).$$

(b) After one second,
$$I(1) = 5\big(1 - e^{-3}\big) \approx 4.75\ \text{A}.$$

(c) The limiting current is
$$\lim_{t\to\infty} I(t) = \lim_{t\to\infty} 5\big(1 - e^{-3t}\big) = 5 - 5\lim_{t\to\infty} e^{-3t} = 5 - 0 = 5\ \text{A}.$$

Physically: once the current stops changing the inductor drops no voltage, so the steady state is just Ohm's law, $I = E/R = 60/12 = 5$ A. The time constant is $L/R = 1/3$ s, so after $1$ s (three time constants) the current is within $e^{-3} \approx 5\%$ of its limit — exactly the $4.75$ A found in (b).

*Side note.* This particular equation is **also separable** ($dI/dt = 15 - 3I$), and it was solved that way in Example 4 of Section 9.3. The linear method earns its keep when the voltage varies with time: replacing the battery by a generator gives an equation that is linear but not separable, as in Example 5.

> **Figure 5 — Current approaching its limit.** $I(t) = 5(1 - e^{-3t})$ on $0 \le t \le 2.5$, $0 \le I \le 6$, rising from $0$ and leveling off under the dashed horizontal asymptote $y = 5$.

```plot
{ "title": "Figure 5 — I(t) = 5(1 − e^(−3t))", "width": 460, "height": 300, "xRange": [0, 2.5], "yRange": [0, 6],
  "xStep": 0.5, "yStep": 1, "xLabel": "t", "yLabel": "I",
  "curves": [{"fn": "5*(1 - exp(-3*x))", "color": "#b04a2f"}],
  "lines": [{"type": "horizontal", "y": 5, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 0.3, "y": 5.4, "text": "y = 5"}] }
```

### Example 5 — Generator-driven RL circuit

Keep $R = 12\ \Omega$ and $L = 4$ H as in Example 4, but replace the battery by a generator producing $E(t) = 60\sin 30t$ volts. Find $I(t)$ (again with $I(0) = 0$).

*Solution.* The equation is now
$$4\frac{dI}{dt} + 12I = 60\sin 30t \qquad\text{or}\qquad \frac{dI}{dt} + 3I = 15\sin 30t.$$
It is not separable: the right side mixes $t$ and $I$ in a way that cannot be factored. The integrating factor is the same, $e^{3t}$, because it depends only on $P(t) = 3$:
$$\frac{d}{dt}\big(e^{3t}I\big) = e^{3t}\frac{dI}{dt} + 3e^{3t}I = 15e^{3t}\sin 30t.$$

Integrate the right side. Stewart uses Formula 98 of the Table of Integrals,
$$\int e^{au}\sin bu\,du = \frac{e^{au}}{a^2 + b^2}\big(a\sin bu - b\cos bu\big) + C,$$
where $a$ and $b$ are constants and $u$ the integration variable (you can also derive it by integrating by parts twice). With $a = 3$, $b = 30$, $a^2 + b^2 = 909$:
$$e^{3t}I = \int 15e^{3t}\sin 30t\,dt = 15\,\frac{e^{3t}}{909}\big(3\sin 30t - 30\cos 30t\big) + C.$$

Divide by $e^{3t}$ and simplify $\dfrac{15\cdot 3}{909} = \dfrac{5}{101}$:
$$I = \frac{5}{101}\big(\sin 30t - 10\cos 30t\big) + Ce^{-3t}.$$

From $I(0) = 0$:
$$-\frac{50}{101} + C = 0 \quad\Longrightarrow\quad C = \frac{50}{101},$$
so
$$I(t) = \frac{5}{101}\big(\sin 30t - 10\cos 30t\big) + \frac{50}{101}e^{-3t}.$$

Read the two pieces separately. The term $\frac{50}{101}e^{-3t}$ is the **transient**: it is there only to satisfy the initial condition and fades within a second or two. The term $\frac{5}{101}(\sin 30t - 10\cos 30t)$ is the **steady-state** response: an oscillation at the generator's own frequency $30$, with amplitude $\frac{5}{101}\sqrt{1 + 100} = \frac{5}{\sqrt{101}} \approx 0.50$ A and a phase lag behind the voltage. This transient-plus-steady-state split recurs in every forced linear system (Section 17.3 does the second-order version).

> **Figure 6 — Current driven by a generator.** $I(t)$ from Example 5 on $0 \le t \le 2.5$, $-2 \le I \le 2$: a rapid oscillation (period $2\pi/30 \approx 0.21$ s) whose center starts slightly above the axis and settles onto $I = 0$ as the transient decays, leaving a steady oscillation of amplitude about $0.5$ A.

```plot
{ "title": "Figure 6 — I(t) = (5/101)(sin 30t − 10 cos 30t) + (50/101)e^(−3t)", "width": 460, "height": 300, "xRange": [0, 2.5], "yRange": [-2, 2],
  "xStep": 0.5, "yStep": 1, "xLabel": "t", "yLabel": "I",
  "curves": [{"fn": "(5/101)*(sin(30*x) - 10*cos(30*x)) + (50/101)*exp(-3*x)", "color": "#b04a2f", "samples": 1200}] }
```

---

## Summary

- Standard form $y' + P(x)y = Q(x)$ first — always divide by the coefficient of $y'$.
- Integrating factor $I(x) = e^{\int P(x)\,dx}$, no constant needed.
- After multiplying, the left side is $(Iy)'$; integrate, include $+C$, divide by $I$.
- If $\int IQ\,dx$ is not elementary, leave it as $\int_a^x$ with a dummy variable.
- In applications, the solution usually splits into a decaying transient $Ce^{-\int P}$ and a long-run part driven by $Q$.

---

*End of Unit 1 of Section 9.5. Unit 2 covers Exercises 1–36.*
