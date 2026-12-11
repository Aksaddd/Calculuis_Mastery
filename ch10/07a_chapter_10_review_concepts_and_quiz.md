# Chapter 10 Review — Concept Check and True-False Quiz

*Covers p. 669 of the book (PDF p. 697). The Concept Check questions, each followed by a model answer, then the True-False Quiz with every verdict argued out. Unit 2 holds the Review Exercises (pp. 670–671).*

---

Chapter 10 replaced "a curve is the graph of $y = f(x)$" with two more flexible descriptions: a curve traced by a moving point $(f(t), g(t))$, and a curve described by distance and direction from a pole, $r = f(\theta)$. Then it used both descriptions to treat the conic sections in one stroke. The Concept Check asks you to recall the toolkit, and the True-False Quiz tests whether you know where it breaks. Write your own answer to each question before you read mine. The quiz items in particular are built around the classic traps.

## Concept Check

**1. (a)** What is a parametric curve? **(b)** How do you sketch one?

*Answer.* (a) Take two functions $f$ and $g$ defined on an interval $I$. As the **parameter** $t$ runs through $I$, the point
$$(x, y) = (f(t),\, g(t))$$
traces a set of points $C$, called a **parametric curve**. Here $t$ is the parameter (often time), $x = f(t)$ is the horizontal position and $y = g(t)$ the vertical position at that value of $t$. A parametrized curve has a *direction*, the direction of increasing $t$, and it can pass the same point more than once. A graph $y = F(x)$ can do neither.

(b) There are two ways. One is to make a table of $t$, $x$, $y$, plot the points in order of increasing $t$ and join them, with arrows showing the direction of travel. The other is to eliminate $t$ to get a Cartesian equation, recognize that curve, and then use the parametrization to decide which part of it is traced and in which direction. Elimination alone can give the wrong picture: True-False Question 7 below shows how.

**2. (a)** How do you find the slope of a tangent to a parametric curve? **(b)** How do you find the area under one?

*Answer.* (a) By the Chain Rule,
$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} \qquad \text{provided } \frac{dx}{dt} \ne 0.$$
Here $dy/dt = g'(t)$ and $dx/dt = f'(t)$ are the rates of change of the two coordinates with respect to the parameter $t$. The tangent is horizontal where $dy/dt = 0$ and $dx/dt \ne 0$, and vertical where $dx/dt = 0$ and $dy/dt \ne 0$. If both vanish, you have to investigate further (see Quiz Question 1).

(b) Start from $A = \int_a^b y\,dx$ and substitute $y = g(t)$, $dx = f'(t)\,dt$:
$$A = \int_\alpha^\beta g(t)\, f'(t)\, dt .$$
Here $A$ is the area between the curve and the $x$-axis, and $\alpha$, $\beta$ are the parameter values at the left and right ends, $x = a$ and $x = b$. If the curve is traced from right to left, then $t = \beta$ corresponds to the left end. You either swap the limits or take the absolute value.

**3.** Write an expression for **(a)** the length of a parametric curve, **(b)** the area of the surface obtained by rotating a parametric curve about the $x$-axis.

*Answer.* Suppose $x = f(t)$, $y = g(t)$, $\alpha \le t \le \beta$, where $f'$ and $g'$ are continuous and the curve is traversed exactly once as $t$ increases. Then

(a)
$$L = \int_\alpha^\beta \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\; dt$$

(b)
$$S = \int_\alpha^\beta 2\pi y \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\; dt \qquad (y \ge 0)$$

Here $L$ is the arc length, $S$ the surface area, $dx/dt$ and $dy/dt$ the components of the velocity, and the square root the **speed** $ds/dt$. In (b), $2\pi y$ is the circumference of the circle that the point at height $y$ sweeps out. Both formulas say "add up speed × time", weighted in (b) by that circumference.

**4. (a)** Use a diagram to explain the meaning of the polar coordinates $(r, \theta)$ of a point. **(b)** Write equations for the Cartesian coordinates $(x, y)$ in terms of the polar coordinates. **(c)** What equations would you use to find the polar coordinates if you knew the Cartesian coordinates?

