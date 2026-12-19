# Section 12.2 — Vectors: Components, Unit Vectors and Forces

*Covers pp. 772–776 of the book (PDF pp. 800–804). Vectors in coordinates: components, the vector between two points, length, componentwise arithmetic, the eight properties, the standard basis $\mathbf{i}, \mathbf{j}, \mathbf{k}$, unit vectors, and a force-balance problem. Examples 3–7.*

---

## Components

Drawing arrows is good for intuition but poor for computation. So place the tail of a vector $\mathbf{a}$ at the origin of a coordinate system. Its tip then lands at a point $(a_1, a_2)$ in the plane or $(a_1, a_2, a_3)$ in space, and these numbers are the **components** of $\mathbf{a}$:
$$\mathbf{a} = \langle a_1, a_2 \rangle \qquad\text{or}\qquad \mathbf{a} = \langle a_1, a_2, a_3 \rangle$$

Here $a_1$ is the $x$-component (how far the arrow moves in the $x$-direction), $a_2$ the $y$-component, and $a_3$ the $z$-component.

Note the angle brackets. $\langle a_1, a_2\rangle$ is a *vector* (a displacement that can sit anywhere), whereas $(a_1, a_2)$ is a *point* (a fixed location). Keep the two notations apart on paper; the distinction matters in every chapter that follows.

> **Figure 11 — Components of a.** Top: in the plane, $\mathbf{a} = \langle a_1, a_2\rangle$ from $O$ to the point $(a_1, a_2)$. Bottom: in space, $\mathbf{a} = \langle a_1, a_2, a_3\rangle$ from $O$ to $(a_1, a_2, a_3)$, with dashed guides down to the $xy$-plane.

```plot
{ "title": "Figure 11 (top) — a = ⟨a₁, a₂⟩", "width": 340, "height": 260, "xRange": [-0.5, 4], "yRange": [-0.5, 3],
  "arrows": [ {"from": [0, 0], "to": [3, 2], "color": "#24603a", "label": "a"} ],
  "points": [ {"x": 3, "y": 2, "label": "(a₁, a₂)"} ] }
```

```plot
{ "type": "3d", "title": "Figure 11 (bottom) — a = ⟨a₁, a₂, a₃⟩", "width": 380, "height": 320,
  "box": {"x": [0, 3], "y": [0, 4], "z": [0, 3]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [ {"from": [0, 0, 0], "to": [2, 3, 2], "label": "a"} ],
  "curves3d": [ {"x": "2", "y": "3", "z": "2*t", "t": [0, 1], "color": "#888"},
                {"x": "2*t", "y": "3", "z": "0", "t": [0, 1], "color": "#888"},
                {"x": "2", "y": "3*t", "z": "0", "t": [0, 1], "color": "#888"} ],
  "points3d": [ {"at": [2, 3, 2], "label": "(a₁, a₂, a₃)"} ] }
```

### Representations and position vectors

One vector has infinitely many arrows. All the arrows in Figure 12 are the vector $\langle 3, 2\rangle$: each one reaches its tip by moving 3 units right and 2 units up from its tail, wherever the tail is. Each arrow is a **representation** of the algebraic vector $\mathbf{a} = \langle 3, 2\rangle$. The one that starts at the origin, $\overrightarrow{OP}$ with $P(3, 2)$, is the **position vector** of the point $P$.

> **Figure 12 — Representations of the vector a = ⟨3, 2⟩.** On a grid: $\overrightarrow{OP}$ from the origin to $P(3, 2)$, an arrow from $(1, 3)$ to $(4, 5)$, and further parallel copies of the same length in the third quadrant.

```plot
{ "title": "Figure 12 — Representations of a = ⟨3, 2⟩", "width": 420, "height": 380, "xRange": [-5, 5], "yRange": [-5, 6], "xStep": 1, "yStep": 1,
  "arrows": [ {"from": [0, 0], "to": [3, 2], "color": "#24603a", "label": "OP"},
              {"from": [1, 3], "to": [4, 5], "color": "#24603a"},
              {"from": [-3, -1], "to": [0, 1], "color": "#24603a"},
              {"from": [-4, -4], "to": [-1, -2], "color": "#24603a"},
              {"from": [-1, -4], "to": [2, -2], "color": "#24603a"} ],
  "points": [ {"x": 3, "y": 2, "label": "P(3, 2)"}, {"x": 1, "y": 3, "label": "(1, 3)"}, {"x": 4, "y": 5, "label": "(4, 5)"} ] }
```

