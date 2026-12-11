# Section 4.1 — Maximum and Minimum Values: Extreme Values and the Extreme Value Theorem

*Covers pp. 270–273 of the book (PDF pp. 298–301): the Chapter 4 opener and the first half of Section 4.1. This unit pins down what "maximum" and "minimum" mean (absolute versus local), works through the first examples, and states the Extreme Value Theorem together with the two pictures that show why its hypotheses matter. Examples 1–4, Figures 1–7.*

---

## Chapter 4 opener — Applications of Differentiation

Chapter 3 gave you the machinery: you can now differentiate essentially any function built from powers, exponentials, logarithms and trigonometric functions. Chapter 4 turns that machinery outward. The two big themes are:

1. **Shape.** What does the sign of $f'$ (and later $f''$) tell you about where a graph rises, falls, peaks and bends?
2. **Optimization.** Real problems constantly ask for the *best* outcome: the cheapest can, the largest area, the strongest beam. Each of these reduces to finding the largest or smallest value of some function.

Stewart previews two applications you will meet later in the chapter: the shape of a can that uses the least metal, and the reason rainbows sit where they do in the sky (the Applied Project at the end of this section).

> **Figure (chapter opener) — The family $f(x) = cx + \sin x$.** Several members of the family are drawn on one set of axes. Each curve is the line $y = cx$ with a sine wave riding on it. For small $|c|$ the wave dominates and the graph has infinitely many peaks and valleys; for $|c| \ge 1$ the line dominates and the graph never turns around. Calculus is what lets you see exactly where that change happens.

```plot
{ "title": "Chapter 4 opener — members of the family f(x) = cx + sin x", "width": 520, "height": 340,
  "xRange": [-7, 7], "yRange": [-6, 6], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "-1*x + sin(x)", "color": "#7a3fb0", "label": "c = −1"},
    {"fn": "-0.5*x + sin(x)", "color": "#1f6fb2", "label": "c = −0.5"},
    {"fn": "sin(x)", "color": "#2a8a4a", "label": "c = 0"},
    {"fn": "0.5*x + sin(x)", "color": "#d08a1f", "label": "c = 0.5"},
    {"fn": "1*x + sin(x)", "color": "#b04a2f", "label": "c = 1"}
  ] }
```

*Why this family?* $f'(x) = c + \cos x$. Here $c$ is the slope of the underlying line and $\cos x$ is the slope of the wave. If $|c| < 1$, the equation $c + \cos x = 0$ has infinitely many solutions, so the graph keeps turning. If $|c| > 1$ it has none, and the graph is monotonic. At $|c| = 1$ there are horizontal tangents but no turning points. You will be able to prove all of this yourself by the end of Section 4.3.

---

## 4.1 Maximum and Minimum Values

**Optimization problems** ask for the best way of doing something. Stewart lists four that the chapter will actually solve:

- the shape of a can that minimizes manufacturing cost;
- the maximum acceleration of a space shuttle (this matters to the astronauts who have to withstand it);
- the radius of a contracted windpipe that expels air fastest during a cough;
- the branching angle of blood vessels that minimizes the work the heart does pumping blood.

Each of these comes down to finding the largest or smallest value of a function. So the first job is to say exactly what "largest" and "smallest" mean.

> **Definition 1 (absolute extrema).** Let $c$ be a number in $D$, the domain of $f$.
> - $f$ has an **absolute maximum** (or **global maximum**) at $c$ if $f(c) \ge f(x)$ for every $x$ in $D$. The number $f(c)$ is then the **maximum value** of $f$ on $D$.
> - $f$ has an **absolute minimum** at $c$ if $f(c) \le f(x)$ for every $x$ in $D$. The number $f(c)$ is then the **minimum value** of $f$ on $D$.
>
> Together, the maximum and minimum values are the **extreme values** of $f$.

Notice the wording. The *location* $c$ is where the extremum occurs, and the *value* $f(c)$ is the extremum itself. Exam questions often ask for one or the other, so keep them separate.

> **Figure 1 — Minimum value $f(a)$, maximum value $f(d)$.** A curve drawn over an interval whose left end is at $x = a$. It starts low at $a$, rises to a peak at $b$, dips to a valley at $c$, climbs to its highest peak at $d$, falls to another valley at $e$, then rises a little. Dotted verticals mark $a, b, c, d, e$; $f(a)$ and $f(d)$ are marked as heights. The lowest point of the whole graph is $(a, f(a))$ and the highest is $(d, f(d))$.

