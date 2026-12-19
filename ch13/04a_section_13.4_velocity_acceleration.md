# Section 13.4 — Motion in Space: Velocity and Acceleration

*Covers pp. 838–842 of the book (PDF pp. 866–870). The calculus of vector functions turned into physics: velocity as the derivative of position, speed as its length, acceleration as the second derivative, recovering motion from acceleration by integrating, Newton's Second Law, circular motion and projectiles. Examples 1–6.*

---

Sections 13.1–13.3 built the tools: vector functions $\mathbf r(t)$, their derivatives and integrals, arc length, the unit tangent $\mathbf T$, the unit normal $\mathbf N$ and the curvature $\kappa$. This section reads all of that as a description of a moving object. The parameter $t$ is now *time*, and the curve is the *path* of a particle. Stewart's long-range target is to rebuild Newton's derivation of Kepler's First Law (Unit 2), and everything here is a step toward it.

## Velocity, speed and acceleration

Suppose the position of a particle at time $t$ is the vector $\mathbf r(t)$ (its tail at the origin $O$, its tip at the particle). Over a short time interval from $t$ to $t + h$ the particle moves from $P$ (tip of $\mathbf r(t)$) to $Q$ (tip of $\mathbf r(t+h)$). The **displacement** is $\mathbf r(t+h) - \mathbf r(t)$, and dividing by the elapsed time gives

$$\frac{\mathbf r(t+h) - \mathbf r(t)}{h} \qquad (1)$$

which is the **average velocity** over the interval: its direction roughly follows the curve, and its length is displacement per unit of time.

> **Figure 1 — Average velocity as a scaled secant vector.** A space curve $C$ with origin $O$; position vectors $\mathbf r(t)$ (to $P$) and $\mathbf r(t+h)$ (to $Q$); the secant vector $[\mathbf r(t+h) - \mathbf r(t)]/h$ drawn from $P$ toward $Q$; and the tangent vector $\mathbf r'(t)$ at $P$, which the secant approaches as $h \to 0$.

```plot
{ "type": "3d", "title": "Figure 1 — secant vector and tangent vector r′(t)", "width": 480, "height": 380,
  "box": {"x": [0, 2.5], "y": [0, 3], "z": [0, 2.5]},
  "curves3d": [{"x": "2 - 0.6*t", "y": "0.4 + t", "z": "0.6 + 0.5*t + 0.3*sin(2*t)", "t": [0, 2.6], "color": "#24603a"}],
  "vectors3d": [
    {"from": [0, 0, 0], "to": [1.4, 1.4, 1.4273], "label": "r(t)", "color": "#1f6fb2"},
    {"from": [0, 0, 0], "to": [1.1, 1.9, 1.5671], "label": "r(t+h)", "color": "#1f6fb2"},
    {"from": [1.4, 1.4, 1.4273], "to": [1.1, 1.9, 1.5671], "label": "Q", "color": "#555"},
    {"from": [1.4, 1.4, 1.4273], "to": [0.92, 2.2, 1.6], "label": "r′(t)", "color": "#2a8a3e"}
  ],
  "points3d": [{"at": [1.4, 1.4, 1.4273], "label": "P"}] }
```

Let $h \to 0$ and the average velocity becomes the instantaneous **velocity vector**:

> **Definition (2) — Velocity.**
> $$\mathbf v(t) = \lim_{h \to 0} \frac{\mathbf r(t+h) - \mathbf r(t)}{h} = \mathbf r'(t)$$
> Here $\mathbf r(t)$ is the position vector at time $t$, $h$ is a small time increment, and $\mathbf v(t)$ is the velocity at time $t$.

So the velocity *is* the tangent vector of Section 13.2; it points along the tangent line, in the direction of travel.

The **speed** is the length of the velocity, $|\mathbf v(t)|$. This deserves its name because, combining (2) with the arc-length formula 13.3.7 ($s(t) = \int_a^t |\mathbf r'(u)|\,du$, so $ds/dt = |\mathbf r'(t)|$),

$$|\mathbf v(t)| = |\mathbf r'(t)| = \frac{ds}{dt}$$

where $s$ is arc length measured along the path. In words: speed is the rate at which distance along the curve accumulates. Speed is a *scalar*; velocity is a *vector*. Mixing them up is the most common slip in this section.

> **Definition — Acceleration.** As in straight-line motion, the acceleration is the derivative of the velocity:
> $$\mathbf a(t) = \mathbf v'(t) = \mathbf r''(t)$$

Everything is computed component by component, exactly as in Section 13.2.

