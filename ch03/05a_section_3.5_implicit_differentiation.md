# Section 3.5 — Implicit Differentiation (Part A): Curves That Are Not Graphs, the Method, and Examples 1–4

*Covers pp. 207–211 of the book (PDF pp. 235–239), from the start of Section 3.5 (middle of p. 207, right after the Applied Project "Where Should a Pilot Start Descent?") up to the heading "Derivatives of Inverse Trigonometric Functions." Explicit versus implicit functions, the circle and the folium of Descartes (Figures 1–3), the method of implicit differentiation, Examples 1–4 with Notes 1 and 2 (Figures 4–7), including a second derivative found implicitly.*

---

## Section 3.5 — Implicit Differentiation

The functions that we have met so far can be described by expressing one variable explicitly in terms of another variable — for example,

$$y = \sqrt{x^3 + 1} \qquad \text{or} \qquad y = x\sin x$$

or, in general, $y = f(x)$. Some functions, however, are defined implicitly by a relation between $x$ and $y$ such as

$$\tag{1} x^2 + y^2 = 25$$

or

$$\tag{2} x^3 + y^3 = 6xy$$

**Explicit vs. implicit, in one sentence.** An *explicit* description hands you a recipe: plug in $x$, compute, out comes $y$. An *implicit* description hands you a test: a pair $(x, y)$ either satisfies the equation or it does not, and the curve is the set of all pairs that pass. Equation 1 is the test "is the point at distance 5 from the origin?"; its solution set is a circle, which fails the Vertical Line Test (Section 1.1), so it is **not** the graph of a single function.

In some cases it is possible to solve such an equation for $y$ as an explicit function (or several functions) of $x$. For instance, if we solve Equation 1 for $y$, we get $y = \pm\sqrt{25 - x^2}$, so two of the functions determined by the implicit Equation 1 are $f(x) = \sqrt{25 - x^2}$ and $g(x) = -\sqrt{25 - x^2}$. The graphs of $f$ and $g$ are the upper and lower semicircles of the circle $x^2 + y^2 = 25$. (See Figure 1.)

> **Figure 1 — One implicit equation, two functions.** Three small panels, each with $x$- and $y$-axes crossing at the origin $0$. **(a)** $x^2 + y^2 = 25$: the full circle of radius 5 centred at the origin (magenta). **(b)** $f(x) = \sqrt{25 - x^2}$: only the upper semicircle (blue), from $(-5, 0)$ over the top $(0, 5)$ to $(5, 0)$. **(c)** $g(x) = -\sqrt{25 - x^2}$: only the lower semicircle (orange), from $(-5, 0)$ down through $(0, -5)$ to $(5, 0)$. The circle is the union of the two function graphs.

```plot
{
  "title": "Figure 1(a) — x² + y² = 25",
  "width": 300, "height": 300,
  "xRange": [-7, 7], "yRange": [-7, 7],
  "xStep": 5, "yStep": 5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "5*cos(t)", "y": "5*sin(t)"}, "t": [0, 6.2832], "color": "#c2185b", "width": 2.2, "label": "x² + y² = 25"}
  ]
}
```

```plot
{
  "title": "Figure 1(b) — f(x) = √(25 − x²)",
  "width": 300, "height": 300,
  "xRange": [-7, 7], "yRange": [-7, 7],
  "xStep": 5, "yStep": 5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "5*cos(t)", "y": "5*sin(t)"}, "t": [0, 3.1416], "color": "#1f9bd1", "width": 2.2, "label": "y = f(x)"}
  ]
}
```

```plot
{
  "title": "Figure 1(c) — g(x) = −√(25 − x²)",
  "width": 300, "height": 300,
  "xRange": [-7, 7], "yRange": [-7, 7],
  "xStep": 5, "yStep": 5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "5*cos(t)", "y": "5*sin(t)"}, "t": [3.1416, 6.2832], "color": "#e08a1e", "width": 2.2, "label": "y = g(x)"}
  ]
}
```

(We draw the semicircles parametrically, as $x = 5\cos t$, $y = 5\sin t$, so the plotting engine traces the steep ends at $x = \pm 5$ cleanly; parametric curves are the subject of Section 10.1.)

It's not easy to solve Equation 2 for $y$ explicitly as a function of $x$ by hand. (A computer algebra system has no trouble, but the expressions it obtains are very complicated.) Nonetheless, (2) is the equation of a curve called the **folium of Descartes** shown in Figure 2 and it implicitly defines $y$ as several functions of $x$. The graphs of three such functions are shown in Figure 3. When we say that $f$ is a function defined implicitly by Equation 2, we mean that the equation

$$x^3 + [f(x)]^3 = 6x\,f(x)$$

is true for all values of $x$ in the domain of $f$.

> **Figure 2 — The folium of Descartes $x^3 + y^3 = 6xy$.** A curve (magenta) with three parts that all meet at the origin: a long branch coming down from the upper left (second quadrant) into the origin, where it arrives tangent to the $x$-axis; a teardrop-shaped **loop** in the first quadrant that leaves the origin and returns to it, symmetric about the line $y = x$ (its tip is at $(3, 3)$); and a long branch leaving the origin downward into the fourth quadrant, heading to the lower right. The two long branches both approach the slanted line $x + y + 2 = 0$ (not drawn in the book). The label $x^3 + y^3 = 6xy$ sits beside the loop.

