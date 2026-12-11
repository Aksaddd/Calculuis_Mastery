# Section 12.2 — Vectors: Geometry of Combining Vectors

*Covers pp. 770–772 of the book (PDF pp. 798–800). What a vector is, how to add vectors (Triangle and Parallelogram Laws), how to scale them, and how to subtract them, all done with pictures before any coordinates appear. Examples 1–2.*

---

## What a vector is

Some quantities are fully described by one number: a temperature, a price, a mass. Others need a *direction* as well as a size: a displacement ("3 km north-east"), a velocity, a force. Stewart calls a quantity of the second kind a **vector**. You picture it as an arrow (a directed line segment): the arrow's length is the vector's **magnitude**, and the way it points is the vector's direction.

Notation: in print a vector is boldface, $\mathbf{v}$; by hand you write an arrow over the letter, $\vec v$. Get into the habit now of marking every vector when you write by hand. Mixing up a vector $\mathbf{a}$ with a number $a$ is the single most common source of nonsense in Chapters 12–16.

The model case is a **displacement vector**. If a particle moves in a straight line from $A$ to $B$, its displacement is the arrow $\mathbf{v} = \overrightarrow{AB}$, with **initial point** $A$ (the *tail*) and **terminal point** $B$ (the *tip*).

The key idea of this section: a vector is determined by its length and direction *only*, not by where the arrow is drawn. In Figure 1, $\mathbf{u} = \overrightarrow{CD}$ sits somewhere else but has the same length and direction as $\mathbf{v}$, so the two are **equivalent** (or **equal**), and we write $\mathbf{u} = \mathbf{v}$. You may slide an arrow anywhere in the plane or in space, without rotating or stretching it, and it is still the same vector.

The **zero vector** $\mathbf{0}$ has length $0$; it is the only vector that has no particular direction.

> **Figure 1 — Equivalent vectors.** Two parallel arrows of equal length: $\mathbf{v}$ from $A$ to $B$ (lower left) and $\mathbf{u}$ from $C$ to $D$ (shifted to the right). Same length, same direction, so $\mathbf{u} = \mathbf{v}$.

```plot
{ "title": "Figure 1 — Equivalent vectors u = v", "width": 420, "height": 280, "xRange": [-0.5, 5], "yRange": [-0.5, 3],
  "arrows": [ {"from": [0, 0], "to": [2, 1.5], "color": "#1f6fb2", "label": "v"},
              {"from": [2.4, 0.6], "to": [4.4, 2.1], "color": "#b04a2f", "label": "u"} ],
  "points": [ {"x": 0, "y": 0, "label": "A"}, {"x": 2, "y": 1.5, "label": "B"}, {"x": 2.4, "y": 0.6, "label": "C"}, {"x": 4.4, "y": 2.1, "label": "D"} ] }
```

---

## Combining vectors

Think of two trips in a row: first from $A$ to $B$, then from $B$ to $C$. The net effect is a single trip from $A$ to $C$. So we *define* the sum of the two displacements to be that net displacement:
$$\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BC}$$

> **Figure 2 — Successive displacements.** $\overrightarrow{AB}$ runs from $A$ (lower left) to $B$ (right); $\overrightarrow{BC}$ runs from $B$ up to $C$ (top); the single arrow $\overrightarrow{AC}$ closes the triangle.

```plot
{ "title": "Figure 2 — AC = AB + BC", "width": 400, "height": 300, "xRange": [-0.5, 4], "yRange": [-0.5, 3],
  "arrows": [ {"from": [0, 0], "to": [3.2, 1.2], "color": "#1f6fb2", "label": "AB"},
              {"from": [3.2, 1.2], "to": [1.6, 2.6], "color": "#1f6fb2", "label": "BC"},
              {"from": [0, 0], "to": [1.6, 2.6], "color": "#b04a2f", "label": "AC"} ],
  "points": [ {"x": 0, "y": 0, "label": "A"}, {"x": 3.2, "y": 1.2, "label": "B"}, {"x": 1.6, "y": 2.6, "label": "C"} ] }
```

For two arbitrary vectors, you first slide $\mathbf{v}$ so that its tail sits on the tip of $\mathbf{u}$:

> **Definition of Vector Addition.** If $\mathbf{u}$ and $\mathbf{v}$ are positioned so that the initial point of $\mathbf{v}$ is at the terminal point of $\mathbf{u}$, then the **sum** $\mathbf{u} + \mathbf{v}$ is the vector from the initial point of $\mathbf{u}$ to the terminal point of $\mathbf{v}$.

Because the three arrows form a triangle, this rule is called the **Triangle Law** (Figure 3).

