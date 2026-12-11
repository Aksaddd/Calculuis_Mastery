# Chapter 7 — Problems Plus

*Covers pp. 521–523 of the book (PDF pp. 549–551). Stewart's closing challenge set for Chapter 7: one fully worked model problem (Example 1, a symmetry trick for definite integrals) followed by Problems 1–16. The problems are stated in full with a short strategy note each; there are deliberately no full solutions here.*

*Legend:*
- `[HINT]` — problem number boxed in cyan; homework hint available online (none in this set).
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required (none in this set).

---

## How to use this unit

Problems Plus pages are not drill. Each problem needs one idea that the chapter gave you (a substitution, integration by parts, a reduction formula, a geometric area) but does not tell you which one. Stewart's margin advice for Example 1 is the right habit: cover the solution and attack the problem yourself before reading. His problem-solving principles (page 76: understand the problem, think of a plan, carry it out, look back) are the frame; the most useful single principle on these pages is **introduce something extra**, which in integration usually means a new variable.

---

## Example 1 — A symmetry trick for a definite integral

**(a)** Prove that if $f$ is a continuous function, then
$$\int_0^a f(x)\,dx = \int_0^a f(a - x)\,dx$$

**(b)** Use part (a) to show that
$$\int_0^{\pi/2} \frac{\sin^n x}{\sin^n x + \cos^n x}\,dx = \frac{\pi}{4}$$
for all positive numbers $n$.

*Solution.*

**(a)** At first the two sides look unrelated: on the left $f$ is evaluated at $x$, on the right at $a - x$. The bridge is to introduce something extra, namely a new variable. You normally reach for the Substitution Rule when integrating a specific formula, but it works just as well for an unspecified $f$.

The shape of the right-hand side suggests the substitution
$$u = a - x, \qquad du = -dx .$$
Here $u$ is the new variable, $x$ the old one, and $a$ the fixed upper limit. The limits change too: when $x = 0$, $u = a$; when $x = a$, $u = 0$. Hence
$$\int_0^a f(a - x)\,dx = -\int_a^0 f(u)\,du = \int_0^a f(u)\,du .$$
The minus sign from $du = -dx$ is absorbed by swapping the limits back into increasing order. Finally, the variable of integration is a dummy: $\int_0^a f(u)\,du$ and $\int_0^a f(x)\,dx$ are the same number. That proves the identity.

*Geometric reading.* The graph of $y = f(a - x)$ on $[0, a]$ is the graph of $y = f(x)$ reflected across the vertical line $x = a/2$. Reflection does not change area, so the integrals agree. Keep this picture: it is the reason the trick works.

**(b)** Call the integral $I$ and apply part (a) with $a = \pi/2$:
$$I = \int_0^{\pi/2} \frac{\sin^n x}{\sin^n x + \cos^n x}\,dx = \int_0^{\pi/2} \frac{\sin^n(\pi/2 - x)}{\sin^n(\pi/2 - x) + \cos^n(\pi/2 - x)}\,dx .$$
The cofunction identities $\sin(\pi/2 - x) = \cos x$ and $\cos(\pi/2 - x) = \sin x$ turn this into
$$I = \int_0^{\pi/2} \frac{\cos^n x}{\cos^n x + \sin^n x}\,dx .$$
Now compare the two expressions for $I$. They have the same denominator, and their numerators add up to that denominator. That suggests adding them:
$$2I = \int_0^{\pi/2} \frac{\sin^n x + \cos^n x}{\sin^n x + \cos^n x}\,dx = \int_0^{\pi/2} 1\,dx = \frac{\pi}{2} .$$
Therefore
$$I = \frac{\pi}{4} .$$

Note what happened: no antiderivative was ever found. For most $n$ the integrand has no convenient antiderivative at all, yet the *definite* integral is exact. This "add the integral to its reflection" move turns up again and again (for example $\int_0^{\pi} x\sin x/(1+\cos^2 x)\,dx$, or integrals of $\ln(\sin x)$ over $[0,\pi/2]$). In probability it is the same symmetry that shows a symmetric density has its mean at the centre of symmetry.

