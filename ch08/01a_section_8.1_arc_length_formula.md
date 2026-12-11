# Section 8.1 — Arc Length: The Formula

*Covers pp. 524–528 of the book (PDF pp. 552–556): the Chapter 8 opener, the definition of arc length as a limit of inscribed polygons, the Arc Length Formula in both $dx$ and $dy$ form, and Examples 1–3.*

---

## Chapter 8 — Further Applications of Integration

Chapter 6 used the definite integral for areas, volumes, work and average values. Chapter 8 keeps the same machine running on new problems: the length of a curve (this section), the area of a surface of revolution (8.2), forces and centers of mass in physics and engineering (8.3), and applications in economics and biology (8.4) and probability (8.5). The recipe never changes, and you should start seeing it as one idea rather than a list of formulas:

1. chop the object into $n$ small pieces;
2. approximate each piece by something you can measure exactly (a rectangle, a disk, a line segment);
3. add the approximations;
4. let $n \to \infty$; the sum turns into a Riemann sum and the limit into an integral.

> **Figure (chapter opener) — The length of a curve is the limit of lengths of inscribed polygons.** One arc drawn several times, each time with an inscribed polygon having more sides (1, 2, 4, 8, 16 segments). The polygon hugs the arc more and more closely as the number of sides grows.

```plot
{ "title": "Chapter 8 opener — inscribed polygons on one arc", "width": 460, "height": 320, "xRange": [-0.1, 2.1], "yRange": [-0.1, 2.2],
  "curves": [
    {"fn": "2*sin(x)", "domain": [0, 1.9], "color": "#1f6fb2", "width": 2.5, "label": "the arc"},
    {"data": [[0,0],[1.9,1.8926]], "mode": "line", "color": "#d1335b", "label": "n = 1"},
    {"data": [[0,0],[0.95,1.6268],[1.9,1.8926]], "mode": "line", "color": "#e08a1e", "label": "n = 2"},
    {"data": [[0,0],[0.475,0.9147],[0.95,1.6268],[1.425,1.9788],[1.9,1.8926]], "mode": "line", "color": "#2f9e44", "label": "n = 4"},
    {"data": [[0,0],[0.2375,0.4705],[0.475,0.9147],[0.7125,1.3075],[0.95,1.6268],[1.1875,1.8549],[1.425,1.9788],[1.6625,1.9916],[1.9,1.8926]], "mode": "line", "color": "#7b3fb2", "label": "n = 8"}
  ] }
```

---

## What is the length of a curve?

You could lay a string along a curve and then straighten it against a ruler, but that is a physical procedure, not a definition you can compute with. As with area and volume, we need a precise definition.

> **Figure 1 — A curve whose length we want.** A smooth wavy curve (roughly one and a half oscillations of a sine wave), drawn without axes.

```plot
{ "title": "Figure 1 — a curve", "width": 420, "height": 200, "xRange": [0, 9.5], "yRange": [-1.4, 1.4],
  "curves": [{"fn": "sin(x)", "domain": [0, 9.4], "color": "#1f6fb2", "width": 2.5}] }
```

Polygons are easy: the length of a polygon is the sum of the lengths of its segments, and each segment's length comes from the distance formula. So the plan is to approximate a general curve by polygons and take a limit as the number of segments grows. You have done this before without the calculus: the circumference of a circle is the limit of the perimeters of inscribed regular polygons.

> **Figure 2 — Inscribed polygons in a circle.** Three copies of a circle, with an inscribed square, a regular octagon and a regular 16-gon. As the number of sides doubles, the polygon's perimeter approaches the circumference. (TEC Visual 8.1 animates this figure.)

