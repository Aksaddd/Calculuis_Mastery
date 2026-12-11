# Section 4.7 — Optimization Problems

*Covers pp. 322–325 of the book (PDF pp. 350–353). The six-step recipe for turning a word problem into "find the absolute extremum of one function on one interval", then the first three worked problems: a fenced field, the cheapest can, and the closest point on a parabola. Examples 1–3, Notes 1–2, Figures 1–6.*

---

## Why this section matters

Sections 4.1 and 4.3 gave you the machinery: critical numbers, the Closed Interval Method, the First and Second Derivative Tests. This section is where that machinery earns its keep. The calculus in an optimization problem is almost never hard; a typical derivative here is one line. What is hard is the *modelling*: deciding what quantity you are optimizing, naming the unknowns, and squeezing every unknown but one out of the formula using the constraints of the problem.

Stewart motivates the topic with familiar goals: a firm wants low cost and high profit, a traveller wants a short trip, and in optics Fermat's Principle says light itself travels along the path of least time (you will prove Snell's Law from it in Exercise 63). The same pattern shows up everywhere in quantitative work: maximum-likelihood estimation in statistics, mean–variance portfolio choice in finance, and pricing problems in economics are all "write the objective, impose the constraint, differentiate, set to zero".

## Steps in solving optimization problems

Stewart adapts the general problem-solving principles of page 76 into a checklist. In my own words:

> **Steps in Solving Optimization Problems.**
> 1. **Understand the problem.** Read until you can say what is unknown, what is given, and what conditions tie them together.
> 2. **Draw a diagram** and mark the given and the unknown quantities on it.
> 3. **Introduce notation.** Give the quantity to be maximized or minimized a name (call it $Q$), and name the other unknowns ($a, b, c, \dots, x, y$). Suggestive letters help: $A$ for area, $h$ for height, $t$ for time.
> 4. **Express $Q$** in terms of some of those symbols.
> 5. **Reduce to one variable.** If $Q$ depends on several variables, use the given information to write equations relating them, and eliminate all but one, so that $Q = f(x)$. **Write down the domain** of $f$.
> 6. **Find the absolute maximum or minimum** of $f$ with the methods of Sections 4.1 and 4.3. If the domain is a closed interval, the Closed Interval Method applies.

Two pieces of advice the checklist hides:

- **Step 5's domain is not optional.** It decides which test you can use in Step 6. A closed interval means "compare critical values with endpoint values"; an open or infinite interval means you need a sign argument (the First Derivative Test for Absolute Extreme Values, below) or a limit argument.
- **Experiment before you model.** Plugging in two or three trial configurations, as Stewart does in Example 1, tells you roughly where the answer lies, and so catches algebra mistakes later.

### Example 1 — Fencing a field along a river

A farmer has 2400 ft of fencing to enclose a rectangular field bordering a straight river; the river side needs no fence. Which dimensions give the largest area?

*Solution.* **Try special cases first.** Figure 1 shows three ways to lay out the 2400 ft. A shallow, very wide field (depth 100, width 2200) has area $220{,}000\ \text{ft}^2$; a deep, narrow one (depth 1000, width 400) has $400{,}000\ \text{ft}^2$; something in between (depth 700, width 1000) does better, $700{,}000\ \text{ft}^2$. So the extremes lose, and the best shape is some intermediate one.

> **Figure 1 — Three trial layouts (not to scale in the book).** Three rectangles hang from the river bank (the top edge, unfenced). Left: depth 100 ft, width 2200 ft, area 220,000 ft². Middle: depth 700 ft, width 1000 ft, area 700,000 ft². Right: depth 1000 ft, width 400 ft, area 400,000 ft². Each uses exactly 2400 ft of fence on its three land sides.

```plot
{ "title": "Figure 1 — Three ways to use 2400 ft of fence (units of 100 ft)", "width": 520, "height": 260,
  "xRange": [-1, 42], "yRange": [-11.5, 2], "xStep": 5, "yStep": 2,
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2"}],
  "fills": [
    {"polygon": [[0,0],[22,0],[22,-1],[0,-1]], "color": "#5b8fd1"},
    {"polygon": [[24,0],[34,0],[34,-7],[24,-7]], "color": "#2f9e44"},
    {"polygon": [[36,0],[40,0],[40,-10],[36,-10]], "color": "#b04a2f"}
  ],
  "annotations": [
    {"x": 6, "y": 1.2, "text": "river", "color": "#1f6fb2"},
    {"x": 3, "y": -2.6, "text": "100 × 2200 = 220,000"},
    {"x": 24, "y": -8.4, "text": "700 × 1000 = 700,000"},
    {"x": 33, "y": -11, "text": "1000 × 400 = 400,000"}
  ] }
```

