# Section 15.4 — Double Integrals in Polar Coordinates

*Covers pp. 974–978 of the book (PDF pp. 1002–1006). This unit builds the polar Riemann sum, derives the change-to-polar formula with its extra factor $r$, extends it to regions between two polar curves, and works all four of Stewart's examples. Examples 1–4.*

---

## Why polar coordinates?

You already know how to integrate over type I and type II regions (Section 15.3). But some regions that look very simple to the eye are awkward in $x$ and $y$: a disk, a ring, a half-ring, a wedge. Describing the unit disk in rectangular coordinates forces square roots into the limits, $-\sqrt{1-x^2} \le y \le \sqrt{1-x^2}$, and those roots usually make the inner integral ugly. In polar coordinates the same disk is simply "$r$ from $0$ to $1$, $\theta$ from $0$ to $2\pi$": a rectangle in the $(r, \theta)$ world.

The two regions of Figure 1 are the running examples of the section: the full unit disk and the upper half of the ring between radii 1 and 2.

> **Figure 1 — Two regions that are easy in polar coordinates.** (a) The unit disk $x^2 + y^2 \le 1$, shaded, which in polar form is $R = \{(r, \theta) \mid 0 \le r \le 1,\ 0 \le \theta \le 2\pi\}$. (b) The half-ring in the upper half-plane between the circles $x^2 + y^2 = 1$ and $x^2 + y^2 = 4$, shaded, which in polar form is $R = \{(r, \theta) \mid 1 \le r \le 2,\ 0 \le \theta \le \pi\}$.

```plot
{ "title": "Figure 1(a) — R = {(r, θ) | 0 ≤ r ≤ 1, 0 ≤ θ ≤ 2π}", "width": 340, "height": 320, "xRange": [-1.5, 1.5], "yRange": [-1.5, 1.5], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "sqrt(1 - x*x)", "fn2": "-sqrt(1 - x*x)", "domain": [-1, 1], "color": "#e8a24a", "opacity": 0.35}],
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#c46a1a"}],
  "annotations": [{"x": 0.85, "y": 1.1, "text": "x² + y² = 1"}, {"x": 0.35, "y": 0.3, "text": "R"}] }
```

```plot
{ "title": "Figure 1(b) — R = {(r, θ) | 1 ≤ r ≤ 2, 0 ≤ θ ≤ π}", "width": 440, "height": 280, "xRange": [-2.6, 2.6], "yRange": [-0.5, 2.5], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "sqrt(4 - x*x)", "fn2": "x*x < 1 ? sqrt(1 - x*x) : 0", "domain": [-2, 2], "color": "#e8a24a", "opacity": 0.35}],
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 3.1416], "color": "#c46a1a"},
             {"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 3.1416], "color": "#c46a1a"}],
  "annotations": [{"x": 0.95, "y": 2.2, "text": "x² + y² = 4"}, {"x": 0, "y": 0.75, "text": "x² + y² = 1"}, {"x": -1.4, "y": 0.6, "text": "R"}] }
```

Recall (Section 10.3) how polar and rectangular coordinates of the same point are tied together:

$$r^2 = x^2 + y^2 \qquad x = r\cos\theta \qquad y = r\sin\theta$$

Here $r$ is the distance from the origin $O$ to the point $P$, $\theta$ is the angle measured counterclockwise from the positive $x$-axis to the segment $OP$, and $(x, y)$ are the ordinary rectangular coordinates of $P$.

> **Figure 2 — Polar and rectangular coordinates of one point.** The point $P(r, \theta) = P(x, y)$ in the first quadrant, joined to the origin $O$ by a segment of length $r$ making angle $\theta$ with the positive $x$-axis; dashed drops to the axes mark the rectangular coordinates $x$ and $y$.

```plot
{ "title": "Figure 2 — P(r, θ) = P(x, y)", "width": 380, "height": 300, "xRange": [-0.5, 3.5], "yRange": [-0.5, 2.5], "xStep": 1, "yStep": 1,
  "arrows": [{"from": [0, 0], "to": [2.6, 1.6], "color": "#1f6fb2", "label": "r"}],
  "curves": [{"param": {"x": "0.6*cos(t)", "y": "0.6*sin(t)"}, "t": [0, 0.5517], "color": "#888"},
             {"data": [[2.6, 0], [2.6, 1.6]], "mode": "line", "color": "#888"},
             {"data": [[0, 1.6], [2.6, 1.6]], "mode": "line", "color": "#888"}],
  "points": [{"x": 2.6, "y": 1.6, "label": "P(r, θ) = P(x, y)"}],
  "annotations": [{"x": 0.8, "y": 0.2, "text": "θ"}, {"x": 2.6, "y": -0.25, "text": "x"}, {"x": -0.25, "y": 1.6, "text": "y"}, {"x": -0.2, "y": -0.25, "text": "O"}] }
```