```plot
{
  "title": "Figure 2 — The folium of Descartes, x³ + y³ = 6xy",
  "width": 420, "height": 400,
  "xRange": [-5, 5], "yRange": [-5, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "6*t/(1+t^3)", "y": "6*t*t/(1+t^3)"}, "t": [-0.625, 0], "color": "#c2185b", "width": 2.2, "label": "x³ + y³ = 6xy"},
    {"param": {"x": "6*t/(1+t^3)", "y": "6*t*t/(1+t^3)"}, "t": [0, 1], "color": "#c2185b", "width": 2.2},
    {"param": {"x": "6*t*t/(1+t^3)", "y": "6*t/(1+t^3)"}, "t": [0, 1], "color": "#c2185b", "width": 2.2},
    {"param": {"x": "6*t/(1+t^3)", "y": "6*t*t/(1+t^3)"}, "t": [-60, -1.6], "color": "#c2185b", "width": 2.2}
  ],
  "lines": [
    {"from": [-5, 3], "to": [3, -5], "color": "#999", "dash": "4 4"}
  ],
  "annotations": [
    {"x": -4.6, "y": 3.6, "text": "x + y + 2 = 0", "color": "#777"}
  ],
  "caption": "Drawn as x = 6t/(1 + t³), y = 6t²/(1 + t³), with t = y/x."
}
```

**Why does the folium have three pieces?** Put $y = tx$ (so $t$ is the slope of the ray from the origin to the point) into $x^3 + y^3 = 6xy$: $x^3(1 + t^3) = 6tx^2$, so $x = \dfrac{6t}{1 + t^3}$ and $y = \dfrac{6t^2}{1 + t^3}$. Every point of the curve except the origin comes from exactly one slope $t$. As $t$ runs over $(-1, 0)$ we sweep the upper-left branch; $t \in (0, \infty)$ sweeps the loop; $t < -1$ sweeps the lower-right branch. The value $t = -1$ is forbidden (the denominator vanishes), which is why the curve escapes to infinity along the line $x + y + 2 = 0$. This is the trick the plots in this unit use to draw the folium.

