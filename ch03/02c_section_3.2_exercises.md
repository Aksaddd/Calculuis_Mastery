# Section 3.2 — Exercises

*Covers pp. 187–189 of the book (PDF pp. 215–217). Full set: Exercises 1–58. Stewart groups them by technique; I preserve his groupings and numbering exactly, and add the two graph figures (Exercises 47 and 48) as plots read off the book's grids.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small graphing-calculator icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Two ways: rule versus simplifying first (Exercises 1–2)

**1.** Find the derivative of $y = (x^2 + 1)(x^3 + 1)$ in two ways: by using the Product Rule and by performing the multiplication first. Do your answers agree?

**2.** Find the derivative of the function

$$F(x) = \frac{x - 3x\sqrt{x}}{\sqrt{x}}$$

in two ways: by using the Quotient Rule and by simplifying first. Show that your answers are equivalent. Which method do you prefer?

**Why these two come first.** They are the Section's two "Solution 1 vs Solution 2" lessons (Example 2 and the Note) turned into drills. In Exercise 2, dividing by $\sqrt{x}$ gives $F(x) = x^{1/2} - 3x$ in one line.

---

## Differentiate (Exercises 3–26)

**3–26.** Differentiate.

**3.** $f(x) = (x^3 + 2x)e^x$

**4.** $g(x) = \sqrt{x}\,e^x$

**5.** $y = \dfrac{e^x}{x^2}$

**6.** $y = \dfrac{e^x}{1 + x}$

**7.** $g(x) = \dfrac{3x - 1}{2x + 1}$

**8.** $f(t) = \dfrac{2t}{4 + t^2}$

**9.** $V(x) = (2x^3 + 3)(x^4 - 2x)$

**10.** $Y(u) = (u^{-2} + u^{-3})(u^5 - 2u^2)$

**11.** `[HINT]` $F(y) = \left(\dfrac{1}{y^2} - \dfrac{3}{y^4}\right)(y + 5y^3)$

**12.** $R(t) = (t + e^t)\left(3 - \sqrt{t}\,\right)$

**13.** $y = \dfrac{x^3}{1 - x^2}$

**14.** $y = \dfrac{x + 1}{x^3 + x - 2}$

**15.** $y = \dfrac{t^2 + 2}{t^4 - 3t^2 + 1}$

**16.** $y = \dfrac{t}{(t - 1)^2}$

**17.** $y = (r^2 - 2r)e^r$

**18.** $y = \dfrac{1}{s + ke^s}$

**19.** $y = \dfrac{v^3 - 2v\sqrt{v}}{v}$

**20.** $z = w^{3/2}(w + ce^w)$

**21.** $f(t) = \dfrac{2t}{2 + \sqrt{t}}$

**22.** $g(t) = \dfrac{t - \sqrt{t}}{t^{1/3}}$

**23.** $f(x) = \dfrac{A}{B + Ce^x}$

**24.** $f(x) = \dfrac{1 - xe^x}{x + e^x}$

**25.** `[HINT]` $f(x) = \dfrac{x}{x + \dfrac{c}{x}}$

**26.** $f(x) = \dfrac{ax + b}{cx + d}$

**Triage before you differentiate.** For each function, first ask: *product, quotient, or something I can rewrite?*
- **Rewrite first** (monomial denominator or polynomial product): 9, 10, 11, 19, 22 — multiply out or divide term by term, then use the Power Rule.
- **Product Rule required** ($e^x$ factor): 3, 4, 12, 17, 20.
- **Quotient Rule required** (sum in the denominator): 5–8, 13–16, 18, 21, 23, 24, 26; for 25, clear the compound fraction first.
- In 20, 23 and 26 the letters $a, b, c, d, A, B, C$ (and $k$ in 18) are constants, as in Example 2's margin note.
- **Exercise 23 is the logistic function** in disguise: $A/(B + Ce^{x})$ is the same S-shaped curve as the sigmoid $1/(1 + e^{-x})$ of logistic regression and the logistic growth model of Section 9.4.
- **Exercise 26** (a Möbius / linear fractional function) has the beautifully compact answer $\dfrac{ad - bc}{(cx + d)^2}$: the derivative is identically zero exactly when $ad - bc = 0$, i.e., when the "function" is really a constant.

---

## First and second derivatives (Exercises 27–30)

**27–30.** Find $f'(x)$ and $f''(x)$.

**27.** $f(x) = x^4e^x$

**28.** $f(x) = x^{5/2}e^x$

**29.** $f(x) = \dfrac{x^2}{1 + 2x}$

