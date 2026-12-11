# Section 15.1 — The Midpoint Rule, Average Value, and Properties

*Covers pp. 955–958 of the book (PDF pp. 983–986). This unit turns the double Riemann sum into a practical estimator (the Midpoint Rule), uses it to define and estimate the average value of a function over a rectangle, and lists the three basic properties of double integrals. Examples 3–4.*

---

## The Midpoint Rule

Every numerical rule you met for single integrals in Section 7.7 — Midpoint, Trapezoidal, Simpson's — has a two-variable version. Stewart treats only the Midpoint Rule, because it is nothing more than a double Riemann sum with a smart choice of sample point: the **center** of each subrectangle.

Write $\bar{x}_i$ for the midpoint of $[x_{i-1}, x_i]$ and $\bar{y}_j$ for the midpoint of $[y_{j-1}, y_j]$; then $(\bar{x}_i, \bar{y}_j)$ is the center of $R_{ij}$.

> **Midpoint Rule for Double Integrals.**
> $$\iint_R f(x, y)\,dA \approx \sum_{i=1}^{m} \sum_{j=1}^{n} f(\bar{x}_i, \bar{y}_j)\,\Delta A$$
> where $\bar{x}_i$ is the midpoint of $[x_{i-1}, x_i]$ and $\bar{y}_j$ is the midpoint of $[y_{j-1}, y_j]$.

Variables: $R$ is the rectangle, cut into $m$ columns (in $x$) and $n$ rows (in $y$); $R_{ij}$ is the subrectangle in column $i$ and row $j$; $\Delta A = \Delta x\,\Delta y$ is its area, where $\Delta x = (b-a)/m$ and $\Delta y = (d-c)/n$; $\bar{x}_i = \tfrac12(x_{i-1} + x_i)$ and $\bar{y}_j = \tfrac12(y_{j-1} + y_j)$.

Why the center? Over a small subrectangle a smooth $f$ is nearly a plane, and for a plane the value at the center is *exactly* the average over the subrectangle — the tilt overshoots on one side and undershoots on the other by the same amount. So the midpoint sum's error comes only from curvature, and it shrinks like the **square** of the mesh width. Corner sums (Example 1) only shrink like the first power. You will see that difference in the table after Example 3.

### Example 3 — The Midpoint Rule with four subrectangles

Use the Midpoint Rule with $m = n = 2$ to estimate $\displaystyle\iint_R (x - 3y^2)\,dA$, where $R = \{(x, y) \mid 0 \le x \le 2,\ 1 \le y \le 2\}$.

*Solution.* Here $f(x, y) = x - 3y^2$. With $m = 2$, $[0, 2]$ splits into $[0, 1]$ and $[1, 2]$, so

$$\bar{x}_1 = \tfrac12, \qquad \bar{x}_2 = \tfrac32 .$$

With $n = 2$, $[1, 2]$ splits into $[1, \tfrac32]$ and $[\tfrac32, 2]$, so

$$\bar{y}_1 = \tfrac54, \qquad \bar{y}_2 = \tfrac74 .$$

Each subrectangle is $1$ wide and $\tfrac12$ tall, so $\Delta A = \tfrac12$. The four centers are shown in Figure 10. Now evaluate $f$ at each center, keeping sixteenths so the fractions add easily ($3y^2$ at $y = \tfrac54$ is $\tfrac{75}{16}$; at $y = \tfrac74$ it is $\tfrac{147}{16}$; and $\tfrac12 = \tfrac{8}{16}$, $\tfrac32 = \tfrac{24}{16}$):

