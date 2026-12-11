# Section 7.3 — Trigonometric Substitution

*Covers pp. 467–470 of the book (PDF pp. 495–498). This unit sets up inverse substitution, the table of the three trigonometric substitutions, and the reference-triangle trick for getting back to $x$. Examples 1–4.*

---

## Why a new kind of substitution?

Areas of circles and ellipses lead straight to integrals such as

$$\int \sqrt{a^2 - x^2}\,dx, \qquad a > 0.$$

Compare it with $\int x\sqrt{a^2 - x^2}\,dx$. That one is easy: put $u = a^2 - x^2$, and the factor $x\,dx$ is exactly what $du = -2x\,dx$ needs. Without the stray $x$ in front, the ordinary substitution has nothing to cancel against, and you are stuck.

The way out is to change variables in the *other direction*. Instead of defining a new variable as a function of $x$, you write $x$ itself as a function of a new variable $\theta$:

$$x = a\sin\theta .$$

Now the Pythagorean identity $1 - \sin^2\theta = \cos^2\theta$ (where $\theta$ is the new variable and $a$ the fixed positive constant from the radical) dissolves the square root:

$$\sqrt{a^2 - x^2} = \sqrt{a^2 - a^2\sin^2\theta} = \sqrt{a^2(1 - \sin^2\theta)} = \sqrt{a^2\cos^2\theta} = a\,|\cos\theta| .$$

Keep the two directions straight:

- $u = a^2 - x^2$: the **new** variable $u$ is a function of the **old** one $x$ (Section 5.5).
- $x = a\sin\theta$: the **old** variable $x$ is a function of the **new** one $\theta$.

## Inverse substitution

In general, suppose you substitute $x = g(t)$, where $g$ is a one-to-one differentiable function (so it has an inverse and you can recover $t$ from $x$ at the end). Reading the Substitution Rule (Equation 5.5.4) with the roles of the letters swapped — $x$ in place of $u$, $t$ in place of $x$ — gives

> **Inverse Substitution.** If $x = g(t)$ with $g$ one-to-one and differentiable, then
> $$\int f(x)\,dx = \int f(g(t))\,g'(t)\,dt$$
> Here $f$ is the integrand, $x$ the original variable, $t$ the new variable, $g$ the function expressing $x$ in terms of $t$, and $g'(t)\,dt$ is what $dx$ becomes.

Mechanically this is just "replace $x$ by $g(t)$ everywhere, and replace $dx$ by $g'(t)\,dt$." The one-to-one requirement is not decoration: at the end of an indefinite integral you must solve $x = g(t)$ for $t$, and that only works if $g$ has an inverse on the interval you use.

For $x = a\sin\theta$ you get one-to-one-ness by restricting $\theta$ to $[-\pi/2, \pi/2]$ — the same interval used to define $\sin^{-1}$ in Section 1.6. A useful side effect: on that interval $\cos\theta \ge 0$, so the annoying absolute value in $a|\cos\theta|$ simply drops.

## The table of trigonometric substitutions

Each of the three standard radicals is matched with the substitution whose Pythagorean identity collapses it. The restriction on $\theta$ in each row is the domain on which the substitution is one-to-one (again the intervals from Section 1.6 for the inverse trig functions).

**Table of Trigonometric Substitutions**

| Expression | Substitution | Identity |
|---|---|---|
| $\sqrt{a^2 - x^2}$ | $x = a\sin\theta,\quad -\dfrac{\pi}{2} \le \theta \le \dfrac{\pi}{2}$ | $1 - \sin^2\theta = \cos^2\theta$ |
| $\sqrt{a^2 + x^2}$ | $x = a\tan\theta,\quad -\dfrac{\pi}{2} < \theta < \dfrac{\pi}{2}$ | $1 + \tan^2\theta = \sec^2\theta$ |
| $\sqrt{x^2 - a^2}$ | $x = a\sec\theta,\quad 0 \le \theta < \dfrac{\pi}{2}$ or $\pi \le \theta < \dfrac{3\pi}{2}$ | $\sec^2\theta - 1 = \tan^2\theta$ |

In every row $a > 0$ is the constant in the radical, $x$ is the variable of integration and $\theta$ is the new angle variable.

How to remember it: look at which term is being **subtracted** and which identity has the same shape.

- "constant minus square" $\to$ sine (because $1 - \sin^2 = \cos^2$);
- "constant plus square" $\to$ tangent (because $1 + \tan^2 = \sec^2$);
- "square minus constant" $\to$ secant (because $\sec^2 - 1 = \tan^2$).

