# Section 17.1 — Initial-Value and Boundary-Value Problems

*Covers pp. 1115–1116 of the book (PDF pp. 1143–1144). Turning the general solution into one specific solution by imposing conditions, and the summary of the three cases. Examples 5–7.*

---

## Initial-value and boundary-value problems

The general solution from Unit 1 is a two-parameter family. To single out one member you impose two conditions, and there are two standard ways of doing that.

An **initial-value problem** for Equation 1 or 2 asks for a solution $y$ that also satisfies the **initial conditions**

> **Initial conditions.**
> $$y(x_0) = y_0 \qquad y'(x_0) = y_1$$
> where $x_0$ is the starting point, $y_0$ is the prescribed value of $y$ there, and $y_1$ is the prescribed slope $y'$ there (both given constants).

Physically: the position and velocity of a spring at time $x_0$. If $P$, $Q$, $R$ and $G$ are continuous on an interval and $P(x) \neq 0$ there, a theorem from more advanced books guarantees that this problem has **exactly one** solution (existence and uniqueness). That is the deeper reason Theorem 4 needs exactly two constants: two conditions, two unknowns.

The recipe is always the same: find the general solution, differentiate it, plug in $x_0$, and solve the resulting $2 \times 2$ linear system for $c_1$ and $c_2$.

### Example 5 — An initial-value problem with real roots

Solve the initial-value problem

$$y'' + y' - 6y = 0 \qquad y(0) = 1 \qquad y'(0) = 0.$$

*Solution.* Example 1 gave the general solution

$$y(x) = c_1e^{2x} + c_2e^{-3x}.$$

Differentiating,

$$y'(x) = 2c_1e^{2x} - 3c_2e^{-3x}.$$

Putting $x = 0$ (where every exponential equals $1$), the initial conditions require

> **(12)** $\quad y(0) = c_1 + c_2 = 1$
>
> **(13)** $\quad y'(0) = 2c_1 - 3c_2 = 0$

From (13), $c_2 = \tfrac{2}{3}c_1$. Substituting into (12):

$$c_1 + \tfrac{2}{3}c_1 = 1 \qquad c_1 = \tfrac{3}{5} \qquad c_2 = \tfrac{2}{5}.$$

So the solution of the initial-value problem is

$$y = \tfrac{3}{5}e^{2x} + \tfrac{2}{5}e^{-3x}.$$

Sanity check: $y(0) = \tfrac35 + \tfrac25 = 1$ and $y'(0) = \tfrac65 - \tfrac65 = 0$. Both coefficients are positive, so this is one of the U-shaped curves of Figure 1, and $y'(0) = 0$ says its minimum sits exactly at $x = 0$.

> **Figure 4 — Solution of Example 5.** Axes with $x$ from $-2$ to $2$, $y$ from $0$ to $20$. A single U-shaped curve with its lowest point at $(0, 1)$, climbing steeply on both sides (faster on the left, where $e^{-3x}$ dominates). Compare with Figure 1.

```plot
{ "title": "Figure 4 — y = (3/5)e^(2x) + (2/5)e^(−3x)", "width": 460, "height": 320,
  "xRange": [-2, 2], "yRange": [0, 20], "xStep": 0.5, "yStep": 5,
  "curves": [{"fn": "0.6*exp(2*x) + 0.4*exp(-3*x)", "color": "#1f6fb2", "width": 2.5}],
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}] }
```

### Example 6 — An initial-value problem with imaginary roots

Solve the initial-value problem

$$y'' + y = 0 \qquad y(0) = 2 \qquad y'(0) = 3.$$

*Solution.* The auxiliary equation is $r^2 + 1 = 0$, that is $r^2 = -1$, with roots $\pm i$. So $\alpha = 0$ and $\beta = 1$, and since $e^{0x} = 1$ the general solution (11) is

$$y(x) = c_1\cos x + c_2\sin x.$$

Its derivative is

$$y'(x) = -c_1\sin x + c_2\cos x,$$

so the initial conditions become

$$y(0) = c_1 = 2 \qquad y'(0) = c_2 = 3.$$

The solution of the initial-value problem is

$$y(x) = 2\cos x + 3\sin x.$$

Notice how painless this is at $x_0 = 0$: each condition picks out one constant directly. That is why textbooks love to start at $0$.

> **Figure 5 — Solution of Example 6.** Axes with $x$ from $-2\pi$ to $2\pi$, $y$ from $-5$ to $5$. A single sinusoidal wave of period $2\pi$ and amplitude $\sqrt{13} \approx 3.6$, passing through $(0, 2)$ with slope $3$.

```plot
{ "title": "Figure 5 — y = 2 cos x + 3 sin x", "width": 520, "height": 300,
  "xRange": [-6.2832, 6.2832], "yRange": [-5, 5], "xStep": 1.5708, "yStep": 1,
  "curves": [{"fn": "2*cos(x) + 3*sin(x)", "color": "#1f6fb2", "width": 2.5}],
  "lines": [{"type": "horizontal", "y": 3.6056, "color": "#888", "dash": "4 4"},
            {"type": "horizontal", "y": -3.6056, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": 2, "label": "(0, 2)"}] }
```

