# Section 12.4 — The Cross Product: Algebra, Triple Products and Torque

*Covers pp. 790–792 of the book (PDF pp. 818–820). This unit collects the algebraic rules of the cross product (and the familiar rules it breaks), introduces the scalar and vector triple products with the volume of a parallelepiped, and ends with torque. Examples 5–6.*

---

## Cross products of the basis vectors

Apply Theorems 5 and 6 to the standard basis vectors $\mathbf i, \mathbf j, \mathbf k$ (unit vectors along the $x$-, $y$-, $z$-axes). Any two different ones are perpendicular, so $\theta = \pi/2$, $\sin\theta = 1$, and the cross product of two of them is a unit vector perpendicular to both, which must be the third one or its negative. The right-hand rule decides the sign:

$$\mathbf i\times\mathbf j = \mathbf k \qquad \mathbf j\times\mathbf k = \mathbf i \qquad \mathbf k\times\mathbf i = \mathbf j$$
$$\mathbf j\times\mathbf i = -\mathbf k \qquad \mathbf k\times\mathbf j = -\mathbf i \qquad \mathbf i\times\mathbf k = -\mathbf j$$

The memory device is the cycle $\mathbf i \to \mathbf j \to \mathbf k \to \mathbf i$: going *with* the cycle gives the next vector with a plus sign; going *against* it gives a minus sign. And of course $\mathbf i\times\mathbf i = \mathbf j\times\mathbf j = \mathbf k\times\mathbf k = \mathbf 0$ by Example 2.

> **Illustration — The cyclic order of i, j, k.** The three basis vectors drawn along the axes. Reading $\mathbf i \to \mathbf j \to \mathbf k \to \mathbf i$ (counterclockwise when viewed from the first octant) gives positive products.

```plot
{ "type": "3d", "title": "i × j = k, j × k = i, k × i = j", "width": 400, "height": 340,
  "box": {"x": [0, 1.3], "y": [0, 1.3], "z": [0, 1.3]},
  "axesLabels": ["x", "y", "z"],
  "vectors3d": [
    {"from": [0, 0, 0], "to": [1, 0, 0], "label": "i"},
    {"from": [0, 0, 0], "to": [0, 1, 0], "label": "j"},
    {"from": [0, 0, 0], "to": [0, 0, 1], "label": "k"}
  ] }
```

### Two familiar laws that fail

Since $\mathbf i\times\mathbf j = \mathbf k$ but $\mathbf j\times\mathbf i = -\mathbf k$,
$$\mathbf i\times\mathbf j \neq \mathbf j\times\mathbf i$$
so the cross product is **not commutative**. Order is part of the information.

It is not associative either. Compare
$$\mathbf i\times(\mathbf i\times\mathbf j) = \mathbf i\times\mathbf k = -\mathbf j$$
with
$$(\mathbf i\times\mathbf i)\times\mathbf j = \mathbf 0\times\mathbf j = \mathbf 0$$
So in general
$$(\mathbf a\times\mathbf b)\times\mathbf c \neq \mathbf a\times(\mathbf b\times\mathbf c)$$
and an expression like $\mathbf a\times\mathbf b\times\mathbf c$ is meaningless without brackets. (Exercise 18 shows the failure with less special vectors.)

## Theorem 8: the rules that do hold

> **Theorem 8.** If $\mathbf a$, $\mathbf b$ and $\mathbf c$ are vectors and $c$ is a scalar, then
> 1. $\mathbf a\times\mathbf b = -\,\mathbf b\times\mathbf a$
> 2. $(c\mathbf a)\times\mathbf b = c(\mathbf a\times\mathbf b) = \mathbf a\times(c\mathbf b)$
> 3. $\mathbf a\times(\mathbf b + \mathbf c) = \mathbf a\times\mathbf b + \mathbf a\times\mathbf c$
> 4. $(\mathbf a + \mathbf b)\times\mathbf c = \mathbf a\times\mathbf c + \mathbf b\times\mathbf c$
> 5. $\mathbf a\cdot(\mathbf b\times\mathbf c) = (\mathbf a\times\mathbf b)\cdot\mathbf c$
> 6. $\mathbf a\times(\mathbf b\times\mathbf c) = (\mathbf a\cdot\mathbf c)\,\mathbf b - (\mathbf a\cdot\mathbf b)\,\mathbf c$

