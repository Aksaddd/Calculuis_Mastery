# Chapter 8 — Problems Plus

*Covers pp. 564–565 of the book (PDF pp. 592–593). Stewart's twelve challenge problems for Chapter 8 (arc length, surface area, hydrostatics, centers of mass, probability). Each problem is given in full with a short strategy note; there are no full solutions here, so do the work yourself first.*

---

## How to use this unit

The Problems Plus pages draw on the whole chapter at once, and most of them hide a standard tool behind an unfamiliar
set-up. Before you calculate, ask three questions: *what quantity is being added up* (area, surface area, force, moment,
probability)? *what is the natural slice* (horizontal strip, vertical strip, band of a sphere)? *which symmetry can I
exploit* (a centroid on an axis, a sphere seen from a pole)? The strategy notes below answer only the first of these for
each problem; the rest is yours.

---

## Problem 1

**1.** Find the area of the region $S = \{(x, y) \mid x \ge 0,\ y \le 1,\ x^2 + y^2 \le 4y\}$.

*Strategy.* Complete the square: $x^2 + y^2 \le 4y$ is the disk $x^2 + (y - 2)^2 \le 4$, centre $(0, 2)$, radius $2$.
So $S$ is the piece of the right half of that disk lying below the line $y = 1$. Sketch it, then integrate with
horizontal strips ($dy$ from $0$ to $1$, width $x = \sqrt{4y - y^2}$), or split it into a circular sector and a
triangle using the angle at the centre: the second route avoids a trigonometric substitution.

```plot
{ "title": "Problem 1 — the region S", "width": 420, "height": 380, "xRange": [-2.5, 2.5], "yRange": [-0.5, 4.5],
  "curves": [{"param": {"x": "2*cos(t)", "y": "2 + 2*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"}],
  "fills": [{"fn": "1", "fn2": "2 - sqrt(4 - x*x)", "domain": [0, 1.732]}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": 2, "label": "(0, 2)"}, {"x": 1.732, "y": 1, "label": "(√3, 1)"}],
  "annotations": [{"x": 0.5, "y": 0.6, "text": "S"}] }
```

---

## Problem 2

**2.** Find the centroid of the region enclosed by the loop of the curve $y^2 = x^3 - x^4$.

*Strategy.* $x^3 - x^4 = x^3(1 - x) \ge 0$ exactly for $0 \le x \le 1$, so the loop sits over $[0, 1]$ and is symmetric
about the $x$-axis; hence $\bar y = 0$ immediately. For $\bar x$ use the centroid formulas of Section 8.3 with top and
bottom curves $y = \pm x^{3/2}\sqrt{1 - x}$:
$$\bar x = \frac{1}{A}\int_0^1 x\,[f(x) - g(x)]\,dx,\qquad A = \int_0^1 [f(x) - g(x)]\,dx,$$
where $A$ is the area of the loop, $f$ and $g$ are the upper and lower boundary curves, and $\bar x$ is the
$x$-coordinate of the centroid. Both integrals yield to the substitution $x = \sin^2\theta$ (or $u = \sqrt{1-x}$),
which turns them into powers of sine and cosine.

```plot
{ "title": "Problem 2 — the loop of y² = x³ − x⁴", "width": 420, "height": 300, "xRange": [-0.2, 1.2], "yRange": [-0.45, 0.45],
  "xStep": 0.2, "yStep": 0.1,
  "curves": [{"fn": "sqrt(x^3 - x^4)", "domain": [0, 1]}, {"fn": "-sqrt(x^3 - x^4)", "domain": [0, 1]}],
  "fills": [{"fn": "sqrt(x^3 - x^4)", "fn2": "-sqrt(x^3 - x^4)", "domain": [0, 1]}] }
```

---

## Problem 3

**3.** If a sphere of radius $r$ is sliced by a plane whose distance from the center of the sphere is $d$, then the
sphere is divided into two pieces called segments of one base. The corresponding surfaces are called *spherical zones of
one base*.

