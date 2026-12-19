# Section 9.2 — Direction Fields

*Covers pp. 572–575 of the book (PDF pp. 600–603). Most differential equations have no formula for their solutions; this unit shows how to read the shape of the solutions straight off the equation by drawing its direction field. Examples 1–2, Figures 1–11, Equation 1 and autonomous equations.*

---

Section 9.1 built models; Section 9.3 will solve some of them with formulas. In between sits an uncomfortable fact: for most first-order equations no explicit solution formula exists at all. That does not leave you helpless. Two tools work on essentially *any* equation $y' = F(x, y)$:

- a **graphical** tool, the direction field, which shows you the shape of every solution at once (this unit), and
- a **numerical** tool, Euler's method, which produces approximate values of one particular solution (Unit 2).

Both rest on the same observation: a first-order equation is a rule that hands you the *slope* of the solution at every point of the plane.

---

## Direction Fields

Take the initial-value problem

$$y' = x + y \qquad y(0) = 1$$

and suppose you want its graph without knowing a formula for $y$. Read the equation literally. It says: *wherever the graph of a solution passes through a point $(x, y)$, its slope there equals $x + y$.* The graph of a solution is called a **solution curve**, and the equation is a slope-dispenser for it (Figure 1): at $(x_1, y_1)$ the slope is $x_1 + y_1$; at $(x_2, y_2)$ it is $x_2 + y_2$.

> **Figure 1 — A solution of $y' = x + y$.** A rising, upward-bending solution curve with two marked points $(x_1, y_1)$ and $(x_2, y_2)$. Labels at the points state that the slope at $(x_1, y_1)$ is $x_1 + y_1$ and the slope at $(x_2, y_2)$ is $x_2 + y_2$. (Drawn here with the actual solution through $(0, 1)$, which is $y = 2e^x - x - 1$, and the points at $x = -1$ and $x = 0.5$.)

```plot
{ "title": "Figure 1 — a solution curve of y′ = x + y", "width": 460, "height": 300,
  "xRange": [-2, 1.2], "yRange": [-0.5, 3], "xLabel": "x", "yLabel": "y",
  "curves": [{"fn": "2*exp(x) - x - 1", "color": "#24603a", "width": 2}],
  "points": [{"x": -1, "y": 0.7358, "label": "(x₁, y₁): slope x₁ + y₁"},
             {"x": 0.5, "y": 1.7974, "label": "(x₂, y₂): slope x₂ + y₂"}] }
```

Since our curve passes through $(0, 1)$, its slope there is $0 + 1 = 1$. So, very close to $(0, 1)$, the solution curve is practically the short segment of slope 1 through that point (Figure 2). This is just local linearity from Section 3.10: zoom in on a differentiable curve and it looks like its tangent line.

> **Figure 2 — Beginning of the solution curve through $(0, 1)$.** A short line segment of slope 1 centred at the point $(0, 1)$, labelled "Slope at $(0, 1)$ is $0 + 1 = 1$."

```plot
{ "title": "Figure 2 — the first piece of the solution through (0, 1)", "width": 420, "height": 280,
  "xRange": [-1.5, 1.5], "yRange": [-0.5, 2.5], "xLabel": "x", "yLabel": "y",
  "curves": [{"data": [[-0.3, 0.7], [0.3, 1.3]], "mode": "line", "color": "#24603a", "width": 2.5}],
  "points": [{"x": 0, "y": 1, "label": "(0, 1): slope 0 + 1 = 1"}] }
```

Now do this everywhere, not just at $(0, 1)$: at many grid points $(x, y)$ draw a tiny segment with slope $x + y$. The resulting picture is the **direction field** of the equation (Figure 3). For instance the segment at $(1, 2)$ has slope $1 + 2 = 3$, so it is steep; along the line $x + y = 0$ the segments are horizontal; below that line they all point downhill. The field shows, at a glance, which way a solution curve must travel through any point.

> **Figure 3 — Direction field for $y' = x + y$.** Short segments on a grid over roughly $-2 \le x \le 2.5$, $-2 \le y \le 3$, each with slope $x + y$: flat along the line $y = -x$, steep and positive in the upper right, steep and negative in the lower left. The point $(0, 1)$ is marked.

```plot
{ "title": "Figure 3 — direction field for y′ = x + y", "width": 460, "height": 340,
  "xRange": [-2, 2.5], "yRange": [-2, 3], "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "x + y", "grid": [15, 15], "mode": "slope"},
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}] }
```

