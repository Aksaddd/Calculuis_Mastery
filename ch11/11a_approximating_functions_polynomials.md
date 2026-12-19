# Section 11.11 — Applications of Taylor Polynomials: Approximating Functions

*Covers pp. 749–752 of the book (PDF pp. 777–780). This unit treats Taylor polynomials as working approximations: how good they are, how to measure the error three different ways, and why your calculator cares. Examples 1–2, Figures 1–6.*

---

Section 11.10 built Taylor series; this section asks what they are *for*. Stewart offers two answers. First, approximation: polynomials only need addition and multiplication, so any machine (or any person with a pencil) can evaluate them, and a Taylor polynomial is the natural polynomial stand-in for a harder function. Second, physics and engineering: scientists routinely keep only the first two or three terms of a series to expose the essential behaviour of a formula (relativity, optics, radiation, dipoles, water waves, surveying). This unit covers the first; Unit 2 covers the second.

## Approximating Functions by Polynomials

Suppose $f$ equals the sum of its Taylor series centred at $a$:

$$f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}(x-a)^n$$

Here $f^{(n)}(a)$ is the $n$th derivative of $f$ evaluated at the centre $a$, and $n!$ is $n$ factorial. The $n$th partial sum of this series is the **$n$th-degree Taylor polynomial of $f$ at $a$**, written $T_n(x)$:

$$T_n(x) = \sum_{i=0}^{n} \frac{f^{(i)}(a)}{i!}(x-a)^i = f(a) + \frac{f'(a)}{1!}(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots + \frac{f^{(n)}(a)}{n!}(x-a)^n$$

Because $f$ is the sum of its series, $T_n(x) \to f(x)$ as $n \to \infty$, so for large enough $n$ we may write $f(x) \approx T_n(x)$.

Two observations worth fixing in your head:

- $T_1(x) = f(a) + f'(a)(x-a)$ is exactly the **linearization** of $f$ at $a$ from Section 3.10. Taylor polynomials are the higher-order continuation of the tangent-line idea.
- $T_1$ matches $f$ and $f'$ at $a$. In general, $T_n$ matches $f$ and all of its derivatives up to order $n$ at $a$ (you prove this in Exercise 38). That is the real definition of "best polynomial approximation near $a$": the one that agrees with $f$ to as many derivatives as its degree allows.

Look again at $y = e^x$ and its first Taylor polynomials at $0$. $T_1(x) = 1 + x$ is the tangent line at $(0, 1)$, the best *linear* fit there. $T_2(x) = 1 + x + x^2/2$ is a parabola that also bends the right way, and $T_3(x) = 1 + x + x^2/2 + x^3/6$ hugs the curve more closely still. Each extra term widens the window in which the approximation is good.

> **Figure 1 — $y = e^x$ and its Taylor polynomials $T_1$, $T_2$, $T_3$ at $0$.** The exponential curve is drawn with the line $y = T_1(x) = 1 + x$, the parabola $y = T_2(x)$ and the cubic $y = T_3(x)$. All four pass through $(0, 1)$, marked on the $y$-axis. Near $0$ the curves are almost indistinguishable; further left the polynomials peel away from $e^x$, with $T_3$ staying close longest.

```plot
{ "title": "Figure 1 — y = eˣ and T₁, T₂, T₃", "width": 460, "height": 340, "xRange": [-2.5, 2], "yRange": [-1, 5], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "exp(x)", "color": "#1f2a44", "width": 2.5, "label": "y = eˣ"},
    {"fn": "1 + x", "color": "#24603a", "label": "T₁"},
    {"fn": "1 + x + x*x/2", "color": "#2e7d32", "label": "T₂"},
    {"fn": "1 + x + x*x/2 + x*x*x/6", "color": "#1f6fb2", "label": "T₃"}
  ],
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}],
  "annotations": [
    {"x": 1.35, "y": 4.6, "text": "y = eˣ", "color": "#1f2a44"},
    {"x": 1.6, "y": 2.3, "text": "T₁", "color": "#24603a"},
    {"x": -2.2, "y": 1.6, "text": "T₂", "color": "#2e7d32"},
    {"x": -2.0, "y": -0.6, "text": "T₃", "color": "#1f6fb2"}
  ] }
```

The table makes the convergence numerical. At $x = 0.2$ (close to the centre) the Taylor polynomials lock onto $e^{0.2}$ almost immediately; at $x = 3$ (far from the centre) they crawl toward $e^3$. The farther $x$ is from $a$, the more terms you need. Keep this in mind whenever you choose a centre: pick $a$ close to the points you actually care about.

**Table 1 — Taylor polynomials of $e^x$ at $0$ evaluated at $x = 0.2$ and $x = 3$**

| | $x = 0.2$ | $x = 3.0$ |
|---|---|---|
| $T_2(x)$ | 1.220000 | 8.500000 |
| $T_4(x)$ | 1.221400 | 16.375000 |
| $T_6(x)$ | 1.221403 | 19.412500 |
| $T_8(x)$ | 1.221403 | 20.009152 |
| $T_{10}(x)$ | 1.221403 | 20.079665 |
| $e^x$ | 1.221403 | 20.085537 |

Any approximation raises two practical questions: *how good is it*, and *how large must $n$ be to reach a given accuracy*? Both are questions about the size of the **remainder**

$$|R_n(x)| = |f(x) - T_n(x)|,$$

the gap between the true value $f(x)$ and the approximation $T_n(x)$.

### Three ways to estimate the error

1. **Graphically.** With a graphing device, plot $|R_n(x)|$ directly over the interval of interest and read off its largest value.
2. **Alternating Series Estimation Theorem.** If the Taylor series happens to alternate (and its terms shrink in size toward $0$), the error is at most the size of the first omitted term.
3. **Taylor's Inequality** (Theorem 11.10.9), which always applies:

> **Taylor's Inequality.** If $|f^{(n+1)}(x)| \le M$ for $|x - a| \le d$, then the remainder satisfies
> $$|R_n(x)| \le \frac{M}{(n+1)!}\,|x-a|^{n+1} \qquad \text{for } |x-a| \le d.$$
> Here $M$ is any upper bound for the size of the $(n+1)$st derivative on the interval, $n$ is the degree of the Taylor polynomial, $a$ is the centre, and $|x - a|$ is the distance from the centre.

The art in method 3 is choosing $M$: you want an honest bound for $|f^{(n+1)}|$ over the *whole* interval, which usually means finding where that derivative is largest (often at an endpoint, if the derivative is monotonic).

### Example 1 — A quadratic approximation to a cube root

(a) Approximate $f(x) = \sqrt[3]{x}$ by a Taylor polynomial of degree 2 at $a = 8$.
(b) How accurate is this approximation for $7 \le x \le 9$?

*Solution.* (a) Write $f(x) = x^{1/3}$ and differentiate, evaluating each derivative at $8$ (where $8^{1/3} = 2$ makes everything clean, which is exactly why $a = 8$ was chosen):

$$\begin{aligned}
f(x) &= x^{1/3} & f(8) &= 2\\
f'(x) &= \tfrac13 x^{-2/3} & f'(8) &= \tfrac1{12}\\
f''(x) &= -\tfrac29 x^{-5/3} & f''(8) &= -\tfrac1{144}\\
f'''(x) &= \tfrac{10}{27} x^{-8/3} & &
\end{aligned}$$

(The third derivative is not needed for $T_2$, but it will be needed for the error bound in part (b).) Then

$$T_2(x) = f(8) + \frac{f'(8)}{1!}(x-8) + \frac{f''(8)}{2!}(x-8)^2 = 2 + \tfrac1{12}(x-8) - \tfrac1{288}(x-8)^2,$$

since $-\tfrac{1}{144}\cdot\tfrac12 = -\tfrac1{288}$. So the approximation is

$$\sqrt[3]{x} \approx T_2(x) = 2 + \tfrac1{12}(x-8) - \tfrac1{288}(x-8)^2.$$

(b) The coefficients of this Taylor series alternate in sign, but when $x < 8$ the powers $(x-8)^n$ alternate as well, so the two sign patterns cancel and the series is *not* alternating. The Alternating Series Estimation Theorem therefore cannot cover the whole interval $[7, 9]$. Taylor's Inequality always is. With $n = 2$ and $a = 8$,

$$|R_2(x)| \le \frac{M}{3!}|x-8|^3, \qquad\text{where } |f'''(x)| \le M.$$

To find $M$: $f'''(x) = \tfrac{10}{27}x^{-8/3}$ is *decreasing* in $x$, so on $[7, 9]$ it is largest at the left endpoint. Since $x \ge 7$ gives $x^{8/3} \ge 7^{8/3}$,

$$f'''(x) = \frac{10}{27}\cdot\frac1{x^{8/3}} \le \frac{10}{27}\cdot\frac1{7^{8/3}} < 0.0021.$$

So take $M = 0.0021$. Also $7 \le x \le 9$ means $-1 \le x - 8 \le 1$, so $|x - 8| \le 1$. Taylor's Inequality gives

$$|R_2(x)| \le \frac{0.0021}{3!}\cdot 1^3 = \frac{0.0021}{6} < 0.0004.$$

So for $7 \le x \le 9$ the quadratic approximation is accurate to within $0.0004$. ∎

Notice the shape of the argument, because every Taylor's-Inequality problem follows it: (i) compute one derivative beyond the degree, (ii) bound it on the interval by finding where it is largest, (iii) bound $|x - a|$ by the half-width of the interval, (iv) plug in.

Now check the work graphically. Near $x = 8$ the graphs of $y = \sqrt[3]{x}$ and $y = T_2(x)$ are practically on top of each other.

> **Figure 2 — $y = \sqrt[3]{x}$ and $y = T_2(x)$.** Window $0 \le x \le 15$, $0 \le y \le 2.5$. The cube-root curve and the parabola $T_2$ coincide visually around $x = 8$ and separate only near the left edge, where the cube root bends sharply toward $0$.

```plot
{ "title": "Figure 2 — y = ∛x and y = T₂(x)", "width": 460, "height": 300, "xRange": [0, 15], "yRange": [0, 2.5], "xStep": 5, "yStep": 0.5,
  "curves": [
    {"fn": "Math.cbrt(x)", "domain": [0, 15], "color": "#24603a", "width": 2, "label": "y = ∛x"},
    {"fn": "2 + (x-8)/12 - (x-8)*(x-8)/288", "color": "#1f6fb2", "label": "T₂"}
  ],
  "points": [{"x": 8, "y": 2, "label": "(8, 2)"}],
  "annotations": [
    {"x": 1.2, "y": 1.75, "text": "T₂", "color": "#1f6fb2"},
    {"x": 2.8, "y": 1.05, "text": "y = ∛x", "color": "#24603a"}
  ] }
```

Graphing the remainder itself is sharper.

> **Figure 3 — $y = |R_2(x)| = |\sqrt[3]{x} - T_2(x)|$ on $[7, 9]$.** The vertical window runs from $0$ to $0.0003$. The curve is a cubic-like bowl: zero at $x = 8$, rising toward both endpoints and staying below $0.0003$ throughout.

```plot
{ "title": "Figure 3 — y = |R₂(x)|", "width": 460, "height": 280, "xRange": [7, 9], "yRange": [0, 0.0003], "xStep": 0.5, "yStep": 0.0001,
  "curves": [{"fn": "abs(Math.cbrt(x) - (2 + (x-8)/12 - (x-8)*(x-8)/288))", "color": "#c2185b", "width": 2, "label": "y = |R₂(x)|"}],
  "annotations": [{"x": 7.8, "y": 0.00025, "text": "y = |R₂(x)|", "color": "#c2185b"}] }
```

From the graph, $|R_2(x)| < 0.0003$ on $[7, 9]$. So the graphical estimate is a bit better than the $0.0004$ from Taylor's Inequality. That is typical: Taylor's Inequality uses the *worst-case* derivative over the whole interval, so it is guaranteed but somewhat pessimistic.

### Example 2 — The sine approximation and sin 12°

(a) What is the largest possible error when $\sin x$ is approximated by $x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!}$ for $-0.3 \le x \le 0.3$? Use the approximation to find $\sin 12^\circ$ to six decimal places.
(b) For which $x$ is the approximation accurate to within $0.00005$?

