# Section 17.3 — Applications: Vibrating Springs

*Covers pp. 1125–1128 of the book (PDF pp. 1153–1156), plus the top of p. 1129 (PDF p. 1157). This unit turns the constant-coefficient machinery of Sections 17.1–17.2 into physics: a mass on a spring, first free, then damped, then driven by an outside force. Examples 1–2.*

---

Section 17.3 opens by saying what the last two sections were for. Second-order linear equations with constant coefficients show up everywhere in science and engineering, and Stewart picks the two most famous cases: **vibrating springs** (this unit) and **electric circuits** (Unit 2). The surprise at the end of the section is that these are *the same equation* wearing different clothes.

Keep one picture in mind for the whole unit. You will always write down Newton's Second Law, which says

$$m\,\frac{d^2x}{dt^2} = \text{(sum of the forces on the mass)}$$

where $m$ is the mass, $x = x(t)$ is the displacement of the mass from its equilibrium (rest) position at time $t$, and $d^2x/dt^2$ is the acceleration. Each new physical effect adds one more force to the right-hand side, and therefore one more term to the differential equation.

## Vibrating Springs

Stewart considers a mass $m$ attached to the end of a spring. The spring may hang vertically (Figure 1) or lie horizontally on a level surface (Figure 2). Either way we measure $x$ from the equilibrium position, positive in the direction that stretches the spring.

> **Figure 1 — A vertical spring.** Two springs hang from a ceiling bar. On the left, a mass $m$ hangs at rest; a horizontal level beside it is labelled "equilibrium position" and marked $0$ on a vertical axis. On the right, the same spring is stretched further, so the mass sits lower, at a distance $x$ below the equilibrium level; the vertical $x$-axis points downward. This is a physical set-up, not a graph.

> **Figure 2 — A horizontal spring.** A spring is fixed to a wall on the left and attached to a block of mass $m$ that slides on a level floor. A horizontal axis runs along the floor with $0$ at the equilibrium position and the block shown at position $x$ to the right of it. Physical set-up, not a graph.

The restoring force comes from **Hooke's Law** (Section 6.4): if the spring is stretched or compressed $x$ units from its natural length, it pulls back with a force proportional to $x$:

$$\text{restoring force} = -kx$$

Here $k > 0$ is the **spring constant** (a stiff spring has large $k$), and the minus sign says the force always points back toward equilibrium: stretch it ($x > 0$) and it pulls in the negative direction; compress it ($x < 0$) and it pushes in the positive direction.

If we ignore friction and air resistance, the only force is the restoring force, so Newton's Second Law gives

> **Equation 1 — Undamped spring.**
> $$m\,\frac{d^2x}{dt^2} = -kx \qquad\text{or}\qquad m\,\frac{d^2x}{dt^2} + kx = 0$$
> $m$ = mass, $k$ = spring constant, $x(t)$ = displacement from equilibrium at time $t$.

This is exactly the kind of equation Section 17.1 solved. Its auxiliary equation is $mr^2 + k = 0$, so $r^2 = -k/m$ and the roots are purely imaginary, $r = \pm \omega i$, where

$$\omega = \sqrt{k/m}.$$

Purely imaginary roots $0 \pm \omega i$ fall under Case III of Section 17.1 with real part $\alpha = 0$, so the general solution is

$$x(t) = c_1 \cos \omega t + c_2 \sin \omega t$$

with $c_1, c_2$ arbitrary constants fixed later by initial conditions.

### The amplitude–phase form

A sum of a cosine and a sine with the same frequency is secretly a single shifted cosine. Stewart records the rewriting

$$x(t) = A\cos(\omega t + \delta)$$

where

- $\omega = \sqrt{k/m}$ is the **frequency** (strictly, the angular frequency, in radians per unit time; the period of the motion is $2\pi/\omega$);
- $A = \sqrt{c_1^2 + c_2^2}$ is the **amplitude**, the largest displacement the mass ever reaches;
- $\delta$ is the **phase angle**, determined by $\cos\delta = \dfrac{c_1}{A}$ and $\sin\delta = -\dfrac{c_2}{A}$.

