# Chapter 12 — Review

*Covers pp. 812–814 of the book (PDF pp. 840–842). The chapter review: Concept Check (1–19), True-False Quiz (1–18) and Review Exercises (1–38). The review begins partway down p. 812, after the last exercises of Section 12.6, and ends at the foot of p. 814, just before Problems Plus.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

*None of the review items carries a badge. The prompts below are restated in my own words; the numbers and all mathematical data match the book, so you can check against Stewart's answers.*

---

## Concept Check

Each question is followed by a compact answer sheet. Try answering aloud before you read it: the Concept Check is the fastest way to find out which section of Chapter 12 you need to reread.

**1.** How does a vector differ from a scalar?

*Answer sketch.* A scalar is a single real number (a magnitude only: mass, temperature, speed). A vector carries both a magnitude and a direction (displacement, velocity, force). Section 12.2.

**2.** Describe vector addition geometrically and algebraically.

*Answer sketch.* Geometrically: put the tail of $\mathbf{b}$ at the head of $\mathbf{a}$ (Triangle Law), or put both tails together and take the diagonal of the parallelogram (Parallelogram Law). Algebraically: add componentwise,
$$\langle a_1, a_2, a_3\rangle + \langle b_1, b_2, b_3\rangle = \langle a_1 + b_1,\ a_2 + b_2,\ a_3 + b_3\rangle,$$
where $a_i$ and $b_i$ are the $x$-, $y$- and $z$-components of $\mathbf{a}$ and $\mathbf{b}$.

**3.** For a vector $\mathbf{a}$ and a scalar $c$, how does $c\mathbf{a}$ relate to $\mathbf{a}$ geometrically, and how is it computed?

*Answer sketch.* $c\mathbf{a}$ has length $|c|\,|\mathbf{a}|$; it points the same way as $\mathbf{a}$ if $c > 0$, the opposite way if $c < 0$, and is $\mathbf{0}$ if $c = 0$. In components, $c\mathbf{a} = \langle ca_1, ca_2, ca_3\rangle$.

**4.** How do you get the vector from one point to another?

*Answer sketch.* Subtract tail from head: for $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$,
$$\overrightarrow{AB} = \langle x_2 - x_1,\ y_2 - y_1,\ z_2 - z_1\rangle .$$

**5.** How is the dot product $\mathbf{a}\cdot\mathbf{b}$ computed from lengths and angle? From components?

*Answer sketch.*
$$\mathbf{a}\cdot\mathbf{b} = |\mathbf{a}|\,|\mathbf{b}|\cos\theta = a_1b_1 + a_2b_2 + a_3b_3,$$
where $|\mathbf{a}|, |\mathbf{b}|$ are the lengths, $\theta \in [0, \pi]$ is the angle between the vectors, and $a_i, b_i$ are their components. Section 12.3.

**6.** What are dot products good for?

*Answer sketch.* Angles between vectors ($\cos\theta = \mathbf{a}\cdot\mathbf{b}/(|\mathbf{a}||\mathbf{b}|)$), testing orthogonality ($\mathbf{a}\cdot\mathbf{b} = 0$), projections, direction cosines, and work $W = \mathbf{F}\cdot\mathbf{D}$ (force vector $\mathbf{F}$ times displacement vector $\mathbf{D}$). In statistics the same object is the covariance/correlation of centred data vectors.

**7.** Give the scalar and vector projections of $\mathbf{b}$ onto $\mathbf{a}$ and sketch them.

*Answer sketch.*
$$\operatorname{comp}_{\mathbf{a}}\mathbf{b} = \frac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{a}|}, \qquad \operatorname{proj}_{\mathbf{a}}\mathbf{b} = \left(\frac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{a}|}\right)\frac{\mathbf{a}}{|\mathbf{a}|} = \frac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{a}|^2}\,\mathbf{a}.$$
The scalar projection is the signed length of the shadow of $\mathbf{b}$ on the line of $\mathbf{a}$; the vector projection is that shadow as a vector. (Figures 4 and 5 of Section 12.3.)

