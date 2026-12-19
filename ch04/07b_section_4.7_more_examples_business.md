# Section 4.7 — More Optimization; Business and Economics

*Covers pp. 325–327 and the Applied Project on pp. 333–334 of the book (PDF pp. 353–355 and 361–362). Three more worked problems (a mixed rowing/running trip, a rectangle in a semicircle solved two ways, a revenue-maximizing rebate), the vocabulary of demand, revenue and profit functions, and a guided project on why real cans are not shaped like the "optimal" one. Examples 4–6, Figures 7–10.*

---

## Example 4 — Row, then run

A man starts at point $A$ on one bank of a straight river 3 km wide and wants to reach point $B$ on the opposite bank, 8 km downstream, as fast as possible. He can row straight across to the point $C$ opposite $A$ and run the 8 km, row directly to $B$, or row to some point $D$ between $C$ and $B$ and run the rest. He rows at 6 km/h and runs at 8 km/h; the current is negligible. Where should he land?

> **Figure 7 — The river crossing.** The river is a vertical strip 3 km wide. $A$ is on the left bank; $C$ is directly across on the right bank; $B$ is 8 km down the right bank from $C$. The rowing path goes from $A$ to a landing point $D$ between $C$ and $B$, and the running path goes along the bank from $D$ to $B$.

```plot
{ "title": "Figure 7 — Row from A to D, run from D to B", "width": 360, "height": 400,
  "xRange": [-1, 4.5], "yRange": [-9, 1], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0,1],[3,1],[3,-9],[0,-9]], "color": "#5b8fd1", "opacity": 0.15}],
  "lines": [{"type": "vertical", "x": 0, "color": "#333"}, {"type": "vertical", "x": 3, "color": "#333"}],
  "curves": [{"data": [[0,0],[3,-3.4]], "mode": "line", "color": "#24603a"},
             {"data": [[3,-3.4],[3,-8]], "mode": "line", "color": "#2f9e44", "width": 3}],
  "points": [{"x": 0, "y": 0, "label": "A"}, {"x": 3, "y": 0, "label": "C"},
             {"x": 3, "y": -3.4, "label": "D"}, {"x": 3, "y": -8, "label": "B"}],
  "annotations": [{"x": 1.5, "y": 0.5, "text": "3 km"}, {"x": 3.9, "y": -5.7, "text": "8 − x"}, {"x": 3.6, "y": -1.7, "text": "x"}] }
```

*Solution.* Let $x = |CD|$. Then the running distance is $|DB| = 8 - x$, and by Pythagoras the rowing distance is $|AD| = \sqrt{x^2 + 9}$. Using time = distance/rate, the total time is
$$T(x) = \frac{\sqrt{x^2 + 9}}{6} + \frac{8 - x}{8}, \qquad 0 \le x \le 8.$$
The endpoints are real options: $x = 0$ means rowing straight across to $C$, and $x = 8$ means rowing all the way to $B$. Differentiate:
$$T'(x) = \frac{x}{6\sqrt{x^2 + 9}} - \frac18.$$
Set it to zero, remembering $x \ge 0$:
$$\frac{x}{6\sqrt{x^2 + 9}} = \frac18 \iff 4x = 3\sqrt{x^2 + 9} \iff 16x^2 = 9(x^2 + 9) \iff 7x^2 = 81 \iff x = \frac{9}{\sqrt7}.$$
(Squaring is reversible here only because both sides of $4x = 3\sqrt{x^2+9}$ are nonnegative; that is why the sign of $x$ matters.) The domain is closed, so evaluate $T$ at the critical number and both endpoints:
$$T(0) = 1.5, \qquad T\!\left(\frac{9}{\sqrt7}\right) = 1 + \frac{\sqrt7}{8} \approx 1.33, \qquad T(8) = \frac{\sqrt{73}}{6} \approx 1.42.$$
The smallest is at $x = 9/\sqrt7$. **He should land about $9/\sqrt7 \approx 3.4$ km downstream from $C$** and run the remaining $4.6$ km. Figure 8 shows the graph of $T$.

