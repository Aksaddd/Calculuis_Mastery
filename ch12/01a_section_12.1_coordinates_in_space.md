# Section 12.1 — Three-Dimensional Coordinate Systems

*Covers pp. 764–768 of the book (PDF pp. 792–796): the Chapter 12 opener and the whole exposition of Section 12.1. This unit builds the coordinate system for space and its basic tools: the coordinate axes and planes, octants, projections, the planes $x = k$, $y = k$, $z = k$, the distance formula, and the equation of a sphere. Examples 1–6. Stewart's examples are kept with full solutions. The explanations and commentary are my own.*

---

## Chapter 12 opener — Vectors and the Geometry of Space

The chapter opens with a weather map of the North Atlantic and Western Europe on February 28, 2007. Wind velocity is drawn as arrows: each arrow points the way the wind blows, and longer arrows mean stronger wind. That is the idea of a **vector**, a quantity with both a size and a direction, and it is the main object of Chapter 12.

> **Opener figure — Wind velocity vectors over the North Atlantic and Western Europe.** A map with the cities Oslo, Berlin, London, Paris, Rome, Madrid and Lisbon marked. A field of arrows shows the wind on February 28, 2007; arrow length grows with wind speed.

```plot
{ "title": "Opener — a wind field drawn as arrows (schematic)", "width": 460, "height": 300,
  "xRange": [-4, 4], "yRange": [-3, 3], "xLabel": "west → east", "yLabel": "south → north",
  "field": {"dx": "1.2 + 0.4*y", "dy": "0.6*sin(x)", "grid": [13, 9], "mode": "vector", "color": "#1f6fb2"} }
```

The plot above is only a schematic wind field, not the real map. It shows the same idea: every point gets an arrow, and the arrows together show the flow.

What the chapter is for:

- **Chapter 14 needs it.** The graph of a function of two variables, $z = f(x, y)$, is a *surface* in space. You cannot study it until you can describe points, distances and shapes in three dimensions.
- **Lines and planes become simple.** With vectors, a line in space is "a point plus multiples of a direction", and a plane is "everything perpendicular to a normal vector". Sections 12.2–12.5 build up to exactly that.
- **Applications.** Forces and work in physics, velocity and acceleration in Chapter 13, and, in quantitative work, a portfolio of $n$ assets is a vector in $\mathbb{R}^n$. Its "length" and "angle" with another portfolio (Section 12.3) are volatility- and correlation-type quantities.

---

## 12.1 Three-dimensional coordinate systems

In the plane, a point is fixed by two numbers $(a, b)$: that is why the plane is *two-dimensional*. In space you need a third number, so a point is an **ordered triple** $(a, b, c)$.

To set this up, pick a point $O$, the **origin**, and three mutually perpendicular directed lines through it: the **coordinate axes**, called the $x$-, $y$- and $z$-axes. The usual picture has the $x$- and $y$-axes horizontal and the $z$-axis pointing up, with the $x$-axis coming out of the page toward you at the lower left. That is Figure 1.

> **Figure 1 — Coordinate axes.** Three perpendicular axes through the origin $O$: the $x$-axis comes toward the viewer at the lower left, the $y$-axis runs to the right, the $z$-axis points up.

```plot
{ "type": "3d", "title": "Figure 1 — Coordinate axes", "width": 420, "height": 340,
  "box": {"x": [-3, 3], "y": [-3, 3], "z": [-3, 3]},
  "points3d": [{"at": [0, 0, 0], "label": "O"}] }
```

### The right-hand rule

Which way does the $z$-axis point? The convention is the **right-hand rule**. Curl the fingers of your right hand around the $z$-axis in the direction that turns the positive $x$-axis $90^\circ$ counterclockwise onto the positive $y$-axis. Your thumb then points along the positive $z$-axis.

> **Figure 2 — Right-hand rule.** A drawing of a right hand gripping the $z$-axis. The fingers curl from the positive $x$-axis toward the positive $y$-axis, and the thumb points up the $z$-axis.

