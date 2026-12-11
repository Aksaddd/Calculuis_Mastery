# Section 3.1 — Exercises

*Covers pp. 180–183 top of the book (PDF pp. 208–211). Full set: Exercises 1–80, plus the Applied Project "Building a Better Roller Coaster." Stewart groups them by instruction; I preserve his groupings and numbering exactly.*

*Legend:*
- `[HINT]` — exercise number boxed in color; homework hint available.
- `[GRAPH]` — graphing-calculator icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## The number $e$ and exponential vs. power (Exercises 1–2)

**1.**
- (a) How is the number $e$ defined?
- (b) Use a calculator to estimate the values of the limits
$$\lim_{h \to 0}\frac{2.7^h - 1}{h} \qquad \text{and} \qquad \lim_{h \to 0}\frac{2.8^h - 1}{h}$$
correct to two decimal places. What can you conclude about the value of $e$?

**2.**
- (a) Sketch, by hand, the graph of the function $f(x) = e^x$, paying particular attention to how the graph crosses the $y$-axis. What fact allows you to do this?
- (b) What types of functions are $f(x) = e^x$ and $g(x) = x^e$? Compare the differentiation formulas for $f$ and $g$.
- (c) Which of the two functions in part (b) grows more rapidly when $x$ is large?

---

## Differentiate (Exercises 3–32)

**3–32.** Differentiate the function.

**3.** $f(x) = 186.5$

**4.** $f(x) = \sqrt{30}$

**5.** $f(t) = 2 - \tfrac{2}{3}t$

**6.** $F(x) = \tfrac{3}{4}x^8$

**7.** $f(x) = x^3 - 4x + 6$

**8.** $f(t) = \tfrac{1}{2}t^6 - 3t^4 + t$

**9.** $f(t) = \tfrac{1}{4}(t^4 + 8)$

**10.** $h(x) = (x - 2)(2x + 3)$

**11.** $y = x^{-2/5}$

**12.** $y = 5e^x + 3$

**13.** $V(r) = \tfrac{4}{3}\pi r^3$

**14.** $R(t) = 5t^{-3/5}$

**15.** $A(s) = -\dfrac{12}{s^5}$

**16.** $B(y) = cy^{-6}$

**17.** $G(x) = \sqrt{x} - 2e^x$

**18.** $y = \sqrt[3]{x}$

**19.** $F(x) = \left(\tfrac{1}{2}x\right)^5$

**20.** $f(t) = \sqrt{t} - \dfrac{1}{\sqrt{t}}$

**21.** $y = ax^2 + bx + c$

**22.** $y = \sqrt{x}\,(x - 1)$

**23.** `[HINT]` $y = \dfrac{x^2 + 4x + 3}{\sqrt{x}}$

**24.** $y = \dfrac{x^2 - 2\sqrt{x}}{x}$

**25.** $y = 4\pi^2$

**26.** $g(u) = \sqrt{2}\,u + \sqrt{3u}$

**27.** $H(x) = (x + x^{-1})^3$

**28.** $y = ae^v + \dfrac{b}{v} + \dfrac{c}{v^2}$

**29.** $u = \sqrt[5]{t} + 4\sqrt{t^5}$

**30.** $v = \left(\sqrt{x} + \dfrac{1}{\sqrt[3]{x}}\right)^2$

**31.** `[HINT]` $z = \dfrac{A}{y^{10}} + Be^y$

**32.** $y = e^{x+1} + 1$

**Technique notes for 3–32.** Before differentiating, *rewrite*: expand products (10, 22, 27, 30), split quotients over a single-term denominator (23, 24), and turn every radical and reciprocal into a power (11–20, 26, 29). Watch for disguised constants: $\sqrt{30}$ (4) and $4\pi^2$ (25) are numbers, so their derivatives are $0$; in 16, 21, 28 and 31 the letters $a, b, c, A, B$ are constants, and the variable is the one named in the function's argument. In 32, use $e^{x+1} = e\cdot e^x$.

---

## Tangent lines (Exercises 33–34)

**33–34.** Find an equation of the tangent line to the curve at the given point.

**33.** $y = \sqrt[4]{x}$, $(1, 1)$

**34.** $y = x^4 + 2x^2 - x$, $(1, 2)$

