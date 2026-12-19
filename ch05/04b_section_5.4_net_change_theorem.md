# Section 5.4 — Indefinite Integrals and the Net Change Theorem (continued)

*Covers pp. 394–396 of the book (PDF pp. 422–424). This unit rereads FTC2 as "integrating a rate gives the net change", works through its uses across the sciences, separates displacement from distance, and explains the units of an integral. Examples 6–7, Figures 3–4.*

---

## Applications

### FTC2 read as a statement about change

Start from FTC2: if $f$ is continuous on $[a, b]$ and $F$ is any antiderivative of $f$, then

$$\int_a^b f(x)\,dx = F(b) - F(a) .$$

Since $F' = f$, substitute $F'$ for $f$:

$$\int_a^b F'(x)\,dx = F(b) - F(a) .$$

Now read each side in words. Here $y = F(x)$ is some quantity, $F'(x)$ is its **rate of change** with respect to $x$, and $F(b) - F(a)$ is how much $y$ changed as $x$ went from $a$ to $b$. The quantity may have gone up, then down, then up again along the way; $F(b) - F(a)$ only records the **net** result, ups minus downs.

> **The Net Change Theorem.** The integral of a rate of change is the net change:
> $$\int_a^b F'(x)\,dx = F(b) - F(a)$$
> where $F'(x)$ is the rate at which the quantity $F$ changes per unit of $x$, and $F(b) - F(a)$ is the net change in $F$ as $x$ runs from $a$ to $b$.

Mathematically this is nothing new; it is FTC2 with the integrand renamed. Its value is interpretive: whenever a problem hands you a *rate*, you now know that integrating it over an interval recovers the *total change* over that interval.

### A catalogue of instances

Every rate of change from Section 3.7 gives an instance. In each line, $t_1 < t_2$ are two times (or $x_1 < x_2$ two levels).

- **Water in a reservoir.** If $V(t)$ is the volume at time $t$, then $V'(t)$ is the rate of inflow (negative when water drains out), and
$$\int_{t_1}^{t_2} V'(t)\,dt = V(t_2) - V(t_1)$$
is the change in the amount of water between $t_1$ and $t_2$.

- **Chemical concentration.** If $[C](t)$ is the concentration of a reaction product at time $t$, the rate of reaction is $d[C]/dt$, and
$$\int_{t_1}^{t_2} \frac{d[C]}{dt}\,dt = [C](t_2) - [C](t_1)$$
is the change in concentration over that time.

- **Mass of a rod.** If $m(x)$ is the mass of a rod from its left end to the point $x$, its linear density is $\rho(x) = m'(x)$ (mass per unit length), and
$$\int_a^b \rho(x)\,dx = m(b) - m(a)$$
is the mass of the piece of rod between $x = a$ and $x = b$.

- **Population.** If $dn/dt$ is the growth rate of a population $n(t)$, then
$$\int_{t_1}^{t_2} \frac{dn}{dt}\,dt = n(t_2) - n(t_1)$$
is the net change in population: births add, deaths subtract, and the integral nets them.

- **Cost.** If $C(x)$ is the cost of producing $x$ units, the marginal cost is $C'(x)$, and
$$\int_{x_1}^{x_2} C'(x)\,dx = C(x_2) - C(x_1)$$
is the extra cost of raising production from $x_1$ to $x_2$ units. (Quant and finance readers: the same identity says that integrating an instantaneous rate, such as a short rate or a P&L rate, over a period gives the cumulative change over that period.)

- **Motion along a line: displacement.** If $s(t)$ is the position of an object and $v(t) = s'(t)$ its velocity, then

> **(2) Displacement.**
> $$\int_{t_1}^{t_2} v(t)\,dt = s(t_2) - s(t_1)$$
> where $v(t)$ is the velocity at time $t$ and $s(t_2) - s(t_1)$ is the **net change of position (displacement)** between $t_1$ and $t_2$.

In Section 5.1 this was only guessed, and only for an object that always moves forward. Now it is proved for any continuous velocity, positive, negative, or both.

- **Motion along a line: distance.** Distance traveled is different. Movement to the left ($v(t) < 0$) *reduces* displacement but *adds* to distance. To count every bit of motion as positive, integrate the **speed** $|v(t)|$:

> **(3) Total distance traveled.**
> $$\int_{t_1}^{t_2} |v(t)|\,dt = \text{total distance traveled}$$
> where $|v(t)|$ is the speed at time $t$.

> **Figure 3 — Displacement and distance as areas.** A velocity curve $v(t)$ on $[t_1, t_2]$ that is positive, then negative, then positive again. The regions between the curve and the $t$-axis have areas $A_1$ (above), $A_2$ (below) and $A_3$ (above). Displacement $= \int_{t_1}^{t_2} v(t)\,dt = A_1 - A_2 + A_3$; distance $= \int_{t_1}^{t_2} |v(t)|\,dt = A_1 + A_2 + A_3$.

