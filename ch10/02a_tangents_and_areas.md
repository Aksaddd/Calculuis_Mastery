# Section 10.2 — Calculus with Parametric Curves: Tangents and Areas

*Covers pp. 630–633 of the book (PDF pp. 658–661). This unit brings derivatives and integrals to curves given by $x = f(t)$, $y = g(t)$: slopes of tangents, second derivatives and concavity, and areas under a parametric curve. Examples 1–3.*

---

Section 10.1 was about *describing* curves with a parameter. Now the question is what calculus can do with them. Stewart lists four jobs: tangents, area, arc length and surface area. The first two are in this unit; the other two are in Unit 2.

The guiding idea for the whole section is simple: **every formula you already know for $y = F(x)$ still works, once you rewrite $dx$ and $dy$ in terms of $dt$.** The Chain Rule and the Substitution Rule do all the work.

## Tangents

### Where the slope formula comes from

Suppose the curve $x = f(t)$, $y = g(t)$ can also be written as $y = F(x)$ (Exercise 67 says when this is possible: roughly, when $x$ keeps moving in one direction). Substitute the parametric equations into $y = F(x)$:

$$g(t) = F(f(t)).$$

If $g$, $F$ and $f$ are all differentiable, differentiating both sides with respect to $t$ using the Chain Rule gives

$$g'(t) = F'(f(t))\,f'(t) = F'(x)\,f'(t).$$

Now divide by $f'(t)$, which you may do as long as it is not zero.

> **Formula (1).** If $f'(t) \neq 0$, then
> $$F'(x) = \frac{g'(t)}{f'(t)}$$
> Here $x = f(t)$ and $y = g(t)$ are the parametric equations, $t$ is the parameter, $F'(x)$ is the slope of the curve at the point $(x, y)$, and $g'(t)$, $f'(t)$ are the derivatives of the two coordinate functions with respect to $t$.

Because $F'(x)$ is the slope of the tangent line, Formula 1 gives tangent slopes **without eliminating the parameter**. That matters a lot, since for most interesting parametric curves (cycloids, loops, curves that cross themselves) you could not eliminate $t$ even if you wanted to.

In Leibniz notation the same statement is easy to remember, because it looks like cancelling $dt$:

> **Formula (2).**
> $$\frac{dy}{dx} = \frac{\;\dfrac{dy}{dt}\;}{\;\dfrac{dx}{dt}\;} \qquad \text{if } \frac{dx}{dt} \neq 0$$
> $\dfrac{dy}{dx}$ is the slope of the tangent line; $\dfrac{dy}{dt}$ is how fast $y$ changes as the parameter $t$ increases; $\dfrac{dx}{dt}$ is how fast $x$ changes.

> **Note (margin).** If you picture a particle tracing the curve, $dy/dt$ and $dx/dt$ are its vertical and horizontal velocities. Formula 2 says the slope of the path is just the ratio of the two velocities. A particle that rises 3 m/s while moving right at 1 m/s is moving along a line of slope 3.

### Horizontal and vertical tangents

Formula 2 tells you at a glance where the tangent is flat or vertical:

- **Horizontal tangent:** $dy/dt = 0$ while $dx/dt \neq 0$ (the numerator vanishes).
- **Vertical tangent:** $dx/dt = 0$ while $dy/dt \neq 0$ (the denominator vanishes).

This is the parametric version of finding critical points, and it is the main tool for sketching a parametric curve by hand.

**Trap.** If $dx/dt$ and $dy/dt$ are *both* zero at some $t$, Formula 2 gives $0/0$ and tells you nothing. The particle has momentarily stopped, and the curve may have a cusp, a vertical tangent, or a horizontal tangent there. You have to investigate with a limit, as in Example 2(b).

### The second derivative

Chapter 4 showed that $d^2y/dx^2$ controls concavity. To get it for a parametric curve, apply Formula 2 again with $y$ replaced by the function $dy/dx$ (itself a function of $t$):

> $$\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right) = \frac{\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)}{\dfrac{dx}{dt}}$$
> In words: differentiate the slope $dy/dx$ with respect to $t$, then divide by $dx/dt$.