(Watch the notation: $c$ in Property 2 is a scalar, $\mathbf c$ in bold elsewhere is a vector.)

How to read the list:

- **Property 1** (*anticommutativity*) replaces the commutative law: swapping the factors flips the sign. Geometrically, the right-hand rule from $\mathbf b$ to $\mathbf a$ points the thumb the other way; the length $|\mathbf a||\mathbf b|\sin\theta$ is unchanged.
- **Properties 2–4** say the cross product is linear in each slot, so you can expand products of sums just as with ordinary multiplication, *as long as you keep the order of each factor pair*. This is what lets you compute $(\mathbf i + \mathbf j)\times(\mathbf i - \mathbf j)$ without determinants (Exercises 9–12): expand into four basis-vector products and read each off the table above.
- **Property 5** says dot and cross can trade places in a triple product. It is the property proved below.
- **Property 6** expands a double cross product into dot products. A widely used mnemonic is "**BAC minus CAB**": $\mathbf a\times(\mathbf b\times\mathbf c) = \mathbf b(\mathbf a\cdot\mathbf c) - \mathbf c(\mathbf a\cdot\mathbf b)$. Note the result lies in the plane of $\mathbf b$ and $\mathbf c$, which makes sense: $\mathbf b\times\mathbf c$ is normal to that plane, and crossing with it again lands back in the plane.

All six can be proved by writing the vectors in components and using Definition 1. Stewart proves Property 5 and leaves the others to the exercises (Exercises 23–26 and 46).

*Proof of Property 5.* Let $\mathbf a = \langle a_1,a_2,a_3\rangle$, $\mathbf b = \langle b_1,b_2,b_3\rangle$, $\mathbf c = \langle c_1,c_2,c_3\rangle$. Using Definition 1 for $\mathbf b\times\mathbf c$ and then the dot product:

> **Equation 9.**
> $$\mathbf a\cdot(\mathbf b\times\mathbf c) = a_1(b_2c_3 - b_3c_2) + a_2(b_3c_1 - b_1c_3) + a_3(b_1c_2 - b_2c_1)$$

Multiply out:
$$= a_1b_2c_3 - a_1b_3c_2 + a_2b_3c_1 - a_2b_1c_3 + a_3b_1c_2 - a_3b_2c_1$$
Now regroup the six terms by the components of $\mathbf c$ instead of by those of $\mathbf a$:
$$= (a_2b_3 - a_3b_2)\,c_1 + (a_3b_1 - a_1b_3)\,c_2 + (a_1b_2 - a_2b_1)\,c_3$$
The three brackets are exactly the components of $\mathbf a\times\mathbf b$ (Definition 1), so this is
$$= (\mathbf a\times\mathbf b)\cdot\mathbf c \qquad \blacksquare$$

The proof is nothing more than "the same six terms, grouped two ways". That six-term expression is the subject of the next subsection.

## Triple products

The quantity $\mathbf a\cdot(\mathbf b\times\mathbf c)$ in Property 5 is called the **scalar triple product** of $\mathbf a$, $\mathbf b$ and $\mathbf c$. It is a number. Comparing Equation 9 with the expansion rule for $3\times 3$ determinants (Equation 2), it is exactly a determinant whose rows are the three vectors:

> **Equation 10.**
> $$\mathbf a\cdot(\mathbf b\times\mathbf c) = \begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}$$

This is the same picture as Equation 4 with the symbolic row $\mathbf i, \mathbf j, \mathbf k$ replaced by the actual numbers $a_1, a_2, a_3$: dotting with $\mathbf a$ simply substitutes $\mathbf a$'s components for the basis vectors.

### Volume of a parallelepiped

