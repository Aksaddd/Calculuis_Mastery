# Section 14.5 — Exercises

*Covers pp. 907–909 of the book (PDF pp. 935–937). Full set: Exercises 1–58. Stewart groups them by technique; I preserve his groupings and numbering exactly.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Case 1: one independent variable (Exercises 1–6)

**1–6.** Use the Chain Rule to find $dz/dt$ or $dw/dt$.

**1.** $z = x^2 + y^2 + xy, \quad x = \sin t, \quad y = e^t$

**2.** $z = \cos(x + 4y), \quad x = 5t^4, \quad y = 1/t$

**3.** $z = \sqrt{1 + x^2 + y^2}, \quad x = \ln t, \quad y = \cos t$

**4.** $z = \tan^{-1}(y/x), \quad x = e^t, \quad y = 1 - e^{-t}$

**5.** `[HINT]` $w = xe^{y/z}, \quad x = t^2, \quad y = 1 - t, \quad z = 1 + 2t$

**6.** $w = \ln\sqrt{x^2 + y^2 + z^2}, \quad x = \sin t, \quad y = \cos t, \quad z = \tan t$

---

## Case 2: two independent variables (Exercises 7–12)

**7–12.** Use the Chain Rule to find $\partial z/\partial s$ and $\partial z/\partial t$.

**7.** $z = x^2 y^3, \quad x = s\cos t, \quad y = s\sin t$

**8.** $z = \arcsin(x - y), \quad x = s^2 + t^2, \quad y = 1 - 2st$

**9.** $z = \sin\theta\cos\phi, \quad \theta = st^2, \quad \phi = s^2 t$

**10.** $z = e^{x + 2y}, \quad x = s/t, \quad y = t/s$

**11.** `[HINT]` $z = e^r\cos\theta, \quad r = st, \quad \theta = \sqrt{s^2 + t^2}$

**12.** $z = \tan(u/v), \quad u = 2s + 3t, \quad v = 3s - 2t$

---

## The Chain Rule with numerical data (Exercises 13–16)

**13.** If $z = f(x, y)$, where $f$ is differentiable, and

$$x = g(t) \qquad y = h(t)$$
$$g(3) = 2 \qquad h(3) = 7$$
$$g'(3) = 5 \qquad h'(3) = -4$$
$$f_x(2, 7) = 6 \qquad f_y(2, 7) = -8$$

find $dz/dt$ when $t = 3$.

**14.** Let $W(s, t) = F(u(s, t), v(s, t))$, where $F$, $u$, and $v$ are differentiable, and

$$u(1, 0) = 2 \qquad v(1, 0) = 3$$
$$u_s(1, 0) = -2 \qquad v_s(1, 0) = 5$$
$$u_t(1, 0) = 6 \qquad v_t(1, 0) = 4$$
$$F_u(2, 3) = -1 \qquad F_v(2, 3) = 10$$

Find $W_s(1, 0)$ and $W_t(1, 0)$.

**15.** Suppose $f$ is a differentiable function of $x$ and $y$, and $g(u, v) = f(e^u + \sin v,\ e^u + \cos v)$. Use the table of values to calculate $g_u(0, 0)$ and $g_v(0, 0)$.

**Table for Exercises 15–16 — Values of $f$, $g$, $f_x$, $f_y$**

| | $f$ | $g$ | $f_x$ | $f_y$ |
|---|---|---|---|---|
| $(0, 0)$ | 3 | 6 | 4 | 8 |
| $(1, 2)$ | 6 | 3 | 2 | 5 |

**16.** Suppose $f$ is a differentiable function of $x$ and $y$, and $g(r, s) = f(2r - s,\ s^2 - 4r)$. Use the table of values in Exercise 15 to calculate $g_r(1, 2)$ and $g_s(1, 2)$.

---

## Tree diagrams (Exercises 17–20)

**17–20.** Use a tree diagram to write out the Chain Rule for the given case. Assume all functions are differentiable.

**17.** `[HINT]` $u = f(x, y)$, where $x = x(r, s, t)$, $y = y(r, s, t)$

**18.** $R = f(x, y, z, t)$, where $x = x(u, v, w)$, $y = y(u, v, w)$, $z = z(u, v, w)$, $t = t(u, v, w)$

