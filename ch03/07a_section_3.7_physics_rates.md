# Section 3.7 — Rates of Change in the Natural and Social Sciences (Part A): Average vs. Instantaneous Rates, and Physics

*Covers pp. 221–224 of the book (PDF pp. 249–252), from the start of Section 3.7 through Example 3 and the list of other physical rates. The general picture of average and instantaneous rates (Figure 1), then the physics applications: the fully worked particle-motion problem of Example 1 (Figures 2–4), linear density of a rod (Example 2, Figure 5), and electric current (Example 3, Figure 6).*

---

## Section 3.7 — Rates of Change in the Natural and Social Sciences

We know that if $y = f(x)$, then the derivative $dy/dx$ can be interpreted as the rate of change of $y$ with respect to $x$. In this section we examine some of the applications of this idea to physics, chemistry, biology, economics, and other sciences.

**What this section is (and is not).** There are no new differentiation rules here. Sections 3.1–3.6 gave us the machinery (Power, Product, Quotient and Chain Rules, and the derivatives of exponential, logarithmic and trigonometric functions); Section 3.7 is about *reading* derivatives. The skill being trained is translation: given a quantity $y$ that depends on $x$ in some science, say in words what $dy/dx$ measures, what its units are, and what its sign means. That translation skill is exactly what you need later for related rates (Section 3.9), optimization (Section 4.7), differential equations (Section 3.8 and Chapter 9), and every applied model you will ever build.

---

## Average and instantaneous rates: a recap of Section 2.7

Let's recall from Section 2.7 the basic idea behind rates of change. If $x$ changes from $x_1$ to $x_2$, then the change in $x$ is

$$\Delta x = x_2 - x_1$$

and the corresponding change in $y$ is

$$\Delta y = f(x_2) - f(x_1)$$

The difference quotient

$$\frac{\Delta y}{\Delta x} = \frac{f(x_2) - f(x_1)}{x_2 - x_1}$$

is the **average rate of change of $y$ with respect to $x$** over the interval $[x_1, x_2]$ and can be interpreted as the slope of the secant line $PQ$ in Figure 1. Its limit as $\Delta x \to 0$ is the derivative $f'(x_1)$, which can therefore be interpreted as the **instantaneous rate of change of $y$ with respect to $x$** or the slope of the tangent line at $P(x_1, f(x_1))$. Using Leibniz notation, we write the process in the form

$$\frac{dy}{dx} = \lim_{\Delta x \to 0}\frac{\Delta y}{\Delta x}$$

Here $x_1$ and $x_2$ are the starting and ending input values, $\Delta x$ ("delta $x$") is the change in the input, $\Delta y$ is the resulting change in the output, and $dy/dx$ is the limiting value of their ratio as the input change shrinks to zero.

> **Figure 1 — Average rate (secant) vs. instantaneous rate (tangent).** Axes $x$ and $y$, origin $0$, with $x_1$ and $x_2$ marked on the $x$-axis. A dark increasing, concave-down curve carries two points: $P(x_1, f(x_1))$ on the left and $Q(x_2, f(x_2))$ on the right. A blue secant line runs through $P$ and $Q$; a pink tangent line touches the curve at $P$ and is steeper than the secant. A small right triangle under the secant shows the run $\Delta x$ (horizontal, from $x_1$ to $x_2$) and the rise $\Delta y$ (vertical, up to $Q$), with dashed verticals dropping to $x_1$ and $x_2$. The caption reads: $m_{PQ}$ = average rate of change; $m = f'(x_1)$ = instantaneous rate of change.

