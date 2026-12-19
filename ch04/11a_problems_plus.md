# Chapter 4 — Problems Plus

*Covers pp. 351–353 of the book (PDF pp. 379–381). The section begins on p. 351, right after Review Exercise 82, and ends on p. 353, just before Chapter 5 opens on p. 354. Stewart starts with a worked Example 1 on reasoning by analogy, then gives Problems 1–24. Here Example 1 is retold with its reasoning written out. Each problem is restated, with its mathematics exact and its wording condensed, followed by a short strategy note and no full solution.*

*Legend:*
- `[HINT]`: problem number boxed in cyan, meaning a homework hint is available online (none in this set).
- `[GRAPH]`: small tree icon, meaning a graphing calculator or software is recommended (none in this set).
- `[CAS]`: computer algebra system required (none in this set).

---

## How to use this unit

Problems Plus pages are not drill. Every problem here is a Chapter 4 idea in disguise. An inequality turns out to be a minimum problem. A limit turns out to be a Taylor-style comparison of rates. A geometry puzzle turns out to be an optimization with one well-chosen variable. Try each problem seriously before you read its strategy note. The note gives the first move and never the whole solution.

The recurring toolkit for this set:

- **Inequality as an extremum.** To prove $g(x) \ge k$ for all $x$ in a set, show that the absolute minimum of $g$ on that set is $k$. Here $g$ is the function on the left side, $k$ is the constant bound, and the minimum is found with the First Derivative Test for Absolute Extreme Values (Section 4.7).
- **Closed Interval Method.** On $[a, b]$, a continuous $f$ attains its absolute extrema at critical numbers (where $f'(c) = 0$ or $f'(c)$ does not exist) or at the endpoints $a, b$.
- **Inflection-point test.** A curve $y = f(x)$ has an inflection point at $x = c$ when $f''$ changes sign at $c$. Here $f''$ is the second derivative of $f$ and $c$ is a point of the domain.
- **l'Hospital's Rule.** If $\lim_{x\to a} f(x)/g(x)$ has the form $0/0$ or $\infty/\infty$, it equals $\lim_{x \to a} f'(x)/g'(x)$ when that last limit exists. Here $f$ and $g$ are differentiable near $a$, the point being approached, and $g'(x) \ne 0$ near $a$.

---

## Example 1 — Reduce the number of variables

**Problem.** Prove that for all positive numbers $x$, $y$, $z$,
$$\frac{(x^2+1)(y^2+1)(z^2+1)}{xyz} \ge 8.$$

**Strategy: find a simpler analogous problem.** Stewart's general advice (problem-solving principle "analogy", p. 76) is this: when you are stuck, solve a similar but simpler problem first. Expanding the numerator only produces a 27-term mess. The expression factors into three identical one-variable pieces, so the analogous one-variable claim is

$$\text{(1)}\qquad \frac{x^2+1}{x} \ge 2 \qquad \text{for } x > 0.$$

If (1) holds, the original inequality follows by multiplying three copies of it:
$$\frac{(x^2+1)(y^2+1)(z^2+1)}{xyz} = \frac{x^2+1}{x}\cdot\frac{y^2+1}{y}\cdot\frac{z^2+1}{z} \ge 2\cdot 2\cdot 2 = 8.$$
Multiplying inequalities is legal here because every factor is positive. Multiplying inequalities between negative quantities can reverse them, which is why the hypothesis "positive" matters.

**Proving (1) as a minimum problem.** Define
$$f(x) = \frac{x^2+1}{x} = x + \frac{1}{x}, \qquad x > 0.$$
Then
$$f'(x) = 1 - \frac{1}{x^2},$$
which is $0$ exactly when $x^2 = 1$, that is, $x = 1$ (the only positive root). For $0 < x < 1$ we have $1/x^2 > 1$, so $f'(x) < 0$ and $f$ is decreasing. For $x > 1$ we have $1/x^2 < 1$, so $f'(x) > 0$ and $f$ is increasing. By the First Derivative Test for Absolute Extreme Values, $f(1) = 1 + 1 = 2$ is the absolute minimum of $f$ on $(0, \infty)$. So $f(x) \ge 2$ for every $x > 0$, which is (1).

