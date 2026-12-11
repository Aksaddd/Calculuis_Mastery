# Section 3.8 — Exercises

*Covers pp. 239–241 of the book (PDF pp. 267–269), from the bottom of p. 239 to the top of p. 241, just before Section 3.9. Full set: Exercises 1–20. Stewart's numbering and wording are preserved; I group them by the kind of model they use and add a short note after each group on the move that unlocks it. No exercise has a printed graph; Exercises 5 and 6 give data tables, reproduced as tables (with a scatter plot of the data for orientation).*

*Legend:*
- `[HINT]` — exercise number boxed in color; homework hint available.
- `[GRAPH]` — graphing-calculator icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

**The template for the whole set.** (1) Identify what is proportional to what and write $y(t) = y(0)e^{kt}$ (or, for cooling, $T(t) = T_s + (T(0) - T_s)e^{kt}$). (2) Use a second piece of information to find $k$ with a logarithm, or convert a given half-life $h$ or doubling time $d$ with $k = -\frac{\ln 2}{h}$ or $k = \frac{\ln 2}{d}$. (3) Evaluate, differentiate ($y' = ky$), or solve for $t$ with another logarithm. Here $y(0)$ is the initial value, $k$ the relative growth rate, $T_s$ the surrounding temperature.

---

## Population growth (Exercises 1–6)

**1.** A population of protozoa develops with a constant relative growth rate of 0.7944 per member per day. On day zero the population consists of two members. Find the population size after six days.

**2.** A common inhabitant of human intestines is the bacterium *Escherichia coli*. A cell of this bacterium in a nutrient-broth medium divides into two cells every 20 minutes. The initial population of a culture is 60 cells.
- (a) Find the relative growth rate.
- (b) Find an expression for the number of cells after $t$ hours.
- (c) Find the number of cells after 8 hours.
- (d) Find the rate of growth after 8 hours.
- (e) When will the population reach 20,000 cells?

**3.** `[HINT]` A bacteria culture initially contains 100 cells and grows at a rate proportional to its size. After an hour the population has increased to 420.
- (a) Find an expression for the number of bacteria after $t$ hours.
- (b) Find the number of bacteria after 3 hours.
- (c) Find the rate of growth after 3 hours.
- (d) When will the population reach 10,000?

**4.** A bacteria culture grows with constant relative growth rate. After 2 hours there are 600 bacteria and after 8 hours the count is 75,000.
- (a) Find the initial population.
- (b) Find an expression for the population after $t$ hours.
- (c) Find the number of cells after 5 hours.
- (d) Find the rate of growth after 5 hours.
- (e) When will the population reach 200,000?

**5.** `[HINT]` The table gives estimates of the world population, in millions, from 1750 to 2000:

| Year | Population | Year | Population |
|:---:|:---:|:---:|:---:|
| 1750 | 790 | 1900 | 1650 |
| 1800 | 980 | 1950 | 2560 |
| 1850 | 1260 | 2000 | 6080 |

- (a) Use the exponential model and the population figures for 1750 and 1800 to predict the world population in 1900 and 1950. Compare with the actual figures.
- (b) Use the exponential model and the population figures for 1850 and 1900 to predict the world population in 1950. Compare with the actual population.
- (c) Use the exponential model and the population figures for 1900 and 1950 to predict the world population in 2000. Compare with the actual population and try to explain the discrepancy.

```plot
{
  "title": "Exercise 5 data — world population (millions), 1750–2000",
  "width": 480, "height": 300,
  "xRange": [1740, 2010], "yRange": [0, 6500],
  "xStep": 50, "yStep": 1000,
  "xLabel": "year", "yLabel": "millions",
  "curves": [
    {"data": [[1750, 790], [1800, 980], [1850, 1260], [1900, 1650], [1950, 2560], [2000, 6080]], "mode": "scatter", "color": "#1f9bd1"}
  ],
  "caption": "The data from the table; note how the 1950–2000 jump outpaces the earlier trend."
}
```

**6.** The table gives the population of the United States, in millions, for the years 1900–2000.

| Year | Population | Year | Population |
|:---:|:---:|:---:|:---:|
| 1900 | 76 | 1960 | 179 |
| 1910 | 92 | 1970 | 203 |
| 1920 | 106 | 1980 | 227 |
| 1930 | 123 | 1990 | 250 |
| 1940 | 131 | 2000 | 275 |
| 1950 | 150 | | |

- (a) Use the exponential model and the census figures for 1900 and 1910 to predict the population in 2000. Compare with the actual figure and try to explain the discrepancy.
- (b) Use the exponential model and the census figures for 1980 and 1990 to predict the population in 2000. Compare with the actual population. Then use this model to predict the population in the years 2010 and 2020.
- (c) `[GRAPH]` Graph both of the exponential functions in parts (a) and (b) together with a plot of the actual population. Are these models reasonable ones?

```plot
{
  "title": "Exercise 6 data — US population (millions), 1900–2000",
  "width": 480, "height": 300,
  "xRange": [1895, 2005], "yRange": [0, 300],
  "xStep": 10, "yStep": 50,
  "xLabel": "year", "yLabel": "millions",
  "curves": [
    {"data": [[1900, 76], [1910, 92], [1920, 106], [1930, 123], [1940, 131], [1950, 150], [1960, 179], [1970, 203], [1980, 227], [1990, 250], [2000, 275]], "mode": "scatter", "color": "#1f9bd1"}
  ],
  "caption": "The census data only; part (c) asks you to overlay the two exponential models yourself."
}
```

**Notes.** In every one of these, put $t = 0$ at the first data point and measure $t$ in the units the question asks for. In 1 the relative growth rate *is* $k$: no logarithm needed for the model. In 2, "divides into two every 20 minutes" is a doubling time; convert it to hours ($\frac13$ h) before using $k = \frac{\ln 2}{d}$. Part (d) of 2, 3 and 4 asks for $dP/dt$, which is simply $kP$, so you never need to differentiate an exponential from scratch. In 4 neither data point is at $t = 0$: divide $P(8)$ by $P(2)$ to eliminate $P(0)$ and get $e^{6k}$. In 5 and 6, each part fits a *different* exponential to two data points and extrapolates; the comparisons are the point. Discrepancies come from a relative growth rate that is not actually constant (industrialization and medicine raised it in the 20th century world; immigration, wars and the Depression bend the US curve). This is the same lesson as Example 1: a two-point exponential fit is only as good as the assumption of a constant percentage growth rate.

---

## First-order reactions and radioactive decay (Exercises 7–11)

**7.** Experiments show that if the chemical reaction

$$\mathrm{N_2O_5} \to 2\,\mathrm{NO_2} + \tfrac12\,\mathrm{O_2}$$

takes place at $45^\circ$C, the rate of reaction of dinitrogen pentoxide is proportional to its concentration as follows:

$$-\frac{d[\mathrm{N_2O_5}]}{dt} = 0.0005[\mathrm{N_2O_5}]$$

- (a) Find an expression for the concentration $[\mathrm{N_2O_5}]$ after $t$ seconds if the initial concentration is $C$.
- (b) How long will the reaction take to reduce the concentration of $\mathrm{N_2O_5}$ to 90% of its original value?

**8.** Bismuth-210 has a half-life of 5.0 days.
- (a) A sample originally has a mass of 800 mg. Find a formula for the mass remaining after $t$ days.
- (b) Find the mass remaining after 30 days.
- (c) When is the mass reduced to 1 mg?
- (d) Sketch the graph of the mass function.

**9.** `[HINT]` The half-life of cesium-137 is 30 years. Suppose we have a 100-mg sample.
- (a) Find the mass that remains after $t$ years.
- (b) How much of the sample remains after 100 years?
- (c) After how long will only 1 mg remain?

**10.** A sample of tritium-3 decayed to 94.5% of its original amount after a year.
- (a) What is the half-life of tritium-3?
- (b) How long would it take the sample to decay to 20% of its original amount?

**11.** Scientists can determine the age of ancient objects by the method of *radiocarbon dating*. The bombardment of the upper atmosphere by cosmic rays converts nitrogen to a radioactive isotope of carbon, $^{14}\mathrm{C}$, with a half-life of about 5730 years. Vegetation absorbs carbon dioxide through the atmosphere and animal life assimilates $^{14}\mathrm{C}$ through food chains. When a plant or animal dies, it stops replacing its carbon and the amount of $^{14}\mathrm{C}$ begins to decrease through radioactive decay. Therefore the level of radioactivity must also decay exponentially.

A parchment fragment was discovered that had about 74% as much $^{14}\mathrm{C}$ radioactivity as does plant material on the earth today. Estimate the age of the parchment.

**Notes.** In 7 the minus sign is on the *left*: the equation says $\frac{d[\mathrm{N_2O_5}]}{dt} = -0.0005[\mathrm{N_2O_5}]$, so $k = -0.0005$ per second. Part (b) does not need $C$: it cancels, exactly as $m_0$ cancels in every "what fraction remains" question. In 8 and 9 the half-life gives $k$ directly; the form $m_0 \cdot 2^{-t/h}$ (with $h$ the half-life) makes (b) a quick check: 30 days is 6 half-lives of bismuth-210, so $800/2^6$ remains. For the graph in 8(d), the curve starts at 800, halves every 5 days, and flattens toward 0 (compare Figure 2 of the section). In 10 the data point is a *fraction* (0.945), which is all you need to find $k$; then $h = -\frac{\ln 2}{k}$. In 11, "74% as much radioactivity" means $m(t)/m_0 = 0.74$; you never need the actual amount of carbon. Radiocarbon dating is the cleanest real application of the half-life formula and a favorite exam question.

---

## A curve defined by its slope (Exercise 12)

**12.** A curve passes through the point $(0, 5)$ and has the property that the slope of the curve at every point $P$ is twice the $y$-coordinate of $P$. What is the equation of the curve?

**Note.** Translate the words into a differential equation: "slope at $P$" is $dy/dx$, "twice the $y$-coordinate" is $2y$. That is Equation 1 with $x$ in place of $t$ and $k = 2$, and the point $(0, 5)$ is the initial value. A good reminder that Theorem 2 has nothing to do with time specifically.

---

## Newton's Law of Cooling (Exercises 13–16)

**13.** `[HINT]` A roast turkey is taken from an oven when its temperature has reached $185^\circ$F and is placed on a table in a room where the temperature is $75^\circ$F.
- (a) If the temperature of the turkey is $150^\circ$F after half an hour, what is the temperature after 45 minutes?
- (b) When will the turkey have cooled to $100^\circ$F?

**14.** A thermometer is taken from a room where the temperature is $20^\circ$C to the outdoors, where the temperature is $5^\circ$C. After one minute the thermometer reads $12^\circ$C.
- (a) What will the reading on the thermometer be after one more minute?
- (b) When will the thermometer read $6^\circ$C?

**15.** When a cold drink is taken from a refrigerator, its temperature is $5^\circ$C. After 25 minutes in a $20^\circ$C room its temperature has increased to $10^\circ$C.
- (a) What is the temperature of the drink after 50 minutes?
- (b) When will its temperature be $15^\circ$C?

**16.** A freshly brewed cup of coffee has temperature $95^\circ$C in a $20^\circ$C room. When its temperature is $70^\circ$C, it is cooling at a rate of $1^\circ$C per minute. When does this occur?

**Notes.** All four follow Example 3: set $y = T - T_s$, so $y(0) = T(0) - T_s$, and the gap decays as $y(0)e^{kt}$. In 13 work in minutes or hours consistently (45 minutes is $\frac34$ h). In 14(a) and 15(a), the "same interval again" shortcut applies: the gap is multiplied by the same factor over each equal time interval, so you can answer without computing $k$. 15 is *warming*: the gap $T - 20$ starts negative ($-15$) and still decays toward 0, so the formula is unchanged. 16 is the unusual one. The data is a *rate*, not a temperature at a time: plug $T = 70$ and $\frac{dT}{dt} = -1$ into $\frac{dT}{dt} = k(T - 20)$ to get $k$ first, and only then solve $T(t) = 70$ for $t$.

---

## Atmospheric pressure (Exercise 17)

**17.** The rate of change of atmospheric pressure $P$ with respect to altitude $h$ is proportional to $P$, provided that the temperature is constant. At $15^\circ$C the pressure is 101.3 kPa at sea level and 87.14 kPa at $h = 1000$ m.
- (a) What is the pressure at an altitude of 3000 m?
- (b) What is the pressure at the top of Mount McKinley, at an altitude of 6187 m?

**Note.** The independent variable is altitude, not time: $\frac{dP}{dh} = kP$ gives $P(h) = 101.3e^{kh}$, and the reading at 1000 m determines $k$. As in 14(a), (a) can be done without $k$: 3000 m is three steps of 1000 m, each multiplying the pressure by $\frac{87.14}{101.3}$. This "barometric formula" is why mountaineers struggle for oxygen: at the top of Mount McKinley (Denali) the pressure is under half of sea level.

---

## Compound and continuous interest (Exercises 18–20)

**18.** (a) If \$1000 is borrowed at 8% interest, find the amounts due at the end of 3 years if the interest is compounded (i) annually, (ii) quarterly, (iii) monthly, (iv) weekly, (v) daily, (vi) hourly, and (viii) continuously.

(b) `[GRAPH]` Suppose \$1000 is borrowed and the interest is compounded continuously. If $A(t)$ is the amount due after $t$ years, where $0 \le t \le 3$, graph $A(t)$ for each of the interest rates 6%, 8%, and 10% on a common screen.

*(The book prints "(viii)" for the last item of 18(a); it is the seventh compounding frequency.)*

**19.** `[HINT]` (a) If \$3000 is invested at 5% interest, find the value of the investment at the end of 5 years if the interest is compounded (i) annually, (ii) semiannually, (iii) monthly, (iv) weekly, (v) daily, and (vi) continuously.

(b) If $A(t)$ is the amount of the investment at time $t$ for the case of continuous compounding, write a differential equation and an initial condition satisfied by $A(t)$.

**20.** (a) How long will it take an investment to double in value if the interest rate is 6% compounded continuously?

(b) What is the equivalent annual interest rate?

**Notes.** For 18(a) and 19(a), use $A_0\left(1 + \frac{r}{n}\right)^{nt}$ with $n = 1, 2, 4, 12, 52, 365, 8760$ (hours in a non-leap year) and finally $A_0e^{rt}$; the amounts should increase with $n$ and level off just below the continuous value, as in the Example 4 table. 18(b) shows how much the rate matters compared with the compounding frequency. 19(b) is the continuous-compounding statement in differential-equation form: the rate of growth is $r$ times the amount, plus the starting value at $t = 0$. In 20(a) the principal cancels: solve $e^{0.06t} = 2$ (the doubling time $\frac{\ln 2}{r}$, the "rule of 70"). 20(b) asks for the effective annual rate $e^{r} - 1$: the annually compounded rate that produces the same growth in one year.

---

## Study guide

**Must-do (the core skills):**
- **3** — the cleanest complete growth problem: model, value, rate ($kP$), and time to reach a target.
- **4** — neither data point at $t = 0$; the ratio trick to find $k$ appears constantly in applications.
- **9** and **11** — half-life to $k$, then forward (mass after a time) and backward (age from a fraction). 11 is radiocarbon dating, the classic.
- **13** — Newton's Law of Cooling with the shift $y = T - T_s$.
- **16** — cooling with a *rate* given instead of a second temperature; tests whether you understand the differential equation, not just the formula.
- **19** — compound versus continuous interest, plus writing the differential equation.
- **20** — doubling time and effective annual rate: the two most-used numbers in finance.

**High value (targeted):**
- **2** — converting a doubling time stated in minutes into a rate per hour.
- **5, 6** — fitting exponentials to data and seeing where the model fails; the honest-modeling lesson of Example 1.
- **7** — a first-order chemical reaction; note where the minus sign lives.
- **12** — a differential equation in disguise (no time variable).
- **15** — warming, showing the cooling law works in both directions.
- **17** — exponential decay in altitude rather than time.

**Medium value (pick a few):** 1, 8, 10, 14, 18.

**For quantitative work:** 18–20 together with Example 4 are the entire continuous-compounding toolkit (growth factor $e^{rt}$, discount factor $e^{-rt}$, effective rate $e^{r} - 1$, doubling time $\frac{\ln 2}{r}$). Exercises 9–11 are the same mathematics as the survival function of the exponential distribution.

---

*End of Unit 3 of Section 3.8 (the exercises). Section 3.9 — Related Rates comes next.*