```plot
{ "title": "Figure 2 — square, octagon and 16-gon inscribed in a circle", "width": 520, "height": 220, "xRange": [-1.3, 6.3], "yRange": [-1.3, 1.3],
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"param": {"x": "2.5 + cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"param": {"x": "5 + cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"data": [[0.7071,0.7071],[-0.7071,0.7071],[-0.7071,-0.7071],[0.7071,-0.7071],[0.7071,0.7071]], "mode": "line", "color": "#d1335b"},
    {"data": [[3.4239,0.3827],[2.8827,0.9239],[2.1173,0.9239],[1.5761,0.3827],[1.5761,-0.3827],[2.1173,-0.9239],[2.8827,-0.9239],[3.4239,-0.3827],[3.4239,0.3827]], "mode": "line", "color": "#d1335b"},
    {"data": [[6,0],[5.9239,0.3827],[5.7071,0.7071],[5.3827,0.9239],[5,1],[4.6173,0.9239],[4.2929,0.7071],[4.0761,0.3827],[4,0],[4.0761,-0.3827],[4.2929,-0.7071],[4.6173,-0.9239],[5,-1],[5.3827,-0.9239],[5.7071,-0.7071],[5.9239,-0.3827],[6,0]], "mode": "line", "color": "#d1335b"}
  ] }
```

### Inscribed polygons for $y = f(x)$

Let the curve $C$ be $y = f(x)$ with $f$ continuous on $a \le x \le b$. Split $[a, b]$ into $n$ subintervals with endpoints $x_0, x_1, \dots, x_n$ and common width $\Delta x$. Put $y_i = f(x_i)$; then $P_i(x_i, y_i)$ lies on $C$, and the polygon with vertices $P_0, P_1, \dots, P_n$ approximates $C$.

> **Figure 3 — A polygon inscribed in $y = f(x)$.** A wavy curve $y = f(x)$ over $[a, b]$; the points $P_0, P_1, \dots, P_n$ on it above $x_0 = a, x_1, \dots, x_n = b$ (dashed vertical lines), joined by straight segments. A typical segment $P_{i-1}P_i$ sits above $[x_{i-1}, x_i]$.

```plot
{ "title": "Figure 3 — inscribed polygon P₀P₁…Pₙ", "width": 500, "height": 320, "xRange": [0, 7.5], "yRange": [0, 5.4],
  "curves": [
    {"fn": "2 + 0.8*sin(1.2*x) + 0.3*x", "domain": [0.5, 7], "color": "#1f6fb2", "width": 2.5, "label": "y = f(x)"},
    {"data": [[0.5,2.6017],[1.3125,3.1937],[2.125,3.0836],[2.9375,2.582],[3.75,2.343],[4.5625,2.7903],[5.375,3.7453],[6.1875,4.5838],[7,4.7837]], "mode": "line", "color": "#d1335b"},
    {"data": [[0.5,0],[0.5,2.6017]], "mode": "line", "color": "#888"},
    {"data": [[1.3125,0],[1.3125,3.1937]], "mode": "line", "color": "#888"},
    {"data": [[2.125,0],[2.125,3.0836]], "mode": "line", "color": "#888"},
    {"data": [[4.5625,0],[4.5625,2.7903]], "mode": "line", "color": "#888"},
    {"data": [[5.375,0],[5.375,3.7453]], "mode": "line", "color": "#888"},
    {"data": [[7,0],[7,4.7837]], "mode": "line", "color": "#888"}
  ],
  "points": [
    {"x": 0.5, "y": 2.6017, "label": "P₀"}, {"x": 1.3125, "y": 3.1937, "label": "P₁"}, {"x": 2.125, "y": 3.0836, "label": "P₂"},
    {"x": 4.5625, "y": 2.7903, "label": "Pᵢ₋₁"}, {"x": 5.375, "y": 3.7453, "label": "Pᵢ"}, {"x": 7, "y": 4.7837, "label": "Pₙ"}
  ],
  "annotations": [
    {"x": 0.5, "y": 0.25, "text": "a"}, {"x": 1.3125, "y": 0.25, "text": "x₁"}, {"x": 2.125, "y": 0.25, "text": "x₂"},
    {"x": 4.4, "y": 0.25, "text": "xᵢ₋₁"}, {"x": 5.375, "y": 0.25, "text": "xᵢ"}, {"x": 7, "y": 0.25, "text": "b"}
  ] }
```