The scalar triple product has a striking geometric meaning. Draw $\mathbf a$, $\mathbf b$, $\mathbf c$ from a common point; they are three edges of a **parallelepiped** (a "slanted box" whose six faces are parallelograms).

- Take the face spanned by $\mathbf b$ and $\mathbf c$ as the base. By the box in Unit 1, its area is $A = |\mathbf b\times\mathbf c|$.
- The vector $\mathbf b\times\mathbf c$ is perpendicular to that base. If $\theta$ is the angle between $\mathbf a$ and $\mathbf b\times\mathbf c$, the height of the solid (the component of $\mathbf a$ along the normal) is $h = |\mathbf a|\,|\cos\theta|$. The absolute value is needed because $\mathbf a$ might point to the *other* side of the base from $\mathbf b\times\mathbf c$, in which case $\theta > \pi/2$ and $\cos\theta < 0$, but a height is never negative.

Volume is base area times height:
$$V = Ah = |\mathbf b\times\mathbf c|\,|\mathbf a|\,|\cos\theta| = |\mathbf a\cdot(\mathbf b\times\mathbf c)|$$
where the last step is the dot-product formula $\mathbf u\cdot\mathbf v = |\mathbf u||\mathbf v|\cos\theta$ applied to $\mathbf u = \mathbf a$, $\mathbf v = \mathbf b\times\mathbf c$.

> **Figure 3 — The parallelepiped determined by a, b and c.** The base parallelogram is spanned by $\mathbf b$ and $\mathbf c$; the edge $\mathbf a$ leans up out of it. The normal $\mathbf b\times\mathbf c$ is drawn vertically from the common corner, $\theta$ is the angle between $\mathbf a$ and $\mathbf b\times\mathbf c$, and the height $h = |\mathbf a||\cos\theta|$ is the vertical distance between the base and the top face. Below: $\mathbf b = \langle 3,0,0\rangle$, $\mathbf c = \langle 1,2,0\rangle$, $\mathbf a = \langle 0.8, 0.6, 2\rangle$, so $\mathbf b\times\mathbf c = \langle 0,0,6\rangle$, $h = 2$ and $V = |\mathbf a\cdot(\mathbf b\times\mathbf c)| = 12$.

```plot
{ "type": "3d", "title": "Figure 3 — V = |a · (b × c)|", "width": 480, "height": 400,
  "box": {"x": [0, 4.8], "y": [0, 2.6], "z": [0, 6]},
  "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "3 + t", "y": "2*t", "z": "0", "t": [0, 1], "color": "#c2185b"},
    {"x": "1 + 3*t", "y": "2", "z": "0", "t": [0, 1], "color": "#c2185b"},
    {"x": "0.8 + 3*t", "y": "0.6", "z": "2", "t": [0, 1], "color": "#c2185b"},
    {"x": "0.8 + t", "y": "0.6 + 2*t", "z": "2", "t": [0, 1], "color": "#c2185b"},
    {"x": "3.8 + t", "y": "0.6 + 2*t", "z": "2", "t": [0, 1], "color": "#c2185b"},
    {"x": "1.8 + 3*t", "y": "2.6", "z": "2", "t": [0, 1], "color": "#c2185b"},
    {"x": "3 + 0.8*t", "y": "0.6*t", "z": "2*t", "t": [0, 1], "color": "#c2185b"},
    {"x": "1 + 0.8*t", "y": "2 + 0.6*t", "z": "2*t", "t": [0, 1], "color": "#c2185b"},
    {"x": "4 + 0.8*t", "y": "2 + 0.6*t", "z": "2*t", "t": [0, 1], "color": "#c2185b"},
    {"x": "0.8", "y": "0.6", "z": "2*t", "t": [0, 1], "color": "#888"}
  ],
  "vectors3d": [
    {"from": [0, 0, 0], "to": [3, 0, 0], "label": "b"},
    {"from": [0, 0, 0], "to": [1, 2, 0], "label": "c"},
    {"from": [0, 0, 0], "to": [0.8, 0.6, 2], "label": "a"},
    {"from": [0, 0, 0], "to": [0, 0, 6], "label": "b × c"}
  ] }
```

