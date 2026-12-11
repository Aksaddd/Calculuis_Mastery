# Section 15.3 — Double Integrals over General Regions

*Covers pp. 965–972 of the book (PDF pp. 993–1000). This unit extends the double integral from rectangles to bounded regions of any reasonable shape, sorts those regions into type I and type II so that each double integral becomes an iterated integral, and collects the algebraic and comparison properties of double integrals. Examples 1–6.*

---

## Integrating over a region that is not a rectangle

In one variable the domain of integration is always an interval, so there is never a question of "shape". In two variables there is: the region you care about may be a disk, a triangle, the sliver between two parabolas, a quarter-circle of probability mass. Sections 15.1–15.2 handled only rectangles $R = [a,b]\times[c,d]$. The trick for everything else is to reduce it to the rectangle case.

Suppose $D$ is a **bounded** region, meaning that some rectangle $R$ contains it (Figures 1 and 2). Define a new function $F$ on all of $R$ that copies $f$ on $D$ and is zero elsewhere:

> **Equation 1 — the extension by zero.**
> $$F(x,y) = \begin{cases} f(x,y) & \text{if } (x,y) \text{ is in } D \\ 0 & \text{if } (x,y) \text{ is in } R \text{ but not in } D \end{cases}$$

Here $f$ is the function you actually want to integrate, $D$ is its region of integration, $R$ is any rectangle enclosing $D$, and $F$ is the padded version of $f$ that lives on the whole rectangle.

> **Figure 1 — A general region.** A bounded, blob-shaped region $D$ in the first quadrant of the $xy$-plane, with no straight sides; nothing about it is rectangular.

```plot
{ "title": "Figure 1 — a general region D", "width": 420, "height": 280, "xRange": [0, 6], "yRange": [0, 4],
  "fills": [{"polygon": [[5.01,2.2],[5.06,2.38],[5.04,2.55],[4.94,2.72],[4.78,2.87],[4.56,2.98],[4.3,3.04],[4.03,3.07],[3.77,3.07],[3.54,3.04],[3.33,3.01],[3.16,2.98],[3,2.97],[2.84,2.98],[2.67,3.01],[2.46,3.04],[2.23,3.07],[1.97,3.07],[1.7,3.04],[1.44,2.98],[1.22,2.87],[1.06,2.72],[0.96,2.55],[0.94,2.38],[0.99,2.2],[1.1,2.04],[1.24,1.9],[1.4,1.77],[1.57,1.67],[1.74,1.57],[1.9,1.49],[2.06,1.41],[2.23,1.33],[2.4,1.27],[2.59,1.21],[2.79,1.18],[3,1.17],[3.21,1.18],[3.41,1.21],[3.6,1.27],[3.77,1.33],[3.94,1.41],[4.1,1.49],[4.26,1.57],[4.43,1.67],[4.6,1.77],[4.76,1.9],[4.9,2.04]], "color": "#e8a33d", "opacity": 0.45}],
  "annotations": [{"x": 3, "y": 2.2, "text": "D"}] }
```

> **Figure 2 — Enclosing D in a rectangle.** The same region $D$ drawn inside a rectangle $R$ whose sides are parallel to the axes and which touches or surrounds $D$ on every side.

```plot
{ "title": "Figure 2 — D inside a rectangle R", "width": 420, "height": 280, "xRange": [0, 6], "yRange": [0, 4],
  "fills": [{"polygon": [[0.6,0.8],[5.4,0.8],[5.4,3.5],[0.6,3.5]], "color": "#9fb6d6", "opacity": 0.25},
            {"polygon": [[5.01,2.2],[5.06,2.38],[5.04,2.55],[4.94,2.72],[4.78,2.87],[4.56,2.98],[4.3,3.04],[4.03,3.07],[3.77,3.07],[3.54,3.04],[3.33,3.01],[3.16,2.98],[3,2.97],[2.84,2.98],[2.67,3.01],[2.46,3.04],[2.23,3.07],[1.97,3.07],[1.7,3.04],[1.44,2.98],[1.22,2.87],[1.06,2.72],[0.96,2.55],[0.94,2.38],[0.99,2.2],[1.1,2.04],[1.24,1.9],[1.4,1.77],[1.57,1.67],[1.74,1.57],[1.9,1.49],[2.06,1.41],[2.23,1.33],[2.4,1.27],[2.59,1.21],[2.79,1.18],[3,1.17],[3.21,1.18],[3.41,1.21],[3.6,1.27],[3.77,1.33],[3.94,1.41],[4.1,1.49],[4.26,1.57],[4.43,1.67],[4.6,1.77],[4.76,1.9],[4.9,2.04]], "color": "#e8a33d", "opacity": 0.5}],
  "annotations": [{"x": 3, "y": 2.2, "text": "D"}, {"x": 5.1, "y": 3.3, "text": "R"}] }
```

> **Definition 2 — Double integral over a general region.** If $F$ (Equation 1) is integrable over $R$, then
> $$\iint_D f(x,y)\,dA = \iint_R F(x,y)\,dA$$

The right-hand side already means something, because $R$ is a rectangle and Section 15.1 defined integrals over rectangles. The definition is also independent of which rectangle you pick: outside $D$ the function $F$ is zero, so the extra area contributes nothing to any Riemann sum. Think of it as the two-variable version of "integrate a function times an indicator", which is exactly how probabilists write $P\big((X,Y)\in D\big) = \iint_{\mathbb R^2} f_{X,Y}(x,y)\,\mathbf 1_D(x,y)\,dA$.

**Volume interpretation.** When $f(x,y) \ge 0$, $\iint_D f\,dA$ is still the volume of the solid sitting above $D$ and under the surface $z = f(x,y)$. Compare the graph of $f$ over $D$ (Figure 3) with the graph of $F$ over $R$ (Figure 4): $F$ is the same surface over $D$ and flat at height $0$ everywhere else, so the volume under $F$ is the volume under $f$ above $D$.

> **Figure 3 — Graph of f over D.** A surface $z = f(x,y)$ drawn only above a region $D$ of the $xy$-plane; the solid under it, above $D$, is what $\iint_D f\,dA$ measures. Here $D$ is the unit disk and $f(x,y) = 2 + 0.6x - 0.4y^2$ is used as a stand-in.

```plot
{ "type": "3d", "title": "Figure 3 — graph of f over D", "width": 460, "height": 360,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 3]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "2 + 0.6*u*cos(v) - 0.4*(u*sin(v))^2", "u": [0, 1], "v": [0, 6.2832], "grid": 24, "color": "#5b8fd1"},
    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "0", "u": [0, 1], "v": [0, 6.2832], "grid": 12, "color": "#e8a33d"}] }
```

> **Figure 4 — Graph of F over R.** The extended function: the same surface above $D$, and the flat floor $z = 0$ over the rest of the rectangle $R = [-1.5, 1.5]\times[-1.5,1.5]$. The surface drops abruptly to $0$ along the boundary of $D$.

