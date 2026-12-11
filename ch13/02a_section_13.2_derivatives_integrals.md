# Section 13.2 — Derivatives and Integrals of Vector Functions

*Covers pp. 824–828 of the book (PDF pp. 852–856). Calculus for vector-valued functions: the derivative as a limit of secant vectors, tangent vectors and tangent lines, the differentiation rules, and integrals computed component by component. Examples 1–5.*

---

Section 13.1 gave you vector functions $\mathbf r(t)$ as a way to describe curves in space. Stewart's stated purpose for this section is preparation: later in the chapter (Sections 13.3 and 13.4) these functions describe the motion of a particle, a projectile or a planet, and for that you need to differentiate and integrate them. The good news, which you should take away from the whole section in one sentence, is this: **everything is done one component at a time**, and every rule you know from single-variable calculus has a vector counterpart.

## Derivatives

The derivative of a vector function is defined by exactly the same difference quotient you used in Section 2.7; the only change is that the numerator is now a vector.

> **Definition (1).** The derivative of a vector function $\mathbf r$ is
> $$\frac{d\mathbf r}{dt} = \mathbf r'(t) = \lim_{h \to 0} \frac{\mathbf r(t+h) - \mathbf r(t)}{h}$$
> provided this limit exists. Here $t$ is the parameter (often time), $h$ is a small change in the parameter, $\mathbf r(t)$ and $\mathbf r(t+h)$ are the position vectors of two points on the curve, and the limit of a vector is taken in the sense of Section 13.1 (component by component).

**The geometry.** Let $P$ and $Q$ be the points on the curve $C$ with position vectors $\mathbf r(t)$ and $\mathbf r(t+h)$. The vector $\overrightarrow{PQ} = \mathbf r(t+h) - \mathbf r(t)$ joins two points of the curve, so it plays the role of a *secant line*: call it a **secant vector**. Dividing by $h$ is just scaling; for $h > 0$ the vector $\frac{1}{h}\big(\mathbf r(t+h) - \mathbf r(t)\big)$ points the same way as $\overrightarrow{PQ}$. As $h \to 0$, $Q$ slides toward $P$ and the scaled secant vector settles onto a vector lying along the tangent line. That is why:

- $\mathbf r'(t)$ is called the **tangent vector** to the curve at $P$, provided $\mathbf r'(t)$ exists and $\mathbf r'(t) \ne \mathbf 0$;
- the **tangent line** to $C$ at $P$ is the line through $P$ parallel to $\mathbf r'(t)$;
- the **unit tangent vector** is
$$\mathbf T(t) = \frac{\mathbf r'(t)}{|\mathbf r'(t)|}$$
where $|\mathbf r'(t)|$ is the length of the tangent vector, so $\mathbf T(t)$ keeps only the direction and has length 1.

Why the division by $h$ matters: without it, $\mathbf r(t+h) - \mathbf r(t)$ shrinks to the zero vector and carries no information. Dividing by $h$ blows it back up to a finite size, exactly as $\Delta y/\Delta x$ does for slopes. If you think of $t$ as time, $\mathbf r'(t)$ is displacement per unit time — the velocity vector of Section 13.4.

Why the condition $\mathbf r'(t) \ne \mathbf 0$: a zero vector has no direction, so it cannot define a tangent line. A smooth-looking formula can still trace a curve with a sharp cusp at a parameter value where $\mathbf r' = \mathbf 0$ (for instance $\langle t^3, t^2\rangle$ at $t = 0$), so this is not a technicality.

