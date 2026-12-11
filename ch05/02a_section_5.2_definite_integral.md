# Section 5.2 — The Definite Integral

*Covers pp. 366–370 of the book (PDF pp. 394–398). This unit turns the area limit of Section 5.1 into the definite integral, reads it as a net (signed) area, and evaluates integrals from the definition. Examples 1–4.*

---

## From areas to a general limit of sums

Section 5.1 kept producing the same kind of limit, whether you were finding an area under a curve or a distance from a velocity record:

$$\lim_{n \to \infty} \sum_{i=1}^{n} f(x_i^*)\,\Delta x = \lim_{n \to \infty}\big[f(x_1^*)\,\Delta x + f(x_2^*)\,\Delta x + \cdots + f(x_n^*)\,\Delta x\big] \qquad (1)$$

Here $n$ is the number of strips, $\Delta x$ is the width of each strip, and $x_i^*$ is a "sample point" chosen somewhere inside the $i$th strip, so $f(x_i^*)\,\Delta x$ is height times width of one thin rectangle.

The big idea of this section: nothing in (1) actually needs $f$ to be positive, and nothing needs it to be about area. The same limit will measure arc length, volume, centre of mass, hydrostatic force and work (Chapters 6 and 8), and later probabilities, expected values and accumulated cash flows. A tool that useful earns its own name and its own notation.

> **Definition 2 — The definite integral.** Let $f$ be defined on $a \le x \le b$. Cut $[a, b]$ into $n$ subintervals of equal width $\Delta x = (b - a)/n$, with endpoints $x_0\,(= a), x_1, x_2, \dots, x_n\,(= b)$, and pick any sample points $x_1^*, x_2^*, \dots, x_n^*$ with $x_i^*$ in the $i$th subinterval $[x_{i-1}, x_i]$. The **definite integral of $f$ from $a$ to $b$** is
> $$\int_a^b f(x)\,dx = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i^*)\,\Delta x$$
> provided the limit exists (and gives the same value for every choice of sample points). When it exists, $f$ is called **integrable** on $[a, b]$.

What each symbol means: $a$ and $b$ are the ends of the interval; $n$ is the number of subintervals; $\Delta x$ is their common width; $x_i$ is the right end of the $i$th subinterval; $x_i^*$ is the point where you sample the height $f$; the sum adds the $n$ signed rectangle areas; and the limit lets the rectangles get infinitely thin.

**What "the limit exists" means precisely.** For every $\varepsilon > 0$ there is an integer $N$ such that

$$\left|\int_a^b f(x)\,dx - \sum_{i=1}^{n} f(x_i^*)\,\Delta x\right| < \varepsilon$$

for every integer $n > N$ and for *every* choice of the $x_i^*$ in $[x_{i-1}, x_i]$. Here $\varepsilon$ is the tolerance you demand and $N$ is how many strips guarantee it. Compare this with the $\varepsilon$–$N$ definition of a limit of a sequence: the new twist is the phrase "for every choice of sample points", which is what makes the definition robust.

> **Note 1 — Notation.** The sign $\int$ is Leibniz's elongated S ("summa"), chosen because an integral is a limit of sums. In $\int_a^b f(x)\,dx$, $f(x)$ is the **integrand**, $a$ and $b$ are the **limits of integration** ($a$ the lower limit, $b$ the upper limit). For now $dx$ has no independent meaning; $\int_a^b f(x)\,dx$ is read as one symbol, and $dx$ only announces that $x$ is the variable. Computing an integral is called **integration**.

Careful with vocabulary: "limits of integration" are just the endpoints $a$ and $b$; they have nothing to do with the limit $n \to \infty$ in the definition.

> **Note 2 — The variable is a dummy.** $\int_a^b f(x)\,dx$ is a *number*; it does not depend on $x$. Any letter can replace $x$:
> $$\int_a^b f(x)\,dx = \int_a^b f(t)\,dt = \int_a^b f(r)\,dr$$

