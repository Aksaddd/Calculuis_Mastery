# Section 1.1 — Exercises

*Covers pp. 20–23 of the book (PDF pp. 48 bottom – 51). Full set: Exercises 1–70. Stewart groups them by technique; I preserve his groupings and numbering exactly, and every graph printed with an exercise is redrawn below it.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan in the book; homework hint available online.
- `[GRAPH]` — small tree icon next to the exercise number; a graphing calculator or graphing software is needed. (No exercise in Section 1.1 carries it.)
- `[CAS]` — computer algebra system required. (None in Section 1.1.)

**How this set is organized.** The exercises walk through the four representations of a function in the same order the section introduced them: reading a function off a **graph** (1–10), turning a **verbal** description into a sketch (11–18), working from a **table** of values (19–20), and manipulating **formulas**: evaluation, difference quotients, domains, piecewise definitions (21–50). Then come **modeling** problems that build a formula from a word problem (51–60), and finally **symmetry** (61–70). The difference quotients in 23–26 are the single most important drill here: they are exactly the expression whose limit becomes the derivative in Section 2.7.

---

## Reading a function from its graph (Exercises 1–2)

**1.** The graph of a function $f$ is given.
- (a) State the value of $f(-1)$.
- (b) Estimate the value of $f(2)$.
- (c) For what values of $x$ is $f(x) = 2$?
- (d) Estimate the values of $x$ such that $f(x) = 0$.
- (e) State the domain and range of $f$.
- (f) On what interval is $f$ increasing?

*[Graph: on a unit grid, a smooth curve that starts at the endpoint $(-3, 2)$, falls through the $x$-axis near $x \approx -2.5$ to a minimum at $(-1, -2)$, rises through the $x$-axis near $x \approx 0.3$, passes through $(1, 2)$, and levels off toward its right endpoint $(3, 3)$.]*

```plot
{
  "title": "Exercise 1 — the graph of f",
  "width": 420, "height": 320,
  "xRange": [-4, 4], "yRange": [-3, 4],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"data": [[-3,2],[-2.75,1],[-2.5,0.1],[-2.25,-0.6],[-2,-1.15],[-1.75,-1.55],[-1.5,-1.8],[-1.25,-1.95],[-1,-2],[-0.75,-1.95],[-0.5,-1.75],[-0.25,-1.45],[0,-1],[0.15,-0.6],[0.3,0],[0.5,0.75],[0.7,1.45],[0.85,1.8],[1,2],[1.25,2.35],[1.5,2.6],[1.75,2.75],[2,2.85],[2.25,2.92],[2.5,2.96],[2.75,2.99],[3,3]], "mode": "line", "color": "#24603a", "width": 2.2, "label": "y = f(x)"}
  ],
  "points": [
    {"x": -3, "y": 2, "style": "filled", "color": "#24603a"},
    {"x": 3, "y": 3, "style": "filled", "color": "#24603a"}
  ],
  "caption": "Read values on the grid: the curve's lowest point is (−1, −2), its endpoints are (−3, 2) and (3, 3)."
}
```

**2.** `[HINT]` The graphs of $f$ and $g$ are given.
- (a) State the values of $f(-4)$ and $g(3)$.
- (b) For what values of $x$ is $f(x) = g(x)$?
- (c) Estimate the solution of the equation $f(x) = -1$.
- (d) On what interval is $f$ decreasing?
- (e) State the domain and range of $f$.
- (f) State the domain and range of $g$.

*[Graph: two curves on a unit grid. $f$ (magenta) starts at $(-4, -2)$, rises through $(-2, 1)$ to a maximum at $(0, 3)$, then falls through $(2, 2)$ to its endpoint $(4, -1)$. $g$ (blue) starts at $(-4, 2.5)$, dips through $(-2, 1)$ to a shallow minimum near $(0, 0.5)$, then climbs through $(2, 2)$ to its endpoint $(3, 4)$. The curves cross at $x = -2$ and $x = 2$.]*

