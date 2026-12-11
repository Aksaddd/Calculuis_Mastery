# Section 15.1 — Double Integrals over Rectangles: Volumes and the Definition

*Covers pp. 950–955 of the book (PDF pp. 978–983): the Chapter 15 opener, then the first half of Section 15.1. This unit rebuilds the single-variable Riemann sum, lifts it to a solid sitting over a rectangle, and arrives at the definition of the double integral. Examples 1–2.*

---

## Chapter 15 — Multiple Integrals (opener)

> **Chapter opener figure — Columns under a surface.** Two blocks of light-blue rectangular columns standing on a square base. On the left the base is cut into a coarse grid, so each column is fat and the stepped "staircase" roof is obvious; on the right the grid is much finer, the columns are thin, and the stepped roof already looks almost like a smooth curved surface. The caption makes the chapter's whole point: the double integral of a positive function is a volume, and that volume is the limit of the total volume of such columns as they get thinner.

```plot
{ "type": "3d", "title": "Opener — coarse columns under a dome-shaped roof", "width": 460, "height": 360,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 6]}, "view": {"azimuth": 45, "elevation": 25},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "6 - (ceil(x*3)/3 - 1)^2*1.5 - (ceil(y*3)/3 - 1)^2*1.5 - 0.6*ceil(x*3)/3", "x": [0.001, 2], "y": [0.001, 2], "grid": 48, "color": "#7fc4e8"}] }
```

```plot
{ "type": "3d", "title": "Opener — fine columns: the roof is nearly the smooth surface", "width": 460, "height": 360,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 6]}, "view": {"azimuth": 45, "elevation": 25},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "6 - (ceil(x*10)/10 - 1)^2*1.5 - (ceil(y*10)/10 - 1)^2*1.5 - 0.6*ceil(x*10)/10", "x": [0.001, 2], "y": [0.001, 2], "grid": 60, "color": "#7fc4e8"}] }
```

Chapter 15 takes the definite integral from Chapter 5 and gives it more room: first a function of two variables integrated over a region in the plane (a **double integral**), then a function of three variables integrated over a solid (a **triple integral**). Stewart previews where it all goes:

- volumes, masses and centroids of regions far more general than the solids of revolution in Chapters 6 and 8;
- probabilities for **two random variables at once** (Section 15.5) — the joint density is integrated over a region exactly the way you are about to integrate a height over a rectangle;
- new coordinates that make awkward regions easy: polar coordinates in the plane (Section 15.4), then cylindrical and spherical coordinates in space (Sections 15.7–15.8).

If you work with anything quantitative — expected values of a function of two risk factors, the probability that a pair of correlated returns both fall below a threshold, the total mass of a plate whose density varies — this chapter is where the tools come from. Everything rests on Section 15.1, which is pure *definition*: what a double integral **means**. The method for actually computing one comes in Section 15.2.

---

## Review of the Definite Integral

Before going up a dimension, recall the one-variable construction. Take $f(x)$ defined for $a \le x \le b$.

1. Cut $[a, b]$ into $n$ subintervals $[x_{i-1}, x_i]$, all of the same width $\Delta x = (b - a)/n$.
2. In each subinterval pick a **sample point** $x_i^*$.
3. Form the Riemann sum

$$\sum_{i=1}^{n} f(x_i^*)\,\Delta x \tag{1}$$

4. Let $n \to \infty$:

$$\int_a^b f(x)\,dx = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i^*)\,\Delta x \tag{2}$$

Here $a$ and $b$ are the endpoints of the interval, $n$ is the number of pieces, $x_{i-1}$ and $x_i$ are the left and right ends of the $i$th piece, $\Delta x$ is the common width of a piece, and $x_i^*$ is whatever point you chose inside the $i$th piece; $f(x_i^*)\,\Delta x$ is then the area of one thin rectangle.

When $f(x) \ge 0$, each term $f(x_i^*)\,\Delta x$ is the area of a rectangle of height $f(x_i^*)$ and width $\Delta x$, the sum is the total area of the rectangles in Figure 1, and the limit $\int_a^b f(x)\,dx$ is the area under $y = f(x)$ from $a$ to $b$.

