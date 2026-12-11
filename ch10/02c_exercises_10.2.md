# Section 10.2 — Exercises

*Covers pp. 636–638 of the book (PDF pp. 664–666). Full set: Exercises 1–74. Stewart groups them by task (tangents, concavity, areas, arc length, surface area, then theory); I keep his groupings and numbering. Instructions are given in condensed form; the equations, intervals and points are exactly as in the book.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Slopes (Exercises 1–2)

**1–2.** Find $dy/dx$.

**1.** $x = t\sin t,\quad y = t^2 + t$

**2.** $x = 1/t,\quad y = \sqrt{t}\,e^{-t}$

## Tangent at a parameter value (Exercises 3–6)

**3–6.** Find an equation of the tangent line to the curve at the point given by the stated parameter value.

**3.** $x = t^4 + 1,\quad y = t^3 + t;\quad t = -1$

**4.** $x = t - t^{-1},\quad y = 1 + t^2;\quad t = 1$

**5.** `[HINT]` $x = e^{\sqrt t},\quad y = t - \ln t^2;\quad t = 1$

**6.** $x = \cos\theta + \sin 2\theta,\quad y = \sin\theta + \cos 2\theta;\quad \theta = 0$

## Two methods (Exercises 7–8)

**7–8.** Find an equation of the tangent at the given point in two ways: (a) keeping the parameter, (b) eliminating it first.

**7.** $x = 1 + \ln t,\quad y = t^2 + 2;\quad (1, 3)$

**8.** $x = \tan\theta,\quad y = \sec\theta;\quad (1, \sqrt2)$

## Tangents with a graph (Exercises 9–10)

**9–10.** `[GRAPH]` Find an equation of the tangent line(s) at the given point, then graph the curve together with the tangent(s).

**9.** `[GRAPH]` $x = 6\sin t,\quad y = t^2 + t;\quad (0, 0)$

**10.** `[GRAPH]` $x = \cos t + \cos 2t,\quad y = \sin t + \sin 2t;\quad (-1, 1)$

## Second derivatives and concavity (Exercises 11–16)

**11–16.** Find $dy/dx$ and $d^2y/dx^2$. For which $t$ is the curve concave upward?

**11.** `[HINT]` $x = 4 + t^2,\quad y = t^2 + t^3$

**12.** $x = t^3 - 12t,\quad y = t^2 - 1$

**13.** $x = t - e^t,\quad y = t + e^{-t}$

**14.** $x = t + \ln t,\quad y = t - \ln t$

**15.** $x = 2\sin t,\quad y = 3\cos t,\quad 0 < t < 2\pi$

**16.** $x = \cos 2t,\quad y = \cos t,\quad 0 < t < \pi$

## Horizontal and vertical tangents (Exercises 17–20)

**17–20.** Find the points where the tangent is horizontal or vertical. If you have a graphing device, use it to check.

**17.** $x = 10 - t^2,\quad y = t^3 - 12t$

**18.** $x = 2t^3 + 3t^2 - 12t,\quad y = 2t^3 + 3t^2 + 1$

**19.** $x = 2\cos\theta,\quad y = \sin 2\theta$

**20.** $x = \cos 3\theta,\quad y = 2\sin\theta$

## Extreme points (Exercises 21–22)

**21.** `[GRAPH]` Estimate from a graph the rightmost point of $x = t - t^6$, $y = e^t$; then find it exactly with calculus.

**22.** `[GRAPH]` Estimate from a graph the lowest point and the leftmost point of $x = t^4 - 2t$, $y = t + t^4$; then find them exactly.

## Viewing rectangles (Exercises 23–24)

**23–24.** `[GRAPH]` Graph the curve in a window that shows all its important features.

**23.** `[HINT]` `[GRAPH]` $x = t^4 - 2t^3 - 2t^2,\quad y = t^3 - t$

**24.** `[GRAPH]` $x = t^4 + 4t^3 - 8t^2,\quad y = 2t^2 - t$

## Self-crossings and special tangents (Exercises 25–30)

**25.** `[HINT]` Show that $x = \cos t$, $y = \sin t\cos t$ has two tangents at $(0,0)$, find their equations, and sketch the curve.