### Example 1 — A plane curve, with vectors drawn

A point moves in the plane with position $\mathbf r(t) = t^3\,\mathbf i + t^2\,\mathbf j$. Find its velocity, speed and acceleration at $t = 1$ and illustrate them.

*Solution.* Differentiate each component once and then again:

$$\mathbf v(t) = \mathbf r'(t) = 3t^2\,\mathbf i + 2t\,\mathbf j, \qquad \mathbf a(t) = \mathbf r''(t) = 6t\,\mathbf i + 2\,\mathbf j$$

The speed is the length of $\mathbf v(t)$:

$$|\mathbf v(t)| = \sqrt{(3t^2)^2 + (2t)^2} = \sqrt{9t^4 + 4t^2}$$

At $t = 1$:

$$\mathbf v(1) = 3\,\mathbf i + 2\,\mathbf j, \qquad \mathbf a(1) = 6\,\mathbf i + 2\,\mathbf j, \qquad |\mathbf v(1)| = \sqrt{13}$$

The particle is then at $\mathbf r(1) = \langle 1, 1\rangle$, and that is where both vectors are drawn (Figure 2). Notice that $\mathbf v(1)$ is tangent to the curve but $\mathbf a(1)$ is not: acceleration generally points partly along the path (changing the speed) and partly toward the inside of the bend (changing the direction). Unit 2 makes this split precise.

> **Figure 2 — The path $\mathbf r(t) = \langle t^3, t^2\rangle$ (the curve $y = x^{2/3}$) with $\mathbf v(1)$ and $\mathbf a(1)$.** Both arrows start at $(1, 1)$; $\mathbf v(1) = \langle 3, 2\rangle$ is tangent to the curve, $\mathbf a(1) = \langle 6, 2\rangle$ points below it, toward the concave side.

```plot
{ "title": "Figure 2 — r(t) = t³ i + t² j with v(1) and a(1)", "width": 500, "height": 300,
  "xRange": [-2, 7.5], "yRange": [-0.5, 3.5], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "t^3", "y": "t^2"}, "t": [-1.25, 1.55], "color": "#24603a", "arrow": true}],
  "arrows": [
    {"from": [1, 1], "to": [4, 3], "color": "#1f6fb2", "label": "v(1)"},
    {"from": [1, 1], "to": [7, 3], "color": "#c2185b", "label": "a(1)"}
  ],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}] }
```

*Margin note (TEC Visual 13.4):* Stewart's online visual animates velocity and acceleration vectors along several curves; watching $\mathbf a$ swing toward the inside of each bend is worth a minute.

### Example 2 — A space curve

Find the velocity, acceleration and speed of a particle with position $\mathbf r(t) = \langle t^2, e^t, te^t\rangle$.

*Solution.* The third component needs the Product Rule: $(te^t)' = e^t + te^t = (1 + t)e^t$, and differentiating again, $((1+t)e^t)' = e^t + (1+t)e^t = (2 + t)e^t$. So

$$\mathbf v(t) = \mathbf r'(t) = \langle 2t,\ e^t,\ (1 + t)e^t\rangle$$

$$\mathbf a(t) = \mathbf v'(t) = \langle 2,\ e^t,\ (2 + t)e^t\rangle$$

$$|\mathbf v(t)| = \sqrt{4t^2 + e^{2t} + (1 + t)^2 e^{2t}}$$

> **Figure 3 — Path of Example 2 with $\mathbf v(1)$ and $\mathbf a(1)$.** The curve $\langle t^2, e^t, te^t\rangle$ climbs steeply as $t$ grows. At $t = 1$ the particle is at $(1, e, e)$; $\mathbf v(1) = \langle 2, e, 2e\rangle$ and $\mathbf a(1) = \langle 2, e, 3e\rangle$ (drawn at half length here so they fit the box), with $\mathbf a(1)$ tilted more steeply upward than $\mathbf v(1)$.

```plot
{ "type": "3d", "title": "Figure 3 — r(t) = ⟨t², eᵗ, teᵗ⟩ with v(1), a(1) (half length)", "width": 480, "height": 380,
  "box": {"x": [0, 3], "y": [0, 5], "z": [0, 8]},
  "curves3d": [{"x": "t^2", "y": "exp(t)", "z": "t*exp(t)", "t": [0, 1.5], "color": "#24603a"}],
  "vectors3d": [
    {"from": [1, 2.718, 2.718], "to": [2, 4.077, 5.437], "label": "v(1)", "color": "#1f6fb2"},
    {"from": [1, 2.718, 2.718], "to": [2, 4.077, 6.796], "label": "a(1)", "color": "#c2185b"}
  ],
  "points3d": [{"at": [1, 2.718, 2.718]}] }
```

