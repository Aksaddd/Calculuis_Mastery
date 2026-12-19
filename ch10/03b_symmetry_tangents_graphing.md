# Section 10.3 — Symmetry, Tangents and Graphing Devices

*Covers pp. 644–647 of the book (PDF pp. 672–675). This unit adds three symmetry tests, the slope formula for polar curves, and computer graphing of polar curves, including the limaçon family. Examples 9–11.*

---

## Symmetry

Symmetry halves (or quarters) the work of sketching. Three tests, each read off from Figure 14:

> **Symmetry rules.**
> (a) If the polar equation is unchanged when $\theta$ is replaced by $-\theta$, the curve is **symmetric about the polar axis** (the $x$-axis).
> (b) If the equation is unchanged when $r$ is replaced by $-r$, or when $\theta$ is replaced by $\theta + \pi$, the curve is **symmetric about the pole**: it looks the same after a $180^\circ$ rotation about the origin.
> (c) If the equation is unchanged when $\theta$ is replaced by $\pi - \theta$, the curve is **symmetric about the vertical line $\theta = \pi/2$** (the $y$-axis).

Here $r$ is the radius and $\theta$ the angle of a point on the curve; each rule says that whenever $(r, \theta)$ is on the curve, so is its mirror image.

> **Figure 14 — The three symmetries.** (a) The points $(r, \theta)$ and $(r, -\theta)$, mirror images in the polar axis. (b) The points $(r, \theta)$ and $(-r, \theta)$, mirror images through the pole. (c) The points $(r, \theta)$ and $(r, \pi - \theta)$, mirror images in the line $\theta = \pi/2$. The three pairs are drawn below on one set of axes in three colours, all with $r = 2$, $\theta = \pi/6$.

```plot
{ "title": "Figure 14 — (a) blue: polar axis; (b) red: pole; (c) green: line θ = π/2", "width": 440, "height": 400, "xRange": [-2.5, 2.5], "yRange": [-2, 2],
  "xStep": 1, "yStep": 1,
  "arrows": [{"from": [0, 0], "to": [1.732, 1], "color": "#555"},
             {"from": [0, 0], "to": [1.732, -1], "color": "#1f6fb2"},
             {"from": [0, 0], "to": [-1.732, -1], "color": "#24603a"},
             {"from": [0, 0], "to": [-1.732, 1], "color": "#2e8b57"}],
  "points": [{"x": 1.732, "y": 1, "label": "(r, θ)"}, {"x": 1.732, "y": -1, "label": "(r, −θ)"},
             {"x": -1.732, "y": -1, "label": "(−r, θ)"}, {"x": -1.732, "y": 1, "label": "(r, π − θ)"}] }
```

**Checking the examples.**
- $r = 2\cos\theta$ (Example 6) and $r = \cos 2\theta$ (Example 8) are symmetric about the polar axis because cosine is even: $\cos(-\theta) = \cos\theta$.
- $r = 1 + \sin\theta$ (Example 7) and $r = \cos 2\theta$ are symmetric about $\theta = \pi/2$ because $\sin(\pi - \theta) = \sin\theta$ and $\cos 2(\pi - \theta) = \cos(2\pi - 2\theta) = \cos 2\theta$.
- The four-leaved rose is also symmetric about the pole ($\cos 2(\theta + \pi) = \cos 2\theta$).

You could have exploited this in Example 6: plot only $0 \le \theta \le \pi/2$ and reflect in the polar axis to complete the circle.

**Caution.** These tests are *sufficient*, not necessary. Because each point has many polar names, a curve can be symmetric even if the equation fails a test literally. (The rose $r = \sin 2\theta$ fails test (a) as written, yet it is symmetric about the $x$-axis; replacing $(r,\theta)$ by $(-r, \pi-\theta)$ exposes it.) If a test fails, don't conclude "not symmetric" without checking the picture.

## Tangents to polar curves

To find tangent lines, treat $\theta$ as a parameter and write the curve $r = f(\theta)$ parametrically:

$$x = r\cos\theta = f(\theta)\cos\theta, \qquad y = r\sin\theta = f(\theta)\sin\theta.$$

Apply the slope formula for parametric curves (Equation 10.2.2) and the Product Rule:

> **Equation 3 (slope of a polar curve).**
> $$\frac{dy}{dx} = \frac{\dfrac{dy}{d\theta}}{\dfrac{dx}{d\theta}} = \frac{\dfrac{dr}{d\theta}\sin\theta + r\cos\theta}{\dfrac{dr}{d\theta}\cos\theta - r\sin\theta}$$
> Here $r = f(\theta)$ is the polar equation, $dr/d\theta = f'(\theta)$ is its derivative, $\theta$ is the parameter (polar angle), and $dy/dx$ is the ordinary slope of the tangent line in the $xy$-plane.

**Warning.** $dr/d\theta$ is *not* the slope of the curve. It measures how fast the distance from the pole changes as you turn; the slope $dy/dx$ needs the full Equation 3.

- **Horizontal tangents:** where $dy/d\theta = 0$, provided $dx/d\theta \ne 0$.
- **Vertical tangents:** where $dx/d\theta = 0$, provided $dy/d\theta \ne 0$.
- If both vanish, the formula is $0/0$ and you must investigate with a limit (see Example 9(b)).

**Tangents at the pole.** If the curve passes through the pole, then $r = 0$ there and Equation 3 collapses to

$$\frac{dy}{dx} = \tan\theta \qquad \text{if } \frac{dr}{d\theta} \ne 0.$$

Here $\theta$ is the angle at which the curve reaches the pole. In words: the curve enters the pole along the ray $\theta$ itself. For instance, $r = \cos 2\theta = 0$ when $\theta = \pi/4$ or $3\pi/4$, so the lines $\theta = \pi/4$ and $\theta = 3\pi/4$ (that is, $y = x$ and $y = -x$) are tangent to the four-leaved rose at the origin. You can see this in Figure 13: each petal leaves the pole hugging those diagonals.

### Example 9 — Tangents to the cardioid

(a) For the cardioid $r = 1 + \sin\theta$ of Example 7, find the slope of the tangent line at $\theta = \pi/3$.
(b) Find the points on the cardioid where the tangent line is horizontal or vertical.

*Solution.* Here $dr/d\theta = \cos\theta$. Equation 3 gives

$$\frac{dy}{dx} = \frac{\cos\theta\sin\theta + (1 + \sin\theta)\cos\theta}{\cos\theta\cos\theta - (1 + \sin\theta)\sin\theta} = \frac{\cos\theta\,(1 + 2\sin\theta)}{1 - 2\sin^2\theta - \sin\theta} = \frac{\cos\theta\,(1 + 2\sin\theta)}{(1 + \sin\theta)(1 - 2\sin\theta)}.$$

(Numerator: factor out $\cos\theta$. Denominator: $\cos^2\theta = 1 - \sin^2\theta$, then $1 - \sin\theta - 2\sin^2\theta$ factors like $1 - u - 2u^2 = (1+u)(1-2u)$ with $u = \sin\theta$.)

(a) At $\theta = \pi/3$, $\cos\theta = \tfrac12$ and $\sin\theta = \tfrac{\sqrt3}{2}$:

$$\left.\frac{dy}{dx}\right|_{\theta = \pi/3} = \frac{\tfrac12(1 + \sqrt3)}{\left(1 + \tfrac{\sqrt3}{2}\right)(1 - \sqrt3)} = \frac{1 + \sqrt3}{(2 + \sqrt3)(1 - \sqrt3)} = \frac{1 + \sqrt3}{-1 - \sqrt3} = -1.$$

(The middle step multiplies top and bottom by 2; then $(2+\sqrt3)(1-\sqrt3) = 2 - 2\sqrt3 + \sqrt3 - 3 = -1-\sqrt3$.)

(b) Set each factor to zero, for $0 \le \theta < 2\pi$:

$$\frac{dy}{d\theta} = \cos\theta\,(1 + 2\sin\theta) = 0 \quad\text{when}\quad \theta = \frac{\pi}{2},\ \frac{3\pi}{2},\ \frac{7\pi}{6},\ \frac{11\pi}{6},$$

$$\frac{dx}{d\theta} = (1 + \sin\theta)(1 - 2\sin\theta) = 0 \quad\text{when}\quad \theta = \frac{3\pi}{2},\ \frac{\pi}{6},\ \frac{5\pi}{6}.$$

