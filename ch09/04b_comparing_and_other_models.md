# Section 9.4 — Comparing Models and Other Growth Models

*Covers pp. 596–597 of the book (PDF pp. 624–625). This unit tests the natural-growth and logistic models against real data and then surveys other population models (harvesting, extinction thresholds, Gompertz, seasonal growth) that the exercises develop. Example 3.*

---

## Comparison of the Natural Growth and Logistic Models

A model is only as good as its fit to data. In the 1930s the biologist G. F. Gause grew the protozoan *Paramecium* in a culture, counted the population every day, and fitted a logistic equation to his counts. He estimated the initial relative growth rate as $0.7944$ per day and the carrying capacity as $64$.

**Table — Gause's daily counts of Paramecium**

| $t$ (days) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $P$ (observed) | 2 | 3 | 22 | 16 | 39 | 52 | 54 | 47 | 50 | 76 | 69 | 51 | 57 | 70 | 53 | 59 | 57 |

Notice how noisy real counts are: the population "drops" from 22 to 16 between days 2 and 3, and from 76 to 51 between days 9 and 11. No smooth model will hit every point. The question is whether a model captures the *shape*.

### Example 3 — Exponential versus logistic for Gause's data

Find the exponential and logistic models for Gause's data. Compare the predicted values with the observed values and comment on the fit.

*Solution.* **Exponential model.** With relative growth rate $k = 0.7944$ and initial population $P_0 = 2$, Equation 2 gives

$$P(t) = P_0e^{kt} = 2e^{0.7944t}$$

**Logistic model.** Gause used the same $k$. Why is that legitimate? In the logistic model the relative growth rate at $t = 0$ is not exactly $k$ but

$$\frac{1}{P_0}\frac{dP}{dt}\bigg|_{t=0} = k\left(1 - \frac{2}{64}\right) \approx k$$

because $P_0 = 2$ is tiny compared with $K = 64$ (the correction factor is $1 - 2/64 \approx 0.97$). So an observed initial relative growth rate is, to good accuracy, the logistic $k$ as well. This is the standard trick used throughout the exercises: *when the initial population is small relative to the carrying capacity, estimate $k$ by the early relative growth rate.*

Equation 7 with $K = 64$ and $P_0 = 2$ gives

$$P(t) = \frac{K}{1 + Ae^{-kt}} = \frac{64}{1 + Ae^{-0.7944t}} \qquad\text{where } A = \frac{K - P_0}{P_0} = \frac{64 - 2}{2} = 31$$

so

$$P(t) = \frac{64}{1 + 31e^{-0.7944t}}$$

Evaluating both models at $t = 0, 1, \dots, 16$ and rounding to the nearest integer:

**Table — Observed counts against the two models**

| $t$ (days) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $P$ (observed) | 2 | 3 | 22 | 16 | 39 | 52 | 54 | 47 | 50 | 76 | 69 | 51 | 57 | 70 | 53 | 59 | 57 |
| $P$ (logistic model) | 2 | 4 | 9 | 17 | 28 | 40 | 51 | 57 | 61 | 62 | 63 | 64 | 64 | 64 | 64 | 64 | 64 |
| $P$ (exponential model) | 2 | 4 | 10 | 22 | 48 | 106 | … | | | | | | | | | | |

For the first three or four days the two models agree with each other and roughly with the data; that is expected, since logistic growth *is* exponential growth while $P \ll K$. From $t = 5$ on, the exponential model is hopelessly wrong (it predicts 106 when the culture holds about 52, and keeps doubling roughly every $\ln 2/0.7944 \approx 0.87$ days), while the logistic model tracks the observations reasonably well, levelling off at $64$ as the counts scatter around the high 50s and 60s.

> **Figure 4 — The exponential and logistic models for the Paramecium data.** Horizontal axis $t$ from $0$ to $16$ days (ticks every 4); vertical axis $P$ from $0$ to about $70$ (ticks every 20). Gause's 17 observations are plotted as dots. The exponential curve $P = 2e^{0.7944t}$ shoots off the top of the window shortly after $t = 4$; the logistic curve $P = \dfrac{64}{1 + 31e^{-0.7944t}}$ rises in an S-shape and flattens at $64$, passing through the middle of the data cloud.

```plot
{ "title": "Figure 4 — Exponential vs logistic model, Gause's Paramecium data", "width": 500, "height": 320,
  "xRange": [0, 16.5], "yRange": [0, 80], "xStep": 4, "yStep": 20, "xLabel": "t", "yLabel": "P",
  "curves": [
    {"data": [[0,2],[1,3],[2,22],[3,16],[4,39],[5,52],[6,54],[7,47],[8,50],[9,76],[10,69],[11,51],[12,57],[13,70],[14,53],[15,59],[16,57]], "mode": "scatter", "color": "#333"},
    {"fn": "2*exp(0.7944*x)", "domain": [0, 4.6], "color": "#24603a", "width": 2, "label": "P = 2e^(0.7944t)"},
    {"fn": "64/(1 + 31*exp(-0.7944*x))", "color": "#1f6fb2", "width": 2, "label": "P = 64/(1 + 31e^(−0.7944t))"}
  ],
  "lines": [{"type": "horizontal", "y": 64, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 5.6, "y": 76, "text": "P = 2e^(0.7944t)", "color": "#24603a"}, {"x": 9, "y": 30, "text": "P = 64/(1 + 31e^(−0.7944t))", "color": "#1f6fb2"}] }
```