> **Figure 1 — (a) The secant vector; (b) the tangent vector.** A space curve $C$ with origin $O$ and axes $x, y, z$. In (a) the position vectors $\mathbf r(t)$ and $\mathbf r(t+h)$ run from the origin to the points $P$ and $Q$ on $C$, and the secant vector $\mathbf r(t+h) - \mathbf r(t)$ runs from $P$ to $Q$. In (b) the scaled secant vector $\frac{\mathbf r(t+h)-\mathbf r(t)}{h}$ is drawn from $P$ (longer than $\overrightarrow{PQ}$ when $h < 1$), together with the tangent vector $\mathbf r'(t)$ at $P$, which it approaches as $h \to 0$. The plots use the curve $\mathbf r(t) = \langle 2 - t,\ 1 + t,\ \tfrac12 + \tfrac12 t^2\rangle$ with $P$ at $t = 1$ and $Q$ at $t = 1.8$ (my choice of curve; the book's is a generic sketch).

```plot
{ "type": "3d", "title": "Figure 1(a) — the secant vector PQ = r(t+h) − r(t)", "width": 460, "height": 360,
  "box": {"x": [0, 2.5], "y": [0, 3.5], "z": [0, 3]},
  "axesLabels": ["x", "y", "z"],
  "curves3d": [{"x": "2 - t", "y": "1 + t", "z": "0.5 + 0.5*t*t", "t": [0, 2.2], "color": "#b04a2f"}],
  "vectors3d": [
    {"from": [0, 0, 0], "to": [1, 2, 1], "label": "r(t)"},
    {"from": [0, 0, 0], "to": [0.2, 2.8, 2.12], "label": "r(t+h)"},
    {"from": [1, 2, 1], "to": [0.2, 2.8, 2.12], "label": "r(t+h) − r(t)"}
  ],
  "points3d": [{"at": [1, 2, 1], "label": "P"}, {"at": [0.2, 2.8, 2.12], "label": "Q"}, {"at": [2, 1, 0.5], "label": "C"}] }
```

```plot
{ "type": "3d", "title": "Figure 1(b) — the scaled secant (r(t+h) − r(t))/h and the tangent vector r′(t)", "width": 460, "height": 360,
  "box": {"x": [0, 2.5], "y": [0, 3.5], "z": [0, 3]},
  "axesLabels": ["x", "y", "z"],
  "curves3d": [{"x": "2 - t", "y": "1 + t", "z": "0.5 + 0.5*t*t", "t": [0, 2.2], "color": "#b04a2f"}],
  "vectors3d": [
    {"from": [0, 0, 0], "to": [1, 2, 1], "label": "r(t)"},
    {"from": [1, 2, 1], "to": [0, 3, 2.4], "label": "(r(t+h) − r(t))/h"},
    {"from": [1, 2, 1], "to": [0, 3, 2], "label": "r′(t)"}
  ],
  "points3d": [{"at": [1, 2, 1], "label": "P"}, {"at": [0.2, 2.8, 2.12], "label": "Q"}] }
```

In plot (b), $h = 0.8$, so the scaled secant is $\frac{1}{0.8}\langle -0.8, 0.8, 1.12\rangle = \langle -1, 1, 1.4\rangle$, while the true tangent vector is $\mathbf r'(1) = \langle -1, 1, t\rangle\big|_{t=1} = \langle -1, 1, 1\rangle$. Shrink $h$ and the $1.4$ drops toward $1$: you are watching the limit in Definition 1 happen.

### Computing derivatives: differentiate each component

> **Theorem (2).** If $\mathbf r(t) = \langle f(t), g(t), h(t)\rangle = f(t)\,\mathbf i + g(t)\,\mathbf j + h(t)\,\mathbf k$, where $f$, $g$ and $h$ are differentiable functions, then
> $$\mathbf r'(t) = \langle f'(t), g'(t), h'(t)\rangle = f'(t)\,\mathbf i + g'(t)\,\mathbf j + h'(t)\,\mathbf k$$
> Here $f, g, h$ are the real-valued component functions (the $x$-, $y$- and $z$-coordinates of the moving point) and $\mathbf i, \mathbf j, \mathbf k$ are the standard unit vectors.

