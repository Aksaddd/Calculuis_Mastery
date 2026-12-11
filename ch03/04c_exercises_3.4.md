# Section 3.4 — Exercises

*Covers pp. 203–207 top of the book (PDF pp. 231–235). Full set: Exercises 1–96, plus the Applied Project "Where Should a Pilot Start Descent?" Stewart groups them by instruction; I preserve his groupings and numbering exactly, redraw the two graphs (Exercises 65 and 66) as plots read off the book's grids, and give the data tables as markdown tables.*

*Legend:*
- `[HINT]` — exercise number boxed in color; homework hint available.
- `[GRAPH]` — graphing-calculator icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Decomposing a composite function (Exercises 1–6)

**1–6.** Write the composite function in the form $f(g(x))$. [Identify the inner function $u = g(x)$ and the outer function $y = f(u)$.] Then find the derivative $dy/dx$.

**1.** $y = \sin 4x$

**2.** $y = \sqrt{4 + 3x}$

**3.** $y = (1 - x^2)^{10}$

**4.** $y = \tan(\sin x)$

**5.** `[HINT]` $y = e^{\sqrt{x}}$

**6.** $y = \sin(e^x)$

**Why these come first.** Naming $u$ explicitly is the habit that prevents the two classic errors (forgetting the inner derivative, or evaluating the outer derivative at the wrong place). Do these in Leibniz form, $\frac{dy}{du}\cdot\frac{du}{dx}$, and substitute $u = g(x)$ back at the end. Exercises 4 and 6 are the same pair of functions in opposite orders, like Example 2's $\sin(x^2)$ versus $\sin^2 x$.

---

## Find the derivative (Exercises 7–46)

**7–46.** Find the derivative of the function.

**7.** $F(x) = (x^4 + 3x^2 - 2)^5$

**8.** $F(x) = (4x - x^2)^{100}$

**9.** $F(x) = \sqrt[4]{1 + 2x + x^3}$

**10.** $f(x) = (1 + x^4)^{2/3}$

**11.** $g(t) = \dfrac{1}{(t^4 + 1)^3}$

**12.** $f(t) = \sqrt[3]{1 + \tan t}$

**13.** $y = \cos(a^3 + x^3)$

**14.** $y = a^3 + \cos^3 x$

**15.** $y = xe^{-kx}$

**16.** $y = 3\cot(n\theta)$

**17.** $g(x) = (1 + 4x)^5(3 + x - x^2)^8$

**18.** $h(t) = (t^4 - 1)^3(t^3 + 1)^4$

**19.** `[HINT]` $y = (2x - 5)^4(8x^2 - 5)^{-3}$

**20.** $y = (x^2 + 1)\sqrt[3]{x^2 + 2}$

**21.** $y = \left(\dfrac{x^2 + 1}{x^2 - 1}\right)^3$

**22.** $y = e^{-5x}\cos 3x$

**23.** `[HINT]` $y = e^{x\cos x}$

**24.** $y = 10^{1 - x^2}$

**25.** $F(z) = \sqrt{\dfrac{z - 1}{z + 1}}$

**26.** $G(y) = \dfrac{(y - 1)^4}{(y^2 + 2y)^5}$

**27.** $y = \dfrac{r}{\sqrt{r^2 + 1}}$

**28.** $y = \dfrac{e^u - e^{-u}}{e^u + e^{-u}}$

**29.** $y = \sin(\tan 2x)$

**30.** $G(y) = \left(\dfrac{y^2}{y + 1}\right)^5$

**31.** $y = 2^{\sin \pi x}$

**32.** $y = \tan^2(3\theta)$

**33.** $y = \sec^2 x + \tan^2 x$

**34.** $y = x\sin\dfrac{1}{x}$

**35.** $y = \cos\left(\dfrac{1 - e^{2x}}{1 + e^{2x}}\right)$

**36.** $f(t) = \sqrt{\dfrac{t}{t^2 + 4}}$

**37.** `[HINT]` $y = \cot^2(\sin\theta)$

**38.** $y = e^{k\tan\sqrt{x}}$

**39.** $f(t) = \tan(e^t) + e^{\tan t}$

**40.** $y = \sin(\sin(\sin x))$

**41.** $f(t) = \sin^2\!\left(e^{\sin^2 t}\right)$