**30.** $f(x) = \dfrac{x}{3 + e^x}$

---

## Tangent lines (Exercises 31–32)

**31–32.** Find an equation of the tangent line to the given curve at the specified point.

**31.** $y = \dfrac{2x}{x + 1}$, $\quad (1, 1)$

**32.** $y = \dfrac{e^x}{x}$, $\quad (1, e)$

---

## Tangent and normal lines (Exercises 33–34)

**33–34.** Find equations of the tangent line and normal line to the given curve at the specified point.

**33.** `[HINT]` $y = 2xe^x$, $\quad (0, 0)$

**34.** $y = \dfrac{\sqrt{x}}{x + 1}$, $\quad (4, 0.4)$

(Recall from Section 3.1: the normal line is perpendicular to the tangent, so its slope is $-1/m$ where $m$ is the tangent slope, provided $m \neq 0$.)

---

## Named curves and graphical checks (Exercises 35–40)

**35.**
- (a) The curve $y = 1/(1 + x^2)$ is called a **witch of Maria Agnesi**. Find an equation of the tangent line to this curve at the point $\left(-1, \tfrac{1}{2}\right)$.
- (b) `[GRAPH]` Illustrate part (a) by graphing the curve and the tangent line on the same screen.

**36.** `[HINT]`
- (a) The curve $y = x/(1 + x^2)$ is called a **serpentine**. Find an equation of the tangent line to this curve at the point $(3, 0.3)$.
- (b) `[GRAPH]` Illustrate part (a) by graphing the curve and the tangent line on the same screen.

**37.**
- (a) If $f(x) = e^x/x^3$, find $f'(x)$.
- (b) `[GRAPH]` Check to see that your answer to part (a) is reasonable by comparing the graphs of $f$ and $f'$.

**38.**
- (a) If $f(x) = x/(x^2 - 1)$, find $f'(x)$.
- (b) `[GRAPH]` Check to see that your answer to part (a) is reasonable by comparing the graphs of $f$ and $f'$.

**39.**
- (a) If $f(x) = (x - 1)e^x$, find $f'(x)$ and $f''(x)$.
- (b) `[GRAPH]` Check to see that your answers to part (a) are reasonable by comparing the graphs of $f$, $f'$, and $f''$.

**40.** `[HINT]`
- (a) If $f(x) = x/(x^2 + 1)$, find $f'(x)$ and $f''(x)$.
- (b) `[GRAPH]` Check to see that your answers to part (a) are reasonable by comparing the graphs of $f$, $f'$, and $f''$.

**The two named curves.** For reference (this is the "graph" of parts (b), without the tangent lines you are asked to find):

```plot
{
  "title": "Exercises 35–36 — the witch of Agnesi and the serpentine",
  "width": 480, "height": 280,
  "xRange": [-5, 5], "yRange": [-0.7, 1.2],
  "xStep": 1, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "1/(1 + x*x)", "color": "#1f9bd1", "width": 2.2, "label": "witch: y = 1/(1 + x²)"},
    {"fn": "x/(1 + x*x)", "color": "#c2185b", "width": 2.2, "label": "serpentine: y = x/(1 + x²)"}
  ],
  "points": [
    {"x": -1, "y": 0.5, "style": "filled", "color": "#1f9bd1", "label": "(−1, ½)", "labelDx": -50},
    {"x": 3, "y": 0.3, "style": "filled", "color": "#c2185b", "label": "(3, 0.3)"}
  ],
  "caption": "The points of tangency asked for in 35(a) and 36(a). The witch is the Cauchy probability density up to the factor 1/π."
}
```

**Probability aside.** The witch of Agnesi, scaled by $1/\pi$, is the density of the **Cauchy distribution** — the standard example of a distribution with no mean (its tails are too heavy). The serpentine is $\tfrac12$ times the derivative of $\ln(1 + x^2)$, a fact you will be able to verify after Section 3.6.

---

## Values of derivatives at a point (Exercises 41–46)

**41.** If $f(x) = x^2/(1 + x)$, find $f''(1)$.

**42.** If $g(x) = x/e^x$, find $g^{(n)}(x)$.

**43.** `[HINT]` Suppose that $f(5) = 1$, $f'(5) = 6$, $g(5) = -3$, and $g'(5) = 2$. Find the following values.
- (a) $(fg)'(5)$
- (b) $(f/g)'(5)$
- (c) $(g/f)'(5)$

