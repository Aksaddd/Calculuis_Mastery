# Section 16.1 — Vector Fields

*Covers pp. 1026–1029 of the book (PDF pp. 1054–1057): the Chapter 16 opener and the first half of Section 16.1. This unit defines vector fields in the plane and in space, shows how to picture them, and works Examples 1–2.*

---

## Chapter 16 opener — Vector Calculus

> **Chapter opener figure — Parametric surfaces.** A full-page photograph-style rendering of several strange, twisted surfaces produced from parametric equations (the kind of object you will meet in Section 16.6). It is decorative, so there is nothing to plot; the point is that the calculus of this chapter lives on curves and surfaces, not just on intervals and flat regions.

The whole chapter is about one new kind of object: a **vector field**, a function that attaches a vector to every point of a region. Once you have that object, two new integrals follow naturally:

- **Line integrals** (Section 16.2): add up a vector field along a curve. Physically: the *work* a force field does on an object that travels the curve.
- **Surface integrals** (Section 16.7): add up a vector field across a surface. Physically: the *flux*, the rate at which a fluid passes through the surface.

The climax of the chapter is that these integrals are tied to the single, double and triple integrals you already know by three higher-dimensional versions of the Fundamental Theorem of Calculus: **Green's Theorem** (16.4), **Stokes' Theorem** (16.8) and the **Divergence Theorem** (16.9). Keep the one-variable FTC in mind as the template: "integral of a derivative over a region = values of the function on the boundary of the region." Every big theorem of this chapter has that shape.

---

## 16.1 Vector Fields — what they are

Think of a weather map. At each location in the air there is a wind: it has a speed and a direction, so it is a vector. Attach that vector to the point where it is measured, do this everywhere, and you have a **velocity vector field**.

> **Figure 1 — Velocity vector fields showing San Francisco Bay wind patterns.** Two satellite-style maps of the Bay Area (water in blue, land in dark relief) covered with a regular grid of short arrows giving wind speed and direction about 10 m above the surface. (a) 12:00 AM, February 20, 2007: most arrows point roughly the same way across the region, with longer (yellow and red) arrows over open water. (b) 2:00 PM, February 21, 2007: a markedly different pattern, with long arrows sweeping in from the ocean side. The two panels make the point that a real velocity field can change completely from one day to the next. (Map data; not drawable as a plot.)

Two more velocity fields, one from oceanography and one from aerodynamics:

> **Figure 2 — Velocity vector fields.** (a) Ocean currents off the coast of Nova Scotia: a map with the green land mass of Nova Scotia at the upper left and many small blue arrows over the sea showing the direction and strength of the surface current, swirling in eddies offshore. (b) Airflow past an inclined airfoil: a wind-tunnel photograph (credited Werlé 1974) of a wing section tilted slightly upward, with streaks of smoke flowing past it from left to right; overlaid red arrows show the air velocity, longer above the wing than below it. (Photographs; not drawable.)

A second family of examples is **force fields**: at each point you record the force that would act on a test object placed there. The gravitational field of Example 4 (next unit) is the model case.

Formally: a vector field has a domain consisting of *points* (in $\mathbb{R}^2$ or $\mathbb{R}^3$) and a range consisting of *vectors* (in $V_2$ or $V_3$). Notice the difference from Chapter 13, where vector functions took a *number* $t$ and returned a vector, and from Chapter 14, where functions took a point and returned a *number*.

> **Definition 1 (Vector field on $\mathbb{R}^2$).** Let $D$ be a set in $\mathbb{R}^2$ (a plane region). A **vector field on $\mathbb{R}^2$** is a function $\mathbf{F}$ that assigns to each point $(x, y)$ in $D$ a two-dimensional vector $\mathbf{F}(x, y)$.

### Picturing a vector field

The standard picture: at a point $(x, y)$, draw the arrow for $\mathbf{F}(x, y)$ *with its tail at $(x, y)$*. You cannot do this at every point, so you pick a representative sample, enough to get an impression of the pattern.