**26.** `[GRAPH]` Graph $x = \cos t - 2\cos 2t$, $y = \sin t - 2\sin 2t$ to find where it crosses itself, then find both tangent lines at that point.

**27.** (a) Find the slope of the tangent to the trochoid $x = r\theta - d\sin\theta$, $y = r - d\cos\theta$ in terms of $\theta$ (see Exercise 40 in Section 10.1).
(b) Show that if $d < r$, the trochoid has no vertical tangent.

**28.** (a) Find the slope of the tangent to the astroid $x = a\cos^3\theta$, $y = a\sin^3\theta$ in terms of $\theta$ (astroids appear in the Laboratory Project on p. 629).
(b) Where is the tangent horizontal or vertical?
(c) Where does the tangent have slope $1$ or $-1$?

**29.** Find the points on $x = 2t^3$, $y = 1 + 4t - t^2$ where the tangent line has slope $1$.

**30.** Find equations of the tangents to $x = 3t^2 + 1$, $y = 2t^3 + 1$ that pass through $(4, 3)$.

## Areas (Exercises 31–36)

**31.** `[HINT]` Use the parametrization $x = a\cos\theta$, $y = b\sin\theta$, $0 \le \theta \le 2\pi$, to find the area enclosed by an ellipse.

**32.** Find the area enclosed by the curve $x = t^2 - 2t$, $y = \sqrt t$ and the $y$-axis.

**33.** Find the area enclosed by the $x$-axis and the curve $x = 1 + e^t$, $y = t - t^2$.

**34.** Find the area of the region enclosed by the astroid $x = a\cos^3\theta$, $y = a\sin^3\theta$.

> **Figure — The astroid x = a cos³θ, y = a sin³θ (Exercise 34).** A four-pointed star with cusps at $(\pm a, 0)$ and $(0, \pm a)$; its four arcs curve inward toward the origin. Drawn with $a = 1$.

```plot
{ "title": "Exercise 34 — astroid (a = 1)", "width": 340, "height": 340, "xRange": [-1.3, 1.3], "yRange": [-1.3, 1.3], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"param": {"x": "cos(t)^3", "y": "sin(t)^3"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 2}],
  "annotations": [{"x": 1.12, "y": 0.12, "text": "a"}, {"x": -1.12, "y": 0.12, "text": "−a"}, {"x": 0.12, "y": 1.12, "text": "a"}, {"x": 0.15, "y": -1.12, "text": "−a"}] }
```

**35.** Find the area under one arch of the trochoid of Exercise 40 in Section 10.1, in the case $d < r$.

**36.** Let $\mathcal R$ be the region enclosed by the loop of the curve in Example 1.
(a) Find the area of $\mathcal R$.
(b) Find the volume of the solid obtained by rotating $\mathcal R$ about the $x$-axis.
(c) Find the centroid of $\mathcal R$.

## Arc length (Exercises 37–56)

**37–40.** Set up an integral for the length of the curve; then evaluate it with a calculator to four decimal places.

**37.** $x = t - t^2,\quad y = \tfrac43 t^{3/2},\quad 1 \le t \le 2$

**38.** $x = 1 + e^t,\quad y = t^2,\quad -3 \le t \le 3$

**39.** $x = t + \cos t,\quad y = t - \sin t,\quad 0 \le t \le 2\pi$

**40.** $x = \ln t,\quad y = \sqrt{t + 1},\quad 1 \le t \le 5$

**41–44.** Find the exact length of the curve.

**41.** `[HINT]` $x = 1 + 3t^2,\quad y = 4 + 2t^3,\quad 0 \le t \le 1$

**42.** $x = e^t + e^{-t},\quad y = 5 - 2t,\quad 0 \le t \le 3$

**43.** $x = \dfrac{t}{1 + t},\quad y = \ln(1 + t),\quad 0 \le t \le 2$

**44.** $x = 3\cos t - \cos 3t,\quad y = 3\sin t - \sin 3t,\quad 0 \le t \le \pi$

**45–47.** `[GRAPH]` Graph the curve and find its length.

