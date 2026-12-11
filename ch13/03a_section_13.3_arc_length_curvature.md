# Section 13.3 — Arc Length and Curvature

*Covers pp. 830–836 of the book (PDF pp. 858–864). Measuring a space curve: its length, the arc length parameter, how sharply it bends (curvature), and the moving TNB frame with its normal and osculating planes. Examples 1–8.*

---

## Arc length of a space curve

Back in Section 10.2 the length of a plane curve $x = f(t)$, $y = g(t)$, $a \le t \le b$, was defined as the limit of the lengths of inscribed polygons. When $f'$ and $g'$ are continuous, that limit turned into an integral:

> **Formula (1) — Length of a plane parametric curve.**
> $$L = \int_a^b \sqrt{[f'(t)]^2 + [g'(t)]^2}\,dt = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$$
> Here $t$ is the parameter running from $a$ to $b$, $x = f(t)$ and $y = g(t)$ are the coordinates of the moving point, and $L$ is the length of the curve.

Nothing changes in three dimensions except that one more coordinate enters the Pythagorean sum. Chop the curve with points, join them with straight chords, add up the chord lengths, and let the chords shrink (Figure 1).

> **Figure 1 — Inscribed polygon.** A space curve in $xyz$-space (blue) with five points marked on it and joined by four straight chords (red). The length of the curve is the limit of the total chord length as the chords get shorter and more numerous.

```plot
{ "type": "3d", "title": "Figure 1 — Length of a space curve as a limit of inscribed polygons", "width": 480, "height": 380,
  "box": {"x": [-2.5, 2.5], "y": [-2.5, 2.5], "z": [0, 3]},
  "curves3d": [
    {"x": "2*cos(t)", "y": "2*sin(t)", "z": "0.5*t + 0.3*sin(2*t)", "t": [0, 4.8], "color": "#1f6fb2"},
    {"x": "2 + (-1.275)*t", "y": "0 + (1.864)*t", "z": "0 + (0.803)*t", "t": [0, 1], "color": "#b04a2f"},
    {"x": "0.725 + (-2.2)*t", "y": "1.864 + (-0.513)*t", "z": "0.803 + (0.098)*t", "t": [0, 1], "color": "#b04a2f"},
    {"x": "-1.475 + (-0.319)*t", "y": "1.351 + (-2.236)*t", "z": "0.901 + (1.137)*t", "t": [0, 1], "color": "#b04a2f"},
    {"x": "-1.794 + (1.969)*t", "y": "-0.885 + (-1.107)*t", "z": "2.038 + (0.31)*t", "t": [0, 1], "color": "#b04a2f"}
  ],
  "points3d": [{"at": [2, 0, 0]}, {"at": [0.725, 1.864, 0.803]}, {"at": [-1.475, 1.351, 0.901]}, {"at": [-1.794, -0.885, 2.038]}, {"at": [0.175, -1.992, 2.348]}] }
```

Suppose the curve is $\mathbf r(t) = \langle f(t), g(t), h(t)\rangle$, $a \le t \le b$ (equivalently $x = f(t)$, $y = g(t)$, $z = h(t)$), with $f', g', h'$ continuous, and the curve is **traced exactly once** as $t$ goes from $a$ to $b$. Then one can prove:

> **Formula (2) — Length of a space curve.**
> $$L = \int_a^b \sqrt{[f'(t)]^2 + [g'(t)]^2 + [h'(t)]^2}\,dt = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2 + \left(\frac{dz}{dt}\right)^2}\,dt$$
> where $x, y, z$ are the coordinate functions $f, g, h$ of the parameter $t$, and $a, b$ are the parameter values at the two ends.

Both (1) and (2) are the same statement once you notice that the integrand is just the length of the velocity vector: for $\mathbf r(t) = f(t)\mathbf i + g(t)\mathbf j$ we have $|\mathbf r'(t)| = \sqrt{[f'(t)]^2 + [g'(t)]^2}$, and for $\mathbf r(t) = f(t)\mathbf i + g(t)\mathbf j + h(t)\mathbf k$ we have $|\mathbf r'(t)| = \sqrt{[f'(t)]^2 + [g'(t)]^2 + [h'(t)]^2}$. So:

> **Formula (3) — Arc length, compact form.**
> $$L = \int_a^b |\mathbf r'(t)|\,dt$$
> $\mathbf r'(t)$ is the tangent (velocity) vector, $|\mathbf r'(t)|$ its length (the speed), and $a \le t \le b$ the parameter interval.

**Why this is the right formula.** Distance = speed × time, summed up. If $t$ is time and $\mathbf r(t)$ the position, then $|\mathbf r'(t)|$ is the speed and $|\mathbf r'(t)|\,dt$ the tiny distance travelled in time $dt$. The integral adds the pieces.

**Trap.** The formula measures *distance travelled*, so it gives the length of the curve only if the curve is traced once. Run around a circle twice and the integral reports twice the circumference.

### Example 1 — Length of one turn of a helix

Find the length of the arc of the circular helix $\mathbf r(t) = \cos t\,\mathbf i + \sin t\,\mathbf j + t\,\mathbf k$ from $(1, 0, 0)$ to $(1, 0, 2\pi)$.

*Solution.* Differentiate component by component:
$$\mathbf r'(t) = -\sin t\,\mathbf i + \cos t\,\mathbf j + \mathbf k,$$
so the speed is constant:
$$|\mathbf r'(t)| = \sqrt{(-\sin t)^2 + \cos^2 t + 1} = \sqrt{1 + 1} = \sqrt 2 .$$
The point $(1,0,0)$ is $t = 0$ and $(1, 0, 2\pi)$ is $t = 2\pi$ (one full turn: $\cos 2\pi = 1$, $\sin 2\pi = 0$, $z = 2\pi$). By Formula 3,
$$L = \int_0^{2\pi} |\mathbf r'(t)|\,dt = \int_0^{2\pi} \sqrt 2\,dt = 2\sqrt 2\,\pi .$$

Sanity check: unroll the cylinder $x^2 + y^2 = 1$ into a flat sheet. One turn of the helix becomes the diagonal of a rectangle with base $2\pi$ (the circumference) and height $2\pi$ (the rise), whose length is $\sqrt{(2\pi)^2 + (2\pi)^2} = 2\sqrt2\,\pi$. Same answer.

> **Figure 2 — The arc of Example 1.** The helix $x = \cos t$, $y = \sin t$, $z = t$ for $0 \le t \le 2\pi$: one complete turn around the cylinder $x^2+y^2 = 1$, starting at $(1, 0, 0)$ and ending directly above it at $(1, 0, 2\pi)$.

```plot
{ "type": "3d", "title": "Figure 2 — One turn of the helix r(t) = ⟨cos t, sin t, t⟩", "width": 460, "height": 380,
  "box": {"x": [-1.3, 1.3], "y": [-1.3, 1.3], "z": [0, 6.6]},
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "t", "t": [0, 6.2832], "color": "#1f6fb2"}],
  "points3d": [{"at": [1, 0, 0], "label": "(1, 0, 0)"}, {"at": [1, 0, 6.2832], "label": "(1, 0, 2π)"}] }
```

### One curve, many parametrizations

The same set of points can be traced by different vector functions. The twisted cubic is

> **(4)** $\quad \mathbf r_1(t) = \langle t, t^2, t^3\rangle, \qquad 1 \le t \le 2$

and also

> **(5)** $\quad \mathbf r_2(u) = \langle e^u, e^{2u}, e^{3u}\rangle, \qquad 0 \le u \le \ln 2$

with the two parameters related by $t = e^u$ (so $u = 0 \leftrightarrow t = 1$ and $u = \ln 2 \leftrightarrow t = 2$). Equations 4 and 5 are two **parametrizations** of the same curve $C$. Formula 3 gives the same length for both — in general, **arc length does not depend on the parametrization** (as long as each traces the curve once). That is the substitution rule at work: if $t = \phi(u)$ with $\phi$ increasing, then $|\mathbf r_2'(u)|\,du = |\mathbf r_1'(\phi(u))|\,\phi'(u)\,du = |\mathbf r_1'(t)|\,dt$.

## The arc length function

Now let $C$ be given by $\mathbf r(t) = f(t)\mathbf i + g(t)\mathbf j + h(t)\mathbf k$, $a \le t \le b$, with $\mathbf r'$ continuous and $C$ traced exactly once. Measure how far along the curve you are at parameter $t$:

> **Definition (6) — Arc length function.**
> $$s(t) = \int_a^t |\mathbf r'(u)|\,du = \int_a^t \sqrt{\left(\frac{dx}{du}\right)^2 + \left(\frac{dy}{du}\right)^2 + \left(\frac{dz}{du}\right)^2}\,du$$
> $s(t)$ is the length of the piece of $C$ from $\mathbf r(a)$ to $\mathbf r(t)$; $u$ is a dummy integration variable (the parameter), and $a$ is the starting parameter value.

> **Figure 3 — The arc length function.** A curve $C$ in space with position vectors from the origin $0$ to its starting point $\mathbf r(a)$ and to a later point $\mathbf r(t)$. The piece of $C$ between them (highlighted in red) has length $s(t)$.

```plot
{ "type": "3d", "title": "Figure 3 — s(t) is the length of C from r(a) to r(t)", "width": 460, "height": 380,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]},
  "curves3d": [
    {"x": "1.5 + cos(t)", "y": "0.6 + 0.5*t", "z": "1 + 0.8*sin(1.5*t)", "t": [0, 4], "color": "#1f6fb2"},
    {"x": "1.5 + cos(t)", "y": "0.6 + 0.5*t", "z": "1 + 0.8*sin(1.5*t)", "t": [0, 2.2], "color": "#b04a2f"}
  ],
  "vectors3d": [{"from": [0, 0, 0], "to": [2.5, 0.6, 1], "label": "r(a)"}, {"from": [0, 0, 0], "to": [0.912, 1.7, 0.94], "label": "r(t)"}],
  "points3d": [{"at": [2.0, 1.2, 1.9], "label": "s(t)"}] }
```

Differentiating (6) with Part 1 of the Fundamental Theorem of Calculus gives the speed:

> **(7)** $$\frac{ds}{dt} = |\mathbf r'(t)|$$
> the rate at which arc length $s$ grows per unit of the parameter $t$ is the length of the tangent vector.

**Reparametrizing by arc length.** Arc length is built into the shape of the curve; it does not care which coordinates or which parameter you happened to use. So it is often the most natural parameter. The recipe: compute $s = s(t)$ from (6), solve for $t = t(s)$ if you can, and substitute to get $\mathbf r = \mathbf r(t(s))$. Then, for instance, $\mathbf r(t(3))$ is the point exactly 3 length units along the curve from its starting point. A curve parametrized by arc length has speed 1 everywhere: $|d\mathbf r/ds| = 1$. (Analogy: a trip log by odometer reading instead of by clock time.)

### Example 2 — The helix parametrized by arc length

Reparametrize the helix $\mathbf r(t) = \cos t\,\mathbf i + \sin t\,\mathbf j + t\,\mathbf k$ with respect to arc length measured from $(1, 0, 0)$ in the direction of increasing $t$.

*Solution.* The starting point $(1, 0, 0)$ is $t = 0$. From Example 1, $ds/dt = |\mathbf r'(t)| = \sqrt 2$, so
$$s = s(t) = \int_0^t |\mathbf r'(u)|\,du = \int_0^t \sqrt 2\,du = \sqrt 2\,t .$$
Solving, $t = s/\sqrt2$. Substitute into $\mathbf r$:
$$\mathbf r(t(s)) = \cos\!\left(\frac{s}{\sqrt 2}\right)\mathbf i + \sin\!\left(\frac{s}{\sqrt 2}\right)\mathbf j + \frac{s}{\sqrt 2}\,\mathbf k .$$
Check: the derivative with respect to $s$ is $\frac{1}{\sqrt2}\langle -\sin, \cos, 1\rangle$, whose length is $\frac{1}{\sqrt 2}\sqrt 2 = 1$. Unit speed, as promised.

**When it works.** The method needs the integral in (6) to be computable *and* invertible. That is rare: for the twisted cubic $\langle t, t^2, t^3\rangle$, $s(t) = \int_0^t \sqrt{1 + 4u^2 + 9u^4}\,du$ has no elementary form. Arc length parametrization is mostly a theoretical tool; for computing you will use the $t$-formulas below.

## Curvature

A parametrization $\mathbf r(t)$ is **smooth** on an interval $I$ if $\mathbf r'$ is continuous and $\mathbf r'(t) \ne \mathbf 0$ on $I$. A curve is **smooth** if it has a smooth parametrization. Smooth curves have no corners or cusps: the tangent direction turns continuously. (The requirement $\mathbf r' \ne \mathbf 0$ matters: $\langle t^3, t^2\rangle$ has a cusp at $t = 0$ exactly where its velocity vanishes.)

For a smooth curve the **unit tangent vector** is
$$\mathbf T(t) = \frac{\mathbf r'(t)}{|\mathbf r'(t)|},$$
the direction of motion with the speed divided out. Along a nearly straight stretch $\mathbf T$ barely changes; where the curve bends or twists sharply, $\mathbf T$ swings quickly (Figure 4).

> **Figure 4 — Unit tangent vectors at equally spaced points on C.** The space curve $\mathbf r(t) = \langle t,\ 1.5\sin t,\ 0.25t^2\rangle$, $0 \le t \le 4$, with tangent arrows (all the same length) at $t = 0, 0.5, 1, \dots, 4$. Where the curve bends (near $t \approx 1.5$, the top of the sine wave) consecutive arrows point in noticeably different directions; along straighter stretches they are nearly parallel.

```plot
{ "type": "3d", "title": "Figure 4 — Unit tangent vectors along a curve C", "width": 480, "height": 380,
  "box": {"x": [0, 4.5], "y": [-1.6, 1.8], "z": [0, 4.6]},
  "curves3d": [{"x": "t", "y": "1.5*sin(t)", "z": "0.25*t*t", "t": [0, 4], "color": "#1f6fb2"}],
  "vectors3d": [
    {"from":[0,0,0],"to":[0.444,0.666,0]},{"from":[0.5,0.719,0.063],"to":[0.978,1.349,0.182]},{"from":[1,1.262,0.25],"to":[1.579,1.732,0.54]},
    {"from":[1.5,1.496,0.563],"to":[2.138,1.564,1.041]},{"from":[2,1.364,1],"to":[2.518,1.041,1.518]},{"from":[2.5,0.898,1.563],"to":[2.9,0.417,2.062]},
    {"from":[3,0.212,2.25],"to":[3.343,-0.297,2.764]},{"from":[3.5,-0.526,3.063],"to":[3.826,-0.984,3.632]},{"from":[4,-1.135,4],"to":[4.328,-1.456,4.655],"label":"T"}] }
```

Curvature measures *how fast the direction changes per unit of distance travelled*. Measuring per unit of arc length (rather than per unit of $t$) is what makes it a property of the curve and not of how fast you drive along it.

> **Definition (8) — Curvature.** The curvature of a curve is
> $$\kappa = \left|\frac{d\mathbf T}{ds}\right|$$
> where $\mathbf T$ is the unit tangent vector, $s$ is arc length, and $\kappa$ (Greek kappa) is the curvature — the turning rate of the direction, in radians per unit length.

Arc length parametrizations are hard to get, so convert to $t$ with the Chain Rule (Theorem 13.2.3, Formula 6): $\dfrac{d\mathbf T}{dt} = \dfrac{d\mathbf T}{ds}\dfrac{ds}{dt}$, hence $\kappa = \left|\dfrac{d\mathbf T}{ds}\right| = \left|\dfrac{d\mathbf T/dt}{ds/dt}\right|$. With $ds/dt = |\mathbf r'(t)|$ from (7):

> **Formula (9) — Curvature in terms of t.**
> $$\kappa(t) = \frac{|\mathbf T'(t)|}{|\mathbf r'(t)|}$$
> $\mathbf T'(t)$ is the derivative of the unit tangent with respect to the parameter $t$, and $|\mathbf r'(t)|$ is the speed $ds/dt$.

### Example 3 — Curvature of a circle

Show that a circle of radius $a$ has curvature $1/a$.

*Solution.* Put the center at the origin and parametrize: $\mathbf r(t) = a\cos t\,\mathbf i + a\sin t\,\mathbf j$. Then
$$\mathbf r'(t) = -a\sin t\,\mathbf i + a\cos t\,\mathbf j, \qquad |\mathbf r'(t)| = a\sqrt{\sin^2 t + \cos^2 t} = a,$$
so
$$\mathbf T(t) = \frac{\mathbf r'(t)}{|\mathbf r'(t)|} = -\sin t\,\mathbf i + \cos t\,\mathbf j, \qquad \mathbf T'(t) = -\cos t\,\mathbf i - \sin t\,\mathbf j .$$
Hence $|\mathbf T'(t)| = 1$ and Formula 9 gives
$$\kappa(t) = \frac{|\mathbf T'(t)|}{|\mathbf r'(t)|} = \frac{1}{a}.$$

This matches intuition: a tight circle turns fast (big $\kappa$), a huge circle looks almost straight (small $\kappa$). And the definition shows immediately that a **straight line has curvature 0**, because its unit tangent never changes. The circle is the yardstick: a curve with curvature $\kappa$ at a point bends, locally, like a circle of radius $1/\kappa$ (this becomes the osculating circle below).

Formula 9 always works, but computing $\mathbf T'$ means differentiating a quotient with a square root in it, which gets ugly fast. The next theorem avoids $\mathbf T$ entirely.

> **Theorem (10).** The curvature of the curve given by the vector function $\mathbf r$ is
> $$\kappa(t) = \frac{|\mathbf r'(t) \times \mathbf r''(t)|}{|\mathbf r'(t)|^3}$$
> where $\mathbf r'$ is the velocity, $\mathbf r''$ the acceleration, and $\times$ the cross product.

*Proof.* Since $\mathbf T = \mathbf r'/|\mathbf r'|$ and $|\mathbf r'| = ds/dt$,
$$\mathbf r' = |\mathbf r'|\,\mathbf T = \frac{ds}{dt}\,\mathbf T .$$
Differentiate with the Product Rule (Theorem 13.2.3, Formula 3):
$$\mathbf r'' = \frac{d^2 s}{dt^2}\,\mathbf T + \frac{ds}{dt}\,\mathbf T' .$$
Cross $\mathbf r'$ with this. Because $\mathbf T \times \mathbf T = \mathbf 0$ (Example 2 in Section 12.4), the first term dies:
$$\mathbf r' \times \mathbf r'' = \left(\frac{ds}{dt}\right)^2 (\mathbf T \times \mathbf T') .$$
Since $|\mathbf T(t)| = 1$ for all $t$, $\mathbf T$ and $\mathbf T'$ are orthogonal (Example 4 in Section 13.2), so by Theorem 12.4.6 $|\mathbf T \times \mathbf T'| = |\mathbf T|\,|\mathbf T'|\sin 90^\circ = |\mathbf T'|$. Therefore
$$|\mathbf r' \times \mathbf r''| = \left(\frac{ds}{dt}\right)^2 |\mathbf T'| \quad\Longrightarrow\quad |\mathbf T'| = \frac{|\mathbf r' \times \mathbf r''|}{(ds/dt)^2} = \frac{|\mathbf r' \times \mathbf r''|}{|\mathbf r'|^2},$$
and by Formula 9
$$\kappa = \frac{|\mathbf T'|}{|\mathbf r'|} = \frac{|\mathbf r' \times \mathbf r''|}{|\mathbf r'|^3}. \qquad\blacksquare$$

**Reading the formula.** Split the acceleration into a part along the motion and a part across it. The along-part changes speed and is parallel to $\mathbf r'$, so the cross product kills it; only the sideways part, which bends the path, survives. Dividing by $|\mathbf r'|^3$ removes the dependence on how fast you go. Section 13.4 turns this into the tangential/normal decomposition of acceleration, with normal component $\kappa v^2$ — the reason a car on a tight bend at high speed needs a lot of sideways grip.

### Example 4 — Curvature of the twisted cubic

Find the curvature of the twisted cubic $\mathbf r(t) = \langle t, t^2, t^3\rangle$ at a general point and at $(0, 0, 0)$.

*Solution.* Gather the ingredients:
$$\mathbf r'(t) = \langle 1, 2t, 3t^2\rangle, \qquad \mathbf r''(t) = \langle 0, 2, 6t\rangle, \qquad |\mathbf r'(t)| = \sqrt{1 + 4t^2 + 9t^4}.$$
The cross product:
$$\mathbf r'(t) \times \mathbf r''(t) = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 1 & 2t & 3t^2 \\ 0 & 2 & 6t \end{vmatrix} = (12t^2 - 6t^2)\mathbf i - (6t - 0)\mathbf j + (2 - 0)\mathbf k = 6t^2\,\mathbf i - 6t\,\mathbf j + 2\,\mathbf k,$$
$$|\mathbf r'(t) \times \mathbf r''(t)| = \sqrt{36t^4 + 36t^2 + 4} = 2\sqrt{9t^4 + 9t^2 + 1}.$$
Theorem 10 gives
$$\kappa(t) = \frac{|\mathbf r'(t) \times \mathbf r''(t)|}{|\mathbf r'(t)|^3} = \frac{2\sqrt{1 + 9t^2 + 9t^4}}{(1 + 4t^2 + 9t^4)^{3/2}} .$$
At the origin, $t = 0$, so $\kappa(0) = 2/1 = 2$.

For large $|t|$ the numerator grows like $6t^2$ and the denominator like $27|t|^6$, so $\kappa \to 0$: far out, the twisted cubic straightens.

### Plane curves $y = f(x)$

For the graph of a function, use $x$ as the parameter: $\mathbf r(x) = x\,\mathbf i + f(x)\,\mathbf j$. Then $\mathbf r'(x) = \mathbf i + f'(x)\,\mathbf j$ and $\mathbf r''(x) = f''(x)\,\mathbf j$. Since $\mathbf i \times \mathbf j = \mathbf k$ and $\mathbf j \times \mathbf j = \mathbf 0$, $\mathbf r'(x) \times \mathbf r''(x) = f''(x)\,\mathbf k$; also $|\mathbf r'(x)| = \sqrt{1 + [f'(x)]^2}$. Theorem 10 becomes:

> **Formula (11) — Curvature of a graph.**
> $$\kappa(x) = \frac{|f''(x)|}{\left[1 + (f'(x))^2\right]^{3/2}}$$
> $f'(x)$ is the slope of the graph at $x$ and $f''(x)$ its second derivative (concavity).

So curvature is "concavity, corrected for slope." At a point where the tangent is horizontal ($f' = 0$), $\kappa = |f''|$ exactly; where the graph is steep, the denominator shrinks the value. Inflection points ($f'' = 0$) have zero curvature.

### Example 5 — Curvature of the parabola $y = x^2$

Find the curvature of $y = x^2$ at $(0,0)$, $(1,1)$ and $(2,4)$.

*Solution.* Here $y' = 2x$ and $y'' = 2$, so Formula 11 gives
$$\kappa(x) = \frac{|y''|}{[1 + (y')^2]^{3/2}} = \frac{2}{(1 + 4x^2)^{3/2}} .$$
At $(0,0)$: $\kappa(0) = 2$. At $(1,1)$: $\kappa(1) = 2/5^{3/2} \approx 0.18$. At $(2,4)$: $\kappa(2) = 2/17^{3/2} \approx 0.03$.

Both the formula and the graph (Figure 5) show $\kappa(x) \to 0$ as $x \to \pm\infty$: the parabola gets flatter and flatter as it climbs, even though its second derivative is the constant 2. The vertex is the point of maximum curvature.

> **Figure 5 — The parabola $y = x^2$ and its curvature function.** The parabola (blue) and the graph of $y = \kappa(x) = 2/(1 + 4x^2)^{3/2}$ (red), a bell-shaped bump with peak 2 at $x = 0$ that falls to nearly 0 by $x = \pm 1$.

```plot
{ "title": "Figure 5 — y = x² and its curvature y = κ(x)", "width": 460, "height": 320, "xRange": [-1.6, 1.6], "yRange": [0, 2.5],
  "curves": [{"fn": "x*x", "color": "#1f6fb2", "label": "y = x²"}, {"fn": "2/pow(1 + 4*x*x, 1.5)", "color": "#b04a2f", "label": "y = κ(x)"}],
  "annotations": [{"x": 1.25, "y": 2.15, "text": "y = x²", "color": "#1f6fb2"}, {"x": 0.55, "y": 1.2, "text": "y = κ(x)", "color": "#b04a2f"}],
  "points": [{"x": 0, "y": 2, "label": "κ(0) = 2"}] }
```

## The normal and binormal vectors

At a point of a smooth space curve, infinitely many directions are perpendicular to $\mathbf T(t)$ — a whole plane of them. One is singled out by the geometry. Since $|\mathbf T(t)| = 1$ for all $t$, Example 4 in Section 13.2 gives $\mathbf T(t) \cdot \mathbf T'(t) = 0$: the derivative of a unit vector is perpendicular to it. $\mathbf T'$ is generally *not* a unit vector, so normalize it (assuming $\mathbf r'$ is itself smooth):

> **Definition — Principal unit normal and binormal.**
> $$\mathbf N(t) = \frac{\mathbf T'(t)}{|\mathbf T'(t)|}, \qquad \mathbf B(t) = \mathbf T(t) \times \mathbf N(t)$$
> $\mathbf N$ is the **(principal) unit normal**; $\mathbf B$ is the **binormal**. $\mathbf B$ is perpendicular to both $\mathbf T$ and $\mathbf N$ and, being the cross product of two perpendicular unit vectors, is itself a unit vector.

Intuition: $\mathbf N$ points the way the curve is turning (toward the inside of the bend); $\mathbf B$ is the axis about which the turn is happening.

> **Figure 6 — T, N and B at a point.** At one point of a curve (here a helix at $(1, 0, 0)$), three mutually perpendicular unit vectors: $\mathbf T$ along the curve, $\mathbf N$ pointing toward the inside of the bend (toward the $z$-axis), and $\mathbf B = \mathbf T \times \mathbf N$ completing a right-handed triple.

```plot
{ "type": "3d", "title": "Figure 6 — The vectors T, N, B", "width": 440, "height": 360,
  "box": {"x": [-1.2, 1.2], "y": [-1.2, 1.2], "z": [-1, 1.6]}, "aspect": "equal",
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "t", "t": [-0.9, 1.4], "color": "#1f6fb2"}],
  "vectors3d": [{"from": [1, 0, 0], "to": [1, 0.707, 0.707], "label": "T"}, {"from": [1, 0, 0], "to": [0, 0, 0], "label": "N"}, {"from": [1, 0, 0], "to": [1, -0.707, 0.707], "label": "B"}] }
```

### Example 6 — T, N, B for the helix

Find the unit normal and binormal vectors for the circular helix $\mathbf r(t) = \cos t\,\mathbf i + \sin t\,\mathbf j + t\,\mathbf k$.

*Solution.* First the ingredients for $\mathbf N$:
$$\mathbf r'(t) = -\sin t\,\mathbf i + \cos t\,\mathbf j + \mathbf k, \qquad |\mathbf r'(t)| = \sqrt 2,$$
$$\mathbf T(t) = \frac{\mathbf r'(t)}{|\mathbf r'(t)|} = \frac{1}{\sqrt 2}(-\sin t\,\mathbf i + \cos t\,\mathbf j + \mathbf k),$$
$$\mathbf T'(t) = \frac{1}{\sqrt 2}(-\cos t\,\mathbf i - \sin t\,\mathbf j), \qquad |\mathbf T'(t)| = \frac{1}{\sqrt 2},$$
$$\mathbf N(t) = \frac{\mathbf T'(t)}{|\mathbf T'(t)|} = -\cos t\,\mathbf i - \sin t\,\mathbf j = \langle -\cos t, -\sin t, 0\rangle .$$
So the normal is horizontal and points from the helix straight toward the $z$-axis (it is minus the horizontal position vector $\langle \cos t, \sin t, 0\rangle$). The binormal:
$$\mathbf B(t) = \mathbf T(t) \times \mathbf N(t) = \frac{1}{\sqrt 2}\begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ -\sin t & \cos t & 1 \\ -\cos t & -\sin t & 0 \end{vmatrix} = \frac{1}{\sqrt 2}\langle \sin t, -\cos t, 1\rangle .$$
(Expand: $\mathbf i(0 + \sin t) - \mathbf j(0 + \cos t) + \mathbf k(\sin^2 t + \cos^2 t)$.)

By-product: Formula 9 gives the helix's curvature, $\kappa = |\mathbf T'|/|\mathbf r'| = (1/\sqrt2)/\sqrt2 = \tfrac12$ — constant, as the symmetry of the helix suggests.

**The TNB frame.** At every point, $\mathbf T$, $\mathbf N$, $\mathbf B$ are mutually orthogonal unit vectors — a set of axes that rides along the curve, called the **TNB frame** (or Frenet frame). It is central in differential geometry and in spacecraft and aircraft attitude (roughly: heading, turning direction, and "up"). Figure 7 shows it at two places on the helix.

> **Figure 7 — The TNB frame at two points of the helix.** The helix $\langle\cos t, \sin t, t\rangle$ for $0 \le t \le 4\pi$, with $\mathbf T$, $\mathbf N$, $\mathbf B$ drawn at $t = 0$ (point $(1,0,0)$) and at $t = 2\pi + \pi/2$ (point $(0, 1, 5\pi/2)$). At both points $\mathbf N$ is horizontal and aims at the $z$-axis, while $\mathbf B$ tilts upward at $45^\circ$.

```plot
{ "type": "3d", "title": "Figure 7 — The TNB frame moving along the helix", "width": 460, "height": 420,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 12.6]},
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "t", "t": [0, 12.566], "color": "#1f6fb2"}],
  "vectors3d": [
    {"from": [1, 0, 0], "to": [1, 0.8, 0.8], "label": "T"}, {"from": [1, 0, 0], "to": [0, 0, 0], "label": "N"}, {"from": [1, 0, 0], "to": [1, -0.8, 0.8], "label": "B"},
    {"from": [0, 1, 7.854], "to": [-0.8, 1, 8.654], "label": "T"}, {"from": [0, 1, 7.854], "to": [0, 0, 7.854], "label": "N"}, {"from": [0, 1, 7.854], "to": [0.8, 1, 8.654], "label": "B"}] }
```

## Normal plane, osculating plane, osculating circle

At a point $P$ of a curve $C$:

- the **normal plane** is the plane spanned by $\mathbf N$ and $\mathbf B$. It is perpendicular to $\mathbf T$, so it contains every line through $P$ orthogonal to the tangent. Its normal vector is $\mathbf T$ (or any multiple, such as $\mathbf r'$).
- the **osculating plane** is the plane spanned by $\mathbf T$ and $\mathbf N$; its normal vector is $\mathbf T \times \mathbf N = \mathbf B$. The name comes from Latin *osculum*, "kiss": it is the plane that hugs the curve most closely near $P$, the plane in which the curve is momentarily bending. For a plane curve the osculating plane is just the plane of the curve.
- the **osculating circle** (circle of curvature) at $P$ is the circle that lies in the osculating plane, is tangent to $C$ at $P$, sits on the concave side (the side $\mathbf N$ points to), and has radius $\rho = 1/\kappa$ (the **radius of curvature**). It shares the tangent, the normal and the curvature of $C$ at $P$: it is the best-fitting circle, just as the tangent line is the best-fitting line.

### Example 7 — Normal and osculating planes of the helix

Find equations of the normal plane and the osculating plane of the helix of Example 6 at $P(0, 1, \pi/2)$.

*Solution.* $P$ corresponds to $t = \pi/2$. **Normal plane:** its normal vector is $\mathbf r'(\pi/2) = \langle -\sin\frac\pi2, \cos\frac\pi2, 1\rangle = \langle -1, 0, 1\rangle$, so
$$-1(x - 0) + 0(y - 1) + 1\left(z - \frac{\pi}{2}\right) = 0 \quad\text{or}\quad z = x + \frac{\pi}{2}.$$
**Osculating plane:** it contains $\mathbf T$ and $\mathbf N$, so its normal vector is $\mathbf T \times \mathbf N = \mathbf B$. From Example 6,
$$\mathbf B(t) = \frac{1}{\sqrt2}\langle \sin t, -\cos t, 1\rangle, \qquad \mathbf B\!\left(\frac\pi2\right) = \left\langle \frac{1}{\sqrt 2}, 0, \frac{1}{\sqrt2}\right\rangle .$$
Any nonzero multiple will do; take $\langle 1, 0, 1\rangle$:
$$1(x - 0) + 0(y - 1) + 1\left(z - \frac\pi2\right) = 0 \quad\text{or}\quad z = -x + \frac\pi2 .$$

> **Figure 8 — The helix and its osculating plane at P.** The helix $\langle\cos t, \sin t, t\rangle$ and the plane $z = -x + \pi/2$ (shaded), which touches the helix at $P(0, 1, \pi/2)$ and contains its tangent direction and its inward normal there.

```plot
{ "type": "3d", "title": "Figure 8 — Osculating plane z = −x + π/2 at P(0, 1, π/2)", "width": 460, "height": 400,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-1, 4.2]},
  "paramSurfaces": [{"x": "u", "y": "v", "z": "-u + 1.5708", "u": [-1.5, 1.5], "v": [-1.5, 1.5], "grid": 10, "color": "#9bbbe0"}],
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "t", "t": [-0.8, 4.2], "color": "#b04a2f"}],
  "points3d": [{"at": [0, 1, 1.5708], "label": "P"}] }
```

### Example 8 — An osculating circle of the parabola

Find and graph the osculating circle of $y = x^2$ at the origin.

*Solution.* Example 5 gave $\kappa(0) = 2$, so the radius is $\rho = 1/\kappa = \tfrac12$. The parabola is concave up at the origin, so $\mathbf N = \mathbf j$ and the center is $\tfrac12$ unit straight up: $(0, \tfrac12)$. The circle is
$$x^2 + \left(y - \tfrac12\right)^2 = \tfrac14 .$$
To graph it, use the parametric equations
$$x = \tfrac12\cos t, \qquad y = \tfrac12 + \tfrac12\sin t .$$

Notice how closely circle and parabola agree near the origin (Figure 9), much better than any other circle through the origin tangent to the $x$-axis. Expand $y = \tfrac12 - \sqrt{\tfrac14 - x^2}$ for the lower half of the circle: $y \approx x^2 + x^4 + \cdots$, which matches $y = x^2$ up to the $x^2$ term — second-order contact.

> **Figure 9 — Osculating circle of y = x² at the origin.** The parabola $y = x^2$ (blue) and the circle of radius $\tfrac12$ centred at $(0, \tfrac12)$ (red), touching it at the origin from the inside.

```plot
{ "title": "Figure 9 — The osculating circle of y = x² at (0, 0)", "width": 400, "height": 360, "xRange": [-1.5, 1.5], "yRange": [-0.3, 2.2],
  "curves": [{"fn": "x*x", "color": "#1f6fb2", "label": "y = x²"}, {"param": {"x": "0.5*cos(t)", "y": "0.5 + 0.5*sin(t)"}, "t": [0, 6.2832], "color": "#b04a2f"}],
  "points": [{"x": 0, "y": 0.5, "label": "(0, ½)"}, {"x": 0, "y": 0}],
  "annotations": [{"x": -1.05, "y": 1.2, "text": "osculating circle", "color": "#b04a2f"}, {"x": 1.25, "y": 1.95, "text": "y = x²", "color": "#1f6fb2"}] }
```

## Summary of formulas

> **Summary — Unit tangent, unit normal, binormal, curvature.**
> $$\mathbf T(t) = \frac{\mathbf r'(t)}{|\mathbf r'(t)|} \qquad \mathbf N(t) = \frac{\mathbf T'(t)}{|\mathbf T'(t)|} \qquad \mathbf B(t) = \mathbf T(t) \times \mathbf N(t)$$
> $$\kappa = \left|\frac{d\mathbf T}{ds}\right| = \frac{|\mathbf T'(t)|}{|\mathbf r'(t)|} = \frac{|\mathbf r'(t) \times \mathbf r''(t)|}{|\mathbf r'(t)|^3}$$
> Here $\mathbf r(t)$ is the curve, $\mathbf r'$ and $\mathbf r''$ its first and second derivatives in $t$, $s$ is arc length, $\mathbf T$, $\mathbf N$, $\mathbf B$ are the unit tangent, principal unit normal and binormal, and $\kappa$ is the curvature.

Which curvature formula to use:

- **Graph $y = f(x)$:** Formula 11, always.
- **Need $\mathbf T$ and $\mathbf N$ anyway** (e.g. TNB questions): Formula 9 comes for free once you have $\mathbf T'$.
- **Otherwise:** Theorem 10. It needs only $\mathbf r'$, $\mathbf r''$ and one cross product. For a plane curve, add a zero $z$-component (Exercise 40 gives the resulting formula).

**Where this goes next.** Section 13.4 rewrites acceleration as $\mathbf a = v'\,\mathbf T + \kappa v^2\,\mathbf N$, which is why curvature appears in road and railway design (banking angles, transition curves — see Exercise 60) and in the physics of circular motion. The exercises introduce **torsion** $\tau$, which measures how fast the osculating plane twists, and the Frenet–Serret formulas that tie $\mathbf T, \mathbf N, \mathbf B, \kappa, \tau$ together: a curve is determined, up to position, by its curvature and torsion as functions of arc length.

---

*End of Unit 1 of Section 13.3. Unit 2 covers the exercises (1–60).*