```plot
{
  "title": "Figure 1 — secant slope = average rate, tangent slope = instantaneous rate",
  "width": 480, "height": 340,
  "xRange": [0, 5], "yRange": [0, 4.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "4 - 4*exp(-0.5*x)", "domain": [0.2, 5], "color": "#1f2430", "width": 2.2, "label": "y = f(x)"},
    {"fn": "2.110 + 0.5975*(x - 1.5)", "domain": [0.4, 4.8], "color": "#1f9bd1", "width": 1.8, "label": "secant PQ"},
    {"fn": "2.110 + 0.9447*(x - 1.5)", "domain": [0.3, 3.0], "color": "#c2185b", "width": 1.8, "label": "tangent at P"}
  ],
  "lines": [
    {"from": [1.5, 2.110], "to": [3.5, 2.110], "color": "#555"},
    {"from": [3.5, 2.110], "to": [3.5, 3.305], "color": "#555"},
    {"from": [1.5, 0], "to": [1.5, 2.110], "color": "#888", "dash": "4 4"},
    {"from": [3.5, 0], "to": [3.5, 2.110], "color": "#888", "dash": "4 4"}
  ],
  "points": [
    {"x": 1.5, "y": 2.110, "style": "filled", "label": "P(x₁, f(x₁))", "labelAnchor": "end", "labelDx": -6},
    {"x": 3.5, "y": 3.305, "style": "filled", "label": "Q(x₂, f(x₂))", "labelDy": -10}
  ],
  "annotations": [
    {"x": 2.4, "y": 1.85, "text": "Δx"},
    {"x": 3.6, "y": 2.65, "text": "Δy"},
    {"x": 1.42, "y": 0.15, "text": "x₁", "anchor": "end"},
    {"x": 3.42, "y": 0.15, "text": "x₂", "anchor": "end"}
  ],
  "caption": "m_PQ = Δy/Δx = average rate of change;  m = f′(x₁) = instantaneous rate of change."
}
```

Whenever the function $y = f(x)$ has a specific interpretation in one of the sciences, its derivative will have a specific interpretation as a rate of change. (As we discussed in Section 2.7, the units for $dy/dx$ are the units for $y$ divided by the units for $x$.) We now look at some of these interpretations in the natural and social sciences.

**The units rule is your best error detector.** If $y$ is in meters and $x$ in seconds, $dy/dx$ is in m/s; if $C$ is in dollars and $x$ in items, $dC/dx$ is in dollars per item. Whenever you finish an applied derivative, write the units next to the number. If they don't make sense for the question asked, something upstream is wrong. In quantitative work the same habit catches the classic mistakes of mixing annual and daily rates, or percent and decimal.

---

## Physics

If $s = f(t)$ is the position function of a particle that is moving in a straight line, then $\Delta s/\Delta t$ represents the average velocity over a time period $\Delta t$, and $v = ds/dt$ represents the instantaneous **velocity** (the rate of change of displacement with respect to time). The instantaneous rate of change of velocity with respect to time is **acceleration**: $a(t) = v'(t) = s''(t)$. This was discussed in Sections 2.7 and 2.8, but now that we know the differentiation formulas, we are able to solve problems involving the motion of objects more easily.

In these formulas $s$ is position (signed distance from a fixed origin on the line), $t$ is time, $v$ is velocity (signed: positive means moving in the positive direction), and $a$ is acceleration (the rate at which velocity changes).

---

### Example 1 — A particle moving back and forth: the complete analysis

The position of a particle is given by the equation

$$s = f(t) = t^3 - 6t^2 + 9t$$

where $t$ is measured in seconds and $s$ in meters.

(a) Find the velocity at time $t$.
(b) What is the velocity after 2 s? After 4 s?
(c) When is the particle at rest?
(d) When is the particle moving forward (that is, in the positive direction)?
(e) Draw a diagram to represent the motion of the particle.
(f) Find the total distance traveled by the particle during the first five seconds.
(g) Find the acceleration at time $t$ and after 4 s.
(h) Graph the position, velocity, and acceleration functions for $0 \le t \le 5$.
(i) When is the particle speeding up? When is it slowing down?

***Solution.***

**(a)** The velocity function is the derivative of the position function.

$$s = f(t) = t^3 - 6t^2 + 9t$$

