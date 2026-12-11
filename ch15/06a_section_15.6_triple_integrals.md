# Section 15.6 — Triple Integrals

*Covers pp. 990–994 of the book (PDF pp. 1018–1022). This unit builds the triple integral from triple Riemann sums, gives Fubini's Theorem for boxes, and then shows how to integrate over general solids of type 1, 2 and 3. Examples 1–3.*

*A note on numbering: in this printing of the 6th edition, Section 15.6 is* Triple Integrals *(pp. 990–1000); surface area does not appear in this range. These notes follow the book as printed.*

---

## From double to triple integrals

Every idea in this section is a one-dimension-up copy of something you already did in Sections 15.1–15.3. A single integral chops an interval, a double integral chops a rectangle, and a triple integral chops a **box**. Start with the easiest domain, a rectangular box

> **Equation (1) — A rectangular box.**
> $$B = \{(x, y, z) \mid a \le x \le b,\; c \le y \le d,\; r \le z \le s\}$$
> Here $a, b$ are the bounds on $x$, $c, d$ the bounds on $y$, and $r, s$ the bounds on $z$; $B$ is the set of all points whose three coordinates lie in those three intervals, so $B = [a,b] \times [c,d] \times [r,s]$.

Cut $[a, b]$ into $l$ equal pieces $[x_{i-1}, x_i]$ of width $\Delta x$, cut $[c, d]$ into $m$ pieces of width $\Delta y$, and cut $[r, s]$ into $n$ pieces of width $\Delta z$. The planes through all these cut points, parallel to the coordinate planes, slice $B$ into $lmn$ small boxes

$$B_{ijk} = [x_{i-1}, x_i] \times [y_{j-1}, y_j] \times [z_{k-1}, z_k],$$

each with volume $\Delta V = \Delta x\,\Delta y\,\Delta z$.

> **Figure 1 — Slicing a box into sub-boxes.** A rectangular box $B$ in the first octant, with one small sub-box $B_{ijk}$ singled out; its three edge lengths are labelled $\Delta x$, $\Delta y$, $\Delta z$.

```plot
{ "type": "3d", "title": "Figure 1 — box B and one sub-box B_ijk", "width": 480, "height": 380,
  "box": {"x": [0, 4], "y": [0, 4], "z": [0, 3]},
  "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "3", "y": "3*t", "z": "0", "t": [0, 1], "color": "#555"},
    {"x": "3*t", "y": "3", "z": "0", "t": [0, 1], "color": "#555"},
    {"x": "3", "y": "3*t", "z": "2", "t": [0, 1], "color": "#555"},
    {"x": "3*t", "y": "3", "z": "2", "t": [0, 1], "color": "#555"},
    {"x": "0", "y": "3*t", "z": "2", "t": [0, 1], "color": "#555"},
    {"x": "3*t", "y": "0", "z": "2", "t": [0, 1], "color": "#555"},
    {"x": "3", "y": "0", "z": "2*t", "t": [0, 1], "color": "#555"},
    {"x": "0", "y": "3", "z": "2*t", "t": [0, 1], "color": "#555"},
    {"x": "3", "y": "3", "z": "2*t", "t": [0, 1], "color": "#555"}
  ],
  "paramSurfaces": [
    {"x": "1 + 0.75*u", "y": "1.5 + 0.75*v", "z": "1.5", "u": [0, 1], "v": [0, 1], "grid": 4, "color": "#d1825b"},
    {"x": "1.75", "y": "1.5 + 0.75*v", "z": "1 + 0.5*u", "u": [0, 1], "v": [0, 1], "grid": 4, "color": "#d1825b"},
    {"x": "1 + 0.75*u", "y": "2.25", "z": "1 + 0.5*v", "u": [0, 1], "v": [0, 1], "grid": 4, "color": "#d1825b"}
  ],
  "points3d": [{"at": [1.75, 2.25, 1.5], "label": "B_ijk"}, {"at": [3, 3, 2], "label": "B"}] }
```

