# Section 4.3 — Exercises

*Covers pp. 295–298 of the book (PDF pp. 323–326). Full set: Exercises 1–83. Stewart groups them by task; I keep his groupings and numbering. Instructions are given here in condensed form (the functions and conditions are exactly his); open the book for the full wording of the longer applied problems.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

*About the exercise graphs:* the graphs for Exercises 1, 2, 5–8, 31, 32 and 61 are read from a low-resolution scan. Where a ```plot block appears it is a reconstruction of the overall shape, good enough for practising the method; check exact crossing points against the printed page before trusting a numerical answer.

---

## Reading f from a graph of f (Exercises 1–2)

**1–2.** From the graph of $f$ shown, find: (a) the open intervals where $f$ is increasing; (b) the open intervals where $f$ is decreasing; (c) the open intervals where $f$ is concave upward; (d) the open intervals where $f$ is concave downward; (e) the coordinates of the inflection points.

**1.** *[Graph: a wavy curve $y = f(x)$ drawn on a unit grid over roughly $0 \le x \le 9$, with several peaks and valleys and visible changes of bending; read the turning points and the points where the bending switches directly off the grid squares.]*

**2.** *[Graph: a second wavy curve on a unit grid over roughly $0 \le x \le 9$, rising and falling with a sharp dip; same instructions as Exercise 1.]*

## Concepts (Exercises 3–4)

**3.** Given a formula for $f$: (a) how do you decide where $f$ increases or decreases? (b) how do you decide where its graph is concave up or down? (c) how do you find inflection points?

**4.** (a) State the First Derivative Test. (b) State the Second Derivative Test. When does it give no conclusion, and what do you do then?

## Reading f from a graph of f′ or f″ (Exercises 5–8)

**5–6.** The graph shown is that of the *derivative* $f'$. (a) Where is $f$ increasing, where decreasing? (b) At which $x$ does $f$ have a local maximum or minimum?

**5.** `[HINT]` *[Graph of $y = f'(x)$ for $0 \le x \le 6$: an arch that is below the axis near $0$, crosses upward, stays positive over the middle, and crosses back down before $x = 6$.]*

```plot
{ "title": "Exercise 5 — y = f′(x) (shape reconstruction)", "width": 360, "height": 240,
  "xRange": [0, 6.5], "yRange": [-2, 3], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "-0.5*(x-1)*(x-5)", "domain": [0, 6], "color": "#1f6fb2", "label": "y = f′(x)"}] }
```

**6.** *[Graph of $y = f'(x)$ for $0 \le x \le 6$: a wave crossing the axis three times, positive–negative–positive–negative.]*

```plot
{ "title": "Exercise 6 — y = f′(x) (shape reconstruction)", "width": 360, "height": 240,
  "xRange": [0, 6.5], "yRange": [-3, 3], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "-0.35*(x-1)*(x-3)*(x-5)", "domain": [0, 6], "color": "#1f6fb2", "label": "y = f′(x)"}] }