(a) Determine the surface areas of the two spherical zones indicated in the figure.

(b) Determine the approximate area of the Arctic Ocean by assuming that it is approximately circular in shape, with
center at the North Pole and "circumference" at $75^\circ$ north latitude. Use $r = 3960$ mi for the radius of the earth.

(c) A sphere of radius $r$ is inscribed in a right circular cylinder of radius $r$. Two planes perpendicular to the
central axis of the cylinder and a distance $h$ apart cut off a *spherical zone of two bases* on the sphere. Show that
the surface area of the spherical zone equals the surface area of the region that the two planes cut off on the cylinder.

(d) The *Torrid Zone* is the region on the surface of the earth that is between the Tropic of Cancer ($23.45^\circ$
north latitude) and the Tropic of Capricorn ($23.45^\circ$ south latitude). What is the area of the Torrid Zone?

> **Figure for Problem 3 (left) — A sphere cut by a plane.** A sphere of radius $r$ with a horizontal plane slicing it at
> distance $d$ above the centre; $r$ is marked as a horizontal radius at the level of the centre and $d$ as the vertical
> gap between the centre and the plane. The plane separates a small cap on top from the larger zone below.

```plot
{ "type": "3d", "title": "Problem 3 — sphere cut at height d", "width": 420, "height": 360,
  "box": {"x": [-1.6, 1.6], "y": [-1.6, 1.6], "z": [-1.2, 1.2]}, "aspect": "equal",
  "paramSurfaces": [{"x": "cos(u)*sin(v)", "y": "sin(u)*sin(v)", "z": "cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 24, "color": "#e8a64a"}],
  "surfaces": [{"fn": "0.5", "x": [-1.5, 1.5], "y": [-1.5, 1.5], "grid": 4, "color": "#e58ac0"}],
  "vectors3d": [{"from": [0, 0, 0], "to": [1, 0, 0], "label": "r"}, {"from": [0, 0, 0], "to": [0, 0, 0.5], "label": "d"}] }
```

> **Figure for Problem 3 (right) — Sphere inscribed in a cylinder.** A sphere of radius $r$ inside a right circular
> cylinder of the same radius, cut by two horizontal planes a distance $h$ apart. Between the planes the sphere carries a
> zone of two bases and the cylinder carries a band of height $h$.

```plot
{ "type": "3d", "title": "Problem 3(c) — sphere in a cylinder, two cutting planes", "width": 420, "height": 380,
  "box": {"x": [-1.6, 1.6], "y": [-1.6, 1.6], "z": [-1.4, 1.4]}, "aspect": "equal",
  "paramSurfaces": [
    {"x": "cos(u)*sin(v)", "y": "sin(u)*sin(v)", "z": "cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 22, "color": "#e8a64a"},
    {"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [-1.3, 1.3], "grid": 18, "color": "#9aa7b8"}],
  "surfaces": [{"fn": "0.6", "x": [-1.5, 1.5], "y": [-1.5, 1.5], "grid": 4, "color": "#e58ac0"},
               {"fn": "-0.2", "x": [-1.5, 1.5], "y": [-1.5, 1.5], "grid": 4, "color": "#e58ac0"}] }
```

*Strategy.* Every part is the surface-area formula of Section 8.2 applied to the circle $x = \sqrt{r^2 - y^2}$ rotated
about the $y$-axis:
$$S = \int 2\pi x\,\sqrt{1 + \left(\frac{dx}{dy}\right)^2}\,dy,$$
where $x$ is the radius of the circle swept out at height $y$, $dx/dy$ is the slope of the generating curve and the
integral runs over the heights covered by the zone. The integrand collapses to the constant $2\pi r$ — that single fact
gives (a), proves (c) (the cylinder band also has area $2\pi r h$), and reduces (b) and (d) to finding the height of the
zone from the latitude angle: a latitude $\phi$ sits at height $r\sin\phi$ above the equatorial plane.

---

## Problem 4

**4.** (a) Show that an observer at height $H$ above the north pole of a sphere of radius $r$ can see a part of the
sphere that has area
$$\frac{2\pi r^2 H}{r + H}.$$

