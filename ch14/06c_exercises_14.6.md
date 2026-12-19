# Section 14.6 — Exercises

*Covers pp. 920–922 of the book (PDF pp. 948–950). Full set: Exercises 1–64. Stewart groups them by task; I keep his groupings and numbering, and state each problem in my own words with the book's functions, points and data.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Directional derivatives from maps and tables (Exercises 1–3)

**1.** `[HINT]` A map shows level curves of barometric pressure (millibars) at 6:00 AM on November 10, 1998, with a deep low of 972 mb over northeast Iowa. Along the red line from K (Kearney, Nebraska) to S (Sioux City, Iowa) the distance is 300 km. Estimate the directional derivative of the pressure function at Kearney in the direction of Sioux City, and give its units.

> **Figure — Exercise 1: pressure contours over the central United States.** Nested closed isobars around a low centred over northeast Iowa, labelled outward 972, 976, 980, 984, 988, 992, 996, 1000, 1004, 1008, 1012 (with 1016, 1020, 1024 to the northeast over the Great Lakes). K lies on the west side near the 1008/1004 isobars region; a red segment runs northeast from K to S, which sits just outside the 976 isobar. (Map from *Meteorology Today*, Ahrens.) Read the two pressures off the map at K and S and divide their difference by 300 km. A real map, so no plot.

**2.** A contour map gives the average maximum temperature (°C) for November 2004 in New South Wales, with contours 18, 21, 24, 27, 30 and a 0–300 km scale bar. Estimate the directional derivative of this temperature function at Dubbo in the direction of Sydney. What are the units?

> **Figure — Exercise 2: temperature contours, New South Wales.** Dubbo sits inland between the 30 and 27 contours (just east of 30); Sydney is on the coast to the southeast, beyond the 24 contour and near the 21 contour; the 18 contour lies in the highlands southwest of Sydney. Scale bar: 0, 100, 200, 300 km. (Bureau of Meteorology map, Commonwealth of Australia.) Measure the Dubbo–Sydney distance with the scale bar. A real map, so no plot.

**3.** Use the wind-chill table $W = f(T, v)$ from Exercise 3 of Section 14.3 (page 888) to estimate $D_{\mathbf{u}} f(-20, 30)$, where $\mathbf{u} = (\mathbf{i} + \mathbf{j})/\sqrt{2}$.

## Directional derivative from an angle (Exercises 4–6)

**4–6.** Find the directional derivative of $f$ at the given point in the direction making angle $\theta$ with the positive $x$-axis.

**4.** $f(x, y) = x^2y^3 - y^4$, $\quad (2, 1)$, $\quad \theta = \pi/4$

**5.** $f(x, y) = ye^{-x}$, $\quad (0, 4)$, $\quad \theta = 2\pi/3$

**6.** $f(x, y) = x\sin(xy)$, $\quad (2, 0)$, $\quad \theta = \pi/3$

## Gradient, its value, and a directional derivative (Exercises 7–10)

**7–10.** (a) Compute $\nabla f$. (b) Evaluate it at $P$. (c) Find the rate of change of $f$ at $P$ in the direction of $\mathbf{u}$.

**7.** $f(x, y) = \sin(2x + 3y)$, $\quad P(-6, 4)$, $\quad \mathbf{u} = \tfrac12\left(\sqrt3\,\mathbf{i} - \mathbf{j}\right)$

**8.** $f(x, y) = y^2/x$, $\quad P(1, 2)$, $\quad \mathbf{u} = \tfrac13\left(2\mathbf{i} + \sqrt5\,\mathbf{j}\right)$

**9.** $f(x, y, z) = xe^{2yz}$, $\quad P(3, 0, 2)$, $\quad \mathbf{u} = \left\langle \tfrac23, -\tfrac23, \tfrac13 \right\rangle$

**10.** $f(x, y, z) = \sqrt{x + yz}$, $\quad P(1, 3, 1)$, $\quad \mathbf{u} = \left\langle \tfrac27, \tfrac37, \tfrac67 \right\rangle$