> **Figure 3 — Graphs of three functions defined by the folium of Descartes.** Three panels, each a piece of Figure 2 that passes the Vertical Line Test. **Panel 1:** the upper-left branch, together with the *upper* arc of the loop (rising out of the origin with a vertical tangent and running over the top of the loop to the loop's rightmost point $(2^{5/3}, 2^{4/3}) \approx (3.17, 2.52)$), and, detached, a short piece of the lower-right branch far down at the right for $x > 2^{5/3}$. **Panel 2:** only the *lower* arc of the loop, from the origin (where it leaves horizontally) up to the rightmost point of the loop. **Panel 3:** only the lower-right branch for $0 < x < 2^{5/3}$, starting at the origin and falling steeply to the lower right.

```plot
{
  "title": "Figure 3, panel 1",
  "width": 320, "height": 320,
  "xRange": [-5, 5], "yRange": [-6, 5],
  "xStep": 2, "yStep": 2,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "6*t/(1+t^3)", "y": "6*t*t/(1+t^3)"}, "t": [-0.625, 0], "color": "#c2185b", "width": 2.2},
    {"param": {"x": "6*t/(1+t^3)", "y": "6*t*t/(1+t^3)"}, "t": [0.7937, 1], "color": "#c2185b", "width": 2.2},
    {"param": {"x": "6*t*t/(1+t^3)", "y": "6*t/(1+t^3)"}, "t": [0, 1], "color": "#c2185b", "width": 2.2},
    {"param": {"x": "6*t/(1+t^3)", "y": "6*t*t/(1+t^3)"}, "t": [-1.5874, -1.5], "color": "#c2185b", "width": 2.2}
  ],
  "points": [
    {"x": 3.1748, "y": 2.5198, "style": "open"},
    {"x": 3.1748, "y": -5.0397, "style": "filled"}
  ]
}
```

```plot
{
  "title": "Figure 3, panel 2",
  "width": 320, "height": 320,
  "xRange": [-5, 5], "yRange": [-6, 5],
  "xStep": 2, "yStep": 2,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "6*t/(1+t^3)", "y": "6*t*t/(1+t^3)"}, "t": [0, 0.7937], "color": "#c2185b", "width": 2.2}
  ],
  "points": [
    {"x": 3.1748, "y": 2.5198, "style": "filled"}
  ]
}
```

```plot
{
  "title": "Figure 3, panel 3",
  "width": 320, "height": 320,
  "xRange": [-5, 5], "yRange": [-6, 5],
  "xStep": 2, "yStep": 2,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "6*t/(1+t^3)", "y": "6*t*t/(1+t^3)"}, "t": [-60, -1.5874], "color": "#c2185b", "width": 2.2}
  ],
  "points": [
    {"x": 3.1748, "y": -5.0397, "style": "open"}
  ]
}
```

(The open and filled dots at $x = 2^{5/3}$ show where each panel hands over to the next; which panel "owns" the endpoint is a convention, and Stewart's figure doesn't fix it.)

**The point of Figures 1–3.** An implicit equation usually defines *several* functions at once, one for each way of slicing the curve into pieces that pass the Vertical Line Test. Near most points of the curve, though, there is exactly one such piece passing through the point, and that local function has a slope. Implicit differentiation computes that slope **without ever writing the local function down**. (The theorem that guarantees the local function exists, and is differentiable wherever the partial derivative of the equation with respect to $y$ is nonzero, is the **Implicit Function Theorem**; you will meet its two-variable version in Section 14.5.)

---

## The Method of Implicit Differentiation

Fortunately, we don't need to solve an equation for $y$ in terms of $x$ in order to find the derivative of $y$. Instead we can use the method of **implicit differentiation**. This consists of differentiating both sides of the equation with respect to $x$ and then solving the resulting equation for $y'$. In the examples and exercises of this section it is always assumed that the given equation determines $y$ implicitly as a differentiable function of $x$ so that the method of implicit differentiation can be applied.

> **The method (summary).**
> 1. Treat $y$ as an (unknown) differentiable function of $x$: $y = y(x)$.
> 2. Differentiate **both sides** of the equation with respect to $x$. Every time you differentiate an expression containing $y$, the Chain Rule produces a factor $y' = \dfrac{dy}{dx}$: for instance $\dfrac{d}{dx}(y^n) = n y^{n-1}\,y'$ and $\dfrac{d}{dx}\sin y = (\cos y)\,y'$.
> 3. The result is an equation that is **linear in $y'$**. Collect the terms containing $y'$ on one side, factor $y'$ out, and divide.

**Why the equation in step 3 is always linear in $y'$.** Every rule we use (Sum, Product, Quotient, Chain) produces derivatives to the first power only: each term of the differentiated equation contains $y'$ at most once, as a factor. So solving for $y'$ never requires more than "move, factor, divide," no matter how ugly the original equation was. That is the whole reason the method is so effective.

**The one trap.** $\dfrac{d}{dx}(y^2)$ is **not** $2y$. It is $2y\,\dfrac{dy}{dx}$, because $y$ is a function of $x$. Forgetting the factor $y'$ is the most common error in this section. A good habit: when you see a $y$, mentally write $y(x)$.

---

### Example 1 — The circle $x^2 + y^2 = 25$

- (a) If $x^2 + y^2 = 25$, find $\dfrac{dy}{dx}$.
- (b) Find an equation of the tangent to the circle $x^2 + y^2 = 25$ at the point $(3, 4)$.

***Solution 1.***

**(a)** Differentiate both sides of the equation $x^2 + y^2 = 25$:

$$\frac{d}{dx}(x^2 + y^2) = \frac{d}{dx}(25)$$

$$\frac{d}{dx}(x^2) + \frac{d}{dx}(y^2) = 0$$

Remembering that $y$ is a function of $x$ and using the Chain Rule, we have

$$\frac{d}{dx}(y^2) = \frac{d}{dy}(y^2)\,\frac{dy}{dx} = 2y\,\frac{dy}{dx}$$

(The outer function is "square it," with derivative $2y$ with respect to its input $y$; the inner function is $y(x)$, with derivative $dy/dx$.)

Thus

$$2x + 2y\,\frac{dy}{dx} = 0$$

Now we solve this equation for $dy/dx$:

$$\frac{dy}{dx} = -\frac{x}{y}$$

**(b)** At the point $(3, 4)$ we have $x = 3$ and $y = 4$, so

$$\frac{dy}{dx} = -\frac{3}{4}$$

An equation of the tangent to the circle at $(3, 4)$ is therefore

$$y - 4 = -\tfrac{3}{4}(x - 3) \qquad \text{or} \qquad 3x + 4y = 25$$

(Multiply by 4: $4y - 16 = -3x + 9$, so $3x + 4y = 25$.)

***Solution 2.***

**(b)** Solving the equation $x^2 + y^2 = 25$, we get $y = \pm\sqrt{25 - x^2}$. The point $(3, 4)$ lies on the upper semicircle $y = \sqrt{25 - x^2}$ and so we consider the function $f(x) = \sqrt{25 - x^2}$. Differentiating $f$ using the Chain Rule, we have

$$f'(x) = \tfrac{1}{2}(25 - x^2)^{-1/2}\,\frac{d}{dx}(25 - x^2)$$

$$= \tfrac{1}{2}(25 - x^2)^{-1/2}(-2x) = -\frac{x}{\sqrt{25 - x^2}}$$

So

$$f'(3) = -\frac{3}{\sqrt{25 - 3^2}} = -\frac{3}{4}$$

and, as in Solution 1, an equation of the tangent is $3x + 4y = 25$. ∎

*Margin note: Example 1 illustrates that even when it is possible to solve an equation explicitly for $y$ in terms of $x$, it may be easier to use implicit differentiation.*

```plot
{
  "title": "Example 1 — tangent 3x + 4y = 25 at (3, 4)",
  "width": 420, "height": 400,
  "xRange": [-7, 9], "yRange": [-7, 8],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "5*cos(t)", "y": "5*sin(t)"}, "t": [0, 6.2832], "color": "#c2185b", "width": 2.2, "label": "x² + y² = 25"},
    {"fn": "(25 - 3*x)/4", "domain": [-1.5, 9], "color": "#1f9bd1", "width": 2, "label": "3x + 4y = 25"}
  ],
  "arrows": [
    {"from": [0, 0], "to": [3, 4], "color": "#888"}
  ],
  "points": [
    {"x": 3, "y": 4, "style": "filled", "label": "(3, 4)"}
  ],
  "caption": "Radius slope 4/3, tangent slope −3/4: perpendicular."
}
```

**Geometry check.** The slope $-x/y$ is the negative reciprocal of $y/x$, the slope of the radius from the origin to $(x, y)$. So implicit differentiation has re-proved the classical fact that **a tangent to a circle is perpendicular to the radius at the point of contact** (Exercise 43 asks you to do this for any circle).

### Note 1 — The formula $-x/y$ serves every branch at once

> **Note 1.** The expression $dy/dx = -x/y$ in Solution 1 gives the derivative in terms of both $x$ and $y$. It is correct no matter which function $y$ is determined by the given equation. For instance, for $y = f(x) = \sqrt{25 - x^2}$ we have
> $$\frac{dy}{dx} = -\frac{x}{y} = -\frac{x}{\sqrt{25 - x^2}}$$
> whereas for $y = g(x) = -\sqrt{25 - x^2}$ we have
> $$\frac{dy}{dx} = -\frac{x}{y} = -\frac{x}{-\sqrt{25 - x^2}} = \frac{x}{\sqrt{25 - x^2}}$$

**Why that is a feature, not a bug.** The implicit derivative is a formula in *both* coordinates, so it reads off the slope at any point of the curve, whichever branch the point belongs to: at $(3, 4)$ it gives $-3/4$, at $(3, -4)$ it gives $+3/4$. You only pick a branch when you plug in a point. Notice also that $-x/y$ is undefined where $y = 0$, i.e. at $(\pm 5, 0)$; those are exactly the points where the circle has **vertical tangents** and no function $y(x)$ is differentiable. A zero denominator in an implicit derivative is the signal of a vertical tangent (or of a singular point, as at the origin of the folium below).

---

### Example 2 — The folium of Descartes

- (a) Find $y'$ if $x^3 + y^3 = 6xy$.
- (b) Find the tangent to the folium of Descartes $x^3 + y^3 = 6xy$ at the point $(3, 3)$.
- (c) At what points in the first quadrant is the tangent line horizontal?

***Solution.***

**(a)** Differentiating both sides of $x^3 + y^3 = 6xy$ with respect to $x$, regarding $y$ as a function of $x$, and using the Chain Rule on the term $y^3$ and the Product Rule on the term $6xy$, we get

$$3x^2 + 3y^2y' = 6xy' + 6y$$

Term by term: $\frac{d}{dx}(x^3) = 3x^2$; $\frac{d}{dx}(y^3) = 3y^2\,y'$ (Chain Rule); $\frac{d}{dx}(6xy) = 6\big[x\,y' + y\cdot 1\big]$ (Product Rule, with $x$ and $y$ as the two factors). Dividing by 3,

