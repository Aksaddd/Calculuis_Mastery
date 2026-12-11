# Section 9.6 — Exercises

*Covers pp. 612–614 of the book (PDF pp. 640–642). Full set: Exercises 1–10. The section's exercise set runs onto p. 614, just before the Chapter 9 Review. Wording is condensed here; the numbering, equations and data are Stewart's.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Reading a system: who eats whom (Exercises 1–2)

**1.** `[HINT]` In each predator-prey system below, decide which variable, $x$ or $y$, is the prey and which is the predator. Is the prey's growth held back only by the predators, or by something else as well? Do the predators live only on this prey, or do they have other food? Explain.

(a)
$$\frac{dx}{dt} = -0.05x + 0.0001xy \qquad \frac{dy}{dt} = 0.1y - 0.005xy$$

(b)
$$\frac{dx}{dt} = 0.2x - 0.0002x^2 - 0.006xy \qquad \frac{dy}{dt} = -0.015y + 0.00008xy$$

**2.** Each system models two species that either compete for the same resources or cooperate for mutual benefit (as flowering plants and their insect pollinators do). Decide which, and explain why the model is reasonable. (Ask what an increase in one species does to the growth rate of the other.)

(a)
$$\frac{dx}{dt} = 0.12x - 0.0006x^2 + 0.00001xy \qquad \frac{dy}{dt} = 0.08x + 0.00004xy$$

(b)
$$\frac{dx}{dt} = 0.15x - 0.0002x^2 - 0.0006xy \qquad \frac{dy}{dt} = 0.2y - 0.00008y^2 - 0.0002xy$$

---

## From phase trajectories to time graphs (Exercises 3–4)

**3–4.** A phase trajectory is shown for populations of rabbits ($R$) and foxes ($F$).
(a) Describe how each population changes as time goes by.
(b) Use your description to make a rough sketch of $R$ and $F$ as functions of time.

**3.** `[HINT]`

> **Figure for Exercise 3 — A closed phase trajectory.** $R$ from 0 to about 2200 (ticks at 400, 800, …, 2000), $F$ from 0 to about 320 (ticks at 100, 200, 300). A closed, lopsided loop: the point $t = 0$ is on its left edge at about $(300, 100)$. The loop's lowest part runs near $F \approx 20$ from $R \approx 500$ to $R \approx 2000$, its right edge reaches $R \approx 2200$ at $F \approx 100$, and its top reaches $F \approx 310$ near $R \approx 1100$. An arrowhead near $(2050, 40)$ points to the right, so the motion is counterclockwise.

```plot
{ "title": "Exercise 3 — phase trajectory (traced from the figure)", "width": 460, "height": 300,
  "xRange": [0, 2400], "yRange": [0, 340], "xStep": 400, "yStep": 100, "xLabel": "R", "yLabel": "F",
  "curves": [{"data": [[300,100],[310,60],[360,38],[500,26],[800,21],[1200,20],[1600,24],[2050,40],[2180,70],[2200,100],[2150,140],[2000,190],[1800,240],[1550,285],[1250,310],[1000,312],[800,300],[600,270],[450,220],[350,170],[305,130],[300,100]], "mode": "line", "color": "#c2185b"}],
  "arrows": [{"from": [1900, 33], "to": [2060, 41], "color": "#c2185b"}],
  "points": [{"x": 300, "y": 100, "style": "filled", "label": "t = 0"}] }
```

**4.**

> **Figure for Exercise 4 — A trajectory spiralling inward.** $R$ from 0 to about 1800 (ticks at 400, 800, 1200, 1600), $F$ from 0 to about 170 (ticks at 40, 80, 120, 160). Starting at $t = 0$ at about $(600, 160)$, the curve heads left and down, turns sharply near $R \approx 120$, runs to the right along $F \approx 30$ out to $R \approx 1700$, then turns back up and to the left, ending near $(1000, 65)$ inside the earlier loop.