## Directional derivative in the direction of a vector (Exercises 11–17)

**11–17.** Find the directional derivative of the function at the given point in the direction of $\mathbf{v}$ (normalize $\mathbf{v}$ first).

**11.** `[HINT]` $f(x, y) = 1 + 2x\sqrt{y}$, $\quad (3, 4)$, $\quad \mathbf{v} = \langle 4, -3 \rangle$

**12.** $f(x, y) = \ln(x^2 + y^2)$, $\quad (2, 1)$, $\quad \mathbf{v} = \langle -1, 2 \rangle$

**13.** $g(p, q) = p^4 - p^2q^3$, $\quad (2, 1)$, $\quad \mathbf{v} = \mathbf{i} + 3\mathbf{j}$

**14.** $g(r, s) = \tan^{-1}(rs)$, $\quad (1, 2)$, $\quad \mathbf{v} = 5\mathbf{i} + 10\mathbf{j}$

**15.** $f(x, y, z) = xe^y + ye^z + ze^x$, $\quad (0, 0, 0)$, $\quad \mathbf{v} = \langle 5, 1, -2 \rangle$

**16.** $f(x, y, z) = \sqrt{xyz}$, $\quad (3, 2, 6)$, $\quad \mathbf{v} = \langle -1, -2, 2 \rangle$

**17.** $g(x, y, z) = (x + 2y + 3z)^{3/2}$, $\quad (1, 1, 2)$, $\quad \mathbf{v} = 2\mathbf{j} - \mathbf{k}$

## Estimating from a picture; direction toward a point (Exercises 18–20)

**18.** Estimate $D_{\mathbf{u}} f(2, 2)$ from the figure.

> **Figure — Exercise 18.** At the point $(2, 2)$ two vectors start: a short unit vector $\mathbf{u}$ pointing left and slightly up (about $\langle -0.98, 0.18\rangle$), and a longer gradient $\nabla f(2, 2)$ pointing down and to the right (about $\langle 1.95, -2.2\rangle$, length about 3). The angle between them is obtuse, roughly $140^\circ$, so expect a negative answer of size $|\nabla f|\,|\cos\theta|$. Values below are read from the book's figure.

```plot
{ "title": "Exercise 18 — u and ∇f(2, 2)", "width": 420, "height": 340, "xRange": [0, 4.5], "yRange": [-0.5, 3], "xStep": 1, "yStep": 1,
  "arrows": [{"from": [2, 2], "to": [1.02, 2.18], "color": "#1f6fb2", "label": "u"}, {"from": [2, 2], "to": [3.95, -0.2], "color": "#24603a", "label": "∇f(2, 2)"}],
  "points": [{"x": 2, "y": 2, "label": "(2, 2)"}] }
```

**19.** `[HINT]` Find the directional derivative of $f(x, y) = \sqrt{xy}$ at $P(2, 8)$ in the direction of the point $Q(5, 4)$.

**20.** Find the directional derivative of $f(x, y, z) = xy + yz + zx$ at $P(1, -1, 3)$ in the direction of the point $Q(2, 4, 5)$.

## Maximum rate of change (Exercises 21–26)

**21–26.** Find the maximum rate of change of $f$ at the given point and the direction in which it occurs.

**21.** $f(x, y) = y^2/x$, $\quad (2, 4)$

**22.** $f(p, q) = qe^{-p} + pe^{-q}$, $\quad (0, 0)$

**23.** `[HINT]` $f(x, y) = \sin(xy)$, $\quad (1, 0)$

**24.** $f(x, y, z) = (x + y)/z$, $\quad (1, 1, -1)$

**25.** $f(x, y, z) = \sqrt{x^2 + y^2 + z^2}$, $\quad (3, 6, -2)$

**26.** $f(x, y, z) = \tan(x + 2y + 3z)$, $\quad (-5, 1, 1)$

## Using the gradient: directions, applications, and proofs (Exercises 27–38)

