# Chapter 10 Review — Exercises

*Covers pp. 670–671 of the book (PDF pp. 698–699). Full set: Review Exercises 1–57. I keep Stewart's grouping and numbering. Each problem is stated with all of its mathematics, and the instructions are written in my own words.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (None in this review set.)
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Parametric curves: sketching and eliminating the parameter (Exercises 1–6)

**1–4.** Sketch each parametric curve, then eliminate the parameter to obtain its Cartesian equation.

**1.** $x = t^2 + 4t,\quad y = 2 - t,\quad -4 \le t \le 1$

**2.** $x = 1 + e^{2t},\quad y = e^t$

**3.** $x = \cos\theta,\quad y = \sec\theta,\quad 0 \le \theta < \pi/2$

**4.** $x = 2\cos\theta,\quad y = 1 + \sin\theta$

**5.** Give three different parametrizations of the curve $y = \sqrt{x}$.

**6.** The graphs of $x = f(t)$ and $y = g(t)$ are shown. Use them to sketch the parametric curve $x = f(t)$, $y = g(t)$, with arrows showing the direction of travel as $t$ increases.

> **Figure for Exercise 6 — the component graphs.** Left: $x$ against $t$, an upward parabola with zeros at $t = \pm 1$ and minimum value about $-1$ at $t = 0$. Right: $y$ against $t$, a cubic through $t = -1, 0, 1$ with a small local maximum just left of $0$ and a small local minimum just left of $1$, rising steeply past $y = 1$ after $t = 1$. The curves below ($x = t^2 - 1$ and $y = t^3 - t$) are close copies of the book's graphs.

```plot
{ "title": "Exercise 6 — x = f(t)", "width": 320, "height": 260, "xRange": [-1.8, 1.8], "yRange": [-1.4, 2], "xStep": 1, "yStep": 1, "xLabel": "t", "yLabel": "x",
  "curves": [{"fn": "x*x - 1", "color": "#1f9ad6"}] }
```

```plot
{ "title": "Exercise 6 — y = g(t)", "width": 320, "height": 260, "xRange": [-1.8, 1.8], "yRange": [-1.4, 2], "xStep": 1, "yStep": 1, "xLabel": "t", "yLabel": "y",
  "curves": [{"fn": "x^3 - x", "domain": [-1.5, 1.6], "color": "#1f9ad6"}] }
```

---

## Polar coordinates and polar curves (Exercises 7–20)

**7.** (a) Plot the point with polar coordinates $(4, 2\pi/3)$ and find its Cartesian coordinates.
(b) A point has Cartesian coordinates $(-3, 3)$. Give two different sets of polar coordinates for it.

**8.** Sketch the region of points whose polar coordinates satisfy $1 \le r < 2$ and $\pi/6 \le \theta \le 5\pi/6$.

**9–16.** Sketch the polar curve.

**9.** $r = 1 - \cos\theta$

**10.** $r = \sin 4\theta$

**11.** $r = \cos 3\theta$

**12.** $r = 3 + \cos 3\theta$

**13.** $r = 1 + \cos 2\theta$

**14.** $r = 2\cos(\theta/2)$

**15.** $r = \dfrac{3}{1 + 2\sin\theta}$

**16.** $r = \dfrac{3}{2 - 2\cos\theta}$

**17–18.** Convert the Cartesian equation to a polar equation.

**17.** $x + y = 2$

**18.** $x^2 + y^2 = 2$

**19.** `[GRAPH]` The polar curve $r = (\sin\theta)/\theta$ is called a **cochleoid**. First graph $r$ as a function of $\theta$ in Cartesian coordinates and use that graph to sketch the cochleoid by hand. Then check your sketch with a machine graph.

**20.** `[GRAPH]` Graph the ellipse $r = 2/(4 - 3\cos\theta)$ together with its directrix. Then also graph the ellipse you get by rotating it about the origin through an angle $2\pi/3$.

---

## Tangents, derivatives and the lowest point (Exercises 21–30)

**21–24.** Find the slope of the tangent line to the curve at the point given by the specified parameter value.

**21.** $x = \ln t,\quad y = 1 + t^2;\quad t = 1$

