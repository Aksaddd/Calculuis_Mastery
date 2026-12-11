# Section 9.6 — Predator-Prey Systems

*Covers pp. 608–612 of the book (PDF pp. 636–640). This unit builds the Lotka-Volterra model for two interacting species, analyses it in the phase plane, and compares its predictions with real hare–lynx records. Example 1, Figures 1–6.*

---

## From one species to two

Every population model so far in Chapter 9 (natural growth, logistic growth, the variants of Section 9.4) described a single species living alone. Real species share a habitat and affect one another, and the simplest interesting interaction is *predation*: one species (the **prey**) has plenty to eat, and a second species (the **predator**) eats the prey. Stewart's examples are rabbits and wolves in an isolated forest, food fish and sharks, aphids and ladybugs, and bacteria and amoebas.

The new feature is that there are now **two dependent variables**, both functions of time $t$:

- $R(t)$ = the number of prey at time $t$ ($R$ for rabbits),
- $W(t)$ = the number of predators at time $t$ ($W$ for wolves).

The model will be a *pair* of differential equations that are linked to each other, which is the first time in the book you meet a **system** of differential equations.

### Building the model term by term

Think of each equation as "rate of change = (what happens to the species on its own) + (the effect of the other species)".

**Prey alone.** With an ample food supply and no predators, the prey grow exponentially (the natural-growth law of Section 9.4):

$$\frac{dR}{dt} = kR$$

where $dR/dt$ is the rate of change of the prey population and $k > 0$ is the prey's relative growth rate.

**Predators alone.** With no prey, the predators have nothing to eat, so their population dies off at a rate proportional to its size:

$$\frac{dW}{dt} = -rW$$

where $dW/dt$ is the rate of change of the predator population and $r > 0$ is the predators' relative death rate.

**The interaction.** When both species are present, Stewart makes three assumptions:

1. the main cause of death among the prey is being eaten;
2. the birth and survival of predators depend on their food supply, which is the prey;
3. the two species *meet* at a rate proportional to both populations, hence proportional to the product $RW$.

The third assumption is the key modelling idea. It is the same "mass action" reasoning used in chemistry (reaction rate proportional to the product of concentrations) and in epidemiology (new infections proportional to susceptibles × infecteds): double either population and you double the number of encounters. Encounters hurt the prey and help the predators, so we subtract a multiple of $RW$ from the prey equation and add a multiple of $RW$ to the predator equation.

> **The predator-prey (Lotka-Volterra) equations (1).**
> $$\frac{dR}{dt} = kR - aRW \qquad\qquad \frac{dW}{dt} = -rW + bRW$$
> Here $R$ is the prey population and $W$ the predator population at time $t$; $k$ is the prey's natural growth rate, $r$ the predators' natural death rate, $a$ measures how strongly encounters reduce the prey, and $b$ measures how strongly encounters boost the predators. All four constants $k, r, a, b$ are positive.

The term $-aRW$ *lowers* the prey's natural growth rate, and the term $+bRW$ *raises* the predators' natural growth rate. Typically $b$ is much smaller than $a$: it takes many eaten rabbits to produce one extra wolf.

> **Note — history.** Vito Volterra (1860–1940), an Italian mathematician, proposed these equations to explain fluctuations in the shark and food-fish populations of the Adriatic Sea. (Alfred Lotka found the same system independently, hence the double name.)

### What "solving" a system means

A **solution** of system (1) is a *pair* of functions $R(t)$ and $W(t)$ that satisfy both equations at once. The system is **coupled**: $R$ appears in the $W$-equation and $W$ appears in the $R$-equation, so you cannot solve one equation first and then the other. Both must be handled simultaneously.

Unfortunately, explicit formulas for $R(t)$ and $W(t)$ are almost never available. So Stewart turns to the graphical methods of Section 9.2 (direction fields), applied in a new plane. This is very typical of nonlinear systems in general: in quantitative work (macroeconomic models, interacting-market models, epidemic models) you almost always study such systems qualitatively or numerically, never by formula.

---

## Analysing the system: Example 1

### Example 1 — Rabbits and wolves

Rabbits and wolves follow the Lotka-Volterra equations (1) with $k = 0.08$, $a = 0.001$, $r = 0.02$ and $b = 0.00002$, with $t$ measured in months.

(a) Find the constant (equilibrium) solutions and interpret them.
(b) Use the system to find an expression for $dW/dR$.
(c) Draw a direction field for that equation in the $RW$-plane and use it to sketch solution curves.
(d) Suppose that at some moment there are 1000 rabbits and 40 wolves. Draw the corresponding solution curve and describe how both populations change.
(e) Use part (d) to sketch $R$ and $W$ as functions of $t$.

*Solution.*

**(a)** With these constants the system is

$$\frac{dR}{dt} = 0.08R - 0.001RW \qquad\qquad \frac{dW}{dt} = -0.02W + 0.00002RW$$

A constant solution needs *both* derivatives to vanish at the same time. Factoring each right-hand side makes this easy:

$$R' = R(0.08 - 0.001W) = 0 \qquad\qquad W' = W(-0.02 + 0.00002R) = 0$$

The first equation holds when $R = 0$ or $W = 80$; the second holds when $W = 0$ or $R = 1000$. Pairing the choices so that both hold:

- $R = 0$ and $W = 0$: the trivial equilibrium. No rabbits and no wolves means nothing ever changes.
- The other constant solution:
$$W = \frac{0.08}{0.001} = 80 \qquad\qquad R = \frac{0.02}{0.00002} = 1000$$

(The mixed pairings fail: $R = 0, R = 1000$ is impossible, and $W = 80$ with $W = 0$ is impossible.) So the nontrivial equilibrium is **1000 rabbits and 80 wolves**. Interpretation: 1000 rabbits are exactly enough to feed a steady population of 80 wolves, and 80 wolves eat exactly as many rabbits as are born. More wolves would push the rabbit numbers down; fewer would let them rise.

In general, for system (1) the nontrivial equilibrium is
$$R_e = \frac{r}{b}, \qquad W_e = \frac{k}{a},$$
where $R_e$ is the equilibrium prey population, $W_e$ the equilibrium predator population, and $k, r, a, b$ are the constants of (1). Notice the cross-over: the *prey* equilibrium is set by the *predator* constants and vice versa. That is a classic surprise of the model (it is behind "Volterra's principle", which you can explore once you have the formula).

