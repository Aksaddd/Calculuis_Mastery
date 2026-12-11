# Section 16.6 — Exercises

*Covers pp. 1078–1081 of the book (PDF pp. 1106–1109). Full set: Exercises 1–60. Stewart groups them by task; I keep his groupings and numbering, restating each problem in my own words with the mathematics unchanged.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Points on a surface (Exercises 1–2)

**1–2.** Decide whether the points $P$ and $Q$ lie on the given surface.

**1.** $\mathbf r(u, v) = \langle 2u + 3v,\ 1 + 5u - v,\ 2 + u + v\rangle$; $\quad P(7, 10, 4)$, $Q(5, 22, 5)$

**2.** $\mathbf r(u, v) = \langle u + v,\ u^2 - v,\ u + v^2\rangle$; $\quad P(3, -1, 5)$, $Q(-1, 3, 4)$

---

## Identify the surface (Exercises 3–6)

**3–6.** Identify the surface described by the vector equation.

**3.** `[HINT]` $\mathbf r(u, v) = (u + v)\,\mathbf i + (3 - v)\,\mathbf j + (1 + 4u + 5v)\,\mathbf k$

**4.** $\mathbf r(u, v) = 2\sin u\,\mathbf i + 3\cos u\,\mathbf j + v\,\mathbf k$, $\quad 0 \le v \le 2$

**5.** $\mathbf r(s, t) = \langle s,\ t,\ t^2 - s^2\rangle$

**6.** $\mathbf r(s, t) = \langle s\sin 2t,\ s^2,\ s\cos 2t\rangle$

---

## Graph the surface and label the grid curves (Exercises 7–12)

**7–12.** `[GRAPH]` Graph the parametric surface with a computer. On a printout, mark which grid curves have $u$ constant and which have $v$ constant.

**7.** $\mathbf r(u, v) = \langle u^2 + 1,\ v^3 + 1,\ u + v\rangle$, $\quad -1 \le u \le 1$, $-1 \le v \le 1$

**8.** $\mathbf r(u, v) = \langle u + v,\ u^2,\ v^2\rangle$, $\quad -1 \le u \le 1$, $-1 \le v \le 1$

**9.** $\mathbf r(u, v) = \langle u\cos v,\ u\sin v,\ u^5\rangle$, $\quad -1 \le u \le 1$, $0 \le v \le 2\pi$

**10.** $\mathbf r(u, v) = \langle \cos u\sin v,\ \sin u\sin v,\ \cos v + \ln\tan(v/2)\rangle$, $\quad 0 \le u \le 2\pi$, $0.1 \le v \le 6.2$

**11.** $x = \sin v$, $\ y = \cos u\sin 4v$, $\ z = \sin 2u\sin 4v$, $\quad 0 \le u \le 2\pi$, $-\pi/2 \le v \le \pi/2$

**12.** $x = u\sin u\cos v$, $\ y = u\cos u\cos v$, $\ z = u\sin v$

---

## Match equations and graphs (Exercises 13–18)

**13–18.** Match each set of equations with one of the graphs I–VI, and justify your choice. Say which family of grid curves has $u$ constant and which has $v$ constant.

**13.** `[HINT]` $\mathbf r(u, v) = u\cos v\,\mathbf i + u\sin v\,\mathbf j + v\,\mathbf k$

**14.** $\mathbf r(u, v) = u\cos v\,\mathbf i + u\sin v\,\mathbf j + \sin u\,\mathbf k$, $\quad -\pi \le u \le \pi$

**15.** $\mathbf r(u, v) = \sin v\,\mathbf i + \cos u\sin 2v\,\mathbf j + \sin u\sin 2v\,\mathbf k$

**16.** $x = (1 - u)(3 + \cos v)\cos 4\pi u$, $\ y = (1 - u)(3 + \cos v)\sin 4\pi u$, $\ z = 3u + (1 - u)\sin v$

**17.** $x = \cos^3 u\cos^3 v$, $\ y = \sin^3 u\cos^3 v$, $\ z = \sin^3 v$

**18.** $x = (1 - |u|)\cos v$, $\ y = (1 - |u|)\sin v$, $\ z = u$

