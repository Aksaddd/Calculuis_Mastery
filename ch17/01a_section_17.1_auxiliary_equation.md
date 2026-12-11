# Section 17.1 — Second-Order Linear Equations

*Covers pp. 1110–1115 of the book (PDF pp. 1138–1143): the Chapter 17 opener, then the theory of homogeneous second-order linear equations and the auxiliary-equation method in its three cases. Examples 1–4.*

---

## Chapter 17 opener — Second-Order Differential Equations

> **Opening figure — Solutions of $y'' + 4y = e^{3x}$.** One set of axes, $x$ running from about $-5.5$ to $1.3$, $y$ from about $-1.5$ to $3$. Several solution curves in different colours (magenta, cyan, orange, black) are drawn. For negative $x$ every coloured curve wiggles like a sine wave of period $\pi$ and amplitude about 1, each with its own phase; the black curve hugs the $x$-axis there. Near $x = 0$ the curves bunch together, and for positive $x$ every one of them shoots upward steeply together like an exponential.

```plot
{ "title": "Chapter 17 opener — solutions of y'' + 4y = e^(3x)", "width": 520, "height": 340,
  "xRange": [-5.5, 1.3], "yRange": [-1.5, 3], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "exp(3*x)/13", "color": "#222", "label": "c₁ = c₂ = 0"},
    {"fn": "exp(3*x)/13 + cos(2*x)", "color": "#d6337a"},
    {"fn": "exp(3*x)/13 + sin(2*x)", "color": "#2aa7c9"},
    {"fn": "exp(3*x)/13 - 1.1*cos(2*x) + 0.6*sin(2*x)", "color": "#e8901a"}
  ] }
```

Stewart's caption makes the point of this picture: most solutions *look* like sine functions on the left and *look* like exponentials on the right. You will understand exactly why after Section 17.2. The general solution there turns out to be

$$y = \tfrac{1}{13}e^{3x} + c_1\cos 2x + c_2\sin 2x$$

where $c_1$ and $c_2$ are arbitrary constants. The oscillating part $c_1\cos 2x + c_2\sin 2x$ solves the *homogeneous* equation $y'' + 4y = 0$ (this section), and the single term $\tfrac{1}{13}e^{3x}$ is one particular solution forced by the right-hand side (next section). For $x \ll 0$ the exponential is negligible, so the sinusoidal part dominates; for $x \gg 0$ the exponential swamps any bounded oscillation. The black curve is the one with $c_1 = c_2 = 0$.

Chapter 9 was about first-order equations. This chapter moves to second-order *linear* equations, applies them to vibrating springs and electric circuits (Section 17.3), and ends with power-series solutions (Section 17.4).

---

## Second-order linear equations

The general second-order linear equation is

> **Equation (1).**
> $$P(x)\frac{d^2y}{dx^2} + Q(x)\frac{dy}{dx} + R(x)y = G(x)$$
> Here $y$ is the unknown function of $x$; $P$, $Q$, $R$ (the coefficient functions) and $G$ (the forcing or right-hand side) are given continuous functions of $x$.

"Linear" means $y$, $y'$ and $y''$ appear only to the first power and are never multiplied together or fed into a function like $\sin y$. Section 9.1 already met this kind of equation as the model of a mass on a spring; Section 17.3 returns to springs and adds circuits.

This section deals only with the case $G(x) = 0$ for every $x$. Such an equation is called **homogeneous**:

> **Equation (2) — homogeneous linear equation.**
> $$P(x)\frac{d^2y}{dx^2} + Q(x)\frac{dy}{dx} + R(x)y = 0$$

If $G(x) \neq 0$ for some $x$, Equation 1 is **nonhomogeneous**; that is the subject of Section 17.2.

Two facts unlock the homogeneous equation. The first is that solutions can be added and scaled.

> **Theorem 3 (superposition).** Suppose $y_1(x)$ and $y_2(x)$ both solve the homogeneous equation (2), and $c_1$, $c_2$ are any constants. Then
> $$y(x) = c_1y_1(x) + c_2y_2(x)$$
> also solves Equation 2.

*Proof.* Because $y_1$ and $y_2$ are solutions,

$$P(x)y_1'' + Q(x)y_1' + R(x)y_1 = 0 \qquad\text{and}\qquad P(x)y_2'' + Q(x)y_2' + R(x)y_2 = 0.$$

