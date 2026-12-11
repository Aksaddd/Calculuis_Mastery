# Section 12.6 — Exercises

*Covers pp. 810–812 of the book (PDF pp. 838–840). Full set: Exercises 1–51. Stewart groups them by task; I keep his groupings and numbering, with the instructions summarised in my own words and the mathematics given in full.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Curves versus surfaces (Exercises 1–2)

**1.** (a) What does the equation $y = x^2$ describe as a curve in $\mathbb R^2$?
(b) What does the same equation describe as a surface in $\mathbb R^3$?
(c) What does $z = y^2$ describe?

**2.** (a) Sketch $y = e^x$ as a curve in $\mathbb R^2$.
(b) Sketch $y = e^x$ as a surface in $\mathbb R^3$.
(c) Describe and sketch the surface $z = e^y$.

---

## Describe and sketch (Exercises 3–8)

**3–8.** Describe the surface and sketch it.

**3.** $y^2 + 4z^2 = 4$

**4.** $z = 4 - x^2$

**5.** $x - y^2 = 0$

**6.** $yz = 4$

**7.** $z = \cos x$

**8.** $x^2 - y^2 = 1$

---

## Changing the signs of a hyperboloid (Exercises 9–10)

**9.** `[HINT]` (a) Find the traces of the quadric surface $x^2 + y^2 - z^2 = 1$, identify them, and explain why its graph looks like the hyperboloid of one sheet in Table 1.
(b) How does the graph change if the equation becomes $x^2 - y^2 + z^2 = 1$?
(c) And if the equation becomes $x^2 + y^2 + 2y - z^2 = 0$?

**10.** (a) Find and identify the traces of $-x^2 - y^2 + z^2 = 1$, and explain why its graph looks like the hyperboloid of two sheets in Table 1.
(b) What happens to the graph if the equation is changed to $x^2 - y^2 - z^2 = 1$? Sketch the new graph.

---

## Sketch by traces and identify (Exercises 11–20)

**11–20.** Use traces to sketch the surface and identify it.

**11.** $x = y^2 + 4z^2$

**12.** $9x^2 - y^2 + z^2 = 0$

**13.** $x^2 = y^2 + 4z^2$

**14.** $25x^2 + 4y^2 + z^2 = 100$

**15.** $-x^2 + 4y^2 - z^2 = 4$

**16.** $4x^2 + 9y^2 + z = 0$

**17.** $36x^2 + y^2 + 36z^2 = 36$

**18.** $4x^2 - 16y^2 + z^2 = 16$

**19.** `[HINT]` $y = z^2 - x^2$

**20.** $x = y^2 - z^2$

---

## Matching equations to graphs (Exercises 21–28)

**21–28.** Match each equation with one of the graphs I–VIII below, and justify each choice.

**21.** $x^2 + 4y^2 + 9z^2 = 1$

**22.** $9x^2 + 4y^2 + z^2 = 1$

**23.** $x^2 - y^2 + z^2 = 1$

**24.** $-x^2 + y^2 - z^2 = 1$

**25.** $y = 2x^2 + z^2$

**26.** $y^2 = x^2 + 2z^2$

**27.** $x^2 + 2z^2 = 1$

**28.** $y = x^2 - z^2$

> **Figure (graphs I–VIII for Exercises 21–28).** Eight computer-drawn surfaces, each with the $x$-axis toward the viewer, the $y$-axis to the right and the $z$-axis up. I: a double cone whose two nappes meet at the origin and open along the $y$-axis. II: a waisted tube (one-sheet hyperboloid) around the $y$-axis. III: two separate cups opening away from each other along the $y$-axis. IV: a closed oval, longest in the $z$-direction. V: a saddle-shaped sheet. VI: a bowl lying on its side, opening toward $+y$. VII: a closed oval, longest in the $x$-direction. VIII: an elliptical cylinder whose rulings run parallel to the $y$-axis.

```plot
{ "type": "3d", "title": "I", "width": 300, "height": 260,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [-1.5, 1.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "v*cos(u)", "y": "v", "z": "0.7071*v*sin(u)", "u": [0, 6.2832], "v": [-1.5, 1.5], "grid": 20, "color": "#5b8fd1"}] }
```

