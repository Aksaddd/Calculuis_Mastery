# Section 6.2 — Volumes: The Disk/Washer Recipe and Other Cross-Sections

*Covers pp. 427–430 of the book (PDF pp. 455–458). This unit collects the disk and washer recipe, applies it about a vertical line, and then finds volumes of three solids that are not solids of revolution: a solid with triangular slices, a pyramid and a wedge. Examples 6–9, Figures 10–17.*

---

## The recipe for solids of revolution

Every solid in Examples 1–5 is a **solid of revolution**: it is swept out when a plane region spins about a line. For all of them the working formula is the definition of volume itself,

$$V = \int_a^b A(x)\,dx \qquad \text{or} \qquad V = \int_c^d A(y)\,dy$$

where $A(x)$ is the area of the slice perpendicular to the $x$-axis at position $x$ (used when the axis of rotation is horizontal), $A(y)$ is the area of the slice perpendicular to the $y$-axis at height $y$ (used when the axis is vertical), $[a, b]$ is the range of $x$ occupied by the solid and $[c, d]$ the range of $y$. All the work is in finding the slice area, and for solids of revolution the slices come in only two shapes.

> **Disks (Examples 1–3).** If the region touches the axis all along, each slice is a solid disk. Find its radius as a function of $x$ (or $y$) and use
> $$A = \pi\,(\text{radius})^2$$
> where the radius is the distance from the axis of rotation to the far edge of the region at that position.

> **Washers (Examples 4–5).** If there is a gap between the region and the axis, each slice is a washer. Read the inner radius $r_{\text{in}}$ and the outer radius $r_{\text{out}}$ off a sketch and subtract the hole from the outer disk:
> $$A = \pi\,(\text{outer radius})^2 - \pi\,(\text{inner radius})^2$$
> where the outer radius $r_{\text{out}}$ is the distance from the axis to the farther boundary curve and the inner radius $r_{\text{in}}$ the distance to the nearer one.

> **Figure 10 — A washer.** A flat ring in a plane perpendicular to the axis: an outer circle of radius $r_{\text{out}}$ and a concentric hole of radius $r_{\text{in}}$, both radii drawn from the common center (which lies on the axis of rotation). The plot draws one with $r_{\text{in}} = 0.6$, $r_{\text{out}} = 1.5$.

```plot
{ "title": "Figure 10 — Washer with inner radius r_in and outer radius r_out", "width": 380, "height": 360, "xRange": [-1.8, 1.8], "yRange": [-1.8, 1.8], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[1.5,0],[1.386,0.574],[1.061,1.061],[0.574,1.386],[0,1.5],[-0.574,1.386],[-1.061,1.061],[-1.386,0.574],[-1.5,0],[-1.386,-0.574],[-1.061,-1.061],[-0.574,-1.386],[0,-1.5],[0.574,-1.386],[1.061,-1.061],[1.386,-0.574],[1.5,0],[0.6,0],[0.554,-0.23],[0.424,-0.424],[0.23,-0.554],[0,-0.6],[-0.23,-0.554],[-0.424,-0.424],[-0.554,-0.23],[-0.6,0],[-0.554,0.23],[-0.424,0.424],[-0.23,0.554],[0,0.6],[0.23,0.554],[0.424,0.424],[0.554,0.23],[0.6,0]], "opacity": 0.35}],
  "curves": [{"param": {"x": "1.5*cos(t)", "y": "1.5*sin(t)"}, "t": [0, 6.2832]}, {"param": {"x": "0.6*cos(t)", "y": "0.6*sin(t)"}, "t": [0, 6.2832], "color": "#b04a2f"}],
  "arrows": [{"from": [0, 0], "to": [1.061, 1.061], "color": "#1f6fb2", "label": "r_out"}, {"from": [0, 0], "to": [0.424, -0.424], "color": "#b04a2f", "label": "r_in"}] }
```

A practical routine that prevents almost every error in these problems:

