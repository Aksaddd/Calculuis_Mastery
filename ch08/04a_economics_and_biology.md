# Section 8.4 — Applications to Economics and Biology

*Covers pp. 550–553 of the book (PDF pp. 578–581). Three more "slice, approximate, add, take the limit" stories: consumer surplus in economics, blood flow (Poiseuille's Law) and cardiac output in biology. Examples 1–2.*

---

The section is short, but the method is the one you have now used for area, volume, arc length, work and surface area: chop the quantity into pieces small enough that something is nearly constant on each piece, write the piece as (constant) × (small width), add, and recognise the limit as an integral. Here the "something nearly constant" is a price, a velocity and a dye concentration in turn. Stewart also leaves several other applications (marginal cost, producer surplus, capital formation, Pareto's Law) to the exercises, so treat the exercise set as part of the reading.

---

## Consumer surplus

Back in Section 4.7 the **demand function** $p(x)$ was introduced: $p(x)$ is the price per unit a company must charge if it wants to sell $x$ units. Selling more usually means charging less, so $p$ is decreasing and its graph, the **demand curve**, slopes down (Figure 1). If $X$ units are currently on the market, the going price is $P = p(X)$.

> **Figure 1 — A typical demand curve.** Axes $x$ (quantity) and $p$ (price). A decreasing curve $p = p(x)$ starts high on the $p$-axis and falls to the right. The point $(X, P)$ on the curve is marked, with $P$ labelled on the vertical axis and $X$ on the horizontal axis.

```plot
{ "title": "Figure 1 — A typical demand curve", "width": 460, "height": 300, "xRange": [0, 9], "yRange": [0, 8],
  "xLabel": "x", "yLabel": "p",
  "curves": [{"fn": "7 - 0.6*x + 0.02*x*x", "domain": [0, 8.5], "label": "p = p(x)"}],
  "points": [{"x": 6, "y": 4.12, "label": "(X, P)"}],
  "lines": [{"type": "vertical", "x": 6, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": 4.12, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 6.1, "y": 0.35, "text": "X"}, {"x": 0.2, "y": 4.45, "text": "P"}, {"x": 1.8, "y": 6.8, "text": "p = p(x)"}] }
```

### The Riemann-sum argument

Split $[0, X]$ into $n$ subintervals of width $\Delta x = X/n$ and use right endpoints $x_i$ (Figure 2). Imagine the market had been released in batches. Suppose that after the first $x_{i-1}$ units were sold, only $x_i$ units in total existed, and the price had been set at $p(x_i)$. Then the extra $\Delta x$ units in that batch would still have found buyers, because the demand curve says there are people willing to pay $p(x_i)$ for them. Those buyers value the product at $p(x_i)$ each, yet in reality they pay only $P$. Their saving is

$$(\text{savings per unit})(\text{number of units}) = [p(x_i) - P]\,\Delta x .$$

Adding over all batches of willing consumers gives the total saving

$$\sum_{i=1}^{n} [p(x_i) - P]\,\Delta x ,$$

which is the total area of the rectangles in Figure 2. Here $p(x_i)$ is the price the $i$th batch would have tolerated, $P$ is the price actually paid, and $\Delta x$ is the size of each batch.

> **Figure 2 — Rectangles approximating the savings.** The same demand curve as Figure 1, with the interval $[0, X]$ cut into strips; $x_1$ and a typical $x_i$ are marked on the $x$-axis. Over each strip a rectangle runs from the horizontal line $p = P$ up to the height $p(x_i)$ of the curve at the strip's right endpoint.

```plot
{ "title": "Figure 2 — Savings rectangles [p(xᵢ) − P] Δx", "width": 460, "height": 300, "xRange": [0, 9], "yRange": [0, 8],
  "xLabel": "x", "yLabel": "p",
  "fills": [
    {"polygon": [[0,4.12],[1,4.12],[1,6.42],[0,6.42]]},
    {"polygon": [[1,4.12],[2,4.12],[2,5.88],[1,5.88]]},
    {"polygon": [[2,4.12],[3,4.12],[3,5.38],[2,5.38]]},
    {"polygon": [[3,4.12],[4,4.12],[4,4.92],[3,4.92]]},
    {"polygon": [[4,4.12],[5,4.12],[5,4.50],[4,4.50]]},
    {"polygon": [[5,4.12],[6,4.12],[6,4.12],[5,4.12]]}
  ],
  "curves": [{"fn": "7 - 0.6*x + 0.02*x*x", "domain": [0, 8.5]}],
  "points": [{"x": 6, "y": 4.12, "label": "(X, P)"}],
  "lines": [{"type": "horizontal", "y": 4.12, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 0.9, "y": 0.35, "text": "x₁"}, {"x": 2.9, "y": 0.35, "text": "xᵢ"}, {"x": 6.0, "y": 0.35, "text": "X"}, {"x": 0.2, "y": 3.75, "text": "P"}] }
```

Letting $n \to \infty$ turns the Riemann sum into an integral, and economists give it a name.

> **Definition (1) — Consumer surplus.** For a demand function $p(x)$ with current sales level $X$ and current price $P = p(X)$, the consumer surplus is
> $$\int_0^X [p(x) - P]\,dx .$$
> Here $x$ is the number of units, $p(x)$ is the price at which exactly $x$ units could be sold, $X$ is the quantity actually sold, and $P$ is the price actually charged.

So the consumer surplus measures the total amount consumers save by buying at the market price $P$ when the quantity demanded is $X$. Geometrically (Figure 3) it is the area **under the demand curve and above the horizontal line $p = P$**, from $x = 0$ to $x = X$.

> **Figure 3 — Consumer surplus as an area.** The demand curve $p = p(x)$, the horizontal line $p = P$, and the point $(X, P)$ where they meet. The region between the curve (above) and the line (below), for $0 \le x \le X$, is shaded and labelled "consumer surplus".

```plot
{ "title": "Figure 3 — Consumer surplus", "width": 460, "height": 300, "xRange": [0, 9], "yRange": [0, 8],
  "xLabel": "x", "yLabel": "p",
  "fills": [{"fn": "7 - 0.6*x + 0.02*x*x", "fn2": "4.12", "domain": [0, 6]}],
  "curves": [{"fn": "7 - 0.6*x + 0.02*x*x", "domain": [0, 8.5]}, {"fn": "4.12", "domain": [0, 8.5], "color": "#888"}],
  "points": [{"x": 6, "y": 4.12, "label": "(X, P)"}],
  "annotations": [{"x": 1.2, "y": 5.0, "text": "consumer surplus"}, {"x": 7.3, "y": 3.75, "text": "p = P"}, {"x": 1.8, "y": 6.9, "text": "p = p(x)"}, {"x": 6.0, "y": 0.35, "text": "X"}] }
```

**Commentary.** Notice the shape of the argument: the surplus is not money anybody hands over, it is the gap between *willingness to pay* (the curve) and *price paid* (the line). That is why it is an area *between* two graphs, exactly as in Section 6.1, with "top minus bottom" $= p(x) - P$. If you later meet welfare economics, deadweight loss, or the payoff diagram of an option, you will see the same picture: a value integrated over the region where one curve sits above a threshold. Producer surplus (Exercise 6) is the mirror image, the area *above* the supply curve and *below* $p = P$.

### Example 1 — Consumer surplus for a quadratic demand curve

The demand for a product, in dollars, is $p = 1200 - 0.2x - 0.0001x^2$. Find the consumer surplus when the sales level is 500.

*Solution.* The sales level gives $X = 500$, so the market price is the demand curve evaluated there:

$$P = 1200 - (0.2)(500) - (0.0001)(500)^2 = 1200 - 100 - 25 = 1075 .$$

Now apply Definition 1. Subtracting $P$ inside the integrand first keeps the algebra light:

$$\int_0^{500} [p(x) - P]\,dx = \int_0^{500} \left(1200 - 0.2x - 0.0001x^2 - 1075\right) dx = \int_0^{500} \left(125 - 0.2x - 0.0001x^2\right) dx .$$

Antidifferentiate term by term:

$$= \left[\,125x - 0.1x^2 - (0.0001)\frac{x^3}{3}\,\right]_0^{500}
= (125)(500) - (0.1)(500)^2 - \frac{(0.0001)(500)^3}{3} .$$

Numerically that is $62{,}500 - 25{,}000 - 4{,}166.67$, so the consumer surplus is

$$\approx \$33{,}333.33 .$$

A quick sanity check: the integrand $125 - 0.2x - 0.0001x^2$ equals $125$ at $x = 0$ and $0$ at $x = 500$ (as it must, since $p(X) = P$), so the region is roughly a triangle of base 500 and height 125, area $31{,}250$. The curve bows slightly outward, so a bit more than that is right.

```plot
{ "title": "Example 1 — p = 1200 − 0.2x − 0.0001x², X = 500", "width": 460, "height": 300, "xRange": [0, 800], "yRange": [900, 1220],
  "xStep": 100, "yStep": 50, "xLabel": "x", "yLabel": "p",
  "fills": [{"fn": "1200 - 0.2*x - 0.0001*x*x", "fn2": "1075", "domain": [0, 500]}],
  "curves": [{"fn": "1200 - 0.2*x - 0.0001*x*x", "domain": [0, 800]}, {"fn": "1075", "domain": [0, 800], "color": "#888"}],
  "points": [{"x": 500, "y": 1075, "label": "(500, 1075)"}],
  "annotations": [{"x": 80, "y": 1110, "text": "surplus ≈ $33,333"}] }
```

---

## Blood flow

In Example 7 of Section 3.7 we met the **law of laminar flow**:

$$v(r) = \frac{P}{4\eta l}\,(R^2 - r^2),$$

the velocity of blood at distance $r$ from the central axis of a vessel. Here $R$ is the radius of the vessel, $l$ its length, $P$ the pressure difference between its two ends, and $\eta$ the viscosity of the blood; $0 \le r \le R$. The velocity is largest on the axis ($r = 0$) and drops to zero at the wall ($r = R$).

We want the **flux** (or rate of flow): the volume of blood crossing a cross-section per unit time. Because the velocity depends on $r$, slice the circular cross-section into thin rings using equally spaced radii $r_1, r_2, \dots$. The ring between $r_{i-1}$ and $r_i$ has area approximately

$$2\pi r_i\,\Delta r, \qquad \Delta r = r_i - r_{i-1},$$

(its circumference times its thickness; see Figure 4).

> **Figure 4 — A thin ring of the cross-section.** A circle (the vessel's cross-section) with a thin annulus of outer radius $r_i$ and thickness $\Delta r$ drawn inside it; the radius $r_i$ and the width $\Delta r$ are labelled.

```plot
{ "title": "Figure 4 — Ring of radius rᵢ and width Δr", "width": 360, "height": 340, "xRange": [-1.2, 1.2], "yRange": [-1.2, 1.2],
  "xLabel": "", "yLabel": "",
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#333"},
    {"param": {"x": "0.65*cos(t)", "y": "0.65*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"param": {"x": "0.55*cos(t)", "y": "0.55*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"}
  ],
  "arrows": [{"from": [0, 0], "to": [0.46, 0.46], "color": "#24603a", "label": "rᵢ"}],
  "annotations": [{"x": 0.6, "y": -0.05, "text": "Δr"}] }
```

If $\Delta r$ is small, the velocity hardly changes across the ring, so we use $v(r_i)$ throughout it. Volume per unit time through the ring is then area × speed:

$$(2\pi r_i\,\Delta r)\,v(r_i) = 2\pi r_i\,v(r_i)\,\Delta r ,$$

and the total over the whole cross-section is approximately

$$\sum_{i=1}^{n} 2\pi r_i\,v(r_i)\,\Delta r .$$

Figure 5 shows the idea: each ring carries its own speed, and the speeds grow toward the centre. Refining the rings improves the approximation.

> **Figure 5 — The cross-section split into rings.** Concentric rings filling the vessel's circular cross-section; in the book the inner rings are shaded more strongly to show that velocity, and so volume per unit time, increases toward the centre.

```plot
{ "title": "Figure 5 — Concentric rings (speed grows toward the centre)", "width": 360, "height": 340, "xRange": [-1.2, 1.2], "yRange": [-1.2, 1.2],
  "xLabel": "", "yLabel": "",
  "fills": [
    {"polygon": [[1,0],[0.809,0.588],[0.309,0.951],[-0.309,0.951],[-0.809,0.588],[-1,0],[-0.809,-0.588],[-0.309,-0.951],[0.309,-0.951],[0.809,-0.588]], "opacity": 0.08},
    {"polygon": [[0.8,0],[0.647,0.47],[0.247,0.761],[-0.247,0.761],[-0.647,0.47],[-0.8,0],[-0.647,-0.47],[-0.247,-0.761],[0.247,-0.761],[0.647,-0.47]], "opacity": 0.12},
    {"polygon": [[0.6,0],[0.485,0.353],[0.185,0.571],[-0.185,0.571],[-0.485,0.353],[-0.6,0],[-0.485,-0.353],[-0.185,-0.571],[0.185,-0.571],[0.485,-0.353]], "opacity": 0.16},
    {"polygon": [[0.4,0],[0.324,0.235],[0.124,0.38],[-0.124,0.38],[-0.324,0.235],[-0.4,0],[-0.324,-0.235],[-0.124,-0.38],[0.124,-0.38],[0.324,-0.235]], "opacity": 0.2},
    {"polygon": [[0.2,0],[0.162,0.118],[0.062,0.19],[-0.062,0.19],[-0.162,0.118],[-0.2,0],[-0.162,-0.118],[-0.062,-0.19],[0.062,-0.19],[0.162,-0.118]], "opacity": 0.25}
  ],
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#333"},
    {"param": {"x": "0.8*cos(t)", "y": "0.8*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"param": {"x": "0.6*cos(t)", "y": "0.6*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"param": {"x": "0.4*cos(t)", "y": "0.4*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"param": {"x": "0.2*cos(t)", "y": "0.2*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"}
  ] }
```

Taking the limit gives the exact **flux** (or **discharge**), the volume passing a cross-section per unit time:

$$F = \lim_{n\to\infty} \sum_{i=1}^{n} 2\pi r_i\,v(r_i)\,\Delta r = \int_0^R 2\pi r\,v(r)\,dr .$$

Substitute the laminar-flow velocity and pull out the constants:

$$F = \int_0^R 2\pi r\,\frac{P}{4\eta l}(R^2 - r^2)\,dr = \frac{\pi P}{2\eta l}\int_0^R (R^2 r - r^3)\,dr
= \frac{\pi P}{2\eta l}\left[\,R^2\frac{r^2}{2} - \frac{r^4}{4}\,\right]_{r=0}^{r=R}$$

$$= \frac{\pi P}{2\eta l}\left[\frac{R^4}{2} - \frac{R^4}{4}\right] = \frac{\pi P}{2\eta l}\cdot\frac{R^4}{4} = \frac{\pi P R^4}{8\eta l}.$$

> **Poiseuille's Law (2).**
> $$F = \frac{\pi P R^4}{8\eta l}$$
> where $F$ is the flux (volume of blood per unit time through a cross-section), $P$ is the pressure difference between the ends of the vessel, $R$ is the vessel's radius, $\eta$ is the blood's viscosity, and $l$ is the vessel's length.

The striking feature is $R^4$: **flux is proportional to the fourth power of the radius.** Halve a vessel's radius and, at the same pressure, the flow drops by a factor of 16. That is the mathematics behind Exercise 16: a modest narrowing of the arteries forces a large rise in blood pressure if the flow is to be maintained.

**Commentary.** The "ring" slice ($dA = 2\pi r\,dr$) is the same one you used for cylindrical shells in Section 6.3, and it will reappear as the polar area element $r\,dr\,d\theta$ in Chapter 15. Whenever a quantity depends only on distance from a centre, think rings.

---

## Cardiac output

> **Figure 6 — The human cardiovascular system.** A schematic of the heart and its main vessels: veins bringing blood back into the right atrium; the pulmonary arteries carrying it to the lungs; the pulmonary veins returning it to the left atrium; and the aorta carrying it out to the body. (A diagram, not a graph, so it is described rather than plotted.)

Blood comes back from the body through the veins into the right atrium, is pumped through the pulmonary arteries to the lungs to pick up oxygen, returns through the pulmonary veins to the left atrium, and leaves for the rest of the body through the aorta. The **cardiac output** is the volume of blood the heart pumps per unit time, that is, the rate of flow into the aorta.

It is measured by the **dye dilution method**. A known amount of dye is injected into the right atrium; it passes through the heart into the aorta, where a probe records the dye concentration at equally spaced times over $[0, T]$ until the dye has cleared. Let $c(t)$ be the concentration at time $t$.

Split $[0, T]$ into subintervals of length $\Delta t$. In the subinterval from $t_{i-1}$ to $t_i$ a volume of about $F\,\Delta t$ of blood passes the probe (where $F$ is the unknown flow rate), carrying dye at concentration about $c(t_i)$. So the dye passing in that subinterval is approximately

$$(\text{concentration})(\text{volume}) = c(t_i)\,(F\,\Delta t),$$

and the total dye is approximately

$$\sum_{i=1}^{n} c(t_i)\,F\,\Delta t = F\sum_{i=1}^{n} c(t_i)\,\Delta t .$$

Letting $n \to \infty$, the amount of dye is $A = F\int_0^T c(t)\,dt$. Solving for $F$:

> **Cardiac output (3).**
> $$F = \frac{A}{\displaystyle\int_0^T c(t)\,dt}$$
> where $F$ is the cardiac output (volume of blood per unit time), $A$ is the known amount of dye injected, $c(t)$ is the dye concentration measured in the aorta at time $t$, and $T$ is the time by which the dye has cleared.

$A$ is known in advance, and the integral is estimated from the concentration readings with a numerical rule from Section 7.7.

**Commentary.** The logic is a conservation law: every milligram injected must eventually pass the probe. The integral $\int c\,dt$ is "how much dye per unit of blood flow passed", so dividing the total dye by it recovers the flow. The same idea (total quantity = rate × integral of concentration) is used in pharmacokinetics, where $\int c\,dt$ is the "area under the curve" (AUC) that governs drug exposure.

### Example 2 — Estimating cardiac output with Simpson's Rule

A 5-mg bolus of dye is injected into a right atrium. The concentration of dye (mg/L) is measured in the aorta at one-second intervals as in the table. Estimate the cardiac output.

**Table — Dye concentration $c(t)$ (mg/L) at time $t$ (s)**

| $t$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $c(t)$ | 0 | 0.4 | 2.8 | 6.5 | 9.8 | 8.9 | 6.1 | 4.0 | 2.3 | 1.1 | 0 |

*Solution.* Here $A = 5$ mg, $\Delta t = 1$ s and $T = 10$ s. Ten subintervals is an even number, so Simpson's Rule applies, with coefficients $1, 4, 2, 4, \dots, 2, 4, 1$:

$$\int_0^{10} c(t)\,dt \approx \frac{1}{3}\Big[\,0 + 4(0.4) + 2(2.8) + 4(6.5) + 2(9.8) + 4(8.9) + 2(6.1) + 4(4.0) + 2(2.3) + 4(1.1) + 0\,\Big].$$

The odd-indexed readings $0.4 + 6.5 + 8.9 + 4.0 + 1.1 = 20.9$ are multiplied by 4, giving $83.6$; the even interior readings $2.8 + 9.8 + 6.1 + 2.3 = 21.0$ are multiplied by 2, giving $42.0$. So

$$\int_0^{10} c(t)\,dt \approx \frac{1}{3}(125.6) \approx 41.87 .$$

Formula 3 then gives

$$F = \frac{A}{\int_0^{10} c(t)\,dt} \approx \frac{5}{41.87} \approx 0.12 \text{ L/s} = 7.2 \text{ L/min}.$$

Units check: mg divided by (mg/L)·s is L/s. Multiplying by 60 converts to litres per minute, and about 5 to 8 L/min is indeed a typical resting cardiac output.

```plot
{ "title": "Example 2 — Dye concentration readings", "width": 460, "height": 280, "xRange": [0, 10.5], "yRange": [0, 11],
  "xStep": 1, "yStep": 2, "xLabel": "t (s)", "yLabel": "c (mg/L)",
  "fills": [{"polygon": [[0,0],[1,0.4],[2,2.8],[3,6.5],[4,9.8],[5,8.9],[6,6.1],[7,4.0],[8,2.3],[9,1.1],[10,0]]}],
  "curves": [{"data": [[0,0],[1,0.4],[2,2.8],[3,6.5],[4,9.8],[5,8.9],[6,6.1],[7,4.0],[8,2.3],[9,1.1],[10,0]], "mode": "line"},
             {"data": [[0,0],[1,0.4],[2,2.8],[3,6.5],[4,9.8],[5,8.9],[6,6.1],[7,4.0],[8,2.3],[9,1.1],[10,0]], "mode": "scatter"}] }
```

---

*End of Unit 1 of Section 8.4. Unit 2 covers the exercises: marginal cost and revenue, consumer and producer surplus, capital formation, Pareto's Law, Poiseuille's Law and cardiac output.*