```

**7.** `[HINT]` The graph shown is that of the *second* derivative $f''$. Give the $x$-coordinates of the inflection points of $f$, with reasons. *[Graph of $y = f''(x)$ over about $0 \le x \le 9$, with tick marks at $2, 4, 6, 8$; the curve crosses and touches the $x$-axis at several of the marked values. The point of the exercise: an inflection point needs a **crossing**, not a mere touch.]*

**8.** The graph shown is that of $f'$. (a) On what intervals is $f$ increasing? Explain. (b) Where does $f$ have a local maximum or minimum? Explain. (c) Where is $f$ concave up or down? Explain. (d) What are the $x$-coordinates of the inflection points of $f$? Why? *[Graph of $y = f'(x)$ over $0 \le x \le 9$ with ticks at $1, 3, 5, 7, 9$: a wave crossing the axis several times. For (a)–(b) use where $f'$ is above/below the axis; for (c)–(d) use where $f'$ is rising/falling.]*

## Full first- and second-derivative analysis (Exercises 9–18)

**9–18.** (a) Find the intervals on which $f$ is increasing or decreasing. (b) Find the local maximum and minimum values. (c) Find the intervals of concavity and the inflection points.

**9.** $f(x) = 2x^3 + 3x^2 - 36x$

**10.** $f(x) = 4x^3 + 3x^2 - 6x + 1$

**11.** `[HINT]` $f(x) = x^4 - 2x^2 + 3$

**12.** $f(x) = \dfrac{x^2}{x^2 + 3}$

**13.** $f(x) = \sin x + \cos x, \quad 0 \le x \le 2\pi$

**14.** $f(x) = \cos^2 x - 2\sin x, \quad 0 \le x \le 2\pi$

**15.** $f(x) = e^{2x} + e^{-x}$

**16.** $f(x) = x^2 \ln x$

**17.** `[HINT]` $f(x) = (\ln x)/\sqrt{x}$

**18.** $f(x) = \sqrt{x}\, e^{-x}$

## Both tests, compared (Exercises 19–23)

**19–21.** Find the local maximum and minimum values of $f$ with the First Derivative Test and again with the Second Derivative Test. Which do you prefer?

**19.** $f(x) = x^5 - 5x + 3$

**20.** $f(x) = \dfrac{x}{x^2 + 4}$

**21.** $f(x) = x + \sqrt{1 - x}$

**22.** (a) Find the critical numbers of $f(x) = x^4(x - 1)^3$. (b) What does the Second Derivative Test say about $f$ at each of them? (c) What does the First Derivative Test say?

**23.** Assume $f''$ is continuous on $(-\infty, \infty)$. (a) If $f'(2) = 0$ and $f''(2) = -5$, what can you conclude about $f$? (b) If $f'(6) = 0$ and $f''(6) = 0$, what can you conclude?

## Sketching from conditions (Exercises 24–30)

**24–29.** Sketch the graph of a function satisfying all the conditions given.

**24.** $f'(x) > 0$ for all $x \ne 1$; vertical asymptote $x = 1$; $f''(x) > 0$ if $x < 1$ or $x > 3$; $f''(x) < 0$ if $1 < x < 3$.

**25.** `[HINT]` $f'(0) = f'(2) = f'(4) = 0$; $f'(x) > 0$ if $x < 0$ or $2 < x < 4$; $f'(x) < 0$ if $0 < x < 2$ or $x > 4$; $f''(x) > 0$ if $1 < x < 3$; $f''(x) < 0$ if $x < 1$ or $x > 3$.

**26.** $f'(1) = f'(-1) = 0$; $f'(x) < 0$ if $|x| < 1$; $f'(x) > 0$ if $1 < |x| < 2$; $f'(x) = -1$ if $|x| > 2$; $f''(x) < 0$ if $-2 < x < 0$; inflection point $(0, 1)$.

**27.** $f'(x) > 0$ if $|x| < 2$; $f'(x) < 0$ if $|x| > 2$; $f'(-2) = 0$; $\displaystyle\lim_{x \to 2} |f'(x)| = \infty$; $f''(x) > 0$ if $x \ne 2$.

**28.** $f'(x) > 0$ if $|x| < 2$; $f'(x) < 0$ if $|x| > 2$; $f'(2) = 0$; $\displaystyle\lim_{x \to \infty} f(x) = 1$; $f(-x) = -f(x)$; $f''(x) < 0$ if $0 < x < 3$; $f''(x) > 0$ if $x > 3$.

**29.** $f'(x) < 0$ and $f''(x) < 0$ for all $x$.

**30.** Suppose $f(3) = 2$, $f'(3) = \tfrac12$, and $f'(x) > 0$, $f''(x) < 0$ for all $x$. (a) Sketch a possible graph of $f$. (b) How many solutions does $f(x) = 0$ have, and why? (c) Could $f'(2) = \tfrac13$? Why or why not?

## Reading f from f′, with a sketch (Exercises 31–32)

**31–32.** The graph shown is that of the derivative $f'$ of a continuous function $f$. (a) Where is $f$ increasing or decreasing? (b) At which $x$ does $f$ have a local maximum or minimum? (c) Where is $f$ concave up or down? (d) Give the $x$-coordinate(s) of the inflection point(s). (e) Assuming $f(0) = 0$, sketch $f$.

**31.** `[HINT]` *[Graph of $y = f'(x)$ for $0 \le x \le 9$, vertical scale from $-2$ to $2$: a wave that crosses the $x$-axis several times, with alternating peaks and troughs. Mark the crossings (for (a)–(b)) and the peaks/troughs of $f'$ (for (c)–(d)).]*

**32.** *[Graph of $y = f'(x)$ for $0 \le x \le 9$, vertical scale from $-2$ to $2$: another wave with several crossings and turning points; same method as Exercise 31.]*

## Full analysis with a sketch (Exercises 33–44)

**33–44.** (a) Find the intervals of increase or decrease. (b) Find the local maximum and minimum values. (c) Find the intervals of concavity and the inflection points. (d) Use (a)–(c) to sketch the graph; check with a graphing device if you have one.

**33.** $f(x) = 2x^3 - 3x^2 - 12x$

**34.** $f(x) = 2 + 3x - x^3$

**35.** $f(x) = 2 + 2x^2 - x^4$

**36.** $g(x) = 200 + 8x^3 + x^4$

**37.** $h(x) = (x + 1)^5 - 5x - 2$

**38.** $h(x) = x^5 - 2x^3 + x$

**39.** `[HINT]` $A(x) = x\sqrt{x + 3}$

**40.** $B(x) = 3x^{2/3} - x$

**41.** `[HINT]` $C(x) = x^{1/3}(x + 4)$

**42.** $f(x) = \ln(x^4 + 27)$

**43.** $f(\theta) = 2\cos\theta + \cos^2\theta, \quad 0 \le \theta \le 2\pi$

**44.** $f(t) = t + \cos t, \quad -2\pi \le t \le 2\pi$

## Adding asymptotes (Exercises 45–52)

**45–52.** (a) Find the vertical and horizontal asymptotes. (b) Find the intervals of increase or decrease. (c) Find the local maximum and minimum values. (d) Find the intervals of concavity and the inflection points. (e) Use (a)–(d) to sketch the graph of $f$.

**45.** $f(x) = \dfrac{x^2}{x^2 - 1}$

**46.** $f(x) = \dfrac{x^2}{(x - 2)^2}$

**47.** $f(x) = \sqrt{x^2 + 1} - x$

**48.** $f(x) = x\tan x, \quad -\pi/2 < x < \pi/2$

**49.** $f(x) = \ln(1 - \ln x)$

**50.** $f(x) = \dfrac{e^x}{1 + e^x}$

**51.** `[HINT]` $f(x) = e^{-1/(x+1)}$

**52.** $f(x) = e^{\arctan x}$

## Miscellaneous analysis (Exercises 53–54)

**53.** If $f'(x) = (x + 1)^2(x - 3)^5(x - 6)^4$, on what interval is $f$ increasing?

**54.** Using this section's methods, sketch $y = x^3 - 3a^2x + 2a^3$, where $a$ is a positive constant. What do all members of this family share, and how do they differ?

## Graph first, then compute exactly (Exercises 55–58)

**55–56.** `[GRAPH]` (a) Estimate the maximum and minimum values of $f$ from a graph, then find them exactly. (b) Estimate the $x$ at which $f$ increases fastest, then find it exactly.

**55.** `[GRAPH]` $f(x) = \dfrac{x + 1}{\sqrt{x^2 + 1}}$

**56.** `[GRAPH]` $f(x) = x^2 e^{-x}$

```plot
{ "title": "Exercise 56 — y = x² e^(−x) (for checking estimates)", "width": 400, "height": 260,
  "xRange": [-1, 8], "yRange": [-0.2, 1], "xStep": 1, "yStep": 0.2,
  "curves": [{"fn": "x*x*exp(-x)", "color": "#24603a"}] }
