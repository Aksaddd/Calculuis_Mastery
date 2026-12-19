# Section 16.4 — Areas, Unions of Regions, and Regions with Holes

*Covers pp. 1057–1060 of the book (PDF pp. 1085–1088). This unit uses Green's Theorem backwards (line integral as the easy side), derives three line-integral formulas for area, extends the theorem to non-simple regions and regions with holes, and closes the loop on Theorem 16.3.6 about conservative fields. Examples 3–5.*

---

## Using Green's Theorem in reverse

In Examples 1 and 2 the double integral was the easy side. (Try writing out the line integral of Example 2 and you will quickly agree.) But the equation runs both ways, and sometimes the *line integral* is the easy one.

A quick illustration: if $P(x,y) = Q(x,y) = 0$ at every point of $C$, then Green's Theorem gives
$$\iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA = \int_C P\,dx + Q\,dy = 0,$$
no matter what $P$ and $Q$ do inside $D$. Here $P$, $Q$ are the components of the field, $D$ the region, $C$ its boundary. The boundary data alone pins down the interior integral, the same way $F(b) - F(a)$ pins down $\int_a^b F'$.

## Area as a line integral

The area of $D$ is $\iint_D 1\,dA$. So if you pick $P$ and $Q$ with
$$\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1,$$
Green's Theorem turns area into a line integral around the boundary. Several choices work:

| | Choice 1 | Choice 2 | Choice 3 |
|---|---|---|---|
| $P(x,y)$ | $0$ | $-y$ | $-\tfrac12 y$ |
| $Q(x,y)$ | $x$ | $0$ | $\tfrac12 x$ |
| $Q_x - P_y$ | $1 - 0 = 1$ | $0 - (-1) = 1$ | $\tfrac12 + \tfrac12 = 1$ |

and they give the **area formulas**:

> **Area formulas (5).** If $C$ is the positively oriented boundary of $D$, then the area $A$ of $D$ is
> $$A = \oint_C x\,dy = -\oint_C y\,dx = \frac12 \oint_C x\,dy - y\,dx \tag{5}$$

Here $A$ is the area of the region $D$; $x$, $y$ are the coordinates of a point moving around $C$; $dx$, $dy$ are its displacements along the curve. The third (symmetric) form is often the cleanest for curves given parametrically, because $x\,dy - y\,dx = (x\,y' - y\,x')\,dt$ tends to simplify, as in the next example. This formula is the principle behind the **planimeter**, a mechanical instrument that measures the area of a region on a map by having you trace its boundary, and behind the "shoelace" formula for polygons (Exercise 21).

### Example 3 — Area of an ellipse

Find the area enclosed by the ellipse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$, where $a > 0$ and $b > 0$ are the semi-axes along $x$ and $y$.

*Solution.* Parametrize: $x = a\cos t$, $y = b\sin t$, $0 \le t \le 2\pi$; increasing $t$ goes counterclockwise, so the orientation is positive. Then $dx = -a\sin t\,dt$ and $dy = b\cos t\,dt$. Using the third formula in (5):

$$A = \frac12 \oint_C x\,dy - y\,dx = \frac12 \int_0^{2\pi} \bigl[(a\cos t)(b\cos t) - (b\sin t)(-a\sin t)\bigr]\,dt$$

$$= \frac{ab}{2}\int_0^{2\pi} (\cos^2 t + \sin^2 t)\,dt = \frac{ab}{2}\int_0^{2\pi} dt = \pi ab.$$

Check: with $a = b = r$ this is $\pi r^2$, the area of a circle. Compare how much messier the Chapter 7 route is (trigonometric substitution in $\int \sqrt{a^2 - x^2}\,dx$).

---

## Extending Green's Theorem to finite unions of simple regions

The proof in Unit 1 needed $D$ to be simple. The trick for more general regions is to **cut** them into simple pieces and notice that the cuts cancel.

Suppose $D = D_1 \cup D_2$ as in Figure 5, where $D_1$ and $D_2$ are simple and share a cut $C_3$. The boundary of $D_1$ is $C_1 \cup C_3$ and the boundary of $D_2$ is $C_2 \cup (-C_3)$: the shared segment is traversed in *opposite* directions by the two pieces, because each keeps its own region on the left.