(b) Two spheres with radii $r$ and $R$ are placed so that the distance between their centers is $d$, where
$d > r + R$. Where should a light be placed on the line joining the centers of the spheres in order to illuminate the
largest total surface?

*Strategy.* (a) The visible part is a spherical zone of one base (Problem 3) whose rim is where the lines of sight are
tangent to the sphere. In the right triangle formed by the centre, the observer and a tangency point, the radius is
perpendicular to the line of sight, so the height of the rim above the centre is $r^2/(r + H)$; the zone has height
$r - r^2/(r+H)$, and its area is $2\pi r$ times that. (b) Put the light at distance $x$ from the centre of the first
sphere, so it is at height $x - r$ above one sphere and $d - x - R$ above the other; add the two areas from (a) and
maximize over $x$ with the methods of Section 4.7.

---

## Problem 5

**5.** Suppose that the density of seawater, $\rho = \rho(z)$, varies with the depth $z$ below the surface.

(a) Show that the hydrostatic pressure is governed by the differential equation
$$\frac{dP}{dz} = \rho(z)g$$
where $g$ is the acceleration due to gravity. Let $P_0$ and $\rho_0$ be the pressure and density at $z = 0$. Express the
pressure at depth $z$ as an integral.

(b) Suppose the density of seawater at depth $z$ is given by $\rho = \rho_0 e^{z/H}$, where $H$ is a positive constant.
Find the total force, expressed as an integral, exerted on a vertical circular porthole of radius $r$ whose center is
located at a distance $L > r$ below the surface.

*Strategy.* (a) Look at a thin horizontal slab of water, of thickness $\Delta z$ and area $A$: the extra pressure at its
bottom must support its weight, $\Delta P \cdot A \approx \rho(z) g\,A\,\Delta z$. Divide and let $\Delta z \to 0$; then
integrate from $0$ to $z$ with the Fundamental Theorem. (b) Slice the porthole into horizontal strips as in Section 8.3:
a strip at depth $z$ has width $2\sqrt{r^2 - (z - L)^2}$ and feels the pressure $P(z)$ from part (a). The answer is left
as an integral.

---

## Problem 6

**6.** The figure shows a semicircle with radius 1, horizontal diameter $PQ$, and tangent lines at $P$ and $Q$. At what
height above the diameter should the horizontal line be placed so as to minimize the shaded area?

> **Figure for Problem 6.** The upper semicircle of radius 1 on the diameter $PQ$, with the vertical tangent lines at $P$
> and $Q$. A horizontal line at height $h$ crosses the picture. Shaded: the cap of the semicircle above the line, and the
> two corner pieces below the line that lie between the tangent lines and the arc. (Drawn here with $h = 0.5$.)

```plot
{ "title": "Figure for Problem 6 (h = 0.5 shown)", "width": 460, "height": 280, "xRange": [-1.3, 1.3], "yRange": [-0.2, 1.2],
  "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "sqrt(1 - x*x)", "domain": [-1, 1], "color": "#c2185b"}, {"fn": "0.5", "domain": [-1, 1], "color": "#1f6fb2"}],
  "fills": [{"fn": "sqrt(1 - x*x)", "fn2": "0.5", "domain": [-0.866, 0.866]},
            {"fn": "0.5", "fn2": "sqrt(1 - x*x)", "domain": [-1, -0.866]},
            {"fn": "0.5", "fn2": "sqrt(1 - x*x)", "domain": [0.866, 1]}],
  "lines": [{"type": "vertical", "x": -1, "color": "#000"}, {"type": "vertical", "x": 1, "color": "#000"},
            {"type": "horizontal", "y": 0, "color": "#000"}],
  "points": [{"x": -1, "y": 0, "label": "P"}, {"x": 1, "y": 0, "label": "Q"}] }
```

