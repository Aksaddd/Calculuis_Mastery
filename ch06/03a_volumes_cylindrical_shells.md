# Section 6.3 — Volumes by Cylindrical Shells

*Covers pp. 433–436 of the book (PDF pp. 461–464). This unit builds the shell method: the volume of one thin cylindrical shell, the Riemann-sum argument that turns a stack of shells into the integral $\int_a^b 2\pi x f(x)\,dx$, and four examples that rotate about the $y$-axis, the $x$-axis and a vertical line $x = 2$. Examples 1–4, Figures 1–10.*

---

## Why another method?

Section 6.2 gave you disks and washers: slice the solid *perpendicular* to the axis of rotation, and each slice is a disk or a washer whose area you integrate. That works beautifully when you can describe the radii of the slice as functions of the variable along the axis. Sometimes you cannot.

Stewart's motivating problem: rotate about the $y$-axis the region bounded by $y = 2x^2 - x^3$ and $y = 0$. Slicing perpendicular to the $y$-axis gives horizontal washers. At height $y$ the washer's inner radius is the smaller $x$-value on the curve, $x_L$, and its outer radius is the larger one, $x_R$. To write those as functions of $y$ you would have to solve the cubic $y = 2x^2 - x^3$ for $x$. That is a genuinely unpleasant job (Cardano's formula, three roots, choosing the right two), and you would also need the height of the local maximum to know where to stop integrating.

> **Figure 1 — The awkward washer.** Axes with $x$ from 0 to about 2.2 and $y$ from 0 to about 1.3. The curve $y = 2x^2 - x^3$ rises from the origin to a local maximum near $(4/3,\ 32/27 \approx 1.19)$ and comes back down to $(2, 0)$; the region under it is shaded. A horizontal line at a typical height $y$ cuts the curve at two points, labelled $x_L = ?$ and $x_R = ?$: these are the inner and outer radii a washer would need, and they are the roots of a cubic.

```plot
{ "title": "Figure 1 — Rotating y = 2x² − x³ about the y-axis: x_L and x_R are hard to find", "width": 460, "height": 300,
  "xRange": [-0.1, 2.3], "yRange": [-0.1, 1.4], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "2*x*x - x*x*x", "domain": [0, 2]}],
  "curves": [{"fn": "2*x*x - x*x*x", "domain": [0, 2.05], "label": "y = 2x² − x³"}],
  "lines": [{"type": "segment", "from": [0.7835, 0.747], "to": [1.6085, 0.747], "color": "#24603a", "dash": "4 3"}],
  "points": [{"x": 0.7835, "y": 0.747, "label": "x_L = ?"}, {"x": 1.6085, "y": 0.747, "label": "x_R = ?"}] }
```

The fix is to slice the *other* way: instead of thin horizontal washers, use thin **cylindrical shells** whose walls are parallel to the axis of rotation. Each shell sits at a definite $x$, so all you need is the height of the region at that $x$, which is exactly the function you were given.

## The volume of one cylindrical shell

A **cylindrical shell** is the solid between two concentric circular cylinders of the same height: think of a tin can with the bottom cut out, or a section of pipe. Let it have inner radius $r_1$, outer radius $r_2$ and height $h$.

> **Figure 2 — A cylindrical shell.** A short, thick-walled tube standing upright: inner radius $r_1$, outer radius $r_2$, height $h$; the wall thickness is marked $\Delta r = r_2 - r_1$. In the plot $r_1 = 1$, $r_2 = 1.4$, $h = 1$; the outer wall is blue, the inner wall orange.

```plot
{ "type": "3d", "title": "Figure 2 — Cylindrical shell (r₁ = 1, r₂ = 1.4, h = 1)", "width": 440, "height": 340,
  "box": {"x": [-1.6, 1.6], "y": [-1.6, 1.6], "z": [0, 1.5]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "1.4*cos(u)", "y": "1.4*sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 1], "grid": 28, "color": "#5b8fd1"},
    {"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 1], "grid": 28, "color": "#e09a4f"},
    {"x": "(1 + 0.4*v)*cos(u)", "y": "(1 + 0.4*v)*sin(u)", "z": "1", "u": [0, 6.2832], "v": [0, 1], "grid": 28, "color": "#9fbbe0"}
  ] }
```

Its volume is the big cylinder minus the hole:

$$V = V_2 - V_1 = \pi r_2^2 h - \pi r_1^2 h = \pi(r_2^2 - r_1^2)h$$

where $V_2 = \pi r_2^2 h$ is the volume of the outer solid cylinder and $V_1 = \pi r_1^2 h$ that of the inner one. Now factor the difference of squares and regroup so that an *average radius* appears:

$$V = \pi(r_2 + r_1)(r_2 - r_1)h = 2\pi\,\frac{r_2 + r_1}{2}\,h\,(r_2 - r_1)$$

Write $\Delta r = r_2 - r_1$ for the **thickness** of the shell and $r = \tfrac12(r_2 + r_1)$ for its **average radius**. Then

> **Formula 1 — Volume of a cylindrical shell.**
> $$V = 2\pi r h\,\Delta r$$
> where $V$ is the volume of the shell, $r$ is its average radius (halfway between the inner radius $r_1$ and the outer radius $r_2$), $h$ is its height and $\Delta r = r_2 - r_1$ is its thickness. In words:
> $$V = [\text{circumference}]\,[\text{height}]\,[\text{thickness}]$$

Notice that this formula is *exact*, not an approximation, provided you use the average radius. That is a small miracle of the difference of squares, and it is why the shell method comes out so cleanly. If you instead used the inner or outer radius you would be off by a term of order $(\Delta r)^2$, which vanishes in the limit anyway.

**Intuition.** Slit the shell vertically and unroll it. You get (nearly) a flat rectangular slab: length equal to the circumference $2\pi r$, height $h$, thickness $\Delta r$. Its volume is length times height times thickness. This picture is the whole method; keep it in your head.

## Building the integral

Now let $S$ be the solid obtained by rotating about the $y$-axis the region bounded by $y = f(x)$ (with $f(x) \ge 0$), $y = 0$, $x = a$ and $x = b$, where $b > a \ge 0$. The condition $a \ge 0$ matters: the region must lie on one side of the axis, otherwise the two sides would sweep through each other and you would double count.

> **Figure 3 — The region and the solid.** Left: the region under a positive curve $y = f(x)$ between $x = a$ and $x = b$ (with $0 \le a < b$), shaded. Right: the solid $S$ obtained by spinning that region about the $y$-axis, a ring-shaped solid with a hole of radius $a$ down the middle and a curved top. The plot shows the left panel with $f(x) = 1 + 0.6\sin(1.6x)$ on $[0.5, 2.5]$; the 3D plot below it shows the solid.

```plot
{ "title": "Figure 3 (left) — Region under y = f(x), a ≤ x ≤ b", "width": 420, "height": 280,
  "xRange": [-0.2, 3], "yRange": [-0.2, 2], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "1 + 0.6*sin(1.6*x)", "domain": [0.5, 2.5]}],
  "curves": [{"fn": "1 + 0.6*sin(1.6*x)", "domain": [0.2, 2.8], "label": "y = f(x)"}],
  "lines": [{"type": "segment", "from": [0.5, 0], "to": [0.5, 1.431], "color": "#1f6fb2"}, {"type": "segment", "from": [2.5, 0], "to": [2.5, 0.546], "color": "#1f6fb2"}],
  "annotations": [{"x": 0.5, "y": -0.12, "text": "a"}, {"x": 2.5, "y": -0.12, "text": "b"}] }
```

```plot
{ "type": "3d", "title": "Figure 3 (right) — The solid S: the region rotated about the y-axis", "width": 460, "height": 340,
  "box": {"x": [-2.6, 2.6], "y": [-2.6, 2.6], "z": [0, 1.8]}, "aspect": "equal", "axesLabels": ["x", "z", "y"],
  "paramSurfaces": [
    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "1 + 0.6*sin(1.6*u)", "u": [0.5, 2.5], "v": [0, 6.2832], "grid": 28, "color": "#5b8fd1"},
    {"x": "0.5*cos(v)", "y": "0.5*sin(v)", "z": "u", "u": [0, 1.431], "v": [0, 6.2832], "grid": 20, "color": "#e09a4f"},
    {"x": "2.5*cos(v)", "y": "2.5*sin(v)", "z": "u", "u": [0, 0.546], "v": [0, 6.2832], "grid": 28, "color": "#9fbbe0"}
  ] }
```

(In the 3D plot the vertical axis is the book's $y$-axis, the axis of rotation.)

Divide $[a, b]$ into $n$ subintervals $[x_{i-1}, x_i]$ of equal width $\Delta x$, and let $\bar{x}_i$ be the **midpoint** of the $i$th subinterval. Stand a rectangle on $[x_{i-1}, x_i]$ with height $f(\bar{x}_i)$ and spin it about the $y$-axis. It sweeps out a cylindrical shell with average radius $\bar{x}_i$ (the midpoint is exactly the average of the inner radius $x_{i-1}$ and the outer radius $x_i$, which is why Stewart uses midpoints), height $f(\bar{x}_i)$ and thickness $\Delta x$. By Formula 1,

$$V_i = (2\pi \bar{x}_i)\,[f(\bar{x}_i)]\,\Delta x$$

where $V_i$ is the volume of the $i$th shell, $2\pi\bar{x}_i$ its circumference, $f(\bar{x}_i)$ its height and $\Delta x$ its thickness.

> **Figure 4 — One rectangle becomes one shell.** Top: the region under $y = f(x)$ from $a$ to $b$, with a thin rectangle standing on $[x_{i-1}, x_i]$; its top is at height $f(\bar{x}_i)$, where $\bar{x}_i$ is the midpoint. Bottom (in the book): the rectangle spun about the $y$-axis, giving a thin shell of average radius $\bar{x}_i$; stacking all $n$ such shells gives a ring-shaped approximation to $S$. The plot shows the top panel, with all five midpoint rectangles for $n = 5$ drawn and one of them highlighted.

```plot
{ "title": "Figure 4 — Midpoint rectangles (n = 5); each spins into a shell", "width": 460, "height": 300,
  "xRange": [-0.2, 3], "yRange": [-0.2, 2], "xStep": 0.5, "yStep": 0.5,
  "riemann": [{"fn": "1 + 0.6*sin(1.6*x)", "domain": [0.5, 2.5], "n": 5, "rule": "mid"}],
  "fills": [{"polygon": [[1.3, 0], [1.7, 0], [1.7, 1.596], [1.3, 1.596]], "color": "#24603a", "opacity": 0.45}],
  "curves": [{"fn": "1 + 0.6*sin(1.6*x)", "domain": [0.2, 2.8], "label": "y = f(x)"}],
  "points": [{"x": 1.5, "y": 1.596, "label": "(x̄ᵢ, f(x̄ᵢ))"}],
  "annotations": [{"x": 1.3, "y": -0.13, "text": "xᵢ₋₁"}, {"x": 1.7, "y": -0.13, "text": "xᵢ"}] }
```

Adding the shells gives an approximation to the volume:

$$V \approx \sum_{i=1}^{n} V_i = \sum_{i=1}^{n} 2\pi \bar{x}_i f(\bar{x}_i)\,\Delta x$$

where $n$ is the number of shells. This should improve as $n \to \infty$, and the sum on the right is exactly a Riemann sum for the function $2\pi x f(x)$ on $[a, b]$. By the definition of the integral,

$$\lim_{n \to \infty} \sum_{i=1}^{n} 2\pi \bar{x}_i f(\bar{x}_i)\,\Delta x = \int_a^b 2\pi x f(x)\,dx$$

That makes the following formula plausible.

> **Formula 2 — The shell method (rotation about the $y$-axis).** The volume of the solid in Figure 3, obtained by rotating about the $y$-axis the region under $y = f(x)$ from $a$ to $b$, is
> $$V = \int_a^b 2\pi x f(x)\,dx \qquad \text{where } 0 \le a < b$$
> Here $V$ is the volume of the solid, $x$ is the distance from the axis of rotation (the shell's radius), $f(x)$ is the height of the region at $x$ (the shell's height), $dx$ stands for the shell's thickness, and $a$ and $b$ are the smallest and largest radii in the region.

**Plausible, not proved.** The argument above is convincing but it quietly assumes that shells and slices measure the same "volume." Stewart closes that gap later: Exercise 67 in Section 7.1 uses integration by parts to show that Formula 2 agrees with the washer method from Section 6.2 whenever both apply.

### How to remember it

Don't memorise Formula 2 as a string of symbols. Picture a typical shell, cut it open and flatten it: you get a slab whose length is the circumference $2\pi x$, whose height is $f(x)$, and whose thickness is $dx$. Then

$$\int_a^b \underbrace{(2\pi x)}_{\text{circumference}}\ \underbrace{[f(x)]}_{\text{height}}\ \underbrace{dx}_{\text{thickness}}$$

> **Figure 5 — A shell, cut and flattened.** Left: a single shell around the $y$-axis at radius $x$, of height $f(x)$. Middle: the same shell slit along a vertical line and starting to open. Right: the shell flattened into a thin rectangular slab whose long side is $2\pi x$, whose height is $f(x)$ and whose thickness is $\Delta x$. The plot shows the left and right stages for radius $x = 1$, height $f(x) = 1.5$; the flattened slab is drawn as a $2\pi \times 1.5$ rectangle.

```plot
{ "type": "3d", "title": "Figure 5 (left) — A shell of radius x = 1, height f(x) = 1.5", "width": 380, "height": 300,
  "box": {"x": [-1.3, 1.3], "y": [-1.3, 1.3], "z": [0, 1.8]}, "aspect": "equal", "axesLabels": ["x", "z", "y"],
  "paramSurfaces": [
    {"x": "1.08*cos(u)", "y": "1.08*sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 1.5], "grid": 28, "color": "#5b8fd1"},
    {"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 1.5], "grid": 28, "color": "#e09a4f"}
  ] }
```

```plot
{ "title": "Figure 5 (right) — The shell flattened: a slab 2πx long, f(x) high, Δx thick", "width": 460, "height": 220,
  "xRange": [-0.3, 6.8], "yRange": [-0.4, 2.2], "xStep": 1, "yStep": 0.5,
  "fills": [{"polygon": [[0, 0], [6.2832, 0], [6.2832, 1.5], [0, 1.5]], "color": "#5b8fd1", "opacity": 0.35}],
  "arrows": [{"from": [0, -0.2], "to": [6.2832, -0.2], "label": "2πx"}, {"from": [6.5, 0], "to": [6.5, 1.5], "label": "f(x)"}],
  "annotations": [{"x": 3.1, "y": 1.75, "text": "thickness Δx (into the page)"}] }
```

This "typical shell" reasoning is the real tool. Once you can identify the radius and the height of a typical shell, you can handle rotations about the $x$-axis or about any line parallel to an axis, as Examples 3 and 4 show.

---

## Example 1 — The cubic that washers could not handle

Find the volume of the solid obtained by rotating about the $y$-axis the region bounded by $y = 2x^2 - x^3$ and $y = 0$.

*Solution.* First, where does the region live? $2x^2 - x^3 = x^2(2 - x)$ vanishes at $x = 0$ and $x = 2$ and is positive between them, so the region runs from $x = 0$ to $x = 2$, all on the right of the axis.

> **Figure 6 — A typical shell for Example 1.** The region under $y = 2x^2 - x^3$ for $0 \le x \le 2$, with a thin vertical strip at a typical $x$ reaching from the axis up to the curve. Spun about the $y$-axis, the strip becomes a shell with radius $x$, circumference $2\pi x$ and height $2x^2 - x^3$.

```plot
{ "title": "Figure 6 — Typical shell: radius x, height 2x² − x³", "width": 460, "height": 300,
  "xRange": [-0.2, 2.3], "yRange": [-0.1, 1.4], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "2*x*x - x*x*x", "domain": [0, 2]}, {"polygon": [[1.1, 0], [1.2, 0], [1.2, 1.152], [1.1, 1.152]], "color": "#24603a", "opacity": 0.55}],
  "curves": [{"fn": "2*x*x - x*x*x", "domain": [0, 2.05], "label": "y = 2x² − x³"}],
  "arrows": [{"from": [0, 0.15], "to": [1.15, 0.15], "label": "radius x"}] }
```

From the sketch, a typical shell has radius $x$, circumference $2\pi x$ and height $f(x) = 2x^2 - x^3$. By the shell method,

$$V = \int_0^2 (2\pi x)(2x^2 - x^3)\,dx = 2\pi \int_0^2 (2x^3 - x^4)\,dx$$

Integrate term by term:

$$= 2\pi \left[\tfrac12 x^4 - \tfrac15 x^5\right]_0^2 = 2\pi\left(\tfrac12 \cdot 16 - \tfrac15 \cdot 32\right) = 2\pi\left(8 - \tfrac{32}{5}\right) = 2\pi \cdot \tfrac{8}{5} = \frac{16}{5}\pi$$

So $V = \tfrac{16}{5}\pi \approx 10.05$. You can check (with considerable effort) that slicing into washers gives the same answer; the two methods measure the same solid.

> **Figure 7 — The solid of Example 1.** A computer-generated picture: the hump $y = 2x^2 - x^3$ spun about the vertical axis gives a rounded, volcano-like solid that is zero height at the axis, rises to a circular ridge of height about $1.19$ at radius $4/3$, and comes back down to the base at radius 2. (A margin note in the book points to this figure.)

```plot
{ "type": "3d", "title": "Figure 7 — The solid of Example 1", "width": 460, "height": 340,
  "box": {"x": [-2.1, 2.1], "y": [-2.1, 2.1], "z": [0, 1.4]}, "aspect": "equal", "axesLabels": ["x", "z", "y"],
  "paramSurfaces": [
    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "2*u*u - u*u*u", "u": [0, 2], "v": [0, 6.2832], "grid": 30, "color": "#5b8fd1"}
  ] }
```

> **Note.** Compare this with the opening of the section. Shells were far easier than washers here: you did not need the coordinates of the local maximum, and you never had to solve the cubic for $x$ in terms of $y$. But don't conclude that shells always win. In other problems the methods of Section 6.2 are easier (Example 3 is one).

**Choosing a method.** A good rule of thumb: look at how the boundary curves are given. If they are written as $y = f(x)$ and you rotate about a *vertical* line, shells use $f$ directly (thin strips parallel to the axis), while washers would need $x$ as a function of $y$. If you rotate about a *horizontal* line, it is the other way round. Pick the method that lets you keep the functions as given.

## Example 2 — A region between two curves

Find the volume of the solid obtained by rotating about the $y$-axis the region between $y = x$ and $y = x^2$.

*Solution.* The curves meet where $x = x^2$, i.e. at $x = 0$ and $x = 1$. On $(0, 1)$ the line lies above the parabola (for instance at $x = \tfrac12$, $\tfrac12 > \tfrac14$).

> **Figure 8 — Region and shell for Example 2.** The line $y = x$ and the parabola $y = x^2$ meeting at $(0,0)$ and $(1,1)$; the thin region between them is shaded. A vertical strip at a typical $x$ reaches from the parabola up to the line; it is labelled "shell" and its length is marked "height $= x - x^2$."

```plot
{ "title": "Figure 8 — Shell height = x − x²", "width": 420, "height": 340,
  "xRange": [-0.1, 1.3], "yRange": [-0.1, 1.3], "xStep": 0.25, "yStep": 0.25,
  "fills": [{"fn": "x", "fn2": "x*x", "domain": [0, 1]}, {"polygon": [[0.55, 0.3025], [0.6, 0.36], [0.6, 0.6], [0.55, 0.55]], "color": "#24603a", "opacity": 0.6}],
  "curves": [{"fn": "x", "domain": [0, 1.2], "label": "y = x"}, {"fn": "x*x", "domain": [0, 1.1], "label": "y = x²", "color": "#2f8a4f"}],
  "annotations": [{"x": 0.85, "y": 0.45, "text": "height = x − x²"}],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}] }
```

A typical shell has radius $x$, circumference $2\pi x$, and height equal to top curve minus bottom curve, $x - x^2$. So

$$V = \int_0^1 (2\pi x)(x - x^2)\,dx = 2\pi \int_0^1 (x^2 - x^3)\,dx = 2\pi\left[\frac{x^3}{3} - \frac{x^4}{4}\right]_0^1 = 2\pi\left(\frac13 - \frac14\right) = \frac{\pi}{6}$$

**The general pattern.** For a region between an upper curve $y = f(x)$ and a lower curve $y = g(x)$, rotated about the $y$-axis, the shell height is $f(x) - g(x)$:
$$V = \int_a^b 2\pi x\,[f(x) - g(x)]\,dx$$
where $x$ is the radius of a typical shell, $f(x) - g(x)$ its height (top minus bottom), and $a$, $b$ the $x$-limits of the region. This is the same "top minus bottom" you used for areas in Section 6.1, now weighted by the circumference $2\pi x$.

## Example 3 — Shells about the $x$-axis

The shell method works just as well when the axis is horizontal. You simply let $y$ play the role $x$ played before, so you need the region described with $x$ as a function of $y$.

Use cylindrical shells to find the volume of the solid obtained by rotating about the $x$-axis the region under $y = \sqrt{x}$ from $0$ to $1$.

*Solution.* This is the same solid as Example 2 of Section 6.2, where disks gave $\pi/2$. To use shells about the $x$-axis we need horizontal strips, so rewrite the curve $y = \sqrt{x}$ as $x = y^2$ (valid since $y \ge 0$). The region is then bounded on the left by $x = y^2$ and on the right by $x = 1$, for $0 \le y \le 1$.

> **Figure 9 — Horizontal shell for Example 3.** The curve $x = y^2$ (that is, $y = \sqrt{x}$) from $(0,0)$ to $(1,1)$, the vertical line $x = 1$, and the shaded region between them, under the curve. A thin horizontal strip at height $y$ runs from the curve $x = y^2$ to the line $x = 1$; its length is marked "shell height $= 1 - y^2$" and its distance above the $x$-axis "shell radius $= y$."

```plot
{ "title": "Figure 9 — Shell radius y, shell height 1 − y²", "width": 420, "height": 340,
  "xRange": [-0.1, 1.4], "yRange": [-0.1, 1.3], "xStep": 0.25, "yStep": 0.25,
  "fills": [{"fn": "sqrt(x)", "domain": [0, 1]}, {"polygon": [[0.36, 0.6], [1, 0.6], [1, 0.65], [0.4225, 0.65]], "color": "#24603a", "opacity": 0.6}],
  "curves": [{"fn": "sqrt(x)", "domain": [0, 1.3], "label": "x = y²"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#1f6fb2"}],
  "arrows": [{"from": [0.15, 0], "to": [0.15, 0.62], "label": "radius y"}],
  "annotations": [{"x": 0.75, "y": 0.75, "text": "height 1 − y²"}] }
```

Rotating about the $x$-axis, a typical shell has radius $y$ (its distance from the axis), circumference $2\pi y$, and height $1 - y^2$ (right boundary minus left boundary). So

$$V = \int_0^1 (2\pi y)(1 - y^2)\,dy = 2\pi \int_0^1 (y - y^3)\,dy = 2\pi\left[\frac{y^2}{2} - \frac{y^4}{4}\right]_0^1 = 2\pi\left(\frac12 - \frac14\right) = \frac{\pi}{2}$$

Same answer as the disk method, as it must be. Here, though, disks were simpler: the curve was already given as $y$ in terms of $x$, and rotating about the $x$-axis made each slice a full disk of radius $\sqrt{x}$. That is the rule of thumb from Example 1 in action.

**The general pattern.** Rotating about the $x$-axis a region lying between $x = g(y)$ on the left and $x = f(y)$ on the right, for $c \le y \le d$ with $c \ge 0$:
$$V = \int_c^d 2\pi y\,[f(y) - g(y)]\,dy$$
where $y$ is the shell radius (distance to the $x$-axis), $f(y) - g(y)$ is the shell height (right minus left), and $c$, $d$ are the $y$-limits of the region.

## Example 4 — Rotating about a vertical line other than an axis

Find the volume of the solid obtained by rotating the region bounded by $y = x - x^2$ and $y = 0$ about the line $x = 2$.

*Solution.* The parabola $y = x - x^2 = x(1 - x)$ is zero at $x = 0$ and $x = 1$ and positive between, so the region lies over $[0, 1]$, entirely to the *left* of the axis $x = 2$.

> **Figure 10 — Rotating about $x = 2$.** Left: the small arch $y = x - x^2$ over $[0, 1]$, shaded, with a thin vertical strip at a typical $x$. Right: the line $x = 2$ drawn as the axis, the arch to its left, and the ring-shaped shell traced out by the strip; a brace below the $x$-axis shows the strip's position $x$ and its distance to the axis, $2 - x$.

```plot
{ "title": "Figure 10 — Shell radius 2 − x, shell height x − x²", "width": 500, "height": 280,
  "xRange": [-0.3, 4.2], "yRange": [-0.4, 0.7], "xStep": 0.5, "yStep": 0.25,
  "fills": [{"fn": "x - x*x", "domain": [0, 1]}, {"polygon": [[0.6, 0], [0.67, 0], [0.67, 0.2211], [0.6, 0.24]], "color": "#24603a", "opacity": 0.6}],
  "curves": [{"fn": "x - x*x", "domain": [0, 1], "label": "y = x − x²"}, {"fn": "(x - 3)*(4 - x)", "domain": [3, 4], "color": "#e09a4f", "width": 1}],
  "lines": [{"type": "vertical", "x": 2, "color": "#24603a", "dash": "6 4"}],
  "arrows": [{"from": [0.63, -0.15], "to": [2, -0.15], "label": "2 − x"}, {"from": [0, -0.3], "to": [0.63, -0.3], "label": "x"}],
  "annotations": [{"x": 2.15, "y": 0.6, "text": "x = 2"}, {"x": 3.7, "y": 0.18, "text": "mirror image"}] }
```

(The small orange arch to the right of the axis is the mirror image of the region: as the region spins about $x = 2$, it passes through that position, at the same distances from the axis.)

The strip at $x$ is at distance $2 - x$ from the axis (axis minus position, since the strip is to the left). So the shell has radius $2 - x$, circumference $2\pi(2 - x)$, and height $x - x^2$. Then

$$V = \int_0^1 2\pi(2 - x)(x - x^2)\,dx$$

Expand the product: $(2 - x)(x - x^2) = 2x - 2x^2 - x^2 + x^3 = x^3 - 3x^2 + 2x$. So

$$V = 2\pi \int_0^1 (x^3 - 3x^2 + 2x)\,dx = 2\pi\left[\frac{x^4}{4} - x^3 + x^2\right]_0^1 = 2\pi\left(\frac14 - 1 + 1\right) = \frac{\pi}{2}$$

**The trap.** The only thing that changed from Formula 2 is the radius. The radius is always *the distance from the strip to the axis of rotation*, never "just $x$." For an axis $x = h$:

- if the region is to the left of the axis, radius $= h - x$;
- if the region is to the right, radius $= x - h$.

Here $h$ is the $x$-coordinate of the vertical axis of rotation and $x$ is the position of the typical strip. The height, $x - x^2$, is unaffected by where the axis is, because moving the axis sideways does not change how tall the region is. The same logic applies to a horizontal axis $y = k$: the radius becomes $|y - k|$, where $k$ is the height of the axis and $y$ is the strip's height.

**Where this goes next.** The shell idea "weight each strip by the distance it travels, $2\pi \times$ radius" reappears in Section 8.3 with Pappus's Theorem (volume $=$ area $\times$ distance travelled by the centroid; compare Exercise 72 of Section 6.2), and the same "distance times a small amount" weighting underlies moments and expected values in probability (Section 8.5), where $\int x\,f(x)\,dx$ is the mean of a density $f$.

---

*End of Unit 1 of Section 6.3. Unit 2 lists Exercises 1–46.*
