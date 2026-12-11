# Section 14.4 — Exercises

*Covers pp. 899–900 of the book (PDF pp. 927–928). Full set: Exercises 1–46. I keep Stewart's numbering and groupings; the instructions are restated in my own words, with all the mathematical data intact.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Tangent planes (Exercises 1–10)

**1–6.** Write an equation of the tangent plane to the surface at the given point.

**1.** $z = 4x^2 - y^2 + 2y$, $\quad(-1, 2, 4)$

**2.** $z = 3(x - 1)^2 + 2(y + 3)^2 + 7$, $\quad(2, -2, 12)$

**3.** $z = \sqrt{xy}$, $\quad(1, 1, 1)$

**4.** $z = y \ln x$, $\quad(1, 4, 0)$

**5.** $z = y\cos(x - y)$, $\quad(2, 2, 2)$

**6.** $z = e^{x^2 - y^2}$, $\quad(1, -1, 1)$

**7–8.** `[GRAPH]` Graph the surface together with its tangent plane at the given point, choosing a domain and viewpoint that show both clearly. Then zoom in until you can no longer tell the surface from the plane.

**7.** `[GRAPH]` $z = x^2 + xy + 3y^2$, $\quad(1, 1, 5)$

**8.** `[GRAPH]` $z = \arctan(xy^2)$, $\quad(1, 1, \pi/4)$

**9–10.** `[CAS]` Use a computer algebra system to compute the partial derivatives and to draw $f$ with its tangent plane at the given point; then zoom in until the two become indistinguishable.

**9.** `[CAS]` $f(x, y) = \dfrac{xy\sin(x - y)}{1 + x^2 + y^2}$, $\quad(1, 1, 0)$

**10.** `[CAS]` $f(x, y) = e^{-xy/10}\left(\sqrt{x} + \sqrt{y} + \sqrt{xy}\right)$, $\quad(1, 1, 3e^{-0.1})$

---

## Differentiability and linearization (Exercises 11–18)

**11–16.** Say why $f$ is differentiable at the given point, then find its linearization $L(x, y)$ there.

**11.** `[HINT]` $f(x, y) = x\sqrt{y}$, $\quad(1, 4)$

**12.** $f(x, y) = x^3 y^4$, $\quad(1, 1)$

**13.** $f(x, y) = \dfrac{x}{x + y}$, $\quad(2, 1)$

**14.** $f(x, y) = \sqrt{x + e^{4y}}$, $\quad(3, 0)$

**15.** $f(x, y) = e^{-xy}\cos y$, $\quad(\pi, 0)$

**16.** $f(x, y) = \sin(2x + 3y)$, $\quad(-3, 2)$

**17–18.** Check that the stated linear approximation at $(0, 0)$ is correct.

**17.** $\dfrac{2x + 3}{4y + 1} \approx 3 + 2x - 12y$

**18.** $\sqrt{y + \cos^2 x} \approx 1 + \tfrac12 y$

---

## Linear approximation of values (Exercises 19–24)

**19.** Find the linear approximation of $f(x, y) = \sqrt{20 - x^2 - 7y^2}$ at $(2, 1)$ and use it to estimate $f(1.95, 1.08)$.

**20.** `[GRAPH]` Find the linear approximation of $f(x, y) = \ln(x - 3y)$ at $(7, 2)$ and use it to estimate $f(6.9, 2.06)$. Graph $f$ and the tangent plane together to illustrate.

**21.** `[HINT]` Find the linear approximation of $f(x, y, z) = \sqrt{x^2 + y^2 + z^2}$ at $(3, 2, 6)$ and use it to estimate $\sqrt{(3.02)^2 + (1.97)^2 + (5.99)^2}$.

**22.** Wave height $h$ (in feet) in the open sea depends on the wind speed $v$ (knots) and on the time $t$ (hours) the wind has blown at that speed, $h = f(v, t)$:

**Table — Wave heights $h = f(v, t)$ (ft)**

