# Section 9.4 — Models for Population Growth

*Covers pp. 591–595 of the book (PDF pp. 619–623). This unit builds the two workhorse population models, the law of natural growth and the logistic equation, reads the logistic equation through its direction field, and then solves it exactly. Examples 1–2.*

---

Section 9.1 introduced population models in words; Section 9.2 gave you direction fields; Section 9.3 gave you separation of variables. This section puts all three tools to work on one question: *how does a population change over time?* Stewart looks at three answers, in increasing realism: unlimited exponential growth, logistic growth that saturates at a carrying capacity, and a handful of variants (harvesting, extinction thresholds, Gompertz, seasonal growth) that are mostly developed in the exercises.

## The Law of Natural Growth

The first model rests on one assumption: **the growth rate is proportional to the current size.** Why is that reasonable? Stewart's thought experiment is worth internalising. Suppose a colony of 1000 bacteria is growing at 300 bacteria per hour. Pour in a second, identical colony of 1000. Each half keeps growing at 300 per hour, so the combined 2000 grow at 600 per hour. Doubling the population doubles the rate. As long as space and food are not limiting, rate $\propto$ size is the natural default.

Writing $P(t)$ for the size of the quantity at time $t$, this assumption reads

> **The law of natural growth (1).**
> $$\frac{dP}{dt} = kP$$
> Here $P(t)$ is the population (or any quantity) at time $t$, $\dfrac{dP}{dt}$ is its instantaneous rate of change, and $k$ is a constant of proportionality. If $k > 0$ the population grows; if $k < 0$ it decays.

Equation 1 is separable, so the method of Section 9.3 applies directly:

$$\int \frac{dP}{P} = \int k\,dt$$

$$\ln|P| = kt + C$$

$$|P| = e^{kt + C} = e^{C}e^{kt}$$

$$P = Ae^{kt}$$

where $A$ $(= \pm e^{C}$ or $0)$ is an arbitrary constant. (The value $A = 0$ recovers the equilibrium solution $P \equiv 0$, which the division by $P$ in the first step quietly threw away.) To interpret $A$, set $t = 0$: $P(0) = Ae^{k \cdot 0} = A$. So $A$ is simply the initial value.