**45.** `[HINT]` `[GRAPH]` $x = e^t\cos t,\quad y = e^t\sin t,\quad 0 \le t \le \pi$

**46.** `[GRAPH]` $x = \cos t + \ln\!\left(\tan\tfrac12 t\right),\quad y = \sin t,\quad \pi/4 \le t \le 3\pi/4$

**47.** `[GRAPH]` $x = e^t - t,\quad y = 4e^{t/2},\quad -8 \le t \le 3$

**48.** Find the length of the loop of $x = 3t - t^3$, $y = 3t^2$.

**49.** Estimate the length of $x = t - e^t$, $y = t + e^t$, $-6 \le t \le 6$, using Simpson's Rule with $n = 6$.

**50.** Exercise 43 in Section 10.1 derived the parametric equations $x = 2a\cot\theta$, $y = 2a\sin^2\theta$ for the witch of Maria Agnesi. Estimate the length of the arc $\pi/4 \le \theta \le \pi/2$ with Simpson's Rule, $n = 4$.

**51–52.** Find the distance traveled by a particle at $(x, y)$ over the given time interval, and compare it with the length of the curve.

**51.** $x = \sin^2 t,\quad y = \cos^2 t,\quad 0 \le t \le 3\pi$

**52.** $x = \cos^2 t,\quad y = \cos t,\quad 0 \le t \le 4\pi$

**53.** Show that the ellipse $x = a\sin\theta$, $y = b\cos\theta$, $a > b > 0$, has total length
$$L = 4a\int_0^{\pi/2}\sqrt{1 - e^2\sin^2\theta}\;d\theta,$$
where $e = c/a$ is the eccentricity and $c = \sqrt{a^2 - b^2}$.

**54.** Find the total length of the astroid $x = a\cos^3\theta$, $y = a\sin^3\theta$, $a > 0$.

**55.** `[CAS]` (a) Graph the epitrochoid
$$x = 11\cos t - 4\cos(11t/2), \qquad y = 11\sin t - 4\sin(11t/2).$$
Which parameter interval gives the whole curve?
(b) Use a CAS to approximate its length.

**56.** `[CAS]` Cornu's spiral is
$$x = C(t) = \int_0^t \cos(\pi u^2/2)\,du, \qquad y = S(t) = \int_0^t \sin(\pi u^2/2)\,du,$$
where $C$ and $S$ are the Fresnel functions of Chapter 5.
(a) Graph it. What happens as $t \to \infty$ and as $t \to -\infty$?
(b) Find the length of the spiral from the origin to the point with parameter value $t$.

## Surface area (Exercises 57–66)

**57–58.** Set up an integral for the area of the surface obtained by rotating the curve about the $x$-axis; then evaluate it with a calculator to four decimal places.

**57.** $x = 1 + te^t,\quad y = (t^2 + 1)e^t,\quad 0 \le t \le 1$

**58.** $x = \sin^2 t,\quad y = \sin 3t,\quad 0 \le t \le \pi/3$

**59–61.** Find the exact area of the surface obtained by rotating the curve about the $x$-axis.

**59.** $x = t^3,\quad y = t^2,\quad 0 \le t \le 1$

**60.** $x = 3t - t^3,\quad y = 3t^2,\quad 0 \le t \le 1$

**61.** `[HINT]` $x = a\cos^3\theta,\quad y = a\sin^3\theta,\quad 0 \le \theta \le \pi/2$

**62.** `[GRAPH]` Graph $x = 2\cos\theta - \cos 2\theta$, $y = 2\sin\theta - \sin 2\theta$. Find the area of the surface obtained by rotating it about the $x$-axis (use the graph to choose the right parameter interval).

**63.** Rotate the curve $x = t + t^3$, $y = t - \dfrac{1}{t^2}$, $1 \le t \le 2$, about the $x$-axis, and estimate the surface area to three decimal places with a calculator.

**64.** Rotate the arc of Exercise 50 about the $x$-axis and estimate the surface area with Simpson's Rule, $n = 4$.

**65–66.** Find the area of the surface obtained by rotating the curve about the $y$-axis.

**65.** `[HINT]` $x = 3t^2,\quad y = 2t^3,\quad 0 \le t \le 5$

