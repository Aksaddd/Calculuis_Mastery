# Section 8.4 — Exercises

*Covers pp. 553–554 of the book (PDF pp. 581–582). Full set: Exercises 1–19. Stewart's numbering and order are kept; each problem is restated in my own words with all of its data, so check the book for his exact phrasing.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Marginal cost and marginal revenue (Exercises 1–3)

These use the Net Change Theorem: the integral of a rate of change is the total change, $\int_a^b F'(x)\,dx = F(b) - F(a)$, where $F'$ is the rate (marginal cost, marginal revenue, …) and $F(b) - F(a)$ is the change in the underlying quantity between $x = a$ and $x = b$.

**1.** Marginal cost $C'(x)$ is the derivative of the cost function (Sections 3.7 and 4.7). Producing $x$ meters of a fabric has marginal cost $C'(x) = 5 - 0.008x + 0.000009x^2$ dollars per meter, and the fixed start-up cost is $C(0) = \$20{,}000$. Using the Net Change Theorem, find the cost of producing the first 2000 units.

**2.** A product's marginal revenue from selling $x$ units is $12 - 0.0004x$. Selling the first 1000 units brings in \$12,400. Find the revenue from selling the first 5000 units.

**3.** `[HINT]` The marginal cost of producing $x$ units of a product is $74 + 1.1x - 0.002x^2 + 0.00004x^3$ dollars per unit. By how much does cost increase when production rises from 1200 to 1600 units?

---

## Consumer and producer surplus (Exercises 4–10)

**4.** For the demand function $p = 20 - 0.05x$, find the consumer surplus at a sales level of 300. Sketch the demand curve and shade the consumer surplus as an area.

**5.** `[HINT]` The demand curve is $p = 450/(x + 8)$. Find the consumer surplus when the selling price is \$10.

**6.** A **supply function** $p_S(x)$ links the selling price to the number of units manufacturers will produce at that price; since higher prices bring out more production, $p_S$ is increasing. Let $X$ be the quantity currently produced and $P = p_S(X)$ the current price. Some producers would have been willing to sell for less, so they receive more than their minimum acceptable price; this excess is the **producer surplus**. Reasoning as for consumer surplus, it equals

$$\int_0^X [P - p_S(x)]\,dx ,$$

where $x$ is the number of units, $p_S(x)$ is the lowest price at which $x$ units would be supplied, $X$ is the quantity produced and $P$ is the market price. Compute the producer surplus for $p_S(x) = 3 + 0.01x^2$ at sales level $X = 10$, and illustrate with a sketch of the supply curve with the producer surplus shaded.

**7.** A supply curve is modelled by $p = 200 + 0.2x^{3/2}$. Find the producer surplus when the selling price is \$400.

**8.** Under pure competition, the quantity produced and the unit price are the coordinates of the point where the supply and demand curves cross. With demand curve $p = 50 - \frac{1}{20}x$ and supply curve $p = 20 + \frac{1}{10}x$, find the consumer surplus and the producer surplus. Sketch both curves and shade the two surpluses as areas.

**9.** `[GRAPH]` A company models the demand for its product (in dollars) by

$$p = \frac{800{,}000\,e^{-x/5000}}{x + 20{,}000}.$$

Estimate from a graph the sales level at which the price is \$16, then find (approximately) the consumer surplus at that sales level.

**10.** `[HINT]` A movie theater charges \$7.50 a ticket and sells about 400 tickets on a typical weeknight. A customer survey suggests that each 50-cent price cut would add 35 moviegoers per night. Find the demand function and compute the consumer surplus at a ticket price of \$6.00.

---

## Rates of flow in economics and populations (Exercises 11–14)

**11.** If a company's capital at time $t$ is $f(t)$, then $f'(t)$ is called the *net investment flow*. Suppose the net investment flow is $\sqrt{t}$ million dollars per year ($t$ in years). Find the increase in capital (the *capital formation*) from the fourth year to the eighth year.

**12.** Revenue flows into a company at the rate $f(t) = 9000\sqrt{1 + 2t}$ dollars per year, with $t$ in years. Find the total revenue over the first four years.

**13.** *Pareto's Law of Income* says the number of people with incomes between $x = a$ and $x = b$ is $N = \int_a^b A x^{-k}\,dx$, where $A > 0$ and $k > 1$ are constants. The average income of this group is

$$\bar{x} = \frac{1}{N}\int_a^b A x^{1-k}\,dx .$$