**Introduce notation.** Let $x$ be the depth and $y$ the width of the field, in feet (Figure 2). The area is
$$A = xy.$$
**Use the constraint to eliminate $y$.** The fence covers two depths and one width, so
$$2x + y = 2400 \quad\Longrightarrow\quad y = 2400 - 2x,$$
and therefore
$$A = x(2400 - 2x) = 2400x - 2x^2.$$

> **Figure 2 — The general case.** A rectangle against the river: the two sides perpendicular to the river have length $x$, the side parallel to it has length $y$, and the enclosed area is $A$.

```plot
{ "title": "Figure 2 — Depth x, width y, area A", "width": 420, "height": 260,
  "xRange": [-1, 13], "yRange": [-7.5, 1.8], "xStep": 2, "yStep": 2,
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2"}],
  "fills": [{"polygon": [[0,0],[12,0],[12,-6],[0,-6]]}],
  "curves": [{"data": [[0,0],[0,-6],[12,-6],[12,0]], "mode": "line", "color": "#333"}],
  "annotations": [
    {"x": 5.6, "y": 1.0, "text": "river (no fence)", "color": "#1f6fb2"},
    {"x": 6, "y": -6.8, "text": "y"}, {"x": -0.7, "y": -3, "text": "x"}, {"x": 12.3, "y": -3, "text": "x"},
    {"x": 6, "y": -3, "text": "A"}
  ] }
```

**Domain.** A depth must be nonnegative, and $x > 1200$ would force $y < 0$. So we maximize
$$A(x) = 2400x - 2x^2, \qquad 0 \le x \le 1200.$$
**Calculus.** $A'(x) = 2400 - 4x = 0$ gives the single critical number $x = 600$. The domain is closed, so compare:
$$A(0) = 0, \qquad A(600) = 720{,}000, \qquad A(1200) = 0.$$
The Closed Interval Method gives the maximum $A(600) = 720{,}000\ \text{ft}^2$. (Alternatively, $A''(x) = -4 < 0$ everywhere, so $A$ is concave down and its one local maximum is the absolute maximum.)

The field should be **600 ft deep and $y = 2400 - 1200 = 1200$ ft wide**: the side along the river is twice the depth. Notice the trial value 700,000 was already close; that is the payoff of experimenting first.

*Commentary.* The answer "width = 2 × depth" has a neat interpretation: at the optimum, one extra foot of fence is worth the same whether you add it to the width or split it between the two depths. That "equal marginal value" idea is the economist's version of $A'(x) = 0$, and you will see it again in Exercises 53–54.

### Example 2 — The cheapest one-litre can

A cylindrical can must hold 1 L of oil. Find the dimensions that minimize the cost of the metal.

*Solution.* Let $r$ be the radius and $h$ the height, in centimetres (Figure 3). Minimizing metal means minimizing total surface area: top, bottom, and side. Unrolling the side gives a rectangle with dimensions $2\pi r$ by $h$ (Figure 4), so
$$A = 2\pi r^2 + 2\pi r h.$$

> **Figure 3 — The can.** A right circular cylinder with base radius $r$ and height $h$.

```plot
{ "type": "3d", "title": "Figure 3 — Cylinder of radius r and height h", "width": 360, "height": 320,
  "box": {"x": [-1.2, 1.2], "y": [-1.2, 1.2], "z": [0, 2.2]}, "aspect": "equal",
  "paramSurfaces": [{"x": "cos(u)", "y": "sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 2], "grid": 24, "color": "#5b8fd1"}],
  "vectors3d": [{"from": [0, 0, 0], "to": [1, 0, 0], "label": "r"}, {"from": [1.1, 0, 0], "to": [1.1, 0, 2], "label": "h"}] }
```

> **Figure 4 — The can taken apart.** Two discs of radius $r$, each of area $\pi r^2$, and one rectangle of width $2\pi r$ (the circumference) and height $h$, with area $(2\pi r)h$.

