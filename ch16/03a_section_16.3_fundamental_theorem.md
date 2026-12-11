# Section 16.3 — The Fundamental Theorem for Line Integrals

*Covers pp. 1046–1049 of the book (PDF pp. 1074–1077). This unit lifts the Fundamental Theorem of Calculus to line integrals of gradient fields, then develops independence of path and proves that path independence forces a field to be conservative. Example 1.*

---

## From the FTC to line integrals

Go back to Section 5.3. Part 2 of the Fundamental Theorem of Calculus says

$$\int_a^b F'(x)\,dx = F(b) - F(a) \tag{1}$$

where:

- $F$ is a function of one variable whose derivative $F'$ is continuous on the closed interval $[a, b]$;
- $a$ and $b$ are the endpoints of the interval of integration;
- $F(b) - F(a)$ is the total change of $F$ across that interval.

Stewart also called this the **Net Change Theorem**: integrate a rate of change and you get the net change. Nothing that happens strictly between $a$ and $b$ survives; only the boundary values matter.

Now suppose you treat the gradient $\nabla f$ of a function of two or three variables as "the derivative of $f$". Then a line integral of $\nabla f$ along a curve ought to collapse to values of $f$ at the two ends of the curve, exactly as (1) collapses to values of $F$ at $a$ and $b$. That is the content of the theorem below, and it is the single most useful computational shortcut in this chapter.

> **Theorem 2 (Fundamental Theorem for Line Integrals).** Let $C$ be a smooth curve given by the vector function $\mathbf r(t)$, $a \le t \le b$. Let $f$ be a differentiable function of two or three variables whose gradient vector $\nabla f$ is continuous on $C$. Then
> $$\int_C \nabla f \cdot d\mathbf r = f(\mathbf r(b)) - f(\mathbf r(a))$$
> Here $C$ is the path of integration, $\mathbf r(t)$ is its parametrization with parameter $t$ running from $a$ to $b$, $\mathbf r(a)$ is the initial point and $\mathbf r(b)$ the terminal point, $f$ is the potential function, $\nabla f$ is its gradient field, and $d\mathbf r = \mathbf r'(t)\,dt$ is the vector line element.

> **Note.** In words: if a vector field is conservative, i.e. it is the gradient of some potential function $f$, you can evaluate its line integral just by evaluating $f$ at the two endpoints of $C$. The line integral of $\nabla f$ is the **net change in $f$**. For a plane curve from $A(x_1, y_1)$ to $B(x_2, y_2)$ (Figure 1, left) this reads
> $$\int_C \nabla f \cdot d\mathbf r = f(x_2, y_2) - f(x_1, y_1)$$
> and for a space curve from $A(x_1, y_1, z_1)$ to $B(x_2, y_2, z_2)$ (Figure 1, right)
> $$\int_C \nabla f \cdot d\mathbf r = f(x_2, y_2, z_2) - f(x_1, y_1, z_1)$$
> where $(x_1, y_1[, z_1])$ are the coordinates of the start $A$ and $(x_2, y_2[, z_2])$ those of the end $B$.

The striking part: the shape of $C$ is irrelevant. A wildly wiggling path and a straight segment between the same two points give the same answer, provided the field really is a gradient. Keep that in mind; it becomes "independence of path" below.

> **Figure 1 — A curve C from A to B, in the plane and in space.** Left: $xy$-axes with origin $0$; a smooth wavy curve $C$ starts at the point $A(x_1, y_1)$ in the upper left, dips down across the $x$-axis and climbs back up to end at $B(x_2, y_2)$ on the upper right. Right: $xyz$-axes; a space curve $C$ starting at $A(x_1, y_1, z_1)$, looping over and coming down to $B(x_2, y_2, z_2)$. In both pictures only the endpoints $A$ and $B$ enter Theorem 2.