```plot
{ "type": "3d", "title": "Figure 4 — graph of F over R", "width": 460, "height": 360,
  "box": {"x": [-1.5, 1.5], "y": [-1.5, 1.5], "z": [0, 3]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "(x*x + y*y <= 1) ? (2 + 0.6*x - 0.4*y*y) : 0", "x": [-1.5, 1.5], "y": [-1.5, 1.5], "grid": 36, "color": "#5b8fd1"}] }
```

Figure 4 also exposes the price of the trick: $F$ usually **jumps** along the boundary of $D$, so it is not continuous on $R$. That is fine. As long as $f$ is continuous on $D$ and the boundary curve of $D$ is "well behaved" (a technical condition beyond this book; any boundary made of finitely many smooth arcs qualifies), $\iint_R F\,dA$ exists, and hence so does $\iint_D f\,dA$. The two families of regions below always qualify.

## Type I regions

> **Definition — Type I region.** A plane region $D$ is of **type I** if it lies between the graphs of two continuous functions of $x$:
> $$D = \{(x,y) \mid a \le x \le b,\ g_1(x) \le y \le g_2(x)\}$$
> where $g_1$ (the bottom boundary) and $g_2$ (the top boundary) are continuous on $[a,b]$.

The test is visual: every vertical line $x = $ constant between $a$ and $b$ meets $D$ in a single segment, entering through the bottom curve and leaving through the top curve.

> **Figure 5 — Some type I regions.** Three regions, each between $x = a$ and $x = b$, each with a bottom curve $y = g_1(x)$ and a top curve $y = g_2(x)$. In the first the two curves are separated by a wide gap, in the second they are wavier, and in the third the two curves meet at the ends so the region pinches to points at $x = a$ and $x = b$.

```plot
{ "title": "Figure 5 (left) — type I", "width": 300, "height": 240, "xRange": [0, 5], "yRange": [0, 4],
  "fills": [{"fn": "3 + 0.4*sin(1.5*x)", "fn2": "0.8 + 0.3*cos(x)", "domain": [1, 4]}],
  "curves": [{"fn": "3 + 0.4*sin(1.5*x)", "domain": [1, 4], "label": "y = g₂(x)"}, {"fn": "0.8 + 0.3*cos(x)", "domain": [1, 4], "label": "y = g₁(x)"}],
  "lines": [{"type": "vertical", "x": 1, "dash": "4 4", "color": "#888"}, {"type": "vertical", "x": 4, "dash": "4 4", "color": "#888"}],
  "annotations": [{"x": 2.5, "y": 2, "text": "D"}, {"x": 1, "y": 0.2, "text": "a"}, {"x": 4, "y": 0.2, "text": "b"}] }
```

```plot
{ "title": "Figure 5 (middle) — type I", "width": 300, "height": 240, "xRange": [0, 5], "yRange": [0, 4],
  "fills": [{"fn": "2.6 + 0.6*sin(2.2*x)", "fn2": "1.3 - 0.5*sin(1.8*x)", "domain": [1, 4]}],
  "curves": [{"fn": "2.6 + 0.6*sin(2.2*x)", "domain": [1, 4], "label": "y = g₂(x)"}, {"fn": "1.3 - 0.5*sin(1.8*x)", "domain": [1, 4], "label": "y = g₁(x)"}],
  "lines": [{"type": "vertical", "x": 1, "dash": "4 4", "color": "#888"}, {"type": "vertical", "x": 4, "dash": "4 4", "color": "#888"}],
  "annotations": [{"x": 2.5, "y": 2, "text": "D"}, {"x": 1, "y": 0.2, "text": "a"}, {"x": 4, "y": 0.2, "text": "b"}] }
```

```plot
{ "title": "Figure 5 (right) — type I", "width": 300, "height": 240, "xRange": [0, 5], "yRange": [0, 4],
  "fills": [{"fn": "2 + 1.4*sin(PI*(x-1)/3)", "fn2": "2 - 0.8*sin(PI*(x-1)/3)", "domain": [1, 4]}],
  "curves": [{"fn": "2 + 1.4*sin(PI*(x-1)/3)", "domain": [1, 4], "label": "y = g₂(x)"}, {"fn": "2 - 0.8*sin(PI*(x-1)/3)", "domain": [1, 4], "label": "y = g₁(x)"}],
  "annotations": [{"x": 2.5, "y": 2.2, "text": "D"}, {"x": 1, "y": 0.2, "text": "a"}, {"x": 4, "y": 0.2, "text": "b"}] }
```

**From type I to an iterated integral.** Choose a rectangle $R = [a,b]\times[c,d]$ containing $D$ (Figure 6) and let $F$ be the extension by zero. Fubini's Theorem on the rectangle gives
$$\iint_D f(x,y)\,dA = \iint_R F(x,y)\,dA = \int_a^b\!\int_c^d F(x,y)\,dy\,dx$$
Now freeze $x$ and look at the inner integral. Below the curve ($y < g_1(x)$) and above it ($y > g_2(x)$) the point is outside $D$, so $F = 0$ there; between them $F = f$. So the inner integral collapses to
$$\int_c^d F(x,y)\,dy = \int_{g_1(x)}^{g_2(x)} F(x,y)\,dy = \int_{g_1(x)}^{g_2(x)} f(x,y)\,dy$$

> **Figure 6 — A type I region inside a rectangle.** The type I region $D$ between $y = g_1(x)$ and $y = g_2(x)$ for $a \le x \le b$, enclosed in the rectangle $[a,b]\times[c,d]$. A vertical segment at a typical $x$ shows where the inner integral runs: from the bottom curve to the top curve. Below $g_1$ and above $g_2$ the extended function $F$ is zero.

```plot
{ "title": "Figure 6 — type I region in [a, b] × [c, d]", "width": 440, "height": 300, "xRange": [0, 5], "yRange": [0, 4],
  "fills": [{"polygon": [[1,0.5],[4,0.5],[4,3.6],[1,3.6]], "color": "#9fb6d6", "opacity": 0.18},
            {"fn": "3 + 0.4*sin(1.5*x)", "fn2": "0.9 + 0.3*cos(x)", "domain": [1, 4]}],
  "curves": [{"fn": "3 + 0.4*sin(1.5*x)", "domain": [1, 4], "label": "y = g₂(x)"}, {"fn": "0.9 + 0.3*cos(x)", "domain": [1, 4], "label": "y = g₁(x)"}],
  "arrows": [{"from": [2.6, 0.64], "to": [2.6, 2.7], "color": "#b04a2f"}],
  "annotations": [{"x": 1.8, "y": 2, "text": "D"}, {"x": 1, "y": 0.2, "text": "a"}, {"x": 4, "y": 0.2, "text": "b"}, {"x": 2.6, "y": 0.2, "text": "x"}, {"x": 0.7, "y": 0.5, "text": "c"}, {"x": 0.7, "y": 3.6, "text": "d"}] }
```

That proves the working formula for type I regions:

> **Formula 3 — Type I regions.** If $f$ is continuous on a type I region $D = \{(x,y) \mid a \le x \le b,\ g_1(x) \le y \le g_2(x)\}$, then
> $$\iint_D f(x,y)\,dA = \int_a^b\!\int_{g_1(x)}^{g_2(x)} f(x,y)\,dy\,dx$$
> Here $a, b$ are the extreme $x$-values of $D$, $g_1(x)$ and $g_2(x)$ are the $y$-values where a vertical line at $x$ enters and leaves $D$, and $dy$ is innermost because $y$ is integrated first.

This looks just like the iterated integrals of Section 15.2 with one new feature: when you do the inner integral, $x$ is held constant **in the limits as well as in the integrand**. That is why the outer limits must be numbers and the inner limits may be functions of the outer variable, never the other way round. A final answer that still contains $x$ or $y$ is a sure sign the limits were nested the wrong way.

## Type II regions

> **Definition — Type II region (Equation 4).** A plane region is of **type II** if it can be written
> $$D = \{(x,y) \mid c \le y \le d,\ h_1(y) \le x \le h_2(y)\}$$
> with $h_1$ (left boundary) and $h_2$ (right boundary) continuous on $[c,d]$.

Now it is horizontal lines that must cut $D$ in a single segment, entering through $x = h_1(y)$ and leaving through $x = h_2(y)$.

> **Figure 7 — Some type II regions.** Two regions lying between $y = c$ and $y = d$. Each has a left boundary $x = h_1(y)$ and a right boundary $x = h_2(y)$; every horizontal line between $c$ and $d$ crosses each region in one segment.

```plot
{ "title": "Figure 7 (top) — type II", "width": 360, "height": 260, "xRange": [0, 6], "yRange": [0, 5],
  "fills": [{"polygon": [[1.4,1],[1.39,1.13],[1.36,1.25],[1.32,1.38],[1.27,1.5],[1.21,1.63],[1.13,1.75],[1.06,1.88],[0.98,2],[0.9,2.13],[0.82,2.25],[0.76,2.38],[0.7,2.5],[0.65,2.63],[0.62,2.75],[0.6,2.88],[0.6,3],[0.62,3.13],[0.65,3.25],[0.69,3.38],[0.75,3.5],[0.81,3.63],[0.89,3.75],[0.97,3.88],[1.05,4],[4.16,4],[4.08,3.88],[4,3.75],[3.93,3.63],[3.87,3.5],[3.81,3.38],[3.76,3.25],[3.73,3.13],[3.71,3],[3.7,2.88],[3.7,2.75],[3.72,2.63],[3.75,2.5],[3.79,2.38],[3.85,2.25],[3.91,2.13],[3.98,2],[4.05,1.88],[4.13,1.75],[4.21,1.63],[4.3,1.5],[4.37,1.38],[4.45,1.25],[4.51,1.13],[4.57,1]], "color": "#e8a33d", "opacity": 0.45}],
  "lines": [{"type": "horizontal", "y": 1, "dash": "4 4", "color": "#888"}, {"type": "horizontal", "y": 4, "dash": "4 4", "color": "#888"}],
  "annotations": [{"x": 2.8, "y": 2.5, "text": "D"}, {"x": 0.3, "y": 1.15, "text": "c"}, {"x": 0.3, "y": 4.15, "text": "d"}, {"x": 0.9, "y": 4.5, "text": "x = h₁(y)"}, {"x": 4.9, "y": 4.5, "text": "x = h₂(y)"}] }
```

```plot
{ "title": "Figure 7 (bottom) — type II", "width": 360, "height": 260, "xRange": [0, 6], "yRange": [0, 5],
  "fills": [{"polygon": [[1.25,1],[1.26,1.13],[1.29,1.25],[1.34,1.38],[1.41,1.5],[1.49,1.63],[1.58,1.75],[1.66,1.88],[1.75,2],[1.82,2.13],[1.88,2.25],[1.92,2.38],[1.95,2.5],[1.95,2.63],[1.93,2.75],[1.89,2.88],[1.83,3],[1.76,3.13],[1.67,3.25],[1.59,3.38],[1.5,3.5],[1.42,3.63],[1.35,3.75],[1.3,3.88],[1.26,4],[3.37,4],[3.48,3.88],[3.59,3.75],[3.7,3.63],[3.81,3.5],[3.9,3.38],[3.99,3.25],[4.08,3.13],[4.15,3],[4.21,2.88],[4.25,2.75],[4.28,2.63],[4.3,2.5],[4.3,2.38],[4.28,2.25],[4.26,2.13],[4.21,2],[4.16,1.88],[4.09,1.75],[4.01,1.63],[3.92,1.5],[3.82,1.38],[3.72,1.25],[3.61,1.13],[3.5,1]], "color": "#e8a33d", "opacity": 0.45}],
  "lines": [{"type": "horizontal", "y": 1, "dash": "4 4", "color": "#888"}, {"type": "horizontal", "y": 4, "dash": "4 4", "color": "#888"}],
  "annotations": [{"x": 2.7, "y": 2.5, "text": "D"}, {"x": 0.3, "y": 1.15, "text": "c"}, {"x": 0.3, "y": 4.15, "text": "d"}, {"x": 0.9, "y": 4.5, "text": "x = h₁(y)"}, {"x": 4.9, "y": 4.5, "text": "x = h₂(y)"}] }
```

Repeating the type I argument with the roles of $x$ and $y$ swapped gives:

> **Formula 5 — Type II regions.** If $f$ is continuous on a type II region $D$ described by Equation 4, then
> $$\iint_D f(x,y)\,dA = \int_c^d\!\int_{h_1(y)}^{h_2(y)} f(x,y)\,dx\,dy$$
> where $c, d$ are the extreme $y$-values of $D$ and $h_1(y), h_2(y)$ are the $x$-values where a horizontal line at height $y$ enters and leaves $D$.

Many regions (triangles, the region between two curves that cross twice) are both type I and type II. Then you have a genuine choice, and as Examples 2, 3 and 5 show, the choice can be the difference between a two-line computation, a messy one, and an impossible one.

### Example 1 — The region between two parabolas

Evaluate $\iint_D (x + 2y)\,dA$, where $D$ is bounded by the parabolas $y = 2x^2$ and $y = 1 + x^2$.