$$v(t) = \frac{ds}{dt} = 3t^2 - 12t + 9$$

**(b)** The velocity after 2 s means the instantaneous velocity when $t = 2$, that is,

$$v(2) = \left.\frac{ds}{dt}\right|_{t=2} = 3(2)^2 - 12(2) + 9 = 12 - 24 + 9 = -3 \text{ m/s}$$

The velocity after 4 s is

$$v(4) = 3(4)^2 - 12(4) + 9 = 48 - 48 + 9 = 9 \text{ m/s}$$

The negative sign at $t = 2$ is information, not an error: at that moment the particle is moving in the *negative* direction at 3 m/s.

**(c)** The particle is at rest when $v(t) = 0$, that is,

$$3t^2 - 12t + 9 = 3(t^2 - 4t + 3) = 3(t - 1)(t - 3) = 0$$

and this is true when $t = 1$ or $t = 3$. Thus the particle is at rest after 1 s and after 3 s.

**(d)** The particle moves in the positive direction when $v(t) > 0$, that is,

$$3t^2 - 12t + 9 = 3(t - 1)(t - 3) > 0$$

This inequality is true when both factors are positive ($t > 3$) or when both factors are negative ($t < 1$). Thus the particle moves in the positive direction in the time intervals $t < 1$ and $t > 3$. It moves backward (in the negative direction) when $1 < t < 3$.

A sign chart makes this mechanical:

| interval | $t - 1$ | $t - 3$ | $v(t) = 3(t-1)(t-3)$ | direction |
|---|---|---|---|---|
| $0 \le t < 1$ | $-$ | $-$ | $+$ | forward |
| $1 < t < 3$ | $+$ | $-$ | $-$ | backward |
| $t > 3$ | $+$ | $+$ | $+$ | forward |

**(e)** Using the information from part (d) we make a schematic sketch in Figure 2 of the motion of the particle back and forth along a line (the $s$-axis).

> **Figure 2 — The path of the particle along the $s$-axis.** A horizontal $s$-axis with tick marks. The path is drawn in pink as three stacked horizontal strands joined by U-turns, with arrowheads showing direction. The bottom strand starts at the label "$t = 0$, $s = 0$" and runs right to the label "$t = 1$, $s = 4$"; there the path turns up and back, running left along the middle strand to the label "$t = 3$, $s = 0$" (written above the left end); there it turns up again and runs right along the top strand, off past the end of the drawing (it reaches $s = 20$ at $t = 5$). The vertical offsets are only for readability: the whole motion is along the single line.

```plot
{
  "title": "Figure 2 — schematic of the motion (the three strands all lie on the s-axis)",
  "width": 520, "height": 230,
  "xRange": [-2, 22], "yRange": [-0.6, 3.8],
  "xStep": 2, "yStep": 1,
  "xLabel": "s",
  "curves": [
    {"param": {"x": "4 + 0.7*sin(t)", "y": "1.5 - 0.5*cos(t)"}, "t": [0, 3.1416], "color": "#c2185b", "width": 2},
    {"param": {"x": "-0.7*sin(t)", "y": "2.5 - 0.5*cos(t)"}, "t": [0, 3.1416], "color": "#c2185b", "width": 2}
  ],
  "arrows": [
    {"from": [0, 1], "to": [4, 1], "color": "#c2185b"},
    {"from": [4, 2], "to": [0, 2], "color": "#c2185b"},
    {"from": [0, 3], "to": [20, 3], "color": "#c2185b"}
  ],
  "points": [
    {"x": 0, "y": 1, "style": "filled", "color": "#c2185b"}
  ],
  "annotations": [
    {"x": 0, "y": 0.45, "text": "t = 0, s = 0"},
    {"x": 4, "y": 0.45, "text": "t = 1, s = 4"},
    {"x": -0.4, "y": 3.35, "text": "t = 3, s = 0"},
    {"x": 15, "y": 3.35, "text": "t = 5, s = 20"}
  ],
  "caption": "Forward 4 m, back 4 m, then forward 20 m. Net displacement 20 m, total distance 28 m."
}
```