```plot
{ "title": "Figure 3 — displacement = A₁ − A₂ + A₃, distance = A₁ + A₂ + A₃", "width": 480, "height": 300,
  "xRange": [0, 5.5], "yRange": [-1.5, 2.2], "xStep": 1, "yStep": 1, "xLabel": "t", "yLabel": "v",
  "fills": [
    {"fn": "0.6*(x-2)*(x-4)", "domain": [1, 2], "color": "#e0a030"},
    {"fn": "0.6*(x-2)*(x-4)", "domain": [2, 4], "color": "#5bb0d9"},
    {"fn": "0.6*(x-2)*(x-4)", "domain": [4, 5], "color": "#e0a030"}
  ],
  "curves": [{"fn": "0.6*(x-2)*(x-4)", "domain": [0.8, 5.2], "color": "#24603a", "width": 2, "label": "v(t)"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 5, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1.45, "y": 0.35, "text": "A₁"}, {"x": 3, "y": -0.3, "text": "A₂"}, {"x": 4.6, "y": 0.35, "text": "A₃"},
                  {"x": 1, "y": -0.2, "text": "t₁"}, {"x": 5, "y": -0.2, "text": "t₂"}] }
```

- **Acceleration.** With $a(t) = v'(t)$,
$$\int_{t_1}^{t_2} a(t)\,dt = v(t_2) - v(t_1)$$
is the change in velocity over that time.

The pattern to recognise in any word problem: *"rate"* $\times$ *"integrate over an interval"* $=$ *"how much the underlying quantity changed"*. If the problem also gives a starting value, add it on to get the final value: $F(b) = F(a) + \int_a^b F'(x)\,dx$.

### Example 6 — Displacement versus distance

A particle moves along a line with velocity $v(t) = t^2 - t - 6$ meters per second at time $t$.

(a) Find the displacement of the particle during $1 \le t \le 4$.
(b) Find the distance traveled during this time period.

*Solution.*

(a) By Equation 2, the displacement is

$$s(4) - s(1) = \int_1^4 v(t)\,dt = \int_1^4 (t^2 - t - 6)\,dt = \left[\frac{t^3}{3} - \frac{t^2}{2} - 6t\right]_1^4 .$$

At $t = 4$: $\tfrac{64}{3} - 8 - 24 = \tfrac{64}{3} - 32$. At $t = 1$: $\tfrac{1}{3} - \tfrac{1}{2} - 6 = \tfrac{1}{3} - \tfrac{13}{2}$. Subtracting,

$$\left(\tfrac{64}{3} - 32\right) - \left(\tfrac{1}{3} - \tfrac{13}{2}\right) = 21 - 32 + \tfrac{13}{2} = -\tfrac{9}{2} .$$

So the particle ends up $4.5$ m **to the left** of where it started.

(b) Factor the velocity: $v(t) = t^2 - t - 6 = (t - 3)(t + 2)$. On $[1, 4]$ the factor $t + 2$ is positive, so the sign of $v$ is the sign of $t - 3$: $v(t) \le 0$ on $[1, 3]$ (moving left) and $v(t) \ge 0$ on $[3, 4]$ (moving right). Use Property 5 of Section 5.2 to split the interval at $t = 3$, where $|v|$ changes formula, and apply Equation 3:

$$\int_1^4 |v(t)|\,dt = \int_1^3 [-v(t)]\,dt + \int_3^4 v(t)\,dt$$

$$= \int_1^3 (-t^2 + t + 6)\,dt + \int_3^4 (t^2 - t - 6)\,dt$$

$$= \left[-\frac{t^3}{3} + \frac{t^2}{2} + 6t\right]_1^3 + \left[\frac{t^3}{3} - \frac{t^2}{2} - 6t\right]_3^4 .$$

The first bracket: at $3$, $-9 + \tfrac92 + 18 = \tfrac{27}{2}$; at $1$, $-\tfrac13 + \tfrac12 + 6 = \tfrac{37}{6}$; difference $\tfrac{81}{6} - \tfrac{37}{6} = \tfrac{44}{6}$. The second bracket: at $4$, $\tfrac{64}{3} - 32 = -\tfrac{32}{3}$; at $3$, $9 - \tfrac92 - 18 = -\tfrac{27}{2}$; difference $-\tfrac{64}{6} + \tfrac{81}{6} = \tfrac{17}{6}$. Total:

$$\int_1^4 |v(t)|\,dt = \frac{44}{6} + \frac{17}{6} = \frac{61}{6} \approx 10.17 \text{ m} .$$