1. **Sketch the region and the axis.** Mark where the curves meet.
2. **Draw a typical strip perpendicular to the axis.** That strip becomes one disk or washer. Horizontal axis: vertical strip, integrate in $x$. Vertical axis: horizontal strip, integrate in $y$.
3. **Measure radii from the axis**, not from the origin. About $y = k$ a radius is $|k - y|$; about $x = h$ it is $|x - h|$.
4. **Square each radius separately**, then subtract.
5. **Limits are where the solid starts and stops along the axis direction** you are integrating in.

### Example 6 — Rotating about the vertical line $x = -1$

Find the volume of the solid obtained by rotating the region of Example 4 (between $y = x$ and $y = x^2$) about the line $x = -1$.

*Solution.* The axis is vertical, so slice horizontally and integrate in $y$. First rewrite the boundary curves as functions of $y$: the line is $x = y$ and the parabola is $x = \sqrt{y}$ (taking $x \ge 0$). For $0 \le y \le 1$, $\sqrt{y} \ge y$, so the parabola is the right-hand (farther) boundary.

The horizontal slice at height $y$ is a washer centered on the line $x = -1$. Distances from that line are "$x + 1$":

- inner radius (to the line $x = y$): $1 + y$;
- outer radius (to the parabola $x = \sqrt y$): $1 + \sqrt{y}$.

$$A(y) = \pi(\text{outer radius})^2 - \pi(\text{inner radius})^2 = \pi\left(1 + \sqrt{y}\right)^2 - \pi(1 + y)^2$$

Expand: $(1 + \sqrt y)^2 - (1 + y)^2 = (1 + 2\sqrt y + y) - (1 + 2y + y^2) = 2\sqrt y - y - y^2$. The region runs from $y = 0$ to $y = 1$, so

$$V = \int_0^1 A(y)\,dy = \pi\int_0^1 \left[\left(1 + \sqrt y\right)^2 - (1 + y)^2\right]dy = \pi\int_0^1 \left(2\sqrt{y} - y - y^2\right)dy$$

$$= \pi\left[\frac{4y^{3/2}}{3} - \frac{y^2}{2} - \frac{y^3}{3}\right]_0^1 = \pi\left(\frac43 - \frac12 - \frac13\right) = \frac{\pi}{2}$$

> **Figure 11 — A horizontal washer, axis $x = -1$.** The region between $x = y$ and $x = \sqrt{y}$ for $0 \le y \le 1$, the dashed vertical axis $x = -1$, and a horizontal strip at height $y$. Measured from the axis, the strip's near end is at distance $1 + y$ and its far end at distance $1 + \sqrt{y}$; rotating the strip about $x = -1$ produces a washer with those radii.

```plot
{ "title": "Figure 11 — Washer radii 1 + y and 1 + √y about x = −1", "width": 440, "height": 320, "xRange": [-1.4, 1.4], "yRange": [-0.2, 1.3], "xStep": 0.5, "yStep": 0.25,
  "fills": [{"fn": "x", "fn2": "x*x", "domain": [0, 1]}, {"polygon": [[0.36, 0.36], [0.6, 0.36], [0.6, 0.4], [0.36, 0.4]], "color": "#b04a2f", "opacity": 0.6}],
  "curves": [{"fn": "x", "domain": [0, 1.2], "label": "x = y"}, {"fn": "x*x", "domain": [0, 1.12], "color": "#b04a2f", "label": "x = √y"}],
  "lines": [{"type": "vertical", "x": -1, "color": "#6b6b6b", "dash": "6 4"}],
  "arrows": [{"from": [-1, 0.6], "to": [0.6, 0.6], "color": "#b04a2f", "label": "1 + √y", "labelDx": -40, "labelDy": -8}, {"from": [-1, 0.48], "to": [0.38, 0.48], "color": "#1f6fb2", "label": "1 + y", "labelDx": -30, "labelDy": 16}],
  "annotations": [{"x": -1.35, "y": 1.2, "text": "x = −1"}, {"x": 0.95, "y": 1.2, "text": "x = y"}, {"x": 1.05, "y": 0.85, "text": "x = √y"}] }
```

