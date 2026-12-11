# Section 3.11 — Exercises

*Covers pp. 259–261 top of the book (PDF pp. 287–289). Full set: Exercises 1–57 (the last five, 53–57, sit at the top of p. 261, just before the Chapter 3 Review). Stewart groups them by instruction; I preserve his groupings and numbering exactly, add a short note after each group on the move that unlocks it, and redraw the one printed graph (Exercise 51).*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available.
- `[GRAPH]` — graphing-calculator icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

**The facts behind the whole set.**

$$\sinh x = \frac{e^x - e^{-x}}{2}, \qquad \cosh x = \frac{e^x + e^{-x}}{2}, \qquad \cosh^2 x - \sinh^2 x = 1$$

$$(\sinh x)' = \cosh x, \quad (\cosh x)' = \sinh x, \quad (\tanh x)' = \operatorname{sech}^2 x, \quad (\sinh^{-1} x)' = \frac{1}{\sqrt{1 + x^2}}, \quad (\tanh^{-1} x)' = \frac{1}{1 - x^2}$$

Here $x$ is any real number (restricted to the domain of each function), $e$ is the base of the natural logarithm, and the remaining functions are built from these: $\tanh = \sinh/\cosh$, $\operatorname{sech} = 1/\cosh$, $\operatorname{csch} = 1/\sinh$, $\coth = \cosh/\sinh$. The full derivative tables are Table 1 (Part A) and Table 6 (Part B); the logarithmic formulas for the inverses are (3)–(5) of Part B.

---

## Numerical values (Exercises 1–6)

**1–6.** Find the numerical value of each expression.

**1.** (a) $\sinh 0$ (b) $\cosh 0$

**2.** (a) $\tanh 0$ (b) $\tanh 1$

**3.** (a) $\sinh(\ln 2)$ (b) $\sinh 2$

**4.** (a) $\cosh 3$ (b) $\cosh(\ln 3)$

**5.** (a) $\operatorname{sech} 0$ (b) $\cosh^{-1} 1$

**6.** (a) $\sinh 1$ (b) $\sinh^{-1} 1$

**Notes.** Go back to the definitions every time. The arguments $\ln 2$ and $\ln 3$ are chosen so that $e^{\ln a} = a$ and $e^{-\ln a} = 1/a$ make the answer an exact fraction. For the inverses, use Definition (2) ("what $y$ gives $\cosh y = 1$?") or Formulas (3)–(4). Where the answer is not a neat number (like $\tanh 1$ or $\sinh 2$), give the exact expression in $e$ and then a decimal.

---

## Prove the identity (Exercises 7–19)

**7–19.** Prove the identity.

**7.** $\sinh(-x) = -\sinh x$
(This shows that $\sinh$ is an odd function.)

**8.** $\cosh(-x) = \cosh x$
(This shows that $\cosh$ is an even function.)

**9.** `[HINT]` $\cosh x + \sinh x = e^x$

**10.** $\cosh x - \sinh x = e^{-x}$

**11.** $\sinh(x + y) = \sinh x\cosh y + \cosh x\sinh y$

**12.** $\cosh(x + y) = \cosh x\cosh y + \sinh x\sinh y$

**13.** $\coth^2 x - 1 = \operatorname{csch}^2 x$

**14.** $\tanh(x + y) = \dfrac{\tanh x + \tanh y}{1 + \tanh x\tanh y}$

**15.** `[HINT]` $\sinh 2x = 2\sinh x\cosh x$

**16.** $\cosh 2x = \cosh^2 x + \sinh^2 x$

**17.** `[HINT]` $\tanh(\ln x) = \dfrac{x^2 - 1}{x^2 + 1}$

**18.** $\dfrac{1 + \tanh x}{1 - \tanh x} = e^{2x}$

**19.** $(\cosh x + \sinh x)^n = \cosh nx + \sinh nx$
($n$ any real number)