*Answer.* (a) Fix a point $O$, the **pole**, and a ray from it, the **polar axis** (the positive $x$-axis). For a point $P$, $r$ is the directed distance from $O$ to $P$ and $\theta$ is the angle from the polar axis to the ray $OP$, counterclockwise positive. If $r < 0$, you go $|r|$ units in the *opposite* direction, so $(-r, \theta)$ and $(r, \theta + \pi)$ are the same point. Every point has infinitely many polar representations.

> **Figure A — Polar coordinates of a point.** The pole $O$ at the origin, the polar axis along the positive $x$-axis, and a point $P$ at distance $r = 2$ along the ray at angle $\theta = 0.9$ rad. The dashed segments show the Cartesian projections $x = r\cos\theta$ and $y = r\sin\theta$.

```plot
{ "title": "Figure A — P(r, θ) with r = 2, θ = 0.9", "width": 420, "height": 320, "xRange": [-0.5, 2.5], "yRange": [-0.5, 2.2], "xStep": 0.5, "yStep": 0.5,
  "arrows": [{"from": [0, 0], "to": [1.2432, 1.5667], "color": "#1f6fb2", "label": "r"}],
  "curves": [{"param": {"x": "0.5*cos(t)", "y": "0.5*sin(t)"}, "t": [0, 0.9], "color": "#b04a2f", "arrow": true}],
  "lines": [{"type": "vertical", "x": 1.2432, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": 1.5667, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 1.2432, "y": 1.5667, "label": "P(r, θ)"}, {"x": 0, "y": 0, "label": "O"}],
  "annotations": [{"x": 0.62, "y": 0.28, "text": "θ", "color": "#b04a2f"}, {"x": 1.5, "y": -0.25, "text": "polar axis"}] }
```

(b)
$$x = r\cos\theta, \qquad y = r\sin\theta$$

(c)
$$r^2 = x^2 + y^2, \qquad \tan\theta = \frac{y}{x}\ (x \ne 0)$$

In all of these, $x$ and $y$ are the Cartesian coordinates of the point and $r$ and $\theta$ its polar coordinates. The equation $\tan\theta = y/x$ does not pin down $\theta$: it determines $\theta$ only up to a multiple of $\pi$. You choose the quadrant by looking at the signs of $x$ and $y$ (Quiz Question 4).

**5. (a)** How do you find the slope of a tangent line to a polar curve? **(b)** The area of a region bounded by a polar curve? **(c)** The length of a polar curve?

*Answer.* (a) Treat $\theta$ as a parameter: $x = r\cos\theta = f(\theta)\cos\theta$ and $y = f(\theta)\sin\theta$. Then
$$\frac{dy}{dx} = \frac{\dfrac{dr}{d\theta}\sin\theta + r\cos\theta}{\dfrac{dr}{d\theta}\cos\theta - r\sin\theta},$$
where $r = f(\theta)$ is the polar equation and $dr/d\theta = f'(\theta)$. At the pole ($r = 0$) this reduces to $dy/dx = \tan\theta$, so the curve leaves the pole along the ray $\theta$.

(b) For the region bounded by $r = f(\theta)$ and the rays $\theta = a$ and $\theta = b$ (with $0 < b - a \le 2\pi$):
$$A = \int_a^b \tfrac12 r^2\, d\theta = \int_a^b \tfrac12 [f(\theta)]^2\, d\theta .$$
Here $A$ is the area and $\tfrac12 r^2\,d\theta$ is the area of a thin circular sector of radius $r$ and angle $d\theta$. The usual trap is getting the limits wrong. Sketch the curve first and choose $a$, $b$ so that the region is swept exactly once.

(c)
$$L = \int_a^b \sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\; d\theta ,$$
where $L$ is the arc length from $\theta = a$ to $\theta = b$. This is formula 3(a) with $\theta$ as the parameter, after the cross terms cancel.

**6. (a)** Give a geometric definition of a parabola. **(b)** Write an equation of a parabola with focus $(0, p)$ and directrix $y = -p$. What if the focus is $(p, 0)$ and the directrix is $x = -p$?