In three dimensions, $\mathbf{a} = \overrightarrow{OP} = \langle a_1, a_2, a_3\rangle$ is the position vector of $P(a_1, a_2, a_3)$. Take any other representation $\overrightarrow{AB}$ of $\mathbf{a}$, from $A(x_1, y_1, z_1)$ to $B(x_2, y_2, z_2)$. Moving from $A$ by the components of $\mathbf{a}$ must land on $B$, so
$$x_1 + a_1 = x_2, \qquad y_1 + a_2 = y_2, \qquad z_1 + a_3 = z_2,$$
and solving for the components gives the most-used formula of the section.

> **(1)** Given the points $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$, the vector $\mathbf{a}$ with representation $\overrightarrow{AB}$ is
> $$\mathbf{a} = \langle x_2 - x_1,\; y_2 - y_1,\; z_2 - z_1 \rangle$$

Here $(x_1, y_1, z_1)$ are the coordinates of the tail $A$ and $(x_2, y_2, z_2)$ those of the tip $B$. Mnemonic: **tip minus tail**. Reversing the order gives $\overrightarrow{BA} = -\overrightarrow{AB}$.

> **Figure 13 — Representations of a = ⟨a₁, a₂, a₃⟩.** The position vector $\overrightarrow{OP}$ from the origin to $P(a_1, a_2, a_3)$, and a parallel copy from $A(x, y, z)$ to $B(x + a_1, y + a_2, z + a_3)$.

```plot
{ "type": "3d", "title": "Figure 13 — Position vector and another representation", "width": 420, "height": 340,
  "box": {"x": [0, 4], "y": [0, 5], "z": [0, 4]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [ {"from": [0, 0, 0], "to": [1, 2, 2.5], "label": "position vector of P"},
                 {"from": [3, 2, 0.5], "to": [4, 4, 3], "label": "AB"} ],
  "points3d": [ {"at": [1, 2, 2.5], "label": "P(a₁, a₂, a₃)"}, {"at": [3, 2, 0.5], "label": "A(x, y, z)"}, {"at": [4, 4, 3], "label": "B(x+a₁, y+a₂, z+a₃)"} ] }
```

### Example 3 — Vector from two points

Find the vector represented by the directed line segment with initial point $A(2, -3, 4)$ and terminal point $B(-2, 1, 1)$.

*Solution.* By (1), subtract the tail's coordinates from the tip's, component by component:
$$\mathbf{a} = \langle -2 - 2,\; 1 - (-3),\; 1 - 4 \rangle = \langle -4, 4, -3 \rangle$$

Check: starting at $A(2, -3, 4)$ and adding $\langle -4, 4, -3\rangle$ gives $(-2, 1, 1) = B$. The middle component is where sign errors happen: $1 - (-3) = 4$, not $-2$.

---

## Length

The **magnitude** or **length** of $\mathbf{v}$ is the length of any of its representations, written $|\mathbf{v}|$ or $\|\mathbf{v}\|$. Applying the distance formula to the segment from $O$ to the tip:

> **Length of a vector.** For $\mathbf{a} = \langle a_1, a_2\rangle$:
> $$|\mathbf{a}| = \sqrt{a_1^2 + a_2^2}$$
> For $\mathbf{a} = \langle a_1, a_2, a_3\rangle$:
> $$|\mathbf{a}| = \sqrt{a_1^2 + a_2^2 + a_3^2}$$

Here $a_1, a_2, a_3$ are the components of $\mathbf{a}$; the formula is Pythagoras (applied twice in 3D). Length is always $\ge 0$, and it is $0$ only for $\mathbf{0}$.

---

## Algebra with components

Figure 14 shows why addition is done componentwise: going $a_1$ across then $b_1$ across moves $a_1 + b_1$ across in total, and likewise vertically. Figure 15 shows scalar multiplication: scaling $\mathbf{a}$ by $c$ scales both legs of its right triangle by $c$ (similar triangles).