The polygon's length approximates the curve's length $L$, and the approximation improves as $n$ grows: zoom in on the piece of curve between $P_{i-1}$ and $P_i$ and you see the chords hugging the arc more tightly as $\Delta x$ shrinks.

> **Figure 4 — Magnifying one arc.** The arc from $P_{i-1}$ to $P_i$, drawn with its chord ($n = 1$), then with two and four chords. Each refinement lies closer to the arc.

```plot
{ "title": "Figure 4 — successively finer chords on the arc Pᵢ₋₁Pᵢ", "width": 440, "height": 300, "xRange": [0, 2.1], "yRange": [0.2, 1.55],
  "curves": [
    {"fn": "sqrt(x)", "domain": [0.1, 2], "color": "#1f6fb2", "width": 2.5, "label": "arc"},
    {"data": [[0.1,0.3162],[2,1.4142]], "mode": "line", "color": "#d1335b", "label": "1 chord"},
    {"data": [[0.1,0.3162],[1.05,1.0247],[2,1.4142]], "mode": "line", "color": "#e08a1e", "label": "2 chords"},
    {"data": [[0.1,0.3162],[0.575,0.7583],[1.05,1.0247],[1.525,1.2349],[2,1.4142]], "mode": "line", "color": "#2f9e44", "label": "4 chords"}
  ],
  "points": [{"x": 0.1, "y": 0.3162, "label": "Pᵢ₋₁"}, {"x": 2, "y": 1.4142, "label": "Pᵢ"}] }
```

> **Definition 1 — Length of a curve.** The **length** $L$ of the curve $C$ with equation $y = f(x)$, $a \le x \le b$, is the limit of the lengths of the inscribed polygons (if the limit exists):
> $$L = \lim_{n \to \infty} \sum_{i=1}^{n} |P_{i-1}P_i|$$
> Here $n$ is the number of subintervals, $P_i = (x_i, f(x_i))$ are the vertices on the curve, and $|P_{i-1}P_i|$ is the straight-line distance between consecutive vertices.

Same four-step pattern as area and volume: cut the curve into many small pieces, approximate each piece's length, add, and let $n \to \infty$.

### From the definition to an integral

