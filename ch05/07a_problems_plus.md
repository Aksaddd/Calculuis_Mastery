# Chapter 5 — Problems Plus

*Covers pp. 412–413 of the book (PDF pp. 440–441). Stewart's worked Example 1 (a limit that hides the Fundamental Theorem inside a difference quotient), then Problems 1–18, each stated in full with a short strategy note and no full solution.*

*Legend:*
- `[HINT]` — problem number boxed in cyan; homework hint available online (none in this set).
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## How to use this unit

Problems Plus pages are not drill. Each problem rewards one idea from Chapter 5 used in a slightly unfamiliar costume: an integral with a variable limit that wants to be differentiated (FTC1), a limit that is secretly a derivative or a Riemann sum, an area that is secretly a function to optimize. Stewart's advice at the top of the page is the right one: cover the solution of Example 1 and try it yourself first. For the problems below, read the strategy note only after you have spent real time stuck.

The recurring toolkit for this set:

- **FTC1 with the Chain Rule.** If $F(x) = \displaystyle\int_a^{g(x)} f(t)\,dt$, then $F'(x) = f(g(x))\,g'(x)$. Here $f$ is the integrand (continuous), $a$ is a fixed lower limit, $g$ is the differentiable upper-limit function and $g'(x)$ its derivative.
- **The derivative as a limit.** $F'(a) = \displaystyle\lim_{x \to a} \frac{F(x) - F(a)}{x - a}$, where $F$ is the function being differentiated and $a$ the point.
- **Riemann sums backwards.** $\displaystyle\lim_{n\to\infty} \sum_{i=1}^{n} f\!\left(\tfrac{i}{n}\right)\tfrac{1}{n} = \int_0^1 f(x)\,dx$, where $n$ is the number of equal subintervals of $[0,1]$, $i/n$ is the right endpoint of the $i$th subinterval, $1/n$ is its width and $f$ is continuous.

---

## Example 1 — A limit with an integral inside

Evaluate
$$\lim_{x \to 3} \left( \frac{x}{x - 3} \int_3^x \frac{\sin t}{t}\,dt \right).$$

*Solution.* First look at the two factors separately. As $x \to 3$ the factor $x/(x-3)$ has numerator tending to $3$ and denominator tending to $0$, so
$$\frac{x}{x-3} \to \infty \ \text{ as } x \to 3^+ \qquad\text{and}\qquad \frac{x}{x-3} \to -\infty \ \text{ as } x \to 3^-.$$
The second factor tends to $\int_3^3 (\sin t)/t\,dt = 0$. One factor blows up while the other shrinks, so the product is an indeterminate tug-of-war; no direct substitution will settle it.

The way forward is to *recognize something familiar*. The integral $\int_3^x (\sin t)/t\,dt$ has $x$ as its upper limit, exactly the shape in Part 1 of the Fundamental Theorem,
$$\frac{d}{dx}\int_a^x f(t)\,dt = f(x),$$
where $f$ is a continuous integrand and $a$ a constant. That is a hint that a derivative is lurking. And once you think "derivative", the denominator $x - 3$ calls up the Chapter 2 form of the definition,
$$F'(a) = \lim_{x\to a} \frac{F(x) - F(a)}{x - a}, \qquad\text{so with } a = 3:\qquad F'(3) = \lim_{x\to 3}\frac{F(x) - F(3)}{x - 3}.$$
Here $F$ is any function differentiable at $a$.

So name the integral: let
$$F(x) = \int_3^x \frac{\sin t}{t}\,dt, \qquad\text{so that}\qquad F(3) = 0.$$
The factor $x$ in the numerator is a red herring: it simply tends to $3$, so pull it out as a separate limit. Then
$$\begin{aligned}
\lim_{x\to 3}\left(\frac{x}{x-3}\int_3^x \frac{\sin t}{t}\,dt\right)
&= \lim_{x\to 3} x \cdot \lim_{x\to 3} \frac{\displaystyle\int_3^x \frac{\sin t}{t}\,dt}{x-3}
= 3\lim_{x\to 3}\frac{F(x) - F(3)}{x - 3} \\
&= 3F'(3) = 3\cdot\frac{\sin 3}{3} \qquad\text{(FTC1)}\\
&= \sin 3.
\end{aligned}$$
Splitting the limit of the product into a product of limits is legal because both limits exist (the second one exists precisely because $F$ is differentiable at $3$).