With the field drawn, sketching the solution through $(0, 1)$ is a matter of following the arrows: start at $(0, 1)$ and draw a curve that runs **parallel to the nearby segments** at every point, both to the right and to the left (Figure 4). The curve never cuts across the segments; it is threaded through them like a stream line through a current.

> **Figure 4 — The solution curve through $(0, 1)$.** The direction field of Figure 3 with the solution curve through $(0, 1)$ drawn in, tangent to the segments everywhere. (The red curve is the exact solution $y = 2e^x - x - 1$, which you will be able to derive in Section 9.5.)

```plot
{ "title": "Figure 4 — the solution curve through (0, 1)", "width": 460, "height": 340,
  "xRange": [-2, 2.5], "yRange": [-2, 3], "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "x + y", "grid": [15, 15], "mode": "slope"},
  "curves": [{"fn": "2*exp(x) - x - 1", "color": "#24603a", "width": 2.2, "label": "solution through (0, 1)"}],
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}] }
```

### The general picture

Everything above works for any first-order equation that can be written as

$$y' = F(x, y)$$

where $F(x, y)$ is some expression in $x$ and $y$. Here $x$ is the independent variable, $y = y(x)$ is the unknown function, $y'$ is its derivative, and $F$ is the rule that assigns a slope to each point $(x, y)$ of the plane.

> **Definition (direction field).** For the equation $y' = F(x, y)$, a **direction field** (or **slope field**) is the picture obtained by drawing, at many points $(x, y)$, a short line segment with slope $F(x, y)$. Each segment shows the direction in which a solution curve through that point is heading, so the field lets you visualize the general shape of all the solution curves at once.

Two practical remarks. First, the field contains *every* solution: choosing an initial condition $y(x_0) = y_0$ simply picks which curve you thread through the field, starting at $(x_0, y_0)$. Second, the field is only as informative as it is dense; a coarse field can hide fast turns. Computers make dense fields cheap, which is why Stewart switches to computer-drawn fields after Example 1.

---

### Example 1 — Sketching a direction field by hand

(a) Sketch the direction field for the differential equation $y' = x^2 + y^2 - 1$.
(b) Use part (a) to sketch the solution curve that passes through the origin.

*Solution.*

(a) The only thing you need is the slope $F(x, y) = x^2 + y^2 - 1$ at a grid of points. Compute a chart, row by row:

**Table — Slopes $y' = x^2 + y^2 - 1$ at grid points**

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | ... |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $y$ | $0$ | $0$ | $0$ | $0$ | $0$ | $1$ | $1$ | $1$ | $1$ | $1$ | ... |
| $y' = x^2 + y^2 - 1$ | $3$ | $0$ | $-1$ | $0$ | $3$ | $4$ | $1$ | $0$ | $1$ | $4$ | ... |

For example at $(-2, 0)$: $4 + 0 - 1 = 3$; at $(0, 0)$: $0 + 0 - 1 = -1$; at $(1, 1)$: $1 + 1 - 1 = 1$. Continuing for $y = -1, \pm 2$ and drawing a short segment with the computed slope at each point gives the direction field of Figure 5.

Notice the structure before you even finish the chart: the slope depends only on $x^2 + y^2$, the squared distance from the origin. So the segments are **horizontal on the unit circle** $x^2 + y^2 = 1$, **negative inside** it (where the slope is between $-1$ and $0$), and **positive and increasingly steep outside** it. Spotting such level sets of $F$ (called *isoclines*: curves along which the slope is constant) is the fastest way to sketch a field by hand.

> **Figure 5 — Direction field for $y' = x^2 + y^2 - 1$.** Segments at the integer grid points of $-2 \le x \le 2$, $-2 \le y \le 2$, with slopes from the chart: slope $-1$ at the origin, horizontal at $(\pm 1, 0)$ and $(0, \pm 1)$, slope 1 at $(\pm1, \pm1)$, steep (3 or more) near the edges.

```plot
{ "title": "Figure 5 — direction field for y′ = x² + y² − 1", "width": 420, "height": 400,
  "xRange": [-2.4, 2.4], "yRange": [-2.4, 2.4], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "x*x + y*y - 1", "grid": [9, 9], "mode": "slope"} }
```

