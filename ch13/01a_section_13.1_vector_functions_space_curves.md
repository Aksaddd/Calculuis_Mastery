# Section 13.1 — Vector Functions and Space Curves

*Covers pp. 815–822 of the book (PDF pp. 843–850): the Chapter 13 opener and the exposition of Section 13.1. This unit introduces functions whose outputs are vectors, defines their limits and continuity componentwise, and shows how such a function traces a curve in space. Examples 1–7, Figures 1–13.*

---

## Chapter 13 opener — Vector Functions

So far every function in the course has returned a number. Chapter 13 changes the output: a **vector function** returns a vector. That single change is what lets you describe a curve winding through space, a surface, or the path of a moving object as one formula. The chapter builds the calculus of these functions (derivatives, integrals, arc length, curvature, velocity and acceleration) and ends with a genuine payoff: a derivation of Kepler's laws of planetary motion from Newton's laws.

> **Figure (chapter opener) — Tangent vectors along a space curve.** A curve spiralling upward through space, with short arrows attached at several of its points. Each arrow points along the curve, showing the direction in which the curve proceeds at that point. These are the tangent vectors you will meet in Section 13.2.

```plot
{ "type": "3d", "title": "Chapter 13 opener — tangent vectors along a helix", "width": 480, "height": 380,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 2.4]},
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "t/3", "t": [0, 7], "color": "#24603a"}],
  "vectors3d": [
    {"from": [0.540, 0.841, 0.333], "to": [-0.301, 1.381, 0.667], "label": "r′(1)"},
    {"from": [-0.990, 0.141, 1.0], "to": [-1.131, -0.849, 1.333], "label": "r′(3)"},
    {"from": [0.284, -0.959, 1.667], "to": [1.243, -0.675, 2.0], "label": "r′(5)"}
  ] }
```

Why care, beyond physics? Any quantity that evolves in time with several coordinates at once is a vector function of time: the position of a drone, the state $(\text{price}, \text{volatility}, \text{rate})$ of a market model, the path of a portfolio's weights. The tools of this chapter (rates of change of a whole vector at once, length of a path, how sharply it bends) apply to all of them.

---

## Vector functions

A function in general is a rule assigning to each input in its domain exactly one output. A **vector-valued function** (or **vector function**) is the special case in which the inputs are real numbers and the outputs are vectors. Our main interest is in vector functions $\mathbf r$ whose outputs live in $V_3$, the three-dimensional vectors: for each number $t$ in the domain there is exactly one vector $\mathbf r(t)$.

A vector in $V_3$ has three components, so $\mathbf r(t)$ has three components, each depending on $t$. Call them $f(t)$, $g(t)$, $h(t)$. These three ordinary real-valued functions are the **component functions** of $\mathbf r$, and

$$\mathbf r(t) = \langle f(t),\, g(t),\, h(t)\rangle = f(t)\,\mathbf i + g(t)\,\mathbf j + h(t)\,\mathbf k$$

where:
- $t$ is the input (the independent variable, usually thought of as time);
- $f(t), g(t), h(t)$ are the $x$-, $y$- and $z$-components of the output vector;
- $\mathbf i = \langle 1,0,0\rangle$, $\mathbf j = \langle 0,1,0\rangle$, $\mathbf k = \langle 0,0,1\rangle$ are the standard basis vectors.

The letter $t$ is used because in most applications the input really is time. The key mental model for the whole chapter: **a vector function is just three ordinary functions bundled together.** Almost every definition below (limit, continuity, derivative, integral) is "do the familiar thing to each component."

### Example 1 — Domain of a vector function

Let $\mathbf r(t) = \langle t^3,\ \ln(3 - t),\ \sqrt t\,\rangle$. The component functions are

$$f(t) = t^3 \qquad g(t) = \ln(3 - t) \qquad h(t) = \sqrt t$$

*Solution.* As usual, unless a domain is stated, the domain of $\mathbf r$ is the set of all $t$ for which the formula makes sense. That means **every** component must be defined, so the domain is the intersection of the three component domains:

- $t^3$ is defined for all real $t$;
- $\ln(3 - t)$ requires $3 - t > 0$, i.e. $t < 3$;
- $\sqrt t$ requires $t \ge 0$.

All three hold exactly when $0 \le t < 3$. So the domain of $\mathbf r$ is the interval $[0, 3)$.