```plot
{ "type": "3d", "title": "Figure 11 — The solid about x = −1 (y drawn vertical)", "width": 460, "height": 360,
  "box": {"x": [-3.1, 1.1], "y": [-2.1, 2.1], "z": [0, 1.1]}, "aspect": "equal", "axesLabels": ["x", "", "y"],
  "paramSurfaces": [
    {"x": "-1 + (1 + sqrt(u))*cos(v)", "y": "(1 + sqrt(u))*sin(v)", "z": "u", "u": [0, 1], "v": [0, 6.2832], "grid": 24, "color": "#d1885b", "opacity": 0.3},
    {"x": "-1 + (1 + u)*cos(v)", "y": "(1 + u)*sin(v)", "z": "u", "u": [0, 1], "v": [0, 6.2832], "grid": 24, "color": "#5b8fd1", "opacity": 0.45},
    {"x": "-1 + (1.36 + 0.24*u)*cos(v)", "y": "(1.36 + 0.24*u)*sin(v)", "z": "0.36", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#b04a2f", "opacity": 0.9}
  ] }
```

Same region, three axes, three answers: $2\pi/15$ about the $x$-axis, $8\pi/15$ about $y = 2$, $\pi/2$ about $x = -1$. The region never changed; only the circles its points travel around did.

---

## Solids that are not solids of revolution

The definition $V = \int A(x)\,dx$ never mentioned rotation. Any solid whose slices you can measure is fair game. The skill is the same: pick a slicing direction, describe one slice in terms of the slicing variable, find its area.

### Example 7 — A solid with equilateral-triangle cross-sections

A solid has a circular base of radius 1. Its cross-sections perpendicular to the base, taken in parallel planes, are equilateral triangles. Find its volume.

*Solution.* Put the base in the $xy$-plane as the disk $x^2 + y^2 \le 1$ and slice perpendicular to the $x$-axis. At position $x$ the slice stands on the chord $AB$ of the circle; let $B = (x, y)$ be the chord's upper endpoint, so $y = \sqrt{1 - x^2}$ and the chord has length

$$|AB| = 2\sqrt{1 - x^2}$$

The slice is an equilateral triangle $ABC$ with that side. Splitting it down the middle gives two 30–60–90 triangles with short leg $y$, so the triangle's height is $\sqrt3\,y = \sqrt3\sqrt{1 - x^2}$. Hence

$$A(x) = \tfrac12 \cdot 2\sqrt{1 - x^2} \cdot \sqrt3\sqrt{1 - x^2} = \sqrt3\,(1 - x^2)$$

where $\tfrac12 \cdot$ base $\cdot$ height is the triangle area formula. The base disk runs from $x = -1$ to $x = 1$, and $A$ is even, so

$$V = \int_{-1}^{1} \sqrt3(1 - x^2)\,dx = 2\int_0^1 \sqrt3(1 - x^2)\,dx = 2\sqrt3\left[x - \frac{x^3}{3}\right]_0^1 = 2\sqrt3 \cdot \frac23 = \frac{4\sqrt3}{3}$$

(The area of an equilateral triangle of side $s$ is $\tfrac{\sqrt3}{4}s^2$; with $s = 2\sqrt{1-x^2}$ that gives the same $A(x)$, which is a good cross-check.)

> **Figure 12 — The solid of Example 7.** A computer-drawn solid sitting on a circular disk of radius 1. Every slice perpendicular to one diameter is an equilateral triangle standing on the corresponding chord, so the solid rises to a sharp ridge along that diameter (height $\sqrt3$ at the center) and tapers to points at the two ends.

