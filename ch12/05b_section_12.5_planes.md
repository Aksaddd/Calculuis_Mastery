# Section 12.5 — Equations of Lines and Planes: Planes

*Covers pp. 797–801 of the book (PDF pp. 825–829). This unit describes a plane by a point and a normal vector, turns that into a linear equation in $x, y, z$, and then uses the dot and cross products to find planes through three points, where lines meet planes, angles between planes, lines of intersection, and distances (point to plane, plane to plane, skew line to skew line). Examples 4–10, Figures 6–12.*

---

## A point and a normal vector

A single vector *parallel* to a plane cannot tell you how the plane is tilted: infinitely many planes through a point contain a given direction. A vector *perpendicular* to the plane, on the other hand, fixes the tilt completely. So a plane is determined by

- a point $P_0(x_0, y_0, z_0)$ in the plane, and
- a nonzero vector $\mathbf n$ orthogonal to the plane, called a **normal vector**.

Let $P(x, y, z)$ be any point of the plane, with position vector $\mathbf r$, and let $\mathbf r_0$ be the position vector of $P_0$. Then $\mathbf r - \mathbf r_0$ is the vector $\overrightarrow{P_0P}$, which lies in the plane. A normal vector is orthogonal to every vector in the plane, so by Section 12.3 its dot product with $\mathbf r - \mathbf r_0$ is zero.

> **Vector equation of a plane (5) and (6).**
> $$\mathbf n \cdot (\mathbf r - \mathbf r_0) = 0 \qquad\text{or equivalently}\qquad \mathbf n \cdot \mathbf r = \mathbf n \cdot \mathbf r_0$$
> $\mathbf n$ is a normal vector, $\mathbf r_0$ is the position vector of a known point $P_0$ of the plane, and $\mathbf r$ is the position vector of a general point $P$; the plane is the set of all $P$ satisfying the equation.

> **Figure 6 — Point-normal description of a plane.** A plane through $P_0(x_0, y_0, z_0)$ and $P(x, y, z)$. From the origin $O$ run the position vectors $\mathbf r_0$ and $\mathbf r$; the vector $\mathbf r - \mathbf r_0$ lies in the plane from $P_0$ to $P$; the normal $\mathbf n$ stands up from $P_0$, perpendicular to the plane.

```plot
{ "type": "3d", "title": "Figure 6 — n is orthogonal to r − r₀", "width": 460, "height": 380,
  "box": {"x": [0, 4], "y": [0, 4], "z": [0, 4]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "2 + 0.15*(x - 2) - 0.1*(y - 2)", "x": [0.8, 3.5], "y": [0.8, 3.5], "grid": 8, "color": "#c9d6e8"}],
  "vectors3d": [
    {"from": [0, 0, 0], "to": [2.8, 2.6, 2.06], "label": "r₀", "color": "#1f6fb2"},
    {"from": [0, 0, 0], "to": [1.2, 1.4, 1.94], "label": "r", "color": "#1f6fb2"},
    {"from": [2.8, 2.6, 2.06], "to": [1.2, 1.4, 1.94], "label": "r − r₀", "color": "#24603a"},
    {"from": [2.8, 2.6, 2.06], "to": [2.65, 2.7, 3.36], "label": "n", "color": "#2f8f4a"}
  ],
  "points3d": [{"at": [2.8, 2.6, 2.06], "label": "P₀"}, {"at": [1.2, 1.4, 1.94], "label": "P"}] }
```

To get a scalar equation, write $\mathbf n = \langle a, b, c\rangle$, $\mathbf r = \langle x, y, z\rangle$, $\mathbf r_0 = \langle x_0, y_0, z_0\rangle$. Equation (5) becomes $\langle a, b, c\rangle\cdot\langle x - x_0, y - y_0, z - z_0\rangle = 0$, that is:

> **Scalar equation of a plane (7).**
> $$a(x - x_0) + b(y - y_0) + c(z - z_0) = 0$$
> $(x_0, y_0, z_0)$ is a point of the plane, $\langle a, b, c\rangle$ is a normal vector, and $(x, y, z)$ is a general point of the plane.

