# Section 3.8 — Exponential Growth and Decay (Part B): Newton's Law of Cooling and Continuously Compounded Interest

*Covers pp. 237–239 of the book (PDF pp. 265–267), from the start of Newton's Law of Cooling (p. 237, just after the graphical check of Example 2) through Example 4, ending just before the Section 3.8 exercises. Newton's Law of Cooling and the change of variable that reduces it to $dy/dt = ky$ (Example 3, Figure 3), then compound interest and its continuous limit $A(t) = A_0e^{rt}$ (Example 4).*

---

## Newton's Law of Cooling

Newton's Law of Cooling states that the rate of cooling of an object is proportional to the temperature difference between the object and its surroundings, provided that this difference is not too large. (This law also applies to warming.) If we let $T(t)$ be the temperature of the object at time $t$ and $T_s$ be the temperature of the surroundings, then we can formulate Newton's Law of Cooling as a differential equation:

> **Newton's Law of Cooling.**
> $$\frac{dT}{dt} = k(T - T_s)$$

where $k$ is a constant. Here $t$ is time, $T(t)$ is the object's temperature, $dT/dt$ is its rate of change, $T_s$ is the (constant) temperature of the surroundings, and $T - T_s$ is the temperature difference. For cooling or warming toward the surroundings, $k < 0$: if $T > T_s$ the right side is negative and $T$ falls; if $T < T_s$ it is positive and $T$ rises.

This equation is not quite the same as Equation 1, so we make the change of variable $y(t) = T(t) - T_s$. Because $T_s$ is constant, we have $y'(t) = T'(t)$ and so the equation becomes

$$\frac{dy}{dt} = ky$$

We can then use (2) to find an expression for $y$, from which we can find $T$.

**The idea behind the substitution.** What decays exponentially is not the temperature itself but the *gap* $T - T_s$ between the object and the room. Shifting the variable by a constant does not change its derivative, so the gap obeys the law of natural decay exactly. Solving gives $y(t) = y(0)e^{kt}$, that is,

$$T(t) = T_s + \left(T(0) - T_s\right)e^{kt}$$

where $T(0)$ is the initial temperature. This "shift to the equilibrium, then use Theorem 2" move works for any equation of the form $\frac{dy}{dt} = k(y - b)$ with constant $b$: a loan with constant payments, a drug infusion at a constant rate, a mean-reverting interest-rate model ($\frac{dr}{dt} = -a(r - \bar r)$, the deterministic core of the Vasicek model), or a capacitor charging toward a fixed voltage.

---

### Example 3 — A bottle of soda in the refrigerator

A bottle of soda pop at room temperature ($72^\circ$F) is placed in a refrigerator where the temperature is $44^\circ$F. After half an hour the soda pop has cooled to $61^\circ$F.

(a) What is the temperature of the soda pop after another half hour?

(b) How long does it take for the soda pop to cool to $50^\circ$F?

***Solution.***

**(a)** Let $T(t)$ be the temperature of the soda after $t$ minutes. The surrounding temperature is $T_s = 44^\circ$F, so Newton's Law of Cooling states that

$$\frac{dT}{dt} = k(T - 44)$$

If we let $y = T - 44$, then $y(0) = T(0) - 44 = 72 - 44 = 28$, so $y$ satisfies

$$\frac{dy}{dt} = ky \qquad y(0) = 28$$

and by (2) we have

$$y(t) = y(0)e^{kt} = 28e^{kt}$$

We are given that $T(30) = 61$, so $y(30) = 61 - 44 = 17$ and

$$28e^{30k} = 17 \qquad e^{30k} = \tfrac{17}{28}$$

Taking logarithms, we have

$$k = \frac{\ln\left(\frac{17}{28}\right)}{30} \approx -0.01663$$

Thus

$$y(t) = 28e^{-0.01663t}$$

$$T(t) = 44 + 28e^{-0.01663t}$$

$$T(60) = 44 + 28e^{-0.01663(60)} \approx 54.3$$

So after another half hour the pop has cooled to about $54^\circ$F.

**(b)** We have $T(t) = 50$ when

$$44 + 28e^{-0.01663t} = 50$$

Subtract 44 and divide by 28:

$$e^{-0.01663t} = \tfrac{6}{28}$$