This is not just a matter of taste. Swap any two axes and you get a *left-handed* system, and the cross product of Section 12.4 changes sign. Every formula in this chapter, in physics (torque, magnetic force) and in computer graphics assumes a right-handed system. If you sketch your own axes, check the right-hand rule before you trust a cross product.

### Coordinate planes and octants

Each pair of axes spans a **coordinate plane**:

- the **$xy$-plane** contains the $x$- and $y$-axes;
- the **$yz$-plane** contains the $y$- and $z$-axes;
- the **$xz$-plane** contains the $x$- and $z$-axes.

Together the three planes cut space into eight pieces called **octants**. The **first octant**, nearest the viewer in the usual picture, is the one bounded by the positive axes.

> **Figure 3(a) — Coordinate planes.** The first-octant parts of the three coordinate planes: the $xy$-plane lies flat as the floor, the $yz$-plane stands at the back, and the $xz$-plane stands on the left. They meet at $O$.

```plot
{ "type": "3d", "title": "Figure 3(a) — The three coordinate planes", "width": 440, "height": 360,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]},
  "surfaces": [{"fn": "0", "x": [0, 3], "y": [0, 3], "grid": 6, "color": "#c9a46b", "opacity": 0.5}],
  "paramSurfaces": [
    {"x": "0", "y": "u", "z": "v", "u": [0, 3], "v": [0, 3], "grid": 6, "color": "#e0b07a", "opacity": 0.55},
    {"x": "u", "y": "0", "z": "v", "u": [0, 3], "v": [0, 3], "grid": 6, "color": "#d8955a", "opacity": 0.55}],
  "points3d": [{"at": [0, 0, 0], "label": "O"}, {"at": [2.6, 1.6, 0], "label": "xy-plane", "r": 0.1},
    {"at": [0, 1.6, 2.4], "label": "yz-plane", "r": 0.1}, {"at": [2.2, 0, 2.4], "label": "xz-plane", "r": 0.1}] }
```

If you find 3D pictures hard to read, use the room you are sitting in. Stand facing a bottom corner of the room and call that corner $O$.

> **Figure 3(b) — A room as a coordinate system.** A corner of a room: the left wall is the $xz$-plane, the right wall is the $yz$-plane, the floor is the $xy$-plane. The $x$-axis is the edge where the floor meets the left wall, the $y$-axis is the edge where the floor meets the right wall, and the $z$-axis is the vertical edge where the two walls meet.

You are standing in the first octant. Seven other "rooms" share the corner $O$: three more on your floor and four on the floor below.

### Coordinates of a point

For any point $P$ in space:

- $a$ is the *directed* distance from the $yz$-plane to $P$;
- $b$ is the directed distance from the $xz$-plane to $P$;
- $c$ is the directed distance from the $xy$-plane to $P$.

Then $P$ is written $P(a, b, c)$, and $a$, $b$, $c$ are its **coordinates**: the $x$-, $y$- and $z$-coordinate. "Directed" means a sign is attached. For example, $c < 0$ means $P$ is *below* the $xy$-plane.

To reach $(a, b, c)$, start at $O$, go $a$ units along the $x$-axis, then $b$ units parallel to the $y$-axis, then $c$ units parallel to the $z$-axis.

> **Figure 4 — Locating $P(a, b, c)$.** A path from $O$: $a$ units along the $x$-axis, then $b$ units parallel to the $y$-axis, then $c$ units straight up, ending at $P(a, b, c)$. Drawn here with $a = 2$, $b = 3$, $c = 2.5$.

```plot
{ "type": "3d", "title": "Figure 4 — From O to P(a, b, c)", "width": 440, "height": 360,
  "box": {"x": [0, 3], "y": [0, 4], "z": [0, 3]},
  "curves3d": [
    {"x": "2*t", "y": "0", "z": "0", "t": [0, 1], "color": "#24603a", "arrow": true},
    {"x": "2", "y": "3*t", "z": "0", "t": [0, 1], "color": "#24603a", "arrow": true},
    {"x": "2", "y": "3", "z": "2.5*t", "t": [0, 1], "color": "#24603a", "arrow": true}],
  "points3d": [{"at": [0, 0, 0], "label": "O"}, {"at": [1, 0, 0], "label": "a", "r": 0.1},
    {"at": [2, 1.5, 0], "label": "b", "r": 0.1}, {"at": [2, 3, 1.25], "label": "c", "r": 0.1},
    {"at": [2, 3, 2.5], "label": "P(a, b, c)"}] }
```

