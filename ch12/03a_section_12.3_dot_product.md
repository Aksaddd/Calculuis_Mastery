# Section 12.3 — The Dot Product

*Covers pp. 779–784 of the book (PDF pp. 807–812). The first way of multiplying two vectors: its definition, its algebra, its geometric meaning through the angle between the vectors, orthogonality, direction cosines, projections and work. Examples 1–8.*

---

## The definition

Up to now you can add vectors and scale them by numbers. The natural next question is whether two vectors can be *multiplied* to give something useful. There are two standard answers: the dot product (this section), which produces a number, and the cross product (Section 12.4), which produces a vector.

> **Definition 1 — Dot product.** If $\mathbf a = \langle a_1, a_2, a_3\rangle$ and $\mathbf b = \langle b_1, b_2, b_3\rangle$, the **dot product** of $\mathbf a$ and $\mathbf b$ is the number
> $$\mathbf a \cdot \mathbf b = a_1 b_1 + a_2 b_2 + a_3 b_3$$
> Here $a_1, a_2, a_3$ are the $x$-, $y$-, $z$-components of $\mathbf a$, and $b_1, b_2, b_3$ those of $\mathbf b$.

The recipe: multiply matching components, then add. The output is **a scalar, not a vector**, which is why the operation is also called the **scalar product** or **inner product**. The same recipe works in the plane:
$$\langle a_1, a_2\rangle \cdot \langle b_1, b_2\rangle = a_1 b_1 + a_2 b_2$$

Two remarks worth carrying forward:

- Because the result is a number, an expression like $(\mathbf a \cdot \mathbf b)\cdot \mathbf c$ is nonsense: you would be "dotting" a number with a vector. Exercise 1 is built on exactly this trap.
- If you have met inner products in linear algebra or statistics, this is the same object. In $n$ dimensions, $\mathbf a \cdot \mathbf b = \sum_{i=1}^{n} a_i b_i$, where $a_i, b_i$ are the $i$-th components. A portfolio's value is a dot product (holdings $\cdot$ prices); a covariance is (after centring) a dot product of data vectors divided by $n-1$. Exercise 14 makes the first of these concrete.

### Example 1 — Computing dot products

Compute $\langle 2, 4\rangle \cdot \langle 3, -1\rangle$, $\langle -1, 7, 4\rangle \cdot \langle 6, 2, -\tfrac12\rangle$ and $(\mathbf i + 2\mathbf j - 3\mathbf k)\cdot(2\mathbf j - \mathbf k)$.

*Solution.* Multiply matching components and add.
$$\langle 2, 4\rangle \cdot \langle 3, -1\rangle = 2(3) + 4(-1) = 6 - 4 = 2$$
$$\langle -1, 7, 4\rangle \cdot \langle 6, 2, -\tfrac12\rangle = (-1)(6) + 7(2) + 4\left(-\tfrac12\right) = -6 + 14 - 2 = 6$$
For the third, first read off components: $\mathbf i + 2\mathbf j - 3\mathbf k = \langle 1, 2, -3\rangle$ and $2\mathbf j - \mathbf k = \langle 0, 2, -1\rangle$ (the missing $\mathbf i$ means a zero $x$-component; forgetting this is the most common slip).
$$(\mathbf i + 2\mathbf j - 3\mathbf k)\cdot(2\mathbf j - \mathbf k) = 1(0) + 2(2) + (-3)(-1) = 0 + 4 + 3 = 7$$

## Properties of the dot product

The dot product behaves much like ordinary multiplication of numbers.

> **Theorem 2 — Properties of the dot product.** If $\mathbf a$, $\mathbf b$, $\mathbf c$ are vectors in $V_3$ and $c$ is a scalar, then
> 1. $\mathbf a \cdot \mathbf a = |\mathbf a|^2$
> 2. $\mathbf a \cdot \mathbf b = \mathbf b \cdot \mathbf a$
> 3. $\mathbf a \cdot (\mathbf b + \mathbf c) = \mathbf a \cdot \mathbf b + \mathbf a \cdot \mathbf c$
> 4. $(c\mathbf a)\cdot \mathbf b = c(\mathbf a \cdot \mathbf b) = \mathbf a \cdot (c\mathbf b)$
> 5. $\mathbf 0 \cdot \mathbf a = 0$
>
> ($V_3$ is the set of three-dimensional vectors; $|\mathbf a|$ is the length of $\mathbf a$; note the bold $\mathbf c$ is a vector and the italic $c$ a number.)

Each property follows by writing everything in components. Two of them, done in full:

*Proof of 1.* $\mathbf a \cdot \mathbf a = a_1^2 + a_2^2 + a_3^2 = |\mathbf a|^2$, since the length of $\mathbf a$ is $\sqrt{a_1^2 + a_2^2 + a_3^2}$.