$$\begin{aligned}
\iint_R (x - 3y^2)\,dA &\approx \sum_{i=1}^{2}\sum_{j=1}^{2} f(\bar{x}_i, \bar{y}_j)\,\Delta A \\
&= f(\bar{x}_1, \bar{y}_1)\,\Delta A + f(\bar{x}_1, \bar{y}_2)\,\Delta A + f(\bar{x}_2, \bar{y}_1)\,\Delta A + f(\bar{x}_2, \bar{y}_2)\,\Delta A \\
&= f\!\left(\tfrac12, \tfrac54\right)\Delta A + f\!\left(\tfrac12, \tfrac74\right)\Delta A + f\!\left(\tfrac32, \tfrac54\right)\Delta A + f\!\left(\tfrac32, \tfrac74\right)\Delta A \\
&= \left(-\tfrac{67}{16}\right)\tfrac12 + \left(-\tfrac{139}{16}\right)\tfrac12 + \left(-\tfrac{51}{16}\right)\tfrac12 + \left(-\tfrac{123}{16}\right)\tfrac12 \\
&= -\tfrac{380}{32} = -\tfrac{95}{8} = -11.875
\end{aligned}$$

Thus

$$\iint_R (x - 3y^2)\,dA \approx -11.875$$

> **Figure 10 — Midpoints for Example 3.** The rectangle $0 \le x \le 2$, $1 \le y \le 2$ (shaded) divided by $x = 1$ and $y = \tfrac32$ into $R_{11}$, $R_{21}$ (bottom row) and $R_{12}$, $R_{22}$ (top row). A dot marks the center of each: $(\tfrac12, \tfrac54)$, $(\tfrac32, \tfrac54)$, $(\tfrac12, \tfrac74)$, $(\tfrac32, \tfrac74)$. The corner $(2, 2)$ is labelled; the $y$-axis is marked at $1$, $\tfrac32$, $2$.

```plot
{ "title": "Figure 10 — Centers of the four subrectangles of [0, 2] × [1, 2]", "width": 380, "height": 300,
  "xRange": [-0.3, 2.6], "yRange": [-0.2, 2.5], "xStep": 1, "yStep": 0.5, "xLabel": "x", "yLabel": "y",
  "fills": [{"polygon": [[0,1],[2,1],[2,2],[0,2]], "color": "#f2b77a", "opacity": 0.35}],
  "curves": [{"data": [[0,1],[2,1],[2,2],[0,2],[0,1]], "mode": "line", "color": "#c06000"},
             {"data": [[1,1],[1,2]], "mode": "line", "color": "#c06000"}, {"data": [[0,1.5],[2,1.5]], "mode": "line", "color": "#c06000"},
             {"data": [[1,0],[1,1]], "mode": "line", "color": "#999"}, {"data": [[2,0],[2,1]], "mode": "line", "color": "#999"}],
  "points": [{"x": 0.5, "y": 1.25, "label": "R₁₁"}, {"x": 1.5, "y": 1.25, "label": "R₂₁"}, {"x": 0.5, "y": 1.75, "label": "R₁₂"}, {"x": 1.5, "y": 1.75, "label": "R₂₂"},
             {"x": 2, "y": 2, "style": "open", "label": "(2, 2)"}] }
```

> **Note.** Section 15.2 develops an efficient way to compute double integrals exactly, and it will show that the exact value here is $-12$. Notice that this integral is **not** a volume: the integrand $x - 3y^2$ is negative everywhere on $R$ (since $x \le 2 < 3 \le 3y^2$), and the "volume" interpretation is only valid for positive integrands. (Examples 2 and 3 of Section 15.2 show how to read integrals of sign-changing functions as differences of volumes.) If you keep quartering each subrectangle of Figure 10 — 1, 4, 16, ... pieces — the Midpoint Rule estimates march toward $-12$:

**Table — Midpoint Rule approximations for Example 3**

| Number of subrectangles | Midpoint Rule approximation |
|---|---|
| 1 | $-11.5000$ |
| 4 | $-11.8750$ |
| 16 | $-11.9687$ |
| 64 | $-11.9922$ |
| 256 | $-11.9980$ |
| 1024 | $-11.9995$ |