> **Figure 1 — Riemann sum for a single integral.** A curve $y = f(x)$ above the $x$-axis from $a$ to $b$. The interval is split at $x_1, x_2, \dots, x_{n-1}$ into equal pieces of width $\Delta x$; over each piece stands a rectangle (shaded) whose height is $f(x_i^*)$, the value of $f$ at a sample point $x_i^*$ marked below the axis. Dashed verticals show where each sample point meets the curve.

```plot
{ "title": "Figure 1 — Rectangles of height f(xᵢ*) and width Δx", "width": 480, "height": 300,
  "xRange": [0, 7], "yRange": [0, 5], "xLabel": "x", "yLabel": "y",
  "curves": [{"fn": "2.6 + 0.9*sin(1.1*x - 1.2) + 0.12*x", "domain": [0.8, 6.6], "color": "#c2185b", "label": "y = f(x)"}],
  "riemann": [{"fn": "2.6 + 0.9*sin(1.1*x - 1.2) + 0.12*x", "domain": [1, 6.6], "n": 8, "rule": "mid"}],
  "annotations": [{"x": 1, "y": -0.25, "text": "a"}, {"x": 6.6, "y": -0.25, "text": "b"}, {"x": 4.15, "y": 4.6, "text": "Δx"}] }
```

Keep this picture in mind: everything in this section is Figure 1 with one more dimension.

---

## Volumes and Double Integrals

Now let $f$ be a function of **two** variables defined on a closed rectangle

$$R = [a, b] \times [c, d] = \{(x, y) \in \mathbb{R}^2 \mid a \le x \le b,\ c \le y \le d\}$$

($a \le x \le b$ is the range of $x$, $c \le y \le d$ the range of $y$; the "$\times$" is the Cartesian product: all pairs with first coordinate in $[a,b]$ and second in $[c,d]$). Suppose for now that $f(x, y) \ge 0$. Its graph is the surface $z = f(x, y)$, and we want the volume of the solid **under the surface and over the rectangle**:

$$S = \{(x, y, z) \in \mathbb{R}^3 \mid 0 \le z \le f(x, y),\ (x, y) \in R\}$$

In words: $S$ consists of every point whose shadow $(x, y)$ lies in $R$ and whose height $z$ is between the floor ($z = 0$) and the roof ($z = f(x,y)$).

> **Figure 2 — The solid S.** A rectangle $R$ (shaded, orange) in the $xy$-plane with corners at $x = a, b$ and $y = c, d$. Above it a curved surface $z = f(x, y)$ (blue) forms the roof; vertical edges rise from the four corners of $R$ to the surface, enclosing the solid $S$.

```plot
{ "type": "3d", "title": "Figure 2 — Solid S under z = f(x, y) and above R", "width": 460, "height": 380,
  "box": {"x": [0, 3], "y": [0, 4], "z": [0, 5]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "2 + 0.18*y*y - 0.2*x", "x": [0.8, 2.6], "y": [1, 3.6], "grid": 18, "color": "#7fc4e8"},
               {"fn": "0", "x": [0.8, 2.6], "y": [1, 3.6], "grid": 6, "color": "#f2b77a"}],
  "curves3d": [{"x": "0.8", "y": "1", "z": "t", "t": [0, 2.02], "color": "#555"},
               {"x": "2.6", "y": "1", "z": "t", "t": [0, 1.66], "color": "#555"},
               {"x": "0.8", "y": "3.6", "z": "t", "t": [0, 4.17], "color": "#555"},
               {"x": "2.6", "y": "3.6", "z": "t", "t": [0, 3.81], "color": "#555"}],
  "points3d": [{"at": [1.7, 2.3, 0], "label": "R"}, {"at": [0.8, 3.6, 4.4], "label": "z = f(x, y)"}] }
```

### Step 1: cut the rectangle into subrectangles

