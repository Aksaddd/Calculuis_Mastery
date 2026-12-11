# Section 12.5 — Equations of Lines and Planes: Lines in Space

*Covers pp. 794–797 of the book (PDF pp. 822–825). This unit describes a line in space three ways (a vector equation, parametric equations, symmetric equations), shows how to restrict a line to a segment, and tests two lines for being parallel, intersecting or skew. Examples 1–3, Figures 1–5.*

---

## From point-slope form to a point and a direction vector

In the plane you pin down a line by one point on it and its slope. In space "slope" no longer makes sense (which way would it be measured?), so Stewart replaces it with a **direction vector**: any nonzero vector $\mathbf v$ parallel to the line. The data that determine a line $L$ in space are therefore

- a point $P_0(x_0, y_0, z_0)$ on $L$, and
- a vector $\mathbf v$ parallel to $L$.

Now take an arbitrary point $P(x, y, z)$ on $L$. Write $\mathbf r_0$ for the position vector of $P_0$ (the arrow from the origin $O$ to $P_0$), $\mathbf r$ for the position vector of $P$, and $\mathbf a$ for the vector from $P_0$ to $P$. The Triangle Law of Section 12.2 says $\mathbf r = \mathbf r_0 + \mathbf a$. Because $\mathbf a$ runs along the line, it is parallel to $\mathbf v$, so it is a scalar multiple of it: $\mathbf a = t\mathbf v$ for some real number $t$. Substituting gives the basic equation of the section.

> **Vector equation of a line (1).**
> $$\mathbf r = \mathbf r_0 + t\,\mathbf v$$
> Here $\mathbf r_0$ is the position vector of a known point $P_0$ on the line, $\mathbf v$ is a nonzero vector parallel to the line, $t$ is a real parameter, and $\mathbf r$ is the position vector of the point of the line that corresponds to the parameter value $t$.

> **Figure 1 — Building the vector equation.** Axes $x, y, z$ from the origin $O$. The line $L$ passes through $P_0(x_0, y_0, z_0)$ and $P(x, y, z)$. The position vectors $\mathbf r_0$ (to $P_0$) and $\mathbf r$ (to $P$) start at $O$; the vector $\mathbf a$ runs along $L$ from $P_0$ to $P$; a short vector $\mathbf v$ is drawn parallel to $L$.

```plot
{ "type": "3d", "title": "Figure 1 — r = r₀ + a, with a = tv", "width": 460, "height": 360,
  "box": {"x": [0, 4], "y": [0, 4], "z": [0, 4]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [{"x": "3 - 2*t", "y": "0.5 + 3*t", "z": "1 + 2*t", "t": [-0.3, 1.2], "color": "#555", "width": 2}],
  "vectors3d": [
    {"from": [0, 0, 0], "to": [3, 0.5, 1], "label": "r₀", "color": "#1f6fb2"},
    {"from": [0, 0, 0], "to": [1.6, 2.6, 2.4], "label": "r", "color": "#1f6fb2"},
    {"from": [3, 0.5, 1], "to": [1.6, 2.6, 2.4], "label": "a", "color": "#b04a2f"},
    {"from": [3.2, 1.6, 0.3], "to": [2.4, 2.8, 1.1], "label": "v", "color": "#2f8f4a"}
  ],
  "points3d": [{"at": [3, 0.5, 1], "label": "P₀"}, {"at": [1.6, 2.6, 2.4], "label": "P"}] }
```

Think of $t$ as time and $\mathbf r$ as the location of a particle: at $t = 0$ it sits at $P_0$, and it moves along $L$ with velocity $\mathbf v$. This is exactly the picture you will use in Chapter 13, where $\mathbf r(t)$ becomes a general space curve; a line is the simplest one, with constant velocity.

> **Figure 2 — The sign of $t$.** The line $L$ with the tip of $\mathbf r_0$ marked as the point where $t = 0$. Points on one side of $P_0$ (in the direction of $\mathbf v$) correspond to $t > 0$; points on the other side correspond to $t < 0$.

