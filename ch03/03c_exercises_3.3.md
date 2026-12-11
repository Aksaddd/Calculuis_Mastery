# Section 3.3 — Exercises

*Covers pp. 195–197 top of the book (PDF pp. 223–225). Full set: Exercises 1–51. Stewart groups them by instruction; I preserve his groupings and numbering exactly, with the three exercise figures (the horizontal spring of Exercise 35, the ice-cream cone of Exercise 50, and the arc and chord of Exercise 51).*

*Legend:*
- `[HINT]` — exercise number boxed in color; homework hint available.
- `[GRAPH]` — graphing-calculator icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

**Tools for this set.** The six derivatives (all for $x$ in radians):

$$(\sin x)' = \cos x,\quad (\cos x)' = -\sin x,\quad (\tan x)' = \sec^2 x,\quad (\csc x)' = -\csc x\cot x,\quad (\sec x)' = \sec x\tan x,\quad (\cot x)' = -\csc^2 x$$

plus the Product and Quotient Rules of Section 3.2, and the limits $\lim_{\theta\to 0}\frac{\sin\theta}{\theta} = 1$ (Equation 2) and $\lim_{\theta\to 0}\frac{\cos\theta - 1}{\theta} = 0$ (Equation 3), where $\theta$ is an angle in radians.

---

## Differentiate (Exercises 1–16)

**1–16.** Differentiate.

**1.** $f(x) = 3x^2 - 2\cos x$

**2.** $f(x) = \sqrt{x}\,\sin x$

**3.** $f(x) = \sin x + \tfrac{1}{2}\cot x$

**4.** $y = 2\csc x + 5\cos x$

**5.** $g(t) = t^3\cos t$

**6.** $g(t) = 4\sec t + \tan t$

**7.** $h(\theta) = \csc\theta + e^\theta\cot\theta$

**8.** $y = e^u(\cos u + cu)$

**9.** `[HINT]` $y = \dfrac{x}{2 - \tan x}$

**10.** $y = \dfrac{1 + \sin x}{x + \cos x}$

**11.** $f(\theta) = \dfrac{\sec\theta}{1 + \sec\theta}$

**12.** $y = \dfrac{1 - \sec x}{\tan x}$

**13.** $y = \dfrac{\sin x}{x^2}$

**14.** $y = \csc\theta\,(\theta + \cot\theta)$

**15.** $f(x) = xe^x\csc x$

**16.** $y = x^2\sin x\tan x$

*Notes on 1–16.* Decide the outermost structure first (sum, product, quotient), then apply the table. In 8, $c$ is a constant. In 15 and 16 there are three factors: use $(fgh)' = f'gh + fg'h + fgh'$ (Exercise 55 of Section 3.2). Simplifying is often easier after rewriting in $\sin$ and $\cos$; for example, in 12, $\frac{1 - \sec x}{\tan x} = \frac{\cos x - 1}{\sin x}$.

---

## Completing the table: proofs (Exercises 17–20)

**17.** Prove that $\dfrac{d}{dx}(\csc x) = -\csc x\cot x$.

**18.** Prove that $\dfrac{d}{dx}(\sec x) = \sec x\tan x$.

**19.** Prove that $\dfrac{d}{dx}(\cot x) = -\csc^2 x$.

**20.** Prove, using the definition of derivative, that if $f(x) = \cos x$, then $f'(x) = -\sin x$.

*17–19 are one-line Quotient Rule computations from $\csc x = \frac{1}{\sin x}$, $\sec x = \frac{1}{\cos x}$, $\cot x = \frac{\cos x}{\sin x}$. Exercise 20 repeats the proof of Formula 4 with the addition formula for cosine (sketched in Unit 2).*

---

## Tangent lines (Exercises 21–24)

**21–24.** Find an equation of the tangent line to the curve at the given point.

**21.** $y = \sec x$, $\quad (\pi/3, 2)$

**22.** `[HINT]` $y = e^x\cos x$, $\quad (0, 1)$

**23.** $y = x + \cos x$, $\quad (0, 1)$

**24.** $y = \dfrac{1}{\sin x + \cos x}$, $\quad (0, 1)$

*Recipe: slope $m = f'(a)$ at the given point $(a, f(a))$, then point-slope form $y - f(a) = m(x - a)$.*

---

## Tangent lines and graphical checks (Exercises 25–28)

**25.**
- (a) Find an equation of the tangent line to the curve $y = 2x\sin x$ at the point $(\pi/2, \pi)$.
- (b) `[GRAPH]` Illustrate part (a) by graphing the curve and the tangent line on the same screen.

