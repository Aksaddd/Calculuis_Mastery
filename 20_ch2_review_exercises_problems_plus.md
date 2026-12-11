# Chapter 2 Review — Exercises 31–52 + Problems Plus

*Covers pp. 167–171 of the book (PDF pp. 195–199). The second half of the Chapter 2 Review Exercises (continuity, the IVT, tangent lines, rates of change, the derivative from the definition, and graphical differentiation), followed by Chapter 2 Problems Plus: Stewart's worked change-of-variable example and all 14 challenge problems, each with a short strategy note.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (None of the exercises in this range carries one: the Review and Problems Plus pages have no cyan boxes.)
- `[GRAPH]` — graphing calculator or software recommended (Stewart marks individual parts; the badge says which part).
- `[CAS]` — computer algebra system required. (None in this range.)

---

## Review Exercises 31–52

*Unit 1 ended with the piecewise-continuity Exercise 30. Exercises 31–52 move from continuity into the second half of the chapter: tangents, velocities, rates of change, and the derivative as a function.*

---

### Continuity on a domain (Exercises 31–32)

**31–32.** Show that each function is continuous on its domain. State the domain.

**31.** $h(x) = xe^{\sin x}$

**32.** $g(x) = \dfrac{\sqrt{x^2 - 9}}{x^2 - 2}$

*Strategy.* Do not use $\varepsilon$–$\delta$ here. Build each function out of pieces that Section 2.5 already certified as continuous on their domains (polynomials, root functions, trigonometric functions, exponentials: Theorem 7 of 2.5), then glue them with Theorem 4 (sums, products, quotients) and Theorem 9 (compositions). In 31 the composition $e^{\sin x}$ is continuous everywhere, so the domain is $\mathbb{R}$. In 32 the domain is the intersection of $\{x^2 - 9 \geq 0\}$ with $\{x^2 \neq 2\}$; since $\pm\sqrt 2$ already lie inside $(-3, 3)$, the second condition removes nothing extra, and the domain is $(-\infty, -3] \cup [3, \infty)$.

---

### Intermediate Value Theorem (Exercises 33–34)

**33–34.** Use the Intermediate Value Theorem to show that there is a root of the equation in the given interval.

**33.** $2x^3 + x^2 + 2 = 0, \quad (-2, -1)$

**34.** $e^{-x^2} = x, \quad (0, 1)$

*Strategy.* The IVT needs three ingredients and the write-up should name all three: (i) a function that is **continuous** on the closed interval, (ii) its values at the two endpoints, (iii) a target value $N = 0$ strictly between them. For 34 move everything to one side first: $f(x) = e^{-x^2} - x$, so $f(0) = 1 > 0$ and $f(1) = e^{-1} - 1 < 0$. This is exactly the logic of bisection root-finding, which every numerical library (and every implied-volatility solver in finance) starts from.

---

### Tangent lines (Exercises 35–36)

**35.**
- (a) Find the slope of the tangent line to the curve $y = 9 - 2x^2$ at the point $(2, 1)$.
- (b) Find an equation of this tangent line.

**36.** Find equations of the tangent lines to the curve
$$y = \frac{2}{1 - 3x}$$
at the points with $x$-coordinates $0$ and $-1$.

*Strategy.* Use Definition 1 or Equation 2 of Section 2.7, $m = \lim_{h \to 0}\dfrac{f(a + h) - f(a)}{h}$, where $f$ is the curve, $a$ the $x$-coordinate of the point of tangency and $h$ the horizontal step; then point-slope form $y - f(a) = m(x - a)$. In 36, combine the two fractions over a common denominator before cancelling the $h$.

---

### Average and instantaneous velocity (Exercise 37)

**37.** The displacement (in meters) of an object moving in a straight line is given by $s = 1 + 2t + \tfrac{1}{4}t^2$, where $t$ is measured in seconds.
- (a) Find the average velocity over each time period.
  - (i) $[1, 3]$ &nbsp; (ii) $[1, 2]$
  - (iii) $[1, 1.5]$ &nbsp; (iv) $[1, 1.1]$
- (b) Find the instantaneous velocity when $t = 1$.

*Strategy.* Average velocity over $[t_1, t_2]$ is $\dfrac{s(t_2) - s(t_1)}{t_2 - t_1}$ (change in position $s$ divided by elapsed time). Watch the four averages settle toward a number, then confirm it with the limit $\lim_{h \to 0}[s(1 + h) - s(1)]/h$. This exercise is a compressed rerun of the opening of Section 2.1.

---

### Boyle's Law (Exercise 38)

**38.** According to Boyle's Law, if the temperature of a confined gas is held fixed, then the product of the pressure $P$ and the volume $V$ is a constant. Suppose that, for a certain gas, $PV = 800$, where $P$ is measured in pounds per square inch and $V$ is measured in cubic inches.
- (a) Find the average rate of change of $P$ as $V$ increases from $200 \text{ in}^3$ to $250 \text{ in}^3$.
- (b) Express $V$ as a function of $P$ and show that the instantaneous rate of change of $V$ with respect to $P$ is inversely proportional to the square of $P$.