```plot
{
  "title": "Exercise 2 — the graphs of f and g",
  "width": 460, "height": 340,
  "xRange": [-5, 5], "yRange": [-3, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"data": [[-4,-2],[-3.75,-1.95],[-3.5,-1.75],[-3.25,-1.45],[-3,-1],[-2.5,0],[-2,1],[-1.5,1.9],[-1,2.5],[-0.5,2.88],[0,3],[0.5,2.95],[1,2.78],[1.5,2.45],[2,2],[2.5,1.5],[3,0.9],[3.5,0.05],[4,-1]], "mode": "line", "color": "#24603a", "width": 2.2, "label": "f"},
    {"data": [[-4,2.5],[-3.5,2.4],[-3,2],[-2.5,1.5],[-2,1],[-1.5,0.78],[-1,0.63],[-0.5,0.54],[0,0.5],[0.5,0.6],[1,0.9],[1.5,1.38],[2,2],[2.5,2.9],[3,4]], "mode": "line", "color": "#1f6fb2", "width": 2.2, "label": "g"}
  ],
  "points": [
    {"x": -2, "y": 1, "style": "filled", "color": "#1f2430"},
    {"x": 2, "y": 2, "style": "filled", "color": "#1f2430"}
  ],
  "caption": "The marked points are where the two graphs meet."
}
```

---

## Real-world graphs and verbal functions (Exercises 3–4)

**3.** Figure 1 was recorded by an instrument operated by the California Department of Mines and Geology at the University Hospital of the University of Southern California in Los Angeles. Use it to estimate the range of the vertical ground acceleration function at USC during the Northridge earthquake.

*(Figure 1 is the seismograph trace drawn in the Section 1.1 opener: acceleration $a$ in cm/s² against time $t$ in seconds, oscillating wildly between about $t = 5$ and $t = 30$ s. The tallest spike climbs above the $100$ gridline and the deepest troughs fall well below the $-50$ gridline, so read the extremes carefully; the range is the vertical extent of the whole trace.)*

**4.** In this section we discussed examples of ordinary, everyday functions: Population is a function of time, postage cost is a function of weight, water temperature is a function of time. Give three other examples of functions from everyday life that are described verbally. What can you say about the domain and range of each of your functions? If possible, sketch a rough graph of each function.

---

## The Vertical Line Test (Exercises 5–8)

**5–8.** Determine whether the curve is the graph of a function of $x$. If it is, state the domain and range of the function.

**5.** *[Graph: an S-shaped curve on a unit grid. It enters from $(-3, -2)$ nearly horizontally, swings right to about $(0.5, -0.5)$, back left through the origin to about $(-1, 1)$, then right again, flattening toward $(3, 2)$. Vertical lines near $x = 0$ cut it three times.]*

```plot
{
  "title": "Exercise 5",
  "width": 380, "height": 300,
  "xRange": [-3, 3], "yRange": [-3, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"data": [[-3,-2],[-2,-1.92],[-1,-1.78],[-0.3,-1.55],[0.2,-1.25],[0.45,-0.9],[0.5,-0.6],[0.4,-0.3],[0,0],[-0.5,0.4],[-0.9,0.75],[-1.1,1],[-0.95,1.25],[-0.4,1.48],[0.4,1.68],[1.4,1.85],[2.2,1.95],[3,2]], "mode": "line", "color": "#24603a", "width": 2.2}
  ],
  "lines": [
    {"type": "vertical", "x": -0.4, "color": "#888", "dash": "4 4"}
  ],
  "caption": "The dashed vertical line x = −0.4 meets the curve three times."
}
```

**6.** *[Graph: a curve from the closed endpoint $(-2, 1)$ falling to a minimum near $(-0.2, -1)$, rising through the $x$-axis near $x \approx 0.6$, through $(1, 1)$, to the closed endpoint $(2, 2)$.]*

```plot
{
  "title": "Exercise 6",
  "width": 380, "height": 300,
  "xRange": [-3, 3], "yRange": [-3, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"data": [[-2,1],[-1.6,0.42],[-1.2,-0.15],[-0.8,-0.6],[-0.5,-0.88],[-0.2,-1],[0,-0.95],[0.3,-0.6],[0.6,0],[0.8,0.58],[1,1],[1.3,1.45],[1.6,1.76],[2,2]], "mode": "line", "color": "#24603a", "width": 2.2}
  ],
  "points": [
    {"x": -2, "y": 1, "style": "filled", "color": "#24603a"},
    {"x": 2, "y": 2, "style": "filled", "color": "#24603a"}
  ]
}
```

**7.** *[Graph: two pieces. A short arc from the closed point $(-3, -3)$ up to the open point $(-2, -2)$; then a second arc from the closed point $(-2, -1)$ rising, concave down, to a maximum at about $(1.5, 3)$ and ending at the closed point $(2, 2.6)$ approximately.]*