Split $[a, b]$ into $m$ subintervals $[x_{i-1}, x_i]$ of equal width $\Delta x = (b - a)/m$, and split $[c, d]$ into $n$ subintervals $[y_{j-1}, y_j]$ of equal width $\Delta y = (d - c)/n$. Lines parallel to the axes through all these endpoints chop $R$ into $mn$ subrectangles

$$R_{ij} = [x_{i-1}, x_i] \times [y_{j-1}, y_j] = \{(x, y) \mid x_{i-1} \le x \le x_i,\ y_{j-1} \le y \le y_j\}$$

each with area $\Delta A = \Delta x\,\Delta y$.

Read the indices carefully: $i$ (from 1 to $m$) counts columns from left to right along the $x$-axis, $j$ (from 1 to $n$) counts rows from bottom to top along the $y$-axis. So $R_{32}$ is in the third column and the second row — this convention is used in every example.

> **Figure 3 — Dividing R into subrectangles.** The rectangle $R$ with $a \le x \le b$, $c \le y \le d$, crossed by a grid of vertical lines at $x_1, x_2, \dots$ and horizontal lines at $y_1, y_2, \dots$. One subrectangle $R_{ij}$ is highlighted, with its upper right corner labelled $(x_i, y_j)$; inside every subrectangle a dot marks a sample point, e.g. $(x_{ij}^*, y_{ij}^*)$ in $R_{ij}$ and $(x_{32}^*, y_{32}^*)$ in $R_{32}$. The widths $\Delta x$ and $\Delta y$ are marked on the axes.

```plot
{ "title": "Figure 3 — R cut into m·n subrectangles, one sample point in each", "width": 500, "height": 320,
  "xRange": [0, 8], "yRange": [0, 5], "xLabel": "x", "yLabel": "y",
  "fills": [{"polygon": [[1,1],[7,1],[7,4],[1,4]], "color": "#f2b77a", "opacity": 0.18},
            {"polygon": [[4.75,2.8],[5.5,2.8],[5.5,3.4],[4.75,3.4]], "color": "#e07b00", "opacity": 0.45}],
  "curves": [
    {"data": [[1,1],[1,4]], "mode": "line", "color": "#e07b00"}, {"data": [[1.75,1],[1.75,4]], "mode": "line", "color": "#e07b00"},
    {"data": [[2.5,1],[2.5,4]], "mode": "line", "color": "#e07b00"}, {"data": [[3.25,1],[3.25,4]], "mode": "line", "color": "#e07b00"},
    {"data": [[4,1],[4,4]], "mode": "line", "color": "#e07b00"}, {"data": [[4.75,1],[4.75,4]], "mode": "line", "color": "#e07b00"},
    {"data": [[5.5,1],[5.5,4]], "mode": "line", "color": "#e07b00"}, {"data": [[6.25,1],[6.25,4]], "mode": "line", "color": "#e07b00"},
    {"data": [[7,1],[7,4]], "mode": "line", "color": "#e07b00"},
    {"data": [[1,1],[7,1]], "mode": "line", "color": "#e07b00"}, {"data": [[1,1.6],[7,1.6]], "mode": "line", "color": "#e07b00"},
    {"data": [[1,2.2],[7,2.2]], "mode": "line", "color": "#e07b00"}, {"data": [[1,2.8],[7,2.8]], "mode": "line", "color": "#e07b00"},
    {"data": [[1,3.4],[7,3.4]], "mode": "line", "color": "#e07b00"}, {"data": [[1,4],[7,4]], "mode": "line", "color": "#e07b00"},
    {"data": [[1.4,1.3],[2.1,1.4],[2.8,1.25],[3.6,1.45],[4.3,1.3],[5.1,1.2],[5.8,1.4],[6.6,1.3],
              [1.3,1.9],[2.2,1.8],[2.9,2.0],[3.5,1.85],[4.4,1.95],[5.2,1.8],[5.9,2.0],[6.5,1.9],
              [1.5,2.5],[2.0,2.4],[2.7,2.6],[3.7,2.5],[4.2,2.4],[5.0,2.6],[5.8,2.5],[6.7,2.45],
              [1.3,3.1],[2.2,3.2],[2.9,3.05],[3.5,3.25],[4.4,3.1],[5.15,3.2],[6.0,3.1],[6.6,3.3],
              [1.45,3.7],[2.1,3.6],[2.75,3.8],[3.6,3.65],[4.3,3.75],[5.0,3.85],[5.8,3.6],[6.5,3.75]], "mode": "scatter", "color": "#333"}
  ],
  "points": [{"x": 5.5, "y": 3.4, "label": "(xᵢ, yⱼ)"}, {"x": 2.9, "y": 2.0, "label": "(x₃₂*, y₃₂*)"}],
  "annotations": [{"x": 5.1, "y": 4.3, "text": "R_ij (shaded)"}, {"x": 1, "y": 0.6, "text": "a"}, {"x": 7, "y": 0.6, "text": "b"},
                  {"x": 0.5, "y": 1, "text": "c"}, {"x": 0.5, "y": 4, "text": "d"}, {"x": 5.1, "y": 0.6, "text": "Δx"}, {"x": 7.5, "y": 3.2, "text": "Δy"}] }
```

