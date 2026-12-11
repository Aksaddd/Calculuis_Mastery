# Section 14.1 — Functions of Several Variables: Level Curves and Functions of Three or More Variables

*Covers pp. 860–865 of the book (PDF pp. 888–893). This unit adds the third and most practical way of seeing a function of two variables, the contour map, then moves up to functions of three and of $n$ variables, where level surfaces replace graphs. Examples 9–15, Figures 11–20.*

---

## Level curves

So far you have two pictures of a function of two variables: the arrow diagram and the graph. The third is borrowed from mapmakers. On a **contour map**, points of equal elevation are joined into **contour curves**, also called **level curves**.

> **Definition (level curves).** The **level curves** of a function $f$ of two variables are the curves with equations
> $$f(x, y) = k$$
> where $k$ is a constant in the range of $f$. Here $(x, y)$ runs over the domain of $f$, and $k$ is the fixed output value (the "height") that labels the curve.

A level curve $f(x, y) = k$ is the set of all domain points where $f$ takes the value $k$; it shows where the graph of $f$ is at height $k$.

**Level curves are horizontal traces, flattened.** Slice the surface $z = f(x, y)$ with the horizontal plane $z = k$ and project the cut straight down onto the $xy$-plane: that projection is the level curve $f(x, y) = k$. Run the movie backwards: lift each labelled curve to its height and you can mentally reassemble the surface.

> **Figure 11 — Level curves are lifted to horizontal traces.** A hill-shaped surface above the $xy$-plane. Horizontal planes at heights $k = 25, 30, 35, 40, 45$ cut it in closed curves (the horizontal traces), and the same curves are drawn flat on the $xy$-plane below, labelled $k = 20$ (the outer boundary where $f(x, y) = 20$), $k = 25, \dots, 40$. Where the hill is steep the curves below are packed tightly; where it is gentle they spread out.

```plot
{ "type": "3d", "title": "Figure 11 — level curves f(x, y) = k and the traces they come from", "width": 500, "height": 400,
  "box": {"x": [-4, 4], "y": [-4, 4], "z": [0, 46]},
  "surfaces": [{"fn": "20 + 25*exp(-(x*x + y*y)/8)", "x": [-4, 4], "y": [-4, 4], "grid": 26, "color": "#c9b84a"}],
  "curves3d": [
    {"x": "3.59*cos(t)", "y": "3.59*sin(t)", "z": "25", "t": [0, 6.2832], "color": "#b04a2f"},
    {"x": "2.71*cos(t)", "y": "2.71*sin(t)", "z": "30", "t": [0, 6.2832], "color": "#b04a2f"},
    {"x": "2.02*cos(t)", "y": "2.02*sin(t)", "z": "35", "t": [0, 6.2832], "color": "#b04a2f"},
    {"x": "1.34*cos(t)", "y": "1.34*sin(t)", "z": "40", "t": [0, 6.2832], "color": "#b04a2f"},
    {"x": "3.59*cos(t)", "y": "3.59*sin(t)", "z": "0", "t": [0, 6.2832], "color": "#d63384"},
    {"x": "2.71*cos(t)", "y": "2.71*sin(t)", "z": "0", "t": [0, 6.2832], "color": "#d63384"},
    {"x": "2.02*cos(t)", "y": "2.02*sin(t)", "z": "0", "t": [0, 6.2832], "color": "#d63384"},
    {"x": "1.34*cos(t)", "y": "1.34*sin(t)", "z": "0", "t": [0, 6.2832], "color": "#d63384"}],
  "points3d": [{"at": [3.59, 0, 0], "label": "k = 25"}, {"at": [1.34, 0, 0], "label": "k = 40"}] }
```