*Solution.* First find where the boundaries meet: $2x^2 = 1 + x^2$ gives $x^2 = 1$, so $x = \pm 1$ (the points $(\pm1, 2)$). Sketch the region (Figure 8). Between $x = -1$ and $x = 1$ the parabola $y = 1 + x^2$ is on top (at $x = 0$ it is $1$ versus $0$), so $D$ is type I:
$$D = \{(x,y) \mid -1 \le x \le 1,\ 2x^2 \le y \le 1 + x^2\}$$
It is *not* type II: a horizontal line with $1 < y < 2$ cuts $D$ in two separate pieces. Formula 3 gives
$$\iint_D (x + 2y)\,dA = \int_{-1}^{1}\!\int_{2x^2}^{1+x^2} (x + 2y)\,dy\,dx = \int_{-1}^{1} \Big[\,xy + y^2\,\Big]_{y=2x^2}^{y=1+x^2} dx$$
Substituting the two limits (with $x$ treated as a constant):
$$= \int_{-1}^{1} \Big[x(1+x^2) + (1+x^2)^2 - x(2x^2) - (2x^2)^2\Big]\,dx$$
Expand: $x + x^3 + 1 + 2x^2 + x^4 - 2x^3 - 4x^4$, so
$$= \int_{-1}^{1} \big(-3x^4 - x^3 + 2x^2 + x + 1\big)\,dx = \Big[-3\frac{x^5}{5} - \frac{x^4}{4} + 2\frac{x^3}{3} + \frac{x^2}{2} + x\Big]_{-1}^{1} = \frac{32}{15}$$
A shortcut for the last step: on the symmetric interval $[-1,1]$ the odd terms $-x^3$ and $x$ integrate to $0$, leaving $2\int_0^1(-3x^4 + 2x^2 + 1)\,dx = 2\big(-\tfrac35 + \tfrac23 + 1\big) = 2\cdot\tfrac{16}{15} = \tfrac{32}{15}$.

> **Figure 8 — The region of Example 1.** The parabola $y = 1 + x^2$ (top) and $y = 2x^2$ (bottom) for $-1 \le x \le 1$, meeting at $(-1, 2)$ and $(1, 2)$; the region $D$ between them is shaded. A vertical arrow at a typical $x$ runs from the lower parabola up to the upper one, which is how you read off the inner limits.

```plot
{ "title": "Figure 8 — D between y = 2x² and y = 1 + x²", "width": 440, "height": 320, "xRange": [-1.6, 1.6], "yRange": [-0.3, 2.8],
  "fills": [{"fn": "1 + x*x", "fn2": "2*x*x", "domain": [-1, 1]}],
  "curves": [{"fn": "1 + x*x", "domain": [-1.4, 1.4], "label": "y = 1 + x²"}, {"fn": "2*x*x", "domain": [-1.15, 1.15], "label": "y = 2x²", "color": "#b04a2f"}],
  "arrows": [{"from": [0.4, 0.32], "to": [0.4, 1.16], "color": "#1f6fb2"}],
  "points": [{"x": -1, "y": 2, "label": "(−1, 2)"}, {"x": 1, "y": 2, "label": "(1, 2)"}],
  "annotations": [{"x": -0.3, "y": 0.75, "text": "D"}] }
```

> **Note — Draw the picture, then the arrow.** Setting up a double integral starts with a sketch of $D$, every time. For a type I description draw a **vertical** arrow through the region: where it enters is the lower limit $y = g_1(x)$ of the inner integral, where it exits is the upper limit $y = g_2(x)$, and sliding the arrow from the leftmost to the rightmost position gives the outer limits $a$ and $b$. For a type II description draw the arrow **horizontally**, from the left boundary $x = h_1(y)$ to the right boundary $x = h_2(y)$.

The arrow habit catches the most common setup error: a boundary that changes partway across. If the arrow's entry point jumps from one curve to another as you slide it, the region must be split, or described the other way (Example 3).

### Example 2 — Volume under a paraboloid, computed both ways

Find the volume of the solid below the paraboloid $z = x^2 + y^2$ and above the region $D$ of the $xy$-plane bounded by the line $y = 2x$ and the parabola $y = x^2$.

*Solution 1 (type I).* The curves meet where $x^2 = 2x$, i.e. at $x = 0$ and $x = 2$, the points $(0,0)$ and $(2,4)$. Between them the line is above the parabola (at $x = 1$: $2 > 1$), so from Figure 9
$$D = \{(x,y) \mid 0 \le x \le 2,\ x^2 \le y \le 2x\}$$
and
$$V = \iint_D (x^2 + y^2)\,dA = \int_0^2\!\int_{x^2}^{2x} (x^2 + y^2)\,dy\,dx = \int_0^2 \Big[x^2y + \frac{y^3}{3}\Big]_{y=x^2}^{y=2x} dx$$
$$= \int_0^2 \Big[x^2(2x) + \frac{(2x)^3}{3} - x^2x^2 - \frac{(x^2)^3}{3}\Big] dx = \int_0^2 \Big(-\frac{x^6}{3} - x^4 + \frac{14x^3}{3}\Big) dx$$
$$= \Big[-\frac{x^7}{21} - \frac{x^5}{5} + \frac{7x^4}{6}\Big]_0^2 = -\frac{128}{21} - \frac{32}{5} + \frac{56}{3} = \frac{-640 - 672 + 1960}{105} = \frac{216}{35}$$

> **Figure 9 — D as a type I region.** The line $y = 2x$ and the parabola $y = x^2$ for $0 \le x \le 2$, meeting at the origin and at $(2, 4)$; $D$ is the shaded sliver between them, with a vertical arrow from the parabola (bottom) up to the line (top).

```plot
{ "title": "Figure 9 — D as a type I region", "width": 400, "height": 360, "xRange": [-0.3, 2.6], "yRange": [-0.3, 4.8],
  "fills": [{"fn": "2*x", "fn2": "x*x", "domain": [0, 2]}],
  "curves": [{"fn": "2*x", "domain": [-0.1, 2.3], "label": "y = 2x"}, {"fn": "x*x", "domain": [-0.3, 2.15], "label": "y = x²", "color": "#b04a2f"}],
  "arrows": [{"from": [1.2, 1.44], "to": [1.2, 2.4], "color": "#1f6fb2"}],
  "points": [{"x": 2, "y": 4, "label": "(2, 4)"}] }
```

*Solution 2 (type II).* Solve each boundary for $x$: the line is $x = \tfrac12 y$ and the right half of the parabola is $x = \sqrt y$. A horizontal arrow at height $y$ (Figure 10) enters on the line and leaves on the parabola, and $y$ runs from $0$ to $4$:
$$D = \{(x,y) \mid 0 \le y \le 4,\ \tfrac12 y \le x \le \sqrt y\}$$
So
$$V = \int_0^4\!\int_{y/2}^{\sqrt y} (x^2 + y^2)\,dx\,dy = \int_0^4 \Big[\frac{x^3}{3} + y^2x\Big]_{x=y/2}^{x=\sqrt y} dy = \int_0^4 \Big(\frac{y^{3/2}}{3} + y^{5/2} - \frac{y^3}{24} - \frac{y^3}{2}\Big) dy$$
$$= \Big[\frac{2}{15}y^{5/2} + \frac27 y^{7/2} - \frac{13}{96}y^4\Big]_0^4 = \frac{64}{15} + \frac{256}{7} - \frac{104}{3} = \frac{448 + 3840 - 3640}{105} = \frac{216}{35}$$
Same number, as it must be. Computing a volume two ways is the best self-check you have in this chapter.

> **Figure 10 — D as a type II region.** The same region, now with its boundaries labeled as functions of $y$: the left boundary is the line $x = \tfrac12 y$ and the right boundary is the parabola $x = \sqrt y$, for $0 \le y \le 4$. A horizontal arrow runs from left to right across $D$.