> **Figure 5 — A non-simple region cut into two simple ones.** A peanut-shaped region $D$, pinched at the waist, is not simple (a horizontal line near the waist meets it in two segments). A vertical cut along the $y$-axis splits it into a left piece $D_1$ and a right piece $D_2$, each simple. The outer boundary is $C_1$ (left half) and $C_2$ (right half), both counterclockwise. The cut is drawn twice, slightly separated: $C_3$ going up (part of $\partial D_1$) and $-C_3$ going down (part of $\partial D_2$).

```plot
{ "title": "Figure 5 — D = D₁ ∪ D₂; the cut is traversed both ways", "width": 500, "height": 280,
  "xRange": [-3.4, 3.4], "yRange": [-1.6, 1.6], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[3,0],[2.91,0.37],[2.67,0.69],[2.31,0.94],[1.87,1.09],[1.41,1.13],[0.99,1.09],[0.64,1.01],[0.37,0.91],[0.16,0.83],[0,0.8],[-0.16,0.83],[-0.37,0.91],[-0.64,1.01],[-0.99,1.09],[-1.41,1.13],[-1.87,1.09],[-2.31,0.94],[-2.67,0.69],[-2.91,0.37],[-3,0],[-2.91,-0.37],[-2.67,-0.69],[-2.31,-0.94],[-1.87,-1.09],[-1.41,-1.13],[-0.99,-1.09],[-0.64,-1.01],[-0.37,-0.91],[-0.16,-0.83],[0,-0.8],[0.16,-0.83],[0.37,-0.91],[0.64,-1.01],[0.99,-1.09],[1.41,-1.13],[1.87,-1.09],[2.31,-0.94],[2.67,-0.69],[2.91,-0.37],[3,0]], "color": "#f0a040", "opacity": 0.3}],
  "curves": [{"param": {"x": "(2 + cos(2*t))*cos(t)", "y": "0.8*(2 + cos(2*t))*sin(t)"}, "t": [1.5708, 4.7124], "color": "#24603a", "arrow": true, "label": "C₁"},
             {"param": {"x": "(2 + cos(2*t))*cos(t)", "y": "0.8*(2 + cos(2*t))*sin(t)"}, "t": [-1.5708, 1.5708], "color": "#1f6fb2", "arrow": true, "label": "C₂"},
             {"param": {"x": "-0.08", "y": "t"}, "t": [-0.78, 0.78], "color": "#24603a", "arrow": true},
             {"param": {"x": "0.08", "y": "-t"}, "t": [-0.78, 0.78], "color": "#1f6fb2", "arrow": true}],
  "annotations": [{"x": -1.6, "y": 0.1, "text": "D₁"}, {"x": 1.6, "y": 0.1, "text": "D₂"}, {"x": -3.2, "y": 1.0, "text": "C₁"}, {"x": 3.2, "y": 1.0, "text": "C₂"},
                  {"x": -0.4, "y": 0.0, "text": "C₃"}, {"x": 0.45, "y": 0.0, "text": "−C₃"}] }
```

Apply Green's Theorem to each simple piece:
$$\int_{C_1 \cup C_3} P\,dx + Q\,dy = \iint_{D_1} \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA$$
$$\int_{C_2 \cup (-C_3)} P\,dx + Q\,dy = \iint_{D_2} \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA$$

Add. The integrals along $C_3$ and $-C_3$ are negatives of each other and cancel, leaving
$$\int_{C_1 \cup C_2} P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA,$$
which is Green's Theorem for $D = D_1 \cup D_2$, since its boundary is $C = C_1 \cup C_2$. The same bookkeeping works for any finite union of non-overlapping simple regions (Figure 6): every interior cut is crossed once in each direction and contributes zero.

> **Figure 6 — Many cuts, all cancelling.** A larger region $D$ with boundary $C$ (counterclockwise) is divided by two vertical cuts into three simple pieces. Along each cut, a pair of opposite arrows shows that the two neighbouring pieces traverse it in opposite directions, so only the outer boundary $C$ survives in the sum.