*Proof.* Write $\Delta t$ for the increment. Subtract the two vectors component by component, divide each component by $\Delta t$, and then use the fact (Section 13.1) that the limit of a vector function is the vector of the limits of its components:
$$\mathbf r'(t) = \lim_{\Delta t \to 0} \frac{1}{\Delta t}\big[\mathbf r(t+\Delta t) - \mathbf r(t)\big]
= \lim_{\Delta t \to 0} \frac{1}{\Delta t}\big[\langle f(t+\Delta t), g(t+\Delta t), h(t+\Delta t)\rangle - \langle f(t), g(t), h(t)\rangle\big]$$
$$= \lim_{\Delta t \to 0} \left\langle \frac{f(t+\Delta t) - f(t)}{\Delta t},\ \frac{g(t+\Delta t) - g(t)}{\Delta t},\ \frac{h(t+\Delta t) - h(t)}{\Delta t} \right\rangle$$
$$= \left\langle \lim_{\Delta t \to 0}\frac{f(t+\Delta t) - f(t)}{\Delta t},\ \lim_{\Delta t \to 0}\frac{g(t+\Delta t) - g(t)}{\Delta t},\ \lim_{\Delta t \to 0}\frac{h(t+\Delta t) - h(t)}{\Delta t} \right\rangle = \langle f'(t), g'(t), h'(t)\rangle \qquad \blacksquare$$

The whole proof rests on one structural fact: limits, sums and scalar multiples of vectors all act coordinate-wise. Nothing in the coordinates interacts. This is the reason a vector derivative never needs new techniques — only bookkeeping.

### Example 1 — Derivative and unit tangent vector

(a) Find the derivative of $\mathbf r(t) = (1 + t^3)\,\mathbf i + t e^{-t}\,\mathbf j + \sin 2t\,\mathbf k$.
(b) Find the unit tangent vector at the point where $t = 0$.

*Solution.* (a) By Theorem 2, differentiate each component separately. The first is a power: $\frac{d}{dt}(1+t^3) = 3t^2$. The second needs the Product Rule: $\frac{d}{dt}(t e^{-t}) = e^{-t} + t(-e^{-t}) = (1-t)e^{-t}$. The third needs the Chain Rule: $\frac{d}{dt}\sin 2t = 2\cos 2t$. So
$$\mathbf r'(t) = 3t^2\,\mathbf i + (1-t)e^{-t}\,\mathbf j + 2\cos 2t\,\mathbf k$$

(b) At $t = 0$: $\mathbf r(0) = (1+0)\mathbf i + 0\,\mathbf j + 0\,\mathbf k = \mathbf i$, so the point is $(1, 0, 0)$. And $\mathbf r'(0) = 0\,\mathbf i + 1\cdot e^0\,\mathbf j + 2\cos 0\,\mathbf k = \mathbf j + 2\mathbf k$, whose length is $\sqrt{0^2 + 1^2 + 2^2} = \sqrt5$. Therefore the unit tangent vector at $(1,0,0)$ is
$$\mathbf T(0) = \frac{\mathbf r'(0)}{|\mathbf r'(0)|} = \frac{\mathbf j + 2\mathbf k}{\sqrt{1+4}} = \frac{1}{\sqrt5}\,\mathbf j + \frac{2}{\sqrt5}\,\mathbf k$$

Check yourself: $(1/\sqrt5)^2 + (2/\sqrt5)^2 = 1/5 + 4/5 = 1$, as a unit vector must. A common slip is to normalize $\mathbf r(0)$ instead of $\mathbf r'(0)$ — the unit *tangent* is built from the derivative.

### Example 2 — Sketching a position vector and a tangent vector

For the curve $\mathbf r(t) = \sqrt t\,\mathbf i + (2 - t)\,\mathbf j$, find $\mathbf r'(t)$ and sketch the position vector $\mathbf r(1)$ and the tangent vector $\mathbf r'(1)$.