```plot
{ "title": "Figure 10 — D as a type II region", "width": 400, "height": 360, "xRange": [-0.3, 2.6], "yRange": [-0.3, 4.8],
  "fills": [{"fn": "2*x", "fn2": "x*x", "domain": [0, 2]}],
  "curves": [{"fn": "2*x", "domain": [-0.1, 2.3], "label": "x = y/2"}, {"fn": "x*x", "domain": [0, 2.15], "label": "x = √y", "color": "#b04a2f"}],
  "arrows": [{"from": [1, 2], "to": [1.414, 2], "color": "#1f6fb2"}],
  "points": [{"x": 2, "y": 4, "label": "(2, 4)"}] }
```

> **Figure 11 — The solid of Example 2.** The solid above the $xy$-plane, under the paraboloid $z = x^2 + y^2$, and between the vertical plane $y = 2x$ and the parabolic cylinder $y = x^2$. Its top is the piece of the paraboloid above $D$, and its two curved/flat walls rise from the two boundary curves of $D$.

```plot
{ "type": "3d", "title": "Figure 11 — solid under z = x² + y² above D", "width": 480, "height": 380,
  "box": {"x": [0, 2], "y": [0, 4], "z": [0, 20]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u", "y": "u*u + v*(2*u - u*u)", "z": "u*u + (u*u + v*(2*u - u*u))^2", "u": [0, 2], "v": [0, 1], "grid": 20, "color": "#5b8fd1"},
    {"x": "u", "y": "2*u", "z": "v*5*u*u", "u": [0, 2], "v": [0, 1], "grid": 14, "color": "#e8a33d"},
    {"x": "u", "y": "u*u", "z": "v*(u*u + u^4)", "u": [0, 2], "v": [0, 1], "grid": 14, "color": "#b04a2f"}] }
```

### Example 3 — When type II is the better choice

Evaluate $\iint_D xy\,dA$, where $D$ is bounded by the line $y = x - 1$ and the parabola $y^2 = 2x + 6$.

*Solution.* The parabola opens to the right, with vertex $(-3, 0)$. To find the intersections, substitute $x = y + 1$ into $y^2 = 2x + 6$: $y^2 = 2y + 8$, so $y^2 - 2y - 8 = (y-4)(y+2) = 0$, giving $(5, 4)$ and $(-1, -2)$. The region is both type I and type II (Figure 12), but look at it with vertical arrows: for $-3 \le x \le -1$ an arrow enters on the lower half of the parabola, $y = -\sqrt{2x+6}$, while for $-1 \le x \le 5$ it enters on the line $y = x - 1$. The bottom boundary changes formula, so a type I description needs two integrals. With horizontal arrows every arrow enters on the parabola, $x = \tfrac12y^2 - 3$, and leaves on the line, $x = y + 1$:
$$D = \{(x,y) \mid -2 \le y \le 4,\ \tfrac12 y^2 - 3 \le x \le y + 1\}$$
Formula 5 then gives
$$\iint_D xy\,dA = \int_{-2}^{4}\!\int_{y^2/2 - 3}^{y+1} xy\,dx\,dy = \int_{-2}^{4} \Big[\frac{x^2}{2}\,y\Big]_{x=y^2/2-3}^{x=y+1} dy = \frac12\int_{-2}^{4} y\Big[(y+1)^2 - \big(\tfrac12y^2 - 3\big)^2\Big]dy$$
Since $(y+1)^2 = y^2 + 2y + 1$ and $\big(\tfrac12y^2 - 3\big)^2 = \tfrac14y^4 - 3y^2 + 9$, the bracket is $-\tfrac14y^4 + 4y^2 + 2y - 8$, and
$$= \frac12\int_{-2}^{4} \Big(-\frac{y^5}{4} + 4y^3 + 2y^2 - 8y\Big)dy = \frac12\Big[-\frac{y^6}{24} + y^4 + \frac{2y^3}{3} - 4y^2\Big]_{-2}^{4} = \frac12\big(64 - (-8)\big) = 36$$
For comparison, the type I route of Figure 12(a) would have been
$$\iint_D xy\,dA = \int_{-3}^{-1}\!\int_{-\sqrt{2x+6}}^{\sqrt{2x+6}} xy\,dy\,dx + \int_{-1}^{5}\!\int_{x-1}^{\sqrt{2x+6}} xy\,dy\,dx$$
which is correct but twice the work. (The first piece is actually $0$, since $xy$ is odd in $y$ over a range symmetric in $y$; spotting that kind of symmetry is worth a lot.)

> **Figure 12 — The region of Example 3, two ways.** (a) $D$ as a type I region: the parabola $y = \pm\sqrt{2x + 6}$ (vertex at $(-3, 0)$) and the line $y = x - 1$, meeting at $(-1, -2)$ and $(5, 4)$. The region splits at $x = -1$: to the left its bottom is the lower half of the parabola, to the right its bottom is the line. (b) $D$ as a type II region: left boundary $x = \tfrac12 y^2 - 3$, right boundary $x = y + 1$, for $-2 \le y \le 4$.

```plot
{ "title": "Figure 12(a) — D as a type I region (two pieces)", "width": 440, "height": 340, "xRange": [-3.5, 6], "yRange": [-3, 5],
  "fills": [{"fn": "sqrt(2*x + 6)", "fn2": "-sqrt(2*x + 6)", "domain": [-3, -1], "color": "#e8a33d", "opacity": 0.45},
            {"fn": "sqrt(2*x + 6)", "fn2": "x - 1", "domain": [-1, 5]}],
  "curves": [{"fn": "sqrt(2*x + 6)", "domain": [-3, 5.6], "label": "y = √(2x + 6)"}, {"fn": "-sqrt(2*x + 6)", "domain": [-3, 1], "label": "y = −√(2x + 6)"},
             {"fn": "x - 1", "domain": [-2, 5.6], "label": "y = x − 1", "color": "#b04a2f"}],
  "lines": [{"type": "vertical", "x": -1, "dash": "4 4", "color": "#888"}],
  "points": [{"x": 5, "y": 4, "label": "(5, 4)"}, {"x": -1, "y": -2, "label": "(−1, −2)"}] }
```