(b) Start at the origin. The segment there has slope $-1$, so the curve heads down to the right. Keep drawing so that the curve stays parallel to the nearby segments: it descends while inside the unit circle, flattens out as it reaches the circle (near $x \approx 0.85$, $y \approx -0.52$), and then turns upward, climbing ever more steeply once it is outside. Return to the origin and go left: going left along slope $-1$ means *rising*, so the curve climbs to the circle, levels off near $x \approx -0.85$, and then falls steeply. The result is Figure 6: an S-shaped curve, symmetric about the origin.

(The symmetry is no accident: if $y(x)$ solves the equation, so does $-y(-x)$, because $F(-x, -y) = F(x, y)$. Checking symmetries like this is a good sanity test on a hand sketch.) $\blacksquare$

> **Figure 6 — The solution curve through the origin.** The field of Figure 5 with the solution through $(0, 0)$: falling through the origin with slope $-1$, a local minimum near $(0.85, -0.52)$ and a local maximum near $(-0.85, 0.52)$, then shooting up on the right and down on the left.

```plot
{ "title": "Figure 6 — solution of y′ = x² + y² − 1 through (0, 0)", "width": 420, "height": 400,
  "xRange": [-2.4, 2.4], "yRange": [-2.4, 2.4], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "x*x + y*y - 1", "grid": [9, 9], "mode": "slope"},
  "curves": [{"data": [[-2.3,-3.3021],[-2.2,-2.167],[-2.1,-1.4774],[-2,-1.0045],[-1.9,-0.6556],[-1.8,-0.386],[-1.7,-0.1718],[-1.6,0.0015],[-1.5,0.1425],[-1.4,0.2571],[-1.3,0.3487],[-1.2,0.42],[-1.1,0.4724],[-1,0.5069],[-0.9,0.5239],[-0.8,0.5239],[-0.7,0.5069],[-0.6,0.4734],[-0.5,0.424],[-0.4,0.3599],[-0.3,0.2826],[-0.2,0.1947],[-0.1,0.0993],[0,0],[0.1,-0.0993],[0.2,-0.1947],[0.3,-0.2826],[0.4,-0.3599],[0.5,-0.424],[0.6,-0.4734],[0.7,-0.5069],[0.8,-0.5239],[0.9,-0.5239],[1,-0.5069],[1.1,-0.4724],[1.2,-0.42],[1.3,-0.3487],[1.4,-0.2571],[1.5,-0.1425],[1.6,-0.0015],[1.7,0.1718],[1.8,0.386],[1.9,0.6556],[2,1.0045],[2.1,1.4774],[2.2,2.167],[2.3,3.3021]], "mode": "line", "color": "#24603a", "width": 2.2}],
  "points": [{"x": 0, "y": 0, "label": "(0, 0)"}] }
```

### Computer-drawn fields

A hand-drawn field with 25 segments already shows the shape; a field with hundreds of segments shows it with real accuracy. Computing that many slopes is tedious for a person and trivial for a machine. Figure 7 is a dense computer-drawn field for the same equation, and Figure 8 uses it to draw the solution curves with $y$-intercepts $-2, -1, 0, 1$ and $2$. (TEC Module 9.2A lets you experiment with fields and solution curves for many equations.)

> **Figure 7 — Computer-drawn direction field for $y' = x^2 + y^2 - 1$.** A dense grid of short segments over $-3 \le x \le 3$, $-3 \le y \le 3$.

```plot
{ "title": "Figure 7 — dense direction field for y′ = x² + y² − 1", "width": 440, "height": 420,
  "xRange": [-3, 3], "yRange": [-3, 3], "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "x*x + y*y - 1", "grid": [21, 21], "mode": "slope"} }
```

> **Figure 8 — Solution curves with $y$-intercepts $-2, -1, 0, 1, 2$.** The field of Figure 7 with five solution curves. The curves through $(0, \pm 1)$ are horizontal there (they sit on the circle where the slope is 0); the curves through $(0, \pm 2)$ are steep. Every curve eventually blows up: outside the unit circle the slope $x^2 + y^2 - 1$ grows faster than the curve can escape, so the solutions shoot off to $+\infty$ on the right and $-\infty$ on the left in finite $x$.

