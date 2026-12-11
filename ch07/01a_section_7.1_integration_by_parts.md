# Section 7.1 — Integration by Parts (Chapter 7 opener; the formula; Examples 1–3)

*Covers pp. 452–455 of the book (PDF pp. 480–483). This unit opens Chapter 7 with its table of basic integrals, derives the integration-by-parts formula from the Product Rule, and works Examples 1–3, including the Note on how to choose $u$ and $dv$.*

---

## Chapter 7 — Techniques of Integration

> **Figure — Chapter 7 opener: Simpson's Rule.** A smooth wave-shaped curve (blue) over an interval, with the region under it shaded light blue and split by vertical lines into three strips. Over each strip a parabola (magenta) is fitted through the curve at the strip's two ends and its midpoint; the parabolas hug the curve so closely that they almost coincide with it. The caption says Simpson's Rule estimates integrals by approximating graphs with parabolas, which is the topic of Section 7.7.

```plot
{ "title": "Chapter 7 opener — Simpson's Rule: parabolas fitted to a curve", "width": 520, "height": 300,
  "xRange": [0, 7.2], "yRange": [0, 4.5], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "3 + sin(x)", "domain": [0.3, 6.9], "color": "#5bb8e8", "opacity": 0.3}],
  "curves": [
    {"fn": "3 + sin(x)", "domain": [0.3, 6.9], "color": "#1f6fb2", "label": "y = f(x)"},
    {"fn": "3.2955*(x-1.4)*(x-2.5)/2.42 + 3.9854*(x-0.3)*(x-2.5)/-1.21 + 3.5985*(x-0.3)*(x-1.4)/2.42", "domain": [0.3, 2.5], "color": "#c2185b"},
    {"fn": "3.5985*(x-3.6)*(x-4.7)/2.42 + 2.5575*(x-2.5)*(x-4.7)/-1.21 + 2.0001*(x-2.5)*(x-3.6)/2.42", "domain": [2.5, 4.7], "color": "#c2185b"},
    {"fn": "2.0001*(x-5.8)*(x-6.9)/2.42 + 2.5354*(x-4.7)*(x-6.9)/-1.21 + 3.5784*(x-4.7)*(x-5.8)/2.42", "domain": [4.7, 6.9], "color": "#c2185b"}
  ],
  "lines": [{"type": "vertical", "x": 2.5, "color": "#555"}, {"type": "vertical", "x": 4.7, "color": "#555"}],
  "points": [{"x": 0.3, "y": 3.2955}, {"x": 1.4, "y": 3.9854}, {"x": 2.5, "y": 3.5985}, {"x": 3.6, "y": 2.5575}, {"x": 4.7, "y": 2.0001}, {"x": 5.8, "y": 2.5354}, {"x": 6.9, "y": 3.5784}] }
```

The Fundamental Theorem of Calculus turns every definite-integral problem into an antiderivative problem. So before learning new techniques, Stewart lists what you already know. Learn this table cold: every method in the chapter ends by reducing a hard integral to one of these lines.

**Table — Basic integration formulas learned so far**

| Integral | Value |
|---|---|
| $\displaystyle\int x^n\,dx$ | $\dfrac{x^{n+1}}{n+1} + C \quad (n \neq -1)$ |
| $\displaystyle\int \dfrac{1}{x}\,dx$ | $\ln\lvert x\rvert + C$ |
| $\displaystyle\int e^x\,dx$ | $e^x + C$ |
| $\displaystyle\int a^x\,dx$ | $\dfrac{a^x}{\ln a} + C$ |
| $\displaystyle\int \sin x\,dx$ | $-\cos x + C$ |
| $\displaystyle\int \cos x\,dx$ | $\sin x + C$ |
| $\displaystyle\int \sec^2 x\,dx$ | $\tan x + C$ |
| $\displaystyle\int \csc^2 x\,dx$ | $-\cot x + C$ |
| $\displaystyle\int \sec x\tan x\,dx$ | $\sec x + C$ |
| $\displaystyle\int \csc x\cot x\,dx$ | $-\csc x + C$ |
| $\displaystyle\int \sinh x\,dx$ | $\cosh x + C$ |
| $\displaystyle\int \cosh x\,dx$ | $\sinh x + C$ |
| $\displaystyle\int \tan x\,dx$ | $\ln\lvert \sec x\rvert + C$ |
| $\displaystyle\int \cot x\,dx$ | $\ln\lvert \sin x\rvert + C$ |
| $\displaystyle\int \dfrac{1}{x^2 + a^2}\,dx$ | $\dfrac{1}{a}\tan^{-1}\!\left(\dfrac{x}{a}\right) + C$ |
| $\displaystyle\int \dfrac{1}{\sqrt{a^2 - x^2}}\,dx$ | $\sin^{-1}\!\left(\dfrac{x}{a}\right) + C$ |

