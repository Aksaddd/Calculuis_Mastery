# Section 12.4 — Exercises

*Covers pp. 792–794 of the book (PDF pp. 820–822). Full set: Exercises 1–50, then the Discovery Project "The Geometry of a Tetrahedron". Stewart groups them by task; I preserve his groupings and numbering exactly.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Computing cross products (Exercises 1–8)

**1–7.** Find the cross product $\mathbf a\times\mathbf b$ and verify that it is orthogonal to both $\mathbf a$ and $\mathbf b$.

**1.** $\mathbf a = \langle 6, 0, -2\rangle$, $\mathbf b = \langle 0, 8, 0\rangle$

**2.** $\mathbf a = \langle 1, 1, -1\rangle$, $\mathbf b = \langle 2, 4, 6\rangle$

**3.** $\mathbf a = \mathbf i + 3\mathbf j - 2\mathbf k$, $\mathbf b = -\mathbf i + 5\mathbf k$

**4.** $\mathbf a = \mathbf j + 7\mathbf k$, $\mathbf b = 2\mathbf i - \mathbf j + 4\mathbf k$

**5.** $\mathbf a = \mathbf i - \mathbf j - \mathbf k$, $\mathbf b = \tfrac12\mathbf i + \mathbf j + \tfrac12\mathbf k$

**6.** $\mathbf a = \mathbf i + e^t\mathbf j + e^{-t}\mathbf k$, $\mathbf b = 2\mathbf i + e^t\mathbf j - e^{-t}\mathbf k$

**7.** `[HINT]` $\mathbf a = \langle t, t^2, t^3\rangle$, $\mathbf b = \langle 1, 2t, 3t^2\rangle$

**8.** If $\mathbf a = \mathbf i - 2\mathbf k$ and $\mathbf b = \mathbf j + \mathbf k$, find $\mathbf a\times\mathbf b$. Sketch $\mathbf a$, $\mathbf b$ and $\mathbf a\times\mathbf b$ as vectors starting at the origin.

## Using the properties instead of determinants (Exercises 9–13)

**9–12.** Find the vector, not with determinants, but by using properties of cross products.

**9.** $(\mathbf i\times\mathbf j)\times\mathbf k$

**10.** $\mathbf k\times(\mathbf i - 2\mathbf j)$

**11.** $(\mathbf j - \mathbf k)\times(\mathbf k - \mathbf i)$

**12.** $(\mathbf i + \mathbf j)\times(\mathbf i - \mathbf j)$

**13.** `[HINT]` State whether each expression is meaningful. If not, explain why. If so, state whether it is a vector or a scalar.
(a) $\mathbf a\cdot(\mathbf b\times\mathbf c)$ (b) $\mathbf a\times(\mathbf b\cdot\mathbf c)$
(c) $\mathbf a\times(\mathbf b\times\mathbf c)$ (d) $(\mathbf a\cdot\mathbf b)\times\mathbf c$
(e) $(\mathbf a\cdot\mathbf b)\times(\mathbf c\cdot\mathbf d)$ (f) $(\mathbf a\times\mathbf b)\cdot(\mathbf c\times\mathbf d)$

## Length and direction from a picture (Exercises 14–16)

**14–15.** Find $|\mathbf u\times\mathbf v|$ and determine whether $\mathbf u\times\mathbf v$ is directed into the page or out of the page.

**14.** *[Figure: $\mathbf u$ of length $5$ points straight up; $\mathbf v$ of length $10$ starts at the same point and points up and to the right; the angle between them is $60^\circ$.]*

```plot
{ "title": "Exercise 14", "width": 360, "height": 280,
  "xRange": [-1, 10], "yRange": [-0.5, 6.5], "xStep": 1, "yStep": 1,
  "arrows": [
    {"from": [0, 0], "to": [0, 5], "color": "#1f6fb2", "label": "|u| = 5"},
    {"from": [0, 0], "to": [8.66, 5], "color": "#c2185b", "label": "|v| = 10"}
  ],
  "curves": [{"param": {"x": "1.2*cos(t)", "y": "1.2*sin(t)"}, "t": [0.5236, 1.5708], "color": "#888"}],
  "annotations": [{"x": 0.9, "y": 1.6, "text": "60°"}] }
```

**15.** *[Figure: $\mathbf u$ of length $6$ points horizontally to the left; $\mathbf v$ of length $8$ starts at the same point and points down and to the right; the angle between them is $150^\circ$.]*