**42.** $y = \sqrt{x + \sqrt{x + \sqrt{x}}}$

**43.** $g(x) = (2ra^{rx} + n)^p$

**44.** $y = 2^{3^{x^2}}$

**45.** $y = \cos\sqrt{\sin(\tan \pi x)}$

**46.** $y = [x + (x + \sin^2 x)^3]^4$

**Triage before you differentiate.** Name the *outermost* operation first; that decides the first rule.
- **Power of a polynomial or root (Rule 4 only):** 7–12. Rewrite roots and reciprocals as powers first: $\sqrt[4]{\cdots} = (\cdots)^{1/4}$, $1/(t^4+1)^3 = (t^4+1)^{-3}$.
- **A trig or exponential function of something:** 13, 16, 23, 24, 29, 31, 38. In 13 and 14, $a$ is a constant, so $a^3$ is a constant: in 13 it sits inside the cosine and contributes nothing to the inner derivative; in 14 it differentiates to 0. Exercises 24, 31 and 44 need Formula 5, $\frac{d}{dx}a^u = a^u\ln a\,\frac{du}{dx}$.
- **Product outermost (Product Rule, then the Chain Rule in each factor, as in Example 6):** 15, 17–20, 22, 34. Factor out the lowest power of each repeated base at the end.
- **Quotient or power-of-a-quotient (as in Example 5):** 21, 25–28, 30, 36. For 26, the Quotient Rule works but rewriting as $(y-1)^4(y^2+2y)^{-5}$ and using the Product Rule is cleaner.
- **Three or more layers (as in Examples 8 and 9):** 32, 33, 35, 37, 39–46. Count layers and make sure your answer has one factor per layer. In 43, $r, a, n, p$ are constants.
- **Exercise 28** is the hyperbolic tangent $\tanh u$ (Section 3.11): the answer simplifies to $4/(e^u + e^{-u})^2$, which is $\operatorname{sech}^2 u$. It is also the activation function of many neural networks.
- **Exercise 34**, $x\sin(1/x)$, is a close cousin of $x^2\sin(1/x)$, the function that makes the "divide by $\Delta u$" argument fail at $0$ (see Part A). The formula has no value at $x = 0$, so you only need its derivative for $x \neq 0$.

---

## First and second derivatives (Exercises 47–50)

**47–50.** Find the first and second derivatives of the function.

**47.** $h(x) = \sqrt{x^2 + 1}$

**48.** $y = xe^{cx}$

**49.** $y = e^{\alpha x}\sin\beta x$

**50.** $y = e^{e^x}$

(In 48 and 49, $c$, $\alpha$ and $\beta$ are constants.) Exercise 47 is Example 1's function; differentiate $x(x^2+1)^{-1/2}$ with the Product Rule for $h''$. Exercise 49 is a damped oscillation, the same shape as the spring in Exercise 81.

---

## Tangent lines (Exercises 51–54)

**51–54.** Find an equation of the tangent line to the curve at the given point.

**51.** $y = (1 + 2x)^{10}$, $\quad (0, 1)$

**52.** $y = \sin x + \sin^2 x$, $\quad (0, 0)$

**53.** $y = \sin(\sin x)$, $\quad (\pi, 0)$

**54.** $y = x^2e^{-x}$, $\quad (1, 1/e)$

---

## Tangent lines with graphs (Exercises 55–58)

**55.** `[HINT]`
- (a) Find an equation of the tangent line to the curve $y = 2/(1 + e^{-x})$ at the point $(0, 1)$.
- (b) `[GRAPH]` Illustrate part (a) by graphing the curve and the tangent line on the same screen.

**56.**
- (a) The curve $y = |x|/\sqrt{2 - x^2}$ is called a ***bullet-nose curve***. Find an equation of the tangent line to this curve at the point $(1, 1)$.
- (b) `[GRAPH]` Illustrate part (a) by graphing the curve and the tangent line on the same screen.

**57.**
- (a) If $f(x) = x\sqrt{2 - x^2}$, find $f'(x)$.
- (b) `[GRAPH]` Check to see that your answer to part (a) is reasonable by comparing the graphs of $f$ and $f'$.