> **Figure 3 — Vector field on $\mathbb{R}^2$.** The $xy$-plane with a handful of arrows starting at scattered points. One of them is labelled: its tail sits at the point $(x, y)$ and its head is labelled $\mathbf{F}(x, y)$. The other arrows point in assorted directions with assorted lengths, which is all a general vector field promises.

```plot
{ "title": "Figure 3 — Vector field on R²", "width": 420, "height": 300, "xRange": [-3, 4], "yRange": [-2.5, 3],
  "xLabel": "x", "yLabel": "y",
  "arrows": [
    {"from": [1.6, 1.2], "to": [2.6, 2.4], "color": "#d6286f", "label": "F(x, y)"},
    {"from": [-2, 2], "to": [-1.2, 2.5], "color": "#d6286f"},
    {"from": [-2.3, 0.6], "to": [-1.6, -0.3], "color": "#d6286f"},
    {"from": [-0.8, -1.5], "to": [-1.7, -2.1], "color": "#d6286f"},
    {"from": [2.2, -1.2], "to": [3.4, -0.9], "color": "#d6286f"},
    {"from": [0.5, 2.4], "to": [0.1, 1.6], "color": "#d6286f"}
  ],
  "points": [{"x": 1.6, "y": 1.2, "label": "(x, y)"}] }
```

Since $\mathbf{F}(x, y)$ is a two-dimensional vector, it has two components, each of which depends on $(x, y)$. Name them $P$ and $Q$:

$$\mathbf{F}(x, y) = P(x, y)\,\mathbf{i} + Q(x, y)\,\mathbf{j} = \langle P(x, y),\, Q(x, y)\rangle$$

or, for short,

$$\mathbf{F} = P\,\mathbf{i} + Q\,\mathbf{j}.$$

Here $P$ is the horizontal ($\mathbf{i}$) component, $Q$ is the vertical ($\mathbf{j}$) component, and $\mathbf{i} = \langle 1, 0\rangle$, $\mathbf{j} = \langle 0, 1\rangle$ are the standard unit vectors. $P$ and $Q$ are ordinary real-valued functions of two variables; to contrast them with vector fields they are sometimes called **scalar fields**. Everything you learned in Chapter 14 (partial derivatives, continuity, gradients) applies to $P$ and $Q$ separately. This notation $P, Q$ (and $R$ below) will be used for the rest of the chapter, so get comfortable with it now.

> **Definition 2 (Vector field on $\mathbb{R}^3$).** Let $E$ be a subset of $\mathbb{R}^3$. A **vector field on $\mathbb{R}^3$** is a function $\mathbf{F}$ that assigns to each point $(x, y, z)$ in $E$ a three-dimensional vector $\mathbf{F}(x, y, z)$.

> **Figure 4 — Vector field on $\mathbb{R}^3$.** Three-dimensional axes ($x$ toward the viewer, $y$ to the right, $z$ up) with a few arrows attached at points in space; one is labelled, with tail at $(x, y, z)$ and head $\mathbf{F}(x, y, z)$, and a dashed box helps locate the point.

```plot
{ "type": "3d", "title": "Figure 4 — Vector field on R³", "width": 420, "height": 340,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 3]}, "axesLabels": ["x", "y", "z"],
  "points3d": [{"at": [1.5, 1.2, 1.4], "label": "(x, y, z)"}],
  "vectors3d": [
    {"from": [1.5, 1.2, 1.4], "to": [1.2, 2.2, 2.6], "color": "#d6286f", "label": "F(x, y, z)"},
    {"from": [2.5, 0.5, 0.6], "to": [2.4, 1.2, 0.2], "color": "#d6286f"},
    {"from": [0.6, 2.4, 0.8], "to": [0.2, 2.9, 1.5], "color": "#d6286f"},
    {"from": [2.2, 2.4, 2.2], "to": [2.9, 2.6, 2.7], "color": "#d6286f"}
  ] }
```