The odd-looking interval for secant, $[0, \pi/2) \cup [\pi, 3\pi/2)$, is chosen so that $\tan\theta \ge 0$ on both pieces; that is what lets $\sqrt{a^2\tan^2\theta} = a|\tan\theta|$ become $a\tan\theta$ with no sign fuss, for $x \ge a$ *and* for $x \le -a$.

Where this shows up later: $\sqrt{a^2 - x^2}$ is a circle, so arc length (8.1), areas of circular segments, and the normal/Cauchy-type integrals you meet in probability all eventually call on these three rows. The $\sqrt{x^2 + a^2}$ row is behind arc length of parabolas and the inverse hyperbolic sine formula.

---

### Example 1 — A sine substitution, then back to $x$ with a triangle

Evaluate
$$\int \frac{\sqrt{9 - x^2}}{x^2}\,dx .$$

*Solution.* The radical is "constant minus square" with $a = 3$, so put
$$x = 3\sin\theta, \qquad -\frac{\pi}{2} \le \theta \le \frac{\pi}{2}.$$
Then $dx = 3\cos\theta\,d\theta$, and the radical simplifies:
$$\sqrt{9 - x^2} = \sqrt{9 - 9\sin^2\theta} = \sqrt{9\cos^2\theta} = 3|\cos\theta| = 3\cos\theta .$$
The absolute value disappears because $\cos\theta \ge 0$ whenever $-\pi/2 \le \theta \le \pi/2$.

Substituting everything:
$$\int \frac{\sqrt{9 - x^2}}{x^2}\,dx = \int \frac{3\cos\theta}{9\sin^2\theta}\,3\cos\theta\,d\theta = \int \frac{\cos^2\theta}{\sin^2\theta}\,d\theta = \int \cot^2\theta\,d\theta .$$
Now use $\cot^2\theta = \csc^2\theta - 1$, whose antiderivative you know:
$$\int (\csc^2\theta - 1)\,d\theta = -\cot\theta - \theta + C .$$

The answer has to be expressed in $x$, since the question was asked in $x$. You know $\sin\theta = x/3$; you need $\cot\theta$. The quickest route is a **reference triangle** (Figure 1): treat $\theta$ as an acute angle of a right triangle with opposite side $x$ and hypotenuse $3$, so that $\sin\theta = x/3$ holds. Pythagoras gives the adjacent side $\sqrt{9 - x^2}$, and you read off
$$\cot\theta = \frac{\text{adjacent}}{\text{opposite}} = \frac{\sqrt{9 - x^2}}{x}.$$
The picture assumes $\theta > 0$, but the formula is correct for negative $\theta$ too (both sides change sign together), so nothing is lost. Finally $\theta = \sin^{-1}(x/3)$, and

$$\int \frac{\sqrt{9 - x^2}}{x^2}\,dx = -\frac{\sqrt{9 - x^2}}{x} - \sin^{-1}\!\left(\frac{x}{3}\right) + C .$$

A habit worth building: draw the triangle **as soon as** you write the substitution. Label the two sides the substitution names ($\sin\theta = x/3$ fixes opposite and hypotenuse), get the third from Pythagoras, and the third side is always the radical you started with. That is a free check that you picked the right row of the table.

> **Figure 1 — Reference triangle for $\sin\theta = x/3$.** A right triangle with the angle $\theta$ at the lower-left vertex. The hypotenuse has length $3$, the side opposite $\theta$ (vertical) has length $x$, and the side adjacent to $\theta$ (horizontal) has length $\sqrt{9 - x^2}$. Drawn here with $x = 2$.

```plot
{ "title": "Figure 1 — sin θ = x/3", "width": 420, "height": 300, "xRange": [-0.4, 3.0], "yRange": [-0.5, 2.5],
  "xLabel": "", "yLabel": "",
  "fills": [{"polygon": [[0,0],[2.236,0],[2.236,2]], "color": "#5b8fd1", "opacity": 0.15}],
  "curves": [{"data": [[0,0],[2.236,0],[2.236,2],[0,0]], "mode": "line", "color": "#1f3b63", "width": 2},
             {"data": [[2.086,0],[2.086,0.15],[2.236,0.15]], "mode": "line", "color": "#1f3b63", "width": 1},
             {"param": {"x": "0.45*cos(t)", "y": "0.45*sin(t)"}, "t": [0, 0.73], "color": "#b04a2f", "width": 1.5}],
  "annotations": [{"x": 0.62, "y": 0.2, "text": "θ", "color": "#b04a2f"},
                  {"x": 0.95, "y": 1.15, "text": "3"},
                  {"x": 2.45, "y": 1.0, "text": "x"},
                  {"x": 1.12, "y": -0.28, "text": "√(9 − x²)"}] }
```