> **Figure 1 — The integrands for n = 1, 2, 3, 4.** Computer graphs of $y = \sin^n x/(\sin^n x + \cos^n x)$ on $0 \le x \le \pi/2$, with $y$ from 0 to 1, each curve labelled by its value of $n$. Every curve passes through $(\pi/4, \tfrac12)$ and is symmetric about that point (the region above the curve is congruent to the region below it), which makes it believable that all the integrals equal half the area of the $\tfrac{\pi}{2}\times 1$ rectangle, that is $\pi/4$. Larger $n$ gives a steeper S-shape.

```plot
{ "title": "Figure 1 — y = sinⁿx / (sinⁿx + cosⁿx), n = 1, 2, 3, 4", "width": 460, "height": 300,
  "xRange": [0, 1.5708], "yRange": [0, 1], "xStep": 0.3927, "yStep": 0.25,
  "curves": [
    {"fn": "pow(sin(x),1)/(pow(sin(x),1)+pow(cos(x),1))", "color": "#1f6fb2", "label": "n = 1"},
    {"fn": "pow(sin(x),2)/(pow(sin(x),2)+pow(cos(x),2))", "color": "#b04a2f", "label": "n = 2"},
    {"fn": "pow(sin(x),3)/(pow(sin(x),3)+pow(cos(x),3))", "color": "#2f8f4e", "label": "n = 3"},
    {"fn": "pow(sin(x),4)/(pow(sin(x),4)+pow(cos(x),4))", "color": "#7a3fa0", "label": "n = 4"}
  ],
  "points": [{"x": 0.7854, "y": 0.5, "label": "(π/4, 1/2)"}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 1.45, "y": 0.08, "text": "π/2"}] }
```

---

## Problems

**1.** `[GRAPH]` Three mathematics students order a 14-inch pizza. Rather than cutting it in the usual wedges, they slice it with two parallel cuts, as in the figure, placed so that each of the three pieces has the same area. Where are the cuts made?

> **Figure for Problem 1 — A pizza cut by two parallel chords.** A circular pizza of diameter 14 in (radius 7 in) with two dashed vertical chords placed symmetrically about the centre, dividing it into a middle strip and two equal side pieces. The 14 in diameter is marked beneath.

```plot
{ "title": "Figure for Problem 1 — two parallel cuts across a 14-inch pizza", "width": 360, "height": 360,
  "xRange": [-8, 8], "yRange": [-8, 8], "xStep": 2, "yStep": 2,
  "curves": [{"param": {"x": "7*cos(t)", "y": "7*sin(t)"}, "t": [0, 6.2832], "color": "#b04a2f", "width": 2}],
  "lines": [
    {"type": "vertical", "x": -1.8, "color": "#333", "dash": "5 4"},
    {"type": "vertical", "x": 1.8, "color": "#333", "dash": "5 4"}
  ],
  "arrows": [{"from": [-7, -7.6], "to": [7, -7.6], "color": "#555", "label": "14 in"}],
  "annotations": [{"x": 0, "y": 0, "text": "cuts at x = ±c ?"}] }
```

*(The dashed cuts are drawn in illustrative positions only.)*

*Strategy.* Put the centre at the origin, so the crust is $x^2 + y^2 = 49$, and let the cuts be $x = \pm c$. The middle strip must have area $\tfrac13(49\pi)$, which gives one equation in $c$ involving $\int_0^c \sqrt{49 - x^2}\,dx$ (a trigonometric substitution, Section 7.3). The equation will not solve in closed form; that is where the graphing calculator comes in.

**2.** Evaluate
$$\int \frac{1}{x^7 - x}\,dx .$$
Stewart's own aside: partial fractions are the obvious route but would be brutal here; try a substitution.

*Strategy.* Factor $x^7$ out of the denominator so the integrand becomes $\dfrac{x^{-7}}{1 - x^{-6}}$; then a power of $x$ is the natural new variable, and what is left is a one-line integral.

**3.** Evaluate
$$\int_0^1 \left(\sqrt[3]{1 - x^7} - \sqrt[7]{1 - x^3}\right) dx .$$

*Strategy.* Do not try to integrate either term. Look at the two functions $y = (1 - x^7)^{1/3}$ and $y = (1 - x^3)^{1/7}$: solve one for $x$ and compare with the other. They are inverse functions, so their graphs are mirror images in $y = x$, and areas (as in Example 1) can be compared by symmetry.

**4.** Two disks of radius 1 have centres one unit apart. Find the area of the union of the two disks.