```plot
{
  "title": "Exercise 7",
  "width": 380, "height": 320,
  "xRange": [-3.5, 3], "yRange": [-3.5, 3.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"piecewise": [
      {"fn": "x + 0.25*(x+3)*(-2-x)", "domain": [-3, -2], "endpoints": ["closed", "open"]}
    ], "color": "#24603a", "width": 2.2},
    {"data": [[-2,-1],[-1.75,-0.35],[-1.5,0.15],[-1.25,0.6],[-1,1],[-0.5,1.6],[0,2.05],[0.5,2.5],[1,2.82],[1.5,3],[1.75,2.92],[2,2.62]], "mode": "line", "color": "#24603a", "width": 2.2}
  ],
  "points": [
    {"x": -2, "y": -1, "style": "filled", "color": "#24603a"},
    {"x": 2, "y": 2.62, "style": "filled", "color": "#24603a"}
  ],
  "caption": "At x = −2 the open dot (−2, −2) is excluded and the solid dot (−2, −1) is included."
}
```

**8.** *[Graph: a staircase on a unit grid. Horizontal steps at heights $-3, -2, -1, 0, 1, 2$ over the intervals $[-3,-2], [-2,-1], \ldots, [2,3]$, joined by vertical risers at $x = -2, -1, 0, 1, 2$, with a final riser at $x = 3$ climbing to height 3.]*

```plot
{
  "title": "Exercise 8",
  "width": 380, "height": 320,
  "xRange": [-3.5, 3.5], "yRange": [-3.5, 3.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"data": [[-3,-3],[-2,-3],[-2,-2],[-1,-2],[-1,-1],[0,-1],[0,0],[1,0],[1,1],[2,1],[2,2],[3,2],[3,3]], "mode": "line", "color": "#24603a", "width": 2.2}
  ],
  "caption": "The risers are drawn as solid vertical segments — that is what the Vertical Line Test sees."
}
```

---

## Interpreting graphs of real-world functions (Exercises 9–10)

**9.** `[HINT]` The graph shown gives the weight of a certain person as a function of age. Describe in words how this person's weight varies over time. What do you think happened when this person was 30 years old?

*[Graph: weight (pounds, 0–200) against age (years, 0–70). Starts near 10 lb at birth, climbs slowly to about 50 lb at age 10, steeply to about 155 lb by age 22, creeps up to about 162 lb at age 29, then drops abruptly to about 125 lb between ages 30 and 34, jumps back to about 178 lb by age 36, and rises slowly to about 197 lb at age 65.]*

```plot
{
  "title": "Exercise 9 — weight as a function of age",
  "width": 460, "height": 300,
  "xRange": [0, 75], "yRange": [0, 220],
  "xStep": 10, "yStep": 50,
  "xLabel": "Age (years)", "yLabel": "Weight (lb)",
  "curves": [
    {"data": [[0,10],[3,22],[6,32],[10,45],[12,55],[14,72],[16,97],[18,122],[20,145],[22,156],[25,159],[28,161],[29.5,160],[30,140],[30.5,126],[32,124],[33.5,125],[34.5,135],[35,160],[36,176],[40,182],[45,186],[50,189],[55,192],[60,195],[65,197]], "mode": "line", "color": "#24603a", "width": 2.2}
  ],
  "annotations": [
    {"x": 32, "y": 105, "text": "age 30–34", "color": "#5b6477", "anchor": "middle"}
  ]
}
```

**10.** The graph shown gives a salesman's distance from his home as a function of time on a certain day. Describe in words what the graph indicates about his travels on this day.

*[Graph: distance from home (miles, no scale) against time of day from 8 AM to 7 PM. Leaves home at 8 AM, curving up to a first plateau by 9 AM; stays put 9–10 AM; drives steadily farther out until noon; stays put noon–1 PM; then the distance shrinks along a smooth dip, lowest around 3 PM, and grows again to the farthest point of the day at 5 PM; stays put 5–6 PM; then heads straight home, arriving at 7 PM.]*

```plot
{
  "title": "Exercise 10 — salesman's distance from home (time in hours on a 24-hour clock)",
  "width": 480, "height": 300,
  "xRange": [7.5, 19.5], "yRange": [0, 10],
  "xStep": 1, "yStep": 2,
  "xLabel": "Time (hours)", "yLabel": "Distance",
  "curves": [
    {"data": [[8,0],[8.25,0.3],[8.5,0.9],[8.75,1.8],[9,3.2],[10,3.2],[12,7.1],[13,7.1],[13.5,6.2],[14,5.5],[14.5,5],[15,4.75],[15.5,4.85],[16,5.3],[16.5,6.3],[16.8,7.6],[17,9],[18,9],[19,0]], "mode": "line", "color": "#24603a", "width": 2.2}
  ],
  "caption": "Flat stretches = stopped; rising = moving away from home; falling = moving toward home."
}
```

