# Section 16.3 — Testing for Conservative Fields; Conservation of Energy

*Covers pp. 1049–1053 of the book (PDF pp. 1077–1081). This unit turns the theory of Unit 1 into a working test for conservative plane fields, shows how to recover a potential function by partial integration, and explains why such fields are called "conservative". Examples 2–5.*

---

## A necessary condition: the cross-partials test

Unit 1 left a practical question open: given $\mathbf F = P\,\mathbf i + Q\,\mathbf j$, how do you *decide* whether it is conservative? Start by assuming it is, and see what that forces.

If $\mathbf F$ is conservative and $P$, $Q$ have continuous first-order partial derivatives, there is an $f$ with $\mathbf F = \nabla f$, i.e.
$$P = \frac{\partial f}{\partial x} \qquad\text{and}\qquad Q = \frac{\partial f}{\partial y}$$
Differentiate the first in $y$ and the second in $x$. Clairaut's Theorem (Section 14.3) says the mixed second partials of $f$ agree when they are continuous, so
$$\frac{\partial P}{\partial y} = \frac{\partial^2 f}{\partial y\,\partial x} = \frac{\partial^2 f}{\partial x\,\partial y} = \frac{\partial Q}{\partial x}$$

> **Theorem 5.** If $\mathbf F(x, y) = P(x, y)\,\mathbf i + Q(x, y)\,\mathbf j$ is a conservative vector field, where $P$ and $Q$ have continuous first-order partial derivatives on a domain $D$, then throughout $D$
> $$\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}$$
> Here $P$ is the $x$-component (the $\mathbf i$-coefficient) of $\mathbf F$, $Q$ is the $y$-component (the $\mathbf j$-coefficient), and $D$ is the region on which $\mathbf F$ is defined.

Read Theorem 5 in its most useful direction, the contrapositive: **if $\partial P/\partial y \ne \partial Q/\partial x$ anywhere, $\mathbf F$ is not conservative.** That is a fast way to rule a field out. It does *not* say equal cross-partials imply conservative; that needs an extra hypothesis on the shape of $D$.

### Simple curves and simply-connected regions

> **Definition (simple curve).** A curve is **simple** if it does not cross itself anywhere between its endpoints. For a simple closed curve, $\mathbf r(a) = \mathbf r(b)$, but $\mathbf r(t_1) \ne \mathbf r(t_2)$ whenever $a < t_1 < t_2 < b$.

> **Figure 6 — Types of curves.** Four sketches. Top left: an arc with no self-crossing whose ends are apart — *simple, not closed*. Top right: a curve that loops through itself and ends elsewhere — *not simple, not closed*. Bottom left: a smooth loop with no self-crossing — *simple, closed*. Bottom right: a figure-eight, which closes up but crosses itself at its middle — *not simple, closed*.

```plot
{ "title": "Figure 6 — types of curves", "width": 480, "height": 400, "xRange": [0, 10], "yRange": [0, 8],
  "curves": [
    {"param": {"x": "1 + 3*t", "y": "5.6 + 1.2*sin(2.2*PI*t)"}, "t": [0, 1], "color": "#d6266b", "width": 2},
    {"param": {"x": "6.2 + 2.6*t + 0.9*sin(2*PI*t)", "y": "5.7 + 1.5*sin(PI*t) - 0.9*sin(2*PI*t)*t"}, "t": [0, 1], "color": "#d6266b", "width": 2},
    {"param": {"x": "2.5 + 1.5*cos(t) + 0.3*cos(2*t)", "y": "2.0 + 1.0*sin(t) - 0.3*sin(2*t)"}, "t": [0, 6.2832], "color": "#d6266b", "width": 2},
    {"param": {"x": "7.5 + 1.8*sin(t)", "y": "2.0 + 1.0*sin(t)*cos(t)"}, "t": [0, 6.2832], "color": "#d6266b", "width": 2}],
  "annotations": [
    {"x": 2.5, "y": 4.1, "text": "simple, not closed"}, {"x": 7.5, "y": 4.1, "text": "not simple, not closed"},
    {"x": 2.5, "y": 0.4, "text": "simple, closed"}, {"x": 7.5, "y": 0.4, "text": "not simple, closed"}] }
```

Theorem 4 needed $D$ open and connected. The converse of Theorem 5 needs something stronger.

> **Definition (simply-connected region).** A **simply-connected region** in the plane is a connected region $D$ such that every simple closed curve in $D$ encloses only points that are in $D$.

