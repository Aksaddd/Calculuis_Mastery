# Chapter 13 — Problems Plus

*Covers pp. 852–853 of the book (PDF pp. 880–881). Problems Plus for Chapter 13: Problems 1–8. The section starts at the top of p. 852, right after Review Exercise 22 on p. 851, and ends at the foot of p. 853; Chapter 14 (Partial Derivatives) opens on p. 854.*

*These problems are almost all about motion: uniform circular motion, banked curves, projectiles on flat ground and on slopes, a bouncing ball. The machinery is entirely from Sections 13.2–13.4: differentiate a position vector to get velocity and acceleration, integrate an acceleration to get a position, and compute arc length and curvature. Each problem is stated in full below (in my own words, with every number and every piece of mathematical data exactly as in the book, so Stewart's answers still apply), followed by a short strategy note giving the first move and the tools that finish the job. There are no full solutions on purpose: give each problem a serious attempt before you read its note.*

*Badges: Problem 7 carries the graphing-calculator icon (`[GRAPH]`). No problem carries a `[HINT]` or `[CAS]` badge.*

---

## Problem 1 — Uniform circular motion

**1.** A particle $P$ travels counterclockwise around a circle of radius $R$ centred at the origin, with constant angular speed $\omega$; this is called *uniform circular motion*. At time $t = 0$ the particle is at $(R, 0)$, so its position vector at time $t \ge 0$ is
$$\mathbf{r}(t) = R\cos\omega t\,\mathbf{i} + R\sin\omega t\,\mathbf{j}.$$

(a) Find the velocity vector $\mathbf{v}$ and show that $\mathbf{v}\cdot\mathbf{r} = 0$. Conclude that $\mathbf{v}$ is tangent to the circle and points in the direction of motion.

(b) Show that the speed $|\mathbf{v}|$ is the constant $\omega R$. The *period* $T$ of the particle is the time needed for one full revolution. Conclude that
$$T = \frac{2\pi R}{|\mathbf{v}|} = \frac{2\pi}{\omega}.$$

(c) Find the acceleration vector $\mathbf{a}$. Show that it is proportional to $\mathbf{r}$ and points toward the origin; an acceleration with this property is called a *centripetal acceleration*. Show that its magnitude is $|\mathbf{a}| = R\omega^2$.

(d) If the particle has mass $m$, show that the magnitude of the force $\mathbf{F}$ needed to produce this motion (the *centripetal force*) is
$$|\mathbf{F}| = \frac{m|\mathbf{v}|^2}{R}.$$

> **Figure for Problem 1 — A particle in uniform circular motion.** A circle centred at the origin. The position vector $\mathbf{r}$ runs from the origin to the particle, at angle $\omega t$ from the positive $x$-axis (the angle is labelled $\omega t$). The velocity vector $\mathbf{v}$ starts at the particle and is tangent to the circle, pointing counterclockwise. (Drawn with $R = 2$ and $\omega t = 0.9$.)

```plot
{ "title": "Figure for Problem 1 — r and v on a circle of radius R = 2", "width": 420, "height": 400,
  "xRange": [-3, 3], "yRange": [-3, 3], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 6.2832], "color": "#d9822b"}],
  "arrows": [
    {"from": [0, 0], "to": [1.243, 1.567], "color": "#1f6fb2", "label": "r"},
    {"from": [1.243, 1.567], "to": [0.068, 2.5], "color": "#c2185b", "label": "v"}
  ],
  "annotations": [{"x": 0.7, "y": 0.3, "text": "ωt"}] }
```

*Strategy.* Everything is a direct differentiation of $\mathbf{r}(t)$ with the Chain Rule (the inner function is $\omega t$, so each derivative brings out a factor $\omega$).

- (a) Compute $\mathbf{v} = \mathbf{r}'(t)$ and take the dot product with $\mathbf{r}$; the terms cancel by themselves. A vector perpendicular to the radius of a circle is tangent to the circle (Section 13.2: $|\mathbf{r}|$ constant forces $\mathbf{r}\cdot\mathbf{r}' = 0$). For the *direction*, check one instant, say $t = 0$, where $\mathbf{v}$ should point straight up when $\omega > 0$.
- (b) Use $\sin^2 + \cos^2 = 1$ inside $|\mathbf{v}|$. Then period = distance around ÷ speed.
- (c) Differentiate again and compare $\mathbf{a}$ with $\mathbf{r}$ term by term: you should find $\mathbf{a} = -\omega^2\mathbf{r}$, and the minus sign is what "toward the origin" means.
- (d) Newton's Second Law, $\mathbf{F} = m\mathbf{a}$, where $\mathbf{F}$ is the net force, $m$ the mass and $\mathbf{a}$ the acceleration. Take magnitudes and use (b) to replace $\omega$ by $|\mathbf{v}|/R$.