```plot
{ "title": "Figure 6 — a union of simple regions; interior cuts cancel", "width": 480, "height": 300,
  "xRange": [-3, 4], "yRange": [-2.4, 2.4], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[3.5,0],[3.42,0.53],[3.2,1.01],[2.85,1.4],[2.38,1.67],[1.84,1.84],[1.25,1.91],[0.64,1.92],[0.05,1.91],[-0.5,1.9],[-0.99,1.91],[-1.41,1.92],[-1.75,1.91],[-2.02,1.84],[-2.21,1.67],[-2.35,1.4],[-2.44,1.01],[-2.48,0.53],[-2.5,0],[-2.48,-0.53],[-2.44,-1.01],[-2.35,-1.4],[-2.21,-1.67],[-2.02,-1.84],[-1.75,-1.91],[-1.41,-1.92],[-0.99,-1.91],[-0.5,-1.9],[0.05,-1.91],[0.64,-1.92],[1.25,-1.91],[1.84,-1.84],[2.38,-1.67],[2.85,-1.4],[3.2,-1.01],[3.42,-0.53],[3.5,0]], "color": "#f0a040", "opacity": 0.3}],
  "curves": [{"param": {"x": "3*cos(t) + 0.5*cos(2*t)", "y": "2.2*sin(t) + 0.3*sin(3*t)"}, "t": [0, 3.1], "color": "#24603a", "arrow": true},
             {"param": {"x": "3*cos(t) + 0.5*cos(2*t)", "y": "2.2*sin(t) + 0.3*sin(3*t)"}, "t": [3.1, 6.2832], "color": "#24603a", "arrow": true}],
  "lines": [{"type": "vertical", "x": -0.5, "color": "#1f6fb2"}, {"type": "vertical", "x": 1.5, "color": "#1f6fb2"}],
  "arrows": [{"from": [-0.62, -0.5], "to": [-0.62, 0.5], "color": "#1f6fb2"}, {"from": [-0.38, 0.5], "to": [-0.38, -0.5], "color": "#1f6fb2"},
             {"from": [1.38, -0.5], "to": [1.38, 0.5], "color": "#1f6fb2"}, {"from": [1.62, 0.5], "to": [1.62, -0.5], "color": "#1f6fb2"}],
  "annotations": [{"x": 3.6, "y": 1.6, "text": "C", "color": "#24603a"}] }
```

*(The vertical guide lines extend past the region only for visibility; the cuts themselves are the parts inside $D$.)*

### Example 4 — A semiannular region in polar coordinates

Evaluate $\displaystyle\oint_C y^2\,dx + 3xy\,dy$, where $C$ is the boundary of the semiannular region $D$ in the upper half-plane between the circles $x^2 + y^2 = 1$ and $x^2 + y^2 = 4$.

*Solution.* $D$ is not simple (a horizontal line at height $y = \tfrac12$ meets it in two separate segments), but the $y$-axis cuts it into two simple pieces, so the extended theorem applies (Figure 7). In polar coordinates,
$$D = \{(r,\theta) \mid 1 \le r \le 2,\ 0 \le \theta \le \pi\}.$$

> **Figure 7 — The semiannulus of Example 4.** The shaded region between the circles $x^2 + y^2 = 1$ and $x^2 + y^2 = 4$ with $y \ge 0$. Its positively oriented boundary $C$ goes counterclockwise along the outer semicircle from $(2,0)$ to $(-2,0)$, right along the $x$-axis to $(-1,0)$, clockwise along the inner semicircle to $(1,0)$, and right along the $x$-axis back to $(2,0)$.

```plot
{ "title": "Figure 7 — semiannular region D and its boundary C", "width": 460, "height": 280,
  "xRange": [-2.6, 2.6], "yRange": [-0.4, 2.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[2,0],[1.98,0.26],[1.93,0.52],[1.85,0.77],[1.73,1],[1.59,1.22],[1.41,1.41],[1.22,1.59],[1,1.73],[0.77,1.85],[0.52,1.93],[0.26,1.98],[0,2],[-0.26,1.98],[-0.52,1.93],[-0.77,1.85],[-1,1.73],[-1.22,1.59],[-1.41,1.41],[-1.59,1.22],[-1.73,1],[-1.85,0.77],[-1.93,0.52],[-1.98,0.26],[-2,0],[-1,0],[-0.98,0.2],[-0.92,0.38],[-0.83,0.56],[-0.71,0.71],[-0.56,0.83],[-0.38,0.92],[-0.2,0.98],[0,1],[0.2,0.98],[0.38,0.92],[0.56,0.83],[0.71,0.71],[0.83,0.56],[0.92,0.38],[0.98,0.2],[1,0]], "color": "#f0a040", "opacity": 0.3}],
  "curves": [{"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 3.1416], "color": "#24603a", "arrow": true},
             {"param": {"x": "-2 + t", "y": "0"}, "t": [0, 1], "color": "#24603a", "arrow": true},
             {"param": {"x": "cos(3.1416 - t)", "y": "sin(3.1416 - t)"}, "t": [0, 3.1416], "color": "#24603a", "arrow": true},
             {"param": {"x": "1 + t", "y": "0"}, "t": [0, 1], "color": "#24603a", "arrow": true}],
  "annotations": [{"x": 1.85, "y": 2.0, "text": "x² + y² = 4"}, {"x": 0, "y": 0.75, "text": "x² + y² = 1"}, {"x": -1.25, "y": 1.0, "text": "D"}, {"x": 1.75, "y": 1.45, "text": "C", "color": "#24603a"}] }
```

