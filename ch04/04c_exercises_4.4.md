# Section 4.4 — Exercises

*Covers pp. 304–306 of the book (PDF pp. 332–334). Full set: Exercises 1–84. I keep Stewart's numbering, groupings and badges; the instructions are restated in my own words with the mathematics unchanged.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Recognizing indeterminate forms (Exercises 1–4)

**1–4.** Suppose that, as $x \to a$,
$$\lim_{x \to a} f(x) = 0 \qquad \lim_{x \to a} g(x) = 0 \qquad \lim_{x \to a} h(x) = 1 \qquad \lim_{x \to a} p(x) = \infty \qquad \lim_{x \to a} q(x) = \infty$$
Decide which of the limits below are indeterminate forms. For each one that is *not* indeterminate, evaluate the limit if possible.

**1.** `[HINT]`
(a) $\displaystyle \lim_{x \to a} \frac{f(x)}{g(x)}$ (b) $\displaystyle \lim_{x \to a} \frac{f(x)}{p(x)}$ (c) $\displaystyle \lim_{x \to a} \frac{h(x)}{p(x)}$ (d) $\displaystyle \lim_{x \to a} \frac{p(x)}{f(x)}$ (e) $\displaystyle \lim_{x \to a} \frac{p(x)}{q(x)}$

**2.** (a) $\displaystyle \lim_{x \to a}[f(x)p(x)]$ (b) $\displaystyle \lim_{x \to a}[h(x)p(x)]$ (c) $\displaystyle \lim_{x \to a}[p(x)q(x)]$

**3.** (a) $\displaystyle \lim_{x \to a}[f(x) - p(x)]$ (b) $\displaystyle \lim_{x \to a}[p(x) - q(x)]$ (c) $\displaystyle \lim_{x \to a}[p(x) + q(x)]$

**4.** (a) $\displaystyle \lim_{x \to a}[f(x)]^{g(x)}$ (b) $\displaystyle \lim_{x \to a}[f(x)]^{p(x)}$ (c) $\displaystyle \lim_{x \to a}[h(x)]^{p(x)}$ (d) $\displaystyle \lim_{x \to a}[p(x)]^{f(x)}$ (e) $\displaystyle \lim_{x \to a}[p(x)]^{q(x)}$ (f) $\displaystyle \lim_{x \to a}\sqrt[q(x)]{p(x)}$

---

## Find the limit (Exercises 5–64)

**5–64.** Find the limit. Use l'Hospital's Rule where it is appropriate, but if a more elementary method works, consider using that instead. If l'Hospital's Rule does not apply, explain why.

### Quotients of type 0/0 and ∞/∞ (Exercises 5–38)

**5.** $\displaystyle \lim_{x \to 1} \frac{x^2 - 1}{x^2 - x}$

**6.** $\displaystyle \lim_{x \to 2} \frac{x^2 + x - 6}{x - 2}$

**7.** $\displaystyle \lim_{x \to 1} \frac{x^9 - 1}{x^5 - 1}$

**8.** $\displaystyle \lim_{x \to 1} \frac{x^a - 1}{x^b - 1}$

**9.** $\displaystyle \lim_{x \to (\pi/2)^+} \frac{\cos x}{1 - \sin x}$

**10.** $\displaystyle \lim_{x \to 0} \frac{\sin 4x}{\tan 5x}$

**11.** $\displaystyle \lim_{t \to 0} \frac{e^t - 1}{t^3}$

**12.** $\displaystyle \lim_{t \to 0} \frac{e^{3t} - 1}{t}$

**13.** $\displaystyle \lim_{x \to 0} \frac{\tan px}{\tan qx}$

**14.** $\displaystyle \lim_{\theta \to \pi/2} \frac{1 - \sin\theta}{\csc\theta}$

**15.** $\displaystyle \lim_{x \to \infty} \frac{\ln x}{\sqrt{x}}$

**16.** $\displaystyle \lim_{x \to \infty} \frac{x + x^2}{1 - 2x^2}$

**17.** $\displaystyle \lim_{x \to 0^+} \frac{\ln x}{x}$

**18.** $\displaystyle \lim_{x \to \infty} \frac{\ln \ln x}{x}$

