# Section 8.5 — Probability

*Covers pp. 555–560 of the book (PDF pp. 583–588). This unit turns the definite integral into a probability machine: density functions, the exponential model for waiting times, means and medians, and the normal (bell-curve) family. Examples 1–5.*

---

## Continuous random variables and density functions

Some quantities that come out of a random process can, at least in principle, take any value in an interval: the cholesterol level of a randomly chosen person, the height of a randomly chosen adult woman, the number of hours a randomly chosen battery lasts. Stewart calls these **continuous random variables**. Even if we only *record* them to the nearest whole number, the underlying quantity sweeps through a continuum of real numbers.

The questions we ask about such a variable are interval questions: what is the chance that cholesterol exceeds 250? That a height lies between 60 and 70 inches? That a battery lasts between 100 and 200 hours? If $X$ is the battery lifetime (in hours), the last of these is written

$$P(100 \le X \le 200)$$

where $P(\cdot)$ reads "the probability that the event in parentheses happens."

**What a probability means here.** Stewart uses the *frequency interpretation*: $P(100 \le X \le 200)$ is the long-run fraction of all batteries of this type whose lifetime falls between 100 and 200 hours. A fraction of a population is always between 0 and 1, so every probability is too.

The central idea of the section is that a continuous random variable is described by a function whose *area* gives probabilities.

> **Definition (1) — Probability density function.** A continuous random variable $X$ has a probability density function $f$, meaning that for any numbers $a \le b$,
> $$P(a \le X \le b) = \int_a^b f(x)\,dx$$
> Here $X$ is the random variable, $f$ is its density, $a$ and $b$ are the ends of the interval of interest, and $x$ is the dummy variable of integration running over possible values of $X$.

Keep the picture firmly in mind: **probability = area under the density curve**. The height $f(x)$ itself is *not* a probability (it can exceed 1); it is probability *per unit of $x$*, which is why it is called a density, exactly as mass density is mass per unit length in Section 8.3.

Figure 1 shows a model density for the height (in inches) of an adult female in the United States, built from National Health Survey data. The chance that a randomly chosen woman is between 60 and 70 inches tall is the shaded area under the curve between $x = 60$ and $x = 70$.

