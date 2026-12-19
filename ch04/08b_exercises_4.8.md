# Section 4.8 — Exercises

*Covers pp. 338–340 of the book (PDF pp. 366–368). Full set: Exercises 1–42. Stewart groups them by task (reading graphs, a few hand steps, high-accuracy roots, all roots of an equation, failures of the method, optimization, applications); I keep his groupings and numbering. The instructions are restated in my own words; every equation, number and badge is Stewart's.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Reading Newton's method off a graph (Exercises 1–4)

**1.** The graph below is of a function $f$. Newton's method is used to approximate the root $r$ of $f(x) = 0$, starting from $x_1 = 1$.
(a) Sketch the tangent lines that produce $x_2$ and $x_3$, and estimate the values of $x_2$ and $x_3$.
(b) Would starting at $x_1 = 5$ be better? Explain.

> **Figure for Exercises 1–2.** On a unit grid ($0 \le x \le 11$, $-1 \le y \le 6$), a curve comes down steeply from about $(0.7, 6)$, crosses the $x$-axis at $r \approx 3.2$, bottoms out a little below the axis around $x \approx 5.5$, crosses back up at $s \approx 7$, and then rises and levels off near $y \approx 4.7$ at $x = 11$. The tick marked 1 on each axis sets the scale.

```plot
{ "title": "Exercises 1–2 — the graph of f", "width": 480, "height": 320,
  "xRange": [0, 11], "yRange": [-1, 6], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0.7,6],[1,4.9],[1.5,3.5],[2,2.3],[2.5,1.3],[3,0.45],[3.2,0],[3.6,-0.25],[4,-0.45],[4.5,-0.6],[5,-0.66],[5.5,-0.67],[6,-0.6],[6.5,-0.35],[7,0],[7.5,0.8],[8,1.6],[8.5,2.4],[9,3.0],[9.5,3.6],[10,4.05],[10.5,4.4],[11,4.7]], "mode": "line"}],
  "points": [{"x": 3.2, "y": 0, "label": "r"}, {"x": 7, "y": 0, "label": "s"}] }
```

**2.** Repeat Exercise 1(a), this time with $x_1 = 9$ as the starting value for the root $s$.

**3.** The line $y = 5x - 4$ is tangent to $y = f(x)$ at $x = 3$. Newton's method is applied to $f(x) = 0$ with $x_1 = 3$. What is $x_2$?

**4.** `[HINT]` Using the graph below, decide graphically what Newton's method does from each starting value:
(a) $x_1 = 0$  (b) $x_1 = 1$  (c) $x_1 = 3$  (d) $x_1 = 4$  (e) $x_1 = 5$

> **Figure for Exercise 4.** A curve that creeps along just above the $x$-axis far to the left, rises to a local maximum at $x = 1$, falls through the axis near $x = 2$, reaches a local minimum near $x = 4$, climbs back through the axis near $x = 6$ and then rises steeply. Ticks at $x = 1, 3, 5$.

```plot
{ "title": "Exercise 4 — the graph", "width": 480, "height": 300,
  "xRange": [-3, 7.5], "yRange": [-2.2, 3], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[-3,0.15],[-2,0.25],[-1,0.45],[-0.5,0.65],[0,1.0],[0.5,1.5],[1,1.8],[1.5,1.3],[2,0],[2.5,-0.8],[3,-1.3],[3.5,-1.58],[4,-1.65],[4.5,-1.5],[5,-1.1],[5.5,-0.6],[6,0],[6.5,0.9],[7,2.1],[7.3,3.0]], "mode": "line"}] }
```

---

## A few steps by hand (Exercises 5–10)

**5–8.** Starting from the given $x_1$, apply Newton's method to get the third approximation $x_3$ to the root of the equation. (Four decimal places.)

**5.** $x^3 + 2x - 4 = 0, \quad x_1 = 1$

**6.** $\tfrac13 x^3 + \tfrac12 x^2 + 3 = 0, \quad x_1 = -3$

**7.** $x^5 - x - 1 = 0, \quad x_1 = 1$

**8.** $x^5 + 2 = 0, \quad x_1 = -1$

**9.** `[GRAPH]` Starting from $x_1 = -1$, find the second approximation $x_2$ to the root of $x^3 + x + 3 = 0$. Graph the function together with its tangent line at $(-1, 1)$ to show how the step works.

**10.** `[GRAPH]` Starting from $x_1 = 1$, find the second approximation $x_2$ to the root of $x^4 - x - 1 = 0$. Graph the function together with its tangent line at $(1, -1)$ to show how the step works.

---

## Approximating numbers (Exercises 11–12)

**11–12.** Use Newton's method to approximate the number to eight decimal places.

**11.** $\sqrt[5]{20}$

**12.** $\sqrt[100]{100}$

---

## A specified root to six places (Exercises 13–16)

**13–16.** Use Newton's method to approximate the stated root to six decimal places.