> **Figure — y = x + 1/x for x > 0.** The curve comes down from $+\infty$ near the $y$-axis, reaches its lowest point $(1, 2)$, then rises and approaches the slant line $y = x$. The horizontal line $y = 2$ touches the curve only at $(1, 2)$. That single touch point is the inequality (1), with equality only at $x = 1$.

```plot
{ "title": "Example 1 — f(x) = x + 1/x has absolute minimum 2 at x = 1", "width": 460, "height": 300,
  "xRange": [0, 4], "yRange": [0, 6], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x + 1/x", "domain": [0.17, 4], "color": "#1f6fb2", "label": "y = x + 1/x"},
             {"fn": "x", "color": "#999", "width": 1}],
  "lines": [{"type": "horizontal", "y": 2, "color": "#24603a", "dash": "4 4"}],
  "points": [{"x": 1, "y": 2, "style": "filled", "label": "(1, 2)"}],
  "annotations": [{"x": 3.2, "y": 2.5, "text": "y = x", "color": "#999"}, {"x": 3.0, "y": 1.6, "text": "y = 2", "color": "#24603a"}] }
```

**Look back.** The inequality (1) also has a calculus-free proof. For $x > 0$ you can multiply by $x$ without reversing the inequality:
$$\frac{x^2+1}{x} \ge 2 \iff x^2 + 1 \ge 2x \iff x^2 - 2x + 1 \ge 0 \iff (x-1)^2 \ge 0.$$
The last statement is obviously true, and each step is reversible, so the first statement is true as well. Stewart's margin draws two lessons from the example:

- With a problem in several variables, try a similar problem with just one variable.
- To prove an inequality, try recasting it as a maximum or minimum problem.

The second lesson drives most of the set below. (It is also the AM–GM inequality $\tfrac{a+b}{2} \ge \sqrt{ab}$ in disguise, with $a = x$ and $b = 1/x$. Here $a$ and $b$ are any nonnegative numbers. That inequality is everywhere in quantitative work, from portfolio bounds to the proof that a square maximizes area for a given perimeter.)

---

## Problems

**1.** A rectangle has its base on the $x$-axis and its two upper vertices on the curve $y = e^{-x^2}$. Show that its area is largest when those two vertices are at the inflection points of the curve.

*Strategy.* By symmetry the vertices are $(\pm x, e^{-x^2})$, so the area is $A(x) = 2x e^{-x^2}$ for $x > 0$. Maximize $A$, then compute $y''$ separately and compare the two $x$-values you get.

> **Figure — Problem 1 set-up (not in the book).** The bell curve $y = e^{-x^2}$ on $[-2.5, 2.5]$, with an inscribed rectangle whose top corners sit on the curve at $x = \pm 1$. It is shaded so that you can see the area being maximized.

```plot
{ "title": "Problem 1 — a rectangle under y = e^(−x²)", "width": 460, "height": 280,
  "xRange": [-2.5, 2.5], "yRange": [0, 1.2], "xStep": 0.5, "yStep": 0.2,
  "curves": [{"fn": "exp(-x*x)", "color": "#1f6fb2", "label": "y = e^(−x²)"}],
  "fills": [{"polygon": [[-1, 0], [1, 0], [1, 0.3679], [-1, 0.3679]], "color": "#e08a2f"}],
  "points": [{"x": 1, "y": 0.3679, "style": "filled", "label": "(x, e^(−x²))"}, {"x": -1, "y": 0.3679, "style": "filled"}] }
```

**2.** Show that $|\sin x - \cos x| \le \sqrt{2}$ for all $x$.

*Strategy.* Find the absolute maximum and minimum of $g(x) = \sin x - \cos x$ on one period $[0, 2\pi]$ with the Closed Interval Method. (Alternatively, write $g$ as a single shifted sine.)