**44.** Suppose that $f(2) = -3$, $g(2) = 4$, $f'(2) = -2$, and $g'(2) = 7$. Find $h'(2)$.
- (a) $h(x) = 5f(x) - 4g(x)$
- (b) $h(x) = f(x)\,g(x)$
- (c) $h(x) = \dfrac{f(x)}{g(x)}$
- (d) $h(x) = \dfrac{g(x)}{1 + f(x)}$

**45.** `[HINT]` If $f(x) = e^x g(x)$, where $g(0) = 2$ and $g'(0) = 5$, find $f'(0)$.

**46.** If $h(2) = 4$ and $h'(2) = -3$, find

$$\left.\frac{d}{dx}\left(\frac{h(x)}{x}\right)\right|_{x=2}$$

**The pattern (Example 3 again).** In 43–46 you never know the functions, only their values and slopes at one point. Write the rule symbolically first, *then* substitute the numbers. In 43(b) vs 43(c), notice that $(g/f)'$ is not $1/(f/g)'$ — compute both and compare.

---

## Reading values from graphs (Exercises 47–48)

**47.** If $f$ and $g$ are the functions whose graphs are shown, let $u(x) = f(x)\,g(x)$ and $v(x) = f(x)/g(x)$.
- (a) Find $u'(1)$.
- (b) Find $v'(5)$.

> **Figure for Exercise 47 — two piecewise-linear graphs on a unit grid.** Axes with tick labels $0$ and $1$ on the $x$-axis and $1$ on the $y$-axis; the grid runs from $x = -2$ to $x = 7$ and from $y = -1$ to $y = 5$.
> - **$f$ (pink):** a segment from $(-2, 0.5)$ down to $(0, 0)$; a steep segment from $(0, 0)$ up to the corner $(2, 4)$; then a segment falling with slope $-\tfrac13$ from $(2, 4)$ through $(5, 3)$ to about $(7, \tfrac73)$. Labelled $f$ near $(1.6, 2.5)$.
> - **$g$ (blue):** a segment falling with slope $-1$ from $(-2, 4)$ through $(0, 2)$ and $(1, 1)$ to the corner $(2, 0)$; then rising with slope $\tfrac23$ through $(5, 2)$ to about $(7, \tfrac{10}{3})$. Labelled $g$ near $(5.2, 1.5)$.

```plot
{
  "title": "Exercise 47 — the graphs of f and g",
  "width": 460, "height": 320,
  "xRange": [-2, 7], "yRange": [-1, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"data": [[-2, 0.5], [0, 0], [2, 4], [7, 2.3333]], "mode": "line", "color": "#c2185b", "width": 2.2, "label": "f"},
    {"data": [[-2, 4], [2, 0], [7, 3.3333]], "mode": "line", "color": "#1f9bd1", "width": 2.2, "label": "g"}
  ],
  "points": [
    {"x": 1, "y": 2, "style": "filled", "color": "#c2185b", "label": "(1, 2)", "labelDx": -46},
    {"x": 1, "y": 1, "style": "filled", "color": "#1f9bd1", "label": "(1, 1)", "labelDx": -46, "labelDy": 14},
    {"x": 5, "y": 3, "style": "filled", "color": "#c2185b", "label": "(5, 3)"},
    {"x": 5, "y": 2, "style": "filled", "color": "#1f9bd1", "label": "(5, 2)", "labelDy": 14}
  ],
  "annotations": [
    {"x": 1.6, "y": 2.7, "text": "f", "color": "#c2185b"},
    {"x": 5.2, "y": 1.4, "text": "g", "color": "#1f9bd1"}
  ],
  "caption": "Marked points are the ones the exercise needs. On a straight piece, the slope is rise over run between grid corners."
}
```

**48.** Let $P(x) = F(x)\,G(x)$ and $Q(x) = F(x)/G(x)$, where $F$ and $G$ are the functions whose graphs are shown.
- (a) Find $P'(2)$.
- (b) Find $Q'(7)$.

> **Figure for Exercise 48 — a parabola-and-line $F$ and a tent-shaped $G$ on a unit grid.** Axes with tick labels $0$ and $1$ on the $x$-axis and $1$ on the $y$-axis; the grid runs from $x = 0$ to $x = 8$ and from $y = -1$ to $y = 6$ (the $x$-axis is one grid square above the bottom edge).
> - **$F$ (pink):** a parabolic arc coming down from the top edge near $x \approx 0.3$, bottoming out at its vertex $(2, 3)$ (horizontal tangent there) and rising to $(3, 4)$; then a straight segment rising with slope $\tfrac14$ from $(3, 4)$ through $(7, 5)$ to the right edge. Labelled $F$ above the line near $x = 3.5$. The arc is $F(x) = (x - 2)^2 + 3$.
> - **$G$ (blue):** a straight segment from $(0, 1)$ rising with slope $\tfrac12$ through $(2, 2)$ to the peak $(4, 3)$; then falling with slope $-\tfrac23$ through $(7, 1)$ to about $(8, \tfrac13)$. Labelled $G$ near $(5.5, 1.7)$.