*Solution.* Differentiating component by component,
$$\mathbf r'(t) = \frac{1}{2\sqrt t}\,\mathbf i - \mathbf j \qquad\text{and}\qquad \mathbf r'(1) = \frac12\,\mathbf i - \mathbf j$$
(note that $\mathbf r'(t)$ only exists for $t > 0$, even though $\mathbf r(0)$ is defined).

This is a plane curve. To see its shape, eliminate the parameter: $x = \sqrt t$ gives $t = x^2$ (with $x \ge 0$), so $y = 2 - t = 2 - x^2$, $x \ge 0$ — the right half of a downward parabola. The position vector $\mathbf r(1) = \mathbf i + \mathbf j$ is drawn from the origin to the point $(1, 1)$; the tangent vector $\mathbf r'(1)$ is drawn starting **at that point** $(1,1)$, not at the origin. That convention — position vectors from $O$, tangent vectors from the point on the curve — is what makes the tangent vector visibly touch the curve.

> **Figure 2 — Position and tangent vectors for Example 2.** The half-parabola $y = 2 - x^2$, $x \ge 0$, from $(0, 2)$ down through $(1, 1)$. The position vector $\mathbf r(1)$ runs from the origin to $(1, 1)$; the tangent vector $\mathbf r'(1) = \langle \tfrac12, -1\rangle$ starts at $(1,1)$ and ends at $(1.5, 0)$, pointing down the curve in the direction of increasing $t$.

```plot
{ "title": "Figure 2 — r(t) = √t i + (2 − t) j, with r(1) and r′(1)", "width": 420, "height": 340,
  "xRange": [-0.5, 2], "yRange": [-0.5, 2.5], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"param": {"x": "sqrt(t)", "y": "2 - t"}, "t": [0, 3.5], "color": "#b04a2f", "arrow": true}],
  "arrows": [
    {"from": [0, 0], "to": [1, 1], "color": "#1f6fb2", "label": "r(1)"},
    {"from": [1, 1], "to": [1.5, 0], "color": "#2e8b57", "label": "r′(1)"}
  ],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}] }
```

### Example 3 — Tangent line to a helix

Find parametric equations for the tangent line to the helix with parametric equations
$$x = 2\cos t \qquad y = \sin t \qquad z = t$$
at the point $(0, 1, \pi/2)$.

*Solution.* The vector equation of the helix is $\mathbf r(t) = \langle 2\cos t, \sin t, t\rangle$, so
$$\mathbf r'(t) = \langle -2\sin t, \cos t, 1\rangle$$
Which parameter gives the point $(0, 1, \pi/2)$? The $z$-coordinate is $t$ itself, so $t = \pi/2$ (and indeed $2\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$). The tangent vector there is
$$\mathbf r'(\pi/2) = \langle -2\sin(\pi/2), \cos(\pi/2), 1\rangle = \langle -2, 0, 1\rangle$$
The tangent line passes through $(0, 1, \pi/2)$ and is parallel to $\langle -2, 0, 1\rangle$, so by Equations 12.5.2 ($x = x_0 + at$, $y = y_0 + bt$, $z = z_0 + ct$, where $(x_0, y_0, z_0)$ is a point on the line and $\langle a, b, c\rangle$ a direction vector) its parametric equations are
$$x = -2t \qquad y = 1 \qquad z = \frac{\pi}{2} + t$$

Two remarks. The parameter $t$ in the line's equations is a *new* parameter, unrelated to the helix's $t$ — reusing the letter is customary but can confuse you; feel free to call it $s$. And the recipe is always the same three moves: find the parameter value of the point, evaluate $\mathbf r'$ there, write the line.

> **Figure 3 — The helix and the tangent line of Example 3.** The elliptical helix $\mathbf r(t) = \langle 2\cos t, \sin t, t\rangle$ winds upward around the $z$-axis over an ellipse with semi-axes 2 (along $x$) and 1 (along $y$), with $z$ from 0 to about 12; the straight tangent line $x = -2s$, $y = 1$, $z = \pi/2 + s$ touches it at $(0, 1, \pi/2)$, lying in the plane $y = 1$.

```plot
{ "type": "3d", "title": "Figure 3 — helix x = 2cos t, y = sin t, z = t and its tangent at (0, 1, π/2)", "width": 460, "height": 400,
  "box": {"x": [-2.5, 2.5], "y": [-1.2, 1.2], "z": [0, 12]},
  "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "2*cos(t)", "y": "sin(t)", "z": "t", "t": [0, 12.2], "color": "#b04a2f"},
    {"x": "-2*t", "y": "1", "z": "PI/2 + t", "t": [-1.2, 1.2], "color": "#1f6fb2"}
  ],
  "points3d": [{"at": [0, 1, 1.5708], "label": "(0, 1, π/2)"}] }
```

### Second derivatives

> **Note.** As for real functions, the second derivative of a vector function is the derivative of the derivative: $\mathbf r'' = (\mathbf r')'$. For the helix of Example 3,
> $$\mathbf r''(t) = \langle -2\cos t, -\sin t, 0\rangle$$

In Section 13.4, $\mathbf r'(t)$ and $\mathbf r''(t)$ become the **velocity** and **acceleration** of a particle whose position at time $t$ is $\mathbf r(t)$. Notice something already: for this helix $\mathbf r''(t) = -\langle 2\cos t, \sin t, 0\rangle$, the negative of the horizontal part of the position. The acceleration points straight back toward the $z$-axis — the signature of motion that keeps curving around an axis.

## Differentiation Rules

Every derivative rule for real functions has a vector analogue. Stewart lists them together:

> **Theorem (3).** Suppose $\mathbf u$ and $\mathbf v$ are differentiable vector functions, $c$ is a scalar (a constant real number), and $f$ is a real-valued function. Then
> 1. $\dfrac{d}{dt}[\mathbf u(t) + \mathbf v(t)] = \mathbf u'(t) + \mathbf v'(t)$
> 2. $\dfrac{d}{dt}[c\,\mathbf u(t)] = c\,\mathbf u'(t)$
> 3. $\dfrac{d}{dt}[f(t)\,\mathbf u(t)] = f'(t)\,\mathbf u(t) + f(t)\,\mathbf u'(t)$
> 4. $\dfrac{d}{dt}[\mathbf u(t) \cdot \mathbf v(t)] = \mathbf u'(t) \cdot \mathbf v(t) + \mathbf u(t) \cdot \mathbf v'(t)$
> 5. $\dfrac{d}{dt}[\mathbf u(t) \times \mathbf v(t)] = \mathbf u'(t) \times \mathbf v(t) + \mathbf u(t) \times \mathbf v'(t)$
> 6. $\dfrac{d}{dt}[\mathbf u(f(t))] = f'(t)\,\mathbf u'(f(t))$ (Chain Rule)

How to read them:

- Formulas 3, 4 and 5 are three versions of the Product Rule, one for each kind of product you met in Chapter 12: scalar times vector (result: a vector), dot product (result: a scalar), cross product (result: a vector).
- In Formula 5 the **order matters**. The cross product is anticommutative ($\mathbf a \times \mathbf b = -\mathbf b \times \mathbf a$), so in each term $\mathbf u$ must stay on the left and $\mathbf v$ on the right. Writing $\mathbf v \times \mathbf u'$ instead of $\mathbf u' \times \mathbf v$ flips a sign and is a classic exam error.
- In Formula 6 the inner function $f$ is a real function (a change of parameter, $t \mapsto f(t)$), and the factor $f'(t)$ is a scalar. This rule will be used in Section 13.3 when a curve is reparametrized by arc length.

The theorem can be proved directly from Definition 1 or, more quickly, by using Theorem 2 together with the ordinary rules applied to components. Stewart proves Formula 4 and leaves the rest to Exercises 41–44.

*Proof of Formula 4.* Let $\mathbf u(t) = \langle f_1(t), f_2(t), f_3(t)\rangle$ and $\mathbf v(t) = \langle g_1(t), g_2(t), g_3(t)\rangle$, where $f_i$ and $g_i$ are the component functions. Then
$$\mathbf u(t) \cdot \mathbf v(t) = f_1(t)g_1(t) + f_2(t)g_2(t) + f_3(t)g_3(t) = \sum_{i=1}^{3} f_i(t)\,g_i(t)$$
which is an ordinary real-valued function. So the ordinary Product Rule applies term by term:
$$\frac{d}{dt}[\mathbf u(t) \cdot \mathbf v(t)] = \frac{d}{dt}\sum_{i=1}^{3} f_i(t)g_i(t) = \sum_{i=1}^{3}\frac{d}{dt}[f_i(t)g_i(t)] = \sum_{i=1}^{3}[f_i'(t)g_i(t) + f_i(t)g_i'(t)]$$
$$= \sum_{i=1}^{3} f_i'(t)g_i(t) + \sum_{i=1}^{3} f_i(t)g_i'(t) = \mathbf u'(t) \cdot \mathbf v(t) + \mathbf u(t) \cdot \mathbf v'(t) \qquad \blacksquare$$

The idea generalizes: split the product into components, apply the one-variable rule, regroup. Exercises 41–44 ask you to do exactly this for the other formulas.

### Example 4 — Constant length forces orthogonality

Show that if $|\mathbf r(t)| = c$ (a constant), then $\mathbf r'(t)$ is orthogonal to $\mathbf r(t)$ for all $t$.

*Solution.* The trick is to replace the length, which has an awkward square root, by its square, which is a dot product:
$$\mathbf r(t) \cdot \mathbf r(t) = |\mathbf r(t)|^2 = c^2$$
Since $c^2$ is a constant, its derivative is 0. Differentiating the left side with Formula 4 (taking $\mathbf u = \mathbf v = \mathbf r$):
$$0 = \frac{d}{dt}[\mathbf r(t) \cdot \mathbf r(t)] = \mathbf r'(t) \cdot \mathbf r(t) + \mathbf r(t) \cdot \mathbf r'(t) = 2\,\mathbf r'(t) \cdot \mathbf r(t)$$
(the two terms are equal because the dot product is commutative). Hence $\mathbf r'(t) \cdot \mathbf r(t) = 0$, which says that $\mathbf r'(t)$ is orthogonal to $\mathbf r(t)$.

Geometrically: if a curve lies on a sphere centred at the origin, the tangent vector $\mathbf r'(t)$ is always perpendicular to the position vector $\mathbf r(t)$. This is the 3D version of the fact that a tangent to a circle is perpendicular to the radius.

Why this matters later: apply the same argument to the unit tangent vector $\mathbf T(t)$, which has constant length 1. It follows that $\mathbf T'(t) \perp \mathbf T(t)$ — the key step in defining the principal normal vector in Section 13.3. In physics, the same calculation says that a particle moving at constant speed has acceleration perpendicular to its velocity (uniform circular motion). Exercise 50 asks for the converse.

## Integrals

The definite integral of a continuous vector function is defined by Riemann sums, just as in Chapter 5, except that each term of the sum is a vector. Using the notation of Chapter 5 — $n$ subintervals of $[a, b]$ of width $\Delta t$, with sample points $t_i^*$ — and splitting each term into components,
$$\int_a^b \mathbf r(t)\,dt = \lim_{n\to\infty}\sum_{i=1}^{n}\mathbf r(t_i^*)\,\Delta t
= \lim_{n\to\infty}\left[\left(\sum_{i=1}^{n} f(t_i^*)\,\Delta t\right)\mathbf i + \left(\sum_{i=1}^{n} g(t_i^*)\,\Delta t\right)\mathbf j + \left(\sum_{i=1}^{n} h(t_i^*)\,\Delta t\right)\mathbf k\right]$$
and so

> **Integral of a vector function.** If $\mathbf r(t) = f(t)\,\mathbf i + g(t)\,\mathbf j + h(t)\,\mathbf k$ is continuous on $[a, b]$, then
> $$\int_a^b \mathbf r(t)\,dt = \left(\int_a^b f(t)\,dt\right)\mathbf i + \left(\int_a^b g(t)\,dt\right)\mathbf j + \left(\int_a^b h(t)\,dt\right)\mathbf k$$

So you evaluate a vector integral by integrating each component function. The result of a definite integral is a **vector**, not a number.

The Fundamental Theorem of Calculus carries over unchanged:

> **Fundamental Theorem for vector functions.** If $\mathbf r$ is continuous on $[a, b]$ and $\mathbf R$ is an antiderivative of $\mathbf r$ (that is, $\mathbf R'(t) = \mathbf r(t)$), then
> $$\int_a^b \mathbf r(t)\,dt = \mathbf R(t)\Big]_a^b = \mathbf R(b) - \mathbf R(a)$$

The notation $\int \mathbf r(t)\,dt$ means an indefinite integral (an antiderivative). One new point: the constant of integration is a **constant vector** $\mathbf C$, because each of the three components gets its own constant: $\mathbf C = C_1\mathbf i + C_2\mathbf j + C_3\mathbf k$. When you are given an initial condition such as $\mathbf r(0)$, it fixes all three at once (Exercises 39–40). In Section 13.4 this is how you recover a trajectory from its acceleration: integrate twice, using the initial velocity and initial position to pin down the two vector constants.

### Example 5 — An indefinite and a definite integral

If $\mathbf r(t) = 2\cos t\,\mathbf i + \sin t\,\mathbf j + 2t\,\mathbf k$, find $\int \mathbf r(t)\,dt$ and $\int_0^{\pi/2}\mathbf r(t)\,dt$.

*Solution.* Integrating component by component,
$$\int \mathbf r(t)\,dt = \left(\int 2\cos t\,dt\right)\mathbf i + \left(\int \sin t\,dt\right)\mathbf j + \left(\int 2t\,dt\right)\mathbf k = 2\sin t\,\mathbf i - \cos t\,\mathbf j + t^2\,\mathbf k + \mathbf C$$
where $\mathbf C$ is a vector constant of integration. For the definite integral, use the antiderivative with $\mathbf C = \mathbf 0$ and evaluate between the limits:
$$\int_0^{\pi/2}\mathbf r(t)\,dt = \Big[2\sin t\,\mathbf i - \cos t\,\mathbf j + t^2\,\mathbf k\Big]_0^{\pi/2}$$
At $t = \pi/2$: $2\mathbf i - 0\,\mathbf j + \frac{\pi^2}{4}\mathbf k$. At $t = 0$: $0\,\mathbf i - \mathbf j + 0\,\mathbf k$. Subtracting,
$$\int_0^{\pi/2}\mathbf r(t)\,dt = 2\,\mathbf i + \mathbf j + \frac{\pi^2}{4}\,\mathbf k$$

Watch the $\mathbf j$-component: $-\cos(\pi/2) - (-\cos 0) = 0 + 1 = 1$. Sign errors in the lower limit are the usual way to lose this mark.

---

## Summary

| Operation | Rule (for $\mathbf r = \langle f, g, h\rangle$) |
|---|---|
| Derivative | $\mathbf r' = \langle f', g', h'\rangle$ |
| Unit tangent | $\mathbf T = \mathbf r'/\lVert\mathbf r'\rVert$ (needs $\mathbf r' \ne \mathbf 0$) |
| Tangent line at $\mathbf r(t_0)$ | through $\mathbf r(t_0)$, direction $\mathbf r'(t_0)$ |
| Product rules | as in Theorem 3; keep the order in cross products |
| $\lVert\mathbf r\rVert$ constant | $\mathbf r \cdot \mathbf r' = 0$ |
| Integral | $\int \mathbf r\,dt = \langle \int f, \int g, \int h\rangle + \mathbf C$ |

---

*End of Unit 1 of Section 13.2. Unit 2 covers the exercises (1–51).*