**27.** `[HINT]` (a) Prove that a differentiable $f$ decreases fastest at $\mathbf{x}$ in the direction of $-\nabla f(\mathbf{x})$, opposite to the gradient.
(b) Use (a) to find the direction of fastest decrease of $f(x, y) = x^4y - x^2y^3$ at $(2, -3)$.

**28.** For $f(x, y) = ye^{-xy}$ at $(0, 2)$, find every direction in which the directional derivative equals 1.

**29.** `[HINT]` For $f(x, y) = x^2 + y^2 - 2x - 4y$, find all points where the direction of fastest change is $\mathbf{i} + \mathbf{j}$.

**30.** Near a buoy the lake depth at $(x, y)$ is $z = 200 + 0.02x^2 - 0.001y^3$ (all in meters). A boat leaves $(80, 60)$ heading straight for the buoy at $(0, 0)$. As it sets off, is the water beneath it getting deeper or shallower? Justify.

**31.** In a metal ball centred at the origin, the temperature $T$ is inversely proportional to the distance from the centre, and $T = 120^\circ$ at $(1, 2, 2)$.
(a) Find the rate of change of $T$ at $(1, 2, 2)$ toward the point $(2, 1, 3)$.
(b) Show that at every point of the ball the direction of greatest temperature increase points toward the origin.

**32.** The temperature is $T(x, y, z) = 200e^{-x^2 - 3y^2 - 9z^2}$ ($T$ in °C; $x, y, z$ in meters).
(a) Find the rate of change of temperature at $P(2, -1, 2)$ toward the point $(3, -3, 3)$.
(b) In which direction does $T$ increase fastest at $P$?
(c) What is that maximum rate of increase?

**33.** `[HINT]` In some region of space the electric potential is $V(x, y, z) = 5x^2 - 3xy + xyz$.
(a) Find the rate of change of $V$ at $P(3, 4, 5)$ in the direction of $\mathbf{v} = \mathbf{i} + \mathbf{j} - \mathbf{k}$.
(b) In which direction does $V$ change fastest at $P$?
(c) What is that fastest rate?

**34.** A hill has height $z = 1000 - 0.005x^2 - 0.01y^2$ (meters), with the positive $x$-axis pointing east and the positive $y$-axis north; you stand at $(60, 40, 966)$.
(a) Walking due south, do you start uphill or downhill, and at what rate?
(b) Same question walking northwest.
(c) In which direction is the slope greatest? What is the rate of ascent that way, and at what angle above horizontal does that path start?

**35.** $f(x, y)$ has continuous partial derivatives. Consider $A(1, 3)$, $B(3, 3)$, $C(1, 7)$, $D(6, 15)$. At $A$, the directional derivative toward $\overrightarrow{AB}$ is 3 and toward $\overrightarrow{AC}$ is 26. Find the directional derivative of $f$ at $A$ in the direction of $\overrightarrow{AD}$.

**36.** On the contour map, sketch the curves of steepest ascent that start at $P$ and at $Q$.

> **Figure — Exercise 36 (schematic).** Closed, irregular, roughly oval contours nested around a summit, labelled 20 (outermost), 30, 40, 50, 60 (innermost, small, near the centre-left). $Q$ is on the outer contour at the top, $P$ on the outer contour at the bottom. The book's contours are wobbly; the plot below replaces them by nested ellipses with the same labels and positions. A steepest-ascent curve must cross each contour at a right angle and end at the summit.