With $P = y^2$ and $Q = 3xy$: $\partial Q/\partial x = 3y$ and $\partial P/\partial y = 2y$, so the integrand is $y$. Then, with $y = r\sin\theta$ and $dA = r\,dr\,d\theta$,

$$\oint_C y^2\,dx + 3xy\,dy = \iint_D \left[\frac{\partial}{\partial x}(3xy) - \frac{\partial}{\partial y}(y^2)\right] dA = \iint_D y\,dA = \int_0^{\pi}\int_1^2 (r\sin\theta)\,r\,dr\,d\theta$$

$$= \int_0^{\pi} \sin\theta\,d\theta \int_1^2 r^2\,dr = \Bigl[-\cos\theta\Bigr]_0^{\pi}\Bigl[\tfrac13 r^3\Bigr]_1^2 = (2)\left(\tfrac{8-1}{3}\right) = \frac{14}{3}.$$

Doing this directly would need four line integrals, two of them along arcs. Note also that the inner arc must be traversed *clockwise*; if you parametrized it counterclockwise you would get the wrong sign on that piece.

---

## Regions with holes

Green's Theorem also works for regions that are not simply-connected. In Figure 8 the boundary $C$ of $D$ consists of two simple closed curves, an outer $C_1$ and an inner $C_2$. Orient them so that **$D$ is always on the left**: that means counterclockwise on the outer curve $C_1$ but **clockwise** on the inner curve $C_2$.

> **Figure 8 — A region with a hole.** An oval region $D$ with an oval hole. The outer boundary $C_1$ carries a counterclockwise arrow; the inner boundary $C_2$ (around the hole) carries a clockwise arrow, so in both cases the shaded region is on the walker's left.

```plot
{ "title": "Figure 8 — region D with a hole; C = C₁ ∪ C₂", "width": 480, "height": 300,
  "xRange": [-3, 4], "yRange": [-2.4, 2.4], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[3.5,0],[3.42,0.53],[3.2,1.01],[2.85,1.4],[2.38,1.67],[1.84,1.84],[1.25,1.91],[0.64,1.92],[0.05,1.91],[-0.5,1.9],[-0.99,1.91],[-1.41,1.92],[-1.75,1.91],[-2.02,1.84],[-2.21,1.67],[-2.35,1.4],[-2.44,1.01],[-2.48,0.53],[-2.5,0],[-2.48,-0.53],[-2.44,-1.01],[-2.35,-1.4],[-2.21,-1.67],[-2.02,-1.84],[-1.75,-1.91],[-1.41,-1.92],[-0.99,-1.91],[-0.5,-1.9],[0.05,-1.91],[0.64,-1.92],[1.25,-1.91],[1.84,-1.84],[2.38,-1.67],[2.85,-1.4],[3.2,-1.01],[3.42,-0.53],[3.5,0]], "color": "#f0a040", "opacity": 0.3},
            {"polygon": [[0.8,0],[0.76,0.19],[0.65,0.35],[0.47,0.49],[0.25,0.57],[0,0.6],[-0.25,0.57],[-0.47,0.49],[-0.65,0.35],[-0.76,0.19],[-0.8,0],[-0.76,-0.19],[-0.65,-0.35],[-0.47,-0.49],[-0.25,-0.57],[0,-0.6],[0.25,-0.57],[0.47,-0.49],[0.65,-0.35],[0.76,-0.19],[0.8,0]], "color": "#ffffff", "opacity": 1}],
  "curves": [{"param": {"x": "3*cos(t) + 0.5*cos(2*t)", "y": "2.2*sin(t) + 0.3*sin(3*t)"}, "t": [0, 3.1], "color": "#24603a", "arrow": true},
             {"param": {"x": "3*cos(t) + 0.5*cos(2*t)", "y": "2.2*sin(t) + 0.3*sin(3*t)"}, "t": [3.1, 6.2832], "color": "#24603a", "arrow": true},
             {"param": {"x": "0.8*cos(t)", "y": "-0.6*sin(t)"}, "t": [0, 6.0], "color": "#1f6fb2", "arrow": true}],
  "annotations": [{"x": -2.75, "y": -1.9, "text": "C₁", "color": "#24603a"}, {"x": 0, "y": 0.85, "text": "C₂", "color": "#1f6fb2"}, {"x": 2.0, "y": 0.2, "text": "D"}] }
```