```plot
{ "type": "3d", "title": "II", "width": 300, "height": 260,
  "box": {"x": [-2, 2], "y": [-1.5, 1.5], "z": [-2, 2]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "cosh(v)*cos(u)", "y": "sinh(v)", "z": "cosh(v)*sin(u)", "u": [0, 6.2832], "v": [-1.2, 1.2], "grid": 20, "color": "#5b8fd1"}] }
```

```plot
{ "type": "3d", "title": "III", "width": 300, "height": 260,
  "box": {"x": [-2, 2], "y": [-2.5, 2.5], "z": [-2, 2]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "sinh(v)*cos(u)", "y": "cosh(v)", "z": "sinh(v)*sin(u)", "u": [0, 6.2832], "v": [0, 1.4], "grid": 20, "color": "#5b8fd1"},
                    {"x": "sinh(v)*cos(u)", "y": "-cosh(v)", "z": "sinh(v)*sin(u)", "u": [0, 6.2832], "v": [0, 1.4], "grid": 20, "color": "#5b8fd1"}] }
```

```plot
{ "type": "3d", "title": "IV", "width": 300, "height": 260, "aspect": "equal",
  "box": {"x": [-1.1, 1.1], "y": [-1.1, 1.1], "z": [-1.1, 1.1]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "0.3333*sin(v)*cos(u)", "y": "0.5*sin(v)*sin(u)", "z": "cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 20, "color": "#5b8fd1"}] }
```

```plot
{ "type": "3d", "title": "V", "width": 300, "height": 260,
  "box": {"x": [-1.5, 1.5], "y": [-2.25, 2.25], "z": [-1.5, 1.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "u", "y": "u*u - v*v", "z": "v", "u": [-1.5, 1.5], "v": [-1.5, 1.5], "grid": 20, "color": "#5b8fd1"}] }
```

```plot
{ "type": "3d", "title": "VI", "width": 300, "height": 260,
  "box": {"x": [-1.5, 1.5], "y": [0, 2.5], "z": [-1.5, 1.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "0.7071*v*cos(u)", "y": "v*v", "z": "v*sin(u)", "u": [0, 6.2832], "v": [0, 1.5], "grid": 20, "color": "#5b8fd1"}] }
```

```plot
{ "type": "3d", "title": "VII", "width": 300, "height": 260, "aspect": "equal",
  "box": {"x": [-1.1, 1.1], "y": [-1.1, 1.1], "z": [-1.1, 1.1]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "sin(v)*cos(u)", "y": "0.5*sin(v)*sin(u)", "z": "0.3333*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 20, "color": "#5b8fd1"}] }
```

```plot
{ "type": "3d", "title": "VIII", "width": 300, "height": 260,
  "box": {"x": [-1.5, 1.5], "y": [-2, 2], "z": [-1.5, 1.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "cos(u)", "y": "v", "z": "0.7071*sin(u)", "u": [0, 6.2832], "v": [-2, 2], "grid": 20, "color": "#5b8fd1"}] }
```

---

## Standard form, classify, sketch (Exercises 29–36)

**29–36.** Bring the equation to one of the standard forms, classify the surface, and sketch it.

**29.** $z^2 = 4x^2 + 9y^2 + 36$

**30.** $x^2 = 2y^2 + 3z^2$

**31.** $x = 2y^2 + 3z^2$

**32.** $4x - y^2 + 4z^2 = 0$

**33.** $4x^2 + y^2 + 4z^2 - 4y - 24z + 36 = 0$

**34.** $4y^2 + z^2 - x - 16y - 4z + 20 = 0$

**35.** $x^2 - y^2 + z^2 - 4x - 2y - 2z + 4 = 0$

**36.** $x^2 - y^2 + z^2 - 2x + 2y + 4z + 2 = 0$

---

## Graphing with software (Exercises 37–40)

**37–40.** `[GRAPH]` Graph the surface with three-dimensional graphing software. Try different viewpoints and different domains for the variables until the picture shows the surface well.

**37.** $-4x^2 - y^2 + z^2 = 1$

**38.** $x^2 - y^2 - z = 0$

**39.** $-4x^2 - y^2 + z^2 = 0$

**40.** $x^2 - 6x + 4y^2 - z = 0$

---

