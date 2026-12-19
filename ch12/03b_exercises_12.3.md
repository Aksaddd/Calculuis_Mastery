# Section 12.3 — Exercises

*Covers pp. 784–786 of the book (PDF pp. 812–814). Full set: Exercises 1–60. I keep Stewart's numbering, groupings and data; the statements are condensed in my own words, so check the book for exact phrasing.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Meaning of expressions; dot products from the definition and from Theorem 3 (Exercises 1–14)

**1.** Decide which of these expressions make sense and which do not, and explain why.
(a) $(\mathbf a\cdot\mathbf b)\cdot\mathbf c$ (b) $(\mathbf a\cdot\mathbf b)\,\mathbf c$ (c) $|\mathbf a|\,(\mathbf b\cdot\mathbf c)$ (d) $\mathbf a\cdot(\mathbf b + \mathbf c)$ (e) $\mathbf a\cdot\mathbf b + \mathbf c$ (f) $|\mathbf a|\cdot(\mathbf b + \mathbf c)$

**2.** Two vectors have lengths $6$ and $\tfrac13$ and meet at an angle of $\pi/4$. Find their dot product.

**3–10.** Find $\mathbf a\cdot\mathbf b$.

**3.** $\mathbf a = \langle -2, \tfrac13\rangle$, $\mathbf b = \langle -5, 12\rangle$

**4.** $\mathbf a = \langle -2, 3\rangle$, $\mathbf b = \langle 0.7, 1.2\rangle$

**5.** $\mathbf a = \langle 4, 1, \tfrac14\rangle$, $\mathbf b = \langle 6, -3, -8\rangle$

**6.** $\mathbf a = \langle s, 2s, 3s\rangle$, $\mathbf b = \langle t, -t, 5t\rangle$

**7.** $\mathbf a = \mathbf i - 2\mathbf j + 3\mathbf k$, $\mathbf b = 5\mathbf i + 9\mathbf k$

**8.** $\mathbf a = 4\mathbf j - 3\mathbf k$, $\mathbf b = 2\mathbf i + 4\mathbf j + 6\mathbf k$

**9.** $|\mathbf a| = 6$, $|\mathbf b| = 5$, angle between $\mathbf a$ and $\mathbf b$ equal to $2\pi/3$

**10.** $|\mathbf a| = 3$, $|\mathbf b| = \sqrt6$, angle between $\mathbf a$ and $\mathbf b$ equal to $45^\circ$

**11–12.** Given that $\mathbf u$ is a unit vector, find $\mathbf u\cdot\mathbf v$ and $\mathbf u\cdot\mathbf w$.

**11.** `[HINT]` *(Figure: an equilateral triangle. $\mathbf u$ runs down its left side from the top vertex to the bottom-left vertex, $\mathbf v$ runs down its right side from the top vertex to the bottom-right vertex, and $\mathbf w$ runs along the base from bottom-left to bottom-right. Since $\mathbf u$ is a unit vector, every side has length 1.)*

> **Figure for Exercise 11 — Equilateral triangle of unit vectors.** Top vertex at $(0.5, \sqrt3/2)$, base from $(0, 0)$ to $(1, 0)$; arrows $\mathbf u$ (top to bottom-left), $\mathbf v$ (top to bottom-right), $\mathbf w$ (bottom-left to bottom-right).

```plot
{ "title": "Exercise 11", "width": 360, "height": 320, "xRange": [-0.3, 1.3], "yRange": [-0.2, 1.1],
  "xStep": 0.5, "yStep": 0.5, "xLabel": "", "yLabel": "",
  "arrows": [
    {"from": [0.5, 0.866], "to": [0, 0], "label": "", "color": "#1f6fb2"},
    {"from": [0.5, 0.866], "to": [1, 0], "label": "", "color": "#1f6fb2"},
    {"from": [0, 0], "to": [1, 0], "label": "", "color": "#1f6fb2"}
  ],
  "annotations": [{"x": 0.12, "y": 0.5, "text": "u"}, {"x": 0.88, "y": 0.5, "text": "v"}, {"x": 0.5, "y": -0.1, "text": "w"}] }
```

**12.** *(Figure: a square of side 1 with both diagonals drawn. $\mathbf u$ lies along the top side, pointing right; $\mathbf w$ lies along the left side; $\mathbf v$ runs from the top-left corner to the centre of the square, along a diagonal.)*

> **Figure for Exercise 12 — Unit square.** Square with corners $(0,0)$, $(1,0)$, $(1,1)$, $(0,1)$ and both diagonals; $\mathbf u$ from $(0,1)$ to $(1,1)$, $\mathbf v$ from $(0,1)$ to the centre $(\tfrac12, \tfrac12)$, $\mathbf w$ along the left side from $(0,1)$ to $(0,0)$; a right-angle mark at the bottom-right corner.