You verify this yourself in Exercise 17: expand $A\cos(\omega t + \delta) = A\cos\delta\cos\omega t - A\sin\delta\sin\omega t$ with the cosine addition formula and match coefficients with $c_1\cos\omega t + c_2 \sin\omega t$. Motion of this type is called **simple harmonic motion**.

Two things are worth noticing. First, the frequency $\omega = \sqrt{k/m}$ depends only on the spring and the mass, not on how you start the motion: a stiffer spring (bigger $k$) vibrates faster, a heavier mass (bigger $m$) vibrates slower. Second, how you start the motion (the initial position and velocity) affects only $A$ and $\delta$. That separation of "intrinsic frequency" from "initial data" will matter when we talk about resonance.

> **Figure — Simple harmonic motion (illustration, not in the book).** The graph of $x(t) = A\cos(\omega t + \delta)$ with $A = 1$, $\omega = 2$, $\delta = 0.6$: a pure cosine wave of height $1$ and period $\pi$, shifted left by $\delta/\omega = 0.3$. The dashed lines $x = \pm A$ mark the amplitude.

```plot
{ "title": "Simple harmonic motion x = A cos(ωt + δ), A = 1, ω = 2, δ = 0.6", "width": 480, "height": 260,
  "xRange": [0, 7], "yRange": [-1.4, 1.4], "xLabel": "t", "yLabel": "x",
  "curves": [{"fn": "cos(2*x + 0.6)", "color": "#1f6fb2", "width": 2}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": -1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 6.2, "y": 1.15, "text": "x = A"}, {"x": 6.2, "y": -1.2, "text": "x = −A"}] }
```

### Example 1 — An undamped spring released from rest

A spring with a 2-kg mass has natural length 0.5 m. Holding it stretched to 0.7 m takes a force of 25.6 N. The spring is stretched to 0.7 m and released with initial velocity 0. Find the position of the mass at every time $t$.

*Solution.* **Step 1: find $k$.** At length 0.7 m the spring is stretched $0.7 - 0.5 = 0.2$ m beyond its natural length. By Hooke's Law the force needed to hold it there is $k \cdot 0.2$, so

$$k(0.2) = 25.6 \quad\Longrightarrow\quad k = \frac{25.6}{0.2} = 128.$$

The common trap: plugging in the *length* 0.7 instead of the *stretch* 0.2. Hooke's Law is about displacement from natural length.

**Step 2: write the equation.** With $m = 2$ and $k = 128$, Equation 1 becomes

$$2\,\frac{d^2x}{dt^2} + 128x = 0.$$

Here $\omega = \sqrt{k/m} = \sqrt{64} = 8$, so, as in the general discussion,

> **Equation 2.**
> $$x(t) = c_1\cos 8t + c_2 \sin 8t$$

**Step 3: initial position.** The mass starts 0.2 m beyond equilibrium, so $x(0) = 0.2$. Setting $t = 0$ in Equation 2 gives $x(0) = c_1$, so $c_1 = 0.2$.

**Step 4: initial velocity.** Differentiate Equation 2:

$$x'(t) = -8c_1 \sin 8t + 8c_2\cos 8t.$$

At $t = 0$ this is $x'(0) = 8c_2$. The mass is released with velocity $0$, so $8c_2 = 0$ and $c_2 = 0$. Therefore

$$x(t) = \tfrac{1}{5}\cos 8t.$$

The mass oscillates forever between $x = 0.2$ and $x = -0.2$ (amplitude $A = 0.2$, phase $\delta = 0$), completing one cycle every $2\pi/8 = \pi/4 \approx 0.785$ seconds. Without friction there is nothing to drain the energy, so the oscillation never dies down; that unrealistic feature is what the next subsection fixes.

> **Figure — Example 1 (illustration, not in the book).** The solution $x(t) = 0.2\cos 8t$ on $0 \le t \le 2$: a cosine wave of amplitude $0.2$ and period $\pi/4$, starting at its maximum $(0, 0.2)$.

