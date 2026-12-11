# Section 14.8 — Exercises

*Covers pp. 940–941 of the book (PDF pp. 968–969). Full set: Exercises 1–46. Stewart groups them by type; I preserve his groupings and numbering exactly. The math of each problem is given in full; the instructions are stated in my own words.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Reading constrained extremes from a picture (Exercises 1–2)

**1.** `[HINT]` The figure shows a contour map of $f$ and the curve $g(x, y) = 8$. Estimate the maximum and minimum values of $f$ on the constraint $g(x, y) = 8$, and justify your estimates.

> **Figure — Contour map of $f$ with the constraint curve $g(x, y) = 8$ (Exercise 1).** In the $xy$-plane, level curves of $f$ are labelled $70$ (a small oval just above the origin), $60$, $50$ and $40$ (progressively larger closed curves around it, opening upward and to the right), and $30$, $20$, $10$ (large arcs crossing the lower right part of the picture, below the $x$-axis). The constraint curve $g(x, y) = 8$ is a closed, slightly wavy loop around the $70$ and $60$ contours: it runs between the $60$ and $50$ contours near its top and reaches out to about the $30$ contour on its far left and right. The plot is a schematic redraw: contours $f = 80 - 10\left(x^2 + (y - 0.6)^2\right)$ and a loop whose $f$-values range roughly from $30$ to $59$, matching what the book's figure is designed to show.

```plot
{ "title": "Exercise 1 — level curves of f and the curve g(x, y) = 8 (schematic)", "width": 480, "height": 400,
  "xRange": [-3, 3], "yRange": [-2.2, 3.4], "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "1.000*cos(t)", "y": "0.6 + 1.000*sin(t)"}, "t": [0, 6.2832], "color": "#5aa9d6", "label": "70"},
    {"param": {"x": "1.414*cos(t)", "y": "0.6 + 1.414*sin(t)"}, "t": [0, 6.2832], "color": "#5aa9d6", "label": "60"},
    {"param": {"x": "1.732*cos(t)", "y": "0.6 + 1.732*sin(t)"}, "t": [0, 6.2832], "color": "#5aa9d6", "label": "50"},
    {"param": {"x": "2.000*cos(t)", "y": "0.6 + 2.000*sin(t)"}, "t": [0, 6.2832], "color": "#5aa9d6", "label": "40"},
    {"param": {"x": "2.236*cos(t)", "y": "0.6 + 2.236*sin(t)"}, "t": [0, 6.2832], "color": "#5aa9d6", "label": "30"},
    {"param": {"x": "2.449*cos(t)", "y": "0.6 + 2.449*sin(t)"}, "t": [-1.6, 1.0], "color": "#5aa9d6", "label": "20"},
    {"param": {"x": "2.646*cos(t)", "y": "0.6 + 2.646*sin(t)"}, "t": [-1.4, 0.8], "color": "#5aa9d6", "label": "10"},
    {"param": {"x": "2.236*cos(t)", "y": "0.6 + 1.45*sin(t)"}, "t": [0, 6.2832], "color": "#c2187a", "width": 2.5, "label": "g(x, y) = 8"}
  ] }
```

**2.** `[GRAPH]` (a) Graph the circle $x^2 + y^2 = 1$ with technology, and on the same axes draw several curves $x^2 + y = c$, adjusting $c$ until you have two curves that just touch the circle. What do those two values of $c$ represent?
(b) Use Lagrange multipliers to find the extreme values of $f(x, y) = x^2 + y$ subject to $x^2 + y^2 = 1$, and compare with part (a).

## One or two constraints (Exercises 3–17)

**3–17.** Use Lagrange multipliers to find the maximum and minimum values of $f$ subject to the given constraint(s).

**3.** `[HINT]` $f(x, y) = x^2 + y^2$; $\quad xy = 1$

**4.** $f(x, y) = 4x + 6y$; $\quad x^2 + y^2 = 13$

**5.** $f(x, y) = x^2 y$; $\quad x^2 + 2y^2 = 6$

**6.** $f(x, y) = e^{xy}$; $\quad x^3 + y^3 = 16$

**7.** $f(x, y, z) = 2x + 6y + 10z$; $\quad x^2 + y^2 + z^2 = 35$

**8.** $f(x, y, z) = 8x - 4z$; $\quad x^2 + 10y^2 + z^2 = 5$

**9.** $f(x, y, z) = xyz$; $\quad x^2 + 2y^2 + 3z^2 = 6$

**10.** $f(x, y, z) = x^2 y^2 z^2$; $\quad x^2 + y^2 + z^2 = 1$

**11.** `[HINT]` $f(x, y, z) = x^2 + y^2 + z^2$; $\quad x^4 + y^4 + z^4 = 1$

**12.** $f(x, y, z) = x^4 + y^4 + z^4$; $\quad x^2 + y^2 + z^2 = 1$

