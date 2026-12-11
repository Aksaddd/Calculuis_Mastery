# Section 14.1 — Functions of Several Variables: Functions of Two Variables and Their Graphs

*Covers pp. 854–859 of the book (PDF pp. 882–887): the Chapter 14 opener, then the first half of Section 14.1. This unit defines a function of two variables, works with domains and ranges, meets functions given by tables (wind chill) and by fitted models (Cobb–Douglas), and draws graphs as surfaces in space. Examples 1–8, Figures 1–10.*

---

## Chapter 14 opener — Partial Derivatives

Every function you have differentiated so far took **one** input. The world rarely cooperates: the volume of a can depends on its radius *and* its height; a portfolio's value depends on many prices at once; the air pressure over a continent depends on longitude, latitude and time. Chapter 14 extends the ideas of differential calculus (limits, continuity, derivatives, linear approximation, optimization) to functions of several variables.

> **Figure (chapter opener) — Isobars over North America.** A weather map of North America for 7 March 2007, coastline in light green against dark blue water. Thin white curves are **isobars**, curves along which the atmospheric pressure (in millibars) is constant; labels such as 1004, 1016 and 1028 give the pressure on each curve, and regions marked HIGH and LOW sit inside closed loops of isobars. A dark front with red and blue markers curves down the west coast. Winds tend to blow from high pressure toward low pressure, across the isobars, and blow hardest where the isobars are packed close together.

Keep that picture in mind: it is already a **contour map** (level curves) of a function of two variables, pressure $= f(\text{longitude}, \text{latitude})$, the main visual tool of this section. The remark about wind is a preview of the gradient (Section 14.6): the direction of fastest change is perpendicular to the level curves, and the rate is large where the curves are crowded.

---

## Four ways to look at a function

Stewart revisits the "rule of four" from Section 1.1, now for functions of two or more variables. A function can be described

- **verbally**: a description in words;
- **numerically**: a table of values;
- **algebraically**: an explicit formula;
- **visually**: a graph (now a surface) or a family of level curves.

Each view answers different questions. A formula is best for computing, a table is what data actually gives you, a graph shows overall shape, and a contour map is usually the easiest way to read off values and compare them.

## Functions of two variables

The temperature $T$ at a point on the earth's surface at a fixed time depends on the point's longitude $x$ and latitude $y$; we write $T = f(x, y)$, where $f$ is the rule turning the pair $(x, y)$ into a temperature. The volume $V$ of a circular cylinder depends on its radius $r$ and height $h$: $V(r, h) = \pi r^2 h$.

> **Definition (function of two variables).** A **function $f$ of two variables** is a rule that assigns to each ordered pair of real numbers $(x, y)$ in a set $D$ a unique real number $f(x, y)$. The set $D$ is the **domain** of $f$, and the **range** of $f$ is the set of values $f$ takes on:
> $$\{\, f(x, y) \mid (x, y) \in D \,\}$$
> Here $(x, y)$ is an input pair, $D$ is the set of allowed input pairs, and $f(x, y)$ is the single output assigned to that pair.

Writing $z = f(x, y)$ names the output: $x$ and $y$ are the **independent variables** and $z$ is the **dependent variable**, exactly parallel to $y = f(x)$ in one variable. In short, a function of two variables has its domain in $\mathbb{R}^2$ (the plane) and its range in $\mathbb{R}$ (the real line).

The word **unique** is doing real work: each input pair gets exactly one output. A circle $x^2 + y^2 = 1$ is not a function of $x$; similarly a whole sphere will not be a function of $(x, y)$ (see the Note after Example 6).

One way to picture such a function is an **arrow diagram**: the domain is drawn as a region in the $xy$-plane, and arrows carry each point to a number on a separate $z$-line.

> **Figure 1 — Arrow diagram of a function of two variables.** On the left, a shaded region $D$ in the $xy$-plane containing two marked points $(x, y)$ and $(a, b)$. On the right, a horizontal number line labelled $z$ with origin $0$. Arrows labelled $f$ carry $(x, y)$ to the number $f(x, y)$ and $(a, b)$ to $f(a, b)$ on that line.

