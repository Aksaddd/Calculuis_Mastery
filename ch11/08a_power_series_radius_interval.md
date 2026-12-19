# Section 11.8 — Power Series

*Covers pp. 723–727 of the book (PDF pp. 751–755). This unit defines power series, works out where they converge, introduces the Bessel function $J_0$, and states the three-case theorem that gives the radius and interval of convergence. Examples 1–5, Figures 1–3, Theorem 3 and the summary table.*

---

## What a power series is

Up to now every series in this chapter was a series of numbers. A **power series** is a series whose terms contain a variable $x$:

> **Definition (1) — Power series.**
> $$\sum_{n=0}^{\infty} c_n x^n = c_0 + c_1 x + c_2 x^2 + c_3 x^3 + \cdots$$
> Here $x$ is a variable, $n$ is the summation index (it runs through $0, 1, 2, \dots$), and the constants $c_0, c_1, c_2, \dots$ are the **coefficients** of the series.

Fix a value of $x$ and the power series turns into an ordinary series of numbers, which you test with the tools of Sections 11.2–11.7. Some values of $x$ give a convergent series and some give a divergent one. Wherever it converges, the series produces a number, so it defines a function

$$f(x) = c_0 + c_1 x + c_2 x^2 + \cdots + c_n x^n + \cdots$$

whose **domain is exactly the set of $x$ for which the series converges**. Think of $f$ as a polynomial that never stops. That is the whole point of the chapter from here on: in Sections 11.9–11.11 you will see that functions like $e^x$, $\sin x$ and $\ln(1+x)$ are such "infinite polynomials", and polynomials are the easiest functions there are to differentiate, integrate and evaluate on a computer.

The first example is one you already know. Take every coefficient $c_n = 1$:

$$\sum_{n=0}^{\infty} x^n = 1 + x + x^2 + \cdots + x^n + \cdots$$

This is the geometric series with first term $1$ and ratio $x$. By Equation 11.2.5 it converges when $-1 < x < 1$ (to $1/(1-x)$) and diverges when $|x| \ge 1$. So the function it defines has domain $(-1, 1)$, even though the formula $1/(1-x)$ makes sense for every $x \ne 1$. The series and the formula agree only on the interval where the series converges.

> **Note — Trigonometric series (margin).** In a power series each term is a power function $c_n x^n$. A series built from trigonometric functions instead,
> $$\sum_{n=0}^{\infty} (a_n \cos nx + b_n \sin nx)$$
> with constant coefficients $a_n$ and $b_n$, is called a **trigonometric series**. Stewart treats these (Fourier series) on the book's website under Additional Topics. They are the other great way of writing functions as infinite sums, and they drive signal processing and the solution of the heat and wave equations.

### Power series centred at $a$

More generally, you can build the series from powers of $(x - a)$ instead of powers of $x$:

> **Definition (2) — Power series centred at $a$.**
> $$\sum_{n=0}^{\infty} c_n (x-a)^n = c_0 + c_1 (x-a) + c_2 (x-a)^2 + \cdots$$
> This is called a **power series in $(x-a)$**, a **power series centred at $a$**, or a **power series about $a$**. The number $a$ is the centre, the $c_n$ are the coefficients, and $x$ is the variable.

Two conventions are worth stating out loud.

- In the $n = 0$ term we read $(x-a)^0$ as $1$, **even when $x = a$** (and $x^0 = 1$ even when $x = 0$ in Definition 1). Without this convention the constant term $c_0$ would be undefined at the centre.
- At $x = a$ every term with $n \ge 1$ is $0$, so the series is just $c_0 + 0 + 0 + \cdots$. **A power series always converges at its centre.** The only question is how far from the centre it keeps converging.

Definition 1 is the special case $a = 0$.

---

## Finding where a power series converges

The workhorse is the Ratio Test of Section 11.6, applied to the absolute values of the terms with $x$ treated as a fixed number. The limit of $|a_{n+1}/a_n|$ usually comes out as some multiple of $|x - a|$, and the Ratio Test condition "limit $< 1$" turns into an inequality for $x$.

### Example 1 — A series that converges only at its centre