```plot
{ "title": "Exercise 12", "width": 340, "height": 340, "xRange": [-0.2, 1.2], "yRange": [-0.2, 1.2],
  "xStep": 0.5, "yStep": 0.5, "xLabel": "", "yLabel": "",
  "curves": [
    {"data": [[0, 0], [1, 0], [1, 1]], "mode": "line", "color": "#333", "width": 1},
    {"data": [[0, 0], [1, 1]], "mode": "line", "color": "#333", "width": 1},
    {"data": [[0.5, 0.5], [1, 0]], "mode": "line", "color": "#333", "width": 1}
  ],
  "arrows": [
    {"from": [0, 1], "to": [1, 1], "label": "u", "color": "#1f6fb2"},
    {"from": [0, 1], "to": [0.5, 0.5], "label": "v", "color": "#1f6fb2"},
    {"from": [0, 1], "to": [0, 0], "label": "w", "color": "#1f6fb2", "labelDx": -16}
  ] }
```

**13.** (a) Verify that $\mathbf i\cdot\mathbf j = \mathbf j\cdot\mathbf k = \mathbf k\cdot\mathbf i = 0$.
(b) Verify that $\mathbf i\cdot\mathbf i = \mathbf j\cdot\mathbf j = \mathbf k\cdot\mathbf k = 1$.

**14.** In one day a street vendor sells $a$ hamburgers at \$2 each, $b$ hot dogs at \$1.50 each and $c$ soft drinks at \$1 each. With $\mathbf A = \langle a, b, c\rangle$ and $\mathbf P = \langle 2, 1.5, 1\rangle$, interpret $\mathbf A\cdot\mathbf P$.

---

## Angles between vectors (Exercises 15–22)

**15–20.** Find the angle between the vectors: give an exact expression first, then round to the nearest degree.

**15.** $\mathbf a = \langle -8, 6\rangle$, $\mathbf b = \langle \sqrt7, 3\rangle$

**16.** $\mathbf a = \langle \sqrt3, 1\rangle$, $\mathbf b = \langle 0, 5\rangle$

**17.** $\mathbf a = \langle 3, -1, 5\rangle$, $\mathbf b = \langle -2, 4, 3\rangle$

**18.** $\mathbf a = \langle 4, 0, 2\rangle$, $\mathbf b = \langle 2, -1, 0\rangle$

**19.** `[HINT]` $\mathbf a = \mathbf j + \mathbf k$, $\mathbf b = \mathbf i + 2\mathbf j - 3\mathbf k$

**20.** $\mathbf a = \mathbf i + 2\mathbf j - 2\mathbf k$, $\mathbf b = 4\mathbf i - 3\mathbf k$

**21–22.** Find the three angles of the triangle with the given vertices, to the nearest degree.

**21.** $A(1, 0)$, $B(3, 6)$, $C(-1, 4)$

**22.** $D(0, 1, 1)$, $E(-2, 4, 3)$, $F(1, 2, -1)$

---

## Orthogonality (Exercises 23–28)

**23–24.** Decide whether each pair of vectors is orthogonal, parallel, or neither.

**23.** (a) $\mathbf a = \langle -5, 3, 7\rangle$, $\mathbf b = \langle 6, -8, 2\rangle$
(b) $\mathbf a = \langle 4, 6\rangle$, $\mathbf b = \langle -3, 2\rangle$
(c) $\mathbf a = -\mathbf i + 2\mathbf j + 5\mathbf k$, $\mathbf b = 3\mathbf i + 4\mathbf j - \mathbf k$
(d) $\mathbf a = 2\mathbf i + 6\mathbf j - 4\mathbf k$, $\mathbf b = -3\mathbf i - 9\mathbf j + 6\mathbf k$

**24.** (a) $\mathbf u = \langle -3, 9, 6\rangle$, $\mathbf v = \langle 4, -12, -8\rangle$
(b) $\mathbf u = \mathbf i - \mathbf j + 2\mathbf k$, $\mathbf v = 2\mathbf i - \mathbf j + \mathbf k$
(c) $\mathbf u = \langle a, b, c\rangle$, $\mathbf v = \langle -b, a, 0\rangle$

**25.** Using vectors, determine whether the triangle with vertices $P(1, -3, -2)$, $Q(2, 0, -4)$, $R(6, -2, -5)$ has a right angle.

**26.** Find all values of $b$ for which $\langle -6, b, 2\rangle$ and $\langle b, b^2, b\rangle$ are orthogonal.

**27.** `[HINT]` Find a unit vector orthogonal to both $\mathbf i + \mathbf j$ and $\mathbf i + \mathbf k$.

**28.** Find two unit vectors that make a $60^\circ$ angle with $\mathbf v = \langle 3, 4\rangle$.