> **Figure 1 — Probability density function for the height of an adult female.** A single bell-shaped curve $y = f(x)$ peaking near $x = 64$ in, with ticks at $x = 60, 65, 70$ on the horizontal axis. The region under the curve between $x = 60$ and $x = 70$ is shaded and labeled "area = probability that the height of a woman is between 60 and 70 inches." (The plot uses a normal model with mean 64 in and standard deviation 2.8 in, which reproduces the book's shape.)

```plot
{ "title": "Figure 1 — Density for adult female height", "width": 480, "height": 280,
  "xRange": [54, 74], "yRange": [0, 0.16], "xStep": 5, "yStep": 0.05, "xLabel": "x (in)", "yLabel": "y",
  "fills": [{"fn": "exp(-(x-64)*(x-64)/(2*2.8*2.8))/(2.8*sqrt(2*PI))", "domain": [60, 70]}],
  "curves": [{"fn": "exp(-(x-64)*(x-64)/(2*2.8*2.8))/(2.8*sqrt(2*PI))", "label": "y = f(x)"}],
  "annotations": [{"x": 69, "y": 0.13, "text": "shaded area = P(60 ≤ X ≤ 70)"}] }
```

Two properties are forced on every density:

- $f(x) \ge 0$ for all $x$ (a negative density would allow a negative area, i.e. a negative probability);
- the total area is 1, because $X$ certainly takes *some* value:

> **Equation (2) — Total probability.**
> $$\int_{-\infty}^{\infty} f(x)\,dx = 1$$
> where $f$ is the density and the integral runs over every real number $x$; it is an improper integral of the kind studied in Section 7.8.

Conversely, *any* function with these two properties can serve as a density. That is how you check a proposed model, as in Example 1.

A useful consequence of Definition 1: the probability of hitting one exact value is zero, since $\int_a^a f(x)\,dx = 0$. So for continuous variables $P(a \le X \le b)$, $P(a < X < b)$ and $P(a \le X < b)$ are all the same number, and you need not fuss over strict versus non-strict inequalities.

### Example 1 — Checking a density and computing a probability

Let $f(x) = 0.006x(10 - x)$ for $0 \le x \le 10$ and $f(x) = 0$ for every other $x$.
(a) Verify that $f$ is a probability density function.
(b) Find $P(4 \le X \le 8)$.

*Solution.*
(a) **Nonnegativity.** On $0 \le x \le 10$ both factors $x$ and $10 - x$ are $\ge 0$, so $0.006x(10 - x) \ge 0$; outside that interval $f$ is $0$. So $f(x) \ge 0$ everywhere.

**Total area 1.** Since $f$ vanishes outside $[0, 10]$, the improper integral collapses to an ordinary one:

$$\int_{-\infty}^{\infty} f(x)\,dx = \int_0^{10} 0.006x(10 - x)\,dx = 0.006\int_0^{10}(10x - x^2)\,dx$$

$$= 0.006\Big[5x^2 - \tfrac13 x^3\Big]_0^{10} = 0.006\left(500 - \tfrac{1000}{3}\right) = 0.006 \cdot \tfrac{500}{3} = 1$$

Both conditions hold, so $f$ is a probability density function.

(b) By Definition 1,

$$P(4 \le X \le 8) = \int_4^8 0.006(10x - x^2)\,dx = 0.006\Big[5x^2 - \tfrac13 x^3\Big]_4^8$$

$$= 0.006\left[\left(320 - \tfrac{512}{3}\right) - \left(80 - \tfrac{64}{3}\right)\right] = 0.006\left(240 - \tfrac{448}{3}\right) = 0.006 \cdot \tfrac{272}{3} = 0.544$$

So $X$ lands between 4 and 8 a little more than half the time. Sanity check: the parabola is symmetric about $x = 5$ and $[4, 8]$ contains the peak, so an answer above $0.5$ for an interval covering 40% of the support is plausible.

```plot
{ "title": "Example 1 — f(x) = 0.006x(10 − x), shaded P(4 ≤ X ≤ 8)", "width": 460, "height": 260,
  "xRange": [-1, 11], "yRange": [0, 0.18], "xStep": 1, "yStep": 0.05,
  "fills": [{"fn": "0.006*x*(10-x)", "domain": [4, 8]}],
  "curves": [{"piecewise": [
      {"fn": "0", "domain": [-1, 0]},
      {"fn": "0.006*x*(10-x)", "domain": [0, 10]},
      {"fn": "0", "domain": [10, 11]}]}],
  "annotations": [{"x": 6, "y": 0.05, "text": "area ≈ 0.544"}] }
```

### Example 2 — The exponential density

Waiting times and failure times of equipment are often modeled by an exponentially decreasing density. Find the exact form such a density must have.

*Solution.* Make it concrete: $T$ is the time in minutes you spend on hold before a company agent picks up, and you place the call at $t = 0$. With $f$ the density, Definition 1 says $\int_0^2 f(t)\,dt$ is the chance you are answered within the first two minutes, and $\int_4^5 f(t)\,dt$ is the chance you are answered *during the fifth minute* (the fifth minute runs from $t = 4$ to $t = 5$, a classic off-by-one trap).

Nobody can answer before you call, so $f(t) = 0$ for $t < 0$. For $t \ge 0$ the model is an exponentially decreasing function $f(t) = Ae^{-ct}$ with constants $A > 0$ and $c > 0$. So

$$f(t) = \begin{cases} 0 & \text{if } t < 0 \\ Ae^{-ct} & \text{if } t \ge 0 \end{cases}$$

Equation 2 pins down $A$:

$$1 = \int_{-\infty}^{\infty} f(t)\,dt = \int_{-\infty}^{0} f(t)\,dt + \int_0^{\infty} f(t)\,dt = 0 + \int_0^{\infty} Ae^{-ct}\,dt$$

$$= \lim_{x \to \infty}\int_0^x Ae^{-ct}\,dt = \lim_{x \to \infty}\Big[-\frac{A}{c}e^{-ct}\Big]_0^x = \lim_{x \to \infty}\frac{A}{c}\left(1 - e^{-cx}\right) = \frac{A}{c}$$

since $e^{-cx} \to 0$ when $c > 0$. Hence $A/c = 1$, i.e. $A = c$. Every exponential density therefore has the form

$$f(t) = \begin{cases} 0 & \text{if } t < 0 \\ ce^{-ct} & \text{if } t \ge 0 \end{cases}$$

with a single parameter $c > 0$ (the *rate*). The normalization constraint removed one degree of freedom: you cannot choose the height and the decay rate independently.

> **Figure 2 — An exponential density function.** The graph is $0$ for $t < 0$ (along the negative $t$-axis); at $t = 0$ it jumps to height $c$ and then decays toward the $t$-axis as $t$ increases. Labeled $f(t) = 0$ if $t < 0$, $ce^{-ct}$ if $t \ge 0$. (Plotted with $c = 1$.)

```plot
{ "title": "Figure 2 — Exponential density (c = 1)", "width": 460, "height": 260,
  "xRange": [-2, 6], "yRange": [0, 1.3], "xStep": 1, "yStep": 0.5, "xLabel": "t", "yLabel": "y",
  "curves": [{"piecewise": [
      {"fn": "0", "domain": [-2, 0], "endpoints": ["open", "open"]},
      {"fn": "exp(-x)", "domain": [0, 6], "endpoints": ["closed", "open"]}]}],
  "points": [{"x": 0, "y": 1, "label": "c"}],
  "annotations": [{"x": 3, "y": 0.6, "text": "f(t) = ce^(−ct), t ≥ 0"}] }
```

The exponential model is the workhorse of queueing theory, reliability engineering and credit-risk "default intensity" models; the parameter $c$ is the rate of events per unit time.

---

## Average Values

How long, on average, do you wait for the company to answer? Stewart derives the answer as a Riemann sum, and the derivation is worth following because it shows *why* the mean formula has the shape it has.

Take a sample of $N$ callers and let $f(t)$ be the waiting-time density ($t$ in minutes). Realistically nobody waits more than an hour, so work on $0 \le t \le 60$. Cut it into $n$ pieces of length $\Delta t$ (a minute, half a minute, a second: anything) with endpoints $0 = t_0, t_1, \dots, t_n = 60$.

- The chance a call is answered between $t_{i-1}$ and $t_i$ is the area under $y = f(t)$ over that strip, roughly $f(\bar t_i)\,\Delta t$, where $\bar t_i$ is the strip's midpoint (Figure 3).
- So among $N$ callers about $N f(\bar t_i)\,\Delta t$ are answered in that strip, each having waited about $\bar t_i$ minutes; their combined waiting is about $\bar t_i \,[N f(\bar t_i)\,\Delta t]$.

> **Figure 3 — Approximating rectangle.** A decreasing density $y = f(t)$ for $t \ge 0$, with one thin rectangle of width $\Delta t$ standing on $[t_{i-1}, t_i]$; its height is $f(\bar t_i)$, the value at the midpoint $\bar t_i$. The rectangle's area approximates the probability of being answered in that time slot.

```plot
{ "title": "Figure 3 — Strip of width Δt at midpoint t̄ᵢ", "width": 460, "height": 260,
  "xRange": [0, 12], "yRange": [0, 0.25], "xStep": 2, "yStep": 0.05, "xLabel": "t", "yLabel": "y",
  "fills": [{"polygon": [[4, 0], [5, 0], [5, 0.0815], [4, 0.0815]], "opacity": 0.35}],
  "curves": [{"fn": "0.2*exp(-x/5)", "domain": [0, 12], "label": "y = f(t)"}],
  "lines": [{"type": "vertical", "x": 4.5, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 4.0, "y": 0.11, "text": "t(i−1)  t̄ᵢ  tᵢ"}, {"x": 4.5, "y": 0.012, "text": "Δt"}] }
```

Adding over all strips, the total waiting of all $N$ callers is approximately

$$\sum_{i=1}^{n} N\,\bar t_i\, f(\bar t_i)\,\Delta t$$

and dividing by $N$ gives the approximate average wait,

$$\sum_{i=1}^{n} \bar t_i\, f(\bar t_i)\,\Delta t$$

This is a Riemann sum for the function $t f(t)$. Letting $\Delta t \to 0$ (and $n \to \infty$) it becomes

$$\int_0^{60} t f(t)\,dt$$

the **mean waiting time**. Removing the arbitrary one-hour cutoff gives the general definition.

> **Definition — Mean.** The mean of a probability density function $f$ is
> $$\mu = \int_{-\infty}^{\infty} x f(x)\,dx$$
> where $\mu$ (Greek "mu", the traditional symbol) is the mean, $f$ is the density, and $x$ runs over all possible values of the random variable.

Read it as a weighted average: every value $x$ is weighted by how likely it is, $f(x)\,dx$. The mean is the long-run average of observed values of $X$, and also one measure of where the distribution is "centered." In probability courses this is the *expected value* $E[X]$; in finance, the expected return of an asset is exactly this integral applied to a return density.

**The mean is a balance point.** Compare with Formula 8.3.8: if $\mathscr{R}$ is the region under the graph of $f$, the $x$-coordinate of its centroid is

$$\bar x = \frac{\int_{-\infty}^{\infty} x f(x)\,dx}{\int_{-\infty}^{\infty} f(x)\,dx} = \int_{-\infty}^{\infty} x f(x)\,dx = \mu$$

where $\bar x$ is the centroid's $x$-coordinate and the denominator equals 1 by Equation 2. So a thin plate cut in the shape of the region under a density balances on the vertical line $x = \mu$.

> **Figure 4 — The region $\mathscr{R}$ under $y = f(x)$ balances at a point on the line $x = \mu$.** A skewed, single-humped density with a long right tail; the region beneath it is labeled $\mathscr{R}$, and a vertical line at $x = \mu$ marks where a plate of that shape would balance (at a point on that line). Because of the long right tail, $\mu$ sits to the right of the peak. (Plotted with $f(x) = xe^{-x}$, whose mean is 2.)

```plot
{ "title": "Figure 4 — Balance line x = μ", "width": 460, "height": 260,
  "xRange": [0, 8], "yRange": [0, 0.45], "xStep": 1, "yStep": 0.1, "xLabel": "x", "yLabel": "y",
  "fills": [{"fn": "x*exp(-x)", "domain": [0, 8]}],
  "curves": [{"fn": "x*exp(-x)", "label": "y = f(x)"}],
  "lines": [{"type": "vertical", "x": 2, "color": "#b04a2f", "dash": "5 4"}],
  "points": [{"x": 2, "y": 0.0, "label": "μ"}],
  "annotations": [{"x": 2.9, "y": 0.4, "text": "x = μ"}, {"x": 1.4, "y": 0.12, "text": "ℛ"}] }
```

### Example 3 — Mean of the exponential distribution

Find the mean of the exponential density of Example 2, $f(t) = 0$ for $t < 0$ and $f(t) = ce^{-ct}$ for $t \ge 0$.

*Solution.* By the definition, and because $f = 0$ for $t < 0$,

$$\mu = \int_{-\infty}^{\infty} t f(t)\,dt = \int_0^{\infty} t\,c e^{-ct}\,dt$$

Integrate by parts (Section 7.1) with $u = t$, $dv = ce^{-ct}\,dt$, so $du = dt$ and $v = -e^{-ct}$:

$$\int_0^{\infty} tce^{-ct}\,dt = \lim_{x \to \infty}\int_0^x tce^{-ct}\,dt = \lim_{x \to \infty}\left(\Big[-te^{-ct}\Big]_0^x + \int_0^x e^{-ct}\,dt\right)$$

$$= \lim_{x \to \infty}\left(-xe^{-cx} + \frac1c - \frac{e^{-cx}}{c}\right) = \frac1c$$

The term $-xe^{-cx} = -x/e^{cx}$ is of type $\infty/\infty$ and tends to 0 by l'Hospital's Rule ($\lim 1/(ce^{cx}) = 0$); the term $e^{-cx}/c$ also tends to 0.

So $\mu = 1/c$: the mean waiting time is the reciprocal of the rate. (If calls are answered at rate 0.2 per minute, you wait 5 minutes on average.) Substituting $c = 1/\mu$ lets us write the density in terms of its mean:

$$f(t) = \begin{cases} 0 & \text{if } t < 0 \\ \mu^{-1}e^{-t/\mu} & \text{if } t \ge 0 \end{cases}$$

This form is the one to reach for whenever a problem states an *average* time.

### Example 4 — Waiting on hold

The average time before a customer's call is answered is five minutes.
(a) Find the probability that a call is answered during the first minute.
(b) Find the probability that a customer waits more than five minutes.

*Solution.*
(a) The mean is $\mu = 5$ minutes, so by Example 3 the density is

$$f(t) = \begin{cases} 0 & \text{if } t < 0 \\ 0.2e^{-t/5} & \text{if } t \ge 0 \end{cases}$$

The probability of an answer in the first minute is

$$P(0 \le T \le 1) = \int_0^1 0.2e^{-t/5}\,dt = 0.2(-5)e^{-t/5}\Big]_0^1 = 1 - e^{-1/5} \approx 0.1813$$