```plot
{ "title": "Figure 12(b) — D as a type II region", "width": 440, "height": 340, "xRange": [-3.5, 6], "yRange": [-3, 5],
  "fills": [{"polygon": [[-1,-2],[-1.38,-1.8],[-1.72,-1.6],[-2.02,-1.4],[-2.28,-1.2],[-2.5,-1],[-2.68,-0.8],[-2.82,-0.6],[-2.92,-0.4],[-2.98,-0.2],[-3,0],[-2.98,0.2],[-2.92,0.4],[-2.82,0.6],[-2.68,0.8],[-2.5,1],[-2.28,1.2],[-2.02,1.4],[-1.72,1.6],[-1.38,1.8],[-1,2],[-0.58,2.2],[-0.12,2.4],[0.38,2.6],[0.92,2.8],[1.5,3],[2.12,3.2],[2.78,3.4],[3.48,3.6],[4.22,3.8],[5,4],[5,4],[4.8,3.8],[4.6,3.6],[4.4,3.4],[4.2,3.2],[4,3],[3.8,2.8],[3.6,2.6],[3.4,2.4],[3.2,2.2],[3,2],[2.8,1.8],[2.6,1.6],[2.4,1.4],[2.2,1.2],[2,1],[1.8,0.8],[1.6,0.6],[1.4,0.4],[1.2,0.2],[1,0],[0.8,-0.2],[0.6,-0.4],[0.4,-0.6],[0.2,-0.8],[0,-1],[-0.2,-1.2],[-0.4,-1.4],[-0.6,-1.6],[-0.8,-1.8],[-1,-2]], "color": "#e8a33d", "opacity": 0.45}],
  "curves": [{"param": {"x": "t*t/2 - 3", "y": "t"}, "t": [-2.6, 4.4], "label": "x = y²/2 − 3"}, {"param": {"x": "t + 1", "y": "t"}, "t": [-2.6, 4.4], "label": "x = y + 1", "color": "#b04a2f"}],
  "arrows": [{"from": [-1.875, 1.5], "to": [2.5, 1.5], "color": "#1f6fb2"}],
  "points": [{"x": 5, "y": 4, "label": "(5, 4)"}, {"x": -1, "y": -2, "label": "(−1, −2)"}] }
```

### Example 4 — Volume of a tetrahedron

Find the volume of the tetrahedron bounded by the planes $x + 2y + z = 2$, $x = 2y$, $x = 0$ and $z = 0$.

*Solution.* For a solid described by its faces, draw two pictures: the solid itself (Figure 13) and the region $D$ in the $xy$-plane that it sits on (Figure 14). The tetrahedron $T$ has the coordinate planes $x = 0$ and $z = 0$ as two faces, the vertical plane $x = 2y$ as a third, and the slanted plane $x + 2y + z = 2$ as its roof. The roof meets the floor $z = 0$ along the line $x + 2y = 2$. So $T$ stands on the triangle $D$ bounded by $x = 2y$, $x + 2y = 2$ and $x = 0$, whose corners are $(0,0)$, $(0,1)$ and, where $x = 2y$ meets $x + 2y = 2$, $(1, \tfrac12)$.

Write the roof as a graph, $z = 2 - x - 2y$. A vertical arrow through $D$ enters on $y = x/2$ and exits on $y = 1 - x/2$, and $x$ runs from $0$ to $1$:
$$D = \{(x,y) \mid 0 \le x \le 1,\ x/2 \le y \le 1 - x/2\}$$
Hence
$$V = \iint_D (2 - x - 2y)\,dA = \int_0^1\!\int_{x/2}^{1 - x/2} (2 - x - 2y)\,dy\,dx = \int_0^1 \Big[2y - xy - y^2\Big]_{y=x/2}^{y=1-x/2} dx$$
$$= \int_0^1 \Big[2 - x - x\Big(1 - \frac x2\Big) - \Big(1 - \frac x2\Big)^2 - x + \frac{x^2}{2} + \frac{x^2}{4}\Big] dx = \int_0^1 (x^2 - 2x + 1)\,dx = \Big[\frac{x^3}{3} - x^2 + x\Big]_0^1 = \frac13$$
Sanity check with geometry: a tetrahedron's volume is $\tfrac13(\text{base area})(\text{height})$. Viewed with the face in $x = 0$ as its base (the triangle with corners $(0,0,0)$, $(0,1,0)$, $(0,0,2)$, area $1$) and the vertex $(1, \tfrac12, 0)$ at distance $1$ from that face, the volume is $\tfrac13\cdot1\cdot1 = \tfrac13$. ✓

> **Figure 13 — The tetrahedron T.** A solid with vertices $(0,0,0)$, $(0,0,2)$, $(0,1,0)$ and $(1, \tfrac12, 0)$. Its faces lie in the planes $x = 0$ (back wall), $z = 0$ (floor), $x = 2y$ (the vertical face through the origin and $(1,\tfrac12,0)$), and $x + 2y + z = 2$ (the slanted roof).

```plot
{ "type": "3d", "title": "Figure 13 — the tetrahedron T", "width": 460, "height": 380, "aspect": "equal",
  "box": {"x": [0, 1.2], "y": [0, 1.2], "z": [0, 2.2]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u*v", "y": "u*(1 - v/2)", "z": "2*(1 - u)", "u": [0, 1], "v": [0, 1], "grid": 12, "color": "#5b8fd1"},
    {"x": "u*v", "y": "u*v/2", "z": "2*(1 - u)", "u": [0, 1], "v": [0, 1], "grid": 10, "color": "#e8a33d"},
    {"x": "u*v", "y": "u*(1 - v/2)", "z": "0", "u": [0, 1], "v": [0, 1], "grid": 8, "color": "#b04a2f"},
    {"x": "0", "y": "u*(1 - v)", "z": "2*u*v", "u": [0, 1], "v": [0, 1], "grid": 8, "color": "#9fb6d6"}],
  "points3d": [{"at": [0, 0, 2], "label": "(0, 0, 2)"}, {"at": [0, 1, 0], "label": "(0, 1, 0)"}, {"at": [1, 0.5, 0], "label": "(1, 1/2, 0)"}] }
```

> **Figure 14 — The base triangle D.** In the $xy$-plane: the line $y = x/2$ (bottom edge), the line $x + 2y = 2$, i.e. $y = 1 - x/2$ (top edge), and the $y$-axis (left edge). The corners are $(0,0)$, $(0,1)$ and $(1, \tfrac12)$.

```plot
{ "title": "Figure 14 — D for the tetrahedron", "width": 400, "height": 320, "xRange": [-0.2, 1.6], "yRange": [-0.2, 1.3],
  "fills": [{"fn": "1 - x/2", "fn2": "x/2", "domain": [0, 1]}],
  "curves": [{"fn": "1 - x/2", "domain": [0, 1.5], "label": "y = 1 − x/2"}, {"fn": "x/2", "domain": [0, 1.5], "label": "y = x/2", "color": "#b04a2f"}],
  "points": [{"x": 1, "y": 0.5, "label": "(1, 1/2)"}, {"x": 0, "y": 1, "label": "1"}],
  "annotations": [{"x": 0.35, "y": 0.5, "text": "D"}] }
```

### Example 5 — Reversing the order to make an integral possible

Evaluate $\displaystyle\int_0^1\!\int_x^1 \sin(y^2)\,dy\,dx$.