**13.** $f(x, y, z, t) = x + y + z + t$; $\quad x^2 + y^2 + z^2 + t^2 = 1$

**14.** $f(x_1, x_2, \dots, x_n) = x_1 + x_2 + \cdots + x_n$; $\quad x_1^2 + x_2^2 + \cdots + x_n^2 = 1$

**15.** $f(x, y, z) = x + 2y$; $\quad x + y + z = 1, \quad y^2 + z^2 = 4$

**16.** $f(x, y, z) = 3x - y - 3z$; $\quad x + y - z = 0, \quad x^2 + 2z^2 = 1$

**17.** $f(x, y, z) = yz + xy$; $\quad xy = 1, \quad y^2 + z^2 = 1$

## Extremes on a region (Exercises 18–19)

**18–19.** Find the extreme values of $f$ on the region described by the inequality.

**18.** $f(x, y) = 2x^2 + 3y^2 - 4x - 5$, $\quad x^2 + y^2 \le 16$

**19.** `[HINT]` $f(x, y) = e^{-xy}$, $\quad x^2 + 4y^2 \le 1$

## When the method fails (Exercises 20–22)

**20.** `[GRAPH]` Consider maximizing $f(x, y) = 2x + 3y$ subject to $\sqrt{x} + \sqrt{y} = 5$.
(a) Attempt the problem with Lagrange multipliers.
(b) Is $f(25, 0)$ larger than the value you found in part (a)?
(c) Solve the problem graphically, plotting the constraint curve together with several level curves of $f$.
(d) Explain why Lagrange multipliers do not solve this problem.
(e) What does $f(9, 4)$ represent?

**21.** Consider minimizing $f(x, y) = x$ on the piriform curve $y^2 + x^4 - x^3 = 0$.
(a) Attempt the problem with Lagrange multipliers.
(b) Show that the minimum is $f(0, 0) = 0$, yet the condition $\nabla f(0, 0) = \lambda \nabla g(0, 0)$ holds for no value of $\lambda$.
(c) Explain why the method misses the minimum here.

**22.** `[CAS]` (a) If your CAS can plot implicitly defined curves, use it to estimate graphically the minimum and maximum of $f(x, y) = x^3 + y^3 + 3xy$ subject to $(x - 3)^2 + (y - 3)^2 = 9$.
(b) Redo part (a) with Lagrange multipliers, solving the resulting equations numerically with the CAS, and compare.

## Economics and geometry (Exercises 23–26)

**23.** Total production $P$ of a product depends on the labor $L$ and the capital investment $K$. The Cobb-Douglas model of Sections 14.1 and 14.3 is $P = bL^\alpha K^{1-\alpha}$, with positive constants $b$ and $\alpha$, $\alpha < 1$. Labor costs $m$ per unit, capital costs $n$ per unit, and the total budget is $p$ dollars, so production is maximized subject to $mL + nK = p$. Show that the maximum occurs at
$$L = \frac{\alpha p}{m} \qquad \text{and} \qquad K = \frac{(1 - \alpha)p}{n}.$$

**24.** Continuing Exercise 23, now fix production at $bL^\alpha K^{1-\alpha} = Q$ for a constant $Q$. Which $L$ and $K$ minimize the cost $C(L, K) = mL + nK$?

**25.** `[HINT]` Prove with Lagrange multipliers that, among rectangles of a given perimeter $p$, the one of largest area is a square.

**26.** Prove with Lagrange multipliers that, among triangles of a given perimeter $p$, the one of largest area is equilateral. (Stewart's hint: use Heron's formula $A = \sqrt{s(s - x)(s - y)(s - z)}$, where $s = p/2$ and $x, y, z$ are the side lengths.)

## Section 14.7 problems redone with Lagrange multipliers (Exercises 27–39)

**27–39.** Give an alternative solution, using Lagrange multipliers, to the indicated exercise of Section 14.7. (For convenience the 14.7 problem is summarized in brackets.)

**27.** Exercise 39 [shortest distance from $(2, 1, -1)$ to the plane $x + y - z = 1$]

**28.** Exercise 40 [point of the plane $x - y + z = 4$ closest to $(1, 2, 3)$]

**29.** Exercise 41 [points of the cone $z^2 = x^2 + y^2$ closest to $(4, 2, 0)$]

**30.** Exercise 42 [points of the surface $y^2 = 9 + xz$ closest to the origin]

**31.** Exercise 43 [three positive numbers with sum $100$ and maximal product]

**32.** Exercise 44 [three positive numbers with sum $12$ and smallest possible sum of squares]

**33.** Exercise 45 [largest rectangular box inscribed in a sphere of radius $r$]

**34.** Exercise 46 [box of volume $1000\ \text{cm}^3$ with least surface area]