**19.** $\displaystyle \lim_{x \to \infty} \frac{e^x}{x^3}$

**20.** $\displaystyle \lim_{x \to 1} \frac{\ln x}{\sin \pi x}$

**21.** `[HINT]` $\displaystyle \lim_{x \to 0} \frac{e^x - 1 - x}{x^2}$

**22.** $\displaystyle \lim_{x \to 0} \frac{e^x - 1 - x - \tfrac12 x^2}{x^3}$

**23.** $\displaystyle \lim_{x \to 0} \frac{\tanh x}{\tan x}$

**24.** $\displaystyle \lim_{x \to 0} \frac{x - \sin x}{x - \tan x}$

**25.** $\displaystyle \lim_{t \to 0} \frac{5^t - 3^t}{t}$

**26.** $\displaystyle \lim_{x \to 0} \frac{\sin x - x}{x^3}$

**27.** $\displaystyle \lim_{x \to 0} \frac{\sin^{-1} x}{x}$

**28.** $\displaystyle \lim_{x \to \infty} \frac{(\ln x)^2}{x}$

**29.** `[HINT]` $\displaystyle \lim_{x \to 0} \frac{1 - \cos x}{x^2}$

**30.** $\displaystyle \lim_{x \to 0} \frac{\cos mx - \cos nx}{x^2}$

**31.** $\displaystyle \lim_{x \to 0} \frac{x + \sin x}{x + \cos x}$

**32.** $\displaystyle \lim_{x \to 0} \frac{x}{\tan^{-1}(4x)}$

**33.** $\displaystyle \lim_{x \to 1} \frac{1 - x + \ln x}{1 + \cos \pi x}$

**34.** $\displaystyle \lim_{x \to \infty} \frac{\sqrt{x^2 + 2}}{\sqrt{2x^2 + 1}}$

**35.** $\displaystyle \lim_{x \to 1} \frac{x^a - ax + a - 1}{(x - 1)^2}$

**36.** $\displaystyle \lim_{x \to 0} \frac{e^x - e^{-x} - 2x}{x - \sin x}$

**37.** $\displaystyle \lim_{x \to 0} \frac{\cos x - 1 + \tfrac12 x^2}{x^4}$

**38.** $\displaystyle \lim_{x \to a^+} \frac{\cos x \ln(x - a)}{\ln(e^x - e^a)}$

### Products of type 0 · ∞ (Exercises 39–46)

**39.** $\displaystyle \lim_{x \to \infty} x \sin(\pi/x)$

**40.** $\displaystyle \lim_{x \to -\infty} x^2 e^x$

**41.** $\displaystyle \lim_{x \to 0} \cot 2x \sin 6x$

**42.** $\displaystyle \lim_{x \to 0^+} \sin x \ln x$

**43.** `[HINT]` $\displaystyle \lim_{x \to \infty} x^3 e^{-x^2}$

**44.** $\displaystyle \lim_{x \to \pi/4} (1 - \tan x)\sec x$

*(Printed this way in the 6th edition. As written it is not indeterminate: the limit is simply $0 \cdot \sqrt2 = 0$.)*

**45.** $\displaystyle \lim_{x \to 1^+} \ln x \tan(\pi x/2)$

**46.** $\displaystyle \lim_{x \to \infty} x \tan(1/x)$

### Differences of type ∞ − ∞ (Exercises 47–52)

**47.** $\displaystyle \lim_{x \to 1} \left(\frac{x}{x - 1} - \frac{1}{\ln x}\right)$

**48.** `[HINT]` $\displaystyle \lim_{x \to 0} (\csc x - \cot x)$

**49.** $\displaystyle \lim_{x \to \infty} \left(\sqrt{x^2 + x} - x\right)$

**50.** $\displaystyle \lim_{x \to 0} \left(\cot x - \frac{1}{x}\right)$

**51.** $\displaystyle \lim_{x \to \infty} (x - \ln x)$

**52.** $\displaystyle \lim_{x \to \infty} \left(x e^{1/x} - x\right)$

### Powers of type 0⁰, ∞⁰, 1^∞ (Exercises 53–64)