```plot
{ "title": "Exercise 4 — phase trajectory (traced from the figure)", "width": 460, "height": 300,
  "xRange": [0, 1800], "yRange": [0, 175], "xStep": 400, "yStep": 40, "xLabel": "R", "yLabel": "F",
  "curves": [{"data": [[600,160],[450,155],[320,145],[210,125],[140,100],[120,75],[130,52],[170,38],[300,31],[600,28],[1000,28],[1350,31],[1600,37],[1700,43],[1650,50],[1480,58],[1250,63],[1000,65]], "mode": "line", "color": "#c2185b"}],
  "points": [{"x": 600, "y": 160, "style": "filled", "label": "t = 0"}] }
```

---

## From time graphs to phase trajectories (Exercises 5–6)

**5–6.** Graphs of the populations of two species are shown. Use them to sketch the corresponding phase trajectory.

**5.** `[HINT]`

> **Figure for Exercise 5 — Two oscillating populations.** $y$ from 0 to about 230 (ticks at 50, 100, 150, 200), $t$ with ticks every unit (only $t = 1$ labelled). Species 1 (blue) starts near 100, peaks at about 225 at $t \approx 1$, drops to a trough near 47, and peaks again near $t \approx 3.5$. Species 2 (magenta) starts near 50, peaks at about 195 a little later than species 1 (near $t \approx 1.4$), falls to about 50, and peaks again near $t \approx 3.9$. Both curves have the same period of about 2.5.

```plot
{ "title": "Exercise 5 — populations of two species (approximate)", "width": 460, "height": 290,
  "xRange": [0, 5.4], "yRange": [0, 240], "xStep": 1, "yStep": 50, "xLabel": "t", "yLabel": "y",
  "curves": [
    {"fn": "48 + 177*exp(1.2*(cos(2*PI*(x-1)/2.5) - 1))", "color": "#1f9bd1", "label": "species 1"},
    {"fn": "50 + 145*exp(1.2*(cos(2*PI*(x-1.4)/2.5) - 1))", "color": "#c2185b", "label": "species 2"}
  ] }
```

**6.**

> **Figure for Exercise 6 — Two populations settling down.** $y$ from 0 to about 1300 (ticks every 200), $t$ from 0 to about 16 (ticks at 5, 10, 15). Species 1 starts at 800, rises to a maximum of about 1270 near $t \approx 5$, and levels off at about 1200. Species 2 starts near 650–700, falls quickly to a minimum of roughly 80–120 near $t \approx 3.5$, then rises and levels off at about 200.

```plot
{ "title": "Exercise 6 — populations of two species (approximate)", "width": 460, "height": 290,
  "xRange": [0, 16], "yRange": [0, 1350], "xStep": 5, "yStep": 200, "xLabel": "t", "yLabel": "y",
  "curves": [
    {"fn": "1200 - exp(-0.35*x)*(400*cos(0.6*x) + 233*sin(0.6*x))", "domain": [0, 16], "color": "#1f9bd1", "label": "species 1"},
    {"fn": "200 + exp(-0.35*x)*(480*cos(0.55*x) - 200*sin(0.55*x))", "domain": [0, 16], "color": "#c2185b", "label": "species 2"}
  ] }
```

---

## The rabbit–wolf model in more depth (Exercise 7)

**7.** `[HINT]` Example 1(b) showed that the rabbit and wolf populations satisfy

$$\frac{dW}{dR} = \frac{-0.02W + 0.00002RW}{0.08R - 0.001RW}$$

Solve this separable equation to show that

$$\frac{R^{0.02}\,W^{0.08}}{e^{0.00002R}\,e^{0.001W}} = C$$

where $C$ is a constant. This equation cannot be solved explicitly for $W$ in terms of $R$ (or the reverse). If your computer algebra system graphs implicitly defined curves, use it to draw the solution curve through $(1000, 40)$ and compare it with Figure 3.

---