About 18% of calls are answered within the first minute.

(b) The probability of waiting more than five minutes is an improper integral:

$$P(T > 5) = \int_5^{\infty} 0.2e^{-t/5}\,dt = \lim_{x \to \infty}\int_5^x 0.2e^{-t/5}\,dt = \lim_{x \to \infty}\left(e^{-1} - e^{-x/5}\right) = \frac1e \approx 0.368$$

About 37% of customers wait longer than five minutes.

```plot
{ "title": "Example 4 — f(t) = 0.2e^(−t/5): P(T ≤ 1) and P(T > 5)", "width": 480, "height": 260,
  "xRange": [0, 20], "yRange": [0, 0.22], "xStep": 5, "yStep": 0.05, "xLabel": "t (min)", "yLabel": "y",
  "fills": [{"fn": "0.2*exp(-x/5)", "domain": [0, 1], "color": "#b04a2f"},
            {"fn": "0.2*exp(-x/5)", "domain": [5, 20]}],
  "curves": [{"fn": "0.2*exp(-x/5)", "domain": [0, 20]}],
  "annotations": [{"x": 2.5, "y": 0.2, "text": "≈ 0.18"}, {"x": 9, "y": 0.06, "text": "≈ 0.37 (tail continues)"}] }
```

**Mean versus typical.** Part (b) surprises people: the average wait is 5 minutes, yet only 37% of callers wait longer than that. The exponential density is skewed: a few callers wait 10 or 15 minutes, and those long waits pull the average up. Skewed distributions (incomes, insurance claims, asset losses) all share this feature, which is why a second measure of center is useful.