> **Figure 3 — The Triangle Law.** $\mathbf{u}$ along the bottom, $\mathbf{v}$ placed tip-to-tail after it, and $\mathbf{u} + \mathbf{v}$ from the tail of $\mathbf{u}$ to the tip of $\mathbf{v}$.

```plot
{ "title": "Figure 3 — The Triangle Law", "width": 400, "height": 260, "xRange": [-0.5, 4.5], "yRange": [-0.5, 2.5],
  "arrows": [ {"from": [0, 0], "to": [3, 0], "color": "#1f6fb2", "label": "u"},
              {"from": [3, 0], "to": [4, 2], "color": "#2e8b57", "label": "v"},
              {"from": [0, 0], "to": [4, 2], "color": "#b04a2f", "label": "u + v"} ] }
```

Now draw a second copy of $\mathbf{v}$ starting where $\mathbf{u}$ starts, and a second copy of $\mathbf{u}$ starting at the tip of that $\mathbf{v}$. You get a parallelogram (Figure 4), and the diagonal is reached both as "$\mathbf{u}$ then $\mathbf{v}$" and as "$\mathbf{v}$ then $\mathbf{u}$". Two consequences:

- $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$: vector addition is commutative.
- A second way to build the sum: put $\mathbf{u}$ and $\mathbf{v}$ tail to tail; then $\mathbf{u} + \mathbf{v}$ is the diagonal of the parallelogram with sides $\mathbf{u}$ and $\mathbf{v}$. This is the **Parallelogram Law**.

Physicists use the Parallelogram Law constantly: two forces acting at one point on a body (both arrows *start* at that point) combine along the diagonal.

> **Figure 4 — The Parallelogram Law.** $\mathbf{u}$ and $\mathbf{v}$ drawn from a common tail, with copies completing a parallelogram; the diagonal from the common tail is both $\mathbf{u} + \mathbf{v}$ and $\mathbf{v} + \mathbf{u}$.

```plot
{ "title": "Figure 4 — The Parallelogram Law", "width": 400, "height": 260, "xRange": [-0.5, 4.5], "yRange": [-0.5, 2.5],
  "arrows": [ {"from": [0, 0], "to": [3, 0], "color": "#1f6fb2", "label": "u"},
              {"from": [1, 2], "to": [4, 2], "color": "#1f6fb2", "label": "u"},
              {"from": [0, 0], "to": [1, 2], "color": "#2e8b57", "label": "v"},
              {"from": [3, 0], "to": [4, 2], "color": "#2e8b57", "label": "v"},
              {"from": [0, 0], "to": [4, 2], "color": "#b04a2f", "label": "u + v = v + u"} ] }
```

### Example 1 — Drawing a sum

Draw the sum of the vectors $\mathbf{a}$ and $\mathbf{b}$ shown in Figure 5.

> **Figure 5 — Two vectors a and b.** $\mathbf{a}$ points to the right and slightly down; $\mathbf{b}$, drawn elsewhere, points steeply down and slightly right. (Illustrative values $\mathbf{a} = \langle 3, -1\rangle$, $\mathbf{b} = \langle 0.6, -2\rangle$.)

```plot
{ "title": "Figure 5 — a and b", "width": 400, "height": 240, "xRange": [-0.5, 5.5], "yRange": [-2.5, 1.5],
  "arrows": [ {"from": [0, 1], "to": [3, 0], "color": "#1f6fb2", "label": "a"},
              {"from": [4.4, 1], "to": [5, -1], "color": "#2e8b57", "label": "b"} ] }
```

*Solution.* **Triangle Law.** Slide $\mathbf{b}$ (keeping its length and direction exactly) until its tail sits on the tip of $\mathbf{a}$. The sum $\mathbf{a} + \mathbf{b}$ is the arrow from the tail of $\mathbf{a}$ to the tip of this copy of $\mathbf{b}$ [Figure 6(a)].

**Parallelogram Law.** Alternatively, slide $\mathbf{b}$ so it starts where $\mathbf{a}$ starts, complete the parallelogram, and take the diagonal from the common tail [Figure 6(b)]. Both constructions give the same arrow.

The trap here is careless copying: if your translated $\mathbf{b}$ is a bit shorter or tilted, your sum is wrong. In practice you will soon switch to components (next unit), where nothing has to be copied by eye.

> **Figure 6 — Constructing a + b.** (a) Triangle Law: $\mathbf{a}$, then $\mathbf{b}$ starting at the tip of $\mathbf{a}$, and $\mathbf{a} + \mathbf{b}$ closing the triangle. (b) Parallelogram Law: $\mathbf{a}$ and $\mathbf{b}$ from a common tail, with the diagonal $\mathbf{a} + \mathbf{b}$.