> **Sketch for Concept Check 7 — the projection of b onto a.** $\mathbf{a} = \langle 4, 0\rangle$ along the $x$-axis, $\mathbf{b} = \langle 2.5, 2\rangle$ from the origin; a dashed perpendicular drops from the head of $\mathbf{b}$ to the line of $\mathbf{a}$; the thick red arrow from the origin to $(2.5, 0)$ is $\operatorname{proj}_{\mathbf{a}}\mathbf{b}$, and its signed length $2.5$ is $\operatorname{comp}_{\mathbf{a}}\mathbf{b}$.

```plot
{ "title": "Projection of b onto a", "width": 420, "height": 260, "xRange": [-0.5, 4.5], "yRange": [-0.5, 2.5],
  "arrows": [{"from": [0, 0], "to": [4, 0], "color": "#1f6fb2", "label": "a"},
             {"from": [0, 0], "to": [2.5, 2], "color": "#2f8f4e", "label": "b"},
             {"from": [0, 0.05], "to": [2.5, 0.05], "color": "#24603a", "label": "proj_a b"}],
  "lines": [{"type": "vertical", "x": 2.5, "color": "#888", "dash": "4 4"}] }
```

**8.** How is $\mathbf{a}\times\mathbf{b}$ found from lengths and angle? From components?

*Answer sketch.* $\mathbf{a}\times\mathbf{b}$ is perpendicular to both $\mathbf{a}$ and $\mathbf{b}$, oriented by the right-hand rule, with $|\mathbf{a}\times\mathbf{b}| = |\mathbf{a}|\,|\mathbf{b}|\sin\theta$ ($\theta$ the angle between them, $0 \le \theta \le \pi$). In components,
$$\mathbf{a}\times\mathbf{b} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k}\\ a_1 & a_2 & a_3\\ b_1 & b_2 & b_3\end{vmatrix} = \langle a_2b_3 - a_3b_2,\ a_3b_1 - a_1b_3,\ a_1b_2 - a_2b_1\rangle .$$

**9.** What are cross products good for?

*Answer sketch.* Building a vector perpendicular to two given ones (normals to planes, direction of a line of intersection), areas of parallelograms and triangles, volumes via the triple product, testing coplanarity, and torque $\boldsymbol{\tau} = \mathbf{r}\times\mathbf{F}$ ($\mathbf{r}$ the position vector from the pivot, $\mathbf{F}$ the force).

**10.** (a) Area of the parallelogram spanned by $\mathbf{a}$ and $\mathbf{b}$? (b) Volume of the parallelepiped spanned by $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$?

*Answer sketch.* (a) $A = |\mathbf{a}\times\mathbf{b}|$. (b) $V = |\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|$, the absolute value of the scalar triple product, which equals the $3\times 3$ determinant whose rows are the components of $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$.

**11.** How do you produce a vector perpendicular to a plane?

*Answer sketch.* If the plane is $ax + by + cz = d$, then $\mathbf{n} = \langle a, b, c\rangle$ (its coefficients). If you know three points $P, Q, R$ in it, take $\mathbf{n} = \overrightarrow{PQ}\times\overrightarrow{PR}$.

**12.** How do you find the angle between two intersecting planes?

*Answer sketch.* It is the angle between their normals: $\cos\theta = \dfrac{\mathbf{n}_1\cdot\mathbf{n}_2}{|\mathbf{n}_1|\,|\mathbf{n}_2|}$, with $\mathbf{n}_1, \mathbf{n}_2$ the normal vectors (take the acute angle if asked).

**13.** Give a vector equation, parametric equations and symmetric equations for a line.

*Answer sketch.* Through the point $P_0(x_0, y_0, z_0)$ (position vector $\mathbf{r}_0$) with direction $\mathbf{v} = \langle a, b, c\rangle$ and parameter $t \in \mathbb{R}$:
$$\mathbf{r} = \mathbf{r}_0 + t\mathbf{v};\qquad x = x_0 + at,\ y = y_0 + bt,\ z = z_0 + ct;\qquad \frac{x - x_0}{a} = \frac{y - y_0}{b} = \frac{z - z_0}{c}$$
(the symmetric form needs $a, b, c \ne 0$).

**14.** Give a vector equation and a scalar equation for a plane.

*Answer sketch.* With normal $\mathbf{n} = \langle a, b, c\rangle$, a point $P_0$ with position vector $\mathbf{r}_0$, and $\mathbf{r}$ the position vector of a general point $(x, y, z)$:
$$\mathbf{n}\cdot(\mathbf{r} - \mathbf{r}_0) = 0, \qquad a(x - x_0) + b(y - y_0) + c(z - z_0) = 0 .$$