*Trap.* Students sometimes take the union of the component domains. A vector with a missing component is not a vector, so it is always the intersection.

---

## Limits and continuity

Limits are defined component by component.

> **Definition (1) — Limit of a vector function.** If $\mathbf r(t) = \langle f(t), g(t), h(t)\rangle$, then
> $$\lim_{t \to a} \mathbf r(t) = \left\langle \lim_{t \to a} f(t),\ \lim_{t \to a} g(t),\ \lim_{t \to a} h(t) \right\rangle$$
> provided all three component limits exist. Here $a$ is the number $t$ approaches, and $f, g, h$ are the component functions of $\mathbf r$.

> **Note (margin).** Saying $\lim_{t\to a}\mathbf r(t) = \mathbf L$ is the same as saying that both the length and the direction of $\mathbf r(t)$ approach the length and direction of the fixed vector $\mathbf L$.

There is an equivalent $\varepsilon$–$\delta$ version, in which $|\mathbf r(t) - \mathbf L|$ (the distance between the tip of $\mathbf r(t)$ and the tip of $\mathbf L$) plays the role that $|f(x) - L|$ played in Section 2.4; you prove the equivalence in Exercise 45. And vector limits obey the same laws as ordinary limits — limit of a sum, of a scalar multiple, even of dot and cross products — which you prove in Exercise 43. The reason is simple: each of those laws reduces to the scalar limit laws applied component by component.

### Example 2 — A componentwise limit

Find $\displaystyle\lim_{t\to 0}\mathbf r(t)$, where $\mathbf r(t) = (1 + t^3)\,\mathbf i + t e^{-t}\,\mathbf j + \dfrac{\sin t}{t}\,\mathbf k$.

*Solution.* By Definition 1, take the limit of each component separately:

$$\lim_{t \to 0}\mathbf r(t) = \Big[\lim_{t \to 0}(1 + t^3)\Big]\mathbf i + \Big[\lim_{t \to 0} t e^{-t}\Big]\mathbf j + \Big[\lim_{t \to 0}\frac{\sin t}{t}\Big]\mathbf k$$

- $1 + t^3$ is a polynomial, so its limit is its value at $0$: $1$.
- $t e^{-t}$ is continuous, so its limit is $0 \cdot e^0 = 0$.
- $\dfrac{\sin t}{t} \to 1$, the fundamental trigonometric limit (Equation 3.3.2).

Therefore

$$\lim_{t \to 0}\mathbf r(t) = \mathbf i + \mathbf k$$

Notice the $\mathbf k$-component is undefined *at* $t = 0$, yet the limit exists — exactly as with scalar limits, the value at the point is irrelevant.

### Continuity

A vector function $\mathbf r$ is **continuous at $a$** if

$$\lim_{t \to a}\mathbf r(t) = \mathbf r(a)$$

Because the limit is computed componentwise, $\mathbf r$ is continuous at $a$ precisely when each of $f$, $g$, $h$ is continuous at $a$. So the vector function of Example 2 is not continuous at $0$ (it is not even defined there), though it has a removable discontinuity: defining $\mathbf r(0) = \mathbf i + \mathbf k$ would repair it.

---

## Space curves

Continuous vector functions and curves in space are two views of the same object. Suppose $f$, $g$, $h$ are continuous on an interval $I$. The set $C$ of all points $(x, y, z)$ with

> **Parametric equations of a space curve (2).**
> $$x = f(t) \qquad y = g(t) \qquad z = h(t)$$
> as $t$ runs through the interval $I$, is a **space curve**. The equations (2) are **parametric equations** of $C$, and $t$ is the **parameter**.

Picture a particle whose position at time $t$ is $(f(t), g(t), h(t))$; $C$ is the track it leaves. Now compare with the vector function $\mathbf r(t) = \langle f(t), g(t), h(t)\rangle$: the vector $\mathbf r(t)$, drawn from the origin, is exactly the **position vector** of the point $P(f(t), g(t), h(t))$. So as $t$ varies, the *tip* of $\mathbf r(t)$ traces out $C$. Every continuous vector function therefore defines a space curve.