Definition 1 is a fine definition but a bad computing tool. When $f$ has a **continuous derivative** (Stewart calls such an $f$ **smooth**: small changes in $x$ produce small changes in $f'(x)$, so the curve has no corners), we can turn it into an integral.

Write $\Delta y_i = y_i - y_{i-1}$. The distance formula gives
$$|P_{i-1}P_i| = \sqrt{(x_i - x_{i-1})^2 + (y_i - y_{i-1})^2} = \sqrt{(\Delta x)^2 + (\Delta y_i)^2}.$$

Now the key move. By the **Mean Value Theorem** on $[x_{i-1}, x_i]$ there is a number $x_i^*$ between $x_{i-1}$ and $x_i$ with
$$f(x_i) - f(x_{i-1}) = f'(x_i^*)(x_i - x_{i-1}), \qquad\text{that is,}\qquad \Delta y_i = f'(x_i^*)\,\Delta x.$$
In words: each chord's slope equals the curve's slope at some point inside its subinterval. Substituting,
$$|P_{i-1}P_i| = \sqrt{(\Delta x)^2 + [f'(x_i^*)\,\Delta x]^2} = \sqrt{1 + [f'(x_i^*)]^2}\,\sqrt{(\Delta x)^2} = \sqrt{1 + [f'(x_i^*)]^2}\,\Delta x$$
(using $\Delta x > 0$, so $\sqrt{(\Delta x)^2} = \Delta x$). Therefore, by Definition 1,
$$L = \lim_{n \to \infty} \sum_{i=1}^{n} |P_{i-1}P_i| = \lim_{n \to \infty} \sum_{i=1}^{n} \sqrt{1 + [f'(x_i^*)]^2}\,\Delta x .$$
That is exactly a Riemann sum for the function $g(x) = \sqrt{1 + [f'(x)]^2}$, which is continuous because $f'$ is. So the limit exists and equals $\int_a^b \sqrt{1 + [f'(x)]^2}\,dx$.

Why the MVT and not just "$\Delta y \approx f'(x)\Delta x$"? Because the MVT gives an *exact* equality at a sample point $x_i^*$, so the polygon length is *exactly* a Riemann sum, and the limit is an integral with no error analysis needed.

> **Theorem 2 — The Arc Length Formula.** If $f'$ is continuous on $[a, b]$, then the length of the curve $y = f(x)$, $a \le x \le b$, is
> $$L = \int_a^b \sqrt{1 + [f'(x)]^2}\,dx$$
> Here $f'(x)$ is the slope of the curve at $x$, $a$ and $b$ are the $x$-coordinates of the endpoints, and the integrand $\sqrt{1 + [f'(x)]^2}$ is the length of curve per unit of horizontal distance.

> **Equation 3 — Leibniz form.**
> $$L = \int_a^b \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx$$
> where $dy/dx$ is the derivative of $y$ with respect to $x$ along the curve.

Sanity check: for a horizontal line, $dy/dx = 0$ and $L = b - a$. Any slope makes the integrand bigger than 1, so a curve is always at least as long as its horizontal extent, as it should be.

### Example 1 — The semicubical parabola

Find the length of the arc of the semicubical parabola $y^2 = x^3$ between the points $(1, 1)$ and $(4, 8)$. (See Figure 5.)

*Solution.* Both points have $y > 0$, so we work with the top half of the curve,
$$y = x^{3/2}, \qquad \frac{dy}{dx} = \tfrac{3}{2}x^{1/2}.$$
Then $\left(\dfrac{dy}{dx}\right)^2 = \tfrac{9}{4}x$, and the arc length formula gives
$$L = \int_1^4 \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx = \int_1^4 \sqrt{1 + \tfrac{9}{4}x}\,dx.$$
Substitute $u = 1 + \tfrac94 x$, so $du = \tfrac94\,dx$, i.e. $dx = \tfrac49\,du$. When $x = 1$, $u = \tfrac{13}{4}$; when $x = 4$, $u = 10$. Therefore
$$L = \frac49 \int_{13/4}^{10} \sqrt{u}\,du = \frac49 \cdot \frac23 u^{3/2}\Big]_{13/4}^{10} = \frac{8}{27}\left[10^{3/2} - \left(\tfrac{13}{4}\right)^{3/2}\right] = \frac{1}{27}\left(80\sqrt{10} - 13\sqrt{13}\right).$$
(For the last step: $\left(\tfrac{13}{4}\right)^{3/2} = \tfrac{13\sqrt{13}}{8}$ and $10^{3/2} = 10\sqrt{10}$, so $\tfrac{8}{27}\cdot 10\sqrt{10} = \tfrac{80\sqrt{10}}{27}$ and $\tfrac{8}{27}\cdot\tfrac{13\sqrt{13}}{8} = \tfrac{13\sqrt{13}}{27}$.)

> **Note — Checking Example 1.** The arc should be slightly longer than the straight segment from $(1, 1)$ to $(4, 8)$, whose length is $\sqrt{3^2 + 7^2} = \sqrt{58} \approx 7.615773$. Our answer is $L = \tfrac{1}{27}(80\sqrt{10} - 13\sqrt{13}) \approx 7.633705$: a bit greater, as expected. Make this kind of check a habit: arc length is always $\ge$ the chord.

> **Figure 5 — The semicubical parabola $y^2 = x^3$.** Both branches $y = \pm x^{3/2}$, $x \ge 0$, meeting in a cusp at the origin; the arc from $(1, 1)$ to $(4, 8)$ on the upper branch is the one measured.

```plot
{ "title": "Figure 5 — y² = x³", "width": 360, "height": 380, "xRange": [-0.5, 5], "yRange": [-4, 9.5], "xStep": 1, "yStep": 2,
  "curves": [
    {"fn": "x^1.5", "domain": [0, 4.4], "color": "#1f6fb2", "width": 2, "label": "y² = x³"},
    {"fn": "-(x^1.5)", "domain": [0, 2.5], "color": "#1f6fb2", "width": 2},
    {"fn": "x^1.5", "domain": [1, 4], "color": "#d1335b", "width": 4}
  ],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}, {"x": 4, "y": 8, "label": "(4, 8)"}] }
```

### Curves given as $x = g(y)$

If the curve is $x = g(y)$, $c \le y \le d$, with $g'$ continuous, just swap the roles of $x$ and $y$ in Formula 2 or Equation 3:

> **Formula 4 — Arc length in terms of $y$.**
> $$L = \int_c^d \sqrt{1 + [g'(y)]^2}\,dy = \int_c^d \sqrt{1 + \left(\frac{dx}{dy}\right)^2}\,dy$$
> where $g'(y) = dx/dy$ is the derivative of $x$ with respect to $y$ and $c, d$ are the $y$-coordinates of the endpoints.

Use this when $x$ is the natural function of $y$ (as in Example 2), or when $dy/dx$ blows up somewhere on the arc (a vertical tangent) but $dx/dy$ does not; Exercise 32 shows this.

### Example 2 — An arc of the parabola $y^2 = x$

Find the length of the arc of the parabola $y^2 = x$ from $(0, 0)$ to $(1, 1)$.

*Solution.* Here $x = y^2$, so $dx/dy = 2y$, and Formula 4 gives
$$L = \int_0^1 \sqrt{1 + \left(\frac{dx}{dy}\right)^2}\,dy = \int_0^1 \sqrt{1 + 4y^2}\,dy.$$
(Using $y = \sqrt{x}$ instead would give $dy/dx = 1/(2\sqrt x)$, which is unbounded at $x = 0$: an improper integral. The $dy$ form avoids that.)

The pattern $\sqrt{1 + (2y)^2}$ calls for the trigonometric substitution $y = \tfrac12\tan\theta$ (Section 7.3). Then $dy = \tfrac12\sec^2\theta\,d\theta$ and $\sqrt{1 + 4y^2} = \sqrt{1 + \tan^2\theta} = \sec\theta$. When $y = 0$, $\tan\theta = 0$, so $\theta = 0$; when $y = 1$, $\tan\theta = 2$, so $\theta = \tan^{-1}2 = \alpha$, say. Thus
$$L = \int_0^{\alpha} \sec\theta \cdot \tfrac12\sec^2\theta\,d\theta = \tfrac12 \int_0^{\alpha} \sec^3\theta\,d\theta.$$
Using the integral of $\sec^3\theta$ found by parts in Example 8 of Section 7.2 (or Formula 21 in the Table of Integrals),
$$L = \tfrac12 \cdot \tfrac12\Big[\sec\theta\tan\theta + \ln|\sec\theta + \tan\theta|\Big]_0^{\alpha} = \tfrac14\left(\sec\alpha\tan\alpha + \ln|\sec\alpha + \tan\alpha|\right)$$
(the lower limit contributes $\sec 0\tan 0 + \ln|1 + 0| = 0$). Since $\tan\alpha = 2$, we have $\sec^2\alpha = 1 + \tan^2\alpha = 5$, so $\sec\alpha = \sqrt5$ (positive, since $0 < \alpha < \pi/2$), and
$$L = \frac{\sqrt5}{2} + \frac{\ln\left(\sqrt5 + 2\right)}{4}.$$

Notice how quickly arc length pushes you into Chapter 7 techniques: the square root in the integrand is the reason.

> **Note — Polygons converging to Example 2's answer.** Figure 6 shows the arc together with inscribed polygons having $n = 1$ and $n = 2$ segments. With $n = 1$ the length is $L_1 = \sqrt2$, the diagonal of the unit square. Dividing $[0, 1]$ (on the $x$-axis) into $n$ equal parts gives the table: each doubling of $n$ brings $L_n$ closer to the exact length
> $$L = \frac{\sqrt5}{2} + \frac{\ln(\sqrt5 + 2)}{4} \approx 1.478943.$$
> The approximations always fall *below* $L$: a chord is the shortest path between its endpoints, so inscribed polygons undershoot.

**Table — Polygonal approximations $L_n$ to the arc of $x = y^2$ from $(0,0)$ to $(1,1)$**

| $n$ | $L_n$ |
|---:|---:|
| 1 | 1.414 |
| 2 | 1.445 |
| 4 | 1.464 |
| 8 | 1.472 |
| 16 | 1.476 |
| 32 | 1.478 |
| 64 | 1.479 |

> **Figure 6 — The arc $x = y^2$, $0 \le y \le 1$, with polygons for $n = 1$ and $n = 2$.** The parabola from $(0,0)$ to $(1,1)$; the single chord from $(0,0)$ to $(1,1)$; and the two-segment polygon through $(\tfrac12, \tfrac{1}{\sqrt2})$.

```plot
{ "title": "Figure 6 — x = y² with inscribed polygons (n = 1, 2)", "width": 380, "height": 340, "xRange": [-0.05, 1.15], "yRange": [-0.05, 1.15], "xStep": 0.5, "yStep": 0.5,
  "curves": [
    {"fn": "sqrt(x)", "domain": [0, 1], "color": "#1f6fb2", "width": 2.5, "label": "x = y²"},
    {"data": [[0,0],[1,1]], "mode": "line", "color": "#d1335b", "label": "n = 1"},
    {"data": [[0,0],[0.5,0.7071],[1,1]], "mode": "line", "color": "#2f9e44", "label": "n = 2"}
  ],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}] }
```

### Example 3 — When the integral cannot be done: Simpson's Rule

The square root usually makes arc-length integrals hard or impossible to evaluate in elementary terms, so approximation is often the honest answer.

(a) Set up an integral for the length of the arc of the hyperbola $xy = 1$ from the point $(1, 1)$ to the point $(2, \tfrac12)$.
(b) Use Simpson's Rule with $n = 10$ to estimate the arc length.

*Solution.* (a) We have
$$y = \frac1x, \qquad \frac{dy}{dx} = -\frac{1}{x^2},$$
so the arc length is
$$L = \int_1^2 \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx = \int_1^2 \sqrt{1 + \frac{1}{x^4}}\,dx = \int_1^2 \frac{\sqrt{x^4 + 1}}{x^2}\,dx.$$
(The last form: $\sqrt{1 + 1/x^4} = \sqrt{(x^4 + 1)/x^4} = \sqrt{x^4 + 1}/x^2$ since $x > 0$.) This has no elementary antiderivative.

(b) Simpson's Rule (Section 7.7) with $a = 1$, $b = 2$, $n = 10$, $\Delta x = 0.1$ and $f(x) = \sqrt{1 + 1/x^4}$:
$$L = \int_1^2 \sqrt{1 + \frac{1}{x^4}}\,dx \approx \frac{\Delta x}{3}\Big[f(1) + 4f(1.1) + 2f(1.2) + 4f(1.3) + \cdots + 2f(1.8) + 4f(1.9) + f(2)\Big] \approx 1.1321.$$
Here $\Delta x$ is the subinterval width, and the coefficients follow Simpson's pattern $1, 4, 2, 4, \dots, 2, 4, 1$.

> **Note — How good is the estimate?** A more accurate value from a computer algebra system shows that Simpson's Rule with $n = 10$ is already accurate to four decimal places here. Sanity check against geometry: the chord from $(1,1)$ to $(2,\tfrac12)$ has length $\sqrt{1 + \tfrac14} \approx 1.1180$, a little less than $1.1321$, as it must be.

---

*End of Unit 1 of Section 8.1. Unit 2 covers the arc length function $s(x)$, the differential $ds$, and Example 4.*