*Solution.* (a) The Maclaurin series

$$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \cdots$$

alternates in sign for every $x \ne 0$, and when $|x| < 1$ its terms shrink in size, so the Alternating Series Estimation Theorem applies. The error in keeping the first three terms is at most the size of the first term left out:

$$\left|\frac{x^7}{7!}\right| = \frac{|x|^7}{5040}.$$

For $-0.3 \le x \le 0.3$ we have $|x| \le 0.3$, so the error is below

$$\frac{(0.3)^7}{5040} \approx 4.3 \times 10^{-8}.$$

For $\sin 12^\circ$, first convert to radians (Taylor series for trig functions are only valid in radians, a classic trap):

$$\sin 12^\circ = \sin\!\left(\frac{12\pi}{180}\right) = \sin\frac{\pi}{15} \approx \frac{\pi}{15} - \left(\frac{\pi}{15}\right)^3\frac1{3!} + \left(\frac{\pi}{15}\right)^5\frac1{5!} \approx 0.20791169.$$

Since $\pi/15 \approx 0.209 < 0.3$, the error is below $4.3\times10^{-8}$, which cannot disturb the sixth decimal place. So $\sin 12^\circ \approx 0.207912$, correct to six decimals.

(b) The error is below $0.00005$ provided

$$\frac{|x|^7}{5040} < 0.00005.$$

