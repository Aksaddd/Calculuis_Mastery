# Section 15.1 — Exercises

*Covers pp. 958–959 of the book (PDF pp. 986–987). Full set: Exercises 1–18. Stewart's numbering and grouping are kept exactly; the statements are given in my own words with every number, function, region and data value as in the book.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

Notation reminder for the whole set: $R_{ij}$ is the subrectangle in column $i$ (counting along $x$) and row $j$ (counting along $y$); $\Delta A = \Delta x\,\Delta y$; "Midpoint Rule" means sampling $f$ at the center $(\bar{x}_i, \bar{y}_j)$ of every $R_{ij}$.

---

## Riemann sums and the Midpoint Rule (Exercises 1–10)

**1.** `[HINT]` (a) The solid lies under the surface $z = xy$ and over the rectangle
$$R = \{(x, y) \mid 0 \le x \le 6,\ 0 \le y \le 4\}.$$
Estimate its volume by a Riemann sum with $m = 3$ and $n = 2$, sampling at the upper right corner of each subrectangle.
(b) Now estimate the same volume with the Midpoint Rule.

**2.** Let $R = [-1, 3] \times [0, 2]$. Estimate $\displaystyle\iint_R (y^2 - 2x^2)\,dA$ with a Riemann sum using $m = 4$, $n = 2$, sampling at the upper left corner of each subrectangle.

**3.** (a) Let $R = [0, \pi] \times [0, \pi]$. Estimate $\displaystyle\iint_R \sin(x + y)\,dA$ with a Riemann sum using $m = n = 2$ and lower left corners as sample points.
(b) Estimate the integral of part (a) with the Midpoint Rule.

**4.** (a) The solid lies below $z = x + 2y^2$ and above $R = [0, 2] \times [0, 4]$. Estimate its volume with a Riemann sum, $m = n = 2$, sampling at lower right corners.
(b) Estimate the volume from part (a) with the Midpoint Rule.

**5.** The table gives values of a function $f(x, y)$ on $R = [1, 3] \times [0, 4]$.
(a) Use the Midpoint Rule with $m = n = 2$ to estimate $\displaystyle\iint_R f(x, y)\,dA$.
(b) Estimate the same double integral with $m = n = 4$, this time sampling at the point of each subrectangle that is farthest from the origin.

**Table — Values of f(x, y) (rows: x; columns: y)**

| $x \backslash y$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 1.0 | 2 | 0 | −3 | −6 | −5 |
| 1.5 | 3 | 1 | −4 | −8 | −6 |
| 2.0 | 4 | 3 | 0 | −5 | −8 |
| 2.5 | 5 | 5 | 3 | −1 | −4 |
| 3.0 | 7 | 8 | 6 | 3 | 0 |

**6.** A rectangular swimming pool, 20 ft by 30 ft, is full of water. Depths were measured every 5 ft on a grid starting at one corner of the pool; the readings (in feet) are tabulated below. Estimate how much water the pool holds.

**Table — Pool depths in feet (rows: distance along the 20-ft side; columns: distance along the 30-ft side)**

|  | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
|---|---|---|---|---|---|---|---|
| 0 | 2 | 3 | 4 | 6 | 7 | 8 | 8 |
| 5 | 2 | 3 | 4 | 7 | 8 | 10 | 8 |
| 10 | 2 | 4 | 6 | 8 | 10 | 12 | 10 |
| 15 | 2 | 3 | 4 | 5 | 6 | 8 | 7 |
| 20 | 2 | 2 | 2 | 2 | 3 | 4 | 4 |

**7.** `[HINT]` $V$ is the volume of the solid under the graph of $f(x, y) = \sqrt{52 - x^2 - y^2}$ and over the rectangle $2 \le x \le 4$, $2 \le y \le 6$. The lines $x = 3$ and $y = 4$ split $R$ into subrectangles. Let $L$ be the Riemann sum using lower left corners and $U$ the one using upper right corners. Without computing any of $V$, $L$, $U$, put the three numbers in increasing order and justify the order.

> **Figure — Exercise 7: the rectangle and its four subrectangles.** The rectangle $[2, 4] \times [2, 6]$ cut by $x = 3$ and $y = 4$ into four squares-by-rectangles of size $1 \times 2$; lower left corners (used by $L$) and upper right corners (used by $U$) marked. (Not a figure in the book; drawn here to fix the picture.)