> **Figure 14 — Adding components.** $\mathbf{a}$ from the origin to $(a_1, a_2)$, $\mathbf{b}$ attached at its tip, and $\mathbf{a} + \mathbf{b}$ reaching $(a_1 + b_1, a_2 + b_2)$. Dashed legs show the horizontal pieces $a_1, b_1$ and vertical pieces $a_2, b_2$.

```plot
{ "title": "Figure 14 — a + b = ⟨a₁ + b₁, a₂ + b₂⟩", "width": 400, "height": 320, "xRange": [-0.5, 4.5], "yRange": [-0.5, 4],
  "arrows": [ {"from": [0, 0], "to": [2, 1.2], "color": "#1f6fb2", "label": "a"},
              {"from": [2, 1.2], "to": [3.5, 3.2], "color": "#2e8b57", "label": "b"},
              {"from": [0, 0], "to": [3.5, 3.2], "color": "#24603a", "label": "a + b"} ],
  "curves": [ {"data": [[0, 0], [2, 0], [2, 1.2]], "mode": "line", "color": "#999"},
              {"data": [[2, 1.2], [3.5, 1.2], [3.5, 3.2]], "mode": "line", "color": "#999"} ],
  "annotations": [ {"x": 1, "y": -0.25, "text": "a₁"}, {"x": 2.2, "y": 0.6, "text": "a₂"}, {"x": 2.75, "y": 1.0, "text": "b₁"}, {"x": 3.7, "y": 2.2, "text": "b₂"} ],
  "points": [ {"x": 3.5, "y": 3.2, "label": "(a₁+b₁, a₂+b₂)"} ] }
```

> **Figure 15 — Scaling components.** $\mathbf{a}$ with legs $a_1, a_2$, and $c\mathbf{a}$ (here $c = 2.5$) with legs $ca_1, ca_2$: similar right triangles.

```plot
{ "title": "Figure 15 — ca = ⟨ca₁, ca₂⟩ (c = 2.5)", "width": 420, "height": 260, "xRange": [-0.5, 7.5], "yRange": [-0.5, 3.5],
  "arrows": [ {"from": [0, 0], "to": [1.6, 1], "color": "#1f6fb2", "label": "a"},
              {"from": [3, 0], "to": [7, 2.5], "color": "#24603a", "label": "ca"} ],
  "curves": [ {"data": [[0, 0], [1.6, 0], [1.6, 1]], "mode": "line", "color": "#999"},
              {"data": [[3, 0], [7, 0], [7, 2.5]], "mode": "line", "color": "#999"} ],
  "annotations": [ {"x": 0.8, "y": -0.25, "text": "a₁"}, {"x": 1.85, "y": 0.5, "text": "a₂"}, {"x": 5, "y": -0.25, "text": "ca₁"}, {"x": 7.3, "y": 1.25, "text": "ca₂"} ] }
```

> **Componentwise operations.** If $\mathbf{a} = \langle a_1, a_2\rangle$ and $\mathbf{b} = \langle b_1, b_2\rangle$, then
> $$\mathbf{a} + \mathbf{b} = \langle a_1 + b_1, a_2 + b_2\rangle \qquad \mathbf{a} - \mathbf{b} = \langle a_1 - b_1, a_2 - b_2\rangle \qquad c\mathbf{a} = \langle ca_1, ca_2\rangle$$
> and for three-dimensional vectors
> $$\langle a_1, a_2, a_3\rangle + \langle b_1, b_2, b_3\rangle = \langle a_1 + b_1, a_2 + b_2, a_3 + b_3\rangle$$
> $$\langle a_1, a_2, a_3\rangle - \langle b_1, b_2, b_3\rangle = \langle a_1 - b_1, a_2 - b_2, a_3 - b_3\rangle$$
> $$c\langle a_1, a_2, a_3\rangle = \langle ca_1, ca_2, ca_3\rangle$$

Here $a_i$ and $b_i$ are the components of $\mathbf{a}$ and $\mathbf{b}$, and $c$ is any real scalar. In short: everything is done one slot at a time.

### Example 4 — Length and combinations

If $\mathbf{a} = \langle 4, 0, 3\rangle$ and $\mathbf{b} = \langle -2, 1, 5\rangle$, find $|\mathbf{a}|$ and the vectors $\mathbf{a} + \mathbf{b}$, $\mathbf{a} - \mathbf{b}$, $3\mathbf{b}$, and $2\mathbf{a} + 5\mathbf{b}$.

