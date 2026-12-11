# Section 16.2 — Line Integrals (II): Space Curves, Vector Fields and Work

*Covers pp. 1039–1043 of the book (PDF pp. 1067–1071). This unit carries line integrals into three dimensions, then defines the line integral of a vector field, the integral that measures work. Examples 5–8.*

---

## Line integrals in space

Nothing in the plane construction used the fact that there were only two coordinates. Let $C$ be a smooth space curve
$$x = x(t) \qquad y = y(t) \qquad z = z(t) \qquad a \le t \le b$$
or $\mathbf r(t) = x(t)\,\mathbf i + y(t)\,\mathbf j + z(t)\,\mathbf k$, and let $f$ be a function of three variables, continuous on a region containing $C$. The **line integral of $f$ along $C$ (with respect to arc length)** is defined by the same limit of sums:

$$\int_C f(x, y, z)\,ds = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i^*, y_i^*, z_i^*)\,\Delta s_i$$

where $(x_i^*, y_i^*, z_i^*)$ is a sample point on the $i$th subarc and $\Delta s_i$ is that subarc's length. It is evaluated with the obvious three-dimensional version of Formula 3:

> **Formula 9.**
> $$\int_C f(x, y, z)\,ds = \int_a^b f\big(x(t), y(t), z(t)\big)\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2 + \left(\frac{dz}{dt}\right)^2}\,dt$$

Here $x(t), y(t), z(t)$ are the parametric equations, $[a, b]$ is the parameter interval, and the square root is the speed.

**Compact form.** Both Formula 3 and Formula 9 say the same thing in vector notation:
$$\int_a^b f(\mathbf r(t))\,|\mathbf r'(t)|\,dt$$
where $\mathbf r(t)$ is the position vector and $|\mathbf r'(t)|$ its speed. With $f \equiv 1$ this is
$$\int_C ds = \int_a^b |\mathbf r'(t)|\,dt = L$$
the length $L$ of $C$ (Formula 13.3.3). So "integrate 1 with respect to arc length" is just "measure the curve", the same way $\iint_D 1\,dA$ measured area in Chapter 15.

Line integrals with respect to $x$, $y$, and $z$ are defined in the same way. For instance,
$$\int_C f(x, y, z)\,dz = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i^*, y_i^*, z_i^*)\,\Delta z_i = \int_a^b f\big(x(t), y(t), z(t)\big)\,z'(t)\,dt$$
where $\Delta z_i$ is the (signed) change in height over the $i$th subarc. Consequently an integral of the form

> **Expression 10.**
> $$\int_C P(x, y, z)\,dx + Q(x, y, z)\,dy + R(x, y, z)\,dz$$

with $P$, $Q$, $R$ the functions multiplying $dx$, $dy$, $dz$, is evaluated by writing everything, $x, y, z, dx, dy, dz$, in terms of $t$.

### Example 5 — Along a circular helix

Evaluate $\int_C y \sin z\,ds$, where $C$ is the circular helix $x = \cos t$, $y = \sin t$, $z = t$, $0 \le t \le 2\pi$. (See Figure 9.)

*Solution.* The derivatives are $x' = -\sin t$, $y' = \cos t$, $z' = 1$, so the speed is
$$\sqrt{\sin^2 t + \cos^2 t + 1} = \sqrt2$$
a constant: the helix is climbing at a steady rate while circling at a steady rate. On the curve, $y \sin z = \sin t \cdot \sin t = \sin^2 t$. Formula 9 gives
$$\int_C y \sin z\,ds = \int_0^{2\pi} (\sin t)\sin t\,\sqrt2\,dt = \sqrt2\int_0^{2\pi} \tfrac12(1 - \cos 2t)\,dt$$
$$= \frac{\sqrt2}{2}\Big[\,t - \tfrac12 \sin 2t\,\Big]_0^{2\pi} = \frac{\sqrt2}{2}(2\pi) = \sqrt2\,\pi$$

Check of reasonableness: the helix has length $2\pi\sqrt2$, and $\sin^2 t$ averages $\tfrac12$ over a full period, so the answer should be about $\tfrac12 \cdot 2\pi\sqrt2 = \sqrt2\,\pi$. Exactly right.

> **Figure 9 — The helix of Example 5.** One turn of the circular helix $x = \cos t$, $y = \sin t$, $z = t$, rising from $(1, 0, 0)$ to $(1, 0, 2\pi)$ around the $z$-axis.

