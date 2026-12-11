# Section 14.8 — Lagrange Multipliers: One Constraint

*Covers pp. 934–938 of the book (PDF pp. 962–966). Why the extreme values of $f$ on a constraint curve or surface occur where $\nabla f$ is parallel to $\nabla g$, the Method of Lagrange Multipliers, and Examples 1–4.*

---

## The problem: optimizing with a side condition

In Example 6 of Section 14.7 you maximized the volume $V = xyz$ of an open-topped box under the side condition $2xz + 2yz + xy = 12$ (total surface area $12\ \text{m}^2$). The technique there was substitution: solve the constraint for $z$, plug into $V$, and run the two-variable critical-point machinery. That works when the constraint is easy to solve, but it is clumsy, it breaks the symmetry of the problem, and for many constraints (say $x^3 + y^3 = 16$) solving for one variable is unpleasant or impossible.

Lagrange's method attacks the general problem directly:

> maximize or minimize $f(x, y, z)$ subject to a constraint (side condition) $g(x, y, z) = k$.

Here $f$ is the **objective function** (the quantity you care about), $g$ is the **constraint function**, and $k$ is a constant; the admissible points are exactly the points of the level set $g = k$.

The geometry is cleanest with two variables, so start there: find the extreme values of $f(x, y)$ when the point $(x, y)$ is forced to lie on the level curve $g(x, y) = k$.

## The geometric idea

Draw the constraint curve $g(x, y) = k$ together with a family of level curves $f(x, y) = c$ for increasing values of $c$ (Stewart uses $c = 7, 8, 9, 10, 11$). Maximizing $f$ on the constraint means finding the **largest** $c$ for which the level curve $f = c$ still meets the curve $g = k$.

Picture sliding through the level curves of $f$ in the direction of increasing $c$. As long as $f = c$ *crosses* $g = k$ transversally, there are constraint points on both sides of that level curve, so you can push $c$ a little higher and still meet the constraint. The sliding stops exactly when the two curves **just touch**, that is, when they share a tangent line. At a point of tangency the normal lines coincide, and since gradients are normal to level curves (Section 14.6), the gradient vectors are parallel:

$$\nabla f(x_0, y_0) = \lambda\, \nabla g(x_0, y_0) \quad \text{for some scalar } \lambda.$$

Here $(x_0, y_0)$ is the touching point and $\lambda$ (lambda) is the proportionality constant between the two gradients.

> **Figure 1 — Level curves of $f$ against a constraint curve.** In the $xy$-plane (first quadrant) a single constraint curve labelled $g(x, y) = k$ is drawn together with five level curves labelled $f(x, y) = 7, 8, 9, 10, 11$, stacked one beyond the other. The constraint curve crosses the lower level curves twice, touches one of them at a single point $(x_0, y_0)$, and misses the higher ones. The touching level gives the constrained maximum. (The plot below is an illustrative instance with $f = xy$ and constraint $x + y = 6$, which touches $f = 9$ at $(3, 3)$.)

```plot
{ "title": "Figure 1 — level curves f = c touching the constraint g = k", "width": 480, "height": 340,
  "xRange": [0, 7], "yRange": [0, 7], "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "7/x",  "domain": [1, 7], "color": "#7a8597", "label": "f = 7"},
    {"fn": "8/x",  "domain": [1.15, 7], "color": "#7a8597", "label": "f = 8"},
    {"fn": "9/x",  "domain": [1.3, 7], "color": "#b04a2f", "width": 2.5, "label": "f = 9"},
    {"fn": "10/x", "domain": [1.45, 7], "color": "#7a8597", "label": "f = 10"},
    {"fn": "11/x", "domain": [1.6, 7], "color": "#7a8597", "label": "f = 11"},
    {"fn": "6 - x", "domain": [0, 6], "color": "#1f6fb2", "width": 2.5, "label": "g(x, y) = k"}
  ],
  "points": [{"x": 3, "y": 3, "label": "(x₀, y₀)"}],
  "arrows": [{"from": [3, 3], "to": [3.9, 3.9], "color": "#2a8a4a", "label": "∇f ∥ ∇g"}] }
```