---

## Problem 2 — The rated speed of a banked curve

**2.** A highway curve of radius $R$ is banked at angle $\theta$ so that a car can get round it without skidding even when there is no friction between road and tyres (as when the road is coated with water or ice). The *rated speed* $v_R$ of the curve is the largest speed at which a car can take it without skidding. Suppose a car of mass $m$ is going round the curve at its rated speed $v_R$. Two forces act on it: its weight, the vertical force $mg$, and a force $\mathbf{F}$ exerted by the road, normal to the road surface (see the figure).

The vertical component of $\mathbf{F}$ balances the weight, so $|\mathbf{F}|\cos\theta = mg$. The horizontal component of $\mathbf{F}$ supplies the centripetal force, so by Newton's Second Law and Problem 1(d),
$$|\mathbf{F}|\sin\theta = \frac{m v_R^2}{R}.$$

(a) Show that $v_R^2 = Rg\tan\theta$.

(b) Find the rated speed of a circular curve of radius 400 ft banked at $12^\circ$.

(c) The engineers want to keep the banking at $12^\circ$ but raise the rated speed by 50%. What should the radius of the curve be?

> **Figure for Problem 2 — A car on a banked curve.** A cross-section of the road: a straight surface rising to the right at angle $\theta$ to the horizontal (the angle is marked at the lower left). A car sits on the slope. From the car, an arrow $\mathbf{F}$ points perpendicular to the road surface, up and to the left, and an arrow labelled $mg$ points straight down. The plot reproduces the geometry with $\theta = 20^\circ$; the car is shown as a point.

```plot
{ "title": "Figure for Problem 2 — forces on a car on a road banked at θ = 20°", "width": 460, "height": 340,
  "xRange": [-0.5, 6.5], "yRange": [-1, 4], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0, 0], [6.5, 0], [6.5, 2.366]], "color": "#8a8a8a", "opacity": 0.3}],
  "curves": [{"fn": "0.364*x", "domain": [0, 6.5], "color": "#555"}],
  "points": [{"x": 3, "y": 1.092, "label": "car"}],
  "arrows": [
    {"from": [3, 1.092], "to": [2.316, 2.972], "color": "#c2185b", "label": "F"},
    {"from": [3, 1.092], "to": [3, -0.6], "color": "#1f6fb2", "label": "mg"}
  ],
  "annotations": [{"x": 1.1, "y": 0.15, "text": "θ"}] }
```

*Strategy.* (a) is pure algebra: divide the second given equation by the first, so that $|\mathbf{F}|$ and $m$ cancel and $\tan\theta = \sin\theta/\cos\theta$ appears. In
$$v_R^2 = Rg\tan\theta,$$
$v_R$ is the rated speed, $R$ the radius of the curve, $g$ the acceleration due to gravity and $\theta$ the banking angle. For (b), work in feet and seconds, so use $g \approx 32\ \text{ft/s}^2$, put a calculator in degree mode, and convert the answer to mi/h if you want a sense of scale. For (c), do not recompute from scratch: with $\theta$ fixed, $v_R^2$ is proportional to $R$, so multiplying $v_R$ by $1.5$ multiplies $R$ by $1.5^2$. Notice the moral: speed costs radius *quadratically*.

---

## Problem 3 — Projectiles: maximum height, the safety parabola, and the falling target

**3.** A projectile is fired from the origin with angle of elevation $\alpha$ and initial speed $v_0$. Neglect air resistance and assume gravity, $g$, is the only force. In Example 5 of Section 13.4 we showed that the position vector of the projectile is
$$\mathbf{r}(t) = (v_0\cos\alpha)t\,\mathbf{i} + \left[(v_0\sin\alpha)t - \tfrac12 gt^2\right]\mathbf{j},$$
and that the horizontal distance is greatest when $\alpha = 45^\circ$, in which case the range is $R = v_0^2/g$.

(a) At what angle should the projectile be fired to reach the greatest possible height, and what is that height?