**(f)** Because of what we learned in parts (d) and (e), we need to calculate the distances traveled during the time intervals $[0, 1]$, $[1, 3]$, and $[3, 5]$ separately.

The distance traveled in the first second is

$$|f(1) - f(0)| = |4 - 0| = 4 \text{ m}$$

From $t = 1$ to $t = 3$ the distance traveled is

$$|f(3) - f(1)| = |0 - 4| = 4 \text{ m}$$

From $t = 3$ to $t = 5$ the distance traveled is

$$|f(5) - f(3)| = |20 - 0| = 20 \text{ m}$$

The total distance is $4 + 4 + 20 = 28$ m.

(The positions used: $f(0) = 0$; $f(1) = 1 - 6 + 9 = 4$; $f(3) = 27 - 54 + 27 = 0$; $f(5) = 125 - 150 + 45 = 20$.)

**The trap in part (f).** The tempting shortcut $|f(5) - f(0)| = 20$ m gives the **displacement** (net change of position), not the distance traveled. They differ whenever the particle reverses direction, and the reversals happen exactly where $v = 0$ and changes sign. So the recipe is: find the turning times, split the interval there, and add the absolute changes. In Chapter 5 the same idea reappears as $\int_0^5 |v(t)|\,dt$ (distance) versus $\int_0^5 v(t)\,dt$ (displacement).

**(g)** The acceleration is the derivative of the velocity function:

$$a(t) = \frac{d^2 s}{dt^2} = \frac{dv}{dt} = 6t - 12$$

$$a(4) = 6(4) - 12 = 12 \text{ m/s}^2$$

The units m/s² read as "meters per second, per second": each second, the velocity changes by 12 m/s.

**(h)** Figure 3 shows the graphs of $s$, $v$, and $a$.

> **Figure 3 — Position, velocity and acceleration on $0 \le t \le 5$.** Horizontal axis from $0$ to $5$; vertical labels $25$ at the top and $-12$ at the bottom. Three curves: the pink cubic $s$ (rising from $0$ to a hump of height $4$ at $t = 1$, back down to $0$ at $t = 3$, then up steeply to $20$ at $t = 5$); the blue parabola $v$ (starting at $9$, dipping below the axis between $t = 1$ and $t = 3$ with minimum $-3$ at $t = 2$, rising to $24$ at $t = 5$); and the orange line $a$ (from $-12$ at $t = 0$ to $18$ at $t = 5$, crossing zero at $t = 2$). Labels $s$, $v$, $a$ beside the curves.

```plot
{
  "title": "Figure 3 — s, v and a for 0 ≤ t ≤ 5",
  "width": 480, "height": 360,
  "xRange": [0, 5], "yRange": [-12, 25],
  "xStep": 1, "yStep": 5,
  "xLabel": "t",
  "curves": [
    {"fn": "x^3 - 6*x^2 + 9*x", "domain": [0, 5], "color": "#c2185b", "width": 2.2, "label": "s"},
    {"fn": "3*x^2 - 12*x + 9", "domain": [0, 5], "color": "#1f9bd1", "width": 2.2, "label": "v"},
    {"fn": "6*x - 12", "domain": [0, 5], "color": "#e07b00", "width": 2.2, "label": "a"}
  ],
  "caption": "v is the slope of s; a is the slope of v."
}
```

**Read the graphs against each other.** $v$ is zero exactly where $s$ has its turning points ($t = 1$ and $t = 3$), and $a$ is zero exactly where $v$ has its minimum ($t = 2$, which is also the inflection point of $s$). This "derivative of the curve above is the height of the curve below" reading is the main graphical skill of Section 2.8 and Chapter 4.