```plot
{ "title": "Exercise 36 — contour map (schematic)", "width": 480, "height": 260, "xRange": [-4, 4], "yRange": [-1.6, 1.6], "xStep": 1, "yStep": 1,
  "curves": [
    {"param": {"x": "3.6*cos(t)", "y": "1.2*sin(t)"}, "t": [0, 6.2832], "color": "#7a8597"},
    {"param": {"x": "2.8*cos(t)", "y": "0.85*sin(t)"}, "t": [0, 6.2832], "color": "#7a8597"},
    {"param": {"x": "2.2*cos(t)", "y": "0.6*sin(t)"}, "t": [0, 6.2832], "color": "#7a8597"},
    {"param": {"x": "1.6*cos(t)", "y": "0.35*sin(t)"}, "t": [0, 6.2832], "color": "#7a8597"},
    {"param": {"x": "0.8*cos(t)", "y": "0.15*sin(t)"}, "t": [0, 6.2832], "color": "#7a8597"}],
  "points": [{"x": 0.6, "y": 1.18, "label": "Q"}, {"x": -0.3, "y": -1.196, "label": "P"}],
  "annotations": [{"x": 3.75, "y": 0.4, "text": "20"}, {"x": 2.95, "y": 0.1, "text": "30"}, {"x": 2.3, "y": 0.1, "text": "40"}, {"x": 1.7, "y": 0.1, "text": "50"}, {"x": 0, "y": 0.0, "text": "60"}] }
```

**37.** Show that the gradient obeys the following rules, where $u$ and $v$ are differentiable functions of $x$ and $y$ and $a, b$ are constants.

(a) $\nabla(au + bv) = a\nabla u + b\nabla v$ $\qquad$ (b) $\nabla(uv) = u\nabla v + v\nabla u$

(c) $\nabla\!\left(\dfrac{u}{v}\right) = \dfrac{v\nabla u - u\nabla v}{v^2}$ $\qquad$ (d) $\nabla u^n = nu^{n-1}\nabla u$

**38.** For the function $f$ whose level curves are shown, sketch $\nabla f(4, 6)$, and explain how you decided its direction and its length.

> **Figure — Exercise 38 (redrawn).** First quadrant, $0 \le x \le 7$, $0 \le y \le 7.5$. The level curve 0 is the diagonal $y = x$. Above it, curves labelled $-1, -3, -5$ start nearly horizontal near the $y$-axis and bend toward the diagonal; below it, curves labelled $1, 3, 5$ start nearly vertical near the $x$-axis and bend toward the diagonal. The point $(4, 6)$ lies among the negative curves, near the $-3$ label. The curves crowd together as you move away from the origin. The plot models them by the hyperbolas $y^2 - x^2 = 15, 30, 45$ (levels $-1, -3, -5$) and $x^2 - y^2 = 15, 30, 45$ (levels $1, 3, 5$); spacing is approximate. Remember: $\nabla f$ is perpendicular to the level curve and points toward *higher* values; its length is (change in $f$)/(distance between neighbouring curves).

```plot
{ "title": "Exercise 38 — level curves (approximate) and the point (4, 6)", "width": 440, "height": 460, "xRange": [0, 7.5], "yRange": [0, 7.5], "xStep": 2, "yStep": 2,
  "curves": [
    {"fn": "x", "domain": [0, 7.5], "color": "#7a8597"},
    {"fn": "sqrt(x*x + 15)", "domain": [0, 7.5], "color": "#7a8597"},
    {"fn": "sqrt(x*x + 30)", "domain": [0, 7.5], "color": "#7a8597"},
    {"fn": "sqrt(x*x + 45)", "domain": [0, 7.5], "color": "#7a8597"},
    {"param": {"x": "sqrt(t*t + 15)", "y": "t"}, "t": [0, 7.5], "color": "#7a8597"},
    {"param": {"x": "sqrt(t*t + 30)", "y": "t"}, "t": [0, 7.5], "color": "#7a8597"},
    {"param": {"x": "sqrt(t*t + 45)", "y": "t"}, "t": [0, 7.5], "color": "#7a8597"}],
  "points": [{"x": 4, "y": 6, "label": "(4, 6)"}],
  "annotations": [{"x": 0.5, "y": 4.2, "text": "−1"}, {"x": 0.5, "y": 5.7, "text": "−3"}, {"x": 0.5, "y": 7.0, "text": "−5"}, {"x": 4.2, "y": 0.4, "text": "1"}, {"x": 5.7, "y": 0.4, "text": "3"}, {"x": 7.0, "y": 0.4, "text": "5"}, {"x": 5.5, "y": 5.2, "text": "0"}] }
```