> **Figure 1 — $C$ is traced out by the tip of a moving position vector $\mathbf r(t)$.** Axes $x$ (toward you, left), $y$ (right), $z$ (up), origin $0$. A curve $C$ arcs through the first octant. An arrow from the origin, labelled $\mathbf r(t) = \langle f(t), g(t), h(t)\rangle$, ends at a point $P(f(t), g(t), h(t))$ on $C$.

```plot
{ "type": "3d", "title": "Figure 1 — the tip of r(t) traces C", "width": 480, "height": 380,
  "box": {"x": [0, 2.5], "y": [0, 3.5], "z": [0, 2.5]},
  "curves3d": [{"x": "2 - t", "y": "1 + t", "z": "1 + sin(2*t)", "t": [0, 2], "color": "#24603a"}],
  "vectors3d": [{"from": [0, 0, 0], "to": [1, 2, 1.909], "label": "r(t)"}],
  "points3d": [{"at": [1, 2, 1.909], "label": "P(f(t), g(t), h(t))"}, {"at": [0, 3, 0.243], "label": "C"}] }
```

A point worth fixing now: the **curve** is a set of points; the **vector function** is a particular way of moving along it. The same curve has many parametrizations (traverse it faster, slower, backward). Section 13.3 will single out the arc-length parametrization as the canonical one.

### Example 3 — A line

Describe the curve defined by $\mathbf r(t) = \langle 1 + t,\ 2 + 5t,\ -1 + 6t\rangle$.

*Solution.* Write out the parametric equations:

$$x = 1 + t \qquad y = 2 + 5t \qquad z = -1 + 6t$$

Every coordinate is a linear function of $t$, and comparing with Equations 12.5.2 these are parametric equations of the **line** through the point $(1, 2, -1)$ (the position at $t = 0$) parallel to the vector $\langle 1, 5, 6\rangle$ (the coefficients of $t$).

Equivalently, split the vector function into a constant part plus $t$ times a constant vector:

$$\mathbf r(t) = \mathbf r_0 + t\,\mathbf v, \qquad \mathbf r_0 = \langle 1, 2, -1\rangle,\quad \mathbf v = \langle 1, 5, 6\rangle$$

which is the vector equation of a line (Equation 12.5.1). Here $\mathbf r_0$ is the position vector of a point on the line and $\mathbf v$ is a direction vector.

*Pattern.* Whenever all three components are linear in $t$ (and not all coefficients of $t$ are zero), the curve is a line.

### Plane curves in vector form

Vector notation works in the plane too, with two components. The parabola from Example 1 of Section 10.1, $x = t^2 - 2t$, $y = t + 1$, becomes

$$\mathbf r(t) = \langle t^2 - 2t,\ t + 1\rangle = (t^2 - 2t)\,\mathbf i + (t + 1)\,\mathbf j$$

where now $\mathbf i = \langle 1, 0\rangle$ and $\mathbf j = \langle 0, 1\rangle$. Everything in Chapter 10 about parametric curves is thus a special case of this chapter.

### Example 4 — The helix

Sketch the curve $\mathbf r(t) = \cos t\,\mathbf i + \sin t\,\mathbf j + t\,\mathbf k$.

*Solution.* The parametric equations are

$$x = \cos t \qquad y = \sin t \qquad z = t$$

**Step 1: find a surface the curve lives on.** Look for a relation among $x$, $y$, $z$ that holds for every $t$. Here

$$x^2 + y^2 = \cos^2 t + \sin^2 t = 1$$

so every point of the curve lies on the circular cylinder $x^2 + y^2 = 1$ (the cylinder of radius 1 around the $z$-axis).

**Step 2: watch the shadow.** The point $(x, y, z)$ sits directly above $(x, y, 0)$, which travels counterclockwise around the unit circle in the $xy$-plane as $t$ increases (Example 2 of Section 10.1).

**Step 3: add the height.** Since $z = t$, the point rises steadily as it goes around. So the curve spirals upward around the cylinder, climbing $2\pi$ units per full turn. This curve is called a **helix**.

> **Figure 2 — The helix $\mathbf r(t) = \langle\cos t, \sin t, t\rangle$.** A spiral wound around the $z$-axis on the cylinder of radius 1, starting at $(1, 0, 0)$ when $t = 0$; a quarter-turn later it passes through $(0, 1, \pi/2)$. It rises as it circles counterclockwise (seen from above).