---

## Direction cosines and direction angles (Exercises 29–34)

**29–33.** Find the direction cosines and the direction angles of the vector (angles to the nearest degree).

**29.** $\langle 3, 4, 5\rangle$

**30.** $\langle 1, -2, -1\rangle$

**31.** $2\mathbf i + 3\mathbf j - 6\mathbf k$

**32.** $2\mathbf i - \mathbf j + 2\mathbf k$

**33.** $\langle c, c, c\rangle$, where $c > 0$

**34.** A vector has direction angles $\alpha = \pi/4$ and $\beta = \pi/3$. Find its third direction angle $\gamma$.

---

## Projections (Exercises 35–44)

**35–40.** Find the scalar projection and the vector projection of $\mathbf b$ onto $\mathbf a$.

**35.** $\mathbf a = \langle 3, -4\rangle$, $\mathbf b = \langle 5, 0\rangle$

**36.** $\mathbf a = \langle 1, 2\rangle$, $\mathbf b = \langle -4, 1\rangle$

**37.** $\mathbf a = \langle 3, 6, -2\rangle$, $\mathbf b = \langle 1, 2, 3\rangle$

**38.** $\mathbf a = \langle -2, 3, -6\rangle$, $\mathbf b = \langle 5, -1, 4\rangle$

**39.** $\mathbf a = 2\mathbf i - \mathbf j + 4\mathbf k$, $\mathbf b = \mathbf j + \tfrac12\mathbf k$

**40.** $\mathbf a = \mathbf i + \mathbf j + \mathbf k$, $\mathbf b = \mathbf i - \mathbf j + \mathbf k$

**41.** `[HINT]` Prove that $\operatorname{orth}_{\mathbf a}\mathbf b = \mathbf b - \operatorname{proj}_{\mathbf a}\mathbf b$ is orthogonal to $\mathbf a$. (This vector is called an **orthogonal projection** of $\mathbf b$.)

**42.** For the vectors of Exercise 36, find $\operatorname{orth}_{\mathbf a}\mathbf b$, and draw $\mathbf a$, $\mathbf b$, $\operatorname{proj}_{\mathbf a}\mathbf b$ and $\operatorname{orth}_{\mathbf a}\mathbf b$.

**43.** `[HINT]` With $\mathbf a = \langle 3, 0, -1\rangle$, find a vector $\mathbf b$ for which $\operatorname{comp}_{\mathbf a}\mathbf b = 2$.

**44.** Let $\mathbf a$ and $\mathbf b$ be nonzero vectors.
(a) When is $\operatorname{comp}_{\mathbf a}\mathbf b = \operatorname{comp}_{\mathbf b}\mathbf a$?
(b) When is $\operatorname{proj}_{\mathbf a}\mathbf b = \operatorname{proj}_{\mathbf b}\mathbf a$?

---

## Work (Exercises 45–48)

**45.** The force $\mathbf F = 8\mathbf i - 6\mathbf j + 9\mathbf k$ moves an object in a straight line from $(0, 10, 8)$ to $(6, 12, 20)$. Distances are in metres, force in newtons. Find the work done.

**46.** A tow truck pulls a stalled car 1 km along a road. The chain is at $30^\circ$ to the road and carries a tension of 1500 N. How much work does the truck do?

**47.** A rope pulls a sled along a level snowy path: a 30-lb force at $40^\circ$ above the horizontal moves the sled 80 ft. Find the work done by the force.

**48.** A boat sails due south while a wind of magnitude 400 lb blows in the direction S$36^\circ$E. Find the work the wind does as the boat moves 120 ft.

---

## Further problems and proofs (Exercises 49–60)

**49.** `[HINT]` Using a scalar projection, show that the distance from the point $P_1(x_1, y_1)$ to the line $ax + by + c = 0$ is
$$\frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}$$
Then use the formula to find the distance from $(-2, 3)$ to the line $3x - 4y + 5 = 0$.

**50.** With $\mathbf r = \langle x, y, z\rangle$, $\mathbf a = \langle a_1, a_2, a_3\rangle$ and $\mathbf b = \langle b_1, b_2, b_3\rangle$, show that $(\mathbf r - \mathbf a)\cdot(\mathbf r - \mathbf b) = 0$ is the equation of a sphere, and find its centre and radius.

**51.** `[HINT]` Find the angle between a diagonal of a cube and one of the cube's edges.

**52.** Find the angle between a diagonal of a cube and a diagonal of one of its faces.