### Step 2: one column per subrectangle

Choose a **sample point** $(x_{ij}^*, y_{ij}^*)$ in each $R_{ij}$. The part of $S$ above $R_{ij}$ is approximated by a thin box (a "column") with base $R_{ij}$ and height $f(x_{ij}^*, y_{ij}^*)$ — compare the rectangles of Figure 1. Its volume is height times base area:

$$f(x_{ij}^*, y_{ij}^*)\,\Delta A$$

> **Figure 4 — One column.** The surface $z = f(x, y)$ over $R$ (blue), with $R$ drawn as an orange grid in the $xy$-plane. Over one subrectangle $R_{ij}$ rises a box (pink edges) whose top touches the surface at the point directly above the sample point; its height is labelled $f(x_{ij}^*, y_{ij}^*)$.

```plot
{ "type": "3d", "title": "Figure 4 — Column with base Rᵢⱼ and height f(xᵢⱼ*, yᵢⱼ*)", "width": 460, "height": 380,
  "box": {"x": [0, 3], "y": [0, 4], "z": [0, 5]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "2 + 0.18*y*y - 0.2*x", "x": [0.8, 2.6], "y": [1, 3.6], "grid": 18, "color": "#7fc4e8", "opacity": 0.6},
               {"fn": "0", "x": [0.8, 2.6], "y": [1, 3.6], "grid": 8, "color": "#f2b77a"}],
  "curves3d": [{"x": "1.475", "y": "2.3", "z": "t", "t": [0, 2.66], "color": "#c2185b"},
               {"x": "1.7", "y": "2.3", "z": "t", "t": [0, 2.66], "color": "#c2185b"},
               {"x": "1.475", "y": "2.625", "z": "t", "t": [0, 2.66], "color": "#c2185b"},
               {"x": "1.7", "y": "2.625", "z": "t", "t": [0, 2.66], "color": "#c2185b"},
               {"x": "1.475 + 0.225*t", "y": "2.3", "z": "2.66", "t": [0, 1], "color": "#c2185b"},
               {"x": "1.475 + 0.225*t", "y": "2.625", "z": "2.66", "t": [0, 1], "color": "#c2185b"},
               {"x": "1.475", "y": "2.3 + 0.325*t", "z": "2.66", "t": [0, 1], "color": "#c2185b"},
               {"x": "1.7", "y": "2.3 + 0.325*t", "z": "2.66", "t": [0, 1], "color": "#c2185b"}],
  "points3d": [{"at": [1.6, 2.45, 0], "label": "Rᵢⱼ"}, {"at": [1.6, 2.45, 2.66], "label": "f(xᵢⱼ*, yᵢⱼ*)"}] }
```

Add up all $mn$ columns and you get an approximation of the whole volume:

$$V \approx \sum_{i=1}^{m} \sum_{j=1}^{n} f(x_{ij}^*, y_{ij}^*)\,\Delta A \tag{3}$$

