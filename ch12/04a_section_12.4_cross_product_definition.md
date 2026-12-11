# Section 12.4 — The Cross Product: Definition and Geometry

*Covers pp. 786–789 of the book (PDF pp. 814–817). This unit builds the cross product from its component formula, shows how determinants make it easy to remember, and then pins down its geometry: perpendicular to both factors, length $|\mathbf a||\mathbf b|\sin\theta$, area of a parallelogram. Examples 1–4.*

---

## A product that returns a vector

In Section 12.3 the dot product took two vectors and gave back a **number**. The cross product $\mathbf a \times \mathbf b$ takes two vectors and gives back a **vector**, which is why it is also called the **vector product**. One restriction matters from the very first line: the cross product only exists for **three-dimensional** vectors. There is no cross product of two vectors in $V_2$ (you can fake one by adding a third component $0$, which is exactly what you will do in the torque and area problems).

> **Definition 1.** If $\mathbf a = \langle a_1, a_2, a_3\rangle$ and $\mathbf b = \langle b_1, b_2, b_3\rangle$, then the **cross product** of $\mathbf a$ and $\mathbf b$ is the vector
> $$\mathbf a \times \mathbf b = \langle a_2 b_3 - a_3 b_2,\; a_3 b_1 - a_1 b_3,\; a_1 b_2 - a_2 b_1\rangle$$

Here $a_1, a_2, a_3$ are the $x$-, $y$-, $z$-components of $\mathbf a$, and $b_1, b_2, b_3$ those of $\mathbf b$.

The formula looks arbitrary at first sight, and Stewart admits as much. The payoff comes over the next pages: defined this way, $\mathbf a \times \mathbf b$ turns out to be perpendicular to both $\mathbf a$ and $\mathbf b$, and its length measures an area. Those two facts are the whole reason the definition is chosen as it is.

A memory aid for the components, before we even reach determinants: each component uses the *other two* indices, in cyclic order $1 \to 2 \to 3 \to 1$.

- First component (index 1 missing): $a_2 b_3 - a_3 b_2$ — "2 then 3, minus the swap".
- Second component (index 2 missing): $a_3 b_1 - a_1 b_3$ — "3 then 1, minus the swap".
- Third component (index 3 missing): $a_1 b_2 - a_2 b_1$ — "1 then 2, minus the swap".

The middle component is where students most often slip a sign; the cyclic pattern ($3,1$ rather than $1,3$) protects you.

## Determinants as bookkeeping

A **determinant of order 2** is defined by
$$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$$
where $a, b, c, d$ are any four numbers arranged in two rows: multiply down the main diagonal, subtract the product along the other diagonal. For instance,
$$\begin{vmatrix} 2 & 1 \\ -6 & 4 \end{vmatrix} = 2(4) - 1(-6) = 14$$

A **determinant of order 3** is defined by expanding along the first row in terms of order-2 determinants:

> **Equation 2.**
> $$\begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix} = a_1\begin{vmatrix} b_2 & b_3 \\ c_2 & c_3 \end{vmatrix} - a_2\begin{vmatrix} b_1 & b_3 \\ c_1 & c_3 \end{vmatrix} + a_3\begin{vmatrix} b_1 & b_2 \\ c_1 & c_2 \end{vmatrix}$$

Here the $a_i$ fill the first row, the $b_i$ the second, the $c_i$ the third. Read the rule like this: each first-row entry $a_i$ multiplies the $2\times 2$ determinant left over when you delete the row and column containing $a_i$ (its *minor*), and the signs alternate $+,\,-,\,+$. That **minus sign on the middle term** is the single most common source of errors in this whole section.

For example,
$$\begin{vmatrix} 1 & 2 & -1 \\ 3 & 0 & 1 \\ -5 & 4 & 2 \end{vmatrix} = 1\begin{vmatrix} 0 & 1 \\ 4 & 2 \end{vmatrix} - 2\begin{vmatrix} 3 & 1 \\ -5 & 2 \end{vmatrix} + (-1)\begin{vmatrix} 3 & 0 \\ -5 & 4 \end{vmatrix}$$
$$= 1(0 - 4) - 2(6 + 5) + (-1)(12 - 0) = -4 - 22 - 12 = -38$$