```plot
{ "title": "Figure 1 (left) — plane curve C from A to B", "width": 460, "height": 300,
  "xRange": [-1, 6], "yRange": [-1.5, 3.5], "xLabel": "x", "yLabel": "y",
  "curves": [{"param": {"x": "0.3 + 4.7*t", "y": "2.2 - 3.2*sin(PI*t) + 1.0*t + 0.4*sin(3*PI*t)"}, "t": [0, 1], "color": "#d6266b", "width": 2, "arrow": true, "label": "C"}],
  "points": [{"x": 0.3, "y": 2.2, "label": "A(x₁, y₁)"}, {"x": 5.0, "y": 3.2, "label": "B(x₂, y₂)"}],
  "annotations": [{"x": 2.6, "y": -1.1, "text": "C", "color": "#d6266b"}] }
```

```plot
{ "type": "3d", "title": "Figure 1 (right) — space curve C from A to B", "width": 460, "height": 360,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [{"x": "0.5 + 1.2*t", "y": "0.3 + 1.1*t + 0.6*sin(2*t)", "z": "1.8 + 0.9*sin(1.6*t) - 0.6*t", "t": [0, 2.2], "color": "#d6266b"}],
  "points3d": [{"at": [0.5, 0.3, 1.8], "label": "A(x₁, y₁, z₁)"}, {"at": [3.14, 2.84, 1.44], "label": "B(x₂, y₂, z₂)"}] }
```

### Proof of Theorem 2 (three-variable case)

Start from the definition of a line integral of a vector field (Definition 16.2.13): parametrize and dot with $\mathbf r'(t)$.

$$\int_C \nabla f \cdot d\mathbf r = \int_a^b \nabla f(\mathbf r(t)) \cdot \mathbf r'(t)\,dt$$

Write the dot product out in components, with $\mathbf r(t) = \langle x(t), y(t), z(t)\rangle$:

$$= \int_a^b \left( \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt} + \frac{\partial f}{\partial z}\frac{dz}{dt} \right) dt$$

Recognize the integrand. By the multivariable Chain Rule (Section 14.5), it is exactly the derivative of the composite function $t \mapsto f(\mathbf r(t))$:

$$= \int_a^b \frac{d}{dt}\, f(\mathbf r(t))\,dt$$

Now this is a one-variable integral of a derivative, so Equation 1 finishes it:

$$= f(\mathbf r(b)) - f(\mathbf r(a)). \qquad\blacksquare$$

The whole proof is "Chain Rule, then ordinary FTC". That is worth remembering: whenever you see $\nabla f(\mathbf r(t))\cdot\mathbf r'(t)$, think "the time derivative of $f$ along the path".

**Piecewise-smooth curves.** The proof used smoothness, but the result extends at once to piecewise-smooth curves: chop $C$ into finitely many smooth pieces, apply Theorem 2 to each, and add. Each interior junction point appears once with a plus sign and once with a minus sign, so everything telescopes down to $f(\text{end}) - f(\text{start})$.

### Example 1 — Work done by gravity

Find the work done by the gravitational field
$$\mathbf F(\mathbf x) = -\frac{mMG}{|\mathbf x|^3}\,\mathbf x$$
in moving a particle of mass $m$ from $(3, 4, 12)$ to $(2, 2, 0)$ along a piecewise-smooth curve $C$. (Compare Example 4 in Section 16.1.) Here $\mathbf x = \langle x, y, z\rangle$ is the position vector of the particle, $|\mathbf x|$ its distance from the origin, $M$ the mass of the attracting body at the origin, and $G$ the gravitational constant.

*Solution.* Section 16.1 showed that $\mathbf F$ is conservative: $\mathbf F = \nabla f$ with
$$f(x, y, z) = \frac{mMG}{\sqrt{x^2 + y^2 + z^2}}$$
(Check one component: $f_x = mMG\cdot(-\tfrac12)(x^2+y^2+z^2)^{-3/2}\cdot 2x = -mMGx/|\mathbf x|^3$, which is the $\mathbf i$-component of $\mathbf F$.)

