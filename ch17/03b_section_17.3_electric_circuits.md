# Section 17.3 — Applications: Electric Circuits

*Covers pp. 1129–1131 of the book (PDF pp. 1157–1159). This unit derives the RLC-circuit equation, solves a full driven-circuit initial-value problem, and then shows that circuits and springs obey the same mathematics. Example 3, Notes 1–2.*

---

## Electric Circuits

In Sections 9.3 and 9.5 you used first-order equations (separable and linear) for circuits with just two components: a resistor and an inductor (the RL circuits of Figure 5 on p. 582 and Figure 4 on p. 605), or a resistor and a capacitor (Exercise 29 on p. 607). With second-order linear equations in hand, Stewart can now handle the full **series RLC circuit** of Figure 7.

> **Figure 7 — A series RLC circuit.** A single rectangular loop of wire. On the left side sits a source of electromotive force $E$ (a circle labelled $E$) with a switch just above it; along the top runs a resistor $R$ (zig-zag); down the right side is an inductor $L$ (coil); along the bottom is a capacitor $C$ (two parallel plates). All four elements are in series, so the same current flows through each. A circuit diagram; not plottable.

The ingredients:

- $E(t)$: the **electromotive force** supplied by a battery or generator, in volts (V);
- $R$: the **resistance**, in ohms ($\Omega$);
- $L$: the **inductance**, in henries (H);
- $C$: the **capacitance**, in farads (F);
- $Q = Q(t)$: the **charge** on the capacitor at time $t$, in coulombs (C);
- $I = dQ/dt$: the **current**, the rate at which charge flows, in amperes (A).

Physics (as in Section 9.5) supplies the voltage drop across each component:

| component | voltage drop |
|---|---|
| resistor | $RI$ |
| inductor | $L\,\dfrac{dI}{dt}$ |
| capacitor | $\dfrac{Q}{C}$ |

**Kirchhoff's voltage law** says that around the loop, the voltage drops add up to the supplied voltage:

$$L\,\frac{dI}{dt} + RI + \frac{Q}{C} = E(t).$$

This mixes two unknowns, $I$ and $Q$. Replace $I$ by $dQ/dt$ (so $dI/dt = d^2Q/dt^2$) and you get a single equation in $Q$:

> **Equation 7 — Series RLC circuit (charge form).**
> $$L\,\frac{d^2Q}{dt^2} + R\,\frac{dQ}{dt} + \frac{1}{C}\,Q = E(t)$$
> $L$ = inductance, $R$ = resistance, $C$ = capacitance, $Q(t)$ = charge on the capacitor, $E(t)$ = applied voltage.

Because $L$, $R$, $C$ are constants, this is a second-order linear equation with constant coefficients, the exact type of Sections 17.1–17.2. If the initial charge $Q_0$ and initial current $I_0$ are known, the initial conditions are

$$Q(0) = Q_0, \qquad Q'(0) = I(0) = I_0,$$

and the initial-value problem can be solved with the methods of Section 17.2.

**An equation for the current.** If you care about $I$ rather than $Q$, differentiate Equation 7 with respect to $t$ and use $dQ/dt = I$:

$$L\,\frac{d^2I}{dt^2} + R\,\frac{dI}{dt} + \frac{1}{C}\,I = E'(t).$$

Same left side, but the forcing is now the *derivative* $E'(t)$ of the applied voltage. A constant battery voltage ($E' = 0$) therefore makes the current equation homogeneous, which tells you at once that the current in a battery-driven RLC circuit dies out over time (the capacitor charges up and then blocks further flow).

### Example 3 — A driven RLC circuit

In the circuit of Figure 7 take $R = 40\ \Omega$, $L = 1$ H, $C = 16 \times 10^{-4}$ F, and $E(t) = 100\cos 10t$. The initial charge and current are both 0. Find the charge and the current at time $t$.

*Solution.* **Step 1: the equation.** With these values, $1/C = 1/(16\times 10^{-4}) = 625$, so Equation 7 becomes

> **Equation 8.**
> $$\frac{d^2Q}{dt^2} + 40\,\frac{dQ}{dt} + 625Q = 100\cos 10t$$

**Step 2: complementary solution.** The auxiliary equation $r^2 + 40r + 625 = 0$ has

$$r = \frac{-40 \pm \sqrt{1600 - 2500}}{2} = \frac{-40 \pm \sqrt{-900}}{2} = -20 \pm 15i.$$

Complex roots with negative real part: in spring language, the circuit is **underdamped**. So

$$Q_c(t) = e^{-20t}(c_1\cos 15t + c_2 \sin 15t).$$

**Step 3: particular solution.** The forcing is $100\cos 10t$, and frequency 10 is not the natural 15 (and $\pm 10i$ is not a root), so undetermined coefficients suggests