## Polar rectangles

Both regions in Figure 1 are special cases of a **polar rectangle**

$$R = \{(r, \theta) \mid a \le r \le b,\ \alpha \le \theta \le \beta\}$$

where $a$ and $b$ are the inner and outer radii and $\alpha$ and $\beta$ are the starting and ending angles. In the $xy$-plane it is a piece of a ring cut out by two rays (Figure 3); in the $r\theta$-plane it is a genuine rectangle. For Figure 1(a), $a = 0$, $b = 1$, $\alpha = 0$, $\beta = 2\pi$; for 1(b), $a = 1$, $b = 2$, $\alpha = 0$, $\beta = \pi$.

> **Figure 3 — A polar rectangle.** The shaded region between the circular arcs $r = a$ and $r = b$ and between the rays $\theta = \alpha$ and $\theta = \beta$, with the angles $\alpha$ and $\beta$ marked at the origin $O$. (Drawn with $a = 1$, $b = 2$, $\alpha = \pi/6$, $\beta = 5\pi/12$.)

```plot
{ "title": "Figure 3 — Polar rectangle a ≤ r ≤ b, α ≤ θ ≤ β", "width": 380, "height": 340, "xRange": [-0.3, 2.3], "yRange": [-0.3, 2.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[1.732,1],[1.698,1.056],[1.663,1.111],[1.626,1.165],[1.587,1.218],[1.546,1.269],[1.504,1.319],[1.46,1.367],[1.414,1.414],[1.367,1.46],[1.319,1.504],[1.269,1.546],[1.218,1.587],[1.165,1.626],[1.111,1.663],[1.056,1.698],[1,1.732],[0.943,1.764],[0.885,1.794],[0.825,1.822],[0.765,1.848],[0.705,1.872],[0.643,1.894],[0.581,1.914],[0.518,1.932],[0.259,0.966],[0.29,0.957],[0.321,0.947],[0.352,0.936],[0.383,0.924],[0.413,0.911],[0.442,0.897],[0.471,0.882],[0.5,0.866],[0.528,0.849],[0.556,0.831],[0.582,0.813],[0.609,0.793],[0.634,0.773],[0.659,0.752],[0.684,0.73],[0.707,0.707],[0.73,0.684],[0.752,0.659],[0.773,0.634],[0.793,0.609],[0.813,0.582],[0.831,0.556],[0.849,0.528],[0.866,0.5]], "color": "#e8a24a", "opacity": 0.4}],
  "curves": [{"data": [[0, 0], [1.732, 1]], "mode": "line", "color": "#888"},
             {"data": [[0, 0], [0.518, 1.932]], "mode": "line", "color": "#888"},
             {"param": {"x": "0.35*cos(t)", "y": "0.35*sin(t)"}, "t": [0, 0.5236], "color": "#1f6fb2"},
             {"param": {"x": "0.5*cos(t)", "y": "0.5*sin(t)"}, "t": [0, 1.309], "color": "#24603a"}],
  "annotations": [{"x": 1.85, "y": 1.6, "text": "r = b"}, {"x": 0.7, "y": 0.4, "text": "r = a"}, {"x": 1.05, "y": 1.2, "text": "R"},
                  {"x": 1.95, "y": 1.05, "text": "θ = α"}, {"x": 0.45, "y": 2.15, "text": "θ = β"},
                  {"x": 0.45, "y": 0.1, "text": "α"}, {"x": 0.2, "y": 0.6, "text": "β"}, {"x": -0.15, "y": -0.15, "text": "O"}] }
```

## Building the polar Riemann sum

To integrate over a polar rectangle we chop it with the same logic as in 15.1, but using the polar grid instead of a rectangular one.

- Split $[a, b]$ into $m$ subintervals $[r_{i-1}, r_i]$ of equal width $\Delta r = (b - a)/m$.
- Split $[\alpha, \beta]$ into $n$ subintervals $[\theta_{j-1}, \theta_j]$ of equal width $\Delta\theta = (\beta - \alpha)/n$.

The circles $r = r_i$ and the rays $\theta = \theta_j$ then cut $R$ into small **polar subrectangles** (Figure 4)

$$R_{ij} = \{(r, \theta) \mid r_{i-1} \le r \le r_i,\ \theta_{j-1} \le \theta \le \theta_j\}$$

> **Figure 4 — Dividing R into polar subrectangles.** The polar rectangle of Figure 3 cut by circular arcs $r = r_i$ and rays $\theta = \theta_j$ into a grid of curved cells. One cell $R_{ij}$, bounded by $r = r_{i-1}$, $r = r_i$, $\theta = \theta_{j-1}$, $\theta = \theta_j$, is shaded darker, with its "center" $(r_i^*, \theta_j^*)$ marked; the angular width $\Delta\theta$ is indicated at the origin.