**(i)** The particle speeds up when the velocity is positive and increasing ($v$ and $a$ are both positive) and also when the velocity is negative and decreasing ($v$ and $a$ are both negative). In other words, **the particle speeds up when the velocity and acceleration have the same sign.** (The particle is pushed in the same direction it is moving.) From Figure 3 we see that this happens when $1 < t < 2$ and when $t > 3$. The particle slows down when $v$ and $a$ have opposite signs, that is, when $0 \le t < 1$ and when $2 < t < 3$. Figure 4 summarizes the motion of the particle.

| interval | sign of $v$ | sign of $a$ | motion |
|---|---|---|---|
| $0 \le t < 1$ | $+$ | $-$ | forward, slowing down |
| $1 < t < 2$ | $-$ | $-$ | backward, speeding up |
| $2 < t < 3$ | $-$ | $+$ | backward, slowing down |
| $t > 3$ | $+$ | $+$ | forward, speeding up |

**Speed vs. velocity, the classic trap.** *Speed* is $|v|$. "Speeding up" means $|v|$ increases, not that $v$ increases. On $1 < t < 2$ the velocity goes from $0$ down to $-3$: $v$ is *decreasing*, yet the particle is speeding up, because its speed goes from $0$ to $3$. Equivalently, $\frac{d}{dt}|v| = \frac{v}{|v|}\,a$ (for $v \ne 0$) is positive exactly when $v$ and $a$ share a sign.

> **Figure 4 — Summary of the motion.** The same three graphs $s$ (pink), $v$ (blue) and $a$ (orange), drawn larger, with vertical labels $5$ and $-5$ and the tick $1$ on the $t$-axis. Under the graph, two rows of braces: the first row reads **forward** on $[0, 1]$, **backward** on $[1, 3]$, **forward** for $t > 3$; the second row reads **slows down** on $[0, 1]$, **speeds up** on $[1, 2]$, **slows down** on $[2, 3]$, **speeds up** for $t > 3$. *Margin note: TEC Module 3.7 animates Figure 4 with an expression for $s$ that you can choose yourself.*

```plot
{
  "title": "Figure 4 — direction and speeding up / slowing down",
  "width": 520, "height": 380,
  "xRange": [0, 5], "yRange": [-12, 22],
  "xStep": 1, "yStep": 5,
  "xLabel": "t",
  "curves": [
    {"fn": "x^3 - 6*x^2 + 9*x", "domain": [0, 4.6], "color": "#c2185b", "width": 2.2, "label": "s"},
    {"fn": "3*x^2 - 12*x + 9", "domain": [0, 4.4], "color": "#1f9bd1", "width": 2.2, "label": "v"},
    {"fn": "6*x - 12", "domain": [0, 5], "color": "#e07b00", "width": 2.2, "label": "a"}
  ],
  "lines": [
    {"type": "vertical", "x": 1, "color": "#999", "dash": "4 4"},
    {"type": "vertical", "x": 2, "color": "#999", "dash": "4 4"},
    {"type": "vertical", "x": 3, "color": "#999", "dash": "4 4"}
  ],
  "annotations": [
    {"x": 0.15, "y": -7, "text": "forward", "size": 11},
    {"x": 1.6, "y": -7, "text": "backward", "size": 11},
    {"x": 3.7, "y": -7, "text": "forward", "size": 11},
    {"x": 0.05, "y": -10, "text": "slows down", "size": 11},
    {"x": 1.05, "y": -10, "text": "speeds up", "size": 11},
    {"x": 2.05, "y": -10, "text": "slows down", "size": 11},
    {"x": 3.6, "y": -10, "text": "speeds up", "size": 11}
  ],
  "caption": "Speeding up exactly when v and a have the same sign."
}
```

∎

