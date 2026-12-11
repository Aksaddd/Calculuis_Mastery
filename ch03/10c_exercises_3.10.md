# Section 3.10 — Exercises

*Covers pp. 252–254 top of the book (PDF pp. 280–282). Full set: Exercises 1–44, plus the Laboratory Project "Taylor Polynomials" (bottom of p. 253 to the top of p. 254, just before Section 3.11). Stewart groups them by instruction; I preserve his groupings and numbering exactly, add a short note after each group on the move that unlocks it, and redraw the one printed graph (Exercise 43) as a plot read off the book's grid.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available.
- `[GRAPH]` — graphing-calculator icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

**The two formulas behind the whole set.**

$$L(x) = f(a) + f'(a)(x - a) \qquad\qquad dy = f'(x)\,dx$$

In the first, $a$ is a base point where $f(a)$ and $f'(a)$ are easy, $x$ is a nearby input, and $L(x)$ is the tangent-line estimate of $f(x)$. In the second, $dx$ is a step (or measurement error) in $x$, and $dy$ is the change the tangent line predicts; the actual change is $\Delta y = f(x + dx) - f(x) \approx dy$. Relative error is $dy/y$; percentage error is $100\,dy/y$.

---

## Linearizations (Exercises 1–4)

**1–4.** Find the linearization $L(x)$ of the function at $a$.

**1.** $f(x) = x^4 + 3x^2, \quad a = -1$

**2.** $f(x) = \ln x, \quad a = 1$

**3.** `[HINT]` $f(x) = \cos x, \quad a = \pi/2$

**4.** $f(x) = x^{3/4}, \quad a = 16$

**Notes.** Three numbers per problem: $a$, $f(a)$, $f'(a)$. Then substitute into Equation 2 and simplify to $mx + b$ form. In 4, $16^{3/4} = (16^{1/4})^3 = 8$; work out $16^{-1/4}$ the same way.

---

## Linear approximations to compute roots (Exercises 5–6)

**5.** `[HINT]` `[GRAPH]` Find the linear approximation of the function $f(x) = \sqrt{1 - x}$ at $a = 0$ and use it to approximate the numbers $\sqrt{0.9}$ and $\sqrt{0.99}$. Illustrate by graphing $f$ and the tangent line.

**6.** `[GRAPH]` Find the linear approximation of the function $g(x) = \sqrt[3]{1 + x}$ at $a = 0$ and use it to approximate the numbers $\sqrt[3]{0.95}$ and $\sqrt[3]{1.1}$. Illustrate by graphing $g$ and the tangent line.

**Notes.** These are Example 1 again. The only thinking step is choosing the input: $\sqrt{0.9} = \sqrt{1 - x}$ means $x = 0.1$, *not* $x = 0.9$. Both functions are concave down, so expect overestimates.

---

## Verify a linear approximation and find where it is accurate (Exercises 7–10)

**7–10.** `[GRAPH]` Verify the given linear approximation at $a = 0$. Then determine the values of $x$ for which the linear approximation is accurate to within 0.1.

**7.** $\sqrt[3]{1 - x} \approx 1 - \tfrac{1}{3}x$

**8.** $\tan x \approx x$

**9.** `[HINT]` $1/(1 + 2x)^4 \approx 1 - 8x$

**10.** $e^x \approx 1 + x$

**Notes.** The verification is Equation 2 at $a = 0$. The accuracy question is Example 2: graph $y = f(x) - 0.1$, $y = f(x) + 0.1$ and the line together (or graph $|f(x) - L(x)|$ against the horizontal line $0.1$) and read off where the line leaves the band. For 10, $e^x \ge 1 + x$ always (concave up), so only the *lower* boundary $e^x - 0.1$ can be crossed.

---

## Differentials (Exercises 11–14)

**11–14.** Find the differential of each function.

**11.** (a) $y = x^2\sin 2x$ (b) $y = \ln\sqrt{1 + t^2}$

**12.** (a) $y = s/(1 + 2s)$ (b) $y = e^{-u}\cos u$