*Strategy.* Let the line be at height $h$, $0 \le h \le 1$, and call $a = \sqrt{1 - h^2}$ the half-width of the
semicircle at that height. Write the shaded area $A(h)$ as the cap (from $-a$ to $a$, semicircle minus line) plus the
two corners (line minus semicircle, from $a$ to $1$ and symmetrically). You do not need to evaluate the integrals:
differentiate $A(h)$ with the Fundamental Theorem and the Chain Rule, set $A'(h) = 0$, and check the endpoints.

---

## Problem 7

**7.** Let $P$ be a pyramid with a square base of side $2b$ and suppose that $S$ is a sphere with its center on the base
of $P$ and $S$ is tangent to all eight edges of $P$. Find the height of $P$. Then find the volume of the intersection of
$S$ and $P$.

*Strategy.* By symmetry the sphere's centre is the centre of the base. Tangency to a base edge forces the radius to be
$b$ (the distance from the centre to the midpoint of a side). Tangency to a slant edge then fixes the height: in the
vertical plane through a diagonal, the slant edge is a line from a corner at distance $b\sqrt2$ to the apex at height
$h$, and its distance from the centre must equal $b$. For the volume, start from the hemisphere and subtract the four
congruent caps that poke out through the triangular faces; each cap's volume is a volume of revolution (Section 6.2)
once you know its height, which is $b$ minus the distance from the centre to a face.

---

## Problem 8

**8.** Consider a flat metal plate to be placed vertically under water with its top 2 m below the surface of the water.
Determine a shape for the plate so that if the plate is divided into any number of horizontal strips of equal height,
the hydrostatic force on each strip is the same.

*Strategy.* Measure depth $x$ downward and let $w(x)$ be the width of the plate at depth $x$. The force on a strip from
depth $x$ to $x + \Delta x$ is about $\rho g\,x\,w(x)\,\Delta x$, where $\rho$ is the density of water and $g$ the
acceleration due to gravity. Equal force on all strips of equal height, for *every* subdivision, means the integrand
$\rho g\,x\,w(x)$ must be constant for $x \ge 2$. Solve for $w$ and describe the resulting shape (symmetric about a
vertical axis, narrowing with depth).

---

## Problem 9

**9.** A uniform disk with radius 1 m is to be cut by a line so that the center of mass of the smaller piece lies
halfway along a radius. How close to the center of the disk should the cut be made? (Express your answer correct to two
decimal places.)

*Strategy.* Place the disk as $x^2 + y^2 \le 1$ and the cut as the vertical line $x = a$, $0 < a < 1$; the smaller piece
is $a \le x \le 1$. Its centroid lies on the $x$-axis, and you need $\bar x = \tfrac12$. Compute $\bar x$ from the
centroid formulas with height $2\sqrt{1 - x^2}$: the moment integral is elementary, the area needs the substitution
$x = \sin\theta$ (or the sector-minus-triangle formula). The resulting equation in $a$ cannot be solved by algebra, so
finish with Newton's method (Section 4.8) or a graphing device.

---

## Problem 10

**10.** A triangle with area $30\ \text{cm}^2$ is cut from a corner of a square with side 10 cm, as shown in the figure.
If the centroid of the remaining region is 4 cm from the right side of the square, how far is it from the bottom of the
square?

> **Figure for Problem 10.** A square of side 10 cm (labelled along the bottom). A right triangle has been cut off its
> upper-left corner: one leg runs along the top side from the corner, the other down the left side, and the slanted
> hypotenuse joins them. The remaining five-sided region is shaded. The leg lengths are not labelled.

```plot
{ "title": "Figure for Problem 10", "width": 360, "height": 360, "xRange": [-1, 11], "yRange": [-1, 11],
  "xStep": 2, "yStep": 2,
  "fills": [{"polygon": [[0, 0], [10, 0], [10, 10], [8, 10], [0, 2.5]]}],
  "curves": [{"data": [[0, 0], [10, 0], [10, 10], [8, 10], [0, 2.5], [0, 0]], "mode": "line", "color": "#000"},
             {"data": [[0, 2.5], [0, 10], [8, 10]], "mode": "line", "color": "#888"}],
  "annotations": [{"x": 5, "y": -0.6, "text": "10 cm"}] }
```

