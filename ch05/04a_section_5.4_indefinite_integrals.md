# Section 5.4 — Indefinite Integrals and the Net Change Theorem

*Covers pp. 391–393 of the book (PDF pp. 419–421). This unit introduces the indefinite-integral notation, restates the antiderivative table in that notation, and uses it with FTC2 to evaluate definite integrals. Examples 1–5.*

---

## Where this section sits

Section 5.3 gave you the Fundamental Theorem in two halves. Part 1 says that if $f$ is continuous, the accumulation function $\int_a^x f(t)\,dt$ is an antiderivative of $f$. Part 2 (FTC2) says that a definite integral $\int_a^b f(x)\,dx$ equals $F(b) - F(a)$ for *any* antiderivative $F$ of $f$.

Both halves hinge on antiderivatives, so this section does two practical things:

1. It gives antiderivatives a compact notation, the **indefinite integral**, and collects the formulas you already know from Section 4.9 into one table.
2. It rewrites FTC2 as a statement about **rates of change and net change**, which is the form scientists, engineers and economists actually use (Unit 2).

Think of this section as the toolkit chapter: no new theorem of depth, but the notation and habits that every later integration technique (substitution in 5.5, integration by parts in 7.1, and so on) is built on.

---

## Indefinite Integrals

Because of the tight link between antiderivatives and integrals, mathematicians write an antiderivative of $f$ with an integral sign but *no limits of integration*, and call it an indefinite integral.

> **Definition (indefinite integral).**
> $$\int f(x)\,dx = F(x) \quad\text{means}\quad F'(x) = f(x)$$
> Here $f$ is the **integrand** (the function being integrated), $x$ is the variable of integration, $dx$ records which variable that is, and $F$ is a function whose derivative is $f$.

So the statement "$\int f(x)\,dx = F(x)$" is a claim you can always check by differentiating the right side.

For instance,

$$\int x^2\,dx = \frac{x^3}{3} + C \qquad\text{because}\qquad \frac{d}{dx}\left(\frac{x^3}{3} + C\right) = x^2 .$$

The $+\,C$ is the arbitrary constant: any constant differentiates to zero, so an indefinite integral really names a whole **family** of functions, one for each value of $C$. Graphically, the members of the family are vertical translates of one another (see Figure 1 below).

### Definite versus indefinite: keep them apart

This is the single most common source of confusion in the chapter, so be precise:

| | Definite integral $\int_a^b f(x)\,dx$ | Indefinite integral $\int f(x)\,dx$ |
|---|---|---|
| What it is | a **number** | a **function** (really a family of functions) |
| Has limits $a,b$? | yes | no |
| Has $+C$? | no | yes |

The bridge between them is FTC2. If $f$ is continuous on $[a, b]$, then

$$\int_a^b f(x)\,dx = \int f(x)\,dx\,\Big]_a^b$$

That is: find the indefinite integral, then evaluate it at $b$ and at $a$ and subtract. The constant $C$ cancels in the subtraction, $(F(b)+C) - (F(a)+C) = F(b) - F(a)$, which is why you never write $+C$ in a definite integral.

### The table of indefinite integrals

FTC2 is only as useful as your supply of antiderivatives. Every entry below is verified the same way: differentiate the right side and you get the integrand. For example,

$$\int \sec^2 x\,dx = \tan x + C \qquad\text{because}\qquad \frac{d}{dx}(\tan x + C) = \sec^2 x .$$

