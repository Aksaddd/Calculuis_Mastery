# Section 17.2 — Nonhomogeneous Linear Equations: Undetermined Coefficients

*Covers pp. 1117–1121 of the book (PDF pp. 1145–1149). How the general solution of a forced equation splits into "one particular solution + everything the unforced equation allows", and how to guess that particular solution when the forcing term is a polynomial, an exponential, a sine/cosine, a product of these, or a sum. Theorem 3; Examples 1–4; Figures 1–3.*

---

## The setting: a forcing term on the right

Section 17.1 handled equations whose right side is zero. Now we put a function of $x$ there. The equations of this section are **second-order nonhomogeneous linear equations with constant coefficients**:

> **Equation (1).**
> $$ay'' + by' + cy = G(x)$$
> Here $a$, $b$, $c$ are constants (with $a \neq 0$), $y = y(x)$ is the unknown function, $y'$ and $y''$ are its first and second derivatives, and $G$ is a given continuous function of $x$, the **forcing term** (the "input").

If you erase the right side you get the related homogeneous equation:

> **Equation (2) — the complementary equation.**
> $$ay'' + by' + cy = 0$$
> Same $a$, $b$, $c$ as in (1); only the right side changes to $0$.

Think of the left side as a machine $L[y] = ay'' + by' + cy$ that eats a function and returns another. The machine is **linear**: $L[y + z] = L[y] + L[z]$ and $L[ky] = kL[y]$. Equation (2) asks "which inputs give output $0$?" and Equation (1) asks "which inputs give output $G$?". Everything in this section is a consequence of that linearity.

Physically (Section 17.3 makes this concrete): in a spring–mass system or an RLC circuit, the left side describes the system itself (mass, damping, stiffness), and $G$ is the outside push (an external force, an applied voltage). The complementary solution is how the system behaves on its own; the particular solution is how it responds to the push.

## Theorem 3 — structure of the general solution

> **Theorem 3.** The general solution of the nonhomogeneous differential equation (1) can be written as
> $$y(x) = y_p(x) + y_c(x)$$
> where $y_p$ is a **particular solution** of Equation 1 (any one solution, with no arbitrary constants) and $y_c$ is the **general solution of the complementary Equation 2** (which carries the two arbitrary constants $c_1$, $c_2$).

**Proof.** We must show that whatever solution $y$ of (1) you pick, the difference $y - y_p$ solves (2). Compute, using only the rules for derivatives of differences:
$$\begin{aligned}
a(y - y_p)'' + b(y - y_p)' + c(y - y_p) &= ay'' - ay_p'' + by' - by_p' + cy - cy_p \\
&= (ay'' + by' + cy) - (ay_p'' + by_p' + cy_p) \\
&= G(x) - G(x) = 0
\end{aligned}$$
Both brackets equal $G(x)$ because both $y$ and $y_p$ solve (1). So $y - y_p$ is a solution of the complementary equation, hence $y - y_p = y_c$ for some choice of $c_1, c_2$, i.e. $y = y_p + y_c$. $\blacksquare$

What this buys you: from Section 17.1 you already know $y_c = c_1 y_1 + c_2 y_2$, where $y_1$, $y_2$ are linearly independent solutions of (2) obtained from the roots of the auxiliary equation $ar^2 + br + c = 0$. So the whole problem collapses to **finding one particular solution $y_p$**. Stewart gives two tools:

- **Undetermined coefficients** — quick and mechanical, but only for forcing terms $G$ built from polynomials, exponentials $e^{kx}$, and $\cos mx$, $\sin mx$ (and products and sums of these).
- **Variation of parameters** (next unit) — works for every continuous $G$, but involves integrals that may be hard.

This "particular + homogeneous" structure is the same one you meet in linear algebra: the solution set of $A\mathbf{x} = \mathbf{b}$ is one particular solution plus the null space of $A$. Here the "null space" is the two-dimensional space of solutions of (2).

## The method of undetermined coefficients

### Polynomial forcing

Suppose $G(x)$ is a polynomial. If $y$ is a polynomial, then $y''$, $y'$, $y$ are polynomials, so $ay'' + by' + cy$ is again a polynomial — and (when $c \neq 0$) of the same degree as $y$. So it is natural to guess that some polynomial of the same degree as $G$ works. We write that polynomial with unknown ("undetermined") coefficients, substitute, and match coefficients.