```plot
{
  "title": "Exercise 48 — the graphs of F and G",
  "width": 440, "height": 360,
  "xRange": [0, 8], "yRange": [-1, 6],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "(x - 2)^2 + 3", "domain": [0.27, 3], "color": "#c2185b", "width": 2.2, "label": "F"},
    {"fn": "4 + (x - 3)/4", "domain": [3, 8], "color": "#c2185b", "width": 2.2},
    {"data": [[0, 1], [4, 3], [8, 0.3333]], "mode": "line", "color": "#1f9bd1", "width": 2.2, "label": "G"}
  ],
  "points": [
    {"x": 2, "y": 3, "style": "filled", "color": "#c2185b", "label": "(2, 3)", "labelDy": 16},
    {"x": 2, "y": 2, "style": "filled", "color": "#1f9bd1", "label": "(2, 2)", "labelDy": 16},
    {"x": 7, "y": 5, "style": "filled", "color": "#c2185b", "label": "(7, 5)", "labelDy": -10},
    {"x": 7, "y": 1, "style": "filled", "color": "#1f9bd1", "label": "(7, 1)", "labelDy": 16}
  ],
  "annotations": [
    {"x": 3.4, "y": 4.6, "text": "F", "color": "#c2185b"},
    {"x": 5.5, "y": 1.6, "text": "G", "color": "#1f9bd1"}
  ],
  "caption": "F has a horizontal tangent at its vertex (2, 3), so F′(2) = 0. G′(2) = ½, F′(7) = ¼, G′(7) = −⅔."
}
```

**How to read slopes off a graph.** At a point on a straight segment, the derivative is the segment's slope (count grid squares: rise over run). At a vertex of a parabola, the derivative is $0$. At a corner (like $f$ at $x = 2$ or $g$ at $x = 2$), the derivative does not exist — which is why the exercises ask only about $x = 1, 5, 2, 7$.

---

## Abstract functions (Exercises 49–50)

**49.** If $g$ is a differentiable function, find an expression for the derivative of each of the following functions.
- (a) $y = xg(x)$
- (b) $y = \dfrac{x}{g(x)}$
- (c) $y = \dfrac{g(x)}{x}$

**50.** `[HINT]` If $f$ is a differentiable function, find an expression for the derivative of each of the following functions.
- (a) $y = x^2 f(x)$
- (b) $y = \dfrac{f(x)}{x^2}$
- (c) $y = \dfrac{x^2}{f(x)}$
- (d) $y = \dfrac{1 + xf(x)}{\sqrt{x}}$

---

## Tangent-line geometry (Exercises 51–52)

**51.** `[HINT]` How many tangent lines to the curve $y = x/(x + 1)$ pass through the point $(1, 2)$? At which points do these tangent lines touch the curve?

**52.** Find equations of the tangent lines to the curve

$$y = \frac{x - 1}{x + 1}$$

that are parallel to the line $x - 2y = 2$.

**Two classic setups.** In 51 the given point is *not* on the curve, so you must name the unknown point of tangency $(a, f(a))$, write the tangent line there, and force it through $(1, 2)$. In 52 you know the slope instead (rewrite $x - 2y = 2$ as $y = \tfrac12 x - 1$) and solve $f'(a) = \tfrac12$ — the same method as Example 9 of Section 3.1.

---

## Applications (Exercises 53–54)

**53.** In this exercise we estimate the rate at which the total personal income is rising in the Richmond-Petersburg, Virginia, metropolitan area. In 1999, the population of this area was 961,400, and the population was increasing at roughly 9200 people per year. The average annual income was \$30,593 per capita, and this average was increasing at about \$1400 per year (a little above the national average of about \$1225 yearly). Use the Product Rule and these figures to estimate the rate at which total personal income was rising in the Richmond-Petersburg area in 1999. Explain the meaning of each term in the Product Rule.

**54.** A manufacturer produces bolts of a fabric with a fixed width. The quantity $q$ of this fabric (measured in yards) that is sold is a function of the selling price $p$ (in dollars per yard), so we can write $q = f(p)$. Then the total revenue earned with selling price $p$ is $R(p) = pf(p)$.
- (a) What does it mean to say that $f(20) = 10{,}000$ and $f'(20) = -350$?
- (b) Assuming the values in part (a), find $R'(20)$ and interpret your answer.