**58.** `[GRAPH]` The function $f(x) = \sin(x + \sin 2x)$, $0 \le x \le \pi$, arises in applications to frequency modulation (FM) synthesis.
- (a) Use a graph of $f$ produced by a graphing device to make a rough sketch of the graph of $f'$.
- (b) Calculate $f'(x)$ and use this expression, with a graphing device, to graph $f'$. Compare with your sketch in part (a).

**Notes.** Exercise 55's curve is a scaled **logistic (sigmoid) function**, the S-curve of logistic growth and of logistic regression, where $\sigma(x) = 1/(1 + e^{-x})$ has the famous derivative $\sigma' = \sigma(1 - \sigma)$. In 56, for $x > 0$ near $1$ you may drop the absolute value: $|x| = x$.

---

## Horizontal tangents (Exercises 59–60)

**59.** `[HINT]` Find all points on the graph of the function $f(x) = 2\sin x + \sin^2 x$ at which the tangent line is horizontal.

**60.** Find the $x$-coordinates of all points on the curve $y = \sin 2x - 2\sin x$ at which the tangent line is horizontal.

---

## The Chain Rule with numbers, tables, and graphs (Exercises 61–66)

**61.** `[HINT]` If $F(x) = f(g(x))$, where $f(-2) = 8$, $f'(-2) = 4$, $f'(5) = 3$, $g(5) = -2$, and $g'(5) = 6$, find $F'(5)$.

**62.** If $h(x) = \sqrt{4 + 3f(x)}$, where $f(1) = 7$ and $f'(1) = 4$, find $h'(1)$.

**63.** A table of values for $f$, $g$, $f'$, and $g'$ is given.

**Table for Exercise 63**

| $x$ | $f(x)$ | $g(x)$ | $f'(x)$ | $g'(x)$ |
|:---:|:---:|:---:|:---:|:---:|
| 1 | 3 | 2 | 4 | 6 |
| 2 | 1 | 8 | 5 | 7 |
| 3 | 7 | 2 | 7 | 9 |

- (a) If $h(x) = f(g(x))$, find $h'(1)$.
- (b) If $H(x) = g(f(x))$, find $H'(1)$.

**64.** Let $f$ and $g$ be the functions in Exercise 63.
- (a) If $F(x) = f(f(x))$, find $F'(2)$.
- (b) If $G(x) = g(g(x))$, find $G'(3)$.

**65.** `[HINT]` If $f$ and $g$ are the functions whose graphs are shown, let $u(x) = f(g(x))$, $v(x) = g(f(x))$, and $w(x) = g(g(x))$. Find each derivative, if it exists. If it does not exist, explain why.
- (a) $u'(1)$
- (b) $v'(1)$
- (c) $w'(1)$

> **Figure for Exercise 65 — two piecewise-linear functions.** A square grid from $x = -1$ to $7$ and $y = -1$ to $6$, with the axes through the origin and ticks labelled $0$, $1$ on the $x$-axis and $1$ on the $y$-axis. The pink graph $f$ starts at $(-1, 1)$, goes down to a corner at $(0, 0)$, rises steeply (slope 2) to a corner at $(2, 4)$ where it is labelled $f$, then falls gently (slope $-\tfrac14$) to $(7, 2.75)$ at the right edge. The blue graph $g$ starts at $(0, 6)$ at the top, falls steeply (slope $-3$) to a corner at $(2, 0)$, then rises (slope $\tfrac23$) to $(7, \tfrac{10}{3})$ at the right edge; it is labelled $g$ near $(3.5, 1.2)$.

```plot
{
  "title": "Exercise 65 — the graphs of f and g",
  "width": 420, "height": 380,
  "xRange": [-1, 7], "yRange": [-1, 6],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"data": [[-1, 1], [0, 0], [2, 4], [7, 2.75]], "mode": "line", "color": "#c2185b", "width": 2.2, "label": "f"},
    {"data": [[0, 6], [2, 0], [7, 3.3333]], "mode": "line", "color": "#1f9bd1", "width": 2.2, "label": "g"}
  ],
  "annotations": [
    {"x": 2.4, "y": 4.4, "text": "f", "color": "#c2185b"},
    {"x": 3.5, "y": 1.6, "text": "g", "color": "#1f9bd1"}
  ],
  "caption": "Corners: f at x = 0 and x = 2; g at x = 2. Slopes: f is 2 on (0, 2) and −1/4 on (2, 7); g is −3 on (0, 2) and 2/3 on (2, 7)."
}
```