(The grey vertical segment drops from the tip of $\mathbf a$ to the base: its length is the height $h$.)

> **Formula 11.** The volume of the parallelepiped determined by the vectors $\mathbf a$, $\mathbf b$ and $\mathbf c$ is the magnitude of their scalar triple product:
> $$V = |\mathbf a\cdot(\mathbf b\times\mathbf c)|$$

Here $V$ is the volume and $\mathbf a$, $\mathbf b$, $\mathbf c$ are the three edge vectors from one corner; by Property 5 (and cyclic symmetry) it does not matter which of the three you choose to dot with the cross product of the other two.

**Coplanarity test.** If the triple product comes out $0$, the "box" has no volume, which can only happen if it has collapsed flat: the three vectors lie in a single plane. Such vectors are called **coplanar**. Conversely, coplanar vectors give a flat box and a zero triple product. So

$$\mathbf a,\mathbf b,\mathbf c \text{ coplanar} \iff \mathbf a\cdot(\mathbf b\times\mathbf c) = 0$$

To test whether four *points* $A, B, C, D$ lie in one plane, apply this to the three vectors $\overrightarrow{AB}$, $\overrightarrow{AC}$, $\overrightarrow{AD}$ (Exercise 38).

A word on the **sign**, which Formula 11 throws away by taking the absolute value: $\mathbf a\cdot(\mathbf b\times\mathbf c) > 0$ means $\mathbf a$ lies on the same side of the $\mathbf b,\mathbf c$ plane as $\mathbf b\times\mathbf c$, i.e. $(\mathbf b, \mathbf c, \mathbf a)$, equivalently $(\mathbf a, \mathbf b, \mathbf c)$, is a right-handed triple like $(\mathbf i,\mathbf j,\mathbf k)$. In linear algebra this is the statement that a determinant is a *signed* volume: its absolute value is the factor by which a linear map scales volume, and its sign says whether orientation is preserved. That is the same Jacobian factor you will meet in change of variables for triple integrals (Section 15.10) and in multivariate probability densities.

### Example 5 — Testing three vectors for coplanarity

Use the scalar triple product to show that $\mathbf a = \langle 1, 4, -7\rangle$, $\mathbf b = \langle 2, -1, 4\rangle$ and $\mathbf c = \langle 0, -9, 18\rangle$ are coplanar.

*Solution.* By Equation 10, the triple product is the determinant with the three vectors as rows; expand along the first row (Equation 2):
$$\mathbf a\cdot(\mathbf b\times\mathbf c) = \begin{vmatrix} 1 & 4 & -7 \\ 2 & -1 & 4 \\ 0 & -9 & 18 \end{vmatrix} = 1\begin{vmatrix} -1 & 4 \\ -9 & 18 \end{vmatrix} - 4\begin{vmatrix} 2 & 4 \\ 0 & 18 \end{vmatrix} - 7\begin{vmatrix} 2 & -1 \\ 0 & -9 \end{vmatrix}$$
The minors:
$$\begin{vmatrix} -1 & 4 \\ -9 & 18 \end{vmatrix} = -18 + 36 = 18, \qquad \begin{vmatrix} 2 & 4 \\ 0 & 18 \end{vmatrix} = 36, \qquad \begin{vmatrix} 2 & -1 \\ 0 & -9 \end{vmatrix} = -18$$
so
$$\mathbf a\cdot(\mathbf b\times\mathbf c) = 1(18) - 4(36) - 7(-18) = 18 - 144 + 126 = 0$$
By Formula 11 the parallelepiped determined by $\mathbf a$, $\mathbf b$, $\mathbf c$ has volume $0$, so the three vectors are coplanar.

A check you can do by eye here: $\mathbf b - 2\mathbf a = \langle 2 - 2,\; -1 - 8,\; 4 + 14\rangle = \langle 0, -9, 18\rangle = \mathbf c$. So $\mathbf c$ is a linear combination of $\mathbf a$ and $\mathbf b$, which is exactly what "lies in their plane" means. The triple product detects this without you having to guess the combination.