**26.**
- (a) Find an equation of the tangent line to the curve $y = \sec x - 2\cos x$ at the point $(\pi/3, 1)$.
- (b) `[GRAPH]` Illustrate part (a) by graphing the curve and the tangent line on the same screen.

**27.**
- (a) If $f(x) = \sec x - x$, find $f'(x)$.
- (b) `[GRAPH]` Check to see that your answer to part (a) is reasonable by graphing both $f$ and $f'$ for $|x| < \pi/2$.

**28.**
- (a) If $f(x) = e^x\cos x$, find $f'(x)$ and $f''(x)$.
- (b) `[GRAPH]` Check to see that your answers to part (a) are reasonable by graphing $f$, $f'$, and $f''$.

*The curves of Exercises 25 and 26 near their given points, so you can check your tangent lines by eye (no tangent line is drawn; that is your job):*

```plot
{
  "title": "Exercise 25 — y = 2x sin x near (π/2, π)",
  "width": 460, "height": 300,
  "xRange": [-1, 4], "yRange": [-1, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "2*x*sin(x)", "color": "#1f9bd1", "width": 2.2, "label": "y = 2x sin x"}
  ],
  "points": [
    {"x": 1.5708, "y": 3.1416, "style": "filled", "label": "(π/2, π)"}
  ],
  "caption": "Estimate the slope at the marked point, then compare with your f′(π/2)."
}
```

```plot
{
  "title": "Exercise 26 — y = sec x − 2 cos x near (π/3, 1)",
  "width": 460, "height": 300,
  "xRange": [-1.4, 1.4], "yRange": [-2, 4],
  "xStep": 0.5, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "1/cos(x) - 2*cos(x)", "domain": [-1.35, 1.35], "color": "#1f9bd1", "width": 2.2, "label": "y = sec x − 2 cos x"}
  ],
  "points": [
    {"x": 1.0472, "y": 1, "style": "filled", "label": "(π/3, 1)"}
  ],
  "caption": "An even function with its minimum −1 at x = 0; the curve is climbing steeply at x = π/3."
}
```

---

## Second derivatives at a point (Exercises 29–30)

**29.** `[HINT]` If $H(\theta) = \theta\sin\theta$, find $H'(\theta)$ and $H''(\theta)$.

**30.** If $f(x) = \sec x$, find $f''(\pi/4)$.

---

## Two routes to the same derivative; derivatives from data (Exercises 31–32)

**31.**
- (a) Use the Quotient Rule to differentiate the function
$$f(x) = \frac{\tan x - 1}{\sec x}$$
- (b) Simplify the expression for $f(x)$ by writing it in terms of $\sin x$ and $\cos x$, and then find $f'(x)$.
- (c) Show that your answers to parts (a) and (b) are equivalent.

**32.** Suppose $f(\pi/3) = 4$ and $f'(\pi/3) = -2$, and let
$$g(x) = f(x)\sin x \qquad \text{and} \qquad h(x) = \frac{\cos x}{f(x)}$$
Find (a) $g'(\pi/3)$ and (b) $h'(\pi/3)$.

---

## Horizontal tangents (Exercises 33–34)

**33.** `[HINT]` For what values of $x$ does the graph of $f(x) = x + 2\sin x$ have a horizontal tangent?

**34.** Find the points on the curve $y = (\cos x)/(2 + \sin x)$ at which the tangent is horizontal.

```plot
{
  "title": "Exercise 33 — f(x) = x + 2 sin x",
  "width": 500, "height": 300,
  "xRange": [-7, 7], "yRange": [-8, 8],
  "xStep": 1.5708, "yStep": 2,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x + 2*sin(x)", "color": "#1f9bd1", "width": 2.2, "label": "y = x + 2 sin x"},
    {"fn": "x", "color": "#bbb", "width": 1.2, "label": "y = x"}
  ],
  "caption": "The curve wiggles around the line y = x; locate the flat spots and describe all of them with an integer n."
}
```

---

## Harmonic motion (Exercises 35–36)

**35.** A mass on a spring vibrates horizontally on a smooth level surface (see the figure). Its equation of motion is $x(t) = 8\sin t$, where $t$ is in seconds and $x$ in centimeters.
- (a) Find the velocity and acceleration at time $t$.
- (b) Find the position, velocity, and acceleration of the mass at time $t = 2\pi/3$. In what direction is it moving at that time?

