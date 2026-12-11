# Section 13.1 — Exercises

*Covers pp. 822–824 of the book (PDF pp. 850–852). Full set: Exercises 1–45. Stewart's numbering, grouping and badges are kept exactly. Each exercise gives the mathematics in full. Instructions and the longer word problems are restated briefly in my own words.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Domains (Exercises 1–2)

**1–2.** Find the domain of the vector function.

**1.** $\mathbf r(t) = \left\langle \sqrt{4 - t^2},\ e^{-3t},\ \ln(t + 1)\right\rangle$

**2.** $\mathbf r(t) = \dfrac{t - 2}{t + 2}\,\mathbf i + \sin t\,\mathbf j + \ln(9 - t^2)\,\mathbf k$

---

## Limits (Exercises 3–6)

**3–6.** Find the limit.

**3.** $\displaystyle\lim_{t \to 0^+}\left\langle \cos t,\ \sin t,\ t\ln t\right\rangle$

**4.** $\displaystyle\lim_{t \to 0}\left\langle \frac{e^t - 1}{t},\ \frac{\sqrt{1 + t} - 1}{t},\ \frac{3}{1 + t}\right\rangle$

**5.** $\displaystyle\lim_{t \to 0}\left(e^{-3t}\,\mathbf i + \frac{t^2}{\sin^2 t}\,\mathbf j + \cos 2t\,\mathbf k\right)$

**6.** $\displaystyle\lim_{t \to \infty}\left\langle \arctan t,\ e^{-2t},\ \frac{\ln t}{t}\right\rangle$

---

## Sketching curves (Exercises 7–14)

**7–14.** Sketch the curve with the given vector equation, and mark with an arrow the direction of increasing $t$.

**7.** $\mathbf r(t) = \langle \sin t,\ t\rangle$

**8.** $\mathbf r(t) = \langle t^3,\ t^2\rangle$

**9.** $\mathbf r(t) = \langle t,\ \cos 2t,\ \sin 2t\rangle$

**10.** $\mathbf r(t) = \langle 1 + t,\ 3t,\ -t\rangle$

**11.** $\mathbf r(t) = \langle 1,\ \cos t,\ 2\sin t\rangle$

**12.** $\mathbf r(t) = t^2\,\mathbf i + t\,\mathbf j + 2\,\mathbf k$

**13.** `[HINT]` $\mathbf r(t) = t^2\,\mathbf i + t^4\,\mathbf j + t^6\,\mathbf k$

**14.** $\mathbf r(t) = \cos t\,\mathbf i - \cos t\,\mathbf j + \sin t\,\mathbf k$

---

## Line segments (Exercises 15–18)

**15–18.** Find a vector equation and parametric equations for the line segment joining $P$ to $Q$.

**15.** $P(0, 0, 0)$, $Q(1, 2, 3)$

**16.** $P(1, 0, 1)$, $Q(2, 3, 1)$

**17.** $P(1, -1, 2)$, $Q(4, 1, 7)$

**18.** $P(-2, 4, 0)$, $Q(6, -1, 2)$

---

## Matching (Exercises 19–24)

**19–24.** Match each set of parametric equations with one of the graphs I–VI below, giving reasons.

**19.** `[HINT]` $x = \cos 4t$, $y = t$, $z = \sin 4t$

**20.** $x = t$, $y = t^2$, $z = e^{-t}$

**21.** `[HINT]` $x = t$, $y = 1/(1 + t^2)$, $z = t^2$

**22.** $x = e^{-t}\cos 10t$, $y = e^{-t}\sin 10t$, $z = e^{-t}$

**23.** $x = \cos t$, $y = \sin t$, $z = \sin 5t$

**24.** $x = \cos t$, $y = \sin t$, $z = \ln t$

> **Graphs I–VI.** Six space curves, each drawn on the usual axes ($x$ toward the viewer at left, $y$ right, $z$ up). **I:** a spiral that winds in tighter and tighter circles as it descends toward the origin, like a funnel or cone. **II:** a single smooth U-shaped curve that dips to the origin region near the $z$-axis and climbs steeply on both sides, staying close to the $xz$-plane. **III:** a coil wound round a vertical cylinder, its loops crowding together as it rises (the turns get closer and closer). **IV:** a curve that starts high near the $z$-axis and sweeps down and out to the right, flattening toward the $xy$-plane as it moves far along the $y$-axis. **V:** a closed wavy ring around a vertical cylinder, going up and down five times per lap. **VI:** a long horizontal coil around the $y$-axis, like a spring lying on its side.

```plot
{ "type": "3d", "title": "Graph I", "width": 300, "height": 260,
  "box": {"x": [-1, 1], "y": [-1, 1], "z": [0, 1.2]},
  "curves3d": [{"x": "exp(-t)*cos(10*t)", "y": "exp(-t)*sin(10*t)", "z": "exp(-t)", "t": [0, 5], "color": "#b04a2f"}] }
```

