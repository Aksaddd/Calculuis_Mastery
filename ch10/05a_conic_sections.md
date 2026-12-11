# Section 10.5 — Conic Sections

*Covers pp. 654–660 of the book (PDF pp. 682–688). This unit defines parabolas, ellipses and hyperbolas geometrically, derives their standard equations, and shows how to read a shifted conic off an equation by completing the square. Examples 1–7.*

---

## Why "conic" sections

Stewart starts from geometry, not algebra. A parabola, an ellipse and a hyperbola are each defined as a set of points satisfying a distance condition, and the familiar equations are *consequences* of those definitions. The name comes from the fact that all three appear when a plane slices a double cone (Figure 1): tilt the plane slightly and the cut is a closed oval (ellipse); tilt it until it is parallel to a line on the cone and the cut never closes (parabola); stand it up steeply enough to hit both halves of the cone and you get two separate pieces (hyperbola).

> **Figure 1 — Conics.** A double cone (two nappes meeting at a vertex) cut by planes. A gently tilted plane cuts one nappe in a closed curve, the **ellipse**; a plane parallel to a generating line of the cone cuts one nappe in an open curve, the **parabola**; a steep plane cuts both nappes, giving the two branches of a **hyperbola**. Below, the cone $z^2 = x^2 + y^2$ with the three cuts drawn on it: red, the ellipse from the plane $z = 1 + 0.4x$; green, the parabola from $z = 1 + x$; blue, the hyperbola from the plane $x = 0.5$.

```plot
{ "type": "3d", "title": "Figure 1 — An ellipse, a parabola and a hyperbola cut from a double cone", "width": 480, "height": 400,
  "box": {"x": [-2.2, 2.2], "y": [-2.2, 2.2], "z": [-2.2, 2.2]}, "view": {"azimuth": 35, "elevation": 15},
  "paramSurfaces": [{"x": "v*cos(u)", "y": "v*sin(u)", "z": "v", "u": [0, 6.2832], "v": [-2.2, 2.2], "grid": 26, "color": "#c9d6ea", "opacity": 0.45}],
  "curves3d": [
    {"x": "cos(t)/(1 - 0.4*cos(t))", "y": "sin(t)/(1 - 0.4*cos(t))", "z": "1/(1 - 0.4*cos(t))", "t": [0, 6.2832], "color": "#b04a2f", "width": 2.5},
    {"x": "cos(t)/(1 - cos(t))", "y": "sin(t)/(1 - cos(t))", "z": "1/(1 - cos(t))", "t": [1.25, 5.03], "color": "#2e8b57", "width": 2.5},
    {"x": "0.5", "y": "0.5*sinh(t)", "z": "0.5*cosh(t)", "t": [-2.06, 2.06], "color": "#1f6fb2", "width": 2.5},
    {"x": "0.5", "y": "0.5*sinh(t)", "z": "-0.5*cosh(t)", "t": [-2.06, 2.06], "color": "#1f6fb2", "width": 2.5}
  ] }
```