In each sub-box pick a sample point $(x_{ijk}^*, y_{ijk}^*, z_{ijk}^*)$ and form the **triple Riemann sum**

> **Equation (2) — Triple Riemann sum.**
> $$\sum_{i=1}^{l} \sum_{j=1}^{m} \sum_{k=1}^{n} f(x_{ijk}^*, y_{ijk}^*, z_{ijk}^*)\,\Delta V$$
> $f$ is the function being integrated, $i, j, k$ index the sub-box along the $x$-, $y$- and $z$-directions, $(x_{ijk}^*, y_{ijk}^*, z_{ijk}^*)$ is the chosen sample point in $B_{ijk}$, and $\Delta V$ is the volume of one sub-box.

Exactly as the double integral was defined (Definition 15.1.5), the triple integral is the limit of these sums.

> **Definition (3) — The triple integral over a box.**
> $$\iiint_B f(x, y, z)\,dV = \lim_{l, m, n \to \infty} \sum_{i=1}^{l} \sum_{j=1}^{m} \sum_{k=1}^{n} f(x_{ijk}^*, y_{ijk}^*, z_{ijk}^*)\,\Delta V$$
> if this limit exists. $B$ is the box, $dV$ stands for the element of volume, and the limit lets the number of subdivisions $l, m, n$ in each direction grow without bound (so every sub-box shrinks to a point).

The limit always exists when $f$ is continuous. Since any sample point will do, the tidy choice is the upper corner $(x_i, y_j, z_k)$, which gives

$$\iiint_B f(x, y, z)\,dV = \lim_{l, m, n \to \infty} \sum_{i=1}^{l} \sum_{j=1}^{m} \sum_{k=1}^{n} f(x_i, y_j, z_k)\,\Delta V.$$

**How to think about it.** Don't try to picture "volume under a graph" here: the graph of $f(x,y,z)$ lives in four dimensions. Think instead of $f$ as a *density* (of mass, charge, probability, cost per cubic metre...) spread through the solid, and the triple integral as the *total amount*. Each term $f\,\Delta V$ is "density times tiny volume = tiny amount", and you add them all up. That reading is what makes the applications in Unit 2 feel natural.

## Fubini's Theorem for boxes

In practice you never compute the limit; you reduce the triple integral to three single integrals.

> **Theorem (4) — Fubini's Theorem for Triple Integrals.** If $f$ is continuous on the rectangular box $B = [a, b] \times [c, d] \times [r, s]$, then
> $$\iiint_B f(x, y, z)\,dV = \int_r^s \int_c^d \int_a^b f(x, y, z)\,dx\,dy\,dz$$
> Here $[a,b]$, $[c,d]$, $[r,s]$ are the ranges of $x$, $y$, $z$ that make up the box, and the iterated integral on the right is worked from the inside out.

Read the right side from the inside out: integrate in $x$ with $y$ and $z$ frozen, then in $y$ with $z$ frozen, then in $z$. There are $3! = 6$ orders in which you could do this, and on a box (with $f$ continuous) they all agree. For example, the order $y$, then $z$, then $x$ reads

$$\iiint_B f(x, y, z)\,dV = \int_a^b \int_r^s \int_c^d f(x, y, z)\,dy\,dz\,dx.$$

On a box the limits are constants, so changing the order is just a matter of shuffling the three integral signs together with their limits. That will *not* be true for general regions, which is where the real work of this section lies.

### Example 1 — A triple integral over a box

Evaluate $\displaystyle\iiint_B xyz^2\,dV$, where $B = \{(x, y, z) \mid 0 \le x \le 1,\; -1 \le y \le 2,\; 0 \le z \le 3\}$.

*Solution.* Any of the six orders works; take $x$ first, then $y$, then $z$.

Innermost, with $y$ and $z$ held fixed, $yz^2$ is a constant factor:

$$\int_0^1 xyz^2\,dx = \left[\frac{x^2 yz^2}{2}\right]_{x=0}^{x=1} = \frac{yz^2}{2}.$$

Middle, with $z$ held fixed:

$$\int_{-1}^{2} \frac{yz^2}{2}\,dy = \left[\frac{y^2 z^2}{4}\right]_{y=-1}^{y=2} = \frac{4z^2}{4} - \frac{z^2}{4} = \frac{3z^2}{4}.$$

Outermost:

$$\int_0^3 \frac{3z^2}{4}\,dz = \left[\frac{z^3}{4}\right]_0^3 = \frac{27}{4}.$$

So $\displaystyle\iiint_B xyz^2\,dV = \frac{27}{4}$.

*Shortcut worth knowing.* Because the integrand is a product $g(x)h(y)k(z)$ and the region is a box, the integral factors:
$\left(\int_0^1 x\,dx\right)\left(\int_{-1}^2 y\,dy\right)\left(\int_0^3 z^2\,dz\right) = \tfrac12 \cdot \tfrac32 \cdot 9 = \tfrac{27}{4}$. This is the three-variable version of the product rule you saw for double integrals, and it is exactly how independence of random variables makes joint probabilities factor.

## Triple integrals over general regions

For a bounded solid $E$, use the same trick as in Section 15.3 (Definition 15.3.2): enclose $E$ in a box $B$, and let $F$ equal $f$ on $E$ and $0$ on the rest of $B$. Then define

$$\iiint_E f(x, y, z)\,dV = \iiint_B F(x, y, z)\,dV.$$

Here $E$ is the solid, $B$ any box containing it, and $F$ the extension of $f$ by zero. This integral exists when $f$ is continuous and the boundary of $E$ is reasonably smooth, and it has the same algebraic properties as the double integral (linearity, comparison, additivity over pieces: Properties 6–9 of Section 15.3).

The definition is for theory; to *compute*, we restrict to solids that can be described by stacking: between a lower and an upper surface, over a flat "shadow" region.

### Type 1 regions (stacked in $z$)

> **Equation (5) — Type 1 solid.**
> $$E = \{(x, y, z) \mid (x, y) \in D,\; u_1(x, y) \le z \le u_2(x, y)\}$$
> $D$ is the projection (shadow) of $E$ onto the $xy$-plane, $z = u_1(x, y)$ is the bottom surface of the solid and $z = u_2(x, y)$ the top surface, both continuous.

> **Figure 2 — A type 1 solid region.** A solid $E$ whose bottom is the surface $z = u_1(x, y)$ and whose top is the surface $z = u_2(x, y)$, sitting above its projection $D$ in the $xy$-plane.

```plot
{ "type": "3d", "title": "Figure 2 — type 1 solid: u₁(x,y) ≤ z ≤ u₂(x,y) over D", "width": 480, "height": 380,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 3]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "2.6 - 0.5*u*u", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#5b8fd1"},
    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "0.8 + 0.3*u*u", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#8fb3e0"},
    {"x": "cos(v)", "y": "sin(v)", "z": "1.1 + u", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#a9c4e6"},
    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "0", "u": [0, 1], "v": [0, 6.2832], "grid": 10, "color": "#e0b25b"}
  ],
  "points3d": [{"at": [0, 0, 2.6], "label": "z = u₂(x, y)"}, {"at": [0, 0, 0.8], "label": "z = u₁(x, y)"}, {"at": [1, -1, 0], "label": "D"}] }
```

By the same argument that gave Formula 15.3.3, you integrate in $z$ first, then over the shadow:

> **Formula (6) — Integrating over a type 1 region.**
> $$\iiint_E f(x, y, z)\,dV = \iint_D \left[\int_{u_1(x, y)}^{u_2(x, y)} f(x, y, z)\,dz\right] dA$$
> $D$ is the projection of $E$ on the $xy$-plane, $dA$ is the area element of $D$, and $u_1, u_2$ are the bottom and top surfaces.

