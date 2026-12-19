# Section 12.6 — Cylinders and Quadric Surfaces: The Six Standard Quadrics

*Covers pp. 808–810 of the book (PDF pp. 836–838). This unit gathers the six basic quadric surfaces into one table, shows how to read off the type and the axis from an equation that is scaled, shifted or turned onto another axis, and closes with where these shapes appear in the physical world. Table 1, Examples 7–8, Figures 10–11, and the photographs on p. 810.*

---

## Table 1: the six basic quadrics in standard form

Below, $a$, $b$, $c$ are positive constants (except where $c < 0$ is noted): $a$ and $b$ scale the surface in the $x$- and $y$-directions, and $c$ scales it in the $z$-direction. All six surfaces in the table are symmetric about the $z$-axis in the sense that the $z$-axis is their axis. If the roles of the variables are permuted, the axis moves to the corresponding coordinate axis and the equation changes accordingly.

**Table 1 — Graphs of quadric surfaces**

| Surface | Equation | Traces and how to recognise it |
|---|---|---|
| Ellipsoid | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 1$ | All traces are ellipses. If $a = b = c$ it is a sphere. |
| Cone | $\dfrac{z^2}{c^2} = \dfrac{x^2}{a^2} + \dfrac{y^2}{b^2}$ | Horizontal traces are ellipses. Vertical traces in $x = k$ and $y = k$ are hyperbolas if $k \ne 0$ and pairs of lines if $k = 0$. |
| Elliptic paraboloid | $\dfrac{z}{c} = \dfrac{x^2}{a^2} + \dfrac{y^2}{b^2}$ | Horizontal traces are ellipses; vertical traces are parabolas. The variable that appears to the first power names the axis. |
| Hyperboloid of one sheet | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 1$ | Horizontal traces are ellipses; vertical traces are hyperbolas. The axis is the variable with the negative coefficient. |
| Hyperbolic paraboloid | $\dfrac{z}{c} = \dfrac{x^2}{a^2} - \dfrac{y^2}{b^2}$ | Horizontal traces are hyperbolas; vertical traces are parabolas. (The picture is the case $c < 0$.) |
| Hyperboloid of two sheets | $-\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 1$ | Horizontal traces in $z = k$ are ellipses if $k > c$ or $k < -c$ (nothing in between). Vertical traces are hyperbolas. The two minus signs signal two sheets. |

Here is a quick decision procedure distilled from the table, for an equation with no cross terms and no linear terms other than possibly one:

1. **One variable to the first power** → a paraboloid. Same signs on the two squares: elliptic. Opposite signs: hyperbolic (saddle).
2. **All three squared, constant on the right is $1$** → count minus signs. None: ellipsoid. One: hyperboloid of one sheet. Two: hyperboloid of two sheets. (Three: no points at all.)
3. **All three squared, constant is $0$** → a cone (if the signs are mixed) or a single point (if not).
4. **A variable missing entirely** → a cylinder over the conic in the other two variables.

The surfaces in the table, drawn by computer with $a = b = c = 1$ except where noted:

> **Figure (Table 1) — Ellipsoid.** A closed oval surface centred at the origin, cutting the axes at $(\pm a, 0, 0)$, $(0, \pm b, 0)$, $(0, 0, \pm c)$; drawn with $a = 1$, $b = 1.5$, $c = 1.2$.

```plot
{ "type": "3d", "title": "Table 1 — Ellipsoid", "width": 340, "height": 300, "aspect": "equal",
  "box": {"x": [-1.6, 1.6], "y": [-1.6, 1.6], "z": [-1.6, 1.6]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "sin(v)*cos(u)", "y": "1.5*sin(v)*sin(u)", "z": "1.2*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 22, "color": "#5b8fd1"}] }
```

> **Figure (Table 1) — Cone.** Two nappes meeting at the origin and opening along the $z$-axis; drawn as $z^2 = x^2 + y^2$ for $-1.5 \le z \le 1.5$.

```plot
{ "type": "3d", "title": "Table 1 — Cone z² = x² + y²", "width": 340, "height": 300,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-1.5, 1.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v*cos(u)", "y": "v*sin(u)", "z": "v", "u": [0, 6.2832], "v": [-1.5, 1.5], "grid": 22, "color": "#5b8fd1"}] }
```

> **Figure (Table 1) — Elliptic paraboloid.** A bowl with its vertex at the origin opening up the $z$-axis; drawn as $z = x^2 + y^2$.

```plot
{ "type": "3d", "title": "Table 1 — Elliptic paraboloid z = x² + y²", "width": 340, "height": 300,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 2.25]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v*cos(u)", "y": "v*sin(u)", "z": "v*v", "u": [0, 6.2832], "v": [0, 1.5], "grid": 22, "color": "#5b8fd1"}] }
```

