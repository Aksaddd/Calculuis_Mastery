# Section 14.3 — Exercises

*Covers pp. 888–891 of the book (PDF pp. 916–919). Full set: Exercises 1–95. Stewart groups them by technique; I preserve his groupings and numbering exactly. The word problems are restated briefly in my own words; every number, function and question is kept.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Interpreting partial derivatives from data (Exercises 1–4)

**1.** `[HINT]` Temperature $T$ in the Northern Hemisphere depends on longitude $x$, latitude $y$ and time $t$ (hours since the start of January): $T = f(x, y, t)$.
(a) What do $\partial T/\partial x$, $\partial T/\partial y$ and $\partial T/\partial t$ mean?
(b) Honolulu is at longitude 158° W, latitude 21° N. Suppose that at 9:00 AM on January 1 the wind blows hot air toward the northeast, so the air to the west and south is warm and the air to the north and east is cooler. Would you expect $f_x(158, 21, 9)$, $f_y(158, 21, 9)$ and $f_t(158, 21, 9)$ to be positive or negative? Explain.

**2.** For the heat index $I = f(T, H)$ of this section ($T$ = temperature, $H$ = relative humidity), use Table 1 to estimate $f_T(92, 60)$ and $f_H(92, 60)$, and interpret them in practical terms.

**3.** The wind-chill index $W = f(T, v)$ is the perceived temperature at actual temperature $T$ and wind speed $v$. Use this excerpt of Table 1 in Section 14.1:

**Table — Wind-chill index $W$ (°C) by actual temperature $T$ (°C, rows) and wind speed $v$ (km/h, columns)**

| $T \backslash v$ | 20 | 30 | 40 | 50 | 60 | 70 |
|---|---|---|---|---|---|---|
| −10 | −18 | −20 | −21 | −22 | −23 | −23 |
| −15 | −24 | −26 | −27 | −29 | −30 | −30 |
| −20 | −30 | −33 | −34 | −35 | −36 | −37 |
| −25 | −37 | −39 | −41 | −42 | −43 | −44 |

(a) Estimate $f_T(-15, 30)$ and $f_v(-15, 30)$ and interpret them.
(b) In general, what are the signs of $\partial W/\partial T$ and $\partial W/\partial v$?
(c) What does $\displaystyle\lim_{v \to \infty} \frac{\partial W}{\partial v}$ appear to be?

**4.** Open-sea wave heights $h$ (feet) depend on the wind speed $v$ (knots) and the time $t$ (hours) the wind has blown at that speed; $h = f(v, t)$ is tabulated below.

**Table — Wave height $h$ (ft) by wind speed $v$ (knots, rows) and duration $t$ (hours, columns)**

| $v \backslash t$ | 5 | 10 | 15 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|---|---|
| 10 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| 15 | 4 | 4 | 5 | 5 | 5 | 5 | 5 |
| 20 | 5 | 7 | 8 | 8 | 9 | 9 | 9 |
| 30 | 9 | 13 | 16 | 17 | 18 | 19 | 19 |
| 40 | 14 | 21 | 25 | 28 | 31 | 33 | 33 |
| 50 | 19 | 29 | 36 | 40 | 45 | 48 | 50 |
| 60 | 24 | 37 | 47 | 54 | 62 | 67 | 69 |

(a) What do $\partial h/\partial v$ and $\partial h/\partial t$ mean?
(b) Estimate $f_v(40, 15)$ and $f_t(40, 15)$ and interpret them.
(c) What does $\displaystyle\lim_{t \to \infty} \frac{\partial h}{\partial t}$ appear to be?

## Signs from a graph (Exercises 5–8)

**5–8.** Determine the signs of the partial derivatives for the function $f$ whose graph is shown.

> **Figure — Graph of $f$ for Exercises 5–8.** A computer-drawn, gridded surface seen from the first octant (the $x$-axis points out to the left, the $y$-axis to the right, $z$ up). It is a twisted, saddle-like sheet: a high ridge at the back left (pink/purple), dipping through a trough near the middle, and a raised fold toward the front right (green/yellow), so the height rises and falls in a wave as you travel in the $y$-direction, and the wave's phase shifts as $x$ changes. (The surface is not given by a formula, so it is described rather than plotted; read the signs from the book's picture.)