**(b)** To get rid of $t$, use the Chain Rule, $\dfrac{dW}{dt} = \dfrac{dW}{dR}\,\dfrac{dR}{dt}$, and divide:

$$\frac{dW}{dR} = \frac{dW/dt}{dR/dt} = \frac{-0.02W + 0.00002RW}{0.08R - 0.001RW}$$

This is legitimate wherever $dR/dt \ne 0$. The payoff is a *single* first-order equation relating $W$ and $R$, which is something the tools of Sections 9.2–9.3 can handle.

**(c)** Regarding $W$ as a function of $R$, the equation from (b),

$$\frac{dW}{dR} = \frac{-0.02W + 0.00002RW}{0.08R - 0.001RW},$$

has a direction field in the $RW$-plane, drawn in Figure 1. Following the slope segments gives the solution curves of Figure 2. Moving along one of these curves shows how the pair $(R, W)$ changes as time passes. Two things stand out:

- the curves look **closed**: travel around one and you come back to where you began;
- the point $(1000, 80)$ sits **inside every curve**. It is called an **equilibrium point** because it corresponds to the equilibrium solution $R = 1000$, $W = 80$ from part (a).

> **Figure 1 — Direction field for the predator-prey system.** The $RW$-plane with $R$ from 0 to about 3200 (ticks at 1000, 2000, 3000) and $W$ from 0 to about 160 (ticks at 50, 100, 150). Short segments show the slope $dW/dR$ at a grid of points. The segments circle around the point $(1000, 80)$: horizontal along the line $R = 1000$ and vertical along the line $W = 80$.

```plot
{ "title": "Figure 1 — Direction field for dW/dR", "width": 500, "height": 320,
  "xRange": [0, 3200], "yRange": [0, 160], "xStep": 1000, "yStep": 50, "xLabel": "R", "yLabel": "W",
  "field": {"dx": "0.08*x - 0.001*x*y", "dy": "-0.02*y + 0.00002*x*y", "grid": [19, 13], "mode": "slope", "color": "#3fa7c9"} }
```

> **Figure 2 — Phase portrait of the system.** The same field with several closed solution curves (in magenta) drawn around the equilibrium point $(1000, 80)$, which is marked. Inner curves are nearly ellipses; outer ones are lopsided, stretching far to the right (large $R$) and hugging the $R$-axis at the bottom.