**66.** If $f$ is the function whose graph is shown, let $h(x) = f(f(x))$ and $g(x) = f(x^2)$. Use the graph of $f$ to estimate the value of each derivative.
- (a) $h'(2)$
- (b) $g'(2)$

> **Figure for Exercise 66 — a smooth curve $y = f(x)$.** A square grid from $x = -1$ to $6$ and $y = -1$ to $5$, ticks labelled $0$, $1$ on the $x$-axis and $1$ on the $y$-axis. The pink curve, labelled $y = f(x)$, enters at about $(-1, 2.5)$, rises to a gentle local maximum of about $2.7$ at $x = 0$, decreases through about $(1, 2.3)$ and $(2, 1)$ to a local minimum of about $0.8$ near $x = 2.5$, passes about $(3, 1)$, climbs through about $(4, 2.2)$, and then shoots up steeply, leaving the top of the grid near $x = 4.6$.

```plot
{
  "title": "Exercise 66 — y = f(x) (values read off the book's grid)",
  "width": 400, "height": 360,
  "xRange": [-1, 6], "yRange": [-1, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"data": [[-1, 2.5], [-0.5, 2.67], [0, 2.72], [0.5, 2.6], [1, 2.26], [1.5, 1.6], [2, 1.0], [2.25, 0.85], [2.5, 0.82], [2.75, 0.87], [3, 1.0], [3.5, 1.4], [4, 2.2], [4.3, 3.2], [4.6, 5]], "mode": "line", "color": "#c2185b", "width": 2.2, "label": "y = f(x)"}
  ],
  "caption": "Read f(2) ≈ 1 and estimate slopes such as f′(1), f′(2) and f′(4) from tangent lines drawn by eye."
}
```

**Why these matter.** These are the purest Chain Rule exercises: no formulas, only the structure $F'(a) = f'(g(a))\,g'(a)$. The trap in every one is evaluating $f'$ at $a$ instead of at $g(a)$. In 61, notice that $f(-2) = 8$ is a distractor: only $g(5)$, $f'(g(5))$ and $g'(5)$ are needed. Exercise 65(b) is the case where the Chain Rule's hypothesis fails ($g$ has a corner exactly at the value $f(1)$).

---

## Compositions with general functions (Exercises 67–72)

**67.** `[HINT]` Suppose $f$ is differentiable on $\mathbb{R}$. Let $F(x) = f(e^x)$ and $G(x) = e^{f(x)}$. Find expressions for (a) $F'(x)$ and (b) $G'(x)$.

**68.** Suppose $f$ is differentiable on $\mathbb{R}$ and $\alpha$ is a real number. Let $F(x) = f(x^\alpha)$ and $G(x) = [f(x)]^\alpha$. Find expressions for (a) $F'(x)$ and (b) $G'(x)$.

**69.** Let $r(x) = f(g(h(x)))$, where $h(1) = 2$, $g(2) = 3$, $h'(1) = 4$, $g'(2) = 5$, and $f'(3) = 6$. Find $r'(1)$.

**70.** If $g$ is a twice differentiable function and $f(x) = xg(x^2)$, find $f''$ in terms of $g$, $g'$, and $g''$.

**71.** If $F(x) = f(3f(4f(x)))$, where $f(0) = 0$ and $f'(0) = 2$, find $F'(0)$.

**72.** If $F(x) = f(xf(xf(x)))$, where $f(1) = 2$, $f(2) = 3$, $f'(1) = 4$, $f'(2) = 5$, and $f'(3) = 6$, find $F'(1)$.

**Notes.** 67 and 68 come in "swapped" pairs: $f(e^x)$ versus $e^{f(x)}$ and $f(x^\alpha)$ versus $[f(x)]^\alpha$. Write each as outer∘inner before differentiating. In 69, 71 and 72, first work out the chain of *values* from the inside out (e.g., $h(1) = 2$, then $g(h(1)) = g(2) = 3$), and only then multiply the derivatives evaluated at those values. In 72 each layer also needs the Product Rule.

---

## Differential equations and high-order derivatives (Exercises 73–76)