**15.** How can you tell whether (a) two vectors are parallel, (b) two vectors are perpendicular, (c) two planes are parallel?

*Answer sketch.* (a) One is a scalar multiple of the other, equivalently $\mathbf{a}\times\mathbf{b} = \mathbf{0}$. (b) $\mathbf{a}\cdot\mathbf{b} = 0$. (c) Their normal vectors are parallel.

**16.** (a) A method to decide whether $P$, $Q$, $R$ are collinear. (b) A method to decide whether $P$, $Q$, $R$, $S$ are coplanar.

*Answer sketch.* (a) Check whether $\overrightarrow{PQ}\times\overrightarrow{PR} = \mathbf{0}$ (or whether one vector is a multiple of the other). (b) Check whether the triple product $\overrightarrow{PQ}\cdot(\overrightarrow{PR}\times\overrightarrow{PS}) = 0$ (zero volume).

**17.** How do you find the distance (a) from a point to a line, (b) from a point to a plane, (c) between two lines?

*Answer sketch.* (a) If $Q$ is a point on the line, $\mathbf{v}$ its direction and $P$ the given point, $d = \dfrac{|\overrightarrow{QP}\times\mathbf{v}|}{|\mathbf{v}|}$ (the height of the parallelogram on $\overrightarrow{QP}$ and $\mathbf{v}$). (b) For the point $(x_1, y_1, z_1)$ and the plane $ax + by + cz + d = 0$,
$$D = \frac{|ax_1 + by_1 + cz_1 + d|}{\sqrt{a^2 + b^2 + c^2}} .$$
(c) For skew lines, put them in parallel planes with common normal $\mathbf{n} = \mathbf{v}_1\times\mathbf{v}_2$ ($\mathbf{v}_1, \mathbf{v}_2$ the direction vectors) and use (b) with any point of one line and the plane of the other; equivalently $d = |\overrightarrow{P_1P_2}\cdot\mathbf{n}|/|\mathbf{n}|$ for points $P_1$, $P_2$ on the two lines.

**18.** What are the traces of a surface, and how are they found?

*Answer sketch.* The curves in which the surface meets planes parallel to the coordinate planes. Set $x = k$, $y = k$ or $z = k$ in the equation and read off the resulting plane curve. Section 12.6.

**19.** Write the standard forms of the six quadric surfaces.

*Answer sketch.* With $a, b, c > 0$ positive constants (and the axis of symmetry along $z$ for the last five):

| Surface | Standard equation |
|---|---|
| Ellipsoid | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 1$ |
| Cone | $\dfrac{z^2}{c^2} = \dfrac{x^2}{a^2} + \dfrac{y^2}{b^2}$ |
| Elliptic paraboloid | $\dfrac{z}{c} = \dfrac{x^2}{a^2} + \dfrac{y^2}{b^2}$ |
| Hyperbolic paraboloid | $\dfrac{z}{c} = \dfrac{x^2}{a^2} - \dfrac{y^2}{b^2}$ |
| Hyperboloid of one sheet | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 1$ |
| Hyperboloid of two sheets | $-\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 1$ |

A memory trick: count minus signs on the squared terms when the right side is $1$: none is an ellipsoid, one is one sheet, two is two sheets.

---

## True-False Quiz

Decide whether each statement is true or false. If true, say why; if false, explain why or give a counterexample. I give a pointer to the relevant fact, not the verdict.

**1.** For all $\mathbf{u}, \mathbf{v}$ in $V_3$: $\mathbf{u}\cdot\mathbf{v} = \mathbf{v}\cdot\mathbf{u}$. *(Pointer: properties of the dot product, Section 12.3.)*

**2.** For all $\mathbf{u}, \mathbf{v}$ in $V_3$: $\mathbf{u}\times\mathbf{v} = \mathbf{v}\times\mathbf{u}$. *(Pointer: try $\mathbf{i}\times\mathbf{j}$.)*

**3.** For all $\mathbf{u}, \mathbf{v}$ in $V_3$: $|\mathbf{u}\times\mathbf{v}| = |\mathbf{v}\times\mathbf{u}|$. *(Pointer: compare with Statement 2.)*