| $v$ (knots) \ $t$ (hours) | 5 | 10 | 15 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|---|---|
| **20** | 5 | 7 | 8 | 8 | 9 | 9 | 9 |
| **30** | 9 | 13 | 16 | 17 | 18 | 19 | 19 |
| **40** | 14 | 21 | 25 | 28 | 31 | 33 | 33 |
| **50** | 19 | 29 | 36 | 40 | 45 | 48 | 50 |
| **60** | 24 | 37 | 47 | 54 | 62 | 67 | 69 |

From the table, build a linear approximation to $h$ for $v$ near $40$ knots and $t$ near $20$ hours. Then estimate the wave height after the wind has blown for $24$ hours at $43$ knots.

**23.** Using the heat-index table of Example 3, find a linear approximation to $I = f(T, H)$ for $T$ near $94°$F and $H$ near $80\%$, and use it to estimate the heat index at $95°$F and $78\%$ humidity.

**24.** The wind-chill index $W$ is the perceived temperature when the actual temperature is $T$ and the wind speed is $v$, so $W = f(T, v)$. Here is an excerpt of Table 1 of Section 14.1:

**Table — Wind-chill index $W = f(T, v)$ (°C)**

| $T$ (°C) \ $v$ (km/h) | 20 | 30 | 40 | 50 | 60 | 70 |
|---|---|---|---|---|---|---|
| **−10** | −18 | −20 | −21 | −22 | −23 | −23 |
| **−15** | −24 | −26 | −27 | −29 | −30 | −30 |
| **−20** | −30 | −33 | −34 | −35 | −36 | −37 |
| **−25** | −37 | −39 | −41 | −42 | −43 | −44 |

Find a linear approximation to $W$ for $T$ near $-15°$C and $v$ near $50$ km/h, and use it to estimate the wind chill at $-17°$C with a $55$ km/h wind.

---

## Differentials (Exercises 25–32)

**25–30.** Compute the differential of the function.

**25.** $z = x^3 \ln(y^2)$

**26.** $v = y\cos xy$

**27.** $m = p^5 q^3$

**28.** $T = \dfrac{v}{1 + uvw}$

**29.** $R = \alpha\beta^2\cos\gamma$

**30.** $w = xye^{xz}$

**31.** `[HINT]` Let $z = 5x^2 + y^2$. As $(x, y)$ moves from $(1, 2)$ to $(1.05, 2.1)$, compare $\Delta z$ with $dz$.

**32.** Let $z = x^2 - xy + 3y^2$. As $(x, y)$ moves from $(3, -1)$ to $(2.96, -0.95)$, compare $\Delta z$ with $dz$.

---

## Applications: error estimation and small changes (Exercises 33–41)

**33.** A rectangle's length and width are measured as $30$ cm and $24$ cm, each with error at most $0.1$ cm. Estimate with differentials the maximum error in the computed area.

**34.** A closed rectangular box measures $80$ cm by $60$ cm by $50$ cm, each dimension possibly off by $0.2$ cm. Estimate with differentials the maximum error in the computed surface area.

**35.** `[HINT]` A closed tin can has diameter $8$ cm and height $12$ cm, and the tin is $0.04$ cm thick. Use differentials to estimate the amount of tin.

**36.** A closed cylindrical can is $10$ cm high and $4$ cm in diameter; the metal is $0.1$ cm thick in the top and bottom and $0.05$ cm thick in the sides. Use differentials to estimate the amount of metal.

**37.** `[HINT]` A stripe $3$ in. wide is painted around the boundary of a $100$ ft by $200$ ft rectangle. Approximate with differentials the number of square feet of paint in the stripe.

**38.** For one mole of an ideal gas, $PV = 8.31T$, with $P$ in kilopascals, $V$ in liters and $T$ in kelvins. Use differentials to approximate the change in pressure when the volume goes from $12$ L to $12.3$ L and the temperature drops from $310$ K to $305$ K.

**39.** Three resistors with resistances $R_1, R_2, R_3$ connected in parallel have total resistance $R$ given by
$$\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3}.$$
With measured values $R_1 = 25\ \Omega$, $R_2 = 40\ \Omega$, $R_3 = 50\ \Omega$, each possibly off by $0.5\%$, estimate the maximum error in the computed $R$.

