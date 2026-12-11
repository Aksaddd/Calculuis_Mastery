# Chapter 3 — Problems Plus

*Covers pp. 265–269 of the book (PDF pp. 293–297). Stewart's two worked examples (a pair of common tangents to two parabolas, and the values of $c$ for which $\ln x = cx^2$ has exactly one solution), followed by all 31 Chapter 3 challenge problems, each transcribed in full with a short strategy note (not a solution).*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (None of the problems in this range carries one: the Problems Plus pages have no cyan boxes.)
- `[GRAPH]` — graphing calculator or software recommended (Problem 2).
- `[CAS]` — computer algebra system required (Problem 22).

---

## Before you look at the examples

Stewart's advice: *cover up the solution and try it yourself first.* Both examples below are about the same geometric idea, which runs through the whole problem set: **two curves "just touch" exactly when they share a point and a slope.** "Tangent to both curves", "have a common tangent line", "intersect in exactly one point" and "the curves just touch" are all translated into the same pair of equations,

$$\text{same height:}\quad f(a) = g(a), \qquad\qquad \text{same slope:}\quad f'(a) = g'(a),$$

where $f$ and $g$ are the two functions whose graphs touch and $a$ is the $x$-coordinate of the point of contact. (For a line tangent to two *different* points of two curves, as in Example 1, the "same slope" condition is replaced by "the slope of the connecting segment equals the slope of each tangent".) Problems 2, 9, 23, 27 and the reflection problems 18–19 are all variations on this theme.

---

### Example 1 — Common tangents to $y = 1 + x^2$ and $y = -1 - x^2$

How many lines are tangent to both of the parabolas $y = -1 - x^2$ and $y = 1 + x^2$? Find the coordinates of the points at which these tangents touch the parabolas.

***Solution.*** To gain insight into this problem, it is essential to **draw a diagram**. So we sketch the parabolas $y = 1 + x^2$ (which is the standard parabola $y = x^2$ shifted 1 unit upward) and $y = -1 - x^2$ (which is obtained by reflecting the first parabola about the $x$-axis). If we try to draw a line tangent to both parabolas, we soon discover that there are only two possibilities, as illustrated in Figure 1.

> **Figure 1 — The two common tangents.** Upper parabola $y = 1 + x^2$ (blue) with vertex at $(0, 1)$, marked "1" on the $y$-axis; lower parabola $y = -1 - x^2$ (blue) with vertex at $(0, -1)$, marked "−1". Two straight lines (magenta) cross at the origin, one rising steeply to the right and one falling steeply to the right; each grazes the upper parabola on one side and the lower parabola on the other. The point of tangency on the upper parabola, to the right of the $y$-axis, is labelled $P$; the matching point on the lower parabola, to the left, is labelled $Q$.

```plot
{
  "title": "Figure 1 — lines tangent to both y = 1 + x² and y = −1 − x²",
  "width": 420, "height": 400,
  "xRange": [-2.5, 2.5], "yRange": [-4.5, 4.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "1 + x*x", "domain": [-1.9, 1.9], "color": "#1aa3d9", "width": 2.2, "label": "y = 1 + x²"},
    {"fn": "-1 - x*x", "domain": [-1.9, 1.9], "color": "#1aa3d9", "width": 2.2, "label": "y = −1 − x²"},
    {"fn": "2*x", "domain": [-2.2, 2.2], "color": "#c2185b", "width": 1.8, "label": "y = 2x"},
    {"fn": "-2*x", "domain": [-2.2, 2.2], "color": "#c2185b", "width": 1.8, "label": "y = −2x"}
  ],
  "points": [
    {"x": 1, "y": 2, "style": "filled", "label": "P (1, 2)"},
    {"x": -1, "y": -2, "style": "filled", "label": "Q (−1, −2)"},
    {"x": -1, "y": 2, "style": "filled", "label": "(−1, 2)"},
    {"x": 1, "y": -2, "style": "filled", "label": "(1, −2)"}
  ],
  "caption": "Only two lines touch both parabolas; by symmetry both pass through the origin."
}
```