Look at the errors: $0.5,\ 0.125,\ 0.031,\ 0.0078,\ 0.0020,\ 0.0005$. Each step halves the mesh width and cuts the error by a factor of **4** — the square-of-the-width behaviour promised above. Compare Figure 8 in the previous unit, where corner sums only halved their error per step. Here you can even see the exact pattern: with $n$ divisions on each side the estimate is $-12 + \dfrac{1}{2n^2}$, where $n$ is the number of subintervals of each of $[0,2]$ and $[1,2]$ (so there are $n^2$ subrectangles). The reason: midpoints integrate the linear part $x$ exactly, and on each $y$-subinterval of width $h = 1/n$ the midpoint value of $y^2$ misses $\int y^2\,dy$ by exactly $h^3/12$; multiplying by $-3$, by the $x$-length $2$, and by the $n$ subintervals puts the estimate $3\cdot 2\cdot n \cdot \tfrac{1}{12n^3} = \tfrac{1}{2n^2}$ above the true value.

---

## Average Value

Recall from Section 6.5 that the average value of a one-variable function $f$ on $[a, b]$ is

$$f_{\text{ave}} = \frac{1}{b - a}\int_a^b f(x)\,dx$$

(the total "area" under $f$ divided by the length $b - a$ of the interval). Two variables work the same way, with length replaced by area:

> **Definition — Average value over a rectangle.**
> $$f_{\text{ave}} = \frac{1}{A(R)} \iint_R f(x, y)\,dA$$
> where $A(R)$ is the area of $R$.

Variables: $f_{\text{ave}}$ is the average value; $A(R) = (b - a)(d - c)$ is the area of $R = [a,b]\times[c,d]$; the double integral is the total of $f$ over $R$. Think of it as the continuous version of "add up all the values and divide by how many there are": the integral adds, the area counts.

If $f(x, y) \ge 0$, rewrite the definition as

$$A(R) \times f_{\text{ave}} = \iint_R f(x, y)\,dA$$

The left side is the volume of a box with base $R$ and height $f_{\text{ave}}$; the right side is the volume under the graph. So **the flat box of height $f_{\text{ave}}$ holds exactly as much as the solid under the surface**. Stewart's image: if $z = f(x, y)$ is a mountainous landscape and you slice the peaks off at height $f_{\text{ave}}$, the removed rock exactly fills the valleys and leaves a perfectly flat plain (Figure 11).

> **Figure 11 — Leveling a landscape.** A bumpy brown surface (mountains) rising out of a translucent blue box. The flat top of the box is at height $f_{\text{ave}}$: the parts of the mountains sticking out above it have exactly the volume of the empty "valley" space inside the box below it.

```plot
{ "type": "3d", "title": "Figure 11 — The mountains above the level f_ave fill the valleys below it", "width": 460, "height": 380,
  "box": {"x": [0, 4], "y": [0, 4], "z": [0, 3]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "1 + 1.6*exp(-1.5*((x-1.2)^2 + (y-2.6)^2)) + 1.2*exp(-2*((x-2.8)^2 + (y-1.4)^2)) + 0.8*exp(-3*((x-2.6)^2 + (y-3.2)^2))", "x": [0, 4], "y": [0, 4], "grid": 34, "color": "#b08a4a"},
               {"fn": "1.38", "x": [0, 4], "y": [0, 4], "grid": 4, "color": "#5b8fd1", "opacity": 0.4}] }
```

For a statistician this is the familiar fact that the mean is the level at which the positive and negative deviations cancel: $\iint_R \big(f(x,y) - f_{\text{ave}}\big)\,dA = 0$.

### Example 4 — Average snowfall in Colorado from a contour map

The contour map in Figure 12 shows how many inches of snow fell across Colorado on December 20 and 21, 2006. Treat the state as a rectangle 388 mi from west to east and 276 mi from south to north. Estimate the average snowfall over the whole state for those two days.