```plot
{ "type": "3d", "title": "Graph II", "width": 300, "height": 260,
  "box": {"x": [-3, 3], "y": [0, 1.2], "z": [0, 9]},
  "curves3d": [{"x": "t", "y": "1/(1 + t*t)", "z": "t*t", "t": [-3, 3], "color": "#b04a2f"}] }
```

```plot
{ "type": "3d", "title": "Graph III", "width": 300, "height": 260,
  "box": {"x": [-1.2, 1.2], "y": [-1.2, 1.2], "z": [-3, 4]},
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "log(t)", "t": [0.05, 50], "color": "#b04a2f"}] }
```

```plot
{ "type": "3d", "title": "Graph IV", "width": 300, "height": 260,
  "box": {"x": [-2, 3], "y": [0, 9], "z": [0, 7.5]},
  "curves3d": [{"x": "t", "y": "t*t", "z": "exp(-t)", "t": [-2, 3], "color": "#b04a2f"}] }
```

```plot
{ "type": "3d", "title": "Graph V", "width": 300, "height": 260,
  "box": {"x": [-1.2, 1.2], "y": [-1.2, 1.2], "z": [-1.2, 1.2]},
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "sin(5*t)", "t": [0, 6.2832], "color": "#b04a2f"}] }
```

```plot
{ "type": "3d", "title": "Graph VI", "width": 300, "height": 260,
  "box": {"x": [-1.2, 1.2], "y": [-3, 3], "z": [-1.2, 1.2]},
  "curves3d": [{"x": "cos(4*t)", "y": "t", "z": "sin(4*t)", "t": [-3, 3], "color": "#b04a2f"}] }
```