Take logarithms and divide by $-0.01663$:

$$t = \frac{\ln\left(\frac{6}{28}\right)}{-0.01663} \approx 92.6$$

The pop cools to $50^\circ$F after about 1 hour 33 minutes. ∎

**A shortcut for part (a) worth knowing.** Because the gap decays by the same *factor* over every interval of the same length, the gap after 30 minutes is $\frac{17}{28}$ of the original, and after another 30 minutes it is $\frac{17}{28}$ of *that*: $28\left(\frac{17}{28}\right)^2 = \frac{289}{28} \approx 10.32$. So $T(60) \approx 44 + 10.32 = 54.3^\circ$F, with no need to compute $k$ at all. Notice the trap: the soda cooled $11^\circ$ in the first half hour but only about $6.7^\circ$ in the second. Cooling is not linear; it slows as the gap shrinks.

**Units.** $t$ was measured in minutes, so $k \approx -0.01663$ per minute. If you mix units (giving $T(30)$ in minutes but asking about hours), $k$ is wrong by a factor of 60. Decide the time unit first and keep it.

Notice that in Example 3, we have

$$\lim_{t \to \infty} T(t) = \lim_{t \to \infty}\left(44 + 28e^{-0.01663t}\right) = 44 + 28 \cdot 0 = 44$$

which is to be expected. The graph of the temperature function is shown in Figure 3.

> **Figure 3 — The temperature of the soda.** Axes $t$ (horizontal, ticks at 30, 60, 90) and $T$ (vertical, ticks at 44 and 72). The magenta curve $T = 44 + 28e^{-0.01663t}$ starts at $(0, 72)$ and decreases, concave up, leveling off toward the dashed horizontal asymptote $T = 44$.

```plot
{
  "title": "Figure 3 — T(t) = 44 + 28e^{−0.01663t}",
  "width": 480, "height": 320,
  "xRange": [0, 150], "yRange": [0, 80],
  "xStep": 30, "yStep": 10,
  "xLabel": "t (minutes)", "yLabel": "T (°F)",
  "curves": [
    {"fn": "44 + 28*exp(-0.01663*x)", "color": "#c2185b", "width": 2.2, "label": "T(t)"}
  ],
  "lines": [
    {"type": "horizontal", "y": 44, "color": "#333", "dash": "6 4"}
  ],
  "points": [
    {"x": 0, "y": 72, "style": "filled", "label": "(0, 72)"},
    {"x": 30, "y": 61, "style": "filled", "label": "(30, 61)"},
    {"x": 60, "y": 54.3, "style": "filled", "label": "(60, 54.3)"},
    {"x": 92.6, "y": 50, "style": "open", "label": "(92.6, 50)"}
  ],
  "annotations": [
    {"x": 135, "y": 41, "text": "T = 44", "color": "#333"}
  ],
  "caption": "The soda approaches the refrigerator temperature 44°F but never reaches it."
}
```

**Never reaching $44^\circ$.** The model says the soda gets arbitrarily close to $44^\circ$F but never equals it in finite time. Physically, after a few hours the difference is far below what a thermometer can measure. Mathematically, this is a horizontal asymptote (Section 2.6), and the practical stand-in for "reaches equilibrium" is a few multiples of the time constant $1/|k| \approx 60$ minutes.

**Forensic application.** Exercises 13–16 run the same template. Investigators use exactly this model in reverse to estimate time of death from two body-temperature readings; the same model, with the same two-logarithm solution, returns in the exercises of Sections 9.1 and 9.2 (the cooling cup of coffee).

---

## Continuously Compounded Interest

### Example 4 — From compound interest to continuous compounding

If \$1000 is invested at 6% interest, compounded annually, then after 1 year the investment is worth $\$1000(1.06) = \$1060$, after 2 years it's worth $\$[1000(1.06)]1.06 = \$1123.60$, and after $t$ years it's worth $\$1000(1.06)^t$. In general, if an amount $A_0$ is invested at an interest rate $r$ ($r = 0.06$ in this example), then after $t$ years it's worth $A_0(1 + r)^t$. Usually, however, interest is compounded more frequently, say, $n$ times a year. Then in each compounding period the interest rate is $r/n$ and there are $nt$ compounding periods in $t$ years, so the value of the investment is