In the inner integral $x$ and $y$ are held fixed, so $u_1(x,y)$ and $u_2(x,y)$ are just numbers and $f$ is integrated with respect to $z$ alone. Picture a vertical stick at the point $(x, y)$ of $D$, running from the floor $z = u_1$ to the ceiling $z = u_2$; the inner integral adds up $f$ along that stick, and the outer double integral adds up all the sticks.

Now describe $D$ itself as in Section 15.3. If $D$ is a **type I** plane region, $a \le x \le b$, $g_1(x) \le y \le g_2(x)$, then

$$E = \{(x, y, z) \mid a \le x \le b,\; g_1(x) \le y \le g_2(x),\; u_1(x, y) \le z \le u_2(x, y)\}$$

and Formula 6 becomes:

> **Formula (7).**
> $$\iiint_E f(x, y, z)\,dV = \int_a^b \int_{g_1(x)}^{g_2(x)} \int_{u_1(x, y)}^{u_2(x, y)} f(x, y, z)\,dz\,dy\,dx$$
> $a, b$: the constant $x$-bounds of $D$; $g_1(x), g_2(x)$: the lower and upper curves bounding $D$ in the $y$-direction; $u_1, u_2$: the bottom and top surfaces of $E$.

> **Figure 3 — A type 1 solid whose projection is a type I plane region.** The solid lies between $z = u_1(x,y)$ and $z = u_2(x,y)$; its shadow $D$ in the $xy$-plane runs from $x = a$ to $x = b$ and lies between the curves $y = g_1(x)$ and $y = g_2(x)$.

```plot
{ "title": "Figure 3 (projection) — D of type I: a ≤ x ≤ b, g₁(x) ≤ y ≤ g₂(x)", "width": 460, "height": 300,
  "xRange": [0, 4], "yRange": [0, 3.5],
  "curves": [{"fn": "0.5 + 0.15*(x-2)^2", "domain": [1, 3], "label": "y = g₁(x)"}, {"fn": "2.6 - 0.2*(x-2)^2", "domain": [1, 3], "label": "y = g₂(x)"}],
  "fills": [{"fn": "2.6 - 0.2*(x-2)^2", "fn2": "0.5 + 0.15*(x-2)^2", "domain": [1, 3]}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 3, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1.05, "y": 0.2, "text": "a"}, {"x": 3.05, "y": 0.2, "text": "b"}, {"x": 2, "y": 1.5, "text": "D"}] }
```

If instead $D$ is a **type II** plane region, $c \le y \le d$, $h_1(y) \le x \le h_2(y)$, then

$$E = \{(x, y, z) \mid c \le y \le d,\; h_1(y) \le x \le h_2(y),\; u_1(x, y) \le z \le u_2(x, y)\}$$

and Formula 6 becomes:

> **Formula (8).**
> $$\iiint_E f(x, y, z)\,dV = \int_c^d \int_{h_1(y)}^{h_2(y)} \int_{u_1(x, y)}^{u_2(x, y)} f(x, y, z)\,dz\,dx\,dy$$
> $c, d$: the constant $y$-bounds of $D$; $h_1(y), h_2(y)$: the left and right curves bounding $D$ in the $x$-direction; $u_1, u_2$: bottom and top surfaces.

> **Figure 4 — A type 1 solid with a type II projection.** Same picture as Figure 3, but the shadow $D$ is now described by $c \le y \le d$ between the curves $x = h_1(y)$ and $x = h_2(y)$.

