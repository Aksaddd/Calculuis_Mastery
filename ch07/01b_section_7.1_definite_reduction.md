# Section 7.1 — Integration by Parts (Example 4, definite integrals, reduction formulas)

*Covers pp. 455–457 of the book (PDF pp. 483–485). This unit covers the "integral returns to itself" trick, integration by parts for definite integrals (Formula 6), and reduction formulas (Formula 7). Examples 4–6, Figures 1–2.*

---

## When the original integral comes back

### Example 4 — e^x sin x: solving for the integral

Evaluate $\displaystyle\int e^x\sin x\,dx$.

*Solution.* Neither $e^x$ nor $\sin x$ gets simpler when you differentiate it. Try $u = e^x$ and $dv = \sin x\,dx$ anyway. Then $du = e^x\,dx$ and $v = -\cos x$, and parts gives

> **Equation 4.**
> $$\int e^x\sin x\,dx = -e^x\cos x + \int e^x\cos x\,dx$$

The new integral $\int e^x\cos x\,dx$ is no easier than the original, but it is no harder either. Example 3 showed that two rounds of parts can pay off, so integrate by parts again, this time with $u = e^x$ and $dv = \cos x\,dx$. Then $du = e^x\,dx$, $v = \sin x$, and

> **Equation 5.**
> $$\int e^x\cos x\,dx = e^x\sin x - \int e^x\sin x\,dx$$

At first it looks as if you have gone in a circle, because $\int e^x\sin x\,dx$ has reappeared. But substitute Equation 5 into Equation 4:

$$\int e^x\sin x\,dx = -e^x\cos x + e^x\sin x - \int e^x\sin x\,dx.$$

Read this as an *equation* in which the unknown is the integral $I = \int e^x\sin x\,dx$: it says $I = -e^x\cos x + e^x\sin x - I$. Add $I$ to both sides:

$$2\int e^x\sin x\,dx = -e^x\cos x + e^x\sin x.$$

Divide by 2 and add the constant of integration:

$$\int e^x\sin x\,dx = \tfrac12 e^x(\sin x - \cos x) + C.$$

Two traps to avoid here:
- **Stay consistent in the second round.** If in round two you took $u = \cos x$ and $dv = e^x\,dx$ (swapping roles), the second parts step would simply undo the first and you would get the useless identity $I = I$. Whatever role $e^x$ played in round one, it must play the same role in round two.
- **Add $C$ only at the end.** The equation $2I = \dots$ is between particular antiderivatives. The arbitrary constant belongs to the final answer.

(Stewart notes in the margin that Exercise 50 of Appendix H gives an easier route using complex numbers: $e^x\sin x$ is the imaginary part of $e^{(1+i)x}$, which integrates in one step.) The same algebra appears in signal processing and in pricing models with damped oscillations, where $\int e^{at}\cos bt\,dt$ and $\int e^{at}\sin bt\,dt$ are the building blocks.

> **Figure 1 — Graphs of f(x) = eˣ sin x and F(x) = ½eˣ(sin x − cos x).** The viewing window is $-3 \le x \le 6$, $-4 \le y \le 12$. The curve $f$ (blue) is the integrand and $F$ (magenta) is the antiderivative found in Example 4 with $C = 0$. Both stay near 0 for negative $x$, then oscillate with rapidly growing amplitude. As a visual check, $f(x) = 0$ exactly where $F$ has a local maximum or minimum (for example at $x = \pi$, where $F$ peaks at about $11.6$), and $F$ rises where $f > 0$ and falls where $f < 0$.

```plot
{ "title": "Figure 1 — f(x) = eˣ sin x and its antiderivative F", "width": 480, "height": 320,
  "xRange": [-3, 6], "yRange": [-4, 12], "xStep": 1, "yStep": 2,
  "curves": [
    {"fn": "exp(x)*sin(x)", "color": "#1f6fb2", "label": "f"},
    {"fn": "0.5*exp(x)*(sin(x) - cos(x))", "color": "#c2185b", "label": "F"}
  ],
  "points": [{"x": 3.1416, "y": 0, "label": "f = 0 at x = π"}, {"x": 3.1416, "y": 11.57, "label": "max of F"}],
  "lines": [{"type": "vertical", "x": 3.1416, "color": "#999", "dash": "4 4"}] }
```

---

## Definite integrals by parts

Combine Formula 1 with Part 2 of the Fundamental Theorem. Evaluate both sides of Formula 1 from $a$ to $b$, assuming $f'$ and $g'$ are continuous:

> **Formula 6 — Integration by parts for definite integrals.**
> $$\int_a^b f(x)\,g'(x)\,dx = f(x)\,g(x)\Big]_a^b - \int_a^b g(x)\,f'(x)\,dx$$
> Here $a$ and $b$ are the limits of integration, $f$ and $g$ are functions with continuous derivatives $f'$ and $g'$ on $[a,b]$, and $f(x)g(x)\big]_a^b$ means $f(b)g(b) - f(a)g(a)$. In $u$–$v$ form: $\int_a^b u\,dv = uv\big]_a^b - \int_a^b v\,du$.

The point to notice is that the boundary term $uv$ is evaluated at the limits too. Students often evaluate the remaining integral at $a$ and $b$ but forget to do so for $uv$.

### Example 5 — Area under the arctangent

Calculate $\displaystyle\int_0^1 \tan^{-1}x\,dx$.

*Solution.* This is the Example 2 trick again: take $dv = dx$.