This is exactly like the index $i$ in $\sum_{i=1}^n i^2$: renaming it changes nothing. You will lean on this constantly in Section 5.3, where $x$ moves into a limit of integration and the variable inside has to be renamed $t$.

> **Note 3 — Riemann sums.** The sum $\displaystyle\sum_{i=1}^{n} f(x_i^*)\,\Delta x$ in Definition 2 is a **Riemann sum**, after Bernhard Riemann (1826–1866). Definition 2 says the integral of an integrable function can be approximated as closely as you like by a Riemann sum.

*Margin note on Riemann.* Riemann was a student of Gauss at Göttingen and taught there; the definition of the integral used here is his. He also reshaped complex analysis, number theory and geometry; his idea of curved space became the language of Einstein's general relativity. He died of tuberculosis at 39.

### Area when $f \ge 0$

If $f$ is positive, each term $f(x_i^*)\,\Delta x$ is the area of a rectangle (Figure 1), so the Riemann sum approximates the area under the curve. Comparing Definition 2 with the area definition of Section 5.1, the integral *is* that area (Figure 2).

> **Figure 1 — If $f(x) \ge 0$, the Riemann sum is a sum of rectangle areas.** A positive curve $y = f(x)$ over $[a, b]$; the interval is cut into strips of width $\Delta x$, and over each strip stands a rectangle whose height is $f(x_i^*)$ at a sample point $x_i^*$ inside the strip.

```plot
{ "title": "Figure 1 — Σ f(xᵢ*) Δx as a sum of rectangle areas", "width": 460, "height": 300,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "riemann": [{"fn": "1.2 + 0.25*x + 0.9*sin(1.1*x)", "domain": [0.8, 5.4], "n": 8, "rule": "mid"}],
  "curves": [{"fn": "1.2 + 0.25*x + 0.9*sin(1.1*x)", "label": "y = f(x)"}],
  "annotations": [{"x": 0.8, "y": 0.2, "text": "a"}, {"x": 5.4, "y": 0.2, "text": "b"}] }
```

> **Figure 2 — If $f(x) \ge 0$, $\int_a^b f(x)\,dx$ is the area under $y = f(x)$ from $a$ to $b$.** The same curve with the whole region between it and the $x$-axis, from $x = a$ to $x = b$, shaded.

```plot
{ "title": "Figure 2 — ∫ₐᵇ f(x) dx = area under the curve", "width": 460, "height": 300,
  "xRange": [0, 6], "yRange": [0, 4], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "1.2 + 0.25*x + 0.9*sin(1.1*x)", "domain": [0.8, 5.4]}],
  "curves": [{"fn": "1.2 + 0.25*x + 0.9*sin(1.1*x)", "label": "y = f(x)"}],
  "annotations": [{"x": 0.8, "y": 0.2, "text": "a"}, {"x": 5.4, "y": 0.2, "text": "b"}] }
```

### Net area when $f$ changes sign

When $f$ is negative somewhere, a term $f(x_i^*)\,\Delta x$ is negative: the Riemann sum *adds* the areas of rectangles above the axis and *subtracts* the areas of rectangles below it (Figure 3). In the limit (Figure 4) the integral becomes a **net area**:

$$\int_a^b f(x)\,dx = A_1 - A_2$$

where $A_1$ is the area of the region above the $x$-axis and below the graph, and $A_2$ is the area of the region below the $x$-axis and above the graph. Both $A_1$ and $A_2$ are ordinary (positive) areas; the minus sign carries the orientation.

This is the single most common source of "wrong" answers: if a question asks for *area* and $f$ dips below the axis, $\int_a^b f(x)\,dx$ is not the answer; you need $\int_a^b |f(x)|\,dx$ (Section 6.1). In finance terms, $\int$ of a cash-flow rate is *net* flow, inflows minus outflows; in physics, $\int$ of velocity is *displacement*, not distance travelled.