### Example 1 — Polynomial on the right

Solve the equation $y'' + y' - 2y = x^2$.

*Solution.* **Step 1: the complementary equation.** For $y'' + y' - 2y = 0$ the auxiliary equation is
$$r^2 + r - 2 = (r - 1)(r + 2) = 0$$
with roots $r = 1$ and $r = -2$ (real and distinct). So
$$y_c = c_1 e^{x} + c_2 e^{-2x}$$

**Step 2: the trial solution.** $G(x) = x^2$ has degree 2, so we seek
$$y_p(x) = Ax^2 + Bx + C$$
where $A$, $B$, $C$ are the constants to be determined. Then $y_p' = 2Ax + B$ and $y_p'' = 2A$.

**Step 3: substitute.**
$$(2A) + (2Ax + B) - 2(Ax^2 + Bx + C) = x^2$$
Collect by powers of $x$:
$$-2Ax^2 + (2A - 2B)x + (2A + B - 2C) = x^2$$

**Step 4: match coefficients.** Two polynomials are equal for all $x$ exactly when their coefficients agree, so
$$-2A = 1 \qquad 2A - 2B = 0 \qquad 2A + B - 2C = 0$$
The first gives $A = -\tfrac12$; the second gives $B = A = -\tfrac12$; the third gives $2C = 2A + B = -1 - \tfrac12 = -\tfrac32$, so $C = -\tfrac34$. A particular solution is
$$y_p(x) = -\tfrac12 x^2 - \tfrac12 x - \tfrac34$$

**Step 5: assemble with Theorem 3.**
$$y = y_c + y_p = c_1 e^{x} + c_2 e^{-2x} - \tfrac12 x^2 - \tfrac12 x - \tfrac34$$

Two things to notice. First, the system for $A, B, C$ is **triangular** — the top power fixes $A$, then each lower power fixes the next coefficient. That always happens with polynomial forcing, so the algebra is easy. Second, you must include **all** lower powers in the trial ($Bx + C$), even though $G = x^2$ has none: differentiation and the $y'$ term create lower powers that have to be cancelled.

> **Figure 1 — Four solutions of Example 1.** Window $-3 \le x \le 3$, $-5 \le y \le 8$. Stewart writes the solutions in terms of the particular solution $y_p$ and the two basic complementary solutions $f(x) = e^{x}$ and $g(x) = e^{-2x}$. Drawn: $y_p$ (a downward parabola with vertex near $(-\tfrac12, -\tfrac58)$), $y_p + 2f$, $y_p + 3g$, and $y_p + 2f + 3g$. Adding $f$ lifts the curve on the right (where $e^x$ dominates); adding $g$ lifts it on the left (where $e^{-2x}$ dominates); adding both lifts both ends.

```plot
{ "title": "Figure 1 — Solutions of y″ + y′ − 2y = x²", "width": 480, "height": 330,
  "xRange": [-3, 3], "yRange": [-5, 8], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "-x*x/2 - x/2 - 0.75", "color": "#1f6fb2", "width": 2.4, "label": "yp"},
    {"fn": "-x*x/2 - x/2 - 0.75 + 2*exp(x)", "color": "#24603a", "label": "yp + 2f"},
    {"fn": "-x*x/2 - x/2 - 0.75 + 3*exp(-2*x)", "color": "#2e8b57", "label": "yp + 3g"},
    {"fn": "-x*x/2 - x/2 - 0.75 + 2*exp(x) + 3*exp(-2*x)", "color": "#8a5cb8", "label": "yp + 2f + 3g"}
  ],
  "annotations": [
    {"x": -2.2, "y": -3.6, "text": "yp", "color": "#1f6fb2"},
    {"x": 1.9, "y": 6.3, "text": "yp + 2f", "color": "#24603a"},
    {"x": -1.45, "y": 6.3, "text": "yp + 3g", "color": "#2e8b57"},
    {"x": 0.35, "y": 7.3, "text": "yp + 2f + 3g", "color": "#8a5cb8"}
  ] }
```