The same argument works one dimension up. To optimize $f(x, y, z)$ on the level surface $S$: $g(x, y, z) = k$, you look at the level **surfaces** $f(x, y, z) = c$; at the extreme value $c = f(x_0, y_0, z_0)$ the level surface of $f$ is tangent to $S$, so again the two gradient vectors are parallel.

## Making the argument precise

The tangency picture is persuasive but informal. Here is the rigorous version, which uses nothing more than the Chain Rule.

Suppose $f$ has an extreme value (restricted to $S$) at $P(x_0, y_0, z_0)$ on $S$. Take **any** curve $C$ lying in $S$ and passing through $P$, with vector equation $\mathbf r(t) = \langle x(t), y(t), z(t) \rangle$ and $\mathbf r(t_0) = \langle x_0, y_0, z_0 \rangle$. Define

$$h(t) = f(x(t), y(t), z(t)),$$

the values of $f$ seen by a traveller moving along $C$. Since $f$ is extreme at $P$ among all points of $S$, it is in particular extreme among the points of $C$, so $h$ has an extreme at $t_0$ and $h'(t_0) = 0$. By the Chain Rule,

$$0 = h'(t_0) = f_x\, x'(t_0) + f_y\, y'(t_0) + f_z\, z'(t_0) = \nabla f(x_0, y_0, z_0) \cdot \mathbf r'(t_0),$$

with all partials evaluated at $(x_0, y_0, z_0)$. So $\nabla f(P)$ is orthogonal to the tangent vector $\mathbf r'(t_0)$ of **every** curve in $S$ through $P$; that is, $\nabla f(P)$ is perpendicular to the tangent plane of $S$ at $P$.

But Section 14.6 (Equation 14.6.18) already showed that $\nabla g(P)$ is orthogonal to every such $\mathbf r'(t_0)$ too: it is the normal vector of the level surface $g = k$. Two vectors both perpendicular to the same plane are parallel. Hence, provided $\nabla g(x_0, y_0, z_0) \ne \mathbf 0$, there is a number $\lambda$ with

> **Equation (1) — the Lagrange condition.**
> $$\nabla f(x_0, y_0, z_0) = \lambda\, \nabla g(x_0, y_0, z_0)$$
> Here $f$ is the objective function, $g$ the constraint function, $(x_0, y_0, z_0)$ the point on $g = k$ where $f$ is extreme, and $\lambda$ is a scalar called a **Lagrange multiplier**.

> **Note — the name.** Lagrange multipliers are named after Joseph-Louis Lagrange (1736–1813), the French-Italian mathematician; a biographical sketch appears on page 283.

Why do we need $\nabla g \ne \mathbf 0$? If $\nabla g(P) = \mathbf 0$, the surface may have no well-defined tangent plane at $P$ (a cusp or a crossing), and the "both are normal, hence parallel" step collapses. Exercise 21 is a concrete case where the true minimum sits at such a point and the method misses it.

## The Method of Lagrange Multipliers

> **Method of Lagrange Multipliers.** Goal: the maximum and minimum of $f(x, y, z)$ on the constraint surface $g(x, y, z) = k$. Hypotheses: these extreme values exist, and $\nabla g \ne \mathbf 0$ at every point of $g = k$.
>
> **(a)** Solve for every $(x, y, z, \lambda)$ satisfying
> $$\nabla f(x, y, z) = \lambda\, \nabla g(x, y, z) \qquad \text{and} \qquad g(x, y, z) = k.$$
> **(b)** Compute $f$ at each point $(x, y, z)$ found in (a). The biggest value obtained is the maximum of $f$ on the constraint; the smallest is the minimum.

> **Note — checking the hypothesis.** The derivation assumed $\nabla g \ne \mathbf 0$. In each example of this section you can verify that $\nabla g \ne \mathbf 0$ at every point of the constraint set $g = k$. Exercise 21 shows what goes wrong when this fails.

Written out in components, step (a) is the system

$$f_x = \lambda g_x \qquad f_y = \lambda g_y \qquad f_z = \lambda g_z \qquad g(x, y, z) = k,$$