*Strategy.* Use the additivity of moments: (moment of square) $=$ (moment of triangle) $+$ (moment of what is left).
Call the legs $a$ (along the top) and $b$ (along the left side), so $\tfrac12 ab = 30$. The triangle's centroid sits a
third of the way along each leg from the right-angle corner. The condition on $\bar x$ pins down $a$; $ab = 60$ then gives
$b$, and the moment equation about the $x$-axis gives $\bar y$.

---

## Problem 11

**11.** In a famous 18th-century problem, known as *Buffon's needle problem*, a needle of length $h$ is dropped onto a
flat surface (for example, a table) on which parallel lines $L$ units apart, $L \ge h$, have been drawn. The problem is
to determine the probability that the needle will come to rest intersecting one of the lines. Assume that the lines run
east-west, parallel to the $x$-axis in a rectangular coordinate system (as in the figure). Let $y$ be the distance from
the "southern" end of the needle to the nearest line to the north. (If the needle's southern end lies on a line, let
$y = 0$. If the needle happens to lie east-west, let the "western" end be the "southern" end.) Let $\theta$ be the angle
that the needle makes with a ray extending eastward from the "southern" end. Then $0 \le y \le L$ and
$0 \le \theta \le \pi$. Note that the needle intersects one of the lines only when $y < h\sin\theta$. The total set of
possibilities for the needle can be identified with the rectangular region $0 \le y \le L$, $0 \le \theta \le \pi$, and
the proportion of times that the needle intersects a line is the ratio
$$\frac{\text{area under } y = h\sin\theta}{\text{area of rectangle}}.$$
This ratio is the probability that the needle intersects a line. Find the probability that the needle will intersect a
line if $h = L$. What if $h = \tfrac12 L$?

> **Figure for Problem 11 (top) — The needle between two lines.** Two horizontal lines a distance $L$ apart. A needle of
> length $h$ rises from its "southern" end at angle $\theta$ to the eastward ray; its vertical extent is $h\sin\theta$,
> and $y$ is the vertical distance from the southern end up to the line above.

```plot
{ "title": "Problem 11 — needle of length h at angle θ", "width": 420, "height": 260, "xRange": [-0.5, 4], "yRange": [-0.3, 2],
  "lines": [{"type": "horizontal", "y": 0, "color": "#000"}, {"type": "horizontal", "y": 1.6, "color": "#000"}],
  "arrows": [{"from": [1, 0.7], "to": [2.04, 1.3], "color": "#c2185b", "label": "h"}],
  "curves": [{"data": [[2.04, 0.7], [2.04, 1.3]], "mode": "line", "color": "#888"},
             {"data": [[0.7, 0.7], [0.7, 1.6]], "mode": "line", "color": "#1f6fb2"},
             {"data": [[1, 0.7], [2.3, 0.7]], "mode": "line", "color": "#888"}],
  "annotations": [{"x": 0.55, "y": 1.15, "text": "y"}, {"x": 2.6, "y": 1.0, "text": "h sin θ"}, {"x": 1.35, "y": 0.78, "text": "θ"},
                  {"x": -0.3, "y": 0.8, "text": "L"}] }
```

> **Figure for Problem 11 (bottom) — The sample space.** The rectangle $0 \le \theta \le \pi$, $0 \le y \le L$ in the
> $\theta y$-plane, with the arch $y = h\sin\theta$ (maximum $h$ at $\theta = \pi/2$) drawn inside it and the region under
> the arch shaded. Here $h < L$.