```plot
{ "title": "Figure 1 — f carries points of D to numbers", "width": 520, "height": 300,
  "xRange": [-1, 11], "yRange": [-2, 5], "xLabel": "", "yLabel": "",
  "fills": [{"polygon": [[0.2,0.6],[1.2,0.1],[3.2,0.4],[4.2,1.6],[3.8,3.4],[2.2,4.1],[0.6,3.5],[0,2]], "opacity": 0.25}],
  "curves": [{"data": [[6,0.5],[10.8,0.5]], "mode": "line", "color": "#000", "width": 1.5}],
  "points": [{"x": 1.5, "y": 3, "label": "(x, y)"}, {"x": 2.6, "y": 1.2, "label": "(a, b)"},
             {"x": 9.6, "y": 0.5, "label": "f(x, y)"}, {"x": 7.6, "y": 0.5, "label": "f(a, b)"}, {"x": 6.4, "y": 0.5, "style": "open", "label": "0"}],
  "arrows": [{"from": [1.7, 3.05], "to": [9.5, 0.65], "color": "#b04a2f", "label": "f"},
             {"from": [2.8, 1.15], "to": [7.5, 0.6], "color": "#b04a2f", "label": "f"}],
  "annotations": [{"x": 0.6, "y": 0.4, "text": "D"}, {"x": 10.6, "y": 0.1, "text": "z"}] }
```

> **Convention on domains.** If $f$ is given by a formula and no domain is stated, its domain is every pair $(x, y)$ for which the formula produces a well-defined real number.

The usual suspects that restrict a domain are the same as in Chapter 1: no division by zero, no even roots of negative numbers, no logarithms of nonpositive numbers, and $\arcsin$ / $\arccos$ only on $[-1, 1]$. The new feature is that the domain is now a **region of the plane**, so "find the domain" becomes "describe and sketch a region", usually bounded by a line, a parabola or a circle.

### Example 1 — Evaluating and finding domains

For each function, evaluate $f(3, 2)$ and find the domain.

(a) $f(x, y) = \dfrac{\sqrt{x + y + 1}}{x - 1}$  (b) $f(x, y) = x \ln(y^2 - x)$

*Solution.* (a) Substitute $x = 3$, $y = 2$:
$$f(3, 2) = \frac{\sqrt{3 + 2 + 1}}{3 - 1} = \frac{\sqrt{6}}{2}$$
For the formula to make sense we need two things: the radicand must be nonnegative, $x + y + 1 \ge 0$, and the denominator must not vanish, $x \ne 1$. So
$$D = \{(x, y) \mid x + y + 1 \ge 0,\ x \ne 1\}$$
The inequality $x + y + 1 \ge 0$ rewrites as $y \ge -x - 1$: the points on or above the line $y = -x - 1$. From that half-plane we delete the vertical line $x = 1$. (Figure 2.)

> **Figure 2 — Domain of $f(x, y) = \sqrt{x + y + 1}\,/\,(x - 1)$.** The half-plane on and above the solid line $x + y + 1 = 0$ (through $(-1, 0)$ and $(0, -1)$) is shaded; the vertical line $x = 1$ is drawn dashed to show it is removed.

```plot
{ "title": "Figure 2 — y ≥ −x − 1, with the line x = 1 removed", "width": 460, "height": 340,
  "xRange": [-4, 4], "yRange": [-4, 4],
  "fills": [{"fn": "-x-1", "fn2": "4", "domain": [-4, 4]}],
  "curves": [{"fn": "-x-1", "color": "#1f6fb2", "label": "x + y + 1 = 0"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#b04a2f", "dash": "6 4"}],
  "points": [{"x": -1, "y": 0, "label": "−1"}, {"x": 0, "y": -1, "label": "−1"}],
  "annotations": [{"x": 1.2, "y": 3.5, "text": "x = 1 (excluded)", "color": "#b04a2f"}] }
```

