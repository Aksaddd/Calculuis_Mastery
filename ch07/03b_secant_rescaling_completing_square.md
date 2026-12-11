# Section 7.3 — Secant Substitutions, Rescaling and Completing the Square

*Covers pp. 470–472 of the book (PDF pp. 498–500). This unit finishes the exposition: the secant row of the table (with a hyperbolic alternative), an integrand that needs rescaling before it matches the table, and one that needs completing the square. Examples 5–7.*

---

## The third row: $\sqrt{x^2 - a^2}$

### Example 5 — Two ways to integrate $1/\sqrt{x^2 - a^2}$

Evaluate
$$\int \frac{dx}{\sqrt{x^2 - a^2}}, \qquad a > 0 .$$

*Solution 1 (trigonometric).* "Square minus constant," so let
$$x = a\sec\theta, \qquad 0 < \theta < \frac{\pi}{2} \ \text{ or } \ \pi < \theta < \frac{3\pi}{2}.$$
Then $dx = a\sec\theta\tan\theta\,d\theta$ and
$$\sqrt{x^2 - a^2} = \sqrt{a^2(\sec^2\theta - 1)} = \sqrt{a^2\tan^2\theta} = a|\tan\theta| = a\tan\theta ,$$
because $\tan\theta > 0$ on both of the allowed intervals (this is exactly why they were chosen). Therefore
$$\int \frac{dx}{\sqrt{x^2 - a^2}} = \int \frac{a\sec\theta\tan\theta}{a\tan\theta}\,d\theta = \int \sec\theta\,d\theta = \ln|\sec\theta + \tan\theta| + C ,$$
using the integral of secant from Section 7.2.

Back to $x$ with the triangle for $\sec\theta = x/a$ (Figure 4): hypotenuse $x$, adjacent $a$, opposite $\sqrt{x^2 - a^2}$. So $\tan\theta = \sqrt{x^2 - a^2}/a$ and
$$\int \frac{dx}{\sqrt{x^2 - a^2}} = \ln\left|\frac{x}{a} + \frac{\sqrt{x^2 - a^2}}{a}\right| + C = \ln\left|x + \sqrt{x^2 - a^2}\right| - \ln a + C .$$
Since $-\ln a$ is just another constant, absorb it: write $C_1 = C - \ln a$. The result is worth boxing:

> **Formula (1).**
> $$\int \frac{dx}{\sqrt{x^2 - a^2}} = \ln\left|x + \sqrt{x^2 - a^2}\right| + C_1$$
> Here $a > 0$ is a constant, $x$ satisfies $|x| > a$ (so the root is real and nonzero), and $C_1$ is an arbitrary constant.

The "absorb the constant" move is routine, but notice what it means: two antiderivatives that differ by $\ln a$ are equally correct. If your answer differs from the back of the book by a constant, you are not wrong.

*Solution 2 (hyperbolic).* For $x > 0$ you can instead use $x = a\cosh t$ with $t \ge 0$. The hyperbolic identity $\cosh^2 y - \sinh^2 y = 1$ plays the role that $\sec^2 - 1 = \tan^2$ played above:
$$\sqrt{x^2 - a^2} = \sqrt{a^2(\cosh^2 t - 1)} = \sqrt{a^2\sinh^2 t} = a\sinh t$$
(no absolute value needed, since $\sinh t \ge 0$ for $t \ge 0$). With $dx = a\sinh t\,dt$,
$$\int \frac{dx}{\sqrt{x^2 - a^2}} = \int \frac{a\sinh t\,dt}{a\sinh t} = \int dt = t + C .$$
Since $\cosh t = x/a$, we have $t = \cosh^{-1}(x/a)$, so

> **Formula (2).**
> $$\int \frac{dx}{\sqrt{x^2 - a^2}} = \cosh^{-1}\!\left(\frac{x}{a}\right) + C$$
> Here $a > 0$, $x > a$, $\cosh^{-1}$ is the inverse hyperbolic cosine, and $C$ is an arbitrary constant.

Formulas 1 and 2 look nothing alike, but they agree. Formula 3.11.4 says $\cosh^{-1}u = \ln\big(u + \sqrt{u^2 - 1}\big)$, where $u \ge 1$. With $u = x/a$:
$$\cosh^{-1}\!\left(\frac{x}{a}\right) = \ln\!\left(\frac{x}{a} + \sqrt{\frac{x^2}{a^2} - 1}\right) = \ln\!\left(x + \sqrt{x^2 - a^2}\right) - \ln a ,$$
which is Formula 1 up to the constant $\ln a$.

> **Note.** Hyperbolic substitutions can replace trigonometric ones — $x = a\sinh t$ for $\sqrt{a^2 + x^2}$, $x = a\cosh t$ for $\sqrt{x^2 - a^2}$ — and sometimes give a tidier answer, as here, where the integral became $\int dt$. Trigonometric substitutions remain the default simply because most people know the trig identities far better than the hyperbolic ones.