$$Q_p(t) = A\cos 10t + B\sin 10t.$$

Both cosine and sine are needed even though the forcing has only a cosine: the damping term $40\,dQ/dt$ turns cosines into sines. Differentiating,

$$Q_p'(t) = -10A\sin 10t + 10B\cos 10t, \qquad Q_p''(t) = -100A\cos 10t - 100B\sin 10t.$$

Substitute into Equation 8:

$$(-100A\cos 10t - 100B\sin 10t) + 40(-10A\sin 10t + 10B\cos 10t) + 625(A\cos 10t + B\sin 10t) = 100\cos 10t.$$

Collect the $\cos 10t$ terms ($-100A + 400B + 625A$) and the $\sin 10t$ terms ($-100B - 400A + 625B$):

$$(525A + 400B)\cos 10t + (-400A + 525B)\sin 10t = 100\cos 10t.$$

**Step 4: equate coefficients.**

$$\begin{aligned} 525A + 400B &= 100 \\ -400A + 525B &= 0 \end{aligned} \qquad\text{or, dividing by 25,}\qquad \begin{aligned} 21A + 16B &= 4 \\ -16A + 21B &= 0. \end{aligned}$$

From the second equation, $B = \tfrac{16}{21}A$. Substituting into the first: $21A + \tfrac{256}{21}A = 4$, so $\tfrac{441 + 256}{21}A = 4$, i.e. $A = \tfrac{84}{697}$, and then $B = \tfrac{64}{697}$. (The number $697 = 21^2 + 16^2$ appears because the system's determinant is $21\cdot 21 + 16\cdot 16$.) So

$$Q_p(t) = \frac{1}{697}(84\cos 10t + 64\sin 10t) = \frac{4}{697}(21\cos 10t + 16\sin 10t),$$

and the general solution is

$$Q(t) = Q_c(t) + Q_p(t) = e^{-20t}(c_1\cos 15t + c_2\sin 15t) + \frac{4}{697}(21\cos 10t + 16\sin 10t).$$

**Step 5: initial charge.** $Q(0) = 0$ gives

$$Q(0) = c_1 + \frac{84}{697} = 0 \quad\Longrightarrow\quad c_1 = -\frac{84}{697}.$$

**Step 6: initial current.** Differentiate to get the current. The product rule on $Q_c$ gives

$$I = \frac{dQ}{dt} = e^{-20t}\big[(-20c_1 + 15c_2)\cos 15t + (-15c_1 - 20c_2)\sin 15t\big] + \frac{40}{697}(-21\sin 10t + 16\cos 10t).$$

At $t = 0$:

$$I(0) = -20c_1 + 15c_2 + \frac{640}{697} = 0.$$

With $c_1 = -\tfrac{84}{697}$, this reads $\tfrac{1680}{697} + 15c_2 + \tfrac{640}{697} = 0$, so $15c_2 = -\tfrac{2320}{697}$ and

$$c_2 = -\frac{464}{2091}.$$

**Step 7: assemble.** Pulling out the common factor $\tfrac{4}{697}$ (note $c_1 = \tfrac{4}{697}\cdot(-21)= \tfrac{4}{697}\cdot\tfrac{-63}{3}$ and $c_2 = \tfrac{4}{697}\cdot\tfrac{-116}{3}$), the charge is

$$Q(t) = \frac{4}{697}\left[\frac{e^{-20t}}{3}\,(-63\cos 15t - 116\sin 15t) + (21\cos 10t + 16\sin 10t)\right]$$

and substituting $c_1$, $c_2$ into the formula for $I$ gives the current:

$$I(t) = \frac{1}{2091}\Big[e^{-20t}(-1920\cos 15t + 13{,}060\sin 15t) + 120(-21\sin 10t + 16\cos 10t)\Big].$$

Sanity checks you should always run: $Q(0) = \tfrac{4}{697}(-21 + 21) = 0$ and $I(0) = \tfrac{1}{2091}(-1920 + 1920) = 0$. Both initial conditions hold.

## Note 1 — The steady state solution

The solution $Q(t)$ in Example 3 splits into two parts with very different long-run behaviour. Because $e^{-20t} \to 0$ as $t \to \infty$ while $\cos 15t$ and $\sin 15t$ stay bounded,

$$Q_c(t) = \frac{4}{2091}\,e^{-20t}(-63\cos 15t - 116\sin 15t) \to 0 \quad\text{as } t \to \infty.$$

So for large $t$,

$$Q(t) \approx Q_p(t) = \frac{4}{697}(21\cos 10t + 16\sin 10t),$$

and for this reason $Q_p$ is called the **steady state solution**. The complementary part $Q_c$ is the **transient**: it records the initial conditions and then fades (here within a fraction of a second, since $e^{-20t}$ is below $1\%$ by $t \approx 0.23$). What survives is an oscillation at the *driving* frequency 10, not the circuit's natural frequency 15. Whatever state you start in, the circuit eventually just follows the generator. The steady state has amplitude $\tfrac{4}{697}\sqrt{21^2 + 16^2} = \tfrac{4}{\sqrt{697}} \approx 0.152$.

> **Figure 8 — Charge and steady state.** For $0 \le t \le 1.2$ and $-0.2 \le Q \le 0.2$, two curves: the steady state $Q_p(t) = \tfrac{4}{697}(21\cos 10t + 16\sin 10t)$, a pure sinusoid of amplitude about $0.15$ starting at about $0.12$; and the actual charge $Q(t)$, which starts at $0$ (it is pinned there by the initial condition), climbs to catch up, and by about $t = 0.25$ is visually indistinguishable from $Q_p$.

```plot
{ "title": "Figure 8 — Q(t) and the steady state Qp(t)", "width": 500, "height": 280,
  "xRange": [0, 1.2], "yRange": [-0.2, 0.2], "xStep": 0.2, "yStep": 0.1, "xLabel": "t", "yLabel": "Q",
  "curves": [
    {"fn": "(4/697)*(21*cos(10*x) + 16*sin(10*x))", "color": "#1f6fb2", "width": 2, "label": "Qp"},
    {"fn": "(4/697)*(exp(-20*x)/3*(-63*cos(15*x) - 116*sin(15*x)) + 21*cos(10*x) + 16*sin(10*x))", "color": "#c2185b", "width": 2, "label": "Q"}
  ],
  "annotations": [{"x": 0.05, "y": 0.165, "text": "Qp", "color": "#1f6fb2"}, {"x": 0.08, "y": -0.03, "text": "Q", "color": "#c2185b"}] }
```

> **Figure — The current in Example 3 (illustration, not in the book).** $I(t)$ for $0 \le t \le 1.2$: it starts at $0$, overshoots during the transient, and settles into the steady oscillation $\tfrac{120}{2091}(16\cos 10t - 21\sin 10t)$ of amplitude about $1.52$ A.

```plot
{ "title": "Example 3 — current I(t)", "width": 500, "height": 260,
  "xRange": [0, 1.2], "yRange": [-2, 2.5], "xStep": 0.2, "yStep": 1, "xLabel": "t", "yLabel": "I",
  "curves": [{"fn": "(1/2091)*(exp(-20*x)*(-1920*cos(15*x) + 13060*sin(15*x)) + 120*(-21*sin(10*x) + 16*cos(10*x)))", "color": "#2e7d32", "width": 2}] }
```

## Note 2 — Springs and circuits are the same equation

Put Equations 5 and 7 side by side:

$$m\,\frac{d^2x}{dt^2} + c\,\frac{dx}{dt} + kx = F(t) \qquad\qquad L\,\frac{d^2Q}{dt^2} + R\,\frac{dQ}{dt} + \frac{1}{C}\,Q = E(t)$$

Mathematically they are identical. That gives a dictionary between two physical situations that look nothing alike:

**Table — Spring–circuit analogy**

| Spring system | | Electric circuit | |
|---|---|---|---|
| $x$ | displacement | $Q$ | charge |
| $dx/dt$ | velocity | $I = dQ/dt$ | current |
| $m$ | mass | $L$ | inductance |
| $c$ | damping constant | $R$ | resistance |
| $k$ | spring constant | $1/C$ | elastance |
| $F(t)$ | external force | $E(t)$ | electromotive force |

The dictionary makes intuitive sense: inductance, like mass, resists *changes* in motion (inertia); resistance, like friction, dissipates energy at a rate tied to speed; and the capacitor, like the spring, stores energy and pushes back harder the more it is "loaded".

Ideas transfer too. The steady state solution of Note 1 makes perfect sense for a forced, damped spring: after the transient dies, the mass just moves at the frequency of the external force. And resonance carries over to circuits as **electrical resonance**: an undamped circuit driven at its natural frequency $1/\sqrt{LC}$ (the analogue of $\sqrt{k/m}$) responds with growing amplitude. That is precisely how a radio tunes to a station: adjusting $C$ moves the circuit's natural frequency onto the broadcast frequency, so that one signal is amplified and the rest are not. And the damping classification carries over: a circuit is overdamped, critically damped, or underdamped according as $R^2 - 4L/C$ is positive, zero, or negative (Example 3 had $1600 - 2500 < 0$: underdamped).

The broader moral, worth carrying into any applied field: once you recognise a model as "second-order linear with constant coefficients", you already know its whole menu of behaviours, whatever the variables happen to mean.

---

*End of Unit 2 of Section 17.3. Unit 3 is the exercise set (Exercises 1–18).*