> **Figure — Graph I.** A closed, rounded "apple": wider at the middle height, with a dimple at the top (and bottom) where the surface pinches in to the $z$-axis.

```plot
{ "type": "3d", "title": "Graph I", "width": 340, "height": 300,
  "box": {"x": [-3.2, 3.2], "y": [-3.2, 3.2], "z": [-1.2, 1.2]},
  "paramSurfaces": [{"x": "u*cos(v)", "y": "u*sin(v)", "z": "sin(u)", "u": [-3.1416, 3.1416], "v": [0, 3.1416], "grid": 22}] }
```

> **Figure — Graph II.** Two leaf-shaped lobes, mirror images of each other, meeting in a single point at the origin like a bow tie.

```plot
{ "type": "3d", "title": "Graph II", "width": 340, "height": 300,
  "box": {"x": [-1, 1], "y": [-1, 1], "z": [-1, 1]},
  "paramSurfaces": [{"x": "sin(v)", "y": "cos(u)*sin(2*v)", "z": "sin(u)*sin(2*v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 24}] }
```

> **Figure — Graph III.** A star-shaped closed surface with four sharp points in the horizontal directions and two at the top and bottom; the faces between the points are concave.

```plot
{ "type": "3d", "title": "Graph III", "width": 340, "height": 300,
  "box": {"x": [-1, 1], "y": [-1, 1], "z": [-1, 1]},
  "paramSurfaces": [{"x": "pow(cos(u),3)*pow(cos(v),3)", "y": "pow(sin(u),3)*pow(cos(v),3)", "z": "pow(sin(v),3)", "u": [0, 6.2832], "v": [-1.5708, 1.5708], "grid": 28}] }
```

> **Figure — Graph IV.** A spiral ramp winding around the vertical axis through several turns, like a spiral staircase.

```plot
{ "type": "3d", "title": "Graph IV", "width": 340, "height": 300,
  "box": {"x": [-1, 1], "y": [-1, 1], "z": [0, 12.6]},
  "paramSurfaces": [{"x": "u*cos(v)", "y": "u*sin(v)", "z": "v", "u": [-1, 1], "v": [0, 12.566], "grid": 36}] }
```

> **Figure — Graph V.** A tube of circular cross-section coiling around the vertical axis, with the coil and the tube both shrinking as it rises to a point at the top.

```plot
{ "type": "3d", "title": "Graph V", "width": 340, "height": 300,
  "box": {"x": [-4, 4], "y": [-4, 4], "z": [-1, 3.2]},
  "paramSurfaces": [{"x": "(1 - u)*(3 + cos(v))*cos(4*PI*u)", "y": "(1 - u)*(3 + cos(v))*sin(4*PI*u)", "z": "3*u + (1 - u)*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 40}] }
```

> **Figure — Graph VI.** A double cone: a wide cone opening upward and a smaller cone opening downward, joined at a common vertex on the $z$-axis.

```plot
{ "type": "3d", "title": "Graph VI", "width": 340, "height": 300,
  "box": {"x": [-1, 1], "y": [-1, 1], "z": [0.5, 2]},
  "paramSurfaces": [{"x": "(1 - abs(u))*cos(v)", "y": "(1 - abs(u))*sin(v)", "z": "u", "u": [0.5, 2], "v": [0, 6.2832], "grid": 24}] }
```

---

## Find a parametrization (Exercises 19–26)

**19–26.** Find a parametric representation for the surface.

**19.** `[HINT]` The plane through the point $(1, 2, -3)$ containing the vectors $\mathbf i + \mathbf j - \mathbf k$ and $\mathbf i - \mathbf j + \mathbf k$

**20.** The lower half of the ellipsoid $2x^2 + 4y^2 + z^2 = 1$

**21.** The part of the hyperboloid $x^2 + y^2 - z^2 = 1$ to the right of the $xz$-plane

**22.** The part of the elliptic paraboloid $x + y^2 + 2z^2 = 4$ in front of the plane $x = 0$

**23.** `[HINT]` The part of the sphere $x^2 + y^2 + z^2 = 4$ above the cone $z = \sqrt{x^2 + y^2}$