**19.** $w = f(r, s, t)$, where $r = r(x, y)$, $s = s(x, y)$, $t = t(x, y)$

**20.** $t = f(u, v, w)$, where $u = u(p, q, r, s)$, $v = v(p, q, r, s)$, $w = w(p, q, r, s)$

---

## Partial derivatives at a point (Exercises 21–26)

**21–26.** Use the Chain Rule to find the indicated partial derivatives.

**21.** $z = x^2 + xy^3, \quad x = uv^2 + w^3, \quad y = u + ve^w$;
$\quad \dfrac{\partial z}{\partial u},\ \dfrac{\partial z}{\partial v},\ \dfrac{\partial z}{\partial w}$ when $u = 2,\ v = 1,\ w = 0$

**22.** $u = \sqrt{r^2 + s^2}, \quad r = y + x\cos t, \quad s = x + y\sin t$;
$\quad \dfrac{\partial u}{\partial x},\ \dfrac{\partial u}{\partial y},\ \dfrac{\partial u}{\partial t}$ when $x = 1,\ y = 2,\ t = 0$

**23.** $R = \ln(u^2 + v^2 + w^2), \quad u = x + 2y, \quad v = 2x - y, \quad w = 2xy$;
$\quad \dfrac{\partial R}{\partial x},\ \dfrac{\partial R}{\partial y}$ when $x = y = 1$

**24.** $M = xe^{y - z^2}, \quad x = 2uv, \quad y = u - v, \quad z = u + v$;
$\quad \dfrac{\partial M}{\partial u},\ \dfrac{\partial M}{\partial v}$ when $u = 3,\ v = -1$

**25.** $u = x^2 + yz, \quad x = pr\cos\theta, \quad y = pr\sin\theta, \quad z = p + r$;
$\quad \dfrac{\partial u}{\partial p},\ \dfrac{\partial u}{\partial r},\ \dfrac{\partial u}{\partial \theta}$ when $p = 2,\ r = 3,\ \theta = 0$

**26.** $Y = w\tan^{-1}(uv), \quad u = r + s, \quad v = s + t, \quad w = t + r$;
$\quad \dfrac{\partial Y}{\partial r},\ \dfrac{\partial Y}{\partial s},\ \dfrac{\partial Y}{\partial t}$ when $r = 1,\ s = 0,\ t = 1$

---

## Implicit differentiation with Equation 6 (Exercises 27–30)

**27–30.** Use Equation 6 to find $dy/dx$.

**27.** $\sqrt{xy} = 1 + x^2 y$

**28.** $y^5 + x^2 y^3 = 1 + ye^{x^2}$

**29.** $\cos(x - y) = xe^y$

**30.** $\sin x + \cos y = \sin x\cos y$

---

## Implicit differentiation with Equations 7 (Exercises 31–34)

**31–34.** Use Equations 7 to find $\partial z/\partial x$ and $\partial z/\partial y$.

**31.** $x^2 + y^2 + z^2 = 3xyz$

**32.** `[HINT]` $xyz = \cos(x + y + z)$

**33.** $x - z = \arctan(yz)$

**34.** $yz = \ln(x + z)$

---

## Applications: rates of change (Exercises 35–44)

**35.** `[HINT]` The temperature at a point $(x, y)$ is $T(x, y)$, measured in degrees Celsius. A bug crawls so that its position after $t$ seconds is given by $x = \sqrt{1 + t}$, $y = 2 + \frac{1}{3}t$, where $x$ and $y$ are measured in centimeters. The temperature function satisfies $T_x(2, 3) = 4$ and $T_y(2, 3) = 3$. How fast is the temperature rising on the bug's path after 3 seconds?

**36.** Wheat production $W$ in a given year depends on the average temperature $T$ and the annual rainfall $R$. Scientists estimate that the average temperature is rising at a rate of $0.15\,^\circ\text{C/year}$ and rainfall is decreasing at a rate of $0.1$ cm/year. They also estimate that, at current production levels, $\partial W/\partial T = -2$ and $\partial W/\partial R = 8$.
(a) What is the significance of the signs of these partial derivatives?
(b) Estimate the current rate of change of wheat production, $dW/dt$.

**37.** The speed of sound traveling through ocean water with salinity 35 parts per thousand has been modeled by the equation