**5.** `[HINT]` (a) $f_x(1, 2)$  (b) $f_y(1, 2)$

**6.** (a) $f_x(-1, 2)$  (b) $f_y(-1, 2)$

**7.** (a) $f_{xx}(-1, 2)$  (b) $f_{yy}(-1, 2)$

**8.** (a) $f_{xy}(1, 2)$  (b) $f_{xy}(-1, 2)$

## Matching surfaces and contour estimates (Exercises 9–14)

**9.** `[HINT]` The surfaces labelled $a$, $b$ and $c$ are the graphs of a function $f$ and of its partial derivatives $f_x$ and $f_y$. Identify each surface and justify your choices.

> **Figure — Surfaces $a$, $b$, $c$ for Exercise 9.** Three gridded surfaces over $-3 \le y \le 3$, $-2 \le x \le 2$ ($y$ along the front, $x$ going back). Surface $a$ (vertical range $-8$ to $8$) has two tall humps and two deep troughs alternating along $y$, with flatter regions between. Surface $b$ (range $-4$ to $4$) is the gentlest: a smooth, broad wave along $y$, one crest and troughs on either side. Surface $c$ (range $-8$ to $8$) again has alternating peaks and valleys along $y$ like $a$, but shifted, with peaks where $a$ has steep sides. Identifying which one is $f$ comes down to checking which surface is zero exactly where another has horizontal tangents.

**10.** Use the contour map of $f$ to estimate $f_x(2, 1)$ and $f_y(2, 1)$.