> **Note (margin).** It is **not** true that $\dfrac{d^2y}{dx^2} = \dfrac{d^2y/dt^2}{d^2x/dt^2}$. That "cancel the $dt^2$" shortcut is the most common error in this section. Always differentiate $dy/dx$ with respect to $t$ and divide by $dx/dt$ once more.

### Example 1 — A curve that crosses itself

A curve $C$ is given by $x = t^2$, $y = t^3 - 3t$.

(a) Show that $C$ has two tangents at $(3, 0)$ and find their equations.
(b) Find the points on $C$ where the tangent is horizontal or vertical.
(c) Find where $C$ is concave upward and where it is concave downward.
(d) Sketch $C$.

*Solution.*

(a) First find which values of $t$ give the point $(3, 0)$. Factor $y$:

$$y = t^3 - 3t = t(t^2 - 3),$$

which is $0$ when $t = 0$ or $t = \pm\sqrt{3}$. At $t = 0$ we get $(0,0)$; at $t = \pm\sqrt3$ we get $x = 3$. So the point $(3,0)$ is reached at **two** parameter values, $t = \sqrt3$ and $t = -\sqrt3$: the curve passes through it twice, i.e. it crosses itself there. Each pass has its own tangent line.

The slope at a general $t$ is

$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{3t^2 - 3}{2t} = \frac{3}{2}\left(t - \frac{1}{t}\right).$$

At $t = \pm\sqrt3$ the numerator is $3\cdot 3 - 3 = 6$ and the denominator is $\pm 2\sqrt3$, so

$$\frac{dy}{dx} = \frac{6}{\pm 2\sqrt3} = \pm\sqrt3.$$

The two tangent lines through $(3,0)$ are therefore

$$y = \sqrt3\,(x - 3) \qquad\text{and}\qquad y = -\sqrt3\,(x - 3).$$

(b) *Horizontal tangents:* we need $dy/dt = 3t^2 - 3 = 0$ with $dx/dt = 2t \neq 0$. That gives $t^2 = 1$, so $t = \pm1$ (and $2t = \pm2 \neq 0$, good). At $t = -1$: $x = 1$, $y = -1 + 3 = 2$, the point $(1, 2)$. At $t = 1$: $x = 1$, $y = 1 - 3 = -2$, the point $(1, -2)$.

*Vertical tangents:* we need $dx/dt = 2t = 0$, so $t = 0$, and there $dy/dt = -3 \neq 0$, so the tangent really is vertical. The point is $(0, 0)$.

(c) Differentiate the slope with respect to $t$ and divide by $dx/dt$:

$$\frac{d^2y}{dx^2} = \frac{\dfrac{d}{dt}\left[\dfrac32\left(t - \dfrac1t\right)\right]}{2t} = \frac{\dfrac32\left(1 + \dfrac{1}{t^2}\right)}{2t} = \frac{3(t^2 + 1)}{4t^3}.$$

The numerator $3(t^2+1)$ is always positive, so the sign is the sign of $t^3$, i.e. of $t$. The curve is **concave upward for $t > 0$** and **concave downward for $t < 0$**.

(d) Put the pieces together: as $t$ runs from $-\infty$ to $\infty$, $x = t^2$ comes in from the right, reaches $0$ at $t = 0$ and goes back out. For $t<0$ the curve is concave down and passes the high point $(1,2)$; for $t>0$ it is concave up and passes the low point $(1,-2)$. The two branches meet at $(3, 0)$ with slopes $\pm\sqrt3$, forming a loop between $x = 0$ and $x = 3$.

> **Figure 1 — The curve x = t², y = t³ − 3t.** The curve opens to the right and has a loop for $0 \le x \le 3$. It has a vertical tangent at the origin, a horizontal tangent at $(1, 2)$ (where $t = -1$) and at $(1, -2)$ (where $t = 1$), and it crosses itself at $(3, 0)$. The two tangent lines there, $y = \sqrt3(x-3)$ and $y = -\sqrt3(x-3)$, are drawn as dashed lines.