> **Figure 12 — Snowfall contour map.** A colored contour map of Colorado (a rectangle). Contours are labelled in inches: low values (0, 4, 8, 12) near the edges, especially the east and the southwest corner; two high-snowfall cores in the west-central part of the state, with contours climbing through 16, 20, 24, 28, 32, 36 to 40 and 44 in the deepest (purple) pockets — one in the upper middle, one in the center; values of 12–20 cover much of the north and east. (A data map: not reproducible as a function plot.)

*Solution.* Put the origin at the **southwest corner** of the state. Then $0 \le x \le 388$ and $0 \le y \le 276$, and $f(x, y)$ is the snowfall (in inches) at the point $x$ miles east and $y$ miles north of the origin. With $R$ the rectangle representing Colorado, the average snowfall for December 20–21 was

$$f_{\text{ave}} = \frac{1}{A(R)}\iint_R f(x, y)\,dA$$

where $A(R) = 388 \cdot 276$ square miles.

We cannot integrate a contour map symbolically, so estimate the integral with the **Midpoint Rule, $m = n = 4$**: cut $R$ into 16 equal subrectangles (Figure 13). Each has area

$$\Delta A = \tfrac{1}{16}(388)(276) = 6693\ \text{mi}^2$$

Read an estimate of $f$ at the center of each subrectangle from the contour map — interpolating between the two contours that bracket the dot — and add:

$$\begin{aligned}
\iint_R f(x, y)\,dA &\approx \sum_{i=1}^{4}\sum_{j=1}^{4} f(\bar{x}_i, \bar{y}_j)\,\Delta A \\
&\approx \Delta A\,[\,0 + 15 + 8 + 7 + 2 + 25 + 18.5 + 11 \\
&\qquad\quad + 4.5 + 28 + 17 + 13.5 + 12 + 15 + 17.5 + 13\,] \\
&= (6693)(207)
\end{aligned}$$

Therefore

$$f_{\text{ave}} \approx \frac{(6693)(207)}{(388)(276)} \approx 12.9$$

So on December 20–21, 2006, Colorado received about **13 inches** of snow on average.

Two remarks. First, the $\Delta A$ cancels: $f_{\text{ave}} \approx \frac{\Delta A \sum f}{16\,\Delta A} = \frac{207}{16}$. *The Midpoint-Rule estimate of an average value is just the plain average of the 16 sampled readings* — which is how you will do Exercises 9(b) and 10 quickly. Second, the readings are judgement calls; a different reader might get 12.5 or 13.4. With data on a coarse grid, the sampling error usually dwarfs the rounding, so report "about 13 inches," not "12.94."

> **Figure 13 — The 4 × 4 Midpoint grid on the snowfall map.** The contour map of Figure 12 placed on axes with $0 \le x \le 388$ and $0 \le y \le 276$, cut by three vertical and three horizontal lines into 16 equal subrectangles, with a black dot at the center of each. The plot shows the grid, the centers, and the snowfall reading Stewart takes at each center (the order of the bracketed sum: column by column from west to east, each column from south to north).