**3.** Show that for all positive $x$ and $y$,
$$\frac{e^{x+y}}{xy} \ge e^2.$$

*Strategy.* This is exactly Example 1's trick. The left side factors as $\dfrac{e^x}{x}\cdot\dfrac{e^y}{y}$, so it suffices to show that $e^x/x \ge e$ for $x > 0$. Find the minimum of that one-variable function.

**4.** Show that $x^2y^2(4 - x^2)(4 - y^2) \le 16$ for all $x$, $y$ with $|x| \le 2$ and $|y| \le 2$.

*Strategy.* Again separate the variables: the expression is $[x^2(4-x^2)]\,[y^2(4-y^2)]$. Bound $h(x) = x^2(4 - x^2)$ on $[-2, 2]$; both factors are nonnegative there, so their product is at most the square of that bound.

**5.** The constants $a, b, c, d$ satisfy
$$\lim_{x\to 0} \frac{ax^2 + \sin bx + \sin cx + \sin dx}{3x^2 + 5x^4 + 7x^6} = 8.$$
Find $a + b + c + d$.

*Strategy.* The denominator behaves like $3x^2$. For the limit to be finite, the numerator's first-order part $(b + c + d)x$ must vanish. Apply l'Hospital's Rule (or divide by $x^2$ and use $\sin u \approx u$), and see what condition forces the limit to equal $8$.

**6.** Find the point on the parabola $y = 1 - x^2$ at which the tangent line cuts from the first quadrant the triangle of smallest area.

*Strategy.* Write the tangent at $(a, 1 - a^2)$ with $0 < a \le 1$, find its two intercepts, express the triangle's area as a function of $a$, and minimize it.

**7.** Find the highest and lowest points on the curve $x^2 + xy + y^2 = 12$.

*Strategy.* Horizontal tangents occur where $dy/dx = 0$. Differentiate implicitly, set the numerator equal to zero to get a relation between $x$ and $y$, and substitute it back into the curve.

**8.** Sketch the set of all points $(x, y)$ with $|x + y| \le e^x$.

*Strategy.* Unpack the absolute value: $-e^x \le x + y \le e^x$, that is, $-x - e^x \le y \le -x + e^x$. Sketch the two bounding curves (their derivatives tell you where they turn) and shade between them.

**9.** Let $P(a, a^2)$ be any point on the parabola $y = x^2$ other than the origin, and let $Q$ be the point where the normal line at $P$ meets the parabola again. Show that the segment $PQ$ is shortest when $a = 1/\sqrt{2}$.

*Strategy.* The normal has slope $-1/(2a)$. Intersect it with $y = x^2$; one root is $x = a$, so the other comes from the sum of the roots. Minimize $|PQ|^2$ (not $|PQ|$) as a function of $a$, which removes the square root.

> **Figure for Problem 9.** The parabola $y = x^2$, a point $P$ on its right branch, and the normal line at $P$ (perpendicular to the tangent), sloping down to the right. The normal crosses the parabola again at $Q$ on the left branch, higher up. The origin $0$ is marked. The plot uses $a = 0.7$, which gives $Q \approx (-1.414, 2.0)$.

```plot
{ "title": "Figure for Problem 9 — the normal at P meets the parabola again at Q", "width": 420, "height": 340,
  "xRange": [-2, 1.5], "yRange": [-0.3, 3], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "x*x", "color": "#1f6fb2", "label": "y = x²"},
             {"fn": "0.49 - (x - 0.7)/1.4", "domain": [-1.9, 1.4], "color": "#d6336c"}],
  "points": [{"x": 0.7, "y": 0.49, "style": "filled", "label": "P"}, {"x": -1.4142, "y": 2.0, "style": "filled", "label": "Q"},
             {"x": 0, "y": 0, "style": "filled", "label": "0"}] }
```

**10.** For which values of $c$ does the curve $y = cx^3 + e^x$ have inflection points?