> **Solution of the natural-growth initial-value problem (2).** The solution of
> $$\frac{dP}{dt} = kP \qquad P(0) = P_0$$
> is
> $$P(t) = P_0 e^{kt}$$
> where $P_0$ is the initial population (the value at $t = 0$), $k$ is the constant relative growth rate, $t$ is time and $e$ is the base of the natural logarithm. Section 3.8 has examples and exercises using this formula (bacteria, radioactive decay, Newton's law of cooling, continuously compounded interest).

Dividing Equation 1 by $P$ gives a second, very useful reading:

$$\frac{1}{P}\frac{dP}{dt} = k$$

The left side, growth rate divided by size, is the **relative growth rate**. So (2) says: *a population whose relative growth rate is constant must grow exponentially.* This is the same statement as "a bank account with a constant continuously compounded interest rate grows exponentially", and it is the reason log-scale plots of early epidemics, early bacterial cultures and long-run stock indices look like straight lines: the slope of $\ln P$ against $t$ is exactly the relative growth rate $k$.

### Emigration or harvesting

Real populations also lose members at a rate that has nothing to do with births and deaths: people emigrate, fish are caught, trees are logged. If the loss happens at a constant rate $m$ (individuals per unit time), Equation 1 becomes

> **Natural growth with constant emigration (3).**
> $$\frac{dP}{dt} = kP - m$$
> where $k$ is the relative growth rate from births minus deaths and $m > 0$ is the constant number of individuals removed per unit time.

Exercise 13 solves this equation and asks what size of $m$ produces growth, stability or decline. (Preview: the equilibrium is $P = m/k$, and whether the population escapes or collapses depends on which side of $m/k$ it starts.)

## The Logistic Model

Exponential growth cannot last: no environment has unlimited food, space or nutrients. Section 9.1 described the typical pattern instead. A population grows roughly exponentially at first, then the growth slows and the population levels off near a **carrying capacity** $K$, the largest population the environment can sustain in the long run.

To build a model with that behaviour, Stewart works backwards from what the *relative* growth rate should do:

- When $P$ is small, crowding is irrelevant, so the relative growth rate should be close to a constant $k$: $\dfrac{dP}{dt} \approx kP$.
- As $P$ increases, the relative growth rate should decrease.
- If $P$ ever exceeds $K$, the relative growth rate should be negative (more deaths than births).

The simplest formula that does all three is a straight line in $P$ that equals $k$ at $P = 0$ and equals $0$ at $P = K$:

$$\frac{1}{P}\frac{dP}{dt} = k\left(1 - \frac{P}{K}\right)$$

Multiplying through by $P$ gives the central equation of the section.

> **The logistic differential equation (4).**
> $$\frac{dP}{dt} = kP\left(1 - \frac{P}{K}\right)$$
> where $P(t)$ is the population at time $t$, $k > 0$ is the (initial) relative growth rate, and $K > 0$ is the carrying capacity. The factor $1 - P/K$ measures how much room is left: it is near $1$ when $P$ is small and $0$ when $P = K$.

Before solving anything, read Equation 4 qualitatively. This habit pays off in every differential-equations course.

- **$P$ small compared with $K$.** Then $P/K \approx 0$ and $dP/dt \approx kP$: the logistic model behaves like natural growth.
- **$P \to K$.** Then $P/K \to 1$ and $dP/dt \to 0$: growth stalls as the population approaches capacity.
- **$0 < P < K$.** Both factors $kP$ and $1 - P/K$ are positive, so $dP/dt > 0$ and the population increases.
- **$P > K$.** Now $1 - P/K < 0$, so $dP/dt < 0$ and the population decreases back toward $K$.

So without a formula you already know: populations below capacity rise, populations above it fall, and $K$ is where everything heads. The direction field makes this visible.

### Example 1 — The direction field of a logistic equation

Draw a direction field for the logistic equation with $k = 0.08$ and carrying capacity $K = 1000$. What can you deduce about the solutions?

*Solution.* With these values Equation 4 is

$$\frac{dP}{dt} = 0.08P\left(1 - \frac{P}{1000}\right)$$

Figure 1 shows its direction field. Only the first quadrant is drawn: negative populations mean nothing, and we only care about $t \ge 0$.

> **Figure 1 — Direction field for the logistic equation in Example 1.** Horizontal axis $t$ from $0$ to $80$ (ticks every 20); vertical axis $P$ from $0$ to $1400$ (ticks every 200). Short slope segments on a regular grid: steep and rising around $P = 500$, nearly flat close to $P = 0$ and $P = 1000$, and tilted downward above $P = 1000$. Every row of segments is identical because the slope depends only on $P$.

```plot
{ "title": "Figure 1 — Direction field for dP/dt = 0.08P(1 − P/1000)", "width": 500, "height": 340,
  "xRange": [0, 80], "yRange": [0, 1400], "xStep": 20, "yStep": 200, "xLabel": "t", "yLabel": "P",
  "field": {"dx": "1", "dy": "0.08*y*(1 - y/1000)", "grid": [17, 15], "mode": "slope", "color": "#7a8597"} }
```

Several things can be read straight off the picture.

- The logistic equation is **autonomous**: $dP/dt$ depends only on $P$, not on $t$. That is why the slopes are the same along any horizontal line. (Autonomous equations are the ones whose direction fields you can sketch by computing a single column and copying it sideways.)
- The slopes are positive for $0 < P < 1000$ and negative for $P > 1000$, exactly as the sign analysis predicted.
- The slopes are small near $P = 0$ and near $P = 1000$. These two horizontal lines are the **equilibrium solutions** $P = 0$ and $P = 1000$ (constant solutions, where $dP/dt = 0$). Solutions move *away* from $P = 0$ and *toward* $P = 1000$: $P = 0$ is an unstable equilibrium, $P = 1000$ a stable one.

Figure 2 uses the field to sketch solutions starting from $P(0) = 100$, $P(0) = 400$ and $P(0) = 1300$. Curves that start below $1000$ increase toward it; the curve that starts above $1000$ decreases toward it. The slopes are largest when $P \approx 500$, so the rising curves bend from concave up to concave down there: they have inflection points at $P \approx 500$. In fact one can prove that *every* solution starting below $500$ has its inflection point at exactly $P = 500 = K/2$ (Exercise 9). (The curve from $400$ also passes through $500$, so it has its inflection there too. A curve that starts between $500$ and $1000$ is concave down from the outset, and one starting above $1000$ is concave up as it falls.)

> **Figure 2 — Solution curves for the logistic equation in Example 1.** The same direction field as Figure 1, with three solution curves traced through it: from $P(0) = 100$ an S-shaped curve rising slowly, steepest near $P = 500$ (around $t \approx 27$), and flattening toward $1000$; from $P(0) = 400$ a curve that rises steeply at first and levels off toward $1000$; from $P(0) = 1300$ a curve falling toward $1000$ from above. The dashed line is the stable equilibrium $P = 1000$.

```plot
{ "title": "Figure 2 — Solution curves through the direction field", "width": 500, "height": 340,
  "xRange": [0, 80], "yRange": [0, 1400], "xStep": 20, "yStep": 200, "xLabel": "t", "yLabel": "P",
  "field": {"dx": "1", "dy": "0.08*y*(1 - y/1000)", "grid": [17, 15], "mode": "slope", "color": "#b5bcc8"},
  "curves": [
    {"fn": "1000/(1 + 9*exp(-0.08*x))", "color": "#1f6fb2", "width": 2, "label": "P(0) = 100"},
    {"fn": "1000/(1 + 1.5*exp(-0.08*x))", "color": "#2f8f5b", "width": 2, "label": "P(0) = 400"},
    {"fn": "1000/(1 - 0.230769*exp(-0.08*x))", "color": "#b04a2f", "width": 2, "label": "P(0) = 1300"}
  ],
  "lines": [{"type": "horizontal", "y": 1000, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 27.47, "y": 500, "label": "inflection (P = 500)"}] }
```

## Solving the logistic equation

Equation 4 is separable, so we can do better than sketches. Separating variables:

> **(5)**
> $$\int \frac{dP}{P(1 - P/K)} = \int k\,dt$$

To integrate the left side, clear the inner fraction by multiplying top and bottom by $K$:

$$\frac{1}{P(1 - P/K)} = \frac{K}{P(K - P)}$$

and split it by partial fractions (Section 7.4):

$$\frac{K}{P(K - P)} = \frac{1}{P} + \frac{1}{K - P}$$

(Check: over the common denominator the right side is $\dfrac{(K - P) + P}{P(K - P)} = \dfrac{K}{P(K-P)}$.) Equation 5 becomes

$$\int \left(\frac{1}{P} + \frac{1}{K - P}\right) dP = \int k\,dt$$

$$\ln|P| - \ln|K - P| = kt + C$$

The minus sign comes from the chain rule: the antiderivative of $\dfrac{1}{K - P}$ with respect to $P$ is $-\ln|K - P|$. Now flip the logarithm of a quotient so that the useful combination appears:

$$\ln\left|\frac{K - P}{P}\right| = -kt - C$$

$$\left|\frac{K - P}{P}\right| = e^{-kt - C} = e^{-C}e^{-kt}$$

> **(6)**
> $$\frac{K - P}{P} = Ae^{-kt}$$
> where $A = \pm e^{-C}$ is a constant to be fixed by the initial condition.

Solving (6) for $P$:

$$\frac{K}{P} - 1 = Ae^{-kt} \quad\Longrightarrow\quad \frac{P}{K} = \frac{1}{1 + Ae^{-kt}} \quad\Longrightarrow\quad P = \frac{K}{1 + Ae^{-kt}}$$

To find $A$, put $t = 0$ in (6). Then $P = P_0$, the initial population, and

$$\frac{K - P_0}{P_0} = Ae^{0} = A$$

> **The solution of the logistic equation (7).**
> $$P(t) = \frac{K}{1 + Ae^{-kt}} \qquad \text{where } A = \frac{K - P_0}{P_0}$$
> Here $K$ is the carrying capacity, $k$ the relative growth rate, $P_0 = P(0)$ the initial population, $t$ time, and $A$ a constant set by how far the initial population is from capacity, measured relative to $P_0$.

Read the constant $A$ like a dial. If $0 < P_0 < K$ then $A > 0$ and the denominator decreases from $1 + A$ toward $1$, so $P$ rises to $K$. If $P_0 > K$ then $-1 < A < 0$, the denominator increases toward $1$, and $P$ falls to $K$. If $P_0 = K$ then $A = 0$ and $P \equiv K$, the equilibrium. In every case, since $k > 0$ makes $e^{-kt} \to 0$,

$$\lim_{t \to \infty} P(t) = \frac{K}{1 + 0} = K$$

which is what the direction field promised.

*Where you will see this again.* The function $\dfrac{1}{1 + e^{-x}}$ is the **logistic (sigmoid) function** of statistics and machine learning: logistic regression models a probability as $\dfrac{1}{1 + e^{-(a + bx)}}$, which is Equation 7 with $K = 1$. It also appears as the cumulative distribution function of the logistic distribution, in models of technology adoption (Bass diffusion), and in the spread of rumours and epidemics (Exercise 7). Exercise 21 shows it is just a shifted, rescaled hyperbolic tangent.

### Example 2 — Using the explicit solution

Write the solution of the initial-value problem

$$\frac{dP}{dt} = 0.08P\left(1 - \frac{P}{1000}\right) \qquad P(0) = 100$$

and use it to find the population sizes $P(40)$ and $P(80)$. At what time does the population reach $900$?

*Solution.* This is a logistic equation with $k = 0.08$, carrying capacity $K = 1000$ and initial population $P_0 = 100$. Equation 7 gives

$$P(t) = \frac{1000}{1 + Ae^{-0.08t}} \qquad \text{where } A = \frac{1000 - 100}{100} = 9$$

so

$$P(t) = \frac{1000}{1 + 9e^{-0.08t}}$$

At $t = 40$ the exponent is $-0.08 \cdot 40 = -3.2$, and at $t = 80$ it is $-6.4$:

$$P(40) = \frac{1000}{1 + 9e^{-3.2}} \approx 731.6 \qquad P(80) = \frac{1000}{1 + 9e^{-6.4}} \approx 985.3$$

For the second question, set $P(t) = 900$ and solve for $t$:

$$\frac{1000}{1 + 9e^{-0.08t}} = 900$$

Invert both sides and multiply by $1000$:

$$1 + 9e^{-0.08t} = \frac{1000}{900} = \frac{10}{9}$$

$$9e^{-0.08t} = \frac{1}{9} \quad\Longrightarrow\quad e^{-0.08t} = \frac{1}{81}$$

Take natural logarithms:

$$-0.08t = \ln\frac{1}{81} = -\ln 81$$

$$t = \frac{\ln 81}{0.08} \approx 54.9$$

So the population reaches $900$ at $t \approx 55$. As a check, Figure 3 graphs $P(t)$ together with the line $P = 900$; they cross at $t \approx 55$. Compare this curve with the lowest solution curve sketched from the direction field in Figure 2: the hand sketch and the exact formula agree.

*A shortcut worth knowing.* For a logistic curve, the time to go from $P_1$ to $P_2$ is $\dfrac{1}{k}\ln\dfrac{P_2(K - P_1)}{P_1(K - P_2)}$, where $k$ is the relative growth rate, $K$ the carrying capacity, and $P_1$, $P_2$ the starting and ending populations (both between $0$ and $K$). With $P_1 = 100$, $P_2 = 900$: $\dfrac{1}{0.08}\ln\dfrac{900 \cdot 900}{100 \cdot 100} = \dfrac{\ln 81}{0.08}$, the same answer. The formula follows directly from Equation 6.

> **Figure 3 — The solution of Example 2 and the line P = 900.** Horizontal axis $t$ from $0$ to $80$; vertical axis $P$ from $0$ to $1000$. The S-shaped curve $P = \dfrac{1000}{1 + 9e^{-0.08t}}$ starts at $100$, and the horizontal line $P = 900$ cuts it at $t \approx 54.9$ (marked).

```plot
{ "title": "Figure 3 — P = 1000/(1 + 9e^(−0.08t)) meets P = 900", "width": 480, "height": 310,
  "xRange": [0, 80], "yRange": [0, 1000], "xStep": 20, "yStep": 200, "xLabel": "t", "yLabel": "P",
  "curves": [{"fn": "1000/(1 + 9*exp(-0.08*x))", "color": "#1f6fb2", "width": 2}],
  "lines": [{"type": "horizontal", "y": 900, "color": "#b04a2f", "dash": "5 4"}],
  "points": [{"x": 54.93, "y": 900, "label": "t ≈ 54.9"}, {"x": 0, "y": 100, "label": "P(0) = 100"}],
  "annotations": [{"x": 6, "y": 930, "text": "P = 900", "color": "#b04a2f"}, {"x": 30, "y": 420, "text": "P = 1000/(1 + 9e^(−0.08t))", "color": "#1f6fb2"}] }
```

---

*End of Unit 1 of Section 9.4. Unit 2 compares the natural-growth and logistic models on real data (Gause's Paramecium, the population of Belgium) and surveys other growth models.*