Why this matters beyond geometry: planetary and satellite orbits are ellipses (Kepler), projectiles move on parabolas (Galileo), and hyperbolas appear wherever two quantities are inversely related ($PV = $ const in Boyle's law, $xy = $ const in supply and demand). In finance, the set of portfolios with a given variance traces a hyperbola in the mean–standard-deviation plane (the "efficient frontier"), and quadratic forms like these are what you diagonalize in principal-component analysis. Getting fluent with the standard forms now pays off well beyond this chapter.

---

## Parabolas

> **Definition (parabola).** A **parabola** is the set of all points in a plane that are the same distance from a fixed point $F$, the **focus**, and a fixed line, the **directrix**.

Two pieces of vocabulary follow immediately (Figure 2). The point halfway between the focus and the directrix is equidistant from both, so it lies on the parabola; it is the **vertex**. The line through the focus perpendicular to the directrix is the **axis** of the parabola, and the curve is symmetric about it.

> **Figure 2 — Focus, directrix, vertex, axis.** A parabola opening upward; the focus $F$ above the vertex on the vertical axis; the horizontal directrix the same distance below the vertex. Below: $x^2 = 4y$ (focus $(0, 1)$, directrix $y = -1$), with a point $P$ on the curve and its two equal distances drawn: to $F$ and straight down to the directrix.

```plot
{ "title": "Figure 2 — A parabola: |PF| = distance from P to the directrix", "width": 460, "height": 320, "xRange": [-4, 4], "yRange": [-1.8, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x*x/4", "label": "parabola"},
             {"fn": "0*x", "color": "#aaa", "dash": "2 3"}],
  "lines": [{"type": "horizontal", "y": -1, "color": "#1f6fb2", "dash": "6 4"}, {"type": "vertical", "x": 0, "color": "#888", "dash": "3 3"}],
  "arrows": [{"from": [2.6, 1.69], "to": [0, 1], "color": "#2e8b57"}, {"from": [2.6, 1.69], "to": [2.6, -1], "color": "#2e8b57"}],
  "points": [{"x": 0, "y": 1, "label": "F (focus)"}, {"x": 0, "y": 0, "label": "vertex"}, {"x": 2.6, "y": 1.69, "label": "P"}],
  "annotations": [{"x": -3.3, "y": -1.35, "text": "directrix", "color": "#1f6fb2"}, {"x": 0.15, "y": 3.6, "text": "axis", "color": "#888"}] }
```

Galileo showed in the 1600s that a projectile fired at an angle moves along a parabola (ignoring air resistance). The shape has been used ever since in headlights, reflecting telescopes, satellite dishes and suspension-bridge cables. The engineering reason is the **reflection property**: a ray parallel to the axis bounces off the parabola straight through the focus (and vice versa). Stewart proves this in Problem 18 on page 268 (Problems Plus, Chapter 3).

### Deriving the equation

The simplest equation comes from a convenient placement: vertex at the origin $O$, directrix horizontal (Figure 3). If the focus is $(0, p)$, then the directrix is the line $y = -p$, the same distance $|p|$ on the other side of the vertex. Here $p$ is the signed distance from the vertex to the focus.

Take any point $P(x, y)$. Its distance to the focus is, by the distance formula,
$$|PF| = \sqrt{x^2 + (y - p)^2}$$
and its distance to the line $y = -p$ is the vertical gap $|y + p|$. The parabola is where these agree:
$$\sqrt{x^2 + (y - p)^2} = |y + p|$$
Both sides are non-negative, so squaring loses nothing:
$$x^2 + (y-p)^2 = (y+p)^2$$
$$x^2 + y^2 - 2py + p^2 = y^2 + 2py + p^2$$
The $y^2$ and $p^2$ terms cancel, leaving $x^2 = 4py$.

> **Figure 3 — Setting up the derivation.** Vertex at $O$, focus $F(0, p)$ on the positive $y$-axis (the case $p > 0$), directrix $y = -p$ below the $x$-axis, and a typical point $P(x, y)$ on the parabola with its distance $|PF|$ to the focus and its distance $y + p$ to the directrix. Drawn with $p = 1$.

```plot
{ "title": "Figure 3 — Focus (0, p), directrix y = −p (p = 1)", "width": 440, "height": 320, "xRange": [-4, 4], "yRange": [-1.8, 4], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x*x/4"}],
  "lines": [{"type": "horizontal", "y": -1, "color": "#1f6fb2", "dash": "6 4"}],
  "arrows": [{"from": [-3, 2.25], "to": [0, 1], "color": "#2e8b57", "label": "|PF|"}, {"from": [-3, 2.25], "to": [-3, -1], "color": "#2e8b57"}],
  "points": [{"x": 0, "y": 1, "label": "F(0, p)"}, {"x": 0, "y": 0, "label": "O"}, {"x": -3, "y": 2.25, "label": "P(x, y)"}],
  "annotations": [{"x": 2.2, "y": -1.4, "text": "y = −p", "color": "#1f6fb2"}, {"x": -2.85, "y": 0.6, "text": "y + p", "color": "#2e8b57"}] }
```

> **Equation (1).** The parabola with focus $(0, p)$ and directrix $y = -p$ has equation
> $$x^2 = 4py$$
> Here $(x, y)$ is any point on the parabola and $p$ is the directed distance from the vertex (the origin) to the focus.

Writing $a = 1/(4p)$ turns (1) into the familiar $y = ax^2$, so every "$y = ax^2$" parabola from algebra has a focus, at height $p = 1/(4a)$. The parabola opens **upward when $p > 0$** and **downward when $p < 0$** (Figure 4(a), (b)). Replacing $x$ by $-x$ leaves (1) unchanged, so the graph is symmetric about the $y$-axis.

Interchanging $x$ and $y$ in (1) reflects everything in the line $y = x$:

> **Equation (2).** The parabola with focus $(p, 0)$ and directrix $x = -p$ has equation
> $$y^2 = 4px$$
> It opens **to the right if $p > 0$** and **to the left if $p < 0$**, and is symmetric about the $x$-axis, which is its axis.

> **Figure 4 — The four orientations.** (a) $x^2 = 4py$ with $p > 0$: opens up, focus $(0, p)$ above, directrix $y = -p$ below. (b) $x^2 = 4py$ with $p < 0$: opens down, focus below, directrix above. (c) $y^2 = 4px$ with $p > 0$: opens right, focus $(p, 0)$, directrix $x = -p$ on the left. (d) $y^2 = 4px$ with $p < 0$: opens left, focus on the left, directrix on the right. Drawn below with $|p| = 1$; dashed lines are the directrices in matching colours.

```plot
{ "title": "Figure 4 — (a) red, (b) blue, (c) green, (d) purple; |p| = 1", "width": 460, "height": 420, "xRange": [-5, 5], "yRange": [-5, 5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x*x/4", "color": "#b04a2f", "label": "(a) x² = 4y"},
             {"fn": "-x*x/4", "color": "#1f6fb2", "label": "(b) x² = −4y"},
             {"param": {"x": "t*t/4", "y": "t"}, "t": [-4.4, 4.4], "color": "#2e8b57", "label": "(c) y² = 4x"},
             {"param": {"x": "-t*t/4", "y": "t"}, "t": [-4.4, 4.4], "color": "#7a3fa0", "label": "(d) y² = −4x"}],
  "lines": [{"type": "horizontal", "y": -1, "color": "#b04a2f", "dash": "5 4"}, {"type": "horizontal", "y": 1, "color": "#1f6fb2", "dash": "5 4"},
            {"type": "vertical", "x": -1, "color": "#2e8b57", "dash": "5 4"}, {"type": "vertical", "x": 1, "color": "#7a3fa0", "dash": "5 4"}],
  "points": [{"x": 0, "y": 1, "label": "(0, p)"}, {"x": 0, "y": -1}, {"x": 1, "y": 0, "label": "(p, 0)"}, {"x": -1, "y": 0}] }
```

**How to read a parabola equation fast.** Only one variable is squared. The *squared* variable tells you the axis is perpendicular to that variable's axis: $x^2$ squared means a vertical axis (opens up or down), $y^2$ squared means a horizontal axis (opens left or right). Then match the coefficient of the linear variable to $4p$; the sign of $p$ gives the direction.

### Example 1 — Focus and directrix from an equation

Find the focus and directrix of $y^2 + 10x = 0$ and sketch the parabola.

*Solution.* Isolate the squared variable: $y^2 = -10x$. This is Equation 2, $y^2 = 4px$, with
$$4p = -10, \qquad p = -\tfrac{5}{2}$$
Because $p < 0$, the parabola opens to the left. The focus is $(p, 0) = \left(-\tfrac52, 0\right)$ and the directrix is $x = -p$, that is, $x = \tfrac52$. The vertex is the origin, midway between focus and directrix, as it must be. The sketch is Figure 5.

*Check yourself:* the point $(-\tfrac52, 5)$ satisfies $y^2 = -10x$ ($25 = 25$). Its distance to the focus is $5$, and its distance to the line $x = \tfrac52$ is $\tfrac52 + \tfrac52 = 5$. The definition holds.

> **Figure 5 — $y^2 + 10x = 0$.** A parabola with vertex at the origin opening to the left, focus $\left(-\tfrac52, 0\right)$ marked inside it, and the vertical directrix $x = \tfrac52$ on the right.

```plot
{ "title": "Figure 5 — y² + 10x = 0", "width": 440, "height": 340, "xRange": [-8, 4], "yRange": [-8, 8], "xStep": 2, "yStep": 2,
  "curves": [{"param": {"x": "-t*t/10", "y": "t"}, "t": [-8, 8]}],
  "lines": [{"type": "vertical", "x": 2.5, "color": "#1f6fb2", "dash": "6 4"}],
  "points": [{"x": -2.5, "y": 0, "label": "(−5/2, 0)"}],
  "annotations": [{"x": 2.7, "y": 6.5, "text": "x = 5/2", "color": "#1f6fb2"}] }
```

---

## Ellipses

> **Definition (ellipse).** An **ellipse** is the set of all points in a plane for which the *sum* of the distances to two fixed points $F_1$ and $F_2$ is a constant. The two fixed points are the **foci** (plural of focus).

This is the "string and two pins" construction (Figure 6): tie a loop of string around two pins, pull it taut with a pencil, and trace. The string length fixes the sum of the distances. Kepler's first law says each planet's orbit is an ellipse with the sun at one focus, which is why this definition is the starting point of celestial mechanics (and of Section 10.6).

> **Figure 6 — The defining property.** An ellipse with its two foci $F_1$, $F_2$ inside it on the long axis, and a point $P$ on the curve joined to both foci; the two segments have a fixed total length. Below, $x^2/25 + y^2/9 = 1$ with foci $(\pm4, 0)$ and $P = (3, 2.4)$, where $|PF_1| + |PF_2| = 7.4 + 2.6 = 10$.

```plot
{ "title": "Figure 6 — |PF₁| + |PF₂| is constant", "width": 460, "height": 300, "xRange": [-6, 6], "yRange": [-4, 4], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "5*cos(t)", "y": "3*sin(t)"}, "t": [0, 6.2832]}],
  "arrows": [{"from": [3, 2.4], "to": [-4, 0], "color": "#2e8b57"}, {"from": [3, 2.4], "to": [4, 0], "color": "#2e8b57"}],
  "points": [{"x": -4, "y": 0, "label": "F₁"}, {"x": 4, "y": 0, "label": "F₂"}, {"x": 3, "y": 2.4, "label": "P"}] }
```

### Deriving the equation

For the simplest equation, put the foci on the $x$-axis at $F_1(-c, 0)$ and $F_2(c, 0)$, so the origin sits halfway between them (Figure 7). Here $c \ge 0$ is the distance from the center to each focus. Call the constant sum of distances $2a$, with $a > 0$ (the factor 2 makes the final formula clean). Then $P(x, y)$ is on the ellipse exactly when
$$|PF_1| + |PF_2| = 2a$$
that is,
$$\sqrt{(x+c)^2 + y^2} + \sqrt{(x-c)^2 + y^2} = 2a$$

> **Figure 7 — Foci at $(\pm c, 0)$.** The point $P(x, y)$ on the ellipse is joined to $F_1(-c, 0)$ and $F_2(c, 0)$, forming the triangle $F_1F_2P$ used in the argument that $c < a$. Drawn with $a = 5$, $c = 4$.

```plot
{ "title": "Figure 7 — F₁(−c, 0), F₂(c, 0) and the triangle F₁F₂P", "width": 460, "height": 300, "xRange": [-6, 6], "yRange": [-4, 4], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "5*cos(t)", "y": "3*sin(t)"}, "t": [0, 6.2832]}],
  "fills": [{"polygon": [[-4, 0], [4, 0], [-1.5, 2.862]], "color": "#2e8b57", "opacity": 0.15}],
  "arrows": [{"from": [-1.5, 2.862], "to": [-4, 0], "color": "#2e8b57"}, {"from": [-1.5, 2.862], "to": [4, 0], "color": "#2e8b57"}],
  "points": [{"x": -4, "y": 0, "label": "F₁(−c, 0)"}, {"x": 4, "y": 0, "label": "F₂(c, 0)"}, {"x": -1.5, "y": 2.862, "label": "P(x, y)"}] }
```

Two square roots cannot be cleared by one squaring, so first move one root across:
$$\sqrt{(x-c)^2 + y^2} = 2a - \sqrt{(x+c)^2 + y^2}$$
Square both sides:
$$x^2 - 2cx + c^2 + y^2 = 4a^2 - 4a\sqrt{(x+c)^2 + y^2} + x^2 + 2cx + c^2 + y^2$$
Cancel $x^2$, $c^2$, $y^2$ from both sides and divide by $-4$:
$$a\sqrt{(x+c)^2 + y^2} = a^2 + cx$$
Now only one root is left; square again:
$$a^2(x^2 + 2cx + c^2 + y^2) = a^4 + 2a^2cx + c^2x^2$$
The $2a^2cx$ terms cancel; collecting the rest:
$$(a^2 - c^2)x^2 + a^2y^2 = a^2(a^2 - c^2)$$

Now a geometric fact enters. In triangle $F_1F_2P$ the side $F_1F_2$ (length $2c$) is shorter than the sum of the other two sides (which is $2a$), so $2c < 2a$, i.e. $c < a$, and therefore $a^2 - c^2 > 0$. That positivity lets us give it a name:
$$b^2 = a^2 - c^2 \qquad (b > 0)$$
The equation becomes $b^2x^2 + a^2y^2 = a^2b^2$, and dividing by $a^2b^2$:

> **Equation (3).**
> $$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$$
> where $a$ is half the constant sum of distances, $c$ is the center-to-focus distance, and $b = \sqrt{a^2 - c^2}$.

**Reading off the shape.** Since $b^2 = a^2 - c^2 < a^2$, we have $b < a$.

- *$x$-intercepts:* set $y = 0$, get $x^2 = a^2$, so $x = \pm a$. The points $(\pm a, 0)$ are the **vertices**, and the segment joining them (length $2a$) is the **major axis**.
- *$y$-intercepts:* set $x = 0$, get $y^2 = b^2$, so $y = \pm b$. The segment from $(0, -b)$ to $(0, b)$ is the minor axis, of length $2b$.
- *Symmetry:* (3) is unchanged under $x \to -x$ and under $y \to -y$, so the ellipse is symmetric about both axes.
- *Circle as a special case:* if the foci merge, $c = 0$, so $a = b$ and (3) becomes $x^2 + y^2 = a^2$, a circle of radius $r = a = b$.

**Memory aid for $a$, $b$, $c$.** At the end of the minor axis, $(0, b)$, the two focal distances are equal, so each is $a$. The right triangle with legs $b$ (up) and $c$ (across to a focus) has hypotenuse $a$: $a^2 = b^2 + c^2$. That triangle is drawn in Figure 8 and is the quickest way to rebuild the formula under exam pressure.

> **Box (4).** The ellipse
> $$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad a \ge b > 0$$
> has foci $(\pm c, 0)$, where $c^2 = a^2 - b^2$, and vertices $(\pm a, 0)$.
> Here $a$ is the semimajor axis (horizontal here), $b$ the semiminor axis, and $c$ the distance from the center to a focus.

> **Figure 8 — $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$, $a \ge b$.** A horizontally long ellipse centered at the origin with vertices $(\pm a, 0)$, minor-axis ends $(0, \pm b)$, foci $(\pm c, 0)$ inside, and the right triangle from $(0, b)$ down to the origin and across to $(c, 0)$: legs $b$ and $c$, hypotenuse $a$. Drawn with $a = 5$, $b = 3$, $c = 4$.

```plot
{ "title": "Figure 8 — x²/a² + y²/b² = 1 with a = 5, b = 3, c = 4", "width": 460, "height": 300, "xRange": [-6, 6], "yRange": [-4, 4], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "5*cos(t)", "y": "3*sin(t)"}, "t": [0, 6.2832]}],
  "fills": [{"polygon": [[0, 0], [4, 0], [0, 3]], "color": "#2e8b57", "opacity": 0.18}],
  "points": [{"x": 5, "y": 0, "label": "(a, 0)"}, {"x": -5, "y": 0, "label": "(−a, 0)"}, {"x": 0, "y": 3, "label": "(0, b)"}, {"x": 0, "y": -3, "label": "(0, −b)"},
             {"x": 4, "y": 0, "label": "(c, 0)"}, {"x": -4, "y": 0, "label": "(−c, 0)"}],
  "annotations": [{"x": 2.2, "y": 1.9, "text": "a", "color": "#2e8b57"}, {"x": 0.15, "y": 1.3, "text": "b", "color": "#2e8b57"}, {"x": 1.8, "y": -0.45, "text": "c", "color": "#2e8b57"}] }
```

If the foci are on the $y$-axis at $(0, \pm c)$, swap the roles of $x$ and $y$ in (4) (Figure 9):

> **Box (5).** The ellipse
> $$\frac{x^2}{b^2} + \frac{y^2}{a^2} = 1, \qquad a \ge b > 0$$
> has foci $(0, \pm c)$, where $c^2 = a^2 - b^2$, and vertices $(0, \pm a)$.

**Which way is the ellipse long?** Look at which denominator is *larger*: that variable's axis carries the major axis and the foci. In an ellipse, $a$ is always the larger of the two semi-axes, so $a^2$ is always the larger denominator, whichever variable it sits under. (In a hyperbola this rule changes; see below.)

> **Figure 9 — $\dfrac{x^2}{b^2} + \dfrac{y^2}{a^2} = 1$, $a \ge b$.** A vertically long ellipse with vertices $(0, \pm a)$, foci $(0, \pm c)$ on the $y$-axis, and $x$-intercepts $(\pm b, 0)$. Drawn with $a = 5$, $b = 3$, $c = 4$.

```plot
{ "title": "Figure 9 — x²/b² + y²/a² = 1 with a = 5, b = 3", "width": 360, "height": 400, "xRange": [-4.5, 4.5], "yRange": [-6, 6], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "3*cos(t)", "y": "5*sin(t)"}, "t": [0, 6.2832]}],
  "points": [{"x": 0, "y": 5, "label": "(0, a)"}, {"x": 0, "y": -5, "label": "(0, −a)"}, {"x": 0, "y": 4, "label": "(0, c)"}, {"x": 0, "y": -4, "label": "(0, −c)"},
             {"x": 3, "y": 0, "label": "(b, 0)"}, {"x": -3, "y": 0, "label": "(−b, 0)"}] }
```

### Example 2 — Sketching an ellipse and locating its foci

Sketch the graph of $9x^2 + 16y^2 = 144$ and locate the foci.

*Solution.* To reach standard form the right side must be $1$, so divide everything by $144$:
$$\frac{x^2}{16} + \frac{y^2}{9} = 1$$
The larger denominator, $16$, is under $x^2$, so this is Box (4) with
$$a^2 = 16,\quad b^2 = 9,\quad a = 4,\quad b = 3$$
The $x$-intercepts are $\pm 4$ (these are the vertices) and the $y$-intercepts are $\pm 3$. For the foci,
$$c^2 = a^2 - b^2 = 16 - 9 = 7, \qquad c = \sqrt7 \approx 2.65$$
so the foci are $(\pm\sqrt7, 0)$. The sketch is Figure 10.

> **Figure 10 — $9x^2 + 16y^2 = 144$.** An ellipse through $(\pm4, 0)$ and $(0, \pm3)$, with foci $(\pm\sqrt7, 0)$ marked on the $x$-axis.

```plot
{ "title": "Figure 10 — 9x² + 16y² = 144", "width": 460, "height": 320, "xRange": [-5, 5], "yRange": [-4, 4], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "4*cos(t)", "y": "3*sin(t)"}, "t": [0, 6.2832]}],
  "points": [{"x": 4, "y": 0, "label": "(4, 0)"}, {"x": -4, "y": 0, "label": "(−4, 0)"}, {"x": 0, "y": 3, "label": "(0, 3)"}, {"x": 0, "y": -3, "label": "(0, −3)"},
             {"x": 2.6458, "y": 0, "label": "(√7, 0)"}, {"x": -2.6458, "y": 0, "label": "(−√7, 0)"}] }
```

### Example 3 — An ellipse from its foci and vertices

Find an equation of the ellipse with foci $(0, \pm2)$ and vertices $(0, \pm3)$.

*Solution.* Foci and vertices lie on the $y$-axis, so we are in Box (5), with the major axis vertical. Reading off,
$$c = 2 \ \ (\text{center to focus}), \qquad a = 3 \ \ (\text{center to vertex})$$
Then
$$b^2 = a^2 - c^2 = 9 - 4 = 5$$
and the equation is
$$\frac{x^2}{5} + \frac{y^2}{9} = 1$$
Clearing denominators (multiply by $45$) gives the equivalent form $9x^2 + 5y^2 = 45$.

*Sanity check:* $9 > 5$, so the larger denominator sits under $y^2$, matching a vertical major axis.

### The reflection property of the ellipse

Ellipses, like parabolas, focus waves. Make a surface whose cross-sections are ellipses and put a source of light or sound at one focus: every ray reflects off the surface and passes through the *other* focus (you prove this in Exercise 63). This is how "whispering galleries" work, and it is the principle behind **lithotripsy** for kidney stones: the patient is positioned so the stone sits at one focus of an elliptical reflector, a shock wave is generated at the other focus, and the energy concentrates on the stone, breaking it up without surgery.

---

## Hyperbolas

> **Definition (hyperbola).** A **hyperbola** is the set of all points in a plane for which the *difference* of the distances to two fixed points $F_1$ and $F_2$ (the **foci**) is a constant (Figure 11).

> **Figure 11 — The defining property.** The two branches of a hyperbola opening left and right, foci $F_1(-c, 0)$ and $F_2(c, 0)$ on the $x$-axis, and a point $P(x, y)$ on the right branch joined to both foci. $P$ is on the hyperbola when $|PF_1| - |PF_2| = \pm 2a$. Below, $x^2/9 - y^2/16 = 1$ with foci $(\pm5, 0)$ and $P = (4.5, 4.472)$: $|PF_1| \approx 10.5$, $|PF_2| \approx 4.5$, difference $6 = 2a$.

```plot
{ "title": "Figure 11 — |PF₁| − |PF₂| = ±2a", "width": 460, "height": 340, "xRange": [-8, 8], "yRange": [-6, 6], "xStep": 2, "yStep": 2,
  "curves": [{"param": {"x": "3*cosh(t)", "y": "4*sinh(t)"}, "t": [-1.4, 1.4]},
             {"param": {"x": "-3*cosh(t)", "y": "4*sinh(t)"}, "t": [-1.4, 1.4]}],
  "arrows": [{"from": [4.5, 4.472], "to": [-5, 0], "color": "#2e8b57"}, {"from": [4.5, 4.472], "to": [5, 0], "color": "#2e8b57"}],
  "points": [{"x": -5, "y": 0, "label": "F₁(−c, 0)"}, {"x": 5, "y": 0, "label": "F₂(c, 0)"}, {"x": 4.5, "y": 4.472, "label": "P(x, y)"}] }
```

Hyperbolas show up whenever one quantity is inversely proportional to another: Boyle's law ($PV = k$), Ohm's law ($I = V/R$ at fixed $V$), and the textbook supply and demand curves in economics. Historically, their most striking use was in radio navigation systems of the two World Wars (LORAN): a time-difference between two signals pins a ship to one branch of a hyperbola (Exercise 51).

The definition is the ellipse's with "sum" changed to "difference", and the derivation runs the same way (two squarings, Exercise 52). With foci at $(\pm c, 0)$ and $|PF_1| - |PF_2| = \pm 2a$, you arrive at:

> **Equation (6).**
> $$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad \text{where } c^2 = a^2 + b^2$$
> Here $2a$ is the constant difference of distances, $c$ the center-to-focus distance, and $b = \sqrt{c^2 - a^2}$.

Note the sign flip in the $a$, $b$, $c$ relation: for an ellipse $c^2 = a^2 - b^2$ (foci *inside*, $c < a$); for a hyperbola $c^2 = a^2 + b^2$ (foci *outside* the vertices, $c > a$). In the triangle $F_1F_2P$, now the difference of two sides is $2a$ and is less than the third side $2c$, which is why $c > a$.

**Reading off the shape.**

- *$x$-intercepts:* $y = 0$ gives $x = \pm a$. The points $(\pm a, 0)$ are the **vertices**.
- *No $y$-intercept:* $x = 0$ gives $y^2 = -b^2$, impossible.
- *Symmetry:* about both axes, as for the ellipse.
- *Two branches:* rearranging (6),
$$\frac{x^2}{a^2} = 1 + \frac{y^2}{b^2} \ge 1$$
so $x^2 \ge a^2$, i.e. $|x| = \sqrt{x^2} \ge a$. Every point has $x \ge a$ or $x \le -a$: the curve has two separate pieces, its **branches**, and nothing lies in the strip $-a < x < a$.

### Asymptotes

When you draw a hyperbola, draw its **asymptotes** first: the lines $y = \pm (b/a)x$ (dashed in Figure 12). Both branches approach them arbitrarily closely as $|x| \to \infty$. (Exercise 69 in Section 4.5 shows that they are slant asymptotes.) To see why quickly: solving (6) for $y$ gives $y = \pm \dfrac{b}{a}\sqrt{x^2 - a^2}$, and for large $|x|$, $\sqrt{x^2 - a^2} \approx |x|$.

A practical drawing recipe: draw the rectangle with corners $(\pm a, \pm b)$, extend its diagonals (these are the asymptotes), then sketch each branch starting at a vertex and bending toward the diagonals.

> **Box (7).** The hyperbola
> $$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$$
> has foci $(\pm c, 0)$, where $c^2 = a^2 + b^2$, vertices $(\pm a, 0)$, and asymptotes $y = \pm (b/a)x$.
> Here $a$ is the center-to-vertex distance, $b$ sets the slope of the asymptotes, and $c$ is the center-to-focus distance.

> **Figure 12 — $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$.** Two branches opening left and right through the vertices $(\pm a, 0)$, foci $(\pm c, 0)$ just outside the vertices, and the dashed asymptotes $y = \pm (b/a)x$ crossing at the origin. Drawn with $a = 3$, $b = 2$, $c = \sqrt{13}$, together with the guide rectangle $(\pm a, \pm b)$.

```plot
{ "title": "Figure 12 — x²/a² − y²/b² = 1 (a = 3, b = 2)", "width": 460, "height": 360, "xRange": [-8, 8], "yRange": [-6, 6], "xStep": 2, "yStep": 2,
  "curves": [{"param": {"x": "3*cosh(t)", "y": "2*sinh(t)"}, "t": [-1.85, 1.85]},
             {"param": {"x": "-3*cosh(t)", "y": "2*sinh(t)"}, "t": [-1.85, 1.85]},
             {"fn": "2*x/3", "color": "#1f6fb2", "dash": "6 4", "label": "y = (b/a)x"},
             {"fn": "-2*x/3", "color": "#1f6fb2", "dash": "6 4", "label": "y = −(b/a)x"}],
  "fills": [{"polygon": [[-3, -2], [3, -2], [3, 2], [-3, 2]], "color": "#888", "opacity": 0.1}],
  "points": [{"x": 3, "y": 0, "label": "(a, 0)"}, {"x": -3, "y": 0, "label": "(−a, 0)"}, {"x": 3.606, "y": 0, "label": "(c, 0)"}, {"x": -3.606, "y": 0, "label": "(−c, 0)"}] }
```

With the foci on the $y$-axis, reverse the roles of $x$ and $y$ (Figure 13):

> **Box (8).** The hyperbola
> $$\frac{y^2}{a^2} - \frac{x^2}{b^2} = 1$$
> has foci $(0, \pm c)$, where $c^2 = a^2 + b^2$, vertices $(0, \pm a)$, and asymptotes $y = \pm (a/b)x$.

**Which way does a hyperbola open?** Not by comparing sizes, as for ellipses, but by the *sign*: the variable with the **positive** term is the one along which the branches open, and $a^2$ is always the denominator under the positive term (it can be smaller than $b^2$). For asymptotes, the safest method needs no memorization: replace the $1$ by $0$ and solve. In (8), $y^2/a^2 - x^2/b^2 = 0$ gives $y = \pm (a/b)x$.

> **Figure 13 — $\dfrac{y^2}{a^2} - \dfrac{x^2}{b^2} = 1$.** Two branches opening up and down through the vertices $(0, \pm a)$, foci $(0, \pm c)$ on the $y$-axis, and asymptotes $y = \pm(a/b)x$. Drawn with $a = 2$, $b = 3$.

```plot
{ "title": "Figure 13 — y²/a² − x²/b² = 1 (a = 2, b = 3)", "width": 460, "height": 360, "xRange": [-8, 8], "yRange": [-6, 6], "xStep": 2, "yStep": 2,
  "curves": [{"param": {"x": "3*sinh(t)", "y": "2*cosh(t)"}, "t": [-1.6, 1.6]},
             {"param": {"x": "3*sinh(t)", "y": "-2*cosh(t)"}, "t": [-1.6, 1.6]},
             {"fn": "2*x/3", "color": "#1f6fb2", "dash": "6 4", "label": "y = (a/b)x"},
             {"fn": "-2*x/3", "color": "#1f6fb2", "dash": "6 4", "label": "y = −(a/b)x"}],
  "points": [{"x": 0, "y": 2, "label": "(0, a)"}, {"x": 0, "y": -2, "label": "(0, −a)"}, {"x": 0, "y": 3.606, "label": "(0, c)"}, {"x": 0, "y": -3.606, "label": "(0, −c)"}] }
```

### Example 4 — Foci and asymptotes of a hyperbola

Find the foci and asymptotes of the hyperbola $9x^2 - 16y^2 = 144$ and sketch it.

*Solution.* Divide by $144$:
$$\frac{x^2}{16} - \frac{y^2}{9} = 1$$
The positive term is the $x$-term, so this is Box (7) with $a = 4$, $b = 3$. Then
$$c^2 = a^2 + b^2 = 16 + 9 = 25, \qquad c = 5$$
so the foci are $(\pm5, 0)$, and the vertices are $(\pm4, 0)$. The asymptotes are
$$y = \tfrac34 x \quad\text{and}\quad y = -\tfrac34 x$$
The graph is Figure 14.

Compare with Example 2: the same numbers $9$, $16$, $144$, with a $+$ giving an ellipse with $c = \sqrt7$ and a $-$ giving a hyperbola with $c = 5$. The single sign decides everything.

> **Figure 14 — $9x^2 - 16y^2 = 144$.** Two branches opening left and right through $(\pm4, 0)$, foci $(\pm5, 0)$, and dashed asymptotes $y = \pm\tfrac34 x$.

```plot
{ "title": "Figure 14 — 9x² − 16y² = 144", "width": 460, "height": 360, "xRange": [-10, 10], "yRange": [-7, 7], "xStep": 2, "yStep": 2,
  "curves": [{"param": {"x": "4*cosh(t)", "y": "3*sinh(t)"}, "t": [-1.7, 1.7]},
             {"param": {"x": "-4*cosh(t)", "y": "3*sinh(t)"}, "t": [-1.7, 1.7]},
             {"fn": "0.75*x", "color": "#1f6fb2", "dash": "6 4", "label": "y = (3/4)x"},
             {"fn": "-0.75*x", "color": "#1f6fb2", "dash": "6 4", "label": "y = −(3/4)x"}],
  "points": [{"x": 4, "y": 0, "label": "(4, 0)"}, {"x": -4, "y": 0, "label": "(−4, 0)"}, {"x": 5, "y": 0, "label": "(5, 0)"}, {"x": -5, "y": 0, "label": "(−5, 0)"}] }
```

### Example 5 — A hyperbola from its vertices and an asymptote

Find the foci and an equation of the hyperbola with vertices $(0, \pm1)$ and asymptote $y = 2x$.

*Solution.* The vertices are on the $y$-axis, so we use Box (8): vertices $(0, \pm a)$ and asymptotes $y = \pm(a/b)x$. Therefore
$$a = 1, \qquad \frac{a}{b} = 2 \ \Rightarrow\ b = \frac{a}{2} = \frac12$$
Then
$$c^2 = a^2 + b^2 = 1 + \tfrac14 = \tfrac54, \qquad c = \frac{\sqrt5}{2}$$
so the foci are $\left(0, \pm\sqrt5/2\right)$. Substituting $a^2 = 1$ and $b^2 = \tfrac14$ into (8):
$$\frac{y^2}{1} - \frac{x^2}{1/4} = 1, \quad\text{that is,}\quad y^2 - 4x^2 = 1$$

*Common trap:* using $b/a$ for the slope here. In Box (8) the slope is $a/b$; if in doubt, set $y^2 - 4x^2 = 0$ and solve: $y = \pm 2x$, confirming the asymptote.

---

## Shifted conics

Everything so far has the center (or vertex) at the origin. To move a conic so that its center (or vertex) is at $(h, k)$, take any of the standard equations (1), (2), (4), (5), (7), (8) and replace $x$ by $x - h$ and $y$ by $y - k$ (the shifting rules of Appendix C). Here $h$ is the horizontal shift and $k$ the vertical shift. All distances ($a$, $b$, $c$, $p$) are unchanged; only the locations of foci, vertices and asymptotes move by $(h, k)$.

### Example 6 — A shifted ellipse

Find an equation of the ellipse with foci $(2, -2)$, $(4, -2)$ and vertices $(1, -2)$, $(5, -2)$.

*Solution.* All four points lie on the horizontal line $y = -2$, so the major axis is horizontal.

- The major axis joins $(1, -2)$ and $(5, -2)$; its length is $4$, so $2a = 4$ and $a = 2$.
- The foci are $2$ apart, so $2c = 2$ and $c = 1$.
- Hence $b^2 = a^2 - c^2 = 4 - 1 = 3$.
- The center is the midpoint of the vertices (or of the foci), $(3, -2)$.

So take (4), $x^2/a^2 + y^2/b^2 = 1$, and replace $x$ by $x - 3$ and $y$ by $y + 2$:
$$\frac{(x-3)^2}{4} + \frac{(y+2)^2}{3} = 1$$

*Check:* at the vertex $(5, -2)$, $(2)^2/4 + 0 = 1$. ✓

### Example 7 — Sketching a shifted hyperbola by completing the square

Sketch the conic $9x^2 - 4y^2 - 72x + 8y + 176 = 0$ and find its foci.

*Solution.* The $x^2$ and $y^2$ terms have opposite signs, so expect a hyperbola. Group the $y$-terms and the $x$-terms and move the constant over (multiplying through by $-1$ to make the $y$-group positive):
$$4(y^2 - 2y) - 9(x^2 - 8x) = 176$$
Complete each square. Inside the first bracket add $1$ (half of $-2$, squared); because of the factor $4$ outside, that adds $4$ to the left side. Inside the second add $16$ (half of $-8$, squared); because of the factor $-9$, that adds $-144$. Balance the right side by the same amounts:
$$4(y^2 - 2y + 1) - 9(x^2 - 8x + 16) = 176 + 4 - 144$$
$$4(y-1)^2 - 9(x-4)^2 = 36$$
Divide by $36$:
$$\frac{(y-1)^2}{9} - \frac{(x-4)^2}{4} = 1$$
This is Box (8) with $x$ replaced by $x - 4$ and $y$ by $y - 1$, so the center is $(4, 1)$: the standard hyperbola shifted $4$ units right and $1$ unit up. Reading off,
$$a^2 = 9,\quad b^2 = 4,\quad c^2 = a^2 + b^2 = 13$$
so $a = 3$, $b = 2$, $c = \sqrt{13}$. Measured vertically from the center:

- **Foci:** $\left(4,\ 1 + \sqrt{13}\right)$ and $\left(4,\ 1 - \sqrt{13}\right)$.
- **Vertices:** $(4, 1 \pm 3)$, that is, $(4, 4)$ and $(4, -2)$.
- **Asymptotes:** $y - 1 = \pm\tfrac32 (x - 4)$ (slope $\pm a/b$, through the center).

The hyperbola is sketched in Figure 15.

*The habit to build:* when completing the square with a coefficient outside the bracket, what you add to the *right* side is (coefficient) × (number added inside). Forgetting the coefficient is by far the most common error in this kind of problem.

> **Figure 15 — $9x^2 - 4y^2 - 72x + 8y + 176 = 0$.** A hyperbola centered at $(4, 1)$ with branches opening up and down, vertices $(4, 4)$ and $(4, -2)$, and dashed asymptotes $y - 1 = \tfrac32(x-4)$ and $y - 1 = -\tfrac32(x-4)$ crossing at the center.

```plot
{ "title": "Figure 15 — (y − 1)²/9 − (x − 4)²/4 = 1", "width": 440, "height": 400, "xRange": [-1, 9], "yRange": [-6, 8], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "4 + 2*sinh(t)", "y": "1 + 3*cosh(t)"}, "t": [-1.5, 1.5]},
             {"param": {"x": "4 + 2*sinh(t)", "y": "1 - 3*cosh(t)"}, "t": [-1.5, 1.5]},
             {"fn": "1 + 1.5*(x - 4)", "color": "#1f6fb2", "dash": "6 4", "label": "y − 1 = (3/2)(x − 4)"},
             {"fn": "1 - 1.5*(x - 4)", "color": "#1f6fb2", "dash": "6 4", "label": "y − 1 = −(3/2)(x − 4)"}],
  "points": [{"x": 4, "y": 4, "label": "(4, 4)"}, {"x": 4, "y": -2, "label": "(4, −2)"}, {"x": 4, "y": 1, "label": "(4, 1)"},
             {"x": 4, "y": 4.606, "style": "open", "label": "focus"}, {"x": 4, "y": -2.606, "style": "open", "label": "focus"}] }
```

---

## Summary: identifying a conic from $Ax^2 + Cy^2 + Dx + Ey + F = 0$

For an equation with no $xy$ term (all of this section):

| Signs of the squared terms | Conic | Key relation |
|---|---|---|
| only one of $x^2$, $y^2$ appears | parabola | $4p$ = coefficient of the linear variable after isolating the square |
| $x^2$ and $y^2$ with the **same** sign | ellipse (a circle if the coefficients are equal) | $c^2 = a^2 - b^2$, $a$ = larger semi-axis |
| $x^2$ and $y^2$ with **opposite** signs | hyperbola | $c^2 = a^2 + b^2$, $a^2$ under the positive term |

In the table, $p$ is the vertex-to-focus distance of a parabola, $a$ the center-to-vertex distance, $b$ the other semi-axis (ellipse) or the asymptote-slope parameter (hyperbola), and $c$ the center-to-focus distance. Degenerate cases can occur (a single point, no points, or a pair of lines) when the constant after completing the square is $0$ or has the wrong sign. Section 10.6 will unify all three types through a single number, the eccentricity $e = c/a$.

---

*End of Unit 1 of Section 10.5. Unit 2 contains Exercises 1–64.*