> **Figure — Contour map for Exercise 10.** A rectangle on a square grid covering roughly $-1 \le x \le 3.7$, $-1 \le y \le 4$, with tick labels 1 and 3 on the $x$-axis and 3 on the $y$-axis. The level curves are labelled $-4, -2, 0, 2, 4, 6, 8, 10, 12, 14, 16, 18$. On the left, the curves $-4, -2, 2, 4$ form closed, egg-shaped loops (a low region near $(-0.5, 3)$ and a high region near $(-0.5, 0)$, roughly). From the middle to the right, the curves $0, 6, 8, 10, \ldots, 18$ run steeply from bottom to top, bending to the right, increasingly crowded as $x$ increases, so $f$ grows quickly to the right. Near $(2, 1)$ the curves labelled about 10 and 12 pass close by. (Not plotted: there is no formula for $f$; use the book's picture to read values.)

**11.** If $f(x, y) = 16 - 4x^2 - y^2$, find $f_x(1, 2)$ and $f_y(1, 2)$ and interpret these numbers as slopes. Illustrate with hand-drawn sketches or computer plots.

**12.** If $f(x, y) = \sqrt{4 - x^2 - 4y^2}$, find $f_x(1, 0)$ and $f_y(1, 0)$ and interpret these numbers as slopes. Illustrate with hand-drawn sketches or computer plots.

**13–14.** `[GRAPH]` Find $f_x$ and $f_y$, and graph $f$, $f_x$ and $f_y$ with domains and viewpoints that show the relationships between them.

**13.** $f(x, y) = x^2 + y^2 + x^2 y$

**14.** $f(x, y) = x e^{-x^2 - y^2}$

## First partial derivatives (Exercises 15–38)

**15–38.** Find the first partial derivatives of the function.

**15.** $f(x, y) = y^5 - 3xy$

**16.** $f(x, y) = x^4 y^3 + 8x^2 y$

**17.** $f(x, t) = e^{-t} \cos \pi x$

**18.** $f(x, t) = \sqrt{x} \ln t$

**19.** $z = (2x + 3y)^{10}$

**20.** $z = \tan xy$

**21.** `[HINT]` $f(x, y) = \dfrac{x - y}{x + y}$

**22.** $f(x, y) = x^y$

**23.** $w = \sin \alpha \cos \beta$

**24.** $w = e^v / (u + v^2)$

**25.** $f(r, s) = r \ln(r^2 + s^2)$

**26.** $f(x, t) = \arctan\left(x\sqrt{t}\right)$

**27.** $u = t e^{w/t}$

**28.** $f(x, y) = \displaystyle\int_y^x \cos(t^2)\, dt$

**29.** $f(x, y, z) = xz - 5x^2 y^3 z^4$

**30.** $f(x, y, z) = x \sin(y - z)$

**31.** `[HINT]` $w = \ln(x + 2y + 3z)$

**32.** $w = z e^{xyz}$

**33.** $u = xy \sin^{-1}(yz)$

**34.** $u = x^{y/z}$

**35.** $f(x, y, z, t) = xyz^2 \tan(yt)$

**36.** $f(x, y, z, t) = \dfrac{xy^2}{t + 2z}$

**37.** $u = \sqrt{x_1^2 + x_2^2 + \cdots + x_n^2}$

**38.** $u = \sin(x_1 + 2x_2 + \cdots + nx_n)$

## Partial derivatives at a point (Exercises 39–42)

**39–42.** Find the indicated partial derivatives.

**39.** $f(x, y) = \ln\left(x + \sqrt{x^2 + y^2}\right)$; $f_x(3, 4)$

**40.** $f(x, y) = \arctan(y/x)$; $f_x(2, 3)$

**41.** $f(x, y, z) = \dfrac{y}{x + y + z}$; $f_y(2, 1, -1)$

**42.** $f(x, y, z) = \sqrt{\sin^2 x + \sin^2 y + \sin^2 z}$; $f_z(0, 0, \pi/4)$

## From the limit definition (Exercises 43–44)

**43–44.** Use the limit definition of partial derivatives (4) to find $f_x(x, y)$ and $f_y(x, y)$.

**43.** $f(x, y) = xy^2 - x^3 y$

**44.** $f(x, y) = \dfrac{x}{x + y^2}$

## Implicit differentiation (Exercises 45–48)

**45–48.** Use implicit differentiation to find $\partial z/\partial x$ and $\partial z/\partial y$.

**45.** $x^2 + y^2 + z^2 = 3xyz$

**46.** $yz = \ln(x + z)$

**47.** $x - z = \arctan(yz)$

**48.** $\sin(xyz) = x + 2y + 3z$

## Abstract functions (Exercises 49–50)

**49–50.** Find $\partial z/\partial x$ and $\partial z/\partial y$.

**49.** (a) $z = f(x) + g(y)$  (b) $z = f(x + y)$

**50.** `[HINT]` (a) $z = f(x)\,g(y)$  (b) $z = f(xy)$  (c) $z = f(x/y)$

## Second partial derivatives (Exercises 51–56)

**51–56.** Find all the second partial derivatives.

**51.** $f(x, y) = x^3 y^5 + 2x^4 y$

**52.** $f(x, y) = \sin^2(mx + ny)$

**53.** $w = \sqrt{u^2 + v^2}$

**54.** $v = \dfrac{xy}{x - y}$

**55.** $z = \arctan \dfrac{x + y}{1 - xy}$

**56.** $v = e^{x e^y}$

## Checking Clairaut's Theorem (Exercises 57–60)

**57–60.** Verify that the conclusion of Clairaut's Theorem holds, that is, $u_{xy} = u_{yx}$.

**57.** $u = x \sin(x + 2y)$

**58.** $u = x^4 y^2 - 2xy^5$

**59.** $u = \ln\sqrt{x^2 + y^2}$

**60.** $u = xye^y$

## Higher-order partials (Exercises 61–68)

**61–68.** Find the indicated partial derivative(s).

**61.** $f(x, y) = 3xy^4 + x^3 y^2$; $f_{xxy}$, $f_{yyy}$

**62.** $f(x, t) = x^2 e^{-ct}$; $f_{ttt}$, $f_{txx}$

**63.** $f(x, y, z) = \cos(4x + 3y + 2z)$; $f_{xyz}$, $f_{yzz}$

**64.** $f(r, s, t) = r \ln(rs^2 t^3)$; $f_{rss}$, $f_{rst}$

**65.** $u = e^{r\theta} \sin \theta$; $\dfrac{\partial^3 u}{\partial r^2\, \partial \theta}$

**66.** $z = u\sqrt{v - w}$; $\dfrac{\partial^3 z}{\partial u\, \partial v\, \partial w}$

**67.** $w = \dfrac{x}{y + 2z}$; $\dfrac{\partial^3 w}{\partial z\, \partial y\, \partial x}$, $\dfrac{\partial^3 w}{\partial x^2\, \partial y}$

**68.** $u = x^a y^b z^c$; $\dfrac{\partial^6 u}{\partial x\, \partial y^2\, \partial z^3}$

## Estimates from tables and level curves (Exercises 69–70)

**69.** `[HINT]` Use the table of values of $f(x, y)$ to estimate $f_x(3, 2)$, $f_x(3, 2.2)$ and $f_{xy}(3, 2)$.

**Table — Values of $f(x, y)$ ($x$ in rows, $y$ in columns)**

| $x \backslash y$ | 1.8 | 2.0 | 2.2 |
|---|---|---|---|
| 2.5 | 12.5 | 10.2 | 9.3 |
| 3.0 | 18.1 | 17.5 | 15.9 |
| 3.5 | 20.0 | 22.4 | 26.1 |

**70.** Level curves of a function $f$ are shown. Decide whether each partial derivative is positive or negative at the point $P$:
(a) $f_x$  (b) $f_y$  (c) $f_{xx}$  (d) $f_{xy}$  (e) $f_{yy}$

> **Figure — Level curves for Exercise 70.** In the first quadrant, five parallel straight level lines slanting up to the right, labelled (left to right) $10, 8, 6, 4, 2$. The gaps between consecutive lines widen from left to right. The point $P$ lies on the level line 6 (between 8 and 4). The sketch below is schematic: the lines are spaced to show the widening gaps, not copied to scale.

```plot
{ "title": "Exercise 70 — level curves of f (schematic)", "width": 420, "height": 320,
  "xRange": [0, 10], "yRange": [0, 8], "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "1.6*(x - 1.0)", "domain": [1.0, 6.0], "color": "#7a3fb2", "label": "10"},
    {"fn": "1.6*(x - 1.8)", "domain": [1.8, 6.8], "color": "#7a3fb2", "label": "8"},
    {"fn": "1.6*(x - 2.9)", "domain": [2.9, 7.9], "color": "#7a3fb2", "label": "6"},
    {"fn": "1.6*(x - 4.4)", "domain": [4.4, 9.4], "color": "#7a3fb2", "label": "4"},
    {"fn": "1.6*(x - 6.4)", "domain": [6.4, 10], "color": "#7a3fb2", "label": "2"}
  ],
  "annotations": [
    {"x": 5.6, "y": 7.7, "text": "10"}, {"x": 6.4, "y": 7.7, "text": "8"}, {"x": 7.5, "y": 7.7, "text": "6"},
    {"x": 9.0, "y": 7.7, "text": "4"}, {"x": 9.8, "y": 5.4, "text": "2"}
  ],
  "points": [{"x": 4.4, "y": 2.4, "label": "P"}] }
```

## Partial differential equations (Exercises 71–77)

**71.** Verify that $u = e^{-\alpha^2 k^2 t} \sin kx$ solves the *heat conduction equation* $u_t = \alpha^2 u_{xx}$.

**72.** Decide whether each function is a solution of Laplace's equation $u_{xx} + u_{yy} = 0$.
(a) $u = x^2 + y^2$  (b) $u = x^2 - y^2$
(c) $u = x^3 + 3xy^2$  (d) $u = \ln\sqrt{x^2 + y^2}$
(e) $u = \sin x \cosh y + \cos x \sinh y$  (f) $u = e^{-x}\cos y - e^{-y}\cos x$

**73.** Verify that $u = 1/\sqrt{x^2 + y^2 + z^2}$ solves the three-dimensional Laplace equation $u_{xx} + u_{yy} + u_{zz} = 0$.

**74.** Show that each function solves the wave equation $u_{tt} = a^2 u_{xx}$.
(a) $u = \sin(kx)\sin(akt)$  (b) $u = t/(a^2 t^2 - x^2)$
(c) $u = (x - at)^6 + (x + at)^6$  (d) $u = \sin(x - at) + \ln(x + at)$

**75.** If $f$ and $g$ are twice differentiable functions of one variable, show that
$$u(x, t) = f(x + at) + g(x - at)$$
solves the wave equation of Exercise 74.

**76.** If $u = e^{a_1 x_1 + a_2 x_2 + \cdots + a_n x_n}$, where $a_1^2 + a_2^2 + \cdots + a_n^2 = 1$, show that
$$\frac{\partial^2 u}{\partial x_1^2} + \frac{\partial^2 u}{\partial x_2^2} + \cdots + \frac{\partial^2 u}{\partial x_n^2} = u.$$

**77.** Verify that $z = \ln(e^x + e^y)$ satisfies both differential equations
$$\frac{\partial z}{\partial x} + \frac{\partial z}{\partial y} = 1 \qquad \text{and} \qquad \frac{\partial^2 z}{\partial x^2}\,\frac{\partial^2 z}{\partial y^2} - \left(\frac{\partial^2 z}{\partial x\,\partial y}\right)^2 = 0.$$

## Applications (Exercises 78–90)

**78.** Show that the Cobb-Douglas function $P = bL^{\alpha}K^{\beta}$ satisfies
$$L\frac{\partial P}{\partial L} + K\frac{\partial P}{\partial K} = (\alpha + \beta)P.$$

**79.** Show that the Cobb-Douglas function satisfies $P(L, K_0) = C_1(K_0)L^{\alpha}$ by solving the differential equation
$$\frac{dP}{dL} = \alpha\frac{P}{L}$$
(see Equation 5).

**80.** The temperature at a point $(x, y)$ of a flat metal plate is $T(x, y) = 60/(1 + x^2 + y^2)$ (°C, with $x$, $y$ in metres). Find the rate of change of temperature with distance at $(2, 1)$ (a) in the $x$-direction and (b) in the $y$-direction.

**81.** `[HINT]` Three conductors with resistances $R_1$, $R_2$, $R_3$ connected in parallel have total resistance $R$ given by
$$\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3}.$$
Find $\partial R/\partial R_1$.