## Regions, surfaces of revolution, loci, models (Exercises 41–51)

**41.** Sketch the region bounded by the surfaces $z = \sqrt{x^2 + y^2}$ and $x^2 + y^2 = 1$ for $1 \le z \le 2$.

**42.** Sketch the region bounded by the paraboloids $z = x^2 + y^2$ and $z = 2 - x^2 - y^2$.

**43.** Find an equation of the surface formed by rotating the parabola $y = x^2$ about the $y$-axis.

**44.** Find an equation of the surface formed by rotating the line $x = 3y$ about the $x$-axis.

**45.** Find an equation of the surface made of all points equidistant from the point $(-1, 0, 0)$ and the plane $x = 1$, and identify the surface.

**46.** Find an equation of the surface made of all points $P$ whose distance to the $x$-axis is twice their distance to the $yz$-plane, and identify the surface.

**47.** *(The WGS-84 earth model.)* Instead of a sphere, the World Geodetic System of 1984 models the earth's surface as an ellipsoid centred at the origin with the north pole on the positive $z$-axis. The centre-to-pole distance is $6356.523$ km and the centre-to-equator distance is $6378.137$ km.
(a) Write an equation of the earth's surface in this model.
(b) Curves of equal latitude are the traces in the planes $z = k$. What shape are they?
(c) Meridians (curves of equal longitude) are the traces in planes $y = mx$. What shape are they?

**48.** *(Cooling tower.)* A cooling tower is to be built in the shape of a hyperboloid of one sheet (compare the photograph on p. 810). Its base has diameter $280$ m, and its narrowest diameter, $200$ m, occurs $500$ m above the base. Find an equation for the tower.

**49.** Suppose the point $(a, b, c)$ lies on the hyperbolic paraboloid $z = y^2 - x^2$. Show that both lines
$$x = a + t,\quad y = b + t,\quad z = c + 2(b - a)t$$
and
$$x = a + t,\quad y = b - t,\quad z = c - 2(b + a)t$$
lie entirely on the surface. (So the hyperbolic paraboloid is a **ruled surface**, swept out by a moving straight line, and through each of its points pass two such lines. Besides it, the only quadric surfaces that are ruled are cylinders, cones and hyperboloids of one sheet.)

**50.** Show that the curve where the surfaces $x^2 + 2y^2 - z^2 + 3x = 1$ and $2x^2 + 4y^2 - 2z^2 - 5y = 0$ intersect lies in a plane.

**51.** `[GRAPH]` Graph $z = x^2 + y^2$ and $z = 1 - y^2$ together on the domain $|x| \le 1.2$, $|y| \le 1.2$ and look at their curve of intersection. Show that the projection of this curve onto the $xy$-plane is an ellipse.

---

## Study guide

**Must-do list.**

- **1–2** — the "which space am I in?" habit: the same equation is a curve in $\mathbb R^2$ and a cylinder in $\mathbb R^3$.
- **3–8** — missing-variable cylinders, including non-conic ones (7) and a hyperbolic cylinder written in disguise (6).
- **9–10** — how moving a minus sign changes the axis or the number of sheets, and how a linear term just shifts the surface (9c).
- **11–20** — the core skill: fix one variable, name the conic, let $k$ vary. Do at least one of each type (11 or 16 paraboloid, 12 or 13 cone, 14 or 17 ellipsoid, 15 two sheets, 18 one sheet, 19 or 20 saddle).
- **21–28** — matching is fast once you check three things: which variable is first-power or missing, how many minus signs, and which axis is the odd one out.
- **33–36** — completing the square in two or three variables before classifying, the exam version of Example 8.
- **41–42** — sketching solid regions bounded by two quadrics; this is exactly the set-up skill for triple integrals in Sections 15.6–15.8.

**Extension track.** 43–46 build surfaces from geometry (revolution and loci). 47 and 48 are honest modelling problems with real numbers. 49 proves the saddle is made of straight lines (why architects build hyperbolic-paraboloid roofs from straight timber). 50 and 51 show a nice trick: subtracting or combining two quadric equations can eliminate the squared terms and reveal a plane or a simpler curve.

---

*End of Section 12.6 and of the sections of Chapter 12. The Chapter 12 Review follows.*