```plot
{ "title": "Example 1 — x(t) = 0.2 cos 8t", "width": 480, "height": 240,
  "xRange": [0, 2], "yRange": [-0.3, 0.3], "yStep": 0.1, "xStep": 0.25, "xLabel": "t", "yLabel": "x",
  "curves": [{"fn": "0.2*cos(8*x)", "color": "#1f6fb2", "width": 2}],
  "points": [{"x": 0, "y": 0.2, "label": "(0, 0.2)"}] }
```

## Damped Vibrations

Real springs slow down. Stewart now adds a force that opposes motion: **friction** for the horizontal spring of Figure 2, or a **damping force** when a vertical spring moves through a fluid, as in Figure 3. Shock absorbers in cars and bicycles are engineered dampers of exactly this kind.

> **Figure 3 — A damped spring.** On the left, a mass $m$ on a spring is immersed in a container of fluid, which resists its motion. On the right, a photograph of a bicycle shock absorber (a spring wrapped around a fluid-filled damping cylinder), credited to Schwinn Cycling and Fitness. Physical set-up and photograph; not plottable.

The modelling assumption is that the damping force is **proportional to the velocity** and **acts opposite to the motion** (experiments confirm this, at least approximately, at moderate speeds):

$$\text{damping force} = -c\,\frac{dx}{dt}$$

where $c > 0$ is the **damping constant** and $dx/dt$ is the velocity. Thick oil means large $c$; thin air means small $c$. Newton's Second Law now has two forces on the right:

$$m\,\frac{d^2x}{dt^2} = \text{restoring force} + \text{damping force} = -kx - c\,\frac{dx}{dt},$$

that is,

> **Equation 3 — Damped spring.**
> $$m\,\frac{d^2x}{dt^2} + c\,\frac{dx}{dt} + kx = 0$$
> $m$ = mass, $c$ = damping constant, $k$ = spring constant, $x(t)$ = displacement from equilibrium.

Its auxiliary equation is $mr^2 + cr + k = 0$, and the quadratic formula gives the roots

> **Equation 4.**
> $$r_1 = \frac{-c + \sqrt{c^2 - 4mk}}{2m}, \qquad r_2 = \frac{-c - \sqrt{c^2 - 4mk}}{2m}$$

Everything now hinges on the sign of the discriminant $c^2 - 4mk$, which compares the strength of the damping ($c^2$) with the stiffness and inertia of the system ($4mk$). Section 17.1's three cases become three physically different behaviours.

### Case I: $c^2 - 4mk > 0$ (overdamping)

The roots $r_1$ and $r_2$ are real and distinct, and

$$x = c_1 e^{r_1 t} + c_2 e^{r_2 t}.$$