---

## Sketching graphs from verbal descriptions (Exercises 11–18)

**11.** `[HINT]` You put some ice cubes in a glass, fill the glass with cold water, and then let the glass sit on a table. Describe how the temperature of the water changes as time passes. Then sketch a rough graph of the temperature of the water as a function of the elapsed time.

**12.** Sketch a rough graph of the number of hours of daylight as a function of the time of year.

**13.** `[HINT]` Sketch a rough graph of the outdoor temperature as a function of time during a typical spring day.

**14.** Sketch a rough graph of the market value of a new car as a function of time for a period of 20 years. Assume the car is well maintained.

**15.** Sketch the graph of the amount of a particular brand of coffee sold by a store as a function of the price of the coffee.

**16.** You place a frozen pie in an oven and bake it for an hour. Then you take it out and let it cool before eating it. Describe how the temperature of the pie changes as time passes. Then sketch a rough graph of the temperature of the pie as a function of time.

**17.** A homeowner mows the lawn every Wednesday afternoon. Sketch a rough graph of the height of the grass as a function of time over the course of a four-week period.

**18.** An airplane takes off from an airport and lands an hour later at another airport, 400 miles away. If $t$ represents the time in minutes since the plane has left the terminal building, let $x(t)$ be the horizontal distance traveled and $y(t)$ be the altitude of the plane.
- (a) Sketch a possible graph of $x(t)$.
- (b) Sketch a possible graph of $y(t)$.
- (c) Sketch a possible graph of the ground speed.
- (d) Sketch a possible graph of the vertical velocity.

*Note on 18 (c)–(d).* Ground speed is the rate of change of $x(t)$ and vertical velocity is the rate of change of $y(t)$. You are sketching derivatives by eye before derivatives exist: steep stretches of $x(t)$ mean large ground speed, flat stretches mean zero. This is exactly the "graph of $f'$ from the graph of $f$" skill of Section 2.8.

---

## Functions given by tables (Exercises 19–20)

**19.** The number $N$ (in millions) of cellular phone subscribers worldwide is shown in the table. (Midyear estimates are given.)

| $t$ | 1990 | 1992 | 1994 | 1996 | 1998 | 2000 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $N$ | 11 | 26 | 60 | 160 | 340 | 650 |

- (a) Use the data to sketch a rough graph of $N$ as a function of $t$.
- (b) Use your graph to estimate the number of cell-phone subscribers at midyear in 1995 and 1999.

**20.** Temperature readings $T$ (in °F) were recorded every two hours from midnight to 2:00 PM in Dallas on June 2, 2001. The time $t$ was measured in hours from midnight.

| $t$ | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $T$ | 73 | 73 | 70 | 69 | 72 | 81 | 88 | 91 |

- (a) Use the readings to sketch a rough graph of $T$ as a function of $t$.
- (b) Use your graph to estimate the temperature at 11:00 AM.

*Note on 19–20.* Reading a value between table entries from a sketched curve is **interpolation**. In 19 the data grow by a roughly constant *factor* every two years, so a straight-line guess between 1994 and 1996 overestimates 1995; the curve bends upward. That observation is the seed of exponential models in Section 1.5, and the same reasoning sits under interpolating yield curves or growth series in finance.

---

## Evaluating functions (Exercises 21–22)

**21.** If $f(x) = 3x^2 - x + 2$, find $f(2)$, $f(-2)$, $f(a)$, $f(-a)$, $f(a + 1)$, $2f(a)$, $f(2a)$, $f(a^2)$, $[f(a)]^2$, and $f(a + h)$.

**22.** A spherical balloon with radius $r$ inches has volume $V(r) = \frac{4}{3}\pi r^3$. Find a function that represents the amount of air required to inflate the balloon from a radius of $r$ inches to a radius of $r + 1$ inches.

*Trap in 21.* $2f(a)$, $f(2a)$, $f(a^2)$ and $[f(a)]^2$ are four different things. Doubling the *output*, doubling the *input*, squaring the input and squaring the output give four different polynomials in $a$. The habit to build: substitute the whole input expression, in parentheses, everywhere $x$ appears.

---

## Difference quotients (Exercises 23–26)

**23–26.** Evaluate the difference quotient for the given function. Simplify your answer.

