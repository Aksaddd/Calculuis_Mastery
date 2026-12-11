# Section 13.3 — Exercises

*Covers pp. 836–838 of the book (PDF pp. 864–866). Full set: Exercises 1–60. Stewart groups them by task; I keep his groupings and numbering exactly, with the instructions stated briefly in my own words and the mathematical data as given.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Length of a curve (Exercises 1–12)

**1–6.** Find the length of the curve.

**1.** $\mathbf r(t) = \langle 2\sin t,\ 5t,\ 2\cos t\rangle, \quad -10 \le t \le 10$

**2.** $\mathbf r(t) = \langle 2t,\ t^2,\ \tfrac13 t^3\rangle, \quad 0 \le t \le 1$

**3.** `[HINT]` $\mathbf r(t) = \sqrt2\,t\,\mathbf i + e^t\,\mathbf j + e^{-t}\,\mathbf k, \quad 0 \le t \le 1$

**4.** $\mathbf r(t) = \cos t\,\mathbf i + \sin t\,\mathbf j + \ln\cos t\,\mathbf k, \quad 0 \le t \le \pi/4$

**5.** `[HINT]` $\mathbf r(t) = \mathbf i + t^2\,\mathbf j + t^3\,\mathbf k, \quad 0 \le t \le 1$

**6.** $\mathbf r(t) = 12t\,\mathbf i + 8t^{3/2}\,\mathbf j + 3t^2\,\mathbf k, \quad 0 \le t \le 1$

**7–9.** Find the length of the curve to four decimal places, approximating the integral with a calculator.

**7.** $\mathbf r(t) = \langle \sqrt t,\ t,\ t^2\rangle, \quad 1 \le t \le 4$

**8.** $\mathbf r(t) = \langle t,\ \ln t,\ t\ln t\rangle, \quad 1 \le t \le 2$

**9.** $\mathbf r(t) = \langle \sin t,\ \cos t,\ \tan t\rangle, \quad 0 \le t \le \pi/4$

**10.** `[GRAPH]` Graph the curve $x = \sin t$, $y = \sin 2t$, $z = \sin 3t$ and find its total length to four decimal places.

**11.** The curve $C$ is where the parabolic cylinder $x^2 = 2y$ meets the surface $3z = xy$. Find the exact length of $C$ from the origin to $(6, 18, 36)$.

**12.** To four decimal places, find the length of the curve in which the cylinder $4x^2 + y^2 = 4$ meets the plane $x + y + z = 2$.

## Reparametrizing by arc length (Exercises 13–16)

**13–14.** Reparametrize the curve with respect to arc length, measured from the point where $t = 0$ in the direction of increasing $t$.

**13.** $\mathbf r(t) = 2t\,\mathbf i + (1 - 3t)\,\mathbf j + (5 + 4t)\,\mathbf k$

**14.** $\mathbf r(t) = e^{2t}\cos 2t\,\mathbf i + 2\,\mathbf j + e^{2t}\sin 2t\,\mathbf k$

**15.** Starting at $(0, 0, 3)$, you travel 5 units along the curve $x = 3\sin t$, $y = 4t$, $z = 3\cos t$ in the positive direction. Where do you end up?

**16.** Reparametrize
$$\mathbf r(t) = \left(\frac{2}{t^2 + 1} - 1\right)\mathbf i + \frac{2t}{t^2 + 1}\,\mathbf j$$
by arc length measured from $(1, 0)$ in the direction of increasing $t$. Simplify the result as far as possible. What does it tell you about the curve?

## Unit tangent, unit normal and curvature (Exercises 17–29)

**17–20.** (a) Find the unit tangent and unit normal vectors $\mathbf T(t)$ and $\mathbf N(t)$. (b) Find the curvature with Formula 9.

**17.** `[HINT]` $\mathbf r(t) = \langle 2\sin t,\ 5t,\ 2\cos t\rangle$

**18.** $\mathbf r(t) = \langle t^2,\ \sin t - t\cos t,\ \cos t + t\sin t\rangle, \quad t > 0$

**19.** $\mathbf r(t) = \langle \sqrt2\,t,\ e^t,\ e^{-t}\rangle$

**20.** $\mathbf r(t) = \langle t,\ \tfrac12 t^2,\ t^2\rangle$

**21–23.** Find the curvature with Theorem 10.

**21.** $\mathbf r(t) = t^2\,\mathbf i + t\,\mathbf k$