**73.** Show that the function $y = Ae^{-x} + Bxe^{-x}$ satisfies the differential equation $y'' + 2y' + y = 0$.

**74.** For what values of $r$ does the function $y = e^{rx}$ satisfy the equation $y'' + 5y' - 6y = 0$?

**75.** `[HINT]` Find the 50th derivative of $y = \cos 2x$.

**76.** Find the 1000th derivative of $f(x) = xe^{-x}$.

**Why these matter.** 73 and 74 are the first contact with **linear differential equations with constant coefficients** (Section 17.1): trying $y = e^{rx}$ turns the equation into a polynomial in $r$ (the *characteristic equation*), because each derivative just brings down a factor $r$. The same trick solves linear recurrences such as the Fibonacci numbers, and in finance it solves the ODEs behind the Vasicek bond-pricing model. 75 and 76 reward finding the pattern in the first four derivatives rather than computing fifty.

---

## Rates of change in applications (Exercises 77–86)

**77.** `[HINT]` The displacement of a particle on a vibrating string is given by the equation

$$s(t) = 10 + \tfrac{1}{4}\sin(10\pi t)$$

where $s$ is measured in centimeters and $t$ in seconds. Find the velocity of the particle after $t$ seconds.

**78.** If the equation of motion of a particle is given by $s = A\cos(\omega t + \delta)$, the particle is said to undergo ***simple harmonic motion***.
- (a) Find the velocity of the particle at time $t$.
- (b) When is the velocity 0?

**79.** A Cepheid variable star is a star whose brightness alternately increases and decreases. The most easily visible such star is Delta Cephei, for which the interval between times of maximum brightness is 5.4 days. The average brightness of this star is 4.0 and its brightness changes by $\pm 0.35$. In view of these data, the brightness of Delta Cephei at time $t$, where $t$ is measured in days, has been modeled by the function

$$B(t) = 4.0 + 0.35\sin\left(\frac{2\pi t}{5.4}\right)$$

- (a) Find the rate of change of the brightness after $t$ days.
- (b) Find, correct to two decimal places, the rate of increase after one day.

**80.** In Example 4 in Section 1.3 we arrived at a model for the length of daylight (in hours) in Philadelphia on the $t$th day of the year:

$$L(t) = 12 + 2.8\sin\left[\frac{2\pi}{365}(t - 80)\right]$$

Use this model to compare how the number of hours of daylight is increasing in Philadelphia on March 21 and May 21.

**81.** `[GRAPH]` The motion of a spring that is subject to a frictional force or a damping force (such as a shock absorber in a car) is often modeled by the product of an exponential function and a sine or cosine function. Suppose the equation of motion of a point on such a spring is

$$s(t) = 2e^{-1.5t}\sin 2\pi t$$

where $s$ is measured in centimeters and $t$ in seconds. Find the velocity after $t$ seconds and graph both the position and velocity functions for $0 \le t \le 2$.

**82.** Under certain circumstances a rumor spreads according to the equation

$$p(t) = \frac{1}{1 + ae^{-kt}}$$

where $p(t)$ is the proportion of the population that knows the rumor at time $t$ and $a$ and $k$ are positive constants. [In Section 9.4 we will see that this is a reasonable equation for $p(t)$.]
- (a) Find $\displaystyle\lim_{t \to \infty} p(t)$.
- (b) Find the rate of spread of the rumor.
- (c) `[GRAPH]` Graph $p$ for the case $a = 10$, $k = 0.5$ with $t$ measured in hours. Use the graph to estimate how long it will take for 80% of the population to hear the rumor.

**83.** A particle moves along a straight line with displacement $s(t)$, velocity $v(t)$, and acceleration $a(t)$. Show that

$$a(t) = v(t)\,\frac{dv}{ds}$$

Explain the difference between the meanings of the derivatives $dv/dt$ and $dv/ds$.

**84.** `[HINT]` Air is being pumped into a spherical weather balloon. At any time $t$, the volume of the balloon is $V(t)$ and its radius is $r(t)$.
- (a) What do the derivatives $dV/dr$ and $dV/dt$ represent?
- (b) Express $dV/dt$ in terms of $dr/dt$.