## Recovering motion from acceleration

Section 13.2's vector integrals run the process backward: integrate acceleration to get velocity, integrate velocity to get position, and fix each constant vector from an initial condition.

### Example 3 — From acceleration to position

A particle starts at $\mathbf r(0) = \langle 1, 0, 0\rangle$ with initial velocity $\mathbf v(0) = \mathbf i - \mathbf j + \mathbf k$, and its acceleration is $\mathbf a(t) = 4t\,\mathbf i + 6t\,\mathbf j + \mathbf k$. Find its velocity and position at time $t$.

*Solution.* Because $\mathbf a(t) = \mathbf v'(t)$,

$$\mathbf v(t) = \int \mathbf a(t)\,dt = \int (4t\,\mathbf i + 6t\,\mathbf j + \mathbf k)\,dt = 2t^2\,\mathbf i + 3t^2\,\mathbf j + t\,\mathbf k + \mathbf C$$

where $\mathbf C$ is a constant **vector** (one constant per component). Setting $t = 0$ gives $\mathbf v(0) = \mathbf C$, so $\mathbf C = \mathbf i - \mathbf j + \mathbf k$ and

$$\mathbf v(t) = 2t^2\,\mathbf i + 3t^2\,\mathbf j + t\,\mathbf k + \mathbf i - \mathbf j + \mathbf k = (2t^2 + 1)\,\mathbf i + (3t^2 - 1)\,\mathbf j + (t + 1)\,\mathbf k$$

Now $\mathbf v(t) = \mathbf r'(t)$, so integrate again:

$$\mathbf r(t) = \int \big[(2t^2 + 1)\,\mathbf i + (3t^2 - 1)\,\mathbf j + (t + 1)\,\mathbf k\big]\,dt = \left(\tfrac23 t^3 + t\right)\mathbf i + (t^3 - t)\,\mathbf j + \left(\tfrac12 t^2 + t\right)\mathbf k + \mathbf D$$

At $t = 0$ this says $\mathbf D = \mathbf r(0) = \mathbf i$, so

$$\mathbf r(t) = \left(\tfrac23 t^3 + t + 1\right)\mathbf i + (t^3 - t)\,\mathbf j + \left(\tfrac12 t^2 + t\right)\mathbf k$$

Trap: add the initial *vector* to the right component. $\mathbf r(0) = \langle 1, 0, 0\rangle$ only shifts the $\mathbf i$-component.

> **Figure 4 — The path from Example 3 for $0 \le t \le 3$.** Starting at $(1, 0, 0)$ the curve first dips slightly to negative $y$ (since $t^3 - t < 0$ for $0 < t < 1$), then sweeps out to about $x = 22$, $y = 24$, $z = 7.5$ at $t = 3$.

```plot
{ "type": "3d", "title": "Figure 4 — r(t) = (⅔t³ + t + 1) i + (t³ − t) j + (½t² + t) k, 0 ≤ t ≤ 3", "width": 480, "height": 380,
  "box": {"x": [0, 22], "y": [-1, 24], "z": [0, 8]},
  "curves3d": [{"x": "2*t^3/3 + t + 1", "y": "t^3 - t", "z": "t^2/2 + t", "t": [0, 3], "color": "#c2185b"}],
  "points3d": [{"at": [1, 0, 0], "label": "(1, 0, 0)"}] }
```

The general pattern, with $t_0$ the starting time and $u$ a dummy variable of integration:

$$\mathbf v(t) = \mathbf v(t_0) + \int_{t_0}^{t} \mathbf a(u)\,du \qquad \mathbf r(t) = \mathbf r(t_0) + \int_{t_0}^{t} \mathbf v(u)\,du$$

These are just the Fundamental Theorem of Calculus, applied to each component.

## Newton's Second Law

If the force on a particle is known, Newton's Second Law hands you the acceleration. In vector form: if a force $\mathbf F(t)$ acts at time $t$ on an object of mass $m$, producing acceleration $\mathbf a(t)$, then

> **Newton's Second Law of Motion.**
> $$\mathbf F(t) = m\,\mathbf a(t)$$
> $\mathbf F(t)$ is the net force vector, $m$ the (constant) mass, $\mathbf a(t)$ the acceleration vector.

Force and acceleration always point the same way; mass only rescales.

### Example 4 — Uniform circular motion and centripetal force