```

**57–58.** `[GRAPH]` (a) From a graph of $f$, roughly estimate the intervals of concavity and the inflection points. (b) Improve the estimates using a graph of $f''$.

**57.** `[GRAPH]` $f(x) = \cos x + \tfrac12\cos 2x, \quad 0 \le x \le 2\pi$

**58.** `[GRAPH]` $f(x) = x^3(x - 2)^4$

## CAS: concavity to one decimal place (Exercises 59–60)

**59–60.** `[CAS]` `[HINT]` Use a computer algebra system to compute and graph $f''$, and estimate the intervals of concavity to one decimal place.

**59.** `[CAS]` `[HINT]` $f(x) = \dfrac{x^4 + x^3 + 1}{\sqrt{x^2 + x + 1}}$

**60.** `[CAS]` `[HINT]` $f(x) = \dfrac{x^2\tan^{-1}x}{1 + x^3}$

## Interpreting rates and concavity in context (Exercises 61–66)

**61.** A graph shows the number of yeast cells in a new laboratory culture against time in hours. (a) Describe how the growth rate changes. (b) When is it largest? (c) Where is the population function concave up or down? (d) Estimate the inflection point.

> *[Graph: number of yeast cells (vertical, $0$ to $700$) against time in hours (horizontal, $0$ to $18$). An S-shaped curve starting low, growing slowly at first, steepest somewhere in the middle of the time range, and levelling off a little below $700$. Shape reconstruction below — read the actual inflection estimate off the printed graph.]*

```plot
{ "title": "Exercise 61 — yeast population (shape reconstruction)", "width": 420, "height": 280,
  "xRange": [0, 18], "yRange": [0, 700], "xStep": 2, "yStep": 100, "xLabel": "t (hours)",
  "curves": [{"fn": "660/(1 + 25*exp(-0.55*x))", "domain": [0, 18], "color": "#24603a"}] }
