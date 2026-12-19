# Section 14.2 — Limits and Continuity

*Covers pp. 870–877 of the book (PDF pp. 898–905). The limit of a function of two (or more) variables, the two-path test for showing a limit does not exist, an ε–δ proof that one does exist, and continuity of polynomials, rational functions and composites. Examples 1–9.*

---

## Two functions near the origin

Stewart opens with a numerical experiment. Take

$$f(x, y) = \frac{\sin(x^2 + y^2)}{x^2 + y^2} \qquad\text{and}\qquad g(x, y) = \frac{x^2 - y^2}{x^2 + y^2}$$

Here $x$ and $y$ are the two input variables, and both formulas break down at the single point $(0, 0)$, where the denominator $x^2 + y^2$ (the squared distance from $(x, y)$ to the origin) is zero. The question is what happens to each function as $(x, y)$ slides in towards the origin. (The book writes the second function with a script letter that looks like $t$; I call it $g$ throughout.)

**Table 1 — Values of f(x, y)** (rows are $x$, columns are $y$; three decimals)

| $x \backslash y$ | −1.0 | −0.5 | −0.2 | 0 | 0.2 | 0.5 | 1.0 |
|---|---|---|---|---|---|---|---|
| **−1.0** | 0.455 | 0.759 | 0.829 | 0.841 | 0.829 | 0.759 | 0.455 |
| **−0.5** | 0.759 | 0.959 | 0.986 | 0.990 | 0.986 | 0.959 | 0.759 |
| **−0.2** | 0.829 | 0.986 | 0.999 | 1.000 | 0.999 | 0.986 | 0.829 |
| **0** | 0.841 | 0.990 | 1.000 | — | 1.000 | 0.990 | 0.841 |
| **0.2** | 0.829 | 0.986 | 0.999 | 1.000 | 0.999 | 0.986 | 0.829 |
| **0.5** | 0.759 | 0.959 | 0.986 | 0.990 | 0.986 | 0.959 | 0.759 |
| **1.0** | 0.455 | 0.759 | 0.829 | 0.841 | 0.829 | 0.759 | 0.455 |

**Table 2 — Values of g(x, y)**

| $x \backslash y$ | −1.0 | −0.5 | −0.2 | 0 | 0.2 | 0.5 | 1.0 |
|---|---|---|---|---|---|---|---|
| **−1.0** | 0.000 | 0.600 | 0.923 | 1.000 | 0.923 | 0.600 | 0.000 |
| **−0.5** | −0.600 | 0.000 | 0.724 | 1.000 | 0.724 | 0.000 | −0.600 |
| **−0.2** | −0.923 | −0.724 | 0.000 | 1.000 | 0.000 | −0.724 | −0.923 |
| **0** | −1.000 | −1.000 | −1.000 | — | −1.000 | −1.000 | −1.000 |
| **0.2** | −0.923 | −0.724 | 0.000 | 1.000 | 0.000 | −0.724 | −0.923 |
| **0.5** | −0.600 | 0.000 | 0.724 | 1.000 | 0.724 | 0.000 | −0.600 |
| **1.0** | 0.000 | 0.600 | 0.923 | 1.000 | 0.923 | 0.600 | 0.000 |

Neither function has a value at the centre of its table. In Table 1 the numbers creep up to 1 from every side. Table 2 behaves differently: the column $y = 0$ is all $1$'s, the row $x = 0$ is all $-1$'s, and the diagonal is all $0$'s, however close you get. The guesses turn out to be right:

$$\lim_{(x, y) \to (0, 0)} \frac{\sin(x^2 + y^2)}{x^2 + y^2} = 1 \qquad\text{and}\qquad \lim_{(x, y) \to (0, 0)} \frac{x^2 - y^2}{x^2 + y^2} \ \text{does not exist}$$

The first is really a one-variable fact in disguise: with $t = x^2 + y^2$ it is $\lim_{t \to 0^+} (\sin t)/t = 1$ from Section 3.3. Because $f$ depends only on the distance to the origin, its graph is a surface of revolution and every direction looks the same. That is not true of $g$, and the rest of the section is about how to tell the two cases apart.

The notation

$$\lim_{(x, y) \to (a, b)} f(x, y) = L$$