### The median

> **Definition — Median.** The median of a probability density function $f$ is the number $m$ such that
> $$\int_m^{\infty} f(x)\,dx = \frac12$$
> where $m$ is the median and $f$ the density: half of the area under the graph of $f$ lies to the right of $m$ (and therefore half lies to the left).

For the waiting times, half of all callers wait less than $m$ and half wait longer. Exercise 9 shows that for Example 4 the median is about 3.5 minutes, well below the 5-minute mean, which is the numerical form of the skew just described. (General fact for the exponential: $m = \mu\ln 2 \approx 0.69\mu$.)

---

## Normal Distributions

Test scores on aptitude tests, heights and weights within a homogeneous population, annual rainfall at one location: these and many other phenomena are modeled by a **normal distribution**, meaning the density of $X$ belongs to the family

> **Equation (3) — Normal density.**
> $$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\,e^{-(x-\mu)^2/(2\sigma^2)}$$
> where $\mu$ is the mean (the center of the bell), $\sigma > 0$ is the **standard deviation** (Greek "sigma"; it measures spread), $x$ is a possible value of $X$, and $e$, $\pi$ are the usual constants.

You can check that the mean of this density really is $\mu$ (the curve is symmetric about $x = \mu$). The standard deviation $\sigma$ controls width: for small $\sigma$ the values of $X$ cluster tightly around $\mu$ and the bell is tall and narrow; for large $\sigma$ the bell is low and wide (Figure 5). In practice $\mu$ and $\sigma$ are estimated from data using statistical methods.