**Why Example 1 is the template.** Every particle-motion problem (Exercises 1–10 of this section, and many exam problems) is this nine-part routine: differentiate, evaluate, solve $v = 0$, sign chart of $v$, sketch, split distances at the turning points, differentiate again, graph, compare signs of $v$ and $a$. In finance the same pair of ideas appears as the *first and second derivatives* of a price path: momentum (velocity) and its change (acceleration), and in options as delta and gamma.

---

### Example 2 — Linear density of a nonhomogeneous rod

If a rod or piece of wire is homogeneous, then its linear density is uniform and is defined as the mass per unit length ($\rho = m/l$) and measured in kilograms per meter. Suppose, however, that the rod is not homogeneous but that its mass measured from its left end to a point $x$ is $m = f(x)$, as shown in Figure 5.

> **Figure 5 — A nonhomogeneous rod.** A long thin horizontal orange bar (the rod). A bracket above the left part runs from the left end to a point marked by a short vertical tick, labelled $x$; below that bracket the caption reads "This part of the rod has mass $f(x)$." Further right, two points $x_1$ and $x_2$ are marked on the rod, bounding the short piece whose average density is computed next.

```plot
{
  "title": "Figure 5 — the rod; mass from the left end to x is m = f(x)",
  "width": 520, "height": 200,
  "xRange": [-0.5, 10.5], "yRange": [-1.4, 2],
  "xStep": 1, "yStep": 1,
  "fills": [
    {"polygon": [[0, 0], [10, 0], [10, 0.5], [0, 0.5]], "color": "#f0a040", "opacity": 0.7}
  ],
  "lines": [
    {"from": [0, 1.1], "to": [3.5, 1.1], "color": "#1f2430"},
    {"from": [0, 0.9], "to": [0, 1.3], "color": "#1f2430"},
    {"from": [3.5, 0.9], "to": [3.5, 1.3], "color": "#1f2430"},
    {"from": [6.5, 0], "to": [6.5, 0.7], "color": "#1f2430"},
    {"from": [8.2, 0], "to": [8.2, 0.7], "color": "#1f2430"}
  ],
  "annotations": [
    {"x": 1.6, "y": 1.35, "text": "x"},
    {"x": 6.35, "y": 0.85, "text": "x₁"},
    {"x": 8.05, "y": 0.85, "text": "x₂"},
    {"x": 0, "y": -0.6, "text": "This part of the rod (0 to x) has mass f(x)."}
  ]
}
```

The mass of the part of the rod that lies between $x = x_1$ and $x = x_2$ is given by $\Delta m = f(x_2) - f(x_1)$, so the average density of that part of the rod is

$$\text{average density} = \frac{\Delta m}{\Delta x} = \frac{f(x_2) - f(x_1)}{x_2 - x_1}$$

If we now let $\Delta x \to 0$ (that is, $x_2 \to x_1$), we are computing the average density over smaller and smaller intervals. The **linear density** $\rho$ at $x_1$ is the limit of these average densities as $\Delta x \to 0$; that is, the linear density is the rate of change of mass with respect to length. Symbolically,

$$\rho = \lim_{\Delta x \to 0}\frac{\Delta m}{\Delta x} = \frac{dm}{dx}$$

Thus the linear density of the rod is the derivative of mass with respect to length.

Here $m$ is the cumulative mass (kg) from the left end, $x$ is the distance (m) from the left end, and $\rho$ (Greek "rho") is the density in kg/m at a single point.

For instance, if $m = f(x) = \sqrt{x}$, where $x$ is measured in meters and $m$ in kilograms, then the average density of the part of the rod given by $1 \le x \le 1.2$ is

$$\frac{\Delta m}{\Delta x} = \frac{f(1.2) - f(1)}{1.2 - 1} = \frac{\sqrt{1.2} - 1}{0.2} \approx \frac{1.0954 - 1}{0.2} \approx 0.48 \text{ kg/m}$$

while the density right at $x = 1$ is

$$\rho = \left.\frac{dm}{dx}\right|_{x=1} = \left.\frac{1}{2\sqrt{x}}\right|_{x=1} = 0.50 \text{ kg/m}$$