**85.** `[GRAPH]` The flash unit on a camera operates by storing charge on a capacitor and releasing it suddenly when the flash is set off. The following data describe the charge $Q$ remaining on the capacitor (measured in microcoulombs, $\mu$C) at time $t$ (measured in seconds).

**Table for Exercise 85**

| $t$ | 0.00 | 0.02 | 0.04 | 0.06 | 0.08 | 0.10 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $Q$ | 100.00 | 81.87 | 67.03 | 54.88 | 44.93 | 36.76 |

- (a) Use a graphing calculator or computer to find an exponential model for the charge.
- (b) The derivative $Q'(t)$ represents the electric current (measured in microamperes, $\mu$A) flowing from the capacitor to the flash bulb. Use part (a) to estimate the current when $t = 0.04$ s. Compare with the result of Example 2 in Section 2.1.

**86.** `[GRAPH]` The table gives the US population from 1790 to 1860.

**Table for Exercise 86**

| Year | Population | Year | Population |
|:---:|---:|:---:|---:|
| 1790 | 3,929,000 | 1830 | 12,861,000 |
| 1800 | 5,308,000 | 1840 | 17,063,000 |
| 1810 | 7,240,000 | 1850 | 23,192,000 |
| 1820 | 9,639,000 | 1860 | 31,443,000 |

- (a) Use a graphing calculator or computer to fit an exponential function to the data. Graph the data points and the exponential model. How good is the fit?
- (b) Estimate the rates of population growth in 1800 and 1850 by averaging slopes of secant lines.
- (c) Use the exponential model in part (a) to estimate the rates of growth in 1800 and 1850. Compare these estimates with the ones in part (b).
- (d) Use the exponential model to predict the population in 1870. Compare with the actual population of 38,558,000. Can you explain the discrepancy?

> **Data plot for Exercise 86 — US population, 1790–1860.** Not a figure in the book; drawn here so the exponential shape of the data is visible before you fit it. Population in millions against years since 1790.

```plot
{
  "title": "Exercise 86 data — US population (millions), t = years since 1790",
  "width": 460, "height": 300,
  "xRange": [0, 80], "yRange": [0, 40],
  "xStep": 10, "yStep": 5,
  "xLabel": "t (years since 1790)", "yLabel": "millions",
  "curves": [
    {"data": [[0, 3.929], [10, 5.308], [20, 7.24], [30, 9.639], [40, 12.861], [50, 17.063], [60, 23.192], [70, 31.443]], "mode": "scatter", "color": "#1f9bd1"}
  ],
  "points": [
    {"x": 80, "y": 38.558, "style": "open", "color": "#c2185b", "label": "1870 actual", "labelDx": -70, "labelDy": -6}
  ],
  "caption": "Roughly constant ratio between decades (about 1.3–1.36): the signature of exponential growth."
}
```

**Why these matter.** 77–82 are Chain Rule applications in which the inner function is linear in $t$ (a frequency or a rate constant), so the main lesson is that constants like $10\pi$, $2\pi/5.4$ and $k$ come out as factors. 82 is the **logistic model** again; its rate of spread $p'(t) = kp(1 - p)$ is largest when half the population knows the rumor, the same shape as adoption curves for new products. 83 is the identity physicists use to turn time-derivatives into position-derivatives (it leads to energy conservation). 84 is the template for **related rates** (Section 3.9): $\frac{dV}{dt} = \frac{dV}{dr}\cdot\frac{dr}{dt}$. In 85 and 86, an exponential model $Q = Q_0 a^t$ has derivative $Q_0 a^t \ln a$ by Formula 5, and the continuous growth rate is $\ln a$.

---

## Computer algebra (Exercises 87–88)

**87.** `[CAS]` Computer algebra systems have commands that differentiate functions, but the form of the answer may not be convenient and so further commands may be necessary to simplify the answer.
- (a) Use a CAS to find the derivative in Example 5 and compare with the answer in that example. Then use the simplify command and compare again.
- (b) Use a CAS to find the derivative in Example 6. What happens if you use the simplify command? What happens if you use the factor command? Which form of the answer would be best for locating horizontal tangents?

**88.** `[CAS]`
- (a) Use a CAS to differentiate the function
$$f(x) = \sqrt{\frac{x^4 - x + 1}{x^4 + x + 1}}$$
and to simplify the result.
- (b) Where does the graph of $f$ have horizontal tangents?
- (c) Graph $f$ and $f'$ on the same screen. Are the graphs consistent with your answer to part (b)?

