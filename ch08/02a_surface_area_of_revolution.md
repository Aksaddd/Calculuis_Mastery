# Section 8.2 — Area of a Surface of Revolution

*Covers pp. 532–537 of the book (PDF pp. 560–565). Builds the surface-area integral from cylinders, cones and frustums, the same way Section 8.1 built arc length from polygons, then works three examples. Examples 1–3; Figures 1–7.*

---

## What we are trying to measure

Rotate a curve about a line and it sweeps out a **surface of revolution**. It is the "skin" of the solids of revolution you sliced up in Sections 6.2 and 6.3: the volume formulas measured what is inside, this section measures the wrapping.

What should "area" mean for a curved surface? The guiding intuition is paint. A surface has area $A$ if covering it takes the same amount of paint as covering a flat region of area $A$. That suggests a strategy: find surfaces that can be cut and flattened without stretching, use their flat areas as the definition, and then approximate everything else by pieces of those.

### Cylinders

Slit a circular cylinder of radius $r$ and height $h$ down one side and unroll it. You get a rectangle whose width is the circumference of the base, $2\pi r$, and whose height is $h$. So the lateral area (sides only, no lids) is

$$A = 2\pi r h$$

where $r$ is the radius of the cylinder, $h$ its height, and $2\pi r$ the distance once around.

> **Figure 1 — Unrolling a cylinder.** A circular cylinder of radius $r$ and height $h$ with a vertical dashed "cut" line down its side; beneath it, the same lateral surface laid flat as a rectangle of width $2\pi r$ and height $h$.

```plot
{ "type": "3d", "title": "Figure 1 — cylinder of radius 1, height 2", "width": 420, "height": 340,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 2.5]}, "aspect": "equal",
  "paramSurfaces": [{"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 2], "grid": 24, "color": "#7fb6dd"}],
  "curves3d": [{"x": "1", "y": "0", "z": "t", "t": [0, 2], "color": "#24603a"}],
  "points3d": [{"at": [1, 0, 1], "label": "cut"}] }
```

```plot
{ "title": "Figure 1 — the cylinder unrolled: a 2πr × h rectangle (r = 1, h = 2)", "width": 460, "height": 220,
  "xRange": [-0.5, 7], "yRange": [-0.5, 2.8], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0,0],[6.2832,0],[6.2832,2],[0,2]], "color": "#7fb6dd", "opacity": 0.35}],
  "annotations": [{"x": 3.1, "y": 2.4, "text": "width 2πr"}, {"x": 6.6, "y": 1, "text": "h"}] }
```

### Cones

A cone with base radius $r$ and slant height $l$ (the distance from apex to rim measured along the surface) can also be slit and flattened. The result is a sector of a circle: its radius is $l$ and its arc length is the base circumference $2\pi r$. A sector of radius $l$ and angle $\theta$ has arc length $l\theta$, so here $\theta = 2\pi r / l$. Sector area is $\tfrac12 l^2\theta$ (Exercise 35 in Section 7.3), hence

$$A = \tfrac12 l^2 \theta = \tfrac12 l^2\left(\frac{2\pi r}{l}\right) = \pi r l$$

Here $r$ is the base radius, $l$ the slant height and $\theta$ the angle of the flattened sector. We **define** the lateral area of a cone to be $\pi r l$.

*Sanity check:* a sector is a fraction $\theta/(2\pi) = r/l$ of the full disk of radius $l$, and $\frac{r}{l}\cdot \pi l^2 = \pi r l$. Same answer, no formula to remember.

> **Figure 2 — Flattening a cone.** A right circular cone with base radius $r$, slant height $l$ and a dashed cut line from the apex to the rim; beside it, the flattened cone: a circular sector of radius $l$, central angle $\theta$, whose curved edge has length $2\pi r$.

```plot
{ "type": "3d", "title": "Figure 2 — cone, base radius 1, height 2", "width": 400, "height": 340,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 2.2]}, "aspect": "equal",
  "paramSurfaces": [{"x": "v*cos(u)", "y": "v*sin(u)", "z": "2 - 2*v", "u": [0, 6.2832], "v": [0, 1], "grid": 24, "color": "#7fb6dd"}],
  "curves3d": [{"x": "t", "y": "0", "z": "2 - 2*t", "t": [0, 1], "color": "#24603a"}] }
```