Compare with the line: a line needs a *direction along* it, a plane needs a *direction across* it. Mixing these up (using a normal as a line's direction or vice versa) is the most common error in this section.

### Example 4 — Plane from a point and a normal; intercepts

Find an equation of the plane through $(2, 4, -1)$ with normal vector $\mathbf n = \langle 2, 3, 4\rangle$. Find the intercepts and sketch the plane.

*Solution.* Put $a = 2$, $b = 3$, $c = 4$, $x_0 = 2$, $y_0 = 4$, $z_0 = -1$ in (7):
$$2(x - 2) + 3(y - 4) + 4(z + 1) = 0 .$$
Expanding, $2x - 4 + 3y - 12 + 4z + 4 = 0$, so
$$2x + 3y + 4z = 12 .$$
For the $x$-intercept set $y = z = 0$: $2x = 12$, $x = 6$. Setting $x = z = 0$ gives $3y = 12$, so the $y$-intercept is $4$; setting $x = y = 0$ gives $4z = 12$, so the $z$-intercept is $3$. Joining $(6, 0, 0)$, $(0, 4, 0)$ and $(0, 0, 3)$ gives the triangular piece of the plane in the first octant, which is the standard way to sketch a plane.

> **Figure 7 — The plane $2x + 3y + 4z = 12$.** The triangle in the first octant with vertices $(6, 0, 0)$, $(0, 4, 0)$, $(0, 0, 3)$, shaded as the visible portion of the plane.

```plot
{ "type": "3d", "title": "Figure 7 — 2x + 3y + 4z = 12 in the first octant", "width": 460, "height": 380,
  "box": {"x": [0, 6], "y": [0, 5], "z": [0, 4]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "6*(1 - u)", "y": "4*u*(1 - v)", "z": "3*u*v", "u": [0, 1], "v": [0, 1], "grid": 12, "color": "#5b8fd1"}],
  "points3d": [{"at": [6, 0, 0], "label": "(6, 0, 0)"}, {"at": [0, 4, 0], "label": "(0, 4, 0)"}, {"at": [0, 0, 3], "label": "(0, 0, 3)"}] }
```

## Linear equations are planes

Collecting terms in (7) as in Example 4 always gives the form

> **Linear equation of a plane (8).**
> $$ax + by + cz + d = 0, \qquad d = -(ax_0 + by_0 + cz_0)$$
> $a, b, c$ are the components of a normal vector, $d$ is a constant, and $(x_0, y_0, z_0)$ is any point of the plane.

Conversely, whenever $a, b, c$ are not all zero, the equation (8) is a plane with normal $\langle a, b, c\rangle$ (Exercise 77 asks you to prove this). This gives you a superpower: you can *read the normal vector off the coefficients* of any linear equation. The equation $x - 2y + 3z = 1$ is a plane with normal $\langle 1, -2, 3\rangle$, no work required. It is the 3-D cousin of "the line $ax + by = c$ in the plane is perpendicular to $\langle a, b\rangle$", and it generalises to hyperplanes $\mathbf w\cdot\mathbf x = d$ in $n$ dimensions, which is how a linear classifier or a budget constraint splits space in two.

### Example 5 — Plane through three points

Find an equation of the plane through $P(1, 3, 2)$, $Q(3, -1, 6)$ and $R(5, 2, 0)$.

*Solution.* The vectors along two sides of triangle $PQR$ are
$$\mathbf a = \overrightarrow{PQ} = \langle 2, -4, 4\rangle, \qquad \mathbf b = \overrightarrow{PR} = \langle 4, -1, -2\rangle .$$
Both lie in the plane, so their cross product is perpendicular to the plane and can serve as the normal:
$$\mathbf n = \mathbf a\times\mathbf b = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k\\ 2 & -4 & 4\\ 4 & -1 & -2\end{vmatrix} = \big((-4)(-2) - 4(-1)\big)\mathbf i - \big(2(-2) - 4\cdot 4\big)\mathbf j + \big(2(-1) - (-4)(4)\big)\mathbf k = 12\mathbf i + 20\mathbf j + 14\mathbf k .$$
Using the point $P(1, 3, 2)$ in (7):
$$12(x - 1) + 20(y - 3) + 14(z - 2) = 0 .$$
Expanding gives $12x + 20y + 14z = 12 + 60 + 28 = 100$; divide by $2$:
$$6x + 10y + 7z = 50 .$$
Check with $Q$: $18 - 10 + 42 = 50$, and with $R$: $30 + 20 + 0 = 50$. Always do this check; it catches a sign error in the cross product immediately.

> **Figure 8 — The plane of Example 5.** The triangular piece of the plane $6x + 10y + 7z = 50$ with corners $P(1, 3, 2)$, $Q(3, -1, 6)$, $R(5, 2, 0)$.

```plot
{ "type": "3d", "title": "Figure 8 — triangle PQR in the plane 6x + 10y + 7z = 50", "width": 460, "height": 380,
  "box": {"x": [0, 6], "y": [-2, 4], "z": [0, 7]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "1 + 2*u + 2*u*v", "y": "3 - 4*u + 3*u*v", "z": "2 + 4*u - 6*u*v", "u": [0, 1], "v": [0, 1], "grid": 12, "color": "#5b8fd1"}],
  "points3d": [{"at": [1, 3, 2], "label": "P(1, 3, 2)"}, {"at": [3, -1, 6], "label": "Q(3, −1, 6)"}, {"at": [5, 2, 0], "label": "R(5, 2, 0)"}] }
```

## Where a line meets a plane

### Example 6 — Intersection of a line and a plane

Find where the line $x = 2 + 3t$, $y = -4t$, $z = 5 + t$ meets the plane $4x + 5y - 2z = 18$.

*Solution.* A point of the line is on the plane exactly when its coordinates satisfy the plane's equation. Substitute the parametric expressions:
$$4(2 + 3t) + 5(-4t) - 2(5 + t) = 18 .$$
The left side is $8 + 12t - 20t - 10 - 2t = -2 - 10t$, so $-2 - 10t = 18$, giving $-10t = 20$ and $t = -2$. Put $t = -2$ back into the line: $x = 2 + 3(-2) = -4$, $y = -4(-2) = 8$, $z = 5 - 2 = 3$. The intersection point is $(-4, 8, 3)$.

The method always produces one linear equation in $t$. Three outcomes are possible: one solution (the line pierces the plane), no solution (something like $0 = 5$: the line is parallel to the plane and off it), or every $t$ works ($0 = 0$: the line lies in the plane).

## Parallel planes and the angle between planes

Two planes are **parallel** when their normal vectors are parallel. For instance $x + 2y - 3z = 4$ and $2x + 4y - 6z = 3$ have normals $\mathbf n_1 = \langle 1, 2, -3\rangle$ and $\mathbf n_2 = \langle 2, 4, -6\rangle = 2\mathbf n_1$, so they are parallel (and distinct, since doubling the first equation gives right side $8$, not $3$).

If two planes are not parallel they meet in a line, and the **angle between the planes** is defined as the acute angle $\theta$ between their normal vectors.

> **Figure 9 — Angle between two planes.** Two planes meeting along a line, with normal vectors $\mathbf n_1$ and $\mathbf n_2$ drawn from a common point; the angle $\theta$ between the normals equals the angle between the planes.

```plot
{ "type": "3d", "title": "Figure 9 — the angle between planes is the angle between normals", "width": 460, "height": 380,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-1, 3]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [
    {"fn": "0", "x": [-2, 2], "y": [-2, 2], "grid": 8, "color": "#c9d6e8"},
    {"fn": "0.9*x", "x": [-1, 2], "y": [-2, 2], "grid": 8, "color": "#e8cfc9"}
  ],
  "vectors3d": [
    {"from": [0, 0, 0], "to": [0, 0, 2], "label": "n₁", "color": "#1f6fb2"},
    {"from": [0, 0, 0], "to": [-1.34, 0, 1.49], "label": "n₂", "color": "#24603a"}
  ],
  "curves3d": [{"x": "-0.6*sin(t)", "y": "0", "z": "0.6*cos(t)", "t": [0, 0.733], "color": "#555", "width": 1}],
  "points3d": [{"at": [-0.35, 0, 0.9], "label": "θ"}] }
```

### Example 7 — Angle between planes and their line of intersection

(a) Find the angle between the planes $x + y + z = 1$ and $x - 2y + 3z = 1$. (b) Find symmetric equations for their line of intersection $L$.

*Solution.* (a) Read the normals off the coefficients: $\mathbf n_1 = \langle 1, 1, 1\rangle$ and $\mathbf n_2 = \langle 1, -2, 3\rangle$. By Corollary 12.3.6, with $\theta$ the angle between the normals,
$$\cos\theta = \frac{\mathbf n_1\cdot\mathbf n_2}{|\mathbf n_1|\,|\mathbf n_2|} = \frac{1(1) + 1(-2) + 1(3)}{\sqrt{1 + 1 + 1}\,\sqrt{1 + 4 + 9}} = \frac{2}{\sqrt{42}},$$
where $\mathbf n_1\cdot\mathbf n_2$ is the dot product and $|\mathbf n_1|$, $|\mathbf n_2|$ are the lengths of the normals. Hence
$$\theta = \cos^{-1}\!\left(\frac{2}{\sqrt{42}}\right) \approx 72^\circ .$$
(If the dot product came out negative, the normals would make an obtuse angle; the angle between the planes is then its supplement, which is the same as using $|\mathbf n_1\cdot\mathbf n_2|$ in the numerator.)

(b) A line needs a point and a direction.

*A point on $L$:* any point satisfying both equations. A convenient choice is where $L$ crosses the $xy$-plane: set $z = 0$, giving $x + y = 1$ and $x - 2y = 1$. Subtracting, $3y = 0$, so $y = 0$ and $x = 1$. Thus $(1, 0, 0)$ lies on $L$.

*A direction:* $L$ lies in both planes, so it is perpendicular to both normals. The cross product of the normals is perpendicular to both, hence parallel to $L$:
$$\mathbf v = \mathbf n_1\times\mathbf n_2 = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k\\ 1 & 1 & 1\\ 1 & -2 & 3\end{vmatrix} = \big(3 - (-2)\big)\mathbf i - (3 - 1)\mathbf j + (-2 - 1)\mathbf k = 5\mathbf i - 2\mathbf j - 3\mathbf k .$$
So the symmetric equations of $L$ are
$$\frac{x - 1}{5} = \frac{y}{-2} = \frac{z}{-3}.$$

Another route: solve the two plane equations for two of the variables in terms of the third, and let the third be the parameter.

> **Figure 10 — The planes of Example 7.** The planes $x + y + z = 1$ and $x - 2y + 3z = 1$ drawn over $-2 \le x \le 2$, $-2 \le y \le 2$ (with $z$ from about $-4$ to $6$), and their line of intersection $L$ through $(1, 0, 0)$ with direction $\langle 5, -2, -3\rangle$.

```plot
{ "type": "3d", "title": "Figure 10 — x + y + z = 1, x − 2y + 3z = 1 and their line L", "width": 480, "height": 400,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-4, 6]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [
    {"fn": "1 - x - y", "x": [-2, 2], "y": [-2, 2], "grid": 10, "color": "#5b8fd1"},
    {"fn": "(1 - x + 2*y)/3", "x": [-2, 2], "y": [-2, 2], "grid": 10, "color": "#d18a5b"}
  ],
  "curves3d": [{"x": "1 + 5*t", "y": "-2*t", "z": "-3*t", "t": [-0.6, 0.2], "color": "#000", "width": 2.5}],
  "points3d": [{"at": [1, 0, 0], "label": "(1, 0, 0)"}, {"at": [-2, 1.2, 1.8], "label": "L"}] }
```

> **Note.** A linear equation in $x, y, z$ is a plane, and two nonparallel planes meet in a line. So a *pair* of linear equations
> $$a_1x + b_1y + c_1z + d_1 = 0, \qquad a_2x + b_2y + c_2z + d_2 = 0$$
> (with $a_i, b_i, c_i, d_i$ constants and the normals $\langle a_1, b_1, c_1\rangle$, $\langle a_2, b_2, c_2\rangle$ not parallel) describes a line: the set of points lying on both planes.

Symmetric equations are a pair of this kind. In Example 7 the line $L$ was presented as the intersection of $x + y + z = 1$ and $x - 2y + 3z = 1$, but its symmetric equations split into
$$\frac{x - 1}{5} = \frac{y}{-2} \qquad\text{and}\qquad \frac{y}{-2} = \frac{z}{-3},$$
two more linear equations. They show $L$ as the intersection of two *different* planes, the first containing the $z$-direction (no $z$ appears) and the second containing the $x$-direction (no $x$ appears). In general the symmetric equations
$$\frac{x - x_0}{a} = \frac{y - y_0}{b} = \frac{z - z_0}{c}$$
(point $(x_0, y_0, z_0)$, direction numbers $a, b, c$) exhibit the line as the intersection of the planes
$$\frac{x - x_0}{a} = \frac{y - y_0}{b} \qquad\text{and}\qquad \frac{y - y_0}{b} = \frac{z - z_0}{c}.$$
A line lies in infinitely many planes; any two of them pin it down.

> **Figure 11 — $L$ as the intersection of the planes from its symmetric equations.** The vertical plane $\frac{x - 1}{5} = \frac{y}{-2}$ (it contains every vertical line through its trace in the $xy$-plane) and the plane $\frac{y}{-2} = \frac{z}{-3}$, i.e. $z = \tfrac32 y$ (it contains the $x$-axis), drawn for $-1 \le x \le 2$, $-2 \le y \le 1$, $-2 \le z \le 2$; the line $L$ is where they cross.

```plot
{ "type": "3d", "title": "Figure 11 — (x − 1)/5 = y/(−2) and y/(−2) = z/(−3) meet in L", "width": 480, "height": 400,
  "box": {"x": [-1, 2], "y": [-2, 1], "z": [-2, 2]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "1 + 5*u", "y": "-2*u", "z": "v", "u": [-0.4, 0.2], "v": [-2, 2], "grid": 10, "color": "#5b8fd1"},
    {"x": "u", "y": "v", "z": "1.5*v", "u": [-1, 2], "v": [-1.33, 1], "grid": 10, "color": "#d18a5b"}
  ],
  "curves3d": [{"x": "1 + 5*t", "y": "-2*t", "z": "-3*t", "t": [-0.33, 0.2], "color": "#000", "width": 2.5}],
  "points3d": [{"at": [2, -0.4, -0.6], "label": "L"}] }
```

## Distances

### Example 8 — Distance from a point to a plane

Find a formula for the distance $D$ from the point $P_1(x_1, y_1, z_1)$ to the plane $ax + by + cz + d = 0$.

*Solution.* Pick any point $P_0(x_0, y_0, z_0)$ in the plane and let $\mathbf b = \overrightarrow{P_0P_1} = \langle x_1 - x_0, y_1 - y_0, z_1 - z_0\rangle$. The shortest path from $P_1$ to the plane runs along the normal direction, so $D$ is the length of the component of $\mathbf b$ along $\mathbf n = \langle a, b, c\rangle$, i.e. the absolute value of the scalar projection of Section 12.3:
$$D = \left|\operatorname{comp}_{\mathbf n}\mathbf b\right| = \frac{|\mathbf n\cdot\mathbf b|}{|\mathbf n|} = \frac{|a(x_1 - x_0) + b(y_1 - y_0) + c(z_1 - z_0)|}{\sqrt{a^2 + b^2 + c^2}} = \frac{|(ax_1 + by_1 + cz_1) - (ax_0 + by_0 + cz_0)|}{\sqrt{a^2 + b^2 + c^2}} .$$
Because $P_0$ is in the plane, $ax_0 + by_0 + cz_0 + d = 0$, i.e. $-(ax_0 + by_0 + cz_0) = d$. Substituting gives the formula.

> **Distance from a point to a plane (9).**
> $$D = \frac{|ax_1 + by_1 + cz_1 + d|}{\sqrt{a^2 + b^2 + c^2}}$$
> $D$ is the distance, $(x_1, y_1, z_1)$ is the point, and $a, b, c, d$ are the coefficients of the plane written as $ax + by + cz + d = 0$ (so $\langle a, b, c\rangle$ is its normal).

In words: plug the point into the left side of the plane's equation (written with $0$ on the right), take the absolute value, and divide by the length of the normal. The sign you strip off is informative too: it says which side of the plane the point is on, exactly the quantity a linear classifier thresholds. Remember to move everything to one side first; with $2x + 3y = 7$ the value of $d$ is $-7$, not $7$.

> **Figure 12 — Distance from $P_1$ to a plane.** A plane containing $P_0$; the point $P_1$ above it; the vector $\mathbf b$ from $P_0$ to $P_1$; the normal $\mathbf n$ at $P_0$; the angle $\theta$ between $\mathbf b$ and $\mathbf n$; and the perpendicular segment of length $D$ dropped from $P_1$ to the plane, so that $D = |\mathbf b|\,|\cos\theta|$.

```plot
{ "type": "3d", "title": "Figure 12 — D = |comp_n b|", "width": 460, "height": 380,
  "box": {"x": [0, 4], "y": [0, 4], "z": [0, 3]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "0.5", "x": [0, 4], "y": [0, 4], "grid": 8, "color": "#c9d6e8"}],
  "vectors3d": [
    {"from": [1, 1, 0.5], "to": [3, 3, 2.5], "label": "b", "color": "#24603a"},
    {"from": [1, 1, 0.5], "to": [1, 1, 1.7], "label": "n", "color": "#2f8f4a"}
  ],
  "curves3d": [{"x": "3", "y": "3", "z": "0.5 + 2*t", "t": [0, 1], "color": "#1f6fb2", "width": 1.5, "dash": "4 4"}],
  "points3d": [{"at": [1, 1, 0.5], "label": "P₀"}, {"at": [3, 3, 2.5], "label": "P₁"}, {"at": [3, 3, 1.5], "label": "D"}, {"at": [1.3, 1.3, 1.2], "label": "θ"}] }
```

### Example 9 — Distance between parallel planes

Find the distance between the parallel planes $10x + 2y - 2z = 5$ and $5x + y - z = 1$.

*Solution.* First confirm they are parallel: the normals $\langle 10, 2, -2\rangle$ and $\langle 5, 1, -1\rangle$ are multiples of each other. Parallel planes are a constant distance apart, so pick any point on one and measure its distance to the other. Setting $y = z = 0$ in the first equation gives $10x = 5$, so $\left(\tfrac12, 0, 0\right)$ is on the first plane. Write the second plane as $5x + y - z - 1 = 0$ and apply Formula 9:
$$D = \frac{\left|5\left(\tfrac12\right) + 1(0) - 1(0) - 1\right|}{\sqrt{5^2 + 1^2 + (-1)^2}} = \frac{\tfrac32}{\sqrt{27}} = \frac{3/2}{3\sqrt3} = \frac{1}{2\sqrt3} = \frac{\sqrt3}{6}.$$
The planes are $\sqrt3/6 \approx 0.29$ apart.

### Example 10 — Distance between skew lines

The lines $L_1$: $x = 1 + t$, $y = -2 + 3t$, $z = 4 - t$ and $L_2$: $x = 2s$, $y = 3 + s$, $z = -3 + 4s$ were shown to be skew in Example 3. Find the distance between them.

*Solution.* Two skew lines always lie in a pair of parallel planes $P_1 \supset L_1$ and $P_2 \supset L_2$, and the distance between the lines equals the distance between those planes, which we can compute as in Example 9.

*Common normal:* it must be perpendicular to both directions, $\mathbf v_1 = \langle 1, 3, -1\rangle$ and $\mathbf v_2 = \langle 2, 1, 4\rangle$, so take the cross product:
$$\mathbf n = \mathbf v_1\times\mathbf v_2 = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k\\ 1 & 3 & -1\\ 2 & 1 & 4\end{vmatrix} = \big(12 - (-1)\big)\mathbf i - \big(4 - (-2)\big)\mathbf j + (1 - 6)\mathbf k = 13\mathbf i - 6\mathbf j - 5\mathbf k .$$

*Plane $P_2$:* $s = 0$ gives the point $(0, 3, -3)$ on $L_2$, so
$$13(x - 0) - 6(y - 3) - 5(z + 3) = 0, \qquad\text{i.e.}\qquad 13x - 6y - 5z + 3 = 0 .$$

*A point of $P_1$:* $t = 0$ gives $(1, -2, 4)$ on $L_1$. By Formula 9,
$$D = \frac{|13(1) - 6(-2) - 5(4) + 3|}{\sqrt{13^2 + (-6)^2 + (-5)^2}} = \frac{|13 + 12 - 20 + 3|}{\sqrt{230}} = \frac{8}{\sqrt{230}} \approx 0.53 .$$

Notice the compact recipe hidden here: for skew lines with directions $\mathbf v_1, \mathbf v_2$ and points $Q_1 \in L_1$, $Q_2 \in L_2$, the distance is $\dfrac{|(\mathbf v_1\times\mathbf v_2)\cdot\overrightarrow{Q_2Q_1}|}{|\mathbf v_1\times\mathbf v_2|}$, a scalar triple product (Section 12.4) divided by an area. It is the height of the parallelepiped spanned by $\mathbf v_1$, $\mathbf v_2$ and $\overrightarrow{Q_2Q_1}$.

---

*End of Unit 2 of Section 12.5. Unit 3 lists Exercises 1–78 and the Laboratory Project "Putting 3D in Perspective".*