**The economics.** In 53, total income $I(t) = P(t)\,A(t)$ (population $\times$ average income), and $I' = PA' + AP'$: the first term is income growth from everyone earning more, the second from more people earning the current average. In 54, $R'(p) = f(p) + pf'(p)$ compares the gain from charging more on every yard sold with the loss from selling fewer yards; its sign tells you whether a price increase raises or lowers revenue — the idea of **price elasticity of demand** (Section 3.7 and Chapter 4).

---

## Theory: extending the rules (Exercises 55–58)

**55.** `[HINT]`
- (a) Use the Product Rule twice to prove that if $f$, $g$, and $h$ are differentiable, then $(fgh)' = f'gh + fg'h + fgh'$.
- (b) Taking $f = g = h$ in part (a), show that
$$\frac{d}{dx}\big[f(x)\big]^3 = 3\big[f(x)\big]^2 f'(x)$$
- (c) Use part (b) to differentiate $y = e^{3x}$.

**56.**
- (a) If $F(x) = f(x)\,g(x)$, where $f$ and $g$ have derivatives of all orders, show that $F'' = f''g + 2f'g' + fg''$.
- (b) Find similar formulas for $F'''$ and $F^{(4)}$.
- (c) Guess a formula for $F^{(n)}$.

**57.** Find expressions for the first five derivatives of $f(x) = x^2e^x$. Do you see a pattern in these expressions? Guess a formula for $f^{(n)}(x)$ and prove it using mathematical induction.

**58.**
- (a) If $g$ is differentiable, the **Reciprocal Rule** says that
$$\frac{d}{dx}\left[\frac{1}{g(x)}\right] = -\frac{g'(x)}{\big[g(x)\big]^2}$$
Use the Quotient Rule to prove the Reciprocal Rule.
- (b) Use the Reciprocal Rule to differentiate the function in Exercise 18.
- (c) Use the Reciprocal Rule to verify that the Power Rule is valid for negative integers, that is,
$$\frac{d}{dx}\left(x^{-n}\right) = -nx^{-n-1}$$
for all positive integers $n$.

**Why these matter.** 55(b) is the first glimpse of the **Chain Rule** (Section 3.4): $\frac{d}{dx}[f(x)]^3 = 3[f(x)]^2 \cdot f'(x)$ — "power rule on the outside, times the derivative of the inside." 56(c) is the **Leibniz rule** $F^{(n)} = \sum_{k=0}^{n}\binom{n}{k}f^{(n-k)}g^{(k)}$, where $\binom{n}{k}$ is the binomial coefficient and $f^{(j)}$ the $j$th derivative: the coefficients are exactly those of the binomial theorem, the same ones that count paths in a binomial-tree option model. 58(c) closes the gap left in Section 3.1, where the Power Rule was proved for positive integers only.

---

*This closes the Section 3.2 Exercises.*

**Priority gradient for a quant-prep pass:**

- **Highest value:**
  - **3, 5, 13, 17, 24** — a representative spread of Product and Quotient Rule drills; do them without looking at the rules.
  - **43, 44** — rules applied to numbers only (no formulas). This is how the rules show up in exams and in sensitivity calculations.
  - **47, 48** — read values and slopes off graphs; catches anyone who doesn't really know which number goes where.
  - **55, 56** — the three-factor rule, the cube rule (a Chain Rule preview), and the Leibniz rule for $(fg)^{(n)}$.
- **High value (targeted):**
  - **1, 2** — the "simplify first" lesson; compare effort.
  - **23, 26** — logistic and linear-fractional forms; both recur in probability and modelling.
  - **33, 34** — tangent and normal lines; the normal slope $-1/m$.
  - **51** — tangent lines from an external point; a pattern used again in optimization problems.
  - **53, 54** — the Product Rule as a decomposition of growth (income, revenue); write a sentence for each term.
  - **57, 58** — induction and the Reciprocal Rule.
- **Medium value (pick a few):**
  - **9–12, 19–22** — rewrite-first drills; do two.
  - **27–30** — second derivatives by repeated rules; do two.
  - **35–40** — the graphing checks; worth doing one with software to see $f'$ cross zero where $f$ turns.
- **Lower value:** **41, 42, 45, 46, 49, 50** — quick once the above are done (42 is Example 1 with $e^{-x}$; check that $g^{(n)}(x) = (-1)^n(x - n)e^{-x}$).

---

*End of Unit 3 of Section 3.2 (the exercises). Section 3.3 — Derivatives of Trigonometric Functions comes next.*