```plot
{ "type": "3d", "title": "Figure 9 — Helix x = cos t, y = sin t, z = t, 0 ≤ t ≤ 2π", "width": 420, "height": 420,
  "box": {"x": [-1, 1], "y": [-1, 1], "z": [0, 6.3]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "t", "t": [0, 6.2832], "color": "#b04a2f"}],
  "points3d": [{"at": [1, 0, 0], "label": "t = 0"}, {"at": [1, 0, 6.2832], "label": "t = 2π"}] }
```

### Example 6 — Two straight segments in space

Evaluate $\int_C y\,dx + z\,dy + x\,dz$, where $C$ consists of the line segment $C_1$ from $(2, 0, 0)$ to $(3, 4, 5)$, followed by the vertical line segment $C_2$ from $(3, 4, 5)$ to $(3, 4, 0)$.

*Solution.* (Figure 10.) For $C_1$, Equation 8 gives
$$\mathbf r(t) = (1 - t)\langle 2, 0, 0\rangle + t\langle 3, 4, 5\rangle = \langle 2 + t,\ 4t,\ 5t\rangle$$
so $x = 2 + t$, $y = 4t$, $z = 5t$, $0 \le t \le 1$, and $dx = dt$, $dy = 4\,dt$, $dz = 5\,dt$. Substituting,
$$\int_{C_1} y\,dx + z\,dy + x\,dz = \int_0^1 (4t)\,dt + (5t)\,4\,dt + (2 + t)\,5\,dt = \int_0^1 (10 + 29t)\,dt = \Big[\,10t + 29\frac{t^2}{2}\,\Big]_0^1 = 24.5$$

For $C_2$,
$$\mathbf r(t) = (1 - t)\langle 3, 4, 5\rangle + t\langle 3, 4, 0\rangle = \langle 3,\ 4,\ 5 - 5t\rangle$$
so $x = 3$, $y = 4$, $z = 5 - 5t$, $0 \le t \le 1$. Here $dx = 0 = dy$ (the segment is vertical) and $dz = -5\,dt$, so only the $x\,dz$ term survives:
$$\int_{C_2} y\,dx + z\,dy + x\,dz = \int_0^1 3(-5)\,dt = -15$$

Adding,
$$\int_C y\,dx + z\,dy + x\,dz = 24.5 - 15 = 9.5$$

A shortcut worth noticing: on a segment where a coordinate is constant, its differential vanishes and whole terms drop out before you integrate.

> **Figure 10 — The path of Example 6.** The segment $C_1$ from $(2, 0, 0)$ up to $(3, 4, 5)$, then the vertical segment $C_2$ straight down to $(3, 4, 0)$ in the $xy$-plane.

```plot
{ "type": "3d", "title": "Figure 10 — C₁ then C₂", "width": 460, "height": 400,
  "box": {"x": [0, 3.5], "y": [0, 4.5], "z": [0, 5.5]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "2 + t", "y": "4*t", "z": "5*t", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "3", "y": "4", "z": "5 - 5*t", "t": [0, 1], "color": "#b04a2f"}
  ],
  "points3d": [{"at": [2, 0, 0], "label": "(2, 0, 0)"}, {"at": [3, 4, 5], "label": "(3, 4, 5)"}, {"at": [3, 4, 0], "label": "(3, 4, 0)"},
               {"at": [2.5, 2, 2.5], "label": "C₁"}, {"at": [3, 4, 2.5], "label": "C₂"}] }
```

## Line integrals of vector fields

**Where we are coming from.** Section 6.4: a variable force $f(x)$ pushing a particle along the $x$-axis from $a$ to $b$ does work $W = \int_a^b f(x)\,dx$. Section 12.3: a *constant* force $\mathbf F$ moving an object from $P$ to $Q$ does work $W = \mathbf F \cdot \mathbf D$, where $\mathbf D = \overrightarrow{PQ}$ is the displacement. The dot product keeps only the part of the force along the motion.

Now combine both complications: a force that varies from point to point, and a path that bends. Let $\mathbf F = P\,\mathbf i + Q\,\mathbf j + R\,\mathbf k$ be a continuous force field on $\mathbb R^3$, such as the gravitational field (Example 4 of Section 16.1) or the electric field (Example 5 of Section 16.1). A field in the plane is the special case $R = 0$ with $P$, $Q$ depending only on $x$, $y$. We want the work done by $\mathbf F$ in moving a particle along a smooth curve $C$.