```plot
{ "title": "Figure 4 — The polar grid and one cell R_ij", "width": 400, "height": 360, "xRange": [-0.3, 2.3], "yRange": [-0.3, 2.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[1.238,1.237],[1.21,1.264],[1.181,1.291],[1.152,1.318],[1.122,1.343],[1.091,1.368],[1.06,1.392],[0.909,1.193],[0.935,1.173],[0.961,1.151],[0.987,1.129],[1.012,1.107],[1.037,1.084],[1.061,1.06]], "color": "#c46a1a", "opacity": 0.6}],
  "curves": [{"polar": "1", "t": [0.5236, 1.309], "color": "#c46a1a"},
             {"polar": "1.25", "t": [0.5236, 1.309], "color": "#c46a1a"},
             {"polar": "1.5", "t": [0.5236, 1.309], "color": "#c46a1a"},
             {"polar": "1.75", "t": [0.5236, 1.309], "color": "#c46a1a"},
             {"polar": "2", "t": [0.5236, 1.309], "color": "#c46a1a"},
             {"data": [[0, 0], [1.732, 1]], "mode": "line", "color": "#888"},
             {"data": [[0, 0], [1.612, 1.183]], "mode": "line", "color": "#888"},
             {"data": [[0, 0], [1.414, 1.414]], "mode": "line", "color": "#888"},
             {"data": [[0, 0], [1.183, 1.612]], "mode": "line", "color": "#888"},
             {"data": [[0, 0], [0.919, 1.782]], "mode": "line", "color": "#888"},
             {"data": [[0, 0], [0.518, 1.932]], "mode": "line", "color": "#888"}],
  "points": [{"x": 1.075, "y": 1.233, "label": "(r_i*, θ_j*)"}],
  "annotations": [{"x": 1.85, "y": 1.75, "text": "R_ij"}, {"x": 0.25, "y": 0.35, "text": "Δθ"}, {"x": -0.15, "y": -0.15, "text": "O"}] }
```

The "center" of $R_{ij}$ is the point whose polar coordinates are the midpoints of the two intervals:

$$r_i^* = \tfrac{1}{2}(r_{i-1} + r_i) \qquad \theta_j^* = \tfrac{1}{2}(\theta_{j-1} + \theta_j)$$

**The area of a cell.** A circular sector of radius $r$ and central angle $\theta$ has area $\tfrac12 r^2\theta$. The cell $R_{ij}$ is the sector of radius $r_i$ minus the sector of radius $r_{i-1}$, both with central angle $\Delta\theta = \theta_j - \theta_{j-1}$. So

$$\Delta A_i = \tfrac12 r_i^2\,\Delta\theta - \tfrac12 r_{i-1}^2\,\Delta\theta = \tfrac12 (r_i^2 - r_{i-1}^2)\,\Delta\theta = \tfrac12 (r_i + r_{i-1})(r_i - r_{i-1})\,\Delta\theta = r_i^*\,\Delta r\,\Delta\theta$$