So by Theorem 2 the work is just a difference of potential values; we never need to know what $C$ looks like:
$$W = \int_C \mathbf F\cdot d\mathbf r = \int_C \nabla f\cdot d\mathbf r = f(2, 2, 0) - f(3, 4, 12)$$
Evaluate. At the end point, $\sqrt{2^2 + 2^2 + 0^2} = \sqrt 8 = 2\sqrt 2$; at the start, $\sqrt{3^2 + 4^2 + 12^2} = \sqrt{169} = 13$. Hence
$$W = \frac{mMG}{\sqrt{2^2 + 2^2}} - \frac{mMG}{\sqrt{3^2 + 4^2 + 12^2}} = mMG\left(\frac{1}{2\sqrt 2} - \frac{1}{13}\right)$$

Sanity check on the sign: $\frac{1}{2\sqrt2} \approx 0.354 > \frac{1}{13} \approx 0.077$, so $W > 0$. The particle moved from distance 13 to distance $2\sqrt 2$, i.e. *toward* the attracting mass, so gravity did positive work. Good.

---

## Independence of Path

Let $C_1$ and $C_2$ be two piecewise-smooth curves (Stewart calls these **paths**) sharing the same initial point $A$ and the same terminal point $B$. Example 4 of Section 16.2 showed that for a general field, $\int_{C_1}\mathbf F\cdot d\mathbf r \ne \int_{C_2}\mathbf F\cdot d\mathbf r$ is perfectly possible. But Theorem 2 immediately gives
$$\int_{C_1}\nabla f\cdot d\mathbf r = \int_{C_2}\nabla f\cdot d\mathbf r$$
whenever $\nabla f$ is continuous: both sides equal $f(B) - f(A)$. So for a conservative field the line integral depends only on where you start and where you stop.

> **Definition (independence of path).** Let $\mathbf F$ be a continuous vector field with domain $D$. The line integral $\int_C \mathbf F\cdot d\mathbf r$ is **independent of path** if $\int_{C_1}\mathbf F\cdot d\mathbf r = \int_{C_2}\mathbf F\cdot d\mathbf r$ for any two paths $C_1$, $C_2$ in $D$ with the same initial point and the same terminal point.

In this language: **line integrals of conservative vector fields are independent of path.**

> **Definition (closed curve).** A curve $C$ given by $\mathbf r(t)$, $a \le t \le b$, is **closed** if its terminal point coincides with its initial point: $\mathbf r(b) = \mathbf r(a)$.

> **Figure 2 — A closed curve.** A single smooth loop $C$ (a rounded, slightly kidney-shaped curve) that returns to its starting point.

```plot
{ "title": "Figure 2 — a closed curve C", "width": 380, "height": 260, "xRange": [-3, 3], "yRange": [-2, 2],
  "curves": [{"param": {"x": "2.2*cos(t) + 0.3*cos(2*t)", "y": "1.3*sin(t) - 0.35*sin(2*t)"}, "t": [0, 6.2832], "color": "#d6266b", "width": 2, "arrow": true}],
  "annotations": [{"x": 1.6, "y": -1.6, "text": "C", "color": "#d6266b"}] }
```

**From path independence to zero circulation.** Suppose $\int_C \mathbf F\cdot d\mathbf r$ is independent of path in $D$, and let $C$ be any closed path in $D$. Pick two points $A$ and $B$ on $C$ and split $C$ into $C_1$ (from $A$ to $B$) followed by $C_2$ (from $B$ back to $A$), as in Figure 3. Then
$$\int_C \mathbf F\cdot d\mathbf r = \int_{C_1}\mathbf F\cdot d\mathbf r + \int_{C_2}\mathbf F\cdot d\mathbf r = \int_{C_1}\mathbf F\cdot d\mathbf r - \int_{-C_2}\mathbf F\cdot d\mathbf r = 0$$
The middle step uses the fact from Section 16.2 that reversing orientation flips the sign ($-C_2$ denotes $C_2$ traversed backward). The last step holds because $C_1$ and $-C_2$ both run from $A$ to $B$, so by path independence they give the same value.

> **Figure 3 — A closed curve split at A and B.** A closed loop through two marked points: $A$ on the left and $B$ on the right. The lower arc, labeled $C_1$, runs from $A$ to $B$; the upper arc, labeled $C_2$, runs from $B$ back to $A$.