*Answer.* (a) A **parabola** is the set of points in a plane that are equidistant from a fixed point $F$ (the **focus**) and a fixed line $l$ (the **directrix**).

(b)
$$x^2 = 4py \qquad\text{and}\qquad y^2 = 4px ,$$
where $p$ is the signed distance from the vertex (the origin) to the focus. The first parabola opens up if $p > 0$ and down if $p < 0$. The second opens right or left.

**7. (a)** Give a definition of an ellipse in terms of foci. **(b)** Write an equation for the ellipse with foci $(\pm c, 0)$ and vertices $(\pm a, 0)$.

*Answer.* (a) An **ellipse** is the set of points in a plane the sum of whose distances from two fixed points $F_1$, $F_2$ (the **foci**) is a constant, $2a$.

(b)
$$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad b^2 = a^2 - c^2 ,$$
where $a$ is the semimajor axis (the distance from center to vertex), $b$ the semiminor axis and $c$ the distance from the center to each focus, with $a > c \ge 0$.

**8. (a)** Give a definition of a hyperbola in terms of foci. **(b)** Write an equation for the hyperbola with foci $(\pm c, 0)$ and vertices $(\pm a, 0)$. **(c)** Write equations for its asymptotes.

*Answer.* (a) A **hyperbola** is the set of points in a plane the *difference* of whose distances from two fixed points (the foci) is a constant, $\pm 2a$.

(b)
$$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad c^2 = a^2 + b^2 ,$$
with $a$ the center-to-vertex distance, $c$ the center-to-focus distance ($c > a$) and $b = \sqrt{c^2 - a^2}$.

(c)
$$y = \pm\frac{b}{a}\,x .$$

Compare the signs in 7(b) and 8(b): for the ellipse $a$ is the largest of $a, b, c$, while for the hyperbola $c$ is the largest. Mixing these up is the most common error in the conic exercises.

**9. (a)** What is the eccentricity of a conic section? **(b)** What can you say about it for an ellipse, a hyperbola, a parabola? **(c)** Write a polar equation for a conic with eccentricity $e$ and directrix $x = d$. What if the directrix is $x = -d$, $y = d$, $y = -d$?

*Answer.* (a) Let $F$ be a focus and $l$ the corresponding directrix. The conic is the set of points $P$ with
$$\frac{|PF|}{|Pl|} = e ,$$
where $|PF|$ is the distance from $P$ to the focus, $|Pl|$ the distance from $P$ to the directrix, and the constant $e > 0$ is the **eccentricity**. For an ellipse or hyperbola in the standard positions of 7 and 8, $e = c/a$.

(b) Ellipse: $e < 1$. Parabola: $e = 1$. Hyperbola: $e > 1$. As $e \to 0$ an ellipse becomes rounder (a circle is the limit). As $e \to 1^-$ it stretches out toward a parabola.

(c) With the focus at the origin and $d > 0$:

| Directrix | Polar equation |
|---|---|
| $x = d$ | $r = \dfrac{ed}{1 + e\cos\theta}$ |
| $x = -d$ | $r = \dfrac{ed}{1 - e\cos\theta}$ |
| $y = d$ | $r = \dfrac{ed}{1 + e\sin\theta}$ |
| $y = -d$ | $r = \dfrac{ed}{1 - e\sin\theta}$ |

Here $r$ and $\theta$ are the polar coordinates of a point of the conic, $e$ is the eccentricity and $d$ is the distance from the focus (the pole) to the directrix. Read the equation backward too. Make the constant term in the denominator equal to 1; then the coefficient of $\cos\theta$ or $\sin\theta$ is $e$, the numerator divided by $e$ is $d$, and the sign and trig function tell you where the directrix lies. This is how planetary orbits (Section 10.6) are written with the sun at the pole.

---

## True-False Quiz

Decide whether each statement is true or false. If it is true, explain why. If it is false, explain why or give an example that disproves it.

**1.** If the parametric curve $x = f(t)$, $y = g(t)$ satisfies $g'(1) = 0$, then it has a horizontal tangent when $t = 1$.