```plot
{ "title": "Figure 6(a) — Triangle Law", "width": 360, "height": 260, "xRange": [-0.5, 4.5], "yRange": [-3.5, 0.5],
  "arrows": [ {"from": [0, 0], "to": [3, -1], "color": "#1f6fb2", "label": "a"},
              {"from": [3, -1], "to": [3.6, -3], "color": "#2e8b57", "label": "b"},
              {"from": [0, 0], "to": [3.6, -3], "color": "#b04a2f", "label": "a + b"} ] }
```

```plot
{ "title": "Figure 6(b) — Parallelogram Law", "width": 360, "height": 260, "xRange": [-0.5, 4.5], "yRange": [-3.5, 0.5],
  "arrows": [ {"from": [0, 0], "to": [3, -1], "color": "#1f6fb2", "label": "a"},
              {"from": [0, 0], "to": [0.6, -2], "color": "#2e8b57", "label": "b"},
              {"from": [0, 0], "to": [3.6, -3], "color": "#b04a2f", "label": "a + b"} ],
  "lines": [],
  "curves": [ {"data": [[0.6, -2], [3.6, -3], [3, -1]], "mode": "line", "color": "#999"} ] }
```

### Scalar multiples

You can also multiply a vector by an ordinary real number $c$, which in this setting is called a **scalar** (to keep it distinct from vectors). The design goal: $2\mathbf{v}$ should equal $\mathbf{v} + \mathbf{v}$, which points the same way as $\mathbf{v}$ and is twice as long.

> **Definition of Scalar Multiplication.** If $c$ is a scalar and $\mathbf{v}$ is a vector, the **scalar multiple** $c\mathbf{v}$ is the vector whose length is $|c|$ times the length of $\mathbf{v}$, pointing the same way as $\mathbf{v}$ if $c > 0$ and the opposite way if $c < 0$. If $c = 0$ or $\mathbf{v} = \mathbf{0}$, then $c\mathbf{v} = \mathbf{0}$.

Here $c$ is the scalar (any real number), $|c|$ its absolute value (the stretch factor), and $\mathbf{v}$ the vector being scaled. Scalars literally *scale*, which is where the name comes from.

Three facts to take away:

- Two nonzero vectors are **parallel** exactly when one is a scalar multiple of the other. This is the test you will use for parallel lines and planes in Section 12.5.
- $-\mathbf{v} = (-1)\mathbf{v}$ has the same length as $\mathbf{v}$ and points the opposite way; it is the **negative** of $\mathbf{v}$.
- The **difference** of two vectors is defined through the negative:
$$\mathbf{u} - \mathbf{v} = \mathbf{u} + (-\mathbf{v})$$

> **Figure 7 — Scalar multiples of v.** Five parallel arrows: $\mathbf{v}$; $2\mathbf{v}$ (same direction, twice as long); $\tfrac12\mathbf{v}$ (half as long); $-\mathbf{v}$ (same length, reversed); $-1.5\mathbf{v}$ (reversed, one and a half times as long).

```plot
{ "title": "Figure 7 — Scalar multiples of v", "width": 460, "height": 320, "xRange": [-0.5, 6], "yRange": [-0.5, 4.5],
  "arrows": [ {"from": [0, 2.5], "to": [1, 3.7], "color": "#1f6fb2", "label": "v"},
              {"from": [2, 2], "to": [4, 4.4], "color": "#b04a2f", "label": "2v"},
              {"from": [4.6, 2.8], "to": [5.1, 3.4], "color": "#b04a2f", "label": "(1/2)v"},
              {"from": [1, 1.2], "to": [0, 0], "color": "#2e8b57", "label": "−v"},
              {"from": [4, 1.8], "to": [2.5, 0], "color": "#2e8b57", "label": "−1.5v"} ] }
```

### Subtraction

Two ways to draw $\mathbf{u} - \mathbf{v}$:

1. **Via the negative.** Draw $-\mathbf{v}$ and add it to $\mathbf{u}$ with the Parallelogram Law [Figure 8(a)].
2. **Via the Triangle Law.** Since $\mathbf{v} + (\mathbf{u} - \mathbf{v}) = \mathbf{u}$, the vector $\mathbf{u} - \mathbf{v}$ is whatever you must add to $\mathbf{v}$ to land on $\mathbf{u}$. Put $\mathbf{u}$ and $\mathbf{v}$ tail to tail; then $\mathbf{u} - \mathbf{v}$ runs **from the tip of $\mathbf{v}$ to the tip of $\mathbf{u}$** [Figure 8(b)].