> **Figure (Table 1) — Hyperboloid of one sheet.** A single connected tube around the $z$-axis with a circular waist of radius 1 in the $xy$-plane; drawn as $x^2 + y^2 - z^2 = 1$.

```plot
{ "type": "3d", "title": "Table 1 — Hyperboloid of one sheet", "width": 340, "height": 300,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-1.5, 1.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "cosh(v)*cos(u)", "y": "cosh(v)*sin(u)", "z": "sinh(v)", "u": [0, 6.2832], "v": [-1.2, 1.2], "grid": 22, "color": "#5b8fd1"}] }
```

> **Figure (Table 1) — Hyperbolic paraboloid ($c < 0$).** A saddle through the origin: with $c = -1$ the equation is $z = y^2 - x^2$, rising along the $y$-axis and falling along the $x$-axis.

```plot
{ "type": "3d", "title": "Table 1 — Hyperbolic paraboloid (c < 0)", "width": 340, "height": 300,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-2.25, 2.25]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "y*y - x*x", "x": [-1.5, 1.5], "y": [-1.5, 1.5], "grid": 20, "color": "#5b8fd1"}] }
```

> **Figure (Table 1) — Hyperboloid of two sheets.** Two separate cups, one opening upward from $(0, 0, 1)$ and one opening downward from $(0, 0, -1)$, with nothing between $z = -1$ and $z = 1$; drawn as $-x^2 - y^2 + z^2 = 1$.

```plot
{ "type": "3d", "title": "Table 1 — Hyperboloid of two sheets", "width": 340, "height": 300,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-2.5, 2.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "sinh(v)*cos(u)", "y": "sinh(v)*sin(u)", "z": "cosh(v)", "u": [0, 6.2832], "v": [0, 1.5], "grid": 20, "color": "#5b8fd1"},
                    {"x": "sinh(v)*cos(u)", "y": "sinh(v)*sin(u)", "z": "-cosh(v)", "u": [0, 6.2832], "v": [0, 1.5], "grid": 20, "color": "#5b8fd1"}] }
```

Two quick memory aids. The cone is the "boundary" between the two hyperboloids: replace the $1$ on the right of either hyperboloid by $0$ and you get the cone, and the hyperboloids hug the cone asymptotically far from the origin, just as hyperbolas hug their asymptotes. And the hyperboloid of one sheet versus two sheets: one sheet means a *single* negative term (you can always walk around the waist), two sheets means *two* negative terms (a forbidden slab separates the pieces).

Stewart's TEC modules 12.6A and 12.6B let you watch the traces assemble a surface and see how changing $a$, $b$, $c$ stretches each shape.

---

## Recognising quadrics that are scaled, turned or shifted

### Example 7 — A hyperboloid along the $y$-axis

Identify and sketch the surface $4x^2 - y^2 + 2z^2 + 4 = 0$.

*Solution.* The constant term is $+4$ on the left; move it across and divide by $-4$ so that the right side is $1$:

$$-x^2 + \frac{y^2}{4} - \frac{z^2}{2} = 1.$$

All three variables are squared, the right side is $1$, and there are **two** minus signs, so by Table 1 this is a **hyperboloid of two sheets**. The variable with the plus sign is $y$, so the axis is the $y$-axis rather than the $z$-axis.

Check this with traces. In the $xy$-plane ($z = 0$) and the $yz$-plane ($x = 0$) the traces are hyperbolas:

$$-x^2 + \frac{y^2}{4} = 1, \quad z = 0 \qquad\text{and}\qquad \frac{y^2}{4} - \frac{z^2}{2} = 1, \quad x = 0.$$

In the $xz$-plane ($y = 0$) we would need $-x^2 - z^2/2 = 1$, impossible since the left side is $\le 0$: there is no trace there. More generally, in the plane $y = k$,

$$x^2 + \frac{z^2}{2} = \frac{k^2}{4} - 1, \qquad y = k,$$

which has points only when $k^2/4 \ge 1$. For $|k| > 2$ the right side is positive, and dividing by it shows the trace is the ellipse

$$\frac{x^2}{\dfrac{k^2}{4} - 1} + \frac{z^2}{2\left(\dfrac{k^2}{4} - 1\right)} = 1, \qquad y = k,$$

with semi-axes $\sqrt{k^2/4 - 1}$ (along $x$) and $\sqrt{2(k^2/4 - 1)}$ (along $z$). At $k = \pm 2$ the ellipse shrinks to the vertex $(0, \pm 2, 0)$. So the surface has two pieces, one for $y \ge 2$ and one for $y \le -2$, each a cup opening away from the origin along the $y$-axis.