$$x^2 + y^2y' = 2xy' + 2y$$

We now solve for $y'$:

$$y^2y' - 2xy' = 2y - x^2$$

$$(y^2 - 2x)\,y' = 2y - x^2$$

$$y' = \frac{2y - x^2}{y^2 - 2x}$$

**(b)** When $x = y = 3$,

$$y' = \frac{2\cdot 3 - 3^2}{3^2 - 2\cdot 3} = \frac{-3}{3} = -1$$

and a glance at Figure 4 confirms that this is a reasonable value for the slope at $(3, 3)$. So an equation of the tangent to the folium at $(3, 3)$ is

$$y - 3 = -1(x - 3) \qquad \text{or} \qquad x + y = 6$$

> **Figure 4 — The folium with its tangent at $(3, 3)$.** The folium of Descartes (blue) as in Figure 2, with the point $(3, 3)$ labelled at the tip of the loop and the tangent line there (magenta) running down from upper left to lower right with slope $-1$, touching the loop only at its tip.

```plot
{
  "title": "Figure 4 — tangent x + y = 6 at (3, 3)",
  "width": 420, "height": 400,
  "xRange": [-5, 6], "yRange": [-5, 6],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "6*t/(1+t^3)", "y": "6*t*t/(1+t^3)"}, "t": [-0.625, 0], "color": "#1f9bd1", "width": 2.2},
    {"param": {"x": "6*t/(1+t^3)", "y": "6*t*t/(1+t^3)"}, "t": [0, 1], "color": "#1f9bd1", "width": 2.2, "label": "folium"},
    {"param": {"x": "6*t*t/(1+t^3)", "y": "6*t/(1+t^3)"}, "t": [0, 1], "color": "#1f9bd1", "width": 2.2},
    {"param": {"x": "6*t/(1+t^3)", "y": "6*t*t/(1+t^3)"}, "t": [-60, -1.6], "color": "#1f9bd1", "width": 2.2},
    {"fn": "6 - x", "domain": [0.5, 6], "color": "#c2185b", "width": 2, "label": "x + y = 6"}
  ],
  "points": [
    {"x": 3, "y": 3, "style": "filled", "label": "(3, 3)"}
  ]
}
```

**Symmetry check.** The equation $x^3 + y^3 = 6xy$ is unchanged if we swap $x$ and $y$, so the curve is symmetric about the line $y = x$. At a point *on* that mirror line, the tangent must be either along the mirror ($y' = 1$) or perpendicular to it ($y' = -1$). At the tip of the loop, it's perpendicular. That's a free check on part (b).

**(c)** The tangent line is horizontal if $y' = 0$. Using the expression for $y'$ from part (a), we see that $y' = 0$ when $2y - x^2 = 0$ (provided that $y^2 - 2x \neq 0$). Substituting $y = \tfrac{1}{2}x^2$ in the equation of the curve, we get

$$x^3 + \left(\tfrac{1}{2}x^2\right)^3 = 6x\left(\tfrac{1}{2}x^2\right)$$

which simplifies to $x^6 = 16x^3$. (Indeed: $x^3 + \tfrac18 x^6 = 3x^3$, so $\tfrac18 x^6 = 2x^3$, i.e. $x^6 = 16x^3$.) Since $x \neq 0$ in the first quadrant, we have $x^3 = 16$. If $x = 16^{1/3} = 2^{4/3}$, then $y = \tfrac{1}{2}(2^{8/3}) = 2^{5/3}$. Thus the tangent is horizontal at $(0, 0)$ and at $(2^{4/3}, 2^{5/3})$, which is approximately $(2.5198, 3.1748)$. Looking at Figure 5, we see that our answer is reasonable. ∎

> **Figure 5 — The loop of the folium in the viewing rectangle $[0, 4] \times [0, 4]$.** A computer-drawn close-up of the first-quadrant loop (magenta), from the origin up to the top of the loop and back. A dot marks the highest point of the loop, near $(2.52, 3.17)$, where the tangent is horizontal.