Divide $C$ into subarcs $P_{i-1}P_i$ of lengths $\Delta s_i$ (by splitting the parameter interval into equal pieces), and choose $P_i^*(x_i^*, y_i^*, z_i^*)$ on the $i$th subarc, at parameter value $t_i^*$. If $\Delta s_i$ is small, the particle moving from $P_{i-1}$ to $P_i$ travels approximately in the direction of $\mathbf T(t_i^*)$, the unit tangent vector at $P_i^*$, and the force is approximately the constant $\mathbf F(x_i^*, y_i^*, z_i^*)$. Treating the piece as a straight displacement $\Delta s_i\,\mathbf T(t_i^*)$, the work on it is about
$$\mathbf F(x_i^*, y_i^*, z_i^*) \cdot \big[\Delta s_i\,\mathbf T(t_i^*)\big] = \big[\mathbf F(x_i^*, y_i^*, z_i^*) \cdot \mathbf T(t_i^*)\big]\,\Delta s_i$$

> **Figure 11 — Work on one subarc.** A space curve divided by points $P_0, \dots, P_{i-1}, P_i, \dots, P_n$; at the sample point $P_i^*(x_i^*, y_i^*, z_i^*)$ two vectors are drawn: the force $\mathbf F(x_i^*, y_i^*, z_i^*)$ and the unit tangent $\mathbf T(t_i^*)$.

```plot
{ "type": "3d", "title": "Figure 11 — F and T at the sample point P_i*", "width": 480, "height": 400,
  "box": {"x": [0, 4.5], "y": [0, 5.5], "z": [0, 3]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [{"x": "1 + t", "y": "t*t/2 + 0.5", "z": "1 + sin(t)", "t": [0, 3], "color": "#1f6fb2"}],
  "points3d": [{"at": [1, 0.5, 1], "label": "P₀"}, {"at": [2.2, 1.22, 1.932], "label": "P_{i−1}"}, {"at": [2.5, 1.625, 1.997], "label": "P_i*"},
               {"at": [2.8, 2.12, 1.974], "label": "P_i"}, {"at": [4, 5, 1.141], "label": "P_n"}],
  "vectors3d": [{"from": [2.5, 1.625, 1.997], "to": [3.05, 2.455, 2.037], "label": "T(t_i*)"},
                {"from": [2.5, 1.625, 1.997], "to": [3.3, 1.825, 2.897], "label": "F(x_i*, y_i*, z_i*)"}] }
```

Adding over all pieces, the total work is approximately

> **Sum 11.**
> $$\sum_{i=1}^{n} \big[\mathbf F(x_i^*, y_i^*, z_i^*) \cdot \mathbf T(x_i^*, y_i^*, z_i^*)\big]\,\Delta s_i$$

where $\mathbf T(x, y, z)$ is the unit tangent vector to $C$ at the point $(x, y, z)$. These approximations should improve as $n$ grows, so we *define* the work as their limit:

> **Equation 12 (work).**
> $$W = \int_C \mathbf F(x, y, z) \cdot \mathbf T(x, y, z)\,ds = \int_C \mathbf F \cdot \mathbf T\,ds$$

In words: **work is the line integral, with respect to arc length, of the tangential component of the force.** $\mathbf F \cdot \mathbf T$ is the scalar component of $\mathbf F$ along the direction of motion; force perpendicular to the path does nothing.

Now use a parametrization $\mathbf r(t)$, $a \le t \le b$. Since $\mathbf T(t) = \mathbf r'(t)/|\mathbf r'(t)|$ and (Formula 9, compact form) $ds = |\mathbf r'(t)|\,dt$, Equation 12 becomes
$$W = \int_a^b \left[\mathbf F(\mathbf r(t)) \cdot \frac{\mathbf r'(t)}{|\mathbf r'(t)|}\right]|\mathbf r'(t)|\,dt = \int_a^b \mathbf F(\mathbf r(t)) \cdot \mathbf r'(t)\,dt$$
The two speeds cancel; that is the whole charm of this formula: no square roots. The integral is usually written $\int_C \mathbf F \cdot d\mathbf r$, and it appears all over physics (circulation of fluids, voltage as the line integral of an electric field, Ampère's law in Exercise 48), so it gets a definition for every continuous vector field, force or not:

> **Definition 13.** Let $\mathbf F$ be a continuous vector field defined on a smooth curve $C$ given by a vector function $\mathbf r(t)$, $a \le t \le b$. Then the **line integral of $\mathbf F$ along $C$** is
> $$\int_C \mathbf F \cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t)) \cdot \mathbf r'(t)\,dt = \int_C \mathbf F \cdot \mathbf T\,ds$$