```plot
{ "title": "Exercise 15", "width": 380, "height": 260,
  "xRange": [-7, 8], "yRange": [-5, 2], "xStep": 1, "yStep": 1,
  "arrows": [
    {"from": [0, 0], "to": [-6, 0], "color": "#1f6fb2", "label": "|u| = 6"},
    {"from": [0, 0], "to": [6.93, -4], "color": "#c2185b", "label": "|v| = 8"}
  ],
  "curves": [{"param": {"x": "1*cos(t)", "y": "1*sin(t)"}, "t": [-0.5236, 3.1416], "color": "#888"}],
  "annotations": [{"x": 0.4, "y": 1.4, "text": "150°"}] }
```

**16.** `[HINT]` The figure shows a vector $\mathbf a$ in the $xy$-plane and a vector $\mathbf b$ in the direction of $\mathbf k$. Their lengths are $|\mathbf a| = 3$ and $|\mathbf b| = 2$.
(a) Find $|\mathbf a\times\mathbf b|$.
(b) Use the right-hand rule to decide whether the components of $\mathbf a\times\mathbf b$ are positive, negative, or $0$.

```plot
{ "type": "3d", "title": "Exercise 16 — a in the xy-plane, b along k", "width": 380, "height": 340,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]},
  "axesLabels": ["x", "y", "z"],
  "vectors3d": [
    {"from": [0, 0, 0], "to": [2.12, 2.12, 0], "label": "a"},
    {"from": [0, 0, 0], "to": [0, 0, 2], "label": "b"}
  ] }
```

