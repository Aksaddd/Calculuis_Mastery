# Section 3.8 — Exponential Growth and Decay (Part A): The Law of Natural Growth, Population Growth, and Radioactive Decay

*Covers pp. 233–237 of the book (PDF pp. 261–265), from the start of Section 3.8 (bottom half of p. 233, right after the Section 3.7 exercises) through Example 2 and its graphical check (Figure 2, top of p. 237). The differential equation $dy/dt = ky$ (Equation 1), Theorem 2 on its solutions, relative growth rate (Equation 3), the world-population model of Example 1 with Figure 1, and radioactive decay with half-life in Example 2.*

---

## Section 3.8 — Exponential Growth and Decay

In many natural phenomena, quantities grow or decay at a rate proportional to their size. For instance, if $y = f(t)$ is the number of individuals in a population of animals or bacteria at time $t$, then it seems reasonable to expect that the rate of growth $f'(t)$ is proportional to the population $f(t)$; that is, $f'(t) = kf(t)$ for some constant $k$. Indeed, under ideal conditions (unlimited environment, adequate nutrition, immunity to disease) the mathematical model given by the equation $f'(t) = kf(t)$ predicts what actually happens fairly accurately. Another example occurs in nuclear physics where the mass of a radioactive substance decays at a rate proportional to the mass. In chemistry, the rate of a unimolecular first-order reaction is proportional to the concentration of the substance. In finance, the value of a savings account with continuously compounded interest increases at a rate proportional to that value.

**Why "proportional to its size" is so natural.** In every one of these examples the change is produced *by the quantity itself*: each bacterium divides on its own schedule, each radioactive nucleus has its own chance of decaying, each dollar in the account earns its own interest. If every unit contributes the same expected amount of change per unit time, then twice as many units produce twice as much change. That is exactly the statement "rate $\propto$ size." The four examples (biology, physics, chemistry, finance) look different on the surface and are mathematically identical, which is why this short section is one of the most reused in the whole book.

In general, if $y(t)$ is the value of a quantity $y$ at time $t$ and if the rate of change of $y$ with respect to $t$ is proportional to its size $y(t)$ at any time, then

> **Equation 1 — The law of natural growth / decay.**
> $$\frac{dy}{dt} = ky$$

where $k$ is a constant. Here $t$ is time, $y = y(t)$ is the unknown quantity, $dy/dt$ is its instantaneous rate of change, and $k$ is the constant of proportionality (units: $1/\text{time}$). Equation 1 is sometimes called the **law of natural growth** (if $k > 0$) or the **law of natural decay** (if $k < 0$). It is called a **differential equation** because it involves an unknown function $y$ and its derivative $dy/dt$.

**A new kind of equation.** Up to now an "equation" asked for an unknown *number* ($x^2 = 4$). A differential equation asks for an unknown *function*: we want every function $y(t)$ whose derivative at each instant equals $k$ times its own value at that instant. Chapter 9 is devoted to differential equations; this section is the first and most important one.

It's not hard to think of a solution of Equation 1. This equation asks us to find a function whose derivative is a constant multiple of itself. We have met such functions in this chapter. Any exponential function of the form $y(t) = Ce^{kt}$, where $C$ is a constant, satisfies

$$y'(t) = C(ke^{kt}) = k(Ce^{kt}) = ky(t)$$

(The first equality is the Chain Rule with the inner function $kt$: $\frac{d}{dt}e^{kt} = e^{kt}\cdot k$, Section 3.4. The second just regroups the constants. The third recognizes $Ce^{kt}$ as $y(t)$.)

We will see in Section 9.4 that *any* function that satisfies $dy/dt = ky$ must be of the form $y = Ce^{kt}$. To see the significance of the constant $C$, we observe that

$$y(0) = Ce^{k\cdot 0} = C$$

Therefore $C$ is the initial value of the function.

> **Theorem 2.** The only solutions of the differential equation $dy/dt = ky$ are the exponential functions
> $$y(t) = y(0)e^{kt}$$

Here $y(0)$ is the value of the quantity at time $t = 0$ (the **initial value**), $k$ is the same constant as in Equation 1, and $e \approx 2.71828$ is the natural base.

**Why there are no other solutions (a preview of Section 9.4).** Stewart postpones the proof, but it takes three lines with what we already know. Suppose $y' = ky$ and look at $u(t) = y(t)e^{-kt}$. By the Product Rule,