> **Figure 4 — Reference triangle for $\sec\theta = x/a$.** A right triangle with angle $\theta$ at the lower-left vertex; adjacent (horizontal) side $a$, hypotenuse $x$, opposite (vertical) side $\sqrt{x^2 - a^2}$. Drawn with $a = 1.5$, $x = 2.5$.

```plot
{ "title": "Figure 4 — sec θ = x/a", "width": 400, "height": 320, "xRange": [-0.5, 2.6], "yRange": [-0.5, 2.5],
  "xLabel": "", "yLabel": "",
  "fills": [{"polygon": [[0,0],[1.5,0],[1.5,2]], "color": "#5b8fd1", "opacity": 0.15}],
  "curves": [{"data": [[0,0],[1.5,0],[1.5,2],[0,0]], "mode": "line", "color": "#1f3b63", "width": 2},
             {"data": [[1.35,0],[1.35,0.15],[1.5,0.15]], "mode": "line", "color": "#1f3b63", "width": 1},
             {"param": {"x": "0.4*cos(t)", "y": "0.4*sin(t)"}, "t": [0, 0.9273], "color": "#b04a2f", "width": 1.5}],
  "annotations": [{"x": 0.5, "y": 0.22, "text": "θ", "color": "#b04a2f"},
                  {"x": 0.5, "y": 1.2, "text": "x"},
                  {"x": 2.05, "y": 1.0, "text": "√(x² − a²)"},
                  {"x": 0.75, "y": -0.25, "text": "a"}] }
```

---

## When the radical is not quite in the table

### Example 6 — Rescale first

Find
$$\int_0^{3\sqrt3/2} \frac{x^3}{(4x^2 + 9)^{3/2}}\,dx .$$

*Solution.* First recognise the radical: $(4x^2 + 9)^{3/2} = \big(\sqrt{4x^2 + 9}\big)^3$, so there *is* a square root of a sum of squares here, just cubed. It is not literally $\sqrt{a^2 + x^2}$ because of the $4$, but writing $4x^2 = (2x)^2$ shows it is $\sqrt{(2x)^2 + 3^2}$. A preliminary $u = 2x$ would turn it into the table's form; folding that into the tangent substitution in one step means setting $2x = 3\tan\theta$, i.e.
$$x = \tfrac32\tan\theta, \qquad dx = \tfrac32\sec^2\theta\,d\theta, \qquad \sqrt{4x^2 + 9} = \sqrt{9\tan^2\theta + 9} = 3\sec\theta .$$
Limits: $x = 0$ gives $\tan\theta = 0$, so $\theta = 0$; $x = 3\sqrt3/2$ gives $\tan\theta = \sqrt3$, so $\theta = \pi/3$.

Substituting (with $x^3 = \tfrac{27}{8}\tan^3\theta$ and $(4x^2+9)^{3/2} = 27\sec^3\theta$):
$$\int_0^{3\sqrt3/2} \frac{x^3}{(4x^2 + 9)^{3/2}}\,dx = \int_0^{\pi/3} \frac{\tfrac{27}{8}\tan^3\theta}{27\sec^3\theta}\cdot\tfrac32\sec^2\theta\,d\theta = \frac{3}{16}\int_0^{\pi/3}\frac{\tan^3\theta}{\sec\theta}\,d\theta .$$
Rewrite in sines and cosines and split off one sine (an odd power of sine, the Section 7.2 strategy):
$$\frac{3}{16}\int_0^{\pi/3}\frac{\sin^3\theta}{\cos^2\theta}\,d\theta = \frac{3}{16}\int_0^{\pi/3}\frac{1 - \cos^2\theta}{\cos^2\theta}\,\sin\theta\,d\theta .$$
Now $u = \cos\theta$, $du = -\sin\theta\,d\theta$; when $\theta = 0$, $u = 1$, and when $\theta = \pi/3$, $u = \tfrac12$. The minus sign from $du$ is used to flip the limits:
$$\frac{3}{16}\int_1^{1/2} -\frac{1 - u^2}{u^2}\,du = \frac{3}{16}\int_1^{1/2}\left(1 - u^{-2}\right)du = \frac{3}{16}\Big[u + \frac1u\Big]_1^{1/2} = \frac{3}{16}\Big[\big(\tfrac12 + 2\big) - (1 + 1)\Big] = \frac{3}{32}.$$

Two lessons. (i) $(\cdots)^{3/2}$ and $(\cdots)^{-1/2}$ are radicals in disguise; spot them. (ii) A coefficient on $x^2$ is handled by solving "$(\text{coefficient}\cdot x)$ = $a\tan\theta$" — in general for $\sqrt{b^2x^2 + a^2}$ use $x = \tfrac{a}{b}\tan\theta$, where $b$ is the coefficient's square root and $a$ the constant's.