**Notes.** Two strategies, and you should know when each is quicker.
- **Definitions (Example 1(a)).** Replace every hyperbolic function by exponentials and simplify. This always works and is the right tool for 7–12 and 17.
- **Already-proved identities.** Once 9–12 are known, the rest follow with almost no algebra: 13 is Example 1(a) divided by $\sinh^2 x$; 14 is 11 divided by 12 (then divide top and bottom by $\cosh x\cosh y$); 15 and 16 are 11 and 12 with $y = x$; 18 is $\frac{\cosh x + \sinh x}{\cosh x - \sinh x}$ after multiplying top and bottom by $\cosh x$, then 9 and 10; and 19 is 9 raised to the $n$th power, read backwards with 9 applied to $nx$.

Exercise 19 is the hyperbolic De Moivre's formula: compare $(\cos x + i\sin x)^n = \cos nx + i\sin nx$.

---

## Values from one value (Exercises 20–21)

**20.** If $\tanh x = \frac{12}{13}$, find the values of the other hyperbolic functions at $x$.

**21.** If $\cosh x = \frac{5}{3}$ and $x > 0$, find the values of the other hyperbolic functions at $x$.

**Notes.** This is the hyperbolic version of "given $\sin\theta$, find the other five trig functions." Use $1 - \tanh^2 x = \operatorname{sech}^2 x$ in 20 (then $\cosh = 1/\operatorname{sech}$, $\sinh = \tanh\cdot\cosh$), and $\cosh^2 x - \sinh^2 x = 1$ in 21. Signs: $\cosh$ and $\operatorname{sech}$ are always positive; $\sinh$, $\tanh$, $\operatorname{csch}$ and $\coth$ have the sign of $x$. That is why 21 tells you $x > 0$, and why 20 needs no such condition ($\tanh x > 0$ already forces $x > 0$).

---

## Graphs of the reciprocal functions (Exercise 22)

**22.** `[GRAPH]`
- (a) Use the graphs of $\sinh$, $\cosh$, and $\tanh$ in Figures 1–3 to draw the graphs of $\operatorname{csch}$, $\operatorname{sech}$, and $\coth$.
- (b) Check the graphs that you sketched in part (a) by using a graphing device to produce them.

(The graphing icon is printed beside part (b).)

**Notes.** Graphing $1/f$ from $f$: where $f = 0$, $1/f$ has a vertical asymptote; where $|f| \to \infty$, $1/f \to 0$; where $f = \pm 1$, so does $1/f$; and $1/f$ is large where $f$ is small. $\operatorname{sech}$ is a bell-shaped hump with maximum $1$ at $0$; $\operatorname{csch}$ and $\coth$ have a vertical asymptote at $0$ because $\sinh 0 = 0$.

---

## Limits (Exercise 23)

**23.** Use the definitions of the hyperbolic functions to find each of the following limits.

| | | | |
|:---|:---|:---|:---|
| (a) $\displaystyle\lim_{x \to \infty} \tanh x$ | (b) $\displaystyle\lim_{x \to -\infty} \tanh x$ | (c) $\displaystyle\lim_{x \to \infty} \sinh x$ | (d) $\displaystyle\lim_{x \to -\infty} \sinh x$ |
| (e) $\displaystyle\lim_{x \to \infty} \operatorname{sech} x$ | (f) $\displaystyle\lim_{x \to \infty} \coth x$ | (g) $\displaystyle\lim_{x \to 0^+} \coth x$ | (h) $\displaystyle\lim_{x \to 0^-} \coth x$ |
| (i) $\displaystyle\lim_{x \to -\infty} \operatorname{csch} x$ | | | |

**Notes.** Limits at $\pm\infty$ are Section 2.6 technique: divide numerator and denominator by the dominant exponential ($e^x$ as $x \to \infty$, $e^{-x}$ as $x \to -\infty$), using $e^{-x} \to 0$ as $x \to \infty$. The one-sided limits at $0$ in (g) and (h) are infinite limits (Section 2.2): $\cosh 0 = 1$ while $\sinh x \to 0$ with the sign of $x$.

---

## Proving the formulas of the section (Exercises 24–29)

**24.** Prove the formulas given in Table 1 for the derivatives of the functions (a) $\cosh$, (b) $\tanh$, (c) $\operatorname{csch}$, (d) $\operatorname{sech}$, and (e) $\coth$.

**25.** Give an alternative solution to Example 3 by letting $y = \sinh^{-1} x$ and then using Exercise 9 and Example 1(a) with $x$ replaced by $y$.

**26.** Prove Equation 4.