four equations in the four unknowns $x, y, z, \lambda$. You usually do **not** need the actual value of $\lambda$; it is a bookkeeping device that you eliminate on the way to $x, y, z$.

Two remarks worth absorbing now:

- **The method finds candidates, not answers.** Step (a) is a necessary condition, exactly like $f'(x) = 0$ in one variable. Step (b) sorts the candidates. That sorting is only legitimate when you already know the extremes **exist**, which is guaranteed if the constraint set is closed and bounded (a circle, a sphere, an ellipse) by the Extreme Value Theorem. For unbounded constraints (like $xy = 1$ in Exercise 3) you must argue separately which candidate is a max or min, or that one of them does not exist.
- **What $\lambda$ means.** In economics and operations research, $\lambda$ is the *shadow price* of the constraint: it measures how fast the optimal value of $f$ changes as you relax $k$, i.e. $\lambda = dM/dk$ where $M(k)$ is the optimal value. In a budget problem (Exercise 23) $\lambda$ is the extra output one more dollar buys; in portfolio optimization it is the marginal return per unit of extra risk allowance. This interpretation is not in Stewart's section, but it is the reason Lagrange multipliers dominate applied optimization.

### Two variables

For $f(x, y)$ subject to $g(x, y) = k$ the procedure is identical with one fewer coordinate: look for $x, y, \lambda$ with

$$\nabla f(x, y) = \lambda\, \nabla g(x, y) \qquad \text{and} \qquad g(x, y) = k,$$

which is three equations in three unknowns:

$$f_x = \lambda g_x \qquad f_y = \lambda g_y \qquad g(x, y) = k.$$

---

### Example 1 — The open box revisited

A rectangular box with no lid is to be made from $12\ \text{m}^2$ of cardboard. Find the maximum volume of such a box.

*Solution.* Let $x$, $y$, $z$ be the length, width and height of the box in metres (exactly as in Example 6 of Section 14.7). We maximize

$$V = xyz$$

subject to the surface-area constraint (bottom $xy$, two sides $2xz$, front and back $2yz$)

$$g(x, y, z) = 2xz + 2yz + xy = 12.$$

The Lagrange conditions $\nabla V = \lambda \nabla g$, $g = 12$ read $V_x = \lambda g_x$, $V_y = \lambda g_y$, $V_z = \lambda g_z$, $2xz + 2yz + xy = 12$. Computing the partials ($V_x = yz$, $g_x = 2z + y$, and so on), they become

> **Equations (2)–(5).**
> $$\text{(2)}\ \ yz = \lambda(2z + y) \qquad \text{(3)}\ \ xz = \lambda(2z + x) \qquad \text{(4)}\ \ xy = \lambda(2x + 2y) \qquad \text{(5)}\ \ 2xz + 2yz + xy = 12$$

No algorithm solves every such system; you look for structure. Here the left sides $yz$, $xz$, $xy$ are each missing one variable, so multiply (2) by $x$, (3) by $y$, (4) by $z$ to make all three left sides equal to $xyz$:

> **Equations (6)–(8).**
> $$\text{(6)}\ \ xyz = \lambda(2xz + xy) \qquad \text{(7)}\ \ xyz = \lambda(2yz + xy) \qquad \text{(8)}\ \ xyz = \lambda(2xz + 2yz)$$

> **Note — another route.** You could instead solve each of (2), (3), (4) for $\lambda$ and set the resulting expressions equal. Same answer, different algebra; choose whichever looks cleaner.

First, $\lambda \ne 0$: if $\lambda = 0$, then (2)–(4) give $yz = xz = xy = 0$, and (5) would say $0 = 12$. Dividing is therefore safe. Equating (6) and (7) and cancelling $\lambda$:

$$2xz + xy = 2yz + xy \;\Longrightarrow\; xz = yz.$$

Since $z \ne 0$ (a box of height $0$ has volume $0$, certainly not the max), $x = y$. Equating (7) and (8):

$$2yz + xy = 2xz + 2yz \;\Longrightarrow\; xy = 2xz,$$

and since $x \ne 0$, $y = 2z$. So $x = y = 2z$. Substituting into (5):