Intuitively: no holes, and not in separate pieces. Any loop you draw in $D$ can be shrunk to a point without leaving $D$. A disk, a half-plane, all of $\mathbb R^2$ are simply-connected; an annulus (a ring), a punctured plane $\mathbb R^2\setminus\{(0,0)\}$, and two disjoint blobs are not.

> **Figure 7 — Simply-connected and not.** Top: a single smooth blob with no holes, labeled *simply-connected region*. Bottom, labeled *regions that are not simply-connected*: a blob with a hole cut out of its interior (a loop around the hole cannot be shrunk inside the region), and a region made of two separate pieces (not even connected).

```plot
{ "title": "Figure 7 — simply-connected (top) vs not (bottom)", "width": 460, "height": 400, "xRange": [0, 7.5], "yRange": [0, 8.5],
  "fills": [
    {"polygon": [[3.8,6.5],[3.92,6.85],[3.66,7.12],[3.11,7.27],[2.51,7.34],[2.0,7.35],[1.49,7.34],[0.89,7.27],[0.34,7.12],[0.08,6.85],[0.2,6.5],[0.5,6.15],[0.75,5.88],[0.99,5.73],[1.39,5.66],[2.0,5.65],[2.61,5.66],[3.01,5.73],[3.25,5.88],[3.5,6.15]], "color": "#f0a030", "opacity": 0.5},
    {"polygon": [[2.8,2.0],[2.82,2.39],[2.63,2.72],[2.28,2.95],[1.88,3.07],[1.5,3.1],[1.12,3.07],[0.72,2.95],[0.37,2.72],[0.18,2.39],[0.2,2.0],[0.34,1.61],[0.53,1.28],[0.75,1.05],[1.08,0.93],[1.5,0.9],[1.92,0.93],[2.25,1.05],[2.47,1.28],[2.66,1.61]], "color": "#f0a030", "opacity": 0.5},
    {"polygon": [[1.95,2.1],[1.93,2.28],[1.79,2.41],[1.6,2.47],[1.4,2.47],[1.21,2.41],[1.07,2.28],[1.05,2.1],[1.11,1.92],[1.23,1.79],[1.4,1.73],[1.6,1.73],[1.77,1.79],[1.89,1.92]], "color": "#ffffff", "opacity": 1},
    {"polygon": [[5.6,2.4],[5.61,2.69],[5.38,2.89],[5.03,3.0],[4.7,3.03],[4.37,3.0],[4.02,2.89],[3.79,2.69],[3.8,2.4],[3.95,2.11],[4.11,1.91],[4.34,1.8],[4.7,1.77],[5.06,1.8],[5.29,1.91],[5.45,2.11]], "color": "#f0a030", "opacity": 0.5},
    {"polygon": [[6.7,1.5],[6.71,1.75],[6.53,1.92],[6.26,2.02],[6.0,2.04],[5.74,2.02],[5.47,1.92],[5.29,1.75],[5.3,1.5],[5.41,1.25],[5.54,1.08],[5.72,0.98],[6.0,0.96],[6.28,0.98],[6.46,1.08],[6.59,1.25]], "color": "#f0a030", "opacity": 0.5}],
  "annotations": [{"x": 2.0, "y": 4.9, "text": "simply-connected region"}, {"x": 3.7, "y": 0.35, "text": "regions that are not simply-connected"}] }
```

> **Theorem 6.** Let $\mathbf F = P\,\mathbf i + Q\,\mathbf j$ be a vector field on an open simply-connected region $D$. Suppose that $P$ and $Q$ have continuous first-order derivatives and
> $$\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x} \qquad\text{throughout } D$$
> Then $\mathbf F$ is conservative. ($P$, $Q$ are the $\mathbf i$- and $\mathbf j$-components of $\mathbf F$; $D$ is its domain.)

This is the partial converse of Theorem 5, and it is the test you will actually use for fields on $\mathbb R^2$. Its proof comes in Section 16.4 as a consequence of Green's Theorem. The hypothesis "simply-connected" is not decoration: Exercise 33 gives a field on the punctured plane with equal cross-partials that is *not* conservative. The hole at the origin is exactly what breaks it.

**Recipe.** (1) Compute $P_y$ and $Q_x$. (2) If they differ anywhere, stop: not conservative (Theorem 5). (3) If they agree everywhere on an open simply-connected domain (typically all of $\mathbb R^2$), the field is conservative (Theorem 6).

### Example 2 — A field that fails the test