For which values of $x$ does $\displaystyle\sum_{n=0}^{\infty} n!\,x^n$ converge?

*Solution.* Write $a_n = n!\,x^n$ for the $n$th term. At $x = 0$ the series is $1 + 0 + 0 + \cdots$, which converges (to $1$), as every power series does at its centre. So suppose $x \ne 0$. Then no term is zero, the ratio makes sense, and

$$\lim_{n \to \infty} \left| \frac{a_{n+1}}{a_n} \right| = \lim_{n \to \infty} \left| \frac{(n+1)!\,x^{n+1}}{n!\,x^n} \right| = \lim_{n \to \infty} (n+1)\,|x| = \infty .$$

The cancellation uses the margin identity

> **Note — Factorials (margin).** $(n+1)! = (n+1)\,n\,(n-1)\cdots 3 \cdot 2 \cdot 1 = (n+1)\,n!$, so $\dfrac{(n+1)!}{n!} = n+1$.

Because $|x|$ is a fixed positive number, $(n+1)|x|$ grows without bound however small $|x|$ is. The Ratio Test therefore says the series diverges for every $x \ne 0$. **The series converges only at $x = 0$.**

The intuition: $n!$ grows faster than any geometric sequence $r^n$, so no matter how small you make $|x|$, the factor $n!$ eventually overwhelms $|x|^n$ and the terms blow up. A function "defined" by this series has domain $\{0\}$ and is useless.

### Example 2 — A finite interval, with one endpoint in and one out

For which values of $x$ does $\displaystyle\sum_{n=1}^{\infty} \frac{(x-3)^n}{n}$ converge?

*Solution.* Let $a_n = (x-3)^n/n$. This is a power series centred at $a = 3$. For $x \ne 3$,

$$\left| \frac{a_{n+1}}{a_n} \right| = \left| \frac{(x-3)^{n+1}}{n+1} \cdot \frac{n}{(x-3)^n} \right| = \frac{1}{1 + \dfrac{1}{n}}\,|x - 3| \;\longrightarrow\; |x-3| \quad \text{as } n \to \infty .$$

(Divide top and bottom of $n/(n+1)$ by $n$ to get $1/(1 + 1/n)$, which tends to $1$.)

By the Ratio Test the series is absolutely convergent, and therefore convergent, when $|x-3| < 1$, and divergent when $|x-3| > 1$. Unpack the inequality:

$$|x-3| < 1 \iff -1 < x - 3 < 1 \iff 2 < x < 4 .$$

So the series converges for $2 < x < 4$ and diverges for $x < 2$ or $x > 4$.

The Ratio Test says nothing when the limit equals $1$, that is, when $|x - 3| = 1$. Those are the two points $x = 2$ and $x = 4$, and each must be checked by hand.

- $x = 4$: the series becomes $\sum 1/n$, the harmonic series, which **diverges**.
- $x = 2$: the series becomes $\sum (-1)^n/n$, which **converges** by the Alternating Series Test.

So the power series converges exactly for $2 \le x < 4$.

Notice what happened: inside the interval the convergence is absolute; at the left endpoint it is only conditional; at the right endpoint it fails. The endpoints really can behave differently from each other, which is why you can never skip checking them.

---

## Bessel functions

Power series matter because they let you write down functions that have no formula in terms of the familiar elementary functions. Many of the important functions of physics and chemistry are defined this way. The sum of the series in the next example is a **Bessel function**, named after the German astronomer Friedrich Bessel (1784–1846). (Exercise 35 gives another.) Bessel met these functions when he solved Kepler's equation for planetary motion, and they have since turned up in the temperature distribution in a circular plate, the vibration of a drumhead, the propagation of waves in a cylindrical pipe, and in finance in the pricing formulas of some interest-rate models (the noncentral chi-square distribution of the CIR model involves a modified Bessel function).

> **Figure — Vibrating drumhead (margin photograph).** A photograph of a vibrating rubber membrane next to a computer-generated model built from Bessel functions and cosine functions; the two patterns of humps and nodal circles match closely. (Photograph credit: National Film Board of Canada. Not a graph, so no plot.)

### Example 3 — The domain of the Bessel function $J_0$