**35.** `[HINT]` Exercise 47 [largest first-octant box with three faces in the coordinate planes and one vertex in the plane $x + 2y + 3z = 6$]

**36.** Exercise 48 [box of largest volume with total surface area $64\ \text{cm}^2$]

**37.** Exercise 49 [box of largest volume whose twelve edges have total length $c$]

**38.** Exercise 50 [aquarium of volume $V$ with slate base costing five times as much per unit area as the glass sides: cheapest dimensions]

**39.** Exercise 53 [largest box whose diagonal has a given length $L$]

## Harder constrained problems (Exercises 40–46)

**40.** A rectangular box has surface area $1500\ \text{cm}^2$ and total edge length $200$ cm. Find its maximum and minimum possible volumes.

**41.** The plane $x + y + 2z = 2$ cuts the paraboloid $z = x^2 + y^2$ in an ellipse. Find the points of this ellipse nearest to and farthest from the origin.

**42.** `[GRAPH]` The plane $4x - 3y + 8z = 5$ cuts the cone $z^2 = x^2 + y^2$ in an ellipse.
(a) Graph the cone, the plane and the ellipse.
(b) Use Lagrange multipliers to find the highest and lowest points of the ellipse.

**43–44.** `[CAS]` Find the maximum and minimum of $f$ subject to the given constraints, letting a CAS solve the Lagrange system. (If it returns only one solution, extra commands may be needed to find the others.)

**43.** $f(x, y, z) = ye^{x - z}$; $\quad 9x^2 + 4y^2 + 36z^2 = 36, \quad xy + yz = 1$

**44.** $f(x, y, z) = x + y + z$; $\quad x^2 - y^2 = z, \quad x^2 + z^2 = 4$

**45.** `[HINT]` (a) Maximize
$$f(x_1, x_2, \dots, x_n) = \sqrt[n]{x_1 x_2 \cdots x_n}$$
over positive numbers $x_1, \dots, x_n$ with $x_1 + x_2 + \cdots + x_n = c$, where $c$ is a constant.
(b) Deduce from (a) that for positive numbers $x_1, \dots, x_n$,
$$\sqrt[n]{x_1 x_2 \cdots x_n} \le \frac{x_1 + x_2 + \cdots + x_n}{n},$$
i.e. the geometric mean never exceeds the arithmetic mean. When are the two means equal?

**46.** (a) Maximize $\sum_{i=1}^n x_i y_i$ subject to $\sum_{i=1}^n x_i^2 = 1$ and $\sum_{i=1}^n y_i^2 = 1$.
(b) Substitute
$$x_i = \frac{a_i}{\sqrt{\sum a_j^2}} \qquad \text{and} \qquad y_i = \frac{b_i}{\sqrt{\sum b_j^2}}$$
to prove that
$$\sum a_i b_i \le \sqrt{\sum a_j^2}\, \sqrt{\sum b_j^2}$$
for all real $a_1, \dots, a_n, b_1, \dots, b_n$: the **Cauchy-Schwarz Inequality**.

---

## Study guide

**Must-do set.**

- **1** and **2**: train the geometric picture (touching level curves) before any algebra. In 2, the two touching values of $c$ *are* the max and min.
- **3**: an unbounded constraint. Lagrange gives a minimum; you must argue that there is no maximum (points of $xy = 1$ can be arbitrarily far from the origin).
- **5**, **9**, **10**: the "multiply each equation by its missing variable" trick from Example 1, and careful case splitting when a variable can be $0$.
- **15** or **16**: two constraints, Equation 16 in practice.
- **18** or **19**: interior critical points plus a Lagrange boundary, Example 3 style.
- **20** and **21**: the two classic failure modes. In 20 the constraint curve has **endpoints** ($(25, 0)$ and $(0, 25)$), which Lagrange never sees; in 21, $\nabla g = \mathbf 0$ at the cusp. Know both.
- **23**: the Cobb-Douglas budget problem; the answer says to spend the fraction $\alpha$ of the budget on labor, a result worth remembering for economics.
- **45** and **46**: AM-GM and Cauchy-Schwarz as Lagrange problems. These two inequalities are used constantly in probability, statistics and finance (e.g. correlation lies in $[-1, 1]$ because of Cauchy-Schwarz).

**Habits these exercises enforce.** Factor instead of dividing (so you do not lose the case "variable $= 0$"); optimize $d^2$ rather than $d$; check that the constraint set is closed and bounded before reading off a max and a min; and check $\nabla g \ne \mathbf 0$ (and, with two constraints, that $\nabla g$ and $\nabla h$ are not parallel) on the constraint.

**Optional.** 22, 43, 44 (CAS practice), 40–42 (two constraints with geometry), 27–39 (compare with your 14.7 solutions: Lagrange is usually shorter for the box problems and the distance problems).