> **Figure 5 — Normal distributions.** Three bell curves, all centered at the same mean $\mu$ on the $x$-axis: the tallest and narrowest is $\sigma = \frac12$, the middle one is $\sigma = 1$, and the lowest and widest is $\sigma = 2$. (Plotted with $\mu = 0$.)

```plot
{ "title": "Figure 5 — Normal densities with σ = 1/2, 1, 2 (μ = 0)", "width": 480, "height": 300,
  "xRange": [-6, 6], "yRange": [0, 0.85], "xStep": 1, "yStep": 0.2, "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "exp(-x*x/(2*0.25))/(0.5*sqrt(2*PI))", "color": "#b04a2f", "label": "σ = 1/2"},
    {"fn": "exp(-x*x/2)/sqrt(2*PI)", "color": "#1f6fb2", "label": "σ = 1"},
    {"fn": "exp(-x*x/8)/(2*sqrt(2*PI))", "color": "#2e8b57", "label": "σ = 2"}],
  "annotations": [{"x": 0.9, "y": 0.78, "text": "σ = 1/2"}, {"x": 1.4, "y": 0.36, "text": "σ = 1"}, {"x": 3.4, "y": 0.14, "text": "σ = 2"}] }
```

The constant $1/(\sigma\sqrt{2\pi})$ is exactly what makes the total area 1. Proving