In components, a field on $\mathbb{R}^3$ needs three scalar functions $P$, $Q$, $R$:

$$\mathbf{F}(x, y, z) = P(x, y, z)\,\mathbf{i} + Q(x, y, z)\,\mathbf{j} + R(x, y, z)\,\mathbf{k}$$

where $P, Q, R$ are the $\mathbf{i}$-, $\mathbf{j}$- and $\mathbf{k}$-components and $\mathbf{k} = \langle 0, 0, 1\rangle$.

**Continuity.** Exactly as for the vector functions of Section 13.1, a vector field is continuous precisely when each component function is continuous. So you never need a new continuity test: check $P$, $Q$, $R$ one at a time.

**Vector notation for points.** It is often convenient to identify the point $(x, y, z)$ with its position vector $\mathbf{x} = \langle x, y, z\rangle$ and write $\mathbf{F}(\mathbf{x})$ instead of $\mathbf{F}(x, y, z)$. Then $\mathbf{F}$ is a machine that eats a vector $\mathbf{x}$ and returns a vector $\mathbf{F}(\mathbf{x})$. This shorthand makes physical laws (gravity, Coulomb) very compact, as you will see in Examples 4 and 5. Careful: boldface $\mathbf{x}$ is a vector, plain $x$ is its first coordinate.

### Example 1 — The rotation field $-y\,\mathbf{i} + x\,\mathbf{j}$

A vector field on $\mathbb{R}^2$ is defined by $\mathbf{F}(x, y) = -y\,\mathbf{i} + x\,\mathbf{j}$. Describe $\mathbf{F}$ by sketching some of the vectors $\mathbf{F}(x, y)$ as in Figure 3.

*Solution.* Evaluate $\mathbf{F}$ at sample points and draw each output with its tail at the input.

- At $(1, 0)$: $\mathbf{F}(1, 0) = -0\,\mathbf{i} + 1\,\mathbf{j} = \mathbf{j} = \langle 0, 1\rangle$. So draw a unit arrow pointing straight up, starting at $(1, 0)$.
- At $(0, 1)$: $\mathbf{F}(0, 1) = -1\,\mathbf{i} + 0\,\mathbf{j} = -\mathbf{i} = \langle -1, 0\rangle$. Draw a unit arrow pointing left, starting at $(0, 1)$.

Continuing in the same way gives the table below (each entry is $\langle -y, x\rangle$: swap the coordinates and negate the new first one).

**Table — Sample values of $\mathbf{F}(x, y) = \langle -y, x\rangle$**

| $(x, y)$ | $\mathbf{F}(x, y)$ | $(x, y)$ | $\mathbf{F}(x, y)$ |
|---|---|---|---|
| $(1, 0)$ | $\langle 0, 1\rangle$ | $(-1, 0)$ | $\langle 0, -1\rangle$ |
| $(2, 2)$ | $\langle -2, 2\rangle$ | $(-2, -2)$ | $\langle 2, -2\rangle$ |
| $(3, 0)$ | $\langle 0, 3\rangle$ | $(-3, 0)$ | $\langle 0, -3\rangle$ |
| $(0, 1)$ | $\langle -1, 0\rangle$ | $(0, -1)$ | $\langle 1, 0\rangle$ |
| $(-2, 2)$ | $\langle -2, -2\rangle$ | $(2, -2)$ | $\langle 2, 2\rangle$ |
| $(0, 3)$ | $\langle -3, 0\rangle$ | $(0, -3)$ | $\langle 3, 0\rangle$ |

> **Figure 5 — $\mathbf{F}(x, y) = -y\,\mathbf{i} + x\,\mathbf{j}$.** The twelve vectors of the table drawn at true length with tails at their base points. They circle the origin counterclockwise: short arrows on the circle of radius 1, longer arrows of length $2\sqrt{2}$ at $(\pm 2, \pm 2)$, and arrows of length 3 on the circle of radius 3. Labels mark $\mathbf{F}(1, 0)$, $\mathbf{F}(2, 2)$ and $\mathbf{F}(0, 3)$.