Here $m$ and $n$ are the numbers of subintervals in the $x$- and $y$-directions, $(x_{ij}^*, y_{ij}^*)$ is the sample point in subrectangle $R_{ij}$, and $\Delta A = \Delta x\,\Delta y$ is the area of each subrectangle. The double sigma is less scary than it looks: it is just "for every subrectangle, evaluate $f$ at its sample point, multiply by the area, then add everything up." The order of the two sums does not matter for a finite sum; it is a single sum over $mn$ boxes, written with two indices because the boxes sit in a grid.

> **Figure 5 — All the columns.** The solid $S$ replaced by a block of orange rectangular columns, one over each subrectangle of $R$; their stepped tops follow the shape of the surface $z = f(x, y)$.

```plot
{ "type": "3d", "title": "Figure 5 — The columns together approximate S", "width": 460, "height": 380,
  "box": {"x": [0, 3], "y": [0, 4], "z": [0, 5]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "2 + 0.18*(1 + 0.325*ceil((y-1)/0.325))^2 - 0.2*(0.8 + 0.225*ceil((x-0.8)/0.225))", "x": [0.801, 2.6], "y": [1.001, 3.6], "grid": 64, "color": "#f2a65a"}] }
```

### Step 3: take the limit

As $m$ and $n$ grow, the columns get thinner and the stepped roof hugs the true surface, so we expect

$$V = \lim_{m, n \to \infty} \sum_{i=1}^{m} \sum_{j=1}^{n} f(x_{ij}^*, y_{ij}^*)\,\Delta A \tag{4}$$

> **Note (margin).** The double limit in Equation 4 means: you can make the double sum as close as you like to the number $V$ — whatever sample points $(x_{ij}^*, y_{ij}^*)$ in $R_{ij}$ are chosen — just by taking both $m$ and $n$ large enough.

Stewart *defines* the volume of $S$ by Equation 4, and remarks that this agrees with the slicing formula for volume from Section 6.2 (you will see why in Section 15.2, where slicing reappears as an iterated integral).

The same kind of limit turns up in many places besides volume — mass, probability, average value — and often $f$ is not positive at all (Section 15.5). So the limit itself gets a name.

> **Definition 5 — The double integral.** The **double integral** of $f$ over the rectangle $R$ is
> $$\iint_R f(x, y)\,dA = \lim_{m, n \to \infty} \sum_{i=1}^{m} \sum_{j=1}^{n} f(x_{ij}^*, y_{ij}^*)\,\Delta A$$
> if this limit exists.

Variables: $R$ is the rectangle of integration; $f(x, y)$ is the integrand; $dA$ is the "area element," the limiting version of $\Delta A = \Delta x\,\Delta y$; $m, n$, $(x_{ij}^*, y_{ij}^*)$ and $\Delta A$ are as in (3).

> **Note (margin).** Set Definition 5 beside Equation 2: same structure — sample, multiply by a size, sum, take the limit — with "length $\Delta x$" replaced by "area $\Delta A$."

**The precise meaning of the limit.** For every $\varepsilon > 0$ there is an integer $N$ such that

$$\left| \iint_R f(x, y)\,dA - \sum_{i=1}^{m} \sum_{j=1}^{n} f(x_{ij}^*, y_{ij}^*)\,\Delta A \right| < \varepsilon$$

for all integers $m$ and $n$ greater than $N$ and for **any** choice of sample points in the $R_{ij}$. ($\varepsilon$ is the error tolerance you are allowed to demand; $N$ is how fine the grid must be to meet it.) This is the same $\varepsilon$–$N$ game as the limit of a sequence in Section 11.1, with the extra demand that it work uniformly over every choice of sample points.

> **Note (margin).** Equal-sized subrectangles are a convenience. Unequal ones work too, provided **all** their dimensions shrink to 0 in the limit — otherwise a long thin strip could stay long and the sums need not settle down.

### Which functions are integrable?

$f$ is **integrable** over $R$ if the limit in Definition 5 exists. Advanced calculus proves:

- every **continuous** function on $R$ is integrable;
- more generally, $f$ is integrable if it is **bounded** — there is a constant $M$ with $|f(x, y)| \le M$ for all $(x, y)$ in $R$ — and continuous on $R$ except on finitely many smooth curves.

So a function with a jump along a line (a piecewise-defined tax schedule, a density that switches formula across a boundary) is still fine; what breaks integrability is unboundedness or wildly scattered discontinuities.

### A simpler-looking formula: upper right corners

The sample point may be anywhere in $R_{ij}$. If we always take the **upper right corner** $(x_i, y_j)$ (see Figure 3), the subscripts simplify:

$$\iint_R f(x, y)\,dA = \lim_{m, n \to \infty} \sum_{i=1}^{m} \sum_{j=1}^{n} f(x_i, y_j)\,\Delta A \tag{6}$$

Here $x_i$ is the right end of the $i$th $x$-subinterval and $y_j$ the top end of the $j$th $y$-subinterval. This is the two-variable version of the "right endpoint" Riemann sum.

### Volume as a double integral

Comparing (4) and Definition 5:

> **Volume.** If $f(x, y) \ge 0$, then the volume $V$ of the solid that lies above the rectangle $R$ and below the surface $z = f(x, y)$ is
> $$V = \iint_R f(x, y)\,dA$$

($V$ is the volume, $R$ the base rectangle, $f(x,y)$ the height of the roof above the point $(x,y)$.)

### Double Riemann sums

The finite sum in Definition 5,

$$\sum_{i=1}^{m} \sum_{j=1}^{n} f(x_{ij}^*, y_{ij}^*)\,\Delta A$$

is a **double Riemann sum**. It is how you *approximate* a double integral, exactly as (1) approximates a single one. When $f$ is positive it is the total volume of columns like those in Figure 5, hence an approximation of the volume under the graph and above $R$. When $f$ takes negative values, the columns below the $xy$-plane count negatively — keep that in mind for Example 3 in the next unit.

---

### Example 1 — Estimating a volume with four columns

Estimate the volume of the solid lying above the square $R = [0, 2] \times [0, 2]$ and below the elliptic paraboloid $z = 16 - x^2 - 2y^2$. Cut $R$ into four equal squares, use the upper right corner of each square $R_{ij}$ as the sample point, and sketch the solid together with the approximating boxes.

*Solution.* The four squares are shown in Figure 6. The paraboloid is the graph of $f(x, y) = 16 - x^2 - 2y^2$. Here $m = n = 2$, so $\Delta x = \Delta y = 1$ and each square has area $\Delta A = 1$.

The upper right corners are:

| square | $R_{11}$ | $R_{12}$ | $R_{21}$ | $R_{22}$ |
|---|---|---|---|---|
| corner $(x_i, y_j)$ | $(1, 1)$ | $(1, 2)$ | $(2, 1)$ | $(2, 2)$ |
| $f = 16 - x^2 - 2y^2$ | $16 - 1 - 2 = 13$ | $16 - 1 - 8 = 7$ | $16 - 4 - 2 = 10$ | $16 - 4 - 8 = 4$ |

The Riemann sum with $m = n = 2$ is

$$\begin{aligned}
V &\approx \sum_{i=1}^{2} \sum_{j=1}^{2} f(x_i, y_j)\,\Delta A \\
&= f(1, 1)\,\Delta A + f(1, 2)\,\Delta A + f(2, 1)\,\Delta A + f(2, 2)\,\Delta A \\
&= 13(1) + 7(1) + 10(1) + 4(1) = 34
\end{aligned}$$

That is the total volume of the four boxes in Figure 7.

Why is this an **underestimate**? $f$ decreases as $x$ or $y$ increases, so on each square the upper right corner is where $f$ is *smallest*. Every box therefore fits under the surface. Upper-right sums are lower bounds for decreasing functions — the same logic as right-endpoint sums for a decreasing $f(x)$ in Section 5.1, and exactly the reasoning Exercise 7 asks you to use.

