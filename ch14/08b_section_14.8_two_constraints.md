# Section 14.8 — Lagrange Multipliers: Two Constraints

*Covers pp. 938–939 and 941–943 of the book (PDF pp. 966–967, 969–971). Optimizing on the curve where two constraint surfaces meet (Equation 16, Example 5), plus a study guide to the two Applied Projects that close the section.*

---

## Two constraints

Now suppose $f(x, y, z)$ must be optimized subject to **two** side conditions,

$$g(x, y, z) = k \qquad \text{and} \qquad h(x, y, z) = c,$$

where $g$ and $h$ are constraint functions and $k$, $c$ are constants. A point satisfying both lies on each level surface, so the admissible set is the **curve of intersection** $C$ of the surfaces $g = k$ and $h = c$ (Figure 5). One equation in three unknowns leaves a two-dimensional surface; two equations leave a one-dimensional curve.

### Why the gradient of $f$ lies in the plane of $\nabla g$ and $\nabla h$

Let $f$ have an extreme value on $C$ at $P(x_0, y_0, z_0)$.

1. The Chain-Rule argument from Unit 1 (restrict $f$ to a curve, differentiate, set the derivative to zero) applies to the curve $C$ itself, so $\nabla f(P)$ is orthogonal to $C$ at $P$, i.e. perpendicular to its tangent vector.
2. $\nabla g(P)$ is normal to the surface $g = k$, which contains $C$, so $\nabla g(P)$ is also orthogonal to $C$. Likewise $\nabla h(P)$ is orthogonal to $C$.
3. All three gradients therefore lie in the **normal plane** to $C$ at $P$ (the plane through $P$ perpendicular to the tangent line). If $\nabla g(P)$ and $\nabla h(P)$ are nonzero and not parallel, they span that plane, so $\nabla f(P)$ is a linear combination of them.

That gives numbers $\lambda$ and $\mu$, again called **Lagrange multipliers**, such that

> **Equation (16) — Lagrange condition with two constraints.**
> $$\nabla f(x_0, y_0, z_0) = \lambda\, \nabla g(x_0, y_0, z_0) + \mu\, \nabla h(x_0, y_0, z_0)$$
> Here $f$ is the objective function; $g = k$ and $h = c$ are the two constraints; $(x_0, y_0, z_0)$ is the extreme point on their intersection curve; $\lambda$ and $\mu$ (mu) are the two multipliers, one per constraint. Hypothesis: $\nabla g$ and $\nabla h$ are nonzero and not parallel at the point.

> **Figure 5 — Two level surfaces meeting in a curve.** Two surfaces, labelled $g = k$ and $h = c$, cut through each other along a curve $C$. At a point $P$ on $C$ three arrows are drawn: $\nabla g$, perpendicular to the surface $g = k$; $\nabla h$, perpendicular to the surface $h = c$; and $\nabla f$, which lies in the plane spanned by the other two (both of which are perpendicular to $C$). The plot below is an illustrative instance: $g = z - 0.3x^2 = 1$ (a curved sheet) and $h = y - 0.3x = 0$ (a vertical plane), with $P = (0.5, 0.15, 1.075)$ and $\nabla f$ drawn as $\nabla g + \nabla h$.

```plot
{ "type": "3d", "title": "Figure 5 — ∇f in the plane of ∇g and ∇h at a point of C", "width": 480, "height": 400,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 2.2]},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "1 + 0.3*x*x", "x": [-1.5, 1.5], "y": [-1.5, 1.5], "grid": 14, "color": "#d9a441"}],
  "paramSurfaces": [{"x": "u", "y": "0.3*u", "z": "v", "u": [-1.5, 1.5], "v": [0, 2.2], "grid": 12, "color": "#5bb0a8"}],
  "curves3d": [{"x": "t", "y": "0.3*t", "z": "1 + 0.3*t*t", "t": [-1.5, 1.5], "color": "#b04a2f"}],
  "points3d": [{"at": [0.5, 0.15, 1.075], "label": "P"}],
  "vectors3d": [
    {"from": [0.5, 0.15, 1.075], "to": [0.32, 0.15, 1.675], "label": "∇g", "color": "#1f6fb2"},
    {"from": [0.5, 0.15, 1.075], "to": [0.32, 0.75, 1.075], "label": "∇h", "color": "#2a8a4a"},
    {"from": [0.5, 0.15, 1.075], "to": [0.14, 0.75, 1.675], "label": "∇f", "color": "#b04a2f"}
  ] }
```