**27.** Prove Equation 5 using (a) the method of Example 3 and (b) Exercise 18 with $x$ replaced by $y$.

**28.** For each of the following functions (i) give a definition like those in (2), (ii) sketch the graph, and (iii) find a formula similar to Equation 3.
- (a) $\operatorname{csch}^{-1}$ (b) $\operatorname{sech}^{-1}$ (c) $\coth^{-1}$

**29.** Prove the formulas given in Table 6 for the derivatives of the following functions.
- (a) $\cosh^{-1}$ (b) $\tanh^{-1}$ (c) $\operatorname{csch}^{-1}$
- (d) $\operatorname{sech}^{-1}$ (e) $\coth^{-1}$

**Notes.** These are the section's own derivations; doing them is the best way to own the tables.
- **24:** definitions for (a); Quotient Rule (or Chain Rule on a reciprocal) plus Example 1 for the rest.
- **25:** with $y = \sinh^{-1} x$, Example 1(a) gives $\cosh y = \sqrt{1 + x^2}$ (positive root), and Exercise 9 gives $e^y = \cosh y + \sinh y$. Take $\ln$.
- **26 and 27(a):** the recipe of Example 3 (quadratic in $e^y$). In 26 both roots are positive; it is $y \ge 0$ that selects one.
- **27(b):** with $x = \tanh y$, Exercise 18 says $\frac{1 + x}{1 - x} = e^{2y}$; solve for $y$.
- **28:** the domain restrictions matter. $\operatorname{sech}$ is not one-to-one, so restrict it to $[0, \infty)$ as with $\cosh$.
- **29:** Solution 1 of Example 4 (implicit differentiation plus an identity) handles every row; watch the absolute value in $\operatorname{csch}^{-1}$, which comes from $\coth y$ having the sign of $y$.

---

## Find the derivative (Exercises 30–47)

**30–47.** Find the derivative. Simplify where possible.

**30.** $f(x) = \tanh(1 + e^{2x})$

**31.** $f(x) = x\sinh x - \cosh x$

**32.** $g(x) = \cosh(\ln x)$

**33.** $h(x) = \ln(\cosh x)$

**34.** $y = x\coth(1 + x^2)$

**35.** `[HINT]` $y = e^{\cosh 3x}$

**36.** $f(t) = \operatorname{csch} t\,(1 - \ln\operatorname{csch} t)$

**37.** $f(t) = \operatorname{sech}^2(e^t)$

**38.** $y = \sinh(\cosh x)$

**39.** $y = \arctan(\tanh x)$

**40.** $y = \sqrt[4]{\dfrac{1 + \tanh x}{1 - \tanh x}}$

**41.** $G(x) = \dfrac{1 - \cosh x}{1 + \cosh x}$

**42.** $y = x^2\sinh^{-1}(2x)$

**43.** $y = \tanh^{-1}\sqrt{x}$

**44.** $y = x\tanh^{-1} x + \ln\sqrt{1 - x^2}$

**45.** `[HINT]` $y = x\sinh^{-1}(x/3) - \sqrt{9 + x^2}$

**46.** $y = \operatorname{sech}^{-1}\sqrt{1 - x^2}, \quad x > 0$

**47.** $y = \coth^{-1}\sqrt{x^2 + 1}$

**Notes.** Each is a Table 1 or Table 6 entry inside the Chain, Product, or Quotient Rule (Example 2 and Example 5 are the models). Look for simplifications *before* differentiating: in 32, $\cosh(\ln x) = \frac{x + x^{-1}}{2}$; in 40, Exercise 18 turns the radicand into $e^{2x}$, so $y = e^{x/2}$. And *after*: 31, 44 and 45 are built so that terms cancel, leaving one clean term. In 46 and 47, simplify the expression under the root after squaring, and use $x > 0$ to remove an absolute value.

---

## Applications: arches, waves, and hanging cables (Exercises 48–52)

**48.** `[GRAPH]` The Gateway Arch in St. Louis was designed by Eero Saarinen and was constructed using the equation

$$y = 211.49 - 20.96\cosh 0.03291765x$$

for the central curve of the arch, where $x$ and $y$ are measured in meters and $|x| \le 91.20$.
- (a) Graph the central curve.
- (b) What is the height of the arch at its center?
- (c) At what points is the height 100 m?
- (d) What is the slope of the arch at the points in part (c)?