*Proof of 3.*
$$\begin{aligned}
\mathbf a \cdot (\mathbf b + \mathbf c) &= \langle a_1, a_2, a_3\rangle \cdot \langle b_1 + c_1,\; b_2 + c_2,\; b_3 + c_3\rangle\\
&= a_1(b_1 + c_1) + a_2(b_2 + c_2) + a_3(b_3 + c_3)\\
&= a_1 b_1 + a_1 c_1 + a_2 b_2 + a_2 c_2 + a_3 b_3 + a_3 c_3\\
&= (a_1 b_1 + a_2 b_2 + a_3 b_3) + (a_1 c_1 + a_2 c_2 + a_3 c_3)\\
&= \mathbf a \cdot \mathbf b + \mathbf a \cdot \mathbf c
\end{aligned}$$
The others (2, 4, 5) are Exercise 55.

Property 1 is the workhorse: it converts lengths into dot products, so that the algebra of Properties 2–4 can be applied to lengths. You will see this move in the proof of Theorem 3 and in Exercises 58–60. One property *fails*: there is no associative law, because $(\mathbf a\cdot\mathbf b)\cdot\mathbf c$ does not even make sense. And there is no cancellation: $\mathbf a\cdot\mathbf b = \mathbf a\cdot\mathbf c$ does **not** force $\mathbf b = \mathbf c$ (it only says $\mathbf a$ is perpendicular to $\mathbf b - \mathbf c$).

## The geometric meaning: angles

The **angle $\theta$ between $\mathbf a$ and $\mathbf b$** is the angle between their representations starting at the origin, taken with $0 \le \theta \le \pi$; in Figure 1 it is the angle between the segments $\overrightarrow{OA}$ and $\overrightarrow{OB}$. Parallel vectors have $\theta = 0$ (same direction) or $\theta = \pi$ (opposite directions).

> **Figure 1 — The triangle OAB.** Three-dimensional axes. From the origin $O$ the vector $\mathbf a$ runs to the point $A$ and $\mathbf b$ runs to $B$; the angle $\theta$ is marked at $O$ between them. The third side, from $B$ to $A$, is the vector $\mathbf a - \mathbf b$. The Law of Cosines in this triangle is the whole proof of Theorem 3.

```plot
{ "type": "3d", "title": "Figure 1 — a, b and a − b", "width": 460, "height": 360,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [
    {"from": [0, 0, 0], "to": [0.6, 2.8, 0.6], "label": "a  (to A)", "color": "#1f6fb2"},
    {"from": [0, 0, 0], "to": [0.4, 0.9, 2.4], "label": "b  (to B)", "color": "#1f6fb2"},
    {"from": [0.4, 0.9, 2.4], "to": [0.6, 2.8, 0.6], "label": "", "color": "#b04a2f"}
  ],
  "points3d": [{"at": [0, 0, 0], "label": "O"}, {"at": [0.5, 1.85, 1.6], "label": "a − b", "r": 0.1}] }
```

Physicists usually *define* the dot product by the next formula; for us it is a theorem.

> **Theorem 3.** If $\theta$ is the angle between the vectors $\mathbf a$ and $\mathbf b$, then
> $$\mathbf a \cdot \mathbf b = |\mathbf a|\,|\mathbf b| \cos\theta$$
> where $|\mathbf a|$ and $|\mathbf b|$ are the lengths of the vectors and $0 \le \theta \le \pi$.

*Proof.* Apply the Law of Cosines to triangle $OAB$ of Figure 1:
$$|AB|^2 = |OA|^2 + |OB|^2 - 2\,|OA|\,|OB| \cos\theta \tag{4}$$
(The Law of Cosines still holds in the degenerate cases $\theta = 0$, $\theta = \pi$, $\mathbf a = \mathbf 0$ or $\mathbf b = \mathbf 0$, where the "triangle" collapses.) Since $|OA| = |\mathbf a|$, $|OB| = |\mathbf b|$ and $|AB| = |\mathbf a - \mathbf b|$, Equation 4 reads
$$|\mathbf a - \mathbf b|^2 = |\mathbf a|^2 + |\mathbf b|^2 - 2\,|\mathbf a|\,|\mathbf b|\cos\theta \tag{5}$$
Now expand the left side with Properties 1, 2 and 3:
$$\begin{aligned}
|\mathbf a - \mathbf b|^2 &= (\mathbf a - \mathbf b)\cdot(\mathbf a - \mathbf b)\\
&= \mathbf a\cdot\mathbf a - \mathbf a\cdot\mathbf b - \mathbf b\cdot\mathbf a + \mathbf b\cdot\mathbf b\\
&= |\mathbf a|^2 - 2\,\mathbf a\cdot\mathbf b + |\mathbf b|^2
\end{aligned}$$
Substituting into Equation 5:
$$|\mathbf a|^2 - 2\,\mathbf a\cdot\mathbf b + |\mathbf b|^2 = |\mathbf a|^2 + |\mathbf b|^2 - 2\,|\mathbf a|\,|\mathbf b|\cos\theta$$
Cancel $|\mathbf a|^2 + |\mathbf b|^2$ from both sides to get $-2\,\mathbf a\cdot\mathbf b = -2\,|\mathbf a|\,|\mathbf b|\cos\theta$, and divide by $-2$:
$$\mathbf a\cdot\mathbf b = |\mathbf a|\,|\mathbf b|\cos\theta \qquad\blacksquare$$