**23.** `[HINT]` $f(x) = 4 + 3x - x^2$, $\quad \dfrac{f(3 + h) - f(3)}{h}$

**24.** $f(x) = x^3$, $\quad \dfrac{f(a + h) - f(a)}{h}$

**25.** $f(x) = \dfrac{1}{x}$, $\quad \dfrac{f(x) - f(a)}{x - a}$

**26.** $f(x) = \dfrac{x + 3}{x + 1}$, $\quad \dfrac{f(x) - f(1)}{x - 1}$

*Why these matter.* Each quotient is the slope of the secant line through two points of the graph (Example 3 of this section). "Simplify" means: cancel the factor $h$ (or $x - a$) that makes the expression $0/0$ when the two points merge. Once it is cancelled, setting $h = 0$ is legitimate, and what you get is the slope of the tangent line, the derivative of Section 2.7. Exercise 24 gives $3a^2 + 3ah + h^2$, which tends to $3a^2$; Exercise 25 gives $-1/(ax)$, which tends to $-1/a^2$. Doing these four carefully now saves effort in Chapter 2.

---

## Domains of formulas (Exercises 27–32)

**27–31.** Find the domain of the function.

**27.** $f(x) = \dfrac{x}{3x - 1}$

**28.** $f(x) = \dfrac{5x + 4}{x^2 + 3x + 2}$

**29.** $f(t) = \sqrt{t} + \sqrt[3]{t}$

**30.** $g(u) = \sqrt{u} + \sqrt{4 - u}$

**31.** `[HINT]` $h(x) = \dfrac{1}{\sqrt[4]{x^2 - 5x}}$

**32.** Find the domain and range and sketch the graph of the function $h(x) = \sqrt{4 - x^2}$.

*The three rules for domains* (Example 6 of this section): exclude zeros of denominators; require the inside of an **even** root to be $\geq 0$ (strictly $> 0$ if the root is also in a denominator, as in 31); odd roots (like $\sqrt[3]{t}$ in 29) impose no restriction. When two restrictions apply (as in 30), the domain is their intersection.

---

## Domain and graph, including piecewise functions (Exercises 33–44)

**33–44.** Find the domain and sketch the graph of the function.

**33.** $f(x) = 5$

**34.** $F(x) = \frac{1}{2}(x + 3)$

**35.** $f(t) = t^2 - 6t$

**36.** $H(t) = \dfrac{4 - t^2}{2 - t}$

**37.** $g(x) = \sqrt{x - 5}$

**38.** $F(x) = |2x + 1|$

**39.** `[HINT]` $G(x) = \dfrac{3x + |x|}{x}$

**40.** $g(x) = \dfrac{|x|}{x^2}$

**41.** $f(x) = \begin{cases} x + 2 & \text{if } x < 0 \\ 1 - x & \text{if } x \geq 0 \end{cases}$

**42.** $f(x) = \begin{cases} 3 - \frac{1}{2}x & \text{if } x \leq 2 \\ 2x - 5 & \text{if } x > 2 \end{cases}$

**43.** `[HINT]` $f(x) = \begin{cases} x + 2 & \text{if } x \leq -1 \\ x^2 & \text{if } x > -1 \end{cases}$

**44.** $f(x) = \begin{cases} x + 9 & \text{if } x < -3 \\ -2x & \text{if } |x| \leq 3 \\ -6 & \text{if } x > 3 \end{cases}$