(b) $f(3, 2) = 3 \ln(2^2 - 3) = 3 \ln 1 = 0$. The logarithm requires a positive argument: $y^2 - x > 0$, that is, $x < y^2$. So
$$D = \{(x, y) \mid x < y^2\}$$
which is the set of points strictly to the **left** of the parabola $x = y^2$. The parabola itself is excluded (there the argument is $0$). (Figure 3.) A quick test point settles which side: $(-1, 0)$ gives $0 - (-1) = 1 > 0$, so the left side is in.

> **Figure 3 — Domain of $f(x, y) = x \ln(y^2 - x)$.** The parabola $x = y^2$, opening to the right with vertex at the origin, drawn dashed (it is not included); everything to its left is shaded.

```plot
{ "title": "Figure 3 — x < y² (left of the parabola x = y²)", "width": 460, "height": 340,
  "xRange": [-4, 5], "yRange": [-3, 3],
  "fills": [{"polygon": [[-4,-3],[0,-3],[0,3],[-4,3]]},
            {"fn": "sqrt(x)", "fn2": "3", "domain": [0, 5]},
            {"fn": "-3", "fn2": "-sqrt(x)", "domain": [0, 5]}],
  "curves": [{"param": {"x": "t*t", "y": "t"}, "t": [-2.3, 2.3], "color": "#1f6fb2", "label": "x = y²"}],
  "annotations": [{"x": 3.2, "y": 2.5, "text": "x = y² (dashed: excluded)", "color": "#1f6fb2"}] }
```

Not every function comes with a formula. The next one is known verbally and through numerical values.

### Example 2 — The wind-chill index (a function given by a table)

In regions with harsh winters the **wind-chill index** $W$ describes how cold it *feels*: a subjective temperature depending on the actual temperature $T$ and the wind speed $v$. So $W = f(T, v)$. Table 1 lists values compiled by the US National Weather Service and the Meteorological Service of Canada.

*Margin note: the new wind-chill index (November 2001) replaced an older, less accurate one. It is based on a model of how fast a human face loses heat, calibrated in trials where volunteers sat in a refrigerated wind tunnel.*

**Table 1 — Wind-chill index $W = f(T, v)$: rows are air temperature $T$ (°C), columns are wind speed $v$ (km/h)**

| $T \backslash v$ | 5 | 10 | 15 | 20 | 25 | 30 | 40 | 50 | 60 | 70 | 80 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 5 | 4 | 3 | 2 | 1 | 1 | 0 | −1 | −1 | −2 | −2 | −3 |
| 0 | −2 | −3 | −4 | −5 | −6 | −6 | −7 | −8 | −9 | −9 | −10 |
| −5 | −7 | −9 | −11 | −12 | −12 | −13 | −14 | −15 | −16 | −16 | −17 |
| −10 | −13 | −15 | −17 | −18 | −19 | −20 | −21 | −22 | −23 | −23 | −24 |
| −15 | −19 | −21 | −23 | −24 | −25 | −26 | −27 | −29 | −30 | −30 | −31 |
| −20 | −24 | −27 | −29 | −30 | −32 | −33 | −34 | −35 | −36 | −37 | −38 |
| −25 | −30 | −33 | −35 | −37 | −38 | −39 | −41 | −42 | −43 | −44 | −45 |
| −30 | −36 | −39 | −41 | −43 | −44 | −46 | −48 | −49 | −50 | −51 | −52 |
| −35 | −41 | −45 | −48 | −49 | −51 | −52 | −54 | −56 | −57 | −58 | −60 |
| −40 | −47 | −51 | −54 | −56 | −57 | −59 | −61 | −63 | −64 | −65 | −67 |

*Solution (reading the table).* Find the row $T = -5$ and the column $v = 50$: the entry is $-15$. So at $-5$°C with a 50 km/h wind it feels as cold as $-15$°C with no wind:
$$f(-5, 50) = -15$$

