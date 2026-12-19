# Section 12.2 — Exercises

*Covers pp. 777–778 of the book (PDF pp. 805–806). Full set: Exercises 1–46. Stewart groups them by task; I keep his groupings and numbering, with each task stated in brief.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Vectors or scalars, and vectors in pictures (Exercises 1–6)

**1.** Decide whether each quantity is a vector or a scalar, and explain.
(a) The price of a theater ticket
(b) The current in a river
(c) The initial flight path from Houston to Dallas
(d) The world's population

**2.** How are the point $(4, 7)$ and the vector $\langle 4, 7\rangle$ related? Illustrate with a sketch.

**3.** `[HINT]` In the parallelogram $ABCD$ below, whose diagonals meet at $E$, list all the vectors that are equal.

> **Figure — Exercise 3.** Parallelogram $ABCD$ ($A$ top left, $B$ top right, $C$ bottom right, $D$ bottom left) with arrows along the sides and along the four half-diagonals through the centre $E$.

```plot
{ "title": "Exercise 3 — Parallelogram ABCD", "width": 400, "height": 280, "xRange": [-0.5, 5.5], "yRange": [-0.5, 3.5],
  "arrows": [ {"from": [1, 3], "to": [5, 3], "color": "#1f6fb2"},
              {"from": [0, 0], "to": [4, 0], "color": "#1f6fb2"},
              {"from": [0, 0], "to": [1, 3], "color": "#1f6fb2"},
              {"from": [4, 0], "to": [5, 3], "color": "#1f6fb2"},
              {"from": [0, 0], "to": [2.5, 1.5], "color": "#1f6fb2"},
              {"from": [2.5, 1.5], "to": [5, 3], "color": "#1f6fb2"},
              {"from": [2.5, 1.5], "to": [1, 3], "color": "#1f6fb2"},
              {"from": [4, 0], "to": [2.5, 1.5], "color": "#1f6fb2"} ],
  "points": [ {"x": 1, "y": 3, "label": "A"}, {"x": 5, "y": 3, "label": "B"}, {"x": 4, "y": 0, "label": "C"}, {"x": 0, "y": 0, "label": "D"}, {"x": 2.5, "y": 1.5, "label": "E"} ] }
```

**4.** Express each combination as a single vector, using the points in the figure.
(a) $\overrightarrow{PQ} + \overrightarrow{QR}$
(b) $\overrightarrow{RP} + \overrightarrow{PS}$
(c) $\overrightarrow{QS} - \overrightarrow{PS}$
(d) $\overrightarrow{RS} + \overrightarrow{SP} + \overrightarrow{PQ}$

> **Figure — Exercise 4.** Four points $Q$ (top left), $P$ (upper right), $R$ (bottom left), $S$ (lower right), joined by the segments $QP$, $QR$, $QS$, $RP$, $RS$.

```plot
{ "title": "Exercise 4 — Points P, Q, R, S", "width": 360, "height": 280, "xRange": [-0.5, 3.5], "yRange": [-0.5, 3.5],
  "curves": [ {"data": [[1, 3], [2.3, 2.6]], "mode": "line", "color": "#1f6fb2"},
              {"data": [[1, 3], [0, 0]], "mode": "line", "color": "#1f6fb2"},
              {"data": [[1, 3], [3, 0.4]], "mode": "line", "color": "#1f6fb2"},
              {"data": [[0, 0], [2.3, 2.6]], "mode": "line", "color": "#1f6fb2"},
              {"data": [[0, 0], [3, 0.4]], "mode": "line", "color": "#1f6fb2"} ],
  "points": [ {"x": 1, "y": 3, "label": "Q"}, {"x": 2.3, "y": 2.6, "label": "P"}, {"x": 0, "y": 0, "label": "R"}, {"x": 3, "y": 0.4, "label": "S"} ] }
```

