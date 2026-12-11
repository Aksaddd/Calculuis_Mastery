# Section 16.4 — Green's Theorem

*Covers pp. 1055–1057 of the book (PDF pp. 1083–1085). This unit states Green's Theorem, explains the orientation convention it depends on, proves it for simple regions, and uses it to turn two awkward line integrals into easy double integrals. Examples 1–2.*

---

## The setting: a closed curve and the region it fences in

Up to now, line integrals (Section 16.2) and double integrals (Chapter 15) have lived in separate worlds. Green's Theorem is the bridge. It says that if $C$ is a **simple closed curve** in the plane (one that comes back to its starting point and never crosses itself) and $D$ is the plane region it bounds, then a certain line integral around $C$ equals a certain double integral over $D$. Throughout, $D$ means the inside of $C$ *together with* the points of $C$ itself, so $D$ is a closed, bounded set.

> **Figure 1 — A simple closed curve and its region.** The $xy$-plane in the first quadrant. A smooth, roughly oval closed curve $C$ sits to the right of the $y$-axis; the region $D$ inside it is shaded. The labels $D$ (inside) and $C$ (on the curve) mark the two objects.

```plot
{ "title": "Figure 1 — region D bounded by a simple closed curve C", "width": 460, "height": 300,
  "xRange": [0, 6], "yRange": [0, 4.2], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[5.4,2.2],[5.35,2.58],[5.19,2.9],[4.93,3.15],[4.6,3.3],[4.22,3.35],[3.8,3.33],[3.38,3.27],[2.97,3.22],[2.6,3.2],[2.28,3.22],[2.01,3.27],[1.8,3.33],[1.64,3.35],[1.54,3.3],[1.47,3.15],[1.43,2.9],[1.41,2.58],[1.4,2.2],[1.41,1.82],[1.43,1.5],[1.47,1.25],[1.54,1.1],[1.64,1.05],[1.8,1.07],[2.01,1.13],[2.28,1.18],[2.6,1.2],[2.97,1.18],[3.38,1.13],[3.8,1.07],[4.22,1.05],[4.6,1.1],[4.93,1.25],[5.19,1.5],[5.35,1.82],[5.4,2.2]], "color": "#f0a040", "opacity": 0.3}],
  "curves": [{"param": {"x": "3 + 2*cos(t) + 0.4*cos(2*t)", "y": "2.2 + 1.3*sin(t) + 0.3*sin(3*t)"}, "t": [0, 6.2832], "color": "#b04a2f"}],
  "annotations": [{"x": 3, "y": 2.3, "text": "D"}, {"x": 2.2, "y": 0.8, "text": "C", "color": "#b04a2f"}] }
```

### Positive orientation

Green's Theorem is sensitive to the *direction* in which you go around $C$, because reversing a curve flips the sign of a line integral (Section 16.2). The convention is:

> **Definition (positive orientation).** The **positive orientation** of a simple closed curve $C$ is a single *counterclockwise* traversal of $C$. Equivalently, if $C$ is traced by $\mathbf r(t)$, $a \le t \le b$, then as the point $\mathbf r(t)$ moves, the region $D$ is always on its **left**.

The "region on your left" version is the one to remember, because it is the one that still works when the region has holes (Unit 2): walk along the boundary with $D$ on your left hand and you are going the positive way, whatever that means in clock terms.

> **Figure 2 — Positive and negative orientation.** Two copies of the same shaded region $D$ bounded by $C$. (a) *Positive orientation*: the arrowhead on $C$ points counterclockwise, so a walker on $C$ keeps $D$ on the left. (b) *Negative orientation*: the arrowhead points clockwise, so $D$ is on the walker's right.