**Sanity check.** The particle went left $\tfrac{44}{6} \approx 7.33$ m, then right $\tfrac{17}{6} \approx 2.83$ m. Net: $-\tfrac{27}{6} = -4.5$ m, matching (a). Total: $10.17$ m, matching (b). The recipe for $\int |v|$ is always the same: **find where $v$ changes sign, split there, and flip the sign on the negative pieces.**

```plot
{ "title": "Example 6 — v(t) = t² − t − 6 on [1, 4]", "width": 440, "height": 280,
  "xRange": [0.5, 4.5], "yRange": [-7, 7], "xStep": 0.5, "yStep": 2, "xLabel": "t", "yLabel": "v",
  "fills": [{"fn": "x*x - x - 6", "domain": [1, 3], "color": "#5bb0d9"}, {"fn": "x*x - x - 6", "domain": [3, 4], "color": "#e0a030"}],
  "curves": [{"fn": "x*x - x - 6", "color": "#24603a", "width": 2}],
  "points": [{"x": 3, "y": 0, "label": "t = 3"}],
  "annotations": [{"x": 2, "y": -2.5, "text": "area 44/6 (moving left)"}, {"x": 3.6, "y": 1.6, "text": "17/6"}] }
```

### Example 7 — Energy from a power graph

Figure 4 shows the power consumption $P$ (in megawatts) of San Francisco over one September day, with $t$ in hours after midnight. Estimate the energy used that day.

> **Figure 4 — Power consumption over one day.** Power $P$ in megawatts (vertical axis, $0$ to $800+$) against time $t$ in hours from midnight ($0$ to $24$, ticks every 3 h). Credited to Pacific Gas & Electric. The curve starts around $440$ MW, dips to about $400$ MW in the early morning hours, climbs steeply after about 6 a.m. to roughly $840$–$850$ MW around midday and early afternoon, then declines through the evening to about $550$ MW near midnight. The plot below shows the twelve readings at odd hours used in the solution.

```plot
{ "title": "Figure 4 — P(t) at the midpoints t = 1, 3, …, 23 (MW)", "width": 480, "height": 300,
  "xRange": [0, 24], "yRange": [0, 900], "xStep": 3, "yStep": 200, "xLabel": "t (h)", "yLabel": "P (MW)",
  "curves": [{"data": [[1,440],[3,400],[5,420],[7,620],[9,790],[11,840],[13,850],[15,840],[17,810],[19,690],[21,670],[23,550]], "mode": "line", "color": "#24603a", "width": 2},
             {"data": [[1,440],[3,400],[5,420],[7,620],[9,790],[11,840],[13,850],[15,840],[17,810],[19,690],[21,670],[23,550]], "mode": "scatter", "color": "#24603a"}] }
```

*Solution.* Power is the rate at which energy is used: $P(t) = E'(t)$, where $E(t)$ is the energy consumed from midnight up to time $t$. By the Net Change Theorem,

$$\int_0^{24} P(t)\,dt = \int_0^{24} E'(t)\,dt = E(24) - E(0)$$

is the total energy used that day. We have no formula for $P$, only a graph, so approximate the integral with the Midpoint Rule using $n = 12$ subintervals of width $\Delta t = 24/12 = 2$ hours. The midpoints are $t = 1, 3, 5, \dots, 23$:

$$\int_0^{24} P(t)\,dt \approx [P(1) + P(3) + P(5) + \cdots + P(21) + P(23)]\,\Delta t$$

$$\approx (440 + 400 + 420 + 620 + 790 + 840 + 850 + 840 + 810 + 690 + 670 + 550)(2)$$

$$= 7920 \times 2 = 15{,}840 .$$

The energy used was approximately **15,840 megawatt-hours**.

This is the Net Change Theorem at its most practical: the data come as a rate (a power meter), the question asks for a total (an energy bill), and the integral, estimated numerically, connects them.

### A note on units

Why megawatt-hours? Go back to the definition: $\int_0^{24} P(t)\,dt$ is a limit of Riemann sums $\sum P(t_i^*)\,\Delta t$. Each term is (megawatts) $\times$ (hours), so each term, each sum, and therefore the limit, is in megawatt-hours.

> **Note (units of an integral).** The unit of $\int_a^b f(x)\,dx$ is the product of the unit of $f(x)$ and the unit of $x$.

So velocity (m/s) integrated over time (s) gives meters; linear density (kg/m) over length (m) gives kilograms; marginal cost (dollars per unit) over units gives dollars. Checking units is a quick way to confirm you set up an applied integral correctly, and to spot when you have integrated a quantity that is *not* a rate of the thing asked for.

---

*End of Unit 2 of Section 5.4. Unit 3 gives the exercises (1–68) and the writing project on Newton and Leibniz.*