*Strategy.* Area of the union $=$ $2\pi$ minus the area of the overlap (inclusion–exclusion, exactly as for probabilities of events). The overlap is a lens; find where the circles meet and compute half of it with an integral of $\sqrt{1 - x^2}$ (or with sector-minus-triangle geometry as a check).

**5.** An ellipse is cut out of a circle of radius $a$. The major axis of the ellipse lies along a diameter of the circle, and the minor axis has length $2b$. Prove that the area of the part of the circle that remains equals the area of an ellipse with semiaxes $a$ and $a - b$.

*Strategy.* Use the known area $\pi a b$ of an ellipse with semiaxes $a$ and $b$ (computed in Section 7.3). Here $a$ is the circle's radius, which is also the ellipse's semimajor axis, and $b$ its semiminor axis. Subtract and compare with $\pi a(a - b)$.

**6.** A man starts at the point $O$ and walks along a pier, pulling a rowboat on a rope of length $L$. He keeps the rope straight and taut. The boat's path is a curve called a *tractrix*, characterized by the fact that the rope is always tangent to the curve (see the figure).

(a) Show that if the boat's path is the graph of $y = f(x)$, then
$$f'(x) = \frac{dy}{dx} = \frac{-\sqrt{L^2 - x^2}}{x}$$

(b) Determine the function $y = f(x)$.

> **Figure for Problem 6 — The tractrix.** The pier runs up the $y$-axis from the origin $O$. The boat starts at $(L, 0)$ on the $x$-axis and moves along a curve that rises steeply as it approaches the pier. A typical boat position $(x, y)$ is joined to the man on the pier by a tangent segment of length $L$.

```plot
{ "title": "Figure for Problem 6 — the tractrix (L = 4)", "width": 380, "height": 360,
  "xRange": [-0.5, 4.5], "yRange": [-0.5, 7], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "4*log((4 + sqrt(16 - x*x))/x) - sqrt(16 - x*x)", "domain": [0.12, 4], "color": "#b04a2f", "width": 2}],
  "fills": [{"polygon": [[-0.5, -0.5], [0, -0.5], [0, 7], [-0.5, 7]], "color": "#8b6b3d", "opacity": 0.35}],
  "points": [
    {"x": 4, "y": 0, "label": "(L, 0)"},
    {"x": 1.5, "y": 2.84, "label": "(x, y)"},
    {"x": 0, "y": 6.548, "style": "open"},
    {"x": 0, "y": 0, "label": "O"}
  ],
  "arrows": [{"from": [1.5, 2.84], "to": [0, 6.548], "color": "#1f6fb2", "label": "rope, length L"}],
  "annotations": [{"x": -0.25, "y": 3, "text": "pier"}] }
```

*Strategy.* (a) At the boat $(x, y)$ the tangent segment to the pier has horizontal run $x$ and length $L$, so its vertical rise is $\sqrt{L^2 - x^2}$; the slope follows, with a sign because $y$ increases as $x$ decreases. (b) Integrate with a trigonometric substitution $x = L\sin\theta$ and fix the constant with $f(L) = 0$.

**7.** A function $f$ is defined by
$$f(x) = \int_0^{\pi} \cos t\,\cos(x - t)\,dt \qquad 0 \le x \le 2\pi$$
Find the minimum value of $f$.

*Strategy.* Here $x$ is a parameter and $t$ the variable of integration. Expand $\cos(x - t) = \cos x\cos t + \sin x\sin t$, pull the $x$-factors out of the integral, and evaluate the two resulting integrals of $\cos^2 t$ and $\sin t\cos t$ (Section 7.2). Then $f$ is an elementary function of $x$ whose minimum is easy.

**8.** If $n$ is a positive integer, prove that
$$\int_0^1 (\ln x)^n\,dx = (-1)^n\, n!$$

*Strategy.* The integral is improper at $0$ (Section 7.8). Integrate by parts with $u = (\ln x)^n$, $dv = dx$ to get a reduction formula linking the integral for $n$ to the one for $n - 1$ (the boundary term vanishes because $x(\ln x)^n \to 0$ as $x \to 0^+$), then induct on $n$.

**9.** Show that
$$\int_0^1 (1 - x^2)^n\,dx = \frac{2^{2n}(n!)^2}{(2n + 1)!}$$
*Hint:* Start by showing that if $I_n$ denotes the integral, then
$$I_{k+1} = \frac{2k + 2}{2k + 3}\, I_k$$