```plot
{ "type": "3d", "title": "Figure 2 — t > 0 on one side of P₀, t < 0 on the other", "width": 460, "height": 360,
  "box": {"x": [0, 4], "y": [-1, 4], "z": [0, 4]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "2 - t", "y": "1 + 1.5*t", "z": "2 + 0.5*t", "t": [0, 1.8], "color": "#2f8f4a", "width": 2},
    {"x": "2 - t", "y": "1 + 1.5*t", "z": "2 + 0.5*t", "t": [-1.4, 0], "color": "#b04a2f", "width": 2}
  ],
  "vectors3d": [{"from": [0, 0, 0], "to": [2, 1, 2], "label": "r₀", "color": "#1f6fb2"}],
  "points3d": [{"at": [2, 1, 2], "label": "t = 0"}, {"at": [0.6, 3.1, 2.7], "label": "t > 0"}, {"at": [3.2, -0.8, 1.4], "label": "t < 0"}] }
```

## Parametric equations

Split equation (1) into components. If $\mathbf v = \langle a, b, c\rangle$, then $t\mathbf v = \langle ta, tb, tc\rangle$; with $\mathbf r = \langle x, y, z\rangle$ and $\mathbf r_0 = \langle x_0, y_0, z_0\rangle$, equation (1) reads
$$\langle x, y, z\rangle = \langle x_0 + ta,\; y_0 + tb,\; z_0 + tc\rangle .$$
Two vectors are equal exactly when their matching components are equal, so one vector equation is the same as three scalar ones.

> **Parametric equations of a line (2).**
> $$x = x_0 + at \qquad y = y_0 + bt \qquad z = z_0 + ct \qquad (t \in \mathbb R)$$
> $(x_0, y_0, z_0)$ is a point on the line, $\langle a, b, c\rangle$ is a vector parallel to it, $t$ is the parameter, and $(x, y, z)$ is the point produced by that value of $t$.

### Example 1 — A line through a point, parallel to a vector

(a) Find a vector equation and parametric equations for the line through $(5, 1, 3)$ parallel to $\mathbf i + 4\mathbf j - 2\mathbf k$. (b) Find two more points on it.

*Solution.* (a) The known point gives $\mathbf r_0 = \langle 5, 1, 3\rangle = 5\mathbf i + \mathbf j + 3\mathbf k$, and the direction is $\mathbf v = \mathbf i + 4\mathbf j - 2\mathbf k$. Equation (1) gives
$$\mathbf r = (5\mathbf i + \mathbf j + 3\mathbf k) + t(\mathbf i + 4\mathbf j - 2\mathbf k),$$
and collecting the $\mathbf i$, $\mathbf j$, $\mathbf k$ parts,
$$\mathbf r = (5 + t)\,\mathbf i + (1 + 4t)\,\mathbf j + (3 - 2t)\,\mathbf k .$$
Reading off the components gives the parametric equations
$$x = 5 + t \qquad y = 1 + 4t \qquad z = 3 - 2t .$$

(b) Any value of $t$ produces a point. With $t = 1$: $x = 6$, $y = 5$, $z = 1$, so $(6, 5, 1)$ is on the line. With $t = -1$: $(4, -3, 5)$.

> **Figure 3 — The line of Example 1.** The line $L$ through $(5, 1, 3)$, the position vector $\mathbf r_0$ of that point, and the direction vector $\mathbf v = \mathbf i + 4\mathbf j - 2\mathbf k$ drawn from the point along $L$.

```plot
{ "type": "3d", "title": "Figure 3 — r = ⟨5, 1, 3⟩ + t⟨1, 4, −2⟩", "width": 460, "height": 360,
  "box": {"x": [0, 7], "y": [-4, 6], "z": [0, 6]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [{"x": "5 + t", "y": "1 + 4*t", "z": "3 - 2*t", "t": [-1.2, 1.2], "color": "#555", "width": 2}],
  "vectors3d": [
    {"from": [0, 0, 0], "to": [5, 1, 3], "label": "r₀", "color": "#1f6fb2"},
    {"from": [5, 1, 3], "to": [6, 5, 1], "label": "v = i + 4j − 2k", "color": "#b04a2f"}
  ],
  "points3d": [{"at": [5, 1, 3], "label": "(5, 1, 3)"}, {"at": [6, 5, 1], "label": "(6, 5, 1)"}, {"at": [4, -3, 5], "label": "(4, −3, 5)"}] }
```

**These equations are not unique.** Start from a different point of the same line, say $(6, 5, 1)$, and you get $x = 6 + t$, $y = 5 + 4t$, $z = 1 - 2t$. Keep the point but double the direction vector to $2\mathbf i + 8\mathbf j - 4\mathbf k$, and you get $x = 5 + 2t$, $y = 1 + 8t$, $z = 3 - 4t$. All three sets describe the same set of points; only the "timetable" of the particle changes. So when you check an answer against the back of the book, check that your point lies on their line and that your direction is a multiple of theirs, not that the formulas match symbol for symbol.