---

### Example 2 — Area of an ellipse

Find the area enclosed by the ellipse
$$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 .$$
Here $a > 0$ is the semiaxis along the $x$-axis and $b > 0$ the semiaxis along the $y$-axis.

*Solution.* Solve for $y$:
$$\frac{y^2}{b^2} = 1 - \frac{x^2}{a^2} = \frac{a^2 - x^2}{a^2} \quad\Longrightarrow\quad y = \pm\frac{b}{a}\sqrt{a^2 - x^2}.$$
The ellipse is symmetric about both axes, so the total area $A$ is four times the area of the quarter in the first quadrant (Figure 2). That quarter is the region under
$$y = \frac{b}{a}\sqrt{a^2 - x^2}, \qquad 0 \le x \le a,$$
so
$$\tfrac14 A = \int_0^a \frac{b}{a}\sqrt{a^2 - x^2}\,dx .$$

Substitute $x = a\sin\theta$, $dx = a\cos\theta\,d\theta$. Because this is a definite integral, convert the limits as well: $x = 0$ means $\sin\theta = 0$, so $\theta = 0$; $x = a$ means $\sin\theta = 1$, so $\theta = \pi/2$. On $0 \le \theta \le \pi/2$ the cosine is nonnegative, so
$$\sqrt{a^2 - x^2} = \sqrt{a^2\cos^2\theta} = a|\cos\theta| = a\cos\theta .$$
Hence
$$A = 4\,\frac{b}{a}\int_0^a \sqrt{a^2 - x^2}\,dx = 4\,\frac{b}{a}\int_0^{\pi/2} a\cos\theta\cdot a\cos\theta\,d\theta = 4ab\int_0^{\pi/2}\cos^2\theta\,d\theta .$$
The half-angle formula $\cos^2\theta = \tfrac12(1 + \cos 2\theta)$ from Section 7.2 finishes it:
$$A = 4ab\int_0^{\pi/2}\tfrac12(1 + \cos 2\theta)\,d\theta = 2ab\Big[\theta + \tfrac12\sin 2\theta\Big]_0^{\pi/2} = 2ab\left(\frac{\pi}{2} + 0 - 0\right) = \pi ab .$$

So an ellipse with semiaxes $a$ and $b$ has area $\pi ab$. Setting $a = b = r$ (a circle of radius $r$) recovers $\pi r^2$ — you have now actually *proved* the formula you have used since grade school.

Sanity check you can always do: the ellipse is a circle of radius $a$ squashed vertically by the factor $b/a$, and squashing scales area by the same factor: $\pi a^2 \cdot (b/a) = \pi ab$.

> **Figure 2 — The ellipse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$.** An ellipse centred at the origin crossing the $x$-axis at $(\pm a, 0)$ and the $y$-axis at $(0, \pm b)$; the first-quadrant quarter is shaded. Drawn with $a = 3$, $b = 2$.

```plot
{ "title": "Figure 2 — x²/a² + y²/b² = 1 (a = 3, b = 2)", "width": 480, "height": 340, "xRange": [-4, 4], "yRange": [-2.8, 2.8],
  "fills": [{"fn": "(2/3)*sqrt(9 - x*x)", "domain": [0, 3]}],
  "curves": [{"param": {"x": "3*cos(t)", "y": "2*sin(t)"}, "t": [0, 6.2832], "color": "#1f3b63", "width": 2}],
  "points": [{"x": 0, "y": 2, "label": "(0, b)"}, {"x": 3, "y": 0, "label": "(a, 0)"}] }
```

> **Note.** Example 2 was a definite integral, so the limits were changed to $\theta$-limits along with the integrand. That means you never had to convert back to $x$ — the number at the end is the answer. With an indefinite integral (Example 1) you have no such shortcut.

---

### Example 3 — A tangent substitution

Find
$$\int \frac{1}{x^2\sqrt{x^2 + 4}}\,dx .$$

*Solution.* "Constant plus square" with $a = 2$: let
$$x = 2\tan\theta, \qquad -\frac{\pi}{2} < \theta < \frac{\pi}{2}.$$
Then $dx = 2\sec^2\theta\,d\theta$ and
$$\sqrt{x^2 + 4} = \sqrt{4(\tan^2\theta + 1)} = \sqrt{4\sec^2\theta} = 2|\sec\theta| = 2\sec\theta,$$
since $\sec\theta > 0$ on $(-\pi/2, \pi/2)$. So
$$\int \frac{dx}{x^2\sqrt{x^2 + 4}} = \int \frac{2\sec^2\theta\,d\theta}{4\tan^2\theta\cdot 2\sec\theta} = \frac14\int \frac{\sec\theta}{\tan^2\theta}\,d\theta .$$