```plot
{ "title": "Figure 1 — x = t², y = t³ − 3t", "width": 460, "height": 360, "xRange": [-1, 5], "yRange": [-4, 4], "xStep": 1, "yStep": 1,
  "curves": [
    {"param": {"x": "t*t", "y": "t*t*t - 3*t"}, "t": [-2.2, 2.2], "color": "#1f6fb2", "width": 2, "arrow": true},
    {"fn": "sqrt(3)*(x - 3)", "domain": [0.8, 5], "color": "#24603a", "dash": "5 4", "width": 1.4},
    {"fn": "-sqrt(3)*(x - 3)", "domain": [0.8, 5], "color": "#24603a", "dash": "5 4", "width": 1.4}
  ],
  "points": [
    {"x": 1, "y": 2, "label": "(1, 2), t = −1"},
    {"x": 1, "y": -2, "label": "(1, −2), t = 1"},
    {"x": 3, "y": 0, "label": "(3, 0)"},
    {"x": 0, "y": 0}
  ],
  "annotations": [
    {"x": 3.6, "y": 3.2, "text": "y = √3(x − 3)", "color": "#24603a"},
    {"x": 3.6, "y": -3.2, "text": "y = −√3(x − 3)", "color": "#24603a"}
  ] }
```

**Why this example matters.** A function $y = F(x)$ can never have two tangent lines at one point, and it can never cross itself. Parametric curves can, and the only reliable way to see it is to ask *which values of $t$* land on the point. Build that habit: whenever you are asked for "the tangent at a point", first solve for all $t$ that produce that point.

### Example 2 — Tangents to the cycloid

(a) Find the tangent to the cycloid $x = r(\theta - \sin\theta)$, $y = r(1 - \cos\theta)$ at the point where $\theta = \pi/3$. (The cycloid is the path of a point on the rim of a rolling wheel of radius $r$; see Example 7 in Section 10.1.)
(b) Where is the tangent horizontal? Where is it vertical?

*Solution.*

(a) Here the parameter is $\theta$, so Formula 2 reads $dy/dx = (dy/d\theta)/(dx/d\theta)$:

$$\frac{dy}{dx} = \frac{r\sin\theta}{r(1 - \cos\theta)} = \frac{\sin\theta}{1 - \cos\theta}.$$

At $\theta = \pi/3$, the point is

$$x = r\left(\frac{\pi}{3} - \sin\frac{\pi}{3}\right) = r\left(\frac{\pi}{3} - \frac{\sqrt3}{2}\right), \qquad y = r\left(1 - \cos\frac\pi3\right) = \frac r2,$$

and the slope is

$$\frac{dy}{dx} = \frac{\sin(\pi/3)}{1 - \cos(\pi/3)} = \frac{\sqrt3/2}{1 - \tfrac12} = \sqrt3.$$

Point-slope form gives the tangent line

$$y - \frac r2 = \sqrt3\left(x - \frac{r\pi}{3} + \frac{r\sqrt3}{2}\right), \qquad\text{equivalently}\qquad \sqrt3\,x - y = r\left(\frac{\pi}{\sqrt3} - 2\right).$$

(To check the second form, expand: $\sqrt3 x - y = \sqrt3\cdot\frac{r\pi}{3} - \frac{3r}{2} - \frac r2 = \frac{r\pi}{\sqrt3} - 2r$.)

> **Figure 2 — The cycloid and its tangent at θ = π/3.** The cycloid is drawn with $r = 1$ for $-2\pi \le x \le 6\pi$: a row of arches touching the $x$-axis at $x = 0, 2\pi r, 4\pi r, \dots$ and reaching height $2r$ at their tops $(-\pi r, 2r)$, $(\pi r, 2r)$, $(3\pi r, 2r)$, $(5\pi r, 2r)$. The tangent line at the point where $\theta = \pi/3$ (on the rising side of the first arch) is drawn in red.