*Strategy.* Compute $y'' = 6cx + e^x$ and ask when it changes sign. That is the question of when the line $y = -6cx$ crosses the curve $y = e^x$, so compare it with the tangent line to $e^x$ through the origin.

**11.** Find the values of $a$ for which
$$f(x) = (a^2 + a - 6)\cos 2x + (a - 2)x + \cos 1$$
has no critical number.

*Strategy.* $f'(x) = -2(a^2 + a - 6)\sin 2x + (a - 2)$, and $\cos 1$ is just a constant. Factor $a^2 + a - 6 = (a + 3)(a - 2)$. Then $f'(x) = 0$ has no solution exactly when the constant term is too big for the sine term to cancel. Treat $a = 2$ separately.

**12.** Sketch the region of all points $(x, y)$ with
$$2xy \le |x - y| \le x^2 + y^2.$$

*Strategy.* The two inequalities are $|x-y| \ge 2xy$ and $|x - y| \le x^2 + y^2$. Split into the cases $x \ge y$ and $x < y$. In each case rewrite the inequality, completing squares where you can, to recognize circles and other familiar curves.

**13.** The line $y = mx + b$ meets the parabola $y = x^2$ at the points $A$ and $B$. Find the point $P$ on the arc $AOB$ of the parabola that maximizes the area of triangle $PAB$.

*Strategy.* The base $AB$ is fixed, so maximize the height, that is, the distance from $P(x, x^2)$ to the line. Equivalently, the best $P$ is where the tangent to the parabola is parallel to $AB$.

> **Figure for Problem 13.** The parabola $y = x^2$ and a rising line $y = mx + b$ that cuts it at $A$ (left) and $B$ (right). $P$ lies on the lower arc between them, near the origin $O$. The triangle $PAB$ is shaded. The plot uses $m = 0.5$, $b = 1$ and an arbitrary $P$.

```plot
{ "title": "Figure for Problem 13 — triangle PAB inscribed in the arc AOB", "width": 420, "height": 320,
  "xRange": [-1.6, 1.8], "yRange": [-0.3, 2.6], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[-0.7808, 0.6096], [1.2808, 1.6404], [0.5, 0.25]], "color": "#e08a2f", "opacity": 0.35}],
  "curves": [{"fn": "x*x", "color": "#1f6fb2", "label": "y = x²"},
             {"fn": "0.5*x + 1", "color": "#d6336c", "label": "y = mx + b"}],
  "points": [{"x": -0.7808, "y": 0.6096, "style": "filled", "label": "A"}, {"x": 1.2808, "y": 1.6404, "style": "filled", "label": "B"},
             {"x": 0.5, "y": 0.25, "style": "filled", "label": "P"}, {"x": 0, "y": 0, "style": "filled", "label": "O"}] }
```

**14.** $ABCD$ is a square sheet of paper with sides of length $1$ m. A quarter-circle centred at $A$ is drawn from $B$ to $D$. The sheet is folded along a line $EF$, with $E$ on $AB$ and $F$ on $AD$, so that $A$ lands on the quarter-circle. Find the maximum and minimum possible areas of triangle $AEF$.

*Strategy.* The fold line is the perpendicular bisector of $A$ and its image $A'$, and $|AA'| = 1$. Let $\theta$ be the angle of $AA'$ from $AB$; then $|AE| = \tfrac{1}{2}\sec\theta$ and $|AF| = \tfrac{1}{2}\csc\theta$. Find the range of $\theta$ for which $E$ and $F$ stay on the sides, and use the Closed Interval Method on that range.

**15.** For which positive numbers $a$ does the curve $y = a^x$ intersect the line $y = x$?

*Strategy.* Look at $g(x) = a^x - x$. For $a > 1$, find the minimum of $g$ and ask when it is $\le 0$. The boundary case is the curve touching the line tangentially. For $0 < a \le 1$, consider $g(0)$ and $g(1)$ and the Intermediate Value Theorem.

**16.** For what value of $a$ is
$$\lim_{x\to\infty}\left(\frac{x + a}{x - a}\right)^{x} = e\,?$$