### Projections

$P(a, b, c)$ is a corner of a rectangular box whose opposite corner is $O$ and whose faces are parallel to the coordinate planes (Figure 5). Dropping a perpendicular from $P$ to each coordinate plane gives the **projections** of $P$:

- on the $xy$-plane: $Q(a, b, 0)$;
- on the $yz$-plane: $R(0, b, c)$;
- on the $xz$-plane: $S(a, 0, c)$.

The rule is simple: to project onto a coordinate plane, set the coordinate that plane is missing equal to $0$.

> **Figure 5 — The box determined by $P(a, b, c)$.** A rectangular box with corners $O$, $(a, 0, 0)$, $(0, b, 0)$, $(0, 0, c)$, $Q(a, b, 0)$, $R(0, b, c)$, $S(a, 0, c)$ and $P(a, b, c)$. Drawn with $a = 2$, $b = 3$, $c = 2$.

```plot
{ "type": "3d", "title": "Figure 5 — Box with opposite corners O and P(a, b, c)", "width": 460, "height": 380,
  "box": {"x": [0, 2.6], "y": [0, 3.6], "z": [0, 2.6]},
  "curves3d": [
    {"x": "2*t", "y": "3", "z": "0", "t": [0, 1], "color": "#7a8597", "width": 1.3, "dash": "4 3"},
    {"x": "2", "y": "3*t", "z": "0", "t": [0, 1], "color": "#7a8597", "width": 1.3, "dash": "4 3"},
    {"x": "2*t", "y": "0", "z": "2", "t": [0, 1], "color": "#7a8597", "width": 1.3, "dash": "4 3"},
    {"x": "0", "y": "3*t", "z": "2", "t": [0, 1], "color": "#7a8597", "width": 1.3, "dash": "4 3"},
    {"x": "2", "y": "0", "z": "2*t", "t": [0, 1], "color": "#7a8597", "width": 1.3, "dash": "4 3"},
    {"x": "0", "y": "3", "z": "2*t", "t": [0, 1], "color": "#7a8597", "width": 1.3, "dash": "4 3"},
    {"x": "2*t", "y": "3", "z": "2", "t": [0, 1], "color": "#24603a", "width": 1.6},
    {"x": "2", "y": "3*t", "z": "2", "t": [0, 1], "color": "#24603a", "width": 1.6},
    {"x": "2", "y": "3", "z": "2*t", "t": [0, 1], "color": "#24603a", "width": 1.6}],
  "points3d": [{"at": [0, 0, 0], "label": "0"}, {"at": [2, 0, 0], "label": "(a, 0, 0)"}, {"at": [0, 3, 0], "label": "(0, b, 0)"},
    {"at": [0, 0, 2], "label": "(0, 0, c)"}, {"at": [2, 3, 0], "label": "Q(a, b, 0)"}, {"at": [0, 3, 2], "label": "R(0, b, c)"},
    {"at": [2, 0, 2], "label": "S(a, 0, c)"}, {"at": [2, 3, 2], "label": "P(a, b, c)", "color": "#24603a"}] }
```

Projections come back often. The shadow of a space curve on the $xy$-plane (Chapter 13), the region $D$ under a surface in a double integral (Chapter 15), and the vector projections of Section 12.3 are all versions of "drop a perpendicular".

Figure 6 plots two points with negative coordinates, $(-4, 3, -5)$ and $(3, -2, -6)$. For each, the dashed path goes along the $x$-direction, then the $y$-direction, then *down*, because the $z$-coordinate is negative.