**4.** For all $\mathbf{u}, \mathbf{v}$ in $V_3$ and every scalar $k$: $k(\mathbf{u}\cdot\mathbf{v}) = (k\mathbf{u})\cdot\mathbf{v}$.

**5.** For all $\mathbf{u}, \mathbf{v}$ in $V_3$ and every scalar $k$: $k(\mathbf{u}\times\mathbf{v}) = (k\mathbf{u})\times\mathbf{v}$.

**6.** For all $\mathbf{u}, \mathbf{v}, \mathbf{w}$ in $V_3$: $(\mathbf{u} + \mathbf{v})\times\mathbf{w} = \mathbf{u}\times\mathbf{w} + \mathbf{v}\times\mathbf{w}$.

**7.** For all $\mathbf{u}, \mathbf{v}, \mathbf{w}$ in $V_3$: $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}) = (\mathbf{u}\times\mathbf{v})\cdot\mathbf{w}$. *(Pointer: Theorem 11, property 5, Section 12.4.)*

**8.** For all $\mathbf{u}, \mathbf{v}, \mathbf{w}$ in $V_3$: $\mathbf{u}\times(\mathbf{v}\times\mathbf{w}) = (\mathbf{u}\times\mathbf{v})\times\mathbf{w}$. *(Pointer: test with $\mathbf{i}, \mathbf{i}, \mathbf{j}$.)*

**9.** For all $\mathbf{u}, \mathbf{v}$ in $V_3$: $(\mathbf{u}\times\mathbf{v})\cdot\mathbf{u} = 0$.

**10.** For all $\mathbf{u}, \mathbf{v}$ in $V_3$: $(\mathbf{u} + \mathbf{v})\times\mathbf{v} = \mathbf{u}\times\mathbf{v}$.

**11.** The cross product of any two unit vectors is a unit vector. *(Pointer: $|\mathbf{u}\times\mathbf{v}| = \sin\theta$ for unit vectors.)*

**12.** A linear equation $Ax + By + Cz + D = 0$ describes a line in space.

**13.** The set $\{(x, y, z) \mid x^2 + y^2 = 1\}$ is a circle. *(Pointer: what is $z$ allowed to be?)*

**14.** If $\mathbf{u} = \langle u_1, u_2\rangle$ and $\mathbf{v} = \langle v_1, v_2\rangle$, then $\mathbf{u}\cdot\mathbf{v} = \langle u_1v_1, u_2v_2\rangle$. *(Pointer: is a dot product a vector or a scalar?)*

**15.** If $\mathbf{u}\cdot\mathbf{v} = 0$, then $\mathbf{u} = \mathbf{0}$ or $\mathbf{v} = \mathbf{0}$.

**16.** If $\mathbf{u}\times\mathbf{v} = \mathbf{0}$, then $\mathbf{u} = \mathbf{0}$ or $\mathbf{v} = \mathbf{0}$.

**17.** If $\mathbf{u}\cdot\mathbf{v} = 0$ and $\mathbf{u}\times\mathbf{v} = \mathbf{0}$, then $\mathbf{u} = \mathbf{0}$ or $\mathbf{v} = \mathbf{0}$. *(Pointer: combine $\cos\theta$ and $\sin\theta$.)*

**18.** If $\mathbf{u}, \mathbf{v}$ are in $V_3$, then $|\mathbf{u}\cdot\mathbf{v}| \le |\mathbf{u}|\,|\mathbf{v}|$. *(Pointer: the Cauchy–Schwarz inequality, $|\cos\theta| \le 1$.)*

The quiz is mostly an algebra-of-products audit. Items 2, 8, 15, 16 are the classic traps: the cross product is anticommutative and not associative, and the products of two nonzero vectors can vanish (orthogonal vectors for $\cdot$, parallel ones for $\times$). Items 15–17 together show that the two products carry complementary information.

---

## Exercises

**1.** (a) Write an equation of the sphere centred at $(-1, 2, 1)$ that passes through $(6, -2, 3)$.
(b) Describe the curve where this sphere meets the $yz$-plane.
(c) Find the centre and radius of the sphere
$$x^2 + y^2 + z^2 - 8x + 2y + 6z + 1 = 0 .$$