```

**62.** Let $f(t)$ be the temperature where you live at time $t$, and suppose that at $t = 3$ you already feel uncomfortably hot. How do you feel about each data set? (a) $f'(3) = 2$, $f''(3) = 4$ (b) $f'(3) = 2$, $f''(3) = -4$ (c) $f'(3) = -2$, $f''(3) = 4$ (d) $f'(3) = -2$, $f''(3) = -4$

**63.** `[HINT]` Let $K(t)$ measure the knowledge you gain by studying for a test for $t$ hours. Which is larger, $K(8) - K(7)$ or $K(3) - K(2)$? Is the graph of $K$ concave up or concave down? Why?

**64.** `[HINT]` Coffee is poured at a constant volume rate into a mug whose profile (pictured) narrows and widens with height. Sketch the depth of the coffee as a function of time, explain the shape using concavity, and interpret the inflection point. *[Figure: a photograph of a tall mug whose cross-section is not constant — the width changes with height, which is exactly what makes the depth-versus-time graph bend.]*

**65.** `[GRAPH]` A *surge function* $S(t) = At^p e^{-kt}$ models a drug response curve (the drug level in the bloodstream after a dose: a quick surge, then a slower decline). With $A = 0.01$, $p = 4$, $k = 0.07$ and $t$ in minutes, estimate the times of the inflection points and explain what they mean. Graph the curve if you can.

```plot
{ "title": "Exercise 65 — S(t) = 0.01 t⁴ e^(−0.07t)", "width": 420, "height": 280,
  "xRange": [0, 200], "yRange": [0, 1300], "xStep": 25, "yStep": 200, "xLabel": "t (min)",
  "curves": [{"fn": "0.01*x^4*exp(-0.07*x)", "color": "#24603a"}] }