> **Figure 6 — Plotting $(-4, 3, -5)$ and $(3, -2, -6)$.** For each point, a dashed path from the origin runs parallel to the axes to the point. Both points lie below the $xy$-plane: $(-4, 3, -5)$ is behind the $yz$-plane and to the right; $(3, -2, -6)$ is in front and to the left.

```plot
{ "type": "3d", "title": "Figure 6 — The points (−4, 3, −5) and (3, −2, −6)", "width": 460, "height": 380,
  "box": {"x": [-5, 4], "y": [-3, 4], "z": [-7, 3]},
  "curves3d": [
    {"x": "-4*t", "y": "0", "z": "0", "t": [0, 1], "color": "#1f6fb2", "width": 1.3, "dash": "4 3"},
    {"x": "-4", "y": "3*t", "z": "0", "t": [0, 1], "color": "#1f6fb2", "width": 1.3, "dash": "4 3"},
    {"x": "-4", "y": "3", "z": "-5*t", "t": [0, 1], "color": "#1f6fb2", "width": 1.3, "dash": "4 3"},
    {"x": "3*t", "y": "0", "z": "0", "t": [0, 1], "color": "#24603a", "width": 1.3, "dash": "4 3"},
    {"x": "3", "y": "-2*t", "z": "0", "t": [0, 1], "color": "#24603a", "width": 1.3, "dash": "4 3"},
    {"x": "3", "y": "-2", "z": "-6*t", "t": [0, 1], "color": "#24603a", "width": 1.3, "dash": "4 3"}],
  "points3d": [{"at": [-4, 3, -5], "label": "(−4, 3, −5)", "color": "#1f6fb2"}, {"at": [3, -2, -6], "label": "(3, −2, −6)", "color": "#24603a"}] }
```

### $\mathbb{R}^3$ and the rectangular coordinate system

The Cartesian product

$$\mathbb{R} \times \mathbb{R} \times \mathbb{R} = \{(x, y, z) \mid x, y, z \in \mathbb{R}\}$$

is the set of all ordered triples of real numbers, written $\mathbb{R}^3$. Here $\mathbb{R}$ is the set of real numbers and $x$, $y$, $z$ are the three entries of a triple. The construction above pairs every point $P$ of space with exactly one triple $(a, b, c)$ in $\mathbb{R}^3$, and every triple with exactly one point. That one-to-one correspondence is a **three-dimensional rectangular coordinate system**.

In this language, the first octant is the set of points whose three coordinates are all positive.

The big shift from the plane: in 2D analytic geometry an equation in $x$ and $y$ has a **curve** as its graph in $\mathbb{R}^2$. In 3D analytic geometry an equation in $x$, $y$, $z$ has a **surface** as its graph in $\mathbb{R}^3$. One equation removes one degree of freedom: three free coordinates minus one constraint leaves a two-dimensional object. Two equations together usually give a curve (one degree of freedom left), and you will see this in Exercise 6(b).

### Example 1 — Planes parallel to the coordinate planes

Which surfaces in $\mathbb{R}^3$ do these equations describe? (a) $z = 3$ (b) $y = 5$

*Solution.*

(a) The equation $z = 3$ is the set $\{(x, y, z) \mid z = 3\}$: all points whose $z$-coordinate is $3$, with $x$ and $y$ completely free. That is the horizontal plane parallel to the $xy$-plane and three units above it (Figure 7(a)).

(b) The equation $y = 5$ is the set of all points whose $y$-coordinate is $5$, with $x$ and $z$ free. That is the vertical plane parallel to the $xz$-plane and five units to its right (Figure 7(b)).

> **Figure 7(a) — $z = 3$, a plane in $\mathbb{R}^3$.** A horizontal plane cutting the $z$-axis at $3$, parallel to the $xy$-plane.

```plot
{ "type": "3d", "title": "Figure 7(a) — z = 3, a plane in R³", "width": 420, "height": 340,
  "box": {"x": [0, 4], "y": [0, 4], "z": [0, 4]},
  "surfaces": [{"fn": "3", "x": [0, 4], "y": [0, 4], "grid": 6, "color": "#5b8fd1", "opacity": 0.6}],
  "points3d": [{"at": [0, 0, 3], "label": "3"}, {"at": [0, 0, 0], "label": "0"}] }
```

