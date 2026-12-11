# Section 3.5 — Exercises

*Covers pp. 213–215 of the book (PDF pp. 241–243), from the heading "3.5 Exercises" on p. 213 to the end of Exercise 69 at the top of p. 215 (just before Section 3.6). Full set: Exercises 1–69. Stewart groups them by instruction; I preserve his groupings and numbering exactly, with the five exercise figures (the cardioid, astroid, lemniscate and devil's curve of Exercises 27–30, and the lamp and elliptical shadow of Exercise 69).*

*Legend:*
- `[HINT]` — exercise number boxed in color; homework hint available.
- `[GRAPH]` — graphing-calculator icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

**Tools for this set.**
- **Implicit differentiation:** differentiate both sides with respect to $x$, treating $y$ as a function of $x$; every time a $y$ is differentiated the Chain Rule attaches a factor $y' = dy/dx$, e.g. $\frac{d}{dx}(y^n) = ny^{n-1}y'$, $\frac{d}{dx}(xy) = y + xy'$, $\frac{d}{dx}e^{y} = e^{y}y'$. Then solve the (linear) equation for $y'$.
- **Tangent line** at $(x_0, y_0)$: $y - y_0 = m(x - x_0)$, where $m$ is the value of $y'$ at $(x_0, y_0)$. **Normal line:** slope $-1/m$.
- **Horizontal tangent:** numerator of $y'$ is 0 (and the point is on the curve). **Vertical tangent:** denominator is 0.
- **Inverse trigonometric derivatives** (with $u$ any differentiable function of $x$ and $u'$ its derivative):

$$\frac{d}{dx}\sin^{-1}u = \frac{u'}{\sqrt{1 - u^2}},\quad \frac{d}{dx}\cos^{-1}u = -\frac{u'}{\sqrt{1 - u^2}},\quad \frac{d}{dx}\tan^{-1}u = \frac{u'}{1 + u^2}$$

$$\frac{d}{dx}\csc^{-1}u = -\frac{u'}{u\sqrt{u^2 - 1}},\quad \frac{d}{dx}\sec^{-1}u = \frac{u'}{u\sqrt{u^2 - 1}},\quad \frac{d}{dx}\cot^{-1}u = -\frac{u'}{1 + u^2}$$

---

## Implicit vs. explicit, side by side (Exercises 1–4)

**1–4.**
- (a) Find $y'$ by implicit differentiation.
- (b) Solve the equation explicitly for $y$ and differentiate to get $y'$ in terms of $x$.
- (c) Check that your solutions to parts (a) and (b) are consistent by substituting the expression for $y$ into your solution for part (a).

**1.** $xy + 2x + 3x^2 = 4$

**2.** $4x^2 + 9y^2 = 36$

**3.** $\dfrac{1}{x} + \dfrac{1}{y} = 1$

**4.** $\cos x + \sqrt{y} = 5$

*Notes on 1–4.* These are the "Solution 1 vs. Solution 2" comparison of Example 1, done four times. In 1 and 3 the explicit solution is a single function; in 2 (an ellipse) there are two, $y = \pm\frac23\sqrt{9 - x^2}$, and your implicit answer must agree with both (Note 1). Part (c) is the habit worth building: an implicit derivative is a formula in $x$ *and* $y$, and it should collapse to the explicit one once $y$ is replaced.

---

## Find $dy/dx$ (Exercises 5–20)

**5–20.** Find $dy/dx$ by implicit differentiation.

**5.** $x^3 + y^3 = 1$

**6.** $2\sqrt{x} + \sqrt{y} = 3$

**7.** $x^2 + xy - y^2 = 4$

**8.** $2x^3 + x^2y - xy^3 = 2$

**9.** $x^4(x + y) = y^2(3x - y)$

**10.** $y^5 + x^2y^3 = 1 + ye^{x^2}$

**11.** $x^2y^2 + x\sin y = 4$

**12.** $1 + x = \sin(xy^2)$

**13.** $4\cos x\,\sin y = 1$

**14.** $y\sin(x^2) = x\sin(y^2)$

**15.** `[HINT]` $e^{x/y} = x - y$

**16.** $\sqrt{x + y} = 1 + x^2y^2$

**17.** $\sqrt{xy} = 1 + x^2y$

**18.** $\tan(x - y) = \dfrac{y}{1 + x^2}$

**19.** $e^y\cos x = 1 + \sin(xy)$

**20.** $\sin x + \cos y = \sin x\cos y$

*Notes on 5–20.* Identify, term by term, which rule each term needs before you start: a lone power of $y$ (Chain Rule), a product such as $x^2y^3$ or $x\sin y$ (Product Rule, then Chain Rule on the $y$-factor), or a function of a mixed expression such as $\sin(xy^2)$, $e^{x/y}$, $\sqrt{x+y}$ (Chain Rule, whose inner derivative itself needs the Product or Quotient Rule). In 9 it is cleanest to expand both sides first. In 15 and 17 you may prefer to simplify the equation first (take logarithms in 15 once you have Section 3.6; square both sides in 17), but differentiating as given works too.

---

## Derivatives at a point without a formula (Exercises 21–22)

**21.** If $f(x) + x^2[f(x)]^3 = 10$ and $f(1) = 2$, find $f'(1)$.

**22.** If $g(x) + x\sin g(x) = x^2$, find $g'(0)$.

*In 21, $f$ is the "$y$" of the method: differentiate, then substitute $x = 1$ and $f(1) = 2$ before solving. In 22 you are not told $g(0)$; find it first by putting $x = 0$ in the equation.*

---

## Reversing the roles of $x$ and $y$ (Exercises 23–24)

**23–24.** Regard $y$ as the independent variable and $x$ as the dependent variable and use implicit differentiation to find $dx/dy$.

**23.** $x^4y^2 - x^3y + 2xy^3 = 0$

**24.** $y\sec x = x\tan y$

*Now every $x$-term picks up the factor $x' = dx/dy$ and the $y$-terms differentiate normally. Where both are defined, $dx/dy = 1/(dy/dx)$, which is a quick check.*

---

## Tangent lines to famous curves (Exercises 25–30)

**25–30.** Use implicit differentiation to find an equation of the tangent line to the curve at the given point.

**25.** $x^2 + xy + y^2 = 3$, $\;(1, 1)$ (ellipse)

**26.** $x^2 + 2xy - y^2 + x = 2$, $\;(1, 2)$ (hyperbola)

**27.** `[HINT]` $x^2 + y^2 = (2x^2 + 2y^2 - x)^2$, $\;\left(0, \tfrac12\right)$ (cardioid)

> **Figure (Exercise 27) — The cardioid.** A heart-shaped closed curve (magenta) lying almost entirely to the right of the $y$-axis. It is round on the right, crossing the positive $x$-axis at $x = 1$, crosses the $y$-axis at $(0, \pm\tfrac12)$, and has a small inward dent (a cusp) at the origin on its left side, where it bulges very slightly into the left half-plane above and below the cusp. Only the axes $x$, $y$ are labelled.

```plot
{
  "title": "Exercise 27 — the cardioid x² + y² = (2x² + 2y² − x)²",
  "width": 360, "height": 340,
  "xRange": [-0.5, 1.3], "yRange": [-0.85, 0.85],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"polar": "(1 + cos(t))/2", "t": [0, 6.2832], "color": "#c2185b", "width": 2.2}
  ],
  "points": [
    {"x": 0, "y": 0.5, "style": "filled", "label": "(0, 1/2)"}
  ],
  "caption": "In polar coordinates this is r = (1 + cos θ)/2 (Section 10.3)."
}
```

**28.** $x^{2/3} + y^{2/3} = 4$, $\;\left(-3\sqrt{3}, 1\right)$ (astroid)

> **Figure (Exercise 28) — The astroid.** A four-pointed star (magenta) centred at the origin, with cusps on the axes at $(\pm 8, 0)$ and $(0, \pm 8)$; its four sides are concave arcs curving in toward the origin. The origin $0$ and the cusp at $8$ on the positive $x$-axis are labelled.

```plot
{
  "title": "Exercise 28 — the astroid x^(2/3) + y^(2/3) = 4",
  "width": 360, "height": 360,
  "xRange": [-10, 10], "yRange": [-10, 10],
  "xStep": 2, "yStep": 2,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "8*cos(t)^3", "y": "8*sin(t)^3"}, "t": [0, 6.2832], "color": "#c2185b", "width": 2.2}
  ],
  "points": [
    {"x": -5.1962, "y": 1, "style": "filled", "label": "(−3√3, 1)"}
  ],
  "caption": "x = 8 cos³t, y = 8 sin³t; cusps at (±8, 0) and (0, ±8)."
}
```

**29.** $2(x^2 + y^2)^2 = 25(x^2 - y^2)$, $\;(3, 1)$ (lemniscate)

> **Figure (Exercise 29) — The lemniscate.** A figure-eight lying on its side (magenta), symmetric about both axes, made of two teardrop loops that meet at the origin, where the curve crosses itself; the loops extend left and right along the $x$-axis. The origin $0$ and the axes $x$, $y$ are labelled.

```plot
{
  "title": "Exercise 29 — the lemniscate 2(x² + y²)² = 25(x² − y²)",
  "width": 440, "height": 260,
  "xRange": [-4.5, 4.5], "yRange": [-2.2, 2.2],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"polar": "sqrt(max(0, 12.5*cos(2*t)))", "t": [0, 6.2832], "color": "#c2185b", "width": 2.2}
  ],
  "points": [
    {"x": 3, "y": 1, "style": "filled", "label": "(3, 1)"}
  ],
  "caption": "In polar form r² = 12.5 cos 2θ."
}
```

**30.** $y^2(y^2 - 4) = x^2(x^2 - 5)$, $\;(0, -2)$ (devil's curve)

> **Figure (Exercise 30) — The devil's curve.** A curve (magenta) symmetric about both axes, in three pieces. In the middle, a figure-eight standing upright: two loops, one above and one below the origin, crossing at the origin and reaching the $y$-axis again at $(0, \pm 2)$. On each side, a long wavy branch running from top to bottom of the picture, bending in toward the middle near the $x$-axis (closest approach at $x = \pm 2$ near $y = \pm\sqrt2$, and crossing the $x$-axis at $x = \pm\sqrt5$) and flaring outward above and below.

```plot
{
  "title": "Exercise 30 — the devil's curve y²(y² − 4) = x²(x² − 5)",
  "width": 400, "height": 400,
  "xRange": [-4, 4], "yRange": [-4, 4],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "sqrt(max(0, (5 - sqrt(4*(t*t - 2)^2 + 9))/2))", "y": "t"}, "t": [-2, 2], "color": "#c2185b", "width": 2.2},
    {"param": {"x": "-sqrt(max(0, (5 - sqrt(4*(t*t - 2)^2 + 9))/2))", "y": "t"}, "t": [-2, 2], "color": "#c2185b", "width": 2.2},
    {"param": {"x": "sqrt((5 + sqrt(4*(t*t - 2)^2 + 9))/2)", "y": "t"}, "t": [-3.2, 3.2], "color": "#c2185b", "width": 2.2},
    {"param": {"x": "-sqrt((5 + sqrt(4*(t*t - 2)^2 + 9))/2)", "y": "t"}, "t": [-3.2, 3.2], "color": "#c2185b", "width": 2.2}
  ],
  "points": [
    {"x": 0, "y": -2, "style": "filled", "label": "(0, −2)"}
  ],
  "caption": "x² = [5 ± √(4(y² − 2)² + 9)]/2: + gives the sides, − the figure-eight."
}
```

*Notes on 25–30.* The method is identical each time: differentiate, substitute the point, solve for $y'$ (it is easier to substitute the numbers *before* solving), then write the line. In 27 and 29 the right side is a square of an expression, so the Chain Rule produces "$2(\text{expression})\cdot(\text{its derivative})$"; evaluate the expression at the point first, since it is a number there. In 28, $\frac{d}{dx}y^{2/3} = \frac23 y^{-1/3}y'$.

---

## Two named curves, with graphs (Exercises 31–32)

**31.**
- (a) The curve with equation $y^2 = 5x^4 - x^2$ is called a **kampyle of Eudoxus**. Find an equation of the tangent line to this curve at the point $(1, 2)$.
- (b) `[GRAPH]` Illustrate part (a) by graphing the curve and the tangent line on a common screen. (If your graphing device will graph implicitly defined curves, then use that capability. If not, you can still graph this curve by graphing its upper and lower halves separately.)

```plot
{
  "title": "Exercise 31 — the kampyle of Eudoxus y² = 5x⁴ − x²",
  "width": 420, "height": 340,
  "xRange": [-2, 2], "yRange": [-6, 6],
  "xStep": 0.5, "yStep": 2,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "sqrt(max(0, 5*x^4 - x*x))", "domain": [0.4473, 1.66], "color": "#c2185b", "width": 2.2, "label": "upper half"},
    {"fn": "-sqrt(max(0, 5*x^4 - x*x))", "domain": [0.4473, 1.66], "color": "#1f9bd1", "width": 2.2, "label": "lower half"},
    {"fn": "sqrt(max(0, 5*x^4 - x*x))", "domain": [-1.66, -0.4473], "color": "#c2185b", "width": 2.2},
    {"fn": "-sqrt(max(0, 5*x^4 - x*x))", "domain": [-1.66, -0.4473], "color": "#1f9bd1", "width": 2.2}
  ],
  "points": [
    {"x": 1, "y": 2, "style": "filled", "label": "(1, 2)"},
    {"x": 0, "y": 0, "style": "filled"}
  ],
  "caption": "Halves y = ±√(5x⁴ − x²); the origin is an isolated point."
}
```

**32.**
- (a) The curve with equation $y^2 = x^3 + 3x^2$ is called the **Tschirnhausen cubic**. Find an equation of the tangent line to this curve at the point $(1, -2)$.
- (b) At what points does this curve have horizontal tangents?
- (c) `[GRAPH]` Illustrate parts (a) and (b) by graphing the curve and the tangent lines on a common screen.

```plot
{
  "title": "Exercise 32 — the Tschirnhausen cubic y² = x³ + 3x²",
  "width": 420, "height": 340,
  "xRange": [-3.5, 2.5], "yRange": [-5, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "t*t - 3", "y": "t*(t*t - 3)"}, "t": [-2.2, 2.2], "color": "#c2185b", "width": 2.2}
  ],
  "points": [
    {"x": 1, "y": -2, "style": "filled", "label": "(1, −2)"}
  ],
  "caption": "Drawn as x = t² − 3, y = t(t² − 3). Find the flat spots."
}
```

*In 31 and 32 the curves are drawn for you so you can check your algebra against the picture; the tangent lines are left for you to add. The parametrization in 32 comes from writing the equation as $y^2 = x^2(x + 3)$ and putting $x + 3 = t^2$, so that $y = \pm xt$; as $t$ runs through positive and negative values, $y = t(t^2 - 3)$ covers both signs.*

---

## Second derivatives (Exercises 33–36)

**33–36.** Find $y''$ by implicit differentiation.

**33.** $9x^2 + y^2 = 9$

**34.** $\sqrt{x} + \sqrt{y} = 1$

**35.** $x^3 + y^3 = 1$

**36.** $x^4 + y^4 = a^4$

*Follow Example 4: differentiate twice, substitute the formula for $y'$ into $y''$, and finish by using the original equation to simplify (in 33 the answer collapses to a constant over $y^3$; in 36, $a$ is a constant).*

---

## Computer-algebra explorations (Exercises 37–38)

**37.** `[CAS]` Fanciful shapes can be created by using the implicit plotting capabilities of computer algebra systems.
- (a) Graph the curve with equation
$$y(y^2 - 1)(y - 2) = x(x - 1)(x - 2)$$
At how many points does this curve have horizontal tangents? Estimate the $x$-coordinates of these points.
- (b) Find equations of the tangent lines at the points $(0, 1)$ and $(0, 2)$.
- (c) Find the exact $x$-coordinates of the points in part (a).
- (d) Create even more fanciful curves by modifying the equation in part (a).

**38.** `[CAS]`
- (a) The curve with equation
$$2y^3 + y^2 - y^5 = x^4 - 2x^3 + x^2$$
has been likened to a bouncing wagon. Use a computer algebra system to graph this curve and discover why.
- (b) At how many points does this curve have horizontal tangent lines? Find the $x$-coordinates of these points.

*In both, the left side depends only on $y$ and the right side only on $x$, say $G(y) = H(x)$. Implicit differentiation gives $G'(y)\,y' = H'(x)$, so horizontal tangents occur where $H'(x) = 0$, a one-variable problem: that is why part (c) of 37 can be answered exactly.*

---

## Tangent-line theory (Exercises 39–44)

**39.** `[HINT]` Find the points on the lemniscate in Exercise 29 where the tangent is horizontal.

**40.** Show by implicit differentiation that the tangent to the ellipse
$$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$$
at the point $(x_0, y_0)$ is
$$\frac{x_0x}{a^2} + \frac{y_0y}{b^2} = 1$$

*Here $a$ and $b$ are the semi-axes of the ellipse (half its width and half its height), $(x_0, y_0)$ is the point of tangency on the ellipse, and $(x, y)$ is a general point on the tangent line.*

**41.** Find an equation of the tangent line to the hyperbola
$$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$$
at the point $(x_0, y_0)$.

**42.** Show that the sum of the $x$- and $y$-intercepts of any tangent line to the curve $\sqrt{x} + \sqrt{y} = \sqrt{c}$ is equal to $c$.

**43.** Show, using implicit differentiation, that any tangent line at a point $P$ to a circle with center $O$ is perpendicular to the radius $OP$.

**44.** The Power Rule can be proved using implicit differentiation for the case where $n$ is a rational number, $n = p/q$, and $y = f(x) = x^n$ is assumed beforehand to be a differentiable function. If $y = x^{p/q}$, then $y^q = x^p$. Use implicit differentiation to show that
$$y' = \frac{p}{q}\,x^{(p/q) - 1}$$

*Notes on 40–44.* In 40 and 41 the trick at the end is to use the fact that $(x_0, y_0)$ is on the curve to replace $\frac{x_0^2}{a^2} \pm \frac{y_0^2}{b^2}$ by 1. In 43, place $O$ at the origin, so the circle is $x^2 + y^2 = r^2$ (with $r$ the radius), and compare slopes as in Example 1. 44 extends the Power Rule (proved in Section 3.1 for positive integers) to all rational exponents, which Section 3.6 then extends to all real exponents.

---

## Derivatives involving inverse trigonometric functions (Exercises 45–54)

**45–54.** Find the derivative of the function. Simplify where possible.

**45.** $y = \tan^{-1}\sqrt{x}$

**46.** $y = \sqrt{\tan^{-1}x}$

**47.** `[HINT]` $y = \sin^{-1}(2x + 1)$

**48.** $g(x) = \sqrt{x^2 - 1}\,\sec^{-1}x$

**49.** $G(x) = \sqrt{1 - x^2}\,\arccos x$

**50.** $y = \tan^{-1}\!\left(x - \sqrt{1 + x^2}\right)$

**51.** $h(t) = \cot^{-1}(t) + \cot^{-1}(1/t)$

**52.** $F(\theta) = \arcsin\sqrt{\sin\theta}$

**53.** $y = \cos^{-1}(e^{2x})$

**54.** $y = \arctan\sqrt{\dfrac{1 - x}{1 + x}}$

*Notes on 45–54.* Use the Chain Rule forms in the toolbox above. Compare 45 and 46: in 45 the square root is *inside* the arctangent, in 46 it is *outside*. In 50, 51 and 54 the simplified answer is surprisingly simple; when that happens, ask why (in 51 the derivative is 0, so $h$ is constant on each interval of its domain; which constant?).

---

## Check by graphing (Exercises 55–56)

**55–56.** `[GRAPH]` Find $f'(x)$. Check that your answer is reasonable by comparing the graphs of $f$ and $f'$.

**55.** $f(x) = \sqrt{1 - x^2}\,\arcsin x$

**56.** $f(x) = \arctan(x^2 - x)$

```plot
{
  "title": "Exercises 55–56 — the two functions f",
  "width": 500, "height": 300,
  "xRange": [-2, 3], "yRange": [-1.6, 1.6],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "sqrt(max(0, 1 - x*x))*asin(max(-1, min(1, x)))", "domain": [-1, 1], "color": "#c2185b", "width": 2.2, "label": "55: √(1 − x²) arcsin x"},
    {"fn": "atan(x*x - x)", "color": "#1f9bd1", "width": 2.2, "label": "56: arctan(x² − x)"}
  ],
  "caption": "f′ = 0 where a curve is flat, > 0 where it rises, < 0 where it falls."
}
```

---

## Proofs of the table (Exercises 57–58)

**57.** Prove the formula for $(d/dx)(\cos^{-1}x)$ by the same method as for $(d/dx)(\sin^{-1}x)$.

**58.**
- (a) One way of defining $\sec^{-1}x$ is to say that $y = \sec^{-1}x \iff \sec y = x$ and $0 \le y < \pi/2$ or $\pi \le y < 3\pi/2$. Show that, with this definition,
$$\frac{d}{dx}\left(\sec^{-1}x\right) = \frac{1}{x\sqrt{x^2 - 1}}$$
- (b) Another way of defining $\sec^{-1}x$ that is sometimes used is to say that $y = \sec^{-1}x \iff \sec y = x$ and $0 \le y \le \pi$, $y \neq 0$. Show that, with this definition,
$$\frac{d}{dx}\left(\sec^{-1}x\right) = \frac{1}{|x|\sqrt{x^2 - 1}}$$

*(Part (b) is transcribed as printed, "$y \neq 0$"; the value that must be excluded is evidently $y = \pi/2$, where $\sec y$ is undefined.)*

*In both parts, implicit differentiation gives $\frac{dy}{dx} = \frac{1}{\sec y\tan y}$, and $\tan^2 y = \sec^2 y - 1 = x^2 - 1$. The whole exercise is about the sign of $\tan y$ on the chosen range of $y$: that is where the two definitions differ.*

---

## Orthogonal trajectories (Exercises 59–62)

**59–62.** Two curves are **orthogonal** if their tangent lines are perpendicular at each point of intersection. Show that the given families of curves are **orthogonal trajectories** of each other, that is, every curve in one family is orthogonal to every curve in the other family. Sketch both families of curves on the same axes.

**59.** $x^2 + y^2 = r^2$, $\quad ax + by = 0$

**60.** $x^2 + y^2 = ax$, $\quad x^2 + y^2 = by$

**61.** `[HINT]` $y = cx^2$, $\quad x^2 + 2y^2 = k$

**62.** $y = ax^3$, $\quad x^2 + 3y^2 = b$

*In each pair, the letters $r$, $a$, $b$, $c$, $k$ are the family parameters: each value gives one curve. Two lines with slopes $m_1$ and $m_2$ are perpendicular exactly when $m_1m_2 = -1$. The key step is to write each slope in a form that does not contain the parameter (eliminate it using the curve's own equation), so the product can be computed at any intersection point.*

```plot
{
  "title": "Exercise 59 — circles x² + y² = r² and lines ax + by = 0",
  "width": 380, "height": 380,
  "xRange": [-4, 4], "yRange": [-4, 4],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#1f9bd1", "width": 1.6},
    {"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 6.2832], "color": "#1f9bd1", "width": 1.6},
    {"param": {"x": "3*cos(t)", "y": "3*sin(t)"}, "t": [0, 6.2832], "color": "#1f9bd1", "width": 1.6},
    {"fn": "0.5*x", "color": "#c2185b", "width": 1.6},
    {"fn": "-2*x", "domain": [-2, 2], "color": "#c2185b", "width": 1.6},
    {"fn": "1.5*x", "domain": [-2.67, 2.67], "color": "#c2185b", "width": 1.6}
  ],
  "lines": [
    {"type": "vertical", "x": 0, "color": "#c2185b", "width": 1.6},
    {"type": "horizontal", "y": 0, "color": "#c2185b", "width": 1.6}
  ],
  "caption": "Circles (blue) and lines through O (magenta) cross at right angles."
}
```

---

## More tangent and normal lines (Exercises 63–66)

**63.** `[HINT]` The equation $x^2 - xy + y^2 = 3$ represents a "rotated ellipse," that is, an ellipse whose axes are not parallel to the coordinate axes. Find the points at which this ellipse crosses the $x$-axis and show that the tangent lines at these points are parallel.

**64.**
- (a) Where does the normal line to the ellipse $x^2 - xy + y^2 = 3$ at the point $(-1, 1)$ intersect the ellipse a second time?
- (b) `[GRAPH]` Illustrate part (a) by graphing the ellipse and the normal line.

```plot
{
  "title": "Exercises 63–64 — the rotated ellipse x² − xy + y² = 3",
  "width": 400, "height": 400,
  "xRange": [-3, 3], "yRange": [-3, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "sqrt(3)*cos(t) - sin(t)", "y": "sqrt(3)*cos(t) + sin(t)"}, "t": [0, 6.2832], "color": "#c2185b", "width": 2.2}
  ],
  "lines": [
    {"from": [-3, -3], "to": [3, 3], "color": "#bbb", "dash": "4 4"}
  ],
  "points": [
    {"x": -1, "y": 1, "style": "filled", "label": "(−1, 1)"}
  ],
  "caption": "Long axis along y = x (dashed). Add the normal at (−1, 1)."
}
```

**65.** Find all points on the curve $x^2y^2 + xy = 2$ where the slope of the tangent line is $-1$.

**66.** Find equations of both the tangent lines to the ellipse $x^2 + 4y^2 = 36$ that pass through the point $(12, 3)$.

*Notes on 63–66.* In 63, "crosses the $x$-axis" means $y = 0$; you will get two points and must show the two slopes are equal. In 64 the normal line has slope $-1/y'$. In 65, the substitution $u = xy$ turns the curve into a quadratic in $u$, which is a big simplification. In 66 the point $(12, 3)$ is **not** on the ellipse: call the unknown point of tangency $(a, b)$ and write two equations, "$(a, b)$ is on the ellipse" and "the tangent at $(a, b)$ passes through $(12, 3)$."

---

## Derivatives of inverse functions (Exercises 67–68)

**67.** `[HINT]`
- (a) Suppose $f$ is a one-to-one differentiable function and its inverse function $f^{-1}$ is also differentiable. Use implicit differentiation to show that
$$\left(f^{-1}\right)'(x) = \frac{1}{f'\!\left(f^{-1}(x)\right)}$$
provided that the denominator is not 0.
- (b) If $f(4) = 5$ and $f'(4) = \tfrac{2}{3}$, find $\left(f^{-1}\right)'(5)$.

*Here $f^{-1}$ is the inverse function (not the reciprocal $1/f$), $x$ is a number in the domain of $f^{-1}$ (an output of $f$), $f^{-1}(x)$ is the input of $f$ that produces it, and $f'$ is the derivative of $f$.*

**68.**
- (a) Show that $f(x) = 2x + \cos x$ is one-to-one.
- (b) What is the value of $f^{-1}(1)$?
- (c) Use the formula from Exercise 67(a) to find $\left(f^{-1}\right)'(1)$.

*In 68(a), a function whose derivative is positive (except at isolated points) is increasing, hence one-to-one; this is made rigorous in Section 4.3. In (b), guess a simple input that makes $2x + \cos x = 1$.*

---

## An applied tangent-line problem (Exercise 69)

**69.** The figure shows a lamp located three units to the right of the $y$-axis and a shadow created by the elliptical region $x^2 + 4y^2 \le 5$. If the point $(-5, 0)$ is on the edge of the shadow, how far above the $x$-axis is the lamp located?

> **Figure (Exercise 69) — The lamp and the elliptical shadow.** Axes $x$ and $y$, with $-5$, $0$ and $3$ marked on the $x$-axis. An ellipse centred at the origin (light blue, outlined) is labelled $x^2 + 4y^2 = 5$; it is wider than it is tall (it reaches $x = \pm\sqrt5 \approx \pm 2.24$ and $y = \pm\frac{\sqrt5}{2} \approx \pm 1.12$). A lamp (a small spotlight on a vertical stand) stands at $x = 3$, at an unknown height marked with a vertical double arrow and a "?". Two dashed rays from the lamp graze the ellipse: the upper ray touches the top-left part of the ellipse and continues down to the left, meeting the $x$-axis at $(-5, 0)$; the region between the lamp and the ellipse inside the rays is lit (pale yellow). Behind the ellipse (to its left and below), the shadow is shaded gray, bounded above by the upper ray from $(-5, 0)$ leftward and on the right by the lower ray, which grazes the ellipse's right side and descends steeply.

```plot
{
  "title": "Exercise 69 — the ellipse, the point (−5, 0), and the line x = 3",
  "width": 520, "height": 300,
  "xRange": [-6, 4.5], "yRange": [-2, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "fills": [
    {"fn": "sqrt(max(0, (5 - x*x)/4))", "fn2": "-sqrt(max(0, (5 - x*x)/4))", "domain": [-2.2361, 2.2361], "color": "#4fb3e0", "opacity": 0.35}
  ],
  "curves": [
    {"param": {"x": "sqrt(5)*cos(t)", "y": "sqrt(5)/2*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 1.8, "label": "x² + 4y² = 5"}
  ],
  "lines": [
    {"type": "vertical", "x": 3, "color": "#999", "dash": "4 4"}
  ],
  "points": [
    {"x": -5, "y": 0, "style": "filled", "label": "(−5, 0)"}
  ],
  "annotations": [
    {"x": 1.2, "y": 2.6, "text": "lamp: on x = 3, height ?", "color": "#555"}
  ],
  "caption": "The ray to (−5, 0) grazes the ellipse; drawing it is the exercise."
}
```

*The edge of a shadow is a line of light that just grazes the obstacle, i.e. a tangent line to the ellipse that passes through $(-5, 0)$. Find the point of tangency as in Exercise 66, then follow that line to $x = 3$.*

---

*This closes the Section 3.5 exercises.*

**Priority gradient for a quant-prep pass:**

- **Highest value:**
  - **1–4** (do at least two, all three parts each) — the single best way to *trust* implicit differentiation is to watch it agree with the explicit answer.
  - **5–20** (do about eight, mixing types: 7, 9, 11, 12, 15, 17, 18, 19) — the mechanics must become automatic before Section 3.9 (related rates), which is implicit differentiation with respect to time.
  - **21, 22** — derivatives of a function you are never given explicitly, the typical situation in applications (a price defined by an equilibrium condition, a yield defined by a pricing equation).
  - **45–54** (do all ten) — the inverse-trig derivatives reappear constantly as antiderivatives in Chapter 7 (every integral of the form $\int\frac{dx}{a^2 + x^2}$ or $\int\frac{dx}{\sqrt{a^2 - x^2}}$). Don't miss the simplifications in **50, 51, 54**.
  - **67, 68** — the inverse-function derivative formula. This is the "delta of the inverse map" computation: if a price is an increasing function of volatility, the sensitivity of *implied* volatility to price is $1/\text{vega}$.
- **High value (targeted):**
  - **25–30** — pick three, including **27** and **29**; the famous curves are excellent practice with nested Chain Rules.
  - **33–36** — second derivatives; do **33** and **36** (36 generalizes Example 4).
  - **39, 63, 65, 66** — horizontal tangents and tangents through an external point: the "set up two equations in two unknowns" pattern that drives optimization problems in Chapter 4.
  - **44** — a short, elegant proof; extends the Power Rule to rational exponents.
  - **69** — a satisfying application; the same tangent-from-an-external-point idea as 66.
- **Medium value (skim or pick):**
  - **40–43** — classical tangent facts for conics; 40 is worth knowing as a formula.
  - **57, 58** — do 57 once; read 58 for the lesson that a derivative formula can depend on a definition.
  - **59–62** — orthogonal trajectories; do 59 and 61. They return in Section 9.4 as a differential-equations application (field lines and equipotentials).
  - **23, 24** — reversing the roles of $x$ and $y$; quick.
- **Skippable:** **37, 38** if you have no computer algebra system (but read their notes: separated equations $G(y) = H(x)$ have horizontal tangents exactly where $H'(x) = 0$); **31(b), 32(c), 55, 56** graph-checking parts, since the plots above give you the curves.

**Specific high-value items worth focus:**

- **Exercise 22** hides a first step: you need $g(0)$ before you can find $g'(0)$, and the equation itself gives it.
- **Exercise 51** has derivative identically 0, yet $h$ is *not* the same constant everywhere: it takes one value for $t > 0$ and another for $t < 0$. A zero derivative only forces "constant" on an interval (Section 4.2).
- **Exercise 58** is the clearest example in the book that a derivative depends on how a function is defined, not just on its "name."
- **Exercise 67(b)** is a one-line computation that every interviewer likes: if $f(4) = 5$, the slope of $f^{-1}$ at 5 is the reciprocal of the slope of $f$ at 4.

---

**Section 3.5 is complete.** Three units:
- `ch03/05a_section_3.5_implicit_differentiation.md` — implicit vs. explicit functions, the method, Examples 1–4 (circle, folium of Descartes, $\sin(x+y) = y^2\cos x$, the fat circle), Notes 1 and 2
- `ch03/05b_section_3.5_inverse_trig_derivatives.md` — derivatives of arcsine and arctangent, Figure 8, Example 5, the table of all six
- `ch03/05c_exercises_3.5.md` (this file)

*End of Unit 3 of Section 3.5. Next: Section 3.6 — Derivatives of Logarithmic Functions.*