```plot
{ "title": "Figure 8 — solution curves of y′ = x² + y² − 1", "width": 440, "height": 420,
  "xRange": [-3, 3], "yRange": [-3, 3], "xLabel": "x", "yLabel": "y",
  "field": {"dx": "1", "dy": "x*x + y*y - 1", "grid": [21, 21], "mode": "slope"},
  "curves": [
    {"data": [[-0.2,-2.9816],[-0.1,-2.3738],[0,-2],[0.1,-1.7504],[0.2,-1.5732],[0.3,-1.4405],[0.4,-1.3359],[0.5,-1.2488],[0.6,-1.172],[0.7,-1.1006],[0.8,-1.0307],[0.9,-0.9593],[1,-0.8839],[1.1,-0.8023],[1.2,-0.7124],[1.3,-0.612],[1.4,-0.4986],[1.5,-0.3692],[1.6,-0.2199],[1.7,-0.0455],[1.8,0.1615],[1.9,0.4124],[2,0.7252],[2.1,1.1313],[2.2,1.6906],[2.3,2.5355],[2.35,3.2]], "mode": "line", "color": "#1f6fb2", "width": 2},
    {"data": [[-1.2,-2.5429],[-1.1,-2.0019],[-1,-1.6598],[-0.9,-1.4323],[-0.8,-1.2775],[-0.7,-1.1719],[-0.6,-1.101],[-0.5,-1.0548],[-0.4,-1.0264],[-0.3,-1.0105],[-0.2,-1.003],[-0.1,-1.0004],[0,-1],[0.1,-0.9997],[0.2,-0.9976],[0.3,-0.9922],[0.4,-0.9823],[0.5,-0.9669],[0.6,-0.9451],[0.7,-0.916],[0.8,-0.879],[0.9,-0.8332],[1,-0.7778],[1.1,-0.7118],[1.2,-0.634],[1.3,-0.5429],[1.4,-0.4363],[1.5,-0.3118],[1.6,-0.1655],[1.7,0.0078],[1.8,0.2157],[1.9,0.47],[2,0.79],[2.1,1.2098],[2.2,1.7953],[2.3,2.6962]], "mode": "line", "color": "#2f8f5b", "width": 2},
    {"data": [[-2.3,-3.3021],[-2.2,-2.167],[-2.1,-1.4774],[-2,-1.0045],[-1.9,-0.6556],[-1.8,-0.386],[-1.7,-0.1718],[-1.6,0.0015],[-1.5,0.1425],[-1.4,0.2571],[-1.3,0.3487],[-1.2,0.42],[-1.1,0.4724],[-1,0.5069],[-0.9,0.5239],[-0.8,0.5239],[-0.7,0.5069],[-0.6,0.4734],[-0.5,0.424],[-0.4,0.3599],[-0.3,0.2826],[-0.2,0.1947],[-0.1,0.0993],[0,0],[0.1,-0.0993],[0.2,-0.1947],[0.3,-0.2826],[0.4,-0.3599],[0.5,-0.424],[0.6,-0.4734],[0.7,-0.5069],[0.8,-0.5239],[0.9,-0.5239],[1,-0.5069],[1.1,-0.4724],[1.2,-0.42],[1.3,-0.3487],[1.4,-0.2571],[1.5,-0.1425],[1.6,-0.0015],[1.7,0.1718],[1.8,0.386],[1.9,0.6556],[2,1.0045],[2.1,1.4774],[2.2,2.167],[2.3,3.3021]], "mode": "line", "color": "#24603a", "width": 2},
    {"data": [[-2.3,-2.6962],[-2.2,-1.7953],[-2.1,-1.2098],[-2,-0.79],[-1.9,-0.47],[-1.8,-0.2157],[-1.7,-0.0078],[-1.6,0.1655],[-1.5,0.3118],[-1.4,0.4363],[-1.3,0.5429],[-1.2,0.634],[-1.1,0.7118],[-1,0.7778],[-0.9,0.8332],[-0.8,0.879],[-0.7,0.916],[-0.6,0.9451],[-0.5,0.9669],[-0.4,0.9823],[-0.3,0.9922],[-0.2,0.9976],[-0.1,0.9997],[0,1],[0.1,1.0004],[0.2,1.003],[0.3,1.0105],[0.4,1.0264],[0.5,1.0548],[0.6,1.101],[0.7,1.1719],[0.8,1.2775],[0.9,1.4323],[1,1.6598],[1.1,2.0019],[1.2,2.5429]], "mode": "line", "color": "#2f8f5b", "width": 2},
    {"data": [[-2.35,-3.2],[-2.3,-2.5355],[-2.2,-1.6906],[-2.1,-1.1313],[-2,-0.7252],[-1.9,-0.4124],[-1.8,-0.1615],[-1.7,0.0455],[-1.6,0.2199],[-1.5,0.3692],[-1.4,0.4986],[-1.3,0.612],[-1.2,0.7124],[-1.1,0.8023],[-1,0.8839],[-0.9,0.9593],[-0.8,1.0307],[-0.7,1.1006],[-0.6,1.172],[-0.5,1.2488],[-0.4,1.3359],[-0.3,1.4405],[-0.2,1.5732],[-0.1,1.7504],[0,2],[0.1,2.3738],[0.2,2.9816]], "mode": "line", "color": "#1f6fb2", "width": 2}
  ],
  "points": [{"x": 0, "y": -2}, {"x": 0, "y": -1}, {"x": 0, "y": 0}, {"x": 0, "y": 1}, {"x": 0, "y": 2}] }
```