```plot
{ "title": "Figure 4 (projection) — D of type II: c ≤ y ≤ d, h₁(y) ≤ x ≤ h₂(y)", "width": 460, "height": 300,
  "xRange": [0, 4], "yRange": [0, 3.5],
  "curves": [{"param": {"x": "0.6 + 0.2*(t-1.75)^2", "y": "t"}, "t": [0.75, 2.75], "label": "x = h₁(y)"},
             {"param": {"x": "3.2 - 0.3*(t-1.75)^2", "y": "t"}, "t": [0.75, 2.75], "label": "x = h₂(y)"}],
  "fills": [{"polygon": [[0.8,0.75],[0.65,1.25],[0.6,1.75],[0.65,2.25],[0.8,2.75],[2.9,2.75],[3.13,2.25],[3.2,1.75],[3.13,1.25],[2.9,0.75]]}],
  "lines": [{"type": "horizontal", "y": 0.75, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": 2.75, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 0.1, "y": 0.85, "text": "c"}, {"x": 0.1, "y": 2.85, "text": "d"}, {"x": 1.9, "y": 1.75, "text": "D"}] }
```

**The bookkeeping rule.** In any correct iterated triple integral: the innermost limits may involve the two outer variables, the middle limits may involve only the outermost variable, and the outermost limits must be constants. If you ever see a variable in a limit that has already been integrated away, the setup is wrong.

### Example 2 — The tetrahedron, $\iiint z\,dV$

Evaluate $\displaystyle\iiint_E z\,dV$, where $E$ is the solid tetrahedron bounded by the four planes $x = 0$, $y = 0$, $z = 0$ and $x + y + z = 1$.

*Solution.* Draw two pictures: the solid (Figure 5) and its shadow on the $xy$-plane (Figure 6). This is good advice for every triple integral.

> **Figure 5 — The tetrahedron $E$.** The solid in the first octant cut off by the plane $z = 1 - x - y$, with vertices $(0,0,0)$, $(1,0,0)$, $(0,1,0)$, $(0,0,1)$. Its floor is $z = 0$ and its roof is the slanted plane.

```plot
{ "type": "3d", "title": "Figure 5 — tetrahedron under z = 1 − x − y", "width": 460, "height": 380,
  "box": {"x": [0, 1.2], "y": [0, 1.2], "z": [0, 1.2]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "u", "y": "v*(1-u)", "z": "(1-u)*(1-v)", "u": [0, 1], "v": [0, 1], "grid": 10, "color": "#5b8fd1"}],
  "points3d": [{"at": [1, 0, 0], "label": "(1, 0, 0)"}, {"at": [0, 1, 0], "label": "(0, 1, 0)"}, {"at": [0, 0, 1], "label": "(0, 0, 1)"}] }
```

The floor is $z = 0$ and the roof is $x + y + z = 1$, i.e. $z = 1 - x - y$; so $u_1(x, y) = 0$ and $u_2(x, y) = 1 - x - y$ in Formula 7. The roof meets the floor where $1 - x - y = 0$, the line $y = 1 - x$ in the $xy$-plane, so the shadow $D$ is the triangle in Figure 6.

> **Figure 6 — The projection $D$.** The triangle in the $xy$-plane with vertices $(0,0)$, $(1,0)$, $(0,1)$, bounded by $y = 0$ and $y = 1 - x$.

```plot
{ "title": "Figure 6 — D: 0 ≤ x ≤ 1, 0 ≤ y ≤ 1 − x", "width": 400, "height": 320, "xRange": [-0.2, 1.3], "yRange": [-0.2, 1.3],
  "curves": [{"fn": "1 - x", "domain": [0, 1], "label": "y = 1 − x"}],
  "fills": [{"fn": "1 - x", "domain": [0, 1]}],
  "annotations": [{"x": 0.3, "y": 0.3, "text": "D"}, {"x": 0.5, "y": -0.1, "text": "y = 0"}] }
```

Hence

> **Equation (9).**
> $$E = \{(x, y, z) \mid 0 \le x \le 1,\; 0 \le y \le 1 - x,\; 0 \le z \le 1 - x - y\}$$

and, working inside out,

$$\iiint_E z\,dV = \int_0^1 \int_0^{1-x} \int_0^{1-x-y} z\,dz\,dy\,dx = \int_0^1 \int_0^{1-x} \left[\frac{z^2}{2}\right]_{z=0}^{z=1-x-y} dy\,dx = \frac12 \int_0^1 \int_0^{1-x} (1 - x - y)^2\,dy\,dx.$$