(Careful: the $c_1, c_2$ here are the arbitrary constants of the solution, unrelated to the damping constant $c$. Stewart reuses the letter; don't let it confuse you.)

Both roots are **negative**. For $r_2$ that is obvious, since it is $-c$ minus something, all over $2m > 0$. For $r_1$ you need one observation: because $c$, $m$, $k$ are all positive, $c^2 - 4mk < c^2$, so $\sqrt{c^2 - 4mk} < c$, and hence the numerator $-c + \sqrt{c^2 - 4mk}$ is negative. Two decaying exponentials mean $x \to 0$ as $t \to \infty$.

There are **no oscillations**. A sum of two exponentials $c_1e^{r_1t} + c_2e^{r_2t}$ can be zero at most once (setting it to zero gives $e^{(r_1 - r_2)t} = -c_2/c_1$, which has at most one solution), so the mass can pass through equilibrium once, but only once. Physically, $c^2 > 4mk$ means the damping (very viscous oil or grease) overwhelms a weak spring or a small mass: the mass just oozes back to rest.

> **Figure 4 — Overdamping.** Two typical graphs of $x$ against $t$. Top: a curve that starts at a positive value and decays steadily toward the $t$-axis without crossing it. Bottom: a curve that starts positive, drops quickly, crosses the $t$-axis once, dips to a shallow minimum below the axis, and then creeps back up to $0$ from below. Neither oscillates. Drawn here with $x = 1.5e^{-t} - 0.5e^{-3t}$ (top shape) and $x = 2e^{-3t} - e^{-t}$ (bottom shape), both overdamped forms.

```plot
{ "title": "Figure 4 — Overdamping (top type)", "width": 420, "height": 220,
  "xRange": [0, 6], "yRange": [-0.3, 1.2], "xLabel": "t", "yLabel": "x",
  "curves": [{"fn": "1.5*exp(-x) - 0.5*exp(-3*x)", "color": "#c2185b", "width": 2}] }
```

```plot
{ "title": "Figure 4 — Overdamping (one crossing)", "width": 420, "height": 220,
  "xRange": [0, 6], "yRange": [-0.3, 1.2], "xLabel": "t", "yLabel": "x",
  "curves": [{"fn": "2*exp(-3*x) - exp(-x)", "color": "#c2185b", "width": 2}] }
```

### Case II: $c^2 - 4mk = 0$ (critical damping)

Now the roots coincide:

$$r_1 = r_2 = -\frac{c}{2m},$$

and the repeated-root formula of Section 17.1 gives

$$x = (c_1 + c_2 t)e^{-(c/2m)t}.$$

The graphs look like those in Figure 4 (Exercise 12 asks you to show when such a graph crosses the axis). Critical damping is the knife-edge: the damping is *just* sufficient to suppress vibration. Make the fluid any thinner and the mass starts to oscillate, which is the next case. Engineers like critical damping because it returns a system to rest as fast as possible without overshooting; a well-tuned car suspension or a closing door damper aims for it.

### Case III: $c^2 - 4mk < 0$ (underdamping)

The roots are complex conjugates:

$$\left.\begin{matrix} r_1 \\ r_2 \end{matrix}\right\} = -\frac{c}{2m} \pm \omega i, \qquad \text{where } \omega = \frac{\sqrt{4mk - c^2}}{2m}.$$

Here $-c/(2m)$ is the real part of the roots and $\omega$ (note: a *different* $\omega$ from the undamped $\sqrt{k/m}$, and always smaller) is the imaginary part. The solution is

$$x = e^{-(c/2m)t}\,(c_1\cos\omega t + c_2 \sin \omega t).$$

The bracket oscillates; the factor $e^{-(c/2m)t}$ shrinks it. Since $c > 0$ and $m > 0$, the exponent $-(c/2m)$ is negative, so $e^{-(c/2m)t} \to 0$ as $t \to \infty$, and therefore $x \to 0$: the motion decays to rest, but it wiggles on the way. Writing the bracket as $A\cos(\omega t + \delta)$ shows the graph is trapped between the two **envelope curves** $x = \pm Ae^{-(c/2m)t}$.

> **Figure 5 — Underdamping.** A graph of $x$ against $t$ that oscillates about the $t$-axis with steadily shrinking peaks. Two dashed curves, $x = Ae^{-(c/2m)t}$ above and $x = -Ae^{-(c/2m)t}$ below, form an envelope that the oscillation touches at its peaks and troughs; both envelopes decay to $0$. Drawn here with $A = 1$, $c/2m = 0.3$, $\omega = 3$.

```plot
{ "title": "Figure 5 — Underdamping", "width": 480, "height": 280,
  "xRange": [0, 10], "yRange": [-1.1, 1.1], "xLabel": "t", "yLabel": "x",
  "curves": [
    {"fn": "exp(-0.3*x)*cos(3*x)", "color": "#c2185b", "width": 2},
    {"fn": "exp(-0.3*x)", "color": "#888", "width": 1.2, "label": "x = Ae^(−(c/2m)t)"},
    {"fn": "-exp(-0.3*x)", "color": "#888", "width": 1.2, "label": "x = −Ae^(−(c/2m)t)"}
  ],
  "annotations": [{"x": 2.6, "y": 0.62, "text": "x = Ae^(−(c/2m)t)"}, {"x": 2.6, "y": -0.62, "text": "x = −Ae^(−(c/2m)t)"}] }
```