$$2(2z)z + 2(2z)z + (2z)(2z) = 4z^2 + 4z^2 + 4z^2 = 12z^2 = 12 \;\Longrightarrow\; z^2 = 1.$$

All dimensions are positive, so $z = 1$, $x = 2$, $y = 2$, and the maximum volume is $V = 2 \cdot 2 \cdot 1 = 4\ \text{m}^3$, in agreement with Section 14.7.

Notice the payoff of the symmetric approach: you never had to solve for $z$ as a messy fraction in $x$ and $y$. The structure $x = y = 2z$ also has a meaning: an open box is optimal when it is square-based and half as tall as it is wide, because the missing lid makes height "cheaper" than base in the area budget.

---

### Example 2 — Extremes of $x^2 + 2y^2$ on the unit circle

Find the extreme values of $f(x, y) = x^2 + 2y^2$ on the circle $x^2 + y^2 = 1$.

*Solution.* The constraint is $g(x, y) = x^2 + y^2 = 1$. The conditions $\nabla f = \lambda \nabla g$, $g = 1$ are $f_x = \lambda g_x$, $f_y = \lambda g_y$, $g(x, y) = 1$, that is

> **Equations (9)–(11).**
> $$\text{(9)}\ \ 2x = 2x\lambda \qquad \text{(10)}\ \ 4y = 2y\lambda \qquad \text{(11)}\ \ x^2 + y^2 = 1$$

Equation (9) says $2x(1 - \lambda) = 0$, so **either** $x = 0$ **or** $\lambda = 1$. (Do not divide by $x$: that would silently throw away the case $x = 0$, a classic way to lose solutions.)

- If $x = 0$: (11) gives $y = \pm 1$.
- If $\lambda = 1$: (10) becomes $4y = 2y$, so $y = 0$, and (11) gives $x = \pm 1$.

The candidates are $(0, 1)$, $(0, -1)$, $(1, 0)$, $(-1, 0)$, where

$$f(0, 1) = 2 \qquad f(0, -1) = 2 \qquad f(1, 0) = 1 \qquad f(-1, 0) = 1.$$

The circle is closed and bounded, so the extremes exist and are among these values: the maximum of $f$ on the circle is $f(0, \pm 1) = 2$ and the minimum is $f(\pm 1, 0) = 1$.

> **Note — the 3D picture.** Geometrically, Example 2 asks for the highest and lowest points on the space curve $C$ that lies on the paraboloid $z = x^2 + 2y^2$ directly above the constraint circle $x^2 + y^2 = 1$ (Figure 2).

> **Figure 2 — The curve $C$ on the paraboloid above the unit circle.** A 3D view with axes $x$, $y$, $z$. The elliptic paraboloid $z = x^2 + 2y^2$ opens upward from the origin. In the $xy$-plane the unit circle $x^2 + y^2 = 1$ is drawn; directly above it, on the paraboloid, is the closed curve $C$, whose height $z = 1 + y^2$ oscillates between $1$ (above $(\pm 1, 0)$) and $2$ (above $(0, \pm 1)$).

```plot
{ "type": "3d", "title": "Figure 2 — z = x² + 2y² and the curve C above x² + y² = 1", "width": 480, "height": 400,
  "box": {"x": [-1.4, 1.4], "y": [-1.4, 1.4], "z": [0, 3.5]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "u*cos(v)", "y": "u*sin(v)", "z": "u*u*(cos(v)^2 + 2*sin(v)^2)", "u": [0, 1.3], "v": [0, 6.2832], "grid": 24, "color": "#d9a441"}],
  "curves3d": [
    {"x": "cos(t)", "y": "sin(t)", "z": "1 + sin(t)^2", "t": [0, 6.2832], "color": "#b04a2f"},
    {"x": "cos(t)", "y": "sin(t)", "z": "0", "t": [0, 6.2832], "color": "#1f6fb2"}
  ],
  "points3d": [{"at": [0, 1, 2], "label": "max 2"}, {"at": [1, 0, 1], "label": "min 1"}] }
```

> **Note — the 2D picture (Figure 3).** The extreme values of $f(x, y) = x^2 + 2y^2$ correspond to the level curves of $f$ that touch the circle $x^2 + y^2 = 1$.