*Strategy.* Here $I_k = \int_0^1 (1 - x^2)^k\,dx$ and $k$ is a nonnegative integer. To get the recursion, write $(1 - x^2)^{k+1} = (1 - x^2)^k - x^2(1 - x^2)^k$ and integrate the second piece by parts with $u = x$. Then multiply the ratios from $I_0 = 1$ up to $I_n$ and recognize the product as the stated factorial expression.

**10.** `[GRAPH]` Suppose that $f$ is a positive function such that $f'$ is continuous.

(a) How is the graph of $y = f(x)\sin nx$ related to the graph of $y = f(x)$? What happens as $n \to \infty$?

(b) Make a guess as to the value of the limit
$$\lim_{n \to \infty} \int_0^1 f(x)\sin nx\,dx$$
based on graphs of the integrand.

(c) Using integration by parts, confirm the guess that you made in part (b). [Use the fact that, since $f'$ is continuous, there is a constant $M$ such that $|f'(x)| \le M$ for $0 \le x \le 1$.]

*Strategy.* (a) The graph oscillates between $y = f(x)$ and $y = -f(x)$, which act as an envelope, and oscillates faster as $n$ grows. (b) Positive and negative lobes nearly cancel. (c) Integrate by parts with $u = f(x)$, $dv = \sin nx\,dx$; every resulting term carries a factor $1/n$, and the bound $M$ on $|f'|$ controls the remaining integral. (This is a case of the Riemann–Lebesgue lemma, central in Fourier analysis.)

**11.** If $0 < a < b$, find
$$\lim_{t \to 0} \left\{ \int_0^1 \left[ bx + a(1 - x) \right]^t dx \right\}^{1/t} .$$

*Strategy.* Evaluate the inner integral first with the substitution $u = bx + a(1 - x)$, which runs from $a$ to $b$. The result raised to $1/t$ is an indeterminate power $1^\infty$; take logarithms and use l'Hospital's Rule (Section 4.4). Expect an answer built from $a^a$ and $b^b$.

**12.** `[GRAPH]` Graph $f(x) = \sin(e^x)$ and use the graph to estimate the value of $t$ such that $\int_t^{t+1} f(x)\,dx$ is a maximum. Then find the exact value of $t$ that maximizes this integral.

*Strategy.* Let $g(t) = \int_t^{t+1} f(x)\,dx$. By the Fundamental Theorem of Calculus, $g'(t) = f(t + 1) - f(t)$, so the maximum occurs where $\sin(e^{t+1}) = \sin(e^t)$. Use the graph to pick out which solution of that trigonometric equation is the right one (the interval should sit under the first, widest hump of the graph).

**13.** The circle of radius 1 in the figure touches the curve $y = |2x|$ at two points. Find the area of the region that lies between the two curves.

> **Figure for Problem 13 — A circle resting in a V.** The lines $y = 2x$ and $y = -2x$ form a V with vertex at the origin. A circle of radius 1 sits inside the V, centred on the positive $y$-axis and tangent to both arms. The region between the V and the lower arc of the circle, below the two points of tangency, is shaded.

```plot
{ "title": "Figure for Problem 13 — circle of radius 1 tangent to y = |2x|", "width": 360, "height": 380,
  "xRange": [-2, 2], "yRange": [-0.3, 3.6], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "abs(2*x)", "domain": [-1.8, 1.8], "color": "#1f6fb2", "width": 2, "label": "y = |2x|"},
    {"param": {"x": "cos(t)", "y": "2.2361 + sin(t)"}, "t": [0, 6.2832], "color": "#c2185b", "width": 2}
  ],
  "fills": [{"fn": "sqrt(5) - sqrt(1 - x*x)", "fn2": "abs(2*x)", "domain": [-0.8944, 0.8944], "color": "#f0a030", "opacity": 0.35}],
  "annotations": [{"x": 1.3, "y": 1.2, "text": "y = |2x|"}] }
```

*Strategy.* By symmetry the centre is $(0, k)$ on the $y$-axis. Tangency means the distance from $(0, k)$ to the line $2x - y = 0$ is 1, which fixes $k$; the foot of that perpendicular is the point of tangency. Then integrate (top curve) minus (bottom curve) between the points of tangency, using $y = k - \sqrt{1 - x^2}$ for the lower arc, and double by symmetry. A trig substitution or the sector area formula handles the arc.