(b) Keep $v_0$ fixed and consider the parabola $x^2 + 2Ry - R^2 = 0$, graphed in the figure. Show that the projectile can hit any target inside or on the boundary of the region bounded by the parabola and the $x$-axis, and that it cannot hit any target outside this region.

(c) Suppose the gun is raised to an angle of inclination $\alpha$ so that it aims at a target hanging at height $h$ directly above a point $D$ units downrange. The target is released at the instant the gun fires. Show that the projectile always hits the target, whatever $v_0$ is, provided the projectile does not hit the ground "before" $D$.

> **Figure for Problem 3 (top) — The family of trajectories and their envelope.** Axes with $-R$, $0$ and $R$ marked on the $x$-axis. Several parabolic trajectories, all with the same initial speed $v_0$ but different firing angles, leave the origin to the right and to the left; a dashed parabola lies over all of them, touching each one, and meets the $x$-axis at $\pm R$. The plot uses $R = 2$; the trajectories are for $\alpha = 30^\circ, 45^\circ, 60^\circ, 75^\circ$ and their mirror images, and the dashed curve is $x^2 + 2Ry - R^2 = 0$, that is, $y = (R^2 - x^2)/(2R)$.

```plot
{ "title": "Figure for Problem 3 — trajectories with fixed v₀ (R = v₀²/g = 2) and the bounding parabola", "width": 520, "height": 320,
  "xRange": [-2.4, 2.4], "yRange": [0, 1.2], "xStep": 0.5, "yStep": 0.25,
  "curves": [
    {"fn": "(4 - x*x)/4", "domain": [-2, 2], "color": "#555", "dash": "6 4", "label": "x² + 2Ry − R² = 0"},
    {"fn": "0.5774*x - x*x*(1 + 0.3333)/4", "domain": [0, 1.732], "color": "#c2185b"},
    {"fn": "x - x*x*2/4", "domain": [0, 2], "color": "#c2185b"},
    {"fn": "1.732*x - x*x*4/4", "domain": [0, 1.732], "color": "#c2185b"},
    {"fn": "3.732*x - x*x*14.93/4", "domain": [0, 1], "color": "#c2185b"},
    {"fn": "-0.5774*x - x*x*(1 + 0.3333)/4", "domain": [-1.732, 0], "color": "#c2185b"},
    {"fn": "-x - x*x*2/4", "domain": [-2, 0], "color": "#c2185b"},
    {"fn": "-1.732*x - x*x*4/4", "domain": [-1.732, 0], "color": "#c2185b"},
    {"fn": "-3.732*x - x*x*14.93/4", "domain": [-1, 0], "color": "#c2185b"}
  ],
  "annotations": [{"x": -2, "y": 0.06, "text": "−R"}, {"x": 2, "y": 0.06, "text": "R"}] }
```

> **Figure for Problem 3 (bottom) — Shooting at a falling target.** Axes with a point $D$ marked on the $x$-axis. A target hangs directly above $D$ and an arrow points straight down from it (it is released when the gun fires). A dashed parabolic trajectory leaves the origin and passes below the target's starting point, meeting it on the way down. In the plot, $D = 4$, the target starts at height $h = 3$, and the dotted line is the gun's line of aim from the origin to the target.

```plot
{ "title": "Figure for Problem 3 — the gun aims at the target; target and projectile fall together", "width": 460, "height": 300,
  "xRange": [0, 9], "yRange": [0, 3.5], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "0.75*x - 0.09*x*x", "domain": [0, 8.33], "color": "#1f6fb2", "dash": "5 4"},
    {"fn": "0.75*x", "domain": [0, 4], "color": "#888", "dash": "2 3"}
  ],
  "points": [{"x": 4, "y": 3, "label": "target"}, {"x": 4, "y": 0, "label": "D"}],
  "arrows": [{"from": [4, 2.9], "to": [4, 2.2], "color": "#c2185b"}] }
```

*Strategy.*