> **Figure 7(b) — $y = 5$, a plane in $\mathbb{R}^3$.** A vertical plane cutting the $y$-axis at $5$, parallel to the $xz$-plane.

```plot
{ "type": "3d", "title": "Figure 7(b) — y = 5, a plane in R³", "width": 420, "height": 340,
  "box": {"x": [0, 4], "y": [0, 6], "z": [0, 4]},
  "paramSurfaces": [{"x": "u", "y": "5", "z": "v", "u": [0, 4], "v": [0, 4], "grid": 6, "color": "#5b8fd1", "opacity": 0.6}],
  "points3d": [{"at": [0, 5, 0], "label": "5"}, {"at": [0, 0, 0], "label": "0"}] }
```

> **Figure 7(c) — $y = 5$, a line in $\mathbb{R}^2$.** In the $xy$-plane the same equation is the horizontal line five units above the $x$-axis.

```plot
{ "title": "Figure 7(c) — y = 5, a line in R²", "width": 420, "height": 280, "xRange": [-1, 6], "yRange": [-1, 7],
  "xLabel": "x", "yLabel": "y", "curves": [{"fn": "5", "color": "#1f6fb2", "label": "y = 5"}],
  "points": [{"x": 0, "y": 5, "label": "5"}] }
```

> **Note.** An equation alone does not tell you its dimension. You need the context. $y = 5$ is a *plane* in $\mathbb{R}^3$ but a *line* in $\mathbb{R}^2$ (Figure 7(b) and (c)).

This is a very common trap on exams. When a problem says "in $\mathbb{R}^3$", a missing variable is *free*, not zero. So $y = 5$ in space means "any $x$, any $z$, and $y = 5$".

The general pattern, for a constant $k$:

| Equation | Surface in $\mathbb{R}^3$ |
|---|---|
| $x = k$ | plane parallel to the $yz$-plane |
| $y = k$ | plane parallel to the $xz$-plane |
| $z = k$ | plane parallel to the $xy$-plane |

The six faces of the box in Figure 5 are planes of this kind: the coordinate planes $x = 0$ (the $yz$-plane), $y = 0$ (the $xz$-plane) and $z = 0$ (the $xy$-plane), and the planes $x = a$, $y = b$ and $z = c$.

### Example 2 — The plane $y = x$

Describe and sketch the surface in $\mathbb{R}^3$ given by $y = x$.

*Solution.* The equation asks only that the $x$- and $y$-coordinates be equal. The $z$-coordinate is free. So the surface is

$$\{(x, x, z) \mid x \in \mathbb{R},\ z \in \mathbb{R}\}.$$

For each point $(x, x, 0)$ on the line $y = x$ in the $xy$-plane, the whole vertical line above and below it is included. So the surface is a **vertical plane** that meets the $xy$-plane in the line $y = x$, $z = 0$. Figure 8 shows the part of it in the first octant.

> **Figure 8 — The plane $y = x$.** The first-octant part of a vertical plane. It rises straight up from the diagonal line $y = x$ in the $xy$-plane, halfway between the $xz$- and $yz$-planes.

```plot
{ "type": "3d", "title": "Figure 8 — The plane y = x (first octant)", "width": 420, "height": 340,
  "box": {"x": [0, 4], "y": [0, 4], "z": [0, 4]},
  "paramSurfaces": [{"x": "u", "y": "u", "z": "v", "u": [0, 4], "v": [0, 4], "grid": 8, "color": "#5b8fd1", "opacity": 0.6}],
  "curves3d": [{"x": "t", "y": "t", "z": "0", "t": [0, 4], "color": "#24603a"}] }
```