---

## Tangent and normal lines (Exercises 35–36)

**35–36.** Find equations of the tangent line and normal line to the curve at the given point.

**35.** `[HINT]` $y = x^4 + 2e^x$, $(0, 2)$

**36.** $y = (1 + 2x)^2$, $(1, 9)$

---

## Tangent lines, with a graph (Exercises 37–38)

**37–38.** `[GRAPH]` Find an equation of the tangent line to the curve at the given point. Illustrate by graphing the curve and the tangent line on the same screen.

**37.** $y = 3x^2 - x^3$, $(1, 2)$

**38.** $y = x - \sqrt{x}$, $(1, 0)$

---

## Compare $f$ and $f'$ (Exercises 39–42)

**39–42.** `[GRAPH]` Find $f'(x)$. Compare the graphs of $f$ and $f'$ and use them to explain why your answer is reasonable.

**39.** $f(x) = e^x - 5x$

**40.** $f(x) = 3x^5 - 20x^3 + 50x$

**41.** $f(x) = 3x^{15} - 5x^3 + 3$

**42.** $f(x) = x + \dfrac{1}{x}$

---

## Sketch $f'$ from the graph, then check (Exercises 43–44)

**43.** `[GRAPH]`
- (a) Use a graphing calculator or computer to graph the function $f(x) = x^4 - 3x^3 - 6x^2 + 7x + 30$ in the viewing rectangle $[-3, 5]$ by $[-10, 50]$.
- (b) Using the graph in part (a) to estimate slopes, make a rough sketch, by hand, of the graph of $f'$. (See Example 1 in Section 2.8.)
- (c) Calculate $f'(x)$ and use this expression, with a graphing device, to graph $f'$. Compare with your sketch in part (b).

**44.** `[GRAPH]`
- (a) Use a graphing calculator or computer to graph the function $g(x) = e^x - 3x^2$ in the viewing rectangle $[-1, 4]$ by $[-8, 8]$.
- (b) Using the graph in part (a) to estimate slopes, make a rough sketch, by hand, of the graph of $g'$. (See Example 1 in Section 2.8.)
- (c) Calculate $g'(x)$ and use this expression, with a graphing device, to graph $g'$. Compare with your sketch in part (b).

*The two functions of Exercises 43(a) and 44(a), drawn in the requested viewing rectangles, so you can practise the slope-reading in part (b) without a calculator:*

```plot
{
  "title": "Exercise 43(a) — f(x) = x⁴ − 3x³ − 6x² + 7x + 30 on [−3, 5] × [−10, 50]",
  "width": 460, "height": 320,
  "xRange": [-3, 5], "yRange": [-10, 50],
  "xStep": 1, "yStep": 10,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x^4 - 3*x^3 - 6*x^2 + 7*x + 30", "color": "#1f9bd1", "width": 2.2}
  ],
  "caption": "Read off where the slope is zero, positive, negative — then sketch f′."
}
```

```plot
{
  "title": "Exercise 44(a) — g(x) = eˣ − 3x² on [−1, 4] × [−8, 8]",
  "width": 460, "height": 320,
  "xRange": [-1, 4], "yRange": [-8, 8],
  "xStep": 1, "yStep": 2,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "exp(x) - 3*x^2", "color": "#1f9bd1", "width": 2.2}
  ],
  "caption": "Two turning points in this window: estimate where, then sketch g′."
}
```

---

## First and second derivatives (Exercises 45–46)

**45–46.** Find the first and second derivatives of the function.

**45.** $f(x) = x^4 - 3x^3 + 16x$

**46.** `[HINT]` $G(r) = \sqrt{r} + \sqrt[3]{r}$

---

## First and second derivatives, with a graph check (Exercises 47–48)

**47–48.** `[GRAPH]` Find the first and second derivatives of the function. Check to see that your answers are reasonable by comparing the graphs of $f$, $f'$, and $f''$.

**47.** $f(x) = 2x - 5x^{3/4}$

**48.** $f(x) = e^x - x^3$

---

## Motion along a line (Exercises 49–50)

**49.** `[HINT]` The equation of motion of a particle is $s = t^3 - 3t$, where $s$ is in meters and $t$ is in seconds. Find
- (a) the velocity and acceleration as functions of $t$,
- (b) the acceleration after 2 s, and
- (c) the acceleration when the velocity is 0.