```plot
{
  "title": "Figure 5 — the loop in [0, 4] × [0, 4]",
  "width": 360, "height": 360,
  "xRange": [0, 4], "yRange": [0, 4],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "6*t/(1+t^3)", "y": "6*t*t/(1+t^3)"}, "t": [0, 1], "color": "#c2185b", "width": 2.2},
    {"param": {"x": "6*t*t/(1+t^3)", "y": "6*t/(1+t^3)"}, "t": [0, 1], "color": "#c2185b", "width": 2.2}
  ],
  "lines": [
    {"type": "horizontal", "y": 3.1748, "color": "#999", "dash": "4 4"}
  ],
  "points": [
    {"x": 2.5198, "y": 3.1748, "style": "filled", "label": "(2.52, 3.17)"}
  ]
}
```

**About the point $(0, 0)$.** At the origin our formula gives $y' = \dfrac{0}{0}$: it says nothing. The origin is a **singular point** where two branches of the folium cross (look at Figure 2), and each branch has its own tangent there: the branch coming in from the upper left and the lower arc of the loop both arrive *horizontally* (they behave like $y \approx x^2/6$), while the upper arc of the loop and the lower-right branch arrive *vertically* (like $x \approx y^2/6$). Stewart's "horizontal at $(0, 0)$" refers to the first pair. Moral: when an implicit derivative comes out as $0/0$, go back to the picture or to a local analysis; the formula alone cannot decide.

**By symmetry** (swap $x$ and $y$), the loop has a **vertical** tangent at $(2^{5/3}, 2^{4/3}) \approx (3.17, 2.52)$, its rightmost point. That is where $y^2 - 2x = 0$, the denominator of $y'$, and it is exactly the point where the panels of Figure 3 are glued together.

### Note 2 — Solving the cubic explicitly is possible, but awful

> **Note 2.** There is a formula for the three roots of a cubic equation that is like the quadratic formula but much more complicated. If we use this formula (or a computer algebra system) to solve the equation $x^3 + y^3 = 6xy$ for $y$ in terms of $x$, we get three functions determined by the equation:
> $$y = f(x) = \sqrt[3]{-\tfrac{1}{2}x^3 + \sqrt{\tfrac{1}{4}x^6 - 8x^3}} + \sqrt[3]{-\tfrac{1}{2}x^3 - \sqrt{\tfrac{1}{4}x^6 - 8x^3}}$$
> and
> $$y = \tfrac{1}{2}\left[-f(x) \pm \sqrt{-3}\left(\sqrt[3]{-\tfrac{1}{2}x^3 + \sqrt{\tfrac{1}{4}x^6 - 8x^3}} - \sqrt[3]{-\tfrac{1}{2}x^3 - \sqrt{\tfrac{1}{4}x^6 - 8x^3}}\right)\right]$$
> (These are the three functions whose graphs are shown in Figure 3.) You can see that the method of implicit differentiation saves an enormous amount of work in cases such as this. Moreover, implicit differentiation works just as easily for equations such as
> $$y^5 + 3x^2y^2 + 5x^4 = 12$$
> for which it is *impossible* to find a similar expression for $y$ in terms of $x$.

*Margin note: The Norwegian mathematician Niels Abel proved in 1824 that no general formula can be given for the roots of a fifth-degree equation in terms of radicals. Later the French mathematician Evariste Galois proved that it is impossible to find a general formula for the roots of an $n$th-degree equation (in terms of algebraic operations on the coefficients) if $n$ is any integer larger than 4.*

**Reading Note 2.** These are Cardano's formulas for the cubic $y^3 - 6x\,y + x^3 = 0$ in the unknown $y$ (with $x$ treated as a constant). The symbols: $f(x)$ is the "real" root built from two cube roots; $\sqrt{-3} = i\sqrt3$ is an imaginary number, and the $\pm$ produces the other two roots. When $x^3 < 0$ or $x^3 > 32$, the inner square root $\sqrt{\tfrac14 x^6 - 8x^3}$ is real and only $f$ gives a real $y$; when $0 < x^3 < 32$, the inner square root is imaginary, yet all three roots are real (the famous *casus irreducibilis*: real answers that can only be written by passing through complex numbers). Nobody wants to differentiate this.

**Try it on Note 2's quintic.** Differentiating $y^5 + 3x^2y^2 + 5x^4 = 12$ implicitly:

$$5y^4y' + 3\big(2x\,y^2 + x^2\cdot 2y\,y'\big) + 20x^3 = 0 \implies y'\,(5y^4 + 6x^2y) = -6xy^2 - 20x^3 \implies y' = -\frac{6xy^2 + 20x^3}{5y^4 + 6x^2y}$$