```plot
{ "title": "Exercise 7 — Subrectangles of [2, 4] × [2, 6]: L samples ●, U samples ○", "width": 320, "height": 380,
  "xRange": [0, 5], "yRange": [0, 7], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "fills": [{"polygon": [[2,2],[4,2],[4,6],[2,6]], "color": "#f2b77a", "opacity": 0.3}],
  "curves": [{"data": [[2,2],[4,2],[4,6],[2,6],[2,2]], "mode": "line", "color": "#c06000"},
             {"data": [[3,2],[3,6]], "mode": "line", "color": "#c06000"}, {"data": [[2,4],[4,4]], "mode": "line", "color": "#c06000"}],
  "points": [{"x": 2, "y": 2}, {"x": 3, "y": 2}, {"x": 2, "y": 4}, {"x": 3, "y": 4},
             {"x": 3, "y": 4, "style": "open"}, {"x": 4, "y": 4, "style": "open"}, {"x": 3, "y": 6, "style": "open"}, {"x": 4, "y": 6, "style": "open"}] }
```

**8.** The figure shows level curves of a function $f$ on the square $R = [0, 2] \times [0, 2]$. Estimate $\displaystyle\iint_R f(x, y)\,dA$ with the Midpoint Rule, $m = n = 2$. How could you make your estimate better?

> **Figure — Exercise 8: level curves on [0, 2] × [0, 2].** The square with grid lines $x = 1$ and $y = 1$ splitting it into four unit squares. Seven level curves, labelled 1 through 7, run from upper left to lower right, each bowing slightly; the value of $f$ increases toward the upper right corner. Curve 1 cuts off the lower-left corner near the origin; curves 2, 3, 4 cross the left half of the square at increasing heights; curves 5, 6, 7 are bunched close together in the right half, so $f$ climbs faster there. Read values at the four centers $(\tfrac12, \tfrac12)$, $(\tfrac32, \tfrac12)$, $(\tfrac12, \tfrac32)$, $(\tfrac32, \tfrac32)$ from the book's figure; the plot below is an approximate redrawing.

```plot
{ "title": "Exercise 8 — Level curves of f (approximate redrawing)", "width": 360, "height": 360,
  "xRange": [-0.1, 2.3], "yRange": [-0.1, 2.3], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "curves": [{"data": [[0,0],[2,0],[2,2],[0,2],[0,0]], "mode": "line", "color": "#000"},
             {"data": [[1,0],[1,2]], "mode": "line", "color": "#000"}, {"data": [[0,1],[2,1]], "mode": "line", "color": "#000"},
             {"param": {"x": "0.85*cos(t)", "y": "0.85*sin(t)"}, "t": [0.1, 1.47], "color": "#c2185b"},
             {"param": {"x": "1.4*cos(t)", "y": "1.4*sin(t)"}, "t": [0.0, 1.57], "color": "#c2185b"},
             {"param": {"x": "1.85*cos(t)", "y": "1.85*sin(t)"}, "t": [0.0, 1.57], "color": "#c2185b"},
             {"data": [[0.45,2],[1.0,1.55],[1.6,1.05],[2,0.85]], "mode": "line", "color": "#c2185b"},
             {"data": [[1.2,2],[1.55,1.55],[2,1.2]], "mode": "line", "color": "#c2185b"},
             {"data": [[1.55,2],[1.75,1.7],[2,1.5]], "mode": "line", "color": "#c2185b"},
             {"data": [[1.8,2],[1.9,1.85],[2,1.75]], "mode": "line", "color": "#c2185b"}],
  "annotations": [{"x": 0.35, "y": 0.5, "text": "1"}, {"x": 0.55, "y": 0.95, "text": "2"}, {"x": 0.6, "y": 1.3, "text": "3"},
                  {"x": 0.7, "y": 1.85, "text": "4"}, {"x": 1.25, "y": 2.08, "text": "5"}, {"x": 1.55, "y": 2.08, "text": "6"}, {"x": 1.82, "y": 2.08, "text": "7"}] }
```