---

## Theory and proofs (Exercises 89–96)

**89.** Use the Chain Rule to prove the following.
- (a) The derivative of an even function is an odd function.
- (b) The derivative of an odd function is an even function.

**90.** Use the Chain Rule and the Product Rule to give an alternative proof of the Quotient Rule. [*Hint:* Write $f(x)/g(x) = f(x)[g(x)]^{-1}$.]

**91.**
- (a) If $n$ is a positive integer, prove that
$$\frac{d}{dx}(\sin^n x\cos nx) = n\sin^{n-1}x\cos(n + 1)x$$
- (b) Find a formula for the derivative of $y = \cos^n x\cos nx$ that is similar to the one in part (a).

**92.** Suppose $y = f(x)$ is a curve that always lies above the $x$-axis and never has a horizontal tangent, where $f$ is differentiable everywhere. For what value of $y$ is the rate of change of $y^5$ with respect to $x$ eighty times the rate of change of $y$ with respect to $x$?

**93.** `[HINT]` Use the Chain Rule to show that if $\theta$ is measured in degrees, then

$$\frac{d}{d\theta}(\sin\theta) = \frac{\pi}{180}\cos\theta$$

(This gives one reason for the convention that radian measure is always used when dealing with trigonometric functions in calculus: The differentiation formulas would not be as simple if we used degree measure.)

**94.**
- (a) Write $|x| = \sqrt{x^2}$ and use the Chain Rule to show that
$$\frac{d}{dx}|x| = \frac{x}{|x|}$$
- (b) If $f(x) = |\sin x|$, find $f'(x)$ and sketch the graphs of $f$ and $f'$. Where is $f$ not differentiable?
- (c) If $g(x) = \sin|x|$, find $g'(x)$ and sketch the graphs of $g$ and $g'$. Where is $g$ not differentiable?

**95.** If $y = f(u)$ and $u = g(x)$, where $f$ and $g$ are twice differentiable functions, show that

$$\frac{d^2y}{dx^2} = \frac{d^2y}{du^2}\left(\frac{du}{dx}\right)^2 + \frac{dy}{du}\,\frac{d^2u}{dx^2}$$

**96.** If $y = f(u)$ and $u = g(x)$, where $f$ and $g$ possess third derivatives, find a formula for $d^3y/dx^3$ similar to the one given in Exercise 95.

**Why these matter.** 89 is a two-line proof once you differentiate both sides of $f(-x) = f(x)$. 90 shows the Quotient Rule is not a separate axiom: Product + Chain Rules generate it. 93 explains *why* radians: in degrees every trig derivative carries the factor $\pi/180$. 94's formula $\frac{d}{dx}|x| = x/|x|$ (the sign function, undefined at 0) is the derivative behind the absolute-loss (median) regression and the "kink" in an option payoff $\max(S - K, 0)$. 95 is the second-order Chain Rule: the extra term $\frac{dy}{du}\frac{d^2u}{dx^2}$ is the one-variable ancestor of the **Itô correction** in stochastic calculus, where the squared term $(du)^2$ does not vanish.

---

## Applied Project — Where Should a Pilot Start Descent?

An approach path for an aircraft landing is shown in the figure and satisfies the following conditions:

- (i) The cruising altitude is $h$ when descent starts at a horizontal distance $\ell$ from touchdown at the origin.
- (ii) The pilot must maintain a constant horizontal speed $v$ throughout descent.
- (iii) The absolute value of the vertical acceleration should not exceed a constant $k$ (which is much less than the acceleration due to gravity).

> **Project figure — the approach path $y = P(x)$.** Axes with the origin $0$ at touchdown. A smooth blue S-shaped curve labelled $y = P(x)$ starts flat at the origin, rises through an inflection point, and levels off horizontally at height $h$ above the point $x = \ell$ on the $x$-axis; a vertical double arrow marks the height $h$, and a horizontal double arrow along the $x$-axis marks the distance $\ell$ from $0$ to the start of descent. A small drawing of a jet airliner sits at the top right, at the start of the flat cruising segment, pointed left toward the runway.