For the $y$-integral, $x$ is fixed; substitute $w = 1 - x - y$ (so $dy = -dw$) or just antidifferentiate directly:

$$\frac12 \int_0^1 \left[-\frac{(1 - x - y)^3}{3}\right]_{y=0}^{y=1-x} dx = \frac16 \int_0^1 (1 - x)^3\,dx = \frac16\left[-\frac{(1-x)^4}{4}\right]_0^1 = \frac{1}{24}.$$

*Sanity check.* The tetrahedron's volume is $\tfrac16$, and $z$ averages $\tfrac14$ over it (the centroid of a tetrahedron is the average of its vertices), so the integral should be $\tfrac16 \cdot \tfrac14 = \tfrac1{24}$. It is.

### Type 2 and type 3 regions

Nothing forces you to stack in $z$. A solid is of **type 2** if it is stacked in the $x$-direction:

$$E = \{(x, y, z) \mid (y, z) \in D,\; u_1(y, z) \le x \le u_2(y, z)\},$$

where now $D$ is the projection of $E$ onto the $yz$-plane, $x = u_1(y, z)$ is the back surface and $x = u_2(y, z)$ the front surface. Then

> **Formula (10) — Type 2.**
> $$\iiint_E f(x, y, z)\,dV = \iint_D \left[\int_{u_1(y, z)}^{u_2(y, z)} f(x, y, z)\,dx\right] dA$$
> $D$: the shadow of $E$ on the $yz$-plane; $u_1, u_2$: back and front surfaces, functions of $y$ and $z$; $dA$: area element in the $yz$-plane.

> **Figure 7 — A type 2 region.** A solid between a back surface $x = u_1(y, z)$ and a front surface $x = u_2(y, z)$, whose shadow $D$ lies in the $yz$-plane.

```plot
{ "type": "3d", "title": "Figure 7 — type 2: u₁(y,z) ≤ x ≤ u₂(y,z) over D in the yz-plane", "width": 480, "height": 380,
  "box": {"x": [0, 3], "y": [-1.5, 1.5], "z": [-1.5, 1.5]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "0.8 + 0.3*u*u", "y": "u*cos(v)", "z": "u*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 16, "color": "#8fb3e0"},
    {"x": "2.6 - 0.4*u*u", "y": "u*cos(v)", "z": "u*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 16, "color": "#5b8fd1"},
    {"x": "0", "y": "u*cos(v)", "z": "u*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 10, "color": "#e0b25b"}
  ],
  "points3d": [{"at": [2.6, 0, 0], "label": "x = u₂(y, z)"}, {"at": [0.8, 0, 0], "label": "x = u₁(y, z)"}, {"at": [0, 1, 1], "label": "D"}] }
```

A solid is of **type 3** if it is stacked in the $y$-direction:

$$E = \{(x, y, z) \mid (x, z) \in D,\; u_1(x, z) \le y \le u_2(x, z)\},$$

where $D$ is the projection onto the $xz$-plane, $y = u_1(x, z)$ is the left surface and $y = u_2(x, z)$ the right surface. Then

> **Formula (11) — Type 3.**
> $$\iiint_E f(x, y, z)\,dV = \iint_D \left[\int_{u_1(x, z)}^{u_2(x, z)} f(x, y, z)\,dy\right] dA$$
> $D$: the shadow on the $xz$-plane; $u_1, u_2$: left and right surfaces, functions of $x$ and $z$; $dA$: area element in the $xz$-plane.

> **Figure 8 — A type 3 region.** A solid between a left surface $y = u_1(x, z)$ and a right surface $y = u_2(x, z)$, whose shadow $D$ lies in the $xz$-plane.