Here $\mathbf F$ is the vector field, $\mathbf r(t)$ the parametrization of $C$, $\mathbf r'(t)$ its velocity, and $\mathbf T$ the unit tangent.

Two practical remarks. $\mathbf F(\mathbf r(t))$ is shorthand for $\mathbf F(x(t), y(t), z(t))$: you simply substitute the parametric equations into the formula for $\mathbf F$. And formally $d\mathbf r = \mathbf r'(t)\,dt$, which is how the notation should be read.

### Example 7 — Work along a quarter-circle

Find the work done by the force field $\mathbf F(x, y) = x^2\,\mathbf i - xy\,\mathbf j$ in moving a particle along the quarter-circle $\mathbf r(t) = \cos t\,\mathbf i + \sin t\,\mathbf j$, $0 \le t \le \pi/2$.

*Solution.* With $x = \cos t$ and $y = \sin t$,
$$\mathbf F(\mathbf r(t)) = \cos^2 t\,\mathbf i - \cos t \sin t\,\mathbf j \qquad \text{and} \qquad \mathbf r'(t) = -\sin t\,\mathbf i + \cos t\,\mathbf j$$
Their dot product is $-\cos^2 t \sin t - \cos^2 t \sin t = -2\cos^2 t \sin t$. So the work is
$$\int_C \mathbf F \cdot d\mathbf r = \int_0^{\pi/2} \mathbf F(\mathbf r(t)) \cdot \mathbf r'(t)\,dt = \int_0^{\pi/2} (-2\cos^2 t \sin t)\,dt = 2\,\frac{\cos^3 t}{3}\bigg]_0^{\pi/2} = 0 - \frac23 = -\frac23$$
(substitute $u = \cos t$: $-2u^2\sin t\,dt = 2u^2\,du$, antiderivative $\tfrac23 u^3$).

Margin note: Figure 12 shows why the sign is negative. Along the arc the particle moves up and to the left, while the field points mostly to the right and, for $x, y > 0$, downward: the field resists the motion, so it does negative work.

> **Figure 12 — The field of Example 7 and the quarter-circle.** Arrows of $\mathbf F(x, y) = x^2\,\mathbf i - xy\,\mathbf j$ on the unit square (zero along the $y$-axis, growing and tilting downward as $x$ increases), with the quarter-circle from $(1, 0)$ to $(0, 1)$ traced counterclockwise.

```plot
{ "title": "Figure 12 — F = x² i − xy j and the quarter-circle", "width": 420, "height": 400,
  "xRange": [0, 1.2], "yRange": [0, 1.2], "xStep": 0.5, "yStep": 0.5,
  "field": {"dx": "x*x", "dy": "-x*y", "grid": [10, 10], "mode": "vector", "color": "#d1477a"},
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 1.5708], "color": "#1f6fb2", "width": 2, "arrow": true}] }
```

> **Note.** Although $\int_C \mathbf F \cdot d\mathbf r = \int_C \mathbf F \cdot \mathbf T\,ds$ and arc-length integrals do not change when the orientation is reversed, it is still true that
> $$\int_{-C} \mathbf F \cdot d\mathbf r = -\int_C \mathbf F \cdot d\mathbf r$$
> because reversing $C$ replaces the unit tangent $\mathbf T$ by $-\mathbf T$.

So the integrand $\mathbf F \cdot \mathbf T$ itself changes sign; the $ds$ does not. Physically: walking a path backwards, the field does the opposite work.

### Example 8 — Along the twisted cubic

Evaluate $\int_C \mathbf F \cdot d\mathbf r$, where $\mathbf F(x, y, z) = xy\,\mathbf i + yz\,\mathbf j + zx\,\mathbf k$ and $C$ is the twisted cubic
$$x = t \qquad y = t^2 \qquad z = t^3 \qquad 0 \le t \le 1$$