```plot
{ "title": "Figure 2 — Cycloid (r = 1) with tangent at θ = π/3", "width": 560, "height": 260, "xRange": [-4, 19], "yRange": [-0.5, 3], "xStep": 3.1416, "yStep": 1,
  "curves": [
    {"param": {"x": "t - sin(t)", "y": "1 - cos(t)"}, "t": [-6.2832, 18.85], "color": "#1f6fb2", "width": 2},
    {"fn": "sqrt(3)*(x - (PI/3 - sqrt(3)/2)) + 0.5", "domain": [-0.6, 1.6], "color": "#24603a", "width": 1.6}
  ],
  "points": [
    {"x": 0.1812, "y": 0.5, "label": "θ = π/3"},
    {"x": -3.1416, "y": 2, "label": "(−πr, 2r)"},
    {"x": 3.1416, "y": 2, "label": "(πr, 2r)"},
    {"x": 9.4248, "y": 2, "label": "(3πr, 2r)"},
    {"x": 15.708, "y": 2, "label": "(5πr, 2r)"}
  ],
  "annotations": [
    {"x": 6.2832, "y": -0.3, "text": "2πr"},
    {"x": 12.566, "y": -0.3, "text": "4πr"}
  ] }
```

(b) *Horizontal tangents.* We need $dy/d\theta = r\sin\theta = 0$ while $dx/d\theta = r(1 - \cos\theta) \neq 0$. Now $\sin\theta = 0$ at every multiple of $\pi$, but $1 - \cos\theta = 0$ at the even multiples. So the tangent is horizontal exactly when $\theta = (2n-1)\pi$ for an integer $n$, at the points $\big((2n-1)\pi r,\ 2r\big)$: the tops of the arches. That is what you would expect.

*Vertical tangents.* At $\theta = 2n\pi$ both derivatives are zero, so Formula 2 is $0/0$ and gives no answer. These are the points where the rim touches the ground; the graph suggests the arches come down vertically. Confirm with l'Hospital's Rule (the quotient is $0/0$ in the limit):

$$\lim_{\theta \to 2n\pi^+} \frac{dy}{dx} = \lim_{\theta \to 2n\pi^+} \frac{\sin\theta}{1 - \cos\theta} = \lim_{\theta \to 2n\pi^+}\frac{\cos\theta}{\sin\theta} = \infty,$$

because near $2n\pi$ from the right, $\cos\theta \approx 1$ and $\sin\theta$ is a small positive number. The same computation from the left gives $-\infty$. The slopes blow up on both sides, so the tangent is vertical when $\theta = 2n\pi$, i.e. at $x = 2n\pi r$. Geometrically these points are **cusps**: the curve arrives going straight down and leaves going straight up.

**Physics link.** At the cusps the velocity $(dx/d\theta, dy/d\theta)$ is exactly zero: the point of a wheel touching the road is momentarily at rest, even though the car is moving. Both $0/0$ and the cusp come from the particle stopping.

---

## Areas

For a curve $y = F(x) \ge 0$ the area under it from $a$ to $b$ is $A = \int_a^b F(x)\,dx$. If the same curve is traced exactly once by $x = f(t)$, $y = g(t)$, $\alpha \le t \le \beta$, substitute $y = g(t)$ and $dx = f'(t)\,dt$ (the Substitution Rule for definite integrals):

> **Area under a parametric curve.**
> $$A = \int_a^b y\,dx = \int_\alpha^\beta g(t)\,f'(t)\,dt \qquad\left[\text{or } \int_\beta^\alpha g(t)\,f'(t)\,dt\right]$$
> $A$ is the area between the curve and the $x$-axis over $a \le x \le b$; $y = g(t)$ is the height of the curve; $dx = f'(t)\,dt$ is the width element rewritten in terms of the parameter; $\alpha$ and $\beta$ are the parameter values at the ends of the curve.