So there are **horizontal tangents** at $(2, \pi/2)$, $(\tfrac12, 7\pi/6)$, $(\tfrac12, 11\pi/6)$, and **vertical tangents** at $(\tfrac32, \pi/6)$ and $(\tfrac32, 5\pi/6)$.

At $\theta = 3\pi/2$ both derivatives vanish, so we take a limit, using l'Hospital's Rule on the factor that is $0/0$:

$$\lim_{\theta \to (3\pi/2)^-} \frac{dy}{dx} = \left(\lim_{\theta \to (3\pi/2)^-} \frac{1 + 2\sin\theta}{1 - 2\sin\theta}\right)\left(\lim_{\theta \to (3\pi/2)^-} \frac{\cos\theta}{1 + \sin\theta}\right) = -\frac13 \lim_{\theta \to (3\pi/2)^-} \frac{\cos\theta}{1 + \sin\theta}$$

$$= -\frac13 \lim_{\theta \to (3\pi/2)^-} \frac{-\sin\theta}{\cos\theta} = \frac13\lim_{\theta \to (3\pi/2)^-}\tan\theta = \infty.$$

(Just below $3\pi/2$ we are in the third quadrant, where $\tan\theta > 0$ and grows without bound.) By symmetry, the limit from the right is $-\infty$. Hence the cardioid has a **vertical tangent at the pole**: its cusp points straight down into the origin.

> **Figure 15 — Tangent lines for $r = 1 + \sin\theta$.** The cardioid with: a horizontal tangent at the top point $(2, \pi/2)$; horizontal tangents at the two lowest points $(\tfrac12, 7\pi/6)$ and $(\tfrac12, 11\pi/6)$; vertical tangents at the widest points $(\tfrac32, \pi/6)$ and $(\tfrac32, 5\pi/6)$; the tangent of slope $m = -1$ at $(1 + \sqrt3/2, \pi/3)$; and the vertical tangent at the pole $(0, 0)$.

```plot
{ "title": "Figure 15 — Tangent lines for r = 1 + sin θ", "width": 460, "height": 460, "xRange": [-2, 2], "yRange": [-1, 2.6],
  "xStep": 0.5, "yStep": 0.5,
  "curves": [{"polar": "1 + sin(t)", "t": [0, 6.2832]},
             {"fn": "-x + 2.549", "domain": [0.3, 1.6], "color": "#24603a", "label": "m = −1"},
             {"fn": "2", "domain": [-0.7, 0.7], "color": "#2e8b57"},
             {"fn": "-0.25", "domain": [-0.85, -0.05], "color": "#2e8b57"},
             {"fn": "-0.25", "domain": [0.05, 0.85], "color": "#2e8b57"}],
  "lines": [{"type": "vertical", "x": 1.299, "color": "#8a4fbf", "dash": "4 4"},
            {"type": "vertical", "x": -1.299, "color": "#8a4fbf", "dash": "4 4"},
            {"type": "vertical", "x": 0, "color": "#8a4fbf", "dash": "4 4"}],
  "points": [{"x": 0, "y": 2, "label": "(2, π/2)"}, {"x": 0.933, "y": 1.616, "label": "(1 + √3/2, π/3)"},
             {"x": 1.299, "y": 0.75, "label": "(3/2, π/6)"}, {"x": -1.299, "y": 0.75, "label": "(3/2, 5π/6)"},
             {"x": -0.433, "y": -0.25, "label": "(1/2, 7π/6)"}, {"x": 0.433, "y": -0.25, "label": "(1/2, 11π/6)"},
             {"x": 0, "y": 0, "label": "(0, 0)"}] }
```

> **Note.** You don't have to memorise Equation 3: you can always redo its derivation. In Example 9, write
> $$x = r\cos\theta = (1 + \sin\theta)\cos\theta = \cos\theta + \tfrac12\sin 2\theta, \qquad y = r\sin\theta = (1 + \sin\theta)\sin\theta = \sin\theta + \sin^2\theta.$$
> Then
> $$\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta} = \frac{\cos\theta + 2\sin\theta\cos\theta}{-\sin\theta + \cos 2\theta} = \frac{\cos\theta + \sin 2\theta}{-\sin\theta + \cos 2\theta},$$
> which is the same expression as before (use $\cos 2\theta = 1 - 2\sin^2\theta$ in the denominator).