```plot
{ "title": "Problem 11 — the region y < h sin θ (h = 1, L = 1.3)", "width": 460, "height": 280, "xRange": [-0.2, 3.5], "yRange": [-0.1, 1.5],
  "xLabel": "θ", "yLabel": "y", "yStep": 0.5,
  "curves": [{"fn": "sin(x)", "domain": [0, 3.1416], "color": "#d9822b"}],
  "fills": [{"fn": "sin(x)", "domain": [0, 3.1416], "color": "#f2b36b", "opacity": 0.5}],
  "lines": [{"type": "horizontal", "y": 1.3, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 3.1416, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1.5708, "y": -0.05, "text": "π/2"}, {"x": 3.25, "y": -0.05, "text": "π"}, {"x": 0.1, "y": 1.38, "text": "L"}, {"x": 0.1, "y": 1.05, "text": "h"}] }
```

*Strategy.* The problem has already done the modelling; what remains is $\int_0^\pi h\sin\theta\,d\theta$ divided by
$L\pi$ (where $h$ is the needle length, $L$ the line spacing, and $L\pi$ the area of the rectangle of all outcomes).
Plug in $h = L$ and $h = \tfrac12 L$. Notice that the answer for $h = L$ involves $\pi$ — this is the classical
"Monte Carlo" route to estimating $\pi$ by dropping needles, and an early example of a geometric probability computed
as a ratio of areas, the idea behind the density functions of Section 8.5.

---

## Problem 12

**12.** If the needle in Problem 11 has length $h > L$, it's possible for the needle to intersect more than one line.

(a) If $L = 4$, find the probability that a needle of length 7 will intersect at least one line. [*Hint:* Proceed as in
Problem 11. Define $y$ as before; then the total set of possibilities for the needle can be identified with the same
rectangular region $0 \le y \le L$, $0 \le \theta \le \pi$. What portion of the rectangle corresponds to the needle
intersecting a line?]

(b) If $L = 4$, find the probability that a needle of length 7 will intersect two lines.

(c) If $2L < h \le 3L$, find a general formula for the probability that the needle intersects three lines.

*Strategy.* The needle reaches the first line when $y < h\sin\theta$, the second when $y + L < h\sin\theta$, the third
when $y + 2L < h\sin\theta$. Now the arch $y = 7\sin\theta$ pokes out of the rectangle of height 4, so the "hits"
region is the part of the rectangle under the arch: find where $7\sin\theta = 4$ and split the integral there. For (b)
use the region under $y = 7\sin\theta - 4$ (still capped by the rectangle). For (c) the region is under
$y = h\sin\theta - 2L$, which is positive only between the two angles where $\sin\theta = 2L/h$.

```plot
{ "title": "Problem 12 — y = 7 sin θ against the rectangle 0 ≤ y ≤ 4", "width": 460, "height": 300, "xRange": [-0.2, 3.5], "yRange": [-0.5, 7.5],
  "xLabel": "θ", "yLabel": "y",
  "curves": [{"fn": "7*sin(x)", "domain": [0, 3.1416], "color": "#d9822b", "label": "y = 7 sin θ"},
             {"fn": "7*sin(x) - 4", "domain": [0.6082, 2.5334], "color": "#1f6fb2", "label": "y = 7 sin θ − 4"}],
  "fills": [{"polygon": [[0, 0], [3.1416, 0], [3.1416, 4], [0, 4]], "color": "#999", "opacity": 0.12}],
  "lines": [{"type": "horizontal", "y": 4, "color": "#888", "dash": "4 4"}] }
```

---

## Study guide

- **Must-do:** Problems 3 and 4 (the "zone area $= 2\pi r \times$ height" fact is beautiful and reusable), Problem 10
  (additivity of moments, a ten-minute exercise in clear thinking), and Problem 11 (the first geometric-probability
  calculation you will meet, and the bridge to Section 8.5).
- **Optimization in disguise:** Problems 4(b) and 6 — set up the area as a function of one variable, then use
  Chapter 4. Problem 6 is a nice use of the Fundamental Theorem to differentiate without integrating.
- **Numerical finish:** Problem 9 ends in a transcendental equation; plan to use Newton's method.
- **Hardest:** Problem 7 (3D geometry before any calculus) and Problem 12(c) (careful bookkeeping of which region counts).

---

*End of Chapter 8. Chapter 9 begins with modeling by differential equations.*