> **Figure 8 — Graph of $y = T(x)$ on $[0, 8]$.** It starts at 1.5 h, dips to a minimum of about 1.33 h at $x \approx 3.4$, and rises to about 1.42 h at $x = 8$.

```plot
{ "title": "Figure 8 — T(x) = √(x² + 9)/6 + (8 − x)/8", "width": 460, "height": 300,
  "xRange": [0, 8], "yRange": [0, 1.7], "xStep": 2, "yStep": 0.5, "xLabel": "x", "yLabel": "T",
  "curves": [{"fn": "sqrt(x*x + 9)/6 + (8 - x)/8", "domain": [0, 8], "label": "y = T(x)"}],
  "points": [{"x": 0, "y": 1.5, "label": "1.5"}, {"x": 3.402, "y": 1.3307, "label": "(3.40, 1.33)"}, {"x": 8, "y": 1.424, "label": "1.42"}] }
```

*Commentary.* Write $\theta$ for the angle the rowing path makes with the straight-across line $AC$. Then $x/\sqrt{x^2+9} = \sin\theta$, and the condition $T'(x) = 0$ reads $\sin\theta = 6/8$, the ratio of the two speeds. That is exactly Snell's Law for light passing between two media (Exercise 63): light "chooses" its path by the same calculation. Notice also the curve is very flat near the minimum: landing anywhere from 2 to 5 km downstream costs less than a minute extra. Flat optima are common and practically important; near the best choice, small errors are cheap.

## Example 5 — The largest rectangle in a semicircle

Find the area of the largest rectangle that can be inscribed in a semicircle of radius $r$.

*Solution 1 (algebraic).* Put the semicircle on the upper half of $x^2 + y^2 = r^2$. "Inscribed" means two vertices sit on the diameter (the $x$-axis) and two on the arc (Figure 9). Let $(x, y)$ be the vertex in the first quadrant. By symmetry the rectangle has width $2x$ and height $y$, so
$$A = 2xy.$$
Because $(x, y)$ is on the circle, $y = \sqrt{r^2 - x^2}$, giving
$$A = 2x\sqrt{r^2 - x^2}, \qquad 0 \le x \le r.$$

> **Figure 9 — Rectangle inscribed in a semicircle.** The upper half of the circle of radius $r$ centred at the origin; a rectangle with its base on the $x$-axis from $-x$ to $x$ and its top corners on the arc, the right one labelled $(x, y)$. Width $2x$, height $y$.

```plot
{ "title": "Figure 9 — Width 2x, height y, corner (x, y) on the circle (r = 1)", "width": 440, "height": 260,
  "xRange": [-1.25, 1.25], "yRange": [-0.15, 1.15], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "sqrt(1 - x*x)", "domain": [-1, 1]}],
  "fills": [{"polygon": [[-0.6,0],[0.6,0],[0.6,0.8],[-0.6,0.8]]}],
  "points": [{"x": 0.6, "y": 0.8, "label": "(x, y)"}, {"x": -1, "y": 0, "label": "−r"}, {"x": 1, "y": 0, "label": "r"}],
  "annotations": [{"x": 0, "y": 0.4, "text": "2x"}, {"x": 0.68, "y": 0.4, "text": "y"}] }
```

Differentiate with the Product Rule:
$$A' = 2\sqrt{r^2 - x^2} - \frac{2x^2}{\sqrt{r^2 - x^2}} = \frac{2(r^2 - 2x^2)}{\sqrt{r^2 - x^2}}.$$
This is zero when $2x^2 = r^2$, i.e. $x = r/\sqrt2$ (taking $x \ge 0$). Since $A(0) = A(r) = 0$ and $A > 0$ in between, this critical number gives the maximum:
$$A\!\left(\frac{r}{\sqrt2}\right) = 2\cdot\frac{r}{\sqrt2}\sqrt{r^2 - \frac{r^2}{2}} = 2\cdot\frac{r}{\sqrt2}\cdot\frac{r}{\sqrt2} = r^2.$$