**50.** The equation of motion of a particle is $s = 2t^3 - 7t^2 + 4t + 1$, where $s$ is in meters and $t$ is in seconds.
- (a) Find the velocity and acceleration as functions of $t$.
- (b) Find the acceleration after 1 s.
- (c) `[GRAPH]` Graph the position, velocity, and acceleration functions on the same screen.

---

## Horizontal tangents and prescribed slopes (Exercises 51–58)

**51.** `[HINT]` Find the points on the curve $y = 2x^3 + 3x^2 - 12x + 1$ where the tangent is horizontal.

**52.** For what values of $x$ does the graph of $f(x) = x^3 + 3x^2 + x + 3$ have a horizontal tangent?

**53.** Show that the curve $y = 6x^3 + 5x - 3$ has no tangent line with slope 4.

**54.** Find an equation of the tangent line to the curve $y = x\sqrt{x}$ that is parallel to the line $y = 1 + 3x$.

**55.** Find equations of both lines that are tangent to the curve $y = 1 + x^3$ and are parallel to the line $12x - y = 1$.

**56.** `[GRAPH]` At what point on the curve $y = 1 + 2e^x - 3x$ is the tangent line parallel to the line $3x - y = 5$? Illustrate by graphing the curve and both lines.

**57.** Find an equation of the normal line to the parabola $y = x^2 - 5x + 4$ that is parallel to the line $x - 3y = 5$.

**58.** Where does the normal line to the parabola $y = x - x^2$ at the point $(1, 0)$ intersect the parabola a second time? Illustrate with a sketch.

---

## Tangent lines through an outside point (Exercises 59–60)

**59.** `[HINT]` Draw a diagram to show that there are two tangent lines to the parabola $y = x^2$ that pass through the point $(0, -4)$. Find the coordinates of the points where these tangent lines intersect the parabola.

*Starter diagram for Exercise 59 — the parabola and the outside point only (finding the tangents is the exercise):*

```plot
{
  "title": "Exercise 59 — y = x² and the point (0, −4)",
  "width": 400, "height": 320,
  "xRange": [-4, 4], "yRange": [-5, 10],
  "xStep": 1, "yStep": 2,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x^2", "color": "#1f9bd1", "width": 2.2, "label": "y = x²"}
  ],
  "points": [
    {"x": 0, "y": -4, "style": "filled", "color": "#c2185b", "label": "(0, −4)", "labelDx": 8, "labelDy": 4}
  ],
  "caption": "By symmetry, if one tangent touches at x = a, the other touches at x = −a."
}
```

**60.**
- (a) Find equations of both lines through the point $(2, -3)$ that are tangent to the parabola $y = x^2 + x$.
- (b) Show that there is no line through the point $(2, 7)$ that is tangent to the parabola. Then draw a diagram to see why.

---

## Theory: the Power Rule and higher derivatives (Exercises 61–64)

**61.** Use the definition of a derivative to show that if $f(x) = 1/x$, then $f'(x) = -1/x^2$. (This proves the Power Rule for the case $n = -1$.)

**62.** Find the $n$th derivative of each function by calculating the first few derivatives and observing the pattern that occurs.
- (a) $f(x) = x^n$
- (b) $f(x) = 1/x$

**63.** Find a second-degree polynomial $P$ such that $P(2) = 5$, $P'(2) = 3$, and $P''(2) = 2$.

**64.** The equation $y'' + y' - 2y = x^2$ is called a **differential equation** because it involves an unknown function $y$ and its derivatives $y'$ and $y''$. Find constants $A$, $B$, and $C$ such that the function $y = Ax^2 + Bx + C$ satisfies this equation. (Differential equations will be studied in detail in Chapter 9.)

---

## Find the curve from tangent conditions (Exercises 65–66)

**65.** Find a cubic function $y = ax^3 + bx^2 + cx + d$ whose graph has horizontal tangents at the points $(-2, 6)$ and $(2, 0)$.

**66.** Find a parabola with equation $y = ax^2 + bx + c$ that has slope 4 at $x = 1$, slope $-8$ at $x = -1$, and passes through the point $(2, 15)$.

---