Determine whether $\mathbf F(x, y) = (x - y)\,\mathbf i + (x - 2)\,\mathbf j$ is conservative.

*Solution.* Here $P(x, y) = x - y$ and $Q(x, y) = x - 2$. Then
$$\frac{\partial P}{\partial y} = -1 \qquad\qquad \frac{\partial Q}{\partial x} = 1$$
Since $\partial P/\partial y \ne \partial Q/\partial x$, Theorem 5 says $\mathbf F$ is **not** conservative.

> **Figure 8 — The field of Example 2 with a closed curve C.** The vector field $\mathbf F = (x - y)\,\mathbf i + (x - 2)\,\mathbf j$ on the square $-10 \le x, y \le 10$, together with a closed loop $C$ traversed counterclockwise, roughly an oval centered near $(3, 1.5)$. The arrows that start on $C$ mostly point along the direction of travel, so $\oint_C \mathbf F\cdot d\mathbf r$ looks positive, consistent with $\mathbf F$ not being conservative.

```plot
{ "title": "Figure 8 — F = (x − y) i + (x − 2) j", "width": 420, "height": 420, "xRange": [-10, 10], "yRange": [-10, 10],
  "field": {"dx": "x - y", "dy": "x - 2", "grid": [15, 15], "mode": "vector", "color": "#2a9fd6"},
  "curves": [{"param": {"x": "3.3 + 4.8*cos(t)", "y": "1.5 + 6.5*sin(t)"}, "t": [0, 6.2832], "color": "#d6266b", "width": 2, "arrow": true}],
  "annotations": [{"x": 6.5, "y": -4.5, "text": "C", "color": "#d6266b"}] }
```

A quick margin calculation in the book backs up the picture: the field "swirls" (its cross-partials differ by $2$), and swirling is exactly what makes loop integrals nonzero. Section 16.4 will make this precise: $\oint_C \mathbf F\cdot d\mathbf r = \iint_D (Q_x - P_y)\,dA = 2\cdot(\text{area inside } C) > 0$.

### Example 3 — A field that passes the test

Determine whether $\mathbf F(x, y) = (3 + 2xy)\,\mathbf i + (x^2 - 3y^2)\,\mathbf j$ is conservative.

*Solution.* Let $P(x, y) = 3 + 2xy$ and $Q(x, y) = x^2 - 3y^2$. Then
$$\frac{\partial P}{\partial y} = 2x = \frac{\partial Q}{\partial x}$$
The domain of $\mathbf F$ is the whole plane, $D = \mathbb R^2$, which is open and simply-connected, and $P$, $Q$ are polynomials (so their partials are continuous). All hypotheses of Theorem 6 hold, so $\mathbf F$ **is** conservative.

> **Figure 9 — The field of Example 3 with closed curves C₁ and C₂.** The vector field $\mathbf F = (3 + 2xy)\,\mathbf i + (x^2 - 3y^2)\,\mathbf j$ on $-2 \le x, y \le 2$, with two closed curves: a larger blob $C_1$ around the origin and a small loop $C_2$ in the first quadrant near $(1.4, 1.3)$. Along each loop some arrows point with the curve and others against it, so a zero loop integral is plausible, as Example 3 confirms.

```plot
{ "title": "Figure 9 — F = (3 + 2xy) i + (x² − 3y²) j", "width": 420, "height": 420, "xRange": [-2, 2], "yRange": [-2, 2],
  "field": {"dx": "3 + 2*x*y", "dy": "x*x - 3*y*y", "grid": [13, 13], "mode": "vector", "color": "#2a9fd6"},
  "curves": [
    {"param": {"x": "0.1 + 0.85*cos(t) + 0.15*cos(2*t)", "y": "-0.3 + 0.95*sin(t) + 0.15*sin(3*t)"}, "t": [0, 6.2832], "color": "#d6266b", "width": 2},
    {"param": {"x": "1.35 + 0.4*cos(t) + 0.08*cos(2*t)", "y": "1.35 + 0.35*sin(t)"}, "t": [0, 6.2832], "color": "#d6266b", "width": 2}],
  "annotations": [{"x": -1.2, "y": 0.7, "text": "C₁", "color": "#d6266b"}, {"x": 0.7, "y": 0.75, "text": "C₂", "color": "#d6266b"}] }
```

## Finding a potential function

Theorem 6 told us the field in Example 3 is a gradient, but not *of what*. The proof of Theorem 4 hints at the method: recover $f$ one variable at a time, integrating partially and fixing the "constant" (which may depend on the other variables) by matching the remaining partial derivatives.