*Strategy.* In (a), $P = 800/V$, so compute $\Delta P/\Delta V$ with the two volumes; the units are (lb/in²) per in³ and the sign is negative (more room, less pressure). In (b), $V = 800/P$ and the derivative from the definition comes out as a constant over $P^2$: "inversely proportional to $P^2$" means exactly the form $k/P^2$ for some constant $k$.

---

### Derivative at a point, tangent line, and graph (Exercise 39)

**39.**
- (a) Use the definition of a derivative to find $f'(2)$, where $f(x) = x^3 - 2x$.
- (b) Find an equation of the tangent line to the curve $y = x^3 - 2x$ at the point $(2, 4)$.
- (c) `[GRAPH]` Illustrate part (b) by graphing the curve and the tangent line on the same screen.

*Strategy.* Expand $(2 + h)^3 - 2(2 + h) - 4$, every term without $h$ cancels, divide by $h$, and let $h \to 0$. A quick sanity check for (c): near $(2, 4)$ the line and the curve should be visually indistinguishable when you zoom in, which is the "local linearity" picture of Section 2.7.

---

### Recognizing a derivative inside a limit (Exercise 40)

**40.** Find a function $f$ and a number $a$ such that
$$\lim_{h \to 0}\frac{(2 + h)^6 - 64}{h} = f'(a)$$

*Strategy.* Match the shape $\dfrac{f(a + h) - f(a)}{h}$: what function evaluated at $2 + h$ gives $(2 + h)^6$, and is $64$ that same function evaluated at $2$? This reverse-reading skill is the same as Exercises 31–36 of Section 2.7, and it is how you will later spot derivatives hidden in limits (for example, $\lim_{h\to 0}(e^h - 1)/h$ in Section 3.1).

---

### Interpreting a derivative in context (Exercise 41)

**41.** The total cost of repaying a student loan at an interest rate of $r\%$ per year is $C = f(r)$.
- (a) What is the meaning of the derivative $f'(r)$? What are its units?
- (b) What does the statement $f'(10) = 1200$ mean?
- (c) Is $f'(r)$ always positive or does it change sign?

*Strategy.* Same template as Example 6 of Section 2.7: $f'(r)$ is a rate of change of cost with respect to interest rate, and its units are (units of $C$)/(units of $r$), so dollars per percentage point. For (b), translate into "roughly how much more does the loan cost if the rate goes from 10% to 11%". For (c), ask whether a higher rate could ever make repayment cheaper. In fixed-income language, $f'(r)$ is a cousin of **rate sensitivity** (duration measures exactly how a price responds to a change in rates).

---

### Graphical differentiation (Exercises 42–44)

**42–44.** Trace or copy the graph of the function. Then sketch a graph of its derivative directly beneath.

**42.** *[Graph: a curve that starts low and positive on the far left, rises slowly through the $y$-axis, reaches a single maximum a little to the right of the $y$-axis, and then falls steeply, crossing the $x$-axis and plunging downward at the right edge. No scale on either axis.]*

```plot
{
  "title": "Exercise 42 — representative curve",
  "width": 380, "height": 260,
  "xRange": [-2.5, 1], "yRange": [-1.5, 1.2],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "exp(x) - 0.25*exp(3*x)", "domain": [-2.5, 0.95], "color": "#c2185b", "width": 2.2}
  ],
  "caption": "One maximum (f′ = 0 there), increasing to its left (f′ > 0), decreasing ever faster to its right (f′ < 0 and plunging)."
}
```

**43.** *[Graph: an "M"-shaped curve symmetric about the $y$-axis: it comes up steeply from below on the left, reaches a maximum, dips to a positive local minimum on the $y$-axis, rises to a second maximum of the same height, then plunges steeply downward on the right.]*

```plot
{
  "title": "Exercise 43 — representative curve",
  "width": 380, "height": 260,
  "xRange": [-1.8, 1.8], "yRange": [-1, 2.5],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "-(x^4) + 2*x^2 + 1", "domain": [-1.62, 1.62], "color": "#c2185b", "width": 2.2}
  ],
  "caption": "Three horizontal tangents (two maxima, one minimum on the y-axis), so f′ has three zeros; f is even, so f′ is odd."
}
```

**44.** *[Graph: starting at the upper left, the curve falls to a deep minimum left of the $y$-axis, rises through the origin region to a small bump just right of the $y$-axis, dips slightly, then climbs to a sharp corner (a peak with a kink), after which it continues as a straight segment sloping downward to the right.]*

```plot
{
  "title": "Exercise 44 — representative curve",
  "width": 400, "height": 260,
  "xRange": [-1.2, 2.1], "yRange": [-1.5, 1.5],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"data": [[-1.1,0.6],[-1.0,0],[-0.9,-0.6],[-0.8,-1.0],[-0.7,-1.2],[-0.6,-1.25],[-0.5,-1.1],[-0.4,-0.8],[-0.3,-0.45],[-0.2,-0.1],[-0.1,0.2],[0,0.38],[0.1,0.42],[0.2,0.35],[0.3,0.27],[0.4,0.23],[0.6,0.23],[0.8,0.3],[1.0,0.45],[1.2,0.7],[1.4,1.05],[1.5,1.25],[2.0,0.75]], "mode": "line", "color": "#c2185b", "width": 2.2}
  ],
  "points": [{"x": 1.5, "y": 1.25, "style": "filled", "label": "corner"}],
  "caption": "At the corner f′ jumps from positive to the constant negative slope of the final segment: f′ is not defined there."
}
```