**82.** For a fixed mass $m$ of ideal gas at absolute temperature $T$, pressure $P$ and volume $V$, the gas law is $PV = mRT$ ($R$ the gas constant). Show that
$$\frac{\partial P}{\partial V}\,\frac{\partial V}{\partial T}\,\frac{\partial T}{\partial P} = -1.$$

**83.** For the ideal gas of Exercise 82, show that
$$T\,\frac{\partial P}{\partial T}\,\frac{\partial V}{\partial T} = mR.$$

**84.** A model for the wind-chill index is
$$W = 13.12 + 0.6215T - 11.37v^{0.16} + 0.3965Tv^{0.16},$$
with $T$ the temperature (°C) and $v$ the wind speed (km/h). At $T = -15$ °C and $v = 30$ km/h, about how much should the apparent temperature $W$ drop if the actual temperature falls by 1 °C? And if the wind speed rises by 1 km/h?

**85.** A body of mass $m$ moving with velocity $v$ has kinetic energy $K = \tfrac{1}{2}mv^2$. Show that
$$\frac{\partial K}{\partial m}\,\frac{\partial^2 K}{\partial v^2} = K.$$

**86.** If $a$, $b$, $c$ are the sides of a triangle and $A$, $B$, $C$ the opposite angles, find $\partial A/\partial a$, $\partial A/\partial b$, $\partial A/\partial c$ by implicit differentiation of the Law of Cosines.