**9.** `[HINT]` A contour map of a function $f$ on the square $R = [0, 4] \times [0, 4]$ is shown.
(a) Estimate $\displaystyle\iint_R f(x, y)\,dA$ with the Midpoint Rule, $m = n = 2$.
(b) Estimate the average value of $f$ on $R$.

> **Figure — Exercise 9: contour map on [0, 4] × [0, 4].** The square with a light grid at spacing 1. Two zero-level curves cross in an X near $(2, 3)$: one runs from about $(1.1, 4)$ down through the crossing and on toward $(4, 2)$, the other from about $(2.9, 4)$ through the crossing toward $(0, 2)$. In the upper left corner a contour labelled 10; along the top right, contours labelled 10, 20, 30 increasing toward the upper right corner. Below the crossing, nested arches centered on the bottom edge near $(2, 0)$ are labelled 10, 20, 30, increasing downward toward the bottom middle. Read the values at the centers $(1, 1)$, $(3, 1)$, $(1, 3)$, $(3, 3)$ from the book's figure; the plot below is an approximate redrawing.

```plot
{ "title": "Exercise 9 — Contour map of f (approximate redrawing)", "width": 380, "height": 380,
  "xRange": [-0.2, 4.3], "yRange": [-0.2, 4.3], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "curves": [{"data": [[0,0],[4,0],[4,4],[0,4],[0,0]], "mode": "line", "color": "#000"},
             {"data": [[2,0],[2,4]], "mode": "line", "color": "#000"}, {"data": [[0,2],[4,2]], "mode": "line", "color": "#000"},
             {"data": [[1.1,4],[1.6,3.4],[2,2.95],[3,2.4],[4,2.05]], "mode": "line", "color": "#c2185b"},
             {"data": [[2.9,4],[2.4,3.4],[2,2.95],[1,2.4],[0,2.05]], "mode": "line", "color": "#c2185b"},
             {"param": {"x": "0.75*cos(t)", "y": "4 - 1.0*sin(t)"}, "t": [0, 1.5708], "color": "#c2185b"},
             {"param": {"x": "4 - 1.4*cos(t)", "y": "4 - 1.3*sin(t)"}, "t": [0, 1.5708], "color": "#c2185b"},
             {"param": {"x": "4 - 0.9*cos(t)", "y": "4 - 0.8*sin(t)"}, "t": [0, 1.5708], "color": "#c2185b"},
             {"param": {"x": "4 - 0.4*cos(t)", "y": "4 - 0.35*sin(t)"}, "t": [0, 1.5708], "color": "#c2185b"},
             {"param": {"x": "2 + 1.3*cos(t)", "y": "1.95*sin(t)"}, "t": [0, 3.1416], "color": "#c2185b"},
             {"param": {"x": "2 + 0.9*cos(t)", "y": "1.45*sin(t)"}, "t": [0, 3.1416], "color": "#c2185b"},
             {"param": {"x": "2 + 0.55*cos(t)", "y": "0.95*sin(t)"}, "t": [0, 3.1416], "color": "#c2185b"}],
  "annotations": [{"x": 0.35, "y": 3.6, "text": "10"}, {"x": 1.4, "y": 3.75, "text": "0"}, {"x": 2.6, "y": 3.75, "text": "0"},
                  {"x": 2.85, "y": 3.3, "text": "10"}, {"x": 3.25, "y": 3.55, "text": "20"}, {"x": 3.7, "y": 3.8, "text": "30"},
                  {"x": 2, "y": 1.75, "text": "10"}, {"x": 2, "y": 1.25, "text": "20"}, {"x": 2, "y": 0.75, "text": "30"}] }
```

**10.** The contour map gives the temperature (°F) across Colorado at 4:00 PM on February 26, 2007. Treat the state as a rectangle 388 mi east–west by 276 mi north–south. Estimate the average temperature in Colorado at that moment with the Midpoint Rule, $m = n = 4$.

> **Figure — Exercise 10: temperature contour map of Colorado.** A colored contour map (blue for cold through green and yellow to orange for warm). Isotherms are labelled from 16°F up to 56°F. The coldest pocket (16–24°F, blue) lies in the north-central mountains; a band of 20–32°F runs down the west-central part of the state, with 20–28 near the southwest; the eastern plains are warmer, mostly 40–48°F, and a warm orange patch of 52–56°F sits in the south-east-center, with 32–56 bunched in the lower right. A data map, not reproducible as a function plot: divide it into a 4 × 4 grid and read the temperature at the 16 centers from the book.