---

## Direction fields in a physical model: an electric circuit

Direction fields earn their keep in applications, where they answer qualitative questions ("what happens in the long run?") without any solving.

Consider the simple circuit of Figure 9. A battery or generator supplies an **electromotive force** of $E(t)$ volts (V), which drives a current of $I(t)$ amperes (A) at time $t$. The circuit also contains a **resistor** with resistance $R$ ohms ($\Omega$) and an **inductor** with inductance $L$ henries (H), plus a switch.

> **Figure 9 — A simple RL circuit.** A closed loop containing an electromotive force $E$ (drawn as a circle), a resistor $R$ (zig-zag) on one side, an inductor $L$ (coil) on the other, and a switch on the bottom wire. (Circuit diagram; not plottable.)

Two physical laws give the equation:

- **Ohm's Law:** the voltage drop across the resistor is $RI$.
- The voltage drop across the inductor is $L\,\dfrac{dI}{dt}$: an inductor resists *changes* in current.
- **Kirchhoff's voltage law:** the voltage drops around the loop add up to the supplied voltage $E(t)$.

Putting these together:

> **Equation (1) — The RL circuit.**
> $$L\,\frac{dI}{dt} + RI = E(t)$$
> Here $I = I(t)$ is the current in amperes at time $t$ (seconds), $\dfrac{dI}{dt}$ is its rate of change, $L$ is the inductance in henries, $R$ the resistance in ohms, and $E(t)$ the supplied voltage in volts.

This is a first-order differential equation for the current. (In Section 9.5 you will solve it exactly as a linear equation; here we only look at it.)

### Example 2 — The current in an RL circuit

In the circuit of Figure 9, suppose $R = 12\ \Omega$, $L = 4$ H, and a battery supplies a constant $60$ V.
(a) Draw a direction field for Equation 1 with these values.
(b) What can you say about the limiting value of the current?
(c) Identify any equilibrium solutions.
(d) If the switch is closed at $t = 0$, so that $I(0) = 0$, use the direction field to sketch the solution curve.

*Solution.*

(a) Substitute $L = 4$, $R = 12$, $E(t) = 60$ into Equation 1:

$$4\,\frac{dI}{dt} + 12I = 60 \qquad\text{or, dividing by 4,}\qquad \frac{dI}{dt} = 15 - 3I$$

The slope at a point $(t, I)$ is $15 - 3I$. It does not depend on $t$, so every horizontal row of the field has identical segments. At $I = 5$ the slope is $0$; below $I = 5$ it is positive (e.g. $15$ at $I = 0$); above it is negative (e.g. $-3$ at $I = 6$). That gives the direction field of Figure 10.

> **Figure 10 — Direction field for $dI/dt = 15 - 3I$.** Horizontal axis $t$ from 0 to 3, vertical axis $I$ from 0 to 7. Segments are flat along $I = 5$, slope upward (very steeply near $I = 0$) below it, and slope downward above it; every row is the same from left to right.

```plot
{ "title": "Figure 10 — direction field for dI/dt = 15 − 3I", "width": 460, "height": 320,
  "xRange": [0, 3.2], "yRange": [0, 7], "xStep": 1, "yStep": 2, "xLabel": "t", "yLabel": "I",
  "field": {"dx": "1", "dy": "15 - 3*y", "grid": [15, 15], "mode": "slope"},
  "lines": [{"type": "horizontal", "y": 5, "color": "#888", "dash": "4 4"}] }
```