> **Figure 3 — $\sum f(x_i^*)\,\Delta x$ approximates the net area.** A curve that starts above the $x$-axis, dips below it, and rises again, with Riemann rectangles: those above the axis count positively (gold in the book), those hanging below count negatively (blue).

```plot
{ "title": "Figure 3 — Riemann sum for a function of both signs", "width": 460, "height": 300,
  "xRange": [0, 6], "yRange": [-2, 2.5], "xStep": 1, "yStep": 1,
  "riemann": [{"fn": "1.6*cos(1.1*x) + 0.3", "domain": [0.5, 5.5], "n": 10, "rule": "mid"}],
  "curves": [{"fn": "1.6*cos(1.1*x) + 0.3", "label": "y = f(x)"}],
  "annotations": [{"x": 0.5, "y": -0.25, "text": "a"}, {"x": 5.5, "y": -0.25, "text": "b"}] }
```

> **Figure 4 — $\int_a^b f(x)\,dx$ is the net area.** The same curve with the regions between it and the $x$-axis shaded: the parts above the axis contribute $+A_1$, the part below contributes $-A_2$.

```plot
{ "title": "Figure 4 — ∫ₐᵇ f(x) dx = A₁ − A₂", "width": 460, "height": 300,
  "xRange": [0, 6], "yRange": [-2, 2.5], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "max(1.6*cos(1.1*x) + 0.3, 0)", "domain": [0.5, 5.5], "color": "#d9a400"},
            {"fn": "min(1.6*cos(1.1*x) + 0.3, 0)", "domain": [0.5, 5.5], "color": "#1f6fb2"}],
  "curves": [{"fn": "1.6*cos(1.1*x) + 0.3", "label": "y = f(x)"}],
  "annotations": [{"x": 0.9, "y": 0.6, "text": "+"}, {"x": 2.9, "y": -0.6, "text": "−"}, {"x": 5.3, "y": 0.6, "text": "+"}] }
```

> **Note 4 — Unequal subintervals.** Equal widths are a convenience, not a necessity. The NASA shuttle data of Exercise 14 in Section 5.1 came at unevenly spaced times, and some numerical methods deliberately use uneven grids. With widths $\Delta x_1, \Delta x_2, \dots, \Delta x_n$ you must make sure *all* of them shrink to 0, which is guaranteed if the largest one does:
> $$\int_a^b f(x)\,dx = \lim_{\max \Delta x_i \to 0} \sum_{i=1}^{n} f(x_i^*)\,\Delta x_i$$

Here $\Delta x_i = x_i - x_{i-1}$ is the width of the $i$th piece and $\max \Delta x_i$ is the widest piece (the "mesh" of the partition).

> **Note 5 — Not every function is integrable.** Exercises 67–68 give functions for which the limit fails to exist. The next theorem, proved in advanced courses, says the functions you normally meet are safe.

> **Theorem 3.** If $f$ is continuous on $[a, b]$, or if $f$ has only a finite number of jump discontinuities, then $f$ is integrable on $[a, b]$; that is, $\int_a^b f(x)\,dx$ exists.

Two things this theorem does *not* cover: infinite discontinuities (like $1/x$ near 0, Exercise 68, and the improper integrals of Section 7.8) and functions that are discontinuous "everywhere" (Exercise 67).

### Right endpoints make life easy

For an integrable $f$, the limit is the same for *every* choice of sample points, so you are free to pick the most convenient one. Right endpoints, $x_i^* = x_i$, have a simple formula:

> **Theorem 4.** If $f$ is integrable on $[a, b]$, then
> $$\int_a^b f(x)\,dx = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i)\,\Delta x \qquad \text{where} \quad \Delta x = \frac{b - a}{n} \quad \text{and} \quad x_i = a + i\,\Delta x$$

The formula $x_i = a + i\,\Delta x$ says: start at $a$ and take $i$ steps of width $\Delta x$. This is the template for every "evaluate from the definition" exercise.

### Example 1 — Recognising a limit as an integral