*[In the book's figure, $\mathbf a$ lies in the first quadrant of the $xy$-plane, between the positive $x$- and $y$-axes.]*

## Algebraic checks and proofs (Exercises 17–26)

**17.** If $\mathbf a = \langle 1, 2, 1\rangle$ and $\mathbf b = \langle 0, 1, 3\rangle$, find $\mathbf a\times\mathbf b$ and $\mathbf b\times\mathbf a$.

**18.** If $\mathbf a = \langle 3, 1, 2\rangle$, $\mathbf b = \langle -1, 1, 0\rangle$ and $\mathbf c = \langle 0, 0, -4\rangle$, show that $\mathbf a\times(\mathbf b\times\mathbf c) \neq (\mathbf a\times\mathbf b)\times\mathbf c$.

**19.** `[HINT]` Find two unit vectors orthogonal to both $\langle 1, -1, 1\rangle$ and $\langle 0, 4, 4\rangle$.

**20.** Find two unit vectors orthogonal to both $\mathbf i + \mathbf j + \mathbf k$ and $2\mathbf i + \mathbf k$.

**21.** Show that $\mathbf 0\times\mathbf a = \mathbf 0 = \mathbf a\times\mathbf 0$ for any vector $\mathbf a$ in $V_3$.

**22.** Show that $(\mathbf a\times\mathbf b)\cdot\mathbf b = 0$ for all vectors $\mathbf a$ and $\mathbf b$ in $V_3$.

**23.** Prove Property 1 of Theorem 8.

**24.** Prove Property 2 of Theorem 8.

**25.** Prove Property 3 of Theorem 8.

**26.** Prove Property 4 of Theorem 8.

## Areas (Exercises 27–32)

**27.** Find the area of the parallelogram with vertices $A(-2, 1)$, $B(0, 4)$, $C(4, 2)$ and $D(2, -1)$.

```plot
{ "title": "Exercise 27 — parallelogram ABCD", "width": 380, "height": 300,
  "xRange": [-3, 5], "yRange": [-2, 5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[-2,1],[0,4],[4,2],[2,-1]]}],
  "points": [{"x": -2, "y": 1, "label": "A"}, {"x": 0, "y": 4, "label": "B"}, {"x": 4, "y": 2, "label": "C"}, {"x": 2, "y": -1, "label": "D"}] }
```

**28.** Find the area of the parallelogram with vertices $K(1, 2, 3)$, $L(1, 3, 6)$, $M(3, 8, 6)$ and $N(3, 7, 3)$.

**29–32.** (a) Find a nonzero vector orthogonal to the plane through the points $P$, $Q$ and $R$, and (b) find the area of triangle $PQR$.

**29.** `[HINT]` $P(1, 0, 0)$, $Q(0, 2, 0)$, $R(0, 0, 3)$

**30.** $P(2, 1, 5)$, $Q(-1, 3, 4)$, $R(3, 0, 6)$

**31.** `[HINT]` $P(0, -2, 0)$, $Q(4, 1, -2)$, $R(5, 3, 1)$

**32.** $P(-1, 3, 1)$, $Q(0, 5, 2)$, $R(4, 3, -1)$

## Volumes and coplanarity (Exercises 33–38)

**33–34.** Find the volume of the parallelepiped determined by the vectors $\mathbf a$, $\mathbf b$ and $\mathbf c$.

**33.** $\mathbf a = \langle 6, 3, -1\rangle$, $\mathbf b = \langle 0, 1, 2\rangle$, $\mathbf c = \langle 4, -2, 5\rangle$

**34.** $\mathbf a = \mathbf i + \mathbf j - \mathbf k$, $\mathbf b = \mathbf i - \mathbf j + \mathbf k$, $\mathbf c = -\mathbf i + \mathbf j + \mathbf k$

**35–36.** Find the volume of the parallelepiped with adjacent edges $PQ$, $PR$ and $PS$.

**35.** $P(2, 0, -1)$, $Q(4, 1, 0)$, $R(3, -1, 1)$, $S(2, -2, 2)$

**36.** $P(3, 0, 1)$, $Q(-1, 2, 5)$, $R(5, 1, -1)$, $S(0, 4, 2)$

**37.** Use the scalar triple product to verify that the vectors $\mathbf u = \mathbf i + 5\mathbf j - 2\mathbf k$, $\mathbf v = 3\mathbf i - \mathbf j$ and $\mathbf w = 5\mathbf i + 9\mathbf j - 4\mathbf k$ are coplanar.

**38.** Use the scalar triple product to determine whether the points $A(1, 3, 2)$, $B(3, -1, 6)$, $C(5, 2, 0)$ and $D(3, 6, -4)$ lie in the same plane.

## Torque (Exercises 39–42)

**39.** A foot pushes a bicycle pedal with a force of $60$ N, as in the figure. The pedal shaft is $18$ cm long. Find the magnitude of the torque about $P$.

*[Figure: the shaft runs from $P$ (on the right) up and to the left to the pedal, at $10^\circ$ above the horizontal. The $60$-N force acts at the pedal, pointing down and to the left, at $70^\circ$ to the horizontal.]*

```plot
{ "title": "Exercise 39 — bicycle pedal", "width": 420, "height": 300,
  "xRange": [-22, 4], "yRange": [-3, 16], "xStep": 2, "yStep": 2,
  "arrows": [
    {"from": [0, 0], "to": [-17.73, 3.13], "color": "#1f6fb2", "label": "shaft, 18 cm"},
    {"from": [-13.63, 14.41], "to": [-17.73, 3.13], "color": "#c2185b", "label": "60 N"}
  ],
  "lines": [{"type": "horizontal", "y": 0, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": 0, "label": "P"}],
  "annotations": [{"x": -4, "y": 1.3, "text": "10°"}, {"x": -14.2, "y": 6.2, "text": "70°"}] }
```

**40.** Find the magnitude of the torque about $P$ if a $36$-lb force is applied as shown.

*[Figure: from $P$ a bar runs $4$ ft horizontally to the right, then $4$ ft straight down. At the lower end a $36$-lb force points down and to the left, at $30^\circ$ below the horizontal.]*

```plot
{ "title": "Exercise 40", "width": 360, "height": 320,
  "xRange": [-0.5, 5], "yRange": [-6, 1], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0, 0], [4, 0], [4, -4]], "mode": "line", "color": "#1f6fb2", "width": 3}],
  "arrows": [{"from": [4, -4], "to": [1.40, -5.5], "color": "#c2185b", "label": "36 lb"}],
  "lines": [{"type": "horizontal", "y": -4, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": 0, "label": "P"}],
  "annotations": [{"x": 2, "y": 0.35, "text": "4 ft"}, {"x": 4.4, "y": -2, "text": "4 ft"}, {"x": 3, "y": -4.3, "text": "30°"}] }
```

**41.** A wrench $30$ cm long lies along the positive $y$-axis and grips a bolt at the origin. At the end of the wrench a force is applied in the direction $\langle 0, 3, -4\rangle$. How large must the force be to supply $100$ N·m of torque to the bolt?

**42.** Let $\mathbf v = 5\mathbf j$ and let $\mathbf u$ be a vector of length $3$ that starts at the origin and rotates in the $xy$-plane. Find the maximum and minimum values of $|\mathbf u\times\mathbf v|$. In what direction does $\mathbf u\times\mathbf v$ point?

## Distances and identities (Exercises 43–50)

**43.** `[HINT]` (a) Let $P$ be a point not on the line $L$ through the points $Q$ and $R$. Show that the distance $d$ from $P$ to $L$ is
$$d = \frac{|\mathbf a\times\mathbf b|}{|\mathbf a|}$$
where $\mathbf a = \overrightarrow{QR}$ and $\mathbf b = \overrightarrow{QP}$.
(b) Use the formula in part (a) to find the distance from $P(1, 1, 1)$ to the line through $Q(0, 6, 8)$ and $R(-1, 4, 7)$.

**44.** (a) Let $P$ be a point not on the plane through the points $Q$, $R$ and $S$. Show that the distance $d$ from $P$ to the plane is
$$d = \frac{|(\mathbf a\times\mathbf b)\cdot\mathbf c|}{|\mathbf a\times\mathbf b|}$$
where $\mathbf a = \overrightarrow{QR}$, $\mathbf b = \overrightarrow{QS}$ and $\mathbf c = \overrightarrow{QP}$.
(b) Use the formula in part (a) to find the distance from $P(2, 1, 4)$ to the plane through $Q(1, 0, 0)$, $R(0, 2, 0)$ and $S(0, 0, 3)$.

**45.** `[HINT]` Prove that $(\mathbf a - \mathbf b)\times(\mathbf a + \mathbf b) = 2(\mathbf a\times\mathbf b)$.

**46.** Prove Property 6 of Theorem 8, that is,
$$\mathbf a\times(\mathbf b\times\mathbf c) = (\mathbf a\cdot\mathbf c)\,\mathbf b - (\mathbf a\cdot\mathbf b)\,\mathbf c$$

**47.** Use Exercise 46 to prove that
$$\mathbf a\times(\mathbf b\times\mathbf c) + \mathbf b\times(\mathbf c\times\mathbf a) + \mathbf c\times(\mathbf a\times\mathbf b) = \mathbf 0$$

**48.** Prove that
$$(\mathbf a\times\mathbf b)\cdot(\mathbf c\times\mathbf d) = \begin{vmatrix} \mathbf a\cdot\mathbf c & \mathbf b\cdot\mathbf c \\ \mathbf a\cdot\mathbf d & \mathbf b\cdot\mathbf d \end{vmatrix}$$

**49.** `[HINT]` Suppose that $\mathbf a \neq \mathbf 0$.
(a) If $\mathbf a\cdot\mathbf b = \mathbf a\cdot\mathbf c$, does it follow that $\mathbf b = \mathbf c$?
(b) If $\mathbf a\times\mathbf b = \mathbf a\times\mathbf c$, does it follow that $\mathbf b = \mathbf c$?
(c) If $\mathbf a\cdot\mathbf b = \mathbf a\cdot\mathbf c$ and $\mathbf a\times\mathbf b = \mathbf a\times\mathbf c$, does it follow that $\mathbf b = \mathbf c$?

**50.** If $\mathbf v_1$, $\mathbf v_2$ and $\mathbf v_3$ are noncoplanar vectors, let
$$\mathbf k_1 = \frac{\mathbf v_2\times\mathbf v_3}{\mathbf v_1\cdot(\mathbf v_2\times\mathbf v_3)} \qquad \mathbf k_2 = \frac{\mathbf v_3\times\mathbf v_1}{\mathbf v_1\cdot(\mathbf v_2\times\mathbf v_3)} \qquad \mathbf k_3 = \frac{\mathbf v_1\times\mathbf v_2}{\mathbf v_1\cdot(\mathbf v_2\times\mathbf v_3)}$$
(Stewart notes that these vectors arise in crystallography: the integer combinations $n_1\mathbf v_1 + n_2\mathbf v_2 + n_3\mathbf v_3$ form a *lattice* for a crystal, and the corresponding combinations of $\mathbf k_1, \mathbf k_2, \mathbf k_3$ form the *reciprocal lattice*.)
(a) Show that $\mathbf k_i$ is perpendicular to $\mathbf v_j$ if $i \neq j$.
(b) Show that $\mathbf k_i\cdot\mathbf v_i = 1$ for $i = 1, 2, 3$.
(c) Show that $\mathbf k_1\cdot(\mathbf k_2\times\mathbf k_3) = \dfrac{1}{\mathbf v_1\cdot(\mathbf v_2\times\mathbf v_3)}$.

---

## Discovery Project — The Geometry of a Tetrahedron

A tetrahedron is a solid with four vertices $P$, $Q$, $R$, $S$ and four triangular faces.

> **Figure — Tetrahedron PQRS.** Four vertices joined by six edges; the face $QRS$ is shaded as the base and $P$ sits above it. Drawn below with $S$ at the origin and $P$, $Q$, $R$ on the axes, the "trirectangular" case of Problem 3.

```plot
{ "type": "3d", "title": "Discovery Project — tetrahedron PQRS", "width": 420, "height": 360,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]},
  "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "3*t", "y": "0", "z": "0", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "0", "y": "3*t", "z": "0", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "0", "y": "0", "z": "3*t", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "3 - 3*t", "y": "3*t", "z": "0", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "3 - 3*t", "y": "0", "z": "3*t", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "0", "y": "3 - 3*t", "z": "3*t", "t": [0, 1], "color": "#1f6fb2"}
  ],
  "points3d": [{"at": [0, 0, 3], "label": "P"}, {"at": [3, 0, 0], "label": "Q"}, {"at": [0, 3, 0], "label": "R"}, {"at": [0, 0, 0], "label": "S"}] }
```

**1.** Let $\mathbf v_1, \mathbf v_2, \mathbf v_3, \mathbf v_4$ be vectors whose lengths are the areas of the faces opposite $P$, $Q$, $R$, $S$ respectively, and whose directions are perpendicular to those faces and point outward. Show that $\mathbf v_1 + \mathbf v_2 + \mathbf v_3 + \mathbf v_4 = \mathbf 0$.

**2.** The volume $V$ of a tetrahedron is one-third of (distance from a vertex to the opposite face) $\times$ (area of that face).
(a) Find a formula for the volume of a tetrahedron in terms of the coordinates of its vertices $P$, $Q$, $R$, $S$.
(b) Find the volume of the tetrahedron with vertices $P(1, 1, 1)$, $Q(1, 2, 3)$, $R(1, 1, 2)$ and $S(3, -1, 2)$.

**3.** Suppose the tetrahedron has a trirectangular vertex $S$ (all three angles at $S$ are right angles). Let $A$, $B$, $C$ be the areas of the three faces meeting at $S$ and $D$ the area of the opposite face $PQR$. Using Problem 1 or otherwise, show that
$$D^2 = A^2 + B^2 + C^2$$
(a three-dimensional Pythagorean Theorem).

*Strategy notes.* For 1, write each face's outward area vector as half a cross product of two edge vectors taken in a consistent order, then add and watch the terms cancel. For 2(a), combine "area of base = $\tfrac12|\mathbf a\times\mathbf b|$" with the distance formula of Exercise 44: the cross-product lengths cancel and you get $V = \tfrac16\,|\overrightarrow{PQ}\cdot(\overrightarrow{PR}\times\overrightarrow{PS})|$, one-sixth of the parallelepiped. For 3, in the trirectangular case the three face vectors at $S$ are mutually perpendicular, so square the relation from Problem 1.

---

## Study guide

**Must-do list.**

- **1–5** — fluency with the determinant expansion, and the habit of checking the answer by dotting with each factor (if a dot product is not $0$, the middle component is usually the culprit).
- **9–12** — expanding with Theorem 8 and the $\mathbf i \to \mathbf j \to \mathbf k$ cycle; fast and often quicker than a determinant.
- **13** — type-checking: you cannot cross a scalar, and you cannot dot a scalar. This kind of reasoning prevents many errors later in Chapters 13–16.
- **14–16** — Theorem 6 and the right-hand rule from a picture; be careful to use the tail-to-tail angle.
- **19** — two unit normals: the cross product and its negative, each divided by its length.
- **28–31** — areas of parallelograms and triangles in space; 29–31 are the "normal vector to a plane" computation you will reuse in Section 12.5.
- **33, 35, 38** — volume by scalar triple product and the four-points coplanarity test.
- **39–41** — torque with honest angle reading.
- **43–44** — the distance formulas from a point to a line and to a plane; 44 reappears in Section 12.5.
- **49** — why you cannot "cancel" $\mathbf a$ in a dot or cross product, and why knowing both together is enough.

**Theory track.** 22–26 and 46–48 make you prove the algebra; 47 (the Jacobi identity) and 48 (which contains Lagrange's identity as the case $\mathbf c = \mathbf a$, $\mathbf d = \mathbf b$) are worth doing if you plan any linear algebra or physics. Exercise 50 introduces the reciprocal basis, which is the same construction as the dual basis in linear algebra and the reciprocal lattice in solid-state physics.

---

*End of Section 12.4. Section 12.5 turns these tools into equations of lines and planes.*