**2.** Copy the two vectors in the figure and use them to draw
(a) $\mathbf{a} + \mathbf{b}$ (b) $\mathbf{a} - \mathbf{b}$ (c) $-\tfrac12\mathbf{a}$ (d) $2\mathbf{a} + \mathbf{b}$

> **Figure for Exercise 2 — two vectors placed head to tail.** $\mathbf{a}$ runs down and to the right, from an upper-left point to a lower point; $\mathbf{b}$ starts at the head of $\mathbf{a}$ and points up and to the right, roughly at $63^\circ$ to the horizontal and less than half as long as $\mathbf{a}$. No axes or scale are given; the coordinates below only reproduce the shape.

```plot
{ "title": "Exercise 2 — vectors a and b", "width": 420, "height": 300, "xRange": [-0.5, 6], "yRange": [-0.5, 3.5],
  "arrows": [{"from": [0, 3], "to": [4, 0], "color": "#1f6fb2", "label": "a"},
             {"from": [4, 0], "to": [5.3, 2.6], "color": "#1f6fb2", "label": "b"}] }
```

**3.** For the vectors $\mathbf{u}$ and $\mathbf{v}$ in the figure, compute $\mathbf{u}\cdot\mathbf{v}$ and $|\mathbf{u}\times\mathbf{v}|$, and decide whether $\mathbf{u}\times\mathbf{v}$ points into or out of the page.

> **Figure for Exercise 3 — two vectors from a common tail.** $\mathbf{u}$, with $|\mathbf{u}| = 2$, points nearly horizontally to the right (tilted slightly upward); $\mathbf{v}$, with $|\mathbf{v}| = 3$, points up and to the right; the angle from $\mathbf{u}$ to $\mathbf{v}$ is marked $45^\circ$.

```plot
{ "title": "Exercise 3 — |u| = 2, |v| = 3, angle 45°", "width": 380, "height": 320, "xRange": [-0.5, 3], "yRange": [-0.5, 3],
  "arrows": [{"from": [0, 0], "to": [1.975, 0.313], "color": "#1f6fb2", "label": "u"},
             {"from": [0, 0], "to": [1.763, 2.427], "color": "#1f6fb2", "label": "v"}],
  "annotations": [{"x": 0.75, "y": 0.5, "text": "45°"}] }
```

**4.** Let $\mathbf{a} = \mathbf{i} + \mathbf{j} - 2\mathbf{k}$, $\mathbf{b} = 3\mathbf{i} - 2\mathbf{j} + \mathbf{k}$, $\mathbf{c} = \mathbf{j} - 5\mathbf{k}$. Compute:
(a) $2\mathbf{a} + 3\mathbf{b}$ (b) $|\mathbf{b}|$ (c) $\mathbf{a}\cdot\mathbf{b}$ (d) $\mathbf{a}\times\mathbf{b}$ (e) $|\mathbf{b}\times\mathbf{c}|$ (f) $\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})$ (g) $\mathbf{c}\times\mathbf{c}$ (h) $\mathbf{a}\times(\mathbf{b}\times\mathbf{c})$ (i) $\operatorname{comp}_{\mathbf{a}}\mathbf{b}$ (j) $\operatorname{proj}_{\mathbf{a}}\mathbf{b}$ (k) the angle between $\mathbf{a}$ and $\mathbf{b}$, to the nearest degree.

**5.** For which $x$ are $\langle 3, 2, x\rangle$ and $\langle 2x, 4, x\rangle$ orthogonal?

**6.** Find two unit vectors orthogonal to both $\mathbf{j} + 2\mathbf{k}$ and $\mathbf{i} - 2\mathbf{j} + 3\mathbf{k}$.

**7.** Given $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}) = 2$, find
(a) $(\mathbf{u}\times\mathbf{v})\cdot\mathbf{w}$ (b) $\mathbf{u}\cdot(\mathbf{w}\times\mathbf{v})$ (c) $\mathbf{v}\cdot(\mathbf{u}\times\mathbf{w})$ (d) $(\mathbf{u}\times\mathbf{v})\cdot\mathbf{v}$

