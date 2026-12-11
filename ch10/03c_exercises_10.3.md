# Section 10.3 — Exercises

*Covers pp. 647–649 of the book (PDF pp. 675–677). Full set: Exercises 1–84. Stewart groups them by task; I keep his groupings and numbering exactly, with the instructions restated in my own words and the mathematics as given.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Plotting points and finding other names (Exercises 1–2)

**1–2.** Plot each point from its polar coordinates. Then give two more polar names for the same point: one with $r > 0$ and one with $r < 0$.

**1.** (a) $(2, \pi/3)$  (b) $(1, -3\pi/4)$  (c) $(-1, \pi/2)$

**2.** (a) $(1, 7\pi/4)$  (b) $(-3, \pi/6)$  (c) $(1, -1)$

## Polar to Cartesian (Exercises 3–4)

**3–4.** Plot each point from its polar coordinates, then find its Cartesian coordinates.

**3.** (a) $(1, \pi)$  (b) $(2, -2\pi/3)$  (c) $(-2, 3\pi/4)$

**4.** (a) $(-\sqrt2, 5\pi/4)$  (b) $(1, 5\pi/2)$  (c) $(2, -7\pi/6)$

## Cartesian to polar (Exercises 5–6)

**5–6.** Each point is given in Cartesian coordinates.
(i) Find polar coordinates $(r, \theta)$ with $r > 0$ and $0 \le \theta < 2\pi$.
(ii) Find polar coordinates $(r, \theta)$ with $r < 0$ and $0 \le \theta < 2\pi$.

**5.** (a) $(2, -2)$  (b) $(-1, \sqrt3)$

**6.** (a) $(3\sqrt3, 3)$  (b) $(1, -2)$

## Regions described in polar coordinates (Exercises 7–12)

**7–12.** Sketch the set of points in the plane whose polar coordinates satisfy the stated conditions.

**7.** $1 \le r \le 2$

**8.** $r \ge 0, \quad \pi/3 \le \theta \le 2\pi/3$

**9.** $0 \le r < 4, \quad -\pi/2 \le \theta < \pi/6$

**10.** $2 < r \le 5, \quad 3\pi/4 < \theta < 5\pi/4$

**11.** `[HINT]` $2 < r < 3, \quad 5\pi/3 \le \theta \le 7\pi/3$

**12.** $r \ge 1, \quad \pi \le \theta \le 2\pi$

## Distance in polar coordinates (Exercises 13–14)

**13.** Compute the distance between the points whose polar coordinates are $(2, \pi/3)$ and $(4, 2\pi/3)$.

**14.** Derive a formula for the distance between the points with polar coordinates $(r_1, \theta_1)$ and $(r_2, \theta_2)$.

## Identifying curves via Cartesian equations (Exercises 15–20)

**15–20.** Convert to a Cartesian equation and use it to say what the curve is.

**15.** $r = 2$  **16.** $r\cos\theta = 1$

**17.** `[HINT]` $r = 3\sin\theta$  **18.** $r = 2\sin\theta + 2\cos\theta$

**19.** $r = \csc\theta$  **20.** $r = \tan\theta\sec\theta$

## Cartesian to polar equations (Exercises 21–26)

**21–26.** Write a polar equation for the curve with the given Cartesian equation.

**21.** $x = 3$  **22.** $x^2 + y^2 = 9$

**23.** $x = -y^2$  **24.** $x + y = 9$

**25.** `[HINT]` $x^2 + y^2 = 2cx$  **26.** $xy = 4$

## Polar or Cartesian? (Exercises 27–28)

**27–28.** For each curve described, decide whether a polar or a Cartesian equation describes it more simply, and then write that equation.

**27.** (a) The line through the origin at angle $\pi/6$ to the positive $x$-axis
(b) The vertical line through $(3, 3)$

**28.** (a) The circle of radius 5 centered at $(2, 3)$
(b) The circle of radius 4 centered at the origin

## Sketching polar curves (Exercises 29–48)

**29–48.** Sketch the curve with the given polar equation.

**29.** $\theta = -\pi/6$  **30.** $r^2 - 3r + 2 = 0$

**31.** $r = \sin\theta$  **32.** $r = -3\cos\theta$

**33.** $r = 2(1 - \sin\theta), \ \theta \ge 0$  **34.** $r = 1 - 3\cos\theta$

**35.** `[HINT]` $r = \theta, \ \theta \ge 0$  **36.** $r = \ln\theta, \ \theta \ge 1$

**37.** $r = 4\sin 3\theta$  **38.** $r = \cos 5\theta$

**39.** `[HINT]` $r = 2\cos 4\theta$  **40.** $r = 3\cos 6\theta$