Solving, $|x|^7 < 0.252$, so

$$|x| < (0.252)^{1/7} \approx 0.821.$$

The approximation is accurate to within $0.00005$ when $|x| < 0.82$. ∎

**The same example by Taylor's Inequality.** The polynomial $x - x^3/3! + x^5/5!$ is both $T_5$ and $T_6$ (the $x^6$ coefficient is $0$), so we may treat it as $T_6$ and use the seventh derivative. Since $f^{(7)}(x) = -\cos x$, we have $|f^{(7)}(x)| \le 1$, so $M = 1$ and

$$|R_6(x)| \le \frac{1}{7!}|x|^7,$$

exactly the bound the alternating-series argument gave. (Using $T_6$ instead of $T_5$ is a free upgrade: one extra factorial in the denominator at no extra cost. Watch for zero coefficients in sine and cosine series and always exploit them.)

**The same example graphically.**

> **Figure 4 — $y = |R_6(x)| = \left|\sin x - \left(x - \tfrac16x^3 + \tfrac1{120}x^5\right)\right|$ for $-0.3 \le x \le 0.3$.** The vertical window runs from $0$ to $4.3\times10^{-8}$. The curve is flat and essentially zero across the middle, rising steeply at both ends to touch about $4.3 \times 10^{-8}$ at $x = \pm 0.3$.

```plot
{ "title": "Figure 4 — y = |R₆(x)| on [−0.3, 0.3]", "width": 460, "height": 280, "xRange": [-0.3, 0.3], "yRange": [0, 4.3e-8], "xStep": 0.1, "yStep": 1e-8,
  "curves": [{"fn": "abs(sin(x) - (x - x^3/6 + x^5/120))", "color": "#c2185b", "width": 2, "label": "y = |R₆(x)|"}],
  "annotations": [{"x": -0.2, "y": 3.6e-8, "text": "y = |R₆(x)|", "color": "#c2185b"}] }
```

It confirms $|R_6(x)| < 4.3\times10^{-8}$ for $|x| \le 0.3$. For part (b), graph $y = |R_6(x)|$ together with the horizontal line $y = 0.00005$ and locate where they cross.

> **Figure 5 — $y = |R_6(x)|$ and $y = 0.00005$ on $[-1, 1]$.** The vertical window runs from $0$ to $0.00006$. The error curve is flat near $0$ and climbs at both ends; it crosses the horizontal line $y = 0.00005$ at about $x = \pm 0.82$.