The graph looks like a shifted sine curve, and it is one. Another way to write the solution is

$$y = \sqrt{13}\,\sin(x + \phi) \qquad\text{where } \tan\phi = \tfrac{2}{3}.$$

Here $\sqrt{13}$ is the amplitude and $\phi$ is the phase shift (an angle in the first quadrant). To verify, expand $\sqrt{13}\sin(x + \phi) = \sqrt{13}\cos\phi\,\sin x + \sqrt{13}\sin\phi\,\cos x$ and match coefficients: $\sqrt{13}\cos\phi = 3$ and $\sqrt{13}\sin\phi = 2$. Squaring and adding gives $13(\cos^2\phi + \sin^2\phi) = 9 + 4 = 13$, and dividing gives $\tan\phi = \tfrac23$. In general $c_1\cos\beta x + c_2\sin\beta x$ always collapses to a single wave of amplitude $\sqrt{c_1^2 + c_2^2}$; Section 17.3 uses this to read off the amplitude of a vibrating spring.

### Boundary-value problems

A **boundary-value problem** for Equation 1 or 2 asks instead for a solution satisfying **boundary conditions** at two different points:

> **Boundary conditions.**
> $$y(x_0) = y_0 \qquad y(x_1) = y_1$$
> where $x_0$ and $x_1$ are two distinct points, and $y_0$, $y_1$ are the prescribed values of $y$ at them.

Think of a string pinned at both ends, or a beam supported at two points. Unlike initial-value problems, a boundary-value problem **does not always have a solution**, and when it does the solution need not be unique (Exercises 28 and 33 show both phenomena). The solving method is the same: general solution, then a $2 \times 2$ system.

### Example 7 — A boundary-value problem

Solve the boundary-value problem

$$y'' + 2y' + y = 0 \qquad y(0) = 1 \qquad y(1) = 3.$$

*Solution.* The auxiliary equation is

$$r^2 + 2r + 1 = 0 \qquad\text{or}\qquad (r + 1)^2 = 0,$$

whose only root is $r = -1$. By (10) the general solution is

$$y(x) = c_1e^{-x} + c_2xe^{-x}.$$

The boundary conditions require

$$y(0) = c_1 = 1$$
$$y(1) = c_1e^{-1} + c_2e^{-1} = 3.$$

The first gives $c_1 = 1$, so the second becomes

$$e^{-1} + c_2e^{-1} = 3.$$

Multiply through by $e$ to clear the exponentials:

$$1 + c_2 = 3e \qquad\text{so}\qquad c_2 = 3e - 1.$$

The solution of the boundary-value problem is

$$y = e^{-x} + (3e - 1)xe^{-x}.$$

> **Figure 6 — Solution of Example 7.** Axes with $x$ from $-1$ to $5$, $y$ from $-5$ to $5$. The curve passes through $(0, 1)$, rises to a maximum a little past $x = 1$ (it passes through $(1, 3)$), then decays slowly toward the $x$-axis. To the left of $0$ it plunges downward.

```plot
{ "title": "Figure 6 — y = e^(−x) + (3e − 1)x e^(−x)", "width": 480, "height": 320,
  "xRange": [-1, 5], "yRange": [-5, 5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "exp(-x) + (3*E - 1)*x*exp(-x)", "color": "#1f6fb2", "width": 2.5}],
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}, {"x": 1, "y": 3, "label": "(1, 3)"}] }
```

---

## Summary: solutions of $ay'' + by' + cy = 0$

**Table — The three cases.** Here $a$, $b$, $c$ are the constant coefficients; $r_1$, $r_2$ the roots of the auxiliary equation; $\alpha$, $\beta$ the real and imaginary parts of complex roots; $c_1$, $c_2$ arbitrary constants.

| Roots of $ar^2 + br + c = 0$ | General solution |
|---|---|
| $r_1, r_2$ real and distinct | $y = c_1e^{r_1x} + c_2e^{r_2x}$ |
| $r_1 = r_2 = r$ | $y = c_1e^{rx} + c_2xe^{rx}$ |
| $r_1, r_2$ complex: $\alpha \pm i\beta$ | $y = e^{\alpha x}(c_1\cos\beta x + c_2\sin\beta x)$ |

How to use it, every time:

1. Write the auxiliary equation (replace $y''$, $y'$, $y$ by $r^2$, $r$, $1$).
2. Compute the discriminant $b^2 - 4ac$ to know the case before you solve.
3. Write the general solution from the table.
4. If conditions are given, differentiate (for initial values), substitute, and solve for $c_1$, $c_2$. Check your answer against the conditions.

Long-run behaviour is decided by the real parts of the roots: if both roots (or $\alpha$) are negative, every solution decays to $0$ (Exercise 34 proves this whenever $a$, $b$, $c > 0$). That is the continuous-time version of "stability" you meet in control theory, mean-reverting models and damped oscillators.

---

*End of Unit 2 of Section 17.1. Unit 3 lists Exercises 1–34.*