```plot
{ "title": "Figure 13 — Midpoint grid (m = n = 4) with Stewart's readings, in inches", "width": 520, "height": 380,
  "xRange": [0, 400], "yRange": [0, 290], "xStep": 97, "yStep": 69, "xLabel": "x (mi east)", "yLabel": "y (mi north)",
  "fills": [{"polygon": [[0,0],[388,0],[388,276],[0,276]], "color": "#7fb6d8", "opacity": 0.18}],
  "curves": [{"data": [[0,0],[388,0],[388,276],[0,276],[0,0]], "mode": "line", "color": "#000"},
             {"data": [[97,0],[97,276]], "mode": "line", "color": "#000"}, {"data": [[194,0],[194,276]], "mode": "line", "color": "#000"}, {"data": [[291,0],[291,276]], "mode": "line", "color": "#000"},
             {"data": [[0,69],[388,69]], "mode": "line", "color": "#000"}, {"data": [[0,138],[388,138]], "mode": "line", "color": "#000"}, {"data": [[0,207],[388,207]], "mode": "line", "color": "#000"}],
  "points": [{"x": 48.5, "y": 34.5, "label": "0"}, {"x": 48.5, "y": 103.5, "label": "15"}, {"x": 48.5, "y": 172.5, "label": "8"}, {"x": 48.5, "y": 241.5, "label": "7"},
             {"x": 145.5, "y": 34.5, "label": "2"}, {"x": 145.5, "y": 103.5, "label": "25"}, {"x": 145.5, "y": 172.5, "label": "18.5"}, {"x": 145.5, "y": 241.5, "label": "11"},
             {"x": 242.5, "y": 34.5, "label": "4.5"}, {"x": 242.5, "y": 103.5, "label": "28"}, {"x": 242.5, "y": 172.5, "label": "17"}, {"x": 242.5, "y": 241.5, "label": "13.5"},
             {"x": 339.5, "y": 34.5, "label": "12"}, {"x": 339.5, "y": 103.5, "label": "15"}, {"x": 339.5, "y": 172.5, "label": "17.5"}, {"x": 339.5, "y": 241.5, "label": "13"}] }
```

---

## Properties of Double Integrals

These three properties are proved exactly as their one-variable cousins in Section 5.2, and we assume every integral written down exists. Properties 7 and 8 together are called the **linearity** of the integral.

> **Property 7 (sum rule).**
> $$\iint_R \big[f(x, y) + g(x, y)\big]\,dA = \iint_R f(x, y)\,dA + \iint_R g(x, y)\,dA$$

> **Property 8 (constant multiple rule).**
> $$\iint_R c\,f(x, y)\,dA = c \iint_R f(x, y)\,dA \qquad \text{where } c \text{ is a constant}$$

> **Property 9 (comparison).** If $f(x, y) \ge g(x, y)$ for all $(x, y)$ in $R$, then
> $$\iint_R f(x, y)\,dA \ge \iint_R g(x, y)\,dA$$

Here $f$ and $g$ are integrable functions on the rectangle $R$ and $c$ is any real constant.

> **Note (margin).** Double integrals behave this way because the double sums that define them behave this way.

That margin note is the whole proof. For Property 7: the Riemann sum of $f + g$ is the Riemann sum of $f$ plus that of $g$ (same subrectangles, same sample points), and the limit of a sum is the sum of the limits. For 8: pull $c$ out of every term. For 9: each term $f(x_{ij}^*, y_{ij}^*)\,\Delta A$ is at least $g(x_{ij}^*, y_{ij}^*)\,\Delta A$, so the sums compare, and inequalities survive limits.

How you will use them:

- **Linearity** lets you split $\iint_R (x - 3y^2)\,dA$ into $\iint_R x\,dA - 3\iint_R y^2\,dA$ and handle each piece separately. In probability, it is linearity of expectation: $E[X + Y] = E[X] + E[Y]$ is Property 7 applied to a joint density.
- **Comparison** gives quick bounds without computing anything. Combine it with $\iint_R k\,dA = k\,A(R)$ (Exercise 17): if $m \le f(x,y) \le M$ on $R$, then
$$m\,A(R) \le \iint_R f(x, y)\,dA \le M\,A(R),$$
where $m$ and $M$ are a lower and an upper bound for $f$ on $R$ and $A(R)$ is its area. Exercise 18 is exactly this estimate. It is also a sanity check on any answer: in Example 3 the integrand $x - 3y^2$ lies between $0 - 3(2)^2 = -12$ and $2 - 3(1)^2 = -1$ on a rectangle of area $A(R) = 2 \cdot 1 = 2$, so the integral must lie in $[-24, -2]$. Both the estimate $-11.875$ and the exact $-12$ pass.

---

*End of Unit 2 of Section 15.1. Unit 3 gives Exercises 1–18.*