**40.** Four positive numbers, each less than $50$, are rounded to one decimal place and then multiplied. Estimate with differentials the largest possible error in the product caused by the rounding.

**41.** A model for human body surface area is $S = 0.1091\,w^{0.425} h^{0.725}$, with weight $w$ in pounds, height $h$ in inches and $S$ in square feet. If $w$ and $h$ are each measured with error at most $2\%$, estimate with differentials the maximum percentage error in $S$.

---

## Theory (Exercises 42–46)

**42.** You need the tangent plane to a surface $S$ at $P(2, 1, 3)$ but have no equation for $S$. You do know that both curves
$$\mathbf{r}_1(t) = \langle 2 + 3t,\ 1 - t^2,\ 3 - 4t + t^2\rangle \qquad \mathbf{r}_2(u) = \langle 1 + u^2,\ 2u^3 - 1,\ 2u + 1\rangle$$
lie on $S$. Find the tangent plane at $P$.

**43–44.** Prove the function is differentiable by exhibiting $\varepsilon_1$ and $\varepsilon_2$ that satisfy Definition 7.

**43.** `[HINT]` $f(x, y) = x^2 + y^2$

**44.** $f(x, y) = xy - 5y^2$

**45.** `[HINT]` Prove that a function of two variables that is differentiable at $(a, b)$ is continuous at $(a, b)$. (Suggestion from the book: show that $\displaystyle\lim_{(\Delta x, \Delta y) \to (0, 0)} f(a + \Delta x, b + \Delta y) = f(a, b)$.)

**46.** (a) The function
$$f(x, y) = \begin{cases} \dfrac{xy}{x^2 + y^2} & \text{if } (x, y) \neq (0, 0) \\[2mm] 0 & \text{if } (x, y) = (0, 0) \end{cases}$$
is the one graphed in Figure 4. Show that $f_x(0, 0)$ and $f_y(0, 0)$ exist but that $f$ is not differentiable at $(0, 0)$. [Use Exercise 45.]
(b) Explain why $f_x$ and $f_y$ fail to be continuous at $(0, 0)$.

---

## Study guide

**Must-do list.**

- **1, 3, 5** — the tangent-plane formula (2) in its three flavours: polynomial, root, and a Chain Rule inside a product. Always check the point is on the surface first.
- **11, 13, 15** — the two-step pattern "partials are continuous, so Theorem 8 gives differentiability; then write $L$". Graders want the justification sentence, not just $L$.
- **19, 21** — linearization as a hand-calculation tool; 21 is the three-variable version and is the cleanest example of choosing a convenient base point.
- **22 or 24** — linear approximation from a table, estimating partials by averaging forward and backward difference quotients exactly as in Example 3.
- **31** — $dz$ versus $\Delta z$: makes the geometry of Figure 7 concrete.
- **33, 35, 39** — error estimation. In 35–37 the "error" $dr$, $dh$ is really a thickness, so the differential estimates a *volume of material* or an *area of paint*; in 39 differentiate the relation implicitly before plugging numbers.
- **41** — relative error via logarithmic differentiation: $\dfrac{dS}{S} = 0.425\dfrac{dw}{w} + 0.725\dfrac{dh}{h}$.
- **45 and 46** — the theory core of the section: differentiable implies continuous, so the Figure 4 function (discontinuous at the origin) cannot be differentiable even though both partials exist.

**Optional but illuminating.** 7–10 (zooming in until the surface turns into a plane is the best way to *feel* differentiability), 42 (tangent vectors of curves on a surface span the tangent plane: a preview of the gradient in Section 14.6), 43–44 (one pass through Definition 7 by hand).

**Common traps.** Using $\Delta y$ with the wrong sign when a variable decreases (Examples 4, 32, 38); forgetting that $|dV|$ is maximised by choosing every $dx_i$ with the sign of its partial derivative; and confusing "partials exist" with "differentiable".
