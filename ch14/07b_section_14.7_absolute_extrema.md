# Section 14.7 — Maximum and Minimum Values: Absolute Extrema on Closed, Bounded Sets

*Covers pp. 928–930 of the book (PDF pp. 956–958). The two-variable Extreme Value Theorem, the closed-set version of the Closed Interval Method, and the proof of part (a) of the Second Derivatives Test. Theorems 8 and 9, Example 7, Figures 11–13, Equation 10.*

---

## Absolute maximum and minimum values

Recall the one-variable story from Section 4.1. The **Extreme Value Theorem** promises that a function continuous on a closed interval $[a, b]$ attains both an absolute maximum and an absolute minimum, and the **Closed Interval Method** finds them: evaluate $f$ at the critical numbers inside the interval *and* at the endpoints $a$ and $b$, then pick the biggest and smallest values.

In the plane, the role of "closed interval" is played by a set that is closed and bounded, and the role of "the two endpoints" is played by an entire boundary curve. That last change is what makes these problems longer: the boundary is no longer two numbers to plug in but a curve on which you must solve a one-variable optimization problem.

**Boundary point.** A point $(a, b)$ is a *boundary point* of a set $D$ in $\mathbb R^2$ if every disk centred at $(a, b)$ contains both points of $D$ and points not in $D$.

**Closed set.** A set in $\mathbb R^2$ is **closed** if it contains all of its boundary points, just as $[a, b]$ contains its endpoints. For example, the disk
$$D = \{(x, y) \mid x^2 + y^2 \le 1\},$$
consisting of all points on and inside the unit circle, is closed: its boundary points are the points of the circle $x^2 + y^2 = 1$, and they all belong to $D$. Remove even a single point of that circle and the set is no longer closed.

> **Figure 11 — Closed sets and sets that are not closed.** (a) Top row: a shaded disk and a shaded square, each drawn with a solid boundary, meaning the boundary belongs to the set. (b) Bottom row: the same shapes with dashed boundaries, meaning some or all of the boundary is missing, so the sets are not closed.

```plot
{ "title": "Figure 11 — (a) closed sets; (b) sets that are not closed", "width": 420, "height": 380,
  "xRange": [-3.2, 3.2], "yRange": [-4.6, 1.6], "xStep": 10, "yStep": 10,
  "fills": [{"fn": "sqrt(max(0, 1-(x+1.5)^2))", "fn2": "-sqrt(max(0, 1-(x+1.5)^2))", "domain": [-2.5, -0.5]},
            {"polygon": [[0.5, -1], [2.5, -1], [2.5, 1], [0.5, 1]]},
            {"fn": "-3 + sqrt(max(0, 1-(x+1.5)^2))", "fn2": "-3 - sqrt(max(0, 1-(x+1.5)^2))", "domain": [-2.5, -0.5]},
            {"polygon": [[0.5, -4], [2.5, -4], [2.5, -2], [0.5, -2]]}],
  "curves": [{"param": {"x": "-1.5 + cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
             {"data": [[0.5, -1], [2.5, -1], [2.5, 1], [0.5, 1], [0.5, -1]], "mode": "line", "color": "#1f6fb2"},
             {"param": {"x": "-1.5 + cos(t)", "y": "-3 + sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "dash": "5 4"},
             {"data": [[0.5, -4], [2.5, -4], [2.5, -2], [0.5, -2], [0.5, -4]], "mode": "line", "color": "#1f6fb2", "dash": "5 4"}],
  "annotations": [{"x": 0, "y": 1.35, "text": "(a) closed sets"}, {"x": 0, "y": -1.6, "text": "(b) sets that are not closed"}] }
```

**Bounded set.** A set in $\mathbb R^2$ is **bounded** if it fits inside some disk, i.e. it has finite extent. A half-plane or the whole first quadrant is closed but not bounded.

> **Theorem 8 (Extreme Value Theorem for functions of two variables).** If $f$ is continuous on a closed, bounded set $D$ in $\mathbb R^2$, then $f$ attains an absolute maximum value $f(x_1, y_1)$ and an absolute minimum value $f(x_2, y_2)$ at some points $(x_1, y_1)$ and $(x_2, y_2)$ of $D$.

Here $(x_1, y_1)$ is a point where the largest value is reached and $(x_2, y_2)$ one where the smallest is reached; the theorem guarantees they exist but does not say where they are. All three hypotheses matter. On the open disk $x^2 + y^2 < 1$ the function $x$ has no maximum (closedness fails); on the whole plane $x + y$ has none (boundedness fails).