*Traps.* In 36, $\frac{4 - t^2}{2 - t} = 2 + t$ **only for $t \neq 2$**: the graph is a line with a hole at $(2, 4)$. That "simplify but remember the hole" move is exactly the factoring trick for limits in Section 2.3. In 39 and 40, split into $x > 0$ and $x < 0$ and replace $|x|$ by $x$ or $-x$ (Example 8's definition of absolute value). For the piecewise functions, mark each break point with a solid dot on the piece whose condition includes equality and an open dot on the other, as in Example 7.

---

## Formulas from graphs and curves (Exercises 45–50)

**45–50.** Find an expression for the function whose graph is the given curve.

**45.** The line segment joining the points $(1, -3)$ and $(5, 7)$

**46.** The line segment joining the points $(-5, 10)$ and $(7, -10)$

**47.** `[HINT]` The bottom half of the parabola $x + (y - 1)^2 = 0$

**48.** The top half of the circle $x^2 + (y - 2)^2 = 4$

**49.** *[Graph: on a unit grid, a line segment from $(0, 3)$ down to $(3, 0)$, then a steeper segment from $(3, 0)$ up to $(5, 4)$: a lopsided V.]*

```plot
{
  "title": "Exercise 49",
  "width": 380, "height": 300,
  "xRange": [-2, 6], "yRange": [-1, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"data": [[0,3],[3,0],[5,4]], "mode": "line", "color": "#24603a", "width": 2.2}
  ]
}
```

**50.** *[Graph: on a unit grid, a segment from $(-4, 3)$ down to $(-2, 0)$, then the upper semicircle of radius 2 centered at the origin from $(-2, 0)$ over $(0, 2)$ to $(2, 0)$, then a segment from $(2, 0)$ up to $(4, 3)$.]*

```plot
{
  "title": "Exercise 50",
  "width": 420, "height": 280,
  "xRange": [-4.5, 4.5], "yRange": [-1, 4],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "-1.5*x - 3", "domain": [-4, -2], "color": "#24603a", "width": 2.2},
    {"fn": "sqrt(max(0, 4 - x*x))", "domain": [-2, 2], "color": "#24603a", "width": 2.2},
    {"fn": "1.5*x - 3", "domain": [2, 4], "color": "#24603a", "width": 2.2}
  ]
}
```

*Method for 47–48.* Solve the equation for $y$; the $\pm$ from the square root picks out the two halves, and "top half" or "bottom half" tells you which sign to keep. This is the same move as Figure 14 (the sideways parabola $x = y^2$ split into $y = \sqrt{x}$ and $y = -\sqrt{x}$). For 49–50, write one formula per straight or circular piece and attach its $x$-interval.

---

## Modeling: a formula from a word problem (Exercises 51–57)

**51–55.** Find a formula for the described function and state its domain.

**51.** A rectangle has perimeter 20 m. Express the area of the rectangle as a function of the length of one of its sides.

**52.** A rectangle has area 16 m². Express the perimeter of the rectangle as a function of the length of one of its sides.

**53.** Express the area of an equilateral triangle as a function of the length of a side.

**54.** Express the surface area of a cube as a function of its volume.

**55.** `[HINT]` An open rectangular box with volume 2 m³ has a square base. Express the surface area of the box as a function of the length of a side of the base.

**56.** A Norman window has the shape of a rectangle surmounted by a semicircle. If the perimeter of the window is 30 ft, express the area $A$ of the window as a function of the width $x$ of the window.

*[Photo: a tall arched window (© Catherine Karnow): a rectangular lower part with mullions, topped by a semicircular fanlight whose diameter equals the window's width. A dimension line under the window marks the width $x$.]*

**57.** A box with an open top is to be constructed from a rectangular piece of cardboard with dimensions 12 in. by 20 in. by cutting out equal squares of side $x$ at each corner and then folding up the sides as in the figure. Express the volume $V$ of the box as a function of $x$.

*[Figure: left, the flat 20 in. × 12 in. sheet (shaded) with an $x$-by-$x$ square removed from each corner, every cut edge labeled $x$; right, a perspective sketch of the resulting open box after the four flaps are folded up.]*

```plot
{
  "title": "Exercise 57 — the flat cardboard (drawn with x = 2)",
  "width": 460, "height": 300,
  "xRange": [-1, 21], "yRange": [-1, 13],
  "xStep": 2, "yStep": 2,
  "xLabel": "in.", "yLabel": "in.",
  "fills": [
    {"polygon": [[2,0],[18,0],[18,2],[20,2],[20,10],[18,10],[18,12],[2,12],[2,10],[0,10],[0,2],[2,2]], "color": "#e8a33d", "opacity": 0.35}
  ],
  "curves": [
    {"data": [[2,0],[18,0],[18,2],[20,2],[20,10],[18,10],[18,12],[2,12],[2,10],[0,10],[0,2],[2,2],[2,0]], "mode": "line", "color": "#1f2430", "width": 1.5},
    {"data": [[2,2],[18,2],[18,10],[2,10],[2,2]], "mode": "line", "color": "#888", "width": 1}
  ],
  "annotations": [
    {"x": 10, "y": 6, "text": "base: (20 − 2x) by (12 − 2x)", "color": "#5b6477", "anchor": "middle"},
    {"x": 1, "y": 1, "text": "x", "color": "#24603a", "anchor": "middle"},
    {"x": 19, "y": 11, "text": "x", "color": "#24603a", "anchor": "middle"}
  ],
  "caption": "The thin inner rectangle marks the fold lines; the four flaps outside it become the walls of height x."
}
```

*Modeling template for 51–57.* (1) Name the variable the problem asks for (the side, the width, the cut). (2) Write the target quantity with every dimension you need. (3) Use the constraint (fixed perimeter, area, volume) to eliminate the extra dimension. (4) State the domain from the *physical* meaning, not just the algebra: in 57 the cut must satisfy $0 < x < 6$, because $12 - 2x$ must stay positive. These are the setups for the optimization problems of Section 4.7, where you will maximize the very functions built here.

---

## Step functions (Exercises 58–60)

**58.** A taxi company charges two dollars for the first mile (or part of a mile) and 20 cents for each succeeding tenth of a mile (or part). Express the cost $C$ (in dollars) of a ride as a function of the distance $x$ traveled (in miles) for $0 < x < 2$, and sketch the graph of this function.

**59.** `[HINT]` In a certain country, income tax is assessed as follows. There is no tax on income up to \$10,000. Any income over \$10,000 is taxed at a rate of 10%, up to an income of \$20,000. Any income over \$20,000 is taxed at 15%.
- (a) Sketch the graph of the tax rate $R$ as a function of the income $I$.
- (b) How much tax is assessed on an income of \$14,000? On \$26,000?
- (c) Sketch the graph of the total assessed tax $T$ as a function of the income $I$.

**60.** The functions in Example 10 and Exercises 58 and 59(a) are called *step functions* because their graphs look like stairs. Give two other examples of step functions that arise in everyday life.

*Connection.* Exercise 59 is a marginal tax schedule: the **rate** $R(I)$ is a step function, while the **total tax** $T(I)$ is continuous and piecewise linear, with slope equal to the current rate. $T$ is built by accumulating $R$, an early glimpse of the relationship between a function and its rate of change (the derivative of Chapter 2, the integral of Chapter 5).

---

## Even and odd functions (Exercises 61–70)

**61–62.** Graphs of $f$ and $g$ are shown. Decide whether each function is even, odd, or neither. Explain your reasoning.

**61.** *[Graph: $g$ (magenta) is a W-shaped curve lying entirely above the $x$-axis, with a local maximum on the $y$-axis and two equal minima placed symmetrically on either side. $f$ (blue) passes through the origin, comes down from the upper left to a minimum left of the $y$-axis, rises through the origin to a maximum right of the $y$-axis (mirror-image height), then plunges to the lower right.]*

```plot
{
  "title": "Exercise 61",
  "width": 400, "height": 320,
  "xRange": [-2.2, 2.2], "yRange": [-3, 4],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x*x*x*x - 1.6*x*x + 3", "domain": [-1.6, 1.6], "color": "#24603a", "width": 2.2, "label": "g"},
    {"fn": "2*x - x*x*x", "domain": [-2.1, 2.1], "color": "#1f6fb2", "width": 2.2, "label": "f"}
  ]
}
```

**62.** *[Graph: $f$ (magenta) is a wave lying above the $x$-axis, rising from the lower left to a maximum left of the $y$-axis, falling to a minimum right of the $y$-axis, then rising steeply on the right; its left and right halves are not mirror images. $g$ (blue) is a gentle wave entirely below the $x$-axis with a local minimum on the $y$-axis and identical humps on either side.]*

```plot
{
  "title": "Exercise 62",
  "width": 420, "height": 320,
  "xRange": [-2.4, 2.4], "yRange": [-3, 3.2],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "1.75 + 0.28*(x*x*x - 3*x)", "domain": [-2.2, 2.2], "color": "#24603a", "width": 2.2, "label": "f"},
    {"fn": "-2 - 0.35*cos(2.856*x)", "domain": [-2.2, 2.2], "color": "#1f6fb2", "width": 2.2, "label": "g"}
  ]
}
```

**63.**
- (a) If the point $(5, 3)$ is on the graph of an even function, what other point must also be on the graph?
- (b) If the point $(5, 3)$ is on the graph of an odd function, what other point must also be on the graph?

**64.** A function $f$ has domain $[-5, 5]$ and a portion of its graph is shown.
- (a) Complete the graph of $f$ if it is known that $f$ is even.
- (b) Complete the graph of $f$ if it is known that $f$ is odd.

*[Graph: only the part of $f$ for $0 \leq x \leq 5$ is drawn: from the origin it rises steeply to a local maximum near $x \approx 1.8$, dips to a shallow local minimum near $x \approx 3.5$, then climbs to its highest point at $x = 5$. The left half, $-5 \leq x < 0$, is blank.]*

```plot
{
  "title": "Exercise 64 — the given half of f",
  "width": 440, "height": 280,
  "xRange": [-6, 6], "yRange": [-5.5, 5.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"data": [[0,0],[0.15,0.75],[0.35,1.45],[0.6,2.1],[0.9,2.6],[1.2,2.95],[1.5,3.15],[1.8,3.22],[2.2,3.15],[2.6,3.0],[3.0,2.88],[3.4,2.85],[3.8,2.95],[4.2,3.25],[4.6,3.85],[5,4.8]], "mode": "line", "color": "#24603a", "width": 2.2}
  ],
  "lines": [
    {"type": "vertical", "x": -5, "color": "#aaa", "dash": "4 4"},
    {"type": "vertical", "x": 5, "color": "#aaa", "dash": "4 4"}
  ],
  "caption": "The dashed lines mark the ends of the domain [−5, 5]; the left half is yours to complete."
}
```

**65–70.** Determine whether $f$ is even, odd, or neither. If you have a graphing calculator, use it to check your answer visually.

**65.** $f(x) = \dfrac{x}{x^2 + 1}$

**66.** $f(x) = \dfrac{x^2}{x^4 + 1}$

**67.** $f(x) = \dfrac{x}{x + 1}$

**68.** $f(x) = x\,|x|$

**69.** $f(x) = 1 + 3x^2 - x^4$

**70.** $f(x) = 1 + 3x^3 - x^5$

*Procedure for 65–70.* Compute $f(-x)$ and simplify. If it equals $f(x)$, $f$ is even; if it equals $-f(x)$, odd; if it is neither, check by trying one number, e.g. $x = 1$, since one counterexample proves "neither". Two traps: in 67 the domain itself ($x \neq -1$) is not symmetric, so $f$ cannot be even or odd; in 70 the constant $1$ spoils oddness even though every other term is odd (an odd function defined at $0$ must satisfy $f(0) = 0$). Symmetry matters later: odd integrands over symmetric intervals integrate to zero (Section 5.5), which is why the mean of a symmetric distribution, centered at zero, vanishes.

---

*This closes Section 1.1 Exercises.*

**Priority gradient for a quant-prep pass:**

- **Highest value:**
  - **23–26** (difference quotients): the algebraic core of the derivative. Do all four and simplify until the troublesome $h$ or $x - a$ cancels.
  - **21** (evaluate $f$ at expressions): the substitution discipline behind every later computation; the $2f(a)$ / $f(2a)$ / $f(a^2)$ / $[f(a)]^2$ distinctions catch many people.
  - **27–31** (domains): five quick drills on denominators and even roots; 31 combines both.
  - **51–57** (modeling): building a one-variable function from a constraint is step one of every optimization problem. 55 and 57 are the classic templates.
- **High value (targeted):**
  - **36, 39, 40, 43** (holes, absolute values, piecewise): these are the functions whose limits are interesting in Chapter 2.
  - **59** (tax schedule): rate versus cumulative total, a direct finance analogue of derivative versus function.
  - **65–70** (even/odd): fast, and the symmetry pays off in integration and probability.
  - **2, 10** (reading graphs): describing behavior from a picture, as you will with charts of prices or P&L.
- **Medium value (skim or pick):**
  - **1, 5–8** (Vertical Line Test, domain and range from a graph): pick two; 7 and 8 are the instructive ones.
  - **45–50** (formulas from curves): do 47 or 48 and one of 49–50.
  - **19–20** (tables): interpolation by eye.
- **Skippable:**
  - **3, 4, 11–17** (verbal sketches): useful for intuition, no computation; read and sketch mentally.
  - **33–35, 37, 38** (basic graphs): routine unless the shapes are not yet automatic.

**Specific high-value items worth focus:**

- **Exercise 24** gives $\frac{(a+h)^3 - a^3}{h} = 3a^2 + 3ah + h^2$. Remember it: it is the derivative of $x^3$ in disguise and reappears in Section 2.7.
- **Exercise 25** is the template for difference quotients of rational functions: combine over a common denominator, then factor out $x - a$ (here the result is $-\frac{1}{ax}$).
- **Exercise 57** gives $V(x) = x(20 - 2x)(12 - 2x)$ on $0 < x < 6$. Keep it: Section 4.7 asks for the cut that maximizes this volume.
- **Exercise 64** is the cleanest visual test of symmetry: an even completion reflects the given half across the $y$-axis; an odd completion rotates it $180^\circ$ about the origin.

---

*End of Section 1.1. The next unit begins Section 1.2, Mathematical Models: A Catalog of Essential Functions.*
