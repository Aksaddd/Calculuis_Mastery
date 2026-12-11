# Chapter 13 Review — Vector Functions

*Covers pp. 849–851 of the book (PDF pp. 877–879). The chapter review in Stewart's order: the Concept Check (9 questions), the True-False Quiz (12 statements) and the Review Exercises (1–22). Problem statements are given in my own words with Stewart's numbering and mathematics unchanged; each Concept Check question is followed by a short answer sketch, and the quiz ends with a verdict guide.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Concept Check

Try to answer each question aloud before reading the sketch. If a sketch surprises you, go back to the section named in brackets.

**1.** Define a vector function. How are its derivative and its integral computed?

*Sketch [13.1–13.2].* A vector function $\mathbf r(t) = \langle f(t), g(t), h(t)\rangle$ assigns to each real number $t$ in its domain a vector in $V_3$; here $f$, $g$, $h$ are the real-valued *component functions* and $t$ is the parameter. Both calculus operations work one component at a time:
$$\mathbf r'(t) = \langle f'(t), g'(t), h'(t)\rangle, \qquad \int_a^b \mathbf r(t)\,dt = \Big\langle \int_a^b f(t)\,dt,\ \int_a^b g(t)\,dt,\ \int_a^b h(t)\,dt \Big\rangle,$$
where $a$ and $b$ are the limits of integration. Behind the scenes, $\mathbf r'(t)$ is still the limit of the difference quotient $[\mathbf r(t+h) - \mathbf r(t)]/h$ as the increment $h \to 0$.

**2.** How are vector functions related to space curves?

*Sketch [13.1].* If $\mathbf r(t)$ is continuous on an interval $I$, the set of points $(f(t), g(t), h(t))$ for $t$ in $I$ is a space curve $C$; $\mathbf r(t)$ is the position vector of the point on $C$ at parameter $t$. The curve is the trace; the vector function also carries a direction of travel and a timing.

**3.** How do you find the tangent vector, the tangent line, and the unit tangent vector of a smooth curve at a point?

*Sketch [13.2].* The tangent vector at the point with parameter $t$ is $\mathbf r'(t)$ (smoothness means $\mathbf r'$ is continuous and never $\mathbf 0$). The tangent line passes through $P = \mathbf r(t_0)$ in direction $\mathbf r'(t_0)$, so it is $\mathbf L(s) = \mathbf r(t_0) + s\,\mathbf r'(t_0)$, with $s$ the line's own parameter. The unit tangent vector is $\mathbf T(t) = \mathbf r'(t)/|\mathbf r'(t)|$.

**4.** For differentiable vector functions $\mathbf u$, $\mathbf v$, a scalar $c$ and a real-valued function $f$, state the differentiation rules for
(a) $\mathbf u(t) + \mathbf v(t)$  (b) $c\,\mathbf u(t)$  (c) $f(t)\,\mathbf u(t)$  (d) $\mathbf u(t)\cdot\mathbf v(t)$  (e) $\mathbf u(t)\times\mathbf v(t)$  (f) $\mathbf u(f(t))$

*Sketch [13.2, Theorem 3].*
$$\begin{aligned}
&\text{(a) } \mathbf u' + \mathbf v' &&\text{(b) } c\,\mathbf u' &&\text{(c) } f'\mathbf u + f\,\mathbf u'\\
&\text{(d) } \mathbf u'\cdot\mathbf v + \mathbf u\cdot\mathbf v' &&\text{(e) } \mathbf u'\times\mathbf v + \mathbf u\times\mathbf v' &&\text{(f) } f'(t)\,\mathbf u'(f(t))
\end{aligned}$$
In (e) the order of the factors matters, because the cross product is not commutative; (f) is the Chain Rule.

**5.** How do you find the length of a space curve given by $\mathbf r(t)$?