> **Figure 3 — Level curves of $x^2 + 2y^2$ touching the unit circle.** In the $xy$-plane the unit circle is drawn together with several ellipses $x^2 + 2y^2 = c$. The ellipse $x^2 + 2y^2 = 1$ (semi-axes $1$ and $1/\sqrt2$) touches the circle from inside at $(\pm 1, 0)$; the ellipse $x^2 + 2y^2 = 2$ (semi-axes $\sqrt2$ and $1$) touches it from outside at $(0, \pm 1)$. Ellipses with $1 < c < 2$ cross the circle at four points.

```plot
{ "title": "Figure 3 — x² + y² = 1 and level curves x² + 2y² = c", "width": 460, "height": 360,
  "xRange": [-1.8, 1.8], "yRange": [-1.4, 1.4], "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 2.5, "label": "x² + y² = 1"},
    {"param": {"x": "sqrt(0.5)*cos(t)", "y": "0.5*sin(t)"}, "t": [0, 6.2832], "color": "#7a8597"},
    {"param": {"x": "cos(t)", "y": "sqrt(0.5)*sin(t)"}, "t": [0, 6.2832], "color": "#b04a2f", "width": 2, "label": "x² + 2y² = 1"},
    {"param": {"x": "sqrt(1.5)*cos(t)", "y": "sqrt(0.75)*sin(t)"}, "t": [0, 6.2832], "color": "#7a8597"},
    {"param": {"x": "sqrt(2)*cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#b04a2f", "width": 2, "label": "x² + 2y² = 2"}
  ],
  "points": [{"x": 1, "y": 0}, {"x": -1, "y": 0}, {"x": 0, "y": 1}, {"x": 0, "y": -1}] }
```

The picture makes the answer obvious after the fact: $f$ penalizes $y$ twice as much as $x$, so on the circle it is smallest where all the "mass" is in $x$ and largest where it is all in $y$.

---

### Example 3 — The same function on the closed disk

Find the extreme values of $f(x, y) = x^2 + 2y^2$ on the disk $x^2 + y^2 \le 1$.

*Solution.* This is the closed-bounded-region procedure (14.7.9): compare $f$ at the interior critical points with the extreme values on the boundary. Since $f_x = 2x$ and $f_y = 4y$, the only critical point is $(0, 0)$. The boundary is the circle of Example 2, where we already know the extremes. Collect the values:

$$f(0, 0) = 0 \qquad f(\pm 1, 0) = 1 \qquad f(0, \pm 1) = 2.$$

So on the disk the maximum is $f(0, \pm 1) = 2$ and the minimum is $f(0, 0) = 0$.

This is the main practical role of Lagrange multipliers in Section 14.7-type problems: they replace the "parametrize the boundary" step. Interior: set $\nabla f = \mathbf 0$. Boundary: set $\nabla f = \lambda \nabla g$. Then compare all values.

---

### Example 4 — Nearest and farthest points on a sphere

Find the points on the sphere $x^2 + y^2 + z^2 = 4$ that are closest to and farthest from the point $(3, 1, -1)$.

*Solution.* The distance from $(x, y, z)$ to $(3, 1, -1)$ is

$$d = \sqrt{(x - 3)^2 + (y - 1)^2 + (z + 1)^2}.$$

Square roots make derivatives ugly, and since $t \mapsto t^2$ is increasing for $t \ge 0$, $d$ and $d^2$ are extreme at the same points. So optimize

$$d^2 = f(x, y, z) = (x - 3)^2 + (y - 1)^2 + (z + 1)^2$$

subject to $g(x, y, z) = x^2 + y^2 + z^2 = 4$. The conditions $\nabla f = \lambda \nabla g$, $g = 4$ are

> **Equations (12)–(15).**
> $$\text{(12)}\ \ 2(x - 3) = 2x\lambda \qquad \text{(13)}\ \ 2(y - 1) = 2y\lambda \qquad \text{(14)}\ \ 2(z + 1) = 2z\lambda \qquad \text{(15)}\ \ x^2 + y^2 + z^2 = 4$$