**53.** $\displaystyle \lim_{x \to 0^+} x^{x^2}$

**54.** $\displaystyle \lim_{x \to 0^+} (\tan 2x)^x$

**55.** `[HINT]` $\displaystyle \lim_{x \to 0} (1 - 2x)^{1/x}$

**56.** $\displaystyle \lim_{x \to \infty} \left(1 + \frac{a}{x}\right)^{bx}$

**57.** $\displaystyle \lim_{x \to \infty} \left(1 + \frac{3}{x} + \frac{5}{x^2}\right)^x$

**58.** $\displaystyle \lim_{x \to \infty} x^{(\ln 2)/(1 + \ln x)}$

**59.** $\displaystyle \lim_{x \to \infty} x^{1/x}$

**60.** $\displaystyle \lim_{x \to \infty} (e^x + x)^{1/x}$

**61.** $\displaystyle \lim_{x \to 0^+} (4x + 1)^{\cot x}$

**62.** $\displaystyle \lim_{x \to 1} (2 - x)^{\tan(\pi x/2)}$

**63.** $\displaystyle \lim_{x \to 0^+} (\cos x)^{1/x^2}$

**64.** $\displaystyle \lim_{x \to \infty} \left(\frac{2x - 3}{2x + 5}\right)^{2x + 1}$

---

## Graphical estimates (Exercises 65–68)

**65–66.** `[GRAPH]` Estimate the limit from a graph, then find its exact value with l'Hospital's Rule.

**65.** `[GRAPH]` $\displaystyle \lim_{x \to \infty} \left(1 + \frac{2}{x}\right)^x$

**66.** `[GRAPH]` $\displaystyle \lim_{x \to 0} \frac{5^x - 4^x}{3^x - 2^x}$

**67–68.** `[GRAPH]` Illustrate l'Hospital's Rule by graphing both $f(x)/g(x)$ and $f'(x)/g'(x)$ near $x = 0$, and observe that the two ratios approach the same value as $x \to 0$. Then compute that limit exactly.

**67.** `[GRAPH]` $f(x) = e^x - 1, \quad g(x) = x^3 + 4x$

**68.** `[GRAPH]` $f(x) = 2x \sin x, \quad g(x) = \sec x - 1$

---

## Growth rates and a failure of the rule (Exercises 69–71)

**69.** `[HINT]` Prove that
$$\lim_{x \to \infty} \frac{e^x}{x^n} = \infty$$
for every positive integer $n$. (So the exponential function outgrows every power of $x$.)

**70.** Prove that
$$\lim_{x \to \infty} \frac{\ln x}{x^p} = 0$$
for every number $p > 0$. (So the logarithm grows to $\infty$ more slowly than any positive power of $x$.)

**71.** What goes wrong if you try l'Hospital's Rule on
$$\lim_{x \to \infty} \frac{x}{\sqrt{x^2 + 1}}\,?$$
Find the limit by a different method.

---

## Applications (Exercises 72–78)

**72.** One model for the speed $v$ of an object of mass $m$, dropped from rest, after $t$ seconds when air resistance is taken into account is
$$v = \frac{mg}{c}\left(1 - e^{-ct/m}\right)$$
where $g$ is the acceleration due to gravity and $c > 0$ is a constant. (The model assumes air resistance proportional to speed, with $c$ the constant of proportionality; Chapter 9 derives it.)
(a) Find $\lim_{t \to \infty} v$ and interpret it.
(b) Hold $t$ fixed and use l'Hospital's Rule to find $\lim_{c \to 0^+} v$. What does this tell you about a falling object in a vacuum?

**73.** An amount $A_0$ invested at interest rate $r$, compounded $n$ times per year, grows after $t$ years to
$$A = A_0\left(1 + \frac{r}{n}\right)^{nt}$$
Letting $n \to \infty$ gives *continuous compounding*. Use l'Hospital's Rule to show that under continuous compounding the amount after $t$ years is
$$A = A_0 e^{rt}$$

**74.** A metal ball of mass $m$ is projected into water, where the resisting force is proportional to the square of the velocity. The distance it travels in time $t$ is
$$s(t) = \frac{m}{c} \ln \cosh \sqrt{\frac{gc}{m}}\, t$$
with $c > 0$ a constant. Find $\lim_{c \to 0^+} s(t)$.