This is the heart of the whole section. The cell is *not* $\Delta r\,\Delta\theta$ in area: cells far from the origin are bigger than cells near it, even though they span the same $\Delta r$ and $\Delta\theta$. The factor $r_i^*$ records exactly how much bigger. (Notice also that $\Delta A_i$ depends on $i$ but not on $j$: rotating a cell doesn't change its size.)

**The Riemann sum.** The double integral was defined with ordinary rectangles, but for continuous $f$ one can show that polar cells give the same limit. The center of $R_{ij}$ has rectangular coordinates $(r_i^*\cos\theta_j^*,\ r_i^*\sin\theta_j^*)$, so a typical Riemann sum is

$$\sum_{i=1}^{m}\sum_{j=1}^{n} f(r_i^*\cos\theta_j^*,\ r_i^*\sin\theta_j^*)\,\Delta A_i = \sum_{i=1}^{m}\sum_{j=1}^{n} f(r_i^*\cos\theta_j^*,\ r_i^*\sin\theta_j^*)\,r_i^*\,\Delta r\,\Delta\theta \tag{1}$$

Now define $g(r, \theta) = r\,f(r\cos\theta, r\sin\theta)$, a function on the $r\theta$-rectangle $[a, b] \times [\alpha, \beta]$. Then (1) is just

$$\sum_{i=1}^{m}\sum_{j=1}^{n} g(r_i^*, \theta_j^*)\,\Delta r\,\Delta\theta$$

which is an ordinary midpoint Riemann sum for $\displaystyle\int_\alpha^\beta\!\int_a^b g(r, \theta)\,dr\,d\theta$. Letting $m, n \to \infty$:

$$\iint_R f(x, y)\,dA = \lim_{m,n\to\infty}\sum_{i=1}^{m}\sum_{j=1}^{n} f(r_i^*\cos\theta_j^*, r_i^*\sin\theta_j^*)\,\Delta A_i = \lim_{m,n\to\infty}\sum_{i=1}^{m}\sum_{j=1}^{n} g(r_i^*, \theta_j^*)\,\Delta r\,\Delta\theta$$
$$= \int_\alpha^\beta\!\int_a^b g(r, \theta)\,dr\,d\theta = \int_\alpha^\beta\!\int_a^b f(r\cos\theta, r\sin\theta)\,r\,dr\,d\theta$$

> **(2) Change to Polar Coordinates in a Double Integral.** If $f$ is continuous on a polar rectangle $R$ given by $0 \le a \le r \le b$, $\alpha \le \theta \le \beta$, where $0 \le \beta - \alpha \le 2\pi$, then
> $$\iint_R f(x, y)\,dA = \int_\alpha^\beta\!\int_a^b f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta$$
> Here $r$ is distance from the origin, $\theta$ is the polar angle, $a$ and $b$ are the inner and outer radii, and $\alpha$ and $\beta$ are the bounding angles.

Read the formula as a recipe: substitute $x = r\cos\theta$ and $y = r\sin\theta$, put in polar limits, and **replace $dA$ by $r\,dr\,d\theta$**. The condition $\beta - \alpha \le 2\pi$ ensures that you don't go around more than once and count part of the region twice; $a \ge 0$ keeps $r$ a genuine distance.

The single most common error in this section is dropping the extra $r$. A useful sanity check: integrate $1$ over the unit disk. With the $r$ you get $\int_0^{2\pi}\!\int_0^1 r\,dr\,d\theta = \pi$, the correct area. Without it you'd get $2\pi$, which is wrong.

> **Figure 5 — The "infinitesimal" polar rectangle.** A tiny cell at distance $r$ from the origin $O$, spanning angle $d\theta$ and radial thickness $dr$. Its curved side has length $r\,d\theta$ (arc length = radius × angle), its straight side has length $dr$, so it is approximately a rectangle with area $dA = r\,dr\,d\theta$.

```plot
{ "title": "Figure 5 — dA = r dr dθ", "width": 380, "height": 340, "xRange": [-0.3, 2.7], "yRange": [-0.3, 2.4], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[1.981,1.355],[1.923,1.436],[1.861,1.515],[1.796,1.592],[1.729,1.665],[1.658,1.736],[1.584,1.803],[1.32,1.503],[1.381,1.446],[1.44,1.387],[1.497,1.326],[1.551,1.263],[1.602,1.197],[1.651,1.129]], "color": "#e8a24a", "opacity": 0.6}],
  "curves": [{"data": [[0, 0], [1.981, 1.355]], "mode": "line", "color": "#888"},
             {"data": [[0, 0], [1.584, 1.803]], "mode": "line", "color": "#888"},
             {"param": {"x": "0.5*cos(t)", "y": "0.5*sin(t)"}, "t": [0.6, 0.85], "color": "#1f6fb2"}],
  "annotations": [{"x": 2.0, "y": 1.75, "text": "r dθ"}, {"x": 2.0, "y": 1.15, "text": "dr"}, {"x": 1.55, "y": 1.5, "text": "dA"},
                  {"x": 0.6, "y": 0.55, "text": "dθ"}, {"x": 0.9, "y": 0.45, "text": "r"}, {"x": -0.15, "y": -0.15, "text": "O"}] }
```

This is the same story as $du = g'(x)\,dx$ in single-variable substitution: when you change variables, a "stretch factor" appears. Section 15.10 will show that $r$ is exactly the Jacobian $\partial(x, y)/\partial(r, \theta)$ of the polar map. In probability it is the reason the Gaussian integral (Exercise 36) can be done at all.

### Example 1 — A half-ring

Evaluate $\displaystyle\iint_R (3x + 4y^2)\,dA$, where $R$ is the region in the upper half-plane bounded by the circles $x^2 + y^2 = 1$ and $x^2 + y^2 = 4$.

*Solution.* In rectangular terms,

$$R = \{(x, y) \mid y \ge 0,\ 1 \le x^2 + y^2 \le 4\}$$

This is the half-ring of Figure 1(b). Since $x^2 + y^2 = r^2$, the condition $1 \le r^2 \le 4$ means $1 \le r \le 2$, and the upper half-plane is $0 \le \theta \le \pi$. With $x = r\cos\theta$, $y = r\sin\theta$ and $dA = r\,dr\,d\theta$, Formula 2 gives

$$\iint_R (3x + 4y^2)\,dA = \int_0^{\pi}\!\int_1^2 (3r\cos\theta + 4r^2\sin^2\theta)\,r\,dr\,d\theta = \int_0^{\pi}\!\int_1^2 (3r^2\cos\theta + 4r^3\sin^2\theta)\,dr\,d\theta$$

Inner integral (θ is a constant here):

$$\int_1^2 (3r^2\cos\theta + 4r^3\sin^2\theta)\,dr = \Big[r^3\cos\theta + r^4\sin^2\theta\Big]_{r=1}^{r=2} = (8 - 1)\cos\theta + (16 - 1)\sin^2\theta = 7\cos\theta + 15\sin^2\theta$$

Outer integral, using the half-angle identity $\sin^2\theta = \tfrac12(1 - \cos 2\theta)$ (see Section 7.2):

$$\int_0^{\pi} (7\cos\theta + 15\sin^2\theta)\,d\theta = \int_0^{\pi}\Big[7\cos\theta + \tfrac{15}{2}(1 - \cos 2\theta)\Big]d\theta = \Big[7\sin\theta + \tfrac{15\theta}{2} - \tfrac{15}{4}\sin 2\theta\Big]_0^{\pi} = \frac{15\pi}{2}$$

Notice the $3x$ term contributed nothing: $\int_0^\pi \cos\theta\,d\theta = 0$. That is the symmetry of the half-ring about the $y$-axis: $x$ is positive on the right half and negative on the left, and they cancel. Spotting this up front saves work.

### Example 2 — Volume under a paraboloid

Find the volume of the solid bounded by the plane $z = 0$ and the paraboloid $z = 1 - x^2 - y^2$.

*Solution.* Setting $z = 0$ in the paraboloid's equation gives $x^2 + y^2 = 1$: the paraboloid meets the $xy$-plane in the unit circle. So the solid sits under the paraboloid and above the disk $D$: $x^2 + y^2 \le 1$ (Figures 6 and 1(a)). In polar coordinates $D$ is $0 \le r \le 1$, $0 \le \theta \le 2\pi$, and the height is $1 - x^2 - y^2 = 1 - r^2$. Hence

$$V = \iint_D (1 - x^2 - y^2)\,dA = \int_0^{2\pi}\!\int_0^1 (1 - r^2)\,r\,dr\,d\theta$$

The integrand does not involve $\theta$ and the limits are constant, so the integral factors (Section 15.2):

$$V = \int_0^{2\pi} d\theta \int_0^1 (r - r^3)\,dr = 2\pi\Big[\frac{r^2}{2} - \frac{r^4}{4}\Big]_0^1 = 2\pi \cdot \frac14 = \frac{\pi}{2}$$

> **Figure 6 — The paraboloid z = 1 − x² − y² over the unit disk.** A dome with vertex $(0, 0, 1)$ that meets the $xy$-plane in the circle $x^2 + y^2 = 1$; the solid of Example 2 is everything between the dome and the disk.

```plot
{ "type": "3d", "title": "Figure 6 — z = 1 − x² − y² above x² + y² ≤ 1", "width": 460, "height": 360,
  "box": {"x": [-1.2, 1.2], "y": [-1.2, 1.2], "z": [0, 1.2]},
  "paramSurfaces": [{"x": "u*cos(v)", "y": "u*sin(v)", "z": "1 - u*u", "u": [0, 1], "v": [0, 6.2832], "grid": 24, "color": "#5b8fd1"}],
  "curves3d": [{"x": "cos(t)", "y": "sin(t)", "z": "0", "t": [0, 6.2832], "color": "#24603a"}],
  "points3d": [{"at": [0, 0, 1], "label": "(0, 0, 1)"}] }
```

Had we stayed in rectangular coordinates we would have needed

$$V = \iint_D (1 - x^2 - y^2)\,dA = \int_{-1}^{1}\!\int_{-\sqrt{1-x^2}}^{\sqrt{1-x^2}} (1 - x^2 - y^2)\,dy\,dx$$

whose inner integral produces $\tfrac43(1 - x^2)^{3/2}$, and then $\int (1 - x^2)^{3/2}\,dx$ needs a trigonometric substitution. Polar coordinates turned that into two lines. The rule of thumb: **reach for polar whenever the region is a disk, ring or wedge, or the integrand contains $x^2 + y^2$.**

## Regions between two polar curves

Formula 2 handles polar *rectangles*. Just as Section 15.3 let the inner limits of a rectangular integral depend on the outer variable (type I and type II regions), we can let the radial limits depend on $\theta$. Picture a region swept out by rays from $\theta = \alpha$ to $\theta = \beta$, where along each ray you enter the region at $r = h_1(\theta)$ and leave at $r = h_2(\theta)$ (Figure 7). This is the polar analogue of a type II region; combining Formula 2 with Formula 15.3.5 gives:

> **Figure 7 — A polar region bounded by two curves.** $D = \{(r, \theta) \mid \alpha \le \theta \le \beta,\ h_1(\theta) \le r \le h_2(\theta)\}$: shaded, between the inner curve $r = h_1(\theta)$ and the outer curve $r = h_2(\theta)$, and cut off by the rays $\theta = \alpha$ and $\theta = \beta$ from the origin $O$. (Drawn with sample curves $h_1(\theta) = 0.8 + 0.25\cos 3\theta$, $h_2(\theta) = 2 + 0.3\sin 2\theta$.)

```plot
{ "title": "Figure 7 — D between r = h₁(θ) and r = h₂(θ), α ≤ θ ≤ β", "width": 400, "height": 360, "xRange": [-0.3, 2.5], "yRange": [-0.3, 2.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[2.06,0.752],[2.046,0.835],[2.027,0.918],[2.004,0.999],[1.977,1.08],[1.945,1.159],[1.908,1.237],[1.867,1.312],[1.822,1.385],[1.773,1.456],[1.72,1.524],[1.663,1.588],[1.602,1.65],[1.538,1.708],[1.471,1.762],[1.401,1.812],[1.329,1.858],[1.253,1.9],[1.176,1.937],[1.098,1.97],[1.017,1.999],[0.936,2.023],[0.853,2.042],[0.77,2.058],[0.687,2.068],[0.188,0.565],[0.203,0.543],[0.219,0.524],[0.235,0.507],[0.251,0.493],[0.268,0.481],[0.286,0.471],[0.305,0.462],[0.326,0.456],[0.349,0.451],[0.373,0.447],[0.4,0.444],[0.429,0.442],[0.46,0.439],[0.492,0.436],[0.527,0.433],[0.563,0.428],[0.601,0.422],[0.639,0.414],[0.678,0.404],[0.718,0.392],[0.757,0.377],[0.795,0.36],[0.833,0.34],[0.868,0.317]], "color": "#e8a24a", "opacity": 0.4}],
  "curves": [{"polar": "0.8 + 0.25*cos(3*t)", "t": [0.35, 1.25], "color": "#c46a1a"},
             {"polar": "2 + 0.3*sin(2*t)", "t": [0.35, 1.25], "color": "#c46a1a"},
             {"data": [[0, 0], [2.2, 0.804]], "mode": "line", "color": "#888"},
             {"data": [[0, 0], [0.73, 2.2]], "mode": "line", "color": "#888"}],
  "annotations": [{"x": 2.25, "y": 1.25, "text": "r = h₂(θ)"}, {"x": 0.35, "y": 0.2, "text": "r = h₁(θ)"}, {"x": 1.25, "y": 1.2, "text": "D"},
                  {"x": 2.3, "y": 0.7, "text": "θ = α"}, {"x": 0.95, "y": 2.2, "text": "θ = β"}, {"x": -0.15, "y": -0.15, "text": "O"}] }
```

> **(3)** If $f$ is continuous on a polar region of the form
> $$D = \{(r, \theta) \mid \alpha \le \theta \le \beta,\ h_1(\theta) \le r \le h_2(\theta)\}$$
> then
> $$\iint_D f(x, y)\,dA = \int_\alpha^\beta\!\int_{h_1(\theta)}^{h_2(\theta)} f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta$$
> where $h_1(\theta)$ and $h_2(\theta)$ are the inner and outer distances from the origin along the ray at angle $\theta$.

The order is forced: the $r$-integral (with variable limits) goes inside, the $\theta$-integral (with constant limits) outside. To find $h_1$ and $h_2$, draw a ray from the origin through the region at a typical angle and ask where it enters and where it exits.

**Area in polar coordinates, revisited.** Take $f(x, y) = 1$, $h_1(\theta) = 0$ and $h_2(\theta) = h(\theta)$ in (3). The area of the region bounded by $\theta = \alpha$, $\theta = \beta$ and $r = h(\theta)$ is

$$A(D) = \iint_D 1\,dA = \int_\alpha^\beta\!\int_0^{h(\theta)} r\,dr\,d\theta = \int_\alpha^\beta \Big[\frac{r^2}{2}\Big]_0^{h(\theta)} d\theta = \int_\alpha^\beta \tfrac12 [h(\theta)]^2\,d\theta$$

which is exactly Formula 10.4.3, the polar area formula $A = \int_\alpha^\beta \tfrac12 r^2\,d\theta$ (here $r = h(\theta)$ is the boundary curve). So the double integral explains where the $\tfrac12 r^2$ came from: it is the inner integral $\int_0^{h} r\,dr$.

### Example 3 — One petal of a rose

Use a double integral to find the area enclosed by one loop of the four-leaved rose $r = \cos 2\theta$.

*Solution.* Sketching the rose (Figure 8), one petal is traced as $\theta$ runs from $-\pi/4$ to $\pi/4$: at those angles $\cos 2\theta = 0$, so the curve returns to the origin. Along each ray in that range we go from the origin out to the curve. So the loop is

$$D = \{(r, \theta) \mid -\pi/4 \le \theta \le \pi/4,\ 0 \le r \le \cos 2\theta\}$$

and

$$A(D) = \iint_D dA = \int_{-\pi/4}^{\pi/4}\!\int_0^{\cos 2\theta} r\,dr\,d\theta = \int_{-\pi/4}^{\pi/4}\Big[\tfrac12 r^2\Big]_0^{\cos 2\theta} d\theta = \tfrac12\int_{-\pi/4}^{\pi/4}\cos^2 2\theta\,d\theta$$

Use $\cos^2 2\theta = \tfrac12(1 + \cos 4\theta)$:

$$= \tfrac14\int_{-\pi/4}^{\pi/4}(1 + \cos 4\theta)\,d\theta = \tfrac14\Big[\theta + \tfrac14\sin 4\theta\Big]_{-\pi/4}^{\pi/4} = \tfrac14\cdot\frac{\pi}{2} = \frac{\pi}{8}$$

How to find the angle limits for a rose: solve $r = 0$. The petal lives between two consecutive zeros of $\cos 2\theta$ at which $\cos 2\theta \ge 0$ in between.

> **Figure 8 — The four-leaved rose r = cos 2θ.** Four petals centered on the positive and negative $x$- and $y$-axes, each of length 1. The petal on the positive $x$-axis is shaded; the rays $\theta = \pi/4$ and $\theta = -\pi/4$ bound it.

```plot
{ "title": "Figure 8 — r = cos 2θ, one loop shaded", "width": 380, "height": 360, "xRange": [-1.2, 1.2], "yRange": [-1.1, 1.1], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0,0],[0.078,-0.07],[0.162,-0.131],[0.25,-0.182],[0.341,-0.222],[0.433,-0.25],[0.524,-0.267],[0.611,-0.272],[0.694,-0.266],[0.769,-0.25],[0.837,-0.224],[0.894,-0.19],[0.939,-0.149],[0.973,-0.102],[0.993,-0.052],[1,0],[0.993,0.052],[0.973,0.102],[0.939,0.149],[0.894,0.19],[0.837,0.224],[0.769,0.25],[0.694,0.266],[0.611,0.272],[0.524,0.267],[0.433,0.25],[0.341,0.222],[0.25,0.182],[0.162,0.131],[0.078,0.07]], "color": "#e8a24a", "opacity": 0.5}],
  "curves": [{"polar": "cos(2*t)", "t": [0, 6.2832], "color": "#c46a1a"},
             {"data": [[0, 0], [0.75, 0.75]], "mode": "line", "color": "#888"},
             {"data": [[0, 0], [0.75, -0.75]], "mode": "line", "color": "#888"}],
  "annotations": [{"x": 0.85, "y": 0.85, "text": "θ = π/4"}, {"x": 0.85, "y": -0.85, "text": "θ = −π/4"}] }
```

### Example 4 — Paraboloid inside an off-center cylinder

Find the volume of the solid that lies under the paraboloid $z = x^2 + y^2$, above the $xy$-plane, and inside the cylinder $x^2 + y^2 = 2x$.

*Solution.* The solid stands on the disk $D$ bounded by $x^2 + y^2 = 2x$. Completing the square, $x^2 - 2x + 1 + y^2 = 1$, i.e.

$$(x - 1)^2 + y^2 = 1$$

a circle of radius 1 centered at $(1, 0)$ that passes through the origin (Figures 9 and 10). In polar coordinates $x^2 + y^2 = r^2$ and $x = r\cos\theta$, so the boundary becomes $r^2 = 2r\cos\theta$, i.e. $r = 2\cos\theta$. (Dividing by $r$ loses only the origin, which is already on the curve.) As $\theta$ runs from $-\pi/2$ to $\pi/2$, $2\cos\theta \ge 0$ and the circle is traced once, so

$$D = \{(r, \theta) \mid -\pi/2 \le \theta \le \pi/2,\ 0 \le r \le 2\cos\theta\}$$

By Formula 3, with height $x^2 + y^2 = r^2$:

$$V = \iint_D (x^2 + y^2)\,dA = \int_{-\pi/2}^{\pi/2}\!\int_0^{2\cos\theta} r^2\cdot r\,dr\,d\theta = \int_{-\pi/2}^{\pi/2}\Big[\frac{r^4}{4}\Big]_0^{2\cos\theta} d\theta = 4\int_{-\pi/2}^{\pi/2}\cos^4\theta\,d\theta$$

The integrand is even, so double the integral over $[0, \pi/2]$, then apply the half-angle identity twice:

$$= 8\int_0^{\pi/2}\cos^4\theta\,d\theta = 8\int_0^{\pi/2}\Big(\frac{1 + \cos 2\theta}{2}\Big)^2 d\theta = 2\int_0^{\pi/2}\Big[1 + 2\cos 2\theta + \tfrac12(1 + \cos 4\theta)\Big]d\theta$$

$$= 2\Big[\tfrac32\theta + \sin 2\theta + \tfrac18\sin 4\theta\Big]_0^{\pi/2} = 2\Big(\frac32\Big)\Big(\frac{\pi}{2}\Big) = \frac{3\pi}{2}$$

The key lesson: a circle through the origin, like $x^2 + y^2 = 2x$ or $x^2 + y^2 = 2y$, has the very simple polar equation $r = 2\cos\theta$ (or $r = 2\sin\theta$). A disk that is *off-center* can still be great in polar coordinates, as long as the origin is on its boundary.

> **Figure 9 — The base disk D.** The disk bounded by $(x - 1)^2 + y^2 = 1$ (or $r = 2\cos\theta$), shaded; it touches the origin and reaches $x = 2$, with its center $(1, 0)$ marked on the $x$-axis.

```plot
{ "title": "Figure 9 — D: (x − 1)² + y² ≤ 1 (r ≤ 2 cos θ)", "width": 380, "height": 320, "xRange": [-0.5, 2.6], "yRange": [-1.3, 1.4], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "sqrt(1 - (x-1)*(x-1))", "fn2": "-sqrt(1 - (x-1)*(x-1))", "domain": [0, 2], "color": "#e8a24a", "opacity": 0.45}],
  "curves": [{"polar": "2*cos(t)", "t": [-1.5708, 1.5708], "color": "#c46a1a"}],
  "points": [{"x": 1, "y": 0, "label": "1"}],
  "annotations": [{"x": 1.0, "y": 0.5, "text": "D"}, {"x": 1.1, "y": 1.25, "text": "(x − 1)² + y² = 1 (or r = 2 cos θ)"}, {"x": 2.1, "y": -0.15, "text": "2"}] }
```

> **Figure 10 — The solid of Example 4.** The paraboloid $z = x^2 + y^2$ cut off by the vertical cylinder $(x - 1)^2 + y^2 = 1$. The solid is the part inside the cylinder and below the paraboloid; its top edge rises from height 0 at the origin to height 4 at $(2, 0)$.

```plot
{ "type": "3d", "title": "Figure 10 — Under z = x² + y², inside x² + y² = 2x", "width": 460, "height": 380,
  "box": {"x": [0, 2], "y": [-1, 1], "z": [0, 4]},
  "paramSurfaces": [{"x": "1 + u*cos(v)", "y": "u*sin(v)", "z": "(1 + u*cos(v))^2 + (u*sin(v))^2", "u": [0, 1], "v": [0, 6.2832], "grid": 24, "color": "#5b8fd1"},
                    {"x": "1 + cos(v)", "y": "sin(v)", "z": "u*(2 + 2*cos(v))", "u": [0, 1], "v": [0, 6.2832], "grid": 24, "color": "#e8a24a"}] }
```

---

## Summary

| Region in the $xy$-plane | Polar description |
|---|---|
| Disk $x^2 + y^2 \le a^2$ | $0 \le r \le a$, $0 \le \theta \le 2\pi$ |
| Ring $a^2 \le x^2 + y^2 \le b^2$ | $a \le r \le b$, $0 \le \theta \le 2\pi$ |
| Upper half-disk | $0 \le r \le a$, $0 \le \theta \le \pi$ |
| First-quadrant quarter-disk | $0 \le r \le a$, $0 \le \theta \le \pi/2$ |
| Disk $(x - a)^2 + y^2 \le a^2$ | $0 \le r \le 2a\cos\theta$, $-\pi/2 \le \theta \le \pi/2$ |
| Disk $x^2 + (y - a)^2 \le a^2$ | $0 \le r \le 2a\sin\theta$, $0 \le \theta \le \pi$ |

In every row, $a$ and $b$ are fixed positive radii, $r$ is distance from the origin and $\theta$ the polar angle. Then always: $x = r\cos\theta$, $y = r\sin\theta$, $x^2 + y^2 = r^2$, $dA = r\,dr\,d\theta$.

---

*End of Unit 1 of Section 15.4. Unit 2 contains the exercises, 1–37.*