> **Figure 6 — The four squares.** The square $[0, 2] \times [0, 2]$ in the $xy$-plane divided by $x = 1$ and $y = 1$ into $R_{11}$ (lower left), $R_{21}$ (lower right), $R_{12}$ (upper left), $R_{22}$ (upper right). The upper right corners $(1, 1)$, $(2, 1)$, $(1, 2)$, $(2, 2)$ are marked.

```plot
{ "title": "Figure 6 — R = [0, 2] × [0, 2] cut into four squares", "width": 340, "height": 320,
  "xRange": [-0.3, 2.6], "yRange": [-0.3, 2.5], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "fills": [{"polygon": [[0,0],[2,0],[2,2],[0,2]], "color": "#f2b77a", "opacity": 0.35}],
  "curves": [{"data": [[1,0],[1,2]], "mode": "line", "color": "#c06000"}, {"data": [[0,1],[2,1]], "mode": "line", "color": "#c06000"},
             {"data": [[0,0],[2,0],[2,2],[0,2],[0,0]], "mode": "line", "color": "#c06000"}],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}, {"x": 2, "y": 1, "label": "(2, 1)"}, {"x": 1, "y": 2, "label": "(1, 2)"}, {"x": 2, "y": 2, "label": "(2, 2)"}],
  "annotations": [{"x": 0.5, "y": 0.5, "text": "R₁₁"}, {"x": 1.5, "y": 0.5, "text": "R₂₁"}, {"x": 0.5, "y": 1.5, "text": "R₁₂"}, {"x": 1.5, "y": 1.5, "text": "R₂₂"}] }
```

> **Figure 7 — The paraboloid and the four boxes.** The surface $z = 16 - x^2 - 2y^2$ (blue) over $[0, 2] \times [0, 2]$, with $z$ running up to 16 at the origin. Inside it stand four orange boxes over the four squares, of heights 13, 7, 10 and 4; each box's top corner touches the surface at its upper right corner, so the boxes sit entirely beneath the surface.

```plot
{ "type": "3d", "title": "Figure 7 — z = 16 − x² − 2y² and the four boxes (V ≈ 34)", "width": 460, "height": 400,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 16]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "16 - ceil(x)^2 - 2*ceil(y)^2", "x": [0.001, 2], "y": [0.001, 2], "grid": 40, "color": "#f2a65a"},
               {"fn": "16 - x*x - 2*y*y", "x": [0, 2], "y": [0, 2], "grid": 20, "color": "#7fc4e8", "opacity": 0.35}] }
```

### Figure 8 — More squares, better estimates

Using more squares makes the columns resemble the true solid. With upper right corners again:

| squares | $m = n$ | Riemann sum |
|---|---|---|
| 4 | 2 | 34 |
| 16 | 4 | 41.5 |
| 64 | 8 | 44.875 |
| 256 | 16 | 46.46875 |

Section 15.2 will show that the exact volume is **48**. Notice the sums creep up toward 48 from below — consistent with the underestimate argument above — and that the error roughly halves each time $m$ and $n$ double ($14, 6.5, 3.1, 1.5$): corner sums have error proportional to the mesh width, just like left/right sums in one variable.

> **Figure 8 — Riemann sum approximations to the volume under $z = 16 - x^2 - 2y^2$.** Three blocks of light-blue columns over $[0, 2] \times [0, 2]$: (a) $m = n = 4$, $V \approx 41.5$; (b) $m = n = 8$, $V \approx 44.875$; (c) $m = n = 16$, $V \approx 46.46875$. As the grid refines, the stepped tops look more and more like the smooth paraboloid.

```plot
{ "type": "3d", "title": "Figure 8(a) — m = n = 4, V ≈ 41.5", "width": 360, "height": 320,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 16]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "16 - (ceil(x*2)/2)^2 - 2*(ceil(y*2)/2)^2", "x": [0.001, 2], "y": [0.001, 2], "grid": 48, "color": "#7fc4e8"}] }
```