**22.** $\mathbf r(t) = t\,\mathbf i + t\,\mathbf j + (1 + t^2)\,\mathbf k$

**23.** $\mathbf r(t) = 3t\,\mathbf i + 4\sin t\,\mathbf j + 4\cos t\,\mathbf k$

**24.** Find the curvature of $\mathbf r(t) = \langle e^t\cos t,\ e^t\sin t,\ t\rangle$ at $(1, 0, 0)$.

**25.** Find the curvature of $\mathbf r(t) = \langle t,\ t^2,\ t^3\rangle$ at $(1, 1, 1)$.

**26.** `[GRAPH]` Graph the curve
$$x = t \qquad y = 4t^{3/2} \qquad z = -t^2$$
and find its curvature at $(1, 4, -1)$.

**27–29.** Find the curvature with Formula 11.

**27.** $y = 2x - x^2$

**28.** $y = \cos x$

**29.** $y = 4x^{5/2}$

## Where is the curvature largest? (Exercises 30–39)

**30–31.** Find the point of maximum curvature, and describe the curvature as $x \to \infty$.

**30.** $y = \ln x$

**31.** `[HINT]` $y = e^x$

**32.** Find an equation of a parabola with curvature 4 at the origin.

**33.** `[HINT]` (a) For the curve $C$ in the figure, is the curvature larger at $P$ or at $Q$? Explain. (b) Estimate the curvature at $P$ and at $Q$ by sketching osculating circles there.

> **Figure for Exercise 33 — The curve C.** In the $xy$-plane (tick marks at $x = 1$ and $y = 1$), the curve $C$ starts near $(-0.2, 1.5)$, dips very slightly, rises to a rounded peak $P$ at about $(1.3, 2.25)$, falls to a broad, shallow trough $Q$ at about $(3.4, 0.6)$, then climbs steeply to the upper right.

```plot
{ "title": "Exercise 33 — The curve C with points P and Q", "width": 480, "height": 300, "xRange": [-0.5, 5.3], "yRange": [0, 3], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[-0.2,1.5],[0,1.42],[0.3,1.46],[0.6,1.75],[0.9,2.08],[1.3,2.25],[1.7,2.05],[2.2,1.4],[2.7,0.88],[3.1,0.64],[3.4,0.58],[3.8,0.64],[4.2,0.92],[4.6,1.5],[4.85,2.1],[5.0,2.7]], "mode": "line", "color": "#c0307a"}],
  "points": [{"x": 1.3, "y": 2.25, "label": "P"}, {"x": 3.4, "y": 0.58, "label": "Q"}],
  "annotations": [{"x": 4.65, "y": 2.6, "text": "C"}] }
```

**34–35.** `[GRAPH]` Graph the curve and its curvature function $\kappa(x)$ on the same screen. Does $\kappa$ look the way you expect?

**34.** $y = x^4 - 2x^2$

**35.** $y = x^{-2}$

**36–37.** Each figure shows two graphs, $a$ and $b$: one is a curve $y = f(x)$, the other its curvature function $y = \kappa(x)$. Decide which is which and justify your choice.

**36.**

> **Figure for Exercise 36 — Graphs a and b.** Over a symmetric $x$-interval: graph $b$ is a broad, low bump centred on the $y$-axis; graph $a$ has a tall narrow spike at $x = 0$, drops to touch zero on either side, rises into small humps, and climbs again toward the ends of the window.

```plot
{ "title": "Exercise 36 — Which graph is f and which is κ?", "width": 460, "height": 280, "xRange": [-3, 3], "yRange": [0, 1.3], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "abs(0.6*(4*x*x - 2)*exp(-x*x))/pow(1 + pow(1.2*x*exp(-x*x), 2), 1.5)", "color": "#c0307a"}, {"fn": "0.6*exp(-x*x)", "color": "#1f9bd1"}],
  "annotations": [{"x": -0.45, "y": 1.15, "text": "a", "color": "#c0307a"}, {"x": 0.9, "y": 0.45, "text": "b", "color": "#1f9bd1"}] }
```

**37.** `[HINT]`

> **Figure for Exercise 37 — Graphs a and b.** Over one arch on the positive $x$-axis: both graphs rise from 0 to the same maximum height at the same $x$ and come back down; $a$ is a wide rounded arch, $b$ a narrower arch inside it, flat (tangent to the axis) at both ends.