says that $f(x, y)$ (the function's output) gets close to the number $L$ (the limit) as the point $(x, y)$ gets close to the fixed point $(a, b)$, **along every path that stays inside the domain of $f$**, and without ever needing $(x, y) = (a, b)$ itself. The precise version replaces "close" by distances.

> **Definition 1.** Let $f$ be a function of two variables whose domain $D$ contains points arbitrarily close to $(a, b)$. We say the limit of $f(x, y)$ as $(x, y)$ approaches $(a, b)$ is $L$, written
> $$\lim_{(x, y) \to (a, b)} f(x, y) = L,$$
> if for every number $\varepsilon > 0$ there is a number $\delta > 0$ such that
> $$\text{if } (x, y) \in D \text{ and } 0 < \sqrt{(x - a)^2 + (y - b)^2} < \delta \text{ then } |f(x, y) - L| < \varepsilon.$$

What each symbol does:

- $D$ is the domain of $f$, the set of points where the formula makes sense; the requirement that $D$ contain points arbitrarily close to $(a, b)$ guarantees there is something to approach with.
- $(a, b)$ is the target point; $f$ need not be defined there.
- $L$ is the proposed limit, a single real number.
- $\varepsilon$ (epsilon) is the output tolerance: how close to $L$ you demand $f(x, y)$ be.
- $\delta$ (delta) is the input radius: how close to $(a, b)$ the point must be to meet that tolerance.
- $\sqrt{(x - a)^2 + (y - b)^2}$ is the ordinary distance from $(x, y)$ to $(a, b)$; requiring it to be $> 0$ excludes the point $(a, b)$ itself.
- $|f(x, y) - L|$ is the distance on the number line between the output and $L$.

Other ways of writing the same limit are $\displaystyle\lim_{\substack{x \to a\\ y \to b}} f(x, y) = L$ and $f(x, y) \to L$ as $(x, y) \to (a, b)$.

Compare Section 2.4: the only change is that "$|x - a| < \delta$" (an interval) has become "distance $< \delta$" (an open disk). The game is the same. Your opponent names a tolerance $\varepsilon$; you must answer with a radius $\delta$ that works for every point of the punctured disk at once.

> **Figure 1 — Arrow diagram for Definition 1.** On the left, the $xy$-plane with the point $(a, b)$ at the centre of a disk $D_\delta$ of radius $\delta$; a typical point $(x, y)$ inside the disk. An arrow labelled $f$ carries the disk to the right-hand picture, a $z$-number line on which the interval $(L - \varepsilon, L + \varepsilon)$ is marked in parentheses around $L$. Every point of the disk (except possibly $(a, b)$) lands inside that interval.

```plot
{ "title": "Figure 1 — the disk D_δ around (a, b) and the interval (L − ε, L + ε)", "width": 520, "height": 300,
  "xRange": [-0.5, 9], "yRange": [-0.5, 4.5], "xStep": 10, "yStep": 10, "xLabel": "", "yLabel": "",
  "curves": [
    {"param": {"x": "2 + 1.2*cos(t)", "y": "2 + 1.2*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"fn": "0.3", "domain": [5, 8.8], "color": "#333"},
    {"fn": "0.3", "domain": [6.1, 7.7], "color": "#24603a", "width": 4}
  ],
  "fills": [{"polygon": [[2,0.8],[2.84,1.15],[3.2,2],[2.84,2.85],[2,3.2],[1.15,2.85],[0.8,2],[1.15,1.15]], "color": "#1f6fb2", "opacity": 0.15}],
  "points": [
    {"x": 2, "y": 2, "label": "(a, b)"},
    {"x": 2.6, "y": 2.5, "label": "(x, y)"},
    {"x": 6.9, "y": 0.3, "label": "L"},
    {"x": 6.1, "y": 0.3, "style": "open"},
    {"x": 7.7, "y": 0.3, "style": "open"}
  ],
  "arrows": [{"from": [3.4, 2.6], "to": [6.7, 0.6], "color": "#555", "label": "f"}, {"from": [2, 2], "to": [3.2, 2], "color": "#1f6fb2", "label": "δ"}],
  "annotations": [
    {"x": 1.2, "y": 3.6, "text": "D_δ"},
    {"x": 5.6, "y": -0.2, "text": "L − ε"}, {"x": 7.9, "y": -0.2, "text": "L + ε"}, {"x": 8.7, "y": 0.6, "text": "z"}
  ] }
```

> **Figure 2 — The definition on the graph.** The surface $S$, the graph of $f$, drawn over the $xy$-plane. Two horizontal planes $z = L - \varepsilon$ and $z = L + \varepsilon$ bracket the height $L$. Below, a disk $D_\delta$ centred at $(a, b)$ in the $xy$-plane. The part of $S$ lying above the disk (with the point over $(a, b)$ removed) sits entirely between the two planes.

```plot
{ "type": "3d", "title": "Figure 2 — the surface over D_δ lies between z = L − ε and z = L + ε", "width": 480, "height": 380,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [0, 4]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "2.5 + 0.35*x - 0.25*y + 0.15*x*y", "x": [-2, 2], "y": [-2, 2], "grid": 18, "color": "#5b8fd1"}],
  "paramSurfaces": [
    {"x": "u", "y": "v", "z": "2.9", "u": [-2, 2], "v": [-2, 2], "grid": 4, "color": "#e0a050"},
    {"x": "u", "y": "v", "z": "2.1", "u": [-2, 2], "v": [-2, 2], "grid": 4, "color": "#e0a050"}
  ],
  "curves3d": [
    {"x": "0.5 + 0.6*cos(t)", "y": "0.5 + 0.6*sin(t)", "z": "0", "t": [0, 6.2832], "color": "#24603a"},
    {"x": "0.5 + 0.6*cos(t)", "y": "0.5 + 0.6*sin(t)", "z": "2.5 + 0.35*(0.5 + 0.6*cos(t)) - 0.25*(0.5 + 0.6*sin(t)) + 0.15*(0.5 + 0.6*cos(t))*(0.5 + 0.6*sin(t))", "t": [0, 6.2832], "color": "#24603a"}
  ],
  "points3d": [{"at": [0.5, 0.5, 0], "label": "(a, b)"}, {"at": [0, 0, 2.9], "label": "L + ε"}, {"at": [0, 0, 2.1], "label": "L − ε"}] }
```

## Approach along paths

In one variable, $x$ can only approach $a$ from the left or from the right, and a limit fails to exist when those two one-sided limits disagree. In the plane there are infinitely many directions, and beyond directions there are spirals, parabolas and any wiggly path you like.

> **Figure 3 — Ways of approaching (a, b).** Several curves in the $xy$-plane all ending at the point $(a, b)$: straight segments from different directions, a curved arc, and a spiral winding in, each with an arrow pointing towards $(a, b)$.

```plot
{ "title": "Figure 3 — many paths into (a, b)", "width": 420, "height": 340, "xRange": [0, 4], "yRange": [0, 4], "xStep": 10, "yStep": 10,
  "curves": [
    {"data": [[0.3, 2], [2, 2]], "mode": "line", "arrow": true, "color": "#1f6fb2"},
    {"data": [[3.6, 3.6], [2, 2]], "mode": "line", "arrow": true, "color": "#1f6fb2"},
    {"data": [[2, 0.2], [2, 2]], "mode": "line", "arrow": true, "color": "#1f6fb2"},
    {"param": {"x": "2 + 1.6*(1 - t)", "y": "2 - 1.6*(1 - t)*(1 - t)"}, "t": [0, 1], "arrow": true, "color": "#2f8f4e"},
    {"param": {"x": "2 + (1.4 - 1.4*t/12)*cos(t)", "y": "2 + (1.4 - 1.4*t/12)*sin(t)"}, "t": [0, 11.9], "arrow": true, "color": "#24603a"}
  ],
  "points": [{"x": 2, "y": 2, "label": "(a, b)"}],
  "annotations": [{"x": 0.15, "y": 0.2, "text": "0"}] }
```

The definition only ever mentions the *distance* from $(x, y)$ to $(a, b)$, never the direction. So if a limit exists, every path into $(a, b)$ must produce the same value. Turn that around and you get the standard tool for disproving a limit:

> **The two-path test.** If $f(x, y) \to L_1$ as $(x, y) \to (a, b)$ along a path $C_1$, and $f(x, y) \to L_2$ as $(x, y) \to (a, b)$ along a path $C_2$, where $L_1 \ne L_2$, then $\displaystyle\lim_{(x, y) \to (a, b)} f(x, y)$ does not exist.

Here $C_1, C_2$ are curves lying in the domain of $f$ and ending at $(a, b)$, and $L_1, L_2$ are the one-variable limits you get by restricting $f$ to each curve. The test is one-directional: agreement along two paths (or a thousand) never proves the limit exists.

### Example 1 — Two axes, two answers

Show that $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{x^2 - y^2}{x^2 + y^2}$ does not exist.

*Solution.* Write $f(x, y) = (x^2 - y^2)/(x^2 + y^2)$.

Along the $x$-axis we have $y = 0$, so for every $x \ne 0$
$$f(x, 0) = \frac{x^2}{x^2} = 1, \qquad\text{hence } f(x, y) \to 1 \text{ as } (x, y) \to (0, 0) \text{ along the } x\text{-axis}.$$

Along the $y$-axis we have $x = 0$, so for every $y \ne 0$
$$f(0, y) = \frac{-y^2}{y^2} = -1, \qquad\text{hence } f(x, y) \to -1 \text{ as } (x, y) \to (0, 0) \text{ along the } y\text{-axis}.$$

Two lines into the origin give two different limits, $1$ and $-1$, so the limit does not exist. This is exactly what Table 2 suggested: its $y = 0$ column and $x = 0$ row.

> **Figure 4 — f = 1 on the x-axis, f = −1 on the y-axis.** The $xy$-plane; the $x$-axis is labelled $f = 1$ and the $y$-axis is labelled $f = -1$, with the origin left open.

```plot
{ "title": "Figure 4 — values of (x² − y²)/(x² + y²) on the axes", "width": 380, "height": 320, "xRange": [-3, 3], "yRange": [-3, 3],
  "curves": [{"fn": "0", "domain": [-3, 3], "color": "#1f6fb2", "width": 3}, {"param": {"x": "0", "y": "t"}, "t": [-3, 3], "color": "#24603a", "width": 3}],
  "points": [{"x": 0, "y": 0, "style": "open"}],
  "annotations": [{"x": 2, "y": 0.35, "text": "f = 1", "color": "#1f6fb2"}, {"x": 0.6, "y": 2.2, "text": "f = −1", "color": "#24603a"}] }
```

### Example 2 — Both axes agree, yet the limit fails

If $f(x, y) = \dfrac{xy}{x^2 + y^2}$, does $\displaystyle\lim_{(x, y) \to (0, 0)} f(x, y)$ exist?

*Solution.* On the $x$-axis ($y = 0$): $f(x, 0) = 0/x^2 = 0$, so $f \to 0$ along the $x$-axis.

On the $y$-axis ($x = 0$): $f(0, y) = 0/y^2 = 0$, so $f \to 0$ along the $y$-axis.

Equal limits along the axes prove nothing. Try the diagonal $y = x$: for every $x \ne 0$,
$$f(x, x) = \frac{x \cdot x}{x^2 + x^2} = \frac{x^2}{2x^2} = \frac12,$$
so $f(x, y) \to \tfrac12$ as $(x, y) \to (0, 0)$ along $y = x$. Two paths, two different limits ($0$ and $\tfrac12$): the limit does not exist.

The trap here is stopping after the axes. A good habit: after the axes, always try the lines $y = mx$, and keep $m$ as a parameter; here $f(x, mx) = m/(1 + m^2)$, which visibly depends on the direction.

> **Figure 5 — f = 0 on the axes, f = ½ on y = x.** The $xy$-plane with both axes labelled $f = 0$ and the line $y = x$ labelled $f = \tfrac12$.

```plot
{ "title": "Figure 5 — values of xy/(x² + y²) on three lines", "width": 380, "height": 320, "xRange": [-3, 3], "yRange": [-3, 3],
  "curves": [{"fn": "0", "color": "#1f6fb2", "width": 3}, {"param": {"x": "0", "y": "t"}, "t": [-3, 3], "color": "#1f6fb2", "width": 3}, {"fn": "x", "color": "#24603a", "width": 3}],
  "points": [{"x": 0, "y": 0, "style": "open"}],
  "annotations": [{"x": 2.3, "y": 0.35, "text": "f = 0", "color": "#1f6fb2"}, {"x": 0.55, "y": -2.3, "text": "f = 0", "color": "#1f6fb2"}, {"x": 1.4, "y": 2.3, "text": "y = x, f = 1/2", "color": "#24603a"}] }
```

The surface itself makes the failure visible. Above the line $y = x$ the graph sits at constant height $\tfrac12$ (a ridge), above $y = -x$ at height $-\tfrac12$ (a valley), and above the axes at height $0$. All of these lines meet at the origin, so the surface is torn there. In polar coordinates $f = \tfrac12\sin 2\theta$: it depends only on the angle $\theta$, not on the distance $r$.

> **Figure 6 — The graph of f(x, y) = xy/(x² + y²).** A saddle-like surface over a square around the origin, with a ridge at height $\tfrac12$ above $y = x$ and a trough at height $-\tfrac12$ above $y = -x$, all folding together at the origin.

```plot
{ "type": "3d", "title": "Figure 6 — f(x, y) = xy/(x² + y²)", "width": 480, "height": 380,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-0.6, 0.6]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "x*y/(x*x + y*y + 1e-9)", "x": [-2, 2], "y": [-2, 2], "grid": 31, "color": "#5b8fd1"}] }
```

### Example 3 — Every line agrees, a parabola does not

If $f(x, y) = \dfrac{xy^2}{x^2 + y^4}$, does $\displaystyle\lim_{(x, y) \to (0, 0)} f(x, y)$ exist?

*Solution.* Learning from Example 2, test all non-vertical lines at once. On $y = mx$ ($m$ is the slope):
$$f(x, mx) = \frac{x(mx)^2}{x^2 + (mx)^4} = \frac{m^2x^3}{x^2 + m^4x^4} = \frac{m^2x}{1 + m^4x^2}.$$
As $x \to 0$ the numerator goes to $0$ and the denominator to $1$, so $f(x, y) \to 0$ along every line $y = mx$. (The vertical line $x = 0$ gives $f(0, y) = 0$ too.)

That still does not prove the limit is $0$. The powers suggest a curved path that keeps $x$ and $y^2$ comparable: the parabola $x = y^2$. On it,
$$f(y^2, y) = \frac{y^2 \cdot y^2}{(y^2)^2 + y^4} = \frac{y^4}{2y^4} = \frac12,$$
so $f(x, y) \to \tfrac12$ along $x = y^2$. Different paths give different limits, so the limit does not exist.

How to find the "bad" path: balance the terms in the denominator. Here $x^2$ and $y^4$ have the same size exactly when $x \sim y^2$, which is why the parabola is the natural candidate. The same trick works for Exercises 9, 15, 18 and 24.

> **Figure 7 — The graph of f(x, y) = xy²/(x² + y⁴).** A surface over $-2 \le x, y \le 2$ with $z$ between $-0.5$ and $0.5$; it is flat near $0$ along every straight line through the origin but has a ridge of height $\tfrac12$ above the parabola $x = y^2$ (and a trough of depth $-\tfrac12$ above $x = -y^2$).

```plot
{ "type": "3d", "title": "Figure 7 — f(x, y) = xy²/(x² + y⁴)", "width": 480, "height": 380,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-0.5, 0.5]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "x*y*y/(x*x + y*y*y*y + 1e-9)", "x": [-2, 2], "y": [-2, 2], "grid": 41, "color": "#5b8fd1"}],
  "curves3d": [{"x": "t*t", "y": "t", "z": "0.5", "t": [-1.4, 1.4], "color": "#24603a"}] }
```

## Limits that do exist

The Limit Laws of Section 2.3 carry over unchanged: the limit of a sum is the sum of the limits, of a product the product, of a quotient the quotient (when the bottom limit is not $0$), and so on. The building blocks are

$$\lim_{(x, y) \to (a, b)} x = a \qquad \lim_{(x, y) \to (a, b)} y = b \qquad \lim_{(x, y) \to (a, b)} c = c \tag{2}$$

where $(a, b)$ is the target point and $c$ is any constant. The Squeeze Theorem also holds: if $|f(x, y) - L| \le h(x, y)$ near $(a, b)$ and $h(x, y) \to 0$, then $f(x, y) \to L$.

### Example 4 — An ε–δ proof

Find $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{3x^2y}{x^2 + y^2}$ if it exists.

*Solution.* First, gather evidence. Along any line through the origin the limit is $0$ (on $y = mx$ the expression is $3mx/(1 + m^2) \to 0$), and along the parabolas $y = x^2$ and $x = y^2$ it is also $0$. So we suspect the limit exists and equals $0$, and now we prove it.

Let $\varepsilon > 0$. We need $\delta > 0$ such that
$$\text{if } 0 < \sqrt{x^2 + y^2} < \delta \text{ then } \left|\frac{3x^2y}{x^2 + y^2} - 0\right| < \varepsilon,$$
that is, such that $0 < \sqrt{x^2 + y^2} < \delta$ forces $\dfrac{3x^2|y|}{x^2 + y^2} < \varepsilon$.

The key observation: $x^2 \le x^2 + y^2$ because $y^2 \ge 0$, so the fraction $x^2/(x^2 + y^2)$ is at most $1$. Therefore

$$\frac{3x^2|y|}{x^2 + y^2} \le 3|y| = 3\sqrt{y^2} \le 3\sqrt{x^2 + y^2} \tag{3}$$

The last step uses $y^2 \le x^2 + y^2$. So the expression is at most three times the distance to the origin. Choose $\delta = \varepsilon/3$. If $0 < \sqrt{x^2 + y^2} < \delta$, then
$$\left|\frac{3x^2y}{x^2 + y^2} - 0\right| \le 3\sqrt{x^2 + y^2} < 3\delta = 3\left(\frac{\varepsilon}{3}\right) = \varepsilon.$$
By Definition 1,
$$\lim_{(x, y) \to (0, 0)} \frac{3x^2y}{x^2 + y^2} = 0.$$

> **Note — the Squeeze Theorem route.** From (2), $\lim_{(x, y) \to (0, 0)} 3|y| = 0$. The first inequality in (3) traps $\left|\dfrac{3x^2y}{x^2 + y^2}\right|$ between $0$ and $3|y|$, so the limit is $0$ without choosing any $\delta$.

The pattern to remember: when the numerator has a higher total degree than the denominator (here $3$ versus $2$), try to bound the fraction by a power of the distance $r = \sqrt{x^2 + y^2}$, using $|x| \le r$ and $|y| \le r$. Polar coordinates do the same job ($x = r\cos\theta$, $y = r\sin\theta$ turn the expression into $3r\cos^2\theta\sin\theta$, which is at most $3r$ in absolute value); Exercises 39–42 make this explicit.

## Continuity

For one variable, continuity at $a$ meant $\lim_{x \to a} f(x) = f(a)$, which is why limits of continuous functions are found by plugging in. The two-variable definition is the same sentence.

> **Definition 4.** A function $f$ of two variables is **continuous at $(a, b)$** if
> $$\lim_{(x, y) \to (a, b)} f(x, y) = f(a, b).$$
> We say $f$ is **continuous on $D$** if $f$ is continuous at every point $(a, b)$ in $D$.

Here $(a, b)$ is a point of the domain (so $f(a, b)$ exists), and $D$ is a set of such points. Three things are packed in: $f(a, b)$ is defined, the limit exists, and the two are equal.

Intuitively, a small change in $(x, y)$ produces only a small change in $f(x, y)$; geometrically, the graph of a continuous function is a surface with no holes, tears or cliffs.

From the limit laws, sums, differences, products and quotients of continuous functions are continuous wherever they are defined. That gives two big families:

- A **polynomial** in two variables is a sum of terms $cx^my^n$, where $c$ is a constant and $m, n$ are nonnegative integers. Example: $f(x, y) = x^4 + 5x^3y^2 + 6xy^4 - 7y + 6$.
- A **rational function** is a ratio of polynomials. Example: $g(x, y) = \dfrac{2xy + 1}{x^2 + y^2}$.

The limits in (2) say precisely that $f(x, y) = x$, $g(x, y) = y$ and $h(x, y) = c$ are continuous. Every polynomial is built from these by multiplication and addition, so **every polynomial is continuous on $\mathbb{R}^2$**, and **every rational function is continuous on its domain** (everywhere its denominator is not zero).

### Example 5 — Limit of a polynomial by substitution

Evaluate $\displaystyle\lim_{(x, y) \to (1, 2)} (x^2y^3 - x^3y^2 + 3x + 2y)$.

*Solution.* The function $f(x, y) = x^2y^3 - x^3y^2 + 3x + 2y$ is a polynomial, hence continuous everywhere, so the limit equals the value at $(1, 2)$:
$$\lim_{(x, y) \to (1, 2)} (x^2y^3 - x^3y^2 + 3x + 2y) = 1^2 \cdot 2^3 - 1^3 \cdot 2^2 + 3 \cdot 1 + 2 \cdot 2 = 8 - 4 + 3 + 4 = 11.$$

### Example 6 — Where a rational function is continuous

Where is $f(x, y) = \dfrac{x^2 - y^2}{x^2 + y^2}$ continuous?

*Solution.* At $(0, 0)$ the function is not defined, so it is not continuous there. It is a rational function, so it is continuous on its domain,
$$D = \{(x, y) \mid (x, y) \ne (0, 0)\}.$$

### Example 7 — Filling the hole does not always help

Let
$$g(x, y) = \begin{cases} \dfrac{x^2 - y^2}{x^2 + y^2} & \text{if } (x, y) \ne (0, 0) \\[2mm] 0 & \text{if } (x, y) = (0, 0) \end{cases}$$

Now $g(0, 0)$ is defined, but $g$ is still discontinuous at $(0, 0)$, because $\lim_{(x, y) \to (0, 0)} g(x, y)$ does not exist (Example 1). No choice of value at the origin can repair a missing limit.

### Example 8 — Filling the hole correctly

Let
$$f(x, y) = \begin{cases} \dfrac{3x^2y}{x^2 + y^2} & \text{if } (x, y) \ne (0, 0) \\[2mm] 0 & \text{if } (x, y) = (0, 0) \end{cases}$$

Away from the origin $f$ agrees with a rational function, so it is continuous at every $(x, y) \ne (0, 0)$. At the origin, Example 4 gives
$$\lim_{(x, y) \to (0, 0)} f(x, y) = \lim_{(x, y) \to (0, 0)} \frac{3x^2y}{x^2 + y^2} = 0 = f(0, 0).$$
So $f$ is continuous at $(0, 0)$ as well, and hence continuous on all of $\mathbb{R}^2$.

The contrast with Example 7 is the point: a removable discontinuity in two variables is one where the limit exists, and then defining $f(a, b)$ as that limit makes $f$ continuous.

> **Figure 8 — The graph of the continuous function of Example 8.** A smooth surface over a square around the origin, rising for $y > 0$ and falling for $y < 0$, passing through the origin with no hole.

```plot
{ "type": "3d", "title": "Figure 8 — f(x, y) = 3x²y/(x² + y²), f(0, 0) = 0", "width": 480, "height": 380,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-4, 4]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "3*x*x*y/(x*x + y*y + 1e-12)", "x": [-2, 2], "y": [-2, 2], "grid": 30, "color": "#5b8fd1"}] }
```

### Composition

If $f$ is a continuous function of two variables and $g$ is a continuous function of one variable defined on the range of $f$, then the composite $h = g \circ f$, given by $h(x, y) = g(f(x, y))$, is continuous. This is what lets you declare things like $e^{x^2y}$ or $\sin(x + y^2)$ continuous at a glance.

### Example 9 — A composite with a break

Where is $h(x, y) = \arctan(y/x)$ continuous?

*Solution.* The inner function $f(x, y) = y/x$ is rational, so it is continuous except on the line $x = 0$, where it is undefined. The outer function $g(t) = \arctan t$ is continuous for every real $t$. So the composite
$$g(f(x, y)) = \arctan(y/x) = h(x, y)$$
is continuous everywhere except where $x = 0$. The graph shows the break: approaching the positive $y$-axis from the right, $y/x \to +\infty$ and $h \to \pi/2$; from the left $y/x \to -\infty$ and $h \to -\pi/2$, a jump of $\pi$ along the whole $y$-axis.

There is a link to polar coordinates here: for $x > 0$, $\arctan(y/x)$ is exactly the angle $\theta$ of the point, which is why the surface looks like a twisted ramp.

> **Figure 9 — The function h(x, y) = arctan(y/x) is discontinuous where x = 0.** A surface over $-2 \le x, y \le 2$ with $z$ between $-2$ and $2$, shaped like two twisted ramps that climb to height $\pi/2$ and drop to $-\pi/2$ as they reach the $y$-axis, with a vertical gap along that axis.

```plot
{ "type": "3d", "title": "Figure 9 — h(x, y) = arctan(y/x)", "width": 480, "height": 380,
  "box": {"x": [-2, 2], "y": [-2, 2], "z": [-2, 2]}, "axesLabels": ["x", "y", "z"],
  "surfaces": [
    {"fn": "atan(y/x)", "x": [0.02, 2], "y": [-2, 2], "grid": 24, "color": "#5b8fd1"},
    {"fn": "atan(y/x)", "x": [-2, -0.02], "y": [-2, 2], "grid": 24, "color": "#5b8fd1"}
  ] }
```

## Functions of three or more variables

Everything above extends. The statement
$$\lim_{(x, y, z) \to (a, b, c)} f(x, y, z) = L$$
means $f(x, y, z)$ approaches the number $L$ as the point $(x, y, z)$ approaches $(a, b, c)$ along any path in the domain of $f$. Using the distance formula in $\mathbb{R}^3$, the precise version is: for every $\varepsilon > 0$ there is $\delta > 0$ such that
$$\text{if } (x, y, z) \text{ is in the domain of } f \text{ and } 0 < \sqrt{(x - a)^2 + (y - b)^2 + (z - c)^2} < \delta \text{ then } |f(x, y, z) - L| < \varepsilon.$$
Here $(a, b, c)$ is the target point, the square root is the distance from $(x, y, z)$ to it, and $\varepsilon, \delta$ play the same roles as before (output tolerance and input radius; the disk has become a ball). The function is continuous at $(a, b, c)$ if
$$\lim_{(x, y, z) \to (a, b, c)} f(x, y, z) = f(a, b, c).$$

For example, $f(x, y, z) = \dfrac{1}{x^2 + y^2 + z^2 - 1}$ is a rational function of three variables, continuous at every point of $\mathbb{R}^3$ except where $x^2 + y^2 + z^2 = 1$, that is, on the sphere of radius $1$ centred at the origin.

With the vector notation from the end of Section 14.1 all cases collapse into one statement.

> **Definition 5.** If $f$ is defined on a subset $D$ of $\mathbb{R}^n$, then $\lim_{\mathbf{x} \to \mathbf{a}} f(\mathbf{x}) = L$ means that for every number $\varepsilon > 0$ there is a number $\delta > 0$ such that
> $$\text{if } \mathbf{x} \in D \text{ and } 0 < |\mathbf{x} - \mathbf{a}| < \delta \text{ then } |f(\mathbf{x}) - L| < \varepsilon.$$

Here $n$ is the number of variables, $\mathbf{x} = \langle x_1, \dots, x_n\rangle$ is the variable point, $\mathbf{a}$ is the target point, $|\mathbf{x} - \mathbf{a}|$ is the length of the vector from $\mathbf{a}$ to $\mathbf{x}$ (the distance between them), and $D$, $L$, $\varepsilon$, $\delta$ mean what they did in Definition 1.

- For $n = 1$, $\mathbf{x} = x$ and $\mathbf{a} = a$, and (5) is the one-variable definition of Section 2.4.
- For $n = 2$, $\mathbf{x} = \langle x, y\rangle$, $\mathbf{a} = \langle a, b\rangle$ and $|\mathbf{x} - \mathbf{a}| = \sqrt{(x - a)^2 + (y - b)^2}$, so (5) is Definition 1.
- For $n = 3$, $\mathbf{x} = \langle x, y, z\rangle$, $\mathbf{a} = \langle a, b, c\rangle$, and (5) is the three-variable definition above.

In every case continuity at $\mathbf{a}$ reads
$$\lim_{\mathbf{x} \to \mathbf{a}} f(\mathbf{x}) = f(\mathbf{a}).$$

This compact form is the one used in probability, optimization and machine learning, where functions of hundreds of variables (portfolio weights, model parameters) are routine. Continuity of such an objective function is what guarantees, via the Extreme Value Theorem of Section 14.7, that a maximum or minimum on a closed bounded set actually exists.

### Summary: a toolkit for $\lim_{(x,y)\to(a,b)}$

1. If the function is continuous at $(a, b)$ (polynomial, rational with nonzero denominator, or a composite of these with continuous one-variable functions), substitute.
2. If substitution gives $0/0$, test paths: the axes, the lines $y = mx$, then curves that balance the denominator ($x = y^2$, $y = x^2$, ...). Two different answers settle it: no limit.
3. If every path gives the same value $L$, try to prove it: bound $|f - L|$ by something that goes to $0$ (a power of $r = \sqrt{x^2 + y^2}$, or $|x|$, $|y|$), or switch to polar coordinates, and squeeze.

---

*End of Unit 1 of Section 14.2. Unit 2 gives Exercises 1–46.*