**24.** The part of the sphere $x^2 + y^2 + z^2 = 16$ between the planes $z = -2$ and $z = 2$

**25.** The part of the cylinder $y^2 + z^2 = 16$ between the planes $x = 0$ and $x = 5$

**26.** `[HINT]` The part of the plane $z = x + 3$ inside the cylinder $x^2 + y^2 = 1$

---

## Reproduce a graph (Exercises 27–28)

**27–28.** `[CAS]` Use a computer algebra system to make a graph that looks like the one shown.

**27.**

> **Figure — Exercise 27.** A curved sheet shaped like a half-tube (a "C" opening toward the viewer) inside a box with $z$ running from $-3$ to $3$, $y$ from $0$ to about $5$, and $x$ from $-1$ to $0$; its grid shows horizontal half-circles stacked up the $z$ direction and lines along the tube.

**28.**

> **Figure — Exercise 28.** A closed, almost spherical surface drawn inside a box with $x$ and $y$ running from $-1$ to $1$ and the $z$-axis marked at $-1$ and $0$; the grid is of latitude–longitude type, and the top shows a small seam where the grid lines converge.

---

## Surfaces of revolution and exploration (Exercises 29–32)

**29.** `[GRAPH]` Find parametric equations for the surface generated by rotating the curve $y = e^{-x}$, $0 \le x \le 3$, about the $x$-axis, and use them to graph the surface.

**30.** `[GRAPH]` Find parametric equations for the surface generated by rotating the curve $x = 4y^2 - y^4$, $-2 \le y \le 2$, about the $y$-axis, and use them to graph the surface.

**31.** `[GRAPH]` (a) In Example 2 (the spiral tube of Figure 5), what happens if $\cos u$ and $\sin u$ are interchanged?
(b) What happens if $\cos u$ is replaced by $\cos 2u$ and $\sin u$ by $\sin 2u$?

**32.** `[GRAPH]` The surface
$$x = 2\cos\theta + r\cos(\theta/2) \qquad y = 2\sin\theta + r\cos(\theta/2) \qquad z = r\sin(\theta/2)$$
with $-\tfrac12 \le r \le \tfrac12$ and $0 \le \theta \le 2\pi$ is called a **Möbius strip**. Graph it from several viewpoints. What is unusual about it?

---

## Tangent planes (Exercises 33–36)

**33–36.** Find an equation of the tangent plane to the parametric surface at the given point. If you have software for parametric surfaces, graph the surface together with its tangent plane.

**33.** `[HINT]` $x = u + v$, $\ y = 3u^2$, $\ z = u - v$; $\quad (2, 3, 0)$

**34.** $x = u^2$, $\ y = v^2$, $\ z = uv$; $\quad u = 1$, $v = 1$

**35.** $\mathbf r(u, v) = u^2\,\mathbf i + 2u\sin v\,\mathbf j + u\cos v\,\mathbf k$; $\quad u = 1$, $v = 0$

**36.** $\mathbf r(u, v) = uv\,\mathbf i + u\sin v\,\mathbf j + v\cos u\,\mathbf k$; $\quad u = 0$, $v = \pi$

---

## Surface area (Exercises 37–47)

**37–47.** Find the area of the surface.

**37.** `[HINT]` The part of the plane $3x + 2y + z = 6$ in the first octant

**38.** The part of the plane $2x + 5y + z = 10$ inside the cylinder $x^2 + y^2 = 9$

**39.** The surface $z = \tfrac23\left(x^{3/2} + y^{3/2}\right)$, $\quad 0 \le x \le 1$, $0 \le y \le 1$

**40.** The part of the plane $\mathbf r(u, v) = \langle 1 + v,\ u - 2v,\ 3 - 5u + v\rangle$ with $0 \le u \le 1$, $0 \le v \le 1$

**41.** `[HINT]` The part of the surface $z = xy$ inside the cylinder $x^2 + y^2 = 1$

**42.** The part of the surface $z = 1 + 3x + 2y^2$ above the triangle with vertices $(0, 0)$, $(0, 1)$ and $(2, 1)$

**43.** The part of the hyperbolic paraboloid $z = y^2 - x^2$ between the cylinders $x^2 + y^2 = 1$ and $x^2 + y^2 = 4$