*[Graph: a pictorial sketch. A vertical wall (shaded) stands on the left; a coiled spring runs horizontally from the wall to a small square block resting on a flat surface. Beneath, a horizontal $x$-axis points to the right, with the mark $0$ under the label "equilibrium position" (a short arrow points down to that spot) and a mark $x$ further right, under the block, showing its current displacement.]*

```plot
{
  "title": "Exercise 35 — the motion x(t) = 8 sin t",
  "width": 480, "height": 280,
  "xRange": [0, 7], "yRange": [-9, 9],
  "xStep": 1.5708, "yStep": 4,
  "xLabel": "t", "yLabel": "x",
  "curves": [
    {"fn": "8*sin(x)", "color": "#c2185b", "width": 2.2, "label": "x(t) = 8 sin t"}
  ],
  "lines": [
    {"type": "vertical", "x": 2.0944, "color": "#999", "dash": "4 4"}
  ],
  "points": [
    {"x": 2.0944, "y": 6.928, "style": "filled", "label": "t = 2π/3"}
  ],
  "caption": "Positive x is to the right of equilibrium. Is the graph rising or falling at t = 2π/3?"
}
```

**36.** `[GRAPH]` An elastic band is hung on a hook and a mass is hung on the lower end of the band. When the mass is pulled downward and then released, it vibrates vertically. The equation of motion is $s = 2\cos t + 3\sin t$, $t \geq 0$, where $s$ is measured in centimeters and $t$ in seconds. (Take the positive direction to be downward.)
- (a) Find the velocity and acceleration at time $t$.
- (b) Graph the velocity and acceleration functions.
- (c) When does the mass pass through the equilibrium position for the first time?
- (d) How far from its equilibrium position does the mass travel?
- (e) When is the speed the greatest?

---

## Rates of change in applications (Exercises 37–38)

**37.** `[HINT]` A ladder 10 ft long rests against a vertical wall. Let $\theta$ be the angle between the top of the ladder and the wall and let $x$ be the distance from the bottom of the ladder to the wall. If the bottom of the ladder slides away from the wall, how fast does $x$ change with respect to $\theta$ when $\theta = \pi/3$?

**38.** An object with weight $W$ is dragged along a horizontal plane by a force acting along a rope attached to the object. If the rope makes an angle $\theta$ with the plane, then the magnitude of the force is
$$F = \frac{\mu W}{\mu\sin\theta + \cos\theta}$$
where $\mu$ is a constant called the *coefficient of friction*.
- (a) Find the rate of change of $F$ with respect to $\theta$.
- (b) When is this rate of change equal to 0?
- (c) `[GRAPH]` If $W = 50$ lb and $\mu = 0.6$, draw the graph of $F$ as a function of $\theta$ and use it to locate the value of $\theta$ for which $dF/d\theta = 0$. Is the value consistent with your answer to part (b)?

*Here $F$ is the pulling force (lb), $W$ the object's weight (lb), $\theta$ the rope's angle above the horizontal (radians), and $\mu$ the friction coefficient (dimensionless).*

```plot
{
  "title": "Exercise 38(c) — F(θ) = 0.6·50 / (0.6 sin θ + cos θ)",
  "width": 460, "height": 300,
  "xRange": [0, 1.5708], "yRange": [0, 55],
  "xStep": 0.25, "yStep": 10,
  "xLabel": "θ", "yLabel": "F",
  "curves": [
    {"fn": "30/(0.6*sin(x) + cos(x))", "color": "#1f9bd1", "width": 2.2, "label": "F(θ)"}
  ],
  "caption": "The force first decreases, then increases: read off the angle of the minimum and compare with part (b)."
}
```

---

## Trigonometric limits (Exercises 39–48)

**39–48.** Find the limit.

**39.** $\displaystyle\lim_{x \to 0}\frac{\sin 3x}{x}$

**40.** $\displaystyle\lim_{x \to 0}\frac{\sin 4x}{\sin 6x}$

**41.** `[HINT]` $\displaystyle\lim_{t \to 0}\frac{\tan 6t}{\sin 2t}$

**42.** $\displaystyle\lim_{\theta \to 0}\frac{\cos\theta - 1}{\sin\theta}$

**43.** $\displaystyle\lim_{\theta \to 0}\frac{\sin(\cos\theta)}{\sec\theta}$

**44.** $\displaystyle\lim_{t \to 0}\frac{\sin^2 3t}{t^2}$

**45.** `[HINT]` $\displaystyle\lim_{\theta \to 0}\frac{\sin\theta}{\theta + \tan\theta}$