```plot
{ "title": "Figure 5 — y = |R₆(x)| and y = 0.00005", "width": 460, "height": 280, "xRange": [-1, 1], "yRange": [0, 0.00006], "xStep": 0.5, "yStep": 0.00001,
  "curves": [{"fn": "abs(sin(x) - (x - x^3/6 + x^5/120))", "color": "#c2185b", "width": 2, "label": "y = |R₆(x)|"}],
  "lines": [{"type": "horizontal", "y": 0.00005, "color": "#1f6fb2", "dash": "5 4"}],
  "points": [{"x": 0.82, "y": 0.00005, "label": "x ≈ 0.82"}, {"x": -0.82, "y": 0.00005}],
  "annotations": [{"x": -0.55, "y": 0.000055, "text": "y = 0.00005", "color": "#1f6fb2"}, {"x": 0.3, "y": 0.00002, "text": "y = |R₆(x)|", "color": "#c2185b"}] }
```

Placing the cursor on the right-hand intersection shows the inequality holds for $|x| < 0.82$: all three methods agree.

**Choosing the centre.** Had the question asked for $\sin 72^\circ$, centring at $0$ would be a poor choice, because $72^\circ \approx 1.26$ rad is far from $0$ and you would need many terms. Better to centre at $a = \pi/3$ ($60^\circ$): it is close to $72^\circ$, and the derivatives of $\sin x$ there are the familiar values $\pm\tfrac{\sqrt3}{2}$ and $\pm\tfrac12$. The general principle: centre where the function is easy to evaluate *and* close to where you need it.

Finally, compare the Maclaurin polynomials of sine with the curve itself:

$$T_1(x) = x, \quad T_3(x) = x - \frac{x^3}{3!}, \quad T_5(x) = x - \frac{x^3}{3!} + \frac{x^5}{5!}, \quad T_7(x) = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!}.$$

> **Figure 6 — $y = \sin x$ and its Maclaurin polynomials $T_1$, $T_3$, $T_5$, $T_7$.** The sine wave is drawn with the line $T_1$ and the odd-degree polynomials $T_3$, $T_5$, $T_7$. Each polynomial agrees with $\sin x$ near the origin and then shoots off to $\pm\infty$; the higher the degree, the wider the interval on which it follows the sine curve.

```plot
{ "title": "Figure 6 — sin x and T₁, T₃, T₅, T₇", "width": 520, "height": 320, "xRange": [-5, 6], "yRange": [-2, 2], "xStep": 1, "yStep": 1,
  "curves": [
    {"fn": "sin(x)", "color": "#1f2a44", "width": 2.5, "label": "y = sin x"},
    {"fn": "x", "color": "#24603a", "label": "T₁"},
    {"fn": "x - x^3/6", "color": "#2e7d32", "label": "T₃"},
    {"fn": "x - x^3/6 + x^5/120", "color": "#1f6fb2", "label": "T₅"},
    {"fn": "x - x^3/6 + x^5/120 - x^7/5040", "color": "#8e24aa", "label": "T₇"}
  ],
  "annotations": [
    {"x": 1.7, "y": 1.85, "text": "T₁", "color": "#24603a"},
    {"x": 2.6, "y": -1.8, "text": "T₃", "color": "#2e7d32"},
    {"x": 3.5, "y": 1.85, "text": "T₅", "color": "#1f6fb2"},
    {"x": 4.4, "y": -1.8, "text": "T₇", "color": "#8e24aa"},
    {"x": 5.2, "y": -0.6, "text": "y = sin x", "color": "#1f2a44"}
  ] }
```

### Why calculators care

Every time you press the $\sin$ or $e^x$ key, or a program calls a library routine for a trigonometric, exponential or Bessel function, the machine typically evaluates a polynomial approximation. It is often a Taylor polynomial modified so that the error is spread evenly over an interval rather than being tiny at the centre and large at the edges (the "minimax" idea behind Chebyshev approximation). The trade-off you saw in Figures 3–5, errors near zero at $a$ and growing toward the ends, is precisely what those modifications fix. In quantitative finance the same idea appears as "delta–gamma" approximation: a portfolio's value $V(S)$ is replaced by its second-degree Taylor polynomial in the asset price $S$, and the size of the third derivative tells you how far you can trust it.

---

*End of Unit 1 of Section 11.11. Unit 2 covers applications to physics: special relativity (Example 3) and Gaussian and third-order optics.*