How to read a two-variable table: **a row is a function of $v$ alone** (temperature frozen), and **a column is a function of $T$ alone** (wind frozen). Reading along the row $T = -5$ shows $W$ decreasing as the wind rises, quickly at first and then more slowly. That "one variable at a time" reading is exactly the idea behind partial derivatives in Section 14.3. Exercises 1, 2 and 5 drill it.

### Example 3 — The Cobb–Douglas production function

In 1928 Charles Cobb and Paul Douglas modelled the growth of the American economy from 1899 to 1922. In their simplified view, production depends only on labour and capital:
$$P(L, K) = b\,L^{\alpha} K^{1 - \alpha} \tag{1}$$
where

- $P$ is total production (the money value of all goods produced in a year),
- $L$ is the amount of labour (total person-hours worked in a year),
- $K$ is the amount of capital invested (money value of machinery, equipment and buildings),
- $b > 0$ is a scale constant, and $\alpha$ (with $0 < \alpha < 1$) is a constant measuring how heavily output depends on labour relative to capital.

Section 14.3 shows how the form of Equation 1 follows from economic assumptions. Cobb and Douglas used government data to build Table 2, taking 1899 as the baseline (each of $P$, $L$, $K$ set to 100) and expressing later years as percentages of 1899.

**Table 2 — Production, labour and capital, 1899–1922 (1899 = 100)**

| Year | $P$ | $L$ | $K$ |
|---|---|---|---|
| 1899 | 100 | 100 | 100 |
| 1900 | 101 | 105 | 107 |
| 1901 | 112 | 110 | 114 |
| 1902 | 122 | 117 | 122 |
| 1903 | 124 | 122 | 131 |
| 1904 | 122 | 121 | 138 |
| 1905 | 143 | 125 | 149 |
| 1906 | 152 | 134 | 163 |
| 1907 | 151 | 140 | 176 |
| 1908 | 126 | 123 | 185 |
| 1909 | 155 | 143 | 198 |
| 1910 | 159 | 147 | 208 |
| 1911 | 153 | 148 | 216 |
| 1912 | 177 | 155 | 226 |
| 1913 | 184 | 156 | 236 |
| 1914 | 169 | 152 | 244 |
| 1915 | 189 | 156 | 266 |
| 1916 | 225 | 183 | 298 |
| 1917 | 227 | 198 | 335 |
| 1918 | 223 | 201 | 366 |
| 1919 | 218 | 196 | 387 |
| 1920 | 231 | 194 | 407 |
| 1921 | 179 | 146 | 417 |
| 1922 | 240 | 161 | 431 |

They fitted Equation 1 to this data by least squares and obtained $b = 1.01$, $\alpha = 0.75$:
$$P(L, K) = 1.01\,L^{0.75} K^{0.25} \tag{2}$$
(Exercise 75 walks through the fit: taking logarithms turns it into a straight-line regression.)

*Solution (testing the model).* For 1910 ($L = 147$, $K = 208$) and 1920 ($L = 194$, $K = 407$):
$$P(147, 208) = 1.01(147)^{0.75}(208)^{0.25} \approx 161.9$$
$$P(194, 407) = 1.01(194)^{0.75}(407)^{0.25} \approx 235.8$$
The actual values were 159 and 231, so the model is remarkably close for something with only two inputs.

The Cobb–Douglas form is now used everywhere from single firms to world-economy models. Since labour and capital cannot be negative, its domain is
$$\{(L, K) \mid L \ge 0,\ K \ge 0\}$$

*Commentary.* Two features make Cobb–Douglas the workhorse of economics. Because the exponents add to $1$, doubling both inputs doubles output ("constant returns to scale"; Exercise 3). And taking logs gives $\ln P = \ln b + \alpha \ln L + (1 - \alpha)\ln K$, a linear model in the logs, which is why it is fitted by ordinary regression. The same "log-linear" trick appears in finance (log-returns) and in fitting power laws.

### Example 4 — Domain and range of $g(x, y) = \sqrt{9 - x^2 - y^2}$