Here $x$ is the variable of integration, $n$ is a constant exponent, $a$ is a positive constant (with $a \neq 1$ in the $a^x$ line), and $C$ is the arbitrary constant of integration.

The plan of the chapter: the Substitution Rule (Section 5.5) is the single most important technique; integration by parts (this section) is the other general one. After that come methods tailored to particular families of integrands: trigonometric integrals (7.2), trigonometric substitution (7.3), partial fractions for rational functions (7.4). Because integration, unlike differentiation, has no algorithm that is guaranteed to succeed, Section 7.5 collects everything into a *strategy*. Keep that in mind: this chapter is about pattern recognition, and the way to get it is volume of practice.

---

## 7.1 Integration by Parts

Each differentiation rule, read backwards, is an integration rule. Substitution is the Chain Rule run in reverse. **Integration by parts** is the Product Rule run in reverse.

Start from the Product Rule for differentiable $f$ and $g$:

$$\frac{d}{dx}\bigl[f(x)g(x)\bigr] = f(x)g'(x) + g(x)f'(x)$$

Integrating both sides (in indefinite-integral notation) says that $f(x)g(x)$ is an antiderivative of the right side:

$$\int \bigl[f(x)g'(x) + g(x)f'(x)\bigr]\,dx = f(x)g(x)$$

so

$$\int f(x)g'(x)\,dx + \int g(x)f'(x)\,dx = f(x)g(x).$$

Move one integral to the other side:

> **Formula 1 — Integration by parts.**
> $$\int f(x)\,g'(x)\,dx = f(x)\,g(x) - \int g(x)\,f'(x)\,dx$$
> Here $f$ and $g$ are differentiable functions of $x$, $f'$ and $g'$ are their derivatives, and the integral on the right is the "new" integral you hope is easier.

The memorable version uses differentials. Put $u = f(x)$ and $v = g(x)$; then $du = f'(x)\,dx$ and $dv = g'(x)\,dx$, and Formula 1 becomes

> **Formula 2 — Integration by parts (differential form).**
> $$\int u\,dv = uv - \int v\,du$$
> where $u$ is the factor you will differentiate, $dv$ is the factor (including $dx$) you will integrate, $du$ is the differential of $u$, and $v$ is any one antiderivative of $dv$.

What the formula really does: it trades the integral of $u\,dv$ for the integral of $v\,du$. You have to pay for the trade with the boundary term $uv$, but that term needs no integration. The whole skill is choosing the split so that the new integral is easier than the old one.

### Example 1 — The prototype: x sin x

Find $\displaystyle\int x\sin x\,dx$.

*Solution using Formula 1.* Choose $f(x) = x$ and $g'(x) = \sin x$. Then $f'(x) = 1$ and $g(x) = -\cos x$. Any antiderivative of $g'$ will do, so you take the simplest one and leave out the constant. Formula 1 gives

$$\begin{aligned}
\int x\sin x\,dx &= f(x)g(x) - \int g(x)f'(x)\,dx \\
&= x(-\cos x) - \int (-\cos x)\,dx \\
&= -x\cos x + \int \cos x\,dx \\
&= -x\cos x + \sin x + C.
\end{aligned}$$

Check by differentiating: $\dfrac{d}{dx}(-x\cos x + \sin x) = -\cos x + x\sin x + \cos x = x\sin x$. Always do this check. It is quick, and it catches the most common error in parts problems, a dropped minus sign.

*Solution using Formula 2.* Set up the four-box pattern

$$u = \square \qquad dv = \square$$
$$du = \square \qquad v = \square$$

and fill it in:

$$u = x \qquad dv = \sin x\,dx$$
$$du = dx \qquad v = -\cos x$$

Then

$$\begin{aligned}
\int \underbrace{x}_{u}\,\underbrace{\sin x\,dx}_{dv} &= \underbrace{x}_{u}\,\underbrace{(-\cos x)}_{v} - \int \underbrace{(-\cos x)}_{v}\,\underbrace{dx}_{du} \\
&= -x\cos x + \int \cos x\,dx \\
&= -x\cos x + \sin x + C.
\end{aligned}$$

The four-box layout is worth using every time. It forces you to write $du$ and $v$ explicitly before you substitute, which is where most sign and factor errors happen.