```plot
{ "type": "3d", "title": "Figure 12 — Circular base, equilateral-triangle cross-sections", "width": 460, "height": 360,
  "box": {"x": [-1.1, 1.1], "y": [-1.1, 1.1], "z": [0, 1.8]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u", "y": "sqrt(1 - u*u)*(1 - v)", "z": "1.7321*sqrt(1 - u*u)*v", "u": [-1, 1], "v": [0, 1], "grid": 24, "color": "#5b8fd1", "opacity": 0.8},
    {"x": "u", "y": "-sqrt(1 - u*u)*(1 - v)", "z": "1.7321*sqrt(1 - u*u)*v", "u": [-1, 1], "v": [0, 1], "grid": 24, "color": "#8fb3e3", "opacity": 0.8},
    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "0", "u": [0, 1], "v": [0, 6.2832], "grid": 16, "color": "#d1885b", "opacity": 0.35},
    {"x": "0.4", "y": "0.9165*(2*u - 1)*(1 - v)", "z": "1.5875*v", "u": [0, 1], "v": [0, 1], "grid": 10, "color": "#b04a2f", "opacity": 0.9}
  ] }
```

> **Figure 13 — Setting up Example 7.** (a) The solid with a typical triangular slice $ABC$ at distance $x$ from the origin. (b) Its base: the unit circle, with the vertical chord from $A$ to $B(x, y)$ at position $x$, where $y = \sqrt{1 - x^2}$. (c) The slice itself: an equilateral triangle with base $AB$ of length $2y$, base angles $60^\circ$, and height $\sqrt3\,y$ from the midpoint of $AB$ to the apex $C$.

```plot
{ "title": "Figure 13(b) — The base and the chord AB", "width": 360, "height": 340, "xRange": [-1.3, 1.3], "yRange": [-1.3, 1.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "sqrt(1 - x*x)", "fn2": "-sqrt(1 - x*x)", "domain": [-1, 1], "opacity": 0.15}],
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "label": "y = √(1 − x²)"}],
  "lines": [{"type": "segment", "from": [0.4, -0.9165], "to": [0.4, 0.9165], "color": "#b04a2f", "width": 2}],
  "points": [{"x": 0.4, "y": 0.9165, "label": "B(x, y)"}, {"x": 0.4, "y": -0.9165, "label": "A"}, {"x": -1, "y": 0, "label": "−1"}, {"x": 1, "y": 0, "label": "1"}] }
```

```plot
{ "title": "Figure 13(c) — The cross-section: equilateral triangle on AB", "width": 360, "height": 320, "xRange": [-1.3, 1.3], "yRange": [-0.2, 1.8], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[-0.9165, 0], [0.9165, 0], [0, 1.5875]], "color": "#b04a2f", "opacity": 0.25}],
  "lines": [{"type": "segment", "from": [-0.9165, 0], "to": [0.9165, 0], "color": "#1f2430", "width": 1.6}, {"type": "segment", "from": [0.9165, 0], "to": [0, 1.5875], "color": "#1f2430", "width": 1.6}, {"type": "segment", "from": [0, 1.5875], "to": [-0.9165, 0], "color": "#1f2430", "width": 1.6}, {"type": "segment", "from": [0, 0], "to": [0, 1.5875], "color": "#888", "dash": "4 3"}],
  "points": [{"x": -0.9165, "y": 0, "label": "A"}, {"x": 0.9165, "y": 0, "label": "B"}, {"x": 0, "y": 1.5875, "label": "C"}],
  "annotations": [{"x": 0.05, "y": 0.75, "text": "√3 y"}, {"x": 0.4, "y": -0.13, "text": "y"}, {"x": -0.5, "y": -0.13, "text": "y"}, {"x": -0.75, "y": 0.1, "text": "60°"}, {"x": 0.6, "y": 0.1, "text": "60°"}] }
```

### Example 8 — Volume of a pyramid

Find the volume of a pyramid whose base is a square of side $L$ and whose height is $h$.

*Solution.* Put the apex at the origin $O$ and run the $x$-axis down the pyramid's central axis, so the base is the square at $x = h$. The plane $P_x$ perpendicular to the axis at $x$ cuts the pyramid in a square; call its side $s$.