Let $P$ be a point at which one of these tangents touches the upper parabola and let $a$ be its $x$-coordinate. (**The choice of notation for the unknown is important.** Of course we could have used $b$ or $c$ or $x_0$ or $x_1$ instead of $a$. However, it's not advisable to use $x$ in place of $a$ because that $x$ could be confused with the variable $x$ in the equation of the parabola.) Then, since $P$ lies on the parabola $y = 1 + x^2$, its $y$-coordinate must be $1 + a^2$. Because of the symmetry shown in Figure 1, the coordinates of the point $Q$ where the tangent touches the lower parabola must be $(-a, -(1 + a^2))$.

*Why the symmetry is legitimate.* The two parabolas are carried into each other by the half-turn $(x, y) \mapsto (-x, -y)$ about the origin (reflect in the $x$-axis, then in the $y$-axis). A half-turn maps lines to lines and tangents to tangents, so it maps a common tangent to a common tangent, and it maps the touching point $P = (a, 1 + a^2)$ to $(-a, -(1 + a^2))$ on the lower parabola. Granting that the common tangent is carried to itself (as Figure 1 shows), the second touching point is exactly that image.

To use the given information that the line is a tangent, we equate the slope of the line $PQ$ to the slope of the tangent line at $P$. We have

$$m_{PQ} = \frac{1 + a^2 - \bigl(-1 - a^2\bigr)}{a - (-a)} = \frac{2 + 2a^2}{2a} = \frac{1 + a^2}{a}$$

where $m_{PQ}$ is the slope of the segment from $Q = (-a, -1 - a^2)$ to $P = (a, 1 + a^2)$.

If $f(x) = 1 + x^2$, then the slope of the tangent line at $P$ is $f'(a) = 2a$. Thus the condition that we need to use is that

$$\frac{1 + a^2}{a} = 2a$$

Solving this equation, we get $1 + a^2 = 2a^2$, so $a^2 = 1$ and $a = \pm 1$. Therefore the points are $(1, 2)$ and $(-1, -2)$. By symmetry, the two remaining points are $(-1, 2)$ and $(1, -2)$. $\blacksquare$

**Looking back.** The tangent at $(1, 2)$ is $y - 2 = 2(x - 1)$, that is, $y = 2x$, which passes through the origin and meets the lower parabola at $(-1, -2)$, where the slope of $y = -1 - x^2$ is $-2(-1) = 2$. ✓ The other line is $y = -2x$. So there are **exactly two** common tangents, $y = \pm 2x$, touching the parabolas at the four points $(\pm 1, \pm 2)$ (signs matched as above).

**Common trap.** Using the same letter for the two touching points (say $P = (a, 1 + a^2)$ and $Q = (a, -1 - a^2)$) forces the segment $PQ$ to be vertical. The two touching points are generally at *different* $x$-coordinates; either name them separately and solve two equations, or (as here) use a symmetry to tie them together and cut the unknowns to one.

**Where this goes.** Common tangents appear again in Problem 27 (two points of one curve sharing a tangent) and in economics as the *supporting line* of a convex set: the line touching two concave production possibility curves is the price line in a two-country trade model, and in finance the **capital market line** is the line from the risk-free point tangent to the efficient frontier.

---

### Example 2 — When does $\ln x = cx^2$ have exactly one solution?

For what values of $c$ does the equation $\ln x = cx^2$ have exactly one solution?

***Solution.*** One of the most important principles of problem solving is to **draw a diagram**, even if the problem as stated doesn't explicitly mention a geometric situation. Our present problem can be reformulated geometrically as follows: for what values of $c$ does the curve $y = \ln x$ intersect the curve $y = cx^2$ in exactly one point?

Let's start by graphing $y = \ln x$ and $y = cx^2$ for various values of $c$. We know that, for $c \neq 0$, $y = cx^2$ is a parabola that opens upward if $c > 0$ and downward if $c < 0$. Figure 2 shows the parabolas $y = cx^2$ for several positive values of $c$. Most of them don't intersect $y = \ln x$ at all and one intersects twice. We have the feeling that there must be a value of $c$ (somewhere between 0.1 and 0.3) for which the curves intersect exactly once, as in Figure 3.

> **Figure 2 — Upward parabolas against $y = \ln x$.** The curve $y = \ln x$ (magenta) rises from $-\infty$ near the $y$-axis, crosses the $x$-axis at $x = 1$ and climbs slowly. Five parabolas $y = cx^2$ through the origin are drawn, labelled from steepest to flattest $3x^2$, $x^2$, $\tfrac12 x^2$, $0.3x^2$, $0.1x^2$. The first four stay above $\ln x$ everywhere; the flattest one, $0.1x^2$, crosses the logarithm curve twice.

```plot
{
  "title": "Figure 2 — y = ln x and y = cx² for c = 3, 1, ½, 0.3, 0.1",
  "width": 460, "height": 360,
  "xRange": [-0.5, 5], "yRange": [-2, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "log(x)", "domain": [0.14, 5], "color": "#c2185b", "width": 2.4, "label": "y = ln x"},
    {"fn": "3*x*x", "domain": [-1, 1], "color": "#7b3fa0", "width": 1.6, "label": "3x²"},
    {"fn": "x*x", "domain": [-1.7, 1.7], "color": "#2e9e4f", "width": 1.6, "label": "x²"},
    {"fn": "0.5*x*x", "domain": [-2.4, 2.4], "color": "#1aa3d9", "width": 1.6, "label": "½x²"},
    {"fn": "0.3*x*x", "domain": [-3, 3.1], "color": "#f08c1a", "width": 1.6, "label": "0.3x²"},
    {"fn": "0.1*x*x", "domain": [-3, 5], "color": "#555555", "width": 1.6, "label": "0.1x²"}
  ],
  "caption": "c = 3, 1, ½, 0.3: no intersection. c = 0.1: two intersections. Somewhere in between the curves just touch."
}
```

> **Figure 3 — The parabola that just touches.** The curve $y = \ln x$ (magenta) and one parabola $y = cx^2$ (blue), labelled "$y = cx^2$, $c = ?$". The parabola touches the logarithm curve at a single point above $x = a$ on the $x$-axis, where the two curves have a common tangent; elsewhere the parabola lies above $\ln x$.

```plot
{
  "title": "Figure 3 — y = cx² tangent to y = ln x (c = 1/(2e), a = √e)",
  "width": 460, "height": 340,
  "xRange": [-0.5, 4], "yRange": [-2, 2],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "log(x)", "domain": [0.14, 4], "color": "#c2185b", "width": 2.4, "label": "y = ln x"},
    {"fn": "x*x/(2*E)", "domain": [-3, 3.3], "color": "#1aa3d9", "width": 2, "label": "y = cx²"},
    {"fn": "0.5 + (x - sqrt(E))/sqrt(E)", "domain": [0.9, 2.6], "color": "#888888", "width": 1.2, "label": "common tangent"}
  ],
  "points": [
    {"x": 1.6487, "y": 0.5, "style": "filled", "label": "(a, ln a)"},
    {"x": 1.6487, "y": 0, "style": "open", "label": "a"}
  ],
  "lines": [
    {"type": "vertical", "x": 1.6487, "color": "#999", "dash": "4 4"}
  ],
  "caption": "At x = a the two curves share both a height and a slope."
}
```

To find that particular value of $c$, we let $a$ be the $x$-coordinate of the single point of intersection. In other words, $\ln a = ca^2$, so $a$ is the unique solution of the given equation. We see from Figure 3 that the curves just touch, so they have a common tangent line when $x = a$. That means the curves $y = \ln x$ and $y = cx^2$ have the same slope when $x = a$. Therefore

$$\frac{1}{a} = 2ca$$

(the left side is the derivative of $\ln x$ at $x = a$; the right side is the derivative of $cx^2$ at $x = a$).

Solving the equations $\ln a = ca^2$ and $1/a = 2ca$, we get (from the second, $ca^2 = \tfrac{1}{2}$, i.e. $a^2 = \tfrac{1}{2c}$)

$$\ln a = ca^2 = c \cdot \frac{1}{2c} = \frac{1}{2}$$

Thus $a = e^{1/2}$ and

$$c = \frac{\ln a}{a^2} = \frac{\ln e^{1/2}}{e} = \frac{1}{2e}$$

For negative values of $c$ we have the situation illustrated in Figure 4: all parabolas $y = cx^2$ with negative values of $c$ intersect $y = \ln x$ exactly once. And let's not forget about $c = 0$: the curve $y = 0x^2 = 0$ is just the $x$-axis, which intersects $y = \ln x$ exactly once.

> **Figure 4 — Downward parabolas against $y = \ln x$.** The curve $y = \ln x$ (magenta, labelled) rises through $(1, 0)$. Several parabolas $y = cx^2$ with $c < 0$ (different colours, from flat to steep) open downward from the origin. Each one crosses the steep lower branch of $\ln x$ exactly once, at some $x$ between 0 and 1.

```plot
{
  "title": "Figure 4 — y = ln x and y = cx² for c < 0",
  "width": 440, "height": 360,
  "xRange": [-2, 3], "yRange": [-3, 1.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "log(x)", "domain": [0.05, 3], "color": "#c2185b", "width": 2.4, "label": "y = ln x"},
    {"fn": "-0.2*x*x", "domain": [-2, 3], "color": "#1aa3d9", "width": 1.6, "label": "c = −0.2"},
    {"fn": "-0.5*x*x", "domain": [-2, 2.45], "color": "#f08c1a", "width": 1.6, "label": "c = −0.5"},
    {"fn": "-1*x*x", "domain": [-1.73, 1.73], "color": "#7b3fa0", "width": 1.6, "label": "c = −1"},
    {"fn": "-3*x*x", "domain": [-1, 1], "color": "#2e9e4f", "width": 1.6, "label": "c = −3"},
    {"fn": "-8*x*x", "domain": [-0.61, 0.61], "color": "#555555", "width": 1.6, "label": "c = −8"}
  ],
  "caption": "For x > 0 a downward parabola decreases from 0 while ln x increases from −∞, so they cross exactly once."
}
```

To summarize, the required values of $c$ are $c = 1/(2e)$ and $c \leq 0$. $\blacksquare$

**Why "exactly once" for $c \le 0$.** On $(0, \infty)$ the function $h(x) = \ln x - cx^2$, where $c \le 0$, is increasing (its derivative $1/x - 2cx$ is positive), tends to $-\infty$ as $x \to 0^+$ and to $+\infty$ as $x \to \infty$. By the Intermediate Value Theorem it has a zero, and because it is increasing it has only one. The figure suggests this; the monotonicity argument proves it, and Chapter 4 makes "increasing because $h' > 0$" official (Section 4.3).

**Why exactly two for $0 < c < 1/(2e)$ and none for $c > 1/(2e)$.** Rewrite the equation as $c = \ln x / x^2$. The function $g(x) = \ln x/x^2$ rises from $-\infty$ to a maximum value $1/(2e)$ at $x = \sqrt e$ and then falls back toward 0. A horizontal line $y = c$ meets that graph twice when $0 < c < 1/(2e)$, once when $c = 1/(2e)$ or $c \le 0$, and never when $c > 1/(2e)$. This "separate the parameter and look at the range" move is the Chapter 4 way to solve the same problem; Problems 23 and 24 invite it.

**Connection.** "How many solutions does an equation with a parameter have?" is the question behind **bifurcation** in dynamical systems and behind the existence of equilibria in economic models: the critical parameter value is the one where two curves become tangent, exactly as here.

---

## Problems

*Each problem below is transcribed in full, followed by a short strategy note (not a solution).*

### Tangent lines and geometry (Problems 1–3)

**1.** Find points $P$ and $Q$ on the parabola $y = 1 - x^2$ so that the triangle $ABC$ formed by the $x$-axis and the tangent lines at $P$ and $Q$ is an equilateral triangle.

> **Figure for Problem 1 — An equilateral triangle from two tangents.** The parabola $y = 1 - x^2$ (blue), an arch with vertex on the positive $y$-axis. Two tangent lines (magenta) touch it at $P$ (left side) and $Q$ (right side), symmetric about the $y$-axis. They meet above the vertex at the point $A$ on the $y$-axis and cross the $x$-axis at $B$ (left) and $C$ (right), so that $ABC$ is a triangle standing on the $x$-axis with the parabola's arch inside it. The origin $0$ is marked between $B$ and $C$.

```plot
{
  "title": "Figure for Problem 1 — tangents to y = 1 − x² forming triangle ABC",
  "width": 400, "height": 340,
  "xRange": [-1.5, 1.5], "yRange": [-0.3, 2],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "1 - x*x", "domain": [-1.05, 1.05], "color": "#1aa3d9", "width": 2.2, "label": "y = 1 − x²"},
    {"data": [[-1.0104, 0], [0, 1.75], [1.0104, 0]], "mode": "line", "color": "#c2185b", "width": 1.8}
  ],
  "points": [
    {"x": 0, "y": 1.75, "style": "filled", "label": "A"},
    {"x": -1.0104, "y": 0, "style": "filled", "label": "B"},
    {"x": 1.0104, "y": 0, "style": "filled", "label": "C"},
    {"x": -0.866, "y": 0.25, "style": "filled", "label": "P"},
    {"x": 0.866, "y": 0.25, "style": "filled", "label": "Q"}
  ],
  "caption": "Drawn to scale as in the book."
}
```

*Strategy.* By symmetry take $P = (-a, 1 - a^2)$ and $Q = (a, 1 - a^2)$, where $a > 0$. An equilateral triangle has base angles $60°$, so the tangent at $P$ must make a $60°$ angle with the $x$-axis: its slope is $\tan 60°$. Set the derivative of $1 - x^2$ at $-a$ equal to that slope.

**2.** `[GRAPH]` Find the point where the curves $y = x^3 - 3x + 4$ and $y = 3(x^2 - x)$ are tangent to each other, that is, have a common tangent line. Illustrate by sketching both curves and the common tangent.

*Strategy.* "Tangent to each other" means the two pieces of the summary at the top: same height and same slope at one $x$. Solve the derivative equation first (it is a quadratic), then keep only the root that also satisfies the height equation. Graph to confirm the curves kiss rather than cross.

**3.** Show that the tangent lines to the parabola $y = ax^2 + bx + c$ at any two points with $x$-coordinates $p$ and $q$ must intersect at a point whose $x$-coordinate is halfway between $p$ and $q$.

*Strategy.* Write each tangent in point-slope form (the slope at $p$ is $2ap + b$), set the two expressions for $y$ equal, and solve for $x$. Factor $p^2 - q^2 = (p - q)(p + q)$ and divide by $p - q \ne 0$. This midpoint property is a special feature of parabolas (it fails for cubics) and underlies Problem 12.

### Identities proved by differentiating (Problems 4–5)

**4.** Show that
$$\frac{d}{dx}\left(\frac{\sin^2 x}{1 + \cot x} + \frac{\cos^2 x}{1 + \tan x}\right) = -\cos 2x$$

*Strategy.* Do **not** differentiate first. Simplify the expression in parentheses: write $\cot x$ and $\tan x$ in terms of $\sin x$ and $\cos x$, clear the small fractions, and combine over the common denominator $\sin x + \cos x$. A difference of cubes factors and the whole bracket collapses to something simple; then differentiate and use a double-angle formula.

**5.** Show that $\sin^{-1}(\tanh x) = \tan^{-1}(\sinh x)$.

*Strategy.* Two functions with equal derivatives everywhere on an interval differ by a constant (to be proved in Section 4.2). Differentiate both sides with the Chain Rule and simplify using $\cosh^2 x - \sinh^2 x = 1$; then compare the values at $x = 0$ to show the constant is $0$. (Alternatively, draw a right triangle with angle $\theta = \tan^{-1}(\sinh x)$ and compute $\sin\theta$.)

### Headlights on a parabolic road (Problem 6)

**6.** A car is traveling at night along a highway shaped like a parabola with its vertex at the origin (see the figure). The car starts at a point 100 m west and 100 m north of the origin and travels in an easterly direction. There is a statue located 100 m east and 50 m north of the origin. At what point on the highway will the car's headlights illuminate the statue?

> **Figure for Problem 6 — Car headlights on a parabolic highway.** A parabola (black) opening upward with its vertex at the origin. A small car (pink) is drawn on the left branch, heading down toward the vertex, with a yellow headlight beam extending ahead of it along the direction of travel (along the tangent line). To the right of the origin, above the $x$-axis and off the road, stands a small statue on a pedestal.

```plot
{
  "title": "Figure for Problem 6 — the highway y = x²/100 (metres) and the statue",
  "width": 440, "height": 320,
  "xRange": [-120, 120], "yRange": [-10, 120],
  "xStep": 20, "yStep": 20,
  "xLabel": "x (m, east)", "yLabel": "y (m, north)",
  "curves": [
    {"fn": "x*x/100", "domain": [-110, 110], "color": "#333333", "width": 2.2, "label": "highway"},
    {"fn": "100 + (-2)*(x + 100)", "domain": [-100, -75], "color": "#e6b800", "width": 4, "label": "headlight beam (tangent at start)"}
  ],
  "points": [
    {"x": -100, "y": 100, "style": "filled", "label": "car starts (−100, 100)"},
    {"x": 100, "y": 50, "style": "filled", "label": "statue (100, 50)"}
  ],
  "caption": "The beam points along the tangent line in the direction of travel."
}
```

*Strategy.* The vertex at the origin and the starting point $(-100, 100)$ fix the parabola $y = kx^2$ (find $k$). The headlights point along the tangent line, so you want the point $(a, ka^2)$ whose tangent line passes through the statue's position $(100, 50)$. Write the tangent line at $x = a$, substitute the statue's coordinates, and solve the quadratic in $a$; keep the root that makes sense for a car moving east with the statue *ahead* of it.

### $n$th derivatives (Problems 7–8)

**7.** Prove that $\dfrac{d^n}{dx^n}(\sin^4 x + \cos^4 x) = 4^{n-1}\cos(4x + n\pi/2)$.

*Strategy.* Rewrite $\sin^4 x + \cos^4 x = (\sin^2 x + \cos^2 x)^2 - 2\sin^2 x\cos^2 x$ and use double-angle identities twice to reach the form (constant) $+ \tfrac14\cos 4x$. Each differentiation of $\cos(4x + \phi)$, where $\phi$ is a phase, multiplies by $4$ and adds $\pi/2$ to the phase, because $-\sin\theta = \cos(\theta + \pi/2)$; prove the formula by induction on $n$.

**8.** Find the $n$th derivative of the function $f(x) = x^n/(1 - x)$.

*Strategy.* Polynomial long division: $\dfrac{x^n}{1 - x} = -\bigl(x^{n-1} + x^{n-2} + \cdots + 1\bigr) + \dfrac{1}{1 - x}$. The polynomial part has degree $n - 1$, so its $n$th derivative is $0$. Only $(1 - x)^{-1}$ survives; find the pattern of its derivatives (a factorial appears).

### A circle in a parabola (Problem 9)

**9.** The figure shows a circle with radius 1 inscribed in the parabola $y = x^2$. Find the center of the circle.

> **Figure for Problem 9 — A unit circle resting inside $y = x^2$.** The parabola $y = x^2$ (blue, labelled) opens upward from the origin $0$. Inside it sits a circle (magenta) whose centre is on the $y$-axis. The circle touches the parabola at two symmetric points, one on each branch, a little above the vertex; the circle does not touch the vertex. Two radii, each labelled $1$, are drawn from the centre down to the two points of tangency.

```plot
{
  "title": "Figure for Problem 9 — circle of radius 1 inscribed in y = x²",
  "width": 360, "height": 400,
  "xRange": [-2, 2], "yRange": [-0.3, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x*x", "domain": [-1.7, 1.7], "color": "#1aa3d9", "width": 2.2, "label": "y = x²"},
    {"param": {"x": "cos(t)", "y": "1.25 + sin(t)"}, "t": [0, 6.2832], "color": "#c2185b", "width": 2},
    {"data": [[-0.866, 0.75], [0, 1.25], [0.866, 0.75]], "mode": "line", "color": "#555555", "width": 1.4}
  ],
  "annotations": [
    {"x": -0.55, "y": 1.15, "text": "1", "color": "#555"},
    {"x": 0.55, "y": 1.15, "text": "1", "color": "#555"}
  ],
  "caption": "The radii to the points of tangency are perpendicular to the parabola there."
}
```

*Strategy.* Let the centre be $(0, b)$. Two equivalent routes: (i) the radius to a point of tangency $(a, a^2)$ is along the **normal** line, so it is perpendicular to the tangent of slope $2a$; together with "distance from centre is 1" this gives two equations in $a$ and $b$. (ii) Substitute $y = x^2$ into the circle's equation $x^2 + (y - b)^2 = 1$ to get a quadratic in $y$, and demand a **double root** (discriminant zero), which is the algebraic signature of tangency.

### A limit that is a disguised derivative (Problem 10)

**10.** If $f$ is differentiable at $a$, where $a > 0$, evaluate the following limit in terms of $f'(a)$:
$$\lim_{x \to a}\frac{f(x) - f(a)}{\sqrt{x} - \sqrt{a}}$$

*Strategy.* Multiply and divide by $x - a$: the limit becomes $\dfrac{f(x) - f(a)}{x - a}\cdot\dfrac{x - a}{\sqrt x - \sqrt a}$. The first factor tends to $f'(a)$; the second simplifies by factoring $x - a$ as a difference of squares of $\sqrt x$ and $\sqrt a$.

### The crank and connecting rod (Problem 11)

**11.** The figure shows a rotating wheel with radius 40 cm and a connecting rod $AP$ with length 1.2 m. The pin $P$ slides back and forth along the $x$-axis as the wheel rotates counterclockwise at a rate of 360 revolutions per minute.
- (a) Find the angular velocity of the connecting rod, $d\alpha/dt$, in radians per second, when $\theta = \pi/3$.
- (b) Express the distance $x = |OP|$ in terms of $\theta$.
- (c) Find an expression for the velocity of the pin $P$ in terms of $\theta$.

> **Figure for Problem 11 — Wheel, connecting rod and sliding pin.** A shaded disk (light blue) centred at the origin $O$, with a curved arrow near its top showing counterclockwise rotation. A point $A$ on the rim lies in the first quadrant; the radius $OA$ (magenta) makes angle $\theta$ with the positive $x$-axis. The connecting rod $AP$ (magenta) runs from $A$ down to the pin $P(x, 0)$ on the positive $x$-axis, well outside the wheel, making angle $\alpha$ with the $x$-axis at $P$.

```plot
{
  "title": "Figure for Problem 11 — wheel radius 0.4 m, rod 1.2 m, θ = π/3",
  "width": 460, "height": 280,
  "xRange": [-0.6, 1.6], "yRange": [-0.5, 0.6],
  "xStep": 0.2, "yStep": 0.2,
  "xLabel": "x (m)", "yLabel": "y (m)",
  "fills": [
    {"polygon": [[0.4,0],[0.3464,0.2],[0.2,0.3464],[0,0.4],[-0.2,0.3464],[-0.3464,0.2],[-0.4,0],[-0.3464,-0.2],[-0.2,-0.3464],[0,-0.4],[0.2,-0.3464],[0.3464,-0.2]], "color": "#1aa3d9", "opacity": 0.18}
  ],
  "curves": [
    {"param": {"x": "0.4*cos(t)", "y": "0.4*sin(t)"}, "t": [0, 6.2832], "color": "#1aa3d9", "width": 1.6},
    {"param": {"x": "0.48*cos(t)", "y": "0.48*sin(t)"}, "t": [1.2, 2.0], "color": "#333333", "width": 1.2, "arrow": true},
    {"data": [[0, 0], [0.2, 0.3464], [1.3489, 0]], "mode": "line", "color": "#c2185b", "width": 2}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "label": "O"},
    {"x": 0.2, "y": 0.3464, "style": "filled", "label": "A"},
    {"x": 1.3489, "y": 0, "style": "filled", "label": "P(x, 0)"}
  ],
  "annotations": [
    {"x": 0.1, "y": 0.06, "text": "θ"},
    {"x": 1.1, "y": 0.04, "text": "α"}
  ],
  "caption": "OA = 0.4 m and AP = 1.2 m; P slides on the x-axis as A goes round."
}
```

*Strategy.* Drop a perpendicular from $A$ to the $x$-axis: its length can be written two ways, $0.4\sin\theta = 1.2\sin\alpha$ (the Law of Sines in triangle $OAP$). Differentiate this relation implicitly with respect to $t$, using $d\theta/dt = 360 \cdot 2\pi/60$ rad/s, and solve for $d\alpha/dt$ at $\theta = \pi/3$. For (b), $x$ is the sum of the horizontal projections of $OA$ and $AP$; eliminate $\alpha$ with $\cos\alpha = \sqrt{1 - \sin^2\alpha}$. For (c) differentiate (b) with the Chain Rule. This is the slider-crank of every piston engine; the velocity in (c) is not a pure sine wave, which is why engines vibrate.

### Tangent lines to $y = x^2$ (Problem 12)

**12.** Tangent lines $T_1$ and $T_2$ are drawn at two points $P_1$ and $P_2$ on the parabola $y = x^2$ and they intersect at a point $P$. Another tangent line $T$ is drawn at a point between $P_1$ and $P_2$; it intersects $T_1$ at $Q_1$ and $T_2$ at $Q_2$. Show that
$$\frac{|PQ_1|}{|PP_1|} + \frac{|PQ_2|}{|PP_2|} = 1$$

*No figure in the book; the plot below illustrates the configuration with $P_1$ at $x = -1$, $P_2$ at $x = 2$ and $T$ drawn at $x = 0.5$.*

```plot
{
  "title": "Problem 12 — three tangent lines to y = x²",
  "width": 440, "height": 340,
  "xRange": [-2, 3], "yRange": [-3, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x*x", "domain": [-2, 2.3], "color": "#1aa3d9", "width": 2.2, "label": "y = x²"},
    {"fn": "-2*x - 1", "domain": [-2, 1], "color": "#c2185b", "width": 1.6, "label": "T₁"},
    {"fn": "4*x - 4", "domain": [0, 2.5], "color": "#f08c1a", "width": 1.6, "label": "T₂"},
    {"fn": "x - 0.25", "domain": [-1, 2], "color": "#2e9e4f", "width": 1.6, "label": "T"}
  ],
  "points": [
    {"x": -1, "y": 1, "style": "filled", "label": "P₁"},
    {"x": 2, "y": 4, "style": "filled", "label": "P₂"},
    {"x": 0.5, "y": -2, "style": "filled", "label": "P"},
    {"x": -0.25, "y": -0.5, "style": "filled", "label": "Q₁"},
    {"x": 1.25, "y": 1, "style": "filled", "label": "Q₂"}
  ],
  "caption": "By Problem 3 every intersection of two tangents lies halfway (in x) between the points of tangency."
}
```

*Strategy.* Use Problem 3: the tangents at $x = p$ and $x = q$ meet at $x = (p + q)/2$. Since all the points involved lie on straight lines, ratios of lengths along a line equal ratios of $x$-differences. Name the tangency points' $x$-coordinates $p_1 < c < p_2$, where $c$ is the point of tangency of $T$, write the $x$-coordinates of $P$, $Q_1$, $Q_2$, and add the two ratios.

### More $n$th derivatives and a limit (Problems 13–14)

**13.** Show that
$$\frac{d^n}{dx^n}\left(e^{ax}\sin bx\right) = r^n e^{ax}\sin(bx + n\theta)$$
where $a$ and $b$ are positive numbers, $r^2 = a^2 + b^2$, and $\theta = \tan^{-1}(b/a)$.

*Strategy.* Induction on $n$. In the inductive step the Product Rule produces $a\sin(\cdot) + b\cos(\cdot)$; write $a = r\cos\theta$ and $b = r\sin\theta$ (that is exactly what $r$ and $\theta$ mean) and use the addition formula for $\sin(u + \theta)$. Each derivative multiplies the amplitude by $r$ and advances the phase by $\theta$, which is the complex-number fact $(a + bi)^n = r^n e^{in\theta}$ in disguise; damped oscillations $e^{ax}\sin bx$ are the solutions of the spring equations in Section 17.3.

**14.** Evaluate $\displaystyle \lim_{x \to \pi}\frac{e^{\sin x} - 1}{x - \pi}$.

*Strategy.* Recognize a derivative: with $g(x) = e^{\sin x}$, $g(\pi) = e^0 = 1$, so the expression is the difference quotient $\dfrac{g(x) - g(\pi)}{x - \pi}$. The limit is $g'(\pi)$, found with the Chain Rule.

### Tangent and normal to an ellipse (Problem 15)

**15.** Let $T$ and $N$ be the tangent and normal lines to the ellipse $x^2/9 + y^2/4 = 1$ at any point $P$ on the ellipse in the first quadrant. Let $x_T$ and $y_T$ be the $x$- and $y$-intercepts of $T$ and $x_N$ and $y_N$ be the intercepts of $N$. As $P$ moves along the ellipse in the first quadrant (but not on the axes), what values can $x_T$, $y_T$, $x_N$, and $y_N$ take on? First try to guess the answers just by looking at the figure. Then use calculus to solve the problem and see how good your intuition is.

> **Figure for Problem 15 — Tangent and normal to an ellipse.** The ellipse $x^2/9 + y^2/4 = 1$ (blue), with the $y$-intercept $2$ and $x$-intercept $3$ marked. A point $P$ on the arc in the first quadrant. The tangent line $T$ (magenta) at $P$ falls from the intercept $y_T$ on the positive $y$-axis (above 2) to the intercept $x_T$ on the positive $x$-axis (beyond 3). The normal line $N$ (magenta), with a right-angle box at $P$, passes from $P$ down through $x_N$ on the positive $x$-axis (between 0 and 3) to $y_N$ on the negative $y$-axis.

```plot
{
  "title": "Figure for Problem 15 — P = (3/√2, 2/√2) on x²/9 + y²/4 = 1",
  "width": 460, "height": 360,
  "xRange": [-3.5, 5], "yRange": [-2.5, 3.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "3*cos(t)", "y": "2*sin(t)"}, "t": [0, 6.2832], "color": "#1aa3d9", "width": 2.2, "label": "x²/9 + y²/4 = 1"},
    {"fn": "2.8284 - 0.6667*x", "domain": [-0.3, 4.7], "color": "#c2185b", "width": 1.8, "label": "T"},
    {"fn": "1.4142 + 1.5*(x - 2.1213)", "domain": [-0.6, 2.8], "color": "#c2185b", "width": 1.8, "label": "N"}
  ],
  "points": [
    {"x": 2.1213, "y": 1.4142, "style": "filled", "label": "P"},
    {"x": 4.2426, "y": 0, "style": "open", "label": "x_T"},
    {"x": 0, "y": 2.8284, "style": "open", "label": "y_T"},
    {"x": 1.1785, "y": 0, "style": "open", "label": "x_N"},
    {"x": 0, "y": -1.7678, "style": "open", "label": "y_N"}
  ],
  "caption": "One position of P; let P slide along the first-quadrant arc and watch the four intercepts."
}
```

*Strategy.* Parametrize $P = (x_0, y_0)$ on the ellipse. Implicit differentiation gives the tangent slope $-4x_0/(9y_0)$; the tangent line simplifies to $\dfrac{x_0 x}{9} + \dfrac{y_0 y}{4} = 1$, so $x_T = 9/x_0$ and $y_T = 4/y_0$. The normal has the negative reciprocal slope; compute its intercepts as functions of $x_0$ (or $y_0$) and find their ranges as $x_0$ runs over $(0, 3)$. One of the four ranges usually surprises people.

### Limits and angles between curves (Problems 16–17)

**16.** Evaluate $\displaystyle \lim_{x \to 0}\frac{\sin(3 + x)^2 - \sin 9}{x}$.

*Strategy.* Again a derivative in disguise: with $g(x) = \sin(3 + x)^2$ (sine of the square), $g(0) = \sin 9$. The limit is $g'(0)$; use the Chain Rule with inner function $(3 + x)^2$.

**17.**
- (a) Use the identity for $\tan(x - y)$ (see Equation 14b in Appendix D) to show that if two lines $L_1$ and $L_2$ intersect at an angle $\alpha$, then
$$\tan\alpha = \frac{m_2 - m_1}{1 + m_1 m_2}$$
where $m_1$ and $m_2$ are the slopes of $L_1$ and $L_2$, respectively.
- (b) The **angle between the curves** $C_1$ and $C_2$ at a point of intersection $P$ is defined to be the angle between the tangent lines to $C_1$ and $C_2$ at $P$ (if these tangent lines exist). Use part (a) to find, correct to the nearest degree, the angle between each pair of curves at each point of intersection.
  - (i) $y = x^2$ and $y = (x - 2)^2$
  - (ii) $x^2 - y^2 = 3$ and $x^2 - 4x + y^2 + 3 = 0$

*Strategy.* (a) Each line makes an angle $\phi_i$ with the $x$-axis, where $\tan\phi_i = m_i$; the angle between them is $\phi_2 - \phi_1$. Apply $\tan(x - y) = \dfrac{\tan x - \tan y}{1 + \tan x\tan y}$. (b) Find the intersection points first (in (ii) **add** the equations to eliminate $y^2$, and discard any root that gives $y^2 < 0$), then the two slopes at each point (implicit differentiation in (ii)), then $\alpha$. Take the absolute value to get the acute angle.

### Reflecting mirrors (Problems 18–19)

**18.** Let $P(x_1, y_1)$ be a point on the parabola $y^2 = 4px$ with focus $F(p, 0)$. Let $\alpha$ be the angle between the parabola and the line segment $FP$, and let $\beta$ be the angle between the horizontal line $y = y_1$ and the parabola as in the figure. Prove that $\alpha = \beta$. (Thus, by a principle of geometrical optics, light from a source placed at $F$ will be reflected along a line parallel to the $x$-axis. This explains why *paraboloids*, the surfaces obtained by rotating parabolas about their axes, are used as the shape of some automobile headlights and mirrors for telescopes.)

> **Figure for Problem 18 — The reflection property of the parabola.** The parabola $y^2 = 4px$ (black, labelled) opens to the right from the origin $0$. The focus $F(p, 0)$ is on the positive $x$-axis. A point $P(x_1, y_1)$ on the upper branch is joined to $F$ by a segment (blue). The tangent line at $P$ (magenta) rises to the right. A horizontal line $y = y_1$ (labelled) leaves $P$ to the right. The angle $\alpha$ is marked between the segment $FP$ and the tangent line (on the lower-left side of $P$), and $\beta$ between the tangent line and the horizontal line $y = y_1$ (on the upper-right side).

```plot
{
  "title": "Figure for Problem 18 — y² = 4px with p = 1, P = (1.44, 2.4)",
  "width": 460, "height": 360,
  "xRange": [-1, 5], "yRange": [-3.5, 4],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "t*t/4", "y": "t"}, "t": [-3.6, 3.6], "color": "#333333", "width": 2, "label": "y² = 4px"},
    {"fn": "2.4 + (x - 1.44)/1.2", "domain": [-0.8, 4.5], "color": "#c2185b", "width": 1.8, "label": "tangent at P"},
    {"data": [[1, 0], [1.44, 2.4]], "mode": "line", "color": "#1aa3d9", "width": 1.8},
    {"data": [[1.44, 2.4], [4.8, 2.4]], "mode": "line", "color": "#555555", "width": 1.4, "label": "y = y₁"}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "label": "0"},
    {"x": 1, "y": 0, "style": "filled", "label": "F(p, 0)"},
    {"x": 1.44, "y": 2.4, "style": "filled", "label": "P(x₁, y₁)"}
  ],
  "annotations": [
    {"x": 0.95, "y": 1.8, "text": "α"},
    {"x": 2.3, "y": 2.65, "text": "β"}
  ],
  "caption": "The ray from F reflects off the parabola at P into a ray parallel to the axis."
}
```

*Strategy.* $\beta$ is just the angle of inclination of the tangent: $\tan\beta = $ slope of the tangent $= 2p/y_1$ (implicit differentiation). For $\alpha$, use the formula of Problem 17(a) with $m_1$ = slope of $FP$ $= y_1/(x_1 - p)$ and $m_2$ = slope of the tangent. Replace $x_1$ by $y_1^2/(4p)$ everywhere and simplify; the expression for $\tan\alpha$ collapses to $2p/y_1$. Both angles are acute, so equal tangents give equal angles.

**19.** Suppose that we replace the parabolic mirror of Problem 18 by a spherical mirror. Although the mirror has no focus, we can show the existence of an *approximate* focus. In the figure, $C$ is a semicircle with center $O$. A ray of light coming in toward the mirror parallel to the axis along the line $PQ$ will be reflected to the point $R$ on the axis so that $\angle PQO = \angle OQR$ (the angle of incidence is equal to the angle of reflection). What happens to the point $R$ as $P$ is taken closer and closer to the axis?

> **Figure for Problem 19 — A spherical mirror.** A semicircle $C$ (magenta), the left half of a circle with centre $O$; its leftmost point $A$ lies on the horizontal axis through $O$. A light ray (blue arrow) travels leftward along a horizontal line from $P$ to the point $Q$ on the upper part of the semicircle. The radius $QO$ (orange) is drawn; the reflected ray (blue) goes from $Q$ down to the point $R$ on the axis between $A$ and $O$. The two equal angles $\theta$ are marked at $Q$: between $QP$ and $QO$, and between $QO$ and $QR$.

```plot
{
  "title": "Figure for Problem 19 — semicircular mirror of radius 1 centred at O",
  "width": 420, "height": 380,
  "xRange": [-1.3, 0.8], "yRange": [-1.1, 1.1],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [1.5708, 4.7124], "color": "#c2185b", "width": 2.2, "label": "C"},
    {"data": [[-1, 0], [0.6, 0]], "mode": "line", "color": "#333333", "width": 1.2},
    {"data": [[0.5, 0.5], [-0.866, 0.5]], "mode": "line", "color": "#1aa3d9", "width": 1.8, "arrow": true},
    {"data": [[-0.866, 0.5], [0, 0]], "mode": "line", "color": "#f08c1a", "width": 1.6},
    {"data": [[-0.866, 0.5], [-0.5774, 0]], "mode": "line", "color": "#1aa3d9", "width": 1.8, "arrow": true}
  ],
  "points": [
    {"x": -1, "y": 0, "style": "filled", "label": "A"},
    {"x": 0, "y": 0, "style": "filled", "label": "O"},
    {"x": -0.866, "y": 0.5, "style": "filled", "label": "Q"},
    {"x": 0.5, "y": 0.5, "style": "filled", "label": "P"},
    {"x": -0.5774, "y": 0, "style": "filled", "label": "R"}
  ],
  "annotations": [
    {"x": -0.68, "y": 0.47, "text": "θ"},
    {"x": -0.72, "y": 0.32, "text": "θ"}
  ],
  "caption": "One ray at height 1/2 (θ = 30°). Move P toward the axis and follow R."
}
```

*Strategy.* Let the radius be $r$. Because $PQ$ is parallel to $AO$, $\angle QOR = \angle PQO = \theta$ (alternate angles), so triangle $QOR$ has two equal angles $\theta$ and is isosceles with $|RQ| = |RO|$. Dropping the perpendicular from $R$ to $QO$ splits $QO$ into halves of length $r/2$, giving $|OR|$ as a function of $\theta$. As $P$ approaches the axis, $\theta \to 0$; take the limit. (The limiting point is the paraxial focus of optics; the spread of $R$ for rays far from the axis is *spherical aberration*, which is why the Problem 18 parabola is preferred.)

### Limits again (Problems 20–21)

**20.** If $f$ and $g$ are differentiable functions with $f(0) = g(0) = 0$ and $g'(0) \ne 0$, show that
$$\lim_{x \to 0}\frac{f(x)}{g(x)} = \frac{f'(0)}{g'(0)}$$

*Strategy.* Since $f(0) = g(0) = 0$, divide numerator and denominator by $x$: $\dfrac{f(x)}{g(x)} = \dfrac{[f(x) - f(0)]/x}{[g(x) - g(0)]/x}$. Each difference quotient tends to a derivative, and the Quotient Law applies because $g'(0) \ne 0$. This is the simplest case of **l'Hospital's Rule** (Section 4.4).

**21.** Evaluate $\displaystyle \lim_{x \to 0}\frac{\sin(a + 2x) - 2\sin(a + x) + \sin a}{x^2}$.

*Strategy.* Expand $\sin(a + 2x)$ and $\sin(a + x)$ with the addition formula and group the terms multiplying $\sin a$ and those multiplying $\cos a$. You will need the limits $\lim_{x\to0}(\cos x - 1)/x^2$ (multiply by the conjugate $\cos x + 1$) and $\lim_{x\to0}\sin x/x$. The answer is a familiar second derivative: the numerator is a **second difference**, $f(a + 2x) - 2f(a + x) + f(a)$ with $f = \sin$, the discrete analogue of $f''$ used in finite-difference methods for PDEs (and for estimating gamma in option pricing).

### Cubics, tangents and exactly-one-solution problems (Problems 22–24)

**22.** `[CAS]`
- (a) The cubic function $f(x) = x(x - 2)(x - 6)$ has three distinct zeros: 0, 2, and 6. Graph $f$ and its tangent lines at the *average* of each pair of zeros. What do you notice?
- (b) Suppose the cubic function $f(x) = (x - a)(x - b)(x - c)$ has three distinct zeros: $a$, $b$, and $c$. Prove, with the help of a computer algebra system, that a tangent line drawn at the average of the zeros $a$ and $b$ intersects the graph of $f$ at the third zero.

*Strategy.* (a) The averages are $1$, $3$ and $4$; for each, compute $f$ and $f'$ there, write the tangent line, and look where it crosses the $x$-axis. (b) Let $m = (a + b)/2$. Write the tangent line $y = f(m) + f'(m)(x - m)$ and show that it equals $0$ at $x = c$; a CAS does the expansion, but by hand it helps to write $x - a$ and $x - b$ in terms of $x - m$ and $d = (b - a)/2$.

*No figure in the book; the plot below shows part (a).*

```plot
{
  "title": "Problem 22(a) — f(x) = x(x − 2)(x − 6) and three tangent lines",
  "width": 460, "height": 360,
  "xRange": [-1, 7], "yRange": [-25, 15],
  "xStep": 1, "yStep": 5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x*(x - 2)*(x - 6)", "domain": [-0.8, 6.8], "color": "#1aa3d9", "width": 2.2, "label": "y = f(x)"},
    {"fn": "5 - (x - 1)", "domain": [-1, 7], "color": "#c2185b", "width": 1.4, "label": "tangent at x = 1"},
    {"fn": "-9 - 9*(x - 3)", "domain": [0.3, 4.3], "color": "#f08c1a", "width": 1.4, "label": "tangent at x = 3"},
    {"fn": "-16 - 4*(x - 4)", "domain": [-1, 7], "color": "#2e9e4f", "width": 1.4, "label": "tangent at x = 4"}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled"},
    {"x": 2, "y": 0, "style": "filled"},
    {"x": 6, "y": 0, "style": "filled"}
  ],
  "caption": "Follow each tangent line to where it meets the x-axis."
}
```

**23.** For what value of $k$ does the equation $e^{2x} = k\sqrt{x}$ have exactly one solution?

*Strategy.* Copy Example 2. For $k > 0$ the curves $y = e^{2x}$ and $y = k\sqrt x$ must just touch at some $x = a > 0$: same height $e^{2a} = k\sqrt a$ and same slope $2e^{2a} = k/(2\sqrt a)$. Divide the two equations to eliminate $k$ and find $a$, then recover $k$. Check also what happens for $k \le 0$.

**24.** For which positive numbers $a$ is it true that $a^x \ge 1 + x$ for all $x$?

*Strategy.* Both sides equal $1$ at $x = 0$, so the line $y = 1 + x$ must stay below the convex curve $y = a^x$; for that it has to be the **tangent** at $x = 0$ (otherwise the curve dips below the line on one side of $0$). Compare the slope of $a^x$ at $0$, which is $\ln a$, with the slope $1$ of the line. This is the inequality $e^x \ge 1 + x$, used constantly in probability bounds.

### A derivative that simplifies (Problem 25)

**25.** If
$$y = \frac{x}{\sqrt{a^2 - 1}} - \frac{2}{\sqrt{a^2 - 1}}\arctan\frac{\sin x}{a + \sqrt{a^2 - 1} + \cos x}$$
show that $y' = \dfrac{1}{a + \cos x}$.

*Strategy.* Write $b = \sqrt{a^2 - 1}$ (so $a^2 - b^2 = 1$) to lighten the notation. Differentiate the arctan with the Chain Rule and the inside with the Quotient Rule; the quotient's numerator simplifies using $\sin^2 x + \cos^2 x = 1$. Combine with the term $1/b$ and keep using $a^2 - b^2 = 1$ until the factor $(a + b + \cos x)$ cancels. Slow, careful algebra is the whole problem; this is the antiderivative of $1/(a + \cos x)$ that Section 7.4's Weierstrass substitution produces.

### Tangents from an external point (Problems 26–28)

**26.** Given an ellipse $x^2/a^2 + y^2/b^2 = 1$, where $a \ne b$, find the equation of the set of all points from which there are two tangents to the curve whose slopes are (a) reciprocals and (b) negative reciprocals.

*Strategy.* A line $y = mx + k$ is tangent to the ellipse exactly when substituting it gives a quadratic in $x$ with a double root; the discriminant condition simplifies to $k^2 = a^2m^2 + b^2$. If the line passes through the point $(x_0, y_0)$, then $k = y_0 - mx_0$, which gives a quadratic in $m$ whose two roots $m_1, m_2$ are the slopes of the two tangents from $(x_0, y_0)$. Impose $m_1m_2 = 1$ for (a) and $m_1m_2 = -1$ for (b) using the product of the roots (Vieta). Part (b) gives a famous curve, the *director circle*.

**27.** Find the two points on the curve $y = x^4 - 2x^2 - x$ that have a common tangent line.

*Strategy.* Let the points have $x$-coordinates $a \ne b$. Equal slopes: $f'(a) = f'(b)$. Same line: the tangent at $a$ passes through $(b, f(b))$, or equivalently the tangent lines have equal $y$-intercepts $f(a) - af'(a) = f(b) - bf'(b)$. Divide out the factor $a - b$ and work with $s = a + b$ and $p = ab$; symmetry forces a neat answer.

**28.** Suppose that three points on the parabola $y = x^2$ have the property that their normal lines intersect at a common point. Show that the sum of their $x$-coordinates is 0.

*Strategy.* Write the normal line at $(a, a^2)$ (slope $-1/(2a)$) and require that it pass through a fixed point $(X, Y)$. Rearranged, this is a **cubic equation in $a$** whose coefficients involve $X$ and $Y$, and the three $x$-coordinates are its three roots. There is no $a^2$ term, so by Vieta's formulas the roots sum to $0$.

### Lattice points (Problem 29)

**29.** A *lattice point* in the plane is a point with integer coordinates. Suppose that circles with radius $r$ are drawn using all lattice points as centers. Find the smallest value of $r$ such that any line with slope $\tfrac{2}{5}$ intersects some of these circles.

*Strategy.* A line with slope $\frac25$ can be written $2x - 5y = c$. Its distance from the lattice point $(m, n)$ is $\dfrac{|2m - 5n - c|}{\sqrt{29}}$. As $(m, n)$ runs over the lattice, $2m - 5n$ takes every integer value, so the question becomes: how far can a real number $c$ be from the nearest integer? The worst case gives the minimum $r$.

### Related rates (Problems 30–31)

**30.** A cone of radius $r$ centimeters and height $h$ centimeters is lowered point first at a rate of 1 cm/s into a tall cylinder of radius $R$ centimeters that is partially filled with water. How fast is the water level rising at the instant the cone is completely submerged?

*Strategy.* Let $y$ be the depth of the water in the cylinder and $x$ the length of the cone that is under water, with $dx/dt = 1 + dy/dt$ while the tip descends at 1 cm/s relative to the cylinder and the level rises. The water volume is constant: (cylinder volume up to level $y$) minus (submerged cone volume, a similar cone of height $x$) is constant. Differentiate with respect to $t$ and evaluate at the instant $x = h$.

**31.** A container in the shape of an inverted cone has height 16 cm and radius 5 cm at the top. It is partially filled with a liquid that oozes through the sides at a rate proportional to the area of the container that is in contact with the liquid. (The surface area of a cone is $\pi rl$, where $r$ is the radius and $l$ is the slant height.) If we pour the liquid into the container at a rate of $2\ \text{cm}^3/\text{min}$, then the height of the liquid decreases at a rate of 0.3 cm/min when the height is 10 cm. If our goal is to keep the liquid at a constant height of 10 cm, at what rate should we pour the liquid into the container?

*Strategy.* Net rate: $\dfrac{dV}{dt} = (\text{pour rate}) - k\cdot(\text{wetted area})$, where $k$ is the leakage constant. With $r = \frac{5}{16}h$ and slant height $l = \sqrt{r^2 + h^2}$, express $V$ and the wetted area in terms of $h$ alone. Use the given data ($2$ cm³/min in, $dh/dt = -0.3$ at $h = 10$) to find $k$; then set $dV/dt = 0$ at $h = 10$ and solve for the pour rate.

---

## Priority gradient — which Problems Plus to actually do

These are harder than the Review Exercises: the Review checks whether you can apply each Chapter 3 rule on its own, while Problems Plus asks you to combine the rules with geometry, identities and induction, and to invent the extra step. Budget 15–30 minutes per problem.

**Definitely do these (highest value):**

- **Problems 2, 23, 24** — the "same height, same slope" tangency equations, the single most reusable idea in the set (Example 2 is the model).
- **Problems 10, 14, 16, 20** — limits that are derivatives in disguise; 20 is your first proof of l'Hospital's Rule.
- **Problem 13** — $n$th derivative by induction with an amplitude–phase rewrite; the bridge to complex exponentials and damped oscillations.
- **Problem 18** — the reflection property of the parabola, with the angle formula of Problem 17.
- **Problem 30 or 31** — a related-rates problem where you must set up the conservation law yourself.

**Good to do (medium value):**

- **Problems 1, 3, 6, 9, 15** — tangent and normal lines with a geometric twist.
- **Problems 4, 5, 7, 8** — identities and $n$th derivatives; simplify before differentiating.
- **Problems 11, 19** — mechanics and optics applications with a limit at the end.
- **Problems 21, 28** — second differences and Vieta's formulas.

**Skippable unless you enjoy them:**

- **Problems 12, 22, 25, 26, 27, 29** — rewarding but long or computation-heavy (22 really wants a CAS).

**If you do three and nothing else, make them 20, 23 and 18:** a first l'Hospital proof, the tangency method, and the most famous geometric application of the derivative.

---

*End of Chapter 3 Problems Plus, and of Chapter 3. Chapter 4 (Applications of Differentiation) begins with Section 4.1, Maximum and Minimum Values.*