An object of mass $m$ moves around a circle at constant angular speed $\omega$, with position $\mathbf r(t) = a\cos\omega t\,\mathbf i + a\sin\omega t\,\mathbf j$ ($a$ is the radius). Find the force on it and show that the force points at the origin.

*Margin note:* the **angular speed** is $\omega = d\theta/dt$, where $\theta$ is the angle from the positive $x$-axis to the position vector of the moving point $P$ (Figure 5). Here $\theta = \omega t$.

*Solution.* Differentiate twice (Chain Rule brings out a factor $\omega$ each time):

$$\mathbf v(t) = \mathbf r'(t) = -a\omega\sin\omega t\,\mathbf i + a\omega\cos\omega t\,\mathbf j$$

$$\mathbf a(t) = \mathbf v'(t) = -a\omega^2\cos\omega t\,\mathbf i - a\omega^2\sin\omega t\,\mathbf j$$

By Newton's Second Law

$$\mathbf F(t) = m\,\mathbf a(t) = -m\omega^2 (a\cos\omega t\,\mathbf i + a\sin\omega t\,\mathbf j)$$

and the bracket is exactly $\mathbf r(t)$, so $\mathbf F(t) = -m\omega^2\,\mathbf r(t)$. The force is a negative multiple of the position vector: it points opposite to $\mathbf r(t)$, from the object straight toward the center. Such a force is called **centripetal** ("center-seeking"). Its magnitude is $m\omega^2 a$; with speed $v = a\omega$ that is the familiar $mv^2/a$ from physics.

> **Figure 5 — Circular motion with centripetal force.** A circle of radius $a$ centered at the origin; the point $P$ on it at angle $\theta$; at several points around the circle, arrows point inward toward $O$ (the force direction).

```plot
{ "title": "Figure 5 — position P at angle θ; forces point to the center", "width": 360, "height": 340,
  "xRange": [-1.6, 1.6], "yRange": [-1.5, 1.5], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"}],
  "arrows": [
    {"from": [0, 0], "to": [0.5, 0.866], "color": "#555", "label": "r"},
    {"from": [0.5, 0.866], "to": [0.25, 0.433], "color": "#c2185b"},
    {"from": [-0.866, 0.5], "to": [-0.433, 0.25], "color": "#c2185b"},
    {"from": [-0.866, -0.5], "to": [-0.433, -0.25], "color": "#c2185b"},
    {"from": [0, -1], "to": [0, -0.5], "color": "#c2185b"},
    {"from": [0.866, -0.5], "to": [0.433, -0.25], "color": "#c2185b"},
    {"from": [1, 0], "to": [0.5, 0], "color": "#c2185b"}
  ],
  "points": [{"x": 0.5, "y": 0.866, "label": "P"}],
  "annotations": [{"x": 0.28, "y": 0.18, "text": "θ"}] }
```

### Example 5 — The ideal projectile

A projectile is launched with angle of elevation $\alpha$ and initial velocity $\mathbf v_0$ (Figure 6). Ignore air resistance, so gravity is the only force. Find the position function $\mathbf r(t)$, and find the angle $\alpha$ that gives the largest range (horizontal distance traveled).

> **Figure 6 — Projectile path.** The launch point at the origin; the initial velocity $\mathbf v_0$ drawn as an arrow at angle $\alpha$ above the $x$-axis; the parabolic path returning to the $x$-axis at horizontal distance $d$.

```plot
{ "title": "Figure 6 — launch at angle α with velocity v₀; range d", "width": 480, "height": 260,
  "xRange": [-0.08, 0.95], "yRange": [-0.08, 0.45], "xStep": 0.2, "yStep": 0.1,
  "curves": [{"fn": "1.7321*x - 2*x*x", "domain": [0, 0.866], "color": "#c2185b"}],
  "arrows": [{"from": [0, 0], "to": [0.12, 0.2078], "color": "#1f6fb2", "label": "v₀"}],
  "points": [{"x": 0.866, "y": 0, "label": "d"}],
  "annotations": [{"x": 0.06, "y": 0.04, "text": "α"}] }
```

*Solution.* Put the launch point at the origin. Gravity pulls straight down, so

$$\mathbf F = m\mathbf a = -mg\,\mathbf j$$

where $m$ is the mass and $g = |\mathbf a| \approx 9.8\ \text{m/s}^2$ is the gravitational acceleration. Hence $\mathbf a = -g\,\mathbf j$. Since $\mathbf v'(t) = \mathbf a$,

$$\mathbf v(t) = -gt\,\mathbf j + \mathbf C$$