To get $s$ in terms of $x$, look at the side view (Figure 15): the triangle from the apex to the middle of a slice (legs $x$ and $s/2$) is similar to the triangle from the apex to the middle of the base (legs $h$ and $L/2$). Therefore

$$\frac{x}{h} = \frac{s/2}{L/2} = \frac{s}{L} \qquad\Longrightarrow\qquad s = \frac{Lx}{h}$$

(Equivalently: the edge $OP$ in the side view is the line through the origin with slope $\tfrac{L/2}{h} = \tfrac{L}{2h}$, i.e. $y = \tfrac{L}{2h}x$, and $s$ is twice that $y$.) The slice area is

$$A(x) = s^2 = \frac{L^2}{h^2}x^2$$

and the pyramid occupies $0 \le x \le h$, so

$$V = \int_0^h A(x)\,dx = \int_0^h \frac{L^2}{h^2}x^2\,dx = \frac{L^2}{h^2}\left[\frac{x^3}{3}\right]_0^h = \frac{L^2 h}{3}$$

This is the familiar "one-third base times height". The $\tfrac13$ is not a geometric accident; it is $\int_0^1 t^2\,dt$, the price of a cross-section that grows like the square of the distance from the apex. The same argument works for *any* cone-shaped solid (any base, apex anywhere above it): Exercises 49, 53 and 54.

> **Figure 14 — The pyramid on its side.** A square pyramid with apex at the origin $O$, the $x$-axis along its central axis, height $h$ along that axis and square base of side $L$ standing at $x = h$; a square slice of side $s$ at position $x$. The plot uses $L = 2$, $h = 3$, with the slice at $x = 2$ (side $s = 4/3$).

```plot
{ "type": "3d", "title": "Figure 14 — Pyramid with apex O at the origin (L = 2, h = 3)", "width": 460, "height": 340,
  "box": {"x": [0, 3.2], "y": [-1.2, 1.2], "z": [-1.2, 1.2]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u", "y": "u/3", "z": "(2*v - 1)*u/3", "u": [0, 3], "v": [0, 1], "grid": 10, "color": "#5b8fd1", "opacity": 0.55},
    {"x": "u", "y": "-u/3", "z": "(2*v - 1)*u/3", "u": [0, 3], "v": [0, 1], "grid": 10, "color": "#5b8fd1", "opacity": 0.55},
    {"x": "u", "y": "(2*v - 1)*u/3", "z": "u/3", "u": [0, 3], "v": [0, 1], "grid": 10, "color": "#8fb3e3", "opacity": 0.55},
    {"x": "u", "y": "(2*v - 1)*u/3", "z": "-u/3", "u": [0, 3], "v": [0, 1], "grid": 10, "color": "#8fb3e3", "opacity": 0.55},
    {"x": "2", "y": "(2*u - 1)*2/3", "z": "(2*v - 1)*2/3", "u": [0, 1], "v": [0, 1], "grid": 6, "color": "#b04a2f", "opacity": 0.9}
  ],
  "points3d": [{"at": [0, 0, 0], "label": "O"}, {"at": [2, 0.7, 0.7], "label": "s"}, {"at": [3, 1, 1], "label": "P"}] }
```

> **Figure 15 — Similar triangles in the side view.** The top half of the pyramid seen from the side: the line $OP$ from the apex $O$ to a top corner $P$ of the base. At distance $x$ from $O$ the half-slice has height $s/2$; at distance $h$ the half-base has height $L/2$. The two right triangles are similar.