```plot
{ "type": "3d", "title": "Figure 8(b) — m = n = 8, V ≈ 44.875", "width": 360, "height": 320,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 16]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "16 - (ceil(x*4)/4)^2 - 2*(ceil(y*4)/4)^2", "x": [0.001, 2], "y": [0.001, 2], "grid": 64, "color": "#7fc4e8"}] }
```

```plot
{ "type": "3d", "title": "Figure 8(c) — m = n = 16, V ≈ 46.46875", "width": 360, "height": 320,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 16]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "16 - (ceil(x*8)/8)^2 - 2*(ceil(y*8)/8)^2", "x": [0.001, 2], "y": [0.001, 2], "grid": 96, "color": "#7fc4e8"}] }
```

If you want to check a row of the table yourself, the $m = n = 4$ sum is

$$\sum_{i=1}^{4}\sum_{j=1}^{4}\Big(16 - \big(\tfrac{i}{2}\big)^2 - 2\big(\tfrac{j}{2}\big)^2\Big)\tfrac14
= \tfrac14\Big(16\cdot 16 - 4\cdot\tfrac{30}{4} - 2\cdot 4\cdot \tfrac{30}{4}\Big) = \tfrac14(256 - 30 - 60) = 41.5,$$

using $\sum_{i=1}^4 i^2 = 30$; the factor 4 in front of each square-sum counts the four values of the other index.

---

### Example 2 — Evaluating a double integral by recognising a volume

If $R = \{(x, y) \mid -1 \le x \le 1,\ -2 \le y \le 2\}$, evaluate

$$\iint_R \sqrt{1 - x^2}\,dA$$

*Solution.* Attacking this through Definition 5 — limits of double sums of square roots — would be miserable. But the integrand is never negative, $\sqrt{1 - x^2} \ge 0$, so the integral equals a **volume**, and that volume is a shape we know.

Set $z = \sqrt{1 - x^2}$. Squaring gives $x^2 + z^2 = 1$ with $z \ge 0$: the top half of a circular cylinder of radius 1 whose axis is the $y$-axis (the variable $y$ is missing, so the circle $x^2 + z^2 = 1$ is simply slid along $y$). The double integral is the volume of the solid $S$ under this half-cylinder and over $R$ (Figure 9).

Each cross-section perpendicular to the $y$-axis is a half-disk of radius 1, with area $\tfrac12\pi(1)^2$, and the solid runs for a length $4$ (from $y = -2$ to $y = 2$). So

$$\iint_R \sqrt{1 - x^2}\,dA = \tfrac12 \pi (1)^2 \times 4 = 2\pi$$

The lesson: before computing, ask whether the integral is a **known volume** (box, cylinder, cone, ball). Exercises 11–14 are built on exactly this move. It is the double-integral twin of evaluating $\int_{-1}^{1}\sqrt{1-x^2}\,dx = \pi/2$ as the area of a half-disk.

> **Figure 9 — Half-cylinder over R.** A solid $S$ shaped like a half-log: the upper half of the cylinder $x^2 + z^2 = 1$ lying along the $y$-axis, sitting on the rectangle $R$. Labelled points: $(0, 0, 1)$ at the top of the curved face, $(1, 0, 0)$ on the $x$-axis where the face meets the floor, and $(0, 2, 0)$ at the end of the solid on the $y$-axis.

```plot
{ "type": "3d", "title": "Figure 9 — z = √(1 − x²) over [−1, 1] × [−2, 2]: volume 2π", "width": 460, "height": 360,
  "box": {"x": [-1, 1], "y": [-2, 2], "z": [0, 1.2]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "sqrt(max(0, 1 - x*x))", "x": [-1, 1], "y": [-2, 2], "grid": 28, "color": "#7fc4e8"}],
  "points3d": [{"at": [0, 0, 1], "label": "(0, 0, 1)"}, {"at": [1, 0, 0], "label": "(1, 0, 0)"}, {"at": [0, 2, 0], "label": "(0, 2, 0)"}] }
```

---

*End of Unit 1 of Section 15.1. Unit 2 covers the Midpoint Rule (Example 3), average value (Example 4, the Colorado snowfall map) and the properties of double integrals (7–9).*