### Example 7 — Complete the square first

Evaluate
$$\int \frac{x}{\sqrt{3 - 2x - x^2}}\,dx .$$

*Solution.* The quadratic under the root has a linear term, so it matches no row of the table yet. Complete the square:
$$3 - 2x - x^2 = 3 - (x^2 + 2x) = 3 + 1 - (x^2 + 2x + 1) = 4 - (x + 1)^2 .$$
Now it is "constant minus square" in the shifted variable $u = x + 1$. With $du = dx$ and $x = u - 1$,
$$\int \frac{x}{\sqrt{3 - 2x - x^2}}\,dx = \int \frac{u - 1}{\sqrt{4 - u^2}}\,du .$$
Substitute $u = 2\sin\theta$ ($-\pi/2 \le \theta \le \pi/2$), so $du = 2\cos\theta\,d\theta$ and $\sqrt{4 - u^2} = 2\cos\theta$:
$$\int \frac{2\sin\theta - 1}{2\cos\theta}\,2\cos\theta\,d\theta = \int (2\sin\theta - 1)\,d\theta = -2\cos\theta - \theta + C .$$
Return to $u$: $\sin\theta = u/2$, so $2\cos\theta = \sqrt{4 - u^2}$ and $\theta = \sin^{-1}(u/2)$:
$$= -\sqrt{4 - u^2} - \sin^{-1}\!\left(\frac{u}{2}\right) + C = -\sqrt{3 - 2x - x^2} - \sin^{-1}\!\left(\frac{x + 1}{2}\right) + C .$$

(You could also split $\int \frac{u}{\sqrt{4-u^2}}\,du - \int\frac{du}{\sqrt{4-u^2}}$ and do the first with $w = 4 - u^2$ and the second as an arcsine — Example 4's advice in action. Same answer.)

Figure 5 is a graphical check. The integrand $f(x) = x/\sqrt{3 - 2x - x^2}$ lives on $-3 < x < 1$ (where $4 - (x+1)^2 > 0$) and blows up at both ends. Its antiderivative $F$ (with $C = 0$) should be decreasing where $f < 0$, i.e. on $(-3, 0)$, have a minimum at $x = 0$ where $f$ changes sign, and increase on $(0, 1)$. That identifies which curve is which: the one with vertical asymptotes is $f$; the bounded, bowl-shaped one is $F$.

> **Figure 5 — The integrand of Example 7 and its antiderivative.** Window $[-4, 2]$ by $[-5, 3]$. The integrand $y = x/\sqrt{3 - 2x - x^2}$ runs from $-\infty$ near $x = -3$ up through the origin to $+\infty$ near $x = 1$. The antiderivative $y = -\sqrt{3 - 2x - x^2} - \sin^{-1}\!\big((x+1)/2\big)$ starts at $\pi/2 \approx 1.57$ at $x = -3$, dips to its minimum $-\sqrt3 - \pi/6 \approx -2.26$ at $x = 0$, and rises to $-\pi/2 \approx -1.57$ at $x = 1$.

```plot
{ "title": "Figure 5 — f(x) = x/√(3 − 2x − x²) and its antiderivative (C = 0)", "width": 500, "height": 360,
  "xRange": [-4, 2], "yRange": [-5, 3],
  "curves": [{"fn": "x/sqrt(3 - 2*x - x*x)", "domain": [-2.999, 0.999], "color": "#b04a2f", "width": 2, "label": "integrand"},
             {"fn": "-sqrt(3 - 2*x - x*x) - asin((x + 1)/2)", "domain": [-3, 1], "color": "#1f6fb2", "width": 2, "label": "antiderivative"}],
  "lines": [{"type": "vertical", "x": -3, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": -2.2556, "label": "min at x = 0"}] }
```

---

## Summary of the method

| Step | What you do |
|---|---|
| 0 | Try a simple $u$-substitution first (Example 4). |
| 1 | Massage the radical into table form: rescale (Example 6) or complete the square (Example 7). |
| 2 | Pick sine / tangent / secant by the sign pattern; write $x$, $dx$, the simplified radical and the triangle together. |
| 3 | Solve the resulting trigonometric integral with Section 7.2 tools. |
| 4 | Indefinite: back to $x$ via the triangle. Definite: convert limits at step 2 and stop at a number. |

Where this goes next: Section 7.4 (partial fractions) will produce $\int dx/(x^2 + a^2)$ terms that are tangent-substitution integrals in disguise, and Section 7.6's integral table lists most of the results you derive in this section's exercises.

---

*End of Unit 2 of Section 7.3. Unit 3 is the exercise set, Exercises 1–43.*