This trigonometric integral is not one of the Section 7.2 patterns as written, so fall back on the universal move: rewrite in sines and cosines.
$$\frac{\sec\theta}{\tan^2\theta} = \frac{1}{\cos\theta}\cdot\frac{\cos^2\theta}{\sin^2\theta} = \frac{\cos\theta}{\sin^2\theta}.$$
Now $u = \sin\theta$, $du = \cos\theta\,d\theta$:
$$\frac14\int \frac{\cos\theta}{\sin^2\theta}\,d\theta = \frac14\int \frac{du}{u^2} = \frac14\left(-\frac1u\right) + C = -\frac{1}{4\sin\theta} + C = -\frac{\csc\theta}{4} + C .$$

To return to $x$, draw the triangle for $\tan\theta = x/2$ (Figure 3): opposite $x$, adjacent $2$, hypotenuse $\sqrt{x^2 + 4}$. Then $\csc\theta = \text{hyp}/\text{opp} = \sqrt{x^2 + 4}/x$, and

$$\int \frac{dx}{x^2\sqrt{x^2 + 4}} = -\frac{\sqrt{x^2 + 4}}{4x} + C .$$

Check by differentiating if you have a minute: the quotient rule on $-\sqrt{x^2+4}/(4x)$ gives $\dfrac{4}{4x^2\sqrt{x^2+4}}$, which is the integrand.

> **Figure 3 — Reference triangle for $\tan\theta = x/2$.** A right triangle with angle $\theta$ at the lower-left vertex; adjacent (horizontal) side $2$, opposite (vertical) side $x$, hypotenuse $\sqrt{x^2 + 4}$. Drawn with $x = 1.5$.

```plot
{ "title": "Figure 3 — tan θ = x/2", "width": 420, "height": 280, "xRange": [-0.4, 2.8], "yRange": [-0.5, 2.0],
  "xLabel": "", "yLabel": "",
  "fills": [{"polygon": [[0,0],[2,0],[2,1.5]], "color": "#5b8fd1", "opacity": 0.15}],
  "curves": [{"data": [[0,0],[2,0],[2,1.5],[0,0]], "mode": "line", "color": "#1f3b63", "width": 2},
             {"data": [[1.85,0],[1.85,0.15],[2,0.15]], "mode": "line", "color": "#1f3b63", "width": 1},
             {"param": {"x": "0.45*cos(t)", "y": "0.45*sin(t)"}, "t": [0, 0.6435], "color": "#b04a2f", "width": 1.5}],
  "annotations": [{"x": 0.62, "y": 0.15, "text": "θ", "color": "#b04a2f"},
                  {"x": 0.75, "y": 1.0, "text": "√(x² + 4)"},
                  {"x": 2.18, "y": 0.75, "text": "x"},
                  {"x": 1.0, "y": -0.25, "text": "2"}] }
```

---

### Example 4 — When *not* to use a trig substitution

Find
$$\int \frac{x}{\sqrt{x^2 + 4}}\,dx .$$

*Solution.* You *could* put $x = 2\tan\theta$ as in Example 3, and it would work. But look first: the numerator $x\,dx$ is (half of) the derivative of $x^2 + 4$. So the ordinary substitution $u = x^2 + 4$, $du = 2x\,dx$, is much shorter:
$$\int \frac{x}{\sqrt{x^2 + 4}}\,dx = \frac12\int \frac{du}{\sqrt u} = \sqrt u + C = \sqrt{x^2 + 4} + C .$$

> **Note.** Example 4 is the warning label on this whole section: a trigonometric substitution being *possible* does not make it *best*. Before reaching for the table, scan for a plain $u$-substitution — in particular, an odd power of $x$ sitting outside a $\sqrt{a^2 \pm x^2}$ usually signals that $u = a^2 \pm x^2$ will do.

A quick triage you can run on any integrand containing $\sqrt{\pm x^2 \pm a^2}$:

1. Is there a factor that is (a multiple of) the derivative of what is under the root? Use $u$ = the inside.
2. If not, pick the row of the table by the sign pattern, write the substitution and its reference triangle together.
3. After substituting, you have a trigonometric integral; apply Section 7.2 (or rewrite in sines and cosines).
4. Indefinite: convert back with the triangle. Definite: convert the limits and never come back.

---

*End of Unit 1 of Section 7.3. Unit 2 covers Examples 5–7: the secant substitution and the hyperbolic alternative, a preliminary rescaling, and completing the square.*