*Solution 2 (trigonometric).* Parametrize the corner by the angle $\theta$ it makes with the positive $x$-axis (Figure 10): the corner is $(r\cos\theta, r\sin\theta)$, so the rectangle has width $2r\cos\theta$ and height $r\sin\theta$, and
$$A(\theta) = (2r\cos\theta)(r\sin\theta) = r^2(2\sin\theta\cos\theta) = r^2\sin 2\theta, \qquad 0 \le \theta \le \tfrac{\pi}{2}.$$
Since $\sin 2\theta \le 1$ with equality when $2\theta = \pi/2$, the maximum area is $r^2$, attained at $\theta = \pi/4$.

> **Figure 10 — The same rectangle described by an angle.** A radius from the origin to the upper-right corner makes angle $\theta$ with the $x$-axis; the half-width is $r\cos\theta$ and the height is $r\sin\theta$.

```plot
{ "title": "Figure 10 — Half-width r cos θ, height r sin θ (r = 1, θ = π/4)", "width": 440, "height": 260,
  "xRange": [-1.25, 1.25], "yRange": [-0.15, 1.15], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "sqrt(1 - x*x)", "domain": [-1, 1]},
             {"data": [[0,0],[0.7071,0.7071]], "mode": "line", "color": "#24603a"}],
  "fills": [{"polygon": [[-0.7071,0],[0.7071,0],[0.7071,0.7071],[-0.7071,0.7071]]}],
  "annotations": [{"x": 0.2, "y": 0.08, "text": "θ"}, {"x": 0.35, "y": -0.08, "text": "r cos θ"},
                  {"x": 0.9, "y": 0.35, "text": "r sin θ"}, {"x": 0.3, "y": 0.45, "text": "r"}] }
```

*Commentary.* Solution 2 uses no calculus at all: once the area is written as $r^2 \sin 2\theta$, its maximum is visible. The moral is that **the choice of variable** can matter more than the calculus. When a constraint is a circle, try an angle; when the constraint is a product (like $xy = $ constant), try logarithms or the AM–GM inequality. Both answers agree: $x = r/\sqrt2 = r\cos(\pi/4)$, so the best rectangle is twice as wide as it is tall.

## Applications to business and economics

Section 3.7 introduced the **marginal cost** $C'(x)$: if $C(x)$ is the cost of producing $x$ units, $C'(x)$ is its rate of change, roughly the cost of producing one more unit. Stewart now adds the selling side.

> **Definition (demand, revenue, profit).** Let $p(x)$ be the price per unit at which a company can sell $x$ units. Then $p$ is the **demand function** (or **price function**); normally it is decreasing, since selling more requires a lower price. With $x$ units sold at price $p(x)$:
> $$R(x) = x\,p(x) \quad\text{is the \textbf{revenue function}}, \qquad P(x) = R(x) - C(x) \quad\text{is the \textbf{profit function}}.$$
> Here $x$ is the number of units sold, $C(x)$ the total cost of producing them, $R(x)$ the total money taken in and $P(x)$ what is left over. The derivatives $R'$ and $P'$ are the **marginal revenue** and **marginal profit** functions.