```plot
{ "title": "Figure 2 — Phase portrait", "width": 500, "height": 320,
  "xRange": [0, 3200], "yRange": [0, 160], "xStep": 1000, "yStep": 50, "xLabel": "R", "yLabel": "W",
  "field": {"dx": "0.08*x - 0.001*x*y", "dy": "-0.02*y + 0.00002*x*y", "grid": [19, 13], "mode": "slope", "color": "#9fd3e3"},
  "curves": [
    {"data": [[1000,25],[1116.2,25.1],[1245.7,25.2],[1389.5,25.6],[1548.6,26],[1724,26.7],[1916.2,27.6],[2125.6,28.7],[2351.7,30.2],[2593.4,32],[2848.2,34.3],[3112.2,37.1],[3379.2,40.6],[3640.8,44.9],[3885.5,50.2],[4098.8,56.6],[4263.4,64.3],[4360.8,73.4],[4373.3,84],[4287.6,96],[4099,109.1],[3814.6,122.9],[3453.4,136.5],[3044.2,149.4],[2618.9,160.8],[2206.8,170.1],[1829.3,177.1],[1498.6,181.9],[1218.8,184.5],[988,185.2],[801,184.4],[651.2,182.4],[532.2,179.4],[437.8,175.7],[363,171.6],[303.6,167],[256.3,162.3],[218.5,157.4],[188.1,152.5],[163.5,147.5],[143.6,142.6],[127.3,137.8],[113.9,133],[103,128.3],[93.9,123.8],[86.4,119.4],[80.2,115.1],[75.1,110.9],[70.9,106.9],[67.4,103],[64.7,99.2],[62.5,95.5],[60.8,92],[59.5,88.6],[58.7,85.3],[58.3,82.2],[58.2,79.2],[58.5,76.2],[59.1,73.4],[60,70.7],[61.3,68.1],[62.9,65.6],[64.9,63.2],[67.3,60.9],[70.1,58.6],[73.3,56.5],[77,54.4],[81.2,52.5],[86,50.6],[91.3,48.8],[97.4,47],[104.2,45.4],[111.9,43.8],[120.4,42.3],[130.1,40.8],[140.9,39.4],[153,38.1],[166.6,36.8],[181.8,35.6],[198.9,34.5],[218.1,33.4],[239.6,32.4],[263.8,31.5],[290.9,30.6],[321.5,29.7],[355.7,29],[394.3,28.2],[437.6,27.6]], "mode": "line", "color": "#c2185b"},
    {"data": [[1000,40],[1083.2,40.1],[1173.1,40.3],[1269.7,40.6],[1373,41.2],[1483,41.9],[1599.1,42.8],[1720.8,43.9],[1847,45.3],[1976.5,47],[2107.2,49],[2236.8,51.4],[2362.4,54.1],[2480.3,57.3],[2586.5,60.9],[2676.5,65],[2745.6,69.6],[2789.2,74.7],[2803.4,80.3],[2785.2,86.3],[2733.4,92.6],[2648.3,99.1],[2532.7,105.6],[2391,111.9],[2229.4,118],[2054.8,123.5],[1874.2,128.3],[1694.3,132.4],[1520.4,135.7],[1356.7,138.1],[1205.9,139.6],[1069.3,140.4],[947.5,140.4],[840,139.8],[746.1,138.7],[664.5,137.1],[594,135],[533.3,132.7],[481.2,130.1],[436.5,127.3],[398.3,124.4],[365.5,121.3],[337.6,118.2],[313.7,115.1],[293.4,111.9],[276.1,108.8],[261.5,105.6],[249.2,102.5],[239,99.5],[230.5,96.5],[223.7,93.5],[218.4,90.7],[214.4,87.9],[211.6,85.1],[210,82.5],[209.5,79.9],[210,77.4],[211.6,75],[214.2,72.7],[217.9,70.5],[222.6,68.3],[228.3,66.2],[235.2,64.2],[243.2,62.3],[252.4,60.4],[263,58.7],[274.9,57],[288.3,55.4],[303.3,53.8],[320.1,52.4],[338.8,51],[359.5,49.7],[382.4,48.4],[407.8,47.3],[435.9,46.2],[466.9,45.2],[501,44.3],[538.6,43.4],[579.9,42.7],[625.3,42],[675.1,41.4],[729.6,40.9],[789.3,40.5],[854.3,40.2],[925.2,40.1],[1002.3,40],[1085.7,40.1]], "mode": "line", "color": "#c2185b"},
    {"data": [[1000,55],[1064.4,55.1],[1132.5,55.4],[1203.8,55.8],[1277.8,56.5],[1353.6,57.4],[1430.3,58.5],[1506.7,59.9],[1581,61.6],[1651.7,63.5],[1716.6,65.7],[1773.5,68.2],[1820.3,71],[1854.8,74],[1875.1,77.3],[1879.7,80.8],[1867.6,84.4],[1838.8,88.1],[1793.7,91.8],[1734,95.3],[1661.7,98.7],[1579.4,101.8],[1490.3,104.6],[1397.2,106.9],[1303,108.8],[1210.1,110.2],[1120.6,111.1],[1036,111.6],[957.3,111.6],[885.1,111.1],[819.6,110.3],[760.9,109.1],[708.7,107.7],[662.6,106],[622.3,104.1],[587.3,102.1],[557.3,99.9],[531.7,97.7],[510.1,95.4],[492.3,93],[478,90.7],[466.8,88.3],[458.6,86],[453.1,83.6],[450.3,81.4],[450,79.2],[452.1,77],[456.7,75],[463.6,73],[473,71],[484.8,69.2],[499.2,67.5],[516.1,65.8],[535.7,64.3],[558.2,62.9],[583.7,61.5],[612.2,60.3],[644,59.2],[679.3,58.2],[718.2,57.3],[760.8,56.6],[807.3,56],[857.8,55.5],[912.4,55.2],[971,55],[1033.7,55],[1100,55.2],[1169.9,55.6],[1242.7,56.2]], "mode": "line", "color": "#c2185b"},
    {"data": [[1000,68],[1030.4,68.1],[1061.5,68.2],[1092.9,68.5],[1124.4,68.8],[1155.5,69.3],[1185.9,69.9],[1215.1,70.6],[1242.7,71.4],[1268.1,72.4],[1290.9,73.4],[1310.7,74.5],[1326.9,75.7],[1339.2,77],[1347.1,78.3],[1350.6,79.7],[1349.3,81.1],[1343.3,82.5],[1332.5,83.9],[1317.3,85.3],[1297.9,86.6],[1274.6,87.9],[1248,89],[1218.5,90.1],[1186.9,91],[1153.6,91.8],[1119.3,92.4],[1084.5,92.9],[1049.7,93.2],[1015.5,93.3],[982.3,93.3],[950.3,93.2],[919.8,92.9],[891.2,92.4],[864.6,91.9],[840,91.2],[817.7,90.4],[797.5,89.5],[779.7,88.6],[764.1,87.6],[750.7,86.5],[739.6,85.4],[730.6,84.3],[723.8,83.2],[719.2,82],[716.6,80.9],[716.1,79.7],[717.6,78.6],[721.1,77.5],[726.6,76.4],[734,75.4],[743.4,74.4],[754.7,73.5],[767.9,72.6],[782.9,71.8],[799.9,71.1],[818.6,70.4],[839.1,69.8],[861.4,69.3],[885.3,68.8],[910.7,68.5],[937.6,68.2],[965.9,68.1],[995.2,68],[1025.5,68],[1056.5,68.2],[1087.9,68.4],[1119.3,68.8],[1150.5,69.2]], "mode": "line", "color": "#c2185b", "arrow": true}
  ],
  "points": [{"x": 1000, "y": 80, "style": "filled", "label": "(1000, 80)"}] }
```

A picture like Figure 2 has its own vocabulary:

> **Definition — phase plane, phase trajectory, phase portrait.** When the solutions of a system are drawn as curves in the $RW$-plane, that plane is called the **phase plane**, and the solution curves are called **phase trajectories**. A phase trajectory is the path traced by the point $(R(t), W(t))$ as time goes by. A **phase portrait** shows the equilibrium points together with typical phase trajectories.

The important mental shift: in the phase plane **time is not an axis**. Time is the *parameter* that moves the point along the curve, exactly like the parameter $t$ of a parametric curve (Section 10.1). The trajectory shows *which* combinations of $R$ and $W$ occur, not *when*; the "when" has been eliminated by the Chain Rule in part (b).

**(d)** Starting with 1000 rabbits and 40 wolves means following the trajectory through $P_0(1000, 40)$, shown by itself in Figure 3.

*Which way do we go round?* The direction field cannot tell you that, because a slope has no arrow. Go back to the original system and evaluate a time derivative at $P_0$:

$$\frac{dR}{dt} = 0.08(1000) - 0.001(1000)(40) = 80 - 40 = 40$$

Since $dR/dt > 0$, $R$ is increasing at $P_0$; we start at the bottom of the loop moving to the right, so the motion is **counterclockwise**.

Now read the story off the curve:

- At $P_0$ there are too few wolves to hold the rabbits in check, so the rabbits multiply.
- More rabbits mean more food, so the wolves increase too. Eventually there are so many wolves that rabbits struggle to avoid them, and the rabbit population starts to fall. This turning point is $P_1$, where $R$ reaches its maximum of about 2800 (and, since $dR/dt = 0$ there, $W = 80$).
- Later the shrinking food supply makes the wolf population start to fall too: that is $P_2$, where $R = 1000$ and $W \approx 140$ (the maximum of $W$).
- Fewer wolves help the rabbits, whose numbers eventually start rising again at $P_3$, where $W = 80$ and $R \approx 210$ (the minimum of $R$).
- Then the wolves begin to recover as well, which happens when we are back at $R = 1000$, $W = 40$, and the whole cycle repeats.