Why this matters: the left side is computed from *coordinates*, the right side is pure *geometry*. Theorem 3 is the bridge, and almost everything else in the section (angles, orthogonality, projections, work) is a rearrangement of it.

### Example 2 — Dot product from lengths and angle

If $\mathbf a$ and $\mathbf b$ have lengths 4 and 6 and the angle between them is $\pi/3$, find $\mathbf a\cdot\mathbf b$.

*Solution.* No components are given, so use Theorem 3 directly:
$$\mathbf a\cdot\mathbf b = |\mathbf a|\,|\mathbf b|\cos(\pi/3) = 4\cdot 6\cdot\tfrac12 = 12$$

Solving Theorem 3 for $\cos\theta$ gives a way to *measure* angles from components.

> **Corollary 6.** If $\theta$ is the angle between the nonzero vectors $\mathbf a$ and $\mathbf b$, then
> $$\cos\theta = \frac{\mathbf a\cdot\mathbf b}{|\mathbf a|\,|\mathbf b|}$$
> (The vectors must be nonzero so that the denominator, the product of the lengths, is not zero.)

In statistics this exact quotient, applied to centred data vectors, is the **correlation coefficient**; in machine learning it is "cosine similarity". Either way it is a number between $-1$ and $1$ measuring how aligned two vectors are.

### Example 3 — Finding an angle

Find the angle between $\mathbf a = \langle 2, 2, -1\rangle$ and $\mathbf b = \langle 5, -3, 2\rangle$.

*Solution.* Three ingredients: the two lengths and the dot product.
$$|\mathbf a| = \sqrt{2^2 + 2^2 + (-1)^2} = \sqrt 9 = 3, \qquad |\mathbf b| = \sqrt{5^2 + (-3)^2 + 2^2} = \sqrt{38}$$
$$\mathbf a\cdot\mathbf b = 2(5) + 2(-3) + (-1)(2) = 10 - 6 - 2 = 2$$
By Corollary 6,
$$\cos\theta = \frac{\mathbf a\cdot\mathbf b}{|\mathbf a|\,|\mathbf b|} = \frac{2}{3\sqrt{38}}$$
so
$$\theta = \cos^{-1}\!\left(\frac{2}{3\sqrt{38}}\right) \approx 1.46 \quad(\text{about } 84^\circ)$$
Sanity check: the dot product is small and positive, so the angle should be a bit less than a right angle. It is.

## Orthogonal vectors

Nonzero vectors $\mathbf a$ and $\mathbf b$ are **perpendicular** or **orthogonal** when the angle between them is $\theta = \pi/2$. Then Theorem 3 gives $\mathbf a\cdot\mathbf b = |\mathbf a|\,|\mathbf b|\cos(\pi/2) = 0$. Conversely, if $\mathbf a\cdot\mathbf b = 0$ for nonzero vectors, then $\cos\theta = 0$, which on $[0, \pi]$ forces $\theta = \pi/2$. By convention the zero vector counts as perpendicular to every vector, so the test needs no exceptions:

> **(7) Orthogonality test.** Two vectors $\mathbf a$ and $\mathbf b$ are orthogonal if and only if $\mathbf a\cdot\mathbf b = 0$.

This is probably the single most used fact in the section: checking perpendicularity is now a three-multiplication computation, with no angles in sight. Normal vectors to planes (Section 12.5), gradients orthogonal to level curves (Section 14.6) and orthogonal projections in least squares regression all rest on it.

### Example 4 — Checking perpendicularity

Show that $2\mathbf i + 2\mathbf j - \mathbf k$ is perpendicular to $5\mathbf i - 4\mathbf j + 2\mathbf k$.

*Solution.*
$$(2\mathbf i + 2\mathbf j - \mathbf k)\cdot(5\mathbf i - 4\mathbf j + 2\mathbf k) = 2(5) + 2(-4) + (-1)(2) = 10 - 8 - 2 = 0$$
so by (7) the vectors are perpendicular.

### The sign of the dot product

Since $\cos\theta > 0$ for $0 \le \theta < \pi/2$ and $\cos\theta < 0$ for $\pi/2 < \theta \le \pi$, the sign of $\mathbf a\cdot\mathbf b$ tells you the kind of angle:

- $\mathbf a\cdot\mathbf b > 0$: acute angle, the vectors point in roughly the same direction;
- $\mathbf a\cdot\mathbf b = 0$: right angle;
- $\mathbf a\cdot\mathbf b < 0$: obtuse angle, roughly opposite directions.

So think of $\mathbf a\cdot\mathbf b$ as a measure of *how much the two vectors agree in direction*. At the extremes: if they point exactly the same way, $\theta = 0$, $\cos\theta = 1$ and $\mathbf a\cdot\mathbf b = |\mathbf a|\,|\mathbf b|$ (the largest possible value); if exactly opposite, $\theta = \pi$, $\cos\theta = -1$ and $\mathbf a\cdot\mathbf b = -|\mathbf a|\,|\mathbf b|$ (the smallest). That $|\mathbf a\cdot\mathbf b| \le |\mathbf a|\,|\mathbf b|$ always is the Cauchy–Schwarz inequality, Exercise 57.

> **Figure 2 — Sign of a · b.** Three pairs of vectors with a common tail, $\mathbf b$ horizontal in each. Top: $\mathbf a$ makes an acute angle $\theta$ with $\mathbf b$, labelled $\mathbf a\cdot\mathbf b > 0$. Middle: $\mathbf a$ is perpendicular to $\mathbf b$, labelled $\mathbf a\cdot\mathbf b = 0$. Bottom: $\mathbf a$ leans backwards, an obtuse angle, labelled $\mathbf a\cdot\mathbf b < 0$.

```plot
{ "title": "Figure 2 — the sign of a · b", "width": 460, "height": 340, "xRange": [-2, 6], "yRange": [-0.6, 8.2],
  "xStep": 1, "yStep": 1, "xLabel": "", "yLabel": "",
  "arrows": [
    {"from": [0, 6], "to": [2.4, 6], "label": "b", "color": "#1f6fb2"},
    {"from": [0, 6], "to": [1.0, 7.6], "label": "a", "color": "#b04a2f"},
    {"from": [0, 3], "to": [2.4, 3], "label": "b", "color": "#1f6fb2"},
    {"from": [0, 3], "to": [0, 4.8], "label": "a", "color": "#b04a2f"},
    {"from": [0, 0], "to": [2.4, 0], "label": "b", "color": "#1f6fb2"},
    {"from": [0, 0], "to": [-1.4, 1.4], "label": "a", "color": "#b04a2f"}
  ],
  "annotations": [
    {"x": 4.4, "y": 6.6, "text": "a · b > 0"},
    {"x": 4.4, "y": 3.6, "text": "a · b = 0"},
    {"x": 4.4, "y": 0.6, "text": "a · b < 0"},
    {"x": 0.55, "y": 6.3, "text": "θ"},
    {"x": -0.2, "y": 0.45, "text": "θ"}
  ] }
```

## Direction angles and direction cosines

The **direction angles** of a nonzero vector $\mathbf a$ are the angles $\alpha$, $\beta$, $\gamma$ (each in $[0, \pi]$) that $\mathbf a$ makes with the positive $x$-, $y$- and $z$-axes. Their cosines $\cos\alpha$, $\cos\beta$, $\cos\gamma$ are the **direction cosines** of $\mathbf a$.

> **Figure 3 — Direction angles.** Three-dimensional axes with a vector $\mathbf a$ from the origin into the first octant, drawn inside a dashed box whose far corner is the tip of $\mathbf a$. The angle $\alpha$ is marked between $\mathbf a$ and the $x$-axis, $\beta$ between $\mathbf a$ and the $y$-axis, $\gamma$ between $\mathbf a$ and the $z$-axis; the component $a_1$ is marked along the $x$-axis.