Find the domain of the Bessel function of order $0$,

$$J_0(x) = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{2^{2n} (n!)^2} .$$

*Solution.* Let $a_n = (-1)^n x^{2n} / \left[2^{2n} (n!)^2\right]$. For $x \ne 0$,

$$\left| \frac{a_{n+1}}{a_n} \right| = \left| \frac{(-1)^{n+1} x^{2(n+1)}}{2^{2(n+1)} \left[(n+1)!\right]^2} \cdot \frac{2^{2n} (n!)^2}{(-1)^n x^{2n}} \right| = \frac{x^{2n+2}}{2^{2n+2} (n+1)^2 (n!)^2} \cdot \frac{2^{2n} (n!)^2}{x^{2n}} = \frac{x^2}{4(n+1)^2} .$$

Step by step: the signs disappear inside the absolute value; $x^{2n+2}/x^{2n} = x^2$; $2^{2n}/2^{2n+2} = 1/4$; and $\left[(n+1)!\right]^2 = (n+1)^2 (n!)^2$, so the $(n!)^2$ cancels. Now let $n \to \infty$ with $x$ fixed:

$$\frac{x^2}{4(n+1)^2} \to 0 < 1 \quad \text{for every } x .$$

By the Ratio Test the series converges for every real $x$ (at $x = 0$ it converges trivially). **The domain of $J_0$ is $(-\infty, \infty) = \mathbb{R}$.**

### What "$J_0$ is the sum of a series" means

The sum of a series is the limit of its partial sums. So the definition in Example 3 says: for every real number $x$,

$$J_0(x) = \lim_{n \to \infty} s_n(x), \qquad s_n(x) = \sum_{i=0}^{n} \frac{(-1)^i x^{2i}}{2^{2i} (i!)^2} .$$

Here $s_n(x)$ is the $n$th partial sum, a polynomial of degree $2n$ in $x$; the index $i$ runs over the terms that have been kept. The first few are

$$s_0(x) = 1, \qquad s_1(x) = 1 - \frac{x^2}{4}, \qquad s_2(x) = 1 - \frac{x^2}{4} + \frac{x^4}{64},$$

$$s_3(x) = 1 - \frac{x^2}{4} + \frac{x^4}{64} - \frac{x^6}{2304}, \qquad s_4(x) = 1 - \frac{x^2}{4} + \frac{x^4}{64} - \frac{x^6}{2304} + \frac{x^8}{147{,}456} .$$

(Check one denominator: for $i = 4$, $2^{8} (4!)^2 = 256 \cdot 576 = 147{,}456$.)

Each $s_n$ is an approximation to $J_0$, and the approximation gets better, and stays good over a wider stretch of the $x$-axis, as more terms are included. This is the practical meaning of a power series: a recipe for polynomial approximations of any accuracy you like. It is also how a calculator actually computes such functions.

> **Figure 1 — Partial sums of the Bessel function $J_0$.** The graphs of $J_0$ and of the polynomials $s_0, s_1, s_2, s_3, s_4$ near the origin. $s_0$ is the horizontal line $y = 1$; $s_1$ is a downward parabola; $s_2$ and $s_4$ bend back up for large $|x|$, while $s_1$ and $s_3$ plunge down. All of them hug $J_0$ near $x = 0$, and the higher the index, the farther out the agreement lasts.

```plot
{ "title": "Figure 1 — Partial sums of the Bessel function J₀", "width": 480, "height": 340,
  "xRange": [-6, 6], "yRange": [-1.5, 2], "xStep": 1, "yStep": 0.5,
  "curves": [
    {"fn": "(()=>{let s=0,t=1;for(let n=0;n<40;n++){s+=t;t*=-x*x/(4*(n+1)*(n+1));}return s})()", "color": "#000000", "width": 2.5, "label": "J₀"},
    {"fn": "1", "color": "#7a8597", "label": "s₀"},
    {"fn": "1 - x*x/4", "color": "#24603a", "label": "s₁"},
    {"fn": "1 - x*x/4 + x^4/64", "color": "#1f6fb2", "label": "s₂"},
    {"fn": "1 - x*x/4 + x^4/64 - x^6/2304", "color": "#2e8b57", "label": "s₃"},
    {"fn": "1 - x*x/4 + x^4/64 - x^6/2304 + x^8/147456", "color": "#8e44ad", "label": "s₄"}
  ],
  "annotations": [
    {"x": -5.6, "y": 1.15, "text": "s₀"}, {"x": 2.6, "y": -0.9, "text": "s₁"}, {"x": 3.9, "y": 1.6, "text": "s₂"},
    {"x": 4.4, "y": -1.3, "text": "s₃"}, {"x": 5.3, "y": 1.1, "text": "s₄"}, {"x": 4.6, "y": -0.6, "text": "J₀"}
  ] }
```