Compute $\bar{x}$.

**14.** A hot, wet summer sets off a mosquito population explosion near a lake resort. The population grows at about $2200 + 10e^{0.8t}$ mosquitos per week ($t$ in weeks). How much does the population increase between the fifth and ninth weeks of summer?

---

## Blood flow and cardiac output (Exercises 15–19)

**15.** Using Poiseuille's Law, find the flow rate in a small human artery with $\eta = 0.027$, $R = 0.008$ cm, $l = 2$ cm and $P = 4000$ dynes/cm².

**16.** Constricted arteries cause high blood pressure: to keep the flux normal, the heart must pump harder. Let $R_0$ and $P_0$ be the normal radius and pressure of an artery and $R$, $P$ the constricted values. Use Poiseuille's Law to show that constant flux requires

$$\frac{P}{P_0} = \left(\frac{R_0}{R}\right)^4 .$$

Conclude that shrinking an artery's radius to three-quarters of its former value more than triples the pressure.

**17.** `[HINT]` Cardiac output is measured by dye dilution using 6 mg of dye. The concentration (mg/L) is modelled by $c(t) = 20te^{-0.6t}$, $0 \le t \le 10$, with $t$ in seconds. Find the cardiac output.

**18.** Following an 8-mg dye injection, the concentration readings (mg/L) taken every two seconds are given in the table. Estimate the cardiac output with Simpson's Rule.

**Table — Exercise 18: dye concentration $c(t)$ (mg/L) at time $t$ (s)**

| $t$ | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $c(t)$ | 0 | 2.4 | 5.1 | 7.8 | 7.6 | 5.4 | 3.9 | 2.3 | 1.6 | 0.7 | 0 |

**19.** The graph shows the concentration function $c(t)$ after a 7-mg dye injection into a heart. Estimate the cardiac output with Simpson's Rule.

> **Figure — Exercise 19: dye concentration curve.** Axes $t$ (seconds, gridlines every 1 s, labels 2 to 14) and $y$ in mg/L (gridlines every 1, labels 2, 4, 6). The curve starts at the origin, climbs steeply to a peak of a little over 7 near $t = 4$, then decays slowly, reaching roughly 1 by $t = 15$; the region under it is shaded. The plot below uses values read approximately from the book's grid; read your Simpson's Rule values from the book's graph.

```plot
{ "title": "Exercise 19 — c(t) after a 7-mg injection (approximate)", "width": 480, "height": 280, "xRange": [0, 16], "yRange": [0, 8],
  "xStep": 2, "yStep": 2, "xLabel": "t (seconds)", "yLabel": "y (mg/L)",
  "fills": [{"polygon": [[0,0],[1,4.1],[2,6.1],[3,7.0],[4,7.3],[5,7.1],[6,6.5],[7,5.8],[8,5.0],[9,4.2],[10,3.4],[11,2.7],[12,2.1],[13,1.6],[14,1.2],[15,0.9],[15,0]], "color": "#e6a23c"}],
  "curves": [{"data": [[0,0],[1,4.1],[2,6.1],[3,7.0],[4,7.3],[5,7.1],[6,6.5],[7,5.8],[8,5.0],[9,4.2],[10,3.4],[11,2.7],[12,2.1],[13,1.6],[14,1.2],[15,0.9]], "mode": "line", "color": "#c2185b"}] }
```

---

## Study guide

- **Must-do:** 1 or 3 (Net Change Theorem with a start-up cost: remember to add $C(0)$ in Exercise 1); 4 and 6 (the surplus pictures, area *above* versus *below* the price line); 8 (equilibrium first, then both surpluses); 16 (the $R^4$ law and why narrowing matters so much); 17 (integration by parts inside Formula 3); 18 (Simpson's Rule from a table).
- **Common trap:** in Exercises 5 and 7 you are given the *price*, not the quantity. Solve $p(X) = P$ for $X$ before integrating.
- **Exercise 10** is really a modelling problem: the demand function is linear, so find its slope from "35 more tickets per 50 cents" and anchor it at $(400, 7.50)$.
- **Exercise 13** needs the antiderivatives of $x^{-k}$ and $x^{1-k}$; watch the case distinction ($k \ne 2$ for the second) and simplify the ratio carefully.
- **Exercise 19** tests reading a graph: choose an even number of subintervals and read heights at equally spaced $t$ values.