(The graphing icon is printed beside part (a).)

**49.** If a water wave with length $L$ moves with velocity $v$ in a body of water with depth $d$, then

$$v = \sqrt{\frac{gL}{2\pi}\tanh\!\left(\frac{2\pi d}{L}\right)}$$

where $g$ is the acceleration due to gravity. (See Figure 5.) Explain why the approximation

$$v \approx \sqrt{\frac{gL}{2\pi}}$$

is appropriate in deep water.

**50.** `[GRAPH]` A flexible cable always hangs in the shape of a catenary $y = c + a\cosh(x/a)$, where $c$ and $a$ are constants and $a > 0$ (see Figure 4 and Exercise 52). Graph several members of the family of functions $y = a\cosh(x/a)$. How does the graph change as $a$ varies?

**51.** `[HINT]` A telephone line hangs between two poles 14 m apart in the shape of the catenary $y = 20\cosh(x/20) - 15$, where $x$ and $y$ are measured in meters.
- (a) Find the slope of this curve where it meets the right pole.
- (b) Find the angle $\theta$ between the line and the pole.

> **Exercise 51 figure — the telephone line between two poles.** Axes $x$ and $y$ with origin $0$; the $x$-axis is marked at $-7$ and $7$ and the $y$-axis at $5$. Two vertical brown poles stand at $x = -7$ and $x = 7$. A magenta cable hangs between them, sagging to its lowest point $(0, 5)$ on the $y$-axis and rising to meet each pole a little higher up (about $6.2$ m). The cable continues slightly past each pole. At the right pole, a short tangent line is drawn and the angle $\theta$ between the cable's tangent and the pole (measured from the pole's upward direction) is marked.

```plot
{
  "title": "Exercise 51 — y = 20 cosh(x/20) − 15 between poles at x = ±7",
  "width": 480, "height": 300,
  "xRange": [-9, 9], "yRange": [0, 8],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "20*cosh(x/20) - 15", "domain": [-8.5, 8.5], "color": "#c2185b", "width": 2.2, "label": "y = 20 cosh(x/20) − 15"}
  ],
  "lines": [
    {"type": "vertical", "x": -7, "yRange": [0, 6.24], "color": "#b07a4a", "width": 3},
    {"type": "vertical", "x": 7, "yRange": [0, 6.24], "color": "#b07a4a", "width": 3},
    {"from": [5.2, 5.6], "to": [8.8, 6.89], "color": "#1f2430", "width": 1, "dash": "4 3"}
  ],
  "points": [
    {"x": 0, "y": 5, "style": "filled", "color": "#c2185b", "label": "5", "labelDx": 6, "labelDy": 14},
    {"x": 7, "y": 6.2376, "style": "filled", "color": "#1f2430"}
  ],
  "annotations": [
    {"x": 7.25, "y": 7.1, "text": "θ"}
  ],
  "caption": "Dashed: the tangent to the cable at the right pole; θ is measured between it and the pole."
}
```

**52.** Using principles from physics it can be shown that when a cable is hung between two poles, it takes the shape of a curve $y = f(x)$ that satisfies the differential equation

$$\frac{d^2 y}{dx^2} = \frac{\rho g}{T}\sqrt{1 + \left(\frac{dy}{dx}\right)^2}$$

where $\rho$ is the linear density of the cable, $g$ is the acceleration due to gravity, and $T$ is the tension in the cable at its lowest point, and the coordinate system is chosen appropriately. Verify that the function

$$y = f(x) = \frac{T}{\rho g}\cosh\!\left(\frac{\rho g x}{T}\right)$$

is a solution of this differential equation.