*(The plots reproduce the six shapes so you can compare; the titles carry only the book's labels, not the matches.)*

---

## Curves on surfaces and intersections (Exercises 25–28)

**25.** `[HINT]` Show that the curve $x = t\cos t$, $y = t\sin t$, $z = t$ lies on the cone $z^2 = x^2 + y^2$, and use that to help sketch it.

**26.** Show that the curve $x = \sin t$, $y = \cos t$, $z = \sin^2 t$ is the curve of intersection of the surfaces $z = x^2$ and $x^2 + y^2 = 1$, and use that to help sketch it.

**27.** At what points does the curve $\mathbf r(t) = t\,\mathbf i + (2t - t^2)\,\mathbf k$ meet the paraboloid $z = x^2 + y^2$?

**28.** At what points does the helix $\mathbf r(t) = \langle \sin t, \cos t, t\rangle$ meet the sphere $x^2 + y^2 + z^2 = 5$?

---

## Computer graphs (Exercises 29–35)

**29–32.** `[GRAPH]` Graph the curve with a computer, choosing a parameter interval and viewpoints that show the curve's true shape.

**29.** $\mathbf r(t) = \langle \cos t\sin 2t,\ \sin t\sin 2t,\ \cos 2t\rangle$

**30.** $\mathbf r(t) = \langle t^2,\ \ln t,\ t\rangle$

**31.** $\mathbf r(t) = \langle t,\ t\sin t,\ t\cos t\rangle$

**32.** $\mathbf r(t) = \langle t,\ e^t,\ \cos t\rangle$

**33.** `[GRAPH]` Graph the curve
$$x = (1 + \cos 16t)\cos t,\quad y = (1 + \cos 16t)\sin t,\quad z = 1 + \cos 16t.$$
Explain its appearance by showing that it lies on a cone.

**34.** `[GRAPH]` Graph the curve
$$x = \sqrt{1 - 0.25\cos^2 10t}\,\cos t,\quad y = \sqrt{1 - 0.25\cos^2 10t}\,\sin t,\quad z = 0.5\cos 10t.$$
Explain its appearance by showing that it lies on a sphere.

**35.** Show that the curve $x = t^2$, $y = 1 - 3t$, $z = 1 + t^3$ passes through $(1, 4, 0)$ and $(9, -8, 28)$ but not through $(4, 7, -6)$.

---

## Curves of intersection (Exercises 36–40)

**36–38.** Find a vector function representing the curve of intersection of the two surfaces.

**36.** The cylinder $x^2 + y^2 = 4$ and the surface $z = xy$

**37.** `[HINT]` The cone $z = \sqrt{x^2 + y^2}$ and the plane $z = 1 + y$

**38.** The paraboloid $z = 4x^2 + y^2$ and the parabolic cylinder $y = x^2$

**39.** `[HINT]` `[GRAPH]` Try sketching by hand the curve of intersection of the circular cylinder $x^2 + y^2 = 4$ and the parabolic cylinder $z = x^2$. Then find parametric equations for it and graph it with a computer.

**40.** `[GRAPH]` Try sketching by hand the curve of intersection of the parabolic cylinder $y = x^2$ and the top half of the ellipsoid $x^2 + 4y^2 + 4z^2 = 16$. Then find parametric equations for it and graph it with a computer.

---

## Collisions, limit laws and further problems (Exercises 41–45)

**41.** Two objects moving along different curves may have paths that cross without the objects ever meeting: a collision needs the *same point at the same time*. (Think of a missile and its target, or two aircraft.) Particles move along
$$\mathbf r_1(t) = \langle t^2,\ 7t - 12,\ t^2\rangle \qquad \mathbf r_2(t) = \langle 4t - 3,\ t^2,\ 5t - 6\rangle$$
for $t \ge 0$. Do they collide?

**42.** Two particles move along the space curves
$$\mathbf r_1(t) = \langle t,\ t^2,\ t^3\rangle \qquad \mathbf r_2(t) = \langle 1 + 2t,\ 1 + 6t,\ 1 + 14t\rangle.$$
Do the particles collide? Do their paths intersect?

**43.** Suppose the vector functions $\mathbf u$ and $\mathbf v$ have limits as $t \to a$, and $c$ is a constant. Prove:

(a) $\displaystyle\lim_{t \to a}[\mathbf u(t) + \mathbf v(t)] = \lim_{t \to a}\mathbf u(t) + \lim_{t \to a}\mathbf v(t)$

(b) $\displaystyle\lim_{t \to a} c\,\mathbf u(t) = c\lim_{t \to a}\mathbf u(t)$

(c) $\displaystyle\lim_{t \to a}[\mathbf u(t)\cdot\mathbf v(t)] = \lim_{t \to a}\mathbf u(t)\cdot\lim_{t \to a}\mathbf v(t)$

(d) $\displaystyle\lim_{t \to a}[\mathbf u(t)\times\mathbf v(t)] = \lim_{t \to a}\mathbf u(t)\times\lim_{t \to a}\mathbf v(t)$

**44.** `[GRAPH]` (final part) Figure 8's picture of the trefoil knot is accurate but incomplete. Using
$$x = (2 + \cos 1.5t)\cos t,\quad y = (2 + \cos 1.5t)\sin t,\quad z = \sin 1.5t,$$
sketch by hand the view from directly above, leaving gaps where the curve passes over itself. Begin by showing that the projection onto the $xy$-plane has polar coordinates $r = 2 + \cos 1.5t$, $\theta = t$, so that $r$ ranges between 1 and 3; then show that $z$ reaches its maximum and minimum when the projection is midway between $r = 1$ and $r = 3$.
After sketching, have a computer draw the curve viewed from directly above and compare; then view it from several other angles. A tube of radius 0.2 around the curve (Maple's `tubeplot`) gives a better impression.

> **Figure for Exercise 44 (for checking your sketch afterwards) — the projection of the trefoil knot on the $xy$-plane.** The polar curve $r = 2 + \cos 1.5\theta$, $0 \le \theta \le 4\pi$: three overlapping lobes between the circles $r = 1$ and $r = 3$.

```plot
{ "title": "Exercise 44 — r = 2 + cos 1.5θ, 0 ≤ θ ≤ 4π", "width": 380, "height": 360,
  "xRange": [-3.3, 3.3], "yRange": [-3.3, 3.3],
  "curves": [{"polar": "2 + cos(1.5*t)", "t": [0, 12.567], "color": "#b04a2f"}] }
```

**45.** Show that $\displaystyle\lim_{t\to a}\mathbf r(t) = \mathbf b$ if and only if for every $\varepsilon > 0$ there is a $\delta > 0$ such that
$$\text{if } 0 < |t - a| < \delta \text{ then } |\mathbf r(t) - \mathbf b| < \varepsilon.$$

---

## Study guide

**Must-do list.**
- **1, 2** — domain = intersection of component domains (Example 1).
- **4, 5** — componentwise limits that need l'Hospital or the $\sin t / t$ limit.
- **9, 11, 13** — sketching by first finding a cylinder or plane the curve lies on (Example 4's method). In 13, watch which part of the curve is actually traced.
- **17** — the segment formula $(1 - t)\mathbf r_0 + t\mathbf r_1$ (Example 5).
- **19–24** — matching trains you to read a curve's shape from its formulas: look for $\cos t, \sin t$ pairs (cylinders), decaying factors (cones and spirals), and which variable is linear in $t$ (the axis of travel).
- **25, 26** — verify a curve lies on a surface by substitution.
- **27, 28** — substitute the curve into the surface equation to get an equation in $t$ alone.
- **36, 37, 38** — parametrizing intersections (Example 6's recipe). 37 is the classic one.
- **41, 42** — the difference between *collide* (same $t$) and *paths intersect* (possibly different parameter values). This distinction comes back in physics and in multi-agent models.

**For a deeper understanding.** 43 (the limit laws, especially (c) and (d), done componentwise) and 45 (equivalence with the $\varepsilon$–$\delta$ form) cement the idea that vector calculus is scalar calculus three times over. 33, 34 and 44 show how to explain a computer picture by finding the surface a curve lies on.