**22.** $x = t^3 + 6t + 1,\quad y = 2t - t^2;\quad t = -1$

**23.** $r = e^{-\theta};\quad \theta = \pi$

**24.** $r = 3 + \cos 3\theta;\quad \theta = \pi/2$

**25–26.** Find $dy/dx$ and $d^2y/dx^2$.

**25.** $x = t + \sin t,\quad y = t - \cos t$

**26.** $x = 1 + t^2,\quad y = t - t^3$

**27.** `[GRAPH]` Estimate from a graph the coordinates of the lowest point on $x = t^3 - 3t$, $y = t^2 + t + 1$. Then find the exact coordinates with calculus.

**28.** Find the area enclosed by the loop of the curve in Exercise 27.

**29.** Find the points where the curve
$$x = 2a\cos t - a\cos 2t, \qquad y = 2a\sin t - a\sin 2t$$
has vertical or horizontal tangents, and use them to help sketch the curve.

**30.** Find the area enclosed by the curve in Exercise 29.

---

## Areas and intersections in polar coordinates (Exercises 31–36)

**31.** Find the area enclosed by $r^2 = 9\cos 5\theta$.

**32.** Find the area enclosed by the inner loop of $r = 1 - 3\sin\theta$.

**33.** Find the points of intersection of $r = 2$ and $r = 4\cos\theta$.

**34.** Find the points of intersection of $r = \cot\theta$ and $r = 2\cos\theta$.

**35.** Find the area of the region inside both circles $r = 2\sin\theta$ and $r = \sin\theta + \cos\theta$.

**36.** Find the area of the region inside $r = 2 + \cos 2\theta$ and outside $r = 2 + \sin\theta$.

---

## Arc length and surface area (Exercises 37–42)

**37–40.** Find the length of the curve.

**37.** $x = 3t^2,\quad y = 2t^3,\quad 0 \le t \le 2$

**38.** $x = 2 + 3t,\quad y = \cosh 3t,\quad 0 \le t \le 1$

**39.** $r = 1/\theta,\quad \pi \le \theta \le 2\pi$

**40.** $r = \sin^3(\theta/3),\quad 0 \le \theta \le \pi$

**41–42.** Find the area of the surface generated when the curve is rotated about the $x$-axis.

**41.** $x = 4\sqrt{t},\quad y = \dfrac{t^3}{3} + \dfrac{1}{2t^2},\quad 1 \le t \le 4$

**42.** $x = 2 + 3t,\quad y = \cosh 3t,\quad 0 \le t \le 1$

---

## Families of curves (Exercises 43–44)

**43.** `[GRAPH]` The **strophoids** are the curves
$$x = \frac{t^2 - c}{t^2 + 1}, \qquad y = \frac{t(t^2 - c)}{t^2 + 1}.$$
Explore how their shape changes as $c$ varies.

**44.** `[GRAPH]` Consider the family of polar curves $r^a = |\sin 2\theta|$, where $a > 0$. Explore how the curves change as $a$ changes.

---

## Conic sections (Exercises 45–56)

**45–48.** Find the foci and vertices, and sketch the graph.

**45.** $\dfrac{x^2}{9} + \dfrac{y^2}{8} = 1$

**46.** $4x^2 - y^2 = 16$

**47.** $6y^2 + x - 36y + 55 = 0$

**48.** $25x^2 + 4y^2 + 50x - 16y = 59$

**49.** Find an equation of the ellipse with foci $(\pm 4, 0)$ and vertices $(\pm 5, 0)$.

**50.** Find an equation of the parabola with focus $(2, 1)$ and directrix $x = -4$.

**51.** Find an equation of the hyperbola with foci $(0, \pm 4)$ and asymptotes $y = \pm 3x$.

**52.** Find an equation of the ellipse with foci $(3, \pm 2)$ and a major axis of length $8$.

**53.** The parabola $x^2 + y = 100$ has a vertex and a focus. Find an equation of the ellipse that shares that vertex and that focus and whose other focus is the origin.

**54.** Let $m$ be any real number. Show that exactly two lines of slope $m$ are tangent to the ellipse $x^2/a^2 + y^2/b^2 = 1$, and that their equations are
$$y = mx \pm \sqrt{a^2m^2 + b^2}.$$