```plot
{ "title": "Figure 15 — Side view: x/h = (s/2)/(L/2)  (L = 2, h = 3)", "width": 440, "height": 300, "xRange": [-0.2, 3.5], "yRange": [-1.3, 1.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0, 0], [3, 1], [3, -1]], "opacity": 0.15}],
  "curves": [{"fn": "x/3", "domain": [0, 3], "label": "OP: y = Lx/(2h)"}, {"fn": "-x/3", "domain": [0, 3]}],
  "lines": [{"type": "vertical", "x": 3, "yRange": [-1, 1], "color": "#1f2430", "width": 1.6}, {"type": "vertical", "x": 2, "yRange": [-0.667, 0.667], "color": "#b04a2f", "width": 1.6}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 3, "y": 1, "label": "P"}],
  "annotations": [{"x": 2.05, "y": 0.3, "text": "s/2"}, {"x": 3.05, "y": 0.5, "text": "L/2"}, {"x": 1.0, "y": -0.15, "text": "x"}, {"x": 2.5, "y": -0.15, "text": "h"}] }
```

> **Note (placement is a choice).** Nothing forced the apex to sit at the origin; that choice just made $s$ proportional to $x$. If instead you center the base at the origin in the plane $y = 0$ and put the apex on the positive $y$-axis at height $h$ (Figure 16), then the horizontal slice at height $y$ is a square whose side shrinks linearly from $L$ at $y = 0$ to $0$ at $y = h$, namely $s = \tfrac{L}{h}(h - y)$, and you can check that
> $$V = \int_0^h \frac{L^2}{h^2}(h - y)^2\,dy = \frac{L^2 h}{3}$$
> Here $y$ is the height of the slice above the base, $L$ the base side and $h$ the pyramid's height. Same answer, as the orientation note in Unit 1 promised.

> **Figure 16 — The pyramid standing upright.** Side view of the same pyramid with the center of its base at the origin and its apex on the positive $y$-axis at height $h$; a horizontal slice at height $y$. The plot uses $L = 2$, $h = 3$, slice at $y = 1$ (side $4/3$).

```plot
{ "title": "Figure 16 — Base centered at the origin, apex at (0, h)", "width": 360, "height": 340, "xRange": [-1.6, 1.6], "yRange": [-0.3, 3.4], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[-1, 0], [1, 0], [0, 3]], "opacity": 0.2}],
  "lines": [{"type": "segment", "from": [-1, 0], "to": [0, 3], "color": "#1f6fb2", "width": 1.6}, {"type": "segment", "from": [1, 0], "to": [0, 3], "color": "#1f6fb2", "width": 1.6}, {"type": "horizontal", "y": 1, "xRange": [-0.667, 0.667], "color": "#b04a2f", "width": 2}],
  "points": [{"x": 0, "y": 3, "label": "(0, h)"}],
  "annotations": [{"x": 0.75, "y": 1.05, "text": "slice at height y"}, {"x": 0.3, "y": -0.2, "text": "L"}] }
```

### Example 9 — A wedge cut from a cylinder

A wedge is cut out of a circular cylinder of radius 4 by two planes. One plane is perpendicular to the cylinder's axis; the other meets the first at an angle of $30^\circ$ along a diameter of the cylinder. Find the volume of the wedge.

*Solution.* Lay the $x$-axis along the diameter where the two planes meet. The wedge sits on half of the cylinder's circular cross-section, so its base is the half-disk under the semicircle

$$y = \sqrt{16 - x^2}, \qquad -4 \le x \le 4$$

Slice perpendicular to the $x$-axis. At position $x$ the slice is a right triangle $ABC$: its horizontal leg $AB$ runs across the base from the $x$-axis to the semicircle, so $|AB| = y = \sqrt{16 - x^2}$; its vertical leg $BC$ rises from the base to the slanted plane, which climbs at $30^\circ$, so

$$|BC| = y\tan 30^\circ = \frac{\sqrt{16 - x^2}}{\sqrt3}$$

The slice area is

$$A(x) = \tfrac12\,|AB|\,|BC| = \tfrac12\sqrt{16 - x^2}\cdot\frac{\sqrt{16 - x^2}}{\sqrt3} = \frac{16 - x^2}{2\sqrt3}$$

The integrand is even, so