```plot
{
  "title": "Project figure — a cubic approach path y = P(x) (shape for h = 1, ℓ = 1)",
  "width": 460, "height": 280,
  "xRange": [-0.1, 1.3], "yRange": [-0.15, 1.3],
  "xStep": 0.25, "yStep": 0.25,
  "xLabel": "x (fraction of ℓ)", "yLabel": "y (fraction of h)",
  "curves": [
    {"fn": "3*x*x - 2*x*x*x", "domain": [0, 1], "color": "#1f9bd1", "width": 2.4, "label": "y = P(x)"},
    {"fn": "1", "domain": [1, 1.25], "color": "#1f9bd1", "width": 2.4}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "color": "#1f2430", "label": "touchdown", "labelDx": 6, "labelDy": -8},
    {"x": 1, "y": 1, "style": "filled", "color": "#1f2430", "label": "descent starts", "labelDx": -40, "labelDy": -12}
  ],
  "lines": [
    {"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}
  ],
  "annotations": [
    {"x": 1.03, "y": 0.5, "text": "h", "color": "#555"},
    {"x": 0.5, "y": -0.1, "text": "ℓ", "color": "#555"}
  ],
  "caption": "Illustrative path only; Problem 1 asks you to derive the cubic from the conditions at x = 0 and x = ℓ."
}
```

**1.** Find a cubic polynomial $P(x) = ax^3 + bx^2 + cx + d$ that satisfies condition (i) by imposing suitable conditions on $P(x)$ and $P'(x)$ at the start of descent and at touchdown.

**2.** Use conditions (ii) and (iii) to show that

$$\frac{6hv^2}{\ell^2} \le k$$

**3.** Suppose that an airline decides not to allow vertical acceleration of a plane to exceed $k = 860$ mi/h². If the cruising altitude of a plane is 35,000 ft and the speed is 300 mi/h, how far away from the airport should the pilot start descent?

**4.** `[GRAPH]` Graph the approach path if the conditions stated in Problem 3 are satisfied.

**Strategy notes.** Problem 1: four conditions ($P(0) = 0$, $P'(0) = 0$, $P(\ell) = h$, $P'(\ell) = 0$) fix the four coefficients. Problem 2 is the heart of the project and is pure Chain Rule: the altitude is $y = P(x(t))$ with $dx/dt = -v$ constant, so $\frac{d^2y}{dt^2} = P''(x)\,v^2$ (Exercise 95 with $d^2x/dt^2 = 0$); then bound $|P''(x)|$ over $0 \le x \le \ell$. In Problem 3, convert 35,000 ft to miles before substituting, and watch the units: $hv^2/\ell^2$ must come out in mi/h².

---

## Study guide

**Must-do (the core skills):**
- **1–6** — naming inner and outer functions; do all six, it takes ten minutes.
- **7, 9, 11, 17, 21, 25** — Rule 4 alone, Rule 4 with the Product Rule, and Rule 4 with the Quotient Rule (the three templates from Examples 3, 5 and 6).
- **23, 29, 37, 40, 45** — multi-layer chains; count layers and factors.
- **24, 31** — Formula 5 for $a^u$.
- **61, 63, 65, 69** — the Chain Rule with numbers, a table and graphs. These are the most common exam questions on this section, and 65(b) tests the hypothesis of the rule.

**High value (targeted):**
- **55, 82** — the logistic (sigmoid) curve and its derivative; essential for probability, statistics and machine learning.
- **59, 60** — horizontal tangents: factor the derivative and solve trig equations.
- **73–76** — differential equations and pattern-finding in high derivatives.
- **84, 83** — the related-rates pattern and the $v\,dv/ds$ identity.
- **89, 90, 93, 95** — short proofs that explain why the rules look the way they do.

**Medium value (pick a few):** 13–16, 19, 20, 26–28, 32–36, 38, 39, 41–44, 46–54, 56–58, 62, 64, 66–68, 70–72, 77–81.

**Lower value / technology-dependent:** 85–88, 91, 92, 94, 96, and the Applied Project (but do Problem 2 of the project: it is a fine Chain Rule argument in disguise).

---

*End of Unit 3 of Section 3.4 (the exercises and the Applied Project). Section 3.5 — Implicit Differentiation comes next.*
