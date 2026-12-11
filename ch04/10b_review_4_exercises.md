# Chapter 4 Review — Exercises

*Covers pp. 348–350 of the book (PDF pp. 376–378). Full set: Review Exercises 1–82. Stewart groups them by topic, roughly in the order of the chapter (extreme values, limits, curve sketching, graphing with technology, the Mean Value Theorem, optimization, Newton's method, antiderivatives); I preserve his groupings and numbering. Statements of the longer word problems are condensed, with all data kept.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (None of the Review Exercises carries this badge.)
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Local and absolute extreme values (Exercises 1–6)

**1–6.** Find the local and absolute extreme values of the function on the given interval.

**1.** $f(x) = x^3 - 6x^2 + 9x + 1, \quad [2, 4]$

**2.** $f(x) = x\sqrt{1 - x}, \quad [-1, 1]$

**3.** $f(x) = \dfrac{3x - 4}{x^2 + 1}, \quad [-2, 2]$

**4.** $f(x) = (x^2 + 2x)^3, \quad [-2, 1]$

**5.** $f(x) = x + \sin 2x, \quad [0, \pi]$

**6.** $f(x) = (\ln x)/x^2, \quad [1, 3]$

---

## Limits (Exercises 7–14)

**7–14.** Evaluate the limit.

**7.** $\displaystyle \lim_{x \to 0} \frac{\tan \pi x}{\ln(1 + x)}$

**8.** $\displaystyle \lim_{x \to 0} \frac{1 - \cos x}{x^2 + x}$

**9.** $\displaystyle \lim_{x \to 0} \frac{e^{4x} - 1 - 4x}{x^2}$

**10.** $\displaystyle \lim_{x \to \infty} \frac{e^{4x} - 1 - 4x}{x^2}$

**11.** $\displaystyle \lim_{x \to \infty} x^3 e^{-x}$

**12.** $\displaystyle \lim_{x \to 0^+} x^2 \ln x$

**13.** $\displaystyle \lim_{x \to 1^+} \left( \frac{x}{x - 1} - \frac{1}{\ln x} \right)$

**14.** $\displaystyle \lim_{x \to (\pi/2)^-} (\tan x)^{\cos x}$

---

## Sketching from conditions (Exercises 15–17)

**15–17.** Sketch the graph of a function that satisfies the given conditions:

**15.** $f(0) = 0$, $f'(-2) = f'(1) = f'(9) = 0$, $\lim_{x \to \infty} f(x) = 0$, $\lim_{x \to 6} f(x) = -\infty$,
$f'(x) < 0$ on $(-\infty, -2)$, $(1, 6)$, and $(9, \infty)$, $f'(x) > 0$ on $(-2, 1)$ and $(6, 9)$,
$f''(x) > 0$ on $(-\infty, 0)$ and $(12, \infty)$, $f''(x) < 0$ on $(0, 6)$ and $(6, 12)$

**16.** $f(0) = 0$, $f$ is continuous and even, $f'(x) = 2x$ if $0 < x < 1$, $f'(x) = -1$ if $1 < x < 3$, $f'(x) = 1$ if $x > 3$

**17.** $f$ is odd, $f'(x) < 0$ for $0 < x < 2$, $f'(x) > 0$ for $x > 2$, $f''(x) > 0$ for $0 < x < 3$, $f''(x) < 0$ for $x > 3$, $\lim_{x \to \infty} f(x) = -2$

---

## Reading the graph of f′ (Exercise 18)

**18.** The figure shows the graph of the derivative $f'$ of a function $f$.
(a) On what intervals is $f$ increasing or decreasing?
(b) For what values of $x$ does $f$ have a local maximum or minimum?
(c) Sketch the graph of $f''$.
(d) Sketch a possible graph of $f$.

> **Figure (Exercise 18) — The graph of y = f′(x).** Axes with $x$ marked from $-2$ to $7$. Starting at $x = -2$, the curve rises to a hump at $x = -1$, comes down and crosses the $x$-axis at $x = 0$, dips to a shallow trough near $x = 1$, rises to touch the $x$-axis at $x = 2$ without crossing (a double zero), drops into a deep trough near $x = 3$, crosses the axis upward at $x = 4$, peaks near $x = 5$, then decays toward $0$, approaching the $x$-axis from above as $x$ passes $7$. The redrawing below uses a formula with the same zeros and sign pattern; heights are approximate.

```plot
{ "title": "Exercise 18 — y = f′(x) (shape reconstructed)", "width": 500, "height": 300,
  "xRange": [-2.5, 8], "yRange": [-1.5, 2.5], "xStep": 1, "yStep": 1,
  "curves": [{"piecewise": [
      {"fn": "(x+2)*x*(x-2)^2*(x-4)/30", "domain": [-2, 4]},
      {"fn": "3.2*(x-4)*exp(-((x-4)^2)/2)", "domain": [4, 8]}]}],
  "annotations": [{"x": 4.6, "y": 2.2, "text": "y = f′(x)"}],
  "points": [{"x": 0, "y": 0}, {"x": 2, "y": 0}, {"x": 4, "y": 0}] }
```

---

## Curve sketching (Exercises 19–34)

**19–34.** Use the guidelines of Section 4.5 to sketch the curve.

**19.** $y = 2 - 2x - x^3$

**20.** $y = x^3 - 6x^2 - 15x + 4$

**21.** $y = x^4 - 3x^3 + 3x^2 - x$

**22.** $y = \dfrac{1}{1 - x^2}$

**23.** $y = \dfrac{1}{x(x - 3)^2}$

**24.** $y = \dfrac{1}{x^2} - \dfrac{1}{(x - 2)^2}$

**25.** $y = x^2/(x + 8)$

**26.** $y = \sqrt{1 - x} + \sqrt{1 + x}$

**27.** $y = x\sqrt{2 + x}$

**28.** $y = \sqrt[3]{x^2 + 1}$

**29.** $y = \sin^2 x - 2\cos x$

**30.** $y = 4x - \tan x, \quad -\pi/2 < x < \pi/2$

**31.** $y = \sin^{-1}(1/x)$

**32.** $y = e^{2x - x^2}$

**33.** $y = xe^{-2x}$

**34.** $y = x + \ln(x^2 + 1)$

---

## Graphing with technology (Exercises 35–44)

**35–38.** `[GRAPH]` Produce graphs of $f$ that reveal all the important aspects of the curve. Use graphs of $f'$ and $f''$ to estimate the intervals of increase and decrease, extreme values, intervals of concavity, and inflection points. In Exercise 35 use calculus to find these quantities exactly.

**35.** `[GRAPH]` $f(x) = \dfrac{x^2 - 1}{x^3}$

**36.** `[GRAPH]` $f(x) = \dfrac{x^3 - x}{x^2 + x + 3}$

**37.** `[GRAPH]` $f(x) = 3x^6 - 5x^5 + x^4 - 5x^3 - 2x^2 + 2$

**38.** `[GRAPH]` $f(x) = x^2 + 6.5\sin x, \quad -5 \le x \le 5$

**39.** `[GRAPH]` Graph $f(x) = e^{-1/x^2}$ in a viewing rectangle that shows all the main aspects of this function. Estimate the inflection points. Then use calculus to find them exactly.

**40.** `[CAS]` (a) Graph the function $f(x) = 1/(1 + e^{1/x})$.
(b) Explain the shape of the graph by computing the limits of $f(x)$ as $x$ approaches $\infty$, $-\infty$, $0^+$, and $0^-$.
(c) Use the graph of $f$ to estimate the coordinates of the inflection points.
(d) Use your CAS to compute and graph $f''$.
(e) Use the graph in part (d) to estimate the inflection points more accurately.

**41–42.** `[CAS]` Use the graphs of $f$, $f'$, and $f''$ to estimate the $x$-coordinates of the maximum and minimum points and inflection points of $f$.

**41.** `[CAS]` $f(x) = \dfrac{\cos^2 x}{\sqrt{x^2 + x + 1}}, \quad -\pi \le x \le \pi$

**42.** `[CAS]` $f(x) = e^{-0.1x}\ln(x^2 - 1)$

**43.** `[GRAPH]` Investigate the family of functions $f(x) = \ln(\sin x + C)$. What features do the members of this family have in common? How do they differ? For which values of $C$ is $f$ continuous on $(-\infty, \infty)$? For which values of $C$ does $f$ have no graph at all? What happens as $C \to \infty$?

**44.** `[GRAPH]` Investigate the family of functions $f(x) = cxe^{-cx^2}$. What happens to the maximum and minimum points and the inflection points as $c$ changes? Illustrate your conclusions by graphing several members of the family.

---

## Theory: roots, the Mean Value Theorem, inflection points (Exercises 45–49)

**45.** Show that the equation $3x + 2\cos x + 5 = 0$ has exactly one real root.

**46.** Suppose that $f$ is continuous on $[0, 4]$, $f(0) = 1$, and $2 \le f'(x) \le 5$ for all $x$ in $(0, 4)$. Show that $9 \le f(4) \le 21$.

**47.** By applying the Mean Value Theorem to the function $f(x) = x^{1/5}$ on the interval $[32, 33]$, show that

$$2 < \sqrt[5]{33} < 2.0125$$

**48.** For what values of the constants $a$ and $b$ is $(1, 6)$ a point of inflection of the curve $y = x^3 + ax^2 + bx + 1$?

**49.** Let $g(x) = f(x^2)$, where $f$ is twice differentiable for all $x$, $f'(x) > 0$ for all $x \ne 0$, and $f$ is concave downward on $(-\infty, 0)$ and concave upward on $(0, \infty)$.
(a) At what numbers does $g$ have an extreme value?
(b) Discuss the concavity of $g$.

---

## Optimization (Exercises 50–60)

**50.** Find two positive integers such that the sum of the first number and four times the second number is 1000 and the product of the numbers is as large as possible.

**51.** Show that the shortest distance from the point $(x_1, y_1)$ to the straight line $Ax + By + C = 0$ is

$$\frac{|Ax_1 + By_1 + C|}{\sqrt{A^2 + B^2}}$$

**52.** Find the point on the hyperbola $xy = 8$ that is closest to the point $(3, 0)$.

**53.** Find the smallest possible area of an isosceles triangle that is circumscribed about a circle of radius $r$.

**54.** Find the volume of the largest circular cone that can be inscribed in a sphere of radius $r$.

**55.** In $\triangle ABC$, $D$ lies on $AB$, $CD \perp AB$, $|AD| = |BD| = 4$ cm, and $|CD| = 5$ cm. Where should a point $P$ be chosen on $CD$ so that the sum $|PA| + |PB| + |PC|$ is a minimum?

**56.** Solve Exercise 55 when $|CD| = 2$ cm.

**57.** The velocity of a wave of length $L$ in deep water is

$$v = K\sqrt{\frac{L}{C} + \frac{C}{L}}$$

where $K$ and $C$ are known positive constants. What is the length of the wave that gives the minimum velocity?

**58.** A metal storage tank with volume $V$ is to be built in the shape of a right circular cylinder topped by a hemisphere. What dimensions will require the least amount of metal?

**59.** A hockey team's arena seats 15,000. At a ticket price of \$12, average attendance has been 11,000; a market survey indicates that each \$1 reduction in price raises average attendance by 1000. How should the owners set the ticket price to maximize revenue from ticket sales?

**60.** `[GRAPH]` A manufacturer determines that the cost of making $x$ units of a commodity is $C(x) = 1800 + 25x - 0.2x^2 + 0.001x^3$ and the demand function is $p(x) = 48.2 - 0.03x$.
(a) Graph the cost and revenue functions and use the graphs to estimate the production level for maximum profit.
(b) Use calculus to find the production level for maximum profit.
(c) Estimate the production level that minimizes the average cost.

---

## Newton's method (Exercises 61–64)

**61.** Use Newton's method to find the root of the equation $x^5 - x^4 + 3x^2 - 3x - 2 = 0$ in the interval $[1, 2]$ correct to six decimal places.

**62.** Use Newton's method to find all roots of the equation $\sin x = x^2 - 3x + 1$ correct to six decimal places.

**63.** Use Newton's method to find the absolute maximum value of the function $f(t) = \cos t + t - t^2$ correct to eight decimal places.

**64.** Use the guidelines in Section 4.5 to sketch the curve $y = x\sin x$, $0 \le x \le 2\pi$. Use Newton's method when necessary.

---

## Antiderivatives and motion (Exercises 65–77)

**65–72.** Find $f$.

**65.** $f'(x) = \cos x - (1 - x^2)^{-1/2}$

**66.** $f'(x) = 2e^x + \sec x \tan x$

**67.** $f'(x) = \sqrt{x^3} + \sqrt[3]{x^2}$

**68.** $f'(x) = \sinh x + 2\cosh x, \quad f(0) = 2$

**69.** $f'(t) = 2t - 3\sin t, \quad f(0) = 5$

**70.** $f'(u) = \dfrac{u^2 + \sqrt{u}}{u}, \quad f(1) = 3$

**71.** $f''(x) = 1 - 6x + 48x^2, \quad f(0) = 1, \quad f'(0) = 2$

**72.** $f''(x) = 2x^3 + 3x^2 - 4x + 5, \quad f(0) = 2, \quad f(1) = 0$

**73–74.** A particle is moving with the given data. Find the position of the particle.

**73.** $v(t) = 2t - 1/(1 + t^2), \quad s(0) = 1$

**74.** $a(t) = \sin t + 3\cos t, \quad s(0) = 0, \quad v(0) = 2$

**75.** `[GRAPH]` (a) If $f(x) = 0.1e^x + \sin x$, $-4 \le x \le 4$, use a graph of $f$ to sketch a rough graph of the antiderivative $F$ of $f$ that satisfies $F(0) = 0$.
(b) Find an expression for $F(x)$.
(c) Graph $F$ using the expression in part (b). Compare with your sketch in part (a).

**76.** `[GRAPH]` Investigate the family of curves given by

$$f(x) = x^4 + x^3 + cx^2$$

In particular you should determine the transitional value of $c$ at which the number of critical numbers changes and the transitional value at which the number of inflection points changes. Illustrate the various possible shapes with graphs.

**77.** A canister is dropped from a helicopter 500 m above the ground. Its parachute does not open, but it is designed to withstand an impact velocity of 100 m/s. Will it burst?

---

## Further problems (Exercises 78–82)

**78.** In a race along a straight road, car A passed car B twice. Prove that at some time during the race their accelerations were equal. State the assumptions that you make.

**79.** A rectangular beam will be cut from a cylindrical log of radius 10 inches.
(a) Show that the beam of maximal cross-sectional area is a square.
(b) Four rectangular planks will be cut from the four sections of the log that remain after cutting the square beam. Determine the dimensions of the planks that will have maximal cross-sectional area.
(c) Suppose that the strength of a rectangular beam is proportional to the product of its width and the square of its depth. Find the dimensions of the strongest beam that can be cut from the cylindrical log.

> **Figure (Exercise 79) — Cutting beams from a log.** Three cross-sections of the log, each a circle of radius 10. Left: a rectangle of labelled *width* and *depth* inscribed in the circle, with a radius of length 10 drawn from the centre to a corner. Middle: the square beam inscribed in the circle (side $10\sqrt{2}$), with four thin rectangular planks fitted into the four circular segments left above, below and beside it. Right: the same picture used for part (c). The plot redraws the middle picture, with the planks at their optimal size (each about $8.48$ in by $1.99$ in, found numerically; part (b) asks you to derive it).

```plot
{ "title": "Exercise 79 — square beam and four planks in a log of radius 10", "width": 420, "height": 420,
  "xRange": [-11, 11], "yRange": [-11, 11], "xStep": 5, "yStep": 5,
  "curves": [{"param": {"x": "10*cos(t)", "y": "10*sin(t)"}, "t": [0, 6.2832], "color": "#a0702a"}],
  "fills": [{"polygon": [[-7.071,-7.071],[7.071,-7.071],[7.071,7.071],[-7.071,7.071]], "color": "#c2185b", "opacity": 0.15},
            {"polygon": [[-4.24,7.071],[4.24,7.071],[4.24,9.056],[-4.24,9.056]], "color": "#c2185b", "opacity": 0.35},
            {"polygon": [[-4.24,-7.071],[4.24,-7.071],[4.24,-9.056],[-4.24,-9.056]], "color": "#c2185b", "opacity": 0.35},
            {"polygon": [[7.071,-4.24],[9.056,-4.24],[9.056,4.24],[7.071,4.24]], "color": "#c2185b", "opacity": 0.35},
            {"polygon": [[-7.071,-4.24],[-9.056,-4.24],[-9.056,4.24],[-7.071,4.24]], "color": "#c2185b", "opacity": 0.35}],
  "arrows": [{"from": [0, 0], "to": [7.071, 7.071], "label": "10"}] }
```

**80.** A projectile fired with initial velocity $v$ at an angle of inclination $\theta$ from the horizontal follows, neglecting air resistance, the parabola

$$y = (\tan\theta)x - \frac{g}{2v^2\cos^2\theta}x^2 \qquad 0 < \theta < \frac{\pi}{2}$$

(a) Suppose the projectile is fired from the base of a plane inclined at an angle $\alpha$, $\alpha > 0$, from the horizontal, as shown in the figure. Show that the range of the projectile, measured up the slope, is given by

$$R(\theta) = \frac{2v^2\cos\theta\,\sin(\theta - \alpha)}{g\cos^2\alpha}$$

(b) Determine $\theta$ so that $R$ is a maximum.
(c) Suppose the plane is at an angle $\alpha$ *below* the horizontal. Determine the range $R$ in this case, and determine the angle at which the projectile should be fired to maximize $R$.

Here $v$ is the launch speed, $\theta$ the launch angle above the horizontal, $\alpha$ the angle of the slope, $g$ the acceleration due to gravity, and $R$ the distance travelled along the slope.

> **Figure (Exercise 80) — Firing up an inclined plane.** Axes with origin $O$. A line through $O$ at angle $\theta$ to the $x$-axis shows the launch direction; a lower line through $O$ at angle $\alpha$ is the inclined plane. A dashed parabolic arc leaves $O$ along the launch direction and comes down onto the inclined plane; the distance along the plane from $O$ to the landing point is marked $R$. The plot uses $\theta = 55^\circ$, $\alpha = 25^\circ$ and $v^2/g = 1$, for which the landing point is at $x \approx 0.633$.

```plot
{ "title": "Exercise 80 — projectile on an incline (θ = 55°, α = 25°, v²/g = 1)", "width": 460, "height": 320,
  "xRange": [-0.1, 1], "yRange": [-0.1, 0.7],
  "curves": [{"fn": "1.428*x", "domain": [0, 0.45], "color": "#333"},
             {"fn": "0.466*x", "domain": [0, 0.95], "color": "#e08a1e", "label": "plane"},
             {"fn": "1.428*x - x*x/(2*0.329)", "domain": [0, 0.633], "color": "#c2185b"}],
  "points": [{"x": 0.633, "y": 0.295, "label": "landing point"}],
  "annotations": [{"x": 0.12, "y": 0.1, "text": "θ"}, {"x": 0.2, "y": 0.04, "text": "α"},
                  {"x": 0.42, "y": 0.13, "text": "R"}] }
```

**81.** Show that, for $x > 0$,

$$\frac{x}{1 + x^2} < \tan^{-1}x < x$$

**82.** Sketch the graph of a function $f$ such that $f'(x) < 0$ for all $x$, $f''(x) > 0$ for $|x| > 1$, $f''(x) < 0$ for $|x| < 1$, and $\lim_{x \to \pm\infty}[f(x) + x] = 0$.

---

## Study guide

The Review Exercises are a cross-section of the whole chapter. If time is short, do these first:

- **Extreme values: 1, 3, 5.** The Closed Interval Method with a polynomial, a rational function and a trigonometric function; 5 also makes you solve $\cos 2x = -\tfrac12$ on the right interval.
- **l'Hospital's Rule: 9, 12, 13, 14.** One of each type: $\frac00$ needing two applications, $0 \cdot \infty$, $\infty - \infty$ (common denominator first), and an indeterminate power (take logarithms).
- **Reading $f'$: 18.** Exactly the skill tested on exams: signs of $f'$ give increase/decrease, sign changes of $f'$ give extrema, and the slopes of $f'$ give the sign of $f''$. Note the double zero at $x = 2$: no extreme value there.
- **Curve sketching: 22, 23, 30, 33.** Asymptotes, a double root in the denominator, a trigonometric example on a restricted interval, and an exponential with an inflection point.
- **Theory: 45, 46, 47.** Existence plus uniqueness of a root (Intermediate Value Theorem plus Rolle), and two classic uses of the Mean Value Theorem to bound values. These are the proofs that appear on exams.
- **Optimization: 51, 53, 59.** A general distance formula, a geometric triangle-and-circle problem, and a revenue problem whose structure (price times quantity, linear demand) recurs throughout economics and quantitative finance.
- **Newton's method: 61, 63.** 63 is the key idea: to maximize $f$, apply Newton's method to $f'(t) = 0$.
- **Antiderivatives: 70, 72, 74.** Divide before integrating (70); two conditions at different points (72); position from acceleration (74).
- **Stretch: 79, 80, 81.** 80 rewards the identity $2\cos\theta\sin(\theta - \alpha) = \sin(2\theta - \alpha) - \sin\alpha$; 81 is an MVT inequality in disguise.

---

*End of Unit 2 of the Chapter 4 Review, and of Chapter 4. Problems Plus follows.*