```plot
{ "title": "Figure 3 — C = C₁ followed by C₂", "width": 420, "height": 260, "xRange": [-3, 3], "yRange": [-2, 2],
  "curves": [
    {"param": {"x": "-2.4*cos(t)", "y": "-1.1*sin(t) - 0.3*sin(2*t)"}, "t": [0, 3.1416], "color": "#d6266b", "width": 2, "arrow": true, "label": "C₁"},
    {"param": {"x": "2.4*cos(t)", "y": "1.3*sin(t) + 0.25*sin(2*t)"}, "t": [0, 3.1416], "color": "#d6266b", "width": 2, "arrow": true, "label": "C₂"}],
  "points": [{"x": -2.4, "y": 0, "label": "A"}, {"x": 2.4, "y": 0, "label": "B"}],
  "annotations": [{"x": 0.2, "y": -1.55, "text": "C₁", "color": "#d6266b"}, {"x": -1.4, "y": 1.6, "text": "C₂", "color": "#d6266b"}] }
```

**From zero circulation back to path independence.** Conversely, suppose $\int_C \mathbf F\cdot d\mathbf r = 0$ for every closed path $C$ in $D$. Take any two paths $C_1$, $C_2$ from $A$ to $B$, and let $C$ be $C_1$ followed by $-C_2$; this is a closed path. Then
$$0 = \int_C \mathbf F\cdot d\mathbf r = \int_{C_1}\mathbf F\cdot d\mathbf r + \int_{-C_2}\mathbf F\cdot d\mathbf r = \int_{C_1}\mathbf F\cdot d\mathbf r - \int_{C_2}\mathbf F\cdot d\mathbf r$$
so $\int_{C_1}\mathbf F\cdot d\mathbf r = \int_{C_2}\mathbf F\cdot d\mathbf r$. Together the two arguments prove:

> **Theorem 3.** $\int_C \mathbf F\cdot d\mathbf r$ is independent of path in $D$ if and only if $\int_C \mathbf F\cdot d\mathbf r = 0$ for every closed path $C$ in $D$.

Since conservative fields have path-independent line integrals, their integral around any closed path is $0$. Physically: a conservative force (gravity, the electrostatic field of Section 16.1) does **zero net work** on an object carried around a closed loop. Lift a book and put it back where it was, and gravity's total work is zero, however you moved it. Friction, by contrast, is the classic non-conservative force: it takes energy on every lap.

### Path independence forces conservativeness

The next theorem is the converse direction: the *only* fields with path-independent line integrals are the conservative ones. Stewart states and proves it for plane fields (a three-dimensional version also holds). Two topological assumptions on the domain are needed.

> **Definition (open, connected).** A region $D$ is **open** if every point $P$ in $D$ is the center of some disk lying entirely inside $D$ (so $D$ contains none of its boundary points). $D$ is **connected** if any two points of $D$ can be joined by a path lying in $D$.

Openness lets you wiggle a little in every direction from any point (needed to take partial derivatives); connectedness lets you reach every point from a single base point (needed to define $f$ everywhere).

> **Theorem 4.** Suppose $\mathbf F$ is a vector field that is continuous on an open connected region $D$. If $\int_C \mathbf F\cdot d\mathbf r$ is independent of path in $D$, then $\mathbf F$ is a conservative vector field on $D$; that is, there exists a function $f$ such that $\nabla f = \mathbf F$.

### Proof of Theorem 4

Fix a base point $A(a, b)$ in $D$. Build the candidate potential by integrating $\mathbf F$ from the base point:
$$f(x, y) = \int_{(a, b)}^{(x, y)} \mathbf F\cdot d\mathbf r$$
for every $(x, y)$ in $D$. Connectedness guarantees some path from $(a, b)$ to $(x, y)$ exists; path independence guarantees that *which* path you choose doesn't matter, so $f$ is well defined. (This is exactly the analogue of defining an antiderivative by $F(x) = \int_a^x F'(t)\,dt$.)