Express $\displaystyle\lim_{n \to \infty} \sum_{i=1}^{n} \big(x_i^3 + x_i \sin x_i\big)\,\Delta x$ as an integral on the interval $[0, \pi]$.

*Solution.* Match the limit against Theorem 4, term by term. The thing multiplying $\Delta x$ is $f(x_i)$, so the function must be

$$f(x) = x^3 + x \sin x.$$

The interval is given: $a = 0$ and $b = \pi$. Theorem 4 then reads, right to left,

$$\lim_{n \to \infty} \sum_{i=1}^{n} \big(x_i^3 + x_i \sin x_i\big)\,\Delta x = \int_0^{\pi} \big(x^3 + x \sin x\big)\,dx.$$

**Why this matters.** In Chapters 6 and 8 you will set up physical quantities by chopping them into small pieces, writing a Riemann sum, and *recognising* the sum as an integral. Leibniz's notation is built to make that translation mechanical:

$$\lim_{n \to \infty} \sum_{i=1}^{n} f(x_i^*)\,\Delta x = \int_a^b f(x)\,dx \qquad \text{replace } \lim \textstyle\sum \text{ by } \displaystyle\int,\quad x_i^* \text{ by } x,\quad \Delta x \text{ by } dx.$$

---

## Evaluating integrals

To evaluate an integral straight from the definition you need closed forms for sums. The three power sums (Equation 5 is high-school algebra; 6 and 7 were met in Section 5.1 and are proved in Appendix E), where $n$ is a positive integer and $i$ the summation index:

> **Sums of powers.**
> $$(5)\quad \sum_{i=1}^{n} i = \frac{n(n+1)}{2} \qquad (6)\quad \sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6} \qquad (7)\quad \sum_{i=1}^{n} i^3 = \left[\frac{n(n+1)}{2}\right]^2$$

And the algebra rules for sigma notation, where $c$ is any constant (anything not depending on $i$, including $n$) and $a_i, b_i$ are any numbers indexed by $i$:

> **Rules for sums.**
> $$(8)\ \sum_{i=1}^{n} c = nc \qquad (9)\ \sum_{i=1}^{n} c\,a_i = c\sum_{i=1}^{n} a_i \qquad (10)\ \sum_{i=1}^{n} (a_i + b_i) = \sum_{i=1}^{n} a_i + \sum_{i=1}^{n} b_i \qquad (11)\ \sum_{i=1}^{n} (a_i - b_i) = \sum_{i=1}^{n} a_i - \sum_{i=1}^{n} b_i$$

Each is proved by writing the sum out. For instance, (9) says $ca_1 + ca_2 + \cdots + ca_n = c(a_1 + a_2 + \cdots + a_n)$: the distributive law. Rule (8) is the one students trip on: $\sum_{i=1}^n 5 = 5n$, not $5$.

### Example 2 — A Riemann sum and an integral from the definition

(a) Evaluate the Riemann sum for $f(x) = x^3 - 6x$ with right endpoints, $a = 0$, $b = 3$, $n = 6$.
(b) Evaluate $\displaystyle\int_0^3 (x^3 - 6x)\,dx$.

*Solution.* (a) With $n = 6$,

$$\Delta x = \frac{b - a}{n} = \frac{3 - 0}{6} = \frac{1}{2},$$

so the right endpoints are $x_1 = 0.5,\ x_2 = 1.0,\ x_3 = 1.5,\ x_4 = 2.0,\ x_5 = 2.5,\ x_6 = 3.0$. Compute $f$ at each: $f(0.5) = 0.125 - 3 = -2.875$, $f(1) = -5$, $f(1.5) = 3.375 - 9 = -5.625$, $f(2) = -4$, $f(2.5) = 15.625 - 15 = 0.625$, $f(3) = 9$. Factor out the common $\Delta x$:

$$R_6 = \sum_{i=1}^{6} f(x_i)\,\Delta x = \tfrac12\big(-2.875 - 5 - 5.625 - 4 + 0.625 + 9\big) = \tfrac12(-7.875) = -3.9375.$$

Since $f$ is negative on part of $[0, 3]$, this is not a sum of areas. It is the total area of the rectangles above the axis minus the total area of those below (Figure 5).

> **Figure 5 — $R_6$ for $y = x^3 - 6x$ on $[0, 3]$.** Six right-endpoint rectangles of width $\tfrac12$. The first four hang below the $x$-axis (the curve is negative until $x = \sqrt6 \approx 2.45$); the last two stand above it.

```plot
{ "title": "Figure 5 — R₆ for y = x³ − 6x", "width": 460, "height": 320,
  "xRange": [-0.3, 3.3], "yRange": [-6.5, 10], "xStep": 0.5, "yStep": 2,
  "riemann": [{"fn": "x^3 - 6*x", "domain": [0, 3], "n": 6, "rule": "right"}],
  "curves": [{"fn": "x^3 - 6*x", "label": "y = x³ − 6x"}] }
```

(b) For general $n$, $\Delta x = 3/n$ and $x_0 = 0,\ x_1 = 3/n,\ x_2 = 6/n,\ \dots,\ x_i = 3i/n$. Using right endpoints and Theorem 4:

$$\int_0^3 (x^3 - 6x)\,dx = \lim_{n \to \infty} \sum_{i=1}^{n} f\!\left(\frac{3i}{n}\right)\frac{3}{n} = \lim_{n \to \infty} \frac{3}{n}\sum_{i=1}^{n}\left[\left(\frac{3i}{n}\right)^3 - 6\left(\frac{3i}{n}\right)\right] \quad \text{(Equation 9 with } c = 3/n\text{)}$$

Inside the sum $n$ is a constant (only $i$ varies), which is why $3/n$ may come out front. Expand the bracket:

$$= \lim_{n \to \infty} \frac{3}{n}\sum_{i=1}^{n}\left[\frac{27}{n^3}\,i^3 - \frac{18}{n}\,i\right] = \lim_{n \to \infty}\left[\frac{81}{n^4}\sum_{i=1}^{n} i^3 - \frac{54}{n^2}\sum_{i=1}^{n} i\right] \quad \text{(Equations 11 and 9)}$$

Substitute the closed forms:

$$= \lim_{n \to \infty}\left\{\frac{81}{n^4}\left[\frac{n(n+1)}{2}\right]^2 - \frac{54}{n^2}\cdot\frac{n(n+1)}{2}\right\} \quad \text{(Equations 7 and 5)}$$

Now divide the powers of $n$ into the factors so that each piece has an obvious limit: $\dfrac{n^2(n+1)^2}{n^4} = \left(1 + \dfrac1n\right)^2$ and $\dfrac{n(n+1)}{n^2} = 1 + \dfrac1n$. Hence

$$= \lim_{n \to \infty}\left[\frac{81}{4}\left(1 + \frac1n\right)^2 - 27\left(1 + \frac1n\right)\right] = \frac{81}{4} - 27 = -\frac{27}{4} = -6.75.$$

The negative answer is not an error: it says the region below the axis outweighs the region above. In the language of net area, $\int_0^3 (x^3 - 6x)\,dx = A_1 - A_2$ with $A_1$, $A_2$ as in Figure 6.

> **Figure 6 — $\int_0^3 (x^3 - 6x)\,dx = A_1 - A_2 = -6.75$.** The curve on $[0, 3]$: the region $A_2$ lies below the axis between $x = 0$ and $x = \sqrt6$; the smaller region $A_1$ lies above the axis between $x = \sqrt6$ and $x = 3$.