### Example 4 — Potential function, then a line integral for free

(a) If $\mathbf F(x, y) = (3 + 2xy)\,\mathbf i + (x^2 - 3y^2)\,\mathbf j$, find a function $f$ such that $\mathbf F = \nabla f$.
(b) Evaluate $\int_C \mathbf F\cdot d\mathbf r$, where $C$ is the curve $\mathbf r(t) = e^t\sin t\,\mathbf i + e^t\cos t\,\mathbf j$, $0 \le t \le \pi$.

*Solution.* (a) By Example 3, $\mathbf F$ is conservative, so some $f$ satisfies $\nabla f = \mathbf F$; componentwise,
$$f_x(x, y) = 3 + 2xy \tag{7}$$
$$f_y(x, y) = x^2 - 3y^2 \tag{8}$$
Integrate (7) with respect to $x$, treating $y$ as a constant:
$$f(x, y) = 3x + x^2y + g(y) \tag{9}$$
The "constant of integration" is constant only with respect to $x$; it can be any function of $y$, which we call $g(y)$. (This is the step students most often get wrong: writing a plain $+C$ here loses information you need.)

Now differentiate (9) with respect to $y$:
$$f_y(x, y) = x^2 + g'(y) \tag{10}$$
Comparing (8) and (10), the $x^2$ terms match and what remains is
$$g'(y) = -3y^2$$
Integrate in $y$: $g(y) = -y^3 + K$, with $K$ a genuine constant. Substituting into (9),
$$f(x, y) = 3x + x^2y - y^3 + K$$
is the desired potential. (Check: $f_x = 3 + 2xy$ and $f_y = x^2 - 3y^2$.)

Note a built-in consistency check: if $g'(y)$ had come out depending on $x$, that would signal that $\mathbf F$ is not conservative (or an algebra slip).

(b) Theorem 2 needs only the endpoints of $C$:
$$\mathbf r(0) = (e^0\sin 0,\ e^0\cos 0) = (0, 1), \qquad \mathbf r(\pi) = (e^\pi\sin\pi,\ e^\pi\cos\pi) = (0, -e^\pi)$$
Any value of $K$ works (it cancels in the difference), so take $K = 0$. Then
$$\int_C \mathbf F\cdot d\mathbf r = \int_C \nabla f\cdot d\mathbf r = f(0, -e^\pi) - f(0, 1)$$
With $x = 0$, $f(0, y) = -y^3$, so $f(0, -e^\pi) = -(-e^\pi)^3 = e^{3\pi}$ and $f(0, 1) = -1$:
$$\int_C \mathbf F\cdot d\mathbf r = e^{3\pi} - (-1) = e^{3\pi} + 1$$

Compare with doing this directly from Section 16.2: you would have to substitute $x = e^t\sin t$, $y = e^t\cos t$ into $P$ and $Q$, multiply by $x'(t)$ and $y'(t)$, and integrate a mess of exponential-trigonometric products over $[0, \pi]$. The potential function turns that into arithmetic.

### Three variables

A test for conservative fields on $\mathbb R^3$ (via the curl) comes in Section 16.5. In the meantime, the partial-integration technique works the same way in three variables, as the next example shows.

### Example 5 — A potential in three variables

If $\mathbf F(x, y, z) = y^2\,\mathbf i + (2xy + e^{3z})\,\mathbf j + 3ye^{3z}\,\mathbf k$, find a function $f$ such that $\nabla f = \mathbf F$.

*Solution.* If such an $f$ exists, then
$$f_x(x, y, z) = y^2 \tag{11}$$
$$f_y(x, y, z) = 2xy + e^{3z} \tag{12}$$
$$f_z(x, y, z) = 3ye^{3z} \tag{13}$$
Integrate (11) with respect to $x$ (holding $y$ and $z$ fixed):
$$f(x, y, z) = xy^2 + g(y, z) \tag{14}$$
where the "constant" $g(y, z)$ may depend on both remaining variables. Differentiate (14) with respect to $y$:
$$f_y(x, y, z) = 2xy + g_y(y, z)$$
and compare with (12): $g_y(y, z) = e^{3z}$. Integrate in $y$ (holding $z$ fixed): $g(y, z) = ye^{3z} + h(z)$, with $h$ depending on $z$ alone. So (14) becomes
$$f(x, y, z) = xy^2 + ye^{3z} + h(z)$$
Finally differentiate in $z$: $f_z = 3ye^{3z} + h'(z)$. Comparing with (13) gives $h'(z) = 0$, so $h(z) = K$, a constant. The potential is
$$f(x, y, z) = xy^2 + ye^{3z} + K$$
and a direct check confirms $\nabla f = \langle y^2,\ 2xy + e^{3z},\ 3ye^{3z}\rangle = \mathbf F$.