and $t = 0$ gives $\mathbf C = \mathbf v(0) = \mathbf v_0$. So $\mathbf r'(t) = \mathbf v(t) = -gt\,\mathbf j + \mathbf v_0$, and integrating again,

$$\mathbf r(t) = -\tfrac12 g t^2\,\mathbf j + t\,\mathbf v_0 + \mathbf D$$

with $\mathbf D = \mathbf r(0) = \mathbf 0$. Therefore

> **(3)**
> $$\mathbf r(t) = -\tfrac12 g t^2\,\mathbf j + t\,\mathbf v_0$$

Read (3) physically: without gravity the projectile would coast along the straight line $t\mathbf v_0$; gravity subtracts a downward drop $\tfrac12 gt^2$.

Write $v_0 = |\mathbf v_0|$ for the initial speed. Resolving $\mathbf v_0$ into components,

$$\mathbf v_0 = v_0\cos\alpha\,\mathbf i + v_0\sin\alpha\,\mathbf j$$

and (3) becomes

$$\mathbf r(t) = (v_0\cos\alpha)t\,\mathbf i + \left[(v_0\sin\alpha)t - \tfrac12 g t^2\right]\mathbf j$$

So the trajectory has parametric equations

> **(4) — Projectile equations.**
> $$x = (v_0\cos\alpha)\,t \qquad y = (v_0\sin\alpha)\,t - \tfrac12 g t^2$$
> $x, y$: horizontal and vertical position at time $t$; $v_0$: launch speed; $\alpha$: launch angle above horizontal; $g$: gravitational acceleration.

*Margin note:* eliminate $t$ (solve the first equation for $t = x/(v_0\cos\alpha)$ and substitute) and $y$ comes out as a quadratic in $x$: the path is a piece of a parabola.

The range $d$ is the value of $x$ when the projectile returns to $y = 0$. Setting $y = t\left(v_0\sin\alpha - \tfrac12 gt\right) = 0$ gives $t = 0$ (launch) or $t = 2v_0\sin\alpha/g$ (landing). At landing,

$$d = x = (v_0\cos\alpha)\frac{2v_0\sin\alpha}{g} = \frac{v_0^2(2\sin\alpha\cos\alpha)}{g} = \frac{v_0^2\sin 2\alpha}{g}$$

using the double-angle identity $2\sin\alpha\cos\alpha = \sin 2\alpha$. Since $\sin 2\alpha \le 1$, the range is largest when $\sin 2\alpha = 1$, i.e. $\alpha = \pi/4$ ($45^\circ$). Note also that $\alpha$ and $90^\circ - \alpha$ give the same $\sin 2\alpha$, hence the same range: a useful fact for Exercise 27.

### Example 6 — Launch from a height

A projectile is fired with muzzle speed $150$ m/s at elevation $45^\circ$ from $10$ m above the ground. Where does it land, and how fast is it going?

*Solution.* Put the origin at ground level, so the launch point is $(0, 10)$: add $10$ to the $y$-equation in (4). With $v_0 = 150$, $\alpha = \pi/4$ and $g = 9.8$,

$$x = 150\cos(\pi/4)\,t = 75\sqrt2\,t$$

$$y = 10 + 150\sin(\pi/4)\,t - \tfrac12(9.8)t^2 = 10 + 75\sqrt2\,t - 4.9t^2$$

Impact happens when $y = 0$: $4.9t^2 - 75\sqrt2\,t - 10 = 0$. By the quadratic formula, keeping the positive root (note $(75\sqrt2)^2 = 11{,}250$ and $4 \cdot 4.9 \cdot 10 = 196$),

$$t = \frac{75\sqrt2 + \sqrt{11{,}250 + 196}}{9.8} \approx 21.74$$

Then $x \approx 75\sqrt2\,(21.74) \approx 2306$: the projectile lands about $2306$ m away.

The velocity is

$$\mathbf v(t) = \mathbf r'(t) = 75\sqrt2\,\mathbf i + \left(75\sqrt2 - 9.8t\right)\mathbf j$$

so the impact speed is

$$|\mathbf v(21.74)| = \sqrt{(75\sqrt2)^2 + (75\sqrt2 - 9.8 \cdot 21.74)^2} \approx 151\ \text{m/s}$$

Sanity check: it lands slightly faster than it left ($150$ m/s), because it fell $10$ m further than it rose. Energy conservation gives the same: $\sqrt{150^2 + 2(9.8)(10)} \approx 150.65$.

---

*End of Unit 1 of Section 13.4. Unit 2 covers the tangential and normal components of acceleration (Example 7) and the proof of Kepler's First Law.*