```

**66.** The bell-shaped curves $y = \dfrac{1}{\sigma\sqrt{2\pi}}\,e^{-(x-\mu)^2/(2\sigma^2)}$ are the *normal density functions* of probability and statistics, with *mean* $\mu$ and *standard deviation* $\sigma > 0$. Drop the constant factor and take $\mu = 0$, so study $f(x) = e^{-x^2/(2\sigma^2)}$. (a) Find the asymptote, the maximum value, and the inflection points of $f$. (b) What role does $\sigma$ play in the shape? (c) `[GRAPH]` Graph four members of the family on the same screen.

```plot
{ "title": "Exercise 66(c) — e^(−x²/(2σ²)) for σ = 0.5, 1, 1.5, 2", "width": 440, "height": 280,
  "xRange": [-5, 5], "yRange": [0, 1.2], "xStep": 1, "yStep": 0.2,
  "curves": [{"fn": "exp(-x*x/(2*0.25))", "label": "σ = 0.5"}, {"fn": "exp(-x*x/2)", "label": "σ = 1"},
             {"fn": "exp(-x*x/(2*2.25))", "label": "σ = 1.5"}, {"fn": "exp(-x*x/8)", "label": "σ = 2"}] }
```

## Determining a function from its extrema (Exercises 67–68)

**67.** `[HINT]` Find a cubic $f(x) = ax^3 + bx^2 + cx + d$ with a local maximum value of $3$ at $-2$ and a local minimum value of $0$ at $1$.

**68.** For which $a$ and $b$ does $f(x) = axe^{bx^2}$ have the maximum value $f(2) = 1$?

## Inflection-point geometry (Exercises 69–70)

**69.** Show that $y = (1 + x)/(1 + x^2)$ has three inflection points and that they are collinear.

**70.** Show that the curves $y = e^{-x}$ and $y = -e^{-x}$ touch the curve $y = e^{-x}\sin x$ at its inflection points.

```plot
{ "title": "Exercise 70 — y = e^(−x) sin x between ±e^(−x)", "width": 440, "height": 280,
  "xRange": [-0.5, 10], "yRange": [-1, 1.2], "xStep": 1, "yStep": 0.5,
  "curves": [{"fn": "exp(-x)*sin(x)", "color": "#24603a"}, {"fn": "exp(-x)", "color": "#888"}, {"fn": "-exp(-x)", "color": "#888"}] }
```

## Proofs (Exercises 71–83)

**71.** Suppose $f$ is differentiable on an interval $I$ and $f'(x) > 0$ for every $x$ in $I$ except one number $c$. Prove that $f$ is increasing on all of $I$.

**72–74.** Assume every function involved is twice differentiable and its second derivative is never $0$.

**72.** (a) If $f$ and $g$ are concave upward on $I$, show $f + g$ is concave upward on $I$. (b) If $f$ is positive and concave upward on $I$, show $g(x) = [f(x)]^2$ is concave upward on $I$.

**73.** (a) If $f$ and $g$ are positive, increasing and concave upward on $I$, show the product $fg$ is concave upward on $I$. (b) Show (a) still holds if $f$ and $g$ are both decreasing. (c) If $f$ is increasing and $g$ decreasing, give three examples showing $fg$ can be concave upward, concave downward, or linear. Why does the argument of (a)–(b) break down?

**74.** Suppose $f$ and $g$ are both concave upward on $(-\infty, \infty)$. Under what condition on $f$ is $h(x) = f(g(x))$ concave upward?

**75.** `[HINT]` Show that $\tan x > x$ for $0 < x < \pi/2$. *(Stewart's own suggestion: show that $f(x) = \tan x - x$ is increasing on $(0, \pi/2)$.)*

**76.** (a) Show $e^x \ge 1 + x$ for $x \ge 0$. (b) Deduce $e^x \ge 1 + x + \tfrac12 x^2$ for $x \ge 0$. (c) By mathematical induction, prove that for $x \ge 0$ and every positive integer $n$,
$$e^x \ge 1 + x + \frac{x^2}{2!} + \cdots + \frac{x^n}{n!}.$$

**77.** Show that every cubic (third-degree polynomial) has exactly one inflection point. If its graph has three $x$-intercepts $x_1, x_2, x_3$, show the inflection point has $x$-coordinate $(x_1 + x_2 + x_3)/3$.

**78.** `[GRAPH]` For which $c$ does $P(x) = x^4 + cx^3 + x^2$ have two inflection points? One? None? Graph $P$ for several $c$. How does the graph change as $c$ decreases?

```plot
{ "title": "Exercise 78 — P(x) = x⁴ + c x³ + x² for c = 0, −1, −2, −3", "width": 440, "height": 280,
  "xRange": [-1, 2.5], "yRange": [-1.5, 3], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "x^4 + x^2", "label": "c = 0"}, {"fn": "x^4 - x^3 + x^2", "label": "c = −1"},
             {"fn": "x^4 - 2*x^3 + x^2", "label": "c = −2"}, {"fn": "x^4 - 3*x^3 + x^2", "label": "c = −3"}] }