**A quick way to remember the three cases.** Compare the damping constant with the critical value $c_{\text{crit}} = 2\sqrt{mk}$ (the $c$ that makes $c^2 = 4mk$):

| damping | discriminant | roots | behaviour |
|---|---|---|---|
| $c > 2\sqrt{mk}$ | $c^2 - 4mk > 0$ | two negative reals | overdamped: no oscillation, slow return |
| $c = 2\sqrt{mk}$ | $c^2 - 4mk = 0$ | one repeated negative real | critically damped: fastest return without oscillation |
| $c < 2\sqrt{mk}$ | $c^2 - 4mk < 0$ | complex, negative real part | underdamped: decaying oscillation |

Exercises 5–8 are exactly this computation. The same three-way split appears well outside physics: a mean-reverting process in quantitative finance, or a discrete-time AR(2) model, can be "overdamped" (smooth reversion) or "underdamped" (reversion with overshoot and cycles) depending on the sign of a discriminant.

### Example 2 — An overdamped spring

The spring of Example 1 is placed in a fluid with damping constant $c = 40$. The mass starts at the equilibrium position and is given a push, so that its initial velocity is 0.6 m/s. Find the position of the mass at any time $t$.

*Solution.* **Step 1: the equation.** From Example 1, $m = 2$ and $k = 128$. Equation 3 becomes

$$2\,\frac{d^2x}{dt^2} + 40\,\frac{dx}{dt} + 128x = 0,$$

and dividing by 2,

$$\frac{d^2x}{dt^2} + 20\,\frac{dx}{dt} + 64x = 0.$$

**Step 2: classify.** The auxiliary equation factors:

$$r^2 + 20r + 64 = (r + 4)(r + 16) = 0,$$

with roots $-4$ and $-16$. Two distinct negative real roots: the motion is **overdamped**. (Check with the discriminant: $c^2 - 4mk = 1600 - 1024 = 576 > 0$.) So

$$x(t) = c_1 e^{-4t} + c_2 e^{-16t}.$$

**Step 3: initial position.** The mass starts at equilibrium, so $x(0) = 0$, which gives $c_1 + c_2 = 0$.

**Step 4: initial velocity.** Differentiating,

$$x'(t) = -4c_1 e^{-4t} - 16c_2 e^{-16t},$$

so

$$x'(0) = -4c_1 - 16c_2 = 0.6.$$

Substituting $c_2 = -c_1$ from Step 3: $-4c_1 + 16c_1 = 12c_1 = 0.6$, so $c_1 = 0.05$ and $c_2 = -0.05$. Therefore

$$x = 0.05\left(e^{-4t} - e^{-16t}\right).$$