> **Figure 2 — The graph of $y = J_0(x)$.** A more complete picture of $J_0$ on $-10 \le x \le 10$. It is even, equals $1$ at $x = 0$, and oscillates like a damped cosine wave: the humps shrink in height as $|x|$ grows, and the zeros (near $\pm 2.405, \pm 5.520, \pm 8.654$) are spaced roughly $\pi$ apart. Those zeros fix the frequencies at which a circular drumhead can vibrate.

```plot
{ "title": "Figure 2 — y = J₀(x)", "width": 520, "height": 300,
  "xRange": [-10, 10], "yRange": [-0.6, 1.2], "xStep": 2, "yStep": 0.2,
  "curves": [
    {"fn": "(()=>{let s=0,t=1;for(let n=0;n<60;n++){s+=t;t*=-x*x/(4*(n+1)*(n+1));}return s})()", "color": "#1f6fb2", "width": 2, "label": "y = J₀(x)"}
  ],
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}],
  "annotations": [{"x": 4, "y": 0.9, "text": "y = J₀(x)", "color": "#1f6fb2"}] }
```

---

## Radius and interval of convergence

Look back at the convergence sets so far: $(-1, 1)$ for the geometric series, $[2, 4)$ in Example 2, $(-\infty, \infty)$ in Example 3, and the single point $\{0\} = [0, 0]$ in Example 1. Every one of them is an interval. That is not a coincidence; it is a theorem (proved in Appendix F).

> **Theorem (3).** For a given power series $\displaystyle\sum_{n=0}^{\infty} c_n (x-a)^n$ there are only three possibilities:
> (i) the series converges only when $x = a$;
> (ii) the series converges for all $x$;
> (iii) there is a positive number $R$ such that the series converges if $|x - a| < R$ and diverges if $|x - a| > R$.

The number $R$ in case (iii) is the **radius of convergence**. By convention $R = 0$ in case (i) and $R = \infty$ in case (ii). The **interval of convergence** is the set of all $x$ at which the series converges:

- case (i): just the single point $a$;
- case (ii): $(-\infty, \infty)$;
- case (iii): the inequality $|x - a| < R$ means $a - R < x < a + R$, so the series converges on the open interval centred at $a$ with half-width $R$, and diverges outside the closed interval $[a-R, a+R]$.

Why should the convergence set be symmetric about the centre? The key fact behind the proof (Appendix F) is: if the series converges at some point $b$, then it converges absolutely at every $x$ closer to $a$ than $b$ is. Roughly, convergence at $b$ forces the terms $c_n (b-a)^n$ to be bounded, and at a closer point each term is that bounded number times $\left(\tfrac{|x-a|}{|b-a|}\right)^n$, a geometric factor with ratio less than $1$. So convergence can only "spread inward", and the boundary between convergence and divergence has to sit at the same distance $R$ on both sides.

At the endpoints $x = a \pm R$ the theorem promises nothing. The series might converge at both, at one, or at neither, so in case (iii) the interval of convergence is one of four intervals:

$$(a - R,\ a + R) \qquad (a - R,\ a + R] \qquad [a - R,\ a + R) \qquad [a - R,\ a + R]$$

> **Figure 3 — Radius of convergence.** A number line with the centre $a$ marked, and the points $a - R$ and $a + R$ a distance $R$ on either side. The open segment between them is labelled "convergence for $|x - a| < R$"; the two rays beyond them are labelled "divergence for $|x - a| > R$". The endpoints themselves are left undecided.