> **Figure 10 — $4x^2 - y^2 + 2z^2 + 4 = 0$.** A hyperboloid of two sheets with axis the $y$-axis: one cup with vertex $(0, 2, 0)$ opening toward $+y$, another with vertex $(0, -2, 0)$ opening toward $-y$; the slab $-2 < y < 2$ is empty. The cross-sections $y = k$ are ellipses, slightly longer in the $z$-direction than in the $x$-direction.

```plot
{ "type": "3d", "title": "Figure 10 — 4x² − y² + 2z² + 4 = 0", "width": 480, "height": 380,
  "box": {"x": [-3, 3], "y": [-5, 5], "z": [-3, 3]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "sinh(v)*cos(u)", "y": "2*cosh(v)", "z": "1.4142*sinh(v)*sin(u)", "u": [0, 6.2832], "v": [0, 1.5], "grid": 22, "color": "#5b8fd1"},
                    {"x": "sinh(v)*cos(u)", "y": "-2*cosh(v)", "z": "1.4142*sinh(v)*sin(u)", "u": [0, 6.2832], "v": [0, 1.5], "grid": 22, "color": "#5b8fd1"}],
  "points3d": [{"at": [0, 2, 0], "label": "(0, 2, 0)"}, {"at": [0, -2, 0], "label": "(0, −2, 0)"}] }
```

The lesson: do not memorise "the axis is $z$". Normalise the equation to have $1$ on the right, then let the *signs* tell you the type and the *odd one out* tell you the axis.

### Example 8 — A shifted elliptic paraboloid

Classify the quadric surface $x^2 + 2z^2 - 6x - y + 10 = 0$.

*Solution.* Only $y$ appears to the first power, so we expect a paraboloid with axis parallel to the $y$-axis. Complete the square in $x$: $x^2 - 6x = (x - 3)^2 - 9$. Then

$$(x - 3)^2 - 9 + 2z^2 - y + 10 = 0 \quad\Longrightarrow\quad y - 1 = (x - 3)^2 + 2z^2.$$

Compare with the elliptic paraboloid $z/c = x^2/a^2 + y^2/b^2$ of Table 1, with the roles of the letters changed and the origin moved: the squares $(x - 3)^2$ and $2z^2$ have the same sign, so the surface is an **elliptic paraboloid**. Its axis is the line parallel to the $y$-axis through $x = 3$, $z = 0$, and its vertex (where both squares vanish) is $(3, 1, 0)$.

In the plane $y = k$ with $k > 1$ the trace is the ellipse

$$(x - 3)^2 + 2z^2 = k - 1, \qquad y = k,$$

and for $k < 1$ there is no trace, so the bowl opens toward increasing $y$. In the $xy$-plane ($z = 0$) the trace is the parabola $y = 1 + (x - 3)^2$.

> **Figure 11 — $x^2 + 2z^2 - 6x - y + 10 = 0$.** An elliptic paraboloid lying on its side: its vertex is at $(3, 1, 0)$ and it opens in the $+y$ direction; cross-sections $y = k$ are ellipses centred on the line $x = 3$, $z = 0$, narrower in $z$ than in $x$.

```plot
{ "type": "3d", "title": "Figure 11 — y − 1 = (x − 3)² + 2z²", "width": 480, "height": 380,
  "box": {"x": [0, 6], "y": [0, 6], "z": [-2, 2]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "3 + v*cos(u)", "y": "1 + v*v", "z": "0.7071*v*sin(u)", "u": [0, 6.2832], "v": [0, 2.2], "grid": 22, "color": "#5b8fd1"}],
  "curves3d": [{"x": "3 + t", "y": "1 + t*t", "z": "0", "t": [-2.2, 2.2], "color": "#24603a"}],
  "points3d": [{"at": [3, 1, 0], "label": "(3, 1, 0)"}] }
```

Completing the square here is exactly the move you made for spheres in Section 12.1 and for conics in Section 10.5: it is a translation of the origin to the "centre" (or vertex) of the surface. Once the square is complete, the classification is pure sign reading.

---

## Applications of quadric surfaces

Quadric surfaces are everywhere once you look for them.

- **The earth.** A sphere is the usual first model of the earth, but the planet's rotation flattens it at the poles, and an ellipsoid fits much better. The WGS-84 model used by GPS is an ellipsoid (see Exercise 47).
- **Paraboloid reflectors.** Rotating a parabola about its axis gives a **circular paraboloid**. Every incoming ray parallel to the axis reflects through the focus (Problem 18 on p. 268 explains why), so a paraboloid collects weak signals from far away and concentrates them at a receiver. Radio telescopes, satellite dishes and parabolic microphones all use this; car headlights use it in reverse.
- **Cooling towers.** Cooling towers of power stations are usually built as **hyperboloids of one sheet**. The shape is strong and, as Exercise 49's discussion explains, it is a *ruled surface*: it can be built entirely from straight beams.
- **Gears.** Pairs of hyperboloids can transmit rotation between two skew axes (hyperboloidal gears); the cogs lie along the straight generating lines of the hyperboloids.