**13.** The root of $x^4 - 2x^3 + 5x^2 - 6 = 0$ in $[1, 2]$

**14.** The root of $2.2x^5 - 4.4x^3 + 1.3x^2 - 0.9x - 4.0 = 0$ in $[-2, -1]$

**15.** The positive root of $\sin x = x^2$

**16.** The positive root of $2\cos x = x^4$

---

## All roots to six places (Exercises 17–22)

**17–22.** Use Newton's method to find every root of the equation to six decimal places.

**17.** $x^4 = 1 + x$

**18.** $e^x = 3 - 2x$

**19.** $(x - 2)^2 = \ln x$

**20.** $\dfrac1x = 1 + x^3$

**21.** $\cos x = \sqrt{x}$

**22.** $\tan x = \sqrt{1 - x^2}$

---

## All roots to eight places, graph first (Exercises 23–28)

**23–28.** `[GRAPH]` Use Newton's method to find every root of the equation to eight decimal places. Graph first to get starting values.

**23.** `[GRAPH]` $x^6 - x^5 - 6x^4 - x^2 + x + 10 = 0$

**24.** `[HINT]` `[GRAPH]` $x^2(4 - x^2) = \dfrac{4}{x^2 + 1}$

**25.** `[GRAPH]` $x^2\sqrt{2 - x - x^2} = 1$

**26.** `[GRAPH]` $3\sin(x^2) = 2x$

**27.** `[GRAPH]` $4e^{-x^2}\sin x = x^2 - x + 1$

**28.** `[GRAPH]` $e^{\arctan x} = \sqrt{x^3 + 1}$

---

## Algorithms built from Newton's method (Exercises 29–30)

**29.** (a) Apply Newton's method to $x^2 - a = 0$ and derive the square-root algorithm (known to the ancient Babylonians for computing $\sqrt a$)
$$x_{n+1} = \frac12\left(x_n + \frac{a}{x_n}\right)$$
(b) Use (a) to compute $\sqrt{1000}$ to six decimal places.

**30.** (a) Apply Newton's method to $\dfrac1x - a = 0$ and derive the reciprocal algorithm
$$x_{n+1} = 2x_n - a x_n^2$$
(It lets a computer form reciprocals using only multiplication and subtraction, no division.)
(b) Use (a) to compute $1/1.6984$ to six decimal places.

---

## When the method struggles or fails (Exercises 31–34)

**31.** `[HINT]` Explain why Newton's method breaks down for the root of $x^3 - 3x + 6 = 0$ when $x_1 = 1$.

**32.** (a) Starting with $x_1 = 1$, use Newton's method to find the root of $x^3 - x = 1$ to six decimal places.
(b) Solve the same equation starting from $x_1 = 0.6$.
(c) Solve it starting from $x_1 = 0.57$. (A programmable calculator or a short program is essential here.)
(d) `[GRAPH]` Graph $f(x) = x^3 - x - 1$ with its tangent lines at $x_1 = 1$, $0.6$ and $0.57$, and use the picture to explain why the method is so sensitive to the starting value.

**33.** Explain why Newton's method fails on $\sqrt[3]{x} = 0$ for every starting value $x_1 \ne 0$. Illustrate with a sketch.

**34.** Let
$$f(x) = \begin{cases} \sqrt{x} & \text{if } x \ge 0 \\ -\sqrt{-x} & \text{if } x < 0 \end{cases}$$
The equation $f(x) = 0$ has the root $x = 0$. Explain why Newton's method cannot find it from any starting value $x_1 \ne 0$, and illustrate with a sketch.

---

## Optimization by Newton's method (Exercises 35–40)

**35.** (a) Use Newton's method to find the critical numbers of $f(x) = x^6 - x^4 + 3x^3 - 2x$ to six decimal places.
(b) Find the absolute minimum value of $f$ to four decimal places.

**36.** Use Newton's method to find the absolute maximum value of $f(x) = x\cos x$ on $0 \le x \le \pi$, to six decimal places.

**37.** `[HINT]` Use Newton's method to find the coordinates of the inflection point of $y = e^{\cos x}$, $0 \le x \le \pi$, to six decimal places.

**38.** Infinitely many lines through the origin are tangent to $y = -\sin x$. Among them, one has the greatest slope. Use Newton's method to find that slope to six decimal places.

**39.** Use Newton's method to find, to six decimal places, the coordinates of the point on the parabola $y = (x - 1)^2$ nearest the origin.

**40.** In the figure, chord $AB$ has length $4$ cm and arc $AB$ has length $5$ cm. Find the central angle $\theta$ in radians to four decimal places, then round it to the nearest degree.

> **Figure for Exercise 40.** A circle with two points $A$ (left) and $B$ (right) on its upper part joined by a horizontal chord labelled 4 cm; the minor arc from $A$ to $B$ over the top is labelled 5 cm. Radii from the centre to $A$ and $B$ form the central angle $\theta$, marked at the centre. (Drawn schematically; the exact radius is part of the problem.)