**53.** In a methane molecule, CH$_4$, the four hydrogen atoms sit at the vertices of a regular tetrahedron and the carbon atom at its centroid. The *bond angle* is the angle H–C–H between the lines from the carbon atom to two of the hydrogen atoms. Show that it is about $109.5^\circ$. [Stewart's suggestion: place the hydrogens at $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$ and $(1, 1, 1)$, as in the figure; then the centroid is $(\tfrac12, \tfrac12, \tfrac12)$.]

> **Figure for Exercise 53 — The methane tetrahedron.** Three-dimensional axes. Hydrogen atoms H at $(1,0,0)$, $(0,1,0)$, $(0,0,1)$ and $(1,1,1)$, the carbon atom C at $(\tfrac12, \tfrac12, \tfrac12)$, and the four C–H bonds drawn from C to each H.

```plot
{ "type": "3d", "title": "Exercise 53 — CH₄", "width": 420, "height": 360,
  "box": {"x": [0, 1.2], "y": [0, 1.2], "z": [0, 1.2]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "0.5 + 0.5*t", "y": "0.5 - 0.5*t", "z": "0.5 - 0.5*t", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "0.5 - 0.5*t", "y": "0.5 + 0.5*t", "z": "0.5 - 0.5*t", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "0.5 - 0.5*t", "y": "0.5 - 0.5*t", "z": "0.5 + 0.5*t", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "0.5 + 0.5*t", "y": "0.5 + 0.5*t", "z": "0.5 + 0.5*t", "t": [0, 1], "color": "#1f6fb2"}
  ],
  "points3d": [
    {"at": [0.5, 0.5, 0.5], "label": "C", "color": "#24603a"},
    {"at": [1, 0, 0], "label": "H"}, {"at": [0, 1, 0], "label": "H"}, {"at": [0, 0, 1], "label": "H"}, {"at": [1, 1, 1], "label": "H"}
  ] }
```

**54.** Suppose $\mathbf c = |\mathbf a|\,\mathbf b + |\mathbf b|\,\mathbf a$, with $\mathbf a$, $\mathbf b$, $\mathbf c$ all nonzero. Show that $\mathbf c$ bisects the angle between $\mathbf a$ and $\mathbf b$.

**55.** Prove Properties 2, 4 and 5 of the dot product (Theorem 2).

**56.** A quadrilateral has all four sides equal in length and its opposite sides parallel. Use vectors to show that its diagonals are perpendicular.

**57.** `[HINT]` Prove the Cauchy–Schwarz Inequality from Theorem 3:
$$|\mathbf a\cdot\mathbf b| \le |\mathbf a|\,|\mathbf b|$$

**58.** The Triangle Inequality for vectors says
$$|\mathbf a + \mathbf b| \le |\mathbf a| + |\mathbf b|$$
(a) Interpret the Triangle Inequality geometrically.
(b) Prove it with the help of the Cauchy–Schwarz Inequality of Exercise 57. [Stewart's suggestion: start from $|\mathbf a + \mathbf b|^2 = (\mathbf a + \mathbf b)\cdot(\mathbf a + \mathbf b)$ and expand with Property 3.]

**59.** The Parallelogram Law says
$$|\mathbf a + \mathbf b|^2 + |\mathbf a - \mathbf b|^2 = 2|\mathbf a|^2 + 2|\mathbf b|^2$$
(a) Interpret the Parallelogram Law geometrically.
(b) Prove it. (Use the same idea as in Exercise 58.)

**60.** Show that if $\mathbf u + \mathbf v$ and $\mathbf u - \mathbf v$ are orthogonal, then $\mathbf u$ and $\mathbf v$ have equal lengths.

---

## Study guide

The section has three ideas: compute $\mathbf a\cdot\mathbf b$, read geometry from it (angle, orthogonality, sign), and project. A short must-do list:

- **1** — forces you to notice that $\mathbf a\cdot\mathbf b$ is a *number*; the type-checking habit saves many later mistakes.
- **7, 9** — one dot product from components, one from Theorem 3.
- **17, 21** — the full angle computation (Corollary 6), and its use inside a triangle where you must first build the side vectors.
- **23, 26** — orthogonal versus parallel; 26 turns orthogonality into a polynomial equation in $b$.
- **27** — a unit vector orthogonal to two given vectors, set up as two dot-product equations (the cross product in 12.4 will do this in one step).
- **29, 34** — direction cosines and Equation 10.
- **36, 41, 42** — projection, the perpendicular remainder, and a picture of both: the geometry behind least squares.
- **45, 47** — work as $\mathbf F\cdot\mathbf D$ from components and from magnitudes and an angle.
- **49** — the point-to-line distance formula, a classic use of scalar projection; its 3-D analogue for planes appears in 12.5.
- **57, 58** — Cauchy–Schwarz and the Triangle Inequality, the two inequalities you will use for the rest of mathematics.
- **53** — a satisfying applied angle computation (the tetrahedral angle $\cos^{-1}(-\tfrac13)$).