```plot
{ "title": "Figure 4 — Top and bottom discs plus the unrolled side", "width": 460, "height": 300,
  "xRange": [-1.5, 8], "yRange": [-3.5, 3.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[1.5,-1],[7.783,-1],[7.783,1],[1.5,1]]}],
  "curves": [
    {"param": {"x": "cos(t) - 0.2", "y": "sin(t) + 2.2"}, "t": [0, 6.2832]},
    {"param": {"x": "cos(t) - 0.2", "y": "sin(t) - 2.2"}, "t": [0, 6.2832]}
  ],
  "annotations": [
    {"x": -0.2, "y": 2.2, "text": "πr²"}, {"x": -0.2, "y": -2.2, "text": "πr²"},
    {"x": 4.6, "y": 0, "text": "area (2πr)h"}, {"x": 4.6, "y": 1.4, "text": "2πr"}, {"x": 8.0, "y": 0, "text": "h"}
  ] }
```

**Constraint.** One litre is $1000\ \text{cm}^3$, so
$$\pi r^2 h = 1000 \quad\Longrightarrow\quad h = \frac{1000}{\pi r^2}.$$
Substituting,
$$A = 2\pi r^2 + 2\pi r\left(\frac{1000}{\pi r^2}\right) = 2\pi r^2 + \frac{2000}{r}.$$
**Domain.** Any positive radius works (a very thin can is just very tall), so we minimize
$$A(r) = 2\pi r^2 + \frac{2000}{r}, \qquad r > 0.$$
**Calculus.**
$$A'(r) = 4\pi r - \frac{2000}{r^2} = \frac{4(\pi r^3 - 500)}{r^2},$$
which is zero exactly when $\pi r^3 = 500$, so the only critical number is $r = \sqrt[3]{500/\pi} \approx 5.42$ cm.

The domain $(0, \infty)$ has no endpoints, so the Closed Interval Method is unavailable. Instead look at the sign of $A'$: the factor $\pi r^3 - 500$ is negative for $r < \sqrt[3]{500/\pi}$ and positive beyond it. So $A$ decreases all the way up to the critical number and increases all the way after it, which makes the critical number an **absolute** minimum, not just a local one. (A second argument: $A(r) \to \infty$ both as $r \to 0^+$, because of $2000/r$, and as $r \to \infty$, because of $2\pi r^2$; a continuous function blowing up at both ends of an interval must have a minimum in between, at a critical number. See Figure 5.)

> **Figure 5 — Graph of $y = A(r)$.** The surface area falls steeply from $+\infty$ near $r = 0$, bottoms out near $r \approx 5.4$ at about $554\ \text{cm}^2$, then rises like the parabola $2\pi r^2$.

```plot
{ "title": "Figure 5 — A(r) = 2πr² + 2000/r", "width": 460, "height": 300,
  "xRange": [0, 15], "yRange": [0, 2000], "xStep": 5, "yStep": 500, "xLabel": "r", "yLabel": "A",
  "curves": [{"fn": "2*PI*x*x + 2000/x", "domain": [0.9, 15], "label": "y = A(r)"}],
  "points": [{"x": 5.419, "y": 553.6, "label": "(5.42, 554)"}] }
```

The matching height is
$$h = \frac{1000}{\pi r^2} = \frac{1000}{\pi (500/\pi)^{2/3}} = 2\sqrt[3]{\frac{500}{\pi}} = 2r.$$
So the cheapest can has radius $\sqrt[3]{500/\pi} \approx 5.42$ cm and **height equal to its diameter**, about 10.84 cm.

*Commentary.* Real cans are usually taller than they are wide. The Applied Project at the end of the section (summarized in the next unit) explains why: wasted metal when the discs are cut out, and the cost of the seams, both push $h/r$ above 2.

> **Note 1 — First Derivative Test for Absolute Extreme Values.** The sign argument in Example 2 is worth stating once and for all. Let $c$ be a critical number of a continuous function $f$ defined on an interval.
> (a) If $f'(x) > 0$ for all $x < c$ and $f'(x) < 0$ for all $x > c$, then $f(c)$ is the **absolute maximum** value of $f$.
> (b) If $f'(x) < 0$ for all $x < c$ and $f'(x) > 0$ for all $x > c$, then $f(c)$ is the **absolute minimum** value of $f$.

Compare this with the ordinary First Derivative Test of Section 4.3, which only looks at $x$ *near* $c$ and so only certifies a *local* extremum. Here the sign condition holds on the whole interval, and that is what upgrades the conclusion to absolute. In practice: if your function has exactly one critical number on an interval and you can see the sign of $f'$ on each side, you are done.