```plot
{ "title": "Figure 5 — F(x, y) = −y i + x j", "width": 460, "height": 440, "xRange": [-5.5, 5.5], "yRange": [-5.5, 5.5],
  "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#c9c6b8", "width": 1},
             {"param": {"x": "3*cos(t)", "y": "3*sin(t)"}, "t": [0, 6.2832], "color": "#c9c6b8", "width": 1},
             {"param": {"x": "2.828*cos(t)", "y": "2.828*sin(t)"}, "t": [0, 6.2832], "color": "#c9c6b8", "width": 1}],
  "arrows": [
    {"from": [1, 0], "to": [1, 1], "color": "#d6286f", "label": "F(1, 0)"},
    {"from": [-1, 0], "to": [-1, -1], "color": "#d6286f"},
    {"from": [2, 2], "to": [0, 4], "color": "#d6286f", "label": "F(2, 2)"},
    {"from": [-2, -2], "to": [0, -4], "color": "#d6286f"},
    {"from": [3, 0], "to": [3, 3], "color": "#d6286f"},
    {"from": [-3, 0], "to": [-3, -3], "color": "#d6286f"},
    {"from": [0, 1], "to": [-1, 1], "color": "#d6286f"},
    {"from": [0, -1], "to": [1, -1], "color": "#d6286f"},
    {"from": [-2, 2], "to": [-4, 0], "color": "#d6286f"},
    {"from": [2, -2], "to": [4, 0], "color": "#d6286f"},
    {"from": [0, 3], "to": [-3, 3], "color": "#d6286f", "label": "F(0, 3)", "labelDx": -40},
    {"from": [0, -3], "to": [3, -3], "color": "#d6286f"}
  ] }
```

From the picture, every arrow seems to be tangent to a circle centred at the origin. To confirm this, take the dot product of the position vector $\mathbf{x} = x\,\mathbf{i} + y\,\mathbf{j}$ with $\mathbf{F}(\mathbf{x}) = \mathbf{F}(x, y)$:

$$\mathbf{x} \cdot \mathbf{F}(\mathbf{x}) = (x\,\mathbf{i} + y\,\mathbf{j}) \cdot (-y\,\mathbf{i} + x\,\mathbf{j}) = -xy + yx = 0.$$

A zero dot product means the vectors are perpendicular. So $\mathbf{F}(x, y)$ is perpendicular to the radius $\langle x, y\rangle$, and a vector perpendicular to the radius of a circle is tangent to that circle. The circle in question has centre the origin and radius $|\mathbf{x}| = \sqrt{x^2 + y^2}$.

Also,

$$|\mathbf{F}(x, y)| = \sqrt{(-y)^2 + x^2} = \sqrt{x^2 + y^2} = |\mathbf{x}|,$$

so the length of each arrow equals the radius of the circle it is tangent to: arrows grow linearly as you move away from the origin. $\blacksquare$