> **Table of Indefinite Integrals (1).** In every line $C$ is an arbitrary constant, $c$ and $k$ are constants, and $a > 0$, $a \neq 1$.
> $$\int c\,f(x)\,dx = c\int f(x)\,dx \qquad\qquad \int [f(x) + g(x)]\,dx = \int f(x)\,dx + \int g(x)\,dx$$
> $$\int k\,dx = kx + C$$
> $$\int x^n\,dx = \frac{x^{n+1}}{n+1} + C \quad (n \neq -1) \qquad\qquad \int \frac{1}{x}\,dx = \ln|x| + C$$
> $$\int e^x\,dx = e^x + C \qquad\qquad \int a^x\,dx = \frac{a^x}{\ln a} + C$$
> $$\int \sin x\,dx = -\cos x + C \qquad\qquad \int \cos x\,dx = \sin x + C$$
> $$\int \sec^2 x\,dx = \tan x + C \qquad\qquad \int \csc^2 x\,dx = -\cot x + C$$
> $$\int \sec x \tan x\,dx = \sec x + C \qquad\qquad \int \csc x \cot x\,dx = -\csc x + C$$
> $$\int \frac{1}{x^2 + 1}\,dx = \tan^{-1} x + C \qquad\qquad \int \frac{1}{\sqrt{1 - x^2}}\,dx = \sin^{-1} x + C$$
> $$\int \sinh x\,dx = \cosh x + C \qquad\qquad \int \cosh x\,dx = \sinh x + C$$

A few remarks worth burning in:

- **The power rule fails at $n = -1$**, because $x^{0}/0$ is meaningless. That gap is filled by $\ln|x|$. The absolute value matters: $\ln|x|$ is defined for negative $x$ too, and its derivative is still $1/x$ there.
- **Signs on the trig entries.** $\int \sin x\,dx = -\cos x + C$ (minus), while $\int \cos x\,dx = \sin x + C$ (plus). Likewise the "co-" functions ($\csc^2$, $\csc\cot$) carry minus signs. When in doubt, differentiate your answer.
- **The two linearity rules** (constant multiples and sums) are what let you split a polynomial-like integrand into pieces. There is *no* product rule or quotient rule for integrals in this table; products and quotients must first be rewritten (expanded, divided out, or simplified by identities), as Examples 2 and 5 show.

### The interval convention

Theorem 4.9.1 said: on an *interval*, every antiderivative of $f$ is a particular one plus a constant. So Stewart adopts a convention: **a formula for a general indefinite integral is understood to hold on an interval.** For example,

$$\int \frac{1}{x^2}\,dx = -\frac{1}{x} + C$$

is meant on $(0, \infty)$ or on $(-\infty, 0)$, separately. Strictly speaking, the most general antiderivative of $f(x) = 1/x^2$ on its full domain $x \neq 0$ is

$$F(x) = \begin{cases} -\dfrac{1}{x} + C_1 & \text{if } x > 0 \\[2mm] -\dfrac{1}{x} + C_2 & \text{if } x < 0 \end{cases}$$

where $C_1$ and $C_2$ are two *independent* constants, since the domain is in two disconnected pieces and the constant can jump between them. The convention simply lets us write one $C$ and not fuss about this. The practical consequence: never apply FTC2 across a point where the integrand is undefined (for example, $\int_{-1}^{1} x^{-2}\,dx$ is *not* $[-1/x]_{-1}^{1} = -2$; the integrand is not continuous on $[-1, 1]$, and in fact that integral is improper and divergent, Section 7.8).

### Example 1 — A general indefinite integral

Find the general indefinite integral
$$\int (10x^4 - 2\sec^2 x)\,dx .$$

*Solution.* Split with the sum and constant-multiple rules, then use the power rule and the $\sec^2$ entry of Table 1:

$$\int (10x^4 - 2\sec^2 x)\,dx = 10\int x^4\,dx - 2\int \sec^2 x\,dx$$

$$= 10\,\frac{x^5}{5} - 2\tan x + C = 2x^5 - 2\tan x + C .$$

Only one constant $C$ is needed at the end: the constants from the two separate integrals combine into a single arbitrary constant.

**Check by differentiating:** $\dfrac{d}{dx}(2x^5 - 2\tan x + C) = 10x^4 - 2\sec^2 x$. This check costs ten seconds and catches nearly every sign slip; make it a habit.

> **Figure 1 — The family $y = 2x^5 - 2\tan x + C$.** Several members of the family from Example 1, plotted for $-1.5 \le x \le 1.5$ with $-4 \le y \le 4$. All the curves have the same shape and are vertical shifts of one another; the value of $C$ is each curve's $y$-intercept. Near $x = \pm\pi/2 \approx \pm 1.57$ the $\tan x$ term sends each curve off to $\mp\infty$.