### Exponential forcing

If $G(x) = Ce^{kx}$ ($C$, $k$ constants), try $y_p(x) = Ae^{kx}$: every derivative of $e^{kx}$ is a constant multiple of $e^{kx}$, so the left side becomes (number)$\cdot Ae^{kx}$ and one equation fixes $A$.

### Example 2 — Exponential on the right

Solve $y'' + 4y = e^{3x}$.

*Solution.* The auxiliary equation $r^2 + 4 = 0$ has roots $r = \pm 2i$ (complex, with $\alpha = 0$, $\beta = 2$), so
$$y_c(x) = c_1 \cos 2x + c_2 \sin 2x$$
Try $y_p(x) = Ae^{3x}$. Then $y_p' = 3Ae^{3x}$ and $y_p'' = 9Ae^{3x}$. Substituting:
$$9Ae^{3x} + 4(Ae^{3x}) = e^{3x}$$
so $13Ae^{3x} = e^{3x}$, and since $e^{3x} \neq 0$, $A = \tfrac1{13}$. A particular solution is
$$y_p(x) = \tfrac1{13} e^{3x}$$
and the general solution is
$$y(x) = c_1 \cos 2x + c_2 \sin 2x + \tfrac1{13} e^{3x}$$

Shortcut worth seeing: substituting $Ae^{kx}$ into $ay'' + by' + cy$ always gives $(ak^2 + bk + c)Ae^{kx}$ — the **auxiliary polynomial evaluated at $k$**. Here $k^2 + 4$ at $k = 3$ is $13$. So $A = C/(ak^2 + bk + c)$ — which breaks down exactly when $k$ is a root of the auxiliary equation, i.e. when $e^{kx}$ is already a complementary solution. That is the "resonance" case handled in the next unit.

> **Figure 2 — Solutions of Example 2.** Window $-4 \le x \le 2$, $-2 \le y \le 4$, with $f(x) = \cos 2x$ and $g(x) = \sin 2x$. Drawn: $y_p = \tfrac1{13}e^{3x}$ (hugging the $x$-axis on the left and shooting up on the right), $y_p + f$, $y_p + g$, $y_p + f + g$. Every solution blows up as $x \to \infty$ (the $e^{3x}$ term wins), and for negative $x$ every solution except $y_p$ looks like a sine wave, because $e^{3x}$ is then negligible and only the oscillating complementary part is visible.

```plot
{ "title": "Figure 2 — Solutions of y″ + 4y = e^(3x)", "width": 480, "height": 320,
  "xRange": [-4, 2], "yRange": [-2, 4], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "exp(3*x)/13", "color": "#1f6fb2", "width": 2.4, "label": "yp"},
    {"fn": "exp(3*x)/13 + cos(2*x)", "color": "#24603a", "label": "yp + f"},
    {"fn": "exp(3*x)/13 + sin(2*x)", "color": "#2e8b57", "label": "yp + g"},
    {"fn": "exp(3*x)/13 + cos(2*x) + sin(2*x)", "color": "#8a5cb8", "label": "yp + f + g"}
  ],
  "annotations": [
    {"x": 1.25, "y": 0.6, "text": "yp", "color": "#1f6fb2"},
    {"x": -3.3, "y": -1.3, "text": "yp + f", "color": "#24603a"},
    {"x": -2.0, "y": 1.3, "text": "yp + g", "color": "#2e8b57"},
    {"x": -3.6, "y": 1.7, "text": "yp + f + g", "color": "#8a5cb8"}
  ] }
```

### Sine and cosine forcing

If $G(x) = C\cos kx$ or $G(x) = C\sin kx$, try
$$y_p(x) = A\cos kx + B\sin kx$$
**both** terms, even if $G$ contains only one of them: the $y'$ term turns cosines into sines and vice versa, so you need both to have something to match.

### Example 3 — Sine on the right

Solve $y'' + y' - 2y = \sin x$.