**Why this matters later.** Equation 3 is the polar version of "slope = rise over run." The same idea (convert to $x(\theta), y(\theta)$ and use parametric calculus) gives polar arc length in Section 10.4 and, in multivariable calculus, the polar change of variables in double integrals (Section 15.4), where the factor $r$ in $dA = r\,dr\,d\theta$ comes from the same geometry.

## Graphing polar curves with graphing devices

Hand sketching works for simple curves; for something like Figures 16 and 17 you need a computer.

> **Figure 16 — $r = \sin^2(2.4\theta) + \cos^4(2.4\theta)$.** A computer plot in the window $[-1, 1]$ by $[-1, 1]$: an intricate, flower-like pattern of many overlapping lobes, all lying between the circles of radius about 0.75 and 1.

```plot
{ "title": "Figure 16 — r = sin²(2.4θ) + cos⁴(2.4θ)", "width": 420, "height": 420, "xRange": [-1.1, 1.1], "yRange": [-1.1, 1.1],
  "xStep": 0.5, "yStep": 0.5,
  "curves": [{"polar": "sin(2.4*t)^2 + cos(2.4*t)^4", "t": [0, 31.416]}] }
```

> **Figure 17 — $r = \sin^2(1.2\theta) + \cos^3(6\theta)$.** A computer plot in the window $[-1.9, 1.9]$ by $[-1.7, 1.7]$: a dense, lacy figure of many loops of differing sizes around the pole.

```plot
{ "title": "Figure 17 — r = sin²(1.2θ) + cos³(6θ)", "width": 440, "height": 400, "xRange": [-1.9, 1.9], "yRange": [-1.7, 1.7],
  "xStep": 0.5, "yStep": 0.5,
  "curves": [{"polar": "sin(1.2*t)^2 + cos(6*t)^3", "t": [0, 31.416]}] }
```

Some calculators graph polar equations directly. Others only understand parametric equations, in which case you convert $r = f(\theta)$ to

$$x = r\cos\theta = f(\theta)\cos\theta, \qquad y = r\sin\theta = f(\theta)\sin\theta,$$

where $\theta$ is the parameter (many machines insist on calling it $t$).

### Example 10 — A rose with a fractional frequency

Graph the curve $r = \sin(8\theta/5)$.

*Solution.* Suppose the device has no polar mode. The parametric equations are

$$x = r\cos\theta = \sin(8\theta/5)\cos\theta, \qquad y = r\sin\theta = \sin(8\theta/5)\sin\theta.$$

Either way, the real question is **what interval of $\theta$ draws the whole curve**: how many full turns are needed before the curve repeats? If it takes $n$ turns, then

$$\sin\frac{8(\theta + 2n\pi)}{5} = \sin\left(\frac{8\theta}{5} + \frac{16n\pi}{5}\right) = \sin\frac{8\theta}{5},$$

so $16n\pi/5$ must be an even multiple of $\pi$, i.e. $16n/5$ must be an even integer. The smallest such $n$ is $n = 5$ (giving $16$). So the whole curve appears for $0 \le \theta \le 10\pi$. Switching to $t$,

$$x = \sin(8t/5)\cos t, \qquad y = \sin(8t/5)\sin t, \qquad 0 \le t \le 10\pi.$$

The result (Figure 18) is a rose with 16 loops.

**Practical lesson.** With $r = \sin(p\theta/q)$ in lowest terms, the curve closes up after $\theta$ has run over a multiple of $2\pi$ that also makes $p\theta/q$ a multiple of $2\pi$; with too short an interval you see only a fragment and might misidentify the curve. Exercises 71–76 drill exactly this.

> **Figure 18 — $r = \sin(8\theta/5)$, $0 \le \theta \le 10\pi$.** A 16-looped rose filling the square $[-1, 1] \times [-1, 1]$, its overlapping petals producing a lattice of lens-shaped regions.

```plot
{ "title": "Figure 18 — r = sin(8θ/5)", "width": 420, "height": 420, "xRange": [-1.1, 1.1], "yRange": [-1.1, 1.1],
  "xStep": 0.5, "yStep": 0.5,
  "curves": [{"polar": "sin(8*t/5)", "t": [0, 31.416]}] }
```

### Example 11 — The family of limaçons