## Aphids and ladybugs (Exercise 8)

**8.** Aphid ($A$) and ladybug ($L$) populations are modeled by

$$\frac{dA}{dt} = 2A - 0.01AL \qquad\qquad \frac{dL}{dt} = -0.5L + 0.0001AL$$

(a) Find the equilibrium solutions and explain what they mean.
(b) Find an expression for $dL/dA$.
(c) The direction field for the equation in part (b) is shown. Use it to sketch a phase portrait. What do the phase trajectories have in common?
(d) Suppose that at $t = 0$ there are 1000 aphids and 200 ladybugs. Draw the corresponding phase trajectory and use it to describe how both populations change.
(e) Use part (d) to sketch rough graphs of the aphid and ladybug populations as functions of $t$. How are the two graphs related?

> **Figure for Exercise 8 — Direction field for dL/dA.** $A$ from 0 to 15000 (ticks at 5000, 10000, 15000), $L$ from 0 to about 420 (ticks every 100). Slope segments on a grid; they are horizontal along $A = 5000$ and vertical along $L = 200$, and circle around the point $(5000, 200)$.

```plot
{ "title": "Exercise 8 — direction field for dL/dA", "width": 480, "height": 310,
  "xRange": [0, 16000], "yRange": [0, 420], "xStep": 5000, "yStep": 100, "xLabel": "A", "yLabel": "L",
  "field": {"dx": "2*x - 0.01*x*y", "dy": "-0.5*y + 0.0001*x*y", "grid": [17, 13], "mode": "slope", "color": "#3fa7c9"} }
```

---

## Logistic prey: spirals instead of loops (Exercises 9–10)

**9.** In Example 1 the rabbits and wolves followed Lotka-Volterra equations. Modify them to

$$\frac{dR}{dt} = 0.08R(1 - 0.0002R) - 0.001RW \qquad\qquad \frac{dW}{dt} = -0.02W + 0.00002RW$$

(a) What do these equations say happens to the rabbits if there are no wolves?
(b) Find all the equilibrium solutions and explain what they mean.
(c) The figure shows the phase trajectory starting at $(1000, 40)$. Describe what eventually happens to the rabbit and wolf populations.
(d) Sketch graphs of the rabbit and wolf populations as functions of time.

> **Figure for Exercise 9 — Phase trajectory from (1000, 40).** $R$ from about 700 to 1700 (ticks at 800, 1000, …, 1600; the axis is broken near the origin), $W$ from about 35 to 75 (ticks at 40, 50, 60, 70). Starting at the marked point $(1000, 40)$, the curve sweeps right to about $R \approx 1600$, up and back left through $W \approx 73$ near $R \approx 900$, and then winds inward in a tightening counterclockwise spiral.