```plot
{ "type": "3d", "title": "Figure 8 — type 3: u₁(x,z) ≤ y ≤ u₂(x,z) over D in the xz-plane", "width": 480, "height": 380,
  "box": {"x": [-1.5, 1.5], "y": [0, 3], "z": [-1.5, 1.5]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u*cos(v)", "y": "0.8 + 0.3*u*u", "z": "u*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 16, "color": "#8fb3e0"},
    {"x": "u*cos(v)", "y": "2.6 - 0.4*u*u", "z": "u*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 16, "color": "#5b8fd1"},
    {"x": "u*cos(v)", "y": "0", "z": "u*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 10, "color": "#e0b25b"}
  ],
  "points3d": [{"at": [0, 0.8, 0], "label": "y = u₁(x, z)"}, {"at": [0, 2.6, 0], "label": "y = u₂(x, z)"}, {"at": [1, 0, 1], "label": "D"}] }
```

In Formulas 10 and 11 the remaining double integral over $D$ can itself be written in two ways, depending on whether $D$ is a type I or type II plane region (the analogues of Formulas 7 and 8). Altogether that is why there are six possible orders.

**Choosing a type.** The same solid is usually of more than one type. Pick the stacking direction that makes (a) the inner limits simple and (b) the remaining double integral pleasant, possibly in polar coordinates. Example 3 is the classic illustration: one choice is hopeless, another is easy.

### Example 3 — A paraboloid opening along the $y$-axis

Evaluate $\displaystyle\iiint_E \sqrt{x^2 + z^2}\,dV$, where $E$ is the region bounded by the paraboloid $y = x^2 + z^2$ and the plane $y = 4$.

*Solution.* The solid (Figure 9) is a bowl lying on its side, its axis along the positive $y$-axis, capped by the plane $y = 4$.

> **Figure 9 — Region of integration.** The paraboloid $y = x^2 + z^2$ opening in the positive $y$-direction, cut off by the plane $y = 4$; the solid $E$ is the inside of the bowl between the vertex at the origin and $y = 4$.

```plot
{ "type": "3d", "title": "Figure 9 — E: x² + z² ≤ y ≤ 4", "width": 480, "height": 380,
  "box": {"x": [-2.2, 2.2], "y": [0, 4.5], "z": [-2.2, 2.2]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u*cos(v)", "y": "u*u", "z": "u*sin(v)", "u": [0, 2], "v": [0, 6.2832], "grid": 20, "color": "#5b8fd1"},
    {"x": "u*cos(v)", "y": "4", "z": "u*sin(v)", "u": [0, 2], "v": [0, 6.2832], "grid": 12, "color": "#a9c4e6"}
  ],
  "points3d": [{"at": [0, 4, 0], "label": "y = 4"}] }
```

*Attempt 1: treat $E$ as type 1.* Its shadow $D_1$ on the $xy$-plane is the parabolic region between $y = x^2$ (the trace of the paraboloid in $z = 0$) and $y = 4$ (Figure 10).

> **Figure 10 — Projection on the $xy$-plane.** The region $D_1$ between the parabola $y = x^2$ and the line $y = 4$, for $-2 \le x \le 2$.

```plot
{ "title": "Figure 10 — D₁: x² ≤ y ≤ 4", "width": 420, "height": 320, "xRange": [-3, 3], "yRange": [-0.5, 5],
  "curves": [{"fn": "x*x", "domain": [-2.3, 2.3], "label": "y = x²"}, {"fn": "4", "domain": [-2.5, 2.5], "label": "y = 4"}],
  "fills": [{"fn": "4", "fn2": "x*x", "domain": [-2, 2]}],
  "annotations": [{"x": 0, "y": 2.5, "text": "D₁"}] }
```

Solving $y = x^2 + z^2$ for $z$ gives $z = \pm\sqrt{y - x^2}$, so the bottom and top surfaces are $z = -\sqrt{y - x^2}$ and $z = \sqrt{y - x^2}$, and

$$E = \{(x, y, z) \mid -2 \le x \le 2,\; x^2 \le y \le 4,\; -\sqrt{y - x^2} \le z \le \sqrt{y - x^2}\},$$