```plot
{ "title": "Figure 2 — the flattened cone: sector of radius l = √5, angle θ = 2πr/l ≈ 2.81 (r = 1)", "width": 420, "height": 300,
  "xRange": [-2.6, 2.6], "yRange": [-0.6, 2.6],
  "fills": [{"polygon": [[0,0],[2.236,0],[2.191,0.446],[2.058,0.874],[1.843,1.267],[1.553,1.608],[1.201,1.886],[0.801,2.088],[0.369,2.205],[-0.078,2.235],[-0.522,2.174],[-0.945,2.027],[-1.33,1.798],[-1.662,1.496],[-1.927,1.135],[-2.114,0.728]], "color": "#7fb6dd", "opacity": 0.35}],
  "curves": [{"param": {"x": "2.236*cos(t)", "y": "2.236*sin(t)"}, "t": [0, 2.81], "color": "#1f6fb2", "label": "arc length 2πr"}],
  "annotations": [{"x": 0.4, "y": 0.25, "text": "θ"}, {"x": 1.2, "y": -0.3, "text": "l"}] }
```

---

## Approximating by bands

For a general curve, copy the arc-length strategy of Section 8.1: replace the curve by an inscribed polygon. Rotating one straight segment of the polygon about the axis produces a **band**, a slice of a cone called a *frustum*. Add up the band areas, then let the polygon get finer.

### The area of a frustum

Take a band with slant height $l$, smaller radius $r_1$ and larger radius $r_2$. Extend it to a full cone; the missing tip is a small cone of slant height $l_1$ and radius $r_1$, and the full cone has slant height $l_1 + l$ and radius $r_2$. The band is the big cone minus the small one:

> **Equation (1).**
> $$A = \pi r_2 (l_1 + l) - \pi r_1 l_1 = \pi\big[(r_2 - r_1) l_1 + r_2 l\big]$$

The unknown $l_1$ is removed with similar triangles (the small cone and the big cone have the same shape):

$$\frac{l_1}{r_1} = \frac{l_1 + l}{r_2} \quad\Longrightarrow\quad r_2 l_1 = r_1 l_1 + r_1 l \quad\Longrightarrow\quad (r_2 - r_1) l_1 = r_1 l$$

Substituting into (1): $A = \pi(r_1 l + r_2 l)$, which is

> **Formula (2) — Area of a frustum.**
> $$A = 2\pi r l, \qquad r = \tfrac12 (r_1 + r_2)$$
> where $l$ is the slant height of the band and $r$ the **average** of its two radii $r_1, r_2$.

Read it this way: the band's area is (circumference at its middle radius) × (slant width). It is the cylinder formula $2\pi r h$ with the height replaced by the slanted width. Setting $r_1 = 0$ gives back the cone ($2\pi\cdot\tfrac{r_2}{2}\cdot l = \pi r_2 l$); setting $r_1 = r_2$ gives back the cylinder. Always test a new formula on the special cases you already know.

> **Figure 3 — A frustum as a difference of cones.** A cone whose top part, of slant height $l_1$ and base radius $r_1$, is marked off by a horizontal dashed circle; the remaining band below has slant height $l$, top radius $r_1$ and bottom radius $r_2$.

```plot
{ "type": "3d", "title": "Figure 3 — band (frustum) with r₁ = 1, r₂ = 2, plus the cut-off tip", "width": 400, "height": 360,
  "box": {"x": [-2.2, 2.2], "y": [-2.2, 2.2], "z": [0, 4]}, "aspect": "equal",
  "paramSurfaces": [
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "4 - 2*v", "u": [0, 6.2832], "v": [1, 2], "grid": 24, "color": "#7fb6dd"},
    {"x": "v*cos(u)", "y": "v*sin(u)", "z": "4 - 2*v", "u": [0, 6.2832], "v": [0, 1], "grid": 12, "color": "#d9e7f2"} ],
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "2", "t": [0, 6.2832], "color": "#24603a"}],
  "points3d": [{"at": [1, 0, 2], "label": "r₁"}, {"at": [2, 0, 0], "label": "r₂"}] }
```

### Building the integral