**Direction numbers.** If $\mathbf v = \langle a, b, c\rangle$ describes the direction of $L$, the three numbers $a, b, c$ are called **direction numbers** of $L$. Since any nonzero multiple of $\mathbf v$ works equally well, any three numbers proportional to $a, b, c$ are also direction numbers.

## Symmetric equations

If none of $a, b, c$ is zero, solve each equation in (2) for $t$ (getting $t = (x - x_0)/a$, and so on) and set the three expressions equal. The parameter disappears.

> **Symmetric equations of a line (3).**
> $$\frac{x - x_0}{a} = \frac{y - y_0}{b} = \frac{z - z_0}{c}$$
> $(x_0, y_0, z_0)$ is a point on the line, and the denominators $a, b, c$ are direction numbers, the components of a vector parallel to the line.

If one direction number is $0$, you can still eliminate $t$, but that coordinate is simply constant. For example, when $a = 0$ the line is
$$x = x_0, \qquad \frac{y - y_0}{b} = \frac{z - z_0}{c},$$
which says the line lies in the vertical plane $x = x_0$. A common slip is to write $\dfrac{x - x_0}{0}$; never divide by a zero direction number, state the constant coordinate separately instead.

### Example 2 — A line through two points

(a) Find parametric and symmetric equations of the line through $A(2, 4, -3)$ and $B(3, -1, 1)$. (b) Where does this line meet the $xy$-plane?

*Solution.* (a) No direction vector is handed to us, but the displacement $\overrightarrow{AB}$ points along the line:
$$\mathbf v = \langle 3 - 2,\; -1 - 4,\; 1 - (-3)\rangle = \langle 1, -5, 4\rangle .$$
So the direction numbers are $a = 1$, $b = -5$, $c = 4$. Taking $P_0 = A = (2, 4, -3)$, equations (2) give
$$x = 2 + t \qquad y = 4 - 5t \qquad z = -3 + 4t,$$
and equations (3) give
$$\frac{x - 2}{1} = \frac{y - 4}{-5} = \frac{z + 3}{4}.$$

(b) The $xy$-plane is where $z = 0$. Putting $z = 0$ in the symmetric equations,
$$\frac{x - 2}{1} = \frac{y - 4}{-5} = \frac{3}{4}.$$
The first equality gives $x = 2 + \tfrac34 = \tfrac{11}{4}$; the second gives $y = 4 - 5\cdot\tfrac34 = \tfrac14$. The line crosses the $xy$-plane at $\left(\tfrac{11}{4}, \tfrac14, 0\right)$. (Equivalently: $z = 0$ means $t = \tfrac34$ in the parametric equations.)

> **Figure 4 — The line of Example 2.** The line $L$ through $A(2, 4, -3)$ (below the $xy$-plane) and $B(3, -1, 1)$ (above it), with the point $P\left(\tfrac{11}{4}, \tfrac14, 0\right)$ where $L$ pierces the $xy$-plane.

```plot
{ "type": "3d", "title": "Figure 4 — the line through A and B meets the xy-plane at P", "width": 460, "height": 380,
  "box": {"x": [0, 4], "y": [-2, 5], "z": [-4, 2]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "0", "x": [0, 4], "y": [-2, 5], "grid": 8, "color": "#c9d6e8"}],
  "curves3d": [{"x": "2 + t", "y": "4 - 5*t", "z": "-3 + 4*t", "t": [-0.2, 1.2], "color": "#b04a2f", "width": 2}],
  "points3d": [{"at": [2, 4, -3], "label": "A(2, 4, −3)"}, {"at": [3, -1, 1], "label": "B(3, −1, 1)"}, {"at": [2.75, 0.25, 0], "label": "P"}] }
```

The same method works for any two points: the line through $P_0(x_0, y_0, z_0)$ and $P_1(x_1, y_1, z_1)$ has direction numbers $x_1 - x_0$, $y_1 - y_0$, $z_1 - z_0$, so its symmetric equations are
$$\frac{x - x_0}{x_1 - x_0} = \frac{y - y_0}{y_1 - y_0} = \frac{z - z_0}{z_1 - z_0}.$$

## Line segments

Often you want only the piece of the line between two points. In Example 2, $t = 0$ gives $A(2, 4, -3)$ and $t = 1$ gives $B(3, -1, 1)$, so restricting the parameter does the job:
$$x = 2 + t,\quad y = 4 - 5t,\quad z = -3 + 4t,\qquad 0 \le t \le 1,$$
or, as one vector equation, $\mathbf r(t) = \langle 2 + t,\; 4 - 5t,\; -3 + 4t\rangle$, $0 \le t \le 1$.