**5.** Copy the vectors in the figure and use them to draw:
(a) $\mathbf{u} + \mathbf{v}$
(b) $\mathbf{u} - \mathbf{v}$
(c) $\mathbf{v} + \mathbf{w}$
(d) $\mathbf{w} + \mathbf{v} + \mathbf{u}$

> **Figure — Exercise 5.** Three vectors side by side: $\mathbf{u}$ long, pointing left and slightly down; $\mathbf{v}$ pointing down and to the right; $\mathbf{w}$ short, pointing straight up.

```plot
{ "title": "Exercise 5 — u, v, w", "width": 420, "height": 200, "xRange": [-0.5, 6], "yRange": [-0.5, 1.5],
  "arrows": [ {"from": [2.6, 1], "to": [0, 0.1], "color": "#1f6fb2", "label": "u"},
              {"from": [3.2, 1], "to": [4.3, 0], "color": "#2e8b57", "label": "v"},
              {"from": [5.2, 0.2], "to": [5.2, 1.1], "color": "#24603a", "label": "w"} ] }
```

**6.** Copy the vectors in the figure and use them to draw:
(a) $\mathbf{a} + \mathbf{b}$
(b) $\mathbf{a} - \mathbf{b}$
(c) $2\mathbf{a}$
(d) $-\tfrac12\mathbf{b}$
(e) $2\mathbf{a} + \mathbf{b}$
(f) $\mathbf{b} - 3\mathbf{a}$

> **Figure — Exercise 6.** $\mathbf{a}$ and $\mathbf{b}$ share a tail: $\mathbf{a}$ is short and nearly vertical (up, slightly right); $\mathbf{b}$ is long, pointing up and to the right at a shallow angle.

```plot
{ "title": "Exercise 6 — a and b", "width": 400, "height": 240, "xRange": [-0.5, 4], "yRange": [-0.5, 2.5],
  "arrows": [ {"from": [0, 0], "to": [0.3, 1.2], "color": "#1f6fb2", "label": "a"},
              {"from": [0, 0], "to": [3, 1.8], "color": "#2e8b57", "label": "b"} ] }
```

---

## Vectors from directed segments (Exercises 7–12)

**7–12.** Find the vector $\mathbf{a}$ represented by the directed segment $\overrightarrow{AB}$. Draw $\overrightarrow{AB}$ together with the equivalent arrow that starts at the origin.

**7.** $A(2, 3)$, $B(-2, 1)$

**8.** $A(-2, -2)$, $B(5, 3)$

**9.** $A(-1, 3)$, $B(2, 2)$

**10.** $A(2, 1)$, $B(0, 6)$

**11.** `[HINT]` $A(0, 3, 1)$, $B(2, 3, -1)$

**12.** $A(4, 0, -2)$, $B(4, 2, 1)$

---

## Sums (Exercises 13–16)

**13–16.** Add the two vectors and illustrate the sum geometrically.

**13.** $\langle -1, 4\rangle$, $\langle 6, -2\rangle$

**14.** $\langle -2, -1\rangle$, $\langle 5, 7\rangle$

**15.** $\langle 0, 1, 2\rangle$, $\langle 0, 0, -3\rangle$

**16.** $\langle -1, 0, 2\rangle$, $\langle 0, 4, 0\rangle$

---

## Combinations and lengths (Exercises 17–20)

**17–20.** Find $\mathbf{a} + \mathbf{b}$, $2\mathbf{a} + 3\mathbf{b}$, $|\mathbf{a}|$, and $|\mathbf{a} - \mathbf{b}|$.

**17.** $\mathbf{a} = \langle 5, -12\rangle$, $\mathbf{b} = \langle -3, -6\rangle$

**18.** $\mathbf{a} = 4\mathbf{i} + \mathbf{j}$, $\mathbf{b} = \mathbf{i} - 2\mathbf{j}$

**19.** $\mathbf{a} = \mathbf{i} + 2\mathbf{j} - 3\mathbf{k}$, $\mathbf{b} = -2\mathbf{i} - \mathbf{j} + 5\mathbf{k}$