```plot
{ "title": "Figure 2(a) — positive orientation (counterclockwise)", "width": 420, "height": 280,
  "xRange": [0, 6], "yRange": [0, 4.2], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[5.4,2.2],[5.35,2.58],[5.19,2.9],[4.93,3.15],[4.6,3.3],[4.22,3.35],[3.8,3.33],[3.38,3.27],[2.97,3.22],[2.6,3.2],[2.28,3.22],[2.01,3.27],[1.8,3.33],[1.64,3.35],[1.54,3.3],[1.47,3.15],[1.43,2.9],[1.41,2.58],[1.4,2.2],[1.41,1.82],[1.43,1.5],[1.47,1.25],[1.54,1.1],[1.64,1.05],[1.8,1.07],[2.01,1.13],[2.28,1.18],[2.6,1.2],[2.97,1.18],[3.38,1.13],[3.8,1.07],[4.22,1.05],[4.6,1.1],[4.93,1.25],[5.19,1.5],[5.35,1.82],[5.4,2.2]], "color": "#f0a040", "opacity": 0.3}],
  "curves": [{"param": {"x": "3 + 2*cos(t) + 0.4*cos(2*t)", "y": "2.2 + 1.3*sin(t) + 0.3*sin(3*t)"}, "t": [0, 1.2], "color": "#b04a2f", "arrow": true},
             {"param": {"x": "3 + 2*cos(t) + 0.4*cos(2*t)", "y": "2.2 + 1.3*sin(t) + 0.3*sin(3*t)"}, "t": [1.2, 4.4], "color": "#b04a2f", "arrow": true},
             {"param": {"x": "3 + 2*cos(t) + 0.4*cos(2*t)", "y": "2.2 + 1.3*sin(t) + 0.3*sin(3*t)"}, "t": [4.4, 6.2832], "color": "#b04a2f", "arrow": true}],
  "annotations": [{"x": 3, "y": 2.3, "text": "D"}, {"x": 5.6, "y": 3.2, "text": "C", "color": "#b04a2f"}] }
```

```plot
{ "title": "Figure 2(b) — negative orientation (clockwise)", "width": 420, "height": 280,
  "xRange": [0, 6], "yRange": [0, 4.2], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[5.4,2.2],[5.35,2.58],[5.19,2.9],[4.93,3.15],[4.6,3.3],[4.22,3.35],[3.8,3.33],[3.38,3.27],[2.97,3.22],[2.6,3.2],[2.28,3.22],[2.01,3.27],[1.8,3.33],[1.64,3.35],[1.54,3.3],[1.47,3.15],[1.43,2.9],[1.41,2.58],[1.4,2.2],[1.41,1.82],[1.43,1.5],[1.47,1.25],[1.54,1.1],[1.64,1.05],[1.8,1.07],[2.01,1.13],[2.28,1.18],[2.6,1.2],[2.97,1.18],[3.38,1.13],[3.8,1.07],[4.22,1.05],[4.6,1.1],[4.93,1.25],[5.19,1.5],[5.35,1.82],[5.4,2.2]], "color": "#f0a040", "opacity": 0.3}],
  "curves": [{"param": {"x": "3 + 2*cos(t) + 0.4*cos(2*t)", "y": "2.2 - 1.3*sin(t) - 0.3*sin(3*t)"}, "t": [0, 1.2], "color": "#1f6fb2", "arrow": true},
             {"param": {"x": "3 + 2*cos(t) + 0.4*cos(2*t)", "y": "2.2 - 1.3*sin(t) - 0.3*sin(3*t)"}, "t": [1.2, 4.4], "color": "#1f6fb2", "arrow": true},
             {"param": {"x": "3 + 2*cos(t) + 0.4*cos(2*t)", "y": "2.2 - 1.3*sin(t) - 0.3*sin(3*t)"}, "t": [4.4, 6.2832], "color": "#1f6fb2", "arrow": true}],
  "annotations": [{"x": 3, "y": 2.3, "text": "D"}, {"x": 5.6, "y": 3.2, "text": "C", "color": "#1f6fb2"}] }
```

---

## The theorem

> **Green's Theorem.** Let $C$ be a positively oriented, piecewise-smooth, simple closed curve in the plane and let $D$ be the region bounded by $C$. If $P$ and $Q$ have continuous partial derivatives on an open region that contains $D$, then
> $$\int_C P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA$$

Every symbol, so nothing is left implicit:

- $C$ — the closed boundary curve, traversed once counterclockwise; "piecewise-smooth" allows corners (triangles, rectangles).
- $D$ — the region enclosed by $C$ (interior plus boundary).
- $P(x,y)$, $Q(x,y)$ — the two component functions; in vector language they are the components of the field $\mathbf F = P\,\mathbf i + Q\,\mathbf j$, and the left side is just $\int_C \mathbf F \cdot d\mathbf r$.
- $\partial Q/\partial x$ — how fast the $y$-component of $\mathbf F$ changes as you move in the $x$-direction; $\partial P/\partial y$ — how fast the $x$-component changes as you move in the $y$-direction.
- $dA$ — the area element of $D$ ($dx\,dy$, or $r\,dr\,d\theta$ in polar coordinates).