## Differentiability of piecewise and absolute-value functions (Exercises 67–70)

**67.** Let
$$f(x) = \begin{cases} 2 - x & \text{if } x \leq 1 \\ x^2 - 2x + 2 & \text{if } x > 1 \end{cases}$$
Is $f$ differentiable at 1? Sketch the graphs of $f$ and $f'$.

*The function of Exercise 67 (deciding differentiability at the junction is the exercise):*

```plot
{
  "title": "Exercise 67 — the piecewise function f",
  "width": 420, "height": 300,
  "xRange": [-1, 3], "yRange": [-0.5, 3.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"piecewise": [
      {"fn": "2 - x", "domain": [-1, 1], "endpoints": ["open", "closed"]},
      {"fn": "x*x - 2*x + 2", "domain": [1, 3], "endpoints": ["open", "open"]}
    ], "color": "#1f9bd1", "width": 2.2}
  ],
  "caption": "Continuous at x = 1 — compare the one-sided slopes there."
}
```

**68.** At what numbers is the following function $g$ differentiable?
$$g(x) = \begin{cases} -1 - 2x & \text{if } x < -1 \\ x^2 & \text{if } -1 \leq x \leq 1 \\ x & \text{if } x > 1 \end{cases}$$
Give a formula for $g'$ and sketch the graphs of $g$ and $g'$.

*The function of Exercise 68:*

```plot
{
  "title": "Exercise 68 — the piecewise function g",
  "width": 420, "height": 300,
  "xRange": [-3, 3], "yRange": [-0.5, 5.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"piecewise": [
      {"fn": "-1 - 2*x", "domain": [-3, -1], "endpoints": ["open", "open"]},
      {"fn": "x*x", "domain": [-1, 1], "endpoints": ["closed", "closed"]},
      {"fn": "x", "domain": [1, 3], "endpoints": ["open", "open"]}
    ], "color": "#1f9bd1", "width": 2.2}
  ],
  "caption": "Check the one-sided slopes at x = −1 and x = 1."
}
```

**69.**
- (a) For what values of $x$ is the function $f(x) = |x^2 - 9|$ differentiable? Find a formula for $f'$.
- (b) Sketch the graphs of $f$ and $f'$.

**70.** Where is the function $h(x) = |x - 1| + |x + 2|$ differentiable? Give a formula for $h'$ and sketch the graphs of $h$ and $h'$.

---

## Determine the constants (Exercises 71–75)

**71.** Find the parabola with equation $y = ax^2 + bx$ whose tangent line at $(1, 1)$ has equation $y = 3x - 2$.

**72.** Suppose the curve $y = x^4 + ax^3 + bx^2 + cx + d$ has a tangent line when $x = 0$ with equation $y = 2x + 1$ and a tangent line when $x = 1$ with equation $y = 2 - 3x$. Find the values of $a$, $b$, $c$, and $d$.

**73.** `[HINT]` For what values of $a$ and $b$ is the line $2x + y = b$ tangent to the parabola $y = ax^2$ when $x = 2$?

**74.** Find the value of $c$ such that the line $y = \tfrac{3}{2}x + 6$ is tangent to the curve $y = c\sqrt{x}$.

**75.** Let
$$f(x) = \begin{cases} x^2 & \text{if } x \leq 2 \\ mx + b & \text{if } x > 2 \end{cases}$$
Find the values of $m$ and $b$ that make $f$ differentiable everywhere.

---

## Geometry of tangents and normals; a limit in disguise (Exercises 76–80)

**76.** A tangent line is drawn to the hyperbola $xy = c$ at a point $P$.
- (a) Show that the midpoint of the line segment cut from this tangent line by the coordinate axes is $P$.
- (b) Show that the triangle formed by the tangent line and the coordinate axes always has the same area, no matter where $P$ is located on the hyperbola.

**77.** `[HINT]` Evaluate $\displaystyle \lim_{x \to 1}\frac{x^{1000} - 1}{x - 1}$.

**78.** Draw a diagram showing two perpendicular lines that intersect on the $y$-axis and are both tangent to the parabola $y = x^2$. Where do these lines intersect?

**79.** If $c > \tfrac{1}{2}$, how many lines through the point $(0, c)$ are normal lines to the parabola $y = x^2$? What if $c \leq \tfrac{1}{2}$?