Check each minor: deleting row 1 and column 1 leaves $\begin{vmatrix} 0 & 1 \\ 4 & 2\end{vmatrix} = 0\cdot 2 - 1\cdot 4 = -4$; deleting row 1 and column 2 leaves $\begin{vmatrix} 3 & 1 \\ -5 & 2\end{vmatrix} = 6 - (-5) = 11$; deleting row 1 and column 3 leaves $\begin{vmatrix} 3 & 0 \\ -5 & 4\end{vmatrix} = 12 - 0 = 12$.

### The cross product as a determinant

Write $\mathbf a = a_1\mathbf i + a_2\mathbf j + a_3\mathbf k$ and $\mathbf b = b_1\mathbf i + b_2\mathbf j + b_3\mathbf k$, where $\mathbf i, \mathbf j, \mathbf k$ are the standard basis vectors along the $x$-, $y$-, $z$-axes. Then Definition 1 can be rewritten with order-2 determinants:

> **Equation 3.**
> $$\mathbf a \times \mathbf b = \begin{vmatrix} a_2 & a_3 \\ b_2 & b_3 \end{vmatrix}\mathbf i - \begin{vmatrix} a_1 & a_3 \\ b_1 & b_3 \end{vmatrix}\mathbf j + \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix}\mathbf k$$

Check the middle term against Definition 1: $-\begin{vmatrix} a_1 & a_3 \\ b_1 & b_3 \end{vmatrix} = -(a_1b_3 - a_3b_1) = a_3b_1 - a_1b_3$. The minus sign in front of $\mathbf j$ is exactly what produces the "cyclic" second component.

Equation 3 has precisely the shape of Equation 2 with $\mathbf i, \mathbf j, \mathbf k$ sitting in the first row. That motivates the symbolic formula

> **Equation 4.**
> $$\mathbf a \times \mathbf b = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix}$$

Strictly speaking this is not a determinant (its first row holds vectors, not numbers), but if you *expand it as if it were one*, using Equation 2, you get Equation 3 exactly. In practice this is how almost everyone computes cross products: write the $3\times 3$ array with $\mathbf i, \mathbf j, \mathbf k$ on top, $\mathbf a$ in the middle row, $\mathbf b$ in the bottom row, and expand. Order matters: $\mathbf a$ goes in row 2 and $\mathbf b$ in row 3; swapping them flips the sign of the answer (see Theorem 8 in the next unit).

### Example 1 — A first cross product

If $\mathbf a = \langle 1, 3, 4\rangle$ and $\mathbf b = \langle 2, 7, -5\rangle$, find $\mathbf a \times \mathbf b$.

*Solution.* Set up the symbolic determinant and expand along the top row:
$$\mathbf a \times \mathbf b = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 1 & 3 & 4 \\ 2 & 7 & -5 \end{vmatrix} = \begin{vmatrix} 3 & 4 \\ 7 & -5 \end{vmatrix}\mathbf i - \begin{vmatrix} 1 & 4 \\ 2 & -5 \end{vmatrix}\mathbf j + \begin{vmatrix} 1 & 3 \\ 2 & 7 \end{vmatrix}\mathbf k$$
Evaluate each minor:
$$= (-15 - 28)\,\mathbf i - (-5 - 8)\,\mathbf j + (7 - 6)\,\mathbf k = -43\,\mathbf i + 13\,\mathbf j + \mathbf k$$

A quick sanity check you should always run: dot the answer with each factor. $\langle -43, 13, 1\rangle\cdot\langle 1,3,4\rangle = -43 + 39 + 4 = 0$ and $\langle -43, 13, 1\rangle\cdot\langle 2,7,-5\rangle = -86 + 91 - 5 = 0$. Both zero, so the answer is perpendicular to both, as Theorem 5 below promises. If either dot product is nonzero you have made an arithmetic slip, almost always in the middle term.

### Example 2 — A vector crossed with itself

Show that $\mathbf a \times \mathbf a = \mathbf 0$ for any vector $\mathbf a$ in $V_3$.

*Solution.* Let $\mathbf a = \langle a_1, a_2, a_3\rangle$. Put $\mathbf a$ in both the second and third rows:
$$\mathbf a \times \mathbf a = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ a_1 & a_2 & a_3 \\ a_1 & a_2 & a_3 \end{vmatrix}$$
$$= (a_2a_3 - a_3a_2)\,\mathbf i - (a_1a_3 - a_3a_1)\,\mathbf j + (a_1a_2 - a_2a_1)\,\mathbf k = 0\,\mathbf i - 0\,\mathbf j + 0\,\mathbf k = \mathbf 0$$
Each minor is a product minus the same product in the other order, hence zero.