**Commentary.** This is the velocity field of a rigid wheel spinning counterclockwise with angular speed 1: a point at distance $r$ from the axle moves at speed $r$, tangent to its circle. Memorise it; $\langle -y, x\rangle$ reappears all through the chapter (it is the standard example of a field that is *not* a gradient, and Green's Theorem uses it to compute areas). The trick used here (dot with $\mathbf{x}$ to test for tangency to circles, take the norm to measure strength) is the quickest way to read any rotational field.

### Computer plots

A CAS can plot hundreds of arrows, which gives a far better impression than a hand sketch. To keep the picture readable, the software *rescales* all arrows by a common factor: lengths stay proportional to the true magnitudes, but none is so long that it crashes into its neighbours. The plots below use the same convention (each arrow is scaled relative to the longest one).

> **Figure 6 — $\mathbf{F}(x, y) = \langle -y, x\rangle$.** Computer plot of the field of Example 1 on $-5 \le x \le 5$, $-5 \le y \le 5$: arrows circulate counterclockwise about the origin, tiny near the centre and longest at the corners.

```plot
{ "title": "Figure 6 — F(x, y) = ⟨−y, x⟩", "width": 380, "height": 380, "xRange": [-5, 5], "yRange": [-5, 5], "xStep": 5, "yStep": 5,
  "field": {"dx": "-y", "dy": "x", "grid": [12, 12], "mode": "vector", "color": "#d6286f"} }
```

> **Figure 7 — $\mathbf{F}(x, y) = \langle y, \sin x\rangle$.** Computer plot on $-6 \le x \le 6$, $-6 \le y \le 6$. The horizontal component $y$ dominates far from the $x$-axis, so arrows point right in the upper half and left in the lower half, with only a gentle up-and-down wobble from $\sin x$; near the $x$-axis the arrows are short and nearly vertical, alternating up and down with $\sin x$.

```plot
{ "title": "Figure 7 — F(x, y) = ⟨y, sin x⟩", "width": 380, "height": 380, "xRange": [-6, 6], "yRange": [-6, 6], "xStep": 6, "yStep": 6,
  "field": {"dx": "y", "dy": "sin(x)", "grid": [14, 14], "mode": "vector", "color": "#d6286f"} }
```

> **Figure 8 — $\mathbf{F}(x, y) = \langle \ln(1 + y^2),\, \ln(1 + x^2)\rangle$.** Computer plot on $-5 \le x \le 5$, $-5 \le y \le 5$. Both components are $\ge 0$, so every arrow points into the first-quadrant directions (right, up, or up-and-right). Near the $y$-axis ($x \approx 0$) the arrows are almost horizontal; near the $x$-axis they are almost vertical; near the origin they shrink to nothing.

```plot
{ "title": "Figure 8 — F(x, y) = ⟨ln(1 + y²), ln(1 + x²)⟩", "width": 380, "height": 380, "xRange": [-5, 5], "yRange": [-5, 5], "xStep": 5, "yStep": 5,
  "field": {"dx": "log(1 + y*y)", "dy": "log(1 + x*x)", "grid": [12, 12], "mode": "vector", "color": "#d6286f"} }
```

**How to read such plots quickly.** Ask: (1) Where is $\mathbf{F} = \mathbf{0}$? (2) What are the signs of $P$ and $Q$ in each region (this fixes the quadrant each arrow points into)? (3) Does the field depend on only one variable (then it is constant along lines)? Those three questions alone settle most of the matching exercises at the end of the section.

### Example 2 — A vertical field in space

Sketch the vector field on $\mathbb{R}^3$ given by $\mathbf{F}(x, y, z) = z\,\mathbf{k}$.

*Solution.* Here $P = 0$, $Q = 0$, $R = z$. So every vector is a multiple of $\mathbf{k}$, i.e. vertical, and the multiple is the height $z$:

- above the $xy$-plane ($z > 0$) the vectors point **up**;
- below it ($z < 0$) they point **down**;
- on the $xy$-plane ($z = 0$) the field is $\mathbf{0}$;
- the length $|\mathbf{F}| = |z|$ grows with the distance from the $xy$-plane.

The field does not depend on $x$ or $y$ at all, so the picture is the same above every point of the plane. $\blacksquare$

> **Figure 9 — $\mathbf{F}(x, y, z) = z\,\mathbf{k}$.** Three-dimensional axes with columns of vertical arrows: above the $xy$-plane they point upward and get longer with height; below it they point downward, also getting longer with depth.

```plot
{ "type": "3d", "title": "Figure 9 — F(x, y, z) = z k", "width": 420, "height": 380,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-2, 2]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [
    {"from":[-1,-1,-1],"to":[-1,-1,-1.8],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,-0.5],"to":[-1,-1,-0.9],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,0.5],"to":[-1,-1,0.9],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,1],"to":[-1,-1,1.8],"color":"#d6286f","width":1.3},
    {"from":[-1,0,-1],"to":[-1,0,-1.8],"color":"#d6286f","width":1.3},
    {"from":[-1,0,-0.5],"to":[-1,0,-0.9],"color":"#d6286f","width":1.3},
    {"from":[-1,0,0.5],"to":[-1,0,0.9],"color":"#d6286f","width":1.3},
    {"from":[-1,0,1],"to":[-1,0,1.8],"color":"#d6286f","width":1.3},
    {"from":[-1,1,-1],"to":[-1,1,-1.8],"color":"#d6286f","width":1.3},
    {"from":[-1,1,-0.5],"to":[-1,1,-0.9],"color":"#d6286f","width":1.3},
    {"from":[-1,1,0.5],"to":[-1,1,0.9],"color":"#d6286f","width":1.3},
    {"from":[-1,1,1],"to":[-1,1,1.8],"color":"#d6286f","width":1.3},
    {"from":[0,-1,-1],"to":[0,-1,-1.8],"color":"#d6286f","width":1.3},
    {"from":[0,-1,-0.5],"to":[0,-1,-0.9],"color":"#d6286f","width":1.3},
    {"from":[0,-1,0.5],"to":[0,-1,0.9],"color":"#d6286f","width":1.3},
    {"from":[0,-1,1],"to":[0,-1,1.8],"color":"#d6286f","width":1.3},
    {"from":[0,0,-1],"to":[0,0,-1.8],"color":"#d6286f","width":1.3},
    {"from":[0,0,-0.5],"to":[0,0,-0.9],"color":"#d6286f","width":1.3},
    {"from":[0,0,0.5],"to":[0,0,0.9],"color":"#d6286f","width":1.3},
    {"from":[0,0,1],"to":[0,0,1.8],"color":"#d6286f","width":1.3},
    {"from":[0,1,-1],"to":[0,1,-1.8],"color":"#d6286f","width":1.3},
    {"from":[0,1,-0.5],"to":[0,1,-0.9],"color":"#d6286f","width":1.3},
    {"from":[0,1,0.5],"to":[0,1,0.9],"color":"#d6286f","width":1.3},
    {"from":[0,1,1],"to":[0,1,1.8],"color":"#d6286f","width":1.3},
    {"from":[1,-1,-1],"to":[1,-1,-1.8],"color":"#d6286f","width":1.3},
    {"from":[1,-1,-0.5],"to":[1,-1,-0.9],"color":"#d6286f","width":1.3},
    {"from":[1,-1,0.5],"to":[1,-1,0.9],"color":"#d6286f","width":1.3},
    {"from":[1,-1,1],"to":[1,-1,1.8],"color":"#d6286f","width":1.3},
    {"from":[1,0,-1],"to":[1,0,-1.8],"color":"#d6286f","width":1.3},
    {"from":[1,0,-0.5],"to":[1,0,-0.9],"color":"#d6286f","width":1.3},
    {"from":[1,0,0.5],"to":[1,0,0.9],"color":"#d6286f","width":1.3},
    {"from":[1,0,1],"to":[1,0,1.8],"color":"#d6286f","width":1.3},
    {"from":[1,1,-1],"to":[1,1,-1.8],"color":"#d6286f","width":1.3},
    {"from":[1,1,-0.5],"to":[1,1,-0.9],"color":"#d6286f","width":1.3},
    {"from":[1,1,0.5],"to":[1,1,0.9],"color":"#d6286f","width":1.3},
    {"from":[1,1,1],"to":[1,1,1.8],"color":"#d6286f","width":1.3}
  ] }
```

**Commentary.** You could draw this by hand only because the formula is so simple: one nonzero component, depending on one variable. A field like this is the velocity field of a fluid being stretched vertically away from the plane $z = 0$; in Section 16.5 you will see that its *divergence* is $1$ everywhere, i.e. it is "creating volume" at a constant rate.

---

*End of Unit 1 of Section 16.1. Unit 2 covers the computer-drawn 3D fields (Figures 10–12), velocity, gravitational and electric fields (Examples 3–5), gradient fields (Example 6) and conservative fields.*