**20.** $\mathbf{a} = 2\mathbf{i} - 4\mathbf{j} + 4\mathbf{k}$, $\mathbf{b} = 2\mathbf{j} - \mathbf{k}$

---

## Unit vectors and vectors of given length (Exercises 21–25)

**21–23.** Find a unit vector pointing in the same direction as the given vector.

**21.** $-3\mathbf{i} + 7\mathbf{j}$

**22.** $\langle -4, 2, 4\rangle$

**23.** `[HINT]` $8\mathbf{i} - \mathbf{j} + 4\mathbf{k}$

**24.** Find a vector of length 6 pointing in the same direction as $\langle -2, 4, 2\rangle$.

**25.** `[HINT]` A vector $\mathbf{v}$ lies in the first quadrant, makes an angle $\pi/3$ with the positive $x$-axis, and has $|\mathbf{v}| = 4$. Write $\mathbf{v}$ in component form.

---

## Forces and velocities (Exercises 26–34)

**26.** A child pulls a sled along a level, snowy path with a force of 50 N directed $38^\circ$ above the horizontal. Find the horizontal and vertical components of the force.

**27.** A quarterback throws a football at speed 60 ft/s with angle of elevation $40^\circ$. Find the horizontal and vertical components of its velocity vector.

**28–29.** Find the magnitude of the resultant force and the angle it makes with the positive $x$-axis.

**28.**

> **Figure — Exercise 28.** Two forces from the origin: 20 lb at $45^\circ$ above the positive $x$-axis, and 16 lb at $30^\circ$ below it.

```plot
{ "title": "Exercise 28 — 20 lb at 45°, 16 lb at −30°", "width": 360, "height": 300, "xRange": [-4, 24], "yRange": [-12, 18], "xStep": 4, "yStep": 4,
  "arrows": [ {"from": [0, 0], "to": [14.14, 14.14], "color": "#24603a", "label": "20 lb"},
              {"from": [0, 0], "to": [13.86, -8], "color": "#24603a", "label": "16 lb"} ],
  "annotations": [ {"x": 5, "y": 2.5, "text": "45°"}, {"x": 6, "y": -1.6, "text": "30°"} ] }
```

**29.**

> **Figure — Exercise 29.** Two forces from the origin: 200 N at $60^\circ$ above the positive $x$-axis, and 300 N along the negative $x$-axis.

```plot
{ "title": "Exercise 29 — 200 N at 60°, 300 N along −x", "width": 400, "height": 280, "xRange": [-340, 160], "yRange": [-40, 220], "xStep": 100, "yStep": 50,
  "arrows": [ {"from": [0, 0], "to": [100, 173.2], "color": "#24603a", "label": "200 N"},
              {"from": [0, 0], "to": [-300, 0], "color": "#24603a", "label": "300 N"} ],
  "annotations": [ {"x": 45, "y": 25, "text": "60°"} ] }
```

**30.** Speed is the magnitude of a velocity vector. A wind blows *from* the direction N$45^\circ$W (that is, $45^\circ$ west of north) at 50 km/h. A pilot steers a plane toward N$60^\circ$E with an airspeed (speed in still air) of 250 km/h. The plane's *true course* (or *track*) is the direction of the resultant of the plane's and the wind's velocity vectors, and its *ground speed* is the magnitude of that resultant. Find the true course and the ground speed.

**31.** A woman walks due west at 3 mi/h on the deck of a ship that sails north at 22 mi/h. Find her speed and direction relative to the water's surface.

**32.** A 5-kg holiday decoration hangs above a town square from two ropes, 3 m and 5 m long, fastened at different heights and making angles of $52^\circ$ and $40^\circ$ with the horizontal. Find the tension in each rope and the magnitude of each tension.

> **Figure — Exercise 32.** The decoration (a star) hangs from a knot; the 3-m rope runs up and left at $52^\circ$ to the horizontal, the 5-m rope up and right at $40^\circ$, to anchor points at different heights.