*Solution.* We have
$$\mathbf r(t) = t\,\mathbf i + t^2\,\mathbf j + t^3\,\mathbf k \qquad \mathbf r'(t) = \mathbf i + 2t\,\mathbf j + 3t^2\,\mathbf k$$
and substituting into $\mathbf F$: $xy = t^3$, $yz = t^5$, $zx = t^4$, so
$$\mathbf F(\mathbf r(t)) = t^3\,\mathbf i + t^5\,\mathbf j + t^4\,\mathbf k$$
Then $\mathbf F(\mathbf r(t)) \cdot \mathbf r'(t) = t^3 + 2t^6 + 3t^6 = t^3 + 5t^6$, and
$$\int_C \mathbf F \cdot d\mathbf r = \int_0^1 (t^3 + 5t^6)\,dt = \left[\frac{t^4}{4} + \frac{5t^7}{7}\right]_0^1 = \frac14 + \frac57 = \frac{27}{28}$$

> **Figure 13 — The twisted cubic with field vectors.** The curve $C$ from the origin to $(1, 1, 1)$, with the field vectors $\mathbf F(\mathbf r(\tfrac12)) = \langle \tfrac18, \tfrac1{32}, \tfrac1{16}\rangle$, $\mathbf F(\mathbf r(\tfrac34)) \approx \langle 0.42, 0.24, 0.32\rangle$ and $\mathbf F(\mathbf r(1)) = \langle 1, 1, 1\rangle$ drawn at the corresponding points. All three point roughly along the curve's direction of travel, which is why the integral is positive.

```plot
{ "type": "3d", "title": "Figure 13 — Twisted cubic and F(r(t)) at t = 1/2, 3/4, 1", "width": 460, "height": 420,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 2]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [{"x": "t", "y": "t*t", "z": "t*t*t", "t": [0, 1], "color": "#1f6fb2"}],
  "points3d": [{"at": [1, 1, 1], "label": "(1, 1, 1)"}],
  "vectors3d": [
    {"from": [0.5, 0.25, 0.125], "to": [0.625, 0.28125, 0.1875], "label": "F(r(1/2))"},
    {"from": [0.75, 0.5625, 0.421875], "to": [1.171875, 0.799805, 0.738281], "label": "F(r(3/4))"},
    {"from": [1, 1, 1], "to": [2, 2, 2], "label": "F(r(1))"}] }
```

## Vector-field integrals are the P dx + Q dy + R dz integrals

Finally, connect the two kinds of line integral. Write $\mathbf F = P\,\mathbf i + Q\,\mathbf j + R\,\mathbf k$ and apply Definition 13:
$$\int_C \mathbf F \cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t)) \cdot \mathbf r'(t)\,dt = \int_a^b (P\,\mathbf i + Q\,\mathbf j + R\,\mathbf k) \cdot \big(x'(t)\,\mathbf i + y'(t)\,\mathbf j + z'(t)\,\mathbf k\big)\,dt$$
$$= \int_a^b \Big[P\big(x(t), y(t), z(t)\big)\,x'(t) + Q\big(x(t), y(t), z(t)\big)\,y'(t) + R\big(x(t), y(t), z(t)\big)\,z'(t)\Big]\,dt$$
and that last integral is precisely Expression 10, evaluated by Formulas 7. Hence:

> **Vector form = differential form.**
> $$\int_C \mathbf F \cdot d\mathbf r = \int_C P\,dx + Q\,dy + R\,dz \qquad \text{where } \mathbf F = P\,\mathbf i + Q\,\mathbf j + R\,\mathbf k$$

Here $P$, $Q$, $R$ are the component functions of $\mathbf F$. For example, the integral $\int_C y\,dx + z\,dy + x\,dz$ of Example 6 is $\int_C \mathbf F \cdot d\mathbf r$ for the field
$$\mathbf F(x, y, z) = y\,\mathbf i + z\,\mathbf j + x\,\mathbf k$$
so Example 6 computed the work this field does along that broken path. Read the dictionary in both directions: whenever you see $P\,dx + Q\,dy + R\,dz$, think "a vector field being integrated along a curve", and vice versa. Green's Theorem (16.4) and Stokes' Theorem (16.8) are stated in exactly this language.

**Summary of the three integrals of this section.**

| Integral | Integrand in $t$ | Changes sign under $C \to -C$? |
|---|---|---|
| $\int_C f\,ds$ | $f(\mathbf r(t))\,\lvert\mathbf r'(t)\rvert$ | No |
| $\int_C f\,dx$, $\int_C f\,dy$, $\int_C f\,dz$ | $f(\mathbf r(t))\,x'(t)$, etc. | Yes |
| $\int_C \mathbf F \cdot d\mathbf r$ | $\mathbf F(\mathbf r(t)) \cdot \mathbf r'(t)$ | Yes |

---

*End of Unit 2 of Section 16.2. Unit 3 gives the exercises.*