Find the domain and range of $g(x, y) = \sqrt{9 - x^2 - y^2}$.

*Solution.* The square root needs a nonnegative radicand:
$$D = \{(x, y) \mid 9 - x^2 - y^2 \ge 0\} = \{(x, y) \mid x^2 + y^2 \le 9\}$$
the closed disk with centre $(0, 0)$ and radius $3$ (Figure 4). The range is
$$\{\, z \mid z = \sqrt{9 - x^2 - y^2},\ (x, y) \in D \,\}$$
Because $z$ is a principal square root, $z \ge 0$. Also $x^2 + y^2 \ge 0$, so
$$9 - x^2 - y^2 \le 9 \quad\Longrightarrow\quad \sqrt{9 - x^2 - y^2} \le 3$$
Both bounds are attained ($z = 3$ at the origin, $z = 0$ on the circle $x^2 + y^2 = 9$), and every value in between occurs by continuity along a ray from the origin. So the range is
$$\{z \mid 0 \le z \le 3\} = [0, 3]$$

*Method worth copying.* For the range, (1) find a lower bound from the outer operation (a root is $\ge 0$), (2) find an upper bound by bounding the inside, (3) check both are actually reached and nothing in between is skipped.

> **Figure 4 — Domain of $g(x, y) = \sqrt{9 - x^2 - y^2}$.** The closed disk $x^2 + y^2 \le 9$, shaded, bounded by the solid circle $x^2 + y^2 = 9$ through $(\pm 3, 0)$ and $(0, \pm 3)$.

```plot
{ "title": "Figure 4 — the disk x² + y² ≤ 9", "width": 400, "height": 380,
  "xRange": [-4.5, 4.5], "yRange": [-4.2, 4.2],
  "fills": [{"fn": "sqrt(9-x*x)", "fn2": "-sqrt(9-x*x)", "domain": [-3, 3]}],
  "curves": [{"polar": "3", "t": [0, 6.2832], "color": "#1f6fb2", "label": "x² + y² = 9"}],
  "points": [{"x": -3, "y": 0, "label": "−3"}, {"x": 3, "y": 0, "label": "3"}] }
```

---

## Graphs

A second way to see a function of two variables is through its graph.

> **Definition (graph).** If $f$ is a function of two variables with domain $D$, the **graph** of $f$ is the set of all points $(x, y, z)$ in $\mathbb{R}^3$ such that $z = f(x, y)$ and $(x, y)$ is in $D$.

The graph of a one-variable function is a curve $y = f(x)$ in the plane; the graph of a two-variable function is a **surface** $S$ with equation $z = f(x, y)$ in space. Picture $S$ sitting directly above (or below) the domain $D$: over each input point $(x, y, 0)$ the surface is at height $f(x, y)$.

> **Figure 5 — A surface over its domain.** A curved surface $S$ hovering above a region $D$ of the $xy$-plane. A point $(x, y, 0)$ in $D$ is joined by a vertical segment of length $f(x, y)$ to the point $(x, y, f(x, y))$ on $S$.

```plot
{ "type": "3d", "title": "Figure 5 — the graph S lies above its domain D", "width": 480, "height": 380,
  "box": {"x": [0, 4], "y": [0, 4], "z": [0, 4]},
  "surfaces": [{"fn": "2.4 + 0.5*sin(1.2*x) + 0.4*cos(1.1*y)", "x": [0.8, 3.4], "y": [0.8, 3.4], "grid": 16, "color": "#5b8fd1"}],
  "curves3d": [{"x": "0.8 + 2.6*t", "y": "0.8", "z": "0", "t": [0, 1], "color": "#7a8597"},
               {"x": "3.4", "y": "0.8 + 2.6*t", "z": "0", "t": [0, 1], "color": "#7a8597"},
               {"x": "3.4 - 2.6*t", "y": "3.4", "z": "0", "t": [0, 1], "color": "#7a8597"},
               {"x": "0.8", "y": "3.4 - 2.6*t", "z": "0", "t": [0, 1], "color": "#7a8597"},
               {"x": "2.2", "y": "2.4", "z": "t*(2.4 + 0.5*sin(2.64) + 0.4*cos(2.64))", "t": [0, 1], "color": "#b04a2f"}],
  "points3d": [{"at": [2.2, 2.4, 0], "label": "(x, y, 0)"}, {"at": [2.2, 2.4, 2.448], "label": "(x, y, f(x, y))"}, {"at": [1, 1, 0], "label": "D"}] }
```