**44.** The part of the paraboloid $x = y^2 + z^2$ inside the cylinder $y^2 + z^2 = 9$

**45.** The part of the surface $y = 4x + z^2$ between the planes $x = 0$, $x = 1$, $z = 0$ and $z = 1$

**46.** The helicoid (spiral ramp) $\mathbf r(u, v) = u\cos v\,\mathbf i + u\sin v\,\mathbf j + v\,\mathbf k$, $\quad 0 \le u \le 1$, $0 \le v \le \pi$

**47.** `[HINT]` The surface $x = u^2$, $\ y = uv$, $\ z = \tfrac12 v^2$, $\quad 0 \le u \le 1$, $0 \le v \le 2$

---

## Reduce to a single integral (Exercises 48–49)

**48–49.** Find the area of the surface to four decimal places: reduce the area to a single integral and estimate that integral with a calculator.

**48.** The part of the surface $z = \cos(x^2 + y^2)$ inside the cylinder $x^2 + y^2 = 1$

**49.** The part of the surface $z = e^{-x^2 - y^2}$ above the disk $x^2 + y^2 \le 4$

---

## Numerical, CAS and theoretical problems (Exercises 50–60)

**50.** `[CAS]` Find, to four decimal places, the area of the part of the surface $z = (1 + x^2)/(1 + y^2)$ above the square $|x| + |y| \le 1$. Illustrate with a graph of this part of the surface.

**51.** (a) Estimate the area of the surface $z = 1/(1 + x^2 + y^2)$, $0 \le x \le 6$, $0 \le y \le 4$, using the Midpoint Rule for double integrals (Section 15.1) with six squares.
(b) `[CAS]` Approximate the same area to four decimal places with a computer algebra system and compare with part (a).

**52.** `[CAS]` Find, correct to four decimal places, the area of the surface $\mathbf r(u, v) = \langle \cos^3 u\cos^3 v,\ \sin^3 u\cos^3 v,\ \sin^3 v\rangle$, $\quad 0 \le u \le \pi$, $0 \le v \le 2\pi$.

**53.** `[CAS]` Find the exact area of the surface $z = 1 + 2x + 3y + 4y^2$, $\quad 1 \le x \le 4$, $0 \le y \le 1$.

**54.** (a) Set up, without evaluating, a double integral for the area of the surface $x = au\cos v$, $y = bu\sin v$, $z = u^2$, $\ 0 \le u \le 2$, $0 \le v \le 2\pi$.
(b) Eliminate the parameters to show the surface is an elliptic paraboloid, and set up a second double integral for its area.
(c) `[GRAPH]` Graph the surface using the equations of part (a) with $a = 2$, $b = 3$.
(d) `[CAS]` For $a = 2$, $b = 3$, find the surface area to four decimal places with a computer algebra system.

**55.** `[HINT]` (a) Show that $x = a\sin u\cos v$, $y = b\sin u\sin v$, $z = c\cos u$, $\ 0 \le u \le \pi$, $0 \le v \le 2\pi$, describe an ellipsoid.
(b) `[GRAPH]` Graph the ellipsoid from these equations for $a = 1$, $b = 2$, $c = 3$.
(c) Set up, without evaluating, a double integral for the surface area of the ellipsoid in part (b).

**56.** (a) Show that $x = a\cosh u\cos v$, $y = b\cosh u\sin v$, $z = c\sinh u$ describe a hyperboloid of one sheet.
(b) `[GRAPH]` Graph the hyperboloid from these equations for $a = 1$, $b = 2$, $c = 3$.
(c) Set up, without evaluating, a double integral for the area of the part of the hyperboloid in (b) between the planes $z = -3$ and $z = 3$.

**57.** `[HINT]` Find the area of the part of the sphere $x^2 + y^2 + z^2 = 4z$ inside the paraboloid $z = x^2 + y^2$.

**58.** The figure shows the surface formed where the cylinder $y^2 + z^2 = 1$ meets the cylinder $x^2 + z^2 = 1$ (the part of each cylinder lying inside the other). Find the area of this surface.