$$C = 1449.2 + 4.6T - 0.055T^2 + 0.00029T^3 + 0.016D$$

where $C$ is the speed of sound (in meters per second), $T$ is the temperature (in degrees Celsius), and $D$ is the depth below the ocean surface (in meters). A scuba diver began a leisurely dive into the ocean water; the diver's depth and the surrounding water temperature over time are recorded in the following graphs. Estimate the rate of change (with respect to time) of the speed of sound through the ocean water experienced by the diver 20 minutes into the dive. What are the units?

> **Figure (Exercise 37) — Depth and temperature during the dive.** Two graphs side by side, both with $t$ (min) from 0 to about 45 on the horizontal axis (gridlines every 5, labels at 10, 20, 30, 40). Left: depth $D$ (m), vertical axis 0 to 20: the curve climbs quickly to about 5 by $t \approx 5$, levels off near 5–6 until $t \approx 15$, then rises with increasing slope, passing about 8 at $t = 20$, about 13 at $t = 30$, and leveling off near 20 around $t = 40$–$45$. Right: temperature $T$ ($^\circ$C), vertical axis 8 to 16: the curve starts near 16, decreases to about 14 at $t = 10$ and about 13 at $t = 20$, keeps falling slowly to about 12 at $t = 30$, then drops faster to a minimum near 9.5 at $t \approx 40$ before rising slightly. (Values read from the book's grid; your estimates may differ slightly.)

```plot
{ "title": "Exercise 37 — Diver's depth D (m) versus time t (min)", "width": 440, "height": 280,
  "xRange": [0, 46], "yRange": [0, 22], "xStep": 5, "yStep": 5, "xLabel": "t (min)", "yLabel": "D",
  "curves": [{"data": [[0,0],[2,3.5],[5,5],[8,5.2],[10,5.4],[13,6],[15,6.6],[18,7.5],[20,8.2],[23,9.5],[25,10.5],[28,12],[30,13.2],[33,15.5],[35,17],[38,18.8],[40,19.5],[42,19.8],[44,19.6]], "mode": "line", "color": "#1f6fb2", "width": 2}],
  "points": [{"x": 20, "y": 8.2, "style": "filled", "label": "t = 20"}] }
```

```plot
{ "title": "Exercise 37 — Water temperature T (°C) versus time t (min)", "width": 440, "height": 280,
  "xRange": [0, 46], "yRange": [8, 17], "xStep": 5, "yStep": 2, "xLabel": "t (min)", "yLabel": "T",
  "curves": [{"data": [[0,16.2],[3,15.3],[5,14.8],[8,14.3],[10,14],[13,13.6],[15,13.4],[18,13.2],[20,13],[23,12.8],[25,12.6],[28,12.2],[30,11.9],[33,11.2],[35,10.6],[38,9.8],[40,9.6],[42,9.7],[44,10]], "mode": "line", "color": "#b04a2f", "width": 2}],
  "points": [{"x": 20, "y": 13, "style": "filled", "label": "t = 20"}] }
```

**38.** The radius of a right circular cone is increasing at a rate of 1.8 in/s while its height is decreasing at a rate of 2.5 in/s. At what rate is the volume of the cone changing when the radius is 120 in. and the height is 140 in.?

**39.** `[HINT]` The length $\ell$, width $w$, and height $h$ of a box change with time. At a certain instant the dimensions are $\ell = 1$ m and $w = h = 2$ m, and $\ell$ and $w$ are increasing at a rate of 2 m/s while $h$ is decreasing at a rate of 3 m/s. At that instant find the rates at which the following quantities are changing.
(a) The volume
(b) The surface area
(c) The length of a diagonal

**40.** The voltage $V$ in a simple electrical circuit is slowly decreasing as the battery wears out. The resistance $R$ is slowly increasing as the resistor heats up. Use Ohm's Law, $V = IR$, to find how the current $I$ is changing at the moment when $R = 400\ \Omega$, $I = 0.08$ A, $dV/dt = -0.01$ V/s, and $dR/dt = 0.03\ \Omega/\text{s}$.

**41.** The pressure of 1 mole of an ideal gas is increasing at a rate of 0.05 kPa/s and the temperature is increasing at a rate of 0.15 K/s. Use the equation in Example 2 to find the rate of change of the volume when the pressure is 20 kPa and the temperature is 320 K.

**42.** Car A is traveling north on Highway 16 and car B is traveling west on Highway 83. Each car is approaching the intersection of these highways. At a certain moment, car A is 0.3 km from the intersection and traveling at 90 km/h while car B is 0.4 km from the intersection and traveling at 80 km/h. How fast is the distance between the cars changing at that moment?

**43.** One side of a triangle is increasing at a rate of 3 cm/s and a second side is decreasing at a rate of 2 cm/s. If the area of the triangle remains constant, at what rate does the angle between the sides change when the first side is 20 cm long, the second side is 30 cm, and the angle is $\pi/6$?

**44.** If a sound with frequency $f_s$ is produced by a source traveling along a line with speed $v_s$ and an observer is traveling with speed $v_o$ along the same line from the opposite direction toward the source, then the frequency of the sound heard by the observer is

$$f_o = \left(\frac{c + v_o}{c - v_s}\right) f_s$$

where $c$ is the speed of sound, about 332 m/s. (This is the **Doppler effect**.) Suppose that, at a particular moment, you are in a train traveling at 34 m/s and accelerating at 1.2 m/s$^2$. A train is approaching you from the opposite direction on the other track at 40 m/s, accelerating at 1.4 m/s$^2$, and sounds its whistle, which has a frequency of 460 Hz. At that instant, what is the perceived frequency that you hear and how fast is it changing?

---

## Identities for abstract functions (Exercises 45–48)

**45–48.** Assume that all the given functions are differentiable.

**45.** `[HINT]` If $z = f(x, y)$, where $x = r\cos\theta$ and $y = r\sin\theta$, (a) find $\partial z/\partial r$ and $\partial z/\partial\theta$ and (b) show that

$$\left(\frac{\partial z}{\partial x}\right)^2 + \left(\frac{\partial z}{\partial y}\right)^2 = \left(\frac{\partial z}{\partial r}\right)^2 + \frac{1}{r^2}\left(\frac{\partial z}{\partial \theta}\right)^2$$

**46.** If $u = f(x, y)$, where $x = e^s\cos t$ and $y = e^s\sin t$, show that

$$\left(\frac{\partial u}{\partial x}\right)^2 + \left(\frac{\partial u}{\partial y}\right)^2 = e^{-2s}\left[\left(\frac{\partial u}{\partial s}\right)^2 + \left(\frac{\partial u}{\partial t}\right)^2\right]$$

**47.** `[HINT]` If $z = f(x - y)$, show that $\dfrac{\partial z}{\partial x} + \dfrac{\partial z}{\partial y} = 0$.

**48.** If $z = f(x, y)$, where $x = s + t$ and $y = s - t$, show that

$$\left(\frac{\partial z}{\partial x}\right)^2 - \left(\frac{\partial z}{\partial y}\right)^2 = \frac{\partial z}{\partial s}\,\frac{\partial z}{\partial t}$$

---

## Second derivatives and homogeneous functions (Exercises 49–58)

**49–54.** Assume that all the given functions have continuous second-order partial derivatives.

**49.** Show that any function of the form

$$z = f(x + at) + g(x - at)$$

is a solution of the wave equation

$$\frac{\partial^2 z}{\partial t^2} = a^2\,\frac{\partial^2 z}{\partial x^2}$$

[*Hint:* Let $u = x + at$, $v = x - at$.]

**50.** If $u = f(x, y)$, where $x = e^s\cos t$ and $y = e^s\sin t$, show that

$$\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = e^{-2s}\left[\frac{\partial^2 u}{\partial s^2} + \frac{\partial^2 u}{\partial t^2}\right]$$

**51.** If $z = f(x, y)$, where $x = r^2 + s^2$ and $y = 2rs$, find $\partial^2 z/\partial r\,\partial s$. (Compare with Example 7.)

**52.** If $z = f(x, y)$, where $x = r\cos\theta$ and $y = r\sin\theta$, find (a) $\partial z/\partial r$, (b) $\partial z/\partial\theta$, and (c) $\partial^2 z/\partial r\,\partial\theta$.

**53.** If $z = f(x, y)$, where $x = r\cos\theta$ and $y = r\sin\theta$, show that

$$\frac{\partial^2 z}{\partial x^2} + \frac{\partial^2 z}{\partial y^2} = \frac{\partial^2 z}{\partial r^2} + \frac{1}{r^2}\,\frac{\partial^2 z}{\partial \theta^2} + \frac{1}{r}\,\frac{\partial z}{\partial r}$$

**54.** Suppose $z = f(x, y)$, where $x = g(s, t)$ and $y = h(s, t)$.
(a) Show that

$$\frac{\partial^2 z}{\partial t^2} = \frac{\partial^2 z}{\partial x^2}\left(\frac{\partial x}{\partial t}\right)^2 + 2\,\frac{\partial^2 z}{\partial x\,\partial y}\,\frac{\partial x}{\partial t}\,\frac{\partial y}{\partial t} + \frac{\partial^2 z}{\partial y^2}\left(\frac{\partial y}{\partial t}\right)^2 + \frac{\partial z}{\partial x}\,\frac{\partial^2 x}{\partial t^2} + \frac{\partial z}{\partial y}\,\frac{\partial^2 y}{\partial t^2}$$

(b) Find a similar formula for $\partial^2 z/\partial s\,\partial t$.

**55.** A function $f$ is called **homogeneous of degree $n$** if it satisfies the equation $f(tx, ty) = t^n f(x, y)$ for all $t$, where $n$ is a positive integer and $f$ has continuous second-order partial derivatives.
(a) Verify that $f(x, y) = x^2 y + 2xy^2 + 5y^3$ is homogeneous of degree 3.
(b) Show that if $f$ is homogeneous of degree $n$, then

$$x\,\frac{\partial f}{\partial x} + y\,\frac{\partial f}{\partial y} = n f(x, y)$$

[*Hint:* Use the Chain Rule to differentiate $f(tx, ty)$ with respect to $t$.]

**56.** If $f$ is homogeneous of degree $n$, show that

$$x^2\,\frac{\partial^2 f}{\partial x^2} + 2xy\,\frac{\partial^2 f}{\partial x\,\partial y} + y^2\,\frac{\partial^2 f}{\partial y^2} = n(n - 1) f(x, y)$$

**57.** If $f$ is homogeneous of degree $n$, show that

$$f_x(tx, ty) = t^{n-1} f_x(x, y)$$

**58.** Suppose that the equation $F(x, y, z) = 0$ implicitly defines each of the three variables $x$, $y$, and $z$ as functions of the other two: $z = f(x, y)$, $y = g(x, z)$, $x = h(y, z)$. If $F$ is differentiable and $F_x$, $F_y$, and $F_z$ are all nonzero, show that

$$\frac{\partial z}{\partial x}\,\frac{\partial x}{\partial y}\,\frac{\partial y}{\partial z} = -1$$

---

## Study guide

- **Mechanics (do several of each):** 1, 5 (Case 1); 7, 11 (Case 2); 21, 25 (general version at a point). Practise finding the values of the intermediate variables *before* differentiating; it makes the arithmetic trivial.
- **Numerical data, no formulas:** 13–16. These are the purest test of the Chain Rule's structure, because you can't fall back on substituting and differentiating directly. Exercise 15–16 also check that you evaluate $f_x$, $f_y$ at the *intermediate* point, not at the input point.
- **Tree diagrams:** do 17 and 20. If you can write these without hesitation, every later problem is bookkeeping.
- **Implicit differentiation:** 27, 29, 31, 32. Mind the minus sign in $-F_x/F_y$ and $-F_x/F_z$.
- **Applications:** 35 (the classic "temperature along a path"), 39 (three related rates in one setting), 42 (compare with Section 3.9), 44 (Doppler: a quotient with both numerator and denominator moving). 37 trains reading rates from graphs.
- **Proof-style identities:** 45 (polar form of $|\nabla z|^2$), 47, 49 (d'Alembert's solution of the wave equation), 53 (the Laplacian in polar coordinates, used throughout physics and PDEs). 51 and 54 drill the Example 7 trap: partials of $f$ must themselves be differentiated with the Chain Rule.
- **Homogeneous functions:** 55 (Euler's theorem). In economics, a constant-returns-to-scale production function is homogeneous of degree 1, and 55(b) then says output equals the sum of each input times its marginal product. 58 is a famous "partial derivatives are not fractions" warning: the cyclic product is $-1$, not $1$.
