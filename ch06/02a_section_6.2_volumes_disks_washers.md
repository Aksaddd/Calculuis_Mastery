# Section 6.2 — Volumes: Slicing, Disks and Washers

*Covers pp. 422–427 of the book (PDF pp. 450–455). This unit builds the definition of volume from cylinders and cross-sections, then uses it on spheres and on solids of revolution made with disks and washers. Examples 1–5, Figures 1–9.*

---

## Why volume needs a definition

Area needed a definition in Section 5.1 because "the space inside a curved boundary" is intuitive but not computable. Volume has exactly the same problem one dimension up. You know what you *mean* by the volume of a pear or a bell, but to compute it you need a precise rule, and calculus supplies it the same way it did for area: chop, approximate with simple shapes, add, take a limit.

### The building block: a cylinder

The "simple shape" here is a **right cylinder**. Take a flat region $B_1$ (the **base**), copy it into a parallel plane to get $B_2$, and fill in every segment perpendicular to the base that joins $B_1$ to $B_2$. The base need not be a circle: any plane region works. If the base has area $A$ and the two planes are a distance $h$ apart, the cylinder's volume is *defined* to be

$$V = Ah$$

where $V$ is the volume, $A$ is the area of the base region and $h$ is the height (the distance between the two parallel planes).

Two special cases you already know:

- **Circular cylinder** (base a disk of radius $r$): $V = \pi r^2 h$, where $r$ is the radius of the circular base and $h$ the height.
- **Rectangular box** (a *rectangular parallelepiped*, base an $l \times w$ rectangle): $V = lwh$, where $l$ is the length, $w$ the width and $h$ the height.

> **Figure 1 — Three cylinders.** (a) A general cylinder: a curvy base region $B_1$ at the bottom, an identical copy $B_2$ directly above it at height $h$, joined by vertical segments; $V = Ah$. (b) A circular cylinder of radius $r$ and height $h$; $V = \pi r^2 h$. (c) A rectangular box with length $l$, width $w$, height $h$; $V = lwh$. In the plot, all three stand on the $xy$-plane with height $h = 2$.

```plot
{ "type": "3d", "title": "Figure 1 — (a) general cylinder, (b) circular cylinder, (c) box", "width": 520, "height": 340,
  "box": {"x": [-5, 5], "y": [-2, 2], "z": [0, 2.5]}, "aspect": "equal", "view": {"azimuth": 70, "elevation": 22},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "-3.2 + (1 + 0.3*cos(3*u))*cos(u)", "y": "(1 + 0.3*cos(3*u))*sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 2], "grid": 30, "color": "#5b8fd1", "opacity": 0.75},
    {"x": "u*(1 + 0.3*cos(3*v))*cos(v) - 3.2", "y": "u*(1 + 0.3*cos(3*v))*sin(v)", "z": "2", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#8fb3e3", "opacity": 0.8},
    {"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 2], "grid": 28, "color": "#d1885b", "opacity": 0.75},
    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "2", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#e3b08f", "opacity": 0.8},
    {"x": "2.2 + u", "y": "-0.8", "z": "v", "u": [0, 2], "v": [0, 2], "grid": 6, "color": "#6bab6b", "opacity": 0.75},
    {"x": "2.2 + u", "y": "0.8", "z": "v", "u": [0, 2], "v": [0, 2], "grid": 6, "color": "#6bab6b", "opacity": 0.75},
    {"x": "2.2", "y": "-0.8 + 1.6*u", "z": "v", "u": [0, 1], "v": [0, 2], "grid": 6, "color": "#6bab6b", "opacity": 0.75},
    {"x": "4.2", "y": "-0.8 + 1.6*u", "z": "v", "u": [0, 1], "v": [0, 2], "grid": 6, "color": "#6bab6b", "opacity": 0.75},
    {"x": "2.2 + 2*u", "y": "-0.8 + 1.6*v", "z": "2", "u": [0, 1], "v": [0, 1], "grid": 6, "color": "#9fd09f", "opacity": 0.8}
  ],
  "points3d": [{"at": [-3.2, 0, 2.3], "label": "(a) V = Ah"}, {"at": [0, 0, 2.3], "label": "(b) V = πr²h"}, {"at": [3.2, 0, 2.3], "label": "(c) V = lwh"}] }
```