In general, if the line passes through the tips of $\mathbf r_0$ and $\mathbf r_1$, take $\mathbf v = \mathbf r_1 - \mathbf r_0$ in equation (1):
$$\mathbf r = \mathbf r_0 + t(\mathbf r_1 - \mathbf r_0) = (1 - t)\,\mathbf r_0 + t\,\mathbf r_1 .$$

> **The line segment (4).** The segment from $\mathbf r_0$ to $\mathbf r_1$ is
> $$\mathbf r(t) = (1 - t)\,\mathbf r_0 + t\,\mathbf r_1, \qquad 0 \le t \le 1 .$$
> $\mathbf r_0$ and $\mathbf r_1$ are the position vectors of the two endpoints, and $t$ runs from $0$ (at $\mathbf r_0$) to $1$ (at $\mathbf r_1$).

The form $(1 - t)\mathbf r_0 + t\mathbf r_1$ is a *weighted average* of the endpoints, with weights $1 - t$ and $t$ that are nonnegative and add to $1$. This "convex combination" idea is everywhere: linear interpolation in numerical work, portfolio weights in finance (a mix of two assets traces exactly such a segment in return space), and the definition of a convex set or convex function.

## Parallel, intersecting, or skew

In the plane two distinct lines either meet or are parallel. Space allows a third option: lines that neither meet nor are parallel. These are called **skew lines**, and they cannot lie in a common plane. Think of a road on an overpass and the road it crosses below.

The test has two steps: (i) compare direction vectors; parallel lines have proportional direction numbers. (ii) If they are not parallel, look for a common point, using **different** parameter letters for the two lines (the particles need not arrive at the crossing at the same "time").

### Example 3 — Skew lines

Show that the lines
$$L_1:\; x = 1 + t,\quad y = -2 + 3t,\quad z = 4 - t$$
$$L_2:\; x = 2s,\quad y = 3 + s,\quad z = -3 + 4s$$
are skew.

*Solution.* *Not parallel:* the direction vectors are $\langle 1, 3, -1\rangle$ and $\langle 2, 1, 4\rangle$. Their components are not proportional ($2/1 \ne 1/3$), so neither is a multiple of the other.

*Do not intersect:* a common point would need values of $t$ and $s$ with
$$1 + t = 2s, \qquad -2 + 3t = 3 + s, \qquad 4 - t = -3 + 4s .$$
Solve the first two. From the first, $t = 2s - 1$; substituting in the second, $-2 + 3(2s - 1) = 3 + s$, so $6s - 5 = 3 + s$, $5s = 8$, $s = \tfrac85$, and then $t = \tfrac{16}{5} - 1 = \tfrac{11}{5}$. Check the third equation: the left side is $4 - \tfrac{11}{5} = \tfrac95$, the right side is $-3 + \tfrac{32}{5} = \tfrac{17}{5}$. They differ, so no pair $(t, s)$ satisfies all three equations and the lines do not meet. Being neither parallel nor intersecting, $L_1$ and $L_2$ are skew.

Always use the third equation as the check. Any two of the three equations can usually be solved; the question is whether the solution survives the remaining one. (In Example 10 of the next unit you will find the distance between these same two lines.)

> **Figure 5 — Skew lines.** The lines $L_1$ and $L_2$ of Example 3 drawn in the box $-5 \le x \le 5$, $-5 \le y \le 10$, $-5 \le z \le 5$. From this viewpoint they appear to cross, but they pass at different heights.

```plot
{ "type": "3d", "title": "Figure 5 — the skew lines L₁ and L₂", "width": 460, "height": 380,
  "box": {"x": [-5, 5], "y": [-5, 10], "z": [-5, 5]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "1 + t", "y": "-2 + 3*t", "z": "4 - t", "t": [-1, 4], "color": "#b04a2f", "width": 2},
    {"x": "2*t", "y": "3 + t", "z": "-3 + 4*t", "t": [-0.5, 2], "color": "#1f6fb2", "width": 2}
  ],
  "points3d": [{"at": [0, -5, 5], "label": "L₁"}, {"at": [4, 5, 5], "label": "L₂"}] }
```

---

*End of Unit 1 of Section 12.5. Unit 2 covers planes: vector and scalar equations, angles between planes, lines of intersection, and distances (Examples 4–10).*