$$u'(t) = y'(t)e^{-kt} + y(t)\left(-ke^{-kt}\right) = ky\,e^{-kt} - ky\,e^{-kt} = 0$$

A function whose derivative is zero everywhere on an interval is constant (this is a consequence of the Mean Value Theorem, Section 4.2), so $u(t) = u(0) = y(0)$, that is, $y(t) = y(0)e^{kt}$. ∎ The trick, multiplying by $e^{-kt}$ to "undo" the growth, is the *integrating factor* method of Section 9.5 in miniature.

**How to use Theorem 2 in practice.** Every problem in this section follows one template:

1. Recognize that the rate of change is proportional to the quantity, so Theorem 2 applies.
2. Write $y(t) = y(0)e^{kt}$ with the known initial value.
3. Use one more data point to solve for $k$ (this always requires a logarithm).
4. Answer the questions: evaluate $y$ at a time, or solve $y(t) = \text{target}$ for $t$ (another logarithm).

**The sign of $k$ decides everything.**

| $k$ | Behavior of $y(t) = y(0)e^{kt}$ (with $y(0) > 0$) | Name |
|:---:|:---|:---|
| $k > 0$ | increases without bound, $y \to \infty$ | natural growth |
| $k = 0$ | constant, $y = y(0)$ | equilibrium |
| $k < 0$ | decreases toward $0$, $y \to 0^+$ | natural decay |

```plot
{
  "title": "Solutions y = y(0)e^{kt} of dy/dt = ky with y(0) = 1",
  "width": 480, "height": 320,
  "xRange": [-1, 3], "yRange": [0, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "t", "yLabel": "y",
  "curves": [
    {"fn": "exp(0.5*x)", "color": "#c2185b", "width": 2.2, "label": "k = 0.5"},
    {"fn": "exp(0.25*x)", "color": "#e07b39", "width": 2, "label": "k = 0.25"},
    {"fn": "1 + 0*x", "color": "#555", "width": 1.6, "label": "k = 0"},
    {"fn": "exp(-0.5*x)", "color": "#1f9bd1", "width": 2, "label": "k = −0.5"},
    {"fn": "exp(-1*x)", "color": "#2e7d32", "width": 2, "label": "k = −1"}
  ],
  "points": [
    {"x": 0, "y": 1, "style": "filled", "label": "y(0) = 1"}
  ],
  "caption": "Every solution passes through its initial value at t = 0; k > 0 gives growth, k < 0 gives decay toward 0."
}
```