> **Figure — Exercise 58.** Two perpendicular unit cylinders, one along the $x$-axis and one along the $y$-axis; the drawn surface consists of the portion of each cylinder that lies inside the other, giving four curved "lens" faces that meet along two ellipses crossing over the top.

```plot
{ "type": "3d", "title": "Exercise 58 — y² + z² = 1 and x² + z² = 1, each inside the other", "width": 420, "height": 360,
  "box": {"x": [-1, 1], "y": [-1, 1], "z": [-1, 1]},
  "paramSurfaces": [{"x": "u*abs(cos(v))", "y": "cos(v)", "z": "sin(v)", "u": [-1, 1], "v": [0, 6.2832], "grid": 24, "color": "#5b8fd1"},
                    {"x": "cos(v)", "y": "u*abs(cos(v))", "z": "sin(v)", "u": [-1, 1], "v": [0, 6.2832], "grid": 24, "color": "#e0a060"}] }
```

**59.** Find the area of the part of the sphere $x^2 + y^2 + z^2 = a^2$ inside the cylinder $x^2 + y^2 = ax$.

**60.** (a) Find a parametric representation for the torus formed by rotating, about the $z$-axis, the circle in the $xz$-plane with centre $(b, 0, 0)$ and radius $a < b$. [Hint: Use as parameters the angles $\theta$ and $\alpha$ shown in the figure.]
(b) `[GRAPH]` Graph the torus from the equations of part (a) for several values of $a$ and $b$.
(c) Use the parametrization of part (a) to find the surface area of the torus.

> **Figure — Exercise 60.** A torus around the $z$-axis. A generating circle in a vertical half-plane is centred at a point at distance $b$ from the axis (in the $xz$-plane this centre is $(b, 0, 0)$); a point $(x, y, z)$ on the torus is located by the angle $\theta$ of that half-plane around the $z$-axis and the angle $\alpha$ measured around the small circle from its outermost point.

```plot
{ "type": "3d", "title": "Exercise 60 — a torus (drawn with b = 2, a = 0.8)", "width": 460, "height": 340,
  "box": {"x": [-3, 3], "y": [-3, 3], "z": [-1.5, 1.5]}, "aspect": "equal",
  "paramSurfaces": [{"x": "(2 + 0.8*cos(v))*cos(u)", "y": "(2 + 0.8*cos(v))*sin(u)", "z": "0.8*sin(v)", "u": [0, 6.2832], "v": [0, 6.2832], "grid": 30, "color": "#7fb3d5"}],
  "points3d": [{"at": [2, 0, 0], "label": "(b, 0, 0)"}] }
```

---

## Study guide

The skills in this set, in order of importance for the rest of Chapter 16:

- **Parametrizing a surface (19–26).** This is the skill Sections 16.7–16.9 assume on every problem. Do all of 19, 21, 23, 24, 25, 26; for each, write the parameter domain explicitly. The principle: pick the coordinate system in which the surface is simplest (spherical for spheres, cylindrical for cylinders and surfaces with a vertical axis, the "graph" parametrization when one variable is already solved for), and let the boundary conditions set the domain.
- **Surface area (37–47).** Must-do: 37, 41, 43, 46, 47. Exercises 38–45 are graph problems for Formula 9; 40, 46, 47 need the full Definition 6 with a cross product. Watch for the polar-coordinates factor $r$ in 41, 43, 44.
- **Tangent planes (33–36).** Do 33 and 35: the first requires finding $(u, v)$ from the point, the second gives you $(u, v)$ directly.
- **Reading parametric surfaces (3–6, 13–18).** Eliminating parameters (3–6) and recognizing grid curves (13–18) are the reverse of 19–26; 13–18 are quick and build good intuition.
- **Theory and bigger problems.** 57 and 59 are classic exam-style area problems with a clever region; 60 (torus, area $4\pi^2ab$) is worth doing completely, since the torus reappears later as a test case for flux and the Divergence Theorem.
- The `[CAS]`/`[GRAPH]` problems (7–12, 27–32, 48–56) are valuable if you have software; 31 and 32 (the Möbius strip, which has only one side) set up the orientation discussion of Section 16.7.