> **Note (margin).** The $t$-limits come from the Substitution Rule as usual: when $x = a$, $t$ is either $\alpha$ or $\beta$; when $x = b$, $t$ is the other one. If the curve is traced from right to left as $t$ increases, $f'(t) < 0$ and you must use the second version (limits reversed), otherwise you get a negative number. A quick sanity check: the area of a region above the axis must come out positive.

### Example 3 — The area under one arch of the cycloid

Find the area under one arch of the cycloid $x = r(\theta - \sin\theta)$, $y = r(1 - \cos\theta)$.

*Solution.* One arch corresponds to $0 \le \theta \le 2\pi$, running from $x = 0$ to $x = 2\pi r$ left to right. Use $y = r(1 - \cos\theta)$ and $dx = r(1 - \cos\theta)\,d\theta$:

$$A = \int_0^{2\pi r} y\,dx = \int_0^{2\pi} r(1 - \cos\theta)\cdot r(1 - \cos\theta)\,d\theta = r^2\int_0^{2\pi}(1 - \cos\theta)^2\,d\theta.$$

Expand the square:

$$A = r^2\int_0^{2\pi}\left(1 - 2\cos\theta + \cos^2\theta\right)d\theta.$$

The $\cos^2\theta$ term needs the half-angle identity $\cos^2\theta = \tfrac12(1 + \cos 2\theta)$:

$$A = r^2\int_0^{2\pi}\left[1 - 2\cos\theta + \tfrac12(1 + \cos2\theta)\right]d\theta = r^2\Big[\tfrac32\theta - 2\sin\theta + \tfrac14\sin2\theta\Big]_0^{2\pi}.$$

Every sine vanishes at $0$ and $2\pi$, so

$$A = r^2\left(\tfrac32\cdot 2\pi\right) = 3\pi r^2.$$

> **Figure 3 — One arch of the cycloid.** The arch $x = r(\theta - \sin\theta)$, $y = r(1-\cos\theta)$, $0 \le \theta \le 2\pi$, drawn with $r = 1$; it starts at the origin, rises to height $2r$ at $x = \pi r$ and returns to the axis at $x = 2\pi r$. The region between the arch and the $x$-axis is shaded.

```plot
{ "title": "Figure 3 — Area under one arch (r = 1)", "width": 460, "height": 240, "xRange": [-0.5, 7], "yRange": [-0.3, 2.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0,0],[0.001,0.012],[0.005,0.049],[0.017,0.109],[0.041,0.191],[0.078,0.293],[0.133,0.412],[0.209,0.546],[0.306,0.691],[0.426,0.844],[0.571,1],[0.74,1.156],[0.934,1.309],[1.151,1.454],[1.39,1.588],[1.649,1.707],[1.925,1.809],[2.216,1.891],[2.518,1.951],[2.828,1.988],[3.142,2],[3.455,1.988],[3.765,1.951],[4.067,1.891],[4.358,1.809],[4.634,1.707],[4.893,1.588],[5.132,1.454],[5.349,1.309],[5.543,1.156],[5.712,1],[5.857,0.844],[5.978,0.691],[6.075,0.546],[6.15,0.412],[6.205,0.293],[6.243,0.191],[6.266,0.109],[6.278,0.049],[6.283,0.012],[6.283,0]]}],
  "curves": [{"param": {"x": "t - sin(t)", "y": "1 - cos(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 2}],
  "annotations": [{"x": 3.14, "y": 0.8, "text": "A = 3πr²"}, {"x": 6.28, "y": -0.2, "text": "2πr"}] }
```

> **Note (margin).** The answer is three times the area $\pi r^2$ of the rolling circle. Galileo guessed this (reportedly by cutting the shapes out of material and weighing them); the first proofs were given by Roberval and Torricelli.

**What to take from this.** The parametric area formula is nothing new: it is $\int y\,dx$ with $dx$ rewritten. Most of the work in these problems is ordinary integration, typically trig identities. The new decisions are (i) which parameter interval traces the region exactly once and (ii) in which direction it is traced.

---

*End of Unit 1 of Section 10.2. Unit 2 covers arc length (Theorem 6) and surface area of revolution for parametric curves, Examples 4–6.*