$$A_0\left(1 + \frac{r}{n}\right)^{nt}$$

Here $A_0$ is the principal (initial amount), $r$ is the annual (nominal) interest rate written as a decimal, $n$ is the number of compounding periods per year, $t$ is the time in years, $r/n$ is the rate per period, and $nt$ is the total number of periods.

For instance, after 3 years at 6% interest a \$1000 investment will be worth

| Compounding | $n$ | Computation | Value after 3 years |
|:---|:---:|:---|:---:|
| annual | 1 | $\$1000(1.06)^3$ | \$1191.02 |
| semiannual | 2 | $\$1000(1.03)^6$ | \$1194.05 |
| quarterly | 4 | $\$1000(1.015)^{12}$ | \$1195.62 |
| monthly | 12 | $\$1000(1.005)^{36}$ | \$1196.68 |
| daily | 365 | $\$1000\left(1 + \frac{0.06}{365}\right)^{365 \cdot 3}$ | \$1197.20 |

You can see that the interest paid increases as the number of compounding periods ($n$) increases. If we let $n \to \infty$, then we will be compounding the interest **continuously** and the value of the investment will be

$$A(t) = \lim_{n \to \infty}A_0\left(1 + \frac{r}{n}\right)^{nt} = \lim_{n \to \infty}A_0\left[\left(1 + \frac{r}{n}\right)^{n/r}\right]^{rt}$$

$$= A_0\left[\lim_{n \to \infty}\left(1 + \frac{r}{n}\right)^{n/r}\right]^{rt}$$

$$= A_0\left[\lim_{m \to \infty}\left(1 + \frac{1}{m}\right)^{m}\right]^{rt} \qquad (\text{where } m = n/r)$$

But the limit in this expression is equal to the number $e$. (See Equation 3.6.6.) So with continuous compounding of interest at interest rate $r$, the amount after $t$ years is

> **Continuous compounding.**
> $$A(t) = A_0e^{rt}$$

where $A(t)$ is the value at time $t$ (years), $A_0$ is the initial amount, and $r$ is the annual interest rate (as a decimal).

If we differentiate this function, we get

$$\frac{dA}{dt} = rA_0e^{rt} = rA(t)$$

which says that, with continuous compounding of interest, the rate of increase of an investment is proportional to its size.

Returning to the example of \$1000 invested for 3 years at 6% interest, we see that with continuous compounding of interest the value of the investment will be

$$A(3) = \$1000e^{(0.06)3} = \$1197.22$$

Notice how close this is to the amount we calculated for daily compounding, \$1197.20. But the amount is easier to compute if we use continuous compounding. ∎

**Why each step of the limit is legal.**
1. *Rewriting the exponent.* $nt = \frac{n}{r}\cdot rt$, so $\left(1 + \frac rn\right)^{nt} = \left[\left(1 + \frac rn\right)^{n/r}\right]^{rt}$ by the law $a^{bc} = (a^b)^c$. This isolates the shape $\left(1 + \frac1m\right)^m$ that defines $e$.
2. *Moving the limit inside.* The outer function $u \mapsto A_0u^{rt}$ is continuous (for fixed $t$), so the limit can pass inside it (Theorem 2.5.8 on limits of continuous functions of a convergent expression).
3. *Renaming.* With $m = n/r$ and $r > 0$ fixed, $n \to \infty$ exactly when $m \to \infty$, and $\frac{r}{n} = \frac{1}{m}$.
4. *Recognizing $e$.* Equation 3.6.6 is $e = \lim_{n\to\infty}\left(1 + \frac1n\right)^n$, which was proved from $\frac{d}{dx}\ln x\big|_{x=1} = 1$. (Exercise 54 of Section 3.6 gives the same result in the form $\lim\left(1 + \frac xn\right)^n = e^x$.)

**Diminishing returns from compounding.** Going from annual to semiannual adds \$3.03; from monthly to daily adds only \$0.52; from daily to continuous adds \$0.02. The sequence increases but is bounded above by $A_0e^{rt}$: continuous compounding is the ceiling, not a runaway.

**Effective annual rate.** One year of continuous compounding at nominal rate $r$ multiplies money by $e^r$, so the equivalent annually-compounded rate (the effective annual yield) is