*Solution.* As written, the inner integral asks for an antiderivative of $\sin(y^2)$ with respect to $y$, and none exists in elementary terms (it is a Fresnel-type integral; see the end of Section 7.5). The way out is to change the order of integration. Read the given iterated integral as a double integral by running Formula 3 backwards:
$$\int_0^1\!\int_x^1 \sin(y^2)\,dy\,dx = \iint_D \sin(y^2)\,dA, \qquad D = \{(x,y) \mid 0 \le x \le 1,\ x \le y \le 1\}$$
Sketch $D$ (Figure 15): it is the triangle with corners $(0,0)$, $(0,1)$, $(1,1)$, above the line $y = x$ and below $y = 1$. Now describe the same triangle with horizontal arrows (Figure 16): $y$ goes from $0$ to $1$, and at height $y$ the arrow starts on the $y$-axis $x = 0$ and stops on the line $x = y$:
$$D = \{(x,y) \mid 0 \le y \le 1,\ 0 \le x \le y\}$$
Formula 5 now gives
$$\iint_D \sin(y^2)\,dA = \int_0^1\!\int_0^y \sin(y^2)\,dx\,dy = \int_0^1 \Big[x\sin(y^2)\Big]_{x=0}^{x=y} dy = \int_0^1 y\sin(y^2)\,dy$$
The factor $y$ that the inner integral produced is exactly what makes the substitution $u = y^2$ work:
$$= -\tfrac12\cos(y^2)\Big]_0^1 = \tfrac12(1 - \cos 1)$$
This is the signature move of the section: when the inner integral is impossible, convert to $\iint_D$, redraw $D$, and describe it the other way. Never swap the limits mechanically; the new limits always come from the picture.

> **Figure 15 — D as a type I region.** The triangle between the line $y = x$ (bottom) and the line $y = 1$ (top) for $0 \le x \le 1$, with a vertical arrow from $y = x$ up to $y = 1$.

```plot
{ "title": "Figure 15 — D as a type I region", "width": 340, "height": 320, "xRange": [-0.2, 1.4], "yRange": [-0.2, 1.4],
  "fills": [{"fn": "1", "fn2": "x", "domain": [0, 1]}],
  "curves": [{"fn": "x", "domain": [0, 1.3], "label": "y = x", "color": "#b04a2f"}, {"fn": "1", "domain": [0, 1.3], "label": "y = 1"}],
  "arrows": [{"from": [0.4, 0.4], "to": [0.4, 1], "color": "#1f6fb2"}],
  "annotations": [{"x": 0.2, "y": 0.75, "text": "D"}] }
```

> **Figure 16 — D as a type II region.** The same triangle, now bounded on the left by $x = 0$ and on the right by $x = y$, for $0 \le y \le 1$, with a horizontal arrow from the $y$-axis to the line.

```plot
{ "title": "Figure 16 — D as a type II region", "width": 340, "height": 320, "xRange": [-0.2, 1.4], "yRange": [-0.2, 1.4],
  "fills": [{"fn": "1", "fn2": "x", "domain": [0, 1]}],
  "curves": [{"fn": "x", "domain": [0, 1.3], "label": "x = y", "color": "#b04a2f"}],
  "lines": [{"type": "vertical", "x": 0, "color": "#1f6fb2"}],
  "arrows": [{"from": [0, 0.6], "to": [0.6, 0.6], "color": "#1f6fb2"}],
  "annotations": [{"x": 0.12, "y": 0.85, "text": "x = 0"}] }
```

## Properties of double integrals

Assume every integral below exists. Properties 6–8 come straight from Definition 2 together with the corresponding rectangle properties (Properties 7, 8 and 9 of Section 15.1).

> **Property 6 — Sums.**
> $$\iint_D [f(x,y) + g(x,y)]\,dA = \iint_D f(x,y)\,dA + \iint_D g(x,y)\,dA$$

> **Property 7 — Constant multiples.** For any constant $c$,
> $$\iint_D c\,f(x,y)\,dA = c\iint_D f(x,y)\,dA$$

> **Property 8 — Comparison.** If $f(x,y) \ge g(x,y)$ for all $(x,y)$ in $D$, then
> $$\iint_D f(x,y)\,dA \ge \iint_D g(x,y)\,dA$$

Together, 6 and 7 say the double integral is *linear*, which is why expectations are linear: $E[aX + bY] = aE[X] + bE[Y]$ is Properties 6–7 applied to a joint density.

The next property is the two-dimensional version of $\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$: integrals add over pieces.

> **Property 9 — Additivity over regions.** If $D = D_1 \cup D_2$, where $D_1$ and $D_2$ overlap at most along their boundaries (Figure 17), then
> $$\iint_D f(x,y)\,dA = \iint_{D_1} f(x,y)\,dA + \iint_{D_2} f(x,y)\,dA$$

> **Figure 17 — A region cut into two pieces.** A blob-shaped region $D$ divided by a vertical cut into a left piece $D_1$ and a right piece $D_2$ that share only the cut.

```plot
{ "title": "Figure 17 — D = D₁ ∪ D₂", "width": 420, "height": 280, "xRange": [0, 6], "yRange": [0, 4],
  "fills": [{"polygon": [[3.1,2.98],[3,2.97],[2.84,2.98],[2.67,3.01],[2.46,3.04],[2.23,3.07],[1.97,3.07],[1.7,3.04],[1.44,2.98],[1.22,2.87],[1.06,2.72],[0.96,2.55],[0.94,2.38],[0.99,2.2],[1.1,2.04],[1.24,1.9],[1.4,1.77],[1.57,1.67],[1.74,1.57],[1.9,1.49],[2.06,1.41],[2.23,1.33],[2.4,1.27],[2.59,1.21],[2.79,1.18],[3,1.17],[3.1,1.17]], "color": "#e8a33d", "opacity": 0.45}, {"polygon": [[5.01,2.2],[5.06,2.38],[5.04,2.55],[4.94,2.72],[4.78,2.87],[4.56,2.98],[4.3,3.04],[4.03,3.07],[3.77,3.07],[3.54,3.04],[3.33,3.01],[3.16,2.98],[3.1,2.98],[3.1,1.17],[3.21,1.18],[3.41,1.21],[3.6,1.27],[3.77,1.33],[3.94,1.41],[4.1,1.49],[4.26,1.57],[4.43,1.67],[4.6,1.77],[4.76,1.9],[4.9,2.04]], "color": "#5b8fd1", "opacity": 0.35}],
  "annotations": [{"x": 2.1, "y": 2.2, "text": "D₁"}, {"x": 4.1, "y": 2.2, "text": "D₂"}, {"x": 3.1, "y": 3.35, "text": "D"}] }
```

The real use of Property 9 is for regions that are neither type I nor type II: cut them into pieces that are, integrate over each piece with Formula 3 or 5, and add (Exercises 51 and 52 drill this).

> **Figure 18 — Splitting a region that is neither type.** (a) A region $D$ with a wavy top and a wavy bulge on its right side: some vertical lines and some horizontal lines cross it in more than one segment, so it is neither type I nor type II. (b) The same region split as $D = D_1 \cup D_2$: the main block $D_1$ (between $x = 1$ and $x = 3$, flat bottom, wavy top) is type I, and the bulge $D_2$ on the right (from the line $x = 3$ to the wavy right boundary) is type II.