*Solution.* Try $y_p(x) = A\cos x + B\sin x$. Then
$$y_p' = -A\sin x + B\cos x \qquad y_p'' = -A\cos x - B\sin x$$
Substituting into the equation:
$$(-A\cos x - B\sin x) + (-A\sin x + B\cos x) - 2(A\cos x + B\sin x) = \sin x$$
Collect the $\cos x$ terms and the $\sin x$ terms:
$$(-3A + B)\cos x + (-A - 3B)\sin x = \sin x$$
Since $\cos x$ and $\sin x$ are linearly independent, the coefficients must match on each:
$$-3A + B = 0 \qquad\text{and}\qquad -A - 3B = 1$$
From the first, $B = 3A$; then $-A - 9A = 1$, so $A = -\tfrac1{10}$ and $B = -\tfrac3{10}$. Thus
$$y_p(x) = -\tfrac1{10}\cos x - \tfrac3{10}\sin x$$
The complementary equation is the same as in Example 1, so $y_c = c_1e^x + c_2e^{-2x}$ and
$$y(x) = c_1 e^{x} + c_2 e^{-2x} - \tfrac1{10}(\cos x + 3\sin x)$$

Interpretation: a system driven by a sinusoid responds (in the particular part) with a sinusoid **of the same frequency**, shifted in phase and scaled in amplitude. Here $y_p = -\tfrac1{10}(\cos x + 3\sin x)$ has amplitude $\tfrac1{10}\sqrt{1 + 9} = \tfrac{\sqrt{10}}{10}$, where the amplitude of $P\cos x + Q\sin x$ is $\sqrt{P^2 + Q^2}$ ($P$, $Q$ the two coefficients). This "same frequency in, same frequency out" rule is the foundation of AC circuit analysis and of frequency-response methods in engineering and signal processing.

### Products of these types

If $G$ is a product of the preceding types, the trial solution is a product of functions of the same types — with full generality in each factor. Stewart's illustration: for
$$y'' + 2y' + 4y = x\cos 3x$$
the polynomial factor $x$ has degree 1 and the trig factor has frequency 3, so we would try
$$y_p(x) = (Ax + B)\cos 3x + (Cx + D)\sin 3x$$
Each of the two trig functions gets its **own** full degree-1 polynomial (four unknowns, not two), because differentiating $x\cos 3x$ produces $\cos 3x$, $x\sin 3x$ and $\sin 3x$ terms.

### Sums: the superposition principle

If $G$ is a sum of such functions, split it. The **principle of superposition** (another face of linearity) says: if $y_{p_1}$ solves
$$ay'' + by' + cy = G_1(x)$$
and $y_{p_2}$ solves
$$ay'' + by' + cy = G_2(x)$$
then $y_{p_1} + y_{p_2}$ solves
$$ay'' + by' + cy = G_1(x) + G_2(x)$$
Check: $L[y_{p_1} + y_{p_2}] = L[y_{p_1}] + L[y_{p_2}] = G_1 + G_2$, where $L[y] = ay'' + by' + cy$. So handle each piece separately with its own trial function and add the answers. (Superposition is why Fourier series are so powerful: break a periodic input into sines and cosines, solve each one, add.)

### Example 4 — A sum of two forcing types

Solve $y'' - 4y = xe^{x} + \cos 2x$.

*Solution.* **Complementary solution.** $r^2 - 4 = 0$ gives $r = \pm 2$, so $y_c(x) = c_1 e^{2x} + c_2 e^{-2x}$.

**First piece: $y'' - 4y = xe^{x}$.** The forcing is (degree-1 polynomial)$\times e^{x}$, so try
$$y_{p_1}(x) = (Ax + B)e^{x}$$
By the product rule,
$$y_{p_1}' = Ae^{x} + (Ax + B)e^{x} = (Ax + A + B)e^{x}$$
$$y_{p_1}'' = Ae^{x} + (Ax + A + B)e^{x} = (Ax + 2A + B)e^{x}$$
Substituting:
$$(Ax + 2A + B)e^{x} - 4(Ax + B)e^{x} = xe^{x}$$
that is,
$$(-3Ax + 2A - 3B)e^{x} = xe^{x}$$
Divide by $e^x$ and match coefficients: $-3A = 1$ and $2A - 3B = 0$. So $A = -\tfrac13$ and $B = \tfrac{2A}{3} = -\tfrac29$:
$$y_{p_1}(x) = \left(-\tfrac13 x - \tfrac29\right)e^{x}$$