**Notes.**
- **48:** the center is $x = 0$, where $\cosh 0 = 1$. For (c), set $y = 100$, isolate $\cosh(0.03291765x)$, and apply $\cosh^{-1}$ via Formula (4); there are two symmetric answers. For (d), differentiate with the Chain Rule (the inner derivative is the constant $0.03291765$).
- **49:** "Deep water" means $d$ is large compared with $L$, so $2\pi d/L$ is large; use Exercise 23(a).
- **50:** the vertex of $y = a\cosh(x/a)$ is at $(0, a)$, and near it $y \approx a + \frac{x^2}{2a}$: larger $a$ raises the bottom and flattens the curve.
- **51:** the right pole is at $x = 7$. The slope $m = y'(7)$ is $\tan$ of the angle the tangent makes with the *horizontal*; the angle with the vertical pole is the complement, $\theta = 90^\circ - \tan^{-1} m$.
- **52:** write $k = \rho g/T$ so $f(x) = \frac{1}{k}\cosh kx$. Compute $f'$ and $f''$, and simplify $\sqrt{1 + \sinh^2 kx}$ with Example 1(a), remembering $\cosh > 0$.

---

## Further problems (Exercises 53–57)

**53.** `[HINT]`
- (a) Show that any function of the form
$$y = A\sinh mx + B\cosh mx$$
satisfies the differential equation $y'' = m^2 y$.
- (b) Find $y = y(x)$ such that $y'' = 9y$, $y(0) = -4$, and $y'(0) = 6$.

**54.** Evaluate $\displaystyle\lim_{x \to \infty} \frac{\sinh x}{e^x}$.

**55.** At what point of the curve $y = \cosh x$ does the tangent have slope 1?

**56.** If $x = \ln(\sec\theta + \tan\theta)$, show that $\sec\theta = \cosh x$.

**57.** Show that if $a \ne 0$ and $b \ne 0$, then there exist numbers $\alpha$ and $\beta$ such that $ae^x + be^{-x}$ equals either $\alpha\sinh(x + \beta)$ or $\alpha\cosh(x + \beta)$. In other words, almost every function of the form $f(x) = ae^x + be^{-x}$ is a shifted and stretched hyperbolic sine or cosine function.

**Notes.**
- **53:** in (a) differentiate twice with the Chain Rule; in (b) match $m^2 = 9$, then use $\sinh 0 = 0$, $\cosh 0 = 1$ to read $B$ from $y(0)$ and $A$ from $y'(0)$. This is the hyperbolic analogue of simple harmonic motion, and it reappears in Section 17.1.
- **54:** write $\sinh x$ by its definition and divide by $e^x$ term by term.
- **55:** solve $\sinh x = 1$ with Formula (3); the $y$-coordinate then follows from $\cosh^2 - \sinh^2 = 1$.
- **56:** compute $e^x$ and $e^{-x}$ from the given $x$ and substitute into the definition of $\cosh$; rationalize $\frac{1}{\sec\theta + \tan\theta}$ using $\sec^2\theta - \tan^2\theta = 1$.
- **57:** expand $\alpha\sinh(x + \beta)$ and $\alpha\cosh(x + \beta)$ in exponentials and match coefficients of $e^x$ and $e^{-x}$; whether $ab > 0$ or $ab < 0$ decides which of the two forms works. This is the hyperbolic version of writing $a\cos x + b\sin x$ as one shifted cosine.

---

## Study guide

**Must-do (the core skills):**
- **3, 4** — evaluating at $\ln a$: the most common exam question on definitions.
- **9, 11, 15, 17** — identity proofs by definitions, and by reusing earlier identities.
- **21** — all six values from one, with the sign reasoning.
- **23** — limits at infinity and at $0$; they explain every asymptote in Figures 1–3 and 8–10.
- **26 or 27** — invert a hyperbolic function by the quadratic-in-$e^y$ recipe.
- **29(a), (b)** — derive two rows of Table 6 by implicit differentiation.
- **30, 33, 35, 39, 43, 45** — Chain Rule drill with both tables; 45 shows a designed cancellation.
- **48, 51** — the catenary in real units: height, solving $\cosh u = c$, slope and angle.
- **52, 53** — hyperbolic functions as solutions of differential equations: the main reason they matter later.

**Why this section pays off later.** The inverse hyperbolic functions are antiderivatives you will need in Chapter 7 (integrals of $1/\sqrt{x^2 \pm 1}$), the catenary returns in arc-length problems (Section 8.1), and $y'' = m^2 y$ is a template for the second-order equations of Chapter 17. In probability and data work, $\tanh$ is the centered logistic curve and $\tanh^{-1}$ is Fisher's $z$-transformation of a correlation.

---

*End of Unit 3 of Section 3.11, and of Section 3.11. Next: the Chapter 3 Review.*