- (a) The height is the $\mathbf{j}$-component $y(t) = (v_0\sin\alpha)t - \tfrac12 gt^2$, where $v_0$ is the initial speed, $\alpha$ the angle of elevation, $g$ the acceleration due to gravity and $t$ the time. Maximize it in $t$ first ($y'(t) = 0$) to get the peak height as a function of $\alpha$; then ask which $\alpha$ makes that biggest. Physical intuition tells you the answer before the algebra does.
- (b) Eliminate $t$: from $x = (v_0\cos\alpha)t$ you get the trajectory as $y$ in terms of $x$, involving $\sec^2\alpha = 1 + \tan^2\alpha$. Write $u = \tan\alpha$ and use $v_0^2 = gR$. A target $(X, Y)$ can be hit exactly when some real $u$ satisfies the trajectory equation, which is a **quadratic in $u$**. So the reachable region is where its discriminant is $\ge 0$; simplify that inequality and the boundary should be precisely $x^2 + 2Ry - R^2 = 0$ (the "envelope" of the family). Remember that only $Y \ge 0$ matters for the region described.
- (c) Aiming at the target means $\tan\alpha = h/D$. Compare the two heights at the moment the projectile's $x$-coordinate equals $D$: the projectile is at $(v_0\sin\alpha)t - \tfrac12 gt^2$ and the target is at $h - \tfrac12 gt^2$. The $-\tfrac12 gt^2$ terms are identical (both fall with the same acceleration), so you only have to check that $(v_0\sin\alpha)t = h$ at that time. The proviso about the ground is just that this time comes before either object lands.

---

## Problem 4 — Firing down (and up) an inclined plane

**4.** (a) A projectile is fired from the origin down an inclined plane making angle $\theta$ with the horizontal. The gun's angle of elevation is $\alpha$ and the initial speed is $v_0$. Ignoring air resistance, find the position vector of the projectile and the parametric equations of its path as functions of the time $t$.

(b) Show that the angle of elevation $\alpha$ that maximizes the range *down the slope* is the angle halfway between the plane and the vertical.

(c) Now suppose the projectile is fired *up* an inclined plane whose angle of inclination is $\theta$. Show that, to maximize the uphill range, the projectile should be fired in the direction halfway between the plane and the vertical.

(d) In a paper of 1686, Edmond Halley summarized the laws of gravity and of projectile motion and applied them to gunnery. One problem he posed was to fire a projectile so as to hit a target a distance $R$ up an inclined plane. Show that the firing angle that hits the target while using the least energy is the same as the angle in part (c). (Use the fact that the energy needed to fire the projectile is proportional to the square of the initial speed, so minimizing energy is the same as minimizing initial speed.)

> **Figure for Problem 4 — Firing down a slope.** Axes with the origin at the top of a shaded (green) hill whose surface falls away to the right at angle $\theta$ below the horizontal; to the left of the origin the ground is level. An arrow $\mathbf{v}_0$ leaves the origin up and to the right, with the angle $\alpha$ marked at the gun; a parabolic trajectory rises, turns over and lands on the sloping surface. The plot uses $\theta = 25^\circ$ and a $60^\circ$ firing direction.

```plot
{ "title": "Figure for Problem 4 — a projectile fired down a plane inclined at θ = 25°", "width": 480, "height": 340,
  "xRange": [-1, 5], "yRange": [-2.5, 1.8], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[-1, 0], [0, 0], [5, -2.332], [5, -2.5], [-1, -2.5]], "color": "#3a9a5b", "opacity": 0.3}],
  "curves": [
    {"fn": "-0.4663*x", "domain": [0, 5], "color": "#2e7d4f"},
    {"fn": "1.732*x - 0.6*x*x", "domain": [0, 3.664], "color": "#1f6fb2"}
  ],
  "arrows": [{"from": [0, 0], "to": [0.5, 0.866], "color": "#c2185b", "label": "v₀"}],
  "annotations": [{"x": 0.55, "y": -0.12, "text": "θ"}, {"x": 0.3, "y": 0.2, "text": "α"}] }
```

*Strategy.*

- (a) Same integration as Example 5 of Section 13.4: start from $\mathbf{a}(t) = -g\,\mathbf{j}$, where $g$ is the acceleration due to gravity, integrate twice using $\mathbf{v}(0) = v_0\cos\alpha\,\mathbf{i} + v_0\sin\alpha\,\mathbf{j}$ and $\mathbf{r}(0) = \mathbf{0}$. The slope only enters through *where the flight ends*.
- (b) The plane is the line $y = -x\tan\theta$. Find the landing time by setting $y(t) = -x(t)\tan\theta$ (discard $t = 0$), then the downhill range is the distance from the origin to the landing point, which is $x_{\text{land}}/\cos\theta$. Maximize that over $\alpha$. The product-to-sum identity
$$2\sin A\cos B = \sin(A + B) + \sin(A - B),$$
for any angles $A$ and $B$, turns the $\alpha$-dependent factor into a single sine plus a constant, and a sine is largest when its argument is $90^\circ$. Translate the resulting $\alpha$ back into "halfway between the plane and the vertical."
- (c) Identical, with the plane $y = x\tan\theta$: the same identity produces the same kind of answer with $\theta$ changing sign.
- (d) Turn (c) inside out: now the range $R$ is fixed and $v_0$ is the quantity to minimize. Solve your range formula from (c) for $v_0^2$ as a function of $\alpha$; minimizing $v_0^2$ is the same as maximizing the trigonometric factor in its denominator, which is exactly the factor you maximized in (c).

---

## Problem 5 — A ball rolling off a table

**5.** A ball rolls off a table 3.5 ft high with a speed of 2 ft/s.

(a) Find where the ball hits the floor and its speed at the moment of impact.

(b) Find the angle $\theta$ between the ball's path and the vertical line through the point of impact (see the figure).

(c) Suppose the ball rebounds from the floor at the same angle at which it hit, but loses 20% of its speed because of energy absorbed on impact. Where does it strike the floor on the second bounce?

> **Figure for Problem 5 — The ball's flight and rebound.** A table of height 3.5 ft (the height is labelled) with a ball at its edge. A dashed parabola carries the ball down to the floor; at the impact point a vertical line is drawn, with the angle $\theta$ marked on each side of it, between the vertical and the incoming path and between the vertical and the outgoing path. A second dashed arc carries the ball up and away to the right. In the plot, the first arc is the exact path $y = 3.5 - 4x^2$ (with $g = 32\ \text{ft/s}^2$, $x$ in feet from the table edge); the rebound arc is only schematic.

```plot
{ "title": "Figure for Problem 5 — a ball leaving a 3.5 ft table at 2 ft/s", "width": 480, "height": 320,
  "xRange": [-1.5, 3], "yRange": [0, 4], "xStep": 0.5, "yStep": 0.5, "xLabel": "x (ft)", "yLabel": "y (ft)",
  "fills": [
    {"polygon": [[-1.4, 3.3], [0, 3.3], [0, 3.5], [-1.4, 3.5]], "color": "#a0522d", "opacity": 0.6},
    {"polygon": [[-0.8, 0], [-0.6, 0], [-0.6, 3.3], [-0.8, 3.3]], "color": "#a0522d", "opacity": 0.4}
  ],
  "curves": [
    {"fn": "3.5 - 4*x*x", "domain": [0, 0.935], "color": "#1f6fb2", "dash": "5 4"},
    {"fn": "1.6*(x - 0.935)*(2.6 - x)", "domain": [0.935, 2.6], "color": "#1f6fb2", "dash": "5 4"}
  ],
  "lines": [{"type": "vertical", "x": 0.935, "color": "#888", "dash": "3 3"}],
  "points": [{"x": 0, "y": 3.5, "label": "ball"}, {"x": 0.935, "y": 0, "label": "impact"}],
  "annotations": [{"x": -1.1, "y": 1.8, "text": "3.5 ft"}, {"x": 0.8, "y": 0.6, "text": "θ"}, {"x": 1.05, "y": 0.6, "text": "θ"}] }
```

*Strategy.* Put the origin on the floor below the table edge, so the ball starts at $(0, 3.5)$ with velocity $\langle 2, 0\rangle$ and acceleration $\langle 0, -32\rangle$ (ft and s). Integrate:
$$x(t) = 2t, \qquad y(t) = 3.5 - 16t^2,$$
where $t$ is the time in seconds since the ball left the table, $x$ the horizontal distance from the table edge and $y$ the height above the floor.

- (a) Landing time: $y(t) = 0$. Then $x$ at that time is the landing point, and the speed is $|\mathbf{v}| = \sqrt{x'(t)^2 + y'(t)^2}$ there.
- (b) At impact the velocity is $\langle 2, y'(t)\rangle$. The angle with the *vertical* satisfies $\tan\theta = |x'|/|y'|$ (horizontal component over vertical component, not the other way round).
- (c) A new projectile problem starting on the floor: initial speed $0.8$ times the impact speed, direction making angle $\theta$ with the vertical (so elevation angle $90^\circ - \theta$). Its range on level ground follows from the range formula of Section 13.4, $d = v_0^2\sin 2\alpha / g$, where $d$ is the horizontal distance travelled, $v_0$ the launch speed, $\alpha$ the elevation angle and $g = 32\ \text{ft/s}^2$. Add that to the first landing point.

---

## Problem 6 — Curvature of a curve defined by integrals

**6.** Find the curvature of the curve whose parametric equations are
$$x = \int_0^t \sin\!\left(\tfrac12\pi\theta^2\right)d\theta, \qquad y = \int_0^t \cos\!\left(\tfrac12\pi\theta^2\right)d\theta.$$

*Strategy.* You cannot evaluate these integrals (they are Fresnel integrals, which met you in Section 5.3), and you do not need to: the curvature formula only uses derivatives. By the Fundamental Theorem of Calculus, Part 1,
$$x'(t) = \sin\!\left(\tfrac12\pi t^2\right), \qquad y'(t) = \cos\!\left(\tfrac12\pi t^2\right).$$
Differentiate once more (Chain Rule) and use the plane-curve curvature formula from Section 13.3,
$$\kappa = \frac{|\dot x\,\ddot y - \dot y\,\ddot x|}{\left[\dot x^2 + \dot y^2\right]^{3/2}},$$
where $\kappa$ is the curvature, the dots denote derivatives with respect to $t$, and $\dot x, \dot y$ ($\ddot x, \ddot y$) are first (second) derivatives. The denominator collapses to 1 because $\sin^2 + \cos^2 = 1$: the parameter is arc length. The answer is remarkably simple and explains the curve's name, the *clothoid* or Euler spiral, used for exactly the railway and highway transfer curves of Review Exercise 22: its curvature grows in direct proportion to the distance travelled.

---

## Problem 7 — Which angle maximizes the total distance travelled?

**7.** `[GRAPH]` A projectile fired with angle of elevation $\alpha$ and initial speed $v$ follows the trajectory
$$x = (v\cos\alpha)t, \qquad y = (v\sin\alpha)t - \tfrac12 gt^2$$
(see Example 5 in Section 13.4). We know the range (horizontal distance travelled) is greatest when $\alpha = 45^\circ$. Which value of $\alpha$ maximizes the *total distance* travelled by the projectile, that is, the length of its path? (Give the answer to the nearest degree.)

*Strategy.* The path length is an arc-length integral over the flight, from $t = 0$ to the landing time $t = 2v\sin\alpha/g$:
$$L(\alpha) = \int_0^{2v\sin\alpha/g} \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt,$$
where $L(\alpha)$ is the total distance travelled when the firing angle is $\alpha$, $v$ the initial speed and $g$ the acceleration due to gravity. First note that $v$ and $g$ only scale $L$ (substitute $t = (v/g)s$ to see $L = (v^2/g)\cdot f(\alpha)$), so the best $\alpha$ does not depend on them; you may take $v = g = 1$. Then either evaluate the integral in closed form (the substitution $u = \sin\alpha - t$ leads to $\int\sqrt{c^2 + u^2}\,du$, Table formula 21) or let a calculator do it numerically, graph $f(\alpha)$ on $0 < \alpha < 90^\circ$, and read off the maximum. Expect an answer *bigger* than $45^\circ$: a higher shot loses a little range but gains a lot of up-and-down.

---

## Problem 8 — A cable wound on a spool

**8.** A cable of radius $r$ and length $L$ is wound around a spool of radius $R$, with no overlapping. What is the shortest length of spool that the cable can cover?

*Strategy.* With no overlap the cable lies in a single layer, and the tightest winding has consecutive turns touching. Model the **centre line of the cable as a helix** on a cylinder of radius $R + r$ (the spool radius plus the cable's own radius) whose pitch, the advance along the spool in one full turn, is $2r$ (one cable diameter, so neighbouring turns just touch):
$$\mathbf{r}(t) = (R + r)\cos t\,\mathbf{i} + (R + r)\sin t\,\mathbf{j} + \frac{2r}{2\pi}t\,\mathbf{k}.$$
The arc-length formula of Section 13.3 gives the length of one turn, $\sqrt{(2\pi(R + r))^2 + (2r)^2}$ (think of unrolling the cylinder: one turn is the hypotenuse of a right triangle with legs equal to the circumference and the pitch). The number of turns is $L$ divided by that; each turn uses $2r$ of spool. Finally, decide how to account for the half-diameter of cable sticking out at each end of the winding.

---

*End of the Problems Plus for Chapter 13. Chapter 14 begins with Section 14.1, Functions of Several Variables.*