**14.** A rocket is fired straight up and burns fuel at the constant rate of $b$ kilograms per second. Let $v = v(t)$ be the rocket's velocity at time $t$, and suppose the exhaust gas has constant velocity $u$. Let $M = M(t)$ be the rocket's mass at time $t$; $M$ decreases as the fuel burns. Neglecting air resistance, Newton's Second Law gives
$$F = M\frac{dv}{dt} - ub$$
where the force is $F = -Mg$. Thus
$$M\frac{dv}{dt} - ub = -Mg \tag{1}$$
Let $M_1$ be the mass of the rocket without fuel, $M_2$ the initial mass of the fuel, and $M_0 = M_1 + M_2$. Then, until the fuel runs out at time $t = M_2/b$, the mass is $M = M_0 - bt$.

(a) Substitute $M = M_0 - bt$ into Equation 1 and solve the resulting equation for $v$. Use the initial condition $v(0) = 0$ to evaluate the constant.

(b) Determine the velocity of the rocket at time $t = M_2/b$. This is called the *burnout velocity*.

(c) Determine the height of the rocket $y = y(t)$ at the burnout time.

(d) Find the height of the rocket at any time $t$.

*Variables.* $t$ is time (s); $v(t)$ the upward velocity; $y(t)$ the height; $M(t)$ the current total mass; $b$ the fuel burn rate (kg/s); $u$ the exhaust speed relative to the rocket; $g$ the acceleration due to gravity; $F$ the net external force (gravity only); $M_1$, $M_2$, $M_0$ the dry mass, initial fuel mass and initial total mass.

*Strategy.* (a) Dividing Equation 1 by $M_0 - bt$ gives $dv/dt = \dfrac{ub}{M_0 - bt} - g$, which integrates directly to a logarithm plus a linear term. (b) Substitute $t = M_2/b$ and simplify $M_0 - M_2 = M_1$. (c) Integrate $v$ once more; the term $\int \ln(M_0 - bt)\,dt$ needs integration by parts (Section 7.1). (d) After burnout the rocket is in free fall with initial height and velocity from (b) and (c), so the answer is piecewise in $t$.

**15.** Use integration by parts to show that, for all $x > 0$,
$$0 < \int_0^{\infty} \frac{\sin t}{\ln(1 + x + t)}\,dt < \frac{2}{\ln(1 + x)}$$

*Strategy.* Here $x$ is a fixed positive parameter and $t$ the variable of integration. Integrate by parts with $u = 1/\ln(1 + x + t)$ and $dv = \sin t\,dt$, choosing the antiderivative $v = 1 - \cos t$ (which is $\ge 0$ and vanishes at $t = 0$) rather than $-\cos t$. The new integrand then has a definite sign, giving the lower bound, and bounding $1 - \cos t \le 2$ gives the upper bound.

**16.** Suppose $f(1) = f'(1) = 0$, $f''$ is continuous on $[0, 1]$, and $|f''(x)| \le 3$ for all $x$. Show that
$$\left| \int_0^1 f(x)\,dx \right| \le \frac{1}{2}$$

*Strategy.* Integrate by parts twice, shifting all the derivatives onto $f''$ and choosing antiderivatives that vanish at $x = 1$ (use $x - 1$ instead of $x$, and $\tfrac12(x - 1)^2$ next). The conditions $f(1) = f'(1) = 0$ kill the boundary terms, leaving $\int_0^1 f(x)\,dx = \tfrac12\int_0^1 (x - 1)^2 f''(x)\,dx$; now apply the bound $|f''| \le 3$.

---

## Study guide

- **Must-do:** Example 1 (the reflection trick), Problems 3, 8, 9 and 16. They show the three big moves of the chapter used cleverly: symmetry of definite integrals, reduction formulas by parts, and integration by parts as an *estimation* tool rather than an evaluation tool.
- **Good modelling practice:** Problems 1, 6 and 14 (geometry and physics turned into integrals).
- **Limits meet integrals:** Problems 10, 11 and 15 preview ideas from Fourier analysis and from the Chapter 11 study of series.

---

*End of Chapter 7. Chapter 8 (Further Applications of Integration) begins on p. 524.*