∎

**Interpretation.** Since $\rho = \frac{1}{2\sqrt x}$ decreases as $x$ grows, this rod is heaviest per meter at its left end and gets lighter toward the right; that is why the average over $[1, 1.2]$ (0.48) is a bit less than the density at the left endpoint (0.50). **The pattern "cumulative quantity → derivative is a density" is everywhere.** In probability, the cumulative distribution function $F(x) = P(X \le x)$ plays the role of $m = f(x)$, and its derivative $F'(x)$ is the probability *density* function. In Chapter 5 the Fundamental Theorem of Calculus runs the idea backwards: integrating a density recovers the cumulative total.

---

### Example 3 — Electric current

A current exists whenever electric charges move. Figure 6 shows part of a wire and electrons moving through a shaded plane surface. If $\Delta Q$ is the net charge that passes through this surface during a time period $\Delta t$, then the average current during this time interval is defined as

$$\text{average current} = \frac{\Delta Q}{\Delta t} = \frac{Q_2 - Q_1}{t_2 - t_1}$$

> **Figure 6 — Charge flowing through a wire.** A short horizontal section of a cylindrical wire, drawn in tan, seen from the side. Several small blue circles marked with minus signs (electrons) are scattered inside, each with a small arrow pointing to the right (the direction of motion). A pink elliptical disk cuts across the wire: the plane surface through which the charge is counted. (Pictorial figure; no graph to redraw.)

If we take the limit of this average current over smaller and smaller time intervals, we get what is called the **current** $I$ at a given time $t_1$:

$$I = \lim_{\Delta t \to 0}\frac{\Delta Q}{\Delta t} = \frac{dQ}{dt}$$

Thus the current is the rate at which charge flows through a surface. It is measured in units of charge per unit time (often coulombs per second, called amperes).

Here $Q$ is the total charge (coulombs) that has passed through the surface up to time $t$ (seconds), $Q_1, Q_2$ are its values at times $t_1, t_2$, and $I$ is the current (amperes). ∎

**Same structure, different science.** Compare Examples 2 and 3 side by side: cumulative mass along a length gives density; cumulative charge over time gives current. Exercise 19 asks for the current from a given $Q(t)$; the computation is just a derivative. The financial analogue is cash flow: if $Q(t)$ is the cumulative amount paid into an account, $dQ/dt$ is the *rate* of payment, which is what continuous-time finance models work with.

---

## Other rates in physics

Velocity, density, and current are not the only rates of change that are important in physics. Others include **power** (the rate at which work is done), the **rate of heat flow**, **temperature gradient** (the rate of change of temperature with respect to position), and the **rate of decay of a radioactive substance** in nuclear physics.

| quantity $y$ | independent variable | derivative | name | typical units |
|---|---|---|---|---|
| position $s$ | time $t$ | $ds/dt$ | velocity | m/s |
| velocity $v$ | time $t$ | $dv/dt$ | acceleration | m/s² |
| mass $m$ (cumulative) | length $x$ | $dm/dx$ | linear density | kg/m |
| charge $Q$ | time $t$ | $dQ/dt$ | current | C/s = A |
| work $W$ | time $t$ | $dW/dt$ | power | J/s = W |
| temperature $T$ | position $x$ | $dT/dx$ | temperature gradient | °C/m |
| mass of isotope $m$ | time $t$ | $dm/dt$ | decay rate | g/yr |

Radioactive decay is the subject of Section 3.8, where we will see that its rate is proportional to the amount present.

---

*End of Unit 1 of Section 3.7. Unit 2 covers chemistry (rate of reaction, Example 4; compressibility, Example 5), biology (population growth, Example 6 with Figure 7; blood flow and Poiseuille's law, Example 7 with Figure 8), economics (marginal cost, Example 8), other sciences, and "A single idea, many interpretations." Unit 3 gives all the Section 3.7 exercises (1–35).*