**13.** `[HINT]` (a) $y = \dfrac{u + 1}{u - 1}$ (b) $y = (1 + r^3)^{-2}$

**14.** (a) $y = e^{\tan \pi t}$ (b) $y = \sqrt{1 + \ln z}$

**Notes.** "Find the differential" means: differentiate with respect to whatever the variable is, then attach its differential: $dy = f'(t)\,dt$, $dy = f'(u)\,du$, and so on. The answer must contain $dx$ (or $dt$, $du$, $ds$, $dr$, $dz$). In 11(b), simplify first: $\ln\sqrt{1 + t^2} = \tfrac{1}{2}\ln(1 + t^2)$.

---

## Find and evaluate $dy$ (Exercises 15–18)

**15–18.** (a) Find the differential $dy$ and (b) evaluate $dy$ for the given values of $x$ and $dx$.

**15.** `[HINT]` $y = e^{x/10}, \quad x = 0, \quad dx = 0.1$

**16.** $y = 1/(x + 1), \quad x = 1, \quad dx = -0.01$

**17.** $y = \tan x, \quad x = \pi/4, \quad dx = -0.1$

**18.** $y = \cos x, \quad x = \pi/3, \quad dx = 0.05$

**Notes.** A negative $dx$ is allowed (it is a step to the left) and gives $dy$ the opposite sign of $f'(x)$. Keep $\pi$-values exact until the last line: $\sec^2(\pi/4) = 2$, $\sin(\pi/3) = \frac{\sqrt{3}}{2}$.

---

## Compare $\Delta y$ and $dy$, with a diagram (Exercises 19–22)

**19–22.** Compute $\Delta y$ and $dy$ for the given values of $x$ and $dx = \Delta x$. Then sketch a diagram like Figure 5 showing the line segments with lengths $dx$, $dy$, and $\Delta y$.

**19.** $y = 2x - x^2, \quad x = 2, \quad \Delta x = -0.4$

**20.** $y = \sqrt{x}, \quad x = 1, \quad \Delta x = 1$

**21.** $y = 2/x, \quad x = 4, \quad \Delta x = 1$

**22.** $y = e^x, \quad x = 0, \quad \Delta x = 0.5$

**Notes.** This is Example 3 plus Figure 5. $\Delta y$ uses the function twice; $dy$ uses the derivative once. In the sketch, the sign of $f''$ tells you whether the tangent ends above the curve ($dy > \Delta y$, concave down: 19 and 20) or below it ($dy < \Delta y$, concave up: 21 and 22). In 19 the step is to the left, so all three segments point "backwards."

---

## Estimate a number (Exercises 23–28)

**23–28.** Use a linear approximation (or differentials) to estimate the given number.

**23.** $(2.001)^5$

**24.** $e^{-0.015}$

**25.** $(8.06)^{2/3}$

**26.** $1/1002$

**27.** $\tan 44°$

**28.** $\sqrt{99.8}$

**Notes.** Invent the function and the base point yourself: the base point is the nearby "nice" number ($2$, $0$, $8$, $1000$, $45°$, $100$). In 27, the derivative formula for $\tan$ is a radian formula, so the step is $dx = -1° = -\frac{\pi}{180}$ radians.

---

## Explain an approximation (Exercises 29–31)

**29–31.** Explain, in terms of linear approximations or differentials, why the approximation is reasonable.

**29.** `[HINT]` $\sec 0.08 \approx 1$

**30.** $(1.01)^6 \approx 1.06$

**31.** $\ln 1.05 \approx 0.05$

**Notes.** In each case name $f$ and $a$, compute $L(x)$, and observe that $L$ evaluated at the given input is exactly the right-hand side. Exercise 30 is the first-order part of the binomial expansion, $(1 + x)^n \approx 1 + nx$; 31 is $\ln(1 + x) \approx x$, the reason small percentage returns and log returns are almost equal.

---

## Comparing three linearizations (Exercise 32)

**32.** Let

$$f(x) = (x - 1)^2 \qquad g(x) = e^{-2x}$$

and

$$h(x) = 1 + \ln(1 - 2x)$$