Notice the pattern: the maxima and minima of $R$ occur on the horizontal line $W = 80$ (where $dR/dt = 0$), and those of $W$ occur on the vertical line $R = 1000$ (where $dW/dt = 0$). These two lines are the system's *nullclines*, and they always pass through the equilibrium point.

> **Figure 3 — Phase trajectory through (1000, 40).** The closed loop alone, with $R$ from 0 to 3000 (ticks every 500) and $W$ from 0 to 150 (ticks every 20). Marked points: $P_0(1000, 40)$ at the bottom, $P_1$ at the far right ($R \approx 2800$, $W = 80$), $P_2$ at the top ($R = 1000$, $W \approx 140$), $P_3$ at the far left ($R \approx 210$, $W = 80$). Arrowheads show counterclockwise motion.

```plot
{ "title": "Figure 3 — Phase trajectory through (1000, 40)", "width": 500, "height": 320,
  "xRange": [0, 3200], "yRange": [0, 150], "xStep": 500, "yStep": 20, "xLabel": "R", "yLabel": "W",
  "curves": [{"data": [[1000,40],[1083.2,40.1],[1173.1,40.3],[1269.7,40.6],[1373,41.2],[1483,41.9],[1599.1,42.8],[1720.8,43.9],[1847,45.3],[1976.5,47],[2107.2,49],[2236.8,51.4],[2362.4,54.1],[2480.3,57.3],[2586.5,60.9],[2676.5,65],[2745.6,69.6],[2789.2,74.7],[2803.4,80.3],[2785.2,86.3],[2733.4,92.6],[2648.3,99.1],[2532.7,105.6],[2391,111.9],[2229.4,118],[2054.8,123.5],[1874.2,128.3],[1694.3,132.4],[1520.4,135.7],[1356.7,138.1],[1205.9,139.6],[1069.3,140.4],[947.5,140.4],[840,139.8],[746.1,138.7],[664.5,137.1],[594,135],[533.3,132.7],[481.2,130.1],[436.5,127.3],[398.3,124.4],[365.5,121.3],[337.6,118.2],[313.7,115.1],[293.4,111.9],[276.1,108.8],[261.5,105.6],[249.2,102.5],[239,99.5],[230.5,96.5],[223.7,93.5],[218.4,90.7],[214.4,87.9],[211.6,85.1],[210,82.5],[209.5,79.9],[210,77.4],[211.6,75],[214.2,72.7],[217.9,70.5],[222.6,68.3],[228.3,66.2],[235.2,64.2],[243.2,62.3],[252.4,60.4],[263,58.7],[274.9,57],[288.3,55.4],[303.3,53.8],[320.1,52.4],[338.8,51],[359.5,49.7],[382.4,48.4],[407.8,47.3],[435.9,46.2],[466.9,45.2],[501,44.3],[538.6,43.4],[579.9,42.7],[625.3,42],[675.1,41.4],[729.6,40.9],[789.3,40.5],[854.3,40.2],[925.2,40.1],[1002.3,40],[1085.7,40.1]], "mode": "line", "color": "#c2185b", "width": 2, "arrow": true}],
  "lines": [{"type": "horizontal", "y": 80, "color": "#aaa", "dash": "4 4"}, {"type": "vertical", "x": 1000, "color": "#aaa", "dash": "4 4"}],
  "points": [
    {"x": 1000, "y": 40, "style": "filled", "label": "P₀ (1000, 40)"},
    {"x": 2803, "y": 80, "style": "filled", "label": "P₁"},
    {"x": 1000, "y": 140.5, "style": "filled", "label": "P₂"},
    {"x": 209, "y": 80, "style": "filled", "label": "P₃"}
  ] }
```