```plot
{ "type": "3d", "title": "Figure 3 — direction angles α, β, γ of a", "width": 460, "height": 380,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [{"from": [0, 0, 0], "to": [2, 2.4, 2], "label": "a", "color": "#b04a2f"}],
  "curves3d": [
    {"x": "2", "y": "2.4*t", "z": "0", "t": [0, 1], "color": "#888", "width": 1, "dash": "4 4"},
    {"x": "2*t", "y": "2.4", "z": "0", "t": [0, 1], "color": "#888", "width": 1, "dash": "4 4"},
    {"x": "2", "y": "2.4", "z": "2*t", "t": [0, 1], "color": "#888", "width": 1, "dash": "4 4"},
    {"x": "2", "y": "0", "z": "2*t", "t": [0, 1], "color": "#888", "width": 1, "dash": "4 4"},
    {"x": "0", "y": "2.4", "z": "2*t", "t": [0, 1], "color": "#888", "width": 1, "dash": "4 4"},
    {"x": "2*t", "y": "0", "z": "2", "t": [0, 1], "color": "#888", "width": 1, "dash": "4 4"},
    {"x": "0", "y": "2.4*t", "z": "2", "t": [0, 1], "color": "#888", "width": 1, "dash": "4 4"},
    {"x": "2*t", "y": "2.4", "z": "2", "t": [0, 1], "color": "#888", "width": 1, "dash": "4 4"},
    {"x": "2", "y": "2.4*t", "z": "2", "t": [0, 1], "color": "#888", "width": 1, "dash": "4 4"},
    {"x": "0.7*cos(t*0.97)", "y": "0.7*sin(t*0.97)*0.77", "z": "0.7*sin(t*0.97)*0.64", "t": [0, 1], "color": "#1f6fb2", "width": 1.4}
  ],
  "points3d": [{"at": [2, 0, 0], "label": "a₁"}, {"at": [0.8, 0.25, 0.2], "label": "α", "r": 0.1},
               {"at": [0.25, 0.8, 0.3], "label": "β", "r": 0.1}, {"at": [0.2, 0.25, 0.8], "label": "γ", "r": 0.1}] }
```

Corollary 6 with $\mathbf b$ replaced by $\mathbf i = \langle 1, 0, 0\rangle$ (so $|\mathbf i| = 1$ and $\mathbf a\cdot\mathbf i = a_1$) gives
$$\cos\alpha = \frac{\mathbf a\cdot\mathbf i}{|\mathbf a|\,|\mathbf i|} = \frac{a_1}{|\mathbf a|} \tag{8}$$
which you can also read off Figure 3: $a_1$ is the leg adjacent to $\alpha$ in a right triangle with hypotenuse $|\mathbf a|$. The same argument with $\mathbf j$ and $\mathbf k$ gives
$$\cos\beta = \frac{a_2}{|\mathbf a|}, \qquad \cos\gamma = \frac{a_3}{|\mathbf a|} \tag{9}$$
where $a_1, a_2, a_3$ are the components of $\mathbf a$ and $|\mathbf a|$ its length.

Squaring (8) and (9) and adding gives $(a_1^2 + a_2^2 + a_3^2)/|\mathbf a|^2 = 1$, that is,
$$\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1 \tag{10}$$
So the three direction angles are not independent: two of them pin down the third up to a choice of sign (Exercise 34).

Equations 8 and 9 also say $a_1 = |\mathbf a|\cos\alpha$, $a_2 = |\mathbf a|\cos\beta$, $a_3 = |\mathbf a|\cos\gamma$, so
$$\mathbf a = \langle a_1, a_2, a_3\rangle = \langle |\mathbf a|\cos\alpha,\ |\mathbf a|\cos\beta,\ |\mathbf a|\cos\gamma\rangle = |\mathbf a|\,\langle \cos\alpha, \cos\beta, \cos\gamma\rangle$$
and therefore
$$\frac{1}{|\mathbf a|}\,\mathbf a = \langle \cos\alpha, \cos\beta, \cos\gamma\rangle \tag{11}$$
In words: **the direction cosines of $\mathbf a$ are exactly the components of the unit vector in the direction of $\mathbf a$.** Equation 10 is then just the statement that this unit vector has length 1.

### Example 5 — Direction angles

Find the direction angles of $\mathbf a = \langle 1, 2, 3\rangle$.

*Solution.* $|\mathbf a| = \sqrt{1^2 + 2^2 + 3^2} = \sqrt{14}$, so Equations 8 and 9 give
$$\cos\alpha = \frac{1}{\sqrt{14}}, \qquad \cos\beta = \frac{2}{\sqrt{14}}, \qquad \cos\gamma = \frac{3}{\sqrt{14}}$$
Hence
$$\alpha = \cos^{-1}\!\left(\frac{1}{\sqrt{14}}\right) \approx 74^\circ, \qquad \beta = \cos^{-1}\!\left(\frac{2}{\sqrt{14}}\right) \approx 58^\circ, \qquad \gamma = \cos^{-1}\!\left(\frac{3}{\sqrt{14}}\right) \approx 37^\circ$$
The largest component gives the smallest angle: $\mathbf a$ leans most toward the $z$-axis. Check with (10): $\tfrac{1}{14} + \tfrac{4}{14} + \tfrac{9}{14} = 1$.

## Projections

Put $\mathbf a$ and $\mathbf b$ tail to tail at a point $P$: $\mathbf a = \overrightarrow{PQ}$ and $\mathbf b = \overrightarrow{PR}$. Drop a perpendicular from $R$ to the line through $P$ and $Q$, meeting it at $S$. The vector $\overrightarrow{PS}$ is the **vector projection of $\mathbf b$ onto $\mathbf a$**, written $\operatorname{proj}_{\mathbf a}\mathbf b$. Picture a light shining straight down onto the line of $\mathbf a$: the projection is the shadow of $\mathbf b$.