**41.** $r = 1 - 2\sin\theta$  **42.** $r = 2 + \sin\theta$

**43.** $r^2 = 9\sin 2\theta$  **44.** $r^2 = \cos 4\theta$

**45.** $r = 2\cos(3\theta/2)$  **46.** $r^2\theta = 1$

**47.** $r = 1 + 2\cos 2\theta$  **48.** $r = 1 + 2\cos(\theta/2)$

## From an $r$-versus-$\theta$ graph to the polar curve (Exercises 49–50)

**49–50.** Each figure graphs $r$ as a function of $\theta$ in Cartesian axes. Use it to sketch the polar curve, as in Examples 7 and 8.

**49.** `[HINT]`

> **Figure (Exercise 49) — $r$ against $\theta$.** Axes $\theta$ (ticks $\pi$, $2\pi$) and $r$ (ticks 1, 2). The graph starts at $r = 0$ when $\theta = 0$, rises to a maximum of 2 near $\theta = \pi/2$, returns to 0 at $\theta = \pi$, rises to 2 again near $3\pi/2$ and comes back to 0 at $2\pi$; $r$ is never negative. (It has the shape of $1 - \cos 2\theta$.)

```plot
{ "title": "Exercise 49 — r as a function of θ", "width": 460, "height": 240, "xRange": [0, 6.6], "yRange": [-0.3, 2.4],
  "xStep": 3.1416, "yStep": 1, "xLabel": "θ", "yLabel": "r",
  "curves": [{"fn": "1 - cos(2*x)", "domain": [0, 6.2832]}] }
```

**50.**

> **Figure (Exercise 50) — $r$ against $\theta$.** Axes $\theta$ (ticks $\pi$, $2\pi$) and $r$ (ticks $2$, $-2$). The graph starts at $r = 2$ when $\theta = 0$, decreases through 0 a little before $\theta = \pi/2$, reaches a minimum of $-2$ a little before $\theta = \pi$, climbs back to 0 around $\theta = 3\pi/2$, levels off briefly near 0, and then rises to 2 at $\theta = 2\pi$. The curve below is drawn through points read from the book's figure.

```plot
{ "title": "Exercise 50 — r as a function of θ (traced)", "width": 460, "height": 260, "xRange": [0, 6.6], "yRange": [-2.4, 2.4],
  "xStep": 3.1416, "yStep": 2, "xLabel": "θ", "yLabel": "r",
  "curves": [{"data": [[0, 2], [0.4, 1.8], [0.8, 1.1], [1.25, 0], [1.7, -1.1], [2.2, -1.9], [2.55, -2], [3, -1.6], [3.6, -0.8], [4.2, -0.15], [4.7, 0], [5.1, 0.1], [5.5, 0.6], [5.9, 1.4], [6.28, 2]], "mode": "line"}] }
```

## Asymptotes and special curves (Exercises 51–54)

**51.** The curve $r = 4 + 2\sec\theta$ is called a **conchoid**. Show that $x = 2$ is a vertical asymptote by proving that $\lim_{r \to \pm\infty} x = 2$. Then use this to help you sketch the curve.

**52.** The curve $r = 2 - \csc\theta$ is also a conchoid. Show that $y = -1$ is a horizontal asymptote by proving $\lim_{r \to \pm\infty} y = -1$, and use this to help sketch the curve.

**53.** The curve $r = \sin\theta\tan\theta$ is the **cissoid of Diocles**. Prove that $x = 1$ is a vertical asymptote and that the whole curve lies in the strip $0 \le x < 1$. Use both facts in sketching it.

**54.** Sketch the curve $(x^2 + y^2)^3 = 4x^2y^2$.

## Limaçons, revisited (Exercise 55)

**55.** `[HINT]` (a) The pictures in Example 11 suggest that $r = 1 + c\sin\theta$ has an inner loop exactly when $|c| > 1$. Prove it, and determine the $\theta$-values that produce the inner loop.
(b) Figure 19 suggests that the dimple disappears at $c = \tfrac12$. Prove this.

## Matching equations and graphs (Exercise 56)

**56.** Pair each polar equation with one of the graphs I–VI, explaining your reasoning. (Do it without a graphing device.)
(a) $r = \sqrt\theta, \ 0 \le \theta \le 16\pi$  (b) $r = \theta^2, \ 0 \le \theta \le 16\pi$
(c) $r = \cos(\theta/3)$  (d) $r = 1 + 2\cos\theta$
(e) $r = 2 + \sin 3\theta$  (f) $r = 1 + 2\sin 3\theta$