*Solution.*
$$|\mathbf{a}| = \sqrt{4^2 + 0^2 + 3^2} = \sqrt{25} = 5$$
$$\mathbf{a} + \mathbf{b} = \langle 4, 0, 3\rangle + \langle -2, 1, 5\rangle = \langle 4 + (-2),\, 0 + 1,\, 3 + 5\rangle = \langle 2, 1, 8\rangle$$
$$\mathbf{a} - \mathbf{b} = \langle 4, 0, 3\rangle - \langle -2, 1, 5\rangle = \langle 4 - (-2),\, 0 - 1,\, 3 - 5\rangle = \langle 6, -1, -2\rangle$$
$$3\mathbf{b} = 3\langle -2, 1, 5\rangle = \langle 3(-2),\, 3(1),\, 3(5)\rangle = \langle -6, 3, 15\rangle$$
$$2\mathbf{a} + 5\mathbf{b} = 2\langle 4, 0, 3\rangle + 5\langle -2, 1, 5\rangle = \langle 8, 0, 6\rangle + \langle -10, 5, 25\rangle = \langle -2, 5, 31\rangle$$

Note that $|\mathbf{a} + \mathbf{b}| \ne |\mathbf{a}| + |\mathbf{b}|$ in general: here $|\mathbf{a} + \mathbf{b}| = \sqrt{69} \approx 8.31$ while $|\mathbf{a}| + |\mathbf{b}| = 5 + \sqrt{30} \approx 10.48$. Lengths do not add; only vectors do. (The inequality $|\mathbf{a} + \mathbf{b}| \le |\mathbf{a}| + |\mathbf{b}|$, the triangle inequality, is proved in Section 12.3.)

### Vectors in n dimensions

$V_2$ denotes the set of all two-dimensional vectors and $V_3$ the set of all three-dimensional ones. More generally $V_n$ is the set of **$n$-dimensional vectors**, ordered $n$-tuples
$$\mathbf{a} = \langle a_1, a_2, \dots, a_n\rangle,$$
where the real numbers $a_1, \dots, a_n$ are the components of $\mathbf{a}$ and $n$ is the number of components. Addition and scalar multiplication are again done componentwise.

> **Note (margin).** $n$-dimensional vectors are a way to keep a list of quantities organised. A six-component vector $\mathbf{p} = \langle p_1, p_2, p_3, p_4, p_5, p_6\rangle$ could list the prices of six ingredients of a product; in relativity, four-component vectors $\langle x, y, z, t\rangle$ record a position in space ($x, y, z$) together with a time $t$.

This is the bridge to quantitative work: a portfolio of $n$ assets is a vector of holdings, a price list is a vector of prices, and the portfolio's value will turn out (Section 12.3) to be a dot product of the two. Linear algebra, statistics and machine learning all live in $V_n$.

> **Properties of Vectors.** If $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$ are vectors in $V_n$ and $c$, $d$ are scalars, then
>
> 1. $\mathbf{a} + \mathbf{b} = \mathbf{b} + \mathbf{a}$
> 2. $\mathbf{a} + (\mathbf{b} + \mathbf{c}) = (\mathbf{a} + \mathbf{b}) + \mathbf{c}$
> 3. $\mathbf{a} + \mathbf{0} = \mathbf{a}$
> 4. $\mathbf{a} + (-\mathbf{a}) = \mathbf{0}$
> 5. $c(\mathbf{a} + \mathbf{b}) = c\mathbf{a} + c\mathbf{b}$
> 6. $(c + d)\mathbf{a} = c\mathbf{a} + d\mathbf{a}$
> 7. $(cd)\mathbf{a} = c(d\mathbf{a})$
> 8. $1\mathbf{a} = \mathbf{a}$

(The book reuses the letter $c$ for both a vector, in bold, and a scalar, in italics; watch the typeface.) These are exactly the rules you already use for numbers, which is why vector algebra "feels normal". Each one can be checked geometrically or with components. For instance, Property 1 is the Parallelogram Law (Figure 4 of Unit 1), or, for $n = 2$,
$$\mathbf{a} + \mathbf{b} = \langle a_1, a_2\rangle + \langle b_1, b_2\rangle = \langle a_1 + b_1, a_2 + b_2\rangle = \langle b_1 + a_1, b_2 + a_2\rangle = \langle b_1, b_2\rangle + \langle a_1, a_2\rangle = \mathbf{b} + \mathbf{a}$$
The middle step is just commutativity of ordinary addition in each slot.