Differentiation is linear ($(c_1y_1 + c_2y_2)' = c_1y_1' + c_2y_2'$, and likewise for the second derivative), so

$$\begin{aligned}
P(x)y'' + Q(x)y' + R(x)y &= P(x)(c_1y_1 + c_2y_2)'' + Q(x)(c_1y_1 + c_2y_2)' + R(x)(c_1y_1 + c_2y_2)\\
&= P(x)(c_1y_1'' + c_2y_2'') + Q(x)(c_1y_1' + c_2y_2') + R(x)(c_1y_1 + c_2y_2)\\
&= c_1\big[P(x)y_1'' + Q(x)y_1' + R(x)y_1\big] + c_2\big[P(x)y_2'' + Q(x)y_2' + R(x)y_2\big]\\
&= c_1(0) + c_2(0) = 0.
\end{aligned}$$

So $y = c_1y_1 + c_2y_2$ is a solution. $\blacksquare$

Notice where the proof uses both hypotheses. Linearity lets you pull $c_1$ and $c_2$ out; homogeneity ($= 0$ on the right) is what makes $c_1\cdot 0 + c_2\cdot 0$ equal the right-hand side again. If the right side were $G(x)$, you would get $(c_1 + c_2)G(x)$, which is generally not $G(x)$. That is why superposition is a property of *homogeneous* linear equations. The same idea, solution sets closed under linear combinations, is the reason the solution set is a vector space, which is the language of linear algebra.

### Linear independence and the general solution

The second fact, proved in more advanced courses, says two well-chosen solutions are enough to produce *every* solution. "Well-chosen" means **linearly independent**: neither $y_1$ nor $y_2$ is a constant multiple of the other. For example, $f(x) = x^2$ and $g(x) = 5x^2$ are linearly dependent ($g = 5f$), while $f(x) = e^x$ and $g(x) = xe^x$ are linearly independent (their ratio $x$ is not constant).

> **Theorem 4 (general solution).** If $y_1$ and $y_2$ are linearly independent solutions of Equation 2 and $P(x)$ is never $0$, then the general solution is
> $$y(x) = c_1y_1(x) + c_2y_2(x)$$
> where $c_1$ and $c_2$ are arbitrary constants.

So the whole problem reduces to *finding two independent particular solutions*. Why two? A second-order equation needs two pieces of information (a starting value and a starting slope) to pin down a solution, so the family of all solutions has two free parameters. The hypothesis $P(x) \neq 0$ matters: where $P$ vanishes the equation stops being genuinely second-order and solutions can misbehave.

---

## Constant coefficients and the auxiliary equation

For general $P$, $Q$, $R$, finding particular solutions is hard. But when the coefficients are constants it can always be done. The equation then reads

> **Equation (5).**
> $$ay'' + by' + cy = 0$$
> where $a$, $b$, $c$ are constants and $a \neq 0$.

Read Equation 5 aloud: you want a function whose second derivative, first derivative and value, each times a constant, add to zero. That strongly suggests a function whose derivatives are all multiples of itself, and the exponential $y = e^{rx}$ ($r$ a constant) is exactly that: $y' = re^{rx}$, $y'' = r^2e^{rx}$. Substituting,

$$ar^2e^{rx} + bre^{rx} + ce^{rx} = 0 \qquad\text{or}\qquad (ar^2 + br + c)e^{rx} = 0.$$

Since $e^{rx}$ is never $0$, $y = e^{rx}$ solves Equation 5 exactly when $r$ is a root of

> **Equation (6) — auxiliary (characteristic) equation.**
> $$ar^2 + br + c = 0$$

A quick way to write it down: in the differential equation replace $y''$ by $r^2$, $y'$ by $r$, and $y$ by $1$. A differential equation has become a high-school quadratic.

Sometimes you can factor it. Otherwise use the quadratic formula:

> **Equations (7).**
> $$r_1 = \frac{-b + \sqrt{b^2 - 4ac}}{2a} \qquad r_2 = \frac{-b - \sqrt{b^2 - 4ac}}{2a}$$
> Here $a$, $b$, $c$ are the coefficients of Equation 5, and $r_1$, $r_2$ are the two roots of the auxiliary equation.

The sign of the discriminant $b^2 - 4ac$ splits everything into three cases.

*Where else you will see this:* the same "guess an exponential, get a polynomial" trick solves linear recurrences such as $x_{n+2} = x_{n+1} + x_n$ (guess $x_n = \lambda^n$), and in time-series work the stability of an AR(2) model is decided by the roots of exactly this kind of characteristic polynomial.

---

## Case I: $b^2 - 4ac > 0$

The roots $r_1$ and $r_2$ are real and distinct. Then $y_1 = e^{r_1x}$ and $y_2 = e^{r_2x}$ are solutions, and they are linearly independent because their ratio $e^{(r_2 - r_1)x}$ is not constant. Theorem 4 gives:

> **(8)** If the roots $r_1$ and $r_2$ of the auxiliary equation $ar^2 + br + c = 0$ are real and unequal, then the general solution of $ay'' + by' + cy = 0$ is
> $$y = c_1e^{r_1x} + c_2e^{r_2x}$$
> with $c_1$, $c_2$ arbitrary constants.

### Example 1 — Distinct real roots by factoring

Solve the equation $y'' + y' - 6y = 0$.

*Solution.* Replace $y''$, $y'$, $y$ by $r^2$, $r$, $1$. The auxiliary equation is

$$r^2 + r - 6 = (r - 2)(r + 3) = 0$$

with roots $r = 2$ and $r = -3$. They are real and different, so by (8) the general solution is

$$y = c_1e^{2x} + c_2e^{-3x}.$$

You can check it by differentiating and substituting back. For instance, with $y = e^{2x}$: $y'' + y' - 6y = 4e^{2x} + 2e^{2x} - 6e^{2x} = 0$.

> **Figure 1 — Solutions in Example 1.** Axes with $x$ from $-1$ to $1$, $y$ from $-5$ to $8$. The basic solutions $f(x) = e^{2x}$ (blue, rising to the right) and $g(x) = e^{-3x}$ (red, rising to the left) are drawn with five linear combinations in black: $f + g$, $5f + g$, $f + 5g$ (all positive, U-shaped), and $g - f$, $f - g$ (each crossing the $x$-axis once, mirror images in the $x$-axis).

```plot
{ "title": "Figure 1 — y'' + y' − 6y = 0", "width": 480, "height": 340,
  "xRange": [-1, 1], "yRange": [-5, 8], "xStep": 0.5, "yStep": 1,
  "curves": [
    {"fn": "exp(2*x)", "color": "#1f6fb2", "width": 2.5, "label": "f"},
    {"fn": "exp(-3*x)", "color": "#c0392b", "width": 2.5, "label": "g"},
    {"fn": "exp(2*x) + exp(-3*x)", "color": "#222", "label": "f+g"},
    {"fn": "5*exp(2*x) + exp(-3*x)", "color": "#222", "label": "5f+g"},
    {"fn": "exp(2*x) + 5*exp(-3*x)", "color": "#222", "label": "f+5g"},
    {"fn": "exp(-3*x) - exp(2*x)", "color": "#222", "label": "g−f"},
    {"fn": "exp(2*x) - exp(-3*x)", "color": "#222", "label": "f−g"}
  ] }
```

Every solution is eventually dominated by $e^{2x}$ as $x \to \infty$ (unless $c_1 = 0$) and by $e^{-3x}$ as $x \to -\infty$ (unless $c_2 = 0$). The sign of the dominant coefficient tells you whether the curve heads to $+\infty$ or $-\infty$.

### Example 2 — Distinct real roots by the quadratic formula

Solve $3\dfrac{d^2y}{dx^2} + \dfrac{dy}{dx} - y = 0$.

*Solution.* The auxiliary equation $3r^2 + r - 1 = 0$ does not factor nicely, so use (7) with $a = 3$, $b = 1$, $c = -1$:

$$r = \frac{-1 \pm \sqrt{1 - 4(3)(-1)}}{2(3)} = \frac{-1 \pm \sqrt{13}}{6}.$$

The discriminant $13$ is positive, so the roots are real and distinct, and

$$y = c_1e^{(-1 + \sqrt{13})x/6} + c_2e^{(-1 - \sqrt{13})x/6}.$$

Don't be put off by ugly roots: the method doesn't care whether they are integers.

---

## Case II: $b^2 - 4ac = 0$

Now $r_1 = r_2$: the auxiliary equation has one repeated real root. Call it $r$. From (7),

> **(9)**
> $$r = -\frac{b}{2a} \qquad\text{so}\qquad 2ar + b = 0$$

The trouble is that $e^{rx}$ gives only *one* solution, and Theorem 4 needs two independent ones. The fix is to try $y_2 = xe^{rx}$. Using $y_2' = e^{rx} + rxe^{rx}$ and $y_2'' = 2re^{rx} + r^2xe^{rx}$,

$$\begin{aligned}
ay_2'' + by_2' + cy_2 &= a(2re^{rx} + r^2xe^{rx}) + b(e^{rx} + rxe^{rx}) + cxe^{rx}\\
&= (2ar + b)e^{rx} + (ar^2 + br + c)xe^{rx}\\
&= 0(e^{rx}) + 0(xe^{rx}) = 0.
\end{aligned}$$

The first bracket vanishes by (9); the second vanishes because $r$ is a root of the auxiliary equation. Since $e^{rx}$ and $xe^{rx}$ are linearly independent (ratio $x$), Theorem 4 gives:

> **(10)** If the auxiliary equation $ar^2 + br + c = 0$ has only one real root $r$, then the general solution of $ay'' + by' + cy = 0$ is
> $$y = c_1e^{rx} + c_2xe^{rx}$$
> with $c_1$, $c_2$ arbitrary constants.

The extra factor $x$ is the standard repair whenever a root repeats; you'll see the same move again in Section 17.2 when a trial particular solution duplicates a complementary one.

### Example 3 — A repeated root

Solve the equation $4y'' + 12y' + 9y = 0$.

*Solution.* The auxiliary equation $4r^2 + 12r + 9 = 0$ is a perfect square:

$$(2r + 3)^2 = 0,$$

so the only root is $r = -\tfrac{3}{2}$ (check: $b^2 - 4ac = 144 - 144 = 0$). By (10),

$$y = c_1e^{-3x/2} + c_2xe^{-3x/2}.$$

> **Figure 2 — Solutions in Example 3.** Axes with $x$ from $-2$ to $2$, $y$ from $-5$ to $8$. The basic solutions $f(x) = e^{-3x/2}$ and $g(x) = xe^{-3x/2}$ are drawn with the combinations $f - g$, $5f + g$, $f + 5g$, $f + g$, $g - f$. Toward the left they spread out widely; toward the right every curve flattens onto the $x$-axis.

```plot
{ "title": "Figure 2 — 4y'' + 12y' + 9y = 0", "width": 480, "height": 340,
  "xRange": [-2, 2], "yRange": [-5, 8], "xStep": 0.5, "yStep": 1,
  "curves": [
    {"fn": "exp(-1.5*x)", "color": "#1f6fb2", "width": 2.5, "label": "f"},
    {"fn": "x*exp(-1.5*x)", "color": "#c0392b", "width": 2.5, "label": "g"},
    {"fn": "(1 - x)*exp(-1.5*x)", "color": "#222", "label": "f−g"},
    {"fn": "(5 + x)*exp(-1.5*x)", "color": "#222", "label": "5f+g"},
    {"fn": "(1 + 5*x)*exp(-1.5*x)", "color": "#222", "label": "f+5g"},
    {"fn": "(1 + x)*exp(-1.5*x)", "color": "#222", "label": "f+g"},
    {"fn": "(x - 1)*exp(-1.5*x)", "color": "#222", "label": "g−f"}
  ] }
```

All solutions approach $0$ as $x \to \infty$: even $xe^{-3x/2} \to 0$, because exponential decay beats the linear growth of $x$ (l'Hospital's Rule, Section 4.4). A repeated root allows at most one sign change and one hump before the decay wins; that is the "critically damped" behaviour you will meet in Section 17.3.

---

## Case III: $b^2 - 4ac < 0$

Now the roots are complex numbers (Appendix H reviews complex numbers). They come as a conjugate pair

$$r_1 = \alpha + i\beta \qquad r_2 = \alpha - i\beta$$

where $\alpha$ (the real part) and $\beta$ (the imaginary part) are real numbers; in fact $\alpha = -b/(2a)$ and $\beta = \sqrt{4ac - b^2}/(2a)$, and $i = \sqrt{-1}$. Euler's equation (Appendix H),

$$e^{i\theta} = \cos\theta + i\sin\theta,$$

lets you turn complex exponentials into sines and cosines. With complex constants $C_1$, $C_2$,

$$\begin{aligned}
y &= C_1e^{r_1x} + C_2e^{r_2x} = C_1e^{(\alpha + i\beta)x} + C_2e^{(\alpha - i\beta)x}\\
&= C_1e^{\alpha x}(\cos\beta x + i\sin\beta x) + C_2e^{\alpha x}(\cos\beta x - i\sin\beta x)\\
&= e^{\alpha x}\big[(C_1 + C_2)\cos\beta x + i(C_1 - C_2)\sin\beta x\big]\\
&= e^{\alpha x}(c_1\cos\beta x + c_2\sin\beta x)
\end{aligned}$$

where $c_1 = C_1 + C_2$ and $c_2 = i(C_1 - C_2)$. (The third line uses $\cos(-\beta x) = \cos\beta x$ and $\sin(-\beta x) = -\sin\beta x$.) This covers all solutions, real or complex; the real ones are those with $c_1$ and $c_2$ real. In summary:

> **(11)** If the roots of the auxiliary equation $ar^2 + br + c = 0$ are the complex numbers $r_1 = \alpha + i\beta$, $r_2 = \alpha - i\beta$, then the general solution of $ay'' + by' + cy = 0$ is
> $$y = e^{\alpha x}(c_1\cos\beta x + c_2\sin\beta x)$$
> Here $\alpha$ is the real part of the roots (it controls growth or decay), $\beta$ is the imaginary part (the angular frequency of oscillation), and $c_1$, $c_2$ are arbitrary real constants.

So you can read the behaviour straight off the roots: $\alpha > 0$ means growing oscillations, $\alpha < 0$ decaying ones, $\alpha = 0$ pure oscillation with period $2\pi/\beta$. A common slip is to write $e^{\beta x}$ or $\cos\alpha x$; remember that the *real* part goes in the exponential and the *imaginary* part goes inside the trig functions.

### Example 4 — Complex roots

Solve the equation $y'' - 6y' + 13y = 0$.

*Solution.* The auxiliary equation is $r^2 - 6r + 13 = 0$. By the quadratic formula,

$$r = \frac{6 \pm \sqrt{36 - 52}}{2} = \frac{6 \pm \sqrt{-16}}{2} = 3 \pm 2i.$$

So $\alpha = 3$ and $\beta = 2$, and by (11) the general solution is

$$y = e^{3x}(c_1\cos 2x + c_2\sin 2x).$$

> **Figure 3 — Solutions in Example 4.** Axes with $x$ from $-3$ to $2$, $y$ from $-3$ to $3$. The graphs of $f(x) = e^{3x}\cos 2x$ and $g(x) = e^{3x}\sin 2x$ with the combinations $f + g$ and $f - g$. On the left all four curves are squeezed flat onto the $x$-axis; to the right they oscillate with rapidly growing amplitude and leave the window.

```plot
{ "title": "Figure 3 — y'' − 6y' + 13y = 0", "width": 480, "height": 320,
  "xRange": [-3, 2], "yRange": [-3, 3], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "exp(3*x)*cos(2*x)", "color": "#1f6fb2", "width": 2.5, "label": "f"},
    {"fn": "exp(3*x)*sin(2*x)", "color": "#c0392b", "width": 2.5, "label": "g"},
    {"fn": "exp(3*x)*(cos(2*x) + sin(2*x))", "color": "#222", "label": "f+g"},
    {"fn": "exp(3*x)*(cos(2*x) - sin(2*x))", "color": "#222", "label": "f−g"}
  ] }
```

All solutions approach $0$ as $x \to -\infty$, since $|e^{3x}(c_1\cos 2x + c_2\sin 2x)| \le e^{3x}(|c_1| + |c_2|)$ and $e^{3x} \to 0$ there (the Squeeze Theorem). Toward $+\infty$ the factor $e^{3x}$ makes the oscillations blow up: $\alpha = 3 > 0$.

---

*End of Unit 1 of Section 17.1. Unit 2 covers initial-value and boundary-value problems (Examples 5–7) and the summary table.*