Now let $y = f(x)$, $a \le x \le b$, with $f$ positive and $f'$ continuous, be rotated about the $x$-axis (Figure 4). Split $[a, b]$ into $n$ subintervals of width $\Delta x$ with endpoints $x_0, \dots, x_n$, and let $P_i = (x_i, y_i)$ with $y_i = f(x_i)$. Rotating the segment $P_{i-1}P_i$ gives a band with slant height $l = |P_{i-1}P_i|$ and average radius $r = \tfrac12 (y_{i-1} + y_i)$, so by Formula 2 its area is

$$2\pi \, \frac{y_{i-1} + y_i}{2}\, |P_{i-1}P_i|$$

> **Figure 4 — The surface and one approximating band.** (a) The graph of a positive function $y = f(x)$ on $[a, b]$ rotated about the $x$-axis into a vase-like surface. (b) The same picture with the polygon $P_0P_1\cdots P_n$ inscribed in the curve; the segment $P_{i-1}P_i$, rotated, produces one highlighted band between $x_{i-1}$ and $x_i$.

```plot
{ "title": "Figure 4(b) — inscribed polygon in y = f(x); the segment P₍ᵢ₋₁₎Pᵢ generates one band", "width": 480, "height": 280,
  "xRange": [0, 6.5], "yRange": [0, 3], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "1.6 + 0.6*sin(1.1*x) + 0.03*x*x", "domain": [1, 6], "label": "y = f(x)"},
             {"data": [[1,2.165],[2,2.098],[3,1.528],[4,1.399],[5,2.307],[6,2.897]], "mode": "line", "color": "#24603a"}],
  "points": [{"x": 1, "y": 2.165, "label": "P₀"}, {"x": 3, "y": 1.528, "label": "Pᵢ₋₁"}, {"x": 4, "y": 1.399, "label": "Pᵢ"}, {"x": 6, "y": 2.897, "label": "Pₙ"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 6, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1, "y": 0.2, "text": "a"}, {"x": 6, "y": 0.2, "text": "b"}] }
```

```plot
{ "type": "3d", "title": "Figure 4(a) — the surface of revolution of y = f(x) about the x-axis", "width": 480, "height": 360,
  "box": {"x": [0, 7], "y": [-3, 3], "z": [-3, 3]}, "aspect": "equal", "view": {"azimuth": 20, "elevation": 20},
  "paramSurfaces": [{"x": "u", "y": "(1.6 + 0.6*sin(1.1*u) + 0.03*u*u)*cos(v)", "z": "(1.6 + 0.6*sin(1.1*u) + 0.03*u*u)*sin(v)", "u": [1, 6], "v": [0, 6.2832], "grid": 28, "color": "#e3a3c8"}],
  "curves3d": [{"x": "t", "y": "0", "z": "1.6 + 0.6*sin(1.1*t) + 0.03*t*t", "t": [1, 6], "color": "#24603a"}] }
```

From the proof of Theorem 8.1.2 (the Mean Value Theorem applied on each subinterval),