```plot
{ "title": "Figure 1 — absolute min at a, absolute max at d", "width": 520, "height": 320,
  "xRange": [-0.6, 6.2], "yRange": [0, 6.2], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "2 + 0.5*x + 1.5*sin(2*x)", "domain": [-0.2, 5.9], "color": "#c2187a"}],
  "points": [
    {"x": -0.2, "y": 1.316, "style": "filled", "label": "a"},
    {"x": 0.869, "y": 3.913, "label": "b"},
    {"x": 2.273, "y": 1.658, "label": "c"},
    {"x": 4.011, "y": 5.484, "label": "d"},
    {"x": 5.414, "y": 3.228, "label": "e"},
    {"x": 5.9, "y": 3.918, "style": "filled"}
  ],
  "lines": [
    {"type": "vertical", "x": 0.869, "color": "#888", "dash": "3 3"},
    {"type": "vertical", "x": 2.273, "color": "#888", "dash": "3 3"},
    {"type": "vertical", "x": 4.011, "color": "#888", "dash": "3 3"},
    {"type": "vertical", "x": 5.414, "color": "#888", "dash": "3 3"}
  ],
  "annotations": [{"x": 4.0, "y": 5.95, "text": "f(d) = highest"}, {"x": 0.2, "y": 0.8, "text": "f(a) = lowest"}] }
```

Now look only at $x$ near $b$, say on the interval $(a, c)$. There $f(b)$ is the largest value, even though it is not the largest overall. We call $f(b)$ a **local maximum value**. In the same way $f(c)$ is a **local minimum value**: it is the smallest value of $f$ for $x$ near $c$, for instance on $(b, d)$. The point at $e$ is another local minimum.

> **Definition 2 (local extrema).** $f$ has a **local maximum** (or **relative maximum**) at $c$ if $f(c) \ge f(x)$ for all $x$ near $c$. "Near $c$" means: for all $x$ in some open interval that contains $c$. Similarly, $f$ has a **local minimum** at $c$ if $f(c) \le f(x)$ for all $x$ near $c$.

**The open-interval clause is the trap.** "Local" requires $f$ to be defined on *both* sides of $c$. So under Stewart's definition **an endpoint of a closed interval can never be a local extremum**, because no open interval around an endpoint lies inside the domain. Example 4 below uses this, and so do several exercises. (Some other books allow one-sided "endpoint extrema". Stewart does not, and his answer key follows his definition.)

### Example 1 — $\cos x$: infinitely many maxima and minima

The function $f(x) = \cos x$ reaches its maximum value $1$ infinitely many times. Since $-1 \le \cos x \le 1$ for every $x$ and $\cos 2n\pi = 1$ for every integer $n$, each $x = 2n\pi$ is both a local and an absolute maximum. In the same way $\cos(2n+1)\pi = -1$, so $-1$ is the minimum value and it is reached at every odd multiple of $\pi$.

*Lesson:* the maximum *value* is unique, but the place where it occurs need not be.

### Example 2 — $x^2$: a minimum but no maximum

If $f(x) = x^2$, then $f(x) \ge f(0)$ for every $x$, because $x^2 \ge 0$. So $f(0) = 0$ is the absolute minimum value, and also a local one. Geometrically, the origin is the lowest point of the parabola $y = x^2$ (Figure 2). There is no highest point, since $x^2$ grows without bound, so $f$ has no maximum value.

> **Figure 2 — Minimum value 0, no maximum.** The parabola $y = x^2$, with its vertex at the origin as the lowest point. Both arms rise without bound.

```plot
{ "title": "Figure 2 — y = x²: minimum value 0, no maximum", "width": 420, "height": 300,
  "xRange": [-2.5, 2.5], "yRange": [-0.5, 5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x*x", "color": "#c2187a", "label": "y = x²"}],
  "points": [{"x": 0, "y": 0, "label": "min (0, 0)"}] }
```

### Example 3 — $x^3$: no extreme values at all

From the graph of $f(x) = x^3$ (Figure 3) you can see that $f$ has no absolute maximum and no absolute minimum: it takes arbitrarily large positive and negative values. It has no *local* extreme values either. Near any $c$ there are points to the right where $x^3$ is larger and points to the left where it is smaller.

> **Figure 3 — No minimum, no maximum.** The cubic $y = x^3$, rising from the lower left to the upper right, flattening briefly at the origin without turning.

```plot
{ "title": "Figure 3 — y = x³: no minimum, no maximum", "width": 420, "height": 300,
  "xRange": [-2, 2], "yRange": [-5, 5], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "x*x*x", "color": "#c2187a", "label": "y = x³"}] }
```

### Example 4 — A quartic on a closed interval

The graph of
$$f(x) = 3x^4 - 16x^3 + 18x^2, \qquad -1 \le x \le 4$$
is shown in Figure 4. Read off the extrema.