(b) Follow the field from any starting height: below $I = 5$ the segments push solutions up, above $I = 5$ they push them down, and as solutions approach $I = 5$ the segments flatten. So every solution appears to approach $5$ A:

$$\lim_{t \to \infty} I(t) = 5$$

Physically, after the switch has been closed a long time the inductor stops mattering (the current is no longer changing), and Ohm's law alone gives $I = E/R = 60/12 = 5$ A.

(c) The field suggests that the constant function $I(t) = 5$ is an **equilibrium solution** (a constant solution, as in Section 9.1). Check it directly in $dI/dt = 15 - 3I$: if $I(t) = 5$ for all $t$, the left side is $dI/dt = 0$ and the right side is $15 - 3(5) = 0$. Both sides agree, so $I(t) = 5$ is indeed a solution.

(d) Start at $(0, 0)$ and thread a curve through the field: it leaves the origin with slope $15$, bends over as $I$ grows (the slope $15 - 3I$ shrinks), and approaches the line $I = 5$ from below without ever crossing it. That is the red curve in Figure 11. $\blacksquare$

(For the record, the exact solution, which you will derive in Section 9.5, is $I(t) = 5 - 5e^{-3t}$; the red curve below is drawn from it.)

> **Figure 11 — The solution with $I(0) = 0$, and its shifts.** The field of Figure 10. In red, the solution through $(0, 0)$, rising from 0 toward the equilibrium $I = 5$. Two copies of the same curve shifted 1 and 2 time units to the right start at $(1, 0)$ and $(2, 0)$: they are the currents you get by closing the switch at $t = 1$ or $t = 2$.

```plot
{ "title": "Figure 11 — solutions of dI/dt = 15 − 3I starting from I = 0", "width": 460, "height": 320,
  "xRange": [0, 3.2], "yRange": [0, 7], "xStep": 1, "yStep": 2, "xLabel": "t", "yLabel": "I",
  "field": {"dx": "1", "dy": "15 - 3*y", "grid": [15, 15], "mode": "slope"},
  "curves": [
    {"fn": "5 - 5*exp(-3*x)", "domain": [0, 3.2], "color": "#c0392b", "width": 2.4, "label": "I(0) = 0"},
    {"fn": "5 - 5*exp(-3*(x - 1))", "domain": [1, 3.2], "color": "#1f6fb2", "width": 1.8},
    {"fn": "5 - 5*exp(-3*(x - 2))", "domain": [2, 3.2], "color": "#1f6fb2", "width": 1.8}
  ],
  "lines": [{"type": "horizontal", "y": 5, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": 0}, {"x": 1, "y": 0, "style": "open"}, {"x": 2, "y": 0, "style": "open"}] }
```

---

## Autonomous equations

Look again at Figure 10: the segments along any horizontal line are parallel. The reason is that the independent variable $t$ does not appear on the right side of $I' = 15 - 3I$. This situation is common enough to have a name.

> **Definition (autonomous equation).** A first-order differential equation of the form
> $$y' = f(y)$$
> in which the independent variable is **missing** from the right side, is called **autonomous**. Here $y$ is the unknown function, $y'$ its derivative, and $f$ a function of $y$ alone.

Two consequences, both visible in Figure 11:

1. **Slopes depend only on height.** Any two points with the same $y$-coordinate get the same slope, so the field is made of identical horizontal rows.
2. **Solutions come in horizontal translates.** If $y = \phi(x)$ is one solution, then so is $y = \phi(x - c)$ for every constant $c$: shifting the graph left or right keeps it parallel to the field. One known solution therefore gives you infinitely many others for free. In the circuit, shifting the red curve 1 or 2 seconds to the right gives the current when the switch is closed at $t = 1$ or $t = 2$.

Why it matters: "autonomous" is the language of systems whose laws do not change with time (the circuit behaves the same whether you close the switch on Monday or Tuesday). Population models (logistic growth, Section 9.4), Newton's law of cooling, and many models of interest-rate or volatility dynamics in finance are autonomous, and their long-run behavior is read off from where $f(y) = 0$ (equilibria) and the sign of $f$ between them, exactly as in parts (b) and (c) of Example 2.

---

*End of Unit 1 of Section 9.2. Unit 2 covers Euler's method (Examples 3–4, Figures 12–16).*