- (a) Find the linearizations of $f$, $g$, and $h$ at $a = 0$. What do you notice? How do you explain what happened?
- (b) `[GRAPH]` Graph $f$, $g$, and $h$ and their linear approximations. For which function is the linear approximation best? For which is it worst? Explain.

**Notes.** When three different functions share a value and a slope at $a$, they share a tangent line; they differ only in curvature. "Best" is decided by how small $|f''(0)|$ (the bending) is, and by which side each curve bends toward.

---

## Measurement error (Exercises 33–38)

**33.** `[HINT]` The edge of a cube was found to be 30 cm with a possible error in measurement of 0.1 cm. Use differentials to estimate the maximum possible error, relative error, and percentage error in computing (a) the volume of the cube and (b) the surface area of the cube.

**34.** The radius of a circular disk is given as 24 cm with a maximum error in measurement of 0.2 cm.
- (a) Use differentials to estimate the maximum error in the calculated area of the disk.
- (b) What is the relative error? What is the percentage error?

**35.** The circumference of a sphere was measured to be 84 cm with a possible error of 0.5 cm.
- (a) Use differentials to estimate the maximum error in the calculated surface area. What is the relative error?
- (b) Use differentials to estimate the maximum error in the calculated volume. What is the relative error?

**36.** Use differentials to estimate the amount of paint needed to apply a coat of paint 0.05 cm thick to a hemispherical dome with diameter 50 m.

**37.**
- (a) Use differentials to find a formula for the approximate volume of a thin cylindrical shell with height $h$, inner radius $r$, and thickness $\Delta r$.
- (b) What is the error involved in using the formula from part (a)?

**38.** One side of a right triangle is known to be 20 cm long and the opposite angle is measured as $30°$, with a possible error of $\pm 1°$.
- (a) Use differentials to estimate the error in computing the length of the hypotenuse.
- (b) What is the percentage error?

**Notes.** This is Example 4 and its Note. Write the quantity as a function of the *measured* variable, differentiate, and multiply by the maximum measurement error. In 35, the measured variable is the circumference $C$, so first express the radius as $r = C/(2\pi)$ and write $S$ and $V$ as functions of $C$ (or use the Chain Rule with $dr = dC/(2\pi)$). In 36, convert units: the thickness is $0.0005$ m, and a hemisphere has half the volume of a sphere. In 37(b), compare with the exact shell volume $\pi(r + \Delta r)^2h - \pi r^2h$. In 38, the hypotenuse is $20\csc\theta$, and $d\theta$ must be in radians.

---

## Relative error in physical and biological laws (Exercises 39–40)

**39.** If a current $I$ passes through a resistor with resistance $R$, Ohm's Law states that the voltage drop is $V = RI$. If $V$ is constant and $R$ is measured with a certain error, use differentials to show that the relative error in calculating $I$ is approximately the same (in magnitude) as the relative error in $R$.

**40.** `[HINT]` When blood flows along a blood vessel, the flux $F$ (the volume of blood per unit time that flows past a given point) is proportional to the fourth power of the radius $R$ of the blood vessel:

$$F = kR^4$$

