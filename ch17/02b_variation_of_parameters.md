# Section 17.2 — Nonhomogeneous Linear Equations: The Modification Rule and Variation of Parameters

*Covers pp. 1121–1124 of the book (PDF pp. 1149–1152). What to do when the natural trial function is already a solution of the complementary equation, Stewart's summary of undetermined coefficients, and the general-purpose method of variation of parameters. Examples 5–7; Figures 4–5.*

---

## When the trial solution is already a complementary solution

Sometimes the trial function suggested by $G$ turns out to solve the **complementary** equation. Then plugging it into the left side gives $0$, not $G$, and no choice of coefficients can work. Recall the shortcut from Example 2: substituting $Ae^{kx}$ gives $(ak^2 + bk + c)Ae^{kx}$, and if $k$ is a root of the auxiliary equation that factor is $0$.

**The fix:** multiply the recommended trial solution by $x$ (or by $x^2$ if necessary) so that **no term** of $y_p$ is a solution of the complementary equation.

When is $x^2$ needed? When the auxiliary equation has a **double** root $r$ and the forcing involves $e^{rx}$: then both $e^{rx}$ and $xe^{rx}$ are complementary, so one factor of $x$ is not enough. For example, for $y'' - 2y' + y = e^x$ ($r = 1$ double), the trial is $Ax^2e^x$.

### Example 5 — Resonance: forcing at the natural frequency

Solve $y'' + y = \sin x$.