### Example 5 — Graph of a linear function

Sketch the graph of $f(x, y) = 6 - 3x - 2y$.

*Solution.* The graph is $z = 6 - 3x - 2y$, or $3x + 2y + z = 6$: a **plane**. The fastest way to sketch a plane is through its intercepts. Setting $y = z = 0$ gives $x = 2$; similarly the $y$-intercept is $3$ and the $z$-intercept is $6$. Joining $(2, 0, 0)$, $(0, 3, 0)$, $(0, 0, 6)$ gives the triangular piece of the plane in the first octant (Figure 6).

> **Figure 6 — The plane $3x + 2y + z = 6$ in the first octant.** A triangle with vertices $(2, 0, 0)$ on the $x$-axis, $(0, 3, 0)$ on the $y$-axis and $(0, 0, 6)$ on the $z$-axis.

```plot
{ "type": "3d", "title": "Figure 6 — z = 6 − 3x − 2y (first-octant piece)", "width": 460, "height": 380,
  "box": {"x": [0, 3], "y": [0, 4], "z": [0, 7]},
  "paramSurfaces": [{"x": "2*u*(1-v)", "y": "3*u*v", "z": "6*(1-u)", "u": [0, 1], "v": [0, 1], "grid": 14, "color": "#5b8fd1"}],
  "points3d": [{"at": [2, 0, 0], "label": "(2, 0, 0)"}, {"at": [0, 3, 0], "label": "(0, 3, 0)"}, {"at": [0, 0, 6], "label": "(0, 0, 6)"}] }
```

Example 5 is a case of a **linear function**
$$f(x, y) = ax + by + c$$
where $a$, $b$, $c$ are constants: $a$ is the change in $f$ per unit step in $x$, $b$ the change per unit step in $y$, and $c = f(0, 0)$. Its graph $z = ax + by + c$, equivalently $ax + by - z + c = 0$, is always a plane. Linear functions of two variables will be as central here as lines were in one-variable calculus: in Section 14.4 the **tangent plane** is the linear function that best approximates $f$ near a point.

### Example 6 — Graph of $g(x, y) = \sqrt{9 - x^2 - y^2}$

Sketch the graph of $g(x, y) = \sqrt{9 - x^2 - y^2}$.

*Solution.* The graph is $z = \sqrt{9 - x^2 - y^2}$. Squaring gives $z^2 = 9 - x^2 - y^2$, that is,
$$x^2 + y^2 + z^2 = 9$$
the sphere with centre the origin and radius $3$. But squaring lost information: the original equation forces $z \ge 0$. So the graph of $g$ is only the **upper hemisphere** (Figure 7). This matches Example 4: the hemisphere sits over the disk of radius 3 and has heights from 0 to 3.

> **Figure 7 — Graph of $g(x, y) = \sqrt{9 - x^2 - y^2}$.** The upper half of the sphere of radius 3 centred at the origin, meeting the axes at $(3, 0, 0)$, $(0, 3, 0)$ and $(0, 0, 3)$.

```plot
{ "type": "3d", "title": "Figure 7 — the upper hemisphere z = √(9 − x² − y²)", "width": 460, "height": 380,
  "box": {"x": [-3, 3], "y": [-3, 3], "z": [0, 3]}, "aspect": "equal",
  "paramSurfaces": [{"x": "3*sin(v)*cos(u)", "y": "3*sin(v)*sin(u)", "z": "3*cos(v)", "u": [0, 6.2832], "v": [0, 1.5708], "grid": 24, "color": "#5b8fd1"}],
  "points3d": [{"at": [3, 0, 0], "label": "(3, 0, 0)"}, {"at": [0, 3, 0], "label": "(0, 3, 0)"}, {"at": [0, 0, 3], "label": "(0, 0, 3)"}] }
```