> **Figure (Exercise 56) — Graphs I–VI.** I: three broad rounded lobes, all well away from the pole. II: a spiral whose turns are packed tightly near the center and spread apart farther out. III: a large rounded loop with a small inner loop on its right side. IV: three lobes, each containing a small loop, all passing through the pole. V: a spiral whose turns are spread near the center and crowd together farther out. VI: a large closed curve with a small loop near its left side. The six graphs are drawn below with their labels only, so the matching is still yours to do.

```plot
{ "title": "Graph I", "width": 300, "height": 300, "xRange": [-3.2, 3.2], "yRange": [-3.2, 3.2], "xStep": 1, "yStep": 1,
  "curves": [{"polar": "2 + sin(3*t)", "t": [0, 6.2832]}] }
```

```plot
{ "title": "Graph II", "width": 300, "height": 300, "xRange": [-2600, 2600], "yRange": [-2600, 2600], "xStep": 1000, "yStep": 1000,
  "curves": [{"polar": "t*t", "t": [0, 50.27]}] }
```

```plot
{ "title": "Graph III", "width": 300, "height": 300, "xRange": [-1.5, 3.3], "yRange": [-2.4, 2.4], "xStep": 1, "yStep": 1,
  "curves": [{"polar": "1 + 2*cos(t)", "t": [0, 6.2832]}] }
```

```plot
{ "title": "Graph IV", "width": 300, "height": 300, "xRange": [-3.2, 3.2], "yRange": [-3.2, 3.2], "xStep": 1, "yStep": 1,
  "curves": [{"polar": "1 + 2*sin(3*t)", "t": [0, 6.2832]}] }
```

```plot
{ "title": "Graph V", "width": 300, "height": 300, "xRange": [-7.5, 7.5], "yRange": [-7.5, 7.5], "xStep": 2, "yStep": 2,
  "curves": [{"polar": "sqrt(t)", "t": [0, 50.27]}] }
```

```plot
{ "title": "Graph VI", "width": 300, "height": 300, "xRange": [-1.2, 1.2], "yRange": [-1.2, 1.2], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"polar": "cos(t/3)", "t": [0, 18.85]}] }
```

## Slopes of tangent lines (Exercises 57–62)

**57–62.** Find the slope of the tangent line to the polar curve at the point given by the stated value of $\theta$.

**57.** $r = 2\sin\theta, \ \theta = \pi/6$  **58.** $r = 2 - \sin\theta, \ \theta = \pi/3$

**59.** `[HINT]` $r = 1/\theta, \ \theta = \pi$  **60.** $r = \cos(\theta/3), \ \theta = \pi$

**61.** $r = \cos 2\theta, \ \theta = \pi/4$  **62.** $r = 1 + 2\cos\theta, \ \theta = \pi/3$

## Horizontal and vertical tangents (Exercises 63–68)

**63–68.** Locate the points of the curve where the tangent line is horizontal or vertical.

**63.** `[HINT]` $r = 3\cos\theta$  **64.** $r = 1 - \sin\theta$

**65.** $r = 1 + \cos\theta$  **66.** $r = e^\theta$

**67.** $r = 2 + \sin\theta$  **68.** $r^2 = \sin 2\theta$

## Circles and orthogonal curves (Exercises 69–70)

**69.** `[HINT]` Prove that $r = a\sin\theta + b\cos\theta$, with $ab \ne 0$, is a circle, and find its center and radius.

**70.** Prove that the circles $r = a\sin\theta$ and $r = a\cos\theta$ meet at right angles.

## Graphing with technology (Exercises 71–76)

**71–76.** `[GRAPH]` Graph the polar curve with a graphing device, choosing a $\theta$-interval long enough to produce the whole curve.

**71.** `[GRAPH]` $r = 1 + 2\sin(\theta/2)$ (nephroid of Freeth)

**72.** `[GRAPH]` $r = \sqrt{1 - 0.8\sin^2\theta}$ (hippopede)

**73.** `[GRAPH]` $r = e^{\sin\theta} - 2\cos(4\theta)$ (butterfly curve)

**74.** `[GRAPH]` $r = \sin^2(4\theta) + \cos(4\theta)$

**75.** `[GRAPH]` $r = 2 - 5\sin(\theta/6)$

**76.** `[GRAPH]` $r = \cos(\theta/2) + \cos(\theta/3)$

## Families and investigations (Exercises 77–82)

**77.** `[GRAPH]` Compare the graphs of $r = 1 + \sin(\theta - \pi/6)$ and $r = 1 + \sin(\theta - \pi/3)$ with that of $r = 1 + \sin\theta$. More generally, what is the relationship between the graph of $r = f(\theta - \alpha)$ and the graph of $r = f(\theta)$?

**78.** `[GRAPH]` Estimate from a graph the $y$-coordinate of the highest points of $r = \sin 2\theta$, then find the exact value with calculus.

