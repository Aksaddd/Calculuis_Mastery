# Section 17.3 — Exercises

*Covers p. 1132 of the book (PDF p. 1160). Full set: Exercises 1–18. Stewart does not label groups here; I group them by topic for navigation and keep his numbering and data exactly. The problem statements are restated in my own words; all numbers, conditions and parts are as in the book.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Undamped springs (Exercises 1–2)

**1.** A spring has natural length 0.75 m and carries a 5-kg mass. It takes a force of 25 N to hold the spring stretched to a length of 1 m. The spring is stretched to a length of 1.1 m and released with velocity 0. Find the position of the mass after $t$ seconds.

**2.** A spring carrying an 8-kg mass is held 0.4 m beyond its natural length by a force of 32 N. The spring starts at its equilibrium position with initial velocity 1 m/s. Find the position of the mass at any time $t$.

## Damped springs (Exercises 3–8)

**3.** `[HINT]` A spring carrying a 2-kg mass has damping constant 14, and a force of 6 N is needed to hold it stretched 0.5 m beyond its natural length. The spring is stretched 1 m beyond its natural length and released with zero velocity. Find the position of the mass at any time $t$.

**4.** A spring with a 2-kg mass is held stretched 0.25 m beyond its natural length by a force of 13 N. Its damping constant is $c = 8$.

(a) The mass starts at the equilibrium position with velocity 0.5 m/s. Find its position at time $t$.

(b) `[GRAPH]` Graph the position function of the mass.

**5.** For the spring of Exercise 3, find the mass that would make the damping critical.

**6.** For the spring of Exercise 4, find the damping constant that would make the damping critical.

**7.** `[GRAPH]` A spring has mass 1 kg and spring constant $k = 100$. It is released from a point 0.1 m above its equilibrium position. Graph the position function for each damping constant $c = 10, 15, 20, 25, 30$. Which type of damping occurs in each case?

**8.** `[GRAPH]` A spring has mass 1 kg and damping constant $c = 10$. It starts at its equilibrium position with velocity 1 m/s. Graph the position function for each spring constant $k = 10, 20, 25, 30, 40$. Which type of damping occurs in each case?

## Forced vibrations and resonance (Exercises 9–12)

**9.** `[HINT]` A spring has mass $m$ and spring constant $k$; put $\omega = \sqrt{k/m}$. The damping is negligible. An external force $F(t) = F_0\cos\omega_0 t$ with $\omega_0 \ne \omega$ is applied. Use undetermined coefficients to show that the motion of the mass is given by Equation 6.

**10.** As in Exercise 9, take a spring with mass $m$, spring constant $k$, damping constant $c = 0$, and $\omega = \sqrt{k/m}$. Now the external force is $F(t) = F_0\cos\omega t$, so the applied frequency equals the natural frequency. Use undetermined coefficients to show that the motion is
$$x(t) = c_1\cos\omega t + c_2\sin\omega t + \frac{F_0}{2m\omega}\,t\sin\omega t.$$

**11.** Show that if $\omega_0 \ne \omega$ but the ratio $\omega/\omega_0$ is a rational number, then the motion described by Equation 6 is periodic.

**12.** Take a spring subject to friction or damping.

(a) In the critically damped case the motion is $x = c_1e^{rt} + c_2te^{rt}$. Show that the graph of $x$ crosses the $t$-axis whenever $c_1$ and $c_2$ have opposite signs.

(b) In the overdamped case the motion is $x = c_1e^{r_1t} + c_2e^{r_2t}$, with $r_1 > r_2$. Find a condition on the relative sizes of $c_1$ and $c_2$ under which the graph of $x$ crosses the $t$-axis at some positive $t$.

## Electric circuits (Exercises 13–16)

**13.** `[HINT]` A series circuit has a resistor with $R = 20\ \Omega$, an inductor with $L = 1$ H, a capacitor with $C = 0.002$ F, and a 12-V battery. The initial charge and current are both 0. Find the charge and the current at time $t$.

**14.** A series circuit has a resistor with $R = 24\ \Omega$, an inductor with $L = 2$ H, a capacitor with $C = 0.005$ F, and a 12-V battery. The initial charge is $Q = 0.001$ C and the initial current is 0.

(a) Find the charge and the current at time $t$.

(b) `[GRAPH]` Graph the charge and current functions.

**15.** In Exercise 13, replace the battery by a generator producing the voltage $E(t) = 12\sin 10t$. Find the charge at time $t$.

**16.** In Exercise 14, replace the battery by a generator producing the voltage $E(t) = 12\sin 10t$.

(a) Find the charge at time $t$.

(b) `[GRAPH]` Graph the charge function.

## Theory and the pendulum (Exercises 17–18)

**17.** `[HINT]` Verify that the solution of Equation 1 can be written as $x(t) = A\cos(\omega t + \delta)$.

**18.** A pendulum of length $L$ makes angle $\theta$ with the vertical (see the figure). One can show that $\theta$, as a function of time, satisfies the nonlinear differential equation
$$\frac{d^2\theta}{dt^2} + \frac{g}{L}\,\sin\theta = 0,$$
where $g$ is the acceleration due to gravity. For small $\theta$ the linear approximation $\sin\theta \approx \theta$ turns this into a linear equation.

(a) Find the equation of motion of a pendulum of length 1 m if initially $\theta = 0.2$ rad and the initial angular velocity is $d\theta/dt = 1$ rad/s.

(b) What is the largest angle the pendulum makes with the vertical?

(c) What is the period of the pendulum (the time for one complete back-and-forth swing)?

(d) When is the pendulum vertical for the first time?

(e) What is its angular velocity at that moment?

> **Figure — Exercise 18: a pendulum.** A bob hangs on a rod of length $L$ from a fixed support (drawn as a hatched ceiling). A dashed vertical line drops from the pivot, and the rod is drawn swung away from it by the angle $\theta$, marked at the pivot. A physical set-up; not plottable.

---

## Study guide

**Must-do list.**

- **1 or 2** — the basic pipeline: Hooke's Law for $k$ (use the *stretch*, not the length), then $\omega = \sqrt{k/m}$, then initial conditions. Exercise 2 starts at equilibrium with a push, so the answer is a pure sine.
- **3 and 4** — damped springs, the heart of the section. Classify by the sign of $c^2 - 4mk$ before solving, and predict the shape of the graph from the classification.
- **5 and 6** — critical damping is a one-line computation, $c^2 = 4mk$, once $k$ is known. Fast, and a favourite on tests.
- **9 and 10** — derive Equation 6 and the resonance formula yourself. Exercise 10 is the clearest demonstration in the book of why Section 17.2 multiplies the trial solution by $t$ when it duplicates a complementary solution.
- **13 and 15** — the RLC equation with constant and then sinusoidal voltage; 15 reproduces the structure of Example 3 (transient plus steady state).
- **17** — the amplitude–phase identity; it is just the cosine addition formula, but you will use it constantly.

**For the graphing exercises (7, 8, 14b, 16b):** watch where the classification flips. In Exercise 7, $c_{\text{crit}} = 2\sqrt{mk} = 20$; in Exercise 8, the critical $k$ solves $c^2 = 4mk$, i.e. $k = 25$. Plot all cases on one set of axes to see over-, critical, and underdamping side by side.

**Deeper thinking:** 11 (when is a sum of two sinusoids periodic? exactly when the frequency ratio is rational), 12 (counting zeros of exponential sums), and 18 (linearization of a nonlinear model, the same idea as tangent-line approximation in Section 3.10, applied to a whole differential equation).