This is the first hint that the cross product measures something like "how non-parallel" two vectors are: a vector is as parallel to itself as it can be, and the product vanishes. Corollary 7 below makes this precise.

## Theorem 5: perpendicular to both factors

> **Theorem 5.** The vector $\mathbf a \times \mathbf b$ is orthogonal to both $\mathbf a$ and $\mathbf b$.

*Proof.* To show $\mathbf a \times \mathbf b \perp \mathbf a$, compute the dot product using the components from Equation 3:
$$(\mathbf a \times \mathbf b)\cdot\mathbf a = \begin{vmatrix} a_2 & a_3 \\ b_2 & b_3 \end{vmatrix}a_1 - \begin{vmatrix} a_1 & a_3 \\ b_1 & b_3 \end{vmatrix}a_2 + \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix}a_3$$
$$= a_1(a_2b_3 - a_3b_2) - a_2(a_1b_3 - a_3b_1) + a_3(a_1b_2 - a_2b_1)$$
$$= a_1a_2b_3 - a_1b_2a_3 - a_1a_2b_3 + b_1a_2a_3 + a_1b_2a_3 - b_1a_2a_3 = 0$$
The six terms cancel in pairs. (Notice the middle line is just the $3\times 3$ determinant with $\mathbf a$ in *two* rows, which is why it vanishes; you will meet that idea again with the scalar triple product.) The same kind of computation gives $(\mathbf a\times\mathbf b)\cdot\mathbf b = 0$ (that is Exercise 22). So $\mathbf a\times\mathbf b$ is orthogonal to both. $\blacksquare$

**Direction: the right-hand rule.** If $\mathbf a$ and $\mathbf b$ are drawn from a common initial point, they span a plane, and Theorem 5 says $\mathbf a \times \mathbf b$ sticks straight out of that plane. But there are two "straight out" directions. The one chosen is given by the **right-hand rule**: curl the fingers of your right hand in the direction of rotation from $\mathbf a$ toward $\mathbf b$ (through the angle less than $180^\circ$); your thumb then points along $\mathbf a \times \mathbf b$. With the usual right-handed axes, $\mathbf i \times \mathbf j = \mathbf k$ is the cleanest example: rotate from the $x$-axis toward the $y$-axis and your thumb points up the $z$-axis.

> **Figure 1 — The right-hand rule.** Two vectors $\mathbf a$ and $\mathbf b$ drawn from the same point, with the angle $\theta$ between them marked, and $\mathbf a \times \mathbf b$ drawn perpendicular to the plane they span, pointing up. Beside it, a right hand whose fingers curl from $\mathbf a$ toward $\mathbf b$ with the thumb pointing up along $\mathbf a \times \mathbf b$. Below: $\mathbf a$ and $\mathbf b$ in the $xy$-plane and their cross product along the $z$-axis.

```plot
{ "type": "3d", "title": "Figure 1 — a × b is perpendicular to a and b", "width": 460, "height": 380,
  "box": {"x": [0, 2.5], "y": [0, 2.5], "z": [0, 4]},
  "axesLabels": ["x", "y", "z"],
  "vectors3d": [
    {"from": [0, 0, 0], "to": [2, 0.5, 0], "label": "a"},
    {"from": [0, 0, 0], "to": [0.5, 2, 0], "label": "b"},
    {"from": [0, 0, 0], "to": [0, 0, 3.75], "label": "a × b"}
  ],
  "curves3d": [{"x": "0.6*cos(t)", "y": "0.6*sin(t)", "z": "0", "t": [0.245, 1.326], "color": "#888"}] }
```

Here $\mathbf a = \langle 2, 0.5, 0\rangle$ and $\mathbf b = \langle 0.5, 2, 0\rangle$, so by Definition 1, $\mathbf a\times\mathbf b = \langle 0\cdot 0 - 0\cdot 2,\; 0\cdot 0.5 - 2\cdot 0,\; 2\cdot 2 - 0.5\cdot 0.5\rangle = \langle 0, 0, 3.75\rangle$: straight up, as the right-hand rule predicts. The grey arc marks the angle $\theta$ from $\mathbf a$ to $\mathbf b$.