```plot
{ "title": "Figure 1 — y = 2x⁵ − 2 tan x + C for C = −2, −1, 0, 1, 2", "width": 460, "height": 320,
  "xRange": [-1.5, 1.5], "yRange": [-4, 4], "xStep": 0.5, "yStep": 1,
  "curves": [
    {"fn": "2*x^5 - 2*tan(x) - 2", "color": "#7a8597"},
    {"fn": "2*x^5 - 2*tan(x) - 1", "color": "#5b8fd1"},
    {"fn": "2*x^5 - 2*tan(x)", "color": "#24603a", "width": 2.5, "label": "C = 0"},
    {"fn": "2*x^5 - 2*tan(x) + 1", "color": "#5b8fd1"},
    {"fn": "2*x^5 - 2*tan(x) + 2", "color": "#7a8597"}
  ],
  "points": [{"x": 0, "y": 0, "label": "C = 0"}, {"x": 0, "y": 2, "label": "C = 2"}, {"x": 0, "y": -2, "label": "C = −2"}] }
```

### Example 2 — Rewriting with identities first

Evaluate
$$\int \frac{\cos\theta}{\sin^2\theta}\,d\theta .$$

*Solution.* Nothing in Table 1 looks like this directly. The move is to split the fraction into a product of two familiar trig ratios:

$$\frac{\cos\theta}{\sin^2\theta} = \left(\frac{1}{\sin\theta}\right)\left(\frac{\cos\theta}{\sin\theta}\right) = \csc\theta\,\cot\theta .$$

Now Table 1 applies:

$$\int \frac{\cos\theta}{\sin^2\theta}\,d\theta = \int \csc\theta\cot\theta\,d\theta = -\csc\theta + C .$$

**Lesson.** When an integrand involves trig functions and is not in the table, try rewriting it using $\csc = 1/\sin$, $\sec = 1/\cos$, $\tan = \sin/\cos$, $\cot = \cos/\sin$, and the Pythagorean identities $1 + \tan^2\theta = \sec^2\theta$ and $\sin^2\theta + \cos^2\theta = 1$. (In Section 5.5 you will also be able to do this one by substitution, $u = \sin\theta$.)

### Example 3 — A definite integral via FTC2

Evaluate
$$\int_0^3 (x^3 - 6x)\,dx .$$

*Solution.* An antiderivative of $x^3 - 6x$ is $\dfrac{x^4}{4} - 6\,\dfrac{x^2}{2}$. By FTC2,

$$\int_0^3 (x^3 - 6x)\,dx = \left[\frac{x^4}{4} - 6\,\frac{x^2}{2}\right]_0^3$$

$$= \left(\tfrac{1}{4}\cdot 3^4 - 3\cdot 3^2\right) - \left(\tfrac{1}{4}\cdot 0^4 - 3\cdot 0^2\right)$$

$$= \tfrac{81}{4} - 27 - 0 + 0 = -6.75 .$$

Compare this with Example 2(b) of Section 5.2, where the same integral was computed as a limit of Riemann sums. That took a page of algebra with $\sum i^3$ and $\sum i$ formulas; here it takes two lines. That contrast is the whole point of the Fundamental Theorem.

The negative answer is meaningful: on $[0, 3]$ the curve $y = x^3 - 6x$ is below the axis for $0 < x < \sqrt 6$ and above it for $\sqrt 6 < x \le 3$, and the area below wins.

### Example 4 — A definite integral and its meaning as areas

Find
$$\int_0^2 \left(2x^3 - 6x + \frac{3}{x^2 + 1}\right)dx$$
and interpret the result in terms of areas.

*Solution.* Integrate term by term; the last term uses the $\tan^{-1}$ entry of Table 1:

$$\int_0^2 \left(2x^3 - 6x + \frac{3}{x^2+1}\right)dx = \left[2\,\frac{x^4}{4} - 6\,\frac{x^2}{2} + 3\tan^{-1}x\right]_0^2$$

$$= \left[\tfrac{1}{2}x^4 - 3x^2 + 3\tan^{-1}x\right]_0^2$$

$$= \tfrac{1}{2}(2^4) - 3(2^2) + 3\tan^{-1}2 - 0$$