### The vector triple product

The expression $\mathbf a\times(\mathbf b\times\mathbf c)$ from Property 6 is called the **vector triple product**. Its expansion "BAC minus CAB" is the tool Stewart uses in Chapter 13 to derive Kepler's First Law (planets move in ellipses). Its proof is Exercise 46; Exercises 47 and 48 are corollaries.

## Torque

Cross products appear all over physics. Here is the classic one. A force $\mathbf F$ acts on a rigid body at a point whose position vector (from a fixed origin, for instance the centre of a bolt) is $\mathbf r$. Pushing on a wrench produces a *turning* effect, and that effect is measured by the **torque** relative to the origin:
$$\boldsymbol\tau = \mathbf r\times\mathbf F$$
where $\boldsymbol\tau$ is the torque vector, $\mathbf r$ is the position vector of the point where the force is applied, and $\mathbf F$ is the force vector.

The torque measures the body's tendency to rotate about the origin, and its **direction** is the axis of that rotation (right-hand rule: curl your fingers the way the body turns, your thumb points along $\boldsymbol\tau$).

> **Figure 4 — Torque on a bolt.** A wrench grips a bolt at the origin. The position vector $\mathbf r$ runs along the wrench from the bolt to the point where the force $\mathbf F$ is applied; $\theta$ is the angle between $\mathbf r$ and $\mathbf F$. The torque $\boldsymbol\tau = \mathbf r\times\mathbf F$ points along the axis of the bolt, perpendicular to the plane of $\mathbf r$ and $\mathbf F$. Below: the plane of the wrench, with $\mathbf r$ and $\mathbf F$ (the torque points out of this plane toward you, since the rotation from $\mathbf r$ to $\mathbf F$ is counterclockwise).

```plot
{ "title": "Figure 4 — r and F in the plane of the wrench", "width": 460, "height": 300,
  "xRange": [-0.5, 5], "yRange": [-0.5, 3.5], "xStep": 1, "yStep": 1,
  "arrows": [
    {"from": [0, 0], "to": [3.5, 1], "color": "#1f6fb2", "label": "r"},
    {"from": [3.5, 1], "to": [3.9, 3.2], "color": "#c2185b", "label": "F"}
  ],
  "curves": [
    {"data": [[3.5, 1], [4.7, 1.343]], "mode": "line", "color": "#888"},
    {"param": {"x": "3.5 + 0.5*cos(t)", "y": "1 + 0.5*sin(t)"}, "t": [0.278, 1.391], "color": "#888"}
  ],
  "points": [{"x": 0, "y": 0, "label": "bolt (origin)"}],
  "annotations": [{"x": 4.15, "y": 1.6, "text": "θ"}] }
```

By Theorem 6, the **magnitude** of the torque is
$$|\boldsymbol\tau| = |\mathbf r\times\mathbf F| = |\mathbf r|\,|\mathbf F|\sin\theta$$
where $\theta$ is the angle between the position and force vectors. Physically: only the part of the force perpendicular to $\mathbf r$, which is $|\mathbf F|\sin\theta$, can turn the body. The part along $\mathbf r$ just pulls or pushes along the wrench handle. That is why you push at right angles to a wrench ($\sin 90^\circ = 1$ gives the most torque) and why a longer wrench (larger $|\mathbf r|$) makes a stuck bolt easier. Equivalently, $|\boldsymbol\tau|$ is the area of the parallelogram determined by $\mathbf r$ and $\mathbf F$.

### Example 6 — Tightening a bolt

A bolt is tightened by applying a $40$-N force to a $0.25$-m wrench as shown in Figure 5. Find the magnitude of the torque about the centre of the bolt.

> **Figure 5 — A 40-N force on a 0.25-m wrench.** The wrench handle runs up and to the right from the bolt, length $0.25$ m. A dashed line continues the handle's direction beyond its end; the force of $40$ N is applied at the end, pointing down and to the right, at $75^\circ$ to that dashed extension.