**46.** $\displaystyle\lim_{x \to 0}\frac{\sin(x^2)}{x}$

**47.** $\displaystyle\lim_{x \to \pi/4}\frac{1 - \tan x}{\sin x - \cos x}$

**48.** $\displaystyle\lim_{x \to 1}\frac{\sin(x - 1)}{x^2 + x - 2}$

*Strategy for 39–48 (from Examples 5 and 6): manufacture $\frac{\sin\square}{\square}$ with the **same** $\square \to 0$ in numerator and denominator; split products into factors whose limits you know. Watch out for 43, which is not a $0/0$ form at all (just substitute), and for 47–48, where the variable does not go to 0: in 48 let $\square = x - 1$; in 47 rewrite $\tan x$ as $\frac{\sin x}{\cos x}$ and factor.*

---

## New identities from old (Exercise 49)

**49.** Differentiate each trigonometric identity to obtain a new (or familiar) identity.
- (a) $\tan x = \dfrac{\sin x}{\cos x}$
- (b) $\sec x = \dfrac{1}{\cos x}$
- (c) $\sin x + \cos x = \dfrac{1 + \cot x}{\csc x}$

*If two functions are equal on an interval, their derivatives are equal there too, so differentiating both sides of an identity produces another identity.*

---

## Limits from geometry (Exercises 50–51)

**50.** A semicircle with diameter $PQ$ sits on an isosceles triangle $PQR$ to form a region shaped like a two-dimensional ice-cream cone, as shown in the figure. If $A(\theta)$ is the area of the semicircle and $B(\theta)$ is the area of the triangle, find
$$\lim_{\theta \to 0^+}\frac{A(\theta)}{B(\theta)}$$

> **Figure (Exercise 50) — The ice-cream cone.** An isosceles triangle $PQR$ points downward: the apex $R$ is at the bottom, the two equal sides $RP$ and $RQ$ are each labelled $10$ cm, and the angle at $R$ is $\theta$. The horizontal base $PQ$ (with $P$ on the left, $Q$ on the right) is the diameter of a semicircle that sits on top of the triangle. The semicircle (orange) is labelled $A(\theta)$ and the triangle (light blue) is labelled $B(\theta)$.

```plot
{
  "title": "Exercise 50 — semicircle A(θ) on the isosceles triangle B(θ) (θ = 0.9)",
  "width": 360, "height": 420,
  "xRange": [-7, 7], "yRange": [-10.5, 5.5],
  "xStep": 2, "yStep": 2,
  "xLabel": "", "yLabel": "",
  "fills": [
    {"fn": "sqrt(max(0, 4.3497*4.3497 - x*x))", "domain": [-4.3497, 4.3497], "color": "#f0a040", "opacity": 0.45},
    {"polygon": [[-4.3497, 0], [4.3497, 0], [0, -9.0045]], "color": "#4fb3e0", "opacity": 0.35}
  ],
  "curves": [
    {"param": {"x": "4.3497*cos(t)", "y": "4.3497*sin(t)"}, "t": [0, 3.1416], "color": "#e08a1e", "width": 1.8},
    {"data": [[-4.3497, 0], [4.3497, 0], [0, -9.0045], [-4.3497, 0]], "mode": "line", "color": "#1f6fb2", "width": 1.8}
  ],
  "points": [
    {"x": -4.3497, "y": 0, "style": "filled", "label": "P"},
    {"x": 4.3497, "y": 0, "style": "filled", "label": "Q"},
    {"x": 0, "y": -9.0045, "style": "filled", "label": "R"}
  ],
  "annotations": [
    {"x": -0.6, "y": 2.0, "text": "A(θ)", "color": "#8a4b00"},
    {"x": -0.6, "y": -2.0, "text": "B(θ)", "color": "#1f6fb2"},
    {"x": -0.2, "y": -7.6, "text": "θ", "color": "#1f2430"},
    {"x": -4.6, "y": -4.8, "text": "10 cm", "color": "#1f2430"},
    {"x": 2.5, "y": -4.8, "text": "10 cm", "color": "#1f2430"}
  ],
  "caption": "|PQ| = 20 sin(θ/2) and the height of the triangle is 10 cos(θ/2). As θ → 0⁺ both regions shrink; the question is how their areas compare."
}
```

**51.** `[HINT]` The figure shows a circular arc of length $s$ and a chord of length $d$, both subtended by a central angle $\theta$. Find
$$\lim_{\theta \to 0^+}\frac{s}{d}$$