The second picture is the one to memorise. A frequent error is to draw the arrow the wrong way (tip of $\mathbf{u}$ to tip of $\mathbf{v}$), which gives $\mathbf{v} - \mathbf{u}$. Check: start at the tip of $\mathbf{v}$, follow $\mathbf{u} - \mathbf{v}$, and you must arrive at the tip of $\mathbf{u}$. This "tip minus tail" idea is exactly what becomes Equation 1 in the next unit.

> **Figure 8 — Drawing u − v.** (a) $\mathbf{u}$ and $-\mathbf{v}$ from a common tail, with $\mathbf{u} - \mathbf{v}$ as the diagonal of their parallelogram; $\mathbf{v}$ shown for comparison. (b) $\mathbf{u}$ and $\mathbf{v}$ from a common tail; $\mathbf{u} - \mathbf{v}$ goes from the tip of $\mathbf{v}$ to the tip of $\mathbf{u}$.

```plot
{ "title": "Figure 8(a) — u + (−v)", "width": 360, "height": 280, "xRange": [-2, 3.5], "yRange": [-1.5, 2.5],
  "arrows": [ {"from": [0, 0], "to": [3, 1], "color": "#1f6fb2", "label": "u"},
              {"from": [0, 0], "to": [-1, 2], "color": "#888", "label": "v"},
              {"from": [0, 0], "to": [1, -2], "color": "#2e8b57", "label": "−v"},
              {"from": [0, 0], "to": [4, -1], "color": "#b04a2f", "label": "u − v"} ],
  "curves": [ {"data": [[3, 1], [4, -1], [1, -2]], "mode": "line", "color": "#bbb"} ] }
```

```plot
{ "title": "Figure 8(b) — v + (u − v) = u", "width": 360, "height": 280, "xRange": [-2, 3.5], "yRange": [-1.5, 2.5],
  "arrows": [ {"from": [0, 0], "to": [3, 1], "color": "#1f6fb2", "label": "u"},
              {"from": [0, 0], "to": [-1, 2], "color": "#2e8b57", "label": "v"},
              {"from": [-1, 2], "to": [3, 1], "color": "#b04a2f", "label": "u − v"} ] }
```

### Example 2 — Drawing a − 2b

If $\mathbf{a}$ and $\mathbf{b}$ are the vectors in Figure 9, draw $\mathbf{a} - 2\mathbf{b}$.

> **Figure 9 — Two vectors a and b.** $\mathbf{a}$ points right and somewhat up; $\mathbf{b}$, shorter, points right and down. (Illustrative values $\mathbf{a} = \langle 3, 1\rangle$, $\mathbf{b} = \langle 1, -1\rangle$.)

```plot
{ "title": "Figure 9 — a and b", "width": 380, "height": 200, "xRange": [-0.5, 5.5], "yRange": [-1.5, 1.5],
  "arrows": [ {"from": [0, 0], "to": [3, 1], "color": "#1f6fb2", "label": "a"},
              {"from": [4, 0.5], "to": [5, -0.5], "color": "#2e8b57", "label": "b"} ] }
```

*Solution.* Read $\mathbf{a} - 2\mathbf{b}$ as $\mathbf{a} + (-2\mathbf{b})$.

1. Draw $-2\mathbf{b}$: opposite in direction to $\mathbf{b}$ and twice as long.
2. Place its tail at the tip of $\mathbf{a}$.
3. By the Triangle Law, $\mathbf{a} + (-2\mathbf{b})$ is the arrow from the tail of $\mathbf{a}$ to the tip of $-2\mathbf{b}$ (Figure 10).

With the illustrative values, $-2\mathbf{b} = \langle -2, 2\rangle$ and $\mathbf{a} - 2\mathbf{b} = \langle 1, 3\rangle$, which you can read straight off the picture.

> **Figure 10 — a − 2b by the Triangle Law.** $\mathbf{a}$ from the origin, $-2\mathbf{b}$ attached at its tip pointing up and to the left, and $\mathbf{a} - 2\mathbf{b}$ closing the triangle.

```plot
{ "title": "Figure 10 — a − 2b = a + (−2b)", "width": 360, "height": 300, "xRange": [-0.5, 3.5], "yRange": [-0.5, 3.5],
  "arrows": [ {"from": [0, 0], "to": [3, 1], "color": "#1f6fb2", "label": "a"},
              {"from": [3, 1], "to": [1, 3], "color": "#2e8b57", "label": "−2b"},
              {"from": [0, 0], "to": [1, 3], "color": "#b04a2f", "label": "a − 2b"} ] }
```

---

*End of Unit 1 of Section 12.2. Unit 2 puts vectors into coordinates: components, length, the algebraic rules, the basis vectors $\mathbf{i}, \mathbf{j}, \mathbf{k}$, unit vectors, and forces.*