*Strategy.* This is a $1^\infty$ form. Take logarithms: $\ln y = x \ln\dfrac{x+a}{x-a}$. Rewrite it as a quotient and apply l'Hospital's Rule, then set the result equal to $\ln e = 1$.

**17.** Let $f(x) = a_1\sin x + a_2 \sin 2x + \cdots + a_n \sin nx$, where $a_1, \dots, a_n$ are real numbers and $n$ is a positive integer. If $|f(x)| \le |\sin x|$ for all $x$, show that
$$|a_1 + 2a_2 + \cdots + na_n| \le 1.$$

*Strategy.* The left side is $|f'(0)|$. Write $f'(0) = \lim_{x\to 0} \dfrac{f(x)}{x} = \lim_{x\to 0}\dfrac{f(x)}{\sin x}\cdot\dfrac{\sin x}{x}$, and use the hypothesis on the first factor.

**18.** An arc $PQ$ of a circle subtends a central angle $\theta$. Let $A(\theta)$ be the area between the chord $PQ$ and the arc, and let $B(\theta)$ be the area between the tangent lines $PR$, $QR$ and the arc. Find
$$\lim_{\theta\to 0^+}\frac{A(\theta)}{B(\theta)}.$$

*Strategy.* With radius $r$: $A$ is a sector minus a triangle, $A = \tfrac12 r^2(\theta - \sin\theta)$. $B$ is the kite $OPRQ$ minus the sector, $B = r^2\tan(\theta/2) - \tfrac12 r^2\theta$. Both tend to $0$, so use l'Hospital's Rule (possibly more than once) or compare the leading cubic terms.

> **Figure for Problem 18.** A circle with centre $O$ (angle $\theta$ marked there). Radii go to $P$ (upper) and $Q$ (lower), symmetric about the horizontal axis. The circular segment between chord $PQ$ and the arc is shaded pink and labelled $A(\theta)$. The tangent lines at $P$ and $Q$ meet at $R$ on the axis, and the curved triangle between them and the arc is shaded blue and labelled $B(\theta)$. The plot uses unit radius and $\theta = 1.6$.

```plot
{ "title": "Figure for Problem 18 — A(θ) between chord and arc, B(θ) between arc and tangents", "width": 440, "height": 360,
  "xRange": [-1.2, 1.7], "yRange": [-1.2, 1.2], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0.697,-0.717],[0.765,-0.644],[0.825,-0.565],[0.878,-0.479],[0.921,-0.389],[0.955,-0.296],[0.98,-0.199],[0.995,-0.1],[1,0],[0.995,0.1],[0.98,0.199],[0.955,0.296],[0.921,0.389],[0.878,0.479],[0.825,0.565],[0.765,0.644],[0.697,0.717]], "color": "#d6336c", "opacity": 0.35},
            {"polygon": [[0.697,0.717],[1.435,0],[0.697,-0.717],[0.765,-0.644],[0.825,-0.565],[0.878,-0.479],[0.921,-0.389],[0.955,-0.296],[0.98,-0.199],[0.995,-0.1],[1,0],[0.995,0.1],[0.98,0.199],[0.955,0.296],[0.921,0.389],[0.878,0.479],[0.825,0.565],[0.765,0.644],[0.697,0.717]], "color": "#3bb0d6", "opacity": 0.3}],
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#333", "width": 1.5},
             {"data": [[0.697, 0.717], [0, 0], [0.697, -0.717]], "mode": "line", "color": "#333", "width": 1},
             {"data": [[0.697, 0.717], [1.435, 0], [0.697, -0.717]], "mode": "line", "color": "#1f6fb2"},
             {"data": [[0.697, 0.717], [0.697, -0.717]], "mode": "line", "color": "#d6336c", "width": 1}],
  "points": [{"x": 0.697, "y": 0.717, "style": "filled", "label": "P"}, {"x": 0.697, "y": -0.717, "style": "filled", "label": "Q"},
             {"x": 1.435, "y": 0, "style": "filled", "label": "R"}, {"x": 0, "y": 0, "style": "filled", "label": "O"}],
  "annotations": [{"x": 0.18, "y": 0.12, "text": "θ"}, {"x": 0.86, "y": 0.0, "text": "A(θ)", "color": "#d6336c"}, {"x": 1.15, "y": 0.25, "text": "B(θ)", "color": "#1f6fb2"}] }
```