Where can these guaranteed extremes be? If $(x_1, y_1)$ lies inside $D$ (not on the boundary), it is a local extremum, so by Theorem 2 it is a critical point. Otherwise it lies on the boundary. That gives the recipe:

> **(9) Closed set method.** To find the absolute maximum and minimum values of a continuous function $f$ on a closed, bounded set $D$:
> 1. Find the values of $f$ at the critical points of $f$ in $D$.
> 2. Find the extreme values of $f$ on the boundary of $D$.
> 3. The largest value from steps 1 and 2 is the absolute maximum value; the smallest is the absolute minimum value.

Practical advice for step 2: break the boundary into pieces (sides of a rectangle or triangle, arcs of a circle), parametrize each piece by one variable, and run the Chapter 4 Closed Interval Method on each piece, *including the corner points* where pieces meet. No Second Derivatives Test is needed anywhere in this method: you are just comparing a finite list of values.

### Example 7 — Extremes on a rectangle

Find the absolute maximum and minimum values of $f(x, y) = x^2 - 2xy + 2y$ on the rectangle $D = \{(x, y) \mid 0 \le x \le 3,\ 0 \le y \le 2\}$.

*Solution.* $f$ is a polynomial, hence continuous, and $D$ is closed and bounded, so Theorem 8 guarantees both extremes exist.

**Step 1: interior critical points.**
$$f_x = 2x - 2y = 0, \qquad f_y = -2x + 2 = 0.$$
The second gives $x = 1$, then the first gives $y = 1$. The only critical point is $(1, 1)$ (it lies in $D$), and $f(1, 1) = 1 - 2 + 2 = 1$.

**Step 2: the boundary.** It consists of the four segments $L_1, L_2, L_3, L_4$ of Figure 12.

> **Figure 12 — The rectangle $D$ and its four sides.** The shaded rectangle with corners $(0, 0)$, $(3, 0)$, $(3, 2)$, $(0, 2)$; $L_1$ is the bottom side, $L_2$ the right side, $L_3$ the top side, $L_4$ the left side. The point $(2, 2)$ on the top side is marked.

```plot
{ "title": "Figure 12 — The rectangle D = [0, 3] × [0, 2]", "width": 420, "height": 320,
  "xRange": [-0.6, 3.8], "yRange": [-0.6, 2.8], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0, 0], [3, 0], [3, 2], [0, 2]], "color": "#e8a33d", "opacity": 0.35}],
  "curves": [{"data": [[0, 0], [3, 0], [3, 2], [0, 2], [0, 0]], "mode": "line", "color": "#c06a1a"}],
  "points": [{"x": 0, "y": 0, "label": "(0, 0)"}, {"x": 3, "y": 0, "label": "(3, 0)"}, {"x": 3, "y": 2, "label": "(3, 2)"},
             {"x": 0, "y": 2, "label": "(0, 2)"}, {"x": 2, "y": 2, "label": "(2, 2)"}],
  "annotations": [{"x": 1.5, "y": -0.25, "text": "L₁"}, {"x": 3.25, "y": 1, "text": "L₂"}, {"x": 1, "y": 2.25, "text": "L₃"}, {"x": -0.3, "y": 1, "text": "L₄"}] }
```

- On $L_1$: $y = 0$, so $f(x, 0) = x^2$ for $0 \le x \le 3$. This increases in $x$: minimum $f(0, 0) = 0$, maximum $f(3, 0) = 9$.
- On $L_2$: $x = 3$, so $f(3, y) = 9 - 6y + 2y = 9 - 4y$ for $0 \le y \le 2$. This decreases in $y$: maximum $f(3, 0) = 9$, minimum $f(3, 2) = 1$.
- On $L_3$: $y = 2$, so $f(x, 2) = x^2 - 4x + 4 = (x - 2)^2$ for $0 \le x \le 3$. Minimum $f(2, 2) = 0$ (an interior point of the side, which you would miss by checking corners only), maximum $f(0, 2) = 4$.
- On $L_4$: $x = 0$, so $f(0, y) = 2y$ for $0 \le y \le 2$: maximum $f(0, 2) = 4$, minimum $f(0, 0) = 0$.

So on the whole boundary the smallest value is $0$ and the largest is $9$.

**Step 3: compare.** The candidates are $1$ (interior) and $0$, $9$ (boundary). The absolute maximum of $f$ on $D$ is $f(3, 0) = 9$; the absolute minimum is $f(0, 0) = f(2, 2) = 0$, attained at two points. Notice that the interior critical point produced neither extreme: that is common, and is exactly why step 2 cannot be skipped.