The pattern: each new variable you integrate against shrinks the unknown "constant" by one variable, until only a true constant $K$ remains.

---

## Conservation of Energy

Now apply all of this to physics. Let a continuous force field $\mathbf F$ move an object along a path $C$ given by $\mathbf r(t)$, $a \le t \le b$, with initial point $A = \mathbf r(a)$ and terminal point $B = \mathbf r(b)$.

Newton's Second Law (Section 13.4) relates the force at each point of $C$ to the acceleration $\mathbf a(t) = \mathbf r''(t)$:
$$\mathbf F(\mathbf r(t)) = m\,\mathbf r''(t)$$
where $m$ is the object's mass. The work done by the force is then
$$W = \int_C \mathbf F\cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt = \int_a^b m\,\mathbf r''(t)\cdot\mathbf r'(t)\,dt$$
The integrand is half the derivative of $\mathbf r'\cdot\mathbf r'$ (product rule for dot products, Theorem 13.2.3, Formula 4: $\frac{d}{dt}[\mathbf u\cdot\mathbf u] = 2\,\mathbf u'\cdot\mathbf u$):
$$= \frac m2\int_a^b \frac{d}{dt}\big[\mathbf r'(t)\cdot\mathbf r'(t)\big]\,dt = \frac m2\int_a^b \frac{d}{dt}|\mathbf r'(t)|^2\,dt = \frac m2\Big[|\mathbf r'(t)|^2\Big]_a^b$$
using the ordinary FTC in the last step. Hence
$$W = \frac m2\big(|\mathbf r'(b)|^2 - |\mathbf r'(a)|^2\big)$$
Writing $\mathbf v = \mathbf r'$ for the velocity:
$$W = \tfrac12 m|\mathbf v(b)|^2 - \tfrac12 m|\mathbf v(a)|^2 \tag{15}$$
where $|\mathbf v(t)|$ is the speed at time $t$.

> **Definition (kinetic energy).** The quantity $K(t) = \tfrac12 m|\mathbf v(t)|^2$, half the mass times the square of the speed, is the **kinetic energy** of the object. Writing $K(A)$ and $K(B)$ for its values at the start and end of $C$, Equation 15 becomes
> $$W = K(B) - K(A) \tag{16}$$

So the work done by *any* force field along $C$ equals the change in kinetic energy between the endpoints (the work–energy theorem). Note this holds for every force, conservative or not.

Now add the assumption that $\mathbf F$ is conservative, $\mathbf F = \nabla f$.

> **Definition (potential energy).** In physics the **potential energy** of the object at $(x, y, z)$ is $P(x, y, z) = -f(x, y, z)$, so that $\mathbf F = -\nabla P$. (Here $P$ is energy, not the $\mathbf i$-component used earlier; physicists put the minus sign in so that forces push objects toward *lower* potential energy.)

Theorem 2 then gives
$$W = \int_C \mathbf F\cdot d\mathbf r = -\int_C \nabla P\cdot d\mathbf r = -\big[P(\mathbf r(b)) - P(\mathbf r(a))\big] = P(A) - P(B)$$
Set this equal to Equation 16, $W = K(B) - K(A)$, and rearrange:
$$P(A) + K(A) = P(B) + K(B)$$

> **Law of Conservation of Energy.** If an object moves from a point $A$ to a point $B$ under the influence of a conservative force field, the sum of its potential energy $P$ and kinetic energy $K$ is the same at $A$ as at $B$: total mechanical energy stays constant.

This is precisely why such fields are called *conservative*: they conserve energy. Two takeaways worth carrying forward:

- In a conservative field, speed is a function of position alone. A pendulum or a planet passing the same point always has the same speed there, whatever route it took to arrive.
- In quantitative finance and economics the same structure appears whenever a quantity is a "state function": the change depends only on the initial and final states. Path-dependent payoffs (an Asian option, an accumulated trading cost) are the non-conservative analogue: the route matters.

---

*End of Unit 2 of Section 16.3. Unit 3 lists Exercises 1–34.*