**The $x$-derivative.** Because $D$ is open, there is a disk inside $D$ centered at $(x, y)$. Pick a point $(x_1, y)$ in that disk with $x_1 < x$. Let $C$ be any path $C_1$ from $(a, b)$ to $(x_1, y)$ followed by the horizontal segment $C_2$ from $(x_1, y)$ to $(x, y)$ (Figure 4). Then
$$f(x, y) = \int_{C_1}\mathbf F\cdot d\mathbf r + \int_{C_2}\mathbf F\cdot d\mathbf r = \int_{(a, b)}^{(x_1, y)}\mathbf F\cdot d\mathbf r + \int_{C_2}\mathbf F\cdot d\mathbf r$$

> **Figure 4 — Reaching (x, y) along a horizontal last leg.** A blob-shaped region $D$ in the first quadrant. Inside it the base point $(a, b)$ in the lower left; a curved path $C_1$ goes up from $(a, b)$ to the point $(x_1, y)$; from there a short horizontal segment $C_2$ goes right to $(x, y)$. A small shaded disk centered at $(x, y)$ contains the point $(x_1, y)$.

```plot
{ "title": "Figure 4 — C₁ then horizontal C₂", "width": 440, "height": 320, "xRange": [0, 7], "yRange": [0, 5], "xLabel": "x", "yLabel": "y",
  "fills": [{"polygon": [[3.1,3.0],[3.15,3.35],[3.3,3.65],[3.55,3.85],[3.85,3.9],[4.15,3.85],[4.4,3.65],[4.55,3.35],[4.6,3.0],[4.55,2.65],[4.4,2.35],[4.15,2.15],[3.85,2.1],[3.55,2.15],[3.3,2.35],[3.15,2.65]], "color": "#5fb4e6", "opacity": 0.35}],
  "curves": [
    {"param": {"x": "3.3 + 2.8*cos(t) + 0.4*cos(2*t)", "y": "2.5 + 1.9*sin(t) + 0.3*sin(3*t)"}, "t": [0, 6.2832], "color": "#333", "width": 1.5},
    {"param": {"x": "1.6 + 1.5*t - 0.6*sin(PI*t)", "y": "1.5 + 1.5*t*t"}, "t": [0, 1], "color": "#d6266b", "width": 2, "arrow": true},
    {"data": [[3.1, 3.0], [3.85, 3.0]], "mode": "line", "color": "#d6266b", "width": 2, "arrow": true}],
  "points": [{"x": 1.6, "y": 1.5, "label": "(a, b)"}, {"x": 3.1, "y": 3.0, "label": "(x₁, y)"}, {"x": 3.85, "y": 3.0, "label": "(x, y)"}],
  "annotations": [{"x": 1.9, "y": 2.4, "text": "C₁", "color": "#d6266b"}, {"x": 3.5, "y": 3.25, "text": "C₂", "color": "#d6266b"}, {"x": 5.2, "y": 1.6, "text": "D"}] }
```

The first integral involves only the fixed points $(a, b)$ and $(x_1, y)$, so it does not depend on $x$. Therefore
$$\frac{\partial}{\partial x} f(x, y) = 0 + \frac{\partial}{\partial x}\int_{C_2}\mathbf F\cdot d\mathbf r$$
Write $\mathbf F = P\,\mathbf i + Q\,\mathbf j$, where $P$ and $Q$ are the component functions. Then
$$\int_{C_2}\mathbf F\cdot d\mathbf r = \int_{C_2} P\,dx + Q\,dy$$
On the horizontal segment $C_2$, $y$ is constant, so $dy = 0$. Parametrize $C_2$ by $t$ with $x_1 \le t \le x$ (the point is $(t, y)$):
$$\frac{\partial}{\partial x} f(x, y) = \frac{\partial}{\partial x}\int_{C_2} P\,dx + Q\,dy = \frac{\partial}{\partial x}\int_{x_1}^{x} P(t, y)\,dt = P(x, y)$$
by Part 1 of the Fundamental Theorem of Calculus (Section 5.3): the derivative of an integral with respect to its upper limit returns the integrand at that limit.