> **Figure 13 — $f(x, y) = x^2 - 2xy + 2y$ over the rectangle $D$.** The surface above $0 \le x \le 3$, $0 \le y \le 2$, with the rectangle $D$ and its sides $L_1$, $L_2$ drawn in the base plane. The surface is highest (height 9) above the corner $(3, 0)$ and touches height 0 above $(0, 0)$ and $(2, 2)$.

```plot
{ "type": "3d", "title": "Figure 13 — f(x, y) = x² − 2xy + 2y on D", "width": 460, "height": 380,
  "box": {"x": [0, 3], "y": [0, 2], "z": [0, 9]},
  "surfaces": [{"fn": "x*x - 2*x*y + 2*y", "x": [0, 3], "y": [0, 2], "grid": 26}],
  "points3d": [{"at": [3, 0, 9], "label": "max 9"}, {"at": [0, 0, 0], "label": "min 0"}, {"at": [2, 2, 0], "label": "min 0"}] }
```

---

## Proof of the Second Derivatives Test, part (a)

Stewart closes the section by proving case (a); case (b) works the same way with the inequalities reversed.

*Idea.* Show that the surface is concave upward along *every* vertical slice through the critical point. Then it lies above its (horizontal) tangent plane nearby, which is what a local minimum means.

*Proof.* Let $\mathbf u = \langle h, k\rangle$ be a unit vector, so $h$ and $k$ are its components in the $x$- and $y$-directions. By Theorem 14.6.3 the directional derivative of $f$ in direction $\mathbf u$ is
$$D_{\mathbf u} f = f_x h + f_y k.$$
Apply the same theorem to the function $D_{\mathbf u} f$ to get the second directional derivative:
$$D_{\mathbf u}^2 f = D_{\mathbf u}(D_{\mathbf u} f) = \frac{\partial}{\partial x}(D_{\mathbf u} f)\,h + \frac{\partial}{\partial y}(D_{\mathbf u} f)\,k$$
$$= (f_{xx}h + f_{yx}k)h + (f_{xy}h + f_{yy}k)k = f_{xx}h^2 + 2f_{xy}hk + f_{yy}k^2,$$
using Clairaut's Theorem ($f_{yx} = f_{xy}$) in the last step. This is a quadratic form in $h, k$. Completing the square (valid when $f_{xx} \ne 0$):

$$\text{(10)} \qquad D_{\mathbf u}^2 f = f_{xx}\left(h + \frac{f_{xy}}{f_{xx}}\,k\right)^2 + \frac{k^2}{f_{xx}}\left(f_{xx}f_{yy} - f_{xy}^2\right).$$

(Expand it to check: the cross term $f_{xx}\cdot 2\frac{f_{xy}}{f_{xx}}hk = 2f_{xy}hk$, and the $k^2$ terms combine to $\frac{f_{xy}^2}{f_{xx}}k^2 + f_{yy}k^2 - \frac{f_{xy}^2}{f_{xx}}k^2 = f_{yy}k^2$.)

We are given $f_{xx}(a, b) > 0$ and $D(a, b) > 0$. Because $f_{xx}$ and $D = f_{xx}f_{yy} - f_{xy}^2$ are continuous, they stay positive on some disk $B$ centred at $(a, b)$ with radius $\delta > 0$. On $B$, both terms of (10) are $\ge 0$, and they cannot both be zero (if $k = 0$ then $h = \pm1$ and the first term is $f_{xx} > 0$). So $D_{\mathbf u}^2 f(x, y) > 0$ throughout $B$.

Now let $C$ be the curve where the graph of $f$ meets the vertical plane through $P(a, b, f(a, b))$ in the direction of $\mathbf u$. Its second derivative along the slice is $D_{\mathbf u}^2 f > 0$, so $C$ is concave upward over an interval of length $2\delta$ centred at $P$. Since this holds for every direction $\mathbf u$, the part of the graph above $B$ lies above the horizontal tangent plane at $P$. That is, $f(x, y) \ge f(a, b)$ for all $(x, y)$ in $B$, so $f(a, b)$ is a local minimum. $\blacksquare$

**Why the proof is worth knowing.** It explains the test: $D > 0$ and $f_{xx} > 0$ is precisely the condition that the quadratic form $f_{xx}h^2 + 2f_{xy}hk + f_{yy}k^2$ is positive for every nonzero direction (a *positive definite* Hessian). The same idea extends to $n$ variables, where one checks that the Hessian matrix is positive definite; that is the standard second-order condition in econometrics and machine learning. The Discovery Project after the exercises reaches the same conclusion from the quadratic Taylor approximation.

---

*End of Unit 2 of Section 14.7. Unit 3 gives the exercises.*