**87.** `[HINT]` Someone claims there is a function $f$ with $f_x(x, y) = x + 4y$ and $f_y(x, y) = 3x - y$. Should you believe it?

**88.** `[GRAPH]` The paraboloid $z = 6 - x - x^2 - 2y^2$ meets the plane $x = 1$ in a parabola. Find parametric equations of the tangent line to this parabola at $(1, 2, -4)$. Use a computer to graph the paraboloid, the parabola and the tangent line together.

**89.** The ellipsoid $4x^2 + 2y^2 + z^2 = 16$ meets the plane $y = 2$ in an ellipse. Find parametric equations of the tangent line to this ellipse at $(1, 2, 2)$.

**90.** A frost-penetration study modelled the temperature $T$ at time $t$ (days) and depth $x$ (feet) by
$$T(x, t) = T_0 + T_1 e^{-\lambda x}\sin(\omega t - \lambda x),$$
where $\omega = 2\pi/365$ and $\lambda$ is a positive constant.
(a) Find $\partial T/\partial x$. What does it mean physically?
(b) Find $\partial T/\partial t$. What does it mean physically?
(c) Show that $T$ satisfies the heat equation $T_t = kT_{xx}$ for a certain constant $k$.
(d) `[GRAPH]` With $\lambda = 0.2$, $T_0 = 0$ and $T_1 = 10$, use a computer to graph $T(x, t)$.
(e) What is the physical meaning of the term $-\lambda x$ in $\sin(\omega t - \lambda x)$?