```plot
{ "type": "3d", "title": "Figure 2 — the helix r(t) = ⟨cos t, sin t, t⟩", "width": 480, "height": 400,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 13]},
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "t", "t": [0, 12.57], "color": "#24603a"}],
  "points3d": [{"at": [1, 0, 0], "label": "(1, 0, 0)"}, {"at": [0, 1, 1.5708], "label": "(0, 1, π/2)"}] }
```

The strategy is worth memorizing, because it is how you sketch most space curves by hand: **eliminate the parameter between two components to find a cylinder the curve lies on, then use the third component to see how it moves along that cylinder.**

### Helices in nature: DNA

The corkscrew shape of the helix is the shape of a coiled spring. It is also the shape of DNA: in 1953 James Watson and Francis Crick showed that the DNA molecule consists of two linked, parallel helixes wound around each other.

> **Figure 3 — The double helix.** A picture of the DNA molecule: two helical strands of the same radius and pitch wound around a common vertical axis, half a turn out of phase, joined by rungs. (The book's picture is a molecular model; the plot shows the two helices only.)

```plot
{ "type": "3d", "title": "Figure 3 — two intertwined helices (DNA model)", "width": 440, "height": 400,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 13]},
  "curves3d": [
    {"x": "cos(t)", "y": "sin(t)", "z": "t", "t": [0, 12.57], "color": "#24603a"},
    {"x": "cos(t + PI)", "y": "sin(t + PI)", "z": "t", "t": [0, 12.57], "color": "#1f6fb2"}
  ] }
```

---

## From a geometric description to parametric equations

In Examples 3 and 4 we started from a formula and found the shape. Examples 5 and 6 go the other way: given a geometric description, produce a parametrization. This direction matters more in practice, because later (line integrals in Chapter 16) you will constantly need to parametrize a given curve before you can compute anything.

### Example 5 — A line segment

Find a vector equation and parametric equations for the line segment from $P(1, 3, -2)$ to $Q(2, -1, 3)$.

*Solution.* Section 12.5 gave a vector equation for the segment from the tip of $\mathbf r_0$ to the tip of $\mathbf r_1$:

$$\mathbf r(t) = (1 - t)\,\mathbf r_0 + t\,\mathbf r_1, \qquad 0 \le t \le 1$$

(Equation 12.5.4). Here $\mathbf r_0$, $\mathbf r_1$ are the position vectors of the start and end points, and $t$ is the fraction of the way travelled: $t = 0$ gives $\mathbf r_0$, $t = 1$ gives $\mathbf r_1$, and $t = \tfrac12$ the midpoint.

Take $\mathbf r_0 = \langle 1, 3, -2\rangle$ and $\mathbf r_1 = \langle 2, -1, 3\rangle$:

$$\mathbf r(t) = (1 - t)\langle 1, 3, -2\rangle + t\langle 2, -1, 3\rangle, \qquad 0 \le t \le 1$$

Expand each component: $x$: $(1 - t) + 2t = 1 + t$; $y$: $3(1 - t) - t = 3 - 4t$; $z$: $-2(1 - t) + 3t = -2 + 5t$. So

$$\mathbf r(t) = \langle 1 + t,\ 3 - 4t,\ -2 + 5t\rangle, \qquad 0 \le t \le 1$$

and the parametric equations are

$$x = 1 + t \qquad y = 3 - 4t \qquad z = -2 + 5t \qquad 0 \le t \le 1$$

*Check.* At $t = 0$: $(1, 3, -2) = P$. At $t = 1$: $(2, -1, 3) = Q$. The restriction $0 \le t \le 1$ is what makes this a segment rather than the whole line.

> **Figure 4 — The segment $PQ$ of Example 5.** Axes $x, y, z$; the segment runs from $P(1, 3, -2)$, below the $xy$-plane, up to $Q(2, -1, 3)$, above it.

```plot
{ "type": "3d", "title": "Figure 4 — segment from P(1, 3, −2) to Q(2, −1, 3)", "width": 460, "height": 380,
  "box": {"x": [0, 3], "y": [-2, 4], "z": [-3, 4]},
  "curves3d": [{"x": "1 + t", "y": "3 - 4*t", "z": "-2 + 5*t", "t": [0, 1], "color": "#24603a"}],
  "points3d": [{"at": [1, 3, -2], "label": "P(1, 3, −2)"}, {"at": [2, -1, 3], "label": "Q(2, −1, 3)"}] }
```

### Example 6 — Curve of intersection of a cylinder and a plane

Find a vector function representing the curve of intersection of the cylinder $x^2 + y^2 = 1$ and the plane $y + z = 2$.

*Solution.* Figure 5 shows the plane slicing the cylinder; Figure 6 shows the curve of intersection $C$, which is an ellipse (a plane cutting a circular cylinder at a slant always gives an ellipse).

> **Figure 5 — The plane $y + z = 2$ cutting the cylinder $x^2 + y^2 = 1$.** A vertical circular cylinder of radius 1 around the $z$-axis and a tilted plane that falls as $y$ increases, meeting the cylinder along a slanted closed curve.

```plot
{ "type": "3d", "title": "Figure 5 — cylinder x² + y² = 1 and plane y + z = 2", "width": 480, "height": 400,
  "box": {"x": [-1.6, 1.6], "y": [-1.6, 1.6], "z": [0, 4]},
  "paramSurfaces": [{"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 4], "grid": 24, "color": "#5b8fd1"}],
  "surfaces": [{"fn": "2 - y", "x": [-1.6, 1.6], "y": [-1.6, 1.6], "grid": 10, "color": "#d9a441"}],
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "2 - sin(t)", "t": [0, 6.2832], "color": "#24603a"}] }
```

**Step 1: the shadow.** Projecting $C$ straight down onto the $xy$-plane flattens it onto the cylinder's base circle $x^2 + y^2 = 1$, $z = 0$. That circle has the standard parametrization (Example 2 of Section 10.1)

$$x = \cos t \qquad y = \sin t \qquad 0 \le t \le 2\pi$$

**Step 2: lift to the plane.** The height of each point of $C$ is forced by the plane: $z = 2 - y = 2 - \sin t$.

So parametric equations for $C$ are

$$x = \cos t \qquad y = \sin t \qquad z = 2 - \sin t \qquad 0 \le t \le 2\pi$$

and the corresponding vector equation is

$$\mathbf r(t) = \cos t\,\mathbf i + \sin t\,\mathbf j + (2 - \sin t)\,\mathbf k, \qquad 0 \le t \le 2\pi$$

Such an equation is called a **parametrization** of $C$. As $t$ increases, $C$ is traced counterclockwise when seen from above (the arrows in Figure 6).

*Check.* $\cos^2 t + \sin^2 t = 1$ ✓ (on the cylinder) and $\sin t + (2 - \sin t) = 2$ ✓ (on the plane).

> **Figure 6 — The ellipse $C$.** The intersection curve alone, with four marked points: $(1, 0, 2)$ at $t = 0$, $(0, 1, 1)$ at $t = \pi/2$ (the lowest point), $(-1, 0, 2)$ at $t = \pi$, and $(0, -1, 3)$ at $t = 3\pi/2$ (the highest point). Arrows show the direction of increasing $t$.

```plot
{ "type": "3d", "title": "Figure 6 — r(t) = ⟨cos t, sin t, 2 − sin t⟩", "width": 460, "height": 380,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 3.5]},
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "2 - sin(t)", "t": [0, 6.2832], "color": "#24603a"}],
  "points3d": [{"at": [1, 0, 2], "label": "(1, 0, 2)"}, {"at": [0, 1, 1], "label": "(0, 1, 1)"},
               {"at": [-1, 0, 2], "label": "(−1, 0, 2)"}, {"at": [0, -1, 3], "label": "(0, −1, 3)"}],
  "vectors3d": [{"from": [0.707, 0.707, 1.293], "to": [0.35, 0.94, 1.06]}] }
```

*General recipe for "curve of intersection of a cylinder and another surface":* parametrize the cylinder's cross-section (that handles two coordinates), then solve the other surface's equation for the remaining coordinate. You will use exactly this in Exercises 36–40.

---

## Using computers to draw space curves

Hand-sketching space curves is hard; for an accurate picture you need software. Figure 7 shows the curve

$$x = (4 + \sin 20t)\cos t \qquad y = (4 + \sin 20t)\sin t \qquad z = \cos 20t$$

called a **toroidal spiral** because it lies on a torus (a doughnut). The reading: the distance from the $z$-axis, $4 + \sin 20t$, and the height $\cos 20t$ make a small circle of radius 1 around the big circle of radius 4, travelled 20 times per trip around.

> **Figure 7 — A toroidal spiral.** A coil that winds 20 times around a doughnut-shaped surface centred on the $z$-axis, with core radius 4 and tube radius 1.

```plot
{ "type": "3d", "title": "Figure 7 — a toroidal spiral", "width": 480, "height": 380,
  "box": {"x": [-5, 5], "y": [-5, 5], "z": [-3, 3]}, "aspect": "equal",
  "curves3d": [{"x": "(4 + sin(20*t))*cos(t)", "y": "(4 + sin(20*t))*sin(t)", "z": "cos(20*t)", "t": [0, 6.2832], "color": "#24603a"}] }
```

Another striking example is the **trefoil knot**,

$$x = (2 + \cos 1.5t)\cos t \qquad y = (2 + \cos 1.5t)\sin t \qquad z = \sin 1.5t$$

graphed in Figure 8 (the full knot needs $0 \le t \le 4\pi$). Neither curve is realistic to draw by hand.

> **Figure 8 — A trefoil knot.** A single closed loop that weaves over and under itself three times around the $z$-axis, like a three-lobed pretzel.

```plot
{ "type": "3d", "title": "Figure 8 — a trefoil knot", "width": 460, "height": 380,
  "box": {"x": [-3, 3], "y": [-3, 3], "z": [-1.5, 1.5]}, "aspect": "equal",
  "curves3d": [{"x": "(2 + cos(1.5*t))*cos(t)", "y": "(2 + cos(1.5*t))*sin(t)", "z": "sin(1.5*t)", "t": [0, 12.567], "color": "#24603a"}] }
```

Even a computer picture can mislead: a flat image of a 3D curve suffers from optical illusions (you cannot tell which strand passes in front). Figure 8 is especially guilty, and Exercise 44 has you untangle it. The next example shows the standard remedies.

### Example 7 — The twisted cubic

Use a computer to draw the curve $\mathbf r(t) = \langle t, t^2, t^3\rangle$, called the **twisted cubic**.

*Solution.* Plot $x = t$, $y = t^2$, $z = t^3$ for $-2 \le t \le 2$. The first attempt, Figure 9(a), with ordinary axes, does not reveal the shape well.

**Remedy 1: a box.** Most 3D graphing programs can enclose the curve in a box instead of drawing axes. In the boxed view, Figure 9(b), the picture is much clearer: the curve climbs from a lower corner of the box to the upper corner nearest us, twisting as it goes.

**Remedy 2: rotate.** Viewing from other angles helps further, as in Figure 9(c).

**Remedy 3: look straight at the faces.** Figures 9(d), (e), (f) are the views straight down each axis — that is, the projections onto the coordinate planes.
- (d), from directly above: the projection onto the $xy$-plane, which is the parabola $y = x^2$ (since $x = t$, $y = t^2$).
- (e): the projection onto the $xz$-plane, the cubic $z = x^3$.
- (f): the projection onto the $yz$-plane, the curve $y = t^2$, $z = t^3$, i.e. $z^2 = y^3$ (a cusp at the origin).

Seeing a parabola from one side and a cubic from another explains the name *twisted cubic*.

> **Figure 9(a) — The twisted cubic with axes.** $-2 \le t \le 2$; $x$ from $-2$ to $2$, $y$ from $0$ to $4$, $z$ from $-8$ to $8$.

```plot
{ "type": "3d", "title": "Figure 9(a) — twisted cubic ⟨t, t², t³⟩, −2 ≤ t ≤ 2", "width": 440, "height": 380,
  "box": {"x": [-2, 2], "y": [0, 4], "z": [-8, 8]},
  "curves3d": [{"x": "t", "y": "t*t", "z": "t*t*t", "t": [-2, 2], "color": "#24603a"}] }
```

> **Figure 9(b) and (c) — The same curve in a box, from two viewpoints.** In (b) the curve rises from a bottom corner to the top corner nearest the viewer; (c) rotates the box to show the twist from another side.

```plot
{ "type": "3d", "title": "Figure 9(b) — boxed view", "width": 420, "height": 360,
  "box": {"x": [-2, 2], "y": [0, 4], "z": [-8, 8]}, "view": {"azimuth": 35, "elevation": 20},
  "curves3d": [{"x": "t", "y": "t*t", "z": "t*t*t", "t": [-2, 2], "color": "#24603a"}] }
```

```plot
{ "type": "3d", "title": "Figure 9(c) — rotated view", "width": 420, "height": 360,
  "box": {"x": [-2, 2], "y": [0, 4], "z": [-8, 8]}, "view": {"azimuth": 120, "elevation": 15},
  "curves3d": [{"x": "t", "y": "t*t", "z": "t*t*t", "t": [-2, 2], "color": "#24603a"}] }
```

> **Figure 9(d) — View from directly above.** The projection on the $xy$-plane: the parabola $y = x^2$. In the book the horizontal axis is $y$ (0 to 4) and the vertical axis is $x$ ($-2$ to $2$), so the parabola opens to the right.

```plot
{ "title": "Figure 9(d) — projection on the xy-plane (y = x²)", "width": 420, "height": 300,
  "xRange": [0, 4.2], "yRange": [-2.2, 2.2], "xLabel": "y", "yLabel": "x",
  "curves": [{"param": {"x": "t*t", "y": "t"}, "t": [-2, 2], "color": "#24603a"}] }
```

> **Figure 9(e) — Projection on the $xz$-plane.** The cubic $z = x^3$, $-2 \le x \le 2$, $z$ from $-8$ to $8$. (The book draws $x$ decreasing from left to right, as seen looking along the positive $y$-axis; here $x$ increases to the right.)

```plot
{ "title": "Figure 9(e) — projection on the xz-plane (z = x³)", "width": 420, "height": 300,
  "xRange": [-2.2, 2.2], "yRange": [-8.5, 8.5], "yStep": 4, "xLabel": "x", "yLabel": "z",
  "curves": [{"fn": "x*x*x", "domain": [-2, 2], "color": "#24603a"}] }
```

> **Figure 9(f) — Projection on the $yz$-plane.** The curve $y = t^2$, $z = t^3$: two branches leaving a cusp at the origin, $y$ from 0 to 4, $z$ from $-8$ to $8$.

```plot
{ "title": "Figure 9(f) — projection on the yz-plane (z² = y³)", "width": 420, "height": 300,
  "xRange": [0, 4.2], "yRange": [-8.5, 8.5], "yStep": 4, "xLabel": "y", "yLabel": "z",
  "curves": [{"param": {"x": "t*t", "y": "t*t*t"}, "t": [-2, 2], "color": "#24603a"}] }
```

**Remedy 4: draw a surface the curve lies on.** Eliminating $t$ from $x = t$, $y = t^2$ gives $y = x^2$, so the twisted cubic lies on the parabolic cylinder $y = x^2$. Figure 10 shows the cylinder and the curve together: the curve rises from the origin along the cylinder's surface. (This is the same idea we used for the helix on its cylinder in Figure 2.)

> **Figure 10 — The twisted cubic on the parabolic cylinder $y = x^2$.** A vertical parabolic sheet (rulings parallel to the $z$-axis) with the curve running across it from low on one side, through the origin, to high on the other.

```plot
{ "type": "3d", "title": "Figure 10 — twisted cubic on the cylinder y = x²", "width": 460, "height": 380,
  "box": {"x": [-2, 2], "y": [0, 4], "z": [-8, 8]},
  "paramSurfaces": [{"x": "u", "y": "u*u", "z": "v", "u": [-2, 2], "v": [-8, 8], "grid": 20, "color": "#5b8fd1"}],
  "curves3d": [{"x": "t", "y": "t*t", "z": "t*t*t", "t": [-2, 2], "color": "#24603a"}] }
```

**Remedy 5: intersection of two cylinders.** The curve also lies on the cylinder $z = x^3$ (eliminate $t$ from $x = t$, $z = t^3$). So the twisted cubic is the curve of intersection of the cylinders $y = x^2$ and $z = x^3$ (Figure 11).

> **Figure 11 — The twisted cubic as the intersection of $y = x^2$ and $z = x^3$.** Two cylindrical sheets: the parabolic one has rulings parallel to the $z$-axis, the cubic one has rulings parallel to the $y$-axis. They cross along the twisted cubic. Axes: $x$ from $-1$ to $1$, $y$ from 0 to about 4, $z$ from $-8$ to $8$.

```plot
{ "type": "3d", "title": "Figure 11 — cylinders y = x² and z = x³", "width": 480, "height": 400,
  "box": {"x": [-2, 2], "y": [0, 4], "z": [-8, 8]},
  "paramSurfaces": [
    {"x": "u", "y": "u*u", "z": "v", "u": [-2, 2], "v": [-8, 8], "grid": 18, "color": "#5b8fd1"},
    {"x": "u", "y": "v", "z": "u*u*u", "u": [-2, 2], "v": [0, 4], "grid": 18, "color": "#d9a441"}
  ],
  "curves3d": [{"x": "t", "y": "t*t", "z": "t*t*t", "t": [-2, 2], "color": "#24603a"}] }
```

The general lesson: **any curve $\langle f(t), g(t), h(t)\rangle$ with $f(t) = t$ is the intersection of the two cylinders $y = g(x)$ and $z = h(x)$**, and its projections onto the coordinate planes are ordinary graphs you already know how to draw.

---

## Space curves in science: charged particles

Besides the helix in DNA, space curves arise in physics. A positively charged particle starting at the origin in perpendicular electric and magnetic fields $\mathbf E$ and $\mathbf B$ follows a space curve. Depending on its initial velocity, the projection of its path onto the horizontal plane is either the **cycloid** of Section 10.1 (Figure 12(a)) or a **trochoid** (Exercise 40 of Section 10.1; Figure 12(b)). Drift along one direction combined with circular gyration is what produces these shapes.

> **Figure 12(a) — Motion of a charged particle, cycloid case.** $\mathbf r(t) = \langle t - \sin t,\ 1 - \cos t,\ t\rangle$. Drawn inside a box with $\mathbf B$ and $\mathbf E$ marked along its edges and $t$ along the bottom; the path makes a row of arches, touching down at cusps.

```plot
{ "type": "3d", "title": "Figure 12(a) — r(t) = ⟨t − sin t, 1 − cos t, t⟩", "width": 480, "height": 360,
  "box": {"x": [0, 20], "y": [0, 2.5], "z": [0, 20]},
  "curves3d": [{"x": "t - sin(t)", "y": "1 - cos(t)", "z": "t", "t": [0, 18.85], "color": "#24603a"}] }
```

> **Figure 12(b) — Motion of a charged particle, trochoid case.** $\mathbf r(t) = \langle t - \tfrac32\sin t,\ 1 - \tfrac32\cos t,\ t\rangle$. Same box; now the path makes small loops between the arches instead of cusps.

```plot
{ "type": "3d", "title": "Figure 12(b) — r(t) = ⟨t − (3/2) sin t, 1 − (3/2) cos t, t⟩", "width": 480, "height": 360,
  "box": {"x": [-2, 20], "y": [-1, 3], "z": [0, 20]},
  "curves3d": [{"x": "t - 1.5*sin(t)", "y": "1 - 1.5*cos(t)", "z": "t", "t": [0, 18.85], "color": "#24603a"}] }
```

> **Note (margin) and Figure 13 — Tube plots.** Some computer algebra systems give a clearer picture of a space curve by drawing a thin tube around it, so you can see which part of the curve passes in front of which. Figure 13 shows the curve of Figure 12(b) drawn this way with Maple's `tubeplot` command: a shaded tube that loops along inside the box. (A shaded tube cannot be drawn with the plotting engine here; the curve itself is the one plotted for Figure 12(b).)

Stewart also points to two websites with physics details and animations of these trajectories (a Java applet site at NTNU and the UCLA plasma-physics beam page).

---

## Summary

- A vector function is three scalar functions in one: $\mathbf r(t) = \langle f(t), g(t), h(t)\rangle$. Its domain is the **intersection** of the component domains.
- Limits and continuity are componentwise.
- A continuous vector function traces a space curve with its tip; the coordinate functions are the curve's parametric equations.
- Linear components mean a line; $\mathbf r(t) = (1-t)\mathbf r_0 + t\mathbf r_1$, $0 \le t \le 1$, is the segment.
- To sketch: eliminate $t$ between two components to find a cylinder the curve lies on.
- To parametrize an intersection: parametrize the cylinder's cross-section, then solve the other equation for the remaining coordinate.
- To see a computer plot truly: box it, rotate it, view it down each axis, or draw it on a surface.

---

*End of Unit 1 of Section 13.1. Unit 2 gives the exercises (1–45).*