The method generalizes. Any equation in only $x$ and $y$ (for example $x + y = 2$ in Exercise 5, or $x^2 + y^2 = 1$ in Section 12.6) gives a vertical surface: take the curve in the $xy$-plane and move it up and down along the $z$-axis. Section 12.6 calls these *cylinders*.

### The distance formula in three dimensions

The distance formula in the plane extends directly to space.

> **Distance Formula in Three Dimensions.** The distance $|P_1P_2|$ between the points $P_1(x_1, y_1, z_1)$ and $P_2(x_2, y_2, z_2)$ is
> $$|P_1P_2| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$$
> Here $x_1, y_1, z_1$ are the coordinates of $P_1$ and $x_2, y_2, z_2$ are the coordinates of $P_2$. Each difference is how far apart the points are in one coordinate direction.

**Why it is true.** Build a rectangular box with $P_1$ and $P_2$ as opposite corners and faces parallel to the coordinate planes (Figure 9). Let $A(x_2, y_1, z_1)$ and $B(x_2, y_2, z_1)$ be the corners shown: from $P_1$ to $A$ only $x$ changes, and from $A$ to $B$ only $y$ changes. Then

$$|P_1A| = |x_2 - x_1|, \qquad |AB| = |y_2 - y_1|, \qquad |BP_2| = |z_2 - z_1|.$$

Triangle $P_1AB$ has a right angle at $A$, and triangle $P_1BP_2$ has a right angle at $B$, because $BP_2$ is vertical and $P_1B$ lies in a horizontal plane. Use the Pythagorean Theorem twice:

$$|P_1P_2|^2 = |P_1B|^2 + |BP_2|^2 \qquad\text{and}\qquad |P_1B|^2 = |P_1A|^2 + |AB|^2.$$

Substitute the second equation into the first:

$$|P_1P_2|^2 = |P_1A|^2 + |AB|^2 + |BP_2|^2 = |x_2 - x_1|^2 + |y_2 - y_1|^2 + |z_2 - z_1|^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2.$$

Take square roots to get the formula.

> **Figure 9 — Proving the distance formula.** A box with opposite corners $P_1(x_1, y_1, z_1)$ (top, front) and $P_2(x_2, y_2, z_2)$. The corners $A(x_2, y_1, z_1)$ and $B(x_2, y_2, z_1)$ lie in the horizontal plane through $P_1$. The path $P_1 \to A \to B \to P_2$ changes one coordinate at a time. The diagonal $P_1B$ and the space diagonal $P_1P_2$ are drawn. Drawn with $P_1(1, 1, 3)$ and $P_2(3, 4, 1)$.

```plot
{ "type": "3d", "title": "Figure 9 — P₁ → A → B → P₂, one coordinate at a time", "width": 460, "height": 380,
  "box": {"x": [0, 4], "y": [0, 5], "z": [0, 4]},
  "curves3d": [
    {"x": "1 + 2*t", "y": "1", "z": "3", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "3", "y": "1 + 3*t", "z": "3", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "3", "y": "4", "z": "3 - 2*t", "t": [0, 1], "color": "#1f6fb2"},
    {"x": "1 + 2*t", "y": "1 + 3*t", "z": "3", "t": [0, 1], "color": "#7a8597", "dash": "4 3", "width": 1.4},
    {"x": "1 + 2*t", "y": "1 + 3*t", "z": "3 - 2*t", "t": [0, 1], "color": "#24603a", "width": 2.2}],
  "points3d": [{"at": [1, 1, 3], "label": "P₁(x₁, y₁, z₁)"}, {"at": [3, 4, 1], "label": "P₂(x₂, y₂, z₂)"},
    {"at": [3, 1, 3], "label": "A(x₂, y₁, z₁)"}, {"at": [3, 4, 3], "label": "B(x₂, y₂, z₁)"}] }
```

The pattern continues past three dimensions. In $\mathbb{R}^n$ the distance is the square root of the sum of the squared coordinate differences. In statistics and finance this is the Euclidean distance between data vectors, and it is the reason the standard deviation is a square root of a sum of squares.

### Example 3 — A distance

The distance from $P(2, -1, 7)$ to $Q(1, -3, 5)$ is