> **Figure 4 — Vector projections.** Two panels. Left: $\mathbf a = \overrightarrow{PQ}$ along a slanted line, $\mathbf b = \overrightarrow{PR}$ making an acute angle with it; a dashed perpendicular from $R$ meets the line at $S$, between $P$ and $Q$, and $\overrightarrow{PS} = \operatorname{proj}_{\mathbf a}\mathbf b$ is highlighted, pointing the same way as $\mathbf a$. Right: $\mathbf b$ makes an obtuse angle with $\mathbf a$; now $S$ lies on the far side of $P$ and the projection points opposite to $\mathbf a$.

```plot
{ "title": "Figure 4 — proj_a b for an acute and for an obtuse angle", "width": 520, "height": 300, "xRange": [-0.5, 12], "yRange": [-1, 4],
  "xStep": 1, "yStep": 1, "xLabel": "", "yLabel": "",
  "curves": [
    {"data": [[-0.4, -0.1], [5.6, 1.4]], "mode": "line", "color": "#e0a030", "width": 1},
    {"data": [[1.5, 3], [2.118, 0.529]], "mode": "line", "color": "#888", "width": 1, "dash": "4 3"},
    {"data": [[5.0, -0.5], [11.4, 1.1]], "mode": "line", "color": "#e0a030", "width": 1},
    {"data": [[5.0, 2.5], [5.706, -0.324]], "mode": "line", "color": "#888", "width": 1, "dash": "4 3"}
  ],
  "arrows": [
    {"from": [0, 0], "to": [4, 1], "label": "a", "color": "#e0a030"},
    {"from": [0, 0], "to": [1.5, 3], "label": "b", "color": "#1f6fb2"},
    {"from": [0, 0], "to": [2.118, 0.529], "label": "", "color": "#d1266e", "width": 3},
    {"from": [7, 0], "to": [11, 1], "label": "a", "color": "#e0a030"},
    {"from": [7, 0], "to": [5, 2.5], "label": "b", "color": "#1f6fb2"},
    {"from": [7, 0], "to": [5.706, -0.324], "label": "", "color": "#d1266e", "width": 3}
  ],
  "points": [
    {"x": 0, "y": 0, "label": "P", "labelDy": 14}, {"x": 4, "y": 1, "label": "Q", "labelDy": 14}, {"x": 1.5, "y": 3, "label": "R"},
    {"x": 2.118, "y": 0.529, "label": "S", "labelDy": 14},
    {"x": 7, "y": 0, "label": "P", "labelDy": 14}, {"x": 11, "y": 1, "label": "Q", "labelDy": 14}, {"x": 5, "y": 2.5, "label": "R"},
    {"x": 5.706, "y": -0.324, "label": "S", "labelDy": 14}
  ],
  "annotations": [{"x": 1.2, "y": -0.7, "text": "proj_a b"}, {"x": 6.2, "y": -0.9, "text": "proj_a b"}] }
```

The **scalar projection of $\mathbf b$ onto $\mathbf a$** (also called the **component of $\mathbf b$ along $\mathbf a$**) is the *signed* length of the vector projection, the number $|\mathbf b|\cos\theta$, where $\theta$ is the angle between $\mathbf a$ and $\mathbf b$. It is written $\operatorname{comp}_{\mathbf a}\mathbf b$. It is negative exactly when $\pi/2 < \theta \le \pi$, as in the right panel of Figure 4.

> **Figure 5 — Scalar projection.** $\mathbf a = \overrightarrow{PQ}$ and $\mathbf b = \overrightarrow{PR}$ from $P$ with angle $\theta$ between them; the dashed perpendicular from $R$ meets line $PQ$ at $S$, with a right-angle mark. The segment $PS$ is labelled $|\mathbf b|\cos\theta = \operatorname{comp}_{\mathbf a}\mathbf b$.

```plot
{ "title": "Figure 5 — comp_a b = |b| cos θ", "width": 460, "height": 300, "xRange": [-0.5, 5], "yRange": [-1, 3.5],
  "xStep": 1, "yStep": 1, "xLabel": "", "yLabel": "",
  "curves": [
    {"data": [[-0.4, -0.1], [4.8, 1.2]], "mode": "line", "color": "#e0a030", "width": 1},
    {"data": [[1.5, 3], [2.118, 0.529]], "mode": "line", "color": "#888", "width": 1, "dash": "4 3"}
  ],
  "arrows": [
    {"from": [0, 0], "to": [4, 1], "label": "a", "color": "#e0a030"},
    {"from": [0, 0], "to": [1.5, 3], "label": "b", "color": "#1f6fb2"},
    {"from": [0, 0], "to": [2.118, 0.529], "label": "", "color": "#d1266e", "width": 3}
  ],
  "points": [{"x": 0, "y": 0, "label": "P", "labelDy": 14}, {"x": 4, "y": 1, "label": "Q", "labelDy": 14},
             {"x": 1.5, "y": 3, "label": "R"}, {"x": 2.118, "y": 0.529, "label": "S", "labelDy": 14}],
  "annotations": [{"x": 0.55, "y": 0.45, "text": "θ"}, {"x": 1.2, "y": -0.6, "text": "|b| cos θ = comp_a b"}] }
```