$$= -4 + 3\tan^{-1}2 .$$

That is the **exact** value. (Note that $\tan^{-1}0 = 0$, so the lower limit contributes nothing.) If you want a decimal, a calculator gives $\tan^{-1}2 \approx 1.107149$, so

$$\int_0^2 \left(2x^3 - 6x + \frac{3}{x^2+1}\right)dx \approx -0.67855 .$$

**Interpretation.** As in Section 5.2, the integral is a *net* area: the area of the regions above the $x$-axis (marked $+$) minus the area of the region below it (marked $-$). Here the negative region is slightly larger, so the result is a small negative number.

> **Figure 2 — The integrand of Example 4.** The curve $y = 2x^3 - 6x + \dfrac{3}{x^2+1}$ on $0 \le x \le 2$. It starts at $(0, 3)$, crosses the $x$-axis near $x \approx 0.45$, dips to about $-2.6$ near $x \approx 1.1$, crosses back near $x \approx 1.66$, and rises to $4.6$ at $x = 2$. The two regions above the axis (left and right) are marked $+$; the region below the axis in the middle is marked $-$.

```plot
{ "title": "Figure 2 — y = 2x³ − 6x + 3/(x² + 1) on [0, 2]", "width": 460, "height": 320,
  "xRange": [-0.2, 2.2], "yRange": [-3.5, 5], "xStep": 0.5, "yStep": 1,
  "fills": [
    {"fn": "2*x^3 - 6*x + 3/(x*x + 1)", "domain": [0, 0.452], "color": "#e0a030"},
    {"fn": "2*x^3 - 6*x + 3/(x*x + 1)", "domain": [0.452, 1.659], "color": "#5bb0d9"},
    {"fn": "2*x^3 - 6*x + 3/(x*x + 1)", "domain": [1.659, 2], "color": "#e0a030"}
  ],
  "curves": [{"fn": "2*x^3 - 6*x + 3/(x*x + 1)", "domain": [0, 2], "color": "#24603a", "width": 2}],
  "annotations": [{"x": 0.15, "y": 1, "text": "+"}, {"x": 1.05, "y": -1.2, "text": "−"}, {"x": 1.88, "y": 1.2, "text": "+"}] }
```

### Example 5 — Simplify, then integrate

Evaluate
$$\int_1^9 \frac{2t^2 + t^2\sqrt t - 1}{t^2}\,dt .$$

*Solution.* There is no quotient rule for integrals, so first divide each term of the numerator by $t^2$ and write everything as powers of $t$:

$$\frac{2t^2 + t^2\sqrt t - 1}{t^2} = 2 + t^{1/2} - t^{-2} .$$

Then integrate by the power rule:

$$\int_1^9 (2 + t^{1/2} - t^{-2})\,dt = \left[2t + \frac{t^{3/2}}{\tfrac32} - \frac{t^{-1}}{-1}\right]_1^9 = \left[2t + \tfrac{2}{3}t^{3/2} + \frac{1}{t}\right]_1^9 .$$

Evaluate at the limits, remembering $9^{3/2} = (\sqrt 9)^3 = 27$ and $1^{3/2} = 1$:

$$= \left(2\cdot 9 + \tfrac{2}{3}\cdot 9^{3/2} + \tfrac{1}{9}\right) - \left(2\cdot 1 + \tfrac{2}{3}\cdot 1^{3/2} + \tfrac{1}{1}\right)$$

$$= 18 + 18 + \tfrac{1}{9} - 2 - \tfrac{2}{3} - 1 = 32\tfrac{4}{9} .$$

**Traps to avoid.** (i) Dividing by $-1$ when integrating $t^{-2}$: $\int t^{-2}\,dt = t^{-1}/(-1) = -1/t$, so $-\int t^{-2}\,dt = +1/t$. Two minus signs; lose one and the answer is wrong. (ii) Writing $\int \frac{N(t)}{D(t)}\,dt$ as $\frac{\int N}{\int D}$, which is never valid.

---

*End of Unit 1 of Section 5.4. Unit 2 covers the applications: the Net Change Theorem, displacement versus distance, and the units of an integral (Examples 6–7, Figures 3–4).*