*(The surface in this plot is an illustrative hill, $f(x, y) = 20 + 25e^{-(x^2 + y^2)/8}$, chosen to match the heights in Stewart's sketch.)*

The key reading skill: **the surface is steep where level curves are close together and flatter where they are far apart.** Equal steps in $k$ squeezed into a short horizontal distance mean a big rise per unit of ground covered.

The most familiar contour maps are **topographic maps**.

> **Figure 12 — Topographic map of Lonesome Mountain.** Contour lines of elevation (labelled 4000, 4500, 5000, 5500 feet, among others) around the summit "LONESOME MTN.". Two points are marked: $A$ near the top, where the contours are nested closed loops, and $B$ on a flank. Lonesome Creek runs along the bottom right, its valley visible as contours bending upstream.

Walking along a contour line, you neither climb nor descend. The temperature function from the start of the section gives another example: its level curves are called **isothermals** and join places with the same temperature.

> **Figure 13 — World mean sea-level temperatures in January (°C).** A world map divided into coloured bands; the boundaries between bands are the isothermals. Temperatures fall from about 30°C near the equator to below −30°C over Siberia and northern Canada, and the isothermals bulge where continents and ocean currents distort the pattern. (Map from Tarbuck, *Atmosphere: Introduction to Meteorology*.)

The isobars of the chapter-opener weather map are a third example.

### Example 9 — Estimating values from a contour map

A contour map for a function $f$ is shown in Figure 14. Use it to estimate $f(1, 3)$ and $f(4, 5)$.

> **Figure 14 — A contour map with grid.** The square $0 \le x \le 5$, $0 \le y \le 5$ with grid lines at every integer. A large closed curve labelled $50$ surrounds everything; inside it are two "mountains", one centred near $(1.5, 2.5)$ and one near $(4.5, 2.5)$, each with nested closed curves labelled $60$, $70$, $80$ from the outside in. Between the two mountains, along $x \approx 3$, the level stays near $50$ (a saddle region).

*Solution.* The point $(1, 3)$ lies between the level curves labelled $70$ and $80$, a little closer to the $70$ curve. Interpolating by eye,
$$f(1, 3) \approx 73$$
The point $(4, 5)$ lies between the curves labelled $50$ and $60$, a bit past the $50$ curve; similarly,
$$f(4, 5) \approx 56$$

*How to interpolate.* Find the two labelled curves the point lies between, judge what fraction of the gap you have crossed, and take that fraction of the difference in labels. It is the same linear interpolation you use on a table, just done with a ruler.

### Example 10 — Level curves of a linear function

Sketch the level curves of $f(x, y) = 6 - 3x - 2y$ for $k = -6, 0, 6, 12$.

*Solution.* The level curves are
$$6 - 3x - 2y = k \qquad\text{or}\qquad 3x + 2y + (k - 6) = 0$$
For each $k$ this is a line of slope $-\tfrac{3}{2}$, so the level curves form a family of parallel lines. The four requested ones are
$$k = -6:\ 3x + 2y - 12 = 0,\qquad k = 0:\ 3x + 2y - 6 = 0,$$
$$k = 6:\ 3x + 2y = 0,\qquad k = 12:\ 3x + 2y + 6 = 0$$
(Figure 15). They are **equally spaced**: equal steps of $6$ in $k$ shift the line by equal amounts, because the graph of $f$ is a plane (Figure 6 in Unit 1), which has the same steepness everywhere.

> **Figure 15 — Contour map of $f(x, y) = 6 - 3x - 2y$.** Four parallel lines of slope $-3/2$, labelled from lower left to upper right $k = 12$, $k = 6$ (through the origin), $k = 0$ and $k = -6$. Values of $f$ decrease as you move up and to the right.

```plot
{ "title": "Figure 15 — level curves 3x + 2y = 6 − k", "width": 460, "height": 360,
  "xRange": [-5, 6], "yRange": [-5, 6],
  "curves": [{"fn": "(-6 - 3*x)/2", "color": "#d63384", "label": "k = 12"},
             {"fn": "(0 - 3*x)/2", "color": "#d63384", "label": "k = 6"},
             {"fn": "(6 - 3*x)/2", "color": "#d63384", "label": "k = 0"},
             {"fn": "(12 - 3*x)/2", "color": "#d63384", "label": "k = −6"}] }
```

### Example 11 — Level curves of the hemisphere function

Sketch the level curves of $g(x, y) = \sqrt{9 - x^2 - y^2}$ for $k = 0, 1, 2, 3$.

*Solution.* The level curves are
$$\sqrt{9 - x^2 - y^2} = k \qquad\text{or}\qquad x^2 + y^2 = 9 - k^2$$
(squaring is safe here because both sides are nonnegative, since $k \ge 0$). These are concentric circles centred at $(0, 0)$ with radius $\sqrt{9 - k^2}$:

| $k$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| radius $\sqrt{9 - k^2}$ | 3 | $\sqrt{8} \approx 2.83$ | $\sqrt{5} \approx 2.24$ | 0 (just the origin) |

(Figure 16.) Lift each circle to its height $k$ and you rebuild the hemisphere of Figure 7. Notice the circles get *closer together* toward the outside: the hemisphere is steepest near its rim, where it plunges vertically to the $xy$-plane.

> **Figure 16 — Contour map of $g(x, y) = \sqrt{9 - x^2 - y^2}$.** Concentric circles about the origin: $k = 0$ of radius 3 (through $(3, 0)$), $k = 1$ of radius about 2.83, $k = 2$ of radius about 2.24, and $k = 3$ shrunk to the single point at the origin.

```plot
{ "title": "Figure 16 — circles x² + y² = 9 − k²", "width": 400, "height": 380,
  "xRange": [-4, 4], "yRange": [-3.8, 3.8],
  "curves": [{"polar": "3", "t": [0, 6.2832], "color": "#d63384", "label": "k = 0"},
             {"polar": "sqrt(8)", "t": [0, 6.2832], "color": "#d63384", "label": "k = 1"},
             {"polar": "sqrt(5)", "t": [0, 6.2832], "color": "#d63384", "label": "k = 2"}],
  "points": [{"x": 0, "y": 0, "label": "k = 3"}, {"x": 3, "y": 0, "label": "(3, 0)"}] }
```

### Example 12 — Level curves of the elliptic paraboloid

Sketch some level curves of $h(x, y) = 4x^2 + y^2$.

*Solution.* The level curves are
$$4x^2 + y^2 = k \qquad\text{or}\qquad \frac{x^2}{k/4} + \frac{y^2}{k} = 1$$
For $k > 0$ this is an ellipse with semiaxes $\sqrt{k}/2$ (along $x$) and $\sqrt{k}$ (along $y$); for $k = 0$ it is the single point $(0, 0)$. Figure 17(a) shows a computer contour map with $k = 0.25, 0.5, 0.75, \dots, 4$, and Figure 17(b) lifts those ellipses up to the paraboloid, where they become its horizontal traces. You can see the surface being assembled from its level curves.

> **Figure 17(a) — Contour map of $h(x, y) = 4x^2 + y^2$.** Nested ellipses centred at the origin, each twice as tall (in $y$) as it is wide (in $x$), for $k = 0.25, 0.5, \dots, 4$. Because $k$ grows like the *square* of the size, the ellipses crowd together as they move outward.

```plot
{ "title": "Figure 17(a) — ellipses 4x² + y² = k, k = 0.25, 0.5, …, 4", "width": 380, "height": 440,
  "xRange": [-1.4, 1.4], "yRange": [-2.3, 2.3],
  "curves": [
    {"param": {"x": "sqrt(0.25)/2*cos(t)", "y": "sqrt(0.25)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384"},
    {"param": {"x": "sqrt(0.5)/2*cos(t)", "y": "sqrt(0.5)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384"},
    {"param": {"x": "sqrt(0.75)/2*cos(t)", "y": "sqrt(0.75)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384"},
    {"param": {"x": "sqrt(1)/2*cos(t)", "y": "sqrt(1)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384"},
    {"param": {"x": "sqrt(1.5)/2*cos(t)", "y": "sqrt(1.5)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384"},
    {"param": {"x": "sqrt(2)/2*cos(t)", "y": "sqrt(2)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384"},
    {"param": {"x": "sqrt(2.5)/2*cos(t)", "y": "sqrt(2.5)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384"},
    {"param": {"x": "sqrt(3)/2*cos(t)", "y": "sqrt(3)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384"},
    {"param": {"x": "sqrt(3.5)/2*cos(t)", "y": "sqrt(3.5)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384"},
    {"param": {"x": "sqrt(4)/2*cos(t)", "y": "sqrt(4)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384", "label": "k = 4"}] }
```

*(Plotted: $k = 0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 3.5, 4$; the book's map uses every multiple of $0.25$.)*

> **Figure 17(b) — Horizontal traces are raised level curves.** The bowl $z = 4x^2 + y^2$ with the ellipses of part (a) drawn on it at their heights $z = k$.

```plot
{ "type": "3d", "title": "Figure 17(b) — the level curves lifted onto z = 4x² + y²", "width": 460, "height": 400,
  "box": {"x": [-1.2, 1.2], "y": [-2.2, 2.2], "z": [0, 4]},
  "paramSurfaces": [{"x": "u*cos(v)/2", "y": "u*sin(v)", "z": "u*u", "u": [0, 2], "v": [0, 6.2832], "grid": 20, "color": "#c9b84a"}],
  "curves3d": [
    {"x": "0.5*cos(t)", "y": "sin(t)", "z": "1", "t": [0, 6.2832], "color": "#d63384"},
    {"x": "0.7071*cos(t)", "y": "1.4142*sin(t)", "z": "2", "t": [0, 6.2832], "color": "#d63384"},
    {"x": "0.866*cos(t)", "y": "1.732*sin(t)", "z": "3", "t": [0, 6.2832], "color": "#d63384"},
    {"x": "cos(t)", "y": "2*sin(t)", "z": "4", "t": [0, 6.2832], "color": "#d63384"}] }
```

### Example 13 — Contour plot of the Cobb–Douglas function

Plot level curves for the Cobb–Douglas production function of Example 3.

*Solution.* Figure 18 is a computer contour plot of
$$P(L, K) = 1.01\,L^{0.75}K^{0.25}$$
with each level curve labelled by its production value. The curve labelled $140$, for instance, is every combination of labour $L$ and capital $K$ that yields production $P = 140$. Along any one curve, **as $L$ increases, $K$ decreases**, and vice versa: you can trade labour for capital and keep output fixed.

To see why algebraically, solve $P = 1.01L^{0.75}K^{0.25}$ for $K$:
$$K = \left(\frac{P}{1.01\,L^{0.75}}\right)^{4} = \frac{P^4}{1.01^4\,L^{3}}$$
For fixed $P$ this is a decreasing function of $L$. Economists call these level curves **isoquants**; their slope is the rate at which capital can replace labour, which you will compute with partial derivatives in Section 14.3.

> **Figure 18 — Contour plot of $P = 1.01L^{0.75}K^{0.25}$.** The square $0 \le L, K \le 300$. Four decreasing, convex curves labelled $100$, $140$, $180$, $220$, each sweeping from the top of the square down toward the right edge; higher production values lie further up and to the right.

```plot
{ "title": "Figure 18 — isoquants 1.01 L^0.75 K^0.25 = P", "width": 460, "height": 400,
  "xRange": [0, 300], "yRange": [0, 300], "xStep": 100, "yStep": 100, "xLabel": "L", "yLabel": "K",
  "curves": [{"fn": "pow(100/(1.01*pow(x,0.75)),4)", "domain": [68.5, 300], "color": "#d63384", "label": "100"},
             {"fn": "pow(140/(1.01*pow(x,0.75)),4)", "domain": [107.1, 300], "color": "#d63384", "label": "140"},
             {"fn": "pow(180/(1.01*pow(x,0.75)),4)", "domain": [150.2, 300], "color": "#d63384", "label": "180"},
             {"fn": "pow(220/(1.01*pow(x,0.75)),4)", "domain": [195.6, 300], "color": "#d63384", "label": "220"}] }
```

For some purposes a contour map beats a graph. Compare Figure 18 with Figure 8: reading "which $(L, K)$ give $P = 140$?" is immediate from the contour plot and nearly impossible from the surface. The same was true when estimating values in Example 9.

## Computer-generated level curves and graphs

Figure 19 pairs computer contour maps with the corresponding graphs. In part (c) the level curves crowd together near the origin, and correspondingly the graph in part (d) is very steep there.

> **Figure 19(a) — Level curves of $f(x, y) = -xye^{-x^2-y^2}$.** Four families of small closed loops, one centred in each quadrant near $(\pm 0.7, \pm 0.7)$, plus the coordinate axes (where $f = 0$). The function is positive in the second and fourth quadrants and negative in the first and third.

> **Figure 19(b) — Two views of $f(x, y) = -xye^{-x^2-y^2}$.** Two peaks (over the second and fourth quadrants, height $1/(2e) \approx 0.18$ at $(\mp\tfrac{1}{\sqrt2}, \pm\tfrac{1}{\sqrt2})$) and two pits of the same depth (over the first and third quadrants), flattening to $0$ far from the origin.

```plot
{ "type": "3d", "title": "Figure 19(b) — f = −xy e^(−x² − y²)", "width": 460, "height": 360,
  "box": {"x": [-2.5, 2.5], "y": [-2.5, 2.5], "z": [-0.2, 0.2]},
  "surfaces": [{"fn": "-x*y*exp(-x*x - y*y)", "x": [-2.5, 2.5], "y": [-2.5, 2.5], "grid": 34, "color": "#b07ad1"}] }
```

```plot
{ "type": "3d", "title": "Figure 19(b), second view", "width": 460, "height": 360,
  "box": {"x": [-2.5, 2.5], "y": [-2.5, 2.5], "z": [-0.2, 0.2]}, "view": {"azimuth": 10, "elevation": 15},
  "surfaces": [{"fn": "-x*y*exp(-x*x - y*y)", "x": [-2.5, 2.5], "y": [-2.5, 2.5], "grid": 34, "color": "#b07ad1"}] }
```

> **Figure 19(c) — Level curves of $f(x, y) = \dfrac{-3y}{x^2 + y^2 + 1}$.** The $x$-axis (level $0$) and two families of nested circles, one family above the axis (negative levels) and one below (positive levels), all crowding toward the origin. Setting $\frac{-3y}{x^2+y^2+1} = k$ and completing the square gives $x^2 + \left(y + \frac{3}{2k}\right)^2 = \frac{9}{4k^2} - 1$: circles centred on the $y$-axis at $\left(0, -\frac{3}{2k}\right)$, real only when $|k| < \tfrac32$. Plotted: $k = \pm 0.3, \pm 0.6, \pm 0.9, \pm 1.2$.

```plot
{ "title": "Figure 19(c) — level curves of −3y/(x² + y² + 1)", "width": 440, "height": 440,
  "xRange": [-5, 5], "yRange": [-5, 5],
  "lines": [{"type": "horizontal", "y": 0, "color": "#d63384"}],
  "curves": [
    {"param": {"x": "sqrt(9/(4*0.09)-1)*cos(t)", "y": "-1.5/0.3 + sqrt(9/(4*0.09)-1)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384"},
    {"param": {"x": "sqrt(9/(4*0.36)-1)*cos(t)", "y": "-1.5/0.6 + sqrt(9/(4*0.36)-1)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384"},
    {"param": {"x": "sqrt(9/(4*0.81)-1)*cos(t)", "y": "-1.5/0.9 + sqrt(9/(4*0.81)-1)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384"},
    {"param": {"x": "sqrt(9/(4*1.44)-1)*cos(t)", "y": "-1.5/1.2 + sqrt(9/(4*1.44)-1)*sin(t)"}, "t": [0, 6.2832], "color": "#d63384"},
    {"param": {"x": "sqrt(9/(4*0.09)-1)*cos(t)", "y": "1.5/0.3 + sqrt(9/(4*0.09)-1)*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"param": {"x": "sqrt(9/(4*0.36)-1)*cos(t)", "y": "1.5/0.6 + sqrt(9/(4*0.36)-1)*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"param": {"x": "sqrt(9/(4*0.81)-1)*cos(t)", "y": "1.5/0.9 + sqrt(9/(4*0.81)-1)*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"param": {"x": "sqrt(9/(4*1.44)-1)*cos(t)", "y": "1.5/1.2 + sqrt(9/(4*1.44)-1)*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"}],
  "annotations": [{"x": 2.6, "y": -4.4, "text": "k > 0", "color": "#d63384"}, {"x": 2.6, "y": 4.4, "text": "k < 0", "color": "#1f6fb2"}] }
```

> **Figure 19(d) — Graph of $f(x, y) = \dfrac{-3y}{x^2 + y^2 + 1}$.** A surface with a ridge (maximum $3/2$ at $(0, -1)$) on one side of the $x$-axis and a trough (minimum $-3/2$ at $(0, 1)$) on the other, joined by a steep slope through the origin, and levelling off toward $0$ far away.

```plot
{ "type": "3d", "title": "Figure 19(d) — f = −3y/(x² + y² + 1)", "width": 460, "height": 360,
  "box": {"x": [-4, 4], "y": [-4, 4], "z": [-1.6, 1.6]},
  "surfaces": [{"fn": "-3*y/(x*x + y*y + 1)", "x": [-4, 4], "y": [-4, 4], "grid": 32, "color": "#5b8fd1"}] }
```

---

## Functions of three or more variables

> **Definition (function of three variables).** A **function of three variables** $f$ is a rule that assigns to each ordered triple $(x, y, z)$ in a domain $D \subset \mathbb{R}^3$ a unique real number $f(x, y, z)$.

For example, temperature $T$ on the earth's surface depends on longitude $x$, latitude $y$ and time $t$: $T = f(x, y, t)$.

### Example 14 — A domain in space

Find the domain of $f$ if
$$f(x, y, z) = \ln(z - y) + xy \sin z$$

*Solution.* The term $xy\sin z$ is defined everywhere; only the logarithm restricts. We need $z - y > 0$, so
$$D = \{(x, y, z) \in \mathbb{R}^3 \mid z > y\}$$
This is a **half-space**: all points strictly above the plane $z = y$ (the plane itself excluded). Note that $x$ is completely free, so the boundary plane contains the whole $x$-direction.

## Level surfaces

The graph of a function of three variables would be the set of points $(x, y, z, f(x, y, z))$, which lives in four-dimensional space, so we cannot draw it. Instead we look at its **level surfaces**
$$f(x, y, z) = k$$
where $k$ is a constant. As a point moves along a level surface, the value of $f$ stays fixed, just as on a level curve.

### Example 15 — Concentric spheres

Find the level surfaces of $f(x, y, z) = x^2 + y^2 + z^2$.

*Solution.* The level surfaces are
$$x^2 + y^2 + z^2 = k, \qquad k \ge 0$$
a family of concentric spheres centred at the origin with radius $\sqrt{k}$ ($k = 0$ gives the single point $O$). As $(x, y, z)$ moves over any sphere centred at $O$, the value of $f$, the squared distance from the origin, does not change (Figure 20).

> **Figure 20 — Level surfaces of $f(x, y, z) = x^2 + y^2 + z^2$.** Three nested spheres $x^2 + y^2 + z^2 = 1$, $= 4$ and $= 9$ (radii 1, 2, 3), with a wedge cut away so that the inner spheres are visible.

```plot
{ "type": "3d", "title": "Figure 20 — spheres x² + y² + z² = 1, 4, 9 (cut away)", "width": 460, "height": 420,
  "box": {"x": [-3, 3], "y": [-3, 3], "z": [-3, 3]}, "aspect": "equal",
  "paramSurfaces": [
    {"x": "3*sin(v)*cos(u)", "y": "3*sin(v)*sin(u)", "z": "3*cos(v)", "u": [1.5708, 6.2832], "v": [0, 3.1416], "grid": 22, "color": "#5b8fd1"},
    {"x": "2*sin(v)*cos(u)", "y": "2*sin(v)*sin(u)", "z": "2*cos(v)", "u": [1.5708, 6.2832], "v": [0, 3.1416], "grid": 18, "color": "#c9b84a"},
    {"x": "sin(v)*cos(u)", "y": "sin(v)*sin(u)", "z": "cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 14, "color": "#d1735b"}] }
```

## Functions of $n$ variables

Nothing stops at three. A **function of $n$ variables** is a rule that assigns a number $z = f(x_1, x_2, \dots, x_n)$ to each $n$-tuple $(x_1, x_2, \dots, x_n)$ of real numbers; $\mathbb{R}^n$ denotes the set of all such $n$-tuples.

For example, suppose a company uses $n$ ingredients in a food product, $c_i$ is the cost per unit of the $i$th ingredient, and $x_i$ units of the $i$th ingredient are used. Then the total ingredient cost is
$$C = f(x_1, x_2, \dots, x_n) = c_1x_1 + c_2x_2 + \cdots + c_nx_n \tag{3}$$
where $C$ is the total cost, each $x_i$ (an input variable) is a quantity of ingredient $i$, and each $c_i$ (a fixed constant) is its unit price. So $f$ is a real-valued function with domain a subset of $\mathbb{R}^n$.

**Vector notation.** Writing $\mathbf{x} = \langle x_1, x_2, \dots, x_n\rangle$, we often write $f(\mathbf{x})$ in place of $f(x_1, \dots, x_n)$. Equation 3 becomes
$$f(\mathbf{x}) = \mathbf{c} \cdot \mathbf{x}$$
where $\mathbf{c} = \langle c_1, c_2, \dots, c_n\rangle$ is the price vector and $\mathbf{c}\cdot\mathbf{x}$ is the dot product in $V_n$, the $n$-dimensional vector space. Points $(x_1, \dots, x_n)$ of $\mathbb{R}^n$ correspond one-to-one with their position vectors, so there are three ways of looking at a function defined on a subset of $\mathbb{R}^n$:

1. as a function of $n$ real variables $x_1, x_2, \dots, x_n$;
2. as a function of a single point variable $(x_1, x_2, \dots, x_n)$;
3. as a function of a single vector variable $\mathbf{x} = \langle x_1, x_2, \dots, x_n\rangle$.

All three will be useful. *Commentary:* the vector view is the one used in quantitative work. A portfolio's value is $\mathbf{p}\cdot\mathbf{x}$ (prices dotted with holdings), a linear regression prediction is $\boldsymbol\beta\cdot\mathbf{x}$, and a multivariate probability density is a function $f(\mathbf{x})$ on $\mathbb{R}^n$. Its level sets (for a normal density, ellipsoids) play exactly the role of the level surfaces above.

---

*End of Unit 2 of Section 14.1. Unit 3 is the exercise set, Exercises 1–75.*