$$|PQ| = \sqrt{(1 - 2)^2 + (-3 + 1)^2 + (5 - 7)^2} = \sqrt{1 + 4 + 4} = 3.$$

Watch the signs: $y_2 - y_1 = -3 - (-1) = -2$. Squaring hides a sign error in the final answer but not in the intermediate work, so write each difference out.

### Example 4 — The equation of a sphere

Find an equation of the sphere with radius $r$ and center $C(h, k, l)$.

*Solution.* A sphere is the set of all points $P(x, y, z)$ whose distance from $C$ is $r$ (Figure 10). So $P$ is on the sphere exactly when $|PC| = r$. Both sides are nonnegative, so squaring loses nothing: $|PC|^2 = r^2$. By the distance formula,

$$(x - h)^2 + (y - k)^2 + (z - l)^2 = r^2.$$

> **Figure 10 — A sphere with center $C(h, k, l)$ and radius $r$.** A sphere, its center $C$, a point $P(x, y, z)$ on the surface, and the radius segment $CP$ of length $r$. Drawn with $C(2, 2, 2)$ and $r = 1.5$.

```plot
{ "type": "3d", "title": "Figure 10 — |PC| = r", "width": 420, "height": 360, "aspect": "equal",
  "box": {"x": [0, 4], "y": [0, 4], "z": [0, 4]},
  "paramSurfaces": [{"x": "2 + 1.5*cos(u)*sin(v)", "y": "2 + 1.5*sin(u)*sin(v)", "z": "2 + 1.5*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 22, "color": "#5b8fd1", "opacity": 0.35}],
  "curves3d": [{"x": "2 + 1.5*t*0.6", "y": "2 + 1.5*t*0.48", "z": "2 + 1.5*t*0.64", "t": [0, 1], "color": "#24603a"}],
  "points3d": [{"at": [2, 2, 2], "label": "C(h, k, l)"}, {"at": [2.9, 2.72, 2.96], "label": "P(x, y, z)"}, {"at": [2.45, 2.36, 2.48], "label": "r", "r": 0.1}] }
```

This result is worth memorizing:

> **Equation of a Sphere.** An equation of the sphere with center $C(h, k, l)$ and radius $r$ is
> $$(x - h)^2 + (y - k)^2 + (z - l)^2 = r^2$$
> Here $(x, y, z)$ is a variable point on the sphere, $h$, $k$, $l$ are the coordinates of the center, and $r > 0$ is the radius. In particular, the sphere with center the origin $O$ has equation
> $$x^2 + y^2 + z^2 = r^2$$

It is the circle equation $(x - h)^2 + (y - k)^2 = r^2$ with one more squared term. Read it as a statement about distance: "the distance from $(x, y, z)$ to $(h, k, l)$ is $r$". With $<$ instead of $=$ you get the inside of the ball; with $>$ you get the outside.

### Example 5 — Completing the square to find a sphere

Show that $x^2 + y^2 + z^2 + 4x - 6y + 2z + 6 = 0$ is the equation of a sphere, and find its center and radius.

*Solution.* Complete the square in each variable separately. Half the coefficient of $x$ is $2$, so add $2^2 = 4$; half the coefficient of $y$ is $-3$, so add $9$; half the coefficient of $z$ is $1$, so add $1$. Move the constant $6$ to the right and add the same three numbers there:

$$(x^2 + 4x + 4) + (y^2 - 6y + 9) + (z^2 + 2z + 1) = -6 + 4 + 9 + 1$$

$$(x + 2)^2 + (y - 3)^2 + (z + 1)^2 = 8.$$

This is the standard form with $h = -2$, $k = 3$, $l = -1$ and $r^2 = 8$. So the equation describes a sphere with center $(-2, 3, -1)$ and radius $\sqrt{8} = 2\sqrt{2}$.

Two traps:

- **Signs of the center.** $(x + 2)^2$ is $(x - (-2))^2$, so $h = -2$, not $+2$.
- **The right-hand side must be positive.** If completing the square had given $= 0$, the "sphere" would be the single point $(-2, 3, -1)$. If it had given a negative number, there would be no points at all. Always check before saying "sphere". Exercises 15–18 practise this, and Exercises 17–18 also start with a coefficient other than $1$ in front of the squares, so divide by it first.

### Example 6 — A region described by inequalities

Which region in $\mathbb{R}^3$ is given by

$$1 \le x^2 + y^2 + z^2 \le 4, \qquad z \le 0\ ?$$

*Solution.* All three parts of $1 \le x^2 + y^2 + z^2 \le 4$ are nonnegative, so taking square roots keeps the inequalities:

$$1 \le \sqrt{x^2 + y^2 + z^2} \le 2.$$

The middle term is the distance from $(x, y, z)$ to the origin. So these are the points at distance at least $1$ and at most $2$ from $O$: the region between the sphere $x^2 + y^2 + z^2 = 1$ and the sphere $x^2 + y^2 + z^2 = 4$, including both spheres. The condition $z \le 0$ keeps only the points on or below the $xy$-plane.

So the region is the lower half of a thick spherical shell: the solid between (or on) the spheres of radii $1$ and $2$ centered at the origin, and on or below the $xy$-plane (Figure 11).

> **Figure 11 — $1 \le x^2 + y^2 + z^2 \le 4$, $z \le 0$.** A bowl-shaped solid: the outer surface is the lower hemisphere of radius $2$, the inner surface is the lower hemisphere of radius $1$, and the top rim is the flat ring $1 \le x^2 + y^2 \le 4$ in the $xy$-plane. The radii $1$ and $2$ are marked on the $x$-axis.

```plot
{ "type": "3d", "title": "Figure 11 — The lower half of a spherical shell", "width": 460, "height": 360, "aspect": "equal",
  "box": {"x": [-2.2, 2.2], "y": [-2.2, 2.2], "z": [-2.2, 1]},
  "paramSurfaces": [
    {"x": "2*cos(u)*sin(v)", "y": "2*sin(u)*sin(v)", "z": "2*cos(v)", "u": [0, 6.2832], "v": [1.5708, 3.1416], "grid": 24, "color": "#5b8fd1", "opacity": 0.45},
    {"x": "cos(u)*sin(v)", "y": "sin(u)*sin(v)", "z": "cos(v)", "u": [0, 6.2832], "v": [1.5708, 3.1416], "grid": 18, "color": "#d8955a", "opacity": 0.7},
    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "0", "u": [1, 2], "v": [0, 6.2832], "grid": 18, "color": "#7fb069", "opacity": 0.45}],
  "points3d": [{"at": [1, 0, 0], "label": "1"}, {"at": [2, 0, 0], "label": "2"}] }
```

The strategy is worth remembering: *turn an expression into a distance*. $x^2 + y^2 + z^2$ is a squared distance from the origin, and so is $(x - h)^2 + (y - k)^2 + (z - l)^2$ from $(h, k, l)$. In Chapter 15 regions like this one are integrated in spherical coordinates, where they become simple boxes such as $1 \le \rho \le 2$, $\pi/2 \le \phi \le \pi$.

---

## Summary

- A point in space is an ordered triple $(a, b, c)$. Its coordinates are signed distances to the $yz$-, $xz$- and $xy$-planes.
- The axes follow the right-hand rule. The three coordinate planes split space into eight octants; the first octant has all coordinates positive.
- Projections of $P(a, b, c)$: $(a, b, 0)$, $(0, b, c)$, $(a, 0, c)$.
- In $\mathbb{R}^3$ one equation gives a surface. $x = k$, $y = k$, $z = k$ are planes parallel to the coordinate planes. A missing variable is free.
- Distance: $|P_1P_2| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$.
- Sphere: $(x - h)^2 + (y - k)^2 + (z - l)^2 = r^2$. Complete the squares to recognize one, and check that the right-hand side is positive.

---

*End of Unit 1 of Section 12.1. Unit 2 gives the exercises (1–40) with a study guide.*