```plot
{ "title": "Figure 3 — Convergence inside |x − a| < R, divergence outside", "width": 520, "height": 170,
  "xRange": [-3, 3], "yRange": [-1, 1], "xStep": 10, "yStep": 10, "xLabel": "", "yLabel": "",
  "fills": [{"polygon": [[-1.5, -0.08], [1.5, -0.08], [1.5, 0.08], [-1.5, 0.08]]}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#000"}],
  "points": [
    {"x": -1.5, "y": 0, "style": "open", "label": "a − R"},
    {"x": 0, "y": 0, "style": "filled", "label": "a"},
    {"x": 1.5, "y": 0, "style": "open", "label": "a + R"}
  ],
  "arrows": [{"from": [-1.6, 0.45], "to": [-2.9, 0.45], "color": "#24603a"}, {"from": [1.6, 0.45], "to": [2.9, 0.45], "color": "#24603a"}],
  "annotations": [
    {"x": -0.9, "y": 0.45, "text": "convergence for |x − a| < R", "color": "#1f6fb2"},
    {"x": -2.9, "y": -0.5, "text": "divergence for |x − a| > R", "color": "#24603a"},
    {"x": 1.6, "y": -0.5, "text": "divergence for |x − a| > R", "color": "#24603a"}
  ] }
```

The examples so far, in one table:

**Table — Radius and interval of convergence of the series in this section**

| Series | Radius of convergence | Interval of convergence |
|---|---|---|
| Geometric series $\displaystyle\sum_{n=0}^{\infty} x^n$ | $R = 1$ | $(-1, 1)$ |
| Example 1: $\displaystyle\sum_{n=0}^{\infty} n!\,x^n$ | $R = 0$ | $\{0\}$ |
| Example 2: $\displaystyle\sum_{n=1}^{\infty} \frac{(x-3)^n}{n}$ | $R = 1$ | $[2, 4)$ |
| Example 3: $\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{2^{2n}(n!)^2}$ | $R = \infty$ | $(-\infty, \infty)$ |

### The method

1. Apply the **Ratio Test** (occasionally the **Root Test**, when the whole term is an $n$th power) to $|a_n|$, treating $x$ as fixed. Get the limit $L$ as a function of $x$, typically $L = k\,|x - a|$ for some constant $k$.
2. Solve $L < 1$. This gives $|x - a| < R$ and so the radius $R$ (here $R = 1/k$). If $L = 0$ for all $x$, then $R = \infty$; if $L = \infty$ for all $x \ne a$, then $R = 0$.
3. **Check the endpoints $x = a \pm R$ separately** with some other test (Divergence Test, $p$-series, Comparison, Alternating Series Test). The Ratio and Root Tests *always* give $L = 1$ there, so they are useless at the endpoints.

The last point is the classic exam trap. Writing the open interval $(a - R, a + R)$ as the final answer without checking the endpoints is wrong half the time.

### Example 4 — An interval that is closed on one side

Find the radius of convergence and interval of convergence of

$$\sum_{n=0}^{\infty} \frac{(-3)^n x^n}{\sqrt{n+1}} .$$

*Solution.* Let $a_n = (-3)^n x^n / \sqrt{n+1}$. Then

$$\left| \frac{a_{n+1}}{a_n} \right| = \left| \frac{(-3)^{n+1} x^{n+1}}{\sqrt{n+2}} \cdot \frac{\sqrt{n+1}}{(-3)^n x^n} \right| = \left| -3x \sqrt{\frac{n+1}{n+2}} \right| = 3 \sqrt{\frac{1 + (1/n)}{1 + (2/n)}}\;|x| \;\longrightarrow\; 3|x| \quad \text{as } n \to \infty .$$

(Inside the square root, divide numerator and denominator by $n$; the fraction tends to $1$.)

By the Ratio Test the series converges if $3|x| < 1$ and diverges if $3|x| > 1$, that is, it converges if $|x| < \tfrac13$ and diverges if $|x| > \tfrac13$. **The radius of convergence is $R = \tfrac13$.**

So the series converges on $\left(-\tfrac13, \tfrac13\right)$; now test the endpoints.