Read the formula physically. At first the fast term $e^{-16t}$ dies off, letting $x$ rise; then the slow term $e^{-4t}$ controls the return. The push carries the mass out to a maximum displacement of only about 0.024 m (set $x' = 0$: $e^{12t} = 4$, $t = \tfrac{\ln 4}{12} \approx 0.116$ s, giving $x \approx 0.0236$ m), and then it slides back toward equilibrium without ever crossing it. Compare Example 1, where the same spring without fluid oscillated forever.

> **Figure 6 — Example 2.** The position function $x = 0.05(e^{-4t} - e^{-16t})$ for $0 \le t \le 1.5$, with vertical scale up to $0.03$. The curve starts at the origin, rises steeply to a single peak a little above $0.02$ near $t \approx 0.12$, and then decays smoothly back toward $0$ without oscillating.

```plot
{ "title": "Figure 6 — x = 0.05(e^(−4t) − e^(−16t))", "width": 460, "height": 260,
  "xRange": [0, 1.5], "yRange": [0, 0.03], "yStep": 0.01, "xStep": 0.25, "xLabel": "t", "yLabel": "x",
  "curves": [{"fn": "0.05*(exp(-4*x) - exp(-16*x))", "color": "#c2185b", "width": 2}],
  "points": [{"x": 0.1155, "y": 0.0236, "label": "max ≈ 0.024"}] }
```

## Forced Vibrations

Now suppose that, besides the restoring and damping forces, an **external force** $F(t)$ acts on the mass (an engine shaking its mounting, a road surface bumping a car's wheel). Newton's Second Law gets a third term:

$$m\,\frac{d^2x}{dt^2} = \text{restoring force} + \text{damping force} + \text{external force} = -kx - c\,\frac{dx}{dt} + F(t).$$

So instead of the homogeneous Equation 3, the motion obeys the **nonhomogeneous** equation

> **Equation 5 — Forced, damped spring.**
> $$m\,\frac{d^2x}{dt^2} + c\,\frac{dx}{dt} + kx = F(t)$$
> $m$ = mass, $c$ = damping constant, $k$ = spring constant, $F(t)$ = external force at time $t$, $x(t)$ = displacement.

and you solve it with the methods of Section 17.2: complementary solution (one of the three damping cases above) plus a particular solution found by undetermined coefficients or variation of parameters.

### Periodic forcing and resonance

A very common external force is periodic:

$$F(t) = F_0\cos\omega_0 t, \qquad\text{where } \omega_0 \ne \omega = \sqrt{k/m}.$$

Here $F_0$ is the peak strength of the force, $\omega_0$ is the **applied (driving) frequency**, and $\omega = \sqrt{k/m}$ is the spring's own **natural frequency** from the undamped discussion. With no damping ($c = 0$), undetermined coefficients (you do it in Exercise 9: try $x_p = A\cos\omega_0 t + B\sin\omega_0 t$) gives

> **Equation 6 — Undamped forced motion, $\omega_0 \ne \omega$.**
> $$x(t) = c_1\cos\omega t + c_2\sin\omega t + \frac{F_0}{m(\omega^2 - \omega_0^2)}\cos\omega_0 t$$
> $c_1, c_2$ = constants from the initial conditions; $\omega = \sqrt{k/m}$ = natural frequency; $\omega_0$ = driving frequency; $F_0$ = amplitude of the force; $m$ = mass.

Look at the denominator $m(\omega^2 - \omega_0^2)$. As the driving frequency $\omega_0$ approaches the natural frequency $\omega$, the forced response's amplitude $\dfrac{F_0}{m(\omega^2 - \omega_0^2)}$ blows up. When $\omega_0 = \omega$ exactly, Equation 6 no longer applies at all (the trial function would duplicate the complementary solution, so Section 17.2 tells you to multiply by $t$), and the response contains a term $\dfrac{F_0}{2m\omega}\,t\sin\omega t$ whose amplitude grows linearly without bound (Exercise 10). The applied frequency reinforces the natural one and the result is vibration of ever larger amplitude. This is **resonance**.

Resonance is why soldiers break step crossing bridges, why a singer can shatter a glass, and why the Tacoma Narrows Bridge is the standard cautionary photo in engineering courses. Real systems have some damping, which keeps the amplitude finite, but a large resonant peak survives.

> **Figure — Resonance (illustration, not in the book).** The undamped resonant response $x = t\sin t$ (this is $\dfrac{F_0}{2m\omega}t\sin\omega t$ with $\omega = 1$ and $F_0/(2m\omega) = 1$) for $0 \le t \le 30$, between the dashed lines $x = \pm t$: the oscillation's amplitude grows linearly with time.

```plot
{ "title": "Resonance — x = t sin t", "width": 480, "height": 280,
  "xRange": [0, 30], "yRange": [-32, 32], "xStep": 5, "yStep": 10, "xLabel": "t", "yLabel": "x",
  "curves": [
    {"fn": "x*sin(x)", "color": "#1f6fb2", "width": 1.8},
    {"fn": "x", "color": "#888", "width": 1},
    {"fn": "-x", "color": "#888", "width": 1}
  ] }
```

---

*End of Unit 1 of Section 17.3. Unit 2 covers electric circuits (Equation 7, Example 3), the steady state solution (Note 1), and the spring–circuit dictionary (Note 2).*