*Strategy.* Work in three passes, as in Example 1 of Section 2.8: (1) mark every horizontal tangent (zeros of $f'$); (2) mark the sign of $f'$ on each interval between them (rising means $f' > 0$); (3) judge steepness to place relative heights. In 44, the straight segment gives a horizontal piece of $f'$ and the corner gives a jump (an open gap) in $f'$.

---

### The derivative from the definition, plus domains (Exercises 45–46)

**45.**
- (a) If $f(x) = \sqrt{3 - 5x}$, use the definition of a derivative to find $f'(x)$.
- (b) Find the domains of $f$ and $f'$.
- (c) `[GRAPH]` Graph $f$ and $f'$ on a common screen. Compare the graphs to see whether your answer to part (a) is reasonable.

**46.**
- (a) Find the asymptotes of the graph of $f(x) = \dfrac{4 - x}{3 + x}$ and use them to sketch the graph.
- (b) Use your graph from part (a) to sketch the graph of $f'$.
- (c) Use the definition of a derivative to find $f'(x)$.
- (d) `[GRAPH]` Use a graphing device to graph $f'$ and compare with your sketch in part (b).

*Strategy.* In 45, rationalize the numerator: multiply $\sqrt{3 - 5(x + h)} - \sqrt{3 - 5x}$ by its conjugate so the $h$ appears as a factor. The domain of $f'$ loses the endpoint $x = 3/5$, where the tangent is vertical, the same phenomenon as $\sqrt{x}$ at $0$ in Section 2.8. In 46, the vertical asymptote comes from the zero of the denominator and the horizontal one from $\lim_{x\to\pm\infty}$ (divide top and bottom by $x$). Notice that $f$ is decreasing on each side of the asymptote, so your sketch of $f'$ should be negative everywhere.

---

### Where is $f$ not differentiable? (Exercise 47)

**47.** The graph of $f$ is shown. State, with reasons, the numbers at which $f$ is not differentiable.

*[Graph: $x$-axis marked at $-1, 0, 2, 4, 6$ with unit tick marks extending left to about $-6$. From the far left, an increasing arc crosses the $x$-axis near $-4.8$ and ends at an open circle above the axis at $x = -4$; a filled dot sits on the axis at $(-4, 0)$; a second branch starts at an open circle below the axis at $x = -4$ and rises through about $(-2, 0)$ to a sharp corner near $(-1, 1.9)$; the curve dips to a minimum at about $(0, 0.9)$, then climbs toward $+\infty$ as $x \to 2^-$ (vertical asymptote). To the right of $2$ it comes down from $+\infty$, crosses the axis near $2.6$, reaches a minimum near $(4, -2.1)$, rises to cross the axis at $x = 5$ with a vertical tangent, and levels off near $(6, 2.5)$.]*

```plot
{
  "title": "Exercise 47 — representative graph of f",
  "width": 520, "height": 320,
  "xRange": [-6.2, 6.5], "yRange": [-3, 4],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "1.3*sin(1.9*(x + 4.8))", "domain": [-5.9, -4], "color": "#c2185b", "width": 2.2},
    {"fn": "0.4667*(x + 4)^2 - 0.3333*(x + 4) - 1.2", "domain": [-4, -1], "color": "#c2185b", "width": 2.2},
    {"fn": "0.9 + x*x + 0.3*x*x/(2 - x)", "domain": [-1, 1.97], "color": "#c2185b", "width": 2.2},
    {"fn": "3.467/(x - 2) - 1.156 + 2.6*cbrt(x - 5)", "domain": [2.2, 6], "color": "#c2185b", "width": 2.2}
  ],
  "points": [
    {"x": -4, "y": 1.3, "style": "open"},
    {"x": -4, "y": -1.2, "style": "open"},
    {"x": -4, "y": 0, "style": "filled"}
  ],
  "lines": [
    {"type": "vertical", "x": 2, "color": "#888", "dash": "4 4"}
  ],
  "annotations": [
    {"x": -1, "y": 2.4, "text": "corner"},
    {"x": 5.2, "y": -0.6, "text": "vertical tangent"}
  ],
  "caption": "Jump at −4, corner at −1, infinite discontinuity at 2, vertical tangent at 5."
}
```

*Strategy.* Scan for the three failure modes of Section 2.8 (Figure 7 there): a **discontinuity** (differentiable implies continuous, so any break kills $f'$), a **corner** (left and right tangent slopes disagree), and a **vertical tangent** (slope $\to \pm\infty$). Each number you list should come with the name of the failure.

---

### Identify $f$, $f'$, $f''$ (Exercise 48)

**48.** `[GRAPH]` The figure shows the graphs of $f$, $f'$, and $f''$. Identify each curve, and explain your choices.

*[Graph: three curves over a symmetric $x$-range. Curve $a$ (magenta) is a smooth bell, positive everywhere, with its peak on the $y$-axis and tails decaying toward the $x$-axis. Curve $c$ (orange) is positive on the left with a hump just left of the origin, passes through the origin, and has a matching trough just to the right, decaying to 0 on both sides. Curve $b$ (blue) has small positive shoulders on both sides and a deep negative spike at $x = 0$.]*

```plot
{
  "title": "Exercise 48 — representative f, f′, f″",
  "width": 480, "height": 300,
  "xRange": [-5, 5], "yRange": [-2.3, 2.5],
  "xStep": 1, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "4/(2 + x*x)", "color": "#c2185b", "width": 2.2, "label": "a"},
    {"fn": "(24*x*x - 16)/(2 + x*x)^3", "color": "#1aa3d9", "width": 2, "label": "b"},
    {"fn": "-8*x/(2 + x*x)^2", "color": "#f08c1a", "width": 2, "label": "c"}
  ],
  "caption": "Representative curves with the shapes and labels of the book's figure (built from 4/(2 + x²) and its first two derivatives). Deciding which label is f, f′ and f″ is the exercise."
}
```

*Strategy.* Look for horizontal tangents: wherever one curve has a horizontal tangent, its derivative must cross zero. Curve $a$ peaks at $0$ and one of the others crosses zero at $0$; curve $c$ has two turning points, and the remaining curve must cross zero at exactly those two places. The function that "explains" both others goes on top of the chain.

---

### Estimating a derivative from a table (Exercise 49)

**49.** Let $C(t)$ be the total value of US currency (coins and banknotes) in circulation at time $t$. The table gives values of this function from 1980 to 2000, as of September 30, in billions of dollars. Interpret and estimate the value of $C'(1990)$.

| $t$ | 1980 | 1985 | 1990 | 1995 | 2000 |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $C(t)$ | 129.9 | 187.3 | 271.9 | 409.3 | 568.6 |

*Strategy.* This is Example 7 of Section 2.7 with new data. Compute the difference quotients $\dfrac{C(t) - C(1990)}{t - 1990}$ for the two neighbouring years (1985 and 1995) and average them; equivalently, use the symmetric quotient $\dfrac{C(1995) - C(1985)}{10}$. Units: billions of dollars per year.

---

### Reading derivatives off a real-world graph (Exercise 50)

**50.** The *total fertility rate* at time $t$, denoted by $F(t)$, is an estimate of the average number of children born to each woman (assuming that current birth rates remain constant). The graph of the total fertility rate in the United States shows the fluctuations from 1940 to 1990.
- (a) Estimate the values of $F'(1950)$, $F'(1965)$, and $F'(1987)$.
- (b) What are the meanings of these derivatives?
- (c) Can you suggest reasons for the values of these derivatives?

*[Graph: $y = F(t)$ for $1940 \leq t \leq 1990$, $y$-axis from 1.5 to 3.5 (with a break mark near the origin). Labels on the curve: "baby boom" over the rise from about 2.3 in 1940 to a peak of about 3.65 around 1957–1960; "baby bust" over the steep fall in the 1960s, with a brief shelf near 2.5 around 1970; the curve then drops to about 1.8 in the mid-1970s, stays nearly flat through the early 1980s, and rises to about 2.1 by 1990 ("baby boomlet").]*

```plot
{
  "title": "Exercise 50 — total fertility rate y = F(t) (values read from the graph)",
  "width": 520, "height": 300,
  "xRange": [1940, 1992], "yRange": [1.5, 3.8],
  "xStep": 10, "yStep": 0.5,
  "xLabel": "t", "yLabel": "y",
  "curves": [
    {"data": [[1940,2.3],[1943,2.42],[1945,2.5],[1947,2.75],[1950,3.0],[1953,3.3],[1955,3.5],[1958,3.6],[1960,3.63],[1962,3.45],[1964,3.1],[1966,2.7],[1968,2.52],[1970,2.5],[1972,2.2],[1974,1.9],[1976,1.78],[1978,1.82],[1980,1.84],[1982,1.83],[1985,1.86],[1987,1.88],[1989,2.0],[1990,2.07]], "mode": "line", "color": "#c2185b", "width": 2.2}
  ],
  "annotations": [
    {"x": 1951, "y": 3.6, "text": "baby boom"},
    {"x": 1970, "y": 2.85, "text": "baby bust"},
    {"x": 1983, "y": 2.2, "text": "baby boomlet"},
    {"x": 1946, "y": 2.0, "text": "y = F(t)"}
  ]
}
```

*Strategy.* At each year, lay a ruler along the curve and estimate the tangent slope as (rise in children per woman)/(run in years). Expect a clearly positive number in 1950, a large negative one in 1965 (the steepest part of the bust), and a small positive one in 1987. For (b), the units are children per woman per year. Demographic derivatives like these drive pension-fund and Social Security projections: the dependency ratio decades later is set by exactly these slopes.

---

### Squeeze in disguise (Exercise 51)

**51.** Suppose that $|f(x)| \leq g(x)$ for all $x$, where $\lim_{x \to a}g(x) = 0$. Find $\lim_{x \to a}f(x)$.

*Strategy.* Unpack the absolute value: $-g(x) \leq f(x) \leq g(x)$. Both outer functions go to the same limit, so the Squeeze Theorem (Section 2.3) finishes it. This is the general form of the trick used for $x^2\sin(1/x)$.

---

### Greatest-integer functions (Exercise 52)

**52.** Let $f(x) = [\![x]\!] + [\![-x]\!]$.
- (a) For what values of $a$ does $\lim_{x \to a}f(x)$ exist?
- (b) At what numbers is $f$ discontinuous?

*Strategy.* Test two cases separately: $x$ an integer $n$ (then $[\![n]\!] + [\![-n]\!] = 0$) and $x$ not an integer (write $x = n + \theta$ with $0 < \theta < 1$ and compute both brackets). You will find that $f$ is constant except at isolated points, which tells you that the limit exists everywhere but does not always equal the function value: a textbook **removable discontinuity** at each such point.

---

## Priority gradient for Review Exercises 31–52

**Highest value — your first pass:**

- **Exercise 33 or 34** — the IVT write-up. Do 34; moving everything to one side is the habit you need.
- **Exercise 39** — derivative from the definition, tangent line, and a graph check: the whole Section 2.7 pipeline in one problem.
- **Exercise 40** — reading a limit as a derivative. Short and high-yield.
- **Exercise 45** — conjugate trick inside the definition, plus the domain of $f'$ shrinking at a vertical tangent.
- **Exercise 47** — all three ways differentiability fails, on one graph.
- **Exercise 48** — identifying $f$, $f'$, $f''$: the best single test of graphical understanding in the chapter.

**Medium value:**

- **Exercises 31, 32** — continuity by building blocks; do 32 for the domain bookkeeping.
- **Exercises 35, 36, 37** — routine tangent and velocity computations; pick one.
- **Exercise 41 or 49** — interpreting derivatives with units.
- **Exercises 42–44** — graphical differentiation; do 44 (the corner) at least.
- **Exercise 46** — asymptotes plus the definition of the derivative for a rational function.
- **Exercise 52** — greatest-integer gymnastics and a removable discontinuity.

**Skim or skip:**

- **Exercise 38** — Boyle's Law; a short computation once you write $P = 800/V$.
- **Exercise 50** — qualitative slope reading; worthwhile only if you want more practice estimating from a graph.
- **Exercise 51** — immediate from the Squeeze Theorem.

**The must-do shortlist:** **34, 39, 40, 45, 47, 48.**

---

# Chapter 2 — Problems Plus

## Introducing something extra: a change of variable

In our discussion of the principles of problem solving we considered the problem-solving strategy of *introducing something extra* (see page 76, covered in the Chapter 1 Problems Plus unit). In the following example Stewart shows how this principle is sometimes useful when we evaluate limits. The idea is to **change the variable** — to introduce a new variable that is related to the original variable — in such a way as to make the problem simpler. Later, in Section 5.5, we will make much more extensive use of this general idea (the substitution rule for integrals is the same move).

### Example 1 — A cube-root limit by substitution

Evaluate
$$\lim_{x \to 0}\frac{\sqrt[3]{1 + cx} - 1}{x}$$
where $c$ is a nonzero constant.

***Solution.*** As it stands, this limit looks challenging. In Section 2.3 we evaluated several limits in which both numerator and denominator approached 0. There our strategy was to perform some sort of algebraic manipulation that led to a simplifying cancellation, but here it's not clear what kind of algebra is necessary. (Multiplying by a "conjugate" does not work directly for a cube root.)

So we introduce a new variable $t$ by the equation
$$t = \sqrt[3]{1 + cx}$$

We also need to express $x$ in terms of $t$, so we solve this equation:
$$t^3 = 1 + cx \qquad\qquad x = \frac{t^3 - 1}{c}$$

Notice that $x \to 0$ is equivalent to $t \to 1$ (because $t = \sqrt[3]{1 + cx}$ is continuous and equals $1$ at $x = 0$, and the relation is one-to-one). This allows us to convert the given limit into one involving the variable $t$:
$$\lim_{x \to 0}\frac{\sqrt[3]{1 + cx} - 1}{x} = \lim_{t \to 1}\frac{t - 1}{(t^3 - 1)/c} = \lim_{t \to 1}\frac{c(t - 1)}{t^3 - 1}$$

The change of variable allowed us to replace a relatively complicated limit by a simpler one of a type that we have seen before. Factoring the denominator as a difference of cubes, $t^3 - 1 = (t - 1)(t^2 + t + 1)$, we get
$$\lim_{t \to 1}\frac{c(t - 1)}{t^3 - 1} = \lim_{t \to 1}\frac{c(t - 1)}{(t - 1)(t^2 + t + 1)} = \lim_{t \to 1}\frac{c}{t^2 + t + 1} = \frac{c}{3}$$

The last step is direct substitution: $t^2 + t + 1 \to 1 + 1 + 1 = 3$, which is nonzero, so the Quotient Law applies. $\blacksquare$

**Why it works.** The obstacle was the cube root; the substitution moves the root out of the problem by making the root itself the variable. The new expression is a rational function, and rational $0/0$ limits always yield to factoring.

**A preview.** The answer $c/3$ is no accident. The limit is the derivative of $g(x) = (1 + cx)^{1/3}$ at $x = 0$ (with $g(0) = 1$), and in Chapter 3 the Chain Rule and Power Rule give $g'(0) = \tfrac{1}{3}(1 + 0)^{-2/3}\cdot c = c/3$ instantly. More generally $\lim_{x\to 0}\dfrac{(1 + cx)^{p} - 1}{x} = pc$, the first-order term of the binomial approximation $(1 + u)^p \approx 1 + pu$, which is how small percentage changes compound in finance (for example, $(1 + r)^n \approx 1 + nr$ for a small rate $r$, the linear approximation of Section 3.10).

---

The following problems are meant to test and challenge your problem-solving skills. Some of them require a considerable amount of time to think through, so don't be discouraged if you can't solve them right away. If you get stuck, you might find it helpful to refer to the discussion of the principles of problem solving on page 76.

*Each problem below is transcribed in full, followed by a short strategy note (not a solution).*

## Problems

### Limits that need a trick (Problems 1–3)

**1.** Evaluate $\displaystyle \lim_{x \to 1}\frac{\sqrt[3]{x} - 1}{\sqrt{x} - 1}$.

*Strategy.* Two different roots means neither conjugate works alone. Imitate Example 1 with a substitution that clears **both** roots at once: choose $t$ so that $x$ is a power of $t$ divisible by both 2 and 3 (think of the least common multiple of the root indices). Then factor two differences of powers.

**2.** Find numbers $a$ and $b$ such that $\displaystyle \lim_{x \to 0}\frac{\sqrt{ax + b} - 2}{x} = 1$.

*Strategy.* The denominator tends to 0, so for a finite limit the numerator must also tend to 0: that single observation pins down $b$. With $b$ known, rationalize (or recognize the expression as a derivative at 0) and set the result equal to 1 to find $a$.

**3.** Evaluate $\displaystyle \lim_{x \to 0}\frac{|2x - 1| - |2x + 1|}{x}$.

*Strategy.* Absolute values are piecewise linear; only the behaviour **near** $x = 0$ matters. For $x$ close to 0, decide the sign of $2x - 1$ and of $2x + 1$, drop the bars accordingly, and simplify before taking the limit.

### Limiting positions in geometry (Problem 4)

**4.** The figure shows a point $P$ on the parabola $y = x^2$ and the point $Q$ where the perpendicular bisector of $OP$ intersects the $y$-axis. As $P$ approaches the origin along the parabola, what happens to $Q$? Does it have a limiting position? If so, find it.

> **Figure for Problem 4 — Perpendicular bisector of a chord of $y = x^2$.** The parabola $y = x^2$ (magenta) opens upward with vertex at the origin $O$. A point $P$ lies on the right branch. The segment $OP$ (blue) is drawn, with two small cross-ticks marking equal halves. From the midpoint of $OP$, a perpendicular segment (orange, with a right-angle box) runs up and to the left to the point $Q$ on the positive $y$-axis, which sits above the height of $P$.

```plot
{
  "title": "Figure for Problem 4 — one position of P, with P = (0.8, 0.64)",
  "width": 400, "height": 320,
  "xRange": [-1.6, 1.6], "yRange": [-0.2, 2],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x*x", "domain": [-1.4, 1.4], "color": "#c2185b", "width": 2.2, "label": "y = x²"},
    {"data": [[0,0],[0.8,0.64]], "mode": "line", "color": "#1aa3d9", "width": 1.8},
    {"data": [[0.4,0.32],[0,0.82]], "mode": "line", "color": "#f08c1a", "width": 1.8}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "label": "O"},
    {"x": 0.8, "y": 0.64, "style": "filled", "label": "P"},
    {"x": 0.4, "y": 0.32, "style": "open", "label": "midpoint"},
    {"x": 0, "y": 0.82, "style": "filled", "label": "Q"}
  ],
  "caption": "Blue: the chord OP. Orange: its perpendicular bisector, from the midpoint of OP to Q on the y-axis. Track Q as P slides toward O."
}
```

*Strategy.* Name $P = (a, a^2)$ — introducing a parameter is the "something extra". Find the midpoint of $OP$, the slope of $OP$, the negative reciprocal slope, and the $y$-intercept of the bisector as a function of $a$. Then let $a \to 0$. Geometrically, the circle through $O$ centred at $Q$ and passing through $P$ is closing in on the circle that best fits the parabola at its vertex (the **osculating circle**, Section 13.3).

### Greatest-integer functions (Problems 5–6)

**5.** If $[\![x]\!]$ denotes the greatest integer function, find $\displaystyle \lim_{x \to \infty}\frac{x}{[\![x]\!]}$.

*Strategy.* Use the defining inequality $[\![x]\!] \leq x < [\![x]\!] + 1$, equivalently $x - 1 < [\![x]\!] \leq x$. Turn it into upper and lower bounds for $x/[\![x]\!]$ when $x$ is large and positive, and squeeze.

**6.** Sketch the region in the plane defined by each of the following equations.
- (a) $[\![x]\!]^2 + [\![y]\!]^2 = 1$
- (b) $[\![x]\!]^2 - [\![y]\!]^2 = 3$
- (c) $[\![x + y]\!]^2 = 1$
- (d) $[\![x]\!] + [\![y]\!] = 1$

*Strategy.* Replace $[\![x]\!]$ and $[\![y]\!]$ by integers $m$ and $n$ and first solve the **integer** equation (for example $m^2 + n^2 = 1$ has only four solutions). Each integer solution $(m, n)$ corresponds to the unit square $m \leq x < m + 1$, $n \leq y < n + 1$ (closed on the left and bottom edges, open on the right and top). In (c) the regions are diagonal strips between lines $x + y = k$.

### Continuity with a parameter (Problem 7)

**7.** Find all values of $a$ such that $f$ is continuous on $\mathbb{R}$:
$$f(x) = \begin{cases} x + 1 & \text{if } x \leq a \\ x^2 & \text{if } x > a \end{cases}$$

*Strategy.* Each piece is a polynomial, so the only danger is the junction $x = a$. Continuity there means the left value and the right limit agree: set $a + 1 = a^2$ and solve the quadratic.

### Fixed points (Problem 8)

**8.** A **fixed point** of a function $f$ is a number $c$ in its domain such that $f(c) = c$. (The function doesn't move $c$; it stays fixed.)
- (a) Sketch the graph of a continuous function with domain $[0, 1]$ whose range also lies in $[0, 1]$. Locate a fixed point of $f$.
- (b) Try to draw the graph of a continuous function with domain $[0, 1]$ and range in $[0, 1]$ that does *not* have a fixed point. What is the obstacle?
- (c) Use the Intermediate Value Theorem to prove that any continuous function with domain $[0, 1]$ and range a subset of $[0, 1]$ must have a fixed point.

*No figure in the book; the plot below is an illustration for part (a).*

```plot
{
  "title": "Problem 8 — a continuous map of [0, 1] into [0, 1] must cross y = x",
  "width": 340, "height": 340,
  "xRange": [0, 1], "yRange": [0, 1],
  "xStep": 0.25, "yStep": 0.25,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x", "color": "#888", "width": 1.5, "label": "y = x"},
    {"fn": "0.8 - 0.6*x + 0.3*sin(6*x)*x", "color": "#c2185b", "width": 2.2, "label": "y = f(x)"}
  ],
  "fills": [
    {"polygon": [[0,0],[1,0],[1,1],[0,1]], "color": "#1aa3d9", "opacity": 0.06}
  ],
  "caption": "The graph starts on or above the diagonal at x = 0 and ends on or below it at x = 1, so it must meet the diagonal."
}
```

*Strategy.* A fixed point is where the graph of $f$ meets the diagonal $y = x$. For (c) introduce the auxiliary function $g(x) = f(x) - x$, where $f$ is the given function and $x$ ranges over $[0, 1]$. Evaluate the signs of $g(0)$ and $g(1)$ using only $0 \leq f(x) \leq 1$, and apply the IVT. This is the one-dimensional case of the **Brouwer fixed-point theorem**, which underlies existence proofs for Nash equilibria and general economic equilibria.

### Limit Laws as algebra (Problem 9)

**9.** If $\lim_{x \to a}[f(x) + g(x)] = 2$ and $\lim_{x \to a}[f(x) - g(x)] = 1$, find $\lim_{x \to a}[f(x)g(x)]$.

*Strategy.* You are not told that $\lim f$ and $\lim g$ exist, so do not assume it: express $f$ and $g$ themselves as half-sums and half-differences of $f + g$ and $f - g$, which **do** have limits, and then use the Limit Laws. (Alternatively, use the identity $fg = \tfrac14[(f + g)^2 - (f - g)^2]$.)

### A moving triangle (Problem 10)

**10.**
- (a) The figure shows an isosceles triangle $ABC$ with $\angle B = \angle C$. The bisector of angle $B$ intersects the side $AC$ at the point $P$. Suppose that the base $BC$ remains fixed but the altitude $|AM|$ of the triangle approaches 0, so $A$ approaches the midpoint $M$ of $BC$. What happens to $P$ during this process? Does it have a limiting position? If so, find it.
- (b) Try to sketch the path traced out by $P$ during this process. Then find an equation of this curve and use this equation to sketch the curve.

> **Figure for Problem 10 — Isosceles triangle with an angle bisector.** Triangle $ABC$ (magenta sides) with horizontal base $BC$, apex $A$ directly above the midpoint $M$ of $BC$. The altitude $AM$ is drawn as a vertical segment (light blue). From $B$, the bisector of angle $B$ (light blue, with two small circles at $B$ marking the equal half-angles) runs up to the right and meets side $AC$ at the point $P$.

```plot
{
  "title": "Figure for Problem 10 — B = (−2, 0), C = (2, 0), A = (0, 3)",
  "width": 420, "height": 320,
  "xRange": [-2.5, 2.5], "yRange": [-0.5, 3.4],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "fills": [
    {"polygon": [[-2,0],[2,0],[0,3]], "color": "#c2185b", "opacity": 0.06}
  ],
  "curves": [
    {"data": [[-2,0],[2,0],[0,3],[-2,0]], "mode": "line", "color": "#c2185b", "width": 2.2},
    {"data": [[0,0],[0,3]], "mode": "line", "color": "#1aa3d9", "width": 1.5},
    {"data": [[-2,0],[0.948,1.578]], "mode": "line", "color": "#1aa3d9", "width": 1.5}
  ],
  "points": [
    {"x": 0, "y": 3, "style": "filled", "label": "A"},
    {"x": -2, "y": 0, "style": "filled", "label": "B"},
    {"x": 2, "y": 0, "style": "filled", "label": "C"},
    {"x": 0, "y": 0, "style": "filled", "label": "M"},
    {"x": 0.948, "y": 1.578, "style": "filled", "label": "P"}
  ],
  "caption": "Let the apex A slide down to M with B and C fixed and follow the point P."
}
```

*Strategy.* Put coordinates on it: $B = (-1, 0)$, $C = (1, 0)$, $A = (0, h)$, where $h = |AM|$ is the altitude. Let $\theta$ be the base angle, so the bisector from $B$ has slope $\tan(\theta/2)$, where $\tan\theta = h$. Intersect that line with line $AC$ to get $P$ in terms of $h$ (or $\theta$), then let $h \to 0$. For (b), eliminate the parameter between the two coordinates of $P$; a half-angle identity ($\tan\theta = 2\tan(\theta/2)/(1 - \tan^2(\theta/2))$) does the elimination.

### Antipodal temperatures (Problem 11)

**11.**
- (a) If we start from $0°$ latitude and proceed in a westerly direction, we can let $T(x)$ denote the temperature at the point $x$ at any given time. Assuming that $T$ is a continuous function of $x$, show that at any fixed time there are at least two diametrically opposite points on the equator that have exactly the same temperature.
- (b) Does the result in part (a) hold for points lying on any circle on the earth's surface?
- (c) Does the result in part (a) hold for barometric pressure and for altitude above sea level?

*Strategy.* Measure $x$ as distance (or angle) along the equator with circumference $2\pi R$ (where $R$ is the earth's radius), so the point opposite $x$ is $x + \pi R$. Define $f(x) = T(x) - T(x + \pi R)$ and compare $f(0)$ with $f(\pi R)$: they are negatives of each other. The IVT on $[0, \pi R]$ does the rest. For (b) and (c), ask what the argument actually used: only that the path is a closed loop and the quantity is continuous. (This is the one-dimensional Borsuk–Ulam theorem.)

### Proving a rule from the definition (Problem 12)

**12.** If $f$ is a differentiable function and $g(x) = xf(x)$, use the definition of a derivative to show that $g'(x) = xf'(x) + f(x)$.

*Strategy.* Write $g(x + h) - g(x) = (x + h)f(x + h) - xf(x)$ and **add and subtract** $xf(x + h)$ — the "something extra" — so the expression splits into one piece that becomes $xf'(x)$ and one that becomes $f(x)$. You need continuity of $f$ (from differentiability) for the second piece. This is the Product Rule of Section 3.2 in a special case.

### A functional equation (Problem 13)

**13.** Suppose $f$ is a function that satisfies the equation
$$f(x + y) = f(x) + f(y) + x^2y + xy^2$$
for all real numbers $x$ and $y$. Suppose also that
$$\lim_{x \to 0}\frac{f(x)}{x} = 1$$
- (a) Find $f(0)$.
- (b) Find $f'(0)$.
- (c) Find $f'(x)$.

*Strategy.* (a) Plug in the cheapest values: $x = y = 0$. (b) With $f(0)$ known, $f'(0) = \lim_{h\to 0}\dfrac{f(h) - f(0)}{h}$ is exactly the given limit. (c) In the difference quotient for $f'(x)$, use the functional equation with $y = h$ to rewrite $f(x + h)$, so that $f(x)$ cancels and the given limit appears again.

### A derivative trapped by a bound (Problem 14)

**14.** Suppose $f$ is a function with the property that $|f(x)| \leq x^2$ for all $x$. Show that $f(0) = 0$. Then show that $f'(0) = 0$.

*Strategy.* Put $x = 0$ into the inequality for the first claim. For the second, the difference quotient at 0 is $f(h)/h$; bound $|f(h)/h|$ using the hypothesis and squeeze (this is Exercise 51 of the Review applied to the difference quotient). Note that $f$ need not be continuous anywhere except $0$, yet it is differentiable at $0$.

---

## Priority gradient — which Problems Plus to actually do

These are harder than the Review Exercises: the Review checks whether you can apply each Chapter 2 idea on its own, while Problems Plus asks you to combine them and to invent the extra step. Budget 15–30 minutes per problem.

**Definitely do these (highest value):**

- **Problem 1** — substitution to clear two different roots; the direct sequel to Example 1.
- **Problem 2** — "the numerator must also go to 0" is an argument you will use constantly (L'Hospital-type reasoning in Section 4.4).
- **Problem 8** — fixed points via the IVT and the auxiliary function $f(x) - x$; the most important idea on the page.
- **Problem 12** — a first proof of (a case of) the Product Rule from the definition, with the add-and-subtract trick.
- **Problem 14** — squeezing a difference quotient.

**Good to do (medium value):**

- **Problems 3, 7, 9** — short, each turns on one clean observation.
- **Problem 4** — parameterize and take a limit; nice geometry.
- **Problem 11** — the antipodal-point argument; a memorable IVT application.
- **Problem 13** — functional equations, a favourite of competition and qualifying exams.

**Skippable unless you enjoy them:**

- **Problems 5, 6** — greatest-integer bookkeeping.
- **Problem 10** — the most computation-heavy; rewarding but long.

**If you do three and nothing else, make them 2, 8, and 12.**

---

*End of Unit 2 of the Chapter 2 Review, and of Chapter 2. Chapter 3 (Differentiation Rules) begins with Section 3.1, Derivatives of Polynomials and Exponential Functions.*