### Slicing a general solid

For a solid $S$ that is not a cylinder, the plan is: cut it into thin pieces, pretend each piece is a cylinder, add the cylinder volumes, and let the pieces get thinner.

The key quantity is the **cross-section**. Fix a point $x$ between $a$ and $b$ on the $x$-axis and cut $S$ with the plane $P_x$ through $x$ perpendicular to the axis. The cut face is a flat region; call its area $A(x)$. As $x$ moves from $a$ to $b$, the slice changes shape and $A(x)$ changes with it. Think of a knife moving along a loaf of bread: $A(x)$ is the area of the face of bread you just exposed.

> **Figure 2 — A solid and one cross-section.** A rounded solid lies along the $x$-axis between $x = a$ and $x = b$. A vertical plane $P_x$ cuts it at a point $x$; the exposed face (darker) has area $A(x)$. The plot uses a solid of revolution for concreteness, but the idea works for any shape of slice.

```plot
{ "type": "3d", "title": "Figure 2 — Cross-section A(x) of a solid S", "width": 480, "height": 340,
  "box": {"x": [0, 6], "y": [-2, 2], "z": [-2, 2]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u", "y": "(0.4 + 1.1*sin(3.1416*(u-1)/4))*cos(v)", "z": "(0.4 + 1.1*sin(3.1416*(u-1)/4))*sin(v)", "u": [1, 5], "v": [0, 6.2832], "grid": 28, "color": "#5b8fd1", "opacity": 0.55},
    {"x": "3.4", "y": "u*(0.4 + 1.1*sin(3.1416*2.4/4))*cos(v)", "z": "u*(0.4 + 1.1*sin(3.1416*2.4/4))*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#b04a2f", "opacity": 0.9}
  ],
  "points3d": [{"at": [1, 0, 0], "label": "a"}, {"at": [5, 0, 0], "label": "b"}, {"at": [3.4, 0, 1.6], "label": "A(x)"}] }
```

Now divide $[a, b]$ into $n$ subintervals of equal width $\Delta x$ with the planes $P_{x_1}, P_{x_2}, \dots$. That cuts $S$ into $n$ **slabs**. In the $i$th subinterval $[x_{i-1}, x_i]$ choose a sample point $x_i^*$, and replace the $i$th slab $S_i$ by a cylinder whose base is the cross-section at $x_i^*$ (area $A(x_i^*)$) and whose height is $\Delta x$. Then

$$V(S_i) \approx A(x_i^*)\,\Delta x$$

where $V(S_i)$ is the volume of the $i$th slab, $A(x_i^*)$ is the cross-sectional area at the sample point, and $\Delta x = (b - a)/n$ is the slab thickness. Adding up,

$$V \approx \sum_{i=1}^{n} A(x_i^*)\,\Delta x$$

> **Figure 3 — Slabs replaced by cylinders.** Left in the book: the solid $S$ between $a$ and $b$. Right: the interval cut at $a = x_0 < x_1 < \cdots < x_7 = b$, and each slab replaced by a cylinder of thickness $\Delta x$ whose cross-section is the slice at a sample point $x_i^*$ in $[x_{i-1}, x_i]$. The plot shows the same solid as Figure 2 approximated by 7 cylinders (sample points at midpoints), with the true surface drawn faintly.