Writing (16) in components and adding both constraints gives five equations in the five unknowns $x, y, z, \lambda, \mu$:

$$\begin{aligned}
f_x &= \lambda g_x + \mu h_x \\
f_y &= \lambda g_y + \mu h_y \\
f_z &= \lambda g_z + \mu h_z \\
g(x, y, z) &= k \\
h(x, y, z) &= c
\end{aligned}$$

The pattern generalizes: with $m$ constraints in $n$ variables you get $\nabla f = \lambda_1 \nabla g_1 + \dots + \lambda_m \nabla g_m$, which is $n + m$ equations in $n + m$ unknowns. This is the form used in constrained least squares and in the Markowitz portfolio problem (minimize variance subject to a target return **and** a fully-invested budget: two linear constraints, two multipliers).

---

### Example 5 — A linear function on an ellipse in space

Find the maximum value of $f(x, y, z) = x + 2y + 3z$ on the curve of intersection of the plane $x - y + z = 1$ and the cylinder $x^2 + y^2 = 1$.

*Solution.* The constraints are $g(x, y, z) = x - y + z = 1$ and $h(x, y, z) = x^2 + y^2 = 1$. The gradients are

$$\nabla f = \langle 1, 2, 3 \rangle, \qquad \nabla g = \langle 1, -1, 1 \rangle, \qquad \nabla h = \langle 2x, 2y, 0 \rangle,$$

and the condition $\nabla f = \lambda \nabla g + \mu \nabla h$ together with the constraints is

> **Equations (17)–(21).**
> $$\text{(17)}\ \ 1 = \lambda + 2x\mu \qquad \text{(18)}\ \ 2 = -\lambda + 2y\mu \qquad \text{(19)}\ \ 3 = \lambda \qquad \text{(20)}\ \ x - y + z = 1 \qquad \text{(21)}\ \ x^2 + y^2 = 1$$

Equation (19) hands you $\lambda = 3$ (because $h$ has no $z$ in it, the $z$-component involves only $\lambda$). Then

- (17): $1 = 3 + 2x\mu$, so $2x\mu = -2$ and $x = -\dfrac{1}{\mu}$;
- (18): $2 = -3 + 2y\mu$, so $2y\mu = 5$ and $y = \dfrac{5}{2\mu}$.

(Here $\mu \ne 0$, since $\mu = 0$ would make (17) read $1 = 3$.) Substituting into (21):

$$\frac{1}{\mu^2} + \frac{25}{4\mu^2} = 1 \;\Longrightarrow\; \mu^2 = \frac{29}{4} \;\Longrightarrow\; \mu = \pm\frac{\sqrt{29}}{2}.$$

Then $x = \mp \dfrac{2}{\sqrt{29}}$, $y = \pm \dfrac{5}{\sqrt{29}}$, and from (20), $z = 1 - x + y = 1 \pm \dfrac{7}{\sqrt{29}}$ (upper signs together, lower signs together). The corresponding values of $f$ are

$$\mp \frac{2}{\sqrt{29}} + 2\left( \pm \frac{5}{\sqrt{29}} \right) + 3\left( 1 \pm \frac{7}{\sqrt{29}} \right) = 3 \pm \frac{-2 + 10 + 21}{\sqrt{29}} = 3 \pm \frac{29}{\sqrt{29}} = 3 \pm \sqrt{29}.$$