**8.** Prove that for $\mathbf{a}, \mathbf{b}, \mathbf{c}$ in $V_3$,
$$(\mathbf{a}\times\mathbf{b})\cdot[(\mathbf{b}\times\mathbf{c})\times(\mathbf{c}\times\mathbf{a})] = [\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})]^2 .$$

**9.** Find the acute angle between two diagonals of a cube.

**10.** With $A(1, 0, 1)$, $B(2, 3, 0)$, $C(-1, 1, 4)$, $D(0, 3, 2)$, find the volume of the parallelepiped having adjacent edges $AB$, $AC$, $AD$.

**11.** (a) Find a vector perpendicular to the plane through $A(1, 0, 0)$, $B(2, 0, -1)$, $C(1, 4, 3)$.
(b) Find the area of triangle $ABC$.

**12.** A constant force $\mathbf{F} = 3\mathbf{i} + 5\mathbf{j} + 10\mathbf{k}$ (newtons) moves an object along the segment from $(1, 0, 2)$ to $(5, 3, 8)$ (metres). Find the work done.

**13.** Two ropes pull a boat onto the shore, as in the diagram. A total pull of $255$ N is needed. Find the magnitude of the force in each rope.

> **Figure for Exercise 13 — a boat towed by two ropes.** Seen from above, a rowing boat points to the right. Two ropes leave its bow: one at $20^\circ$ above the boat's axis, the other at $30^\circ$ below it. The required resultant, $255$ N, acts straight ahead along the axis. In the plot the bow is at the origin; the rope directions are drawn as unit-length arrows (their true magnitudes are the unknowns), and the resultant is the horizontal arrow.

```plot
{ "title": "Exercise 13 — ropes at 20° and 30° to the axis", "width": 440, "height": 300, "xRange": [-1.5, 2.2], "yRange": [-1, 1],
  "fills": [{"polygon": [[-1.4, 0.2], [-0.3, 0.2], [0, 0], [-0.3, -0.2], [-1.4, -0.2]], "color": "#b07a3a", "opacity": 0.35}],
  "arrows": [{"from": [0, 0], "to": [0.94, 0.342], "color": "#c2185b", "label": "rope 1"},
             {"from": [0, 0], "to": [0.866, -0.5], "color": "#c2185b", "label": "rope 2"},
             {"from": [0, 0], "to": [1.8, 0], "color": "#c2185b", "label": "255 N"}],
  "annotations": [{"x": 1.15, "y": 0.18, "text": "20°"}, {"x": 1.0, "y": -0.25, "text": "30°"}] }
```

**14.** A $50$-N force is applied as shown. Find the magnitude of the torque about $P$.

> **Figure for Exercise 14 — an L-shaped bar.** A bar rises vertically $40$ cm from the pivot $P$ at its lower corner (a horizontal foot extends to the right from $P$). At the top of the vertical arm a $50$-N force pulls up and to the right at $30^\circ$ above the horizontal (the horizontal is marked with a dashed line). Units in the plot are centimetres; the force arrow's length is not to scale.

```plot
{ "title": "Exercise 14 — 50 N at 30°, lever arm 40 cm", "width": 360, "height": 360, "xRange": [-10, 45], "yRange": [-8, 58],
  "fills": [{"polygon": [[-2, -2], [32, -2], [32, 2], [2, 2], [2, 40], [-2, 40]], "color": "#6cc3e8", "opacity": 0.35}],
  "lines": [{"type": "horizontal", "y": 40, "color": "#555", "dash": "6 4"}],
  "arrows": [{"from": [0, 40], "to": [24, 53.9], "color": "#c2185b", "label": "50 N"}],
  "points": [{"x": 0, "y": 0, "label": "P"}],
  "annotations": [{"x": 22, "y": 44, "text": "30°"}, {"x": -8, "y": 20, "text": "40 cm"}] }
```

## Lines (Exercises 15–17)

**15–17.** Find parametric equations for the line described.

**15.** Through $(4, -1, 2)$ and $(1, 1, 5)$.

**16.** Through $(1, 0, -1)$, parallel to the line $\tfrac13(x - 4) = \tfrac12 y = z + 2$.

**17.** Through $(-2, 2, 4)$, perpendicular to the plane $2x - y + 5z = 12$.

## Planes (Exercises 18–20)

**18–20.** Find an equation of the plane described.

**18.** Through $(2, 1, 0)$, parallel to $x + 4y - 3z = 1$.