```plot
{ "type": "3d", "title": "Figure 3 — Approximating S by n = 7 cylinders", "width": 480, "height": 340,
  "box": {"x": [0, 6], "y": [-2, 2], "z": [-2, 2]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u", "y": "(0.4 + 1.1*sin(3.1416*(u-1)/4))*cos(v)", "z": "(0.4 + 1.1*sin(3.1416*(u-1)/4))*sin(v)", "u": [1, 5], "v": [0, 6.2832], "grid": 24, "color": "#9aa6b8", "opacity": 0.18},
    {"x": "1 + 0.5714*u", "y": "(0.4 + 1.1*sin(3.1416*0.2857/4))*cos(v)", "z": "(0.4 + 1.1*sin(3.1416*0.2857/4))*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 16, "color": "#5b8fd1", "opacity": 0.85},
    {"x": "1.5714 + 0.5714*u", "y": "(0.4 + 1.1*sin(3.1416*0.8571/4))*cos(v)", "z": "(0.4 + 1.1*sin(3.1416*0.8571/4))*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 16, "color": "#5b8fd1", "opacity": 0.85},
    {"x": "2.1429 + 0.5714*u", "y": "(0.4 + 1.1*sin(3.1416*1.4286/4))*cos(v)", "z": "(0.4 + 1.1*sin(3.1416*1.4286/4))*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 16, "color": "#5b8fd1", "opacity": 0.85},
    {"x": "2.7143 + 0.5714*u", "y": "(0.4 + 1.1*sin(3.1416*2/4))*cos(v)", "z": "(0.4 + 1.1*sin(3.1416*2/4))*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 16, "color": "#b04a2f", "opacity": 0.85},
    {"x": "3.2857 + 0.5714*u", "y": "(0.4 + 1.1*sin(3.1416*2.5714/4))*cos(v)", "z": "(0.4 + 1.1*sin(3.1416*2.5714/4))*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 16, "color": "#5b8fd1", "opacity": 0.85},
    {"x": "3.8571 + 0.5714*u", "y": "(0.4 + 1.1*sin(3.1416*3.1429/4))*cos(v)", "z": "(0.4 + 1.1*sin(3.1416*3.1429/4))*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 16, "color": "#5b8fd1", "opacity": 0.85},
    {"x": "4.4286 + 0.5714*u", "y": "(0.4 + 1.1*sin(3.1416*3.7143/4))*cos(v)", "z": "(0.4 + 1.1*sin(3.1416*3.7143/4))*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 16, "color": "#5b8fd1", "opacity": 0.85}
  ],
  "points3d": [{"at": [1, 0, 0], "label": "a = x₀"}, {"at": [5, 0, 0], "label": "x₇ = b"}, {"at": [3, 0, 1.7], "label": "Δx"}] }
```

The thinner the slabs, the less each one differs from a cylinder, so the approximation should improve as $n \to \infty$. We therefore *define* the volume as the limit, and since that limit is a limit of Riemann sums for $A$, it is a definite integral.

> **Definition of Volume.** Let $S$ be a solid lying between $x = a$ and $x = b$. If the cross-section of $S$ in the plane $P_x$ (through $x$, perpendicular to the $x$-axis) has area $A(x)$, and $A$ is continuous, then the volume of $S$ is
> $$V = \lim_{n \to \infty} \sum_{i=1}^{n} A(x_i^*)\,\Delta x = \int_a^b A(x)\,dx$$
> Here $V$ is the volume, $a$ and $b$ are the extreme $x$-values of the solid, $A(x)$ is the area of the slice at position $x$, $x_i^*$ is a sample point in the $i$th subinterval, $\Delta x = (b - a)/n$ is the subinterval width, and $n$ is the number of slabs.

> **Note (orientation does not matter).** One can prove that this definition gives the same number however you place $S$ relative to the axis. Slice it with any family of parallel planes and the integral of the slice areas is the same. You get to choose the direction that makes $A(x)$ easiest to write down, and that freedom is the whole game in this section.

The one thing to keep in your head when you use $V = \int_a^b A(x)\,dx$: **$A(x)$ is the area of a moving slice**, taken through $x$ and perpendicular to the $x$-axis. Every problem reduces to "describe a typical slice and find its area as a function of position."

**Sanity check with a cylinder.** For a cylinder lying along the axis, every slice is the same shape, so $A(x) = A$ is constant and $\int_a^b A\,dx = A(b - a)$. With height $h = b - a$ this is $V = Ah$: the new definition agrees with the old one.

**Where this goes.** The same "integrate the slice" idea runs through the rest of the course. In probability, $\int f(x)\,dx$ accumulates density over an interval; in Chapter 15 a double integral $\iint f\,dA$ is literally "integrate the cross-sectional area" (Fubini's Theorem is this section's definition in disguise). Cavalieri's Principle (Exercise 65) is the statement that only the areas of the slices matter, not where they sit.

---

### Example 1 — Volume of a sphere

Show that a sphere of radius $r$ has volume $V = \tfrac{4}{3}\pi r^3$.