**66.** $x = e^t - t,\quad y = 4e^{t/2},\quad 0 \le t \le 1$

## Theory and applications (Exercises 67–74)

**67.** Suppose $f'$ is continuous and $f'(t) \ne 0$ for $a \le t \le b$. Show that the curve $x = f(t)$, $y = g(t)$, $a \le t \le b$, can be written as $y = F(x)$. [Hint: show that $f^{-1}$ exists.]

**68.** For a curve that can be written $y = F(x)$, $a \le x \le b$, derive Formula 7 from Formula 8.2.5 using Formula 2.

**69.** The **curvature** of a curve at a point $P$ is
$$\kappa = \left|\frac{d\phi}{ds}\right|,$$
where $\phi$ is the angle of inclination of the tangent line at $P$ and $s$ is arc length. So $\kappa$ measures how fast the direction of the curve changes per unit length; it returns in Chapter 13.
(a) For $x = x(t)$, $y = y(t)$, derive
$$\kappa = \frac{|\dot x\ddot y - \ddot x\dot y|}{[\dot x^2 + \dot y^2]^{3/2}},$$
where dots are $t$-derivatives ($\dot x = dx/dt$, $\ddot x = d^2x/dt^2$, and likewise for $y$). [Hint: write $\phi = \tan^{-1}(dy/dx)$ and use Formula 2 to get $d\phi/dt$; then use the Chain Rule for $d\phi/ds$.]
(b) Treat $y = f(x)$ as the parametric curve $x = x$, $y = f(x)$ with parameter $x$, and show that (a) becomes
$$\kappa = \frac{|d^2y/dx^2|}{[1 + (dy/dx)^2]^{3/2}}.$$

> **Figure — The angle of inclination φ (Exercise 69).** An upward-curving curve with a point $P$ on it; the tangent line at $P$ meets the $x$-axis, and the angle $\phi$ it makes with the positive $x$-axis is marked. Drawn here with the curve $y = x^2/4$ and $P = (3, 2.25)$, where the tangent $y = 1.5x - 2.25$ meets the axis at $x = 1.5$.

```plot
{ "title": "Exercise 69 — tangent at P and its angle φ", "width": 400, "height": 300, "xRange": [-0.5, 4.5], "yRange": [-0.5, 4.5], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "x*x/4", "domain": [0, 4.2], "color": "#1f6fb2", "width": 2},
    {"fn": "1.5*x - 2.25", "domain": [1.2, 4.3], "color": "#b04a2f", "width": 1.4}
  ],
  "points": [{"x": 3, "y": 2.25, "label": "P"}],
  "annotations": [{"x": 2.0, "y": 0.25, "text": "φ", "color": "#b04a2f"}] }
```

**70.** (a) Use Exercise 69(b) to find the curvature of $y = x^2$ at $(1, 1)$.
(b) At what point does this parabola have maximum curvature?

**71.** Use Exercise 69(a) to find the curvature of the cycloid $x = \theta - \sin\theta$, $y = 1 - \cos\theta$ at the top of an arch.

**72.** (a) Show that a straight line has curvature $\kappa = 0$ at every point.
(b) Show that a circle of radius $r$ has curvature $\kappa = 1/r$ at every point.

**73.** A string is wound round a circle of radius $r$ and centre $O$, then unwound while kept taut; its free end $P$ traces the **involute** of the circle. If $P$ starts at $(r, 0)$ and $\theta$ is the angle shown in the figure, show that
$$x = r(\cos\theta + \theta\sin\theta), \qquad y = r(\sin\theta - \theta\cos\theta).$$

> **Figure — The involute of a circle (Exercise 73).** A circle of radius $r$ centred at $O$. The radius $OT$ makes angle $\theta$ with the positive $x$-axis; the unwound string runs from $T$ along the tangent to the end point $P$, and the segment $TP$ has length $r\theta$ (the arc that has been unwound). The involute spirals outward from $(r, 0)$. Drawn with $r = 1$, $\theta = 1$.