**The $y$-derivative.** Same idea with a vertical last leg: go by $C_1$ from $(a, b)$ to $(x, y_1)$ with $y_1 < y$, then straight up along $C_2$ to $(x, y)$ (Figure 5). On that segment $x$ is constant, $dx = 0$, and
$$\frac{\partial}{\partial y} f(x, y) = \frac{\partial}{\partial y}\int_{C_2} P\,dx + Q\,dy = \frac{\partial}{\partial y}\int_{y_1}^{y} Q(x, t)\,dt = Q(x, y)$$

> **Figure 5 — Reaching (x, y) along a vertical last leg.** The same region $D$ and base point $(a, b)$. Now $C_1$ runs from $(a, b)$ to the point $(x, y_1)$, and $C_2$ is a short vertical segment from $(x, y_1)$ up to $(x, y)$, inside a small shaded disk centered at $(x, y)$.

```plot
{ "title": "Figure 5 — C₁ then vertical C₂", "width": 440, "height": 320, "xRange": [0, 7], "yRange": [0, 5], "xLabel": "x", "yLabel": "y",
  "fills": [{"polygon": [[2.0,3.0],[2.05,3.35],[2.2,3.65],[2.45,3.85],[2.75,3.9],[3.05,3.85],[3.3,3.65],[3.45,3.35],[3.5,3.0],[3.45,2.65],[3.3,2.35],[3.05,2.15],[2.75,2.1],[2.45,2.15],[2.2,2.35],[2.05,2.65]], "color": "#5fb4e6", "opacity": 0.35}],
  "curves": [
    {"param": {"x": "3.3 + 2.8*cos(t) + 0.4*cos(2*t)", "y": "2.5 + 1.9*sin(t) + 0.3*sin(3*t)"}, "t": [0, 6.2832], "color": "#333", "width": 1.5},
    {"param": {"x": "1.6 + 1.15*t", "y": "1.5 + 0.9*t + 0.5*sin(PI*t)"}, "t": [0, 1], "color": "#d6266b", "width": 2, "arrow": true},
    {"data": [[2.75, 2.4], [2.75, 3.0]], "mode": "line", "color": "#d6266b", "width": 2, "arrow": true}],
  "points": [{"x": 1.6, "y": 1.5, "label": "(a, b)"}, {"x": 2.75, "y": 2.4, "label": "(x, y₁)"}, {"x": 2.75, "y": 3.0, "label": "(x, y)"}],
  "annotations": [{"x": 2.0, "y": 2.3, "text": "C₁", "color": "#d6266b"}, {"x": 2.9, "y": 2.75, "text": "C₂", "color": "#d6266b"}, {"x": 5.2, "y": 1.6, "text": "D"}] }
```

Putting the two partial derivatives together,
$$\mathbf F = P\,\mathbf i + Q\,\mathbf j = \frac{\partial f}{\partial x}\,\mathbf i + \frac{\partial f}{\partial y}\,\mathbf j = \nabla f$$
so $\mathbf F$ is conservative. $\blacksquare$

**The big picture so far.** On an open connected region, three statements are now equivalent:

1. $\mathbf F$ is conservative ($\mathbf F = \nabla f$ for some $f$);
2. $\int_C \mathbf F\cdot d\mathbf r$ is independent of path;
3. $\oint_C \mathbf F\cdot d\mathbf r = 0$ around every closed path.

(1 ⇒ 2 is Theorem 2; 2 ⇔ 3 is Theorem 3; 2 ⇒ 1 is Theorem 4.) In finance language, a conservative field is like a "no-arbitrage" price surface: the value you collect moving between two states depends only on the states, never on the route, and no round trip earns anything. A non-zero loop integral is precisely an arbitrage cycle.

What these theorems do *not* yet give you is a practical test: checking every closed path is impossible. Unit 2 supplies the test.

---

*End of Unit 1 of Section 16.3. Unit 2 covers the partial-derivative test for conservative fields, simply-connected regions, finding potential functions (Examples 2–5) and conservation of energy.*