**19.** Seismic exploration can measure the speed of sound $c_1$ in an upper layer of rock, the speed $c_2$ in a lower layer and the thickness $h$ of the upper layer, provided $c_2 > c_1$. A charge is detonated at $P$, and signals are recorded at $Q$, a distance $D$ from $P$. The first signal travels along the surface and takes $T_1$ seconds. The second goes from $P$ down to $R$, along the lower layer from $R$ to $S$, and back up to $Q$, taking $T_2$ seconds. The third reflects off the lower layer at the midpoint $O$ of $RS$ and takes $T_3$ seconds.

(a) Express $T_1$, $T_2$, $T_3$ in terms of $D$, $h$, $c_1$, $c_2$ and $\theta$.

(b) Show that $T_2$ is a minimum when $\sin\theta = c_1/c_2$.

(c) Suppose $D = 1$ km, $T_1 = 0.26$ s, $T_2 = 0.32$ s and $T_3 = 0.34$ s. Find $c_1$, $c_2$ and $h$.

*Note (Stewart's).* Geophysicists use this technique to study the earth's crust, for example when searching for oil or examining fault lines.

*Strategy.* (a) Each slanted leg has length $h\sec\theta$ and horizontal run $h\tan\theta$, so $RS = D - 2h\tan\theta$. The reflected path is two legs of length $\sqrt{h^2 + D^2/4}$. (b) Differentiate $T_2(\theta)$ and set it to zero; this is Snell's law (compare Section 4.7, Exercise 55). (c) $T_1$ gives $c_1$ immediately and $T_3$ then gives $h$. Use (b) to eliminate $\theta$ in $T_2$ and solve for $c_2$.

> **Figure for Problem 19.** A horizontal surface line from $P$ to $Q$, distance $D$ apart; the upper layer (speed $c_1$) has thickness $h$. Below lies the lower layer (speed $c_2$). The refracted path goes down from $P$ to $R$ at angle $\theta$ from the vertical, along the interface from $R$ to $S$, then up to $Q$ at the same angle. The reflected path goes from $P$ down to the midpoint $O$ of $RS$ and back up to $Q$.

```plot
{ "title": "Figure for Problem 19 — refracted path P→R→S→Q and reflected path P→O→Q", "width": 480, "height": 240,
  "xRange": [-0.3, 4.3], "yRange": [-1.6, 0.6], "xStep": 1, "yStep": 0.5,
  "curves": [{"data": [[0, 0], [4, 0]], "mode": "line", "color": "#333"},
             {"data": [[-0.3, -1], [4.3, -1]], "mode": "line", "color": "#777", "width": 1},
             {"data": [[0, 0], [1, -1], [3, -1], [4, 0]], "mode": "line", "color": "#1f6fb2"},
             {"data": [[0, 0], [2, -1], [4, 0]], "mode": "line", "color": "#d6336c"}],
  "lines": [{"type": "vertical", "x": 0, "color": "#aaa", "dash": "3 3"}, {"type": "vertical", "x": 4, "color": "#aaa", "dash": "3 3"}],
  "points": [{"x": 0, "y": 0, "style": "filled", "label": "P"}, {"x": 4, "y": 0, "style": "filled", "label": "Q"},
             {"x": 1, "y": -1, "style": "filled", "label": "R"}, {"x": 2, "y": -1, "style": "filled", "label": "O"}, {"x": 3, "y": -1, "style": "filled", "label": "S"}],
  "annotations": [{"x": 2, "y": 0.25, "text": "D"}, {"x": 2, "y": -0.3, "text": "speed of sound = c₁"}, {"x": 2, "y": -1.35, "text": "speed of sound = c₂"},
                  {"x": -0.15, "y": -0.5, "text": "h"}, {"x": 0.2, "y": -0.45, "text": "θ"}, {"x": 3.8, "y": -0.45, "text": "θ"}] }
```

**20.** For which values of $c$ is there a straight line that meets the curve
$$y = x^4 + cx^3 + 12x^2 - 5x + 2$$
in four distinct points?

*Strategy.* A line can meet the curve four times only if the curve has a "wiggle", that is, two inflection points (the curve must change concavity twice). Show that this condition is also sufficient. So find when $y'' = 12x^2 + 6cx + 24$ has two distinct real roots, using the discriminant.

**21.** This problem goes back to l'Hospital's own calculus text, *Analyse des Infiniment Petits*. A pulley hangs from a point $C$ on the ceiling by a rope of length $r$. At another ceiling point $B$, a distance $d$ from $C$ (with $d > r$), a rope of length $\ell$ is attached; it passes through the pulley at $F$ and holds a weight $W$. When released, the weight comes to rest at its equilibrium position $D$, which (as l'Hospital argued) is where the distance $|ED|$ is greatest. Show that at equilibrium
$$x = \frac{r}{4d}\left(r + \sqrt{r^2 + 8d^2}\right),$$
and notice that this is independent of $W$ and $\ell$.

*Strategy.* Here $E$ is the foot of the perpendicular from $F$ to the ceiling and $x = |EC|$. Then $|EF| = \sqrt{r^2 - x^2}$, $|BF| = \sqrt{(d - x)^2 + r^2 - x^2}$ and $|FD| = \ell - |BF|$. Maximize $|ED| = |EF| + |FD|$ as a function of $x$; the resulting equation becomes a quadratic in $x$ after squaring.

> **Figure for Problem 21.** The ceiling is a horizontal line through $B$ (left) and $C$ (right), a distance $d$ apart; $E$ lies between them at distance $x$ from $C$. The pulley rope of length $r$ runs from $C$ down to the pulley $F$, directly below $E$. The long rope runs from $B$ to $F$ and then straight down to the weight at $D$. The plot uses $d = 4$, $r = 2$, $x = 1.2$.

```plot
{ "title": "Figure for Problem 21 — l'Hospital's pulley", "width": 420, "height": 340,
  "xRange": [-4.6, 0.8], "yRange": [-4.6, 0.8], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[-4.5, 0], [0.5, 0]], "mode": "line", "color": "#333"},
             {"data": [[0, 0], [-1.2, -1.6]], "mode": "line", "color": "#1f6fb2", "label": "r"},
             {"data": [[-4, 0], [-1.2, -1.6], [-1.2, -4]], "mode": "line", "color": "#d6336c"},
             {"data": [[-1.2, 0], [-1.2, -1.6]], "mode": "line", "color": "#999", "width": 1}],
  "points": [{"x": -4, "y": 0, "style": "filled", "label": "B"}, {"x": -1.2, "y": 0, "style": "filled", "label": "E"},
             {"x": 0, "y": 0, "style": "filled", "label": "C"}, {"x": -1.2, "y": -1.6, "style": "filled", "label": "F"},
             {"x": -1.2, "y": -4, "style": "filled", "label": "D"}],
  "annotations": [{"x": -2, "y": 0.4, "text": "d"}, {"x": -0.6, "y": 0.3, "text": "x"}, {"x": -0.4, "y": -0.9, "text": "r"}] }
```

**22.** Given a sphere of radius $r$, find the height of the pyramid of minimum volume whose base is a square and whose base and triangular faces are all tangent to the sphere. What if the base is a regular $n$-gon (a polygon with $n$ equal sides and equal angles)? Use the fact that a pyramid has volume $\tfrac13 Ah$, where $A$ is the area of the base and $h$ is the height.

*Strategy.* Take a cross-section through the apex and the midpoints of two opposite base edges. This gives an isosceles triangle with an inscribed circle of radius $r$. Express the base half-width in terms of the height $h$ (similar triangles, or the tangent-length property), write $V(h)$ and minimize for $h > 2r$. For the $n$-gon, the base inradius plays the role of the half-width and $A = n\,a^2\tan(\pi/n)$, where $a$ is that inradius.

**23.** A snowball melts so that its volume decreases at a rate proportional to its surface area. If it takes three hours for it to shrink to half its original volume, how much longer will it take to melt completely?

*Strategy.* With $V = \tfrac43\pi r^3$ and $S = 4\pi r^2$, the condition $dV/dt = -kS$ becomes $dr/dt = -k$. The radius therefore decreases *linearly*. Find the radius at the half-volume moment ($r_0/\sqrt[3]{2}$, where $r_0$ is the initial radius) and extrapolate the straight line to $r = 0$.

**24.** A hemispherical bubble is placed on a spherical bubble of radius $1$. A smaller hemispherical bubble is then placed on the first, and so on, until $n$ chambers, including the sphere, are formed. (The figure shows $n = 4$.) Use mathematical induction to prove that the greatest possible height of a bubble tower with $n$ chambers is $1 + \sqrt{n}$.

*Strategy.* First do $n = 2$: a hemisphere of radius $r$ resting on a unit sphere has its base at height $\sqrt{1 - r^2}$ above the centre, so the tower height is $1 + \sqrt{1-r^2} + r$. Maximize this over $r$ to get $1 + \sqrt 2$. For the inductive step, notice that a tower sitting on a hemisphere of radius $r$ is a scaled copy (factor $r$) of a smaller tower, and maximize again.

> **Figure for Problem 24.** A unit sphere at the bottom, with three hemispherical bubbles of decreasing radius stacked on it. Each hemisphere's flat base is a circle lying on the surface of the bubble below, so the bases appear as horizontal chords. The plot uses radii $1, 0.8, 0.6, 0.45$ (not the optimal ones).

```plot
{ "title": "Figure for Problem 24 — a bubble tower with n = 4 chambers", "width": 360, "height": 400,
  "xRange": [-1.4, 1.4], "yRange": [-1.1, 2.2], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#3bb0d6"},
             {"param": {"x": "0.8*cos(t)", "y": "0.6 + 0.8*sin(t)"}, "t": [0, 3.1416], "color": "#3bb0d6"},
             {"param": {"x": "0.6*cos(t)", "y": "1.129 + 0.6*sin(t)"}, "t": [0, 3.1416], "color": "#3bb0d6"},
             {"param": {"x": "0.45*cos(t)", "y": "1.526 + 0.45*sin(t)"}, "t": [0, 3.1416], "color": "#3bb0d6"},
             {"data": [[-0.8, 0.6], [0.8, 0.6]], "mode": "line", "color": "#3bb0d6", "width": 1},
             {"data": [[-0.6, 1.129], [0.6, 1.129]], "mode": "line", "color": "#3bb0d6", "width": 1},
             {"data": [[-0.45, 1.526], [0.45, 1.526]], "mode": "line", "color": "#3bb0d6", "width": 1}] }
```

---

## Study guide

- **Must-do:** Problems 1, 3, 9, 13 and 17. Together they practise the core moves of the chapter: setting up an optimization with one variable, proving an inequality by minimizing, and recognizing a derivative inside a limit.
- **Limits and l'Hospital:** 5, 16, 18. In each one, first decide which indeterminate form you have.
- **Curve-shape reasoning:** 8, 10, 11, 12, 15, 20. These ask about the *existence* of features (critical numbers, inflection points, intersections) as a parameter varies, which is the family-of-curves thinking of Section 4.6.
- **Modelling optimization:** 6, 7, 14, 19, 21, 22. Most of the work is choosing the variable. Problem 19 is Snell's law again, and Problem 21 rewards patient algebra.
- **Stretch:** 23 (a related-rates surprise: the radius shrinks linearly) and 24 (optimization plus induction).

---

*End of Chapter 4. Chapter 5 begins the integral.*