*(This plot is not one of Stewart's figures; it summarizes Theorem 2 visually.)*

---

## Population Growth

What is the significance of the proportionality constant $k$? In the context of population growth, where $P(t)$ is the size of a population at time $t$, we can write

> **Equation 3 — Constant relative growth rate.**
> $$\frac{dP}{dt} = kP \qquad \text{or} \qquad \frac{1}{P}\frac{dP}{dt} = k$$

Here $P(t)$ is the population at time $t$, $dP/dt$ is its (absolute) growth rate, in individuals per unit time, and $k$ is the constant.

The quantity

$$\frac{1}{P}\frac{dP}{dt}$$

is the growth rate divided by the population size; it is called the **relative growth rate**. According to (3), instead of saying "the growth rate is proportional to population size" we could say "the relative growth rate is constant." Then (2) says that a population with constant relative growth rate must grow exponentially. Notice that the relative growth rate $k$ appears as the coefficient of $t$ in the exponential function $Ce^{kt}$. For instance, if

$$\frac{dP}{dt} = 0.02P$$

and $t$ is measured in years, then the relative growth rate is $k = 0.02$ and the population grows at a relative rate of $2\%$ per year. If the population at time $0$ is $P_0$, then the expression for the population is

$$P(t) = P_0e^{0.02t}$$

**Absolute versus relative rates.** The absolute rate $dP/dt$ has units of individuals per year and keeps growing as the population grows. The relative rate $\frac{1}{P}\frac{dP}{dt}$ has units of $1/\text{year}$ (a percentage per year) and stays fixed. Economists and investors live in relative rates: GDP growth, inflation, and returns are all quoted as percentages, precisely because the percentage is the stable number. Note also that $\frac{1}{P}\frac{dP}{dt} = \frac{d}{dt}\ln P$ (Formula 3 of Section 3.6), so "constant relative growth rate" says "$\ln P$ is a straight line in $t$" — which is why exponential data plot as straight lines on a semi-log chart, and why finance works with *log returns*.

**A trap: $2\%$ continuous is not $2\%$ per year compounded.** With $k = 0.02$, after one year $P(1) = P_0e^{0.02} \approx 1.0202\,P_0$, an increase of about $2.02\%$, not exactly $2\%$. The constant $k$ is an *instantaneous* (continuously compounded) rate. For small $k$ the difference is tiny ($e^k \approx 1 + k$), but it matters for large rates and long horizons; Part B (continuously compounded interest) makes this precise.

---

### Example 1 — World population, 1950–2020

Use the fact that the world population was 2560 million in 1950 and 3040 million in 1960 to model the population of the world in the second half of the 20th century. (Assume that the growth rate is proportional to the population size.) What is the relative growth rate? Use the model to estimate the world population in 1993 and to predict the population in the year 2020.

***Solution.*** We measure the time $t$ in years and let $t = 0$ in the year 1950. We measure the population $P(t)$ in millions of people. Then $P(0) = 2560$ and $P(10) = 3040$. Since we are assuming that $dP/dt = kP$, Theorem 2 gives

$$P(t) = P(0)e^{kt} = 2560e^{kt}$$

To find $k$, use the second data point:

$$P(10) = 2560e^{10k} = 3040$$

Divide by 2560: $e^{10k} = \frac{3040}{2560}$. Take natural logarithms of both sides ($\ln e^{10k} = 10k$) and divide by 10:

$$k = \frac{1}{10}\ln\frac{3040}{2560} \approx 0.017185$$

The relative growth rate is about $1.7\%$ per year and the model is

$$P(t) = 2560e^{0.017185t}$$

We estimate that the world population in 1993 (that is, $t = 1993 - 1950 = 43$) was

$$P(43) = 2560e^{0.017185(43)} \approx 5360 \text{ million}$$

The model predicts that the population in 2020 ($t = 70$) will be

$$P(70) = 2560e^{0.017185(70)} \approx 8524 \text{ million}$$

The graph in Figure 1 shows that the model is fairly accurate to the end of the 20th century (the dots represent the actual population), so the estimate for 1993 is quite reliable. But the prediction for 2020 is riskier. ∎

> **Figure 1 — A model for world population growth in the second half of the 20th century.** Horizontal axis $t$, labeled "Years since 1950," with ticks at 20 and 40; vertical axis $P$, labeled "Population (in millions)," with a tick at 6000. The magenta curve $P = 2560e^{0.017185t}$ rises gently and slightly concave up from $(0, 2560)$ to about 6000 near $t = 50$. Small blue dots (the actual world population at 10-year intervals) lie almost exactly on the curve.

```plot
{
  "title": "Figure 1 — P = 2560e^{0.017185t} and the actual world population",
  "width": 500, "height": 340,
  "xRange": [0, 52], "yRange": [0, 6500],
  "xStep": 10, "yStep": 1000,
  "xLabel": "t (years since 1950)", "yLabel": "P (millions)",
  "curves": [
    {"fn": "2560*exp(0.017185*x)", "color": "#c2185b", "width": 2.2, "label": "P = 2560e^{0.017185t}"},
    {"data": [[0, 2560], [10, 3040], [20, 3710], [30, 4450], [40, 5280], [50, 6080]], "mode": "scatter", "color": "#1f9bd1", "label": "actual population"}
  ],
  "caption": "The exponential model fitted to 1950 and 1960 tracks the actual figures closely through 2000."
}
```

**Checking the arithmetic.** $\frac{3040}{2560} = 1.1875$ and $\ln 1.1875 \approx 0.17185$, so $k \approx 0.017185$. Then $0.017185 \times 43 \approx 0.7390$ and $e^{0.7390} \approx 2.0937$, giving $2560 \times 2.0937 \approx 5360$. Likewise $0.017185 \times 70 \approx 1.2030$ and $e^{1.2030} \approx 3.330$, giving about $8524$.

**Interpolation vs. extrapolation.** 1993 lies inside the range of data that the model was checked against (1950–2000): an interpolation, reliable. 2020 lies 20 years beyond the last check: an extrapolation, risky. In fact the world population in 2020 was roughly 7800 million, below the model's 8524, because the relative growth rate peaked around 1970 and has declined since. No population can keep a constant relative growth rate forever (resources are finite); Section 9.4 replaces Equation 1 with the **logistic equation** $\frac{dP}{dt} = kP\left(1 - \frac{P}{M}\right)$, where $M$ is the carrying capacity, which grows exponentially at first and then levels off. The same lesson applies to any fitted model in finance or data science: a good in-sample fit says little about far out-of-sample behavior.

**Doubling time.** A quick way to feel the size of $k$: the population doubles when $e^{kt} = 2$, that is, at $t = \frac{\ln 2}{k} \approx \frac{0.693}{0.017185} \approx 40$ years. This is the "rule of 70": with a growth rate of $r$ percent per year, the doubling time is about $70/r$ years ($70/1.7 \approx 41$).

---

## Radioactive Decay

Radioactive substances decay by spontaneously emitting radiation. If $m(t)$ is the mass remaining from an initial mass $m_0$ of the substance after time $t$, then the relative decay rate

$$-\frac{1}{m}\frac{dm}{dt}$$

has been found experimentally to be constant. (Since $dm/dt$ is negative, the relative decay rate is positive.) It follows that

$$\frac{dm}{dt} = km$$

where $k$ is a negative constant. In other words, radioactive substances decay at a rate proportional to the remaining mass. This means that we can use (2) to show that the mass decays exponentially:

$$m(t) = m_0e^{kt}$$

Here $m(t)$ is the mass remaining at time $t$, $m_0 = m(0)$ is the initial mass, and $k < 0$ is the decay constant (its absolute value $|k|$ is the relative decay rate).

Physicists express the rate of decay in terms of **half-life**, the time required for half of any given quantity to decay.

**Why "any given quantity."** The half-life does not depend on how much you start with or when you start the clock. If $m(t) = m_0e^{kt}$ and $h$ is the half-life, then $m(t + h) = m_0e^{kt}e^{kh} = \frac12 m(t)$ for *every* $t$, because $e^{kh} = \frac12$ regardless of $t$. Solving $e^{kh} = \frac12$ gives the two-way conversion

$$h = -\frac{\ln 2}{k}, \qquad k = -\frac{\ln 2}{h}$$

where $h$ is the half-life and $k$ is the (negative) decay constant. This "memoryless" property is the same one that defines the **exponential distribution** in probability: if a nucleus has survived to time $t$, its chance of surviving a further time $s$ is the same as a brand-new nucleus's chance of surviving time $s$. Radioactive decay is the physical textbook case of that distribution, and the mass formula $m(t) = m_0e^{kt}$ is the expected number of survivors.

---

### Example 2 — Radium-226

The half-life of radium-226 is 1590 years.

(a) A sample of radium-226 has a mass of 100 mg. Find a formula for the mass of the sample that remains after $t$ years.

(b) Find the mass after 1000 years correct to the nearest milligram.

(c) When will the mass be reduced to 30 mg?

***Solution.***

**(a)** Let $m(t)$ be the mass of radium-226 (in milligrams) that remains after $t$ years. Then $dm/dt = km$ and $m(0) = 100$, so (2) gives

$$m(t) = m(0)e^{kt} = 100e^{kt}$$

In order to determine the value of $k$, we use the fact that $m(1590) = \frac12(100)$. Thus

$$100e^{1590k} = 50 \qquad \text{so} \qquad e^{1590k} = \tfrac12$$

and, taking natural logarithms,

$$1590k = \ln\tfrac12 = -\ln 2$$

$$k = -\frac{\ln 2}{1590}$$

Therefore

$$m(t) = 100e^{-(\ln 2)t/1590}$$

We could use the fact that $e^{\ln 2} = 2$ to write the expression for $m(t)$ in the alternative form

$$m(t) = 100 \times 2^{-t/1590}$$

**(b)** The mass after 1000 years is

$$m(1000) = 100e^{-(\ln 2)1000/1590} \approx 65 \text{ mg}$$

**(c)** We want to find the value of $t$ such that $m(t) = 30$, that is,

$$100e^{-(\ln 2)t/1590} = 30 \qquad \text{or} \qquad e^{-(\ln 2)t/1590} = 0.3$$

We solve this equation for $t$ by taking the natural logarithm of both sides:

$$-\frac{\ln 2}{1590}\,t = \ln 0.3$$

Thus

$$t = -1590\,\frac{\ln 0.3}{\ln 2} \approx 2762 \text{ years}$$

∎

**Where the steps come from.**
- In (a), $\ln\frac12 = \ln 1 - \ln 2 = -\ln 2$ (law of logarithms). This is why $\ln 2$ appears in *every* half-life problem.
- The alternative form: $e^{-(\ln 2)t/1590} = \left(e^{\ln 2}\right)^{-t/1590} = 2^{-t/1590}$. It reads beautifully: the exponent $t/1590$ counts *how many half-lives* have elapsed, and each one multiplies the mass by $\frac12$.
- In (b), $\frac{1000}{1590} \approx 0.629$ half-lives, so $m \approx 100 \times 2^{-0.629} \approx 100 \times 0.6467 \approx 64.7$, which rounds to 65 mg. Sanity check: less than one half-life has passed, so more than 50 mg should remain.
- In (c), $\ln 0.3 \approx -1.204$, so $t \approx 1590 \times \frac{1.204}{0.693} \approx 1590 \times 1.737 \approx 2762$. Sanity check: 30 mg lies between $50$ (one half-life) and $25$ (two half-lives), so $t$ should lie between 1590 and 3180 years. It does.

As a check on our work in Example 2, we use a graphing device to draw the graph of $m(t)$ in Figure 2 together with the horizontal line $m = 30$. These curves intersect when $t \approx 2800$, and this agrees with the answer to part (c).

> **Figure 2 — The radium-226 decay curve and the line $m = 30$.** Viewing rectangle $[0, 4000]$ by $[0, 150]$ (the left edge is labeled 0 and 150, the right end of the horizontal axis 4000). The magenta curve $m = 100e^{-(\ln 2)t/1590}$ starts at $(0, 100)$ and decreases, concave up, toward the axis. The blue horizontal line $m = 30$ crosses it at a small open circle near $t \approx 2800$.

```plot
{
  "title": "Figure 2 — m = 100e^{−(ln 2)t/1590} and m = 30",
  "width": 480, "height": 320,
  "xRange": [0, 4000], "yRange": [0, 150],
  "xStep": 1000, "yStep": 30,
  "xLabel": "t (years)", "yLabel": "m (mg)",
  "curves": [
    {"fn": "100*exp(-log(2)*x/1590)", "color": "#c2185b", "width": 2.2, "label": "m = 100e^{−(ln 2)t/1590}"}
  ],
  "lines": [
    {"type": "horizontal", "y": 30, "color": "#1f9bd1"}
  ],
  "points": [
    {"x": 2762, "y": 30, "style": "open", "label": "t ≈ 2762"},
    {"x": 1590, "y": 50, "style": "filled", "label": "half-life: (1590, 50)"}
  ],
  "annotations": [
    {"x": 3500, "y": 36, "text": "m = 30", "color": "#1f9bd1"}
  ],
  "caption": "The intersection confirms the answer to part (c); the filled dot marks one half-life."
}
```

**The general recipe for "when will it reach the target?"** Isolate the exponential, take $\ln$ of both sides, divide by the coefficient of $t$. Algebraically, $y_0e^{kt} = y_{\text{target}}$ gives

$$t = \frac{1}{k}\ln\frac{y_{\text{target}}}{y_0}$$

where $y_0$ is the initial value, $y_{\text{target}}$ the level you want to reach, and $k$ the growth (or decay) constant. For decay both $k$ and $\ln\frac{y_{\text{target}}}{y_0}$ are negative, so $t > 0$.

**Connections.** Half-life arithmetic reappears in radiocarbon dating (Exercise 11), drug elimination in pharmacology (a drug with a 6-hour half-life is about $94\%$ gone after 24 hours, since $2^{-4} = \frac{1}{16}$), and finance, where the same calculation gives the "half-life" of a mean-reverting spread or the time for inflation to halve purchasing power.

---

*End of Unit 1 of Section 3.8. Unit 2 covers Newton's Law of Cooling (Example 3 and Figure 3) and continuously compounded interest (Example 4).*