```plot
{ "title": "Exercise 37 — Which graph is f and which is κ?", "width": 460, "height": 280, "xRange": [0, 3.3], "yRange": [0, 1.2], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "sin(x)", "domain": [0, 3.1416], "color": "#c0307a"}, {"fn": "sin(x)/pow(1 + cos(x)*cos(x), 1.5)", "domain": [0, 3.1416], "color": "#1f9bd1"}],
  "annotations": [{"x": 2.65, "y": 0.75, "text": "a", "color": "#c0307a"}, {"x": 2.0, "y": 0.45, "text": "b", "color": "#1f9bd1"}] }
```

**38.** `[CAS]` (a) Graph $\mathbf r(t) = \langle \sin 3t,\ \sin 2t,\ \sin 3t\rangle$. At how many points does the curvature appear to have a local or absolute maximum? (b) With a CAS, find and graph the curvature function. Does it agree with your answer to (a)?

**39.** `[CAS]` The curve $\mathbf r(t) = \langle t - \tfrac32\sin t,\ 1 - \tfrac32\cos t,\ t\rangle$ is drawn in Figure 12(b) of Section 13.1. Guess where its curvature is largest, then find and graph the curvature function with a CAS. For which $t$ is the curvature largest?

## Curvature of plane parametric curves (Exercises 40–42)

**40.** From Theorem 10, show that the plane parametric curve $x = f(t)$, $y = g(t)$ has curvature
$$\kappa = \frac{|\dot x\ddot y - \dot y\ddot x|}{\left[\dot x^2 + \dot y^2\right]^{3/2}}$$
where dots denote derivatives with respect to $t$ ($\dot x = dx/dt$, $\ddot x = d^2x/dt^2$, and likewise for $y$).

**41–42.** Find the curvature with the formula of Exercise 40.

**41.** $x = e^t\cos t, \quad y = e^t\sin t$

**42.** $x = 1 + t^3, \quad y = t + t^2$

## TNB frame, normal and osculating planes, osculating circles (Exercises 43–50)

**43–44.** Find $\mathbf T$, $\mathbf N$ and $\mathbf B$ at the given point.

**43.** `[HINT]` $\mathbf r(t) = \langle t^2,\ \tfrac23 t^3,\ t\rangle, \quad (1, \tfrac23, 1)$

**44.** $\mathbf r(t) = \langle \cos t,\ \sin t,\ \ln\cos t\rangle, \quad (1, 0, 0)$

**45–46.** Find equations of the normal plane and the osculating plane at the given point.

**45.** $x = 2\sin 3t,\ y = t,\ z = 2\cos 3t; \quad (0, \pi, -2)$

**46.** $x = t,\ y = t^2,\ z = t^3; \quad (1, 1, 1)$

**47.** `[GRAPH]` Find equations of the osculating circles of the ellipse $9x^2 + 4y^2 = 36$ at $(2, 0)$ and $(0, 3)$. Graph the ellipse and both circles together.

**48.** `[GRAPH]` Find equations of the osculating circles of the parabola $y = \tfrac12 x^2$ at $(0, 0)$ and $(1, \tfrac12)$. Graph both circles and the parabola together.

**49.** `[HINT]` At which point of $x = t^3$, $y = 3t$, $z = t^4$ is the normal plane parallel to $6x + 6y - 8z = 1$?

**50.** `[CAS]` Does the curve of Exercise 49 have a point where the osculating plane is parallel to $x + y + z = 1$? (A CAS helps with the differentiation, simplification and cross product.)

## Torsion and the Frenet–Serret formulas (Exercises 51–58)

**51.** `[HINT]` Show that curvature, unit tangent and unit normal are related by
$$\frac{d\mathbf T}{ds} = \kappa\,\mathbf N .$$