*False.* The slope is $g'(t)/f'(t)$, and the argument needs $f'(1) \ne 0$. If $f'(1) = 0$ as well, the slope is an indeterminate $0/0$ and anything can happen. Take $x = (t - 1)^3$, $y = (t - 1)^2$. Then $g'(1) = 0$, but the curve is $y = x^{2/3}$. It has a cusp at the origin with a **vertical** tangent, because $dy/dx = \dfrac{2(t-1)}{3(t-1)^2} = \dfrac{2}{3(t-1)} \to \pm\infty$ as $t \to 1$.

> **Figure B — The counterexample to Question 1.** The curve $x = (t-1)^3$, $y = (t-1)^2$, $-0.5 \le t \le 2.5$, which is $y = x^{2/3}$. At $t = 1$ (the origin) both derivatives vanish and the curve has a cusp with a vertical tangent, not a horizontal one.

```plot
{ "title": "Figure B — x = (t−1)³, y = (t−1)²", "width": 440, "height": 300, "xRange": [-3.5, 3.5], "yRange": [-0.5, 2.5], "xStep": 1, "yStep": 0.5,
  "curves": [{"param": {"x": "(t-1)^3", "y": "(t-1)^2"}, "t": [-0.5, 2.5], "color": "#1f6fb2", "arrow": true}],
  "points": [{"x": 0, "y": 0, "label": "t = 1"}] }
```

**2.** If $x = f(t)$ and $y = g(t)$ are twice differentiable, then $\dfrac{d^2y}{dx^2} = \dfrac{d^2y/dt^2}{d^2x/dt^2}$.

*False.* The second derivative is the derivative *with respect to $x$* of $dy/dx$, so
$$\frac{d^2y}{dx^2} = \frac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{dx/dt} .$$
Counterexample: $x = t^2$, $y = t^2$ ($t > 0$). The curve is part of the line $y = x$, so $d^2y/dx^2 = 0$. The proposed formula gives $2/2 = 1$.

**3.** The length of the curve $x = f(t)$, $y = g(t)$, $a \le t \le b$, is $\displaystyle\int_a^b \sqrt{[f'(t)]^2 + [g'(t)]^2}\,dt$.

*False* as stated. The integral measures the total *distance traveled*. It equals the length only if the curve is traversed exactly once as $t$ goes from $a$ to $b$. For $x = \cos t$, $y = \sin t$, $0 \le t \le 4\pi$, the integral is $\int_0^{4\pi} 1\,dt = 4\pi$, but the curve, the unit circle, has length $2\pi$.

**4.** If a point is represented by $(x, y)$ in Cartesian coordinates (where $x \ne 0$) and $(r, \theta)$ in polar coordinates, then $\theta = \tan^{-1}(y/x)$.

*False.* $\tan^{-1}$ only returns angles in $(-\pi/2, \pi/2)$, which point into the right half-plane. Take the point $(-1, 1)$ with $r = \sqrt2 > 0$. Its angle is $\theta = 3\pi/4$, but $\tan^{-1}(1/(-1)) = -\pi/4$. Also, $\theta$ is only determined up to multiples of $2\pi$, so no single formula can give "the" $\theta$.

**5.** The polar curves $r = 1 - \sin 2\theta$ and $r = \sin 2\theta - 1$ have the same graph.

*True.* The second equation is $r = -(1 - \sin 2\theta)$. Suppose $(r, \theta)$ is on the first curve. Then the point $(-r, \theta + \pi)$ is the same point, and since $\sin 2(\theta + \pi) = \sin 2\theta$,
$$-r = -(1 - \sin 2\theta) = \sin 2(\theta+\pi) - 1 ,$$
so $(-r, \theta + \pi)$ satisfies the second equation. The argument also works in reverse. Each curve is the other traced half a turn out of phase.

> **Figure C — The curve of Question 5.** The polar curve $r = 1 - \sin 2\theta$, $0 \le \theta \le 2\pi$. It is a "peanut" pinched to the pole at $\theta = \pi/4$ and $5\pi/4$ and reaching out to $r = 2$ at $\theta = 3\pi/4$ and $7\pi/4$. The same set of points is traced by $r = \sin 2\theta - 1$.