*Solution.* Check each candidate point in turn.

- At $x = 1$: $f(1) = 3 - 16 + 18 = 5$. The graph has a peak there, so $f(1) = 5$ is a **local maximum**. It is not the absolute maximum.
- At $x = -1$ (left endpoint): $f(-1) = 3 + 16 + 18 = 37$. This is the largest value on $[-1, 4]$, so it is the **absolute maximum**. It is *not* a local maximum, because it occurs at an endpoint (Definition 2 needs an open interval around the point).
- At $x = 0$: $f(0) = 0$, and the graph has a valley there, so it is a **local minimum**.
- At $x = 3$: $f(3) = 243 - 432 + 162 = -27$. This is the lowest point on the interval, so it is **both a local and an absolute minimum**.
- At $x = 4$ (right endpoint): $f(4) = 768 - 1024 + 288 = 32$. This is neither a local maximum (endpoint) nor an absolute maximum ($32 < 37$).

You can check the turning points with Chapter 3: $f'(x) = 12x^3 - 48x^2 + 36x = 12x(x-1)(x-3)$, which is zero at exactly $0, 1, 3$. This is a preview of Fermat's Theorem in the next unit.

> **Figure 4 — $y = 3x^4 - 16x^3 + 18x^2$ on $[-1, 4]$.** The curve starts high at the left endpoint $(-1, 37)$ and drops to a valley at the origin. It rises to a small hump at $(1, 5)$, plunges to its lowest point $(3, -27)$, then climbs to the right endpoint $(4, 32)$.

```plot
{ "title": "Figure 4 — f(x) = 3x⁴ − 16x³ + 18x², −1 ≤ x ≤ 4", "width": 480, "height": 360,
  "xRange": [-1.5, 5], "yRange": [-32, 42], "xStep": 1, "yStep": 10,
  "curves": [{"fn": "3*x^4 - 16*x^3 + 18*x^2", "domain": [-1, 4], "color": "#c2187a"}],
  "points": [
    {"x": -1, "y": 37, "style": "filled", "label": "(−1, 37)"},
    {"x": 1, "y": 5, "label": "(1, 5)"},
    {"x": 0, "y": 0, "label": "(0, 0)"},
    {"x": 3, "y": -27, "label": "(3, −27)"},
    {"x": 4, "y": 32, "style": "filled", "label": "(4, 32)"}
  ] }
```

---

## The Extreme Value Theorem

Some functions have extreme values and some do not. The next theorem gives simple conditions under which a function is **guaranteed** to have both.

> **Theorem 3 — The Extreme Value Theorem.** If $f$ is continuous on a closed interval $[a, b]$, then $f$ attains an absolute maximum value $f(c)$ and an absolute minimum value $f(d)$ at some numbers $c$ and $d$ in $[a, b]$.

Read it as: *continuous* + *closed and bounded interval* $\Rightarrow$ the max and min both exist and are actually reached. The theorem says nothing about *where* $c$ and $d$ are, and an extreme value may be reached more than once. The proof depends on the completeness of the real numbers and belongs to an advanced-calculus course, so Stewart leaves it out. The statement is easy to believe: a curve you can draw without lifting your pen, over a stretch with both ends included, has to have a highest and a lowest point.

> **Figure 5 — The Extreme Value Theorem illustrated.** Three panels, each a continuous curve on a closed interval $[a, b]$ with filled endpoint dots. Left: the maximum is at an interior point $c$ and the minimum at an interior point $d$ before $b$. Middle: the maximum is at an interior $c$ and the minimum is at the right endpoint, $d = b$. Right: the maximum value is reached twice, at $c_1$ and $c_2$, with the minimum at $d$ between them.

```plot
{ "title": "Figure 5 (left) — max at c, min at d, both interior", "width": 360, "height": 240,
  "xRange": [1.2, 4.9], "yRange": [4.8, 7], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "x^3/3 - 3*x^2 + 8*x", "domain": [1.5, 4.6], "color": "#c2187a"}],
  "points": [
    {"x": 1.5, "y": 6.375, "style": "filled", "label": "a"},
    {"x": 2, "y": 6.667, "label": "c (max)"},
    {"x": 4, "y": 5.333, "label": "d (min)"},
    {"x": 4.6, "y": 5.769, "style": "filled", "label": "b"}
  ] }
```

```plot
{ "title": "Figure 5 (middle) — max at c, min at the endpoint d = b", "width": 360, "height": 240,
  "xRange": [0.7, 3.8], "yRange": [-0.6, 2.4], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "2 - (x-2)^2", "domain": [1, 3.5], "color": "#c2187a"}],
  "points": [
    {"x": 1, "y": 1, "style": "filled", "label": "a"},
    {"x": 2, "y": 2, "label": "c (max)"},
    {"x": 3.5, "y": -0.25, "style": "filled", "label": "d = b (min)"}
  ] }
```