```plot
{ "title": "Figure 6 — net area A₁ − A₂ = −6.75", "width": 460, "height": 320,
  "xRange": [-0.3, 3.3], "yRange": [-6.5, 10], "xStep": 0.5, "yStep": 2,
  "fills": [{"fn": "x^3 - 6*x", "domain": [0, 2.4495], "color": "#1f6fb2"},
            {"fn": "x^3 - 6*x", "domain": [2.4495, 3], "color": "#d9a400"}],
  "curves": [{"fn": "x^3 - 6*x", "label": "y = x³ − 6x"}],
  "annotations": [{"x": 1.4, "y": -2.2, "text": "A₂"}, {"x": 2.85, "y": 2.2, "text": "A₁"}] }
```

Figure 7 shows the same computation numerically: right sums with $n = 40$ already land near $-6.75$, and the table shows the convergence.

> **Figure 7 — $R_{40} \approx -6.3998$.** Forty thin right-endpoint rectangles under (and over) $y = x^3 - 6x$ on $[0, 3]$; they hug the curve closely.

```plot
{ "title": "Figure 7 — R₄₀ ≈ −6.3998", "width": 460, "height": 320,
  "xRange": [-0.3, 3.3], "yRange": [-6.5, 10], "xStep": 0.5, "yStep": 2,
  "riemann": [{"fn": "x^3 - 6*x", "domain": [0, 3], "n": 40, "rule": "right"}],
  "curves": [{"fn": "x^3 - 6*x", "label": "y = x³ − 6x"}] }
```

**Table — Right Riemann sums for $\int_0^3 (x^3 - 6x)\,dx$**

| $n$ | $R_n$ |
|---|---|
| 40 | $-6.3998$ |
| 100 | $-6.6130$ |
| 500 | $-6.7229$ |
| 1000 | $-6.7365$ |
| 5000 | $-6.7473$ |

Notice how slowly right sums converge: the error shrinks roughly like $1/n$ (five times more strips, about five times less error). The Midpoint Rule in Unit 2 does far better, and Section 5.3 will replace all of this with a two-line antiderivative computation.

### Example 3 — The exponential, with a computer algebra system

(a) Set up $\displaystyle\int_1^3 e^x\,dx$ as a limit of sums. (b) Use a CAS to evaluate the expression.

*Solution.* (a) Here $f(x) = e^x$, $a = 1$, $b = 3$, and

$$\Delta x = \frac{b - a}{n} = \frac{2}{n}.$$

So $x_0 = 1,\ x_1 = 1 + 2/n,\ x_2 = 1 + 4/n,\ x_3 = 1 + 6/n$, and in general $x_i = 1 + 2i/n$. Theorem 4 gives

$$\int_1^3 e^x\,dx = \lim_{n \to \infty} \sum_{i=1}^{n} f\!\left(1 + \frac{2i}{n}\right)\frac{2}{n} = \lim_{n \to \infty} \frac{2}{n}\sum_{i=1}^{n} e^{1 + 2i/n}.$$

Because $e^x > 0$, this integral is the area in Figure 8.

> **Figure 8 — $\int_1^3 e^x\,dx$ as an area.** The curve $y = e^x$ rising from about $2.7$ at $x = 1$ to about $20.1$ at $x = 3$, with the region under it on $[1, 3]$ shaded.

```plot
{ "title": "Figure 8 — area under y = eˣ from 1 to 3", "width": 420, "height": 320,
  "xRange": [-0.5, 3.5], "yRange": [0, 22], "xStep": 1, "yStep": 5,
  "fills": [{"fn": "exp(x)", "domain": [1, 3]}],
  "curves": [{"fn": "exp(x)", "label": "y = eˣ"}] }
```

(b) The sum is a geometric series (ratio $e^{2/n}$), so a CAS finds a closed form:

$$\sum_{i=1}^{n} e^{1 + 2i/n} = \frac{e^{(3n+2)/n} - e^{(n+2)/n}}{e^{2/n} - 1}.$$

Then the limit:

$$\int_1^3 e^x\,dx = \lim_{n \to \infty} \frac{2}{n}\cdot\frac{e^{(3n+2)/n} - e^{(n+2)/n}}{e^{2/n} - 1} = e^3 - e.$$