The integrand $\partial Q/\partial x - \partial P/\partial y$ measures the local *rotation* (circulation per unit area) of $\mathbf F$; in Section 16.5 you will meet it again as the $\mathbf k$-component of $\operatorname{curl}\mathbf F$. So Green's Theorem reads: *total circulation around the edge = sum of the little circulations inside.* Interior contributions cancel between neighbouring cells, and only the edge survives.

**The hypotheses matter.** If $P$ or $Q$ blows up somewhere inside $D$ (as in Example 5 in Unit 2, where the field is undefined at the origin), the theorem cannot be applied directly to $D$. Always check that the partial derivatives are continuous on the whole region before you swap a line integral for a double integral.

> **Note (notation).** To stress that a line integral is taken around a closed curve in the positive direction, one often writes
> $$\oint_C P\,dx + Q\,dy$$
> (in print you will also see the integral sign drawn with a small counterclockwise arrow on its circle).
> Another name for the positively oriented boundary curve of $D$ is $\partial D$, so Green's Theorem can be written
> $$\iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA = \int_{\partial D} P\,dx + Q\,dy \tag{1}$$

### Green's Theorem as a Fundamental Theorem of Calculus

Set (1) beside Part 2 of the Fundamental Theorem of Calculus,
$$\int_a^b F'(x)\,dx = F(b) - F(a),$$
where $F$ is an antiderivative on $[a,b]$, $F'$ its derivative, and $a, b$ the endpoints. The pattern is identical:

| | Left side | Right side |
|---|---|---|
| FTC (1-D) | integral of a derivative $F'$ over the interval $[a,b]$ | values of $F$ on the boundary $\{a, b\}$ (two points, with signs) |
| Green (2-D) | integral of derivatives $\partial Q/\partial x$, $\partial P/\partial y$ over the region $D$ | values of $P$, $Q$ on the boundary $\partial D$ (a curve, with orientation) |

In one dimension the "orientation" of the boundary is the $+$ at $b$ and the $-$ at $a$; in two dimensions it is the counterclockwise direction. You will see the same pattern twice more: Stokes' Theorem (16.8) and the Divergence Theorem (16.9). Together they are the backbone of vector calculus, and of field theories in physics and engineering.

---

## Proof for simple regions

A general proof is hard, but the case where $D$ is both **type I** and **type II** (Section 15.3) is clean. Stewart calls such regions **simple regions**: each vertical line and each horizontal line meets $D$ in a single segment (or not at all).

*A historical aside.* The theorem is named after George Green (1793–1841), an English miller's son who was largely self-taught, published his key essay on electricity and magnetism privately in 1828, and entered Cambridge only at age 40. His work was rescued from obscurity by William Thomson (Lord Kelvin) and became a foundation for the electromagnetic theories of Thomson, Stokes, Rayleigh and Maxwell.

**Proof (D simple).** Green's Theorem splits into two independent statements; it is enough to prove

$$\int_C P\,dx = -\iint_D \frac{\partial P}{\partial y}\,dA \tag{2}$$

and

$$\int_C Q\,dy = \iint_D \frac{\partial Q}{\partial x}\,dA \tag{3}$$

and then add them.

*Equation 2, using $D$ as a type I region.* Write
$$D = \{(x,y) \mid a \le x \le b,\ g_1(x) \le y \le g_2(x)\},$$
where $g_1$ (bottom curve) and $g_2$ (top curve) are continuous on $[a,b]$. Integrating in $y$ first and using the FTC in the variable $y$:

$$\iint_D \frac{\partial P}{\partial y}\,dA = \int_a^b \int_{g_1(x)}^{g_2(x)} \frac{\partial P}{\partial y}(x,y)\,dy\,dx = \int_a^b \bigl[P(x, g_2(x)) - P(x, g_1(x))\bigr]\,dx \tag{4}$$

Now compute the left side of (2) by cutting $C$ into four pieces $C_1, C_2, C_3, C_4$ (Figure 3).

> **Figure 3 — A simple region cut into four boundary pieces.** The region $D$ lies between the lower curve $y = g_1(x)$ and the upper curve $y = g_2(x)$ for $a \le x \le b$. The boundary, oriented counterclockwise, consists of $C_1$ (along $y = g_1(x)$, left to right), $C_2$ (the vertical segment at $x = b$, upward), $C_3$ (along $y = g_2(x)$, right to left) and $C_4$ (the vertical segment at $x = a$, downward).