*Solution.* Put the center at the origin. The plane $P_x$ cuts the sphere in a circle. Its radius $y$ comes from the right triangle with hypotenuse $r$ (from the center to the sphere's surface) and one leg $x$ (along the axis): by the Pythagorean Theorem,

$$y = \sqrt{r^2 - x^2}$$

> **Figure 4 — A sphere sliced at $x$.** The circle $x^2 + y^2 = r^2$ (the sphere seen from the side, here with $r = 1$) with a vertical chord at position $x$. The half-chord from the axis up to the circle has length $y = \sqrt{r^2 - x^2}$; it is the radius of the circular slice. The axis runs from $-r$ to $r$.

```plot
{ "title": "Figure 4 — Slice radius y = √(r² − x²) (r = 1)", "width": 400, "height": 360, "xRange": [-1.3, 1.3], "yRange": [-1.3, 1.3], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"}],
  "lines": [{"type": "segment", "from": [0.55, -0.835], "to": [0.55, 0.835], "color": "#b04a2f", "dash": "4 3"}],
  "arrows": [{"from": [0.55, 0], "to": [0.55, 0.835], "color": "#b04a2f", "label": "y"}, {"from": [0, 0], "to": [0.55, 0.835], "color": "#6b6b6b", "label": "r"}],
  "points": [{"x": 0.55, "y": 0, "label": "x"}, {"x": -1, "y": 0, "label": "−r"}, {"x": 1, "y": 0, "label": "r"}] }
```

So each slice is a disk of radius $\sqrt{r^2 - x^2}$, with area

$$A(x) = \pi y^2 = \pi (r^2 - x^2)$$

The sphere runs from $x = -r$ to $x = r$, so

$$V = \int_{-r}^{r} A(x)\,dx = \int_{-r}^{r} \pi (r^2 - x^2)\,dx$$

The integrand is an even function of $x$ (Section 5.5), so the integral over $[-r, r]$ is twice the integral over $[0, r]$:

$$V = 2\pi \int_0^r (r^2 - x^2)\,dx = 2\pi \left[r^2 x - \frac{x^3}{3}\right]_0^r = 2\pi\left(r^3 - \frac{r^3}{3}\right) = \frac{4}{3}\pi r^3$$

Archimedes got this with ingenious balancing arguments; you got it in four lines. That is the payoff of the slicing definition.

### Seeing the Riemann sums: Figure 5

Take the unit sphere ($r = 1$), whose exact volume is $\tfrac43\pi \approx 4.18879$. The slices are disks, so the slabs become thin circular cylinders, and the Riemann sum

$$\sum_{i=1}^{n} A(\bar{x}_i)\,\Delta x = \sum_{i=1}^{n} \pi (1 - \bar{x}_i^{\,2})\,\Delta x$$

has a picture: a stack of $n$ coins approximating the ball. Here $\bar{x}_i$ is the midpoint of the $i$th subinterval of $[-1, 1]$, $\Delta x = 2/n$, and $\pi(1 - \bar x_i^{\,2})$ is the area of the disk at that midpoint.

> **Figure 5 — Approximating the volume of a sphere with radius 1.** Stacks of disks (midpoint sample points) inside the unit sphere: (a) 5 disks, $V \approx 4.2726$; (b) 10 disks, $V \approx 4.2097$; (c) 20 disks, $V \approx 4.1940$. The plot shows case (a): disks centered at $x = -0.8, -0.4, 0, 0.4, 0.8$ with radii $0.6, \sqrt{0.84}, 1, \sqrt{0.84}, 0.6$, inside a faint sphere.

```plot
{ "type": "3d", "title": "Figure 5(a) — Unit sphere approximated by 5 disks (V ≈ 4.2726)", "width": 460, "height": 360,
  "box": {"x": [-1.2, 1.2], "y": [-1.2, 1.2], "z": [-1.2, 1.2]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "cos(v)", "y": "sin(v)*cos(u)", "z": "sin(v)*sin(u)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 22, "color": "#9aa6b8", "opacity": 0.15},
    {"x": "-1 + 0.4*u", "y": "0.6*cos(v)", "z": "0.6*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#5b8fd1", "opacity": 0.85},
    {"x": "-0.6 + 0.4*u", "y": "0.9165*cos(v)", "z": "0.9165*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#5b8fd1", "opacity": 0.85},
    {"x": "-0.2 + 0.4*u", "y": "cos(v)", "z": "sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#5b8fd1", "opacity": 0.85},
    {"x": "0.2 + 0.4*u", "y": "0.9165*cos(v)", "z": "0.9165*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#5b8fd1", "opacity": 0.85},
    {"x": "0.6 + 0.4*u", "y": "0.6*cos(v)", "z": "0.6*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#5b8fd1", "opacity": 0.85}
  ] }
```

**Table 1 — Midpoint sums for the unit sphere**

| Number of disks $n$ | Midpoint sum | Error vs. $\tfrac43\pi \approx 4.18879$ |
|---|---|---|
| 5 | 4.2726 | 0.0838 |
| 10 | 4.2097 | 0.0209 |
| 20 | 4.1940 | 0.0052 |

Notice the pattern: doubling $n$ cuts the error by about 4. That is the $1/n^2$ error behavior of the Midpoint Rule you will meet formally in Section 7.7, and it is why the Midpoint Rule is a serious numerical tool, not just a classroom device. Check one entry yourself: for $n = 5$, $\Delta x = 0.4$ and $\sum(1 - \bar x_i^{\,2}) = 0.36 + 0.84 + 1 + 0.84 + 0.36 = 3.4$, so the sum is $0.4\pi(3.4) \approx 4.2726$.

---

## Solids of revolution: disks

### Example 2 — Rotating the region under $y = \sqrt{x}$ about the $x$-axis

Find the volume of the solid obtained by rotating about the $x$-axis the region under $y = \sqrt{x}$ from $0$ to $1$. Illustrate the definition by sketching a typical approximating cylinder.

*Solution.* Spin the region (Figure 6(a)) around the $x$-axis and you get a bowl-like solid lying on its side (Figure 6(b)). Slice it at $x$: the cut is a disk, and its radius is the height of the curve there, $\sqrt{x}$. So

$$A(x) = \pi\left(\sqrt{x}\right)^2 = \pi x$$

A thin approximating cylinder at $x$ (a disk of thickness $\Delta x$) has volume $A(x)\,\Delta x = \pi x\,\Delta x$. The solid runs from $x = 0$ to $x = 1$, so

$$V = \int_0^1 A(x)\,dx = \int_0^1 \pi x\,dx = \pi \left[\frac{x^2}{2}\right]_0^1 = \frac{\pi}{2}$$

> **Figure 6 — (a) The region and (b) the solid.** (a) The region under $y = \sqrt{x}$ for $0 \le x \le 1$, shaded, with a thin vertical strip of width $\Delta x$ at $x$ (the strip that sweeps out a disk). (b) The solid obtained by rotating that region about the $x$-axis: a rounded horn opening to radius 1 at $x = 1$, with one disk of thickness $\Delta x$ drawn in.

```plot
{ "title": "Figure 6(a) — Region under y = √x, 0 ≤ x ≤ 1", "width": 420, "height": 300, "xRange": [-0.1, 1.3], "yRange": [-0.1, 1.3], "xStep": 0.25, "yStep": 0.25,
  "fills": [{"fn": "sqrt(x)", "domain": [0, 1]}, {"polygon": [[0.55, 0], [0.63, 0], [0.63, 0.794], [0.55, 0.794]], "color": "#b04a2f", "opacity": 0.5}],
  "curves": [{"fn": "sqrt(x)", "domain": [0, 1.25], "label": "y = √x"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 0.59, "y": 0.9, "text": "Δx"}, {"x": 1.1, "y": 1.15, "text": "y = √x"}] }
```

```plot
{ "type": "3d", "title": "Figure 6(b) — Solid of revolution of y = √x about the x-axis", "width": 460, "height": 340,
  "box": {"x": [0, 1.2], "y": [-1.1, 1.1], "z": [-1.1, 1.1]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u", "y": "sqrt(u)*cos(v)", "z": "sqrt(u)*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 26, "color": "#5b8fd1", "opacity": 0.5},
    {"x": "0.55 + 0.08*u", "y": "0.7416*cos(v)", "z": "0.7416*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#b04a2f", "opacity": 0.9}
  ] }
```

> **Note (is the answer reasonable?).** Replace the region by the unit square $[0,1] \times [0,1]$. Rotating it gives a cylinder of radius 1 and height 1, volume $\pi \cdot 1^2 \cdot 1 = \pi$. Our region sits inside that square and fills a fair part of it, so a volume of $\pi/2$, half the cylinder, is believable. Make this kind of containing-shape check a habit; it catches most factor-of-$\pi$ and squared-radius slips.

### Example 3 — Rotating about the $y$-axis

Find the volume of the solid obtained by rotating the region bounded by $y = x^3$, $y = 8$ and $x = 0$ about the $y$-axis.

*Solution.* The region (Figure 7(a)) lies between the $y$-axis and the curve, from $y = 0$ up to $y = 8$. Because the axis of rotation is the $y$-axis, slice *perpendicular to the $y$-axis* and integrate in $y$. The slice at height $y$ is a disk whose radius is the horizontal distance from the axis to the curve, namely $x$. Solving $y = x^3$ for $x$ gives $x = \sqrt[3]{y}$, so

$$A(y) = \pi x^2 = \pi\left(\sqrt[3]{y}\right)^2 = \pi y^{2/3}$$

A thin disk at height $y$ has volume $A(y)\,\Delta y = \pi y^{2/3}\,\Delta y$. The solid lies between $y = 0$ and $y = 8$, so

$$V = \int_0^8 A(y)\,dy = \int_0^8 \pi y^{2/3}\,dy = \pi\left[\tfrac35 y^{5/3}\right]_0^8 = \pi \cdot \tfrac35 \cdot 32 = \frac{96\pi}{5}$$

(using $8^{5/3} = (8^{1/3})^5 = 2^5 = 32$).

The lesson: **the variable of integration follows the slices, and the slices are perpendicular to the axis.** Rotating about a vertical axis means horizontal slices, so everything must be written in terms of $y$: radius, limits and all.

> **Figure 7 — (a) The region and (b) the solid.** (a) The region bounded by $y = x^3$ (equivalently $x = \sqrt[3]{y}$), the line $y = 8$ and the $y$-axis $x = 0$, shaded; a thin horizontal strip of height $\Delta y$ reaches from the $y$-axis to the point $(x, y)$ on the curve. (b) The solid made by spinning that region about the $y$-axis: a bowl that widens to radius 2 at the top ($y = 8$), with one horizontal disk of thickness $\Delta y$ marked. In the 3D plot the book's $y$-axis is drawn vertical (labelled $y$).

```plot
{ "title": "Figure 7(a) — Region between x = ∛y and the y-axis, 0 ≤ y ≤ 8", "width": 400, "height": 360, "xRange": [-0.5, 3], "yRange": [-0.5, 9], "xStep": 0.5, "yStep": 1,
  "fills": [{"fn": "8", "fn2": "x^3", "domain": [0, 2]}, {"polygon": [[0, 3.2], [1.474, 3.2], [1.474, 3.6], [0, 3.6]], "color": "#b04a2f", "opacity": 0.55}],
  "curves": [{"fn": "x^3", "domain": [0, 2.08], "label": "y = x³"}],
  "lines": [{"type": "horizontal", "y": 8, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 1.474, "y": 3.4, "label": "(x, y)"}],
  "annotations": [{"x": 2.4, "y": 7.6, "text": "y = x³, i.e. x = ∛y"}, {"x": 0.6, "y": 8.4, "text": "y = 8"}, {"x": -0.3, "y": 3.4, "text": "Δy"}] }
```

```plot
{ "type": "3d", "title": "Figure 7(b) — Solid from rotating about the y-axis (drawn vertical)", "width": 440, "height": 360,
  "box": {"x": [-2.2, 2.2], "y": [-2.2, 2.2], "z": [0, 8.5]}, "aspect": "cube", "axesLabels": ["x", "", "y"],
  "paramSurfaces": [
    {"x": "pow(u, 1/3)*cos(v)", "y": "pow(u, 1/3)*sin(v)", "z": "u", "u": [0, 8], "v": [0, 6.2832], "grid": 26, "color": "#5b8fd1", "opacity": 0.45},
    {"x": "u*2*cos(v)", "y": "u*2*sin(v)", "z": "8", "u": [0, 1], "v": [0, 6.2832], "grid": 14, "color": "#8fb3e3", "opacity": 0.5},
    {"x": "1.474*cos(v)", "y": "1.474*sin(v)", "z": "3.2 + 0.4*u", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#b04a2f", "opacity": 0.9}
  ] }
```

---

## Solids of revolution: washers

When the region does not touch the axis of rotation, the solid has a hole down its middle, and each slice is a **washer** (an annulus, a ring) rather than a disk.

### Example 4 — The region between $y = x$ and $y = x^2$, about the $x$-axis

The region $\mathcal{R}$ enclosed by $y = x$ and $y = x^2$ is rotated about the $x$-axis. Find the volume of the resulting solid.

*Solution.* Setting $x = x^2$ gives $x = 0$ or $x = 1$, so the curves meet at $(0, 0)$ and $(1, 1)$; between them $x \ge x^2$, so the line is on top. A slice through $x$ perpendicular to the $x$-axis is a washer: the outer edge is traced by the line (radius $x$) and the hole by the parabola (radius $x^2$). Subtract the hole's area from the outer disk's area:

$$A(x) = \pi x^2 - \pi (x^2)^2 = \pi(x^2 - x^4)$$

Then

$$V = \int_0^1 A(x)\,dx = \int_0^1 \pi(x^2 - x^4)\,dx = \pi\left[\frac{x^3}{3} - \frac{x^5}{5}\right]_0^1 = \pi\left(\frac13 - \frac15\right) = \frac{2\pi}{15}$$

**The classic trap.** $A(x)$ is $\pi(\text{outer})^2 - \pi(\text{inner})^2$, *not* $\pi(\text{outer} - \text{inner})^2$. Here the wrong version would give $\pi(x - x^2)^2$ and the answer $\pi/30$, a quarter of the truth. Square each radius separately, then subtract.

> **Figure 8 — (a) The region, (b) the solid, (c) a washer.** (a) The region $\mathcal{R}$ between $y = x$ (top) and $y = x^2$ (bottom) from $(0, 0)$ to $(1, 1)$. (b) The solid of rotation about the $x$-axis: a horn-shaped shell, wider at $x = 1$, with a hollow core shaped by the parabola. (c) A single cross-section at $x$: a washer with outer radius $x$ and inner radius $x^2$, area $A(x)$.

```plot
{ "title": "Figure 8(a) — Region between y = x and y = x²", "width": 400, "height": 320, "xRange": [-0.1, 1.3], "yRange": [-0.1, 1.3], "xStep": 0.25, "yStep": 0.25,
  "fills": [{"fn": "x", "fn2": "x*x", "domain": [0, 1]}],
  "curves": [{"fn": "x", "domain": [0, 1.2], "label": "y = x"}, {"fn": "x*x", "domain": [0, 1.14], "color": "#b04a2f", "label": "y = x²"}],
  "points": [{"x": 0, "y": 0, "label": "(0, 0)"}, {"x": 1, "y": 1, "label": "(1, 1)"}],
  "annotations": [{"x": 0.55, "y": 0.42, "text": "ℛ"}] }
```

```plot
{ "type": "3d", "title": "Figure 8(b, c) — The solid and a washer at x = 0.6", "width": 460, "height": 340,
  "box": {"x": [0, 1.2], "y": [-1.1, 1.1], "z": [-1.1, 1.1]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u", "y": "u*cos(v)", "z": "u*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 24, "color": "#5b8fd1", "opacity": 0.35},
    {"x": "u", "y": "u*u*cos(v)", "z": "u*u*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 24, "color": "#d1885b", "opacity": 0.5},
    {"x": "0.6", "y": "(0.36 + 0.24*u)*cos(v)", "z": "(0.36 + 0.24*u)*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#b04a2f", "opacity": 0.9}
  ],
  "points3d": [{"at": [0.6, 0, 0.75], "label": "A(x)"}] }
```

### Example 5 — The same region about the line $y = 2$

Find the volume of the solid obtained by rotating the region of Example 4 about the line $y = 2$.

*Solution.* The axis now sits *above* the region, at height 2. A slice perpendicular to the $x$-axis is still a washer, but the radii are distances *from the line $y = 2$*, so they are "2 minus the height":

- the parabola $y = x^2$ is farther from the axis, so it gives the **outer** radius $2 - x^2$;
- the line $y = x$ is closer, so it gives the **inner** radius $2 - x$.

(The roles flip compared with Example 4. Always decide inner/outer by distance from the axis, never by which curve is "on top".)

$$A(x) = \pi(2 - x^2)^2 - \pi(2 - x)^2$$

Expanding, $(2 - x^2)^2 - (2 - x)^2 = (4 - 4x^2 + x^4) - (4 - 4x + x^2) = x^4 - 5x^2 + 4x$, so

$$V = \int_0^1 A(x)\,dx = \pi \int_0^1 \left[(2 - x^2)^2 - (2 - x)^2\right]dx = \pi\int_0^1 (x^4 - 5x^2 + 4x)\,dx$$

$$= \pi\left[\frac{x^5}{5} - 5\cdot\frac{x^3}{3} + 4\cdot\frac{x^2}{2}\right]_0^1 = \pi\left(\frac15 - \frac53 + 2\right) = \frac{8\pi}{15}$$

> **Figure 9 — Rotating about $y = 2$.** Left in the book: the region between $y = x$ and $y = x^2$ below the dashed line $y = 2$, together with its mirror image in that line (between $y = 4 - x$ and $y = 4 - x^2$), showing what the solid looks like in a side view; the distances $2 - x$ and $2 - x^2$ from the axis are marked at a typical $x$. Right: the washer at $x$, with inner radius $2 - x$ and outer radius $2 - x^2$.

```plot
{ "title": "Figure 9 — Side view of the solid about y = 2", "width": 420, "height": 380, "xRange": [-0.2, 1.4], "yRange": [-0.2, 4.2], "xStep": 0.25, "yStep": 0.5,
  "fills": [{"fn": "x", "fn2": "x*x", "domain": [0, 1]}, {"fn": "4 - x*x", "fn2": "4 - x", "domain": [0, 1]}],
  "curves": [{"fn": "x", "domain": [0, 1], "label": "y = x"}, {"fn": "x*x", "domain": [0, 1], "color": "#b04a2f", "label": "y = x²"},
             {"fn": "4 - x", "domain": [0, 1], "dash": "4 3"}, {"fn": "4 - x*x", "domain": [0, 1], "color": "#b04a2f", "dash": "4 3"}],
  "lines": [{"type": "horizontal", "y": 2, "color": "#6b6b6b", "dash": "6 4"}, {"type": "segment", "from": [0.6, 0.36], "to": [0.6, 3.64], "color": "#888", "dash": "2 3"}],
  "arrows": [{"from": [0.62, 2], "to": [0.62, 0.6], "color": "#1f6fb2", "label": "2 − x"}, {"from": [0.58, 2], "to": [0.58, 0.36], "color": "#b04a2f", "label": "2 − x²", "labelDx": -50, "labelDy": 14}],
  "annotations": [{"x": 1.2, "y": 2.15, "text": "y = 2"}] }
```

```plot
{ "type": "3d", "title": "Figure 9 — The solid about y = 2, with the washer at x = 0.6", "width": 460, "height": 360,
  "box": {"x": [0, 1.2], "y": [-2.1, 2.1], "z": [-0.1, 4.1]}, "aspect": "equal", "axesLabels": ["x", "", "y"],
  "paramSurfaces": [
    {"x": "u", "y": "(2 - u*u)*cos(v)", "z": "2 + (2 - u*u)*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 24, "color": "#d1885b", "opacity": 0.3},
    {"x": "u", "y": "(2 - u)*cos(v)", "z": "2 + (2 - u)*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 24, "color": "#5b8fd1", "opacity": 0.45},
    {"x": "0.6", "y": "(1.4 + 0.24*u)*cos(v)", "z": "2 + (1.4 + 0.24*u)*sin(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#b04a2f", "opacity": 0.9}
  ] }
```

Compare with Example 4: same region, but the volume quadrupled ($8\pi/15$ versus $2\pi/15$). Moving the axis away from the region makes every bit of area travel around a bigger circle. Exercise 72, and Pappus's Theorem in Section 8.3, make that precise: the volume equals the area times the distance traveled by the region's centroid.

---

*End of Unit 1 of Section 6.2. Unit 2 summarizes the disk and washer recipes, rotates about a vertical line (Example 6) and then finds volumes of solids that are not solids of revolution (Examples 7–9).*