**55.** Find a polar equation for the ellipse with focus at the origin, eccentricity $\tfrac13$ and directrix $r = 4\sec\theta$.

**56.** For the hyperbola $r = ed/(1 - e\cos\theta)$ with $e > 1$, show that the asymptotes make angles $\cos^{-1}(\pm 1/e)$ with the polar axis.

---

## The longbow curve (Exercise 57)

**57.** In the figure, a circle of radius $a$ is fixed. For each $\theta$, the point $P$ is the midpoint of the segment $QR$. As $\theta$ runs over $0 < \theta < \pi$, $P$ traces the **longbow curve**. Find parametric equations for it.

> **Figure for Exercise 57 — the longbow curve.** A circle of radius $a$ sits on the origin with center $(0, a)$, so it touches the $x$-axis at $O$ and its top is at height $2a$ on the $y$-axis. The horizontal line $y = 2a$ is dashed. A ray leaves $O$ at angle $\theta$ to the positive $x$-axis. It meets the circle again at $Q$ and the line $y = 2a$ at $R$. $P$ is the midpoint of $QR$. The pink curve traced by $P$ spans the picture: it falls from upper left, passes near the top of the circle, and flattens toward the right. Drawn with $a = 1$ and the ray at $\theta = 1.1$. (The plotted curve is computed from one of the answers, so try the exercise before you study it.)

```plot
{ "title": "Exercise 57 — the longbow curve (a = 1)", "width": 520, "height": 300, "xRange": [-3.5, 4], "yRange": [-0.3, 2.6], "xStep": 1, "yStep": 0.5,
  "curves": [{"param": {"x": "cos(t)", "y": "1 + sin(t)"}, "t": [0, 6.2832], "color": "#1f9ad6"},
             {"param": {"x": "sin(t)*cos(t) + cos(t)/sin(t)", "y": "1 + sin(t)^2"}, "t": [0.3, 2.84], "color": "#d6337a"},
             {"fn": "x*tan(1.1)", "domain": [0, 1.25], "color": "#555"}],
  "lines": [{"type": "horizontal", "y": 2, "color": "#444", "dash": "5 4"}],
  "points": [{"x": 0.8085, "y": 1.5885, "label": "Q"}, {"x": 1.0179, "y": 2, "label": "R"}, {"x": 0.9132, "y": 1.7943, "label": "P"}, {"x": 0, "y": 0, "label": "O"}],
  "annotations": [{"x": 0.28, "y": 0.2, "text": "θ"}, {"x": 3.3, "y": 2.15, "text": "y = 2a"}, {"x": -0.25, "y": 1, "text": "a"}] }
```

---

## Study guide

Must-do, if you are short of time:

- **1, 3, 5** — eliminating the parameter *and keeping track of the restricted range*. In Exercise 3 the answer is only part of $y = 1/x$.
- **7, 17** — moving between polar and Cartesian coordinates, choosing the quadrant correctly.
- **12, 15** — one limaçon-type sketch and one conic given in polar form. In 15, first read off $e$ and the directrix.
- **22, 25** — slopes and second derivatives of parametric curves. Exercise 25 is Quiz Question 2 put into practice.
- **27–28** — the full parametric workflow: locate the lowest point with calculus, then find the area of the loop.
- **32, 35, 36** — polar areas, where all the difficulty is in the limits. Sketch both curves and solve for the intersection angles before you integrate.
- **37, 39, 41** — arc length and surface area. In 37 and 41 the expression under the root is a perfect square; check for this whenever a review problem's algebra works out unusually cleanly.
- **47, 48, 52, 53** — completing the square and placing a shifted conic. In 53, find the vertex and focus of the parabola first.
- **55** — the polar form of a conic, read straight from the table in Concept Check 9(c).

Stretch problems: **29–30** (an epicycloid-like curve with a cusp), **54** (tangent lines by a discriminant argument), **56** (asymptotes as the directions where $r \to \infty$) and **57** (setting up a parametrization from geometry). Exercises 19, 20, 43 and 44 are explorations with a machine. Use them to build intuition, and plot each family for several parameter values on one screen.