> **Note — Choosing u and dv.** The aim of integration by parts is to end up with a simpler integral than the one you started with. In Example 1 the original $\int x\sin x\,dx$ became the easier $\int \cos x\,dx$. Suppose you had chosen the other way round, $u = \sin x$ and $dv = x\,dx$. Then $du = \cos x\,dx$ and $v = x^2/2$, and the formula gives
> $$\int x\sin x\,dx = (\sin x)\frac{x^2}{2} - \frac12\int x^2\cos x\,dx.$$
> This is a true statement, but $\int x^2\cos x\,dx$ is *harder* than what you started with. The rule of thumb: choose $u = f(x)$ to be a function that gets simpler when differentiated (or at least no worse), provided $dv = g'(x)\,dx$ can actually be integrated to give $v$.

A widely used ordering for picking $u$ is **LIATE**: Logarithmic, Inverse trig, Algebraic (polynomials), Trigonometric, Exponential. Whichever factor comes first in that list is usually the best $u$. It is only a heuristic (Example 4 below breaks it harmlessly), but it explains Examples 1–3 and most exercises. The logic: logs and inverse trig functions have *algebraic* derivatives ($1/x$, $1/(1+x^2)$), polynomials lose a degree each time they are differentiated, and $e^x$, $\sin x$, $\cos x$ are just as easy to integrate as to differentiate, so they make good $dv$'s.

### Example 2 — A single factor: ln x

Evaluate $\displaystyle\int \ln x\,dx$.

*Solution.* There seems to be only one factor, but you can always take $dv = dx$. There is little choice:

$$u = \ln x \qquad dv = dx$$
$$du = \frac{1}{x}\,dx \qquad v = x$$

Integrating by parts,

$$\begin{aligned}
\int \ln x\,dx &= x\ln x - \int x\cdot\frac{dx}{x} \\
&= x\ln x - \int dx \\
&= x\ln x - x + C.
\end{aligned}$$

(It is customary to write $\int 1\,dx$ simply as $\int dx$.) Check: $\dfrac{d}{dx}(x\ln x - x) = \ln x + 1 - 1 = \ln x$.

Why it works: the derivative of $\ln x$, namely $1/x$, is simpler than $\ln x$ itself, and the factor $x$ coming from $v$ cancels it exactly. The same "$dv = dx$" trick handles $\int \tan^{-1}x\,dx$, $\int \sin^{-1}x\,dx$, $\int \ln(2x+1)\,dx$, and so on. Look for it whenever the integrand is a single function whose antiderivative you don't know but whose derivative is algebraic. In probability this integral appears constantly: entropy and log-likelihood calculations are built from $\int \ln x$ and $\int x\ln x$.

### Example 3 — Parts twice: t² eᵗ

Find $\displaystyle\int t^2 e^t\,dt$.

*Solution.* Differentiating makes $t^2$ simpler, while $e^t$ stays the same whether you differentiate or integrate it. So choose

$$u = t^2 \qquad dv = e^t\,dt$$
$$du = 2t\,dt \qquad v = e^t$$

Integration by parts gives

> **Equation 3.**
> $$\int t^2 e^t\,dt = t^2 e^t - 2\int t e^t\,dt$$

The new integral $\int te^t\,dt$ is simpler (the power of $t$ dropped from 2 to 1) but still not immediate. So integrate by parts a second time, now with $u = t$ and $dv = e^t\,dt$. Then $du = dt$, $v = e^t$, and

$$\int te^t\,dt = te^t - \int e^t\,dt = te^t - e^t + C.$$

Substitute this into Equation 3:

$$\begin{aligned}
\int t^2 e^t\,dt &= t^2e^t - 2\int te^t\,dt \\
&= t^2 e^t - 2\bigl(te^t - e^t + C\bigr) \\
&= t^2e^t - 2te^t + 2e^t + C_1, \qquad\text{where } C_1 = -2C.
\end{aligned}$$

Since $C$ is arbitrary, $C_1$ is just another arbitrary constant, so in practice you write $+C$ once at the end.

The pattern generalizes: $\int t^n e^t\,dt$ takes $n$ rounds of parts, each one lowering the power by 1 (Exercise 48 turns this into a reduction formula). A quick shortcut, sometimes called *tabular integration*: list the successive derivatives of $t^2$ ($t^2, 2t, 2, 0$) and the successive antiderivatives of $e^t$ ($e^t, e^t, e^t$), multiply along the diagonals with alternating signs $+,-,+$, and you get $t^2e^t - 2te^t + 2e^t$ in one line. In quantitative finance and probability this is exactly how you compute moments of the exponential and gamma distributions; for example, $\int_0^\infty t^2 e^{-t}\,dt = 2$ is the second moment of an Exponential(1) random variable.

---

*End of Unit 1 of Section 7.1. Unit 2 covers Example 4 (the "solve for the integral" trick), definite integrals by parts (Formula 6, Example 5, Figures 1–2) and reduction formulas (Example 6, Formula 7).*