$$\iiint_E \sqrt{x^2 + z^2}\,dV = \int_{-2}^{2} \int_{x^2}^{4} \int_{-\sqrt{y-x^2}}^{\sqrt{y-x^2}} \sqrt{x^2 + z^2}\,dz\,dy\,dx.$$

Correct, but the inner integral $\int \sqrt{x^2 + z^2}\,dz$ already needs a trig substitution and produces logarithms, and it only gets worse. Abandon this.

*Attempt 2: treat $E$ as type 3.* Look along the $y$-axis. The shadow $D_3$ on the $xz$-plane is the disk $x^2 + z^2 \le 4$ (where the bowl meets the cap).

> **Figure 11 — Projection on the $xz$-plane.** The disk $D_3$: $x^2 + z^2 \le 4$, a circle of radius 2 centred at the origin of the $xz$-plane.

```plot
{ "title": "Figure 11 — D₃: x² + z² ≤ 4", "width": 360, "height": 340, "xRange": [-3, 3], "yRange": [-3, 3], "xLabel": "x", "yLabel": "z",
  "curves": [{"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 6.2832], "label": "x² + z² = 4"}],
  "fills": [{"fn": "sqrt(4 - x*x)", "fn2": "-sqrt(4 - x*x)", "domain": [-2, 2]}],
  "annotations": [{"x": 0.3, "y": 0.4, "text": "D₃"}] }
```

Left surface $y = x^2 + z^2$, right surface $y = 4$; so with $u_1(x, z) = x^2 + z^2$ and $u_2(x, z) = 4$ in Formula 11,

$$\iiint_E \sqrt{x^2 + z^2}\,dV = \iint_{D_3} \left[\int_{x^2+z^2}^{4} \sqrt{x^2 + z^2}\,dy\right] dA = \iint_{D_3} (4 - x^2 - z^2)\sqrt{x^2 + z^2}\,dA.$$

The inner integral was trivial: the integrand does not involve $y$, so integrating it in $y$ just multiplies it by the length of the stick, $4 - (x^2 + z^2)$.

You *could* now write $\displaystyle\int_{-2}^{2} \int_{-\sqrt{4-x^2}}^{\sqrt{4-x^2}} (4 - x^2 - z^2)\sqrt{x^2 + z^2}\,dz\,dx$, but a disk and the combination $x^2 + z^2$ are begging for polar coordinates in the $xz$-plane: $x = r\cos\theta$, $z = r\sin\theta$, $dA = r\,dr\,d\theta$, with $0 \le r \le 2$, $0 \le \theta \le 2\pi$. Then $\sqrt{x^2 + z^2} = r$ and

$$\iint_{D_3} (4 - x^2 - z^2)\sqrt{x^2+z^2}\,dA = \int_0^{2\pi}\int_0^2 (4 - r^2)\,r\,r\,dr\,d\theta = \int_0^{2\pi} d\theta \int_0^2 (4r^2 - r^4)\,dr$$
$$= 2\pi\left[\frac{4r^3}{3} - \frac{r^5}{5}\right]_0^2 = 2\pi\left(\frac{32}{3} - \frac{32}{5}\right) = 2\pi \cdot \frac{64}{15} = \frac{128\pi}{15}.$$

> **Note — The hard part is the region.** Setting up the description of $E$ (as in Equation 9) is almost always the hardest step of a triple integral. Check every setup against the bookkeeping rule: inner limits use at most two variables, middle limits at most one, outer limits none.

**Why this matters later.** Example 3 is really a preview of Section 15.7: "polar coordinates in a plane, plus a straight third coordinate" is exactly what cylindrical coordinates are. The lesson to carry forward is to choose the axis of symmetry of the solid as your stacking direction.

---

*End of Unit 1 of Section 15.6. Unit 2 covers applications: volume as a triple integral, mass, moments, centres of mass, moments of inertia, charge and joint densities of three random variables (Examples 4–5).*