Property 2 (associativity) comes from applying the Triangle Law repeatedly (Figure 16): the arrow $\overrightarrow{PQ}$ is reached either by forming $\mathbf{a} + \mathbf{b}$ and then adding $\mathbf{c}$, or by adding $\mathbf{a}$ to $\mathbf{b} + \mathbf{c}$.

> **Figure 16 — Associativity.** $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$ placed tip to tail from $P$ to $Q$; the diagonals $\mathbf{a} + \mathbf{b}$ and $\mathbf{b} + \mathbf{c}$; and $\overrightarrow{PQ} = (\mathbf{a} + \mathbf{b}) + \mathbf{c} = \mathbf{a} + (\mathbf{b} + \mathbf{c})$.

```plot
{ "title": "Figure 16 — (a + b) + c = a + (b + c)", "width": 400, "height": 340, "xRange": [-0.5, 4], "yRange": [-0.5, 4.5],
  "arrows": [ {"from": [0, 0], "to": [3, 0.6], "color": "#1f6fb2", "label": "a"},
              {"from": [3, 0.6], "to": [3.4, 2.8], "color": "#1f6fb2", "label": "b"},
              {"from": [3.4, 2.8], "to": [1.2, 4], "color": "#1f6fb2", "label": "c"},
              {"from": [0, 0], "to": [3.4, 2.8], "color": "#e08a1e", "label": "a + b"},
              {"from": [3, 0.6], "to": [1.2, 4], "color": "#e08a1e", "label": "b + c"},
              {"from": [0, 0], "to": [1.2, 4], "color": "#24603a", "label": "PQ"} ],
  "points": [ {"x": 0, "y": 0, "label": "P"}, {"x": 1.2, "y": 4, "label": "Q"} ] }
```

---

## Standard basis vectors

Three vectors in $V_3$ get special names:
$$\mathbf{i} = \langle 1, 0, 0\rangle \qquad \mathbf{j} = \langle 0, 1, 0\rangle \qquad \mathbf{k} = \langle 0, 0, 1\rangle$$
These are the **standard basis vectors**: each has length 1 and points along the positive $x$-, $y$-, or $z$-axis. In two dimensions, $\mathbf{i} = \langle 1, 0\rangle$ and $\mathbf{j} = \langle 0, 1\rangle$.

> **Figure 17 — Standard basis vectors in V₂ and V₃.** (a) $\mathbf{i}$ from the origin to $(1, 0)$ and $\mathbf{j}$ to $(0, 1)$. (b) $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ along the three positive axes in space.

```plot
{ "title": "Figure 17(a) — i and j in V₂", "width": 300, "height": 260, "xRange": [-0.5, 2], "yRange": [-0.5, 2],
  "arrows": [ {"from": [0, 0], "to": [1, 0], "color": "#24603a", "label": "i"},
              {"from": [0, 0], "to": [0, 1], "color": "#24603a", "label": "j"} ],
  "points": [ {"x": 1, "y": 0, "label": "(1, 0)"}, {"x": 0, "y": 1, "label": "(0, 1)"} ] }
```

```plot
{ "type": "3d", "title": "Figure 17(b) — i, j, k in V₃", "width": 340, "height": 300,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 2]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [ {"from": [0, 0, 0], "to": [1, 0, 0], "label": "i"},
                 {"from": [0, 0, 0], "to": [0, 1, 0], "label": "j"},
                 {"from": [0, 0, 0], "to": [0, 0, 1], "label": "k"} ] }
```

Any vector splits into pieces along the axes:
$$\mathbf{a} = \langle a_1, a_2, a_3\rangle = \langle a_1, 0, 0\rangle + \langle 0, a_2, 0\rangle + \langle 0, 0, a_3\rangle = a_1\langle 1, 0, 0\rangle + a_2\langle 0, 1, 0\rangle + a_3\langle 0, 0, 1\rangle$$

> **(2)** $$\mathbf{a} = a_1\mathbf{i} + a_2\mathbf{j} + a_3\mathbf{k}$$