## Theory and pathologies (Exercises 91–95)

**91.** Use Clairaut's Theorem to show that if the third-order partial derivatives of $f$ are continuous, then
$$f_{xyy} = f_{yxy} = f_{yyx}.$$

**92.** (a) How many $n$th-order partial derivatives does a function of two variables have?
(b) If they are all continuous, how many of them can be different?
(c) Answer (a) for a function of three variables.

**93.** If $f(x, y) = x(x^2 + y^2)^{-3/2} e^{\sin(x^2 y)}$, find $f_x(1, 0)$. [Stewart's suggestion: rather than computing $f_x(x, y)$ in general, use Equation 1 or Equation 2.]

**94.** If $f(x, y) = \sqrt[3]{x^3 + y^3}$, find $f_x(0, 0)$.

**95.** Let
$$f(x, y) = \begin{cases} \dfrac{x^3 y - xy^3}{x^2 + y^2} & \text{if } (x, y) \ne (0, 0) \\[2mm] 0 & \text{if } (x, y) = (0, 0) \end{cases}$$
(a) `[GRAPH]` Use a computer to graph $f$.
(b) Find $f_x(x, y)$ and $f_y(x, y)$ for $(x, y) \ne (0, 0)$.
(c) Find $f_x(0, 0)$ and $f_y(0, 0)$ using Equations 2 and 3.
(d) Show that $f_{xy}(0, 0) = -1$ and $f_{yx}(0, 0) = 1$.
(e) `[CAS]` Does (d) contradict Clairaut's Theorem? Use graphs of $f_{xy}$ and $f_{yx}$ to illustrate your answer.

A picture for 95(a): the surface is a gentle four-lobed "monkey-saddle-like" sheet that is perfectly smooth-looking near the origin, which is exactly why the failure of Clairaut there is surprising.

```plot
{ "type": "3d", "title": "Exercise 95(a) — f(x, y) = (x³y − xy³)/(x² + y²)", "width": 440, "height": 360,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-2, 2]},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "(x*x + y*y) < 1e-9 ? 0 : (x^3*y - x*y^3)/(x*x + y*y)", "x": [-2, 2], "y": [-2, 2], "grid": 24, "color": "#5b8fd1"}] }
```

---

## Study guide

- **Must-do computation:** 15, 19, 21, 22, 25, 28, 34, 37 (first partials with every rule: power, chain, quotient, $x^y$, FTC); 41, 42 (evaluate at a point); 45, 47 (implicit); 51, 55 (all second partials); 61, 65, 67 (higher order; in 67 use Clairaut to choose an easy order).
- **Meaning, not just mechanics:** 1, 3, 4 (sign and size of a partial from context or a table, using the averaged difference quotient), 5–8 and 70 (signs read off a picture), 10 and 69 (numerical estimates from a contour map or a table; 69 includes a mixed partial).
- **PDE checks:** 72 (classify six candidates for Laplace's equation), 74 and 75 (the travelling-wave form $f(x + at) + g(x - at)$), 71 and 90 (heat equation).
- **Applications:** 78–79 (Cobb-Douglas), 81 (parallel resistors), 82 (the surprising $-1$ product: partial derivatives do *not* cancel like fractions), 84 (wind chill).
- **Theory:** 87 (test with Clairaut: do the mixed partials agree?), 91–92 (counting distinct higher partials), 93–94 (use the limit definition when the formula is messy or undefined), 95 (the classic counterexample showing why Clairaut needs continuity).