*TEC Visual 12.4* (in Stewart's online materials) animates how $\mathbf a\times\mathbf b$ changes as $\mathbf b$ moves.

## Theorem 6: the length of a × b

Direction is now settled; what remains is length.

> **Theorem 6.** If $\theta$ is the angle between $\mathbf a$ and $\mathbf b$ (so $0 \le \theta \le \pi$), then
> $$|\mathbf a \times \mathbf b| = |\mathbf a|\,|\mathbf b|\sin\theta$$

Here $|\mathbf a|$ and $|\mathbf b|$ are the lengths of the two vectors and $\theta$ is the angle between them when drawn tail to tail.

*Proof.* Start from the definition of the cross product and the definition of length, and square to avoid the root:
$$|\mathbf a \times \mathbf b|^2 = (a_2b_3 - a_3b_2)^2 + (a_3b_1 - a_1b_3)^2 + (a_1b_2 - a_2b_1)^2$$
Expand all three squares:
$$= a_2^2b_3^2 - 2a_2a_3b_2b_3 + a_3^2b_2^2 + a_3^2b_1^2 - 2a_1a_3b_1b_3 + a_1^2b_3^2 + a_1^2b_2^2 - 2a_1a_2b_1b_2 + a_2^2b_1^2$$
The key algebraic step is recognising that this equals "product of squared lengths minus square of the dot product". To see it, expand $(a_1^2+a_2^2+a_3^2)(b_1^2+b_2^2+b_3^2)$: it contains all nine $a_i^2 b_j^2$; subtracting $(a_1b_1+a_2b_2+a_3b_3)^2$ removes the three diagonal ones $a_i^2b_i^2$ and supplies the three cross terms $-2a_ia_jb_ib_j$. So
$$= (a_1^2 + a_2^2 + a_3^2)(b_1^2 + b_2^2 + b_3^2) - (a_1b_1 + a_2b_2 + a_3b_3)^2$$
$$= |\mathbf a|^2|\mathbf b|^2 - (\mathbf a\cdot\mathbf b)^2$$
Now use Theorem 12.3.3, $\mathbf a\cdot\mathbf b = |\mathbf a||\mathbf b|\cos\theta$:
$$= |\mathbf a|^2|\mathbf b|^2 - |\mathbf a|^2|\mathbf b|^2\cos^2\theta = |\mathbf a|^2|\mathbf b|^2(1 - \cos^2\theta) = |\mathbf a|^2|\mathbf b|^2\sin^2\theta$$
Take square roots. Since $\sin\theta \ge 0$ for $0\le\theta\le\pi$, $\sqrt{\sin^2\theta} = \sin\theta$ (no absolute value needed), and so
$$|\mathbf a \times \mathbf b| = |\mathbf a|\,|\mathbf b|\sin\theta \qquad \blacksquare$$

Two remarks worth carrying with you.

- The middle line of the proof, $|\mathbf a\times\mathbf b|^2 + (\mathbf a\cdot\mathbf b)^2 = |\mathbf a|^2|\mathbf b|^2$, is called **Lagrange's identity**. It is the "$\sin^2+\cos^2=1$" of vectors: the dot product captures the $\cos\theta$ part of the relationship between two vectors and the cross product captures the $\sin\theta$ part.
- Compare with the dot product: $\mathbf a\cdot\mathbf b$ is largest when the vectors are parallel and zero when they are perpendicular; $|\mathbf a\times\mathbf b|$ is the opposite, zero when parallel and largest when perpendicular.

### The geometric characterization of a × b

A vector is completely determined by its length and its direction, and we now know both for $\mathbf a\times\mathbf b$:

- it is **perpendicular** to both $\mathbf a$ and $\mathbf b$,
- its **orientation** is fixed by the right-hand rule,
- its **length** is $|\mathbf a||\mathbf b|\sin\theta$.

That is a coordinate-free description, and in physics it is usually taken as the *definition* of the cross product. The component formula of Definition 1 is then a theorem. Either way you start, you arrive at the same object.

> **Corollary 7.** Two nonzero vectors $\mathbf a$ and $\mathbf b$ are parallel if and only if
> $$\mathbf a \times \mathbf b = \mathbf 0$$

*Proof.* Nonzero $\mathbf a$ and $\mathbf b$ are parallel exactly when $\theta = 0$ or $\theta = \pi$. In either case $\sin\theta = 0$, so by Theorem 6 $|\mathbf a\times\mathbf b| = 0$, which means $\mathbf a \times \mathbf b = \mathbf 0$. Conversely, if $\mathbf a\times\mathbf b=\mathbf 0$ then $|\mathbf a||\mathbf b|\sin\theta = 0$ with both lengths nonzero, so $\sin\theta=0$ and $\theta$ is $0$ or $\pi$. $\blacksquare$

This gives you a second parallelism test to sit alongside "is one a scalar multiple of the other?". It is often the quicker one when the vectors have awkward components.

## Area of a parallelogram

Theorem 6 has a clean geometric reading. Draw $\mathbf a$ and $\mathbf b$ from a common point; they are two adjacent sides of a parallelogram. Take $\mathbf a$ as the base: its length is $|\mathbf a|$. The altitude is the perpendicular distance from the tip of $\mathbf b$ to the line of $\mathbf a$, which is $|\mathbf b|\sin\theta$ (right-triangle trigonometry, with $|\mathbf b|$ as hypotenuse). Base times height:
$$A = |\mathbf a|\big(|\mathbf b|\sin\theta\big) = |\mathbf a \times \mathbf b|$$

> **Figure 2 — The parallelogram determined by a and b.** Vectors $\mathbf a$ (along the base) and $\mathbf b$ (the slanted side) from a common corner, angle $\theta$ between them. A dashed perpendicular from the tip of $\mathbf b$ down to the base has length $|\mathbf b|\sin\theta$, marked with a right-angle box. The parallelogram is shaded; its area is $|\mathbf a|\,|\mathbf b|\sin\theta = |\mathbf a\times\mathbf b|$.

```plot
{ "title": "Figure 2 — area = base × height = |a| |b| sin θ", "width": 480, "height": 260,
  "xRange": [-0.5, 6.5], "yRange": [-0.6, 2.8], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0,0],[4,0],[5.5,2],[1.5,2]], "color": "#c2185b", "opacity": 0.12}],
  "arrows": [
    {"from": [0, 0], "to": [4, 0], "color": "#1f6fb2", "label": "a"},
    {"from": [0, 0], "to": [1.5, 2], "color": "#1f6fb2", "label": "b"}
  ],
  "curves": [
    {"data": [[4,0],[5.5,2],[1.5,2]], "mode": "line", "color": "#c2185b"},
    {"data": [[1.5,0],[1.5,2]], "mode": "line", "color": "#888"},
    {"data": [[1.5,0.2],[1.7,0.2],[1.7,0]], "mode": "line", "color": "#888"},
    {"param": {"x": "0.5*cos(t)", "y": "0.5*sin(t)"}, "t": [0, 0.927], "color": "#888"}
  ],
  "annotations": [
    {"x": 0.65, "y": 0.25, "text": "θ"},
    {"x": 1.55, "y": 1.1, "text": "|b| sin θ"}
  ] }
```

> **Box.** The length of the cross product $\mathbf a\times\mathbf b$ equals the area of the parallelogram determined by $\mathbf a$ and $\mathbf b$.

Halve it and you have the area of the triangle with sides $\mathbf a$ and $\mathbf b$. This is the fastest route to the area of a triangle in space given its three vertices, far quicker than Heron's formula.

### Example 3 — A normal vector to a plane through three points

Find a vector perpendicular to the plane through $P(1, 4, 6)$, $Q(-2, 5, -1)$ and $R(1, -1, 1)$.

*Solution.* The vectors $\overrightarrow{PQ}$ and $\overrightarrow{PR}$ both lie in the plane, so by Theorem 5 their cross product is perpendicular to both of them and hence to the plane. Using (12.2.1) (subtract initial point from terminal point, component by component):
$$\overrightarrow{PQ} = (-2 - 1)\,\mathbf i + (5 - 4)\,\mathbf j + (-1 - 6)\,\mathbf k = -3\,\mathbf i + \mathbf j - 7\,\mathbf k$$
$$\overrightarrow{PR} = (1 - 1)\,\mathbf i + (-1 - 4)\,\mathbf j + (1 - 6)\,\mathbf k = -5\,\mathbf j - 5\,\mathbf k$$
Now the cross product:
$$\overrightarrow{PQ}\times\overrightarrow{PR} = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ -3 & 1 & -7 \\ 0 & -5 & -5 \end{vmatrix}$$
$$= \big(1(-5) - (-7)(-5)\big)\mathbf i - \big((-3)(-5) - (-7)(0)\big)\mathbf j + \big((-3)(-5) - 1\cdot 0\big)\mathbf k$$
$$= (-5 - 35)\,\mathbf i - (15 - 0)\,\mathbf j + (15 - 0)\,\mathbf k = -40\,\mathbf i - 15\,\mathbf j + 15\,\mathbf k$$
So $\langle -40, -15, 15\rangle$ is perpendicular to the plane. So is any nonzero scalar multiple; dividing by $5$ gives the tidier $\langle -8, -3, 3\rangle$ (or, multiplying by $-1$, $\langle 8, 3, -3\rangle$).

Why this matters: a vector perpendicular to a plane is called a **normal vector**, and in Section 12.5 a normal vector plus one point is exactly what you need to write down the equation of a plane. Example 3 is the template for "find the plane through three points".

### Example 4 — Area of a triangle in space

Find the area of the triangle with vertices $P(1, 4, 6)$, $Q(-2, 5, -1)$ and $R(1, -1, 1)$.

*Solution.* Example 3 already gave $\overrightarrow{PQ}\times\overrightarrow{PR} = \langle -40, -15, 15\rangle$. The parallelogram with adjacent sides $PQ$ and $PR$ has area equal to the length of this vector:
$$\big|\overrightarrow{PQ}\times\overrightarrow{PR}\big| = \sqrt{(-40)^2 + (-15)^2 + 15^2} = \sqrt{1600 + 225 + 225} = \sqrt{2050} = 5\sqrt{82}$$
The triangle $PQR$ is half of that parallelogram (a diagonal cuts it into two congruent triangles), so its area is
$$A = \tfrac{5}{2}\sqrt{82} \approx 22.6$$

Notice the economy: one cross product answered two questions, the direction normal to the plane (Example 3) and the area (Example 4).

> **Illustration — Triangle PQR of Examples 3–4 with its normal.** The triangle with vertices $P(1,4,6)$, $Q(-2,5,-1)$, $R(1,-1,1)$ drawn in space, and the normal $\langle -8,-3,3\rangle$ (a multiple of $\overrightarrow{PQ}\times\overrightarrow{PR}$) drawn from $P$. (This figure is not in the book; it illustrates the examples.)

```plot
{ "type": "3d", "title": "Examples 3–4 — triangle PQR and a normal vector", "width": 480, "height": 400,
  "box": {"x": [-10, 3], "y": [-2, 6], "z": [-2, 9]},
  "aspect": "equal",
  "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "1 - 3*t", "y": "4 + t", "z": "6 - 7*t", "t": [0, 1], "color": "#c2185b"},
    {"x": "-2 + 3*t", "y": "5 - 6*t", "z": "-1 + 2*t", "t": [0, 1], "color": "#c2185b"},
    {"x": "1", "y": "-1 + 5*t", "z": "1 + 5*t", "t": [0, 1], "color": "#c2185b"}
  ],
  "points3d": [{"at": [1, 4, 6], "label": "P"}, {"at": [-2, 5, -1], "label": "Q"}, {"at": [1, -1, 1], "label": "R"}],
  "vectors3d": [{"from": [1, 4, 6], "to": [-7, 1, 9], "label": "⟨−8, −3, 3⟩"}] }
```

## Looking ahead

- **Section 12.5.** Example 3 is the standard way to get a normal vector to a plane; the cross product of two direction vectors also gives the direction of the line of intersection of two planes.
- **Chapter 13.** The cross product shows up in the binormal vector $\mathbf B = \mathbf T\times\mathbf N$ and in Kepler's laws.
- **Chapter 16.** Surface integrals need the area of tiny parallelograms on a surface: that area is $|\mathbf r_u\times\mathbf r_v|\,\Delta u\,\Delta v$, which is Theorem 6 at work.
- **Applications.** In computer graphics, the normal to each triangle of a mesh (computed exactly as in Example 3) decides how light reflects off it; in physics, torque, angular momentum and the magnetic force on a moving charge are all cross products.

---

*End of Unit 1 of Section 12.4. Unit 2 covers the algebraic properties of the cross product (Theorem 8), the scalar and vector triple products with the parallelepiped volume formula, and torque (Examples 5–6).*