*Solution.* The auxiliary equation $r^2 + 1 = 0$ has roots $\pm i$, so
$$y_c(x) = c_1\cos x + c_2\sin x$$
Ordinarily we would try
$$y_p(x) = A\cos x + B\sin x$$
but that is exactly the form of $y_c$ — a solution of the complementary equation — so substituting it would give $0 = \sin x$. Instead, multiply by $x$ and try
$$y_p(x) = Ax\cos x + Bx\sin x$$
By the product rule,
$$y_p'(x) = A\cos x - Ax\sin x + B\sin x + Bx\cos x$$
$$y_p''(x) = -2A\sin x - Ax\cos x + 2B\cos x - Bx\sin x$$
(Differentiate each term of $y_p'$ again: $A\cos x \to -A\sin x$; $-Ax\sin x \to -A\sin x - Ax\cos x$; $B\sin x \to B\cos x$; $Bx\cos x \to B\cos x - Bx\sin x$; then collect.)

Substituting, the $x\cos x$ and $x\sin x$ terms cancel against $y_p$:
$$y_p'' + y_p = -2A\sin x + 2B\cos x = \sin x$$
so $-2A = 1$ and $2B = 0$, giving $A = -\tfrac12$, $B = 0$, and
$$y_p(x) = -\tfrac12 x\cos x$$
The general solution is
$$y(x) = c_1\cos x + c_2\sin x - \tfrac12 x\cos x$$

This is **resonance**. The unforced system $y'' + y = 0$ oscillates with angular frequency 1, and we are pushing it at exactly that frequency. The response $-\tfrac12 x\cos x$ is an oscillation whose amplitude $\tfrac12|x|$ grows without bound. Section 17.3 returns to this: it is why soldiers break step on bridges and why engineers worry about a structure's natural frequencies.

> **Figure 4 — Four solutions of Example 5.** Window $-2\pi \le x \le 2\pi$, $-4 \le y \le 4$. The particular solution $y_p = -\tfrac12 x\cos x$ is labelled; the other three curves add different multiples of $\cos x$ and $\sin x$ (the specific constants are not stated in the book; here $c_1 = 1$, $c_2 = 0$; $c_1 = 0$, $c_2 = 1.5$; and $c_1 = -1$, $c_2 = 1$). All four oscillate with amplitude that grows roughly like $\tfrac12|x|$ — the envelope lines $y = \pm\tfrac12 x$ are dashed.

```plot
{ "title": "Figure 4 — Solutions of y″ + y = sin x", "width": 500, "height": 330,
  "xRange": [-6.2832, 6.2832], "yRange": [-4, 4], "xStep": 1.5708, "yStep": 1,
  "curves": [
    {"fn": "-x*cos(x)/2", "color": "#1f6fb2", "width": 2.6, "label": "yp"},
    {"fn": "cos(x) - x*cos(x)/2", "color": "#24603a"},
    {"fn": "1.5*sin(x) - x*cos(x)/2", "color": "#2e8b57"},
    {"fn": "-cos(x) + sin(x) - x*cos(x)/2", "color": "#8a5cb8"},
    {"fn": "x/2", "color": "#999999", "width": 1},
    {"fn": "-x/2", "color": "#999999", "width": 1}
  ],
  "annotations": [
    {"x": 3.4, "y": 2.0, "text": "yp", "color": "#1f6fb2"}
  ] }
```

### Stewart's summary of the method

> **Summary of the Method of Undetermined Coefficients.**
> 1. If $G(x) = e^{kx}P(x)$, where $P$ is a polynomial of degree $n$, then try $y_p(x) = e^{kx}Q(x)$, where $Q(x)$ is an $n$th-degree polynomial (whose coefficients are determined by substituting in the differential equation).
> 2. If $G(x) = e^{kx}P(x)\cos mx$ or $G(x) = e^{kx}P(x)\sin mx$, where $P$ is an $n$th-degree polynomial, then try
> $$y_p(x) = e^{kx}Q(x)\cos mx + e^{kx}R(x)\sin mx$$
> where $Q$ and $R$ are $n$th-degree polynomials.
>
> **Modification:** If any term of $y_p$ is a solution of the complementary equation, multiply $y_p$ by $x$ (or by $x^2$ if necessary).
>
> Here $k$ and $m$ are constants (the growth rate and the angular frequency of the forcing); $P$ is the given polynomial in $G$; $Q$ and $R$ are polynomials with unknown coefficients, of the same degree $n$ as $P$.

Rule 1 contains the polynomial case ($k = 0$) and the pure exponential case ($n = 0$); rule 2 contains pure sines and cosines ($k = 0$, $n = 0$). A fast test for whether the modification is needed: form the complex number $k + mi$ from $G$ (with $m = 0$ in rule 1). If $k + mi$ is a root of the auxiliary equation, multiply by $x$; if it is a double root, multiply by $x^2$.

### Example 6 — Writing down the form only

Determine the form of the trial solution for the differential equation $y'' - 4y' + 13y = e^{2x}\cos 3x$.

*Solution.* $G(x)$ has the form of part 2 of the summary with $k = 2$, $m = 3$, and $P(x) = 1$ (degree $0$, so $Q$ and $R$ are constants). At first glance the trial solution would be
$$y_p(x) = e^{2x}(A\cos 3x + B\sin 3x)$$
But the auxiliary equation $r^2 - 4r + 13 = 0$ has roots
$$r = \frac{4 \pm \sqrt{16 - 52}}{2} = 2 \pm 3i$$
so the complementary solution is
$$y_c(x) = e^{2x}(c_1\cos 3x + c_2\sin 3x)$$
The first-glance trial is exactly of this form, so we must multiply by $x$ and use instead
$$y_p(x) = xe^{2x}(A\cos 3x + B\sin 3x)$$
(In the quick test: $k + mi = 2 + 3i$ is a simple root of the auxiliary equation, so one factor of $x$.)

Exercises 13–18 are exactly this kind of problem; practise them until writing the form is automatic — it is the step where most marks are lost.

---

## The method of variation of parameters

Undetermined coefficients fails for forcing terms like $\tan x$, $\sec x$, $\ln x$, $1/x$, $1/(1 + e^{-x})$: their derivatives do not stay within a finite family of functions, so no finite trial expression can match. Variation of parameters works for **any** continuous $G$.

Suppose we have already solved the homogeneous equation $ay'' + by' + cy = 0$ and written its solution as

> **Equation (4).**
> $$y(x) = c_1y_1(x) + c_2y_2(x)$$
> where $y_1$, $y_2$ are linearly independent solutions and $c_1$, $c_2$ are constants (the parameters).

The idea: replace the constants $c_1$, $c_2$ by unknown functions $u_1(x)$, $u_2(x)$, and look for a particular solution of $ay'' + by' + cy = G(x)$ of the form

> **Equation (5).**
> $$y_p(x) = u_1(x)y_1(x) + u_2(x)y_2(x)$$

(Hence the name: the parameters $c_1$, $c_2$ are allowed to vary.) Differentiating (5) with the product rule,

> **Equation (6).**
> $$y_p' = (u_1'y_1 + u_2'y_2) + (u_1y_1' + u_2y_2')$$

We have two unknown functions but only one equation to satisfy (the ODE itself), so we are free to impose one more condition. Choose it to kill the first bracket in (6), so that $y_p''$ will not contain second derivatives of $u_1$, $u_2$:

> **Equation (7).**
> $$u_1'y_1 + u_2'y_2 = 0$$

Then $y_p' = u_1y_1' + u_2y_2'$, and
$$y_p'' = u_1'y_1' + u_2'y_2' + u_1y_1'' + u_2y_2''$$
Substituting into the differential equation:
$$a(u_1'y_1' + u_2'y_2' + u_1y_1'' + u_2y_2'') + b(u_1y_1' + u_2y_2') + c(u_1y_1 + u_2y_2) = G$$
Regroup by $u_1$ and $u_2$:

> **Equation (8).**
> $$u_1(ay_1'' + by_1' + cy_1) + u_2(ay_2'' + by_2' + cy_2) + a(u_1'y_1' + u_2'y_2') = G$$

But $y_1$ and $y_2$ solve the complementary equation, so
$$ay_1'' + by_1' + cy_1 = 0 \qquad\text{and}\qquad ay_2'' + by_2' + cy_2 = 0$$
and Equation 8 simplifies to

> **Equation (9).**
> $$a(u_1'y_1' + u_2'y_2') = G$$

Equations 7 and 9 form a **linear system of two equations in the two unknowns $u_1'$, $u_2'$**. Solve it (algebra, not calculus), integrate to get $u_1$ and $u_2$ (calculus — this is where it can get hard), and substitute into (5).

For the record (Stewart does not state it here, but it is what solving the system always gives): by Cramer's rule,
$$u_1' = -\frac{y_2\,G}{a\,W}, \qquad u_2' = \frac{y_1\,G}{a\,W}, \qquad W = y_1y_2' - y_2y_1'$$
where $W$ is the **Wronskian** of $y_1$ and $y_2$ (nonzero precisely because they are linearly independent), $G$ is the forcing term, and $a$ is the coefficient of $y''$. Memorizing this is optional; re-solving the $2 \times 2$ system each time is just as fast and less error-prone.

### Example 7 — A forcing term undetermined coefficients cannot handle

Solve the equation $y'' + y = \tan x$, $0 < x < \pi/2$.

*Solution.* The auxiliary equation $r^2 + 1 = 0$ has roots $\pm i$, so the solution of $y'' + y = 0$ is $c_1\sin x + c_2\cos x$. (Take $y_1 = \sin x$, $y_2 = \cos x$.) Using variation of parameters, seek
$$y_p(x) = u_1(x)\sin x + u_2(x)\cos x$$
Then
$$y_p' = (u_1'\sin x + u_2'\cos x) + (u_1\cos x - u_2\sin x)$$
Set

> **Equation (10).**
> $$u_1'\sin x + u_2'\cos x = 0$$

Then
$$y_p'' = u_1'\cos x - u_2'\sin x - u_1\sin x - u_2\cos x$$
and for $y_p$ to be a solution we must have

> **Equation (11).**
> $$y_p'' + y_p = u_1'\cos x - u_2'\sin x = \tan x$$

(The $u_1\sin x$ and $u_2\cos x$ terms cancel against $y_p$ — that is Equation 8 collapsing to Equation 9, with $a = 1$.)

**Solve the system (10)–(11).** Multiply (10) by $\sin x$, multiply (11) by $\cos x$, and add; the $u_2'$ terms cancel:
$$u_1'(\sin^2 x + \cos^2 x) = \cos x\tan x$$
so
$$u_1' = \sin x \qquad u_1(x) = -\cos x$$
(We want just one particular solution, so no constant of integration is needed — any constant would only add a multiple of $y_1$, which is already in $y_c$.) Then from Equation 10,
$$u_2' = -\frac{\sin x}{\cos x}\,u_1' = -\frac{\sin^2 x}{\cos x} = \frac{\cos^2 x - 1}{\cos x} = \cos x - \sec x$$
using $\sin^2 x = 1 - \cos^2 x$. So
$$u_2(x) = \sin x - \ln(\sec x + \tan x)$$
(Note that $\sec x + \tan x > 0$ for $0 < x < \pi/2$, so no absolute value is needed; $\int \sec x\,dx = \ln|\sec x + \tan x|$ is from Section 7.2.) Therefore
$$\begin{aligned}
y_p(x) &= -\cos x\sin x + [\sin x - \ln(\sec x + \tan x)]\cos x \\
&= -\cos x\,\ln(\sec x + \tan x)
\end{aligned}$$
and the general solution is
$$y(x) = c_1\sin x + c_2\cos x - \cos x\,\ln(\sec x + \tan x)$$

Why the interval $0 < x < \pi/2$? $\tan x$ is continuous there, and the theory guarantees solutions on any interval where $G$ is continuous. At $x = \pi/2$ the forcing blows up.

> **Figure 5 — Four solutions of Example 7.** Window $0 \le x \le \pi/2$, $-1 \le y \le 2.5$. The particular solution $y_p = -\cos x\ln(\sec x + \tan x)$ dips slightly below the axis and returns to $0$ at both ends ($\ln(\sec x + \tan x) \to \infty$ as $x \to \pi/2^-$, but $\cos x \to 0$ faster). The other three (constants not given in the book; here $c_1 = 1$, $c_2 = 0$; $c_1 = 2$, $c_2 = 1$; $c_1 = 0.5$, $c_2 = 2$) add combinations of $\sin x$ and $\cos x$.

```plot
{ "title": "Figure 5 — Solutions of y″ + y = tan x", "width": 460, "height": 320,
  "xRange": [0, 1.5708], "yRange": [-1, 2.5], "xStep": 0.3927, "yStep": 0.5,
  "curves": [
    {"fn": "-cos(x)*log(1/cos(x) + tan(x))", "domain": [0, 1.5703], "color": "#1f6fb2", "width": 2.6, "label": "yp"},
    {"fn": "sin(x) - cos(x)*log(1/cos(x) + tan(x))", "domain": [0, 1.5703], "color": "#24603a"},
    {"fn": "2*sin(x) + cos(x) - cos(x)*log(1/cos(x) + tan(x))", "domain": [0, 1.5703], "color": "#2e8b57"},
    {"fn": "0.5*sin(x) + 2*cos(x) - cos(x)*log(1/cos(x) + tan(x))", "domain": [0, 1.5703], "color": "#8a5cb8"}
  ],
  "annotations": [
    {"x": 0.25, "y": -0.32, "text": "yp", "color": "#1f6fb2"}
  ] }
```

---

## Which method when?

| Forcing term $G(x)$ | Method |
|---|---|
| polynomial, $e^{kx}$, $\cos mx$, $\sin mx$, products and sums of these | undetermined coefficients (faster) |
| $\tan x$, $\sec x$, $\sec^2 x$, $\ln x$, $1/x$, $e^{x}/(1 + x^2)$, … | variation of parameters (only option here) |

Both methods give a valid $y_p$; they may differ by a complementary solution, which is harmless since $y_c$ absorbs it. Exercises 19–22 ask you to do the same problem both ways — a good way to see this.

---

*End of Unit 2 of Section 17.2. Unit 3 lists the exercises (1–28).*