So every vector in $V_3$ is a combination of $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$, with the components $a_1, a_2, a_3$ as the coefficients. For instance,
$$\langle 1, -2, 6\rangle = \mathbf{i} - 2\mathbf{j} + 6\mathbf{k}$$
In two dimensions,

> **(3)** $$\mathbf{a} = \langle a_1, a_2\rangle = a_1\mathbf{i} + a_2\mathbf{j}$$

The $\mathbf{i}, \mathbf{j}, \mathbf{k}$ notation and the bracket notation say exactly the same thing; physics and engineering texts prefer the former. A trap: a missing letter means a zero component, so $4\mathbf{i} + 7\mathbf{k} = \langle 4, 0, 7\rangle$.

> **Figure 18 — Geometric meaning of Equations 3 and 2.** (a) In the plane, $\mathbf{a}$ is the sum of $a_1\mathbf{i}$ (horizontal) and $a_2\mathbf{j}$ (vertical) reaching $(a_1, a_2)$. (b) In space, $\mathbf{a}$ is the sum of $a_1\mathbf{i}$, $a_2\mathbf{j}$, $a_3\mathbf{k}$ reaching $(a_1, a_2, a_3)$.

```plot
{ "title": "Figure 18(a) — a = a₁i + a₂j", "width": 340, "height": 260, "xRange": [-0.5, 4], "yRange": [-0.5, 3],
  "arrows": [ {"from": [0, 0], "to": [3, 0], "color": "#1f6fb2", "label": "a₁i"},
              {"from": [3, 0], "to": [3, 2], "color": "#2e8b57", "label": "a₂j"},
              {"from": [0, 0], "to": [3, 2], "color": "#24603a", "label": "a"} ],
  "points": [ {"x": 3, "y": 2, "label": "(a₁, a₂)"} ] }
```

```plot
{ "type": "3d", "title": "Figure 18(b) — a = a₁i + a₂j + a₃k", "width": 380, "height": 320,
  "box": {"x": [0, 3], "y": [0, 4], "z": [0, 3]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [ {"from": [0, 0, 0], "to": [2, 0, 0], "label": "a₁i"},
                 {"from": [2, 0, 0], "to": [2, 3, 0], "label": "a₂j"},
                 {"from": [2, 3, 0], "to": [2, 3, 2], "label": "a₃k"},
                 {"from": [0, 0, 0], "to": [2, 3, 2], "label": "a"} ],
  "points3d": [ {"at": [2, 3, 2], "label": "(a₁, a₂, a₃)"} ] }
```

### Example 5 — Working in i, j, k

If $\mathbf{a} = \mathbf{i} + 2\mathbf{j} - 3\mathbf{k}$ and $\mathbf{b} = 4\mathbf{i} + 7\mathbf{k}$, express $2\mathbf{a} + 3\mathbf{b}$ in terms of $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$.

*Solution.* Properties 1, 2, 5, 6 and 7 let you distribute and collect like terms exactly as in ordinary algebra:
$$2\mathbf{a} + 3\mathbf{b} = 2(\mathbf{i} + 2\mathbf{j} - 3\mathbf{k}) + 3(4\mathbf{i} + 7\mathbf{k}) = 2\mathbf{i} + 4\mathbf{j} - 6\mathbf{k} + 12\mathbf{i} + 21\mathbf{k} = 14\mathbf{i} + 4\mathbf{j} + 15\mathbf{k}$$

---

## Unit vectors

A **unit vector** is a vector of length 1; $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ are examples. Unit vectors carry pure direction, which is why they appear everywhere later (directional derivatives in 14.6, unit tangent vectors in 13.3, normals in Chapter 16).

> **(4)** If $\mathbf{a} \ne \mathbf{0}$, the unit vector with the same direction as $\mathbf{a}$ is
> $$\mathbf{u} = \frac{1}{|\mathbf{a}|}\,\mathbf{a} = \frac{\mathbf{a}}{|\mathbf{a}|}$$

Here $\mathbf{a}$ is the given nonzero vector, $|\mathbf{a}|$ its length, and $\mathbf{u}$ the resulting unit vector. Dividing by the length "normalises" the vector.