$$|P_{i-1}P_i| = \sqrt{1 + [f'(x_i^*)]^2}\;\Delta x$$

for some $x_i^*$ in $[x_{i-1}, x_i]$. When $\Delta x$ is small, continuity of $f$ gives $y_i \approx f(x_i^*)$ and $y_{i-1} \approx f(x_i^*)$, so the band area is

$$2\pi\,\frac{y_{i-1} + y_i}{2}\,|P_{i-1}P_i| \approx 2\pi f(x_i^*)\sqrt{1 + [f'(x_i^*)]^2}\;\Delta x$$

and the whole surface is approximately

> **Sum (3).**
> $$\sum_{i=1}^{n} 2\pi f(x_i^*)\sqrt{1 + [f'(x_i^*)]^2}\;\Delta x$$

This is a Riemann sum for $g(x) = 2\pi f(x)\sqrt{1 + [f'(x)]^2}$, and it should improve as $n \to \infty$:

$$\lim_{n\to\infty}\sum_{i=1}^{n} 2\pi f(x_i^*)\sqrt{1 + [f'(x_i^*)]^2}\;\Delta x = \int_a^b 2\pi f(x)\sqrt{1 + [f'(x)]^2}\,dx$$

A subtle point worth noticing: the radius was replaced by $f(x_i^*)$ only *approximately*. Making this airtight needs the fact that the error (a difference of $f$-values times $\Delta x$) vanishes faster than the sum grows, which holds because $f$ is uniformly continuous on $[a, b]$. Stewart leaves this to intuition; the definition below is what is adopted.

---

## The surface-area formulas

> **Definition (4) — Surface area, rotation about the x-axis.** If $f$ is positive with a continuous derivative, the surface obtained by rotating $y = f(x)$, $a \le x \le b$, about the $x$-axis has area
> $$S = \int_a^b 2\pi f(x)\sqrt{1 + [f'(x)]^2}\,dx$$
> Here $f(x)$ is the radius of the circle traced by the point at $x$, $\sqrt{1 + [f'(x)]^2}\,dx$ is the arc-length element, and $a, b$ are the $x$-limits of the arc.

In Leibniz notation:

> **Formula (5).**
> $$S = \int_a^b 2\pi y\sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx$$

If the curve is given as $x = g(y)$, $c \le y \le d$, and still rotated about the $x$-axis, integrate in $y$:

> **Formula (6).**
> $$S = \int_c^d 2\pi y\sqrt{1 + \left(\frac{dx}{dy}\right)^2}\,dy$$
> with $c, d$ the $y$-limits of the arc; the radius is still $y$, the distance to the $x$-axis.

Both are summarised with the arc-length element $ds$ of Section 8.1:

> **Formula (7) — rotation about the x-axis.**
> $$S = \int 2\pi y \, ds$$

> **Formula (8) — rotation about the y-axis.**
> $$S = \int 2\pi x \, ds$$
> where either $ds = \sqrt{1 + \left(\dfrac{dy}{dx}\right)^2}\,dx$ or $ds = \sqrt{1 + \left(\dfrac{dx}{dy}\right)^2}\,dy$.

**How to remember them.** $2\pi y$ is the circumference of the circle the point $(x, y)$ traces when it spins about the $x$-axis (its radius is its distance $y$ from that axis); $2\pi x$ is the circumference when it spins about the $y$-axis. So every formula is

$$S = \int (\text{circumference of the circle traced}) \times (\text{length of a tiny piece of curve}).$$

That one sentence handles any axis: rotate about $y = c$ and the radius is $|y - c|$ (Exercise 31); rotate about $x = -1$ and it is $x + 1$.

**The two choices are independent.** Which variable you integrate in (which $ds$) and which radius you use ($y$ or $x$) are separate decisions. The axis decides the radius; convenience decides $ds$. The radius must then be written in the integration variable: if you use $ds$ in $dx$ but the radius is $y$, substitute $y = f(x)$. Mixing variables inside one integral is the commonest error in this section.

**Trap: do not reuse volume thinking.** For volumes of revolution, a disk of thickness $dx$ is fine. For surface area, using $dx$ instead of $ds$ (that is, using cylinders instead of slanted bands) gives the wrong answer whenever the curve is not flat: the cylinder underestimates the slanted strip by the factor $\sqrt{1 + (f')^2}$, and this error does not disappear in the limit. The cone pieces are not a convenience; they are essential.

> **Figure 5 — Remembering the formulas.** (a) Rotation about the $x$-axis: a flaring surface; the point $(x, y)$ on the generating curve travels a dashed circle of radius $y$ around the $x$-axis, circumference $2\pi y$, and $S = \int 2\pi y\,ds$. (b) Rotation about the $y$-axis: a bowl; the point $(x, y)$ travels a horizontal circle of radius $x$ around the $y$-axis, circumference $2\pi x$, and $S = \int 2\pi x\,ds$.

```plot
{ "type": "3d", "title": "Figure 5(a) — about the x-axis: the point (x, y) traces a circle of circumference 2πy", "width": 460, "height": 340,
  "box": {"x": [0, 4], "y": [-2.5, 2.5], "z": [-2.5, 2.5]}, "aspect": "equal", "view": {"azimuth": 20, "elevation": 20},
  "paramSurfaces": [{"x": "u", "y": "(0.6 + 0.1*u*u)*cos(v)", "z": "(0.6 + 0.1*u*u)*sin(v)", "u": [0.5, 4], "v": [0, 6.2832], "grid": 24, "color": "#7fb6dd"}],
  "curves3d": [{"x": "2", "y": "1.0*cos(t)", "z": "1.0*sin(t)", "t": [0, 6.2832], "color": "#24603a"}],
  "points3d": [{"at": [2, 0, 1], "label": "(x, y)"}] }
```

```plot
{ "type": "3d", "title": "Figure 5(b) — about the y-axis (drawn vertical): circle of circumference 2πx", "width": 420, "height": 360,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [0, 4]}, "aspect": "equal",
  "axesLabels": ["x", "", "y"],
  "paramSurfaces": [{"x": "u*cos(v)", "y": "u*sin(v)", "z": "u*u", "u": [0, 2], "v": [0, 6.2832], "grid": 24, "color": "#7fb6dd"}],
  "curves3d": [{"x": "1.4*cos(t)", "y": "1.4*sin(t)", "z": "1.96", "t": [0, 6.2832], "color": "#24603a"}],
  "points3d": [{"at": [1.4, 0, 1.96], "label": "(x, y)"}] }
```

---

## Examples

### Example 1 — A zone of a sphere

The curve $y = \sqrt{4 - x^2}$, $-1 \le x \le 1$, is an arc of the circle $x^2 + y^2 = 4$. Find the area of the surface obtained by rotating it about the $x$-axis. (The surface is a band cut from a sphere of radius 2; see Figure 6.)

*Solution.* Differentiate with the Chain Rule:

$$\frac{dy}{dx} = \tfrac12 (4 - x^2)^{-1/2}(-2x) = \frac{-x}{\sqrt{4 - x^2}}$$

Then $1 + (dy/dx)^2 = 1 + \dfrac{x^2}{4 - x^2} = \dfrac{4}{4 - x^2}$. By Formula 5,

$$\begin{aligned}
S &= \int_{-1}^{1} 2\pi y\sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx
   = 2\pi\int_{-1}^{1}\sqrt{4 - x^2}\,\sqrt{1 + \frac{x^2}{4 - x^2}}\,dx \\
  &= 2\pi\int_{-1}^{1}\sqrt{4 - x^2}\,\frac{2}{\sqrt{4 - x^2}}\,dx
   = 4\pi\int_{-1}^{1} 1\,dx = 4\pi(2) = 8\pi
\end{aligned}$$

The square roots cancel completely, which is the hallmark of the sphere. In general, for a sphere of radius $R$ the integrand $2\pi y\,ds$ collapses to the constant $2\pi R\,dx$, so a slice of thickness $h$ always has area $2\pi R h$, no matter where it is cut (here $2\pi\cdot 2\cdot 2 = 8\pi$). This is Archimedes' hat-box theorem, and it is Exercise 34. With $h = 2R$ you recover the full sphere, $4\pi R^2$.

> **Figure 6 — The spherical zone of Example 1.** The portion of the sphere of radius 2 between the planes $x = -1$ and $x = 1$: a barrel-shaped band around the $x$-axis, drawn with a grid of meridians and parallels.

```plot
{ "type": "3d", "title": "Figure 6 — y = √(4 − x²), −1 ≤ x ≤ 1, rotated about the x-axis", "width": 440, "height": 360,
  "box": {"x": [-2, 2], "y": [-2.2, 2.2], "z": [-2.2, 2.2]}, "aspect": "equal", "view": {"azimuth": 30, "elevation": 20},
  "paramSurfaces": [{"x": "u", "y": "sqrt(4 - u*u)*cos(v)", "z": "sqrt(4 - u*u)*sin(v)", "u": [-1, 1], "v": [0, 6.2832], "grid": 20, "color": "#c9a3e3"}] }
```

### Example 2 — A parabola rotated about the y-axis

The arc of the parabola $y = x^2$ from $(1, 1)$ to $(2, 4)$ is rotated about the $y$-axis. Find the area of the resulting surface.

*Solution 1 (integrate in $x$).* With $y = x^2$ and $dy/dx = 2x$, Formula 8 gives

$$S = \int 2\pi x\,ds = \int_1^2 2\pi x\sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx = 2\pi\int_1^2 x\sqrt{1 + 4x^2}\,dx$$

Substitute $u = 1 + 4x^2$, so $du = 8x\,dx$ and $x\,dx = du/8$; the limits become $u = 5$ (at $x = 1$) and $u = 17$ (at $x = 2$). Changing the limits avoids back-substitution:

$$S = \frac{2\pi}{8}\int_5^{17}\sqrt{u}\,du = \frac{\pi}{4}\left[\tfrac23 u^{3/2}\right]_5^{17} = \frac{\pi}{6}\left(17\sqrt{17} - 5\sqrt5\right)$$

*Solution 2 (integrate in $y$).* Now $x = \sqrt y$, $dx/dy = \dfrac{1}{2\sqrt y}$, and $y$ runs from 1 to 4:

$$\begin{aligned}
S &= \int 2\pi x\,ds = \int_1^4 2\pi x\sqrt{1 + \left(\frac{dx}{dy}\right)^2}\,dy
   = 2\pi\int_1^4 \sqrt y\,\sqrt{1 + \frac{1}{4y}}\,dy \\
  &= \pi\int_1^4 \sqrt{4y + 1}\,dy
   = \frac{\pi}{4}\int_5^{17}\sqrt u\,du \qquad (u = 1 + 4y) \\
  &= \frac{\pi}{6}\left(17\sqrt{17} - 5\sqrt5\right)
\end{aligned}$$

The step $\sqrt y\sqrt{1 + 1/(4y)} = \sqrt{y + 1/4} = \tfrac12\sqrt{4y + 1}$ is the only algebra. Note the radius is still $x$ in Solution 2 (the axis is the $y$-axis), but it is written $\sqrt y$ because we integrate in $y$.

**Is the answer believable?** $\frac{\pi}{6}(17\sqrt{17} - 5\sqrt5) \approx 30.85$. A cylinder of the same height 3 with the middle radius 1.5 has area $2\pi(1.5)(3) \approx 28.27$. Better, the frustum through the same top and bottom circles has slant height $\sqrt{1^2 + 3^2} = \sqrt{10}$ and, by Formula 2, area $2\pi(1.5)\sqrt{10} \approx 29.80$. The curved surface bulges slightly relative to the cone through its rims, so it should be a little larger: $30.85$ fits. Quick estimates like this catch most algebra slips.

> **Figure 7 — The surface of Example 2.** The arc of $y = x^2$ from $(1, 1)$ to $(2, 4)$, rotated about the $y$-axis: a bucket-shaped band, open at both ends, with bottom radius 1 at height 1 and top radius 2 at height 4.

```plot
{ "title": "Figure 7 (profile) — the arc of y = x² from (1, 1) to (2, 4) and its mirror image", "width": 420, "height": 300,
  "xRange": [-2.5, 2.5], "yRange": [0, 4.5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x*x", "domain": [1, 2], "width": 2.5, "label": "y = x²"}, {"fn": "x*x", "domain": [-2, -1], "color": "#888"}, {"fn": "x*x", "domain": [-1, 1], "color": "#ccc"}],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}, {"x": 2, "y": 4, "label": "(2, 4)"}] }
```

```plot
{ "type": "3d", "title": "Figure 7 — the band swept out about the y-axis (drawn vertical)", "width": 420, "height": 360,
  "box": {"x": [-2.2, 2.2], "y": [-2.2, 2.2], "z": [0, 4.5]}, "aspect": "equal",
  "axesLabels": ["x", "", "y"],
  "paramSurfaces": [{"x": "u*cos(v)", "y": "u*sin(v)", "z": "u*u", "u": [1, 2], "v": [0, 6.2832], "grid": 24, "color": "#7fb6dd"}],
  "curves3d": [{"x": "t", "y": "0", "z": "t*t", "t": [1, 2], "color": "#24603a"}] }
```

### Example 3 — An exponential curve

Find the area of the surface generated by rotating $y = e^x$, $0 \le x \le 1$, about the $x$-axis.

*Solution.* Use Formula 5 with $y = e^x$, $dy/dx = e^x$:

$$S = \int_0^1 2\pi y\sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx = 2\pi\int_0^1 e^x\sqrt{1 + e^{2x}}\,dx$$

Put $u = e^x$, $du = e^x\,dx$; the limits become $1$ and $e$:

$$S = 2\pi\int_1^e \sqrt{1 + u^2}\,du$$

Now trigonometric substitution (Section 7.3): $u = \tan\theta$, $du = \sec^2\theta\,d\theta$, $\sqrt{1 + u^2} = \sec\theta$. At $u = 1$, $\theta = \pi/4$; at $u = e$, $\theta = \alpha$ where $\alpha = \tan^{-1} e$. So

$$S = 2\pi\int_{\pi/4}^{\alpha}\sec^3\theta\,d\theta$$

The integral of $\sec^3$ is Example 8 of Section 7.2 (integration by parts): $\int\sec^3\theta\,d\theta = \tfrac12\left(\sec\theta\tan\theta + \ln|\sec\theta + \tan\theta|\right) + C$. Hence

$$\begin{aligned}
S &= 2\pi\cdot\tfrac12\Big[\sec\theta\tan\theta + \ln|\sec\theta + \tan\theta|\Big]_{\pi/4}^{\alpha} \\
  &= \pi\Big[\sec\alpha\tan\alpha + \ln(\sec\alpha + \tan\alpha) - \sqrt2 - \ln(\sqrt2 + 1)\Big]
\end{aligned}$$

using $\sec(\pi/4) = \sqrt2$, $\tan(\pi/4) = 1$. Finally express $\alpha$'s functions in terms of $e$: $\tan\alpha = e$, so $\sec^2\alpha = 1 + \tan^2\alpha = 1 + e^2$ and $\sec\alpha = \sqrt{1 + e^2}$ ($\alpha$ is acute). Therefore

$$S = \pi\Big[e\sqrt{1 + e^2} + \ln\big(e + \sqrt{1 + e^2}\big) - \sqrt2 - \ln\big(\sqrt2 + 1\big)\Big] \approx 22.94$$

*Shortcuts.* Formula 21 in the Table of Integrals gives $\int\sqrt{a^2 + u^2}\,du$ directly. Or use Formula 6 with $x = \ln y$, $1 \le y \le e$: then $2\pi y\sqrt{1 + 1/y^2} = 2\pi\sqrt{y^2 + 1}$, and you land on the same $u$-integral immediately.

*Estimate check.* The radius runs from 1 to $e$; the slant length of the arc is about 2.0 (Section 8.1 style). Average radius about 1.86 gives $2\pi(1.86)(2.0)\approx 23$. Consistent.

```plot
{ "type": "3d", "title": "Example 3 — y = eˣ, 0 ≤ x ≤ 1, rotated about the x-axis", "width": 440, "height": 340,
  "box": {"x": [0, 1.2], "y": [-3, 3], "z": [-3, 3]}, "aspect": "equal", "view": {"azimuth": 25, "elevation": 20},
  "paramSurfaces": [{"x": "u", "y": "exp(u)*cos(v)", "z": "exp(u)*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 22, "color": "#9fd1a8"}] }
```

---

## Summary and where this goes

| Situation | Radius | Formula |
|---|---|---|
| about the $x$-axis | $y$ | $S = \int 2\pi y\,ds$ |
| about the $y$-axis | $x$ | $S = \int 2\pi x\,ds$ |
| about $y = c$ | $\lvert y - c\rvert$ | $S = \int 2\pi\lvert y - c\rvert\,ds$ |
| $ds$ in $x$ | | $\sqrt{1 + (dy/dx)^2}\,dx$ |
| $ds$ in $y$ | | $\sqrt{1 + (dx/dy)^2}\,dy$ |

- Write the radius and $ds$ in **one** variable, choosing the one that makes $1 + (\cdot)^2$ simplify.
- Look for a perfect square under the root, as in Exercises 8, 10, 11, 16: $1 + (f')^2$ is often designed to be $(\text{something})^2$.
- Improper versions (Exercise 25, Gabriel's horn) show a solid can have finite volume and infinite surface area.
- In Section 10.2 the same $\int 2\pi y\,ds$ is used for parametric curves, with $ds = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt$; in Section 16.6 surface area is defined for general surfaces by a double integral, and the formulas here become special cases.

---

*End of Unit 1 of Section 8.2. Unit 2 covers the exercises (1–36) and the Discovery Project "Rotating on a Slant".*