Now regroup Theorem 3:
$$\mathbf a\cdot\mathbf b = |\mathbf a|\,|\mathbf b|\cos\theta = |\mathbf a|\,\big(|\mathbf b|\cos\theta\big)$$
So **the dot product is the length of $\mathbf a$ times the scalar projection of $\mathbf b$ onto $\mathbf a$**. Dividing by $|\mathbf a|$,
$$|\mathbf b|\cos\theta = \frac{\mathbf a\cdot\mathbf b}{|\mathbf a|} = \frac{\mathbf a}{|\mathbf a|}\cdot\mathbf b$$
so the component of $\mathbf b$ along $\mathbf a$ is the dot product of $\mathbf b$ with the *unit vector* in the direction of $\mathbf a$. Summarizing:

> **Projections.** For vectors $\mathbf a \ne \mathbf 0$ and $\mathbf b$:
> $$\text{Scalar projection of } \mathbf b \text{ onto } \mathbf a:\qquad \operatorname{comp}_{\mathbf a}\mathbf b = \frac{\mathbf a\cdot\mathbf b}{|\mathbf a|}$$
> $$\text{Vector projection of } \mathbf b \text{ onto } \mathbf a:\qquad \operatorname{proj}_{\mathbf a}\mathbf b = \left(\frac{\mathbf a\cdot\mathbf b}{|\mathbf a|}\right)\frac{\mathbf a}{|\mathbf a|} = \frac{\mathbf a\cdot\mathbf b}{|\mathbf a|^2}\,\mathbf a$$
> Here $\mathbf a\cdot\mathbf b$ is the dot product, $|\mathbf a|$ the length of $\mathbf a$, and $\mathbf a/|\mathbf a|$ the unit vector in the direction of $\mathbf a$.

The vector projection is the scalar projection times the unit vector along $\mathbf a$. Two traps: the projection is *onto* $\mathbf a$, so it is $\mathbf a$'s length that appears in the denominator (Exercise 44 asks when the order does not matter); and $\operatorname{proj}_{\mathbf a}\mathbf b$ is a multiple of $\mathbf a$, never of $\mathbf b$. The leftover piece $\mathbf b - \operatorname{proj}_{\mathbf a}\mathbf b$ is perpendicular to $\mathbf a$ (Exercise 41); splitting a vector into "along" and "across" pieces like this is exactly what linear regression does when it projects the data vector onto the span of the predictors.

### Example 6 — Scalar and vector projections

Find the scalar projection and vector projection of $\mathbf b = \langle 1, 1, 2\rangle$ onto $\mathbf a = \langle -2, 3, 1\rangle$.

*Solution.* The length of the vector we project *onto*:
$$|\mathbf a| = \sqrt{(-2)^2 + 3^2 + 1^2} = \sqrt{14}$$
The scalar projection:
$$\operatorname{comp}_{\mathbf a}\mathbf b = \frac{\mathbf a\cdot\mathbf b}{|\mathbf a|} = \frac{(-2)(1) + 3(1) + 1(2)}{\sqrt{14}} = \frac{3}{\sqrt{14}}$$
The vector projection is that number times the unit vector $\mathbf a/|\mathbf a|$:
$$\operatorname{proj}_{\mathbf a}\mathbf b = \frac{3}{\sqrt{14}}\,\frac{\mathbf a}{|\mathbf a|} = \frac{3}{14}\,\mathbf a = \left\langle -\frac{3}{7},\ \frac{9}{14},\ \frac{3}{14}\right\rangle$$
Check: its length is $\tfrac{3}{14}\sqrt{14} = 3/\sqrt{14}$, matching the (positive) scalar projection, and it points along $\mathbf a$ as it should.

## Work

In Section 6.4 the work done by a constant force $F$ moving an object a distance $d$ was $W = Fd$, valid only when the force acts along the line of motion. Suppose instead the force is a vector $\mathbf F = \overrightarrow{PR}$ pointing some other way, and it moves the object from $P$ to $Q$; the **displacement vector** is $\mathbf D = \overrightarrow{PQ}$. Only the part of the force along the motion does work, so the **work** is defined as the component of the force along $\mathbf D$ times the distance moved:
$$W = \big(|\mathbf F|\cos\theta\big)\,|\mathbf D|$$
where $|\mathbf F|$ is the magnitude of the force, $|\mathbf D|$ the distance moved and $\theta$ the angle between force and displacement.