```plot
{ "title": "Exercise 32 — Ropes at 52° and 40°", "width": 420, "height": 300, "xRange": [-2.5, 4.5], "yRange": [-1, 3.6],
  "curves": [ {"data": [[-1.847, 2.364], [0, 0], [3.830, 3.214]], "mode": "line", "color": "#e08a1e", "width": 2},
              {"data": [[-2.4, 2.364], [-1.2, 2.364]], "mode": "line", "color": "#555"},
              {"data": [[3.2, 3.214], [4.4, 3.214]], "mode": "line", "color": "#555"} ],
  "points": [ {"x": 0, "y": -0.5, "label": "5 kg"} ],
  "annotations": [ {"x": -1.4, "y": 1.6, "text": "3 m"}, {"x": 2.3, "y": 1.6, "text": "5 m"}, {"x": -1.35, "y": 2.55, "text": "52°"}, {"x": 3.3, "y": 3.4, "text": "40°"} ] }
```

**33.** A taut clothesline (negligible sag) runs between two poles 8 m apart. Hanging a 0.8-kg wet shirt at its midpoint pulls the midpoint down 8 cm. Find the tension in each half of the line.

**34.** The tension $\mathbf{T}$ at each end of the chain has magnitude 25 N. What is the weight of the chain?

> **Figure — Exercise 34.** A chain hangs between two supports; at each end the chain's direction (dashed tangent line) makes a $37^\circ$ angle with the horizontal.

```plot
{ "title": "Exercise 34 — Hanging chain, 37° at each end", "width": 420, "height": 240, "xRange": [-4, 4], "yRange": [-0.6, 2.2],
  "curves": [ {"fn": "4.288*cosh(x/4.288) - 4.288", "domain": [-3, 3], "color": "#555", "width": 3},
              {"fn": "1.103 + 0.7536*(x - 3)", "domain": [1.6, 4], "color": "#999"},
              {"fn": "1.103 - 0.7536*(x + 3)", "domain": [-4, -1.6], "color": "#999"} ],
  "annotations": [ {"x": -3.5, "y": 1.9, "text": "37°"}, {"x": 3.5, "y": 1.9, "text": "37°"} ] }
```

---

## Tangent lines, triangles and linear combinations (Exercises 35–42)

**35.** Find the unit vectors parallel to the tangent line of the parabola $y = x^2$ at $(2, 4)$.

**36.** (a) Find the unit vectors parallel to the tangent line of $y = 2\sin x$ at $(\pi/6, 1)$.
(b) Find the unit vectors perpendicular to that tangent line.
(c) Sketch $y = 2\sin x$ together with the vectors from (a) and (b), all drawn from $(\pi/6, 1)$.

**37.** For a triangle with vertices $A$, $B$, $C$, find $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CA}$.

**38.** $C$ is the point on segment $AB$ whose distance from $B$ is twice its distance from $A$. With $\mathbf{a} = \overrightarrow{OA}$, $\mathbf{b} = \overrightarrow{OB}$, $\mathbf{c} = \overrightarrow{OC}$, show that $\mathbf{c} = \tfrac23\mathbf{a} + \tfrac13\mathbf{b}$.

**39.** `[HINT]` (a) Draw $\mathbf{a} = \langle 3, 2\rangle$, $\mathbf{b} = \langle 2, -1\rangle$, and $\mathbf{c} = \langle 7, 1\rangle$.
(b) Show with a sketch that scalars $s$ and $t$ exist with $\mathbf{c} = s\mathbf{a} + t\mathbf{b}$.
(c) Estimate $s$ and $t$ from the sketch.
(d) Find $s$ and $t$ exactly.

**40.** Let $\mathbf{a}$ and $\mathbf{b}$ be nonzero, non-parallel vectors and $\mathbf{c}$ any vector in the plane they determine. Argue geometrically that $\mathbf{c} = s\mathbf{a} + t\mathbf{b}$ for suitable scalars $s$ and $t$; then argue with components.