(The dashed lines are the nullclines $W = 80$ and $R = 1000$, added here to show where the turning points lie; they are not in Stewart's figure.)

**(e)** Suppose $P_1, P_2, P_3$ are reached at times $t_1, t_2, t_3$. The description in (d) turns directly into graphs of $R(t)$ and $W(t)$ (Figure 4): both oscillate forever with the same period. Starting from $R = 1000$, the rabbit graph rises to a sharp peak near 2800 at $t_1$, falls to a long flat trough near 210 at $t_3$, and repeats; the wolf graph starts at 40, rises to about 140 at $t_2$, falls back to 40, and repeats.

The curves below were computed numerically from the system (RK4). They give $t_1 \approx 36$, $t_2 \approx 62$, $t_3 \approx 110$ months and a period of roughly 170 months (about 14 years).

> **Figure 4 — Graphs of the rabbit and wolf populations as functions of time.** Two separate graphs. Left: $R$ against $t$, between about 210 and 2800, with tall narrow peaks and broad troughs (vertical ticks 500 to 2500). Right: $W$ against $t$, between 40 and about 140 (ticks every 20), with smoother rounded peaks. Times $t_1, t_2, t_3$ are marked on both time axes.

```plot
{ "title": "Figure 4 (left) — Rabbits R(t)", "width": 460, "height": 260,
  "xRange": [0, 520], "yRange": [0, 3000], "xStep": 100, "yStep": 500, "xLabel": "t (months)", "yLabel": "R",
  "curves": [{"data": [[0,1000],[2,1083.2],[4,1173.1],[6,1269.7],[8,1373],[10,1483],[12,1599.1],[14,1720.8],[16,1847],[18,1976.5],[20,2107.2],[22,2236.8],[24,2362.4],[26,2480.3],[28,2586.5],[30,2676.5],[32,2745.6],[34,2789.2],[36,2803.4],[38,2785.2],[40,2733.4],[42,2648.3],[44,2532.7],[46,2391],[48,2229.4],[50,2054.8],[52,1874.2],[54,1694.3],[56,1520.4],[58,1356.7],[60,1205.9],[62,1069.3],[64,947.5],[66,840],[68,746.1],[70,664.5],[72,594],[74,533.3],[76,481.2],[78,436.5],[80,398.3],[82,365.5],[84,337.6],[86,313.7],[88,293.4],[90,276.1],[92,261.5],[94,249.2],[96,239],[98,230.5],[100,223.7],[102,218.4],[104,214.4],[106,211.6],[108,210],[110,209.5],[112,210],[114,211.6],[116,214.2],[118,217.9],[120,222.6],[122,228.3],[124,235.2],[126,243.2],[128,252.4],[130,263],[132,274.9],[134,288.3],[136,303.3],[138,320.1],[140,338.8],[142,359.5],[144,382.4],[146,407.8],[148,435.9],[150,466.9],[152,501],[154,538.6],[156,579.9],[158,625.3],[160,675.1],[162,729.6],[164,789.3],[166,854.3],[168,925.2],[170,1002.3],[172,1085.7],[174,1175.7],[176,1272.5],[178,1376.1],[180,1486.2],[182,1602.5],[184,1724.3],[186,1850.7],[188,1980.2],[190,2110.9],[192,2240.5],[194,2365.9],[196,2483.5],[198,2589.3],[200,2678.8],[202,2747.2],[204,2790],[206,2803.3],[208,2784.2],[210,2731.4],[212,2645.4],[214,2529],[216,2386.6],[218,2224.6],[220,2049.7],[222,1869.1],[224,1689.3],[226,1515.6],[228,1352.3],[230,1201.8],[232,1065.7],[234,944.2],[236,837.2],[238,743.6],[240,662.3],[242,592.1],[244,531.7],[246,479.8],[248,435.3],[250,397.3],[252,364.7],[254,336.8],[256,313.1],[258,292.9],[260,275.7],[262,261.1],[264,248.9],[266,238.7],[268,230.3],[270,223.5],[272,218.2],[274,214.3],[276,211.5],[278,210],[280,209.5],[282,210.1],[284,211.7],[286,214.3],[288,218],[290,222.7],[292,228.5],[294,235.4],[296,243.4],[298,252.7],[300,263.3],[302,275.2],[304,288.7],[306,303.8],[308,320.6],[310,339.3],[312,360.1],[314,383.1],[316,408.6],[318,436.7],[320,467.8],[322,502],[324,539.7],[326,581.1],[328,626.6],[330,676.6],[332,731.2],[334,791],[336,856.3],[338,927.3],[340,1004.6],[342,1088.2],[344,1178.4],[346,1275.4],[348,1379.1],[350,1489.4],[352,1605.9],[354,1727.8],[356,1854.3],[358,1983.9],[360,2114.6],[362,2244.1],[364,2369.3],[366,2486.7],[368,2592.1],[370,2681.1],[372,2748.8],[374,2790.8],[376,2803.2],[378,2783.2],[380,2729.4],[382,2642.5],[384,2525.3],[386,2382.3],[388,2219.7],[390,2044.6],[392,1863.9],[394,1684.2],[396,1510.8],[398,1347.8],[400,1197.7],[402,1062],[404,941],[406,834.3],[408,741.1],[410,660.2],[412,590.3],[414,530.1],[416,478.5],[418,434.2],[420,396.3],[422,363.8],[424,336.1],[426,312.5],[428,292.3],[430,275.2],[432,260.7],[434,248.6],[436,238.4],[438,230.1],[440,223.4],[442,218.1],[444,214.2],[446,211.5],[448,209.9],[450,209.5],[452,210.1],[454,211.8],[456,214.4],[458,218.1],[460,222.9],[462,228.7],[464,235.6],[466,243.7],[468,253],[470,263.6],[472,275.6],[474,289.1],[476,304.2],[478,321.1],[480,339.9],[482,360.7],[484,383.8],[486,409.4],[488,437.6],[490,468.7],[492,503],[494,540.8],[496,582.4],[498,628],[500,678],[502,732.9],[504,792.8],[506,858.2],[508,929.5],[510,1006.8],[512,1090.6],[514,1181.1],[516,1278.2],[518,1382.1],[520,1492.6]], "mode": "line", "color": "#1f9bd1"}],
  "lines": [{"type": "vertical", "x": 36, "color": "#bbb", "dash": "3 3"}, {"type": "vertical", "x": 62, "color": "#bbb", "dash": "3 3"}, {"type": "vertical", "x": 110, "color": "#bbb", "dash": "3 3"}],
  "annotations": [{"x": 36, "y": 150, "text": "t₁"}, {"x": 62, "y": 150, "text": "t₂"}, {"x": 110, "y": 150, "text": "t₃"}] }
```

```plot
{ "title": "Figure 4 (right) — Wolves W(t)", "width": 460, "height": 260,
  "xRange": [0, 520], "yRange": [0, 150], "xStep": 100, "yStep": 20, "xLabel": "t (months)", "yLabel": "W",
  "curves": [{"data": [[0,40],[2,40.1],[4,40.3],[6,40.6],[8,41.2],[10,41.9],[12,42.8],[14,43.9],[16,45.3],[18,47],[20,49],[22,51.4],[24,54.1],[26,57.3],[28,60.9],[30,65],[32,69.6],[34,74.7],[36,80.3],[38,86.3],[40,92.6],[42,99.1],[44,105.6],[46,111.9],[48,118],[50,123.5],[52,128.3],[54,132.4],[56,135.7],[58,138.1],[60,139.6],[62,140.4],[64,140.4],[66,139.8],[68,138.7],[70,137.1],[72,135],[74,132.7],[76,130.1],[78,127.3],[80,124.4],[82,121.3],[84,118.2],[86,115.1],[88,111.9],[90,108.8],[92,105.6],[94,102.5],[96,99.5],[98,96.5],[100,93.5],[102,90.7],[104,87.9],[106,85.1],[108,82.5],[110,79.9],[112,77.4],[114,75],[116,72.7],[118,70.5],[120,68.3],[122,66.2],[124,64.2],[126,62.3],[128,60.4],[130,58.7],[132,57],[134,55.4],[136,53.8],[138,52.4],[140,51],[142,49.7],[144,48.4],[146,47.3],[148,46.2],[150,45.2],[152,44.3],[154,43.4],[156,42.7],[158,42],[160,41.4],[162,40.9],[164,40.5],[166,40.2],[168,40.1],[170,40],[172,40.1],[174,40.3],[176,40.6],[178,41.2],[180,41.9],[182,42.8],[184,44],[186,45.4],[188,47.1],[190,49.1],[192,51.4],[194,54.2],[196,57.4],[198,61],[200,65.1],[202,69.7],[204,74.9],[206,80.5],[208,86.4],[210,92.8],[212,99.2],[214,105.8],[216,112.1],[218,118.1],[220,123.6],[222,128.5],[224,132.5],[226,135.8],[228,138.1],[230,139.7],[232,140.4],[234,140.4],[236,139.8],[238,138.6],[240,137],[242,135],[244,132.6],[246,130],[248,127.2],[250,124.3],[252,121.2],[254,118.1],[256,115],[258,111.8],[260,108.7],[262,105.5],[264,102.4],[266,99.4],[268,96.4],[270,93.5],[272,90.6],[274,87.8],[276,85.1],[278,82.4],[280,79.9],[282,77.4],[284,75],[286,72.6],[288,70.4],[290,68.2],[292,66.2],[294,64.2],[296,62.2],[298,60.4],[300,58.6],[302,56.9],[304,55.3],[306,53.8],[308,52.3],[310,50.9],[312,49.6],[314,48.4],[316,47.2],[318,46.2],[320,45.2],[322,44.2],[324,43.4],[326,42.6],[328,42],[330,41.4],[332,40.9],[334,40.5],[336,40.2],[338,40.1],[340,40],[342,40.1],[344,40.3],[346,40.7],[348,41.2],[350,41.9],[352,42.8],[354,44],[356,45.4],[358,47.1],[360,49.1],[362,51.5],[364,54.3],[366,57.5],[368,61.1],[370,65.2],[372,69.9],[374,75],[376,80.6],[378,86.6],[380,92.9],[382,99.4],[384,105.9],[386,112.3],[388,118.3],[390,123.8],[392,128.6],[394,132.6],[396,135.9],[398,138.2],[400,139.7],[402,140.4],[404,140.4],[406,139.8],[408,138.6],[410,137],[412,134.9],[414,132.6],[416,129.9],[418,127.1],[420,124.2],[422,121.2],[424,118.1],[426,114.9],[428,111.7],[430,108.6],[432,105.4],[434,102.3],[436,99.3],[438,96.3],[440,93.4],[442,90.5],[444,87.7],[446,85],[448,82.3],[450,79.8],[452,77.3],[454,74.9],[456,72.6],[458,70.3],[460,68.2],[462,66.1],[464,64.1],[466,62.2],[468,60.3],[470,58.6],[472,56.9],[474,55.3],[476,53.7],[478,52.3],[480,50.9],[482,49.6],[484,48.4],[486,47.2],[488,46.1],[490,45.1],[492,44.2],[494,43.4],[496,42.6],[498,42],[500,41.4],[502,40.9],[504,40.5],[506,40.2],[508,40.1],[510,40],[512,40.1],[514,40.3],[516,40.7],[518,41.2],[520,41.9]], "mode": "line", "color": "#c2185b"}],
  "lines": [{"type": "vertical", "x": 36, "color": "#bbb", "dash": "3 3"}, {"type": "vertical", "x": 62, "color": "#bbb", "dash": "3 3"}, {"type": "vertical", "x": 110, "color": "#bbb", "dash": "3 3"}],
  "annotations": [{"x": 36, "y": 8, "text": "t₁"}, {"x": 62, "y": 8, "text": "t₂"}, {"x": 110, "y": 8, "text": "t₃"}] }
```

To compare the two directly, Stewart puts them on the same axes with different vertical scales (Figure 5). The comparison shows that **the rabbits peak about a quarter of a cycle before the wolves**. This lag is the signature of predator-prey dynamics: the predators respond to the food supply, so they always trail it. It is the same lead-lag pattern economists look for between, say, a price signal and the supply response it triggers.

> **Figure 5 — Comparison of the rabbit and wolf populations.** One set of axes; the left scale is number of rabbits (1000, 2000, 3000), the right scale number of wolves (40, 80, 120). The blue rabbit curve and the magenta wolf curve oscillate with the same period, each wolf peak following a rabbit peak. Times $t_1, t_2, t_3$ marked.

```plot
{ "title": "Figure 5 — R(t) and W(t) on shared axes (wolves scaled ×25)", "width": 520, "height": 300,
  "xRange": [0, 520], "yRange": [0, 3600], "xStep": 100, "yStep": 1000, "xLabel": "t (months)", "yLabel": "rabbits",
  "curves": [
    {"data": [[0,1000],[2,1083.2],[4,1173.1],[6,1269.7],[8,1373],[10,1483],[12,1599.1],[14,1720.8],[16,1847],[18,1976.5],[20,2107.2],[22,2236.8],[24,2362.4],[26,2480.3],[28,2586.5],[30,2676.5],[32,2745.6],[34,2789.2],[36,2803.4],[38,2785.2],[40,2733.4],[42,2648.3],[44,2532.7],[46,2391],[48,2229.4],[50,2054.8],[52,1874.2],[54,1694.3],[56,1520.4],[58,1356.7],[60,1205.9],[62,1069.3],[64,947.5],[66,840],[68,746.1],[70,664.5],[72,594],[74,533.3],[76,481.2],[78,436.5],[80,398.3],[82,365.5],[84,337.6],[86,313.7],[88,293.4],[90,276.1],[92,261.5],[94,249.2],[96,239],[98,230.5],[100,223.7],[102,218.4],[104,214.4],[106,211.6],[108,210],[110,209.5],[112,210],[114,211.6],[116,214.2],[118,217.9],[120,222.6],[122,228.3],[124,235.2],[126,243.2],[128,252.4],[130,263],[132,274.9],[134,288.3],[136,303.3],[138,320.1],[140,338.8],[142,359.5],[144,382.4],[146,407.8],[148,435.9],[150,466.9],[152,501],[154,538.6],[156,579.9],[158,625.3],[160,675.1],[162,729.6],[164,789.3],[166,854.3],[168,925.2],[170,1002.3],[172,1085.7],[174,1175.7],[176,1272.5],[178,1376.1],[180,1486.2],[182,1602.5],[184,1724.3],[186,1850.7],[188,1980.2],[190,2110.9],[192,2240.5],[194,2365.9],[196,2483.5],[198,2589.3],[200,2678.8],[202,2747.2],[204,2790],[206,2803.3],[208,2784.2],[210,2731.4],[212,2645.4],[214,2529],[216,2386.6],[218,2224.6],[220,2049.7],[222,1869.1],[224,1689.3],[226,1515.6],[228,1352.3],[230,1201.8],[232,1065.7],[234,944.2],[236,837.2],[238,743.6],[240,662.3],[242,592.1],[244,531.7],[246,479.8],[248,435.3],[250,397.3],[252,364.7],[254,336.8],[256,313.1],[258,292.9],[260,275.7],[262,261.1],[264,248.9],[266,238.7],[268,230.3],[270,223.5],[272,218.2],[274,214.3],[276,211.5],[278,210],[280,209.5],[282,210.1],[284,211.7],[286,214.3],[288,218],[290,222.7],[292,228.5],[294,235.4],[296,243.4],[298,252.7],[300,263.3],[302,275.2],[304,288.7],[306,303.8],[308,320.6],[310,339.3],[312,360.1],[314,383.1],[316,408.6],[318,436.7],[320,467.8],[322,502],[324,539.7],[326,581.1],[328,626.6],[330,676.6],[332,731.2],[334,791],[336,856.3],[338,927.3],[340,1004.6],[342,1088.2],[344,1178.4],[346,1275.4],[348,1379.1],[350,1489.4],[352,1605.9],[354,1727.8],[356,1854.3],[358,1983.9],[360,2114.6],[362,2244.1],[364,2369.3],[366,2486.7],[368,2592.1],[370,2681.1],[372,2748.8],[374,2790.8],[376,2803.2],[378,2783.2],[380,2729.4],[382,2642.5],[384,2525.3],[386,2382.3],[388,2219.7],[390,2044.6],[392,1863.9],[394,1684.2],[396,1510.8],[398,1347.8],[400,1197.7],[402,1062],[404,941],[406,834.3],[408,741.1],[410,660.2],[412,590.3],[414,530.1],[416,478.5],[418,434.2],[420,396.3],[422,363.8],[424,336.1],[426,312.5],[428,292.3],[430,275.2],[432,260.7],[434,248.6],[436,238.4],[438,230.1],[440,223.4],[442,218.1],[444,214.2],[446,211.5],[448,209.9],[450,209.5],[452,210.1],[454,211.8],[456,214.4],[458,218.1],[460,222.9],[462,228.7],[464,235.6],[466,243.7],[468,253],[470,263.6],[472,275.6],[474,289.1],[476,304.2],[478,321.1],[480,339.9],[482,360.7],[484,383.8],[486,409.4],[488,437.6],[490,468.7],[492,503],[494,540.8],[496,582.4],[498,628],[500,678],[502,732.9],[504,792.8],[506,858.2],[508,929.5],[510,1006.8],[512,1090.6],[514,1181.1],[516,1278.2],[518,1382.1],[520,1492.6]], "mode": "line", "color": "#1f9bd1", "label": "R"},
    {"data": [[0,1000],[2,1001.6],[4,1006.8],[6,1015.7],[8,1028.8],[10,1046.6],[12,1069.4],[14,1098],[16,1133],[18,1175.1],[20,1225.1],[22,1283.9],[24,1352.4],[26,1431.6],[28,1522.2],[30,1625],[32,1740.2],[34,1867.8],[36,2007.2],[38,2156.8],[40,2314.3],[42,2476.5],[44,2639.4],[46,2798.6],[48,2949.3],[50,3087.3],[52,3208.7],[54,3311],[56,3392.3],[58,3452.2],[60,3491.1],[62,3510.2],[64,3511.2],[66,3496.1],[68,3467.2],[70,3426.4],[72,3375.8],[74,3317.3],[76,3252.5],[78,3182.8],[80,3109.4],[82,3033.4],[84,2955.7],[86,2877],[88,2797.9],[90,2719],[92,2640.6],[94,2563.1],[96,2486.7],[98,2411.7],[100,2338.3],[102,2266.6],[104,2196.6],[106,2128.5],[108,2062.4],[110,1998.2],[112,1936],[114,1875.9],[116,1817.7],[118,1761.6],[120,1707.5],[122,1655.4],[124,1605.3],[126,1557.2],[128,1511],[130,1466.8],[132,1424.5],[134,1384.2],[136,1345.7],[138,1309.1],[140,1274.5],[142,1241.7],[144,1210.9],[146,1181.9],[148,1154.9],[150,1129.8],[152,1106.7],[154,1085.6],[156,1066.7],[158,1049.8],[160,1035.2],[162,1022.9],[164,1013.1],[166,1005.9],[168,1001.5],[170,1000],[172,1001.7],[174,1007],[176,1016],[178,1029.3],[180,1047.1],[182,1070.2],[184,1098.9],[186,1134.1],[188,1176.4],[190,1226.6],[192,1285.7],[194,1354.5],[196,1434],[198,1524.9],[200,1628],[202,1743.6],[204,1871.6],[206,2011.3],[208,2161.2],[210,2318.9],[212,2481.1],[214,2644],[216,2803],[218,2953.4],[220,3091],[222,3211.9],[224,3313.6],[226,3394.3],[228,3453.6],[230,3491.9],[232,3510.5],[234,3511],[236,3495.5],[238,3466.2],[240,3425.1],[242,3374.3],[244,3315.6],[246,3250.6],[248,3180.7],[250,3107.3],[252,3031.2],[254,2953.5],[256,2874.8],[258,2795.7],[260,2716.8],[262,2638.4],[264,2560.9],[266,2484.6],[268,2409.6],[270,2336.3],[272,2264.6],[274,2194.7],[276,2126.6],[278,2060.5],[280,1996.4],[282,1934.3],[284,1874.2],[286,1816.1],[288,1760],[290,1706],[292,1653.9],[294,1603.9],[296,1555.8],[298,1509.7],[300,1465.6],[302,1423.3],[304,1383],[306,1344.6],[308,1308.1],[310,1273.5],[312,1240.8],[314,1210],[316,1181.1],[318,1154.1],[320,1129.1],[322,1106.1],[324,1085.1],[326,1066.1],[328,1049.4],[330,1034.8],[332,1022.6],[334,1012.9],[336,1005.8],[338,1001.4],[340,1000],[342,1001.8],[344,1007.2],[346,1016.3],[348,1029.7],[350,1047.7],[352,1070.9],[354,1099.8],[356,1135.2],[358,1177.7],[360,1228.2],[362,1287.5],[364,1356.6],[366,1436.4],[368,1527.7],[370,1631.2],[372,1747.1],[374,1875.5],[376,2015.4],[378,2165.6],[380,2323.4],[382,2485.8],[384,2648.6],[386,2807.4],[388,2957.5],[390,3094.6],[392,3215.1],[394,3316.1],[396,3396.3],[398,3455],[400,3492.7],[402,3510.7],[404,3510.8],[406,3494.9],[408,3465.2],[410,3423.8],[412,3372.7],[414,3313.8],[416,3248.7],[418,3178.7],[420,3105.1],[422,3029],[424,2951.3],[426,2872.5],[428,2793.4],[430,2714.5],[432,2636.2],[434,2558.7],[436,2482.4],[438,2407.5],[440,2334.2],[442,2262.6],[444,2192.7],[446,2124.7],[448,2058.7],[450,1994.6],[452,1932.6],[454,1872.5],[456,1814.5],[458,1758.5],[460,1704.5],[462,1652.5],[464,1602.5],[466,1554.5],[468,1508.4],[470,1464.3],[472,1422.2],[474,1381.9],[476,1343.6],[478,1307.1],[480,1272.6],[482,1239.9],[484,1209.2],[486,1180.3],[488,1153.4],[490,1128.4],[492,1105.5],[494,1084.5],[496,1065.6],[498,1048.9],[500,1034.5],[502,1022.3],[504,1012.7],[506,1005.6],[508,1001.3],[510,1000],[512,1001.9],[514,1007.4],[516,1016.7],[518,1030.1],[520,1048.3]], "mode": "line", "color": "#c2185b", "label": "W"}
  ],
  "annotations": [
    {"x": 470, "y": 1000, "text": "40 wolves", "color": "#c2185b"},
    {"x": 470, "y": 2000, "text": "80 wolves", "color": "#c2185b"},
    {"x": 470, "y": 3000, "text": "120 wolves", "color": "#c2185b"},
    {"x": 36, "y": 3300, "text": "t₁"}, {"x": 62, "y": 3300, "text": "t₂"}, {"x": 110, "y": 3300, "text": "t₃"}
  ] }
```

> **Note — TEC Module 9.6.** Stewart's companion software lets you vary the four coefficients and watch the phase trajectory and the time graphs change. You can do the same with the curves above: increasing $k$ (rabbits breed faster) raises the wolf equilibrium $k/a$; increasing $r$ (wolves die faster) raises the rabbit equilibrium $r/b$.

**How to remember the method.** For any two-species system:

1. Equilibria: set both right-hand sides to 0 and solve simultaneously (factor first!).
2. Eliminate $t$: $dW/dR = (dW/dt)/(dR/dt)$.
3. Direction field and trajectories in the phase plane.
4. Direction of travel: plug a point into $dR/dt$ (or $dW/dt$) and read the sign.
5. Translate the trajectory back into time graphs: turning points of each population lie where its own derivative is 0.

Exercise 7 shows that the equation in step 2 is actually separable here, which gives an implicit equation for the closed curves and *proves* they are closed.

---

## Testing the model against data

Section 1.2 stressed that a model is only useful if its predictions survive comparison with real data. The Hudson's Bay Company has traded furs in Canada since 1670, and its records go back to the 1840s. Figure 6 plots the numbers of pelts traded for the **snowshoe hare** (prey) and the **Canada lynx** (predator) over about 90 years. The coupled oscillations predicted by Lotka-Volterra really do appear, with a period of roughly **10 years**, and the lynx peaks tend to trail the hare peaks.

> **Figure 6 — Relative abundance of hare and lynx from Hudson's Bay Company records.** Time axis from about 1845 to 1935 (labels 1850, 1875, 1900, 1925). Left scale: thousands of hares (0 to 160, ticks every 40). Right scale: thousands of lynx (0 to 9, ticks every 3). The blue hare curve and the magenta lynx curve both oscillate irregularly with peaks roughly every 10 years; hare peaks reach between about 40 and 150 thousand, lynx peaks between about 2 and 7 thousand, and the lynx curve generally lags the hare curve.

(This is historical data, so it is described rather than plotted; reproducing it by eye would invent numbers.)

A caveat worth knowing: pelt counts measure trapping, not populations directly, and ecologists still debate how much of the hare cycle is driven by lynx versus food supply. The fit is good qualitatively, not quantitatively.

---

## Refinements of the model

The basic Lotka-Volterra model has had real success, but it has a weakness: without predators the prey grow *exponentially forever*, which no real habitat allows. A natural fix is to let the prey grow **logistically** (Section 9.4) with carrying capacity $K$:

> **Lotka-Volterra with logistic prey growth.**
> $$\frac{dR}{dt} = kR\left(1 - \frac{R}{K}\right) - aRW \qquad\qquad \frac{dW}{dt} = -rW + bRW$$
> Here $R$, $W$, $k$, $r$, $a$, $b$ are as in (1), and $K$ is the carrying capacity: the largest prey population the habitat could support with no predators present.

The change is small but the consequences are big: the closed loops of Figure 2 typically become **spirals** that wind into the equilibrium point, so the oscillations die out and both populations settle down. Exercises 9 and 10 investigate this model.

Stewart also mentions two other kinds of interaction, explored in Exercise 2:

- **competition**: two species compete for the same resources, so each one *slows* the other's growth (negative $xy$ terms in both equations);
- **cooperation (mutualism)**: each species helps the other, e.g. flowering plants and their insect pollinators (positive $xy$ terms in both equations).

A useful way to classify any such system is by the **signs of the interaction terms**: $(-, +)$ is predator-prey, $(-, -)$ is competition, $(+, +)$ is cooperation. The same sign logic is used far outside biology, for instance in coupled models of competing firms or of interacting asset classes.

---

*End of Unit 1 of Section 9.6. Unit 2 gives the exercises for this section.*