## Tangent planes and normal lines (Exercises 39–46)

**39–44.** Find equations of (a) the tangent plane and (b) the normal line to the surface at the given point.

**39.** $2(x - 2)^2 + (y - 1)^2 + (z - 3)^2 = 10$, $\quad (3, 3, 5)$

**40.** $y = x^2 - z^2$, $\quad (4, 7, 3)$

**41.** $x^2 - 2y^2 + z^2 + yz = 2$, $\quad (2, 1, -1)$

**42.** $x - z = 4\arctan(yz)$, $\quad (1 + \pi, 1, 1)$

**43.** `[HINT]` $z + 1 = xe^y\cos z$, $\quad (1, 0, 0)$

**44.** $yz = \ln(x + z)$, $\quad (0, 0, 1)$

**45–46.** `[GRAPH]` With a computer, graph the surface, its tangent plane and its normal line together. Pick the domain so that no stray vertical planes appear, and pick a viewpoint that shows all three clearly.

**45.** $xy + yz + zx = 3$, $\quad (1, 1, 1)$

**46.** $xyz = 6$, $\quad (1, 2, 3)$

## Tangent lines to level curves (Exercises 47–48)

**47.** For $f(x, y) = xy$, compute $\nabla f(3, 2)$ and use it to find the tangent line to the level curve $f(x, y) = 6$ at $(3, 2)$. Sketch the level curve, the tangent line and the gradient.

**48.** For $g(x, y) = x^2 + y^2 - 4x$, compute $\nabla g(1, 2)$ and use it to find the tangent line to the level curve $g(x, y) = 1$ at $(1, 2)$. Sketch the level curve, the tangent line and the gradient.

## Tangent planes to quadric surfaces; parallel and tangent surfaces (Exercises 49–58)

**49.** Show that the tangent plane to the ellipsoid $x^2/a^2 + y^2/b^2 + z^2/c^2 = 1$ at $(x_0, y_0, z_0)$ can be written
$$\frac{xx_0}{a^2} + \frac{yy_0}{b^2} + \frac{zz_0}{c^2} = 1.$$

**50.** Find the tangent plane to the hyperboloid $x^2/a^2 + y^2/b^2 - z^2/c^2 = 1$ at $(x_0, y_0, z_0)$ and write it in a form like that of Exercise 49.

**51.** Show that the tangent plane to the elliptic paraboloid $z/c = x^2/a^2 + y^2/b^2$ at $(x_0, y_0, z_0)$ can be written
$$\frac{2xx_0}{a^2} + \frac{2yy_0}{b^2} = \frac{z + z_0}{c}.$$

**52.** At which point of the paraboloid $y = x^2 + z^2$ is the tangent plane parallel to the plane $x + 2y + 3z = 1$?

**53.** Does the hyperboloid $x^2 - y^2 - z^2 = 1$ have any points where the tangent plane is parallel to the plane $z = x + y$?

**54.** Show that the ellipsoid $3x^2 + 2y^2 + z^2 = 9$ and the sphere $x^2 + y^2 + z^2 - 8x - 6y - 8z + 24 = 0$ are tangent to each other at $(1, 1, 2)$, meaning they share a tangent plane there.

**55.** Show that every tangent plane to the cone $x^2 + y^2 = z^2$ passes through the origin.

**56.** Show that every normal line to the sphere $x^2 + y^2 + z^2 = r^2$ passes through its centre.

**57.** `[HINT]` Show that for any tangent plane to the surface $\sqrt{x} + \sqrt{y} + \sqrt{z} = \sqrt{c}$, the sum of its $x$-, $y$- and $z$-intercepts is the same constant.

**58.** Show that every tangent plane to $xyz = 1$ at a first-octant point cuts off, with the coordinate planes, a pyramid in the first octant, and that all these pyramids have the same volume.

## Curves of intersection, orthogonal surfaces, and theory (Exercises 59–64)

