# Section 3.7 — Rates of Change in the Natural and Social Sciences (Part B): Chemistry, Biology, Economics, and One Idea Behind Them All

*Covers pp. 224–230 of the book (PDF pp. 252–258), from Example 4 (rate of reaction) through "A Single Idea, Many Interpretations," up to the start of the exercises. Chemistry (Examples 4 and 5), biology (Example 6 with Figure 7, Example 7 with Figure 8 and Poiseuille's law, Equation 1), economics (Example 8, marginal cost), the other sciences, and Fourier's point about the power of abstraction.*

---

## Chemistry

### Example 4 — Rate of reaction

A chemical reaction results in the formation of one or more substances (called *products*) from one or more starting materials (called *reactants*). For instance, the "equation"

$$2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$$

indicates that two molecules of hydrogen and one molecule of oxygen form two molecules of water. Let's consider the reaction

$$\text{A} + \text{B} \to \text{C}$$

where A and B are the reactants and C is the product. The **concentration** of a reactant A is the number of moles ($1 \text{ mole} = 6.022 \times 10^{23}$ molecules) per liter and is denoted by $[\text{A}]$. The concentration varies during a reaction, so $[\text{A}]$, $[\text{B}]$, and $[\text{C}]$ are all functions of time ($t$). The average rate of reaction of the product C over a time interval $t_1 \le t \le t_2$ is

$$\frac{\Delta[\text{C}]}{\Delta t} = \frac{[\text{C}](t_2) - [\text{C}](t_1)}{t_2 - t_1}$$

But chemists are more interested in the **instantaneous rate of reaction**, which is obtained by taking the limit of the average rate of reaction as the time interval $\Delta t$ approaches 0:

$$\text{rate of reaction} = \lim_{\Delta t \to 0}\frac{\Delta[\text{C}]}{\Delta t} = \frac{d[\text{C}]}{dt}$$

Since the concentration of the product increases as the reaction proceeds, the derivative $d[\text{C}]/dt$ will be positive, and so the rate of reaction of C is positive. The concentrations of the reactants, however, decrease during the reaction, so, to make the rates of reaction of A and B positive numbers, we put minus signs in front of the derivatives $d[\text{A}]/dt$ and $d[\text{B}]/dt$. Since $[\text{A}]$ and $[\text{B}]$ each decrease at the same rate that $[\text{C}]$ increases, we have

$$\text{rate of reaction} = \frac{d[\text{C}]}{dt} = -\frac{d[\text{A}]}{dt} = -\frac{d[\text{B}]}{dt}$$

More generally, it turns out that for a reaction of the form

$$a\text{A} + b\text{B} \to c\text{C} + d\text{D}$$

we have

$$-\frac{1}{a}\frac{d[\text{A}]}{dt} = -\frac{1}{b}\frac{d[\text{B}]}{dt} = \frac{1}{c}\frac{d[\text{C}]}{dt} = \frac{1}{d}\frac{d[\text{D}]}{dt}$$

The rate of reaction can be determined from data and graphical methods. In some cases there are explicit formulas for the concentrations as functions of time, which enable us to compute the rate of reaction (see Exercise 22). ∎

**Reading the general formula.** Here A, B are reactants and C, D products; $a, b, c, d$ are the stoichiometric coefficients (how many molecules of each take part in one reaction event); $[\,\cdot\,]$ denotes concentration in moles per liter. The coefficients matter because, in $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$, hydrogen is used up twice as fast as oxygen: each reaction event consumes two $\text{H}_2$ but only one $\text{O}_2$. Dividing each rate by its coefficient produces a single number, *the* rate of reaction, that does not depend on which species you watch. The minus signs simply convert "decreasing at rate $r$" into the positive number $r$.

**Sign conventions as a modeling choice.** Chemistry chooses to make every rate positive; physics keeps the sign (a negative velocity means moving left). Neither is wrong, but you must know which convention a formula uses. The same issue shows up in finance with "losses" reported as positive numbers in risk reports.

---

### Example 5 — Isothermal compressibility

One of the quantities of interest in thermodynamics is compressibility. If a given substance is kept at a constant temperature, then its volume $V$ depends on its pressure $P$. We can consider the rate of change of volume with respect to pressure, namely, the derivative $dV/dP$. As $P$ increases, $V$ decreases, so $dV/dP < 0$. The **compressibility** is defined by introducing a minus sign and dividing this derivative by the volume $V$:

> **Definition — Isothermal compressibility.**
> $$\text{isothermal compressibility} = \beta = -\frac{1}{V}\frac{dV}{dP}$$

Here $V$ is the volume, $P$ the pressure, and $\beta$ (Greek "beta") the compressibility; "isothermal" means the temperature is held fixed.

Thus $\beta$ measures how fast, per unit volume, the volume of a substance decreases as the pressure on it increases at constant temperature.

For instance, the volume $V$ (in cubic meters) of a sample of air at $25^\circ\text{C}$ was found to be related to the pressure $P$ (in kilopascals) by the equation

$$V = \frac{5.3}{P}$$

The rate of change of $V$ with respect to $P$ when $P = 50$ kPa is

$$\left.\frac{dV}{dP}\right|_{P=50} = \left.-\frac{5.3}{P^2}\right|_{P=50} = -\frac{5.3}{2500} = -0.00212 \text{ m}^3/\text{kPa}$$

(We differentiated $V = 5.3P^{-1}$ with the Power Rule: $\frac{dV}{dP} = -5.3P^{-2}$.) The compressibility at that pressure is

$$\beta = -\left.\frac{1}{V}\frac{dV}{dP}\right|_{P=50} = \frac{0.00212}{\dfrac{5.3}{50}} = \frac{0.00212}{0.106} = 0.02 \ (\text{m}^3/\text{kPa})/\text{m}^3$$

∎

**Why divide by $V$? Relative rates.** The raw derivative $dV/dP$ depends on how big the sample is: double the amount of air and you double $dV/dP$. Dividing by $V$ gives a *relative* (per-unit-volume) rate that is a property of the substance, not of the sample. This "relative rate of change" $\frac{1}{y}\frac{dy}{dx} = \frac{d}{dx}\ln y$ is one of the most useful ideas in applied mathematics: it is the relative growth rate of Section 3.8, the percentage return in finance, and (with a sign) the *modified duration* of a bond, $-\frac{1}{B}\frac{dB}{dr}$, which has exactly the same shape as $\beta$, with bond price $B$ in place of volume and interest rate $r$ in place of pressure. Exercise 21(c) shows that for any gas obeying Boyle's Law, $\beta = 1/P$; check: $1/50 = 0.02$, matching this example.

---

## Biology

### Example 6 — Population growth rate

Let $n = f(t)$ be the number of individuals in an animal or plant population at time $t$. The change in the population size between the times $t = t_1$ and $t = t_2$ is $\Delta n = f(t_2) - f(t_1)$, and so the average rate of growth during the time period $t_1 \le t \le t_2$ is

$$\text{average rate of growth} = \frac{\Delta n}{\Delta t} = \frac{f(t_2) - f(t_1)}{t_2 - t_1}$$

The **instantaneous rate of growth** is obtained from this average rate of growth by letting the time period $\Delta t$ approach 0:

$$\text{growth rate} = \lim_{\Delta t \to 0}\frac{\Delta n}{\Delta t} = \frac{dn}{dt}$$

Strictly speaking, this is not quite accurate because the actual graph of a population function $n = f(t)$ would be a step function that is discontinuous whenever a birth or death occurs and therefore not differentiable. However, for a large animal or plant population, we can replace the graph by a smooth approximating curve as in Figure 7.

> **Figure 7 — A smooth curve approximating a growth function.** Axes $t$ (horizontal) and $n$ (vertical), origin $0$. The true population is drawn in blue as a staircase: short horizontal segments joined by small vertical jumps (each jump is a birth). The steps are long and low at the left, become short and frequent in the middle where growth is fastest, and lengthen again at the top right as growth levels off. A smooth pink S-shaped (logistic-looking) curve runs through the staircase, rising slowly, then steeply, then flattening.

```plot
{
  "title": "Figure 7 — a step-function population and its smooth approximation",
  "width": 480, "height": 360,
  "xRange": [0, 10.5], "yRange": [0, 10.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "t", "yLabel": "n",
  "curves": [
    {"data": [[0, 1.0], [1.875, 1.0], [1.875, 1.5], [2.7, 1.5], [2.7, 2.0], [3.225, 2.0], [3.225, 2.5], [3.625, 2.5], [3.625, 3.0], [3.95, 3.0], [3.95, 3.5], [4.25, 3.5], [4.25, 4.0], [4.5, 4.0], [4.5, 4.5], [4.775, 4.5], [4.775, 5.0], [5.0, 5.0], [5.0, 5.5], [5.25, 5.5], [5.25, 6.0], [5.525, 6.0], [5.525, 6.5], [5.775, 6.5], [5.775, 7.0], [6.075, 7.0], [6.075, 7.5], [6.4, 7.5], [6.4, 8.0], [6.8, 8.0], [6.8, 8.5], [7.325, 8.5], [7.325, 9.0], [8.15, 9.0], [8.15, 9.5], [10, 9.5]], "mode": "line", "color": "#1f9bd1", "width": 2},
    {"fn": "1 + 9/(1 + exp(-0.9*(x - 5)))", "domain": [0, 10], "color": "#c2185b", "width": 1.8, "label": "smooth model"}
  ],
  "caption": "Each jump of the staircase is a birth; the smooth curve is what we differentiate."
}
```

**The modeling move.** We differentiate the *smooth model*, not the data. This is the same idealization that lets us treat money (counted in cents), shares (whole units) or molecules as continuous quantities. It works when the steps are tiny relative to the total; it fails for very small populations, where randomness of individual births matters (that is the domain of stochastic models and probability).

To be more specific, consider a population of bacteria in a homogeneous nutrient medium. Suppose that by sampling the population at certain intervals it is determined that the population doubles every hour. If the initial population is $n_0$ and the time $t$ is measured in hours, then

$$f(1) = 2f(0) = 2n_0$$

$$f(2) = 2f(1) = 2^2 n_0$$

$$f(3) = 2f(2) = 2^3 n_0$$

and, in general,

$$f(t) = 2^t n_0$$

The population function is $n = n_0 2^t$.

In Section 3.4 we showed that

$$\frac{d}{dx}\left(a^x\right) = a^x \ln a$$

So the rate of growth of the bacteria population at time $t$ is

$$\frac{dn}{dt} = \frac{d}{dt}\left(n_0 2^t\right) = n_0 2^t \ln 2$$

(The constant $n_0$ comes out by the Constant Multiple Rule, and the exponential rule with $a = 2$ does the rest.)

For example, suppose that we start with an initial population of $n_0 = 100$ bacteria. Then the rate of growth after 4 hours is

$$\left.\frac{dn}{dt}\right|_{t=4} = 100 \cdot 2^4 \ln 2 = 1600 \ln 2 \approx 1109$$

This means that, after 4 hours, the bacteria population is growing at a rate of about 1109 bacteria per hour. ∎

**Proportional growth.** Notice that $\frac{dn}{dt} = (\ln 2)\,n$: the growth rate is a constant ($\ln 2 \approx 0.693$ per hour) times the current population. At $t = 4$ there are 1600 bacteria and the rate is $0.693 \times 1600 \approx 1109$ per hour. "Rate proportional to size" is the defining property of exponential growth, the subject of Section 3.8, and it is exactly how continuously compounded money grows: $\frac{dA}{dt} = rA$. Note also that $1109$ is *not* the number of bacteria added during the fifth hour (that would be $3200 - 1600 = 1600$); a rate at an instant is not an increment over an hour, because the rate itself keeps changing.

---

### Example 7 — Blood flow and the velocity gradient

When we consider the flow of blood through a blood vessel, such as a vein or artery, we can model the shape of the blood vessel by a cylindrical tube with radius $R$ and length $l$ as illustrated in Figure 8.

> **Figure 8 — Blood flow in an artery.** A horizontal cylinder (drawn in pink outline, with elliptical ends) of length $l$, marked by a bracket underneath. A dashed central axis runs the length of the tube. Near the left end, two short vertical arrows from the axis show the radius $R$ (to the wall) and a smaller distance $r$ (to an interior point). In the middle of the tube, a column of pink horizontal arrows points to the right: the arrows are longest at the central axis and get shorter toward the walls, forming a parabolic profile (the velocity profile).

```plot
{
  "title": "Figure 8 — blood flow: velocity is greatest on the axis and 0 at the wall",
  "width": 520, "height": 260,
  "xRange": [-1, 11], "yRange": [-2, 2],
  "xStep": 1, "yStep": 1,
  "curves": [
    {"param": {"x": "0.35*cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#c2185b", "width": 1.6},
    {"param": {"x": "10 + 0.35*cos(t)", "y": "sin(t)"}, "t": [-1.5708, 1.5708], "color": "#c2185b", "width": 1.6}
  ],
  "lines": [
    {"from": [0, 1], "to": [10, 1], "color": "#c2185b", "width": 1.6},
    {"from": [0, -1], "to": [10, -1], "color": "#c2185b", "width": 1.6},
    {"from": [-0.8, 0], "to": [10.8, 0], "color": "#555", "dash": "6 4"},
    {"from": [0, -1.5], "to": [10, -1.5], "color": "#1f2430"},
    {"from": [0, -1.65], "to": [0, -1.35], "color": "#1f2430"},
    {"from": [10, -1.65], "to": [10, -1.35], "color": "#1f2430"}
  ],
  "arrows": [
    {"from": [1.5, 0], "to": [1.5, 1], "color": "#1f2430", "width": 1.2},
    {"from": [2.3, 0], "to": [2.3, 0.55], "color": "#1f2430", "width": 1.2},
    {"from": [5, 0.8], "to": [5.58, 0.8], "color": "#c2185b"},
    {"from": [5, 0.6], "to": [6.02, 0.6], "color": "#c2185b"},
    {"from": [5, 0.4], "to": [6.34, 0.4], "color": "#c2185b"},
    {"from": [5, 0.2], "to": [6.54, 0.2], "color": "#c2185b"},
    {"from": [5, 0], "to": [6.6, 0], "color": "#c2185b"},
    {"from": [5, -0.2], "to": [6.54, -0.2], "color": "#c2185b"},
    {"from": [5, -0.4], "to": [6.34, -0.4], "color": "#c2185b"},
    {"from": [5, -0.6], "to": [6.02, -0.6], "color": "#c2185b"},
    {"from": [5, -0.8], "to": [5.58, -0.8], "color": "#c2185b"}
  ],
  "annotations": [
    {"x": 1.6, "y": 0.6, "text": "R"},
    {"x": 2.4, "y": 0.25, "text": "r"},
    {"x": 5, "y": -1.85, "text": "l"}
  ],
  "caption": "Arrow lengths follow v = (P/4ηl)(R² − r²): a parabola across the tube."
}
```

Because of friction at the walls of the tube, the velocity $v$ of the blood is greatest along the central axis of the tube and decreases as the distance $r$ from the axis increases until $v$ becomes 0 at the wall. The relationship between $v$ and $r$ is given by the **law of laminar flow** discovered by the French physician Jean-Louis-Marie Poiseuille in 1840. This law states that

> **Equation 1 — Law of laminar flow (Poiseuille).**
> $$\tag{1} v = \frac{P}{4\eta l}\left(R^2 - r^2\right)$$

where $\eta$ is the viscosity of the blood and $P$ is the pressure difference between the ends of the tube. If $P$ and $l$ are constant, then $v$ is a function of $r$ with domain $[0, R]$.

All the symbols: $v$ is the blood's speed (cm/s) at distance $r$ (cm) from the central axis; $R$ is the radius of the vessel; $l$ its length; $P$ the pressure difference between its ends (dynes/cm²); $\eta$ (Greek "eta") the viscosity of blood.

*Margin note: For more detailed information, see W. Nichols and M. O'Rourke (eds.), McDonald's Blood Flow in Arteries: Theoretic, Experimental, and Clinical Principles, 4th ed. (New York: Oxford University Press, 1998).*

The average rate of change of the velocity as we move from $r = r_1$ outward to $r = r_2$ is given by

$$\frac{\Delta v}{\Delta r} = \frac{v(r_2) - v(r_1)}{r_2 - r_1}$$

and if we let $\Delta r \to 0$, we obtain the **velocity gradient**, that is, the instantaneous rate of change of velocity with respect to $r$:

$$\text{velocity gradient} = \lim_{\Delta r \to 0}\frac{\Delta v}{\Delta r} = \frac{dv}{dr}$$

Using Equation 1, we obtain

$$\frac{dv}{dr} = \frac{P}{4\eta l}(0 - 2r) = -\frac{Pr}{2\eta l}$$

(Everything except $r$ is a constant here: $R^2$ differentiates to $0$ and $r^2$ to $2r$.)

For one of the smaller human arteries we can take $\eta = 0.027$, $R = 0.008$ cm, $l = 2$ cm, and $P = 4000$ dynes/cm², which gives

$$v = \frac{4000}{4(0.027)2}\left(0.000064 - r^2\right) \approx 1.85 \times 10^4\left(6.4 \times 10^{-5} - r^2\right)$$

(The constant is $\frac{4000}{0.216} \approx 18{,}519$, and $R^2 = (0.008)^2 = 0.000064$.)

At $r = 0.002$ cm the blood is flowing at a speed of

$$v(0.002) \approx 1.85 \times 10^4\left(64 \times 10^{-6} - 4 \times 10^{-6}\right) = 1.11 \text{ cm/s}$$

and the velocity gradient at that point is

$$\left.\frac{dv}{dr}\right|_{r=0.002} = -\frac{4000(0.002)}{2(0.027)2} = -\frac{8}{0.108} \approx -74 \ (\text{cm/s})/\text{cm}$$

To get a feeling for what this statement means, let's change our units from centimeters to micrometers ($1 \text{ cm} = 10{,}000\ \mu\text{m}$). Then the radius of the artery is $80\ \mu\text{m}$. The velocity at the central axis is $11{,}850\ \mu\text{m/s}$, which decreases to $11{,}110\ \mu\text{m/s}$ at a distance of $r = 20\ \mu\text{m}$. The fact that $dv/dr = -74\ (\mu\text{m/s})/\mu\text{m}$ means that, when $r = 20\ \mu\text{m}$, the velocity is decreasing at a rate of about $74\ \mu\text{m/s}$ for each micrometer that we proceed away from the center. ∎

**Notes on Example 7.**
- **Units of a gradient are unit-invariant in this case.** (cm/s)/cm and (μm/s)/μm both reduce to "per second," which is why the number $-74$ survives the change of units unchanged.
- **The gradient is zero at the center and largest in size at the wall.** $\frac{dv}{dr} = -\frac{Pr}{2\eta l}$ is proportional to $r$: the flow profile is flat at the axis and steepest at the wall. The wall gradient determines the *shear stress* on the vessel wall, which is what doctors care about in arterial disease. Exercise 27 asks you to explore exactly this.
- **Why the flow is so sensitive to $R$.** The maximum speed $\frac{PR^2}{4\eta l}$ grows like $R^2$, and the total flow (an integral over the cross-section, Chapter 8) grows like $R^4$: halving an artery's radius cuts the flow by a factor of 16 at the same pressure.

---

## Economics

### Example 8 — Marginal cost

Suppose $C(x)$ is the total cost that a company incurs in producing $x$ units of a certain commodity. The function $C$ is called a **cost function**. If the number of items produced is increased from $x_1$ to $x_2$, then the additional cost is $\Delta C = C(x_2) - C(x_1)$, and the average rate of change of the cost is

$$\frac{\Delta C}{\Delta x} = \frac{C(x_2) - C(x_1)}{x_2 - x_1} = \frac{C(x_1 + \Delta x) - C(x_1)}{\Delta x}$$

The limit of this quantity as $\Delta x \to 0$, that is, the instantaneous rate of change of cost with respect to the number of items produced, is called the **marginal cost** by economists:

$$\text{marginal cost} = \lim_{\Delta x \to 0}\frac{\Delta C}{\Delta x} = \frac{dC}{dx}$$

[Since $x$ often takes on only integer values, it may not make literal sense to let $\Delta x$ approach 0, but we can always replace $C(x)$ by a smooth approximating function as in Example 6.]

Taking $\Delta x = 1$ and $n$ large (so that $\Delta x$ is small compared to $n$), we have

$$C'(n) \approx C(n + 1) - C(n)$$

Thus the marginal cost of producing $n$ units is approximately equal to the cost of producing one more unit [the $(n + 1)$st unit].

It is often appropriate to represent a total cost function by a polynomial

$$C(x) = a + bx + cx^2 + dx^3$$

where $a$ represents the overhead cost (rent, heat, maintenance) and the other terms represent the cost of raw materials, labor, and so on. (The cost of raw materials may be proportional to $x$, but labor costs might depend partly on higher powers of $x$ because of overtime costs and inefficiencies involved in large-scale operations.)

In this polynomial, $x$ is the number of units produced, $C(x)$ the total cost in dollars, $a$ the fixed (overhead) cost, and $b, c, d$ constants describing how variable costs scale with output.

For instance, suppose a company has estimated that the cost (in dollars) of producing $x$ items is

$$C(x) = 10{,}000 + 5x + 0.01x^2$$

Then the marginal cost function is

$$C'(x) = 5 + 0.02x$$

The marginal cost at the production level of 500 items is

$$C'(500) = 5 + 0.02(500) = \$15/\text{item}$$

This gives the rate at which costs are increasing with respect to the production level when $x = 500$ and predicts the cost of the 501st item.

The actual cost of producing the 501st item is

$$C(501) - C(500) = \left[10{,}000 + 5(501) + 0.01(501)^2\right] - \left[10{,}000 + 5(500) + 0.01(500)^2\right]$$

$$= \left[10{,}000 + 2505 + 2510.01\right] - \left[10{,}000 + 2500 + 2500\right] = 15{,}015.01 - 15{,}000 = \$15.01$$

Notice that $C'(500) \approx C(501) - C(500)$. ∎

**Why the approximation is so good here.** For a quadratic cost, $C(n+1) - C(n) = b + c(2n + 1) = C'(n) + c$: the error is exactly $c = 0.01$ dollars, one cent. This is the tangent-line (linear) approximation of Section 3.10 in disguise: $C(n+1) \approx C(n) + C'(n)\cdot 1$. **Marginal is the economist's word for derivative**, and "marginal thinking" (compare the extra cost of one more unit with the extra revenue it brings) is the core of microeconomics. In Chapter 4 we will see that profit is maximized where marginal revenue equals marginal cost.

**A common trap: marginal cost vs. average cost.** Average cost is $C(x)/x$ (here $C(500)/500 = 15{,}000/500 = \$30$ per item, because the $\$10{,}000$ overhead is spread over the units), while marginal cost is $C'(x) = \$15$. They answer different questions: "what does each unit cost on average so far?" versus "what will the next unit cost?" Decisions about producing more should be based on the marginal figure.

Economists also study marginal demand, marginal revenue, and marginal profit, which are the derivatives of the demand, revenue, and profit functions. These will be considered in Chapter 4 after we have developed techniques for finding the maximum and minimum values of functions.

---

## Other sciences

Rates of change occur in all the sciences. A geologist is interested in knowing the rate at which an intruded body of molten rock cools by conduction of heat into surrounding rocks. An engineer wants to know the rate at which water flows into or out of a reservoir. An urban geographer is interested in the rate of change of the population density in a city as the distance from the city center increases. A meteorologist is concerned with the rate of change of atmospheric pressure with respect to height (see Exercise 17 in Section 3.8).

In psychology, those interested in learning theory study the so-called **learning curve**, which graphs the performance $P(t)$ of someone learning a skill as a function of the training time $t$. Of particular interest is the rate at which performance improves as time passes, that is, $dP/dt$.

In sociology, differential calculus is used in analyzing the spread of rumors (or innovations or fads or fashions). If $p(t)$ denotes the proportion of a population that knows a rumor by time $t$, then the derivative $dp/dt$ represents the rate of spread of the rumor (see Exercise 82 in Section 3.4).

**Connection.** The rumor model of Exercise 3.4.82 is the logistic function $p(t) = \frac{1}{1 + ae^{-kt}}$, the same S-shape as Figure 7. Its derivative is largest when half the population knows the rumor. Logistic curves model product adoption, epidemics, and (as the "sigmoid") the output of logistic regression in statistics.

---

## A single idea, many interpretations

Velocity, density, current, power, and temperature gradient in physics; rate of reaction and compressibility in chemistry; rate of growth and blood velocity gradient in biology; marginal cost and marginal profit in economics; rate of heat flow in geology; rate of improvement of performance in psychology; rate of spread of a rumor in sociology: these are all special cases of a single mathematical concept, the derivative.

This is an illustration of the fact that part of the power of mathematics lies in its abstractness. A single abstract mathematical concept (such as the derivative) can have different interpretations in each of the sciences. When we develop the properties of the mathematical concept once and for all, we can then turn around and apply these results to all of the sciences. This is much more efficient than developing properties of special concepts in each separate science. The French mathematician Joseph Fourier (1768–1830) put it succinctly: "Mathematics compares the most diverse phenomena and discovers the secret analogies that unite them."

**The translation table for this section.**

| field | function | derivative | meaning |
|---|---|---|---|
| physics | position $s(t)$ | $ds/dt$ | velocity |
| physics | mass $m(x)$ | $dm/dx$ | linear density |
| physics | charge $Q(t)$ | $dQ/dt$ | current |
| chemistry | concentration $[\text{C}](t)$ | $d[\text{C}]/dt$ | rate of reaction |
| chemistry | volume $V(P)$ | $-\frac{1}{V}\frac{dV}{dP}$ | compressibility (relative rate) |
| biology | population $n(t)$ | $dn/dt$ | growth rate |
| biology | blood velocity $v(r)$ | $dv/dr$ | velocity gradient |
| economics | cost $C(x)$ | $dC/dx$ | marginal cost |
| psychology | performance $P(t)$ | $dP/dt$ | rate of learning |
| sociology | proportion informed $p(t)$ | $dp/dt$ | rate of spread |

**How to attack any applied rate problem.** (1) Identify the dependent and independent variables and their units. (2) Write the function. (3) Differentiate with the rules of Sections 3.1–3.6. (4) Evaluate at the requested point. (5) State the answer in a sentence with units and interpret the sign. Step 5 is where most marks are lost.

---

*End of Unit 2 of Section 3.7. Unit 3 gives all the Section 3.7 exercises (1–35).*