> **Figure 6 — Work.** An object moves from $P$ to $Q$ along a horizontal line; $\mathbf D = \overrightarrow{PQ}$ is drawn underneath. The force $\mathbf F = \overrightarrow{PR}$ points up and to the right at angle $\theta$ to $\mathbf D$; a dashed perpendicular from $R$ meets $PQ$ at $S$, so $PS$ is the useful component $|\mathbf F|\cos\theta$.

```plot
{ "title": "Figure 6 — force F and displacement D", "width": 460, "height": 280, "xRange": [-0.5, 7], "yRange": [-1, 4],
  "xStep": 1, "yStep": 1, "xLabel": "", "yLabel": "",
  "curves": [{"data": [[4, 3], [4, 0]], "mode": "line", "color": "#888", "width": 1, "dash": "4 3"}],
  "arrows": [
    {"from": [0, 0], "to": [4, 3], "label": "F", "color": "#1f6fb2"},
    {"from": [0, -0.5], "to": [6, -0.5], "label": "D", "color": "#d1266e"}
  ],
  "lines": [{"type": "horizontal", "y": 0, "color": "#444"}],
  "points": [{"x": 0, "y": 0, "label": "P", "labelDx": -14}, {"x": 6, "y": 0, "label": "Q"}, {"x": 4, "y": 3, "label": "R"}, {"x": 4, "y": 0, "label": "S"}],
  "annotations": [{"x": 0.8, "y": 0.25, "text": "θ"}] }
```

By Theorem 3 this is a dot product:

> **(12) Work done by a constant force.**
> $$W = |\mathbf F|\,|\mathbf D|\cos\theta = \mathbf F\cdot\mathbf D$$
> where $\mathbf F$ is the (constant) force vector, $\mathbf D$ the displacement vector, and $\theta$ the angle between them.

A force perpendicular to the motion does no work at all ($\mathbf F\cdot\mathbf D = 0$), a force with a backwards component does negative work. In Chapter 16 the force will vary along a curved path, and work becomes a line integral $\int_C \mathbf F\cdot d\mathbf r$, which is this dot product summed over tiny displacements.

### Example 7 — Pulling a wagon

A wagon is pulled 100 m along a horizontal path by a constant 70-N force applied through the handle, which is held at $35^\circ$ above the horizontal. Find the work done.

> **Figure 7 — The wagon.** A wagon on level ground with its handle raised at $35^\circ$ above a dashed horizontal. Below it, the force $\mathbf F$ is drawn at $35^\circ$ to the horizontal displacement $\mathbf D$, both from the same point.

```plot
{ "title": "Figure 7 — F at 35° to D", "width": 420, "height": 240, "xRange": [-0.5, 7], "yRange": [-0.8, 3.2],
  "xStep": 1, "yStep": 1, "xLabel": "", "yLabel": "",
  "arrows": [
    {"from": [0, 0], "to": [3.277, 2.294], "label": "F", "color": "#1f6fb2"},
    {"from": [0, 0], "to": [6, 0], "label": "D", "color": "#d1266e"}
  ],
  "annotations": [{"x": 1.3, "y": 0.35, "text": "35°"}] }
```

*Solution.* Here $|\mathbf F| = 70$ N, $|\mathbf D| = 100$ m and the angle between them is $35^\circ$, so by (12)
$$W = \mathbf F\cdot\mathbf D = |\mathbf F|\,|\mathbf D|\cos 35^\circ = (70)(100)\cos 35^\circ \approx 5734\ \text{N}\cdot\text{m} = 5734\ \text{J}$$
Compare with $7000$ J if you pulled horizontally: tilting the handle "wastes" the vertical part of the force, which lifts slightly on the wagon but moves it nowhere.

### Example 8 — Work from components

A force $\mathbf F = 3\mathbf i + 4\mathbf j + 5\mathbf k$ moves a particle from $P(2, 1, 0)$ to $Q(4, 6, 2)$. Find the work done.

*Solution.* The displacement is terminal point minus initial point:
$$\mathbf D = \overrightarrow{PQ} = \langle 4 - 2,\ 6 - 1,\ 2 - 0\rangle = \langle 2, 5, 2\rangle$$
By Equation 12,
$$W = \mathbf F\cdot\mathbf D = \langle 3, 4, 5\rangle\cdot\langle 2, 5, 2\rangle = 6 + 20 + 10 = 36$$
With lengths in metres and force in newtons, the work is 36 joules. Notice you never needed the angle: when components are given, the dot product does the trigonometry for you.

---

*End of Unit 1 of Section 12.3. Unit 2 is the exercise set (Exercises 1–60, pp. 784–786).*