> **Note (margin).** The principles of problem solving referred to here ("recognize something familiar", introduce something extra, use analogy) are discussed on page 76, at the end of Chapter 1.

> **Note (margin).** Another approach is l'Hospital's Rule: write the expression as $x\int_3^x (\sin t/t)\,dt \big/ (x-3)$, a $0/0$ form, and differentiate top and bottom using FTC1 on the integral.

Why this matters: "a difference quotient wearing a disguise" is one of the most reusable tricks in analysis. In quantitative work the same move turns $\frac{1}{h}\int_t^{t+h} r(s)\,ds$ (an average rate over a short window, such as an average interest rate or an average hazard rate) into the instantaneous rate $r(t)$ as $h \to 0$. Problems 7 and 8 below use exactly this idea.

---

## Problems

**1.** If $\displaystyle x \sin \pi x = \int_0^{x^2} f(t)\,dt$, where $f$ is a continuous function, find $f(4)$.

*Strategy.* Differentiate both sides with respect to $x$, using FTC1 plus the Chain Rule on the right (upper limit $x^2$). Then choose the $x$ that makes $x^2 = 4$.

**2.** Find the minimum value of the area of the region under the curve $y = x + 1/x$ from $x = a$ to $x = a + 1.5$, for all $a > 0$.

*Strategy.* Write the area as a function $A(a) = \int_a^{a+1.5} (x + 1/x)\,dx$. You do not even need to evaluate it in closed form to find $A'(a)$: FTC1 gives $A'(a) = f(a+1.5) - f(a)$. Set this to zero, solve for $a$, confirm it is a minimum, then compute the area.

**3.** If $f$ is a differentiable function such that $f(x)$ is never $0$ and $\displaystyle\int_0^x f(t)\,dt = [f(x)]^2$ for all $x$, find $f$.

*Strategy.* Differentiate both sides to get an equation linking $f$ and $f'$; the hypothesis $f(x) \neq 0$ lets you divide by $f(x)$. The result says $f'$ is constant. Then use $x = 0$ in the original equation to pin down the constant term.

**4.** `[GRAPH]` (a) Graph several members of the family of functions $f(x) = (2cx - x^2)/c^3$ for $c > 0$ and look at the regions enclosed by these curves and the $x$-axis. Make a conjecture about how the areas of these regions are related.
(b) Prove your conjecture in part (a).
(c) Take another look at the graphs in part (a) and use them to sketch the curve traced out by the vertices (highest points) of the family of functions. Can you guess what kind of curve this is?
(d) Find an equation of the curve you sketched in part (c).

*Strategy.* Each $f$ is a downward parabola with zeros at $x = 0$ and $x = 2c$; integrate over $[0, 2c]$ and watch the powers of $c$ cancel. For (c)–(d), the vertex is at $x = c$; compute its height, then eliminate the parameter $c$ between the two coordinates.

**5.** If $\displaystyle f(x) = \int_0^{g(x)} \frac{1}{\sqrt{1 + t^3}}\,dt$, where $\displaystyle g(x) = \int_0^{\cos x} [1 + \sin(t^2)]\,dt$, find $f'(\pi/2)$.

*Strategy.* Two layers of FTC1 with the Chain Rule: $f'(x) = \dfrac{g'(x)}{\sqrt{1 + g(x)^3}}$ and $g'(x) = [1 + \sin(\cos^2 x)](-\sin x)$. At $x = \pi/2$ notice $\cos x = 0$, which makes $g(\pi/2)$ an integral over an interval of length zero.

**6.** If $\displaystyle f(x) = \int_0^x x^2 \sin(t^2)\,dt$, find $f'(x)$.

*Strategy.* The trap: $x$ appears both as a limit and inside the integrand. Since $x^2$ does not depend on $t$, pull it outside the integral, then use the Product Rule together with FTC1.

**7.** Evaluate $\displaystyle\lim_{x\to 0} \frac{1}{x}\int_0^x (1 - \tan 2t)^{1/t}\,dt$.

*Strategy.* This is Example 1's idea: with $F(x) = \int_0^x (1 - \tan 2t)^{1/t}\,dt$, the expression is $\dfrac{F(x) - F(0)}{x - 0}$, so the limit is $F'(0)$, that is, the limit of the integrand as $t \to 0$ (the integrand is undefined at $t = 0$, so it is a limit, not a value). Find that limit with logarithms and l'Hospital's Rule (a $1^\infty$ form, Section 4.4).