> **Figure (Exercise 51) — Arc and chord.** A circle (black) with two radii drawn from the center to two points near the top of the circle, making a central angle $\theta$ (labelled at the center). The (pink) arc of the circle between those two points is labelled $s$; the straight (blue) chord joining them is labelled $d$.

```plot
{
  "title": "Exercise 51 — arc s and chord d subtended by θ (θ = 1.4)",
  "width": 360, "height": 360,
  "xRange": [-1.3, 1.3], "yRange": [-1.3, 1.3],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "", "yLabel": "",
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#1f2430", "width": 1.6},
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0.8708, 2.2708], "color": "#c2185b", "width": 3},
    {"data": [[0.6442, 0.7648], [-0.6442, 0.7648]], "mode": "line", "color": "#1f9bd1", "width": 2},
    {"data": [[0.6442, 0.7648], [0, 0], [-0.6442, 0.7648]], "mode": "line", "color": "#1f2430", "width": 1.2}
  ],
  "annotations": [
    {"x": 0.62, "y": 1.02, "text": "s", "color": "#c2185b"},
    {"x": -0.05, "y": 0.66, "text": "d", "color": "#1f9bd1"},
    {"x": -0.05, "y": 0.2, "text": "θ", "color": "#1f2430"}
  ],
  "caption": "With radius r: s = rθ and, splitting the isosceles triangle in half, d = 2r sin(θ/2)."
}
```

---

*This closes Section 3.3 Exercises.*

**Priority gradient for a quant-prep pass:**

- **Highest value:**
  - **1–16** (differentiate) — the core drill. Do at least 10, including the quotients **9, 10, 11, 12** and the triple products **15, 16**. Simplify each answer, because Exercise 31 will show you that two correct answers can look very different.
  - **17–19** — derive the rest of the table yourself once; after that you will never misremember a sign.
  - **33, 34** (horizontal tangents) — set $f' = 0$, solve a trigonometric equation, and describe *all* solutions with an integer $n$, as in Example 2.
  - **39–48** (limits) — do all ten; they are quick and are the bread and butter of interview-style limit questions. **45** and **47** require a rewrite before Equation 2 applies.
  - **51** — the arc-to-chord ratio tends to 1: a precise version of "for small angles a curve looks straight", i.e. local linearity.
- **High value (targeted):**
  - **21–24** — tangent lines; pick two (22 and 24 involve the Product and Quotient Rules).
  - **35, 36** — harmonic motion. 36 is the richer one: $2\cos t + 3\sin t$ is a single shifted sinusoid of amplitude $\sqrt{13}$, so part (d) has a clean answer.
  - **37** — a first "related-rates"-style problem (Section 3.9): set up $x$ as a function of $\theta$ from a right triangle, then differentiate.
  - **38** — optimizing a force: the minimizing angle satisfies $\tan\theta = \mu$, an optimization result from physics you will meet again in Chapter 4.
- **Medium value (skim or pick):**
  - **20** — if you skipped the proof of Formula 5, do it here.
  - **29, 30, 28** — second derivatives; 28 shows $e^x\cos x$, a damped-oscillation building block.
  - **31, 49** — identities by differentiation; good algebra hygiene.
  - **50** — a pretty limit; the ratio of the two areas tends to 0, which you should be able to predict before computing.
- **Skippable:** **25–27** parts (b) if you have no graphing device (the plots above give you the curves).

**Specific high-value items worth focus:**

- **Exercise 32** practises derivatives from *values*, not formulas: product and quotient rules evaluated at a point with only $f(\pi/3)$ and $f'(\pi/3)$ known. This is how sensitivities are computed when the function is a black box.
- **Exercise 36** connects to Example 3. The velocity peak happens at equilibrium; the amplitude is the length of the vector $(2, 3)$.
- **Exercises 50 and 51** are geometric limits that use $\frac{\sin\theta}{\theta} \to 1$ in a disguised form. Both reward drawing the figure and writing every length in terms of $\theta$.

---

**Section 3.3 is complete.** Three units:
- `ch03/03a_section_3.3_sine_derivative.md` — the derivative of sine: the special limits and their geometric proof, Example 1
- `ch03/03b_section_3.3_trig_table_limits.md` — cosine, tangent, the table, harmonic motion, higher derivatives, trigonometric limits
- `ch03/03c_exercises_3.3.md` (this file)

*End of Unit 3 of Section 3.3. Next: Section 3.4 — The Chain Rule.*