```

**79.** Prove: if $(c, f(c))$ is an inflection point of the graph of $f$ and $f''$ exists on an open interval containing $c$, then $f''(c) = 0$. *(Stewart suggests applying the First Derivative Test and Fermat's Theorem to $g = f'$.)*

**80.** Show that for $f(x) = x^4$, $f''(0) = 0$ but $(0, 0)$ is not an inflection point.

**81.** Show that $g(x) = x|x|$ has an inflection point at $(0, 0)$ although $g''(0)$ does not exist.

**82.** Suppose $f'''$ is continuous and $f'(c) = f''(c) = 0$ but $f'''(c) > 0$. Does $f$ have a local maximum or minimum at $c$? An inflection point at $c$?

**83.** The three cases of the First Derivative Test cover the usual situations but not every possibility. Let $f, g, h$ all equal $0$ at $0$ and, for $x \ne 0$,
$$f(x) = x^4\sin\frac1x, \qquad g(x) = x^4\left(2 + \sin\frac1x\right), \qquad h(x) = x^4\left(-2 + \sin\frac1x\right).$$
(a) Show $0$ is a critical number of all three, yet each derivative changes sign infinitely often on both sides of $0$. (b) Show $f$ has neither a local maximum nor a local minimum at $0$, $g$ has a local minimum, and $h$ has a local maximum.

```plot
{ "title": "Exercise 83 — x⁴ sin(1/x) between ±x⁴ (zoomed)", "width": 440, "height": 280,
  "xRange": [-0.3, 0.3], "yRange": [-0.009, 0.009], "xStep": 0.1, "yStep": 0.003,
  "curves": [{"fn": "x^4*sin(1/x)", "domain": [-0.3, -0.002], "color": "#24603a"}, {"fn": "x^4*sin(1/x)", "domain": [0.002, 0.3], "color": "#24603a"},
             {"fn": "x^4", "color": "#888"}, {"fn": "-(x^4)", "color": "#888"}] }
```

---

## Study guide

**Must-do core (one of each skill):**

- **5, 8** — reading $f$ from a picture of $f'$: the exam favourite. Keep two questions apart: *sign* of $f'$ gives rise/fall; *slope* of $f'$ gives concavity.
- **7** — inflection points from $f''$: sign change versus touching.
- **11, 15, 17** — full first/second-derivative analysis with polynomial, exponential and log–root functions.
- **22, 23** — when the Second Derivative Test goes silent and what to do instead.
- **25, 30** — turning sign conditions into a sketch; 30(b)–(c) quietly uses the Mean Value Theorem.
- **41** — cusp/vertical tangent behaviour, as in Example 7.
- **45, 51** — combining asymptotes with derivative information, as in Example 8.
- **63, 65, 66** — interpretation: diminishing returns (concave down), the surge function's inflection points as the times of fastest rise and fastest fall, and the normal curve's inflection points at $\pm\sigma$ (a fact you will use constantly in statistics).
- **67** — reverse engineering a function from extremum data (four unknowns, four equations).
- **79–81** — the precise relationship between "$f''(c) = 0$" and "inflection point": necessary under smoothness, not sufficient, and not even necessary without smoothness.

**For deeper understanding:** 71 (an isolated zero of $f'$ does not stop growth), 73(c), 77 (the inflection point of a cubic is its centre of symmetry), 82 (a preview of the higher-derivative test), 83 (a reminder that the First Derivative Test's three cases are not exhaustive).