*Why it works.* Let $c = 1/|\mathbf{a}|$. Then $\mathbf{u} = c\mathbf{a}$ with $c > 0$, so $\mathbf{u}$ points the same way as $\mathbf{a}$, and
$$|\mathbf{u}| = |c\mathbf{a}| = |c|\,|\mathbf{a}| = \frac{1}{|\mathbf{a}|}\,|\mathbf{a}| = 1$$
(The step $|c\mathbf{a}| = |c|\,|\mathbf{a}|$ is the definition of scalar multiplication.) The unit vector in the *opposite* direction is $-\mathbf{a}/|\mathbf{a}|$; exercises asking for "the unit vectors parallel to" a line expect both.

### Example 6 — Normalising a vector

Find the unit vector in the direction of $2\mathbf{i} - \mathbf{j} - 2\mathbf{k}$.

*Solution.* Its length is
$$|2\mathbf{i} - \mathbf{j} - 2\mathbf{k}| = \sqrt{2^2 + (-1)^2 + (-2)^2} = \sqrt{9} = 3$$
so by Equation 4 the unit vector with the same direction is
$$\tfrac13(2\mathbf{i} - \mathbf{j} - 2\mathbf{k}) = \tfrac23\mathbf{i} - \tfrac13\mathbf{j} - \tfrac23\mathbf{k}$$
Check: $\tfrac49 + \tfrac19 + \tfrac49 = 1$.

---

## Applications

Vectors are the language of physics and engineering. In Chapter 13 they describe the velocity and acceleration of objects moving in space; here the topic is forces. A **force** is a vector: it has a magnitude (in pounds or newtons) and a direction. When several forces act on one object, the object feels their vector sum, the **resultant force**. If the object is at rest (equilibrium), the resultant of all forces is $\mathbf{0}$.

### Example 7 — Tensions in two wires

A 100-lb weight hangs from two wires as shown in Figure 19. Find the tensions (forces) $\mathbf{T}_1$ and $\mathbf{T}_2$ in both wires and their magnitudes.

> **Figure 19 — A weight hanging from two wires.** A horizontal ceiling; the left wire makes a $50^\circ$ angle with the ceiling and pulls with tension $\mathbf{T}_1$; the right wire makes a $32^\circ$ angle and pulls with $\mathbf{T}_2$; the wires meet at a knot from which a 100-lb weight hangs.

```plot
{ "title": "Figure 19 — 100-lb weight on two wires", "width": 440, "height": 280, "xRange": [-3.5, 4.5], "yRange": [-2.5, 2.4],
  "curves": [ {"data": [[-3.2, 2], [4.2, 2]], "mode": "line", "color": "#555", "width": 3},
              {"data": [[-1.678, 2], [0, 0]], "mode": "line", "color": "#888"},
              {"data": [[0, 0], [3.2, 2]], "mode": "line", "color": "#888"},
              {"data": [[0, 0], [0, -1.3]], "mode": "line", "color": "#888"} ],
  "fills": [ {"polygon": [[-0.5, -1.3], [0.5, -1.3], [0.6, -2.1], [-0.6, -2.1]], "color": "#7a8597", "opacity": 0.5} ],
  "annotations": [ {"x": -1.2, "y": 1.75, "text": "50°"}, {"x": 2.6, "y": 1.75, "text": "32°"}, {"x": -1.15, "y": 0.8, "text": "T₁"}, {"x": 1.9, "y": 0.8, "text": "T₂"}, {"x": 0, "y": -1.7, "text": "100"} ] }
```

*Solution.* **Step 1: components of each tension.** Figure 20 shows the forces at the knot. $\mathbf{T}_1$ points up and to the left, at $50^\circ$ above the horizontal; $\mathbf{T}_2$ points up and to the right, at $32^\circ$. Resolving each into horizontal and vertical parts (the horizontal part of a vector of length $L$ at angle $\theta$ to the horizontal is $L\cos\theta$, the vertical part $L\sin\theta$):

> **(5)** $$\mathbf{T}_1 = -|\mathbf{T}_1|\cos 50^\circ\,\mathbf{i} + |\mathbf{T}_1|\sin 50^\circ\,\mathbf{j}$$

> **(6)** $$\mathbf{T}_2 = |\mathbf{T}_2|\cos 32^\circ\,\mathbf{i} + |\mathbf{T}_2|\sin 32^\circ\,\mathbf{j}$$