Three lines, for a curve whose $y(x)$ cannot be written down in any closed form at all. **This is the general situation in applied work**: an equilibrium condition, a pricing equation, or a budget constraint defines one quantity implicitly in terms of another, and the sensitivity $dy/dx$ is still available. (Example: a bond's yield $y$ is defined implicitly by "price = sum of discounted cash flows"; there is no formula for the yield, but implicit differentiation gives $dy/d(\text{price})$ exactly, which is how duration is computed.)

---

### Example 3 — $\sin(x + y) = y^2\cos x$

Find $y'$ if $\sin(x + y) = y^2\cos x$.

***Solution.*** Differentiating implicitly with respect to $x$ and remembering that $y$ is a function of $x$, we get

$$\cos(x + y)\cdot(1 + y') = y^2(-\sin x) + (\cos x)(2yy')$$

(Note that we have used the Chain Rule on the left side and the Product Rule and Chain Rule on the right side.) In detail: on the left the outer function is $\sin$ and the inner is $x + y$, whose derivative is $1 + y'$; on the right, $y^2\cos x$ is a product whose first factor $y^2$ has derivative $2y\,y'$ (Chain Rule) and whose second factor $\cos x$ has derivative $-\sin x$.

If we collect the terms that involve $y'$, we get

$$\cos(x + y) + y^2\sin x = (2y\cos x)\,y' - \cos(x + y)\cdot y'$$

So

$$y' = \frac{y^2\sin x + \cos(x + y)}{2y\cos x - \cos(x + y)}$$

Figure 6, drawn with the implicit-plotting command of a computer algebra system, shows part of the curve $\sin(x + y) = y^2\cos x$. As a check on our calculation, notice that $y' = -1$ when $x = y = 0$ and it appears from the graph that the slope is approximately $-1$ at the origin. ∎

(Indeed, at $(0, 0)$: numerator $0 + \cos 0 = 1$, denominator $0 - \cos 0 = -1$, so $y' = -1$. And $(0, 0)$ is on the curve because $\sin 0 = 0 = 0^2\cos 0$.)

> **Figure 6 — Part of the curve $\sin(x + y) = y^2\cos x$ in the viewing rectangle $[-2, 2] \times [-2, 2]$.** Computer-drawn (magenta) inside a square frame, with axes through the centre and the ticks $\pm 2$ marked. Three separate pieces are visible. The main piece is an S-shaped curve running from the top edge near $x \approx 1.7$, down and to the left through $(\pi/2, \pi/2)$, bulging left to about $x \approx -0.25$ near $y \approx 0.4$, then down through the origin with slope about $-1$, and on down to the right through $(\pi/2, -\pi/2)$ to the bottom edge near $x \approx 1.65$. A small arc cuts off the upper-left corner (from the top edge near $x \approx -1.45$ to the left edge near $y \approx 1.25$), and a matching arc cuts off the lower-left corner (from the left edge near $y \approx -0.8$ to the bottom edge near $x \approx -1.5$).

```plot
{
  "title": "Figure 6 — sin(x + y) = y² cos x",
  "width": 380, "height": 380,
  "xRange": [-2, 2], "yRange": [-2, 2],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"data": [[-1.571, -1.57], [-1.577, -1.55], [-1.583, -1.53], [-1.589, -1.51], [-1.596, -1.49], [-1.603, -1.47], [-1.61, -1.45], [-1.617, -1.43], [-1.625, -1.41], [-1.632, -1.39], [-1.64, -1.37], [-1.649, -1.35], [-1.658, -1.33], [-1.667, -1.31], [-1.676, -1.29], [-1.686, -1.27], [-1.696, -1.25], [-1.706, -1.23], [-1.717, -1.21], [-1.728, -1.19], [-1.74, -1.17], [-1.752, -1.15], [-1.764, -1.13], [-1.777, -1.11], [-1.79, -1.09], [-1.804, -1.07], [-1.818, -1.05], [-1.833, -1.03], [-1.848, -1.01], [-1.864, -0.99], [-1.881, -0.97], [-1.898, -0.95], [-1.915, -0.93], [-1.933, -0.91], [-1.952, -0.89], [-1.972, -0.87], [-1.992, -0.85], [-2.013, -0.83], [-2.034, -0.81], [-2.045, -0.8]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[-2.046, 1.25], [-1.994, 1.27], [-1.946, 1.29], [-1.902, 1.31], [-1.861, 1.33], [-1.824, 1.35], [-1.79, 1.37], [-1.758, 1.39], [-1.729, 1.41], [-1.703, 1.43], [-1.679, 1.45], [-1.657, 1.47], [-1.637, 1.49], [-1.618, 1.51], [-1.601, 1.53], [-1.586, 1.55], [-1.571, 1.57]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[-1.486, -2], [-1.489, -1.98], [-1.491, -1.96], [-1.494, -1.94], [-1.497, -1.92], [-1.5, -1.9], [-1.503, -1.88], [-1.506, -1.86], [-1.51, -1.84], [-1.513, -1.82], [-1.517, -1.8], [-1.521, -1.78], [-1.525, -1.76], [-1.529, -1.74], [-1.533, -1.72], [-1.538, -1.7], [-1.542, -1.68], [-1.547, -1.66], [-1.552, -1.64], [-1.557, -1.62], [-1.563, -1.6], [-1.568, -1.58], [-1.57, -1.575]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[1.571, -1.57], [1.565, -1.55], [1.559, -1.53], [1.552, -1.51], [1.546, -1.49], [1.539, -1.47], [1.532, -1.45], [1.525, -1.43], [1.517, -1.41], [1.509, -1.39], [1.501, -1.37], [1.493, -1.35], [1.484, -1.33], [1.475, -1.31], [1.466, -1.29], [1.456, -1.27], [1.446, -1.25], [1.436, -1.23], [1.425, -1.21], [1.414, -1.19], [1.402, -1.17], [1.39, -1.15], [1.378, -1.13], [1.365, -1.11], [1.351, -1.09], [1.338, -1.07], [1.323, -1.05], [1.309, -1.03], [1.293, -1.01], [1.277, -0.99], [1.261, -0.97], [1.244, -0.95], [1.226, -0.93], [1.208, -0.91], [1.189, -0.89], [1.17, -0.87], [1.15, -0.85], [1.129, -0.83], [1.108, -0.81], [1.085, -0.79], [1.063, -0.77], [1.039, -0.75], [1.015, -0.73], [0.99, -0.71], [0.965, -0.69], [0.939, -0.67], [0.912, -0.65], [0.884, -0.63], [0.856, -0.61], [0.828, -0.59], [0.799, -0.57], [0.769, -0.55], [0.739, -0.53], [0.709, -0.51], [0.678, -0.49], [0.647, -0.47], [0.616, -0.45], [0.585, -0.43], [0.553, -0.41], [0.522, -0.39], [0.491, -0.37], [0.46, -0.35], [0.429, -0.33], [0.399, -0.31], [0.369, -0.29], [0.339, -0.27], [0.31, -0.25], [0.281, -0.23], [0.253, -0.21], [0.225, -0.19], [0.198, -0.17], [0.172, -0.15], [0.147, -0.13], [0.122, -0.11], [0.098, -0.09], [0.075, -0.07], [0.052, -0.05], [0.031, -0.03], [0.01, -0.01], [-0.01, 0.01], [-0.029, 0.03], [-0.048, 0.05], [-0.065, 0.07], [-0.082, 0.09], [-0.098, 0.11], [-0.113, 0.13], [-0.128, 0.15], [-0.141, 0.17], [-0.154, 0.19], [-0.166, 0.21], [-0.178, 0.23], [-0.189, 0.25], [-0.198, 0.27], [-0.208, 0.29], [-0.216, 0.31], [-0.224, 0.33], [-0.23, 0.35], [-0.237, 0.37], [-0.242, 0.39], [-0.246, 0.41], [-0.25, 0.43], [-0.253, 0.45], [-0.255, 0.47], [-0.256, 0.49], [-0.256, 0.51], [-0.255, 0.53], [-0.253, 0.55], [-0.25, 0.57], [-0.246, 0.59], [-0.24, 0.61], [-0.234, 0.63], [-0.226, 0.65], [-0.216, 0.67], [-0.205, 0.69], [-0.192, 0.71], [-0.178, 0.73], [-0.161, 0.75], [-0.143, 0.77], [-0.122, 0.79], [-0.099, 0.81], [-0.073, 0.83], [-0.044, 0.85], [-0.012, 0.87], [0.024, 0.89], [0.063, 0.91], [0.105, 0.93], [0.152, 0.95], [0.202, 0.97], [0.257, 0.99], [0.315, 1.01], [0.377, 1.03], [0.441, 1.05], [0.509, 1.07], [0.578, 1.09], [0.648, 1.11], [0.718, 1.13], [0.787, 1.15], [0.854, 1.17], [0.92, 1.19], [0.982, 1.21], [1.041, 1.23], [1.096, 1.25], [1.148, 1.27], [1.195, 1.29], [1.24, 1.31], [1.28, 1.33], [1.318, 1.35], [1.352, 1.37], [1.383, 1.39], [1.412, 1.41], [1.439, 1.43], [1.463, 1.45], [1.485, 1.47], [1.505, 1.49], [1.523, 1.51], [1.54, 1.53], [1.556, 1.55], [1.57, 1.57]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[-1.568, 1.575], [-1.555, 1.595], [-1.543, 1.615], [-1.533, 1.635], [-1.523, 1.655], [-1.513, 1.675], [-1.505, 1.695], [-1.497, 1.715], [-1.49, 1.735], [-1.484, 1.755], [-1.478, 1.775], [-1.472, 1.795], [-1.467, 1.815], [-1.463, 1.835], [-1.458, 1.855], [-1.454, 1.875], [-1.451, 1.895], [-1.448, 1.915], [-1.445, 1.935], [-1.442, 1.955], [-1.44, 1.975], [-1.437, 1.995], [-1.437, 2]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[1.655, -2], [1.653, -1.98], [1.65, -1.96], [1.647, -1.94], [1.645, -1.92], [1.642, -1.9], [1.639, -1.88], [1.635, -1.86], [1.632, -1.84], [1.628, -1.82], [1.625, -1.8], [1.621, -1.78], [1.617, -1.76], [1.613, -1.74], [1.608, -1.72], [1.604, -1.7], [1.599, -1.68], [1.595, -1.66], [1.59, -1.64], [1.584, -1.62], [1.579, -1.6], [1.573, -1.58], [1.572, -1.575]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[1.574, 1.575], [1.586, 1.595], [1.598, 1.615], [1.609, 1.635], [1.619, 1.655], [1.628, 1.675], [1.637, 1.695], [1.644, 1.715], [1.651, 1.735], [1.658, 1.755], [1.664, 1.775], [1.669, 1.795], [1.674, 1.815], [1.679, 1.835], [1.683, 1.855], [1.687, 1.875], [1.691, 1.895], [1.694, 1.915], [1.697, 1.935], [1.7, 1.955], [1.702, 1.975], [1.704, 1.995], [1.705, 2]], "mode": "line", "color": "#c2185b", "width": 2}
  ],
  "lines": [
    {"from": [-1, 1], "to": [1, -1], "color": "#1f9bd1", "dash": "4 4"}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "label": "slope −1"}
  ],
  "caption": "Dashed: the line of slope −1 through the origin."
}
```

**Plotting an implicit curve yourself.** The engine on this site, like most graphing calculators, can't plot an implicit equation directly. For Figure 6 we used the fact that the equation can be solved for $x$ even though it can't be solved for $y$: expanding $\sin(x + y) = \sin x\cos y + \cos x\sin y$ and dividing by $\cos x$ gives $\tan x\,\cos y + \sin y = y^2$, so $\tan x = (y^2 - \sin y)/\cos y$. Then $y$ is the parameter and $x$ is computed. Implicit plotters in a CAS do something cruder and more general: they evaluate $F(x, y) = \sin(x+y) - y^2\cos x$ on a fine grid and draw where the sign changes.

---

## Second Derivatives of Implicitly Defined Functions

The following example shows how to find the second derivative of a function that is defined implicitly.

### Example 4 — $y''$ for the "fat circle" $x^4 + y^4 = 16$

Find $y''$ if $x^4 + y^4 = 16$.

***Solution.*** Differentiating the equation implicitly with respect to $x$, we get

$$4x^3 + 4y^3y' = 0$$

Solving for $y'$ gives

$$\tag{3} y' = -\frac{x^3}{y^3}$$

To find $y''$ we differentiate this expression for $y'$ using the Quotient Rule and remembering that $y$ is a function of $x$:

$$y'' = \frac{d}{dx}\left(-\frac{x^3}{y^3}\right) = -\frac{y^3\,(d/dx)(x^3) - x^3\,(d/dx)(y^3)}{(y^3)^2}$$

$$= -\frac{y^3\cdot 3x^2 - x^3(3y^2y')}{y^6}$$

If we now substitute Equation 3 into this expression, we get

$$y'' = -\frac{3x^2y^3 - 3x^3y^2\left(-\dfrac{x^3}{y^3}\right)}{y^6}$$

$$= -\frac{3(x^2y^4 + x^6)}{y^7} = -\frac{3x^2(y^4 + x^4)}{y^7}$$

(To get the first line here, multiply numerator and denominator by $y$: $3x^2y^3 + 3x^6/y = (3x^2y^4 + 3x^6)/y$, and $y^6\cdot y = y^7$.)

But the values of $x$ and $y$ must satisfy the original equation $x^4 + y^4 = 16$. So the answer simplifies to

$$y'' = -\frac{3x^2(16)}{y^7} = -48\,\frac{x^2}{y^7}$$

∎

**The three moves for implicit second derivatives**, all visible above:
1. Differentiate the formula for $y'$ again, remembering that every $y$ produces a $y'$.
2. Substitute the formula for $y'$ back in, so that the answer involves only $x$ and $y$.
3. Simplify using the original equation (here $x^4 + y^4 = 16$). This last step is easy to miss and often collapses the answer dramatically.

**What the sign tells you.** $y'' = -48x^2/y^7$ is $\le 0$ when $y > 0$ and $\ge 0$ when $y < 0$: the top half of the curve is concave down and the bottom half concave up, exactly as for a circle. (Concavity and $f''$ are the subject of Section 4.3.)

*Margin note: Figure 7 shows the graph of the curve $x^4 + y^4 = 16$ of Example 4. Notice that it's a stretched and flattened version of the circle $x^2 + y^2 = 4$. For this reason it's sometimes called a* fat circle. *It starts out very steep on the left but quickly becomes very flat. This can be seen from the expression*

$$y' = -\frac{x^3}{y^3} = -\left(\frac{x}{y}\right)^3$$

> **Figure 7 — The "fat circle" $x^4 + y^4 = 16$.** A closed curve (magenta) centred at the origin, passing through $(\pm 2, 0)$ and $(0, \pm 2)$, shaped like a square with strongly rounded corners: nearly flat along the top and bottom (close to $y = \pm 2$) and nearly vertical along the sides (close to $x = \pm 2$). The tick marks $2$ are labelled on both axes and the label $x^4 + y^4 = 16$ appears at the upper right.

```plot
{
  "title": "Figure 7 — x⁴ + y⁴ = 16 and x² + y² = 4",
  "width": 380, "height": 380,
  "xRange": [-3, 3], "yRange": [-3, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"param": {"x": "2*sign(cos(t))*sqrt(abs(cos(t)))", "y": "2*sign(sin(t))*sqrt(abs(sin(t)))"}, "t": [0, 6.2832], "color": "#c2185b", "width": 2.2, "label": "x⁴ + y⁴ = 16"},
    {"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 6.2832], "color": "#999", "width": 1.2, "label": "x² + y² = 4"}
  ]
}
```

**Why "steep then flat".** On the upper half, $y' = -(x/y)^3$. Cubing a ratio exaggerates it: where $|x| < y$ (most of the top), $(x/y)^3$ is tiny, so the curve is nearly flat; only where $|x|$ catches up with $y$ (near the corners) does the slope become large. The same idea, with $x^{2n} + y^{2n} = 16$ for large $n$, produces curves that approach the square $\max(|x|, |y|) = 2$; these "$\ell^p$ unit balls" are the shapes behind the $L^p$ norms used in regression (ridge vs. lasso) and in optimization.

---

## Summary of Part A

| Situation | What to do | Watch out for |
|:---|:---|:---|
| Equation mixes $x$ and $y$ | Differentiate both sides w.r.t. $x$; each $y$-term gets a factor $y'$ | Forgetting the $y'$ (Chain Rule) |
| Product like $xy$ or $y^2\cos x$ | Product Rule, then Chain Rule on the $y$-factor | Dropping one of the two product terms |
| Solve for $y'$ | Collect $y'$ terms, factor, divide | The result is always linear in $y'$ |
| Tangent at a point | Plug the point into the $y'$ formula | Check the point is on the curve first |
| Horizontal tangent | Numerator $= 0$, then intersect with the curve | Make sure the denominator $\neq 0$ there |
| Vertical tangent | Denominator $= 0$ (numerator $\neq 0$) | $0/0$ means a singular point; look at the graph |
| Second derivative | Differentiate $y'$ again, substitute $y'$, use the original equation | Each $y$ in $y'$ produces another $y'$ |

---

*End of Unit 1 of Section 3.5. Unit 2 covers the derivatives of the inverse trigonometric functions (arcsine and arctangent by implicit differentiation, Figure 8, Example 5, and the table of all six), and Unit 3 gives all the Section 3.5 exercises (1–69).*