Exercises 53–58 use these to minimize cost and maximize revenue and profit. Two facts you will prove there are worth knowing in advance: at a profit maximum, **marginal revenue equals marginal cost** ($P' = R' - C' = 0$), and at an average-cost minimum, **marginal cost equals average cost**. These are standard first-order conditions in microeconomics.

### Example 6 — How big a rebate?

A store sells 200 DVD burners a week at \$350 each. A survey says that each \$10 rebate offered raises weekly sales by 20 units. Find the demand and revenue functions, and the rebate that maximizes revenue.

*Solution.* Let $x$ be the number sold per week. The increase in sales over the current level is $x - 200$. Every 20 extra units costs \$10 in price, so each extra unit lowers the price by $\tfrac{1}{20}\cdot 10 = \tfrac12$ dollar. The demand function is therefore linear:
$$p(x) = 350 - \frac{10}{20}(x - 200) = 450 - \frac12 x.$$
The revenue is
$$R(x) = x\,p(x) = 450x - \frac12 x^2.$$
Then $R'(x) = 450 - x$, which is zero at $x = 450$. $R$ is a downward-opening parabola, so this is the absolute maximum (equivalently, $R' > 0$ before 450 and $R' < 0$ after, so the First Derivative Test for Absolute Extreme Values applies). The price at that sales level is
$$p(450) = 450 - \tfrac12(450) = 225,$$
so the rebate is $350 - 225 = 125$. **The store should offer a \$125 rebate**, selling 450 units for a weekly revenue of $R(450) = \$101{,}250$ (compared with $200 \times 350 = \$70{,}000$ now).

*Commentary.* Maximizing *revenue* ignores costs: each extra burner sold also has to be bought from a supplier. With a cost function you maximize profit $P = R - C$ instead, and the optimal rebate shrinks; Exercise 57(c) makes exactly this comparison. The general lesson from linear demand $p = a - bx$: revenue $ax - bx^2$ peaks at $x = a/(2b)$, halfway to the quantity at which the price would hit zero.

## Applied Project — The shape of a can

Example 2 said the cheapest can has $h = 2r$, height equal to diameter. Measure the cans in a kitchen cupboard and you find $h/r$ anywhere from about 2 to 3.8. The project (book pp. 333–334) explains the gap by refining the cost model in stages. A summary of its five tasks:

1. **Waste from cutting discs out of squares.** If the top and bottom are cut from squares of side $2r$, the metal used for them is $2(2r)^2 = 8r^2$, not $2\pi r^2$. Show that with this model the minimum occurs at $h/r = 8/\pi \approx 2.55$.
2. **Hexagonal cutting.** Cutting the discs from a tiling of regular hexagons wastes less. Show that the optimum becomes $h/r = 4\sqrt3/\pi \approx 2.21$.
3. **Paying for seams.** Add a cost for joining the side to the rims. With hexagonal cutting the cost is proportional to
$$4\sqrt3\,r^2 + 2\pi r h + k(4\pi r + h),$$
where $r$ and $h$ are the radius and height, the first two terms are the metal for the ends and the side, $4\pi r + h$ is the total length of seam (two rims of circumference $2\pi r$ plus one vertical seam of length $h$), and $k$ is the reciprocal of the length of seam that can be joined for the cost of one unit area of metal. Show that the minimum, for fixed volume $V$, satisfies
$$\frac{\sqrt[3]{V}}{k} = \sqrt[3]{\frac{\pi h}{r}}\cdot\frac{2\pi - h/r}{\pi\, h/r - 4\sqrt3}.$$
(Sketch of why: write $h = V/(\pi r^2)$, set the derivative of the cost with respect to $r$ to zero, and substitute $V = \pi r^3 (h/r)$; you get $r/k = (2\pi - h/r)/(\pi h/r - 4\sqrt3)$, and $\sqrt[3]{V} = r\sqrt[3]{\pi h/r}$.)
4. **`[GRAPH]`** Plot $\sqrt[3]{V}/k$ against $x = h/r$, and argue from the graph that when the can is large or joining is cheap the optimum is near $h/r \approx 2.21$, but when the can is small or joining is expensive $h/r$ should be considerably larger.
5. **Reality check.** The model predicts that big cans are nearly "square" (height ≈ diameter) and small cans are tall and thin. Check this against supermarket shelves and think of reasons for exceptions (stacking, labels, how the product is used).

*Commentary.* This is how applied optimization works in practice: the first model is clean and slightly wrong, and each refinement adds one real cost. The useful skill is seeing which neglected cost moves the answer the most.

---

*End of Unit 2 of Section 4.7. Unit 3 lists Exercises 1–74.*