$$r_{\text{eff}} = e^r - 1$$

where $r$ is the continuous (nominal) rate. At $r = 0.06$, $r_{\text{eff}} = e^{0.06} - 1 \approx 6.18\%$. Exercise 20(b) asks exactly this. Conversely, a continuously compounded rate is $\ln(1 + r_{\text{eff}})$: this is the bridge between simple returns and **log returns** in quantitative finance. Log returns add over time ($\ln\frac{A(t_2)}{A(t_0)} = \ln\frac{A(t_2)}{A(t_1)} + \ln\frac{A(t_1)}{A(t_0)}$), which is why models of stock prices (geometric Brownian motion, Black–Scholes) are written with $e^{rt}$, and why present values are computed by discounting with $e^{-rt}$: a payment $F$ due in $t$ years is worth $Fe^{-rt}$ today.

```plot
{
  "title": "Growth of $1000 at 6%: annual compounding vs. continuous compounding",
  "width": 500, "height": 320,
  "xRange": [0, 3.2], "yRange": [950, 1220],
  "xStep": 1, "yStep": 50,
  "xLabel": "t (years)", "yLabel": "value ($)",
  "curves": [
    {"fn": "1000*exp(0.06*x)", "color": "#c2185b", "width": 2.2, "label": "A = 1000e^{0.06t}"},
    {"step": [
      {"y": 1000, "x": [0, 1], "endpoints": ["closed", "open"]},
      {"y": 1060, "x": [1, 2], "endpoints": ["closed", "open"]},
      {"y": 1123.6, "x": [2, 3], "endpoints": ["closed", "open"]},
      {"y": 1191.02, "x": [3, 3.2], "endpoints": ["closed", "open"]}
    ], "color": "#1f9bd1", "label": "annual compounding"}
  ],
  "points": [
    {"x": 3, "y": 1197.22, "style": "filled", "label": "$1197.22"}
  ],
  "caption": "Annual compounding credits interest in jumps; continuous compounding grows smoothly and ends slightly higher."
}
```

*(This plot is not one of Stewart's figures; it visualizes the first and last rows of Example 4.)*

---

## Summary of Section 3.8

| Situation | Differential equation | Solution | What the constant means |
|:---|:---|:---|:---|
| Natural growth/decay | $\frac{dy}{dt} = ky$ | $y = y(0)e^{kt}$ | $k$ = relative growth rate |
| Population | $\frac{dP}{dt} = kP$ | $P = P_0e^{kt}$ | doubling time $\frac{\ln 2}{k}$ |
| Radioactive decay | $\frac{dm}{dt} = km$, $k < 0$ | $m = m_0e^{kt}$ | half-life $h = -\frac{\ln 2}{k}$ |
| Newton's Law of Cooling | $\frac{dT}{dt} = k(T - T_s)$ | $T = T_s + (T_0 - T_s)e^{kt}$ | the gap $T - T_s$ decays |
| Continuous interest | $\frac{dA}{dt} = rA$ | $A = A_0e^{rt}$ | $r$ = nominal annual rate |

In the table, $y(0)$, $P_0$, $m_0$, $T_0$ and $A_0$ are the values at $t = 0$, $k$ (or $r$) is the proportionality constant, and $T_s$ is the surrounding temperature.

**Every problem is two logarithms.** One logarithm finds $k$ from a second data point; another solves for the time at which a target value is reached. If you find yourself doing anything else, re-read the problem: usually you have either been given $k$ directly (a relative growth rate, an interest rate) or a half-life/doubling time that converts to $k$ via $\ln 2$.

**Looking ahead.** Chapter 9 revisits all of this with the full machinery of differential equations: separation of variables proves Theorem 2 a second way (Section 9.3), the logistic equation corrects the unlimited-growth assumption (Section 9.4), and linear equations generalize Newton's Law of Cooling (Section 9.5). In probability, $e^{-\lambda t}$ is the survival function of the exponential distribution; in finance, $e^{rt}$ and $e^{-rt}$ are the growth and discount factors behind every continuous-time pricing model.

---

*End of Unit 2 of Section 3.8. Unit 3 gives all the Section 3.8 exercises (1–20).*