**8.** The figure shows two regions in the first quadrant: $A(t)$ is the area under the curve $y = \sin(x^2)$ from $0$ to $t$, and $B(t)$ is the area of the triangle with vertices $O$, $P$, and $(t, 0)$. Find $\displaystyle\lim_{t\to 0^+} A(t)/B(t)$.

> **Figure for Problem 8 (top) — the area $A(t)$.** First quadrant; the curve $y = \sin(x^2)$ rises from the origin $O$. The region under it from $x = 0$ to $x = t$ is shaded and labelled $A(t)$; the point $P(t, \sin(t^2))$ on the curve is marked, with a vertical segment down to $(t, 0)$.

```plot
{ "title": "Figure for Problem 8 — A(t), the area under y = sin(x²) on [0, t]", "width": 420, "height": 280,
  "xRange": [0, 1.6], "yRange": [0, 1.2], "xStep": 0.4, "yStep": 0.5,
  "curves": [{"fn": "sin(x*x)", "domain": [0, 1.55], "label": "y = sin(x²)"}],
  "fills": [{"fn": "sin(x*x)", "domain": [0, 1.2], "color": "#e08a3c", "opacity": 0.35}],
  "lines": [{"type": "vertical", "x": 1.2, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 1.2, "y": 0.9915, "label": "P(t, sin(t²))"}, {"x": 0, "y": 0, "label": "O"}, {"x": 1.2, "y": 0, "label": "t"}],
  "annotations": [{"x": 0.85, "y": 0.25, "text": "A(t)"}] }
```

> **Figure for Problem 8 (bottom) — the triangle $B(t)$.** The same curve and point $P(t, \sin(t^2))$; this time the shaded region is the triangle with vertices $O$, $P$ and $(t, 0)$, labelled $B(t)$. For small $t$ the curve hugs the chord $OP$ from below, so both areas shrink to $0$ together.

```plot
{ "title": "Figure for Problem 8 — B(t), the triangle O, P, (t, 0)", "width": 420, "height": 280,
  "xRange": [0, 1.6], "yRange": [0, 1.2], "xStep": 0.4, "yStep": 0.5,
  "curves": [{"fn": "sin(x*x)", "domain": [0, 1.55], "label": "y = sin(x²)"}],
  "fills": [{"polygon": [[0, 0], [1.2, 0.9915], [1.2, 0]], "color": "#e08a3c", "opacity": 0.35}],
  "points": [{"x": 1.2, "y": 0.9915, "label": "P(t, sin(t²))"}, {"x": 0, "y": 0, "label": "O"}, {"x": 1.2, "y": 0, "label": "t"}],
  "annotations": [{"x": 0.95, "y": 0.3, "text": "B(t)"}] }
```

*Strategy.* $B(t) = \tfrac12 t \sin(t^2)$ and $A(t) = \int_0^t \sin(x^2)\,dx$; both tend to $0$, so use l'Hospital's Rule, differentiating $A$ with FTC1. You may need l'Hospital more than once, or the standard limit $\lim_{\theta\to 0} (\sin\theta)/\theta = 1$.

**9.** Find the interval $[a, b]$ for which the value of the integral $\displaystyle\int_a^b (2 + x - x^2)\,dx$ is a maximum.

*Strategy.* An integral is largest when you include every piece where the integrand is positive and none where it is negative. Factor $2 + x - x^2$ and read off where it is nonnegative.

**10.** Use an integral to estimate the sum $\displaystyle\sum_{i=1}^{10000} \sqrt{i}$.

*Strategy.* Compare the sum with $\int \sqrt{x}\,dx$: since $\sqrt{x}$ is increasing, a left sum sits below and a right sum above the integral. Sandwiching $\sum \sqrt{i}$ between $\int_0^{10000}\sqrt{x}\,dx$ and $\int_1^{10001}\sqrt{x}\,dx$ (or similar) gives a tight estimate; the leading term is $\tfrac23 (10000)^{3/2}$.

**11.** (a) Evaluate $\displaystyle\int_0^n [\![x]\!]\,dx$, where $n$ is a positive integer.
(b) Evaluate $\displaystyle\int_a^b [\![x]\!]\,dx$, where $a$ and $b$ are real numbers with $0 \le a < b$.