```plot
{ "title": "Figure C — r = 1 − sin 2θ (and r = sin 2θ − 1)", "width": 400, "height": 380, "xRange": [-2, 2], "yRange": [-2, 2], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"polar": "1 - sin(2*t)", "t": [0, 6.2832], "color": "#1f6fb2"}] }
```

**6.** The equations $r = 2$, $x^2 + y^2 = 4$, and $x = 2\sin 3t$, $y = 2\cos 3t$ $(0 \le t \le 2\pi)$ all have the same graph.

*True.* $r = 2$ is the set of points at distance 2 from the origin, which is the circle $x^2 + y^2 = 4$. The parametric curve satisfies $x^2 + y^2 = 4(\sin^2 3t + \cos^2 3t) = 4$, and since $3t$ runs over $[0, 6\pi]$ it covers the whole circle (three times, clockwise). A graph is a set of points, so the repetition does not matter. It would matter for the length integral of Question 3.

**7.** The parametric equations $x = t^2$, $y = t^4$ have the same graph as $x = t^3$, $y = t^6$.

*False.* Both satisfy $y = x^2$, but $x = t^2 \ge 0$, so the first traces only the right half of the parabola. The second, with $x = t^3$ taking all real values, traces all of it. This is the warning from Concept Check 1(b): elimination tells you which curve the points lie on, not which part of it is covered.

> **Figure D — Question 7.** Left half (dashed) and right half of the parabola $y = x^2$, $-2 \le x \le 2$. The curve $x = t^2$, $y = t^4$ traces only the solid right half, while $x = t^3$, $y = t^6$ traces both halves.

```plot
{ "title": "Figure D — x = t², y = t⁴ (solid) vs. x = t³, y = t⁶ (whole parabola)", "width": 460, "height": 300, "xRange": [-2, 2], "yRange": [-0.5, 4.5], "xStep": 0.5, "yStep": 1,
  "curves": [{"fn": "x*x", "domain": [-2, 0], "color": "#b04a2f", "dash": "5 4", "label": "only x = t³, y = t⁶"},
             {"param": {"x": "t*t", "y": "t^4"}, "t": [0, 1.4142], "color": "#1f6fb2", "width": 3, "label": "both"}] }
```

**8.** The graph of $y^2 = 2y + 3x$ is a parabola.

*True.* Complete the square in $y$:
$$y^2 - 2y + 1 = 3x + 1 \quad\Longrightarrow\quad (y - 1)^2 = 3\left(x + \tfrac13\right).$$
This is $Y^2 = 4pX$ with $4p = 3$, shifted so that the vertex is $\left(-\tfrac13, 1\right)$. It is a parabola opening to the right with focus $\left(-\tfrac13 + \tfrac34, 1\right) = \left(\tfrac{5}{12}, 1\right)$.

**9.** A tangent line to a parabola intersects the parabola only once.

*True.* Put the parabola in the form $y = ax^2$ ($a \ne 0$). The tangent at $x_0$ is $y = 2ax_0x - ax_0^2$. Setting the two equal gives $a(x - x_0)^2 = 0$, so the only intersection is $x = x_0$. Geometrically, a parabola is convex and lies entirely on one side of each tangent line. (A line parallel to the axis also meets the parabola once, but it is not a tangent line.)

**10.** A hyperbola never intersects its directrix.

*True.* For $x^2/a^2 - y^2/b^2 = 1$, the directrices are $x = \pm a/e$. Since $e > 1$, $a/e < a$, so each directrix lies strictly between the center and a vertex. Every point of the hyperbola has $|x| \ge a$, so the curve never reaches $|x| = a/e$. The focus–directrix definition gives the same result: a point on the directrix would have $|Pl| = 0$, so $|PF| = e|Pl| = 0$, which would put the focus on the directrix. That cannot happen.

---

*End of Unit 1 of the Chapter 10 Review. Unit 2 covers the Review Exercises 1–57.*