> **Note 2 — Optimizing with implicit differentiation.** Instead of eliminating a variable, you can differentiate both the objective and the constraint implicitly.

Redo Example 2 this way. Keep both equations,
$$A = 2\pi r^2 + 2\pi r h, \qquad \pi r^2 h = 1000,$$
and treat $h$ as a function of $r$. Differentiating each with respect to $r$:
$$A' = 4\pi r + 2\pi h + 2\pi r h', \qquad 2\pi r h + \pi r^2 h' = 0.$$
At the minimum $A' = 0$. Dividing the first equation by $2\pi$ and the second by $\pi r$ gives
$$2r + h + r h' = 0, \qquad 2h + r h' = 0,$$
and subtracting the second from the first leaves $2r - h = 0$, i.e. $h = 2r$, the same answer with no cube roots. (The book prints the constraint as $\pi r^2 h = 100$ here; the constant does not matter, because it disappears on differentiation.)

*Commentary.* This trick is a first taste of **Lagrange multipliers** (Section 14.8): there you optimize $f(x, y)$ subject to $g(x, y) = k$ without solving the constraint, and the condition you get, $\nabla f = \lambda \nabla g$, is the multivariable version of what you just did.

### Example 3 — The point on a parabola closest to a given point

Find the point on the parabola $y^2 = 2x$ closest to $(1, 4)$.

*Solution.* The distance from $(1, 4)$ to a point $(x, y)$ is
$$d = \sqrt{(x - 1)^2 + (y - 4)^2}.$$
For $(x, y)$ on the parabola, $x = \tfrac12 y^2$, so
$$d = \sqrt{\left(\tfrac12 y^2 - 1\right)^2 + (y - 4)^2}.$$
(You could instead write $y = \sqrt{2x}$ and work in $x$, but that only covers the upper half of the parabola and introduces a square root; solving the constraint for $x$ is cleaner.)

> **Figure 6 — The parabola $y^2 = 2x$ and the point $(1, 4)$.** The parabola opens to the right with vertex at the origin. A segment joins $(1, 4)$ to a general point $(x, y)$ on the curve; the closest such point turns out to be $(2, 2)$.

```plot
{ "title": "Figure 6 — Closest point on y² = 2x to (1, 4)", "width": 420, "height": 340,
  "xRange": [-0.5, 5], "yRange": [-3.5, 5], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "t*t/2", "y": "t"}, "t": [-3.2, 3.2], "label": "y² = 2x"},
             {"data": [[1,4],[2,2]], "mode": "line", "color": "#b04a2f"}],
  "points": [{"x": 1, "y": 4, "label": "(1, 4)"}, {"x": 2, "y": 2, "label": "(2, 2)"}],
  "annotations": [{"x": 4.3, "y": 3.3, "text": "y² = 2x"}] }
```

**Minimize the square.** Square root is increasing, so $d$ and $d^2$ are smallest at the same point, and $d^2$ has no root to differentiate. Let
$$f(y) = d^2 = \left(\tfrac12 y^2 - 1\right)^2 + (y - 4)^2.$$
Then
$$f'(y) = 2\left(\tfrac12 y^2 - 1\right) y + 2(y - 4) = y^3 - 2y + 2y - 8 = y^3 - 8,$$
which vanishes only at $y = 2$. Since $f'(y) < 0$ for $y < 2$ and $f'(y) > 0$ for $y > 2$, the First Derivative Test for Absolute Extreme Values says the absolute minimum is at $y = 2$. (Geometrically it is also clear there must be a nearest point and no farthest one, since the parabola runs off to infinity.) Then $x = \tfrac12 y^2 = 2$, so the closest point is $(2, 2)$.

*Commentary.* "Minimize $d^2$ instead of $d$" is the most-used trick in the section. It is the same reason statisticians minimize the *sum of squared* errors in least squares: squaring is monotone on nonnegative numbers and kills the square roots. A quick check of the answer: the segment from $(1,4)$ to $(2,2)$ has slope $-2$; the parabola's tangent at $(2,2)$ has slope $dy/dx = 1/y = \tfrac12$. The product is $-1$, so the shortest segment meets the curve at a right angle, as it must.

---

*End of Unit 1 of Section 4.7. Unit 2 covers Examples 4–6 (the rowing-and-running problem, the rectangle in a semicircle, and maximizing revenue), applications to business and economics, and the Applied Project on the shape of a can.*