*Strategy.* $[\![x]\!]$ is the greatest integer function, constant on each $[k, k+1)$. Split the integral at the integers: (a) becomes a sum of rectangle areas $0 + 1 + \dots + (n-1)$. For (b), write $\int_a^b = \int_0^b - \int_0^a$ and handle the leftover partial interval at each end using $[\![b]\!]$ and $[\![a]\!]$.

**12.** Find $\displaystyle\frac{d^2}{dx^2}\int_0^x \left( \int_1^{\sin t} \sqrt{1 + u^4}\,du \right) dt$.

*Strategy.* The first derivative (FTC1) just strips the outer integral, leaving the inner integral with $t$ replaced by $x$. The second derivative is FTC1 with the Chain Rule on the upper limit $\sin x$. No integral ever has to be evaluated.

**13.** Suppose the coefficients of the cubic polynomial $P(x) = a + bx + cx^2 + dx^3$ satisfy the equation
$$a + \frac{b}{2} + \frac{c}{3} + \frac{d}{4} = 0.$$
Show that the equation $P(x) = 0$ has a root between $0$ and $1$. Can you generalize this result for an $n$th-degree polynomial?

*Strategy.* Recognize the left side as $\int_0^1 P(x)\,dx$. A continuous function with zero integral over $[0,1]$ cannot be strictly positive or strictly negative there; combine that with the Intermediate Value Theorem (or apply Rolle's Theorem to an antiderivative of $P$). The generalization replaces the coefficients' divisors $2,3,4$ by $2,3,\dots,n+1$.

**14.** A circular disk of radius $r$ is used in an evaporator and is rotated in a vertical plane. If it is to be partially submerged in the liquid so as to maximize the exposed wetted area of the disk, show that the center of the disk should be positioned at a height $r/\sqrt{1 + \pi^2}$ above the surface of the liquid.

*Strategy.* As the disk rotates, every point that dips below the surface comes out wet. The wetted region is the annulus between the circle of radius $r$ and the circle of radius $h$ (the center's height above the liquid), minus the part currently submerged (a circular segment). Express the exposed wetted area as a function of $h$ (or of an angle $\theta$ with $h = r\cos\theta$), differentiate and set the derivative to zero; the critical-point condition reduces to a simple trigonometric equation in $\theta$, which gives the stated height.

**15.** Prove that if $f$ is continuous, then $\displaystyle\int_0^x f(u)(x - u)\,du = \int_0^x \left( \int_0^u f(t)\,dt \right) du$.

*Strategy.* Two functions of $x$ that agree at $x = 0$ and have the same derivative are equal. Both sides vanish at $x = 0$. On the left, first split $\int_0^x f(u)(x-u)\,du = x\int_0^x f(u)\,du - \int_0^x u f(u)\,du$ so that $x$ is no longer inside the integrand, then differentiate with the Product Rule and FTC1.

**16.** The figure shows a region consisting of all points inside a square that are closer to the center than to the sides of the square. Find the area of the region.

> **Figure for Problem 16 — points closer to the center than to the sides.** A square of side $2$ (each side labelled $2$) with its center marked by a dot. The shaded region around the center is bounded by four curved arcs, each bulging outward toward the middle of a side, meeting at corner points on the diagonals. Drawn here with the center at the origin, so the square is $-1 \le x, y \le 1$.

```plot
{ "title": "Figure for Problem 16 — the region inside the square closer to the center than to the sides", "width": 380, "height": 380,
  "xRange": [-1.2, 1.2], "yRange": [-1.2, 1.2], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"data": [[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]], "mode": "line", "color": "#000"},
             {"fn": "(1 - x*x)/2", "domain": [-0.4142, 0.4142], "color": "#24603a"},
             {"fn": "-(1 - x*x)/2", "domain": [-0.4142, 0.4142], "color": "#24603a"},
             {"param": {"x": "(1 - t*t)/2", "y": "t"}, "t": [-0.4142, 0.4142], "color": "#24603a"},
             {"param": {"x": "-(1 - t*t)/2", "y": "t"}, "t": [-0.4142, 0.4142], "color": "#24603a"}],
  "fills": [{"polygon": [[-0.414,0.414],[-0.345,0.44],[-0.276,0.462],[-0.207,0.479],[-0.138,0.49],[-0.069,0.498],[0,0.5],[0.069,0.498],[0.138,0.49],[0.207,0.479],[0.276,0.462],[0.345,0.44],[0.414,0.414],[0.44,0.345],[0.462,0.276],[0.479,0.207],[0.49,0.138],[0.498,0.069],[0.5,0],[0.498,-0.069],[0.49,-0.138],[0.479,-0.207],[0.462,-0.276],[0.44,-0.345],[0.414,-0.414],[0.345,-0.44],[0.276,-0.462],[0.207,-0.479],[0.138,-0.49],[0.069,-0.498],[0,-0.5],[-0.069,-0.498],[-0.138,-0.49],[-0.207,-0.479],[-0.276,-0.462],[-0.345,-0.44],[-0.414,-0.414],[-0.44,-0.345],[-0.462,-0.276],[-0.479,-0.207],[-0.49,-0.138],[-0.498,-0.069],[-0.5,0],[-0.498,0.069],[-0.49,0.138],[-0.479,0.207],[-0.462,0.276],[-0.44,0.345]], "color": "#e08a3c", "opacity": 0.35}],
  "points": [{"x": 0, "y": 0}],
  "annotations": [{"x": 0, "y": 1.1, "text": "2"}, {"x": 0, "y": -1.12, "text": "2"}, {"x": 1.1, "y": 0, "text": "2"}, {"x": -1.1, "y": 0, "text": "2"}] }
```

*Strategy.* Put the center at the origin, square $-1 \le x, y \le 1$. Near the top side, "closer to the center than to the side $y = 1$" means $\sqrt{x^2 + y^2} < 1 - y$, which squares to $y < (1 - x^2)/2$, a parabola. By symmetry, compute the area in one of the eight congruent pieces (for instance the part between the diagonal $y = x$ and the $y$-axis, under the parabola) and multiply by $8$. You need the $x$-coordinate where the parabola meets the diagonal: solve $x = (1 - x^2)/2$.

**17.** Evaluate $\displaystyle\lim_{n\to\infty} \left( \frac{1}{\sqrt{n}\sqrt{n+1}} + \frac{1}{\sqrt{n}\sqrt{n+2}} + \cdots + \frac{1}{\sqrt{n}\sqrt{n+n}} \right)$.

*Strategy.* Factor out $\tfrac1n$: each term is $\dfrac{1}{n}\cdot\dfrac{1}{\sqrt{1 + i/n}}$. That is a right Riemann sum for $\int_0^1 \dfrac{dx}{\sqrt{1+x}}$ (here $i/n$ plays the role of $x_i$ and $1/n$ is $\Delta x$). Evaluate the integral.

**18.** For any number $c$, we let $f_c(x)$ be the smaller of the two numbers $(x - c)^2$ and $(x - c - 2)^2$. Then we define $g(c) = \int_0^1 f_c(x)\,dx$. Find the maximum and minimum values of $g(c)$ if $-2 \le c \le 2$.

*Strategy.* The two parabolas have vertices at $x = c$ and $x = c + 2$ and cross midway, at $x = c + 1$; so $f_c(x) = (x-c)^2$ for $x \le c+1$ and $(x - c - 2)^2$ for $x \ge c+1$. Whether the crossing point $c + 1$ lies in $[0, 1]$ depends on $c$: split into cases $c \le -1$, $-1 \le c \le 0$, $c \ge 0$, write $g(c)$ as a polynomial on each, then find extreme values with the closed-interval method (check critical points and the endpoints $c = \pm 2$ and the case boundaries).

---

## Study guide

- **Must-do:** 1, 5, 6, 7, 12 (FTC1 with the Chain Rule in every disguise; Problem 6 is the classic trap of $x$ inside the integrand), 17 (recognizing a Riemann sum), 2 and 9 (optimizing an integral as a function of its limits).
- **Good stretch:** 8 (a ratio of two vanishing areas), 13 (integral + IVT/Rolle, a proof worth writing out), 15 (the "same derivative, same starting value" technique, which reappears in Chapter 9 and in deriving Taylor's formula with integral remainder), 16 (setting up a region from a distance condition).
- **For the ambitious:** 14 (an applied optimization where the geometry is the hard part) and 18 (case analysis of a piecewise integrand).

---

*End of Chapter 5 Problems Plus. Chapter 6 begins the applications of integration: areas between curves, volumes and work.*