**Why it still holds.** Cut $D$ into two regions $D'$ (top) and $D''$ (bottom) by the two segments shown in Figure 9, each joining the hole to the outer curve. Each piece is a union of simple regions, so Green's Theorem holds on each:

$$\iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA = \iint_{D'} \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA + \iint_{D''} \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA$$
$$= \int_{\partial D'} P\,dx + Q\,dy + \int_{\partial D''} P\,dx + Q\,dy.$$

The two cut segments are each traversed once in each direction, so they cancel, leaving

$$\iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA = \int_{C_1} P\,dx + Q\,dy + \int_{C_2} P\,dx + Q\,dy = \int_C P\,dx + Q\,dy,$$

which is Green's Theorem for the region with a hole. (Several holes: one more cut per hole, same argument.)

> **Figure 9 — Cutting the holed region into two pieces.** The region of Figure 8 is split by two horizontal segments along $y = 0$, one from the outer curve to the hole on each side, into an upper piece $D'$ and a lower piece $D''$. Paired arrows on each segment point in opposite directions: $D'$ traverses each cut one way and $D''$ the other way.

```plot
{ "title": "Figure 9 — D = D′ ∪ D″; the two cuts cancel", "width": 480, "height": 300,
  "xRange": [-3, 4], "yRange": [-2.4, 2.4], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[3.5,0],[3.42,0.53],[3.2,1.01],[2.85,1.4],[2.38,1.67],[1.84,1.84],[1.25,1.91],[0.64,1.92],[0.05,1.91],[-0.5,1.9],[-0.99,1.91],[-1.41,1.92],[-1.75,1.91],[-2.02,1.84],[-2.21,1.67],[-2.35,1.4],[-2.44,1.01],[-2.48,0.53],[-2.5,0],[-2.48,-0.53],[-2.44,-1.01],[-2.35,-1.4],[-2.21,-1.67],[-2.02,-1.84],[-1.75,-1.91],[-1.41,-1.92],[-0.99,-1.91],[-0.5,-1.9],[0.05,-1.91],[0.64,-1.92],[1.25,-1.91],[1.84,-1.84],[2.38,-1.67],[2.85,-1.4],[3.2,-1.01],[3.42,-0.53],[3.5,0]], "color": "#f0a040", "opacity": 0.3},
            {"polygon": [[0.8,0],[0.76,0.19],[0.65,0.35],[0.47,0.49],[0.25,0.57],[0,0.6],[-0.25,0.57],[-0.47,0.49],[-0.65,0.35],[-0.76,0.19],[-0.8,0],[-0.76,-0.19],[-0.65,-0.35],[-0.47,-0.49],[-0.25,-0.57],[0,-0.6],[0.25,-0.57],[0.47,-0.49],[0.65,-0.35],[0.76,-0.19],[0.8,0]], "color": "#ffffff", "opacity": 1}],
  "curves": [{"param": {"x": "3*cos(t) + 0.5*cos(2*t)", "y": "2.2*sin(t) + 0.3*sin(3*t)"}, "t": [0, 6.2832], "color": "#24603a"},
             {"param": {"x": "0.8*cos(t)", "y": "0.6*sin(t)"}, "t": [0, 6.2832], "color": "#24603a"},
             {"data": [[-2.5, 0], [-0.8, 0]], "mode": "line", "color": "#1f6fb2"},
             {"data": [[0.8, 0], [3.5, 0]], "mode": "line", "color": "#1f6fb2"}],
  "arrows": [{"from": [-2.1, 0.12], "to": [-1.2, 0.12], "color": "#1f6fb2"}, {"from": [-1.2, -0.12], "to": [-2.1, -0.12], "color": "#1f6fb2"},
             {"from": [3.0, 0.12], "to": [1.6, 0.12], "color": "#1f6fb2"}, {"from": [1.6, -0.12], "to": [3.0, -0.12], "color": "#1f6fb2"}],
  "annotations": [{"x": 0.3, "y": 1.25, "text": "D′"}, {"x": 0.3, "y": -1.25, "text": "D″"}] }
```

### Example 5 — The circulation of the "angle" field is 2π around the origin

If $\mathbf F(x,y) = \dfrac{-y\,\mathbf i + x\,\mathbf j}{x^2 + y^2}$, show that $\displaystyle\int_C \mathbf F \cdot d\mathbf r = 2\pi$ for every positively oriented simple closed path $C$ that encloses the origin.

*Solution.* $C$ is arbitrary, so you cannot parametrize it. And Green's Theorem cannot be applied to the region inside $C$, because $\mathbf F$ is undefined at the origin. The fix is to cut out a small hole.

Choose a counterclockwise circle $C'$ centred at the origin with radius $a$, where $a$ is small enough that $C'$ lies inside $C$ (Figure 10). Let $D$ be the region between $C$ and $C'$. It does not contain the origin, so $P = -y/(x^2+y^2)$ and $Q = x/(x^2+y^2)$ have continuous partial derivatives on it. Its positively oriented boundary is $C \cup (-C')$ (the inner circle clockwise), so the holed version of Green's Theorem gives

> **Figure 10 — Cutting out the singularity.** An arbitrary closed curve $C$ (counterclockwise) surrounds the origin. A small circle $C'$ of radius $a$ about the origin sits inside it. The shaded region $D$ is the ring-shaped region between them; the origin, where $\mathbf F$ is undefined, is outside $D$.

```plot
{ "title": "Figure 10 — D between an arbitrary curve C and a small circle C′", "width": 440, "height": 340,
  "xRange": [-3, 3.4], "yRange": [-2.6, 2.6], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[2.8,0],[2.73,0.48],[2.51,0.94],[2.17,1.35],[1.72,1.68],[1.2,1.93],[0.65,2.08],[0.1,2.14],[-0.43,2.11],[-0.9,2],[-1.3,1.83],[-1.61,1.62],[-1.85,1.39],[-2.01,1.14],[-2.11,0.89],[-2.17,0.65],[-2.19,0.43],[-2.2,0.21],[-2.2,0],[-2.2,-0.21],[-2.19,-0.43],[-2.17,-0.65],[-2.11,-0.89],[-2.01,-1.14],[-1.85,-1.39],[-1.61,-1.62],[-1.3,-1.83],[-0.9,-2],[-0.43,-2.11],[0.1,-2.14],[0.65,-2.08],[1.2,-1.93],[1.72,-1.68],[2.17,-1.35],[2.51,-0.94],[2.73,-0.48],[2.8,0]], "color": "#f0a040", "opacity": 0.3},
            {"polygon": [[0.6,0],[0.52,0.3],[0.3,0.52],[0,0.6],[-0.3,0.52],[-0.52,0.3],[-0.6,0],[-0.52,-0.3],[-0.3,-0.52],[0,-0.6],[0.3,-0.52],[0.52,-0.3],[0.6,0]], "color": "#ffffff", "opacity": 1}],
  "curves": [{"param": {"x": "2.5*cos(t) + 0.6*cos(2*t) - 0.3", "y": "2*sin(t) + 0.4*sin(2*t)"}, "t": [0, 6.0], "color": "#24603a", "arrow": true},
             {"param": {"x": "0.6*cos(t)", "y": "0.6*sin(t)"}, "t": [0, 6.0], "color": "#1f6fb2", "arrow": true}],
  "points": [{"x": 0, "y": 0, "style": "open"}],
  "annotations": [{"x": 2.5, "y": 1.6, "text": "C", "color": "#24603a"}, {"x": 0.75, "y": 0.6, "text": "C′", "color": "#1f6fb2"}, {"x": -1.4, "y": -0.6, "text": "D"}] }
```

$$\int_C P\,dx + Q\,dy + \int_{-C'} P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA = \iint_D \left[\frac{y^2 - x^2}{(x^2+y^2)^2} - \frac{y^2 - x^2}{(x^2+y^2)^2}\right] dA = 0.$$

(Check the partials with the quotient rule: $\dfrac{\partial}{\partial x}\dfrac{x}{x^2+y^2} = \dfrac{(x^2+y^2) - 2x^2}{(x^2+y^2)^2} = \dfrac{y^2 - x^2}{(x^2+y^2)^2}$, and $\dfrac{\partial}{\partial y}\dfrac{-y}{x^2+y^2} = -\dfrac{(x^2+y^2) - 2y^2}{(x^2+y^2)^2} = \dfrac{y^2 - x^2}{(x^2+y^2)^2}$.) Since $\int_{-C'} = -\int_{C'}$, this says

$$\int_C P\,dx + Q\,dy = \int_{C'} P\,dx + Q\,dy, \qquad\text{that is,}\qquad \int_C \mathbf F \cdot d\mathbf r = \int_{C'} \mathbf F \cdot d\mathbf r.$$

The integral around the arbitrary curve equals the integral around the little circle, which is easy. Parametrize $C'$ by $\mathbf r(t) = a\cos t\,\mathbf i + a\sin t\,\mathbf j$, $0 \le t \le 2\pi$, so $\mathbf r'(t) = -a\sin t\,\mathbf i + a\cos t\,\mathbf j$ and $\mathbf F(\mathbf r(t)) = (-a\sin t\,\mathbf i + a\cos t\,\mathbf j)/a^2$:

$$\int_C \mathbf F \cdot d\mathbf r = \int_{C'} \mathbf F \cdot d\mathbf r = \int_0^{2\pi} \mathbf F(\mathbf r(t)) \cdot \mathbf r'(t)\,dt = \int_0^{2\pi} \frac{(-a\sin t)(-a\sin t) + (a\cos t)(a\cos t)}{a^2\cos^2 t + a^2\sin^2 t}\,dt = \int_0^{2\pi} dt = 2\pi.$$

**What this example teaches.** $\mathbf F$ satisfies $\partial P/\partial y = \partial Q/\partial x$ everywhere it is defined, yet its circulation around the origin is $2\pi$, not $0$. So the test of Theorem 16.3.6 really does need a *simply-connected* domain, and the punctured plane is not one. Geometrically, $\mathbf F = \nabla\theta$ locally, where $\theta$ is the polar angle; going once around the origin increases $\theta$ by $2\pi$, and that is the answer. The same "shrink the curve to a small circle around the singularity" move is the heart of residue calculus in complex analysis, and the integral $\frac{1}{2\pi}\oint \mathbf F \cdot d\mathbf r$ counts how many times a curve winds around the origin (its *winding number*). Exercise 27 checks the complementary fact: the integral is $0$ for curves that do not enclose the origin.

---

## Sketch of proof of Theorem 16.3.6

Section 16.3 stated, without proof: *if $\mathbf F = P\,\mathbf i + Q\,\mathbf j$ is defined on an open simply-connected region $D$, $P$ and $Q$ have continuous first-order partial derivatives, and*
$$\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x} \quad\text{throughout } D,$$
*then $\mathbf F$ is conservative.* Green's Theorem supplies the missing argument.

**Sketch.** Let $C$ be any simple closed path in $D$ and $R$ the region it encloses. Because $D$ is simply-connected, $R$ lies entirely inside $D$ (there are no holes for $R$ to swallow), so the hypotheses of Green's Theorem hold on $R$ and
$$\oint_C \mathbf F \cdot d\mathbf r = \oint_C P\,dx + Q\,dy = \iint_R \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA = \iint_R 0\,dA = 0.$$

A closed curve that is not simple crosses itself, and can be broken into finitely many simple closed loops; the integral around each loop is $0$, so the total is $0$. Hence $\int_C \mathbf F \cdot d\mathbf r = 0$ for *every* closed curve $C$ in $D$. By Theorem 16.3.3 this means $\int_C \mathbf F \cdot d\mathbf r$ is independent of path in $D$, and therefore $\mathbf F$ is conservative. $\blacksquare$

The step "$R$ lies inside $D$" is exactly where simple-connectedness is used, and exactly what fails in Example 5.

---

*End of Unit 2 of Section 16.4. Unit 3 lists the exercises for the section.*