Here $|\mathbf{T}_1|$ and $|\mathbf{T}_2|$ are the unknown magnitudes; the minus sign in (5) records that $\mathbf{T}_1$ pulls to the left.

> **Figure 20 — Forces at the knot.** From the knot: $\mathbf{T}_1$ up-left at $50^\circ$ to the horizontal, $\mathbf{T}_2$ up-right at $32^\circ$, and the weight $\mathbf{w}$ straight down. Drawn to scale with the answers found below.

```plot
{ "title": "Figure 20 — T₁, T₂ and w at the knot (lb)", "width": 420, "height": 340, "xRange": [-80, 80], "yRange": [-110, 80], "xStep": 20, "yStep": 20,
  "arrows": [ {"from": [0, 0], "to": [-55.05, 65.60], "color": "#1f6fb2", "label": "T₁"},
              {"from": [0, 0], "to": [55.05, 34.40], "color": "#2e8b57", "label": "T₂"},
              {"from": [0, 0], "to": [0, -100], "color": "#24603a", "label": "w"} ],
  "lines": [ {"type": "horizontal", "y": 0, "color": "#aaa", "dash": "4 4"} ],
  "annotations": [ {"x": -22, "y": 8, "text": "50°"}, {"x": 24, "y": 6, "text": "32°"} ] }
```

**Step 2: equilibrium.** The weight is $\mathbf{w} = -100\mathbf{j}$. The knot is at rest, so the tensions must cancel the weight:
$$\mathbf{T}_1 + \mathbf{T}_2 = -\mathbf{w} = 100\mathbf{j}$$
Adding (5) and (6):
$$\bigl(-|\mathbf{T}_1|\cos 50^\circ + |\mathbf{T}_2|\cos 32^\circ\bigr)\mathbf{i} + \bigl(|\mathbf{T}_1|\sin 50^\circ + |\mathbf{T}_2|\sin 32^\circ\bigr)\mathbf{j} = 100\mathbf{j}$$

**Step 3: equate components.** Two vectors are equal exactly when their components are equal, so one vector equation becomes two scalar equations:
$$-|\mathbf{T}_1|\cos 50^\circ + |\mathbf{T}_2|\cos 32^\circ = 0$$
$$|\mathbf{T}_1|\sin 50^\circ + |\mathbf{T}_2|\sin 32^\circ = 100$$
The first says the horizontal pulls cancel; the second says the vertical pulls hold up 100 lb.

**Step 4: solve.** From the first equation, $|\mathbf{T}_2| = |\mathbf{T}_1|\cos 50^\circ/\cos 32^\circ$. Substituting into the second:
$$|\mathbf{T}_1|\sin 50^\circ + \frac{|\mathbf{T}_1|\cos 50^\circ}{\cos 32^\circ}\,\sin 32^\circ = 100$$
Factor out $|\mathbf{T}_1|$ and use $\sin 32^\circ/\cos 32^\circ = \tan 32^\circ$:
$$|\mathbf{T}_1| = \frac{100}{\sin 50^\circ + \tan 32^\circ\cos 50^\circ} \approx \frac{100}{0.7660 + 0.6249(0.6428)} \approx 85.64 \text{ lb}$$
and
$$|\mathbf{T}_2| = \frac{|\mathbf{T}_1|\cos 50^\circ}{\cos 32^\circ} \approx 64.91 \text{ lb}$$

**Step 5: the tension vectors.** Putting these magnitudes into (5) and (6):
$$\mathbf{T}_1 \approx -55.05\,\mathbf{i} + 65.60\,\mathbf{j} \qquad \mathbf{T}_2 \approx 55.05\,\mathbf{i} + 34.40\,\mathbf{j}$$

Sanity checks: the $\mathbf{i}$-components cancel, and the $\mathbf{j}$-components add to $100$. The steeper wire ($50^\circ$) carries more of the load, which matches intuition: a wire closer to vertical does more of the lifting. Notice also that the two tensions together ($85.64 + 64.91 \approx 150.6$ lb) exceed the weight; slanted wires waste effort pulling against each other horizontally. This "resolve, then equate components" method is the template for Exercises 26–34.

---

*End of Unit 2 of Section 12.2. Unit 3 is the full exercise set for Section 12.2.*