The efficient strategy: solve each of (12)–(14) for its variable in terms of $\lambda$, then substitute into (15). From (12),

$$x - 3 = x\lambda \;\Longrightarrow\; x(1 - \lambda) = 3 \;\Longrightarrow\; x = \frac{3}{1 - \lambda}.$$

Dividing by $1 - \lambda$ is legal: if $\lambda = 1$, (12) would read $x - 3 = x$, i.e. $-3 = 0$. In the same way (13) and (14) give

$$y = \frac{1}{1 - \lambda} \qquad z = -\frac{1}{1 - \lambda}.$$

Substituting into (15):

$$\frac{3^2}{(1 - \lambda)^2} + \frac{1^2}{(1 - \lambda)^2} + \frac{(-1)^2}{(1 - \lambda)^2} = 4 \;\Longrightarrow\; (1 - \lambda)^2 = \frac{11}{4} \;\Longrightarrow\; 1 - \lambda = \pm\frac{\sqrt{11}}{2},$$

so $\lambda = 1 \mp \dfrac{\sqrt{11}}{2}$. Putting $1 - \lambda = \sqrt{11}/2$ and then $1 - \lambda = -\sqrt{11}/2$ into the formulas for $x, y, z$ gives the two candidates

$$\left( \frac{6}{\sqrt{11}},\ \frac{2}{\sqrt{11}},\ -\frac{2}{\sqrt{11}} \right) \qquad \text{and} \qquad \left( -\frac{6}{\sqrt{11}},\ -\frac{2}{\sqrt{11}},\ \frac{2}{\sqrt{11}} \right).$$

The first lies on the same side of the origin as $(3, 1, -1)$, so $f$ is clearly smaller there. The **closest** point is $\left(6/\sqrt{11},\ 2/\sqrt{11},\ -2/\sqrt{11}\right)$ and the **farthest** is $\left(-6/\sqrt{11},\ -2/\sqrt{11},\ 2/\sqrt{11}\right)$.

> **Note — a calculus-free check (Figure 4).** Stewart asks whether you can find $P$ without calculus. Yes: the nearest point of a sphere centred at the origin to an outside point $Q$ lies on the ray from the origin through $Q$. Here $|Q| = |(3, 1, -1)| = \sqrt{11}$, so $P = \dfrac{2}{\sqrt{11}}(3, 1, -1)$, exactly the Lagrange answer, and the farthest point is $-P$. The Lagrange condition says the same thing: $\nabla f = 2(\mathbf x - Q)$ parallel to $\nabla g = 2\mathbf x$ means $\mathbf x$, $Q$ and the origin are collinear.

> **Figure 4 — The sphere and its nearest point.** A 3D view of the sphere $x^2 + y^2 + z^2 = 4$ (radius $2$, centred at the origin) with axes $x$, $y$, $z$. The external point $(3, 1, -1)$ is marked, and the nearest point $P \approx (1.81, 0.60, -0.60)$ on the sphere is marked on the side facing it; the segment from $(3, 1, -1)$ to $P$ points straight at the centre.

```plot
{ "type": "3d", "title": "Figure 4 — x² + y² + z² = 4 and the point (3, 1, −1)", "width": 480, "height": 420,
  "box": {"x": [-3, 3.5], "y": [-3, 3], "z": [-3, 3]}, "aspect": "equal",
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "2*cos(u)*sin(v)", "y": "2*sin(u)*sin(v)", "z": "2*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 22, "color": "#5b8fd1"}],
  "points3d": [{"at": [3, 1, -1], "label": "(3, 1, −1)"}, {"at": [1.809, 0.603, -0.603], "label": "P"}],
  "vectors3d": [{"from": [3, 1, -1], "to": [1.809, 0.603, -0.603], "color": "#b04a2f"}] }
```

Distance problems are the bread and butter of Lagrange multipliers: in statistics, projecting onto a constraint set is exactly least-squares fitting, and "nearest point on a sphere" is the normalization step that appears whenever you rescale a vector to unit length.

---

*End of Unit 1 of Section 14.8. Unit 2 covers problems with two constraints (Equation 16, Example 5) and the two Applied Projects; Unit 3 is the exercise set.*