```plot
{ "title": "Figure 5 — |τ| = (0.25)(40) sin 75°", "width": 460, "height": 300,
  "xRange": [-0.05, 0.4], "yRange": [-0.05, 0.27], "xStep": 0.05, "yStep": 0.05,
  "arrows": [
    {"from": [0, 0], "to": [0.1915, 0.1607], "color": "#1f6fb2", "label": "r (0.25 m)"},
    {"from": [0.1915, 0.1607], "to": [0.3144, 0.0747], "color": "#c2185b", "label": "F (40 N)"}
  ],
  "curves": [
    {"data": [[0.1915, 0.1607], [0.2834, 0.2378]], "mode": "line", "color": "#888"},
    {"param": {"x": "0.1915 + 0.04*cos(t)", "y": "0.1607 + 0.04*sin(t)"}, "t": [-0.611, 0.698], "color": "#888"}
  ],
  "points": [{"x": 0, "y": 0, "label": "bolt"}],
  "annotations": [{"x": 0.245, "y": 0.175, "text": "75°"}] }
```

*Solution.* The angle between $\mathbf r$ (along the handle) and $\mathbf F$ is $75^\circ$; that is why the figure measures it from the *extension* of the handle, so that the two vectors are tail to tail. Then
$$|\boldsymbol\tau| = |\mathbf r\times\mathbf F| = |\mathbf r|\,|\mathbf F|\sin 75^\circ = (0.25)(40)\sin 75^\circ = 10\sin 75^\circ \approx 9.66\ \text{N·m}$$

If the bolt is right-threaded (the usual "righty-tighty"), the torque vector itself is
$$\boldsymbol\tau = |\boldsymbol\tau|\,\mathbf n \approx 9.66\,\mathbf n$$
where $\mathbf n$ is a unit vector pointing down into the page. Check with the right-hand rule: the force turns the wrench clockwise as seen from above the page, and a clockwise curl of the right-hand fingers points the thumb into the page, which is also the direction a right-threaded bolt advances.

**Trap to avoid.** If a figure gives you the angle between the *handle* (as a segment drawn toward the bolt) and the force, convert to the tail-to-tail angle first. Here the distinction does not change the answer, because $\sin\theta = \sin(180^\circ - \theta)$; but it does change the *direction* you get from the right-hand rule, and for dot products (work) it changes the sign.

## Summary of Section 12.4

| Object | Formula | Meaning |
|---|---|---|
| $\mathbf a\times\mathbf b$ | $\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}$ | vector $\perp$ to $\mathbf a$ and $\mathbf b$, right-hand rule |
| $\lvert\mathbf a\times\mathbf b\rvert$ | $\lvert\mathbf a\rvert\lvert\mathbf b\rvert\sin\theta$ | area of parallelogram on $\mathbf a,\mathbf b$ |
| $\mathbf a\times\mathbf b=\mathbf 0$ | (nonzero $\mathbf a,\mathbf b$) | $\mathbf a\parallel\mathbf b$ |
| $\mathbf a\cdot(\mathbf b\times\mathbf c)$ | $\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}$ | $\pm$ volume of parallelepiped; $0$ iff coplanar |
| $\mathbf a\times(\mathbf b\times\mathbf c)$ | $(\mathbf a\cdot\mathbf c)\mathbf b-(\mathbf a\cdot\mathbf b)\mathbf c$ | lies in the plane of $\mathbf b,\mathbf c$ |
| $\boldsymbol\tau$ | $\mathbf r\times\mathbf F$, $\lvert\boldsymbol\tau\rvert=\lvert\mathbf r\rvert\lvert\mathbf F\rvert\sin\theta$ | turning effect, axis of rotation |

In the table, $\theta$ is the angle between the two vectors in the product (between $\mathbf a$ and $\mathbf b$, or between $\mathbf r$ and $\mathbf F$).

---

*End of Unit 2 of Section 12.4. Unit 3 gives Exercises 1–50 and the Discovery Project "The Geometry of a Tetrahedron".*