> **Note.** A whole sphere cannot be the graph of a single function of $x$ and $y$: above each point inside the disk there are two points of the sphere, and a function allows only one output. The sphere $x^2 + y^2 + z^2 = 9$ splits into two graphs: the upper hemisphere $g(x, y) = \sqrt{9 - x^2 - y^2}$ and the lower hemisphere $h(x, y) = -\sqrt{9 - x^2 - y^2}$.

This is the surface version of the **vertical line test**: a surface is the graph of a function $z = f(x, y)$ exactly when every vertical line meets it at most once.

### Example 7 — Computer graph of the Cobb–Douglas function

Use a computer to draw the graph of $P(L, K) = 1.01\,L^{0.75}K^{0.25}$.

*Solution.* Figure 8 shows the surface for $0 \le L \le 300$ and $0 \le K \le 300$, drawn by plotting vertical traces (slices $L = $ constant and $K = $ constant). The traces all rise: production $P$ increases whenever labour $L$ or capital $K$ increases, as you would expect. Notice too that the traces in the $L$ direction rise more steeply than those in the $K$ direction: the exponent $0.75$ on $L$ is larger than $0.25$ on $K$, so labour matters more in this model.

> **Figure 8 — Graph of $P = 1.01L^{0.75}K^{0.25}$.** A surface over the square $0 \le L, K \le 300$, with vertical axis $P$ from 0 to 300. It is $0$ along both edges $L = 0$ and $K = 0$ and rises toward the far corner $(300, 300)$, where $P \approx 303$; the rise is steeper in the $L$ direction.

```plot
{ "type": "3d", "title": "Figure 8 — P = 1.01 L^0.75 K^0.25", "width": 480, "height": 380,
  "box": {"x": [0, 300], "y": [0, 300], "z": [0, 310]}, "axesLabels": ["L", "K", "P"],
  "surfaces": [{"fn": "1.01*pow(x,0.75)*pow(y,0.25)", "x": [0, 300], "y": [0, 300], "grid": 24, "color": "#d1735b"}] }
```

### Example 8 — Domain, range and graph of $h(x, y) = 4x^2 + y^2$

Find the domain and range and sketch the graph of $h(x, y) = 4x^2 + y^2$.

*Solution.* The formula makes sense for every pair $(x, y)$, so the domain is $\mathbb{R}^2$, the entire $xy$-plane. Since $x^2 \ge 0$ and $y^2 \ge 0$, $h(x, y) \ge 0$ always; and every $c \ge 0$ is reached (take $x = 0$, $y = \sqrt{c}$). So the range is $[0, \infty)$.

The graph $z = 4x^2 + y^2$ is the **elliptic paraboloid** from Example 4 of Section 12.6. Horizontal traces ($z = k > 0$) are ellipses $4x^2 + y^2 = k$; vertical traces ($x = k$ or $y = k$) are parabolas opening upward (Figure 9).

> **Figure 9 — Graph of $h(x, y) = 4x^2 + y^2$.** A bowl with its lowest point at the origin, opening upward around the $z$-axis. Its horizontal cross-sections are ellipses that are twice as long in the $y$ direction as in the $x$ direction.

```plot
{ "type": "3d", "title": "Figure 9 — z = 4x² + y² (elliptic paraboloid)", "width": 460, "height": 400,
  "box": {"x": [-1.2, 1.2], "y": [-2.2, 2.2], "z": [0, 4]},
  "paramSurfaces": [{"x": "u*cos(v)/2", "y": "u*sin(v)", "z": "u*u", "u": [0, 2], "v": [0, 6.2832], "grid": 24, "color": "#c9b84a"}] }
```

## Computer-drawn graphs