**Second piece: $y'' - 4y = \cos 2x$.** Try
$$y_{p_2}(x) = C\cos 2x + D\sin 2x$$
Then $y_{p_2}'' = -4C\cos 2x - 4D\sin 2x$, and substitution gives
$$-4C\cos 2x - 4D\sin 2x - 4(C\cos 2x + D\sin 2x) = \cos 2x$$
or
$$-8C\cos 2x - 8D\sin 2x = \cos 2x$$
Therefore $-8C = 1$ and $-8D = 0$, so
$$y_{p_2}(x) = -\tfrac18\cos 2x$$
(Here no $y'$ term is present, so the sine coefficient comes out $0$ — but you could not have known that before computing; always include both.)

**Assemble.** By superposition and Theorem 3,
$$y = y_c + y_{p_1} + y_{p_2} = c_1 e^{2x} + c_2 e^{-2x} - \left(\tfrac13 x + \tfrac29\right)e^{x} - \tfrac18\cos 2x$$

Note that the letters for the second trial ($C$, $D$) differ from the first ($A$, $B$). Use fresh letters for each piece; reusing $A$ in both is a classic source of mistakes.

> **Figure 3 — Solutions of Example 4.** Window $-4 \le x \le 1$, $-2 \le y \le 5$. Shown: the particular solution $y_p = y_{p_1} + y_{p_2}$, plus $y_p + f$, $y_p + g$, $y_p + 2f + g$, where $f(x) = e^{2x}$ and $g(x) = e^{-2x}$. On the left, $y_p$ itself is dominated by the small wiggle $-\tfrac18\cos 2x$ (the $xe^x$ part has died out); any solution containing $g$ shoots up as $x$ decreases, and any containing $f$ climbs steeply on the right.

```plot
{ "title": "Figure 3 — Solutions of y″ − 4y = xeˣ + cos 2x", "width": 480, "height": 330,
  "xRange": [-4, 1], "yRange": [-2, 5], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "-(x/3 + 2/9)*exp(x) - cos(2*x)/8", "color": "#1f6fb2", "width": 2.4, "label": "yp"},
    {"fn": "-(x/3 + 2/9)*exp(x) - cos(2*x)/8 + exp(2*x)", "color": "#24603a", "label": "yp + f"},
    {"fn": "-(x/3 + 2/9)*exp(x) - cos(2*x)/8 + exp(-2*x)", "color": "#2e8b57", "domain": [-0.85, 1], "label": "yp + g"},
    {"fn": "-(x/3 + 2/9)*exp(x) - cos(2*x)/8 + 2*exp(2*x) + exp(-2*x)", "color": "#8a5cb8", "domain": [-0.85, 1], "label": "yp + 2f + g"}
  ],
  "annotations": [
    {"x": -3.3, "y": -0.5, "text": "yp", "color": "#1f6fb2"},
    {"x": -3.3, "y": 0.6, "text": "yp + f", "color": "#24603a"},
    {"x": -0.3, "y": 1.6, "text": "yp + g", "color": "#2e8b57"},
    {"x": -1.3, "y": 4.6, "text": "yp + 2f + g", "color": "#8a5cb8"}
  ] }
```

---

## Checklist so far

1. Solve the complementary equation first — always. You need $y_c$ for the final answer, and (next unit) you need it to check whether your trial function is legal.
2. Choose the trial $y_p$ from the **shape** of $G$: polynomial of degree $n$ → general polynomial of degree $n$; $e^{kx}$ → $Ae^{kx}$; $\cos kx$ or $\sin kx$ → $A\cos kx + B\sin kx$; products → products with full generality; sums → superposition.
3. Substitute, collect like terms ($x^j$, $e^{kx}$, $\cos$, $\sin$), match coefficients, solve the linear system.
4. Answer $= y_c + y_p$. Only after that do you apply initial conditions — applying them to $y_p$ alone is a common error.

---

*End of Unit 1 of Section 17.2. Unit 2 covers the modification rule when a trial term is already a complementary solution (Examples 5–6), Stewart's summary of the method, and variation of parameters (Example 7).*