Investigate the family $r = 1 + c\sin\theta$. How does the shape depend on $c$? (These are **limaçons**, from the French for snail, a shape some members resemble.)

*Solution.* Look at computer graphs for many values of $c$ (Figure 19).

- $c > 1$: there is an **inner loop**, which shrinks as $c$ decreases toward 1.
- $c = 1$: the loop vanishes and the curve is the cardioid of Example 7.
- $\tfrac12 < c < 1$: the cardioid's cusp is smoothed into a **dimple**.
- $0 < c \le \tfrac12$: the limaçon is **oval**, becoming more circular as $c \to 0$.
- $c = 0$: the circle $r = 1$.

For negative $c$ the same shapes return in reverse order. In fact the curve for $-c$ is the reflection in the horizontal axis of the curve for $c$ (replacing $\theta$ by $-\theta$ changes $\sin\theta$ into $-\sin\theta$). Exercise 55 asks you to prove the thresholds $|c| = 1$ and $c = \tfrac12$ analytically.

**Where the thresholds come from (a preview of Exercise 55).** An inner loop needs $r$ to become negative, i.e. $1 + c\sin\theta < 0$ for some $\theta$, which is possible exactly when $|c| > 1$. The dimple is about curvature at the bottom of the curve, and it disappears precisely at $c = \tfrac12$.

> **Figure 19 — Members of the family of limaçons $r = 1 + c\sin\theta$.** Twelve small panels with axes: $c = 2.5$ (large curve with a sizeable inner loop), $c = 1.7$ (smaller inner loop), $c = 1$ (cardioid, cusp at the pole pointing down), $c = 0.7$ (dimple at the bottom), $c = 0.5$ (oval, flattened at the bottom), $c = 0.2$ (nearly a circle), $c = 0$ (unit circle), then $c = -0.2, -0.5, -0.8, -1$ and $c = -2$, the reflections of the positive cases in the horizontal axis. Drawn below as two overlays.

```plot
{ "title": "Figure 19 (positive c) — r = 1 + c sin θ for c = 2.5, 1.7, 1, 0.7, 0.5, 0.2, 0", "width": 480, "height": 500, "xRange": [-2.6, 2.6], "yRange": [-1, 3.8],
  "xStep": 1, "yStep": 1,
  "curves": [{"polar": "1 + 2.5*sin(t)", "t": [0, 6.2832], "label": "c = 2.5"},
             {"polar": "1 + 1.7*sin(t)", "t": [0, 6.2832], "label": "c = 1.7"},
             {"polar": "1 + sin(t)", "t": [0, 6.2832], "label": "c = 1"},
             {"polar": "1 + 0.7*sin(t)", "t": [0, 6.2832], "label": "c = 0.7"},
             {"polar": "1 + 0.5*sin(t)", "t": [0, 6.2832], "label": "c = 0.5"},
             {"polar": "1 + 0.2*sin(t)", "t": [0, 6.2832], "label": "c = 0.2"},
             {"polar": "1", "t": [0, 6.2832], "label": "c = 0"}] }
```

```plot
{ "title": "Figure 19 (negative c) — r = 1 + c sin θ for c = −0.2, −0.5, −0.8, −1, −2", "width": 480, "height": 480, "xRange": [-2.2, 2.2], "yRange": [-3.3, 1.2],
  "xStep": 1, "yStep": 1,
  "curves": [{"polar": "1 - 0.2*sin(t)", "t": [0, 6.2832], "label": "c = −0.2"},
             {"polar": "1 - 0.5*sin(t)", "t": [0, 6.2832], "label": "c = −0.5"},
             {"polar": "1 - 0.8*sin(t)", "t": [0, 6.2832], "label": "c = −0.8"},
             {"polar": "1 - sin(t)", "t": [0, 6.2832], "label": "c = −1"},
             {"polar": "1 - 2*sin(t)", "t": [0, 6.2832], "label": "c = −2"}] }
```

**Exploring a family this way** (fix the form, vary a parameter, look for the values where the qualitative shape changes) is a habit worth building. The same instinct is what you use when studying how a model's behaviour changes as a parameter crosses a critical value, e.g. bifurcations in differential equations (Chapter 9) or regime changes in a quantitative model.

---

*End of Unit 2 of Section 10.3. Unit 3 is the exercise set, Exercises 1–84.*