*Sketch [13.3].* For a curve traversed exactly once as $t$ runs from $a$ to $b$,
$$L = \int_a^b |\mathbf r'(t)|\,dt = \int_a^b \sqrt{f'(t)^2 + g'(t)^2 + h'(t)^2}\,dt,$$
where $L$ is the arc length, $a, b$ are the parameter values at the ends, and $f, g, h$ are the components of $\mathbf r$.

**6.** (a) Define curvature. (b) Give a formula in terms of $\mathbf r'(t)$ and $\mathbf T'(t)$. (c) Give a formula in terms of $\mathbf r'(t)$ and $\mathbf r''(t)$. (d) Give a formula for a plane curve $y = f(x)$.

*Sketch [13.3].* (a) $\kappa = \left|\dfrac{d\mathbf T}{ds}\right|$: the rate at which the unit tangent $\mathbf T$ turns per unit of arc length $s$.
$$\text{(b) } \kappa(t) = \frac{|\mathbf T'(t)|}{|\mathbf r'(t)|} \qquad \text{(c) } \kappa(t) = \frac{|\mathbf r'(t)\times\mathbf r''(t)|}{|\mathbf r'(t)|^3} \qquad \text{(d) } \kappa(x) = \frac{|f''(x)|}{[1 + (f'(x))^2]^{3/2}}$$
In (d), $f'$ and $f''$ are the first and second derivatives of the function whose graph is the curve.

**7.** (a) Give formulas for the unit normal and binormal vectors of a smooth space curve $\mathbf r(t)$. (b) What are the normal plane, the osculating plane, and the osculating circle at a point?

*Sketch [13.3].* (a) $\mathbf N(t) = \mathbf T'(t)/|\mathbf T'(t)|$ and $\mathbf B(t) = \mathbf T(t)\times\mathbf N(t)$. (b) The normal plane at $P$ is spanned by $\mathbf N$ and $\mathbf B$ (it is perpendicular to $\mathbf T$, so $\mathbf T$ is its normal vector). The osculating plane is spanned by $\mathbf T$ and $\mathbf N$ (normal vector $\mathbf B$): it is the plane that comes closest to containing the curve near $P$. The osculating circle lies in the osculating plane, on the side toward which $\mathbf N$ points, has radius $\rho = 1/\kappa$, and is the circle that best fits the curve at $P$ (same tangent, normal and curvature).

**8.** (a) How do you find the velocity, speed and acceleration of a particle moving along a space curve? (b) Write the acceleration in terms of tangential and normal components.

*Sketch [13.4].* (a) With position $\mathbf r(t)$ at time $t$: velocity $\mathbf v(t) = \mathbf r'(t)$, speed $v = |\mathbf v(t)|$, acceleration $\mathbf a(t) = \mathbf v'(t) = \mathbf r''(t)$. (b)
$$\mathbf a = v'\,\mathbf T + \kappa v^2\,\mathbf N, \qquad a_T = v' = \frac{\mathbf r'\cdot\mathbf r''}{|\mathbf r'|}, \qquad a_N = \kappa v^2 = \frac{|\mathbf r'\times\mathbf r''|}{|\mathbf r'|},$$
where $a_T$ is the tangential component (the rate the speed changes), $a_N$ the normal component (the cost of turning), $v'$ the derivative of the speed, and $\kappa$ the curvature.

**9.** State Kepler's Laws.

*Sketch [13.4].* (1) A planet revolves around the sun in an elliptical orbit with the sun at one focus. (2) The line joining the sun to a planet sweeps out equal areas in equal times. (3) The square of a planet's period of revolution is proportional to the cube of the length of the major axis of its orbit.

---

## True-False Quiz

Decide whether each statement is true or false. If true, say why; if false, say why or give a counterexample.

**1.** The curve $\mathbf r(t) = t^3\,\mathbf i + 2t^3\,\mathbf j + 3t^3\,\mathbf k$ is a line.

**2.** You differentiate a vector function by differentiating each component function.

**3.** For differentiable vector functions $\mathbf u(t)$ and $\mathbf v(t)$,
$$\frac{d}{dt}[\mathbf u(t)\times\mathbf v(t)] = \mathbf u'(t)\times\mathbf v'(t)$$

**4.** For a differentiable vector function $\mathbf r(t)$,
$$\frac{d}{dt}\,|\mathbf r(t)| = |\mathbf r'(t)|$$

**5.** If $\mathbf T(t)$ is the unit tangent vector of a smooth curve, its curvature is $\kappa = |d\mathbf T/dt|$.

**6.** The binormal vector is $\mathbf B(t) = \mathbf N(t)\times\mathbf T(t)$.

**7.** Let $f$ be twice continuously differentiable. At an inflection point of $y = f(x)$, the curvature is $0$.

**8.** If $\kappa(t) = 0$ for every $t$, the curve is a straight line.

**9.** If $|\mathbf r(t)| = 1$ for every $t$, then $|\mathbf r'(t)|$ is constant.

**10.** If $|\mathbf r(t)| = 1$ for every $t$, then $\mathbf r'(t)$ is orthogonal to $\mathbf r(t)$ for every $t$.

**11.** At a point of a curve $C$, the osculating circle has the same tangent vector, normal vector and curvature as $C$.

**12.** Two different parametrizations of the same curve always give identical tangent vectors at a given point.

### Verdict guide

Check your own reasoning against these one-line verdicts.

| # | Verdict | Why |
|---|---|---|
| 1 | True | $\mathbf r(t) = t^3\langle 1, 2, 3\rangle$: every point is a multiple of one fixed vector, so the curve is the line through the origin with direction $\langle 1,2,3\rangle$ (the parameter $u = t^3$ covers all reals). |
| 2 | True | That is Theorem 2 of Section 13.2. |
| 3 | False | The product rule gives $\mathbf u'\times\mathbf v + \mathbf u\times\mathbf v'$, two terms, not one. |
| 4 | False | Take $\mathbf r(t) = \langle\cos t, \sin t\rangle$: $\lvert\mathbf r\rvert = 1$ has derivative $0$, but $\lvert\mathbf r'\rvert = 1$. |
| 5 | False | Curvature is $\lvert d\mathbf T/ds\rvert$; with respect to $t$ you must divide by $\lvert\mathbf r'(t)\rvert$. |
| 6 | False | $\mathbf B = \mathbf T\times\mathbf N$; reversing the order gives $-\mathbf B$. |
| 7 | True | At an inflection point of a $C^2$ function $f''(x) = 0$, so the formula $\lvert f''\rvert/[1+(f')^2]^{3/2}$ gives $0$. |
| 8 | True | $\kappa = 0$ means $\mathbf T$ never turns, so $\mathbf T$ is constant and the curve moves in one fixed direction. |
| 9 | False | $\mathbf r(t) = \langle\cos t^2, \sin t^2\rangle$ stays on the unit circle but has speed $\lvert\mathbf r'(t)\rvert = 2\lvert t\rvert$. |
| 10 | True | Differentiate $\mathbf r\cdot\mathbf r = 1$: $2\,\mathbf r\cdot\mathbf r' = 0$ (Example 4 of Section 13.2). |
| 11 | True | That is how the osculating circle is built: same tangent, on the side of $\mathbf N$, radius $1/\kappa$. |
| 12 | False | Only the direction is shared (up to sign); $\mathbf r(t)$ and $\mathbf r(2t)$ give tangent vectors of different length, and $\mathbf r(-t)$ reverses direction. The unit tangent is the same up to orientation. |

---

## Review Exercises

**1.** (a) Sketch the curve traced by
$$\mathbf r(t) = t\,\mathbf i + \cos\pi t\,\mathbf j + \sin\pi t\,\mathbf k, \qquad t \ge 0$$
(b) Compute $\mathbf r'(t)$ and $\mathbf r''(t)$.

**2.** Let $\mathbf r(t) = \big\langle \sqrt{2 - t},\ (e^t - 1)/t,\ \ln(t + 1)\big\rangle$.
(a) What is the domain of $\mathbf r$?
(b) Evaluate $\lim_{t \to 0}\mathbf r(t)$.
(c) Compute $\mathbf r'(t)$.

**3.** Give a vector function for the curve in which the cylinder $x^2 + y^2 = 16$ meets the plane $x + z = 5$.

**4.** `[GRAPH]` Write parametric equations of the tangent line to $x = 2\sin t$, $y = 2\sin 2t$, $z = 2\sin 3t$ at the point $(1, \sqrt3, 2)$. Graph the curve together with the tangent line.

**5.** For $\mathbf r(t) = t^2\,\mathbf i + t\cos\pi t\,\mathbf j + \sin\pi t\,\mathbf k$, compute $\displaystyle\int_0^1 \mathbf r(t)\,dt$.

**6.** The curve $C$ is given by $x = 2 - t^3$, $y = 2t - 1$, $z = \ln t$. Find (a) the point where $C$ crosses the $xz$-plane, (b) parametric equations for the tangent line at $(1, 1, 0)$, and (c) an equation for the normal plane to $C$ at $(1, 1, 0)$.

**7.** Estimate, by Simpson's Rule with $n = 6$, the length of the arc $x = t^2$, $y = t^3$, $z = t^4$, $0 \le t \le 3$.

**8.** Compute the length of $\mathbf r(t) = \langle 2t^{3/2}, \cos 2t, \sin 2t\rangle$, $0 \le t \le 1$.

**9.** The helix $\mathbf r_1(t) = \cos t\,\mathbf i + \sin t\,\mathbf j + t\,\mathbf k$ and the curve $\mathbf r_2(t) = (1 + t)\,\mathbf i + t^2\,\mathbf j + t^3\,\mathbf k$ meet at $(1, 0, 0)$. At what angle do they intersect?

**10.** Reparametrize $\mathbf r(t) = e^t\,\mathbf i + e^t\sin t\,\mathbf j + e^t\cos t\,\mathbf k$ by arc length, measured from $(1, 0, 1)$ in the direction of increasing $t$.

**11.** For $\mathbf r(t) = \big\langle \tfrac13 t^3, \tfrac12 t^2, t\big\rangle$, find
(a) the unit tangent vector
(b) the unit normal vector
(c) the curvature

**12.** Compute the curvature of the ellipse $x = 3\cos t$, $y = 4\sin t$ at $(3, 0)$ and at $(0, 4)$.

**13.** Compute the curvature of $y = x^4$ at $(1, 1)$.

**14.** `[GRAPH]` Write an equation of the osculating circle of $y = x^4 - x^2$ at the origin, and graph the curve with that circle.

**15.** Write an equation of the osculating plane of $x = \sin 2t$, $y = t$, $z = \cos 2t$ at the point $(0, \pi, 1)$.

**16.** The figure shows a curve $C$ traced by a particle whose position at time $t$ is $\mathbf r(t)$.
(a) Draw a vector representing the particle's average velocity over $3 \le t \le 3.2$.
(b) Write an expression for $\mathbf v(3)$.
(c) Write an expression for the unit tangent vector $\mathbf T(3)$ and draw it.

> **Figure for Exercise 16 — A particle's path.** In the $xy$-plane, a wavy curve $C$ starts a little left of the $y$-axis near height $1.4$, crests just right of the axis, dips to a low point near $(1.3, 0.95)$, then climbs again to about height $1.45$ near $x = 2.8$; the label $C$ sits above the low stretch. Two position vectors leave the origin: $\mathbf r(3)$, ending on the descending part of $C$ near $(0.55, 1.3)$, and $\mathbf r(3.2)$, ending further along near $(1.24, 0.95)$. The $x$-axis has a tick at $1$, the $y$-axis a tick at $1$.

```plot
{ "title": "Exercise 16 — the curve C and position vectors r(3), r(3.2)", "width": 460, "height": 300,
  "xRange": [-0.5, 3], "yRange": [0, 1.8], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1.18 + 0.25*cos(2.2*x)", "domain": [-0.2, 2.8], "color": "#c2185b"}],
  "arrows": [{"from": [0, 0], "to": [0.55, 1.27], "color": "#1f9bd6", "label": "r(3)"},
             {"from": [0, 0], "to": [1.24, 0.951], "color": "#1f9bd6", "label": "r(3.2)"}],
  "annotations": [{"x": 2.0, "y": 1.35, "text": "C", "color": "#c2185b"}] }
```

**17.** A particle has position $\mathbf r(t) = t\ln t\,\mathbf i + t\,\mathbf j + e^{-t}\,\mathbf k$. Find its velocity, speed and acceleration.

**18.** A particle leaves the origin with initial velocity $\mathbf i - \mathbf j + 3\,\mathbf k$ and has acceleration $\mathbf a(t) = 6t\,\mathbf i + 12t^2\,\mathbf j - 6t\,\mathbf k$. Find its position function.

**19.** A shot is thrown at $45^\circ$ above the horizontal with initial speed $43$ ft/s, released $7$ ft above the ground.
(a) Where is it after 2 seconds?
(b) What is its maximum height?
(c) Where does it hit the ground?

**20.** Find the tangential and normal components of acceleration for a particle with position
$$\mathbf r(t) = t\,\mathbf i + 2t\,\mathbf j + t^2\,\mathbf k$$

**21.** A unit disk spins counterclockwise with constant angular speed $\omega$. A particle starts at the center and moves out along a fixed radius, its position at time $t \ge 0$ being $\mathbf r(t) = t\,\mathbf R(t)$, where
$$\mathbf R(t) = \cos\omega t\,\mathbf i + \sin\omega t\,\mathbf j$$
(a) Show that the particle's velocity is
$$\mathbf v = \cos\omega t\,\mathbf i + \sin\omega t\,\mathbf j + t\,\mathbf v_d$$
where $\mathbf v_d = \mathbf R'(t)$ is the velocity of a point on the rim of the disk.
(b) Show that the particle's acceleration is
$$\mathbf a = 2\,\mathbf v_d + t\,\mathbf a_d$$
where $\mathbf a_d = \mathbf R''(t)$ is the acceleration of a point on the rim. The extra term $2\mathbf v_d$ is the *Coriolis acceleration*, produced by the interplay between the disk's rotation and the particle's own motion (you can feel it by walking outward on a turning merry-go-round).
(c) Find the Coriolis acceleration of a particle moving on a rotating disk according to
$$\mathbf r(t) = e^{-t}\cos\omega t\,\mathbf i + e^{-t}\sin\omega t\,\mathbf j$$

**22.** Railway *transfer curves* join straight stretches of track. The train's acceleration should vary continuously, so that the force between train and track does too; by the tangential/normal decomposition of Section 13.4 this happens when the curvature varies continuously.
(a) To join the tracks $y = 1$ for $x \le 0$ and $y = \sqrt2 - x$ for $x \ge 1/\sqrt2$, one might try the circular arc $f(x) = \sqrt{1 - x^2}$, $0 < x < 1/\sqrt2$ (see the left figure). Show that
$$F(x) = \begin{cases} 1 & \text{if } x \le 0 \\ \sqrt{1 - x^2} & \text{if } 0 < x < 1/\sqrt2 \\ \sqrt2 - x & \text{if } x \ge 1/\sqrt2 \end{cases}$$
is continuous with continuous slope, yet its curvature jumps, so $f$ is a poor transfer curve.
(b) `[GRAPH]` Find a polynomial of degree five that serves as a transfer curve between $y = 0$ for $x \le 0$ and $y = x$ for $x \ge 1$. Could a fourth-degree polynomial do the job? Graph the joined function and compare it with the right figure.

> **Figure for Exercise 22 (left) — The circular-arc candidate $y = F(x)$.** The horizontal ray $y = 1$ for $x \le 0$, then the quarter-circle arc $y = \sqrt{1 - x^2}$ bending down to the point $(1/\sqrt2, 1/\sqrt2)$, then the line $y = \sqrt2 - x$ falling to the $x$-axis at $x = \sqrt2$. The $x$-axis is marked at $1/\sqrt2$, the $y$-axis at $1$. Slopes match at both joins, but curvature jumps from $0$ to $1$ and back.

```plot
{ "title": "Exercise 22(a) — y = F(x)", "width": 420, "height": 260,
  "xRange": [-1, 1.6], "yRange": [0, 1.3], "yStep": 1,
  "curves": [{"piecewise": [
      {"fn": "1", "domain": [-1, 0]},
      {"fn": "sqrt(1 - x*x)", "domain": [0, 0.70711]},
      {"fn": "sqrt(2) - x", "domain": [0.70711, 1.41421]}], "color": "#c2185b"}],
  "points": [{"x": 0.70711, "y": 0, "label": "1/√2"}],
  "annotations": [{"x": 0.25, "y": 1.15, "text": "y = F(x)", "color": "#c2185b"}] }
```

> **Figure for Exercise 22 (right) — A transfer curve.** The ray $y = 0$ along the negative $x$-axis, then a smooth S-shaped transfer curve rising from the origin to the point $(1, 1)$, then the line $y = x$ continuing up to the right. The joins are seamless: no corner and no jump in bending.

```plot
{ "title": "Exercise 22(b) — joining y = 0 to y = x", "width": 420, "height": 260,
  "xRange": [-1, 2], "yRange": [-0.2, 2], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "0", "domain": [-1, 0], "color": "#c2185b"},
             {"fn": "6*x^3 - 8*x^4 + 3*x^5", "domain": [0, 1], "color": "#c2185b"},
             {"fn": "x", "domain": [1, 2], "color": "#c2185b"}],
  "annotations": [{"x": -0.6, "y": 0.15, "text": "y = 0"}, {"x": 1.75, "y": 1.95, "text": "y = x"},
                  {"x": 1.25, "y": 0.6, "text": "transfer curve"}] }
```

---

## Study guide

The review set touches every section of the chapter. If time is short, these are the must-do problems:

- **2 and 6** — domain, limits, tangent lines and normal planes: the bookkeeping skills of 13.1–13.2 that every later problem assumes.
- **9** — the angle between curves is the angle between their tangent vectors; a clean test of whether you can find the right parameter value on each curve first.
- **10** — reparametrization by arc length: integrate the speed, solve for $t$ in terms of $s$, substitute. This is the one that most students skip and most exams include.
- **11 and 15** — the full $\mathbf T$, $\mathbf N$, $\mathbf B$, $\kappa$ machinery, and the osculating plane (normal vector $\mathbf B$).
- **12–14** — the three curvature formulas in action (parametric, $y = f(x)$, and the osculating circle with radius $1/\kappa$).
- **18 and 19** — integrating acceleration twice with initial conditions: the projectile model of 13.4.
- **20** — $a_T$ and $a_N$ via the dot and cross product formulas.
- **21** — worth doing for the physics: the Coriolis term is exactly the cross term in the product rule.
- **22** — counting conditions: matching value, slope and curvature at both ends gives six equations, which is why degree five is natural.

The True-False items 4, 9 and 12 hide the chapter's most common confusion: the size of $\mathbf r$, the size of $\mathbf r'$, and the direction of $\mathbf r'$ are three different things.

---

*End of the Chapter 13 Review. The chapter closes with Problems Plus on pp. 852–853.*