### Logistic growth in a whole country: Belgium

Logistic behaviour is not only a lab phenomenon. Many countries that once grew exponentially now see their growth rates fall, and a logistic curve describes them better. Stewart's margin table gives the midyear population of Belgium, $B(t)$, in thousands.

**Table — Population of Belgium, in thousands (midyear)**

| $t$ | $B(t)$ | $t$ | $B(t)$ |
|---|---|---|---|
| 1980 | 9,847 | 1992 | 10,036 |
| 1982 | 9,856 | 1994 | 10,109 |
| 1984 | 9,855 | 1996 | 10,152 |
| 1986 | 9,862 | 1998 | 10,175 |
| 1988 | 9,884 | 2000 | 10,186 |
| 1990 | 9,962 | | |

A calculator with logistic regression fits these points with a **shifted** logistic function, one that sits on top of a baseline instead of starting near zero:

$$P = 9840 + \frac{350}{1 + 2.05e^{-0.48(t - 1990)}}$$

Read the pieces: $9840$ (thousand) is the baseline the curve rises from; $350$ (thousand) is the size of the rise, so the curve levels off at $9840 + 350 = 10{,}190$ thousand; $0.48$ per year plays the role of $k$; $t - 1990$ moves the time origin to 1990; and $2.05$ is the constant $A$ for that time origin. The fit is very good.

The shift matters in practice. Belgium's population did not grow from zero; only the *increment* over roughly 9.84 million behaves logistically. Exercises 11 and 12 use exactly this idea: subtract a baseline, fit a logistic curve to what is left, add the baseline back.

> **Figure 5 — Logistic model for the population of Belgium.** Horizontal axis $t$ from 1980 to 2000 (ticks every 4 years); vertical axis $P$ from about 9,800 to 10,200 thousand. The 11 data points from the table are plotted as dots, and the shifted logistic curve $P = 9840 + \dfrac{350}{1 + 2.05e^{-0.48(t - 1990)}}$ runs through them: nearly flat in the early 1980s, rising steeply around 1990–1994, then levelling off near 10,190.

```plot
{ "title": "Figure 5 — Logistic model for the population of Belgium", "width": 500, "height": 320,
  "xRange": [1979, 2001], "yRange": [9800, 10220], "xStep": 4, "yStep": 100, "xLabel": "t", "yLabel": "P",
  "curves": [
    {"data": [[1980,9847],[1982,9856],[1984,9855],[1986,9862],[1988,9884],[1990,9962],[1992,10036],[1994,10109],[1996,10152],[1998,10175],[2000,10186]], "mode": "scatter", "color": "#333"},
    {"fn": "9840 + 350/(1 + 2.05*exp(-0.48*(x - 1990)))", "color": "#1f6fb2", "width": 2}
  ],
  "annotations": [{"x": 1981, "y": 10120, "text": "P = 9840 + 350/(1 + 2.05e^(−0.48(t−1990)))", "color": "#1f6fb2"}] }
```

## Other Models for Population Growth

Natural growth and the logistic equation are only the beginning. The exercises explore several other models; here is the map, so you know what each one is for.

- **Gompertz growth (Exercise 18).** Another limited-growth model, $\dfrac{dP}{dt} = c\ln\left(\dfrac{K}{P}\right)P$, where $c$ is a rate constant and $K$ the carrying capacity. It is widely used for tumour growth and in actuarial mortality tables. Its fastest growth occurs at $P = K/e$ rather than at $K/2$.
- **Seasonal growth (Exercises 19 and 20).** The growth rate itself oscillates with the seasons, e.g. $\dfrac{dP}{dt} = kP\cos(rt - \phi)$.
- **Logistic growth with harvesting.** If a population (think of fish) is caught at a constant rate $c$, the logistic equation becomes

> **Logistic model with constant harvesting.**
> $$\frac{dP}{dt} = kP\left(1 - \frac{P}{K}\right) - c$$
> where $k$ is the relative growth rate, $K$ the carrying capacity and $c > 0$ the number of individuals removed per unit time. Exercises 15 and 16 explore it.

The key phenomenon is that harvesting lowers the stable equilibrium and creates a second, *unstable* one below it; harvest too hard ($c$ above the maximum growth rate $kK/4$) and there is no equilibrium at all, so the population crashes. This is the mathematics behind "maximum sustainable yield" in fisheries management.

- **Minimum viable population (Allee effect).** Some species die out if their numbers fall below a threshold $m$, for instance because adults can no longer find mates. A model that builds this in is

> **Logistic model with an extinction threshold.**
> $$\frac{dP}{dt} = kP\left(1 - \frac{P}{K}\right)\left(1 - \frac{m}{P}\right)$$
> where $k$ is the relative growth rate, $K$ the carrying capacity and $m$ (with $0 < m < K$) the minimum population below which the species declines toward extinction. The extra factor $1 - m/P$ is negative when $P < m$, which flips the sign of the growth rate for sparse populations (Exercise 17).

Each of these is still a first-order equation of the form $dP/dt = f(P)$ or $f(t, P)$, so the toolkit is the same as before: find the equilibria (zeros of $f$), sketch the direction field, decide stability by the sign of $f$ on each side, and solve explicitly when separation of variables allows it.

---

*End of Unit 2 of Section 9.4. Unit 3 is the full exercise set, Exercises 1–21.*