You can check the limit by hand: the numerator tends to $e^3 - e$, and $\dfrac{2/n}{e^{2/n} - 1} \to 1$ (put $h = 2/n$; then $h/(e^h - 1) \to 1$ by l'Hospital's Rule or because $(e^h - 1)/h \to (e^x)'|_{0} = 1$). So the answer is $e^3 - e \approx 17.367$. Section 5.3 gets it instantly from the antiderivative $e^x$.

### Example 4 — Integrals from geometry

Evaluate by interpreting as areas: (a) $\displaystyle\int_0^1 \sqrt{1 - x^2}\,dx$ (b) $\displaystyle\int_0^3 (x - 1)\,dx$.

*Solution.* (a) The integrand $f(x) = \sqrt{1 - x^2} \ge 0$, so the integral is the area under $y = \sqrt{1 - x^2}$ from 0 to 1. Squaring, $y^2 = 1 - x^2$, i.e. $x^2 + y^2 = 1$ with $y \ge 0$: the graph is part of the unit circle, and on $[0, 1]$ it is the quarter-circle of Figure 9. Hence

$$\int_0^1 \sqrt{1 - x^2}\,dx = \tfrac14\pi(1)^2 = \frac{\pi}{4}.$$

(The formula $\pi r^2$ for the area of a circle will itself be proved by integration in Section 7.3.)

> **Figure 9 — The quarter-disc under $y = \sqrt{1 - x^2}$.** The arc of $x^2 + y^2 = 1$ in the first quadrant, from $(0, 1)$ to $(1, 0)$, with the quarter-disc beneath it shaded.

```plot
{ "title": "Figure 9 — y = √(1 − x²), 0 ≤ x ≤ 1", "width": 360, "height": 340,
  "xRange": [-0.2, 1.3], "yRange": [-0.1, 1.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "sqrt(1 - x*x)", "domain": [0, 1]}],
  "curves": [{"fn": "sqrt(1 - x*x)", "domain": [0, 1], "label": "x² + y² = 1"}] }
```

(b) The graph of $y = x - 1$ is a line of slope 1 crossing the axis at $x = 1$ (Figure 10). The integral is the triangle above the axis (from 1 to 3, base 2, height 2) minus the triangle below (from 0 to 1, base 1, height 1):

$$\int_0^3 (x - 1)\,dx = A_1 - A_2 = \tfrac12(2 \cdot 2) - \tfrac12(1 \cdot 1) = 2 - 0.5 = 1.5.$$

> **Figure 10 — $\int_0^3 (x - 1)\,dx = A_1 - A_2$.** The line $y = x - 1$ from $(0, -1)$ to $(3, 2)$; triangle $A_2$ below the axis on $[0, 1]$, triangle $A_1$ above it on $[1, 3]$.

```plot
{ "title": "Figure 10 — y = x − 1 on [0, 3]", "width": 400, "height": 300,
  "xRange": [-0.5, 3.5], "yRange": [-1.5, 2.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[1,0],[3,0],[3,2]], "color": "#d9a400"}, {"polygon": [[0,0],[1,0],[0,-1]], "color": "#1f6fb2"}],
  "curves": [{"fn": "x - 1", "domain": [0, 3], "label": "y = x − 1"}],
  "points": [{"x": 3, "y": 2, "label": "(3, 2)"}],
  "annotations": [{"x": 2.4, "y": 0.6, "text": "A₁"}, {"x": 0.35, "y": -0.35, "text": "A₂"}] }
```

**Habit to build.** Before grinding through a limit, glance at the integrand: lines give triangles and trapezoids, $\sqrt{r^2 - x^2}$ gives circles, $|x - c|$ gives triangles, and odd functions on symmetric intervals often cancel. Exercises 33–40 drill this.

---

*End of Unit 1 of Section 5.2. Unit 2 covers the Midpoint Rule and the properties of the definite integral (Examples 5–8).*