```plot
{ "title": "Figure 18(a) — D is neither type I nor type II", "width": 380, "height": 300, "xRange": [0, 4.6], "yRange": [0, 4.4],
  "fills": [{"polygon": [[1,0.5],[3,0.5],[3,2],[3.5,2],[3.61,2.07],[3.71,2.14],[3.79,2.2],[3.85,2.27],[3.89,2.34],[3.9,2.41],[3.88,2.47],[3.83,2.54],[3.76,2.61],[3.67,2.68],[3.57,2.74],[3.46,2.81],[3.35,2.88],[3.26,2.95],[3.18,3.01],[3.13,3.08],[3.1,3.15],[3.11,3.22],[3.14,3.29],[3.19,3.35],[3.27,3.42],[3.37,3.49],[3.48,3.56],[3.58,3.62],[3,3.62],[2.92,3.69],[2.83,3.74],[2.75,3.78],[2.67,3.8],[2.58,3.8],[2.5,3.78],[2.42,3.75],[2.33,3.7],[2.25,3.64],[2.17,3.56],[2.08,3.49],[2,3.42],[1.92,3.35],[1.83,3.29],[1.75,3.24],[1.67,3.21],[1.58,3.2],[1.5,3.21],[1.42,3.23],[1.33,3.27],[1.25,3.33],[1.17,3.39],[1.08,3.47],[1,3.54]], "color": "#e8a33d", "opacity": 0.45}],
  "annotations": [{"x": 2, "y": 2, "text": "D"}] }
```

```plot
{ "title": "Figure 18(b) — D₁ is type I, D₂ is type II", "width": 380, "height": 300, "xRange": [0, 4.6], "yRange": [0, 4.4],
  "fills": [{"polygon": [[1,0.5],[3,0.5],[3,3.62],[2.92,3.69],[2.83,3.74],[2.75,3.78],[2.67,3.8],[2.58,3.8],[2.5,3.78],[2.42,3.75],[2.33,3.7],[2.25,3.64],[2.17,3.56],[2.08,3.49],[2,3.42],[1.92,3.35],[1.83,3.29],[1.75,3.24],[1.67,3.21],[1.58,3.2],[1.5,3.21],[1.42,3.23],[1.33,3.27],[1.25,3.33],[1.17,3.39],[1.08,3.47],[1,3.54]], "color": "#e8a33d", "opacity": 0.45}, {"polygon": [[3.5,2],[3.61,2.07],[3.71,2.14],[3.79,2.2],[3.85,2.27],[3.89,2.34],[3.9,2.41],[3.88,2.47],[3.83,2.54],[3.76,2.61],[3.67,2.68],[3.57,2.74],[3.46,2.81],[3.35,2.88],[3.26,2.95],[3.18,3.01],[3.13,3.08],[3.1,3.15],[3.11,3.22],[3.14,3.29],[3.19,3.35],[3.27,3.42],[3.37,3.49],[3.48,3.56],[3.58,3.62],[3,3.62],[3,2]], "color": "#5b8fd1", "opacity": 0.4}],
  "annotations": [{"x": 2, "y": 2, "text": "D₁"}, {"x": 3.45, "y": 2.8, "text": "D₂"}] }
```

Integrating the constant function $1$ over $D$ measures $D$'s area:

> **Property 10 — Area as a double integral.**
> $$\iint_D 1\,dA = A(D)$$
> where $A(D)$ is the area of the region $D$.

Why: the solid under $z = 1$ above $D$ is a cylinder (in the general sense: a prism with base $D$) of height $1$ (Figure 19). Its volume is base times height, $A(D)\cdot 1$; it is also $\iint_D 1\,dA$. In practice this gives a second route to areas between curves: with $D$ type I, $\iint_D 1\,dA = \int_a^b [g_2(x) - g_1(x)]\,dx$, the Section 6.1 formula. In probability it says the uniform density on $D$ is $1/A(D)$.

> **Figure 19 — Cylinder with base D and height 1.** A solid whose floor is the region $D$ in the $xy$-plane and whose top is the flat cap $z = 1$ directly above it; vertical walls follow the boundary of $D$.

```plot
{ "type": "3d", "title": "Figure 19 — cylinder with base D and height 1", "width": 460, "height": 360,
  "box": {"x": [-1.6, 1.6], "y": [-1.6, 1.6], "z": [0, 1.5]}, "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "(1 + 0.2*cos(2*u) + 0.12*sin(3*u))*cos(u)", "y": "(1 + 0.2*cos(2*u) + 0.12*sin(3*u))*sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 1], "grid": 30, "color": "#5b8fd1"},
    {"x": "v*(1 + 0.2*cos(2*u) + 0.12*sin(3*u))*cos(u)", "y": "v*(1 + 0.2*cos(2*u) + 0.12*sin(3*u))*sin(u)", "z": "1", "u": [0, 6.2832], "v": [0, 1], "grid": 20, "color": "#9fb6d6"},
    {"x": "v*(1 + 0.2*cos(2*u) + 0.12*sin(3*u))*cos(u)", "y": "v*(1 + 0.2*cos(2*u) + 0.12*sin(3*u))*sin(u)", "z": "0", "u": [0, 6.2832], "v": [0, 1], "grid": 12, "color": "#e8a33d"}] }
```

Combining Properties 7, 8 and 10 gives a bound you can use without evaluating anything (the proof is Exercise 57):

> **Property 11 — Bounding a double integral.** If $m \le f(x,y) \le M$ for all $(x,y)$ in $D$, then
> $$m\,A(D) \le \iint_D f(x,y)\,dA \le M\,A(D)$$
> where $m$ is any lower bound and $M$ any upper bound for $f$ on $D$, and $A(D)$ is the area of $D$.

Read it as: the average value of $f$ over $D$ (which is $\frac{1}{A(D)}\iint_D f\,dA$) lies between the smallest and largest values $f$ takes. It is the two-variable cousin of the single-variable estimate $m(b-a) \le \int_a^b f \le M(b-a)$.

### Example 6 — Estimating an integral you cannot evaluate

Use Property 11 to estimate $\iint_D e^{\sin x\cos y}\,dA$, where $D$ is the disk of radius $2$ centred at the origin.

*Solution.* Both $\sin x$ and $\cos y$ lie between $-1$ and $1$, so their product does too: $-1 \le \sin x\cos y \le 1$. The exponential is increasing, so
$$e^{-1} \le e^{\sin x\cos y} \le e^{1} = e$$
Take $m = e^{-1} = 1/e$, $M = e$, and $A(D) = \pi(2)^2 = 4\pi$ in Property 11:
$$\frac{4\pi}{e} \le \iint_D e^{\sin x\cos y}\,dA \le 4\pi e$$
Numerically, roughly $4.62 \le \iint_D \le 34.2$. That is crude, but it is free, and it guards against wild errors (a negative answer, or one in the hundreds, is impossible). Tighter bounds come from tighter $m$ and $M$ or from splitting $D$ with Property 9.

---

*End of Unit 1 of Section 15.3. Unit 2 gives the full exercise set, Exercises 1–62.*