The ellipse is closed and bounded, so a maximum exists: it is $3 + \sqrt{29} \approx 8.39$ (and, as a bonus, the minimum is $3 - \sqrt{29} \approx -2.39$).

*Cross-check by substitution.* On the cylinder put $x = \cos t$, $y = \sin t$; the plane gives $z = 1 - \cos t + \sin t$. Then $f = \cos t + 2\sin t + 3 - 3\cos t + 3\sin t = 3 - 2\cos t + 5\sin t$, whose amplitude is $\sqrt{(-2)^2 + 5^2} = \sqrt{29}$. Same answer, which is reassuring; but the Lagrange approach did not need a parametrization, and that is its advantage when none is convenient.

> **Note — the picture (Figure 6).** The cylinder $x^2 + y^2 = 1$ meets the plane $x - y + z = 1$ in an ellipse; Example 5 maximizes $f$ over the points of that ellipse.

> **Figure 6 — Cylinder, plane and their ellipse of intersection.** A 3D view with $x$ and $y$ running from about $-1$ to $1$ and $z$ from $-2$ to $4$. The vertical circular cylinder $x^2 + y^2 = 1$ and the tilted plane $z = 1 - x + y$ slice through each other; their intersection is a tilted ellipse that rises to $z = 1 + \sqrt2 \approx 2.41$ and falls to $z = 1 - \sqrt2 \approx -0.41$.

```plot
{ "type": "3d", "title": "Figure 6 — x² + y² = 1 meets x − y + z = 1 in an ellipse", "width": 460, "height": 420,
  "box": {"x": [-1.3, 1.3], "y": [-1.3, 1.3], "z": [-2, 4]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [-2, 4], "grid": 24, "color": "#c9a0dc"}],
  "surfaces": [{"fn": "1 - x + y", "x": [-1.3, 1.3], "y": [-1.3, 1.3], "grid": 12, "color": "#d9a441"}],
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "1 - cos(t) + sin(t)", "t": [0, 6.2832], "color": "#b04a2f"}],
  "points3d": [{"at": [-0.371, 0.928, 2.300], "label": "max of f"}] }
```

---

## Applied Project — Rocket Science (pp. 941–942)

This project applies two-variable-style Lagrange reasoning to the design of a three-stage rocket. A study summary, in my own words:

**Setting.** Multi-stage rockets drop each stage once its fuel is spent, so the remaining stages do not carry dead weight. The question is how to split mass among three stages so that the **total engine mass is as small as possible** while the payload still reaches a required final speed.

**The single-stage model.** For one stage burning fuel at a constant rate, the velocity gained is modelled as

$$\Delta V = -c \ln\!\left( 1 - \frac{(1 - S)M_r}{P + M_r} \right),$$