$$\int_{-\infty}^{\infty}\frac{1}{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/(2\sigma^2)}\,dx = 1$$

needs multivariable calculus (polar coordinates in a double integral, Section 15.4), so for now take it on faith.

The normal curve is the most important density in statistics and quantitative finance: the Central Limit Theorem explains why sums of many small independent effects look normal, and the Black–Scholes model assumes normally distributed log-returns.

### Example 5 — IQ scores

IQ scores are normally distributed with mean 100 and standard deviation 15 (Figure 6).
(a) What percentage of the population has an IQ between 85 and 115?
(b) What percentage has an IQ above 140?

> **Figure 6 — Distribution of IQ scores.** The normal density with $\mu = 100$, $\sigma = 15$, drawn for $x$ from about 50 to 150, with ticks at 60, 80, 100, 120, 140 and vertical ticks at 0.01 and 0.02; the peak height is about 0.027 at $x = 100$.

```plot
{ "title": "Figure 6 — IQ scores: μ = 100, σ = 15", "width": 480, "height": 260,
  "xRange": [45, 155], "yRange": [0, 0.03], "xStep": 20, "yStep": 0.01, "xLabel": "x", "yLabel": "y",
  "fills": [{"fn": "exp(-(x-100)*(x-100)/450)/(15*sqrt(2*PI))", "domain": [85, 115]},
            {"fn": "exp(-(x-100)*(x-100)/450)/(15*sqrt(2*PI))", "domain": [140, 155], "color": "#b04a2f", "opacity": 0.5}],
  "curves": [{"fn": "exp(-(x-100)*(x-100)/450)/(15*sqrt(2*PI))"}],
  "annotations": [{"x": 100, "y": 0.012, "text": "≈ 0.68"}, {"x": 145, "y": 0.005, "text": "≈ 0.004"}] }
```

*Solution.*
(a) Use Equation 3 with $\mu = 100$ and $\sigma = 15$:

$$P(85 \le X \le 115) = \int_{85}^{115}\frac{1}{15\sqrt{2\pi}}\,e^{-(x-100)^2/(2\cdot 15^2)}\,dx$$

As noted in Section 7.5, $e^{-x^2}$ has no elementary antiderivative, so the Fundamental Theorem cannot be used directly. Instead estimate the integral numerically: a calculator's numerical integrator, or the Midpoint or Simpson's Rule from Section 7.7. The result is

$$P(85 \le X \le 115) \approx 0.68$$

So about 68% of people have an IQ between 85 and 115, i.e. within one standard deviation of the mean. This "68%" is the same for every normal distribution (substitute $z = (x - \mu)/\sigma$ to see why), and is the first piece of the 68–95–99.7 rule; Exercise 17 asks for the 95%.

(b) The probability of an IQ above 140 is

$$P(X > 140) = \int_{140}^{\infty}\frac{1}{15\sqrt{2\pi}}\,e^{-(x-100)^2/450}\,dx$$

(note $2\cdot 15^2 = 450$). To dodge the improper integral, cut it off at 200: an IQ above 200 is so rare that the neglected tail is negligible (200 is more than six standard deviations above the mean). Then

$$P(X > 140) \approx \int_{140}^{200}\frac{1}{15\sqrt{2\pi}}\,e^{-(x-100)^2/450}\,dx \approx 0.0038$$

About 0.4% of the population has an IQ over 140.

Truncating a tail like this is a standard numerical move; in risk management the same tail integrals compute the probability of extreme losses, where the choice of cutoff (and whether the normal model's thin tails are realistic) matters a great deal.

---

*End of Unit 1 of Section 8.5. Unit 2 covers Exercises 1–19.*