**80.** Sketch the parabolas $y = x^2$ and $y = x^2 - 2x + 2$. Do you think there is a line that is tangent to both curves? If so, find its equation. If not, why not?

*Starter sketch for Exercise 80 — the two parabolas only:*

```plot
{
  "title": "Exercise 80 — y = x² and y = x² − 2x + 2",
  "width": 420, "height": 320,
  "xRange": [-2, 3], "yRange": [-1, 6],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x^2", "color": "#1f9bd1", "width": 2.2, "label": "y = x²"},
    {"fn": "x^2 - 2*x + 2", "color": "#c2185b", "width": 2.2, "label": "y = x² − 2x + 2"}
  ],
  "caption": "The second parabola is the first shifted right 1 and up 1."
}
```

---

## Applied Project — Building a Better Roller Coaster

Suppose you are asked to design the first ascent and drop for a new roller coaster. By studying photographs of your favorite coasters, you decide to make the slope of the ascent $0.8$ and the slope of the drop $-1.6$. You decide to connect these two straight stretches $y = L_1(x)$ and $y = L_2(x)$ with part of a parabola $y = f(x) = ax^2 + bx + c$, where $x$ and $f(x)$ are measured in feet. For the track to be smooth there can't be abrupt changes in direction, so you want the linear segments $L_1$ and $L_2$ to be tangent to the parabola at the transition points $P$ and $Q$. (See the figure.) To simplify the equations you decide to place the origin at $P$.

> **Project figure — the coaster profile.** A rising straight segment $L_1$ (dashed where it is extended) meets a downward-opening parabolic arc $f$ at the point $P$; the arc goes over a crest and comes down to the point $Q$, where it joins a steeper falling straight segment $L_2$ (also dashed beyond $Q$). Both lines are tangent to the arc at their junctions, so the track has no corners.

```plot
{
  "title": "Project figure — L₁, the parabolic arc f, and L₂ (shape only)",
  "width": 480, "height": 300,
  "xRange": [-20, 80], "yRange": [-40, 20],
  "xStep": 20, "yStep": 10,
  "xLabel": "x (ft)", "yLabel": "y (ft)",
  "curves": [
    {"fn": "0.8*x", "domain": [-20, 0], "color": "#c2185b", "width": 2.2, "label": "L₁"},
    {"fn": "-0.02*x*x + 0.8*x", "domain": [0, 60], "color": "#1f9bd1", "width": 2.2, "label": "f"},
    {"fn": "-24 - 1.6*(x - 60)", "domain": [60, 72], "color": "#e08a1e", "width": 2.2, "label": "L₂"}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "color": "#1f2430", "label": "P", "labelDx": -14, "labelDy": -8},
    {"x": 60, "y": -24, "style": "filled", "color": "#1f2430", "label": "Q", "labelDx": -16, "labelDy": 4}
  ],
  "caption": "Illustrative arc with P and Q 60 ft apart (the project uses 100 ft): slopes 0.8 and −1.6 match at both joints."
}
```

**1.**
- (a) Suppose the horizontal distance between $P$ and $Q$ is 100 ft. Write equations in $a$, $b$, and $c$ that will ensure that the track is smooth at the transition points.
- (b) Solve the equations in part (a) for $a$, $b$, and $c$ to find a formula for $f(x)$.
- (c) `[GRAPH]` Plot $L_1$, $f$, and $L_2$ to verify graphically that the transitions are smooth.
- (d) Find the difference in elevation between $P$ and $Q$.

**2.** The solution in Problem 1 might *look* smooth, but it might not *feel* smooth because the piecewise defined function [consisting of $L_1(x)$ for $x < 0$, $f(x)$ for $0 \leq x \leq 100$, and $L_2(x)$ for $x > 100$] doesn't have a continuous second derivative. So you decide to improve the design by using a quadratic function $q(x) = ax^2 + bx + c$ only on the interval $10 \leq x \leq 90$ and connecting it to the linear functions by means of two cubic functions:

$$g(x) = kx^3 + lx^2 + mx + n \qquad 0 \leq x < 10$$
$$h(x) = px^3 + qx^2 + rx + s \qquad 90 < x \leq 100$$