- $x = -\tfrac13$: $(-3)^n \left(-\tfrac13\right)^n = 1$, so the series becomes
$$\sum_{n=0}^{\infty} \frac{1}{\sqrt{n+1}} = \frac{1}{\sqrt 1} + \frac{1}{\sqrt 2} + \frac{1}{\sqrt 3} + \frac{1}{\sqrt 4} + \cdots,$$
which **diverges**: it is the $p$-series $\sum 1/\sqrt{k}$ with $p = \tfrac12 < 1$ (or use the Integral Test).
- $x = \tfrac13$: $(-3)^n \left(\tfrac13\right)^n = (-1)^n$, so the series becomes
$$\sum_{n=0}^{\infty} \frac{(-1)^n}{\sqrt{n+1}},$$
which **converges** by the Alternating Series Test (the terms $1/\sqrt{n+1}$ decrease to $0$).

Therefore the series converges for $-\tfrac13 < x \le \tfrac13$, and **the interval of convergence is $\left(-\tfrac13, \tfrac13\right]$.**

A useful observation: the sign pattern $(-3)^n$ means the alternating endpoint is the positive one here, the reverse of Example 2. Always substitute and simplify; don't guess which end is which.

### Example 5 — Both endpoints excluded

Find the radius of convergence and interval of convergence of

$$\sum_{n=0}^{\infty} \frac{n (x+2)^n}{3^{n+1}} .$$

*Solution.* The centre is $a = -2$ (since $x + 2 = x - (-2)$). With $a_n = n(x+2)^n / 3^{n+1}$,

$$\left| \frac{a_{n+1}}{a_n} \right| = \left| \frac{(n+1)(x+2)^{n+1}}{3^{n+2}} \cdot \frac{3^{n+1}}{n (x+2)^n} \right| = \left(1 + \frac{1}{n}\right) \frac{|x+2|}{3} \;\longrightarrow\; \frac{|x+2|}{3} \quad \text{as } n \to \infty .$$

The Ratio Test gives convergence if $|x+2|/3 < 1$ and divergence if $|x+2|/3 > 1$, that is, convergence if $|x+2| < 3$ and divergence if $|x+2| > 3$. **The radius of convergence is $R = 3$.**

The inequality $|x+2| < 3$ is $-5 < x < 1$, so test $x = -5$ and $x = 1$.

- $x = -5$: $(x+2)^n = (-3)^n$ and
$$\sum_{n=0}^{\infty} \frac{n(-3)^n}{3^{n+1}} = \frac13 \sum_{n=0}^{\infty} (-1)^n n,$$
which **diverges** by the Test for Divergence: $(-1)^n n$ does not tend to $0$.
- $x = 1$: $(x+2)^n = 3^n$ and
$$\sum_{n=0}^{\infty} \frac{n\,3^n}{3^{n+1}} = \frac13 \sum_{n=0}^{\infty} n,$$
which also **diverges** by the Test for Divergence.

So the series converges only for $-5 < x < 1$: **the interval of convergence is $(-5, 1)$.**

Notice that the endpoint checks here took one line each. Whenever the coefficient contains a growing factor like $n$, the endpoint series have terms that do not go to zero, and the Divergence Test settles them immediately. When the coefficient contains a decaying factor like $1/n^2$ (Exercise 15 or 25), both endpoints usually converge absolutely. Learning to predict the endpoint behaviour from the coefficient's growth rate is a great time-saver.

### Looking ahead

The radius of convergence is the single most important number attached to a power series. In Section 11.9 you will differentiate and integrate power series term by term, and the radius stays the same (only the endpoints can change). In Section 11.10 you will find the Taylor series of $e^x$, $\sin x$ and $\cos x$ and show that $R = \infty$ for each, which is why those series can be used to compute the functions anywhere. In probability, the moment generating function $M(t) = \sum_{n} \mathbb{E}[X^n]\, t^n / n!$ of a random variable $X$ (here $\mathbb{E}[X^n]$ is the $n$th moment and $t$ the variable) is a power series, and whether its radius of convergence is positive decides whether the moments pin down the distribution.

---

*End of Unit 1 of Section 11.8. Unit 2 gives Exercises 1–42.*