**59.** Find parametric equations of the tangent line, at $(-1, 1, 2)$, to the curve in which the paraboloid $z = x^2 + y^2$ meets the ellipsoid $4x^2 + y^2 + z^2 = 9$.

**60.** (a) The plane $y + z = 3$ cuts the cylinder $x^2 + y^2 = 5$ in an ellipse. Find parametric equations for the tangent line to this ellipse at $(1, 2, 1)$.
(b) `[GRAPH]` Graph the cylinder, the plane and the tangent line together.

**61.** (a) Call two surfaces **orthogonal** at a common point if their normal lines are perpendicular there. Show that $F(x, y, z) = 0$ and $G(x, y, z) = 0$ are orthogonal at a point $P$ where $\nabla F \ne \mathbf{0}$ and $\nabla G \ne \mathbf{0}$ if and only if
$$F_xG_x + F_yG_y + F_zG_z = 0 \quad \text{at } P.$$
(b) Use (a) to show that the cone $z^2 = x^2 + y^2$ and the sphere $x^2 + y^2 + z^2 = r^2$ are orthogonal at every point where they meet. Can you see why without calculus?

**62.** (a) Show that $f(x, y) = \sqrt[3]{xy}$ is continuous, and that $f_x$ and $f_y$ exist at the origin, but that the directional derivatives there in every other direction fail to exist.
(b) `[GRAPH]` Graph $f$ near the origin and explain how the picture supports (a).

**63.** `[HINT]` Suppose you know the directional derivatives of $f(x, y)$ at a point in two nonparallel directions, given by unit vectors $\mathbf{u}$ and $\mathbf{v}$. Can you recover $\nabla f$ at that point? If so, how?

**64.** Show that if $z = f(x, y)$ is differentiable at $\mathbf{x}_0 = \langle x_0, y_0 \rangle$, then
$$\lim_{\mathbf{x} \to \mathbf{x}_0} \frac{f(\mathbf{x}) - f(\mathbf{x}_0) - \nabla f(\mathbf{x}_0) \cdot (\mathbf{x} - \mathbf{x}_0)}{|\mathbf{x} - \mathbf{x}_0|} = 0.$$
[Hint: Work straight from Definition 14.4.7.]

---

## Study guide

**Must-do core (about 12 problems).**
- **4, 7, 11, 16** — the basic computation $D_{\mathbf{u}}f = \nabla f \cdot \mathbf{u}$, in two and three variables; 11 and 16 drill normalizing $\mathbf{v}$ first.
- **19 or 20** — direction "toward a point": form $\overrightarrow{PQ}$, then normalize.
- **21, 25** — maximum rate $= |\nabla f|$, direction $= \nabla f$ (Theorem 15).
- **27** — steepest descent is $-\nabla f$; this is the idea behind gradient descent in optimization and statistics.
- **32 or 33** — the full three-part applied question (rate toward a point, best direction, best rate).
- **34** — reading compass directions as unit vectors and turning a slope into an angle with $\arctan$.
- **39, 41, 43** — tangent planes and normal lines via $\nabla F$ (Equations 19–20).
- **47** — gradient as the normal to a level curve, with a sketch.

**Conceptual and map-reading.** 1, 2, 18, 36 and 38 test whether you can see the gradient on a picture: perpendicular to contours, pointing uphill, long where contours crowd. Do at least 18 and 38.

**Proof practice.** 37 (gradient rules mirror the one-variable rules), 49 and 55 (clean tangent-plane identities), 61 (orthogonal surfaces), 63 (two directional derivatives determine the gradient — a 2-by-2 linear system).

**Challenge.** 35 (solve for $\nabla f(A)$ from two directional derivatives, a concrete version of 63), 57 and 58 (invariants of tangent planes), 59 and 60 (tangent line to an intersection curve is along $\nabla F \times \nabla G$), 62 (why differentiability, not just existence of partials, is needed in Theorem 3), 64 (the linear approximation restated with the gradient).