```plot
{ "title": "Exercise 9 — trajectory from (1000, 40)", "width": 460, "height": 320,
  "xRange": [700, 1750], "yRange": [35, 76], "xStep": 200, "yStep": 10, "xLabel": "R", "yLabel": "W",
  "curves": [{"data": [[1000,40],[1242.7,41],[1458.3,44],[1597.1,49],[1628.1,55.5],[1555.1,62.5],[1412.3,68.9],[1243.8,73.6],[1085.4,76],[956.5,76.3],[863.4,74.9],[804.7,72.4],[776.5,69.4],[774.5,66.4],[794.7,63.5],[832.8,61.2],[884.3,59.5],[943.4,58.5],[1003.6,58.1],[1057.3,58.5],[1098.3,59.4],[1121.8,60.8],[1126.7,62.3],[1114.7,63.9],[1090.2,65.2],[1058.7,66.2],[1025.6,66.8],[995.1,66.9],[970.5,66.6],[953.3,66.1],[944.1,65.4],[942.5,64.7],[947.7,64],[958,63.4],[971.7,62.9],[986.8,62.7],[1001.4,62.6],[1013.8,62.7],[1022.9,62.9],[1027.9,63.3],[1028.9,63.6],[1026.3,64],[1021,64.3],[1013.9,64.5],[1006.4,64.6],[999.2,64.7],[993.2,64.6],[989,64.5],[986.6,64.4],[986.2,64.2],[987.4,64],[989.9,63.9],[993.2,63.8],[996.8,63.7],[1000.3,63.7],[1003.2,63.7],[1005.4,63.7],[1006.5,63.8],[1006.8,63.9],[1006.2,64],[1005,64.1],[1003.3,64.1],[1001.5,64.2],[999.9,64.2],[998.4,64.1],[997.4,64.1],[996.8,64.1],[996.7,64],[997,64],[997.6,64],[998.4,63.9],[999.2,63.9],[1000.1,63.9],[1000.8,63.9],[1001.3,63.9],[1001.5,64],[1001.6,64],[1001.5,64],[1001.2,64],[1000.8,64],[1000.4,64],[1000,64],[999.6,64],[999.4,64],[999.3,64],[999.2,64],[999.3,64],[999.4,64],[999.6,64],[999.8,64],[1000,64],[1000.2,64],[1000.3,64],[1000.4,64],[1000.4,64],[1000.3,64],[1000.3,64],[1000.2,64],[1000.1,64],[1000,64],[999.9,64],[999.9,64],[999.8,64],[999.8,64],[999.8,64],[999.9,64],[999.9,64],[1000,64],[1000,64],[1000,64],[1000.1,64],[1000.1,64],[1000.1,64],[1000.1,64],[1000.1,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64],[1000,64]], "mode": "line", "color": "#c2185b"}],
  "points": [{"x": 1000, "y": 40, "style": "filled"}] }
```

**10.** `[CAS]` In Exercise 8 the aphids and ladybugs followed a Lotka-Volterra system. Modify it to

$$\frac{dA}{dt} = 2A(1 - 0.0001A) - 0.01AL \qquad\qquad \frac{dL}{dt} = -0.5L + 0.0001AL$$

(a) If there are no ladybugs, what does the model predict for the aphids?
(b) Find the equilibrium solutions.
(c) Find an expression for $dL/dA$.
(d) Use a computer algebra system to draw a direction field for the equation in part (c), then use it to sketch a phase portrait. What do the phase trajectories have in common?
(e) Suppose that at $t = 0$ there are 1000 aphids and 200 ladybugs. Draw the corresponding phase trajectory and use it to describe how both populations change.
(f) Use part (e) to sketch rough graphs of the aphid and ladybug populations as functions of $t$. How are the two graphs related?

---

## Study guide

**Must-do:**

- **1 and 2** — reading the *signs* of the terms is the core skill: which variable is helped by the $xy$ term, which is hurt, and whether an $x^2$ term caps growth. Five minutes each, and they make every other model in the chapter easier to read.
- **3 and 5** — the two directions of translation, phase trajectory → time graphs and time graphs → phase trajectory. Exam questions love these. In 5, note which species peaks first; that tells you which one is the prey and the direction of travel.
- **7** — the separable-equation calculation behind Figure 3; it is a good workout of Section 9.3 (separate, integrate, exponentiate) and it explains *why* the trajectories close up.
- **8** — a complete rerun of Example 1 with new numbers; do every part.
- **9** — shows the effect of logistic prey growth. Compare the equilibrium you find with where the spiral ends up.

**If short on time:** do 1, 3, 7, 8(a)–(d), 9(a)–(c). Exercise 10 needs a CAS but parts (a)–(c) are pencil-and-paper.

**Common traps:** forgetting the trivial equilibrium $(0, 0)$ (and, in the logistic models, the prey-only equilibrium with no predators); trying to read the direction of travel from the direction field (slopes have no arrows: use the sign of $dR/dt$ or $dA/dt$ at a point); drawing time as an axis in the phase plane.

---

*End of Section 9.6. The next unit is the Chapter 9 Review.*