$$V = \int_{-4}^{4} \frac{16 - x^2}{2\sqrt3}\,dx = \frac{1}{\sqrt3}\int_0^4 (16 - x^2)\,dx = \frac{1}{\sqrt3}\left[16x - \frac{x^3}{3}\right]_0^4 = \frac{1}{\sqrt3}\left(64 - \frac{64}{3}\right) = \frac{128}{3\sqrt3}$$

That is about $24.6$, roughly $42\%$ of the half-cylinder of radius 4 and height $4/\sqrt3$ that just encloses the wedge: plausible, since the wedge thins to nothing along the $x$-axis. Exercise 64 asks you to redo this with slices *parallel* to the line where the planes meet; you get rectangles instead of triangles and, of course, the same volume.

> **Figure 17 — The wedge.** Top: the cylinder of radius 4 standing on the $xy$-plane, with the wedge cut from its base by a plane through the diameter on the $x$-axis tilted up at $30^\circ$; a triangular slice $ABC$ at position $x$ is shaded, with $A$ on the $x$-axis, $B$ on the semicircle $y = \sqrt{16 - x^2}$, and $C$ directly above $B$ on the tilted plane. Bottom: that slice flattened out, a right triangle with the $30^\circ$ angle at $A$, horizontal leg $y$ and vertical leg $BC$.

```plot
{ "type": "3d", "title": "Figure 17 — Wedge cut from a cylinder of radius 4 (slice at x = 1)", "width": 480, "height": 360,
  "box": {"x": [-4.2, 4.2], "y": [-4.2, 4.2], "z": [0, 3.2]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "4*cos(u)", "y": "4*sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 3], "grid": 26, "color": "#9aa6b8", "opacity": 0.12},
    {"x": "u", "y": "v*sqrt(16 - u*u)", "z": "0.57735*v*sqrt(16 - u*u)", "u": [-4, 4], "v": [0, 1], "grid": 20, "color": "#5b8fd1", "opacity": 0.7},
    {"x": "u", "y": "sqrt(16 - u*u)", "z": "0.57735*v*sqrt(16 - u*u)", "u": [-4, 4], "v": [0, 1], "grid": 20, "color": "#8fb3e3", "opacity": 0.7},
    {"x": "1", "y": "3.873*u", "z": "0.57735*3.873*u*v", "u": [0, 1], "v": [0, 1], "grid": 8, "color": "#b04a2f", "opacity": 0.9}
  ],
  "points3d": [{"at": [1, 0, 0], "label": "A"}, {"at": [1, 3.873, 0], "label": "B"}, {"at": [1, 3.873, 2.236], "label": "C"}] }
```

```plot
{ "title": "Figure 17 — The slice ABC: a 30° right triangle", "width": 420, "height": 260, "xRange": [-0.4, 4.6], "yRange": [-0.4, 2.6], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0, 0], [3.873, 0], [3.873, 2.236]], "color": "#b04a2f", "opacity": 0.25}],
  "lines": [{"type": "segment", "from": [0, 0], "to": [3.873, 0], "color": "#1f2430", "width": 1.6}, {"type": "segment", "from": [3.873, 0], "to": [3.873, 2.236], "color": "#1f2430", "width": 1.6}, {"type": "segment", "from": [0, 0], "to": [3.873, 2.236], "color": "#1f2430", "width": 1.6}],
  "points": [{"x": 0, "y": 0, "label": "A"}, {"x": 3.873, "y": 0, "label": "B"}, {"x": 3.873, "y": 2.236, "label": "C"}],
  "annotations": [{"x": 0.6, "y": 0.12, "text": "30°"}, {"x": 1.9, "y": -0.25, "text": "y = √(16 − x²)"}, {"x": 3.95, "y": 1.1, "text": "y tan 30°"}] }
```

**Choosing the slices.** In Examples 7–9 the base was a disk or half-disk, and the slices were taken perpendicular to a diameter because then every slice has the *same shape* (triangle) and only its size changes with $x$. That is the property to look for: a direction in which the cross-sections are similar figures, so that one formula covers them all.

---

*End of Unit 2 of Section 6.2. Unit 3 lists Exercises 1–72.*