**41.** `[HINT]` With $\mathbf{r} = \langle x, y, z\rangle$ and $\mathbf{r}_0 = \langle x_0, y_0, z_0\rangle$, describe the set of points $(x, y, z)$ for which $|\mathbf{r} - \mathbf{r}_0| = 1$.

**42.** With $\mathbf{r} = \langle x, y\rangle$, $\mathbf{r}_1 = \langle x_1, y_1\rangle$, $\mathbf{r}_2 = \langle x_2, y_2\rangle$, describe the set of points $(x, y)$ for which $|\mathbf{r} - \mathbf{r}_1| + |\mathbf{r} - \mathbf{r}_2| = k$, where $k > |\mathbf{r}_1 - \mathbf{r}_2|$.

---

## Proofs (Exercises 43–46)

**43.** Figure 16 proves Property 2 of vectors geometrically. Prove it algebraically with components for $n = 2$.

**44.** Prove Property 5 of vectors algebraically for $n = 3$, then give a geometric proof using similar triangles.

**45.** `[HINT]` Prove with vectors that the segment joining the midpoints of two sides of a triangle is parallel to the third side and half as long.

**46.** The three coordinate planes are mirrors. A light ray with direction $\mathbf{a} = \langle a_1, a_2, a_3\rangle$ first hits the $xz$-plane, as in the figure. Using "angle of incidence equals angle of reflection", show that the reflected ray has direction $\mathbf{b} = \langle a_1, -a_2, a_3\rangle$. Conclude that after reflecting off all three mutually perpendicular mirrors the ray is parallel to the incoming ray. (This corner-reflector principle, with lasers and mirror arrays left on the moon, has been used to measure the earth–moon distance very precisely.)

> **Figure — Exercise 46.** The first octant with the three coordinate planes shaded as mirrors; an incoming ray $\mathbf{a}$ strikes the $xz$-plane and leaves as $\mathbf{b}$, its $y$-component reversed.

```plot
{ "type": "3d", "title": "Exercise 46 — Reflection in the xz-plane", "width": 420, "height": 340,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [ {"from": [1, 2, 2], "to": [1.5, 0, 1.4], "label": "a"},
                 {"from": [1.5, 0, 1.4], "to": [2, 2, 0.8], "label": "b"} ] }
```

---

## Study guide

**Must-do list.**

- **7–12** (vector from two points, "tip minus tail"). Equation (1) is used in nearly every remaining section of Chapter 12.
- **17–20** (componentwise arithmetic and length). Pay attention to $|\mathbf{a} - \mathbf{b}|$: it is the *distance* between the tips of $\mathbf{a}$ and $\mathbf{b}$, a reading you will use repeatedly.
- **21–25** (unit vectors, prescribed length, angle form $\mathbf{v} = |\mathbf{v}|\langle\cos\theta, \sin\theta\rangle$). Normalising a vector is a reflex you need for Section 14.6.
- **28, 30, 32** (resultants and equilibrium). These follow Example 7 exactly: resolve each vector, then add or equate components. Exercise 30 needs care converting compass bearings into angles from the positive $x$-axis.
- **35–36** (tangent vectors from a derivative): slope $m$ gives direction $\langle 1, m\rangle$; this anticipates tangent vectors in Section 13.2.
- **39–40** (linear combinations). The first glimpse of the idea that two non-parallel vectors *span* the plane, which is central in linear algebra.
- **41–42** (sets defined by lengths): a sphere and an ellipse; translating $|\mathbf{r} - \mathbf{r}_0|$ as "distance to a fixed point" is the key move.

**Conceptual checks.** 1–6 and 37 test whether you picture vectors as free arrows; do them quickly. **Proof practice.** 43–45 are short and good preparation for the proofs in Section 12.3; 45 is the classic "midpoint theorem" proved with vectors in a few lines.