```plot
{ "title": "Exercise 40 — chord 4 cm, arc 5 cm, central angle θ", "width": 380, "height": 360,
  "xRange": [-1.5, 1.5], "yRange": [-1.4, 1.5], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832]},
             {"data": [[-0.8,0.6],[0.8,0.6]], "mode": "line", "color": "#24603a"},
             {"data": [[-0.8,0.6],[0,0],[0.8,0.6]], "mode": "line", "color": "#7a8597"}],
  "points": [{"x": -0.8, "y": 0.6, "label": "A"}, {"x": 0.8, "y": 0.6, "label": "B"}, {"x": 0, "y": 0, "label": "θ"}],
  "annotations": [{"x": 0, "y": 0.68, "text": "4 cm", "color": "#24603a"}, {"x": 0, "y": 1.12, "text": "5 cm"}] }
```

---

## Applications (Exercises 41–42)

**41.** `[HINT]` A new car costs $\$18{,}000$ cash, or $\$375$ a month for five years. What monthly interest rate does the payment plan imply?
You need the present value of an annuity: $n$ equal payments of size $R$ at interest rate $i$ per period are worth
$$A = \frac{R}{i}\left[1 - (1 + i)^{-n}\right]$$
today. Writing $x$ for $i$, show that the problem leads to
$$48x(1 + x)^{60} - (1 + x)^{60} + 1 = 0$$
and solve that equation with Newton's method.

**42.** Put the sun at the origin and the earth at $(1, 0)$, measuring distance in astronomical units ($1 \text{ AU} \approx 1.496 \times 10^8$ km, the sun–earth distance). In the earth's orbital plane there are five *libration points* $L_1, \dots, L_5$ where the gravitational pulls of sun and earth (together with the rotation) balance, so a satellite placed there stays fixed relative to the earth; a solar research satellite occupies one of them. Let $m_1$ be the sun's mass, $m_2$ the earth's mass, and $r = m_2/(m_1 + m_2)$. The $x$-coordinate of $L_1$ is the unique root of the quintic
$$p(x) = x^5 - (2 + r)x^4 + (1 + 2r)x^3 - (1 - r)x^2 + 2(1 - r)x + r - 1 = 0$$
and the $x$-coordinate of $L_2$ is the root of
$$p(x) - 2rx^2 = 0$$
With $r \approx 3.04042 \times 10^{-6}$, locate (a) $L_1$ and (b) $L_2$.

> **Figure for Exercise 42.** The sun at the origin and the earth at $(1, 0)$ on the $x$-axis. $L_1$ lies on the axis just inside the earth's orbit (between sun and earth, close to the earth), $L_2$ just beyond the earth, $L_3$ on the far side of the sun near $(-1, 0)$, and $L_4$, $L_5$ above and below the axis, at the apexes of equilateral triangles on the sun–earth segment. Not to scale: $L_1$ and $L_2$ are really only about $0.01$ AU from the earth.

```plot
{ "title": "Exercise 42 — the five libration points (schematic)", "width": 480, "height": 320,
  "xRange": [-1.4, 1.5], "yRange": [-1.1, 1.1], "xStep": 0.5, "yStep": 0.5,
  "points": [{"x": 0, "y": 0, "label": "sun"}, {"x": 1, "y": 0, "label": "earth"},
             {"x": 0.85, "y": 0, "style": "open", "label": "L₁"}, {"x": 1.15, "y": 0, "style": "open", "label": "L₂"},
             {"x": -1, "y": 0, "style": "open", "label": "L₃"}, {"x": 0.5, "y": 0.866, "style": "open", "label": "L₄"},
             {"x": 0.5, "y": -0.866, "style": "open", "label": "L₅"}] }
```

---

## Study guide

**Must-do.**
- **3** and **5–8**: the bare mechanics. If you can do 3 in your head (height over slope of the given tangent), you understand the formula.
- **11** and **29**: turning "compute a number" into "solve $f(x) = 0$". Exercise 29 shows the Babylonian square-root rule *is* Newton's method.
- **17–19**: "all roots" means graph first, count crossings, then run Newton once per root.
- **31–33**: the failure modes. 31 lands on a critical number; 32 shows how a small change in $x_1$ near a flat spot changes everything; 33 (and 34) are functions where the tangent always overshoots, so the iterates bounce away from the root.
- **35** or **37**: Newton applied to $f'$ (or $f''$) to solve an optimization problem; this links back to Sections 4.1 and 4.3.
- **41**: the finance problem from the opening of the section; deriving the equation from the annuity formula is good practice for any quantitative course.

**Also worth it.** 4 (pure geometry: when does a tangent shoot off?), 30 (division-free reciprocals, how real hardware does it), 40 (setting up two equations in $R$ and $\theta$ and eliminating one), 42 (a polynomial whose root is extremely close to $1$; good test of whether you stop iterating at the right time).

---

*End of the exercise unit of Section 4.8. Section 4.9 (Antiderivatives) comes next.*