```plot
{ "title": "Figure 5 (right) — the maximum is attained twice, at c₁ and c₂", "width": 360, "height": 240,
  "xRange": [0.4, 3.6], "yRange": [0.6, 3.4], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "2 + cos(PI*(x-1))", "domain": [0.6, 3.4], "color": "#c2187a"}],
  "points": [
    {"x": 0.6, "y": 2.309, "style": "filled", "label": "a"},
    {"x": 1, "y": 3, "label": "c₁"},
    {"x": 2, "y": 1, "label": "d (min)"},
    {"x": 3, "y": 3, "label": "c₂"},
    {"x": 3.4, "y": 2.309, "style": "filled", "label": "b"}
  ] }
```

### Both hypotheses are needed

Figures 6 and 7 show what goes wrong if either hypothesis is dropped.

> **Figure 6 — This function has minimum value $f(2) = 0$, but no maximum value.** A function on the closed interval $[0, 2]$. It starts at the filled point $(0, 1)$ and rises toward height $3$ as $x \to 1^-$, but the point at height $3$ is an open circle, so the value 3 is never reached. At $x = 1$ the graph jumps down to a filled point at a lower height, then decreases to the filled point $(2, 0)$. (The formulas in the plot are one choice that matches the picture; Stewart gives no formula.)

```plot
{ "title": "Figure 6 — discontinuous on [0, 2]: min f(2) = 0, no max", "width": 420, "height": 300,
  "xRange": [-0.3, 2.5], "yRange": [-0.3, 3.4], "xStep": 0.5, "yStep": 1,
  "curves": [{"piecewise": [
    {"fn": "1 + 2*x*x", "domain": [0, 1], "endpoints": ["closed", "open"]},
    {"fn": "2*(2-x)^2", "domain": [1, 2], "endpoints": ["closed", "closed"]}
  ], "color": "#c2187a"}],
  "lines": [{"type": "horizontal", "y": 3, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 0.25, "y": 3.2, "text": "approaches 3, never reaches it"}] }
```

The function in Figure 6 *is* defined on a closed interval, $[0, 2]$, but it has no maximum value. Its range is $[0, 3)$: it gets as close to $3$ as you like but never equals $3$. This does not contradict the Extreme Value Theorem, because $f$ is not continuous. Be careful, though: a discontinuous function *may* still have a maximum and a minimum. The theorem gives a guarantee when its hypotheses hold and says nothing when they fail. Exercise 13(b) asks you to build such a function.

> **Figure 7 — This continuous function $g$ has no maximum or minimum.** A curve on the open interval $(0, 2)$. It starts from an open circle at $(0, 1)$ and rises ever more steeply, shooting up along a dashed vertical asymptote at $x = 2$. (The plotted formula $g(x) = 1 + x^2/(2 - x)$ is one function with this shape.)

```plot
{ "title": "Figure 7 — continuous on (0, 2), no max or min", "width": 420, "height": 300,
  "xRange": [-0.3, 2.5], "yRange": [-0.3, 8], "xStep": 0.5, "yStep": 1,
  "curves": [{"fn": "1 + x*x/(2 - x)", "domain": [0.0001, 1.995], "color": "#c2187a"}],
  "points": [{"x": 0, "y": 1, "style": "open"}],
  "lines": [{"type": "vertical", "x": 2, "color": "#888", "dash": "4 4"}] }
```

The function $g$ in Figure 7 is continuous, but on the *open* interval $(0, 2)$. Its range is $(1, \infty)$. It takes arbitrarily large values, so there is no maximum. It gets arbitrarily close to $1$ without reaching it, so there is no minimum either. Again there is no contradiction, because $(0, 2)$ is not closed.

**Take-away for problem solving.** Before you look for "the" maximum of something, check the two hypotheses. Is the function continuous? Is the domain a closed, bounded interval? If both hold, the extremes exist and the Closed Interval Method (next unit) finds them. If not, for example on $(0, \infty)$ in many optimization problems, you need a separate argument that an extremum exists at all. Section 4.7 deals with this.

*Applications.* The same issue comes up in applied work. A likelihood maximized over an open parameter set, or a profit function over all positive production levels, need not have a maximizer. That is why economists and statisticians first check compactness (the higher-dimensional version of "closed and bounded") or the behaviour at the boundary before they trust a first-order condition.

---

*End of Unit 1 of Section 4.1. Unit 2 covers Fermat's Theorem, critical numbers, the Closed Interval Method, and Examples 5–10.*