---

## Evaluate the double integral by identifying it as a volume (Exercises 11–13)

**11–13.** First recognise each double integral as the volume of a familiar solid, then use that to evaluate it.

**11.** $\displaystyle\iint_R 3\,dA$, $\quad R = \{(x, y) \mid -2 \le x \le 2,\ 1 \le y \le 6\}$

**12.** $\displaystyle\iint_R (5 - x)\,dA$, $\quad R = \{(x, y) \mid 0 \le x \le 5,\ 0 \le y \le 3\}$

**13.** `[HINT]` $\displaystyle\iint_R (4 - 2y)\,dA$, $\quad R = [0, 1] \times [0, 1]$

---

## Further problems (Exercises 14–18)

**14.** With $R = [0, 4] \times [0, 2]$, the integral $\displaystyle\iint_R \sqrt{9 - y^2}\,dA$ is the volume of some solid. Draw that solid.

**15.** With a programmable calculator or a computer (a CAS `sum` command works too), estimate
$$\iint_R \sqrt{1 + x e^{-y}}\,dA, \qquad R = [0, 1] \times [0, 1],$$
by the Midpoint Rule using equal squares, with 1, 4, 16, 64, 256 and 1024 squares in turn.

**16.** Do Exercise 15 again for the integral $\displaystyle\iint_R \sin\!\big(x + \sqrt{y}\big)\,dA$.

**17.** `[HINT]` Let $f$ be the constant function $f(x, y) = k$ and $R = [a, b] \times [c, d]$. Prove that $\displaystyle\iint_R k\,dA = k(b - a)(d - c)$.

**18.** Using the result of Exercise 17, prove that
$$0 \le \iint_R \sin \pi x \,\cos \pi y \,dA \le \frac{1}{32}$$
where $R = \left[0, \tfrac14\right] \times \left[\tfrac14, \tfrac12\right]$.

---

## Study guide

**Must-do list.**

- **1 and 4** — the bread-and-butter computation: set up the grid, list the sample points in a table, evaluate, multiply by $\Delta A$. Doing part (a) with corners and part (b) with midpoints in the same problem shows you how much better midpoints are.
- **5 or 6** — Riemann sums from **data**, the way you will actually meet double integrals in applied work (a depth survey, a grid of sensor readings, a gridded price surface). In 6 decide first which readings sit at the centers of your subrectangles, or else use corner readings and say which.
- **7** — the conceptual one. Ask which way $f$ moves as $x$ and $y$ grow; that decides whether a given corner over- or under-estimates. It is the same reasoning as left/right sums for a monotone function in Section 5.1, and Example 1 of this section is a worked instance.
- **9 and 10** — contour-map estimation, the twin of Example 4. Remember that the Midpoint estimate of an average value is just the plain average of the sampled readings.
- **11–13** — "recognise the volume" (Example 2's trick): a box, a wedge, a prism. Always look for this before computing.
- **17 and 18** — the comparison property in action: bound the integrand above and below by constants, then use $\iint_R k\,dA = k\,A(R)$.

**Optional but illuminating.** 15–16 (watch the Midpoint errors drop by about a factor of 4 each time the number of squares quadruples — the same pattern as the table after Example 3). 14 trains the 3D picture you will need for every volume problem in Sections 15.2–15.3.

**Common traps.**

- Mixing up the indices: $i$ goes with $x$, $j$ with $y$; "upper right" means largest $x$ **and** largest $y$ in that subrectangle.
- Forgetting $\Delta A$, or using $\Delta x$ alone.
- Calling an integral a volume when the integrand changes sign (Exercises 2, 3 and 5 all have negative values somewhere).
- In Exercise 6, mixing up which table direction is 20 ft and which is 30 ft changes nothing in the volume but everything in your $\bar{x}_i$, $\bar{y}_j$ labels — be consistent.

---

*End of Section 15.1. Section 15.2 introduces iterated integrals and Fubini's Theorem, which compute these double integrals exactly — confirming 48 for Example 1 and −12 for Example 3.*