- (a) Write a system of equations in 11 unknowns that ensure that the functions and their first two derivatives agree at the transition points.
- (b) `[CAS]` Solve the equations in part (a) with a computer algebra system to find formulas for $q(x)$, $g(x)$, and $h(x)$.
- (c) Plot $L_1$, $g$, $q$, $h$, and $L_2$, and compare with the plot in Problem 1(c).

**Why the project matters.** "Smooth" has levels: matching values (continuity, $C^0$), matching slopes ($C^1$), matching curvature ($C^2$). A jump in the second derivative is a jump in acceleration — the jolt a rider feels. The same idea drives **cubic splines** (interpolation that is $C^2$ at every knot), which is how yield curves and volatility surfaces are fitted from discrete market quotes in quantitative finance.

---

*This closes Section 3.1 Exercises.*

**Priority gradient for a quant-prep pass:**

- **Highest value:**
  - **3–32** (differentiate) — the core drill of the section. Do at least 15, including all the "rewrite first" ones: **15, 20, 23, 24, 26, 27, 29, 30**, and the constants-in-disguise ones **4, 25**. Speed and accuracy here pay off in every later chapter.
  - **35, 36** (tangent *and* normal) — normal-line slope is the negative reciprocal; easy to get backwards.
  - **49, 50** (position → velocity → acceleration) — the motion template; 49(c) makes you solve $v = 0$ first.
  - **59, 60** (tangents through a point not on the curve) — the key modelling move: write the tangent at a general point $(a, f(a))$, then impose the extra condition. Recurs in optimization and in Newton's method.
  - **75** (choose $m, b$ to make a piecewise function differentiable) — matching value *and* slope at a junction; the same idea as the roller-coaster project and splines.
  - **77** (a limit that is secretly a derivative) — recognize $\frac{x^{1000} - 1}{x - 1}$ as a difference quotient.
- **High value (targeted):**
  - **51–57** (horizontal tangents / prescribed slopes) — set $f'(x) = m$ and solve; pick 51, 53, 55, 57.
  - **63, 64** — fitting a polynomial to derivative data, and a first differential equation (method of undetermined coefficients, Chapter 17 preview).
  - **65, 66, 71–74** — systems of equations from tangent conditions; pick three.
  - **1** — numerically brackets $e$ between 2.7 and 2.8.
- **Medium value (skim or pick):**
  - **43, 44, 39–42, 47, 48** — graph-based sanity checks of $f'$; valuable for visual intuition, but calculator-heavy.
  - **67–70** — differentiability of piecewise/absolute-value functions (review of Section 2.8 with faster tools).
  - **76, 78, 79, 80** — elegant geometry; 76 (constant-area triangle under $xy = c$) is a classic.
- **Skippable:**
  - **2** (concept), **61, 62** (re-derive what the text already proved) unless you want proof practice.

**Specific high-value items worth focus:**

- **Exercise 2(b)–(c)** ($e^x$ vs. $x^e$) is the single best check that you don't confuse the Power Rule (variable base) with the exponential rule (variable exponent): $\frac{d}{dx}(x^e) = ex^{e-1}$ but $\frac{d}{dx}(e^x) = e^x$. And exponentials eventually beat every power.
- **Exercise 64** is your first differential equation. The trick — guess a polynomial of the same degree as the right-hand side, substitute, match coefficients — is exactly how particular solutions are found later.
- **Exercise 76** shows a hidden invariant: every tangent to $xy = c$ cuts off a triangle with the axes whose area does not depend on the point of tangency (prove it, and find the area in terms of $c$). Invariants like this are what competition problems and interview brainteasers are made of.
- **Applied Project** — even if you skip the CAS part, do Problem 1: three conditions ($f(0) = 0$, $f'(0) = 0.8$, $f'(100) = -1.6$) give three equations in $a, b, c$.

---

**Section 3.1 is complete.** Three units:
- `ch03/01a_section_3.1_power_rule.md` — opener, constant and Power Rules, tangent and normal lines
- `ch03/01b_section_3.1_sum_rules_exponentials.md` — linearity rules, polynomials, exponentials and $e$
- `ch03/01c_exercises_3.1.md` (this file)

*End of Unit 3 of Section 3.1. Next: Section 3.2 — The Product and Quotient Rules.*