where $M_r$ is the mass of the rocket engine including its initial fuel, $P$ is the mass of what it carries (the payload), $S$ is the structural factor (the ratio of the vehicle's fuel-free mass to its total mass with payload), and $c$ is the constant exhaust speed relative to the rocket.

**Three stages.** With stage masses $M_1, M_2, M_3$ and final payload mass $A$, stage 1 carries "payload" $M_2 + M_3 + A$, stage 2 carries $M_3 + A$, and stage 3 carries $A$. The tasks, in order:

1. Show that the final velocity is
$$v_f = c\left[ \ln\frac{M_1 + M_2 + M_3 + A}{SM_1 + M_2 + M_3 + A} + \ln\frac{M_2 + M_3 + A}{SM_2 + M_3 + A} + \ln\frac{M_3 + A}{SM_3 + A} \right].$$
*Strategy:* apply the one-stage formula three times and add, simplifying $1 - \frac{(1-S)M}{P + M} = \frac{SM + P}{M + P}$.
2. Introduce new variables $N_i$ (the three mass ratios inside the logarithms) so the constraint becomes $v_f = c(\ln N_1 + \ln N_2 + \ln N_3)$, and show that each ratio of successive "remaining masses" equals $\dfrac{(1 - S)N_i}{1 - SN_i}$, so that
$$\frac{M + A}{A} = \frac{(1 - S)^3 N_1 N_2 N_3}{(1 - SN_1)(1 - SN_2)(1 - SN_3)}, \qquad M = M_1 + M_2 + M_3.$$
3. Since $\ln\frac{M + A}{A}$ is an increasing function of $M$, minimize it instead, with Lagrange multipliers, subject to the log-sum constraint; find the $N_i$ at the optimum (logarithm rules simplify the algebra; symmetry suggests the answer).
4. Express the minimal $M$ as a function of $v_f$.
5. With $v_f \approx 17{,}500$ mi/h (orbit 100 miles up), $S = 0.2$, $c = 6000$ mi/h: find the minimal total engine mass and the individual stage masses as functions of $A$ (they turn out unequal).
6. Repeat for escape velocity $\approx 24{,}700$ mi/h with a 500-lb probe.

*Why it matters:* the log-transform in step 3 is a standard trick (products become sums, so the Lagrange equations decouple), the same move used in maximum-likelihood estimation and in Cobb-Douglas problems such as Exercise 23.

## Applied Project — Hydro-Turbine Optimization (p. 943)

**Setting.** A paper company's hydroelectric station (on the Penobscot River in Maine) has three turbines sharing a variable total water flow $Q_T$ (ft³/s). Each turbine $i$ receives flow $Q_i$ and produces power $KW_i$ (kilowatts) according to a fitted quadratic model,

$$KW_i = \left(a_i + b_i Q_i - d_i Q_i^2\right)\left(170 - 1.6 \cdot 10^{-6}\, Q_T^2\right),$$

with the book's constants

| Turbine | $a_i$ | $b_i$ | $d_i$ | allowed $Q_i$ |
|---|---|---|---|---|
| 1 | $-18.89$ | $0.1277$ | $4.08 \cdot 10^{-5}$ | $250 \le Q_1 \le 1110$ |
| 2 | $-24.51$ | $0.1358$ | $4.69 \cdot 10^{-5}$ | $250 \le Q_2 \le 1110$ |
| 3 | $-27.02$ | $0.1380$ | $3.84 \cdot 10^{-5}$ | $250 \le Q_3 \le 1225$ |

(The second factor depends only on the total flow, so for fixed $Q_T$ it is a common positive constant.)

**Tasks, summarized.**

1. With all three turbines running, use Lagrange multipliers to choose $Q_1, Q_2, Q_3$ (as functions of $Q_T$) maximizing $KW_1 + KW_2 + KW_3$ subject to $Q_1 + Q_2 + Q_3 = Q_T$ and the flow limits.
2. Determine the range of $Q_T$ for which that solution respects the limits.
3. For $Q_T = 2500$ ft³/s, compute the distribution and check numerically against nearby distributions that it is a maximum.
4. Graph the three power functions and decide whether, for $Q_T = 1000$ and for $Q_T = 600$ ft³/s, one turbine beats three (and which one).
5. For $Q_T = 1500$ ft³/s, choose the best pair of turbines, split the flow optimally with Lagrange multipliers, and compare with using all three.
6. Make a recommendation for $Q_T = 3400$ ft³/s.

*Strategy note:* with a single linear constraint $\sum Q_i = Q_T$, the Lagrange condition says every running turbine must have the **same marginal power** $\partial KW_i/\partial Q_i = \lambda$: the "equal marginal cost" rule of economic dispatch in power engineering. The inequality limits and the on/off choices (parts 4–6) are where calculus alone stops and case comparison begins.

---

*End of Unit 2 of Section 14.8. Unit 3 covers Exercises 1–46.*