**52.** For a plane curve, let $\phi$ be the angle between $\mathbf T$ and $\mathbf i$ (the inclination of the tangent line). Show that $\kappa = |d\phi/ds|$. (So this section's definition agrees with the plane-curve definition of Exercise 69 in Section 10.2.)

**53.** (a) Show that $d\mathbf B/ds \perp \mathbf B$. (b) Show that $d\mathbf B/ds \perp \mathbf T$. (c) Conclude from (a) and (b) that $d\mathbf B/ds = -\tau(s)\,\mathbf N$ for some scalar $\tau(s)$, the **torsion** of the curve (it measures how much the curve twists). (d) Show that a plane curve has $\tau(s) = 0$.

**54.** The **Frenet–Serret formulas**, basic in differential geometry, are

1. $d\mathbf T/ds = \kappa\,\mathbf N$
2. $d\mathbf N/ds = -\kappa\,\mathbf T + \tau\,\mathbf B$
3. $d\mathbf B/ds = -\tau\,\mathbf N$

where $s$ is arc length, $\kappa$ curvature and $\tau$ torsion. Formula 1 is Exercise 51 and Formula 3 is Exercise 53. Using $\mathbf N = \mathbf B \times \mathbf T$, derive Formula 2 from Formulas 1 and 3.

**55.** Prove the following with the Frenet–Serret formulas (primes are $t$-derivatives; begin as in the proof of Theorem 10).
(a) $\mathbf r'' = s''\,\mathbf T + \kappa(s')^2\,\mathbf N$
(b) $\mathbf r' \times \mathbf r'' = \kappa(s')^3\,\mathbf B$
(c) $\mathbf r''' = [s''' - \kappa^2(s')^3]\,\mathbf T + [3\kappa s's'' + \kappa'(s')^2]\,\mathbf N + \kappa\tau(s')^3\,\mathbf B$
(d) $\displaystyle \tau = \frac{(\mathbf r' \times \mathbf r'')\cdot\mathbf r'''}{|\mathbf r' \times \mathbf r''|^2}$

**56.** Show that the helix $\mathbf r(t) = \langle a\cos t,\ a\sin t,\ bt\rangle$, with $a, b > 0$ constants, has constant curvature and constant torsion. (Use Exercise 55(d).)

**57.** Find the torsion of $\mathbf r(t) = \langle t,\ \tfrac12 t^2,\ \tfrac13 t^3\rangle$ with the formula of Exercise 55(d).

**58.** Find the curvature and torsion of $x = \sinh t$, $y = \cosh t$, $z = t$ at $(0, 1, 0)$.

## Applications (Exercises 59–60)

**59.** DNA is a double helix (Figure 3, p. 819). Each strand has radius about 10 Å ($1\text{ Å} = 10^{-8}$ cm), rises about 34 Å per full turn, and makes about $2.9 \times 10^8$ full turns. Estimate the length of each strand.

**60.** Design a smooth transition between two straight railway tracks: the old track runs along the negative $x$-axis and must join a track along $y = 1$ for $x \ge 1$.
(a) Find a degree-5 polynomial $P(x)$ so that
$$F(x) = \begin{cases} 0 & \text{if } x \le 0 \\ P(x) & \text{if } 0 < x < 1 \\ 1 & \text{if } x \ge 1 \end{cases}$$
is continuous with continuous slope and continuous curvature.
(b) `[GRAPH]` Graph $F$.

---

## Study guide

**Must-do:**

- **1, 3, 6** — arc length integrals designed so the radicand is a perfect square; spotting that is the whole skill.
- **13, 15** — the arc length reparametrization recipe; 15 shows what it is *for* ("walk 5 units and say where you are").
- **17, 23** — one full $\mathbf T$, $\mathbf N$, $\kappa$ computation by Formula 9, and the same answer type by Theorem 10.
- **25, 27, 30** — Theorem 10 at a point, Formula 11, and a maximum-curvature optimization.
- **33, 36, 37** — reading curvature off a picture: tight bends mean large $\kappa$, inflection points mean $\kappa = 0$, and $\kappa$ is never negative.
- **43, 45, 47** — TNB frame, the two planes (normal plane ⟂ $\mathbf T$; osculating plane ⟂ $\mathbf B$) and osculating circles (radius $1/\kappa$, center along $\mathbf N$).
- **51, 53, 54** — the Frenet–Serret formulas; worth doing if you will meet differential geometry, robotics or path planning.

**Then:** 40 (the plane parametric curvature formula, useful for Chapter 10 curves), 49 (normal plane via $\mathbf r'$), 56–57 (torsion), and 60 — a genuine engineering design problem where curvature continuity is the point (a jump in curvature is a jolt in sideways acceleration).

**Common traps:** forgetting that the arc length integrand is $|\mathbf r'|$, not $\mathbf r'$; normalizing $\mathbf T'$ but forgetting that $\mathbf T'$ itself already contains the factor from $1/|\mathbf r'|$; using a parameter interval that traces the curve more than once (Exercise 10: find the period first).