> **Figure (p. 810, left) — A satellite dish.** A photograph of a large dish antenna. Its bowl is a circular paraboloid; signals arriving parallel to its axis are reflected to the receiver mounted at the focus.

> **Figure (p. 810, middle) — Cooling towers.** A photograph of nuclear-power-station cooling towers, each with the waisted profile of a hyperboloid of one sheet.

> **Figure (p. 810, right) — Hyperboloids produce gear transmission.** A drawing of two hyperboloids of one sheet in contact along a common straight line, each made visible by its family of straight generating lines; turning one about its axis turns the other about a skew axis. Below, one such hyperboloid, $x^2 + y^2 - z^2 = 1$, drawn only by its straight rulings $(\cos\alpha - t\sin\alpha,\ \sin\alpha + t\cos\alpha,\ t)$ for twelve values of the angle $\alpha$.

```plot
{ "type": "3d", "title": "A hyperboloid of one sheet made of straight lines", "width": 420, "height": 380,
  "box": {"x": [-2.3, 2.3], "y": [-2.3, 2.3], "z": [-2, 2]}, "axesLabels": ["x", "y", "z"],
  "curves3d": [
    {"x": "cos(0) - t*sin(0)", "y": "sin(0) + t*cos(0)", "z": "t", "t": [-2, 2], "color": "#1f6fb2"},
    {"x": "cos(0.5236) - t*sin(0.5236)", "y": "sin(0.5236) + t*cos(0.5236)", "z": "t", "t": [-2, 2], "color": "#1f6fb2"},
    {"x": "cos(1.0472) - t*sin(1.0472)", "y": "sin(1.0472) + t*cos(1.0472)", "z": "t", "t": [-2, 2], "color": "#1f6fb2"},
    {"x": "cos(1.5708) - t*sin(1.5708)", "y": "sin(1.5708) + t*cos(1.5708)", "z": "t", "t": [-2, 2], "color": "#1f6fb2"},
    {"x": "cos(2.0944) - t*sin(2.0944)", "y": "sin(2.0944) + t*cos(2.0944)", "z": "t", "t": [-2, 2], "color": "#1f6fb2"},
    {"x": "cos(2.618) - t*sin(2.618)", "y": "sin(2.618) + t*cos(2.618)", "z": "t", "t": [-2, 2], "color": "#1f6fb2"},
    {"x": "cos(3.1416) - t*sin(3.1416)", "y": "sin(3.1416) + t*cos(3.1416)", "z": "t", "t": [-2, 2], "color": "#1f6fb2"},
    {"x": "cos(3.6652) - t*sin(3.6652)", "y": "sin(3.6652) + t*cos(3.6652)", "z": "t", "t": [-2, 2], "color": "#1f6fb2"},
    {"x": "cos(4.1888) - t*sin(4.1888)", "y": "sin(4.1888) + t*cos(4.1888)", "z": "t", "t": [-2, 2], "color": "#1f6fb2"},
    {"x": "cos(4.7124) - t*sin(4.7124)", "y": "sin(4.7124) + t*cos(4.7124)", "z": "t", "t": [-2, 2], "color": "#1f6fb2"},
    {"x": "cos(5.236) - t*sin(5.236)", "y": "sin(5.236) + t*cos(5.236)", "z": "t", "t": [-2, 2], "color": "#1f6fb2"},
    {"x": "cos(5.7596) - t*sin(5.7596)", "y": "sin(5.7596) + t*cos(5.7596)", "z": "t", "t": [-2, 2], "color": "#1f6fb2"},
    {"x": "cos(t)", "y": "sin(t)", "z": "0", "t": [0, 6.2832], "color": "#24603a"}] }
```

You can check that each of those lines lies on the surface: with $x = \cos\alpha - t\sin\alpha$ and $y = \sin\alpha + t\cos\alpha$ (here $\alpha$ is the fixed angle that picks the line and $t$ is the parameter along it, which is also the height $z$),

$$x^2 + y^2 = (\cos^2\alpha + \sin^2\alpha) + t^2(\sin^2\alpha + \cos^2\alpha) + 2t(-\cos\alpha\sin\alpha + \sin\alpha\cos\alpha) = 1 + t^2 = 1 + z^2.$$

So straight steel beams, tilted the same way and spaced around a circle, really do build a curved tower.

---

*End of Unit 2 of Section 12.6. The exercises follow in Unit 3.*