**75.** When an electrostatic field $E$ acts on a liquid or gaseous polar dielectric, the net dipole moment $P$ per unit volume is
$$P(E) = \frac{e^E + e^{-E}}{e^E - e^{-E}} - \frac{1}{E}$$
Show that $\lim_{E \to 0^+} P(E) = 0$.

**76.** A metal cable of radius $r$ is wrapped in insulation, so that the distance from the cable's center to the outside of the insulation is $R$. An electrical impulse travels along the cable with velocity
$$v = -c\left(\frac{r}{R}\right)^2 \ln\left(\frac{r}{R}\right)$$
where $c > 0$ is a constant. Find and interpret
(a) $\displaystyle \lim_{R \to r^+} v$ (b) $\displaystyle \lim_{r \to 0^+} v$

**77.** L'Hospital's Rule first appeared in print in 1696, in the Marquis de l'Hospital's *Analyse des Infiniment Petits*, the first calculus textbook ever published. The example he used to illustrate the rule asks for the limit, as $x \to a$ (with $a > 0$), of
$$y = \frac{\sqrt{2a^3 x - x^4} - a\sqrt[3]{aax}}{a - \sqrt[4]{ax^3}}$$
(In his day it was common to write $aa$ for $a^2$.) Solve the Marquis's problem.

**78.** A circular sector has central angle $\theta$. Let $A(\theta)$ be the area of the segment between the chord $PR$ and the arc $PR$, and let $B(\theta)$ be the area of the triangle $PQR$. Find $\lim_{\theta \to 0^+} A(\theta)/B(\theta)$.

> **Figure for Exercise 78 — Segment versus triangle.** A sector of a circle with center $O$ and central angle $\theta$ between radius $OR$ (along the horizontal) and radius $OP$. $Q$ is the foot of the perpendicular from $P$ to $OR$. The shaded sliver between the chord $PR$ and the arc is $A(\theta)$; the right triangle $PQR$ (vertical side $PQ$, horizontal side $QR$, hypotenuse the chord $PR$) has area $B(\theta)$. Drawn with radius $2$ and $\theta = 1$ radian.

```plot
{ "title": "Exercise 78 — A(θ) (segment) and B(θ) (triangle PQR)", "width": 420, "height": 360, "xRange": [-0.3, 2.4], "yRange": [-0.3, 2], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[2,0],[1.993,0.166],[1.972,0.332],[1.938,0.495],[1.89,0.654],[1.829,0.809],[1.755,0.959],[1.669,1.102],[1.572,1.237],[1.463,1.363],[1.345,1.48],[1.217,1.587],[1.081,1.683]], "color": "#5ab4d6", "opacity": 0.45},
            {"polygon": [[1.081,1.683],[1.081,0],[2,0]], "color": "#b04a2f", "opacity": 0.18}],
  "curves": [{"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 1]},
             {"data": [[0,0],[2,0]], "mode": "line"}, {"data": [[0,0],[1.081,1.683]], "mode": "line"},
             {"data": [[1.081,1.683],[2,0]], "mode": "line"}, {"data": [[1.081,1.683],[1.081,0]], "mode": "line"}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 1.081, "y": 0, "label": "Q"}, {"x": 2, "y": 0, "label": "R"}, {"x": 1.081, "y": 1.683, "label": "P"}],
  "annotations": [{"x": 0.35, "y": 0.15, "text": "θ"}, {"x": 1.95, "y": 1.1, "text": "A(θ)"}, {"x": 1.3, "y": 0.4, "text": "B(θ)"}] }
```

---

## Theory: derivatives as limits (Exercises 79–84)

**79.** Given that $f'$ is continuous, $f(2) = 0$ and $f'(2) = 7$, evaluate
$$\lim_{x \to 0} \frac{f(2 + 3x) + f(2 + 5x)}{x}$$

**80.** Find the values of $a$ and $b$ for which
$$\lim_{x \to 0} \left(\frac{\sin 2x}{x^3} + a + \frac{b}{x^2}\right) = 0$$