**79.** `[GRAPH]` (a) Explore the curves $r = \sin n\theta$ for positive integers $n$. How does the number of loops depend on $n$?
(b) What changes if the equation is $r = |\sin n\theta|$ instead?

**80.** `[GRAPH]` Consider the family $r = 1 + c\sin n\theta$, with $c$ real and $n$ a positive integer. Describe how the graph changes as $n$ increases and as $c$ varies, and support your conclusions with enough graphs of family members.

**81.** `[GRAPH]` Consider the family
$$r = \frac{1 - a\cos\theta}{1 + a\cos\theta}.$$
Describe how the graph changes with $a$; in particular, identify the transitional values of $a$ at which the basic shape changes.

**82.** `[GRAPH]` Giovanni Cassini (1625–1712) studied the curves
$$r^4 - 2c^2r^2\cos 2\theta + c^4 - a^4 = 0,$$
with $a$ and $c$ positive constants, now called the **ovals of Cassini** (although only some of them are oval; Cassini proposed them as an alternative to Kepler's ellipses for planetary orbits). Explore the range of shapes. In particular, what relation between $a$ and $c$ makes the curve break into two pieces?

## The angle between tangent and radius (Exercises 83–84)

**83.** Let $P$ be a point other than the origin on $r = f(\theta)$, and let $\psi$ be the angle between the tangent line at $P$ and the radial line $OP$. Show that
$$\tan\psi = \frac{r}{dr/d\theta}.$$
[Hint: In the figure, $\psi = \phi - \theta$.]

> **Figure (Exercise 83) — Tangent angle and radial angle.** A curve $r = f(\theta)$ and a point $P$ on it; the radial segment from the origin $O$ to $P$ making angle $\theta$ with the polar axis; the tangent line at $P$ making angle $\phi$ with the horizontal; and the angle $\psi$ at $P$ between the radial line and the tangent line, so that $\psi = \phi - \theta$.

```plot
{ "title": "Exercise 83 — ψ = φ − θ", "width": 420, "height": 340, "xRange": [-0.5, 3.5], "yRange": [-0.5, 2.8],
  "xStep": 1, "yStep": 1,
  "curves": [{"polar": "1.5*exp(t)", "t": [0.05, 0.8], "label": "r = f(θ)"},
             {"fn": "0.872 + (x - 2.061)*2.43", "domain": [1.6, 2.5], "color": "#1f6fb2"},
             {"fn": "0.4228*x", "domain": [0, 2.4], "color": "#888"}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 2.061, "y": 0.872, "label": "P"}],
  "annotations": [{"x": 0.6, "y": 0.1, "text": "θ"}, {"x": 1.95, "y": 1.15, "text": "ψ"}, {"x": 1.85, "y": 0.15, "text": "φ"}] }
```

**84.** (a) Using Exercise 83, show that on the curve $r = e^\theta$ the tangent line and the radial line always meet at angle $\psi = \pi/4$.
(b) `[GRAPH]` Illustrate (a) by graphing the curve together with its tangent lines at $\theta = 0$ and $\theta = \pi/2$.
(c) Prove that if a polar curve $r = f(\theta)$ meets every radial line at a constant angle, then it must have the form $r = Ce^{k\theta}$ for constants $C$ and $k$.

---

## Study guide

**Must-do core (about 25 problems).**
- **Coordinates:** 1, 3, 5 (the quadrant check in 5(b) is the classic trap), 9 and 11 (regions), 14 (law of cosines in polar form, used again later).
- **Converting equations:** 17, 18, 19, 21, 25. Every one is "multiply by $r$" or "substitute $x = r\cos\theta$, $y = r\sin\theta$."
- **Sketching:** 31, 33, 34, 35, 37, 39, 41, 43 (roses, cardioids, limaçons with loops, the spiral, a lemniscate), plus 49–50 to master the $r$-versus-$\theta$ method of Examples 7–8.
- **Tangents:** 57, 59, 61, 63, 65, 68. Use Equation 3 and be careful when $dx/d\theta$ and $dy/d\theta$ vanish together.
- **Proof:** 55 (limaçon thresholds) and 69 (a polar circle through the pole).

**If you have time.** 51–53 (asymptotes in polar form), 56 (pure reasoning about growth of $r$), 70, and 83–84: the angle $\psi$ formula explains why the logarithmic spiral $r = e^\theta$ looks the same at every scale, the shape of nautilus shells and of equiangular paths.

**Technology set.** 71–76 train the skill from Example 10 (choosing the right $\theta$-interval); 79–82 are open-ended family explorations, good preparation for any work where you study how a model behaves as a parameter changes.