$$u = \tan^{-1}x \qquad dv = dx$$
$$du = \frac{dx}{1 + x^2} \qquad v = x$$

Formula 6 gives

$$\begin{aligned}
\int_0^1 \tan^{-1}x\,dx &= x\tan^{-1}x\Big]_0^1 - \int_0^1 \frac{x}{1+x^2}\,dx \\
&= 1\cdot\tan^{-1}1 - 0\cdot\tan^{-1}0 - \int_0^1 \frac{x}{1+x^2}\,dx \\
&= \frac{\pi}{4} - \int_0^1 \frac{x}{1+x^2}\,dx.
\end{aligned}$$

The remaining integral needs a substitution. Use $t = 1 + x^2$; the letter $u$ is already in use in this problem, so pick another one. Then $dt = 2x\,dx$, so $x\,dx = \tfrac12\,dt$. When $x = 0$, $t = 1$; when $x = 1$, $t = 2$. So

$$\int_0^1 \frac{x}{1+x^2}\,dx = \frac12\int_1^2 \frac{dt}{t} = \frac12\ln\lvert t\rvert\Big]_1^2 = \frac12(\ln 2 - \ln 1) = \frac12\ln 2.$$

Therefore

$$\int_0^1 \tan^{-1}x\,dx = \frac{\pi}{4} - \frac{\ln 2}{2} \approx 0.7854 - 0.3466 = 0.4388.$$

Sanity check: on $[0,1]$ the arctangent rises from 0 to $\pi/4 \approx 0.785$ and is concave down, so the area should be a bit more than half of $1 \times 0.785$, about 0.39. The value 0.439 fits. This combination, parts followed by a substitution, is very common, so expect to use both in one problem.

> **Figure 2 — The region under y = tan⁻¹x from 0 to 1.** Axes $x$ and $y$. The graph of $y = \tan^{-1}x$ passes through the origin, rises and bends over (concave down for $x > 0$), and is drawn for $x$ a little below 0 to beyond 1. The region between the curve and the $x$-axis for $0 \le x \le 1$ is shaded. Since $\tan^{-1}x \ge 0$ for $x \ge 0$, the integral in Example 5 is exactly this area.

```plot
{ "title": "Figure 2 — area under y = tan⁻¹x on [0, 1]", "width": 440, "height": 300,
  "xRange": [-1, 2], "yRange": [-0.8, 1.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "atan(x)", "domain": [0, 1], "color": "#f0a04b", "opacity": 0.35}],
  "curves": [{"fn": "atan(x)", "color": "#c2185b", "label": "y = tan⁻¹x"}],
  "points": [{"x": 1, "y": 0.7854, "label": "(1, π/4)"}],
  "annotations": [{"x": 0.6, "y": 0.2, "text": "area = π/4 − ½ ln 2"}] }
```

---

## Reduction formulas

### Example 6 — Reduction formula for powers of sine

Prove the reduction formula

> **Formula 7 — Reduction formula for ∫ sinⁿx dx.**
> $$\int \sin^n x\,dx = -\frac{1}{n}\cos x\,\sin^{n-1}x + \frac{n-1}{n}\int \sin^{n-2}x\,dx$$
> where $n \ge 2$ is an integer exponent and $x$ is the variable of integration.

It is called a *reduction formula* because it expresses the integral with exponent $n$ in terms of one with the exponent *reduced* to $n-2$ (with $n-1$ also appearing in the boundary term).

*Solution.* Split off one factor of $\sin x$ to be $dv$:

$$u = \sin^{n-1}x \qquad dv = \sin x\,dx$$
$$du = (n-1)\sin^{n-2}x\cos x\,dx \qquad v = -\cos x$$

(Here $du$ comes from the Chain Rule.) Integration by parts gives

$$\int \sin^n x\,dx = -\cos x\,\sin^{n-1}x + (n-1)\int \sin^{n-2}x\cos^2 x\,dx.$$

Now replace $\cos^2 x$ by $1 - \sin^2 x$:

$$\int \sin^n x\,dx = -\cos x\,\sin^{n-1}x + (n-1)\int \sin^{n-2}x\,dx - (n-1)\int \sin^n x\,dx.$$

The original integral has reappeared on the right, just as in Example 4. Move that last term to the left. One copy plus $(n-1)$ copies makes $n$ copies:

$$n\int \sin^n x\,dx = -\cos x\,\sin^{n-1}x + (n-1)\int \sin^{n-2}x\,dx.$$

Dividing by $n$ gives Formula 7:

$$\int \sin^n x\,dx = -\frac1n\cos x\,\sin^{n-1}x + \frac{n-1}{n}\int \sin^{n-2}x\,dx.$$

Applying Formula 7 over and over lowers the exponent by 2 each time. If $n$ is odd you eventually reach $\int \sin x\,dx = -\cos x + C$; if $n$ is even you reach $\int (\sin x)^0\,dx = \int dx = x + C$. Either way every power of sine can be integrated in finitely many steps.

Reduction formulas are the "recursion" of integral calculus. The same two ideas, peel off one factor as $dv$ and then use a Pythagorean identity to turn the result back into the original, give the cosine, tangent and secant formulas in Exercises 44, 49 and 50. On the interval $[0, \pi/2]$ the boundary term vanishes, which leads to the beautiful products of Exercises 45–46 and the Wallis product for $\pi$ (Exercise 68).

---

*End of Unit 2 of Section 7.1. Unit 3 gives Exercises 1–68.*