Graphing software usually draws traces in the vertical planes $x = k$ and $y = k$ for equally spaced $k$, and removes hidden lines so the front of the surface hides the back. Rotating the picture to view it from several vantage points is often the single best way to understand a surface. Figure 10 shows four computer graphs; (a) and (b) are the same function from two viewpoints. In (a) and (b) the surface is nearly flat (close to the $xy$-plane) except near the origin, because the factor $e^{-x^2-y^2}$ is tiny once $x$ or $y$ is large: the Gaussian factor squashes everything far from the origin.

> **Figure 10(a) — $f(x, y) = (x^2 + 3y^2)e^{-x^2-y^2}$.** Over a square around the origin: a dip to $0$ at the origin, flanked by two tall humps on the $y$-axis (height $3/e \approx 1.10$ at $(0, \pm 1)$) and two lower humps on the $x$-axis (height $1/e \approx 0.37$ at $(\pm 1, 0)$), dying off to a flat plain further out.

```plot
{ "type": "3d", "title": "Figure 10(a) — f = (x² + 3y²)e^(−x² − y²)", "width": 460, "height": 360,
  "box": {"x": [-3, 3], "y": [-3, 3], "z": [0, 1.2]},
  "surfaces": [{"fn": "(x*x + 3*y*y)*exp(-x*x - y*y)", "x": [-3, 3], "y": [-3, 3], "grid": 36, "color": "#b07ad1"}] }
```

> **Figure 10(b) — The same function from another viewpoint.** Rotated so that the view looks along the $x$-axis; the two tall humps on the $y$-axis now stand side by side.

```plot
{ "type": "3d", "title": "Figure 10(b) — same surface, rotated", "width": 460, "height": 360,
  "box": {"x": [-3, 3], "y": [-3, 3], "z": [0, 1.2]}, "view": {"azimuth": 150, "elevation": 20},
  "surfaces": [{"fn": "(x*x + 3*y*y)*exp(-x*x - y*y)", "x": [-3, 3], "y": [-3, 3], "grid": 36, "color": "#b07ad1"}] }
```

> **Figure 10(c) — $f(x, y) = \sin x + \sin y$.** An "egg-crate" surface: a regular checkerboard of peaks (height 2, where $\sin x = \sin y = 1$) and pits (depth $-2$), repeating with period $2\pi$ in each direction.

```plot
{ "type": "3d", "title": "Figure 10(c) — f = sin x + sin y", "width": 460, "height": 360,
  "box": {"x": [-6.5, 6.5], "y": [-6.5, 6.5], "z": [-2, 2]},
  "surfaces": [{"fn": "sin(x) + sin(y)", "x": [-6.5, 6.5], "y": [-6.5, 6.5], "grid": 40, "color": "#5bb08f"}] }
```

> **Figure 10(d) — $f(x, y) = \dfrac{\sin x \sin y}{xy}$.** A single central peak of height 1 at the origin (each factor $\sin x / x \to 1$), surrounded by much smaller ripples that decay in every direction.

```plot
{ "type": "3d", "title": "Figure 10(d) — f = (sin x sin y)/(xy)", "width": 460, "height": 360,
  "box": {"x": [-10, 10], "y": [-10, 10], "z": [-0.3, 1]},
  "surfaces": [{"fn": "(x==0 ? 1 : sin(x)/x)*(y==0 ? 1 : sin(y)/y)", "x": [-10, 10], "y": [-10, 10], "grid": 44, "color": "#5b8fd1"}] }
```

*Where this leads.* In (d), the function is undefined at points where $x = 0$ or $y = 0$, yet the surface looks perfectly smooth there; that is the two-variable version of $\lim_{x \to 0} (\sin x)/x = 1$, and Section 14.2 makes "limits as $(x, y) \to (a, b)$" precise. The peaks and pits in (a)–(c) are what Section 14.7 will locate with partial derivatives.

---

*End of Unit 1 of Section 14.1. Unit 2 covers level curves and contour maps (Examples 9–13, Figures 11–19) and functions of three or more variables with their level surfaces (Examples 14–15, Figure 20).*