**81.** `[HINT]` Assuming $f'$ is continuous, use l'Hospital's Rule to show that
$$\lim_{h \to 0} \frac{f(x + h) - f(x - h)}{2h} = f'(x)$$
Explain what this equation means, using a diagram.

**82.** Assuming $f''$ is continuous, show that
$$\lim_{h \to 0} \frac{f(x + h) - 2f(x) + f(x - h)}{h^2} = f''(x)$$

**83.** Let
$$f(x) = \begin{cases} e^{-1/x^2} & \text{if } x \neq 0 \\ 0 & \text{if } x = 0 \end{cases}$$
(a) Compute $f'(0)$ from the definition of the derivative.
(b) Show that $f$ has derivatives of every order, defined on all of $\mathbb{R}$. [*Hint:* First prove by induction that there are a polynomial $p_n(x)$ and a nonnegative integer $k_n$ with $f^{(n)}(x) = p_n(x)f(x)/x^{k_n}$ for $x \neq 0$.]

> **Graph for Exercise 83 — $y = e^{-1/x^2}$.** Even, never negative, extraordinarily flat at the origin (every derivative is $0$ there), rising toward the horizontal asymptote $y = 1$. Window $-4 \le x \le 4$, $0 \le y \le 1.1$.

```plot
{ "title": "Exercise 83 — y = e^(−1/x²)", "width": 460, "height": 260, "xRange": [-4, 4], "yRange": [0, 1.1], "yStep": 0.5,
  "curves": [{"fn": "x == 0 ? 0 : exp(-1/(x*x))"}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}] }
```

**84.** `[GRAPH]` Let
$$f(x) = \begin{cases} |x|^x & \text{if } x \neq 0 \\ 1 & \text{if } x = 0 \end{cases}$$
(a) Show that $f$ is continuous at $0$.
(b) Investigate graphically whether $f$ is differentiable at $0$ by zooming in several times toward the point $(0, 1)$ on the graph.
(c) Show that $f$ is *not* differentiable at $0$. How do you reconcile this with what the graphs in part (b) seem to show?

```plot
{ "title": "Exercise 84 — y = |x|ˣ, with f(0) = 1", "width": 460, "height": 280, "xRange": [-1.5, 1.5], "yRange": [0, 2.2], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "pow(abs(x), x)", "domain": [-1.5, -0.0005]}, {"fn": "pow(abs(x), x)", "domain": [0.0005, 1.5]}],
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}] }
```

---

## Study guide

- **Must-do:** 1–4 (all), 5, 11, 15, 21, 29, 36, 43, 47, 48, 55, 59, 63, 69, 70, 71, 73, 81.
- **Classification first (1–4):** the most valuable drill in the section. Memorize which forms are *not* indeterminate: $\tfrac{0}{\infty} = 0$, $\tfrac{1}{\infty} = 0$, $\tfrac{\infty}{0^\pm} = \pm\infty$, $\infty\cdot\infty$, $1\cdot\infty$, $\infty + \infty$, $0 - \infty$, $0^\infty = 0$, $\infty^\infty = \infty$.
- **Traps on purpose:** 31 and 71 are where the rule fails or is misused (31 is not an indeterminate form at all; in 71 the rule cycles forever). 11 is a reminder that the rule can legitimately return $\pm\infty$. 5, 6, 16 and 34 are faster by algebra; do them both ways once.
- **Repeated application (21, 22, 26, 36, 37):** these are Taylor polynomials in disguise; the answers $\tfrac12$, $\tfrac16$, $-\tfrac16$, $2$, $\tfrac{1}{24}$ will reappear in Section 11.10.
- **Rewrite then apply (39–64):** 43 and 42 show the "which factor goes downstairs" choice; 47–50 practice common denominators and rationalizing; 55–57, 61, 63 and 65 are all $1^\infty$ limits that end as $e^{\text{something}}$, the engine behind 73 (continuous compounding, essential in finance).
- **Theory (79–83):** 81 and 82 justify the symmetric difference quotients used in numerical differentiation; 83 is the famous smooth function whose Taylor series at $0$ is identically zero (Chapter 11).