```plot
{ "title": "Figure 3 — D as a type I region; boundary C = C₁ ∪ C₂ ∪ C₃ ∪ C₄", "width": 460, "height": 320,
  "xRange": [0, 6], "yRange": [0, 4.6], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "4 - 0.1*(x-3)^2", "fn2": "1 + 0.15*(x-3)^2", "domain": [1, 5], "color": "#f0a040", "opacity": 0.3}],
  "curves": [{"param": {"x": "t", "y": "1 + 0.15*(t-3)^2"}, "t": [1, 5], "color": "#b04a2f", "arrow": true},
             {"param": {"x": "5", "y": "t"}, "t": [1.6, 3.6], "color": "#b04a2f", "arrow": true},
             {"param": {"x": "5 - t", "y": "4 - 0.1*(2-t)^2"}, "t": [0, 4], "color": "#b04a2f", "arrow": true},
             {"param": {"x": "1", "y": "3.6 - t"}, "t": [0, 2], "color": "#b04a2f", "arrow": true}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 5, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 3, "y": 0.75, "text": "C₁"}, {"x": 5.3, "y": 2.6, "text": "C₂"}, {"x": 3, "y": 4.25, "text": "C₃"}, {"x": 0.7, "y": 2.6, "text": "C₄"},
                  {"x": 3, "y": 2.5, "text": "D"}, {"x": 4.2, "y": 1.0, "text": "y = g₁(x)"}, {"x": 4.4, "y": 4.1, "text": "y = g₂(x)"},
                  {"x": 1, "y": 0.25, "text": "a"}, {"x": 5, "y": 0.25, "text": "b"}] }
```

- **On $C_1$** use $x$ as the parameter: $x = x$, $y = g_1(x)$, $a \le x \le b$. Then
$$\int_{C_1} P(x,y)\,dx = \int_a^b P(x, g_1(x))\,dx.$$
- **On $C_3$** the curve runs right to left, but $-C_3$ runs left to right with $x = x$, $y = g_2(x)$, $a \le x \le b$. Reversing orientation flips the sign, so
$$\int_{C_3} P(x,y)\,dx = -\int_{-C_3} P(x,y)\,dx = -\int_a^b P(x, g_2(x))\,dx.$$
- **On $C_2$ and $C_4$** (either may shrink to a single point) $x$ is constant, so $dx = 0$:
$$\int_{C_2} P(x,y)\,dx = 0 = \int_{C_4} P(x,y)\,dx.$$

Adding the four pieces,
$$\int_C P(x,y)\,dx = \int_{C_1} + \int_{C_2} + \int_{C_3} + \int_{C_4} = \int_a^b P(x, g_1(x))\,dx - \int_a^b P(x, g_2(x))\,dx.$$

This is exactly the negative of (4), so
$$\int_C P(x,y)\,dx = -\iint_D \frac{\partial P}{\partial y}\,dA,$$
which is (2). Equation 3 follows the same way with $D$ written as a type II region $\{c \le y \le d,\ h_1(y) \le x \le h_2(y)\}$ (that is Exercise 28). Adding (2) and (3) gives Green's Theorem. $\blacksquare$

**Why the minus sign in (2)?** Along the bottom edge you travel left to right ($+$) but along the top edge right to left ($-$). So $\int_C P\,dx$ is "bottom values minus top values" of $P$, while $\iint \partial P/\partial y\,dA$ is "top minus bottom". Opposite orders, hence the minus. For (3) the vertical edges are traversed upward on the *right* and downward on the *left*, giving "right minus left", which matches $\partial Q/\partial x$ with a plus sign. That asymmetry is the whole reason the integrand is $Q_x - P_y$ and not $Q_x + P_y$.

---

### Example 1 — A triangle: three line integrals become one double integral

Evaluate $\displaystyle\int_C x^4\,dx + xy\,dy$, where $C$ is the triangular curve made of the line segments from $(0,0)$ to $(1,0)$, from $(1,0)$ to $(0,1)$, and from $(0,1)$ to $(0,0)$.

*Solution.* Done directly (Section 16.2) this needs three parametrizations and three integrals, one per side. Green's Theorem is quicker. The triangle $D$ is a simple region and the vertices are visited counterclockwise, so $C$ is positively oriented (Figure 4).