**19.** Through $(3, -1, 1)$, $(4, 0, 2)$ and $(6, 3, 1)$.

**20.** Through $(1, 2, -2)$, containing the line $x = 2t$, $y = 3 - t$, $z = 1 + 3t$.

## Lines and planes together (Exercises 21–27)

**21.** Where does the line $x = 2 - t$, $y = 1 + 3t$, $z = 4t$ meet the plane $2x - y + z = 2$?

**22.** Find the distance from the origin to the line $x = 1 + t$, $y = 2 - t$, $z = -1 + 2t$.

**23.** Are the lines
$$\frac{x - 1}{2} = \frac{y - 2}{3} = \frac{z - 3}{4} \qquad\text{and}\qquad \frac{x + 1}{6} = \frac{y - 3}{-1} = \frac{z + 5}{2}$$
parallel, skew, or intersecting?

**24.** (a) Show that the planes $x + y - z = 1$ and $2x - 3y + 4z = 5$ are neither parallel nor perpendicular.
(b) Find the angle between them, to the nearest degree.

**25.** Find an equation of the plane that contains the line of intersection of $x - z = 1$ and $y + 2z = 3$ and is perpendicular to the plane $x + y - 2z = 1$.

**26.** (a) Find an equation of the plane through $A(2, 1, 1)$, $B(-1, -1, 10)$, $C(1, 3, -4)$.
(b) Give symmetric equations of the line through $B$ perpendicular to the plane of part (a).
(c) A second plane passes through $(2, 0, 4)$ with normal vector $\langle 2, -4, -3\rangle$. Show that the acute angle between the two planes is about $43^\circ$.
(d) Give parametric equations for the line where the two planes meet.

**27.** Find the distance between the planes $3x + y - 4z = 2$ and $3x + y - 4z = 24$.

## Surfaces (Exercises 28–38)

**28–36.** Identify each surface and sketch its graph.

**28.** $x = 3$  **29.** $x = z$  **30.** $y = z^2$

**31.** $x^2 = y^2 + 4z^2$  **32.** $4x - y + 2z = 4$  **33.** $-4x^2 + y^2 - 4z^2 = 4$

**34.** $y^2 + z^2 = 1 + x^2$  **35.** $4x^2 + 4y^2 - 8y + z^2 = 0$  **36.** $x = y^2 + z^2 - 2y - 4z + 5$

**37.** Rotating the ellipse $4x^2 + y^2 = 16$ about the $x$-axis produces an ellipsoid. Find its equation.

**38.** A surface is made of all points $P$ whose distance to the plane $y = 1$ is twice their distance to the point $(0, -1, 0)$. Find its equation and identify it.

---

## Study guide

- **Must-do core (one pass through the whole chapter):** 1, 4, 10, 11, 17, 19, 21, 22, 23, 26, 33, 36. Between them they exercise spheres and completing the square, every product formula, the triple product as a volume, lines and planes in all their forms, the skew-lines test, and identifying quadrics after a shift.
- **Proof practice:** 7 and 8. Exercise 7 is the cyclic symmetry of the triple product in disguise; Exercise 8 rewards using $(\mathbf{u}\times\mathbf{v})\times\mathbf{w}$ expansions or the triple-product rules rather than components.
- **Physics:** 12 (work as a dot product), 13 (resolving forces: set up horizontal and vertical balance), 14 (torque, $|\boldsymbol{\tau}| = |\mathbf{r}|\,|\mathbf{F}|\sin\theta$ with $\mathbf{r}$ the lever arm, $\mathbf{F}$ the force and $\theta$ the angle between them; read the angle carefully from the figure).
- **Geometry insight:** 9 (cube diagonals) and 25 (a plane through an intersection line: you need its direction and one point on it).
- **Quadrics:** if you can classify 31, 33, 34 and 35 on sight, you have the Section 12.6 table in your head. Exercises 37 and 38 test turning a geometric description into an equation, the skill you will need for surfaces of revolution and loci in Chapters 15–16.
- Use the True-False Quiz as a five-minute check before an exam: anyone who misses 2, 8, 15 or 16 should reread Sections 12.3–12.4.

---

*End of the Chapter 12 Review. Next: Chapter 12 Problems Plus (p. 815).*