```plot
{ "title": "Exercise 73 — involute (r = 1, θ = 1)", "width": 400, "height": 360, "xRange": [-2, 2.5], "yRange": [-2, 2], "xStep": 1, "yStep": 1,
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#7a8597", "width": 1.4},
    {"param": {"x": "cos(t) + t*sin(t)", "y": "sin(t) - t*cos(t)"}, "t": [0, 2.2], "color": "#1f6fb2", "width": 2},
    {"data": [[0,0],[0.5403,0.8415],[1.3818,0.3012]], "mode": "line", "color": "#b04a2f", "width": 1.4}
  ],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 0.5403, "y": 0.8415, "label": "T"}, {"x": 1.3818, "y": 0.3012, "label": "P"}],
  "annotations": [{"x": 0.45, "y": 0.2, "text": "θ"}, {"x": 0.15, "y": 0.55, "text": "r"}] }
```

**74.** A cow is tied to a silo of radius $r$ by a rope just long enough to reach the opposite side of the silo. Find the area the cow can graze.

> **Figure — The cow and the silo (Exercise 74).** A shaded circular silo of radius $r$ seen from above, with the cow tethered at a point on its edge. The rope has length $\pi r$ (half the circumference), so on the far side of the silo the boundary of the grazing region is made of two arcs of the involute from Exercise 73. Drawn with $r = 1$; the tether point is at $(1, 0)$ and the half-disc of radius $\pi$ on the near side is outlined.

```plot
{ "title": "Exercise 74 — silo (r = 1) and grazing boundary", "width": 420, "height": 380, "xRange": [-3, 4.5], "yRange": [-3.5, 3.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[1,0],[0.924,0.383],[0.707,0.707],[0.383,0.924],[0,1],[-0.383,0.924],[-0.707,0.707],[-0.924,0.383],[-1,0],[-0.924,-0.383],[-0.707,-0.707],[-0.383,-0.924],[0,-1],[0.383,-0.924],[0.707,-0.707],[0.924,-0.383]], "color": "#7a8597", "opacity": 0.35}],
  "curves": [
    {"param": {"x": "1 + PI*cos(t)", "y": "PI*sin(t)"}, "t": [-1.5708, 1.5708], "color": "#1f6fb2", "width": 2},
    {"param": {"x": "cos(t) - (PI - t)*sin(t)", "y": "sin(t) + (PI - t)*cos(t)"}, "t": [0, 3.1416], "color": "#1f6fb2", "width": 2},
    {"param": {"x": "cos(t) - (PI - t)*sin(t)", "y": "-(sin(t) + (PI - t)*cos(t))"}, "t": [0, 3.1416], "color": "#1f6fb2", "width": 2}
  ],
  "points": [{"x": 1, "y": 0, "label": "tether"}] }
```

---

## Study guide

**Must-do list.**

- **5, 11, 17** — the core mechanics: $dy/dx = \dot y/\dot x$, the second derivative done the right way ($\frac{d}{dt}(dy/dx) \div \dot x$, not $\ddot y/\ddot x$), and where $\dot x$ or $\dot y$ vanish.
- **25 and 26** — self-crossing curves: find *all* $t$ that give the point, then one tangent per value of $t$ (the lesson of Example 1).
- **27(b), 28** — trochoid and astroid tangents; 28 has the $0/0$ cusps of Example 2.
- **31, 33, 34** — parametric area; pay attention to the direction of tracing and the sign of the result.
- **41, 42, 44** — exact arc length: in each, the expression under the root turns into a perfect square. Spotting that is the skill being tested.
- **51 or 52** — distance traveled versus length of the curve (Example 4's warning).
- **59, 61, 65** — surface area about each axis; 65 uses $2\pi x\,ds$.
- **69–72** — curvature: short derivations that prepare you directly for Section 13.3.

**If you are short on time:** 5, 11, 25, 31, 41, 51, 61, 65, 69. Together they cover every formula in the section.

**Common traps in this set.** Writing $d^2y/dx^2 = \ddot y/\ddot x$; using a parameter interval that traces the curve twice (51, 52, 62); forgetting that $\sqrt{a^2} = |a|$ when simplifying the integrand (44, 54, 61); and using $2\pi y$ instead of $2\pi x$ when the rotation is about the $y$-axis (65, 66).