> **Figure 4 — The triangle of Example 1.** The shaded triangle $D$ with vertices $(0,0)$, $(1,0)$, $(0,1)$. Its hypotenuse is the line $y = 1 - x$. Arrows on the boundary $C$ run counterclockwise: right along the $x$-axis, up-left along the hypotenuse, down the $y$-axis.

```plot
{ "title": "Figure 4 — triangle D, boundary C counterclockwise", "width": 380, "height": 340,
  "xRange": [-0.2, 1.3], "yRange": [-0.2, 1.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0,0],[1,0],[0,1]], "color": "#f0a040", "opacity": 0.3}],
  "curves": [{"param": {"x": "t", "y": "0"}, "t": [0, 1], "color": "#b04a2f", "arrow": true},
             {"param": {"x": "1 - t", "y": "t"}, "t": [0, 1], "color": "#b04a2f", "arrow": true},
             {"param": {"x": "0", "y": "1 - t"}, "t": [0, 1], "color": "#b04a2f", "arrow": true}],
  "points": [{"x": 0, "y": 0, "label": "(0, 0)"}, {"x": 1, "y": 0, "label": "(1, 0)"}, {"x": 0, "y": 1, "label": "(0, 1)"}],
  "annotations": [{"x": 0.3, "y": 0.3, "text": "D"}, {"x": 0.75, "y": 0.45, "text": "y = 1 − x"}, {"x": 0.6, "y": 0.6, "text": "C", "color": "#b04a2f"}] }
```

Take $P(x,y) = x^4$ and $Q(x,y) = xy$. Then $\partial Q/\partial x = y$ and $\partial P/\partial y = 0$, and describing $D$ as $0 \le x \le 1$, $0 \le y \le 1 - x$:

$$\int_C x^4\,dx + xy\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA = \int_0^1 \int_0^{1-x} (y - 0)\,dy\,dx$$

$$= \int_0^1 \Bigl[\tfrac12 y^2\Bigr]_{y=0}^{y=1-x} dx = \tfrac12 \int_0^1 (1-x)^2\,dx = -\tfrac16 (1-x)^3\Big]_0^1 = \tfrac16.$$

Notice that $x^4$ disappeared entirely: a term in $P$ that depends only on $x$ (or a term in $Q$ that depends only on $y$) contributes nothing to $Q_x - P_y$. That is the first thing to look for when a problem hands you an ugly integrand like $e^{\sin x}\,dx$ or $\cos(y^2)\,dy$.

### Example 2 — A disk, and terms that vanish

Evaluate $\displaystyle\oint_C (3y - e^{\sin x})\,dx + \bigl(7x + \sqrt{y^4 + 1}\,\bigr)\,dy$, where $C$ is the circle $x^2 + y^2 = 9$.

*Solution.* Here $P = 3y - e^{\sin x}$ and $Q = 7x + \sqrt{y^4+1}$. Parametrizing the circle and integrating $e^{\sin x}$ or $\sqrt{y^4+1}$ directly would be hopeless. But the $\oint$ tells you the circle is traversed counterclockwise, and $P$, $Q$ have continuous partial derivatives everywhere, so Green's Theorem applies on the disk $D: x^2 + y^2 \le 9$. Then switch to polar coordinates:

$$\oint_C (3y - e^{\sin x})\,dx + \bigl(7x + \sqrt{y^4+1}\,\bigr)\,dy = \iint_D \left[\frac{\partial}{\partial x}\bigl(7x + \sqrt{y^4+1}\,\bigr) - \frac{\partial}{\partial y}\bigl(3y - e^{\sin x}\bigr)\right] dA$$

$$= \int_0^{2\pi}\int_0^3 (7 - 3)\,r\,dr\,d\theta = 4\int_0^{2\pi} d\theta \int_0^3 r\,dr = 4 \cdot 2\pi \cdot \tfrac92 = 36\pi.$$

**Shortcut.** Since the integrand is the constant $4$, the double integral is just $4 \times \text{area}(D)$:
$$\iint_D 4\,dA = 4 \cdot \pi (3)^2 = 36\pi.$$
Whenever $Q_x - P_y$ is a constant $k$, the line integral is $k$ times the enclosed area. That observation is exactly what leads to the area formulas in Unit 2.

---

*End of Unit 1 of Section 16.4. Unit 2 runs Green's Theorem in reverse to compute areas (Example 3), extends it to unions of simple regions and to regions with holes (Examples 4–5), and sketches the proof of Theorem 16.3.6.*