(This is known as Poiseuille's Law; we will show why it is true in Section 8.4.) A partially clogged artery can be expanded by an operation called angioplasty, in which a balloon-tipped catheter is inflated inside the artery in order to widen it and restore the normal blood flow.

Show that the relative change in $F$ is about four times the relative change in $R$. How will a 5% increase in the radius affect the flow of blood?

**Notes.** Both are the "power rule for relative errors" from Part B: if $y = Cx^n$ then $dy/y = n\,dx/x$. For 39, solve Ohm's Law for $I = V/R$ first, so $n = -1$.

---

## Rules for differentials (Exercise 41)

**41.** Establish the following rules for working with differentials (where $c$ denotes a constant and $u$ and $v$ are functions of $x$).

- (a) $dc = 0$
- (b) $d(cu) = c\,du$
- (c) $d(u + v) = du + dv$
- (d) $d(uv) = u\,dv + v\,du$
- (e) $d\!\left(\dfrac{u}{v}\right) = \dfrac{v\,du - u\,dv}{v^2}$
- (f) $d(x^n) = nx^{n-1}\,dx$

**Notes.** Each rule is the matching derivative rule multiplied through by $dx$, using $du = u'(x)\,dx$ and $dv = v'(x)\,dx$. For (d): $d(uv) = (uv)'\,dx = (u'v + uv')\,dx = v\,(u'\,dx) + u\,(v'\,dx)$.

---

## The small-angle approximation (Exercise 42)

**42.** On page 431 of *Physics: Calculus*, 2d ed., by Eugene Hecht (Pacific Grove, CA: Brooks/Cole, 2000), in the course of deriving the formula $T = 2\pi\sqrt{L/g}$ for the period of a pendulum of length $L$, the author obtains the equation $a_T = -g\sin\theta$ for the tangential acceleration of the bob of the pendulum. He then says, "for small angles, the value of $\theta$ in radians is very nearly the value of $\sin\theta$; they differ by less than 2% out to about 20°."

- (a) Verify the linear approximation at 0 for the sine function:
$$\sin x \approx x$$
- (b) `[GRAPH]` Use a graphing device to determine the values of $x$ for which $\sin x$ and $x$ differ by less than 2%. Then verify Hecht's statement by converting from radians to degrees.

**Notes.** "Differ by less than 2%" is a *relative* condition: $\left|\frac{x - \sin x}{\sin x}\right| < 0.02$ (or relative to $x$; either reading gives about the same cutoff). Graph that ratio, find where it reaches 0.02, then multiply by $180/\pi$.

---

## Linear approximation from partial information (Exercises 43–44)

**43.** `[HINT]` Suppose that the only information we have about a function $f$ is that $f(1) = 5$ and the graph of its *derivative* is as shown.
- (a) Use a linear approximation to estimate $f(0.9)$ and $f(1.1)$.
- (b) Are your estimates in part (a) too large or too small? Explain.

> **Exercise 43 graph — $y = f'(x)$.** A square grid with unit spacing, $x$ from $-1$ to $5$ and $y$ from $-1$ to $5$ (one row of the grid lies below the $x$-axis); the ticks $0$ and $1$ are labelled on each axis. A magenta curve labelled $y = f'(x)$ comes down from the top left (about $(-0.75, 4.35)$), crosses the $y$-axis at $(0, 3)$, passes through $(1, 2)$, and keeps decreasing ever more slowly, to about $1.4$ at $x = 2$, $1$ at $x = 3$, and $0.5$ at $x = 4.85$. It stays above the $x$-axis throughout.

```plot
{
  "title": "Exercise 43 — the graph of the derivative y = f′(x)",
  "width": 420, "height": 340,
  "xRange": [-1, 5], "yRange": [-1, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "12/(x + 3) - 1", "domain": [-0.75, 4.85], "color": "#c2185b", "width": 2.4, "label": "y = f′(x)"}
  ],
  "points": [
    {"x": 0, "y": 3, "style": "filled", "color": "#c2185b"},
    {"x": 1, "y": 2, "style": "filled", "color": "#c2185b", "label": "(1, 2)"},
    {"x": 3, "y": 1, "style": "filled", "color": "#c2185b"}
  ],
  "caption": "Read off the grid: f′(0) = 3, f′(1) = 2, f′(3) = 1; f′ is decreasing and positive. (Curve fitted to these grid points as 12/(x + 3) − 1.)"
}
```

**44.** Suppose that we don't have a formula for $g(x)$ but we know that $g(2) = -4$ and $g'(x) = \sqrt{x^2 + 5}$ for all $x$.
- (a) Use a linear approximation to estimate $g(1.95)$ and $g(2.05)$.
- (b) Are your estimates in part (a) too large or too small? Explain.

**Notes.** You never need a formula for $f$ or $g$: Equation 2 needs only the value and the slope at the base point. For part (b), the derivative graph or formula tells you whether $f'$ is increasing or decreasing, which is the sign of $f''$, which decides whether the tangent lies above or below the curve. In 44, compute $g''(x)$ from the given $g'(x)$.

---

## Laboratory Project — Taylor Polynomials

`[GRAPH]` The tangent line approximation $L(x)$ is the best first-degree (linear) approximation to $f(x)$ near $x = a$ because $f(x)$ and $L(x)$ have the same rate of change (derivative) at $a$. For a better approximation than a linear one, let's try a second-degree (quadratic) approximation $P(x)$. In other words, we approximate a curve by a parabola instead of by a straight line. To make sure that the approximation is a good one, we stipulate the following:

| | Condition | Meaning |
|:---:|:---:|:---|
| (i) | $P(a) = f(a)$ | ($P$ and $f$ should have the same value at $a$.) |
| (ii) | $P'(a) = f'(a)$ | ($P$ and $f$ should have the same rate of change at $a$.) |
| (iii) | $P''(a) = f''(a)$ | (The slopes of $P$ and $f$ should change at the same rate at $a$.) |

**1.** Find the quadratic approximation $P(x) = A + Bx + Cx^2$ to the function $f(x) = \cos x$ that satisfies conditions (i), (ii), and (iii) with $a = 0$. Graph $P$, $f$, and the linear approximation $L(x) = 1$ on a common screen. Comment on how well the functions $P$ and $L$ approximate $f$.

**2.** Determine the values of $x$ for which the quadratic approximation $f(x) \approx P(x)$ in Problem 1 is accurate to within 0.1. [*Hint:* Graph $y = P(x)$, $y = \cos x - 0.1$, and $y = \cos x + 0.1$ on a common screen.]

**3.** To approximate a function $f$ by a quadratic function $P$ near a number $a$, it is best to write $P$ in the form

$$P(x) = A + B(x - a) + C(x - a)^2$$

Show that the quadratic function that satisfies conditions (i), (ii), and (iii) is

$$P(x) = f(a) + f'(a)(x - a) + \tfrac{1}{2}f''(a)(x - a)^2$$

**4.** Find the quadratic approximation to $f(x) = \sqrt{x + 3}$ near $a = 1$. Graph $f$, the quadratic approximation, and the linear approximation from Example 2 in Section 3.10 on a common screen. What do you conclude?

**5.** Instead of being satisfied with a linear or quadratic approximation to $f(x)$ near $x = a$, let's try to find better approximations with higher-degree polynomials. We look for an $n$th-degree polynomial

$$T_n(x) = c_0 + c_1(x - a) + c_2(x - a)^2 + c_3(x - a)^3 + \cdots + c_n(x - a)^n$$

such that $T_n$ and its first $n$ derivatives have the same values at $x = a$ as $f$ and its first $n$ derivatives. By differentiating repeatedly and setting $x = a$, show that these conditions are satisfied if $c_0 = f(a)$, $c_1 = f'(a)$, $c_2 = \frac{1}{2}f''(a)$, and in general

$$c_k = \frac{f^{(k)}(a)}{k!}$$

where $k! = 1 \cdot 2 \cdot 3 \cdot 4 \cdot \cdots \cdot k$. The resulting polynomial

$$T_n(x) = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \cdots + \frac{f^{(n)}(a)}{n!}(x - a)^n$$

is called the ***n*th-degree Taylor polynomial of $f$ centered at $a$**.

Here $f^{(k)}(a)$ is the $k$th derivative of $f$ at $a$, $k!$ ("$k$ factorial") is the product of the integers from 1 to $k$ (with $0! = 1$), and $c_k$ is the coefficient of $(x - a)^k$.

**6.** Find the 8th-degree Taylor polynomial centered at $a = 0$ for the function $f(x) = \cos x$. Graph $f$ together with the Taylor polynomials $T_2$, $T_4$, $T_6$, $T_8$ in the viewing rectangle $[-5, 5]$ by $[-1.4, 1.4]$ and comment on how well they approximate $f$.

**Strategy notes.** Problem 1 is three equations for three unknowns: $P(0) = A$, $P'(0) = B$, $P''(0) = 2C$, matched to $\cos 0$, $-\sin 0$, $-\cos 0$. Problem 3 is the same computation with $x - a$ in place of $x$. In Problem 4, the "linear approximation from Example 2" is $L(x) = \frac{7}{4} + \frac{x}{4}$ (found in Example 1 and studied in Example 2). The key fact in Problem 5 is that the $k$th derivative of $(x - a)^k$ is the constant $k!$, while the $k$th derivative of each lower power is $0$ and of each higher power vanishes at $x = a$. Problem 6 previews Section 11.10, where letting $n \to \infty$ gives the Taylor series, and Section 11.11, where the error $f(x) - T_n(x)$ is bounded.

> **Illustration (not a book figure) — $\cos x$ and its Taylor polynomials, in the viewing rectangle of Problem 6.** Each higher-degree polynomial hugs the cosine curve over a wider interval around $0$ before peeling away.

```plot
{
  "title": "Problem 6 setting — cos x with T₂, T₄, T₆, T₈ on [−5, 5] by [−1.4, 1.4]",
  "width": 520, "height": 320,
  "xRange": [-5, 5], "yRange": [-1.4, 1.4],
  "xStep": 1, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "cos(x)", "color": "#1f2430", "width": 2.6, "label": "cos x"},
    {"fn": "1 - x^2/2", "color": "#c2185b", "width": 1.6, "label": "T₂"},
    {"fn": "1 - x^2/2 + x^4/24", "color": "#e07b39", "width": 1.6, "label": "T₄"},
    {"fn": "1 - x^2/2 + x^4/24 - x^6/720", "color": "#2e7d32", "width": 1.6, "label": "T₆"},
    {"fn": "1 - x^2/2 + x^4/24 - x^6/720 + x^8/40320", "color": "#1f9bd1", "width": 1.6, "label": "T₈"}
  ],
  "caption": "The linearization L(x) = 1 is T₁ (= T₀ here); each new term extends the region of good fit."
}
```

**Why the project matters.** It is the bridge from this section to Chapter 11. Linearization is the first rung of a ladder: value, slope, curvature, and so on. In quantitative finance the second rung is everywhere: a bond's price change is approximated by duration (first derivative) plus convexity (second derivative), and an option's by delta plus gamma, exactly $f'(a)\,dx + \frac{1}{2}f''(a)(dx)^2$.

---

## Study guide

**Must-do (the core skills):**
- **1, 3, 4** — the linearization recipe: $a$, $f(a)$, $f'(a)$, substitute.
- **5** — linearize, choose the right input, and decide over/underestimate.
- **13, 15** — differentials as $dy = f'(x)\,dx$, with and without numbers.
- **19, 21** — $\Delta y$ versus $dy$ with the Figure 5 picture; one concave down, one concave up.
- **23, 27, 28** — estimating numbers by inventing $f$ and $a$; 27 tests radians.
- **33, 34** — measurement error, relative error and percentage error: the most common exam application.
- **43, 44** — linear approximation without a formula, plus the concavity argument for over/under.

**High value (targeted):**
- **9** — the Example 2 accuracy question for a function with steep curvature.
- **29–31** — explaining standard approximations; 30 and 31 are the binomial and log approximations used constantly in finance ($(1 + r)^n \approx 1 + nr$, $\ln(1 + r) \approx r$).
- **32** — same tangent line, different curvature: the cleanest illustration of what the linearization cannot see.
- **35, 38** — error propagation through an intermediate variable (circumference to radius; an angle in radians).
- **39, 40** — the power rule for relative errors; 40 is a striking medical fact (a 5% wider artery carries about 20% more blood).
- **42** — the small-angle approximation, with the relative-error reading of "2%."

**Medium value (pick a few):** 2, 6, 7, 8, 10, 11, 12, 14, 16–18, 20, 22, 24–26, 36, 37, 41.

**For quantitative work:** 30, 31, 40 and the Laboratory Project. Relative errors multiplying by the exponent is the elasticity of economics, the log-return approximation of finance, and (with the project's second-order term) the duration-convexity and delta-gamma expansions of risk management.

---

*End of Unit 3 of Section 3.10 (the exercises and the Laboratory Project). Section 3.11 — Hyperbolic Functions comes next.*
