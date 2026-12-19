# Section 11.10 — Taylor and Maclaurin Series

*Covers pp. 734–741 of the book (PDF pp. 762–769). Where the coefficients of a power series must come from, when a function really equals its Taylor series, and the classic expansions of $e^x$, $\sin x$ and $\cos x$. Examples 1–7.*

---

## Which functions have power series, and what must the coefficients be?

Section 11.9 produced power series for a narrow family of functions, essentially everything you could reach from the geometric series $1/(1-x)$ by substituting, differentiating and integrating. That trick runs out quickly: nothing in it produces a series for $e^x$ or $\sin x$. So Stewart now asks two broader questions: *which* functions have power series representations, and *how* do we find them?

The strategy is to work backwards. Suppose for the moment that $f$ already has a power series representation centered at $a$:

$$f(x) = c_0 + c_1(x-a) + c_2(x-a)^2 + c_3(x-a)^3 + c_4(x-a)^4 + \cdots \qquad |x-a| < R \tag{1}$$

Here $a$ is the center, $c_0, c_1, c_2, \dots$ are the unknown coefficients, and $R > 0$ is the radius of convergence. The aim is to pin down each $c_n$ in terms of $f$ itself.

**Step 0.** Put $x = a$ in (1). Every term with a factor $(x-a)$ vanishes, leaving

$$f(a) = c_0.$$

**Step 1.** Theorem 11.9.2 says a power series may be differentiated term by term inside its interval of convergence:

$$f'(x) = c_1 + 2c_2(x-a) + 3c_3(x-a)^2 + 4c_4(x-a)^3 + \cdots \qquad |x-a| < R \tag{2}$$

and putting $x = a$ gives $f'(a) = c_1$.

**Step 2.** Differentiate (2):

$$f''(x) = 2c_2 + 2\cdot 3\,c_3(x-a) + 3\cdot 4\,c_4(x-a)^2 + \cdots \qquad |x-a| < R \tag{3}$$

so $f''(a) = 2c_2$.

**Step 3.** Once more:

$$f'''(x) = 2\cdot 3\,c_3 + 2\cdot 3\cdot 4\,c_4(x-a) + 3\cdot 4\cdot 5\,c_5(x-a)^2 + \cdots \qquad |x-a| < R \tag{4}$$

so $f'''(a) = 2\cdot 3\,c_3 = 3!\,c_3$.

The pattern is now visible. Each differentiation lowers every power by one and multiplies the coefficient by the old exponent; after $n$ differentiations the term $c_n(x-a)^n$ has become the constant $n!\,c_n$, every earlier term has died, and every later term still carries a factor $(x-a)$, which disappears at $x = a$. Hence

$$f^{(n)}(a) = 2\cdot 3\cdot 4\cdots n\,c_n = n!\,c_n, \qquad\text{that is,}\qquad c_n = \frac{f^{(n)}(a)}{n!}.$$

With the conventions $0! = 1$ and $f^{(0)} = f$, the formula also covers $n = 0$.

> **Theorem 5.** If $f$ has a power series representation (expansion) at $a$, that is, if
> $$f(x) = \sum_{n=0}^{\infty} c_n (x-a)^n \qquad |x-a| < R,$$
> then its coefficients are given by the formula
> $$c_n = \frac{f^{(n)}(a)}{n!}.$$
> Here $f^{(n)}(a)$ is the $n$th derivative of $f$ evaluated at the center $a$, $n!$ is $n$ factorial, and $R$ is the radius of convergence.

Read Theorem 5 carefully: it is a *conditional* statement. It does not say that $f$ has a power series; it says that **if** it has one, there is no freedom left in the coefficients. Substituting back:

$$f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}(x-a)^n = f(a) + \frac{f'(a)}{1!}(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \frac{f'''(a)}{3!}(x-a)^3 + \cdots \tag{6}$$

## Taylor and Maclaurin series

The series in (6) is the **Taylor series of $f$ at $a$** (also "about $a$" or "centered at $a$"). In the special case $a = 0$ it becomes

$$f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(0)}{n!}x^n = f(0) + \frac{f'(0)}{1!}x + \frac{f''(0)}{2!}x^2 + \cdots \tag{7}$$

which comes up often enough to have its own name, the **Maclaurin series** of $f$. In (7), $f^{(n)}(0)$ is the $n$th derivative at $0$ and $x$ is the variable.

A bit of history from Stewart's margin, in brief: Brook Taylor (English, 1685–1731) published the general series in 1715, apparently unaware that James Gregory (1668) and John Bernoulli (1690s) already had it, and the underlying idea of representing functions as power series goes back to Newton. Colin Maclaurin (Scottish, 1698–1746) did not invent the $a = 0$ case; he popularized it in his 1742 *Treatise of Fluxions*.

> **Note.** We have shown only that *if* $f$ can be represented as a power series about $a$, then $f$ equals the sum of its Taylor series. There are functions that are **not** equal to the sum of their Taylor series; Exercise 70 gives one ($e^{-1/x^2}$ patched with $f(0)=0$, whose Maclaurin series is identically $0$).

The trap to avoid: computing a Taylor series is always possible for a function with derivatives of all orders, but the series you get may converge to something other than $f$. Convergence of the series and equality with $f$ are two separate questions, and the rest of the section is about the second one.

### Example 1 — The Maclaurin series of $e^x$

Find the Maclaurin series of $f(x) = e^x$ and its radius of convergence.

*Solution.* The exponential function is its own derivative, so $f^{(n)}(x) = e^x$ for every $n$ and therefore $f^{(n)}(0) = e^0 = 1$ for all $n$. Putting these values into (7), the Maclaurin series is

$$\sum_{n=0}^{\infty}\frac{f^{(n)}(0)}{n!}x^n = \sum_{n=0}^{\infty}\frac{x^n}{n!} = 1 + \frac{x}{1!} + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots$$

For the radius of convergence, use the Ratio Test with $a_n = x^n/n!$:

$$\left|\frac{a_{n+1}}{a_n}\right| = \left|\frac{x^{n+1}}{(n+1)!}\cdot\frac{n!}{x^n}\right| = \frac{|x|}{n+1} \to 0 < 1 \quad\text{as } n\to\infty.$$

The limit is $0$ whatever $x$ is, so the series converges for all $x$ and $R = \infty$.

What have we actually proved? Combining Theorem 5 with Example 1: **if** $e^x$ has a power series expansion at $0$, then

$$e^x = \sum_{n=0}^{\infty}\frac{x^n}{n!}.$$

We have *not* yet shown that it does. That requires a tool for deciding when a function equals its Taylor series.

## When is a function equal to its Taylor series?

Suppose $f$ has derivatives of all orders. Saying $f(x) = \sum f^{(n)}(a)(x-a)^n/n!$ means, as for any series, that $f(x)$ is the limit of the partial sums. For a Taylor series the partial sums have a name:

$$T_n(x) = \sum_{i=0}^{n}\frac{f^{(i)}(a)}{i!}(x-a)^i = f(a) + \frac{f'(a)}{1!}(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots + \frac{f^{(n)}(a)}{n!}(x-a)^n$$

$T_n$ is a polynomial of degree (at most) $n$, the **$n$th-degree Taylor polynomial of $f$ at $a$**; here $i$ is the summation index, $a$ the center, and $n$ the degree. When $a = 0$ these are also called Maclaurin polynomials. For $f(x) = e^x$, Example 1 gives

$$T_1(x) = 1 + x \qquad T_2(x) = 1 + x + \frac{x^2}{2!} \qquad T_3(x) = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!}$$

Notice that $T_1$ is just the tangent line (the linearization of Section 3.10); each higher $T_n$ adds one more correction term that matches one more derivative at $0$.

> **Figure 1 — $e^x$ and its first three Maclaurin polynomials.** The curve $y = e^x$ together with $y = T_1(x) = 1 + x$ (a line), $y = T_2(x)$ (a parabola) and $y = T_3(x)$ (a cubic), all passing through $(0, 1)$. Near $0$ they hug the exponential; farther away they peel off, the higher-degree ones later. As $n$ increases, $T_n(x)$ appears to approach $e^x$, which suggests that $e^x$ equals the sum of its Taylor series.

```plot
{ "title": "Figure 1 — y = eˣ and T₁, T₂, T₃", "width": 480, "height": 340, "xRange": [-3, 2.5], "yRange": [-2, 7],
  "curves": [
    {"fn": "exp(x)", "color": "#24603a", "width": 2.5, "label": "y = eˣ"},
    {"fn": "1 + x", "color": "#1f6fb2", "label": "T₁"},
    {"fn": "1 + x + x*x/2", "color": "#2e8b57", "label": "T₂"},
    {"fn": "1 + x + x*x/2 + x*x*x/6", "color": "#8e44ad", "label": "T₃"}
  ],
  "points": [{"x": 0, "y": 1, "label": "(0, 1)"}] }
```

In general $f(x)$ is the sum of its Taylor series exactly when

$$f(x) = \lim_{n\to\infty} T_n(x).$$

Define the **remainder** of the Taylor series as the error left over by the $n$th Taylor polynomial:

$$R_n(x) = f(x) - T_n(x) \qquad\text{so that}\qquad f(x) = T_n(x) + R_n(x).$$

If we can show $\lim_{n\to\infty}R_n(x) = 0$, then

$$\lim_{n\to\infty}T_n(x) = \lim_{n\to\infty}\big[f(x) - R_n(x)\big] = f(x) - \lim_{n\to\infty}R_n(x) = f(x).$$

> **Theorem 8.** If $f(x) = T_n(x) + R_n(x)$, where $T_n$ is the $n$th-degree Taylor polynomial of $f$ at $a$ and
> $$\lim_{n\to\infty} R_n(x) = 0$$
> for $|x - a| < R$, then $f$ is equal to the sum of its Taylor series on the interval $|x - a| < R$.

The whole question therefore reduces to: *does the error go to zero?* To answer it for a specific function we need an upper bound on $|R_n(x)|$, and that is what Taylor's Inequality provides.

> **Taylor's Inequality (9).** If $|f^{(n+1)}(x)| \le M$ for $|x - a| \le d$, then the remainder $R_n(x)$ of the Taylor series satisfies the inequality
> $$|R_n(x)| \le \frac{M}{(n+1)!}\,|x - a|^{n+1} \qquad\text{for } |x - a| \le d.$$
> Here $M$ is any upper bound for the size of the $(n+1)$st derivative on the interval $[a-d,\,a+d]$, $d > 0$ is the half-width of that interval, $n$ is the degree of the Taylor polynomial, and $|x - a|$ is the distance from the center.

Compare the shape of this bound with the first omitted term of the series, $\dfrac{f^{(n+1)}(a)}{(n+1)!}(x-a)^{n+1}$: Taylor's Inequality says the error is no bigger than that term would be if $f^{(n+1)}(a)$ were replaced by the worst-case size $M$ of the derivative anywhere on the interval.

**Why it is true when $n = 1$.** Assume $|f''(x)| \le M$, so in particular $f''(x) \le M$. For $a \le x \le a + d$, integrate both sides from $a$ to $x$:

$$\int_a^x f''(t)\,dt \le \int_a^x M\,dt.$$

An antiderivative of $f''$ is $f'$, so Part 2 of the Fundamental Theorem of Calculus gives

$$f'(x) - f'(a) \le M(x-a) \qquad\text{or}\qquad f'(x) \le f'(a) + M(x-a).$$

Integrate again from $a$ to $x$:

$$\int_a^x f'(t)\,dt \le \int_a^x\big[f'(a) + M(t-a)\big]\,dt$$

$$f(x) - f(a) \le f'(a)(x-a) + M\frac{(x-a)^2}{2}$$

$$f(x) - f(a) - f'(a)(x-a) \le \frac{M}{2}(x-a)^2.$$

The left side is exactly $R_1(x) = f(x) - T_1(x) = f(x) - f(a) - f'(a)(x-a)$, so $R_1(x) \le \frac{M}{2}(x-a)^2$. Running the same argument with $f''(x) \ge -M$ gives $R_1(x) \ge -\frac{M}{2}(x-a)^2$. Together,

$$|R_1(x)| \le \frac{M}{2}|x-a|^2.$$

We assumed $x > a$; similar calculations handle $x < a$. For general $n$ the proof is the same idea with $n+1$ integrations (Exercise 69 asks for $n = 2$).

> **Note (remainder formulas, from the margin).** Two alternatives to Taylor's Inequality. If $f^{(n+1)}$ is continuous on an interval $I$ containing $a$ and $x$, then the **integral form of the remainder** is
> $$R_n(x) = \frac{1}{n!}\int_a^x (x-t)^n f^{(n+1)}(t)\,dt,$$
> where $t$ is the integration variable running from the center $a$ to $x$. **Lagrange's form of the remainder** says there is a number $z$ between $x$ and $a$ such that
> $$R_n(x) = \frac{f^{(n+1)}(z)}{(n+1)!}(x-a)^{n+1}.$$
> Lagrange's form is an extension of the Mean Value Theorem, which is the case $n = 0$: $f(x) - f(a) = f'(z)(x-a)$. Taylor's Inequality follows at once from it by bounding $|f^{(n+1)}(z)| \le M$. Stewart points to his website (stewartcalculus.com, "Additional Topics") for proofs.

> **Note.** Section 11.11 uses Taylor's Inequality to measure how well $T_n$ approximates $f$. Here its job is to feed Theorem 8.

A limit that does most of the work in such proofs:

$$\lim_{n\to\infty}\frac{x^n}{n!} = 0 \qquad\text{for every real number } x \tag{10}$$

This follows from Example 1: $\sum x^n/n!$ converges for every $x$, and the terms of a convergent series must go to $0$. Intuition: once $n$ is past $|x|$, each new factor $|x|/n$ in $|x|^n/n!$ is less than $1$ and shrinking, so the factorial eventually crushes any fixed power. This is the same reason Poisson probabilities $e^{-\lambda}\lambda^n/n!$ die off quickly for large $n$.

### Example 2 — $e^x$ equals its Maclaurin series

Prove that $e^x$ is equal to the sum of its Maclaurin series.

*Solution.* With $f(x) = e^x$ we have $f^{(n+1)}(x) = e^x$ for all $n$. Fix any $d > 0$. For $|x| \le d$, since $e^x$ is increasing,

$$|f^{(n+1)}(x)| = e^x \le e^d.$$

So Taylor's Inequality applies with $a = 0$ and $M = e^d$:

$$|R_n(x)| \le \frac{e^d}{(n+1)!}|x|^{n+1} \qquad\text{for } |x| \le d.$$

The important detail: the same constant $M = e^d$ works for **every** $n$, because the bound on the derivative does not depend on which derivative we take. Now use (10):

$$\lim_{n\to\infty}\frac{e^d}{(n+1)!}|x|^{n+1} = e^d\lim_{n\to\infty}\frac{|x|^{n+1}}{(n+1)!} = 0.$$

Since $0 \le |R_n(x)| \le$ (something tending to $0$), the Squeeze Theorem gives $\lim_{n\to\infty}|R_n(x)| = 0$, hence $\lim_{n\to\infty}R_n(x) = 0$. Because $d$ was arbitrary, this holds for all $x$. By Theorem 8, $e^x$ equals the sum of its Maclaurin series:

$$e^x = \sum_{n=0}^{\infty}\frac{x^n}{n!} \qquad\text{for all } x \tag{11}$$

Putting $x = 1$ in (11) gives a series for the number $e$:

$$e = \sum_{n=0}^{\infty}\frac{1}{n!} = 1 + \frac{1}{1!} + \frac{1}{2!} + \frac{1}{3!} + \cdots \tag{12}$$

Euler used (12) in 1748 to get $e$ to 23 digits; in 2003 Shigeru Kondo, still using (12) with clever speed-ups, computed more than 50 billion decimal places. In finance, (11) is the reason continuous compounding works: $e^{rt}$ is the limit of $(1 + r/m)^{mt}$, and its series $1 + rt + (rt)^2/2! + \cdots$ shows how interest-on-interest piles up.

### Example 3 — The Taylor series of $e^x$ at $a = 2$

Find the Taylor series for $f(x) = e^x$ at $a = 2$.

*Solution.* Every derivative is $e^x$, so $f^{(n)}(2) = e^2$ for all $n$. Putting $a = 2$ in (6):

$$\sum_{n=0}^{\infty}\frac{f^{(n)}(2)}{n!}(x-2)^n = \sum_{n=0}^{\infty}\frac{e^2}{n!}(x-2)^n.$$

The Ratio Test computation of Example 1 (with $x-2$ in place of $x$) shows $R = \infty$, and the argument of Example 2 (with $M = e^{2+d}$ on $|x - 2| \le d$) shows $\lim R_n(x) = 0$. Therefore

$$e^x = \sum_{n=0}^{\infty}\frac{e^2}{n!}(x-2)^n \qquad\text{for all } x \tag{13}$$

So $e^x$ has two power series expansions, (11) and (13). Both are valid everywhere, but they are not equally useful: the Maclaurin series converges fastest for $x$ near $0$, the Taylor series at $2$ for $x$ near $2$, because there the powers $(x-2)^n$ are small. Choosing the center close to where you need values is the practical rule. (A quick check that (13) is right: $\sum e^2(x-2)^n/n! = e^2 e^{x-2} = e^x$ by (11).)

### Example 4 — The Maclaurin series of $\sin x$

Find the Maclaurin series for $\sin x$ and prove that it represents $\sin x$ for all $x$.

*Solution.* Arrange the derivatives and their values at $0$ in two columns:

| $f^{(n)}(x)$ | $f^{(n)}(0)$ |
|---|---|
| $f(x) = \sin x$ | $f(0) = 0$ |
| $f'(x) = \cos x$ | $f'(0) = 1$ |
| $f''(x) = -\sin x$ | $f''(0) = 0$ |
| $f'''(x) = -\cos x$ | $f'''(0) = -1$ |
| $f^{(4)}(x) = \sin x$ | $f^{(4)}(0) = 0$ |

The derivatives repeat in a cycle of four, so the values at $0$ cycle $0, 1, 0, -1$. All even-numbered coefficients vanish and the odd ones alternate in sign:

$$f(0) + \frac{f'(0)}{1!}x + \frac{f''(0)}{2!}x^2 + \frac{f'''(0)}{3!}x^3 + \cdots = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \cdots = \sum_{n=0}^{\infty}(-1)^n\frac{x^{2n+1}}{(2n+1)!}.$$

The index bookkeeping: the surviving powers are the odd numbers $2n+1$, and $(-1)^n$ supplies the alternating signs starting with $+$.

Now the remainder. Every $f^{(n+1)}(x)$ is $\pm\sin x$ or $\pm\cos x$, so $|f^{(n+1)}(x)| \le 1$ for all $x$, and we may take $M = 1$ in Taylor's Inequality, with no restriction on $d$:

$$|R_n(x)| \le \frac{M}{(n+1)!}|x^{n+1}| = \frac{|x|^{n+1}}{(n+1)!} \tag{14}$$

By (10) the right side tends to $0$ as $n\to\infty$, so $|R_n(x)| \to 0$ by the Squeeze Theorem, hence $R_n(x) \to 0$, and by Theorem 8 $\sin x$ equals the sum of its Maclaurin series.

> **Figure 2 — $\sin x$ and its Maclaurin polynomials.** The graph of $y = \sin x$ with
> $T_1(x) = x$, $T_3(x) = x - \dfrac{x^3}{3!}$ and $T_5(x) = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!}$. All four agree near the origin; as $n$ increases, $T_n$ follows the sine wave over a wider stretch before shooting off ($T_3$ downward on the right, $T_5$ upward), so $T_n(x)$ becomes a better approximation to $\sin x$.

```plot
{ "title": "Figure 2 — y = sin x with T₁, T₃, T₅", "width": 500, "height": 320, "xRange": [-5, 5], "yRange": [-2.5, 2.5],
  "curves": [
    {"fn": "sin(x)", "color": "#24603a", "width": 2.5, "label": "y = sin x"},
    {"fn": "x", "color": "#1f6fb2", "label": "T₁"},
    {"fn": "x - x*x*x/6", "color": "#2e8b57", "label": "T₃"},
    {"fn": "x - x*x*x/6 + x*x*x*x*x/120", "color": "#8e44ad", "label": "T₅"}
  ] }
```

For future reference:

$$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \cdots = \sum_{n=0}^{\infty}(-1)^n\frac{x^{2n+1}}{(2n+1)!} \qquad\text{for all } x \tag{15}$$

Sanity checks you should run on any series you derive: $\sin$ is odd, and only odd powers appear; $\sin x \approx x$ for small $x$ (the first term), which is the familiar $\lim_{x\to 0}(\sin x)/x = 1$.

### Example 5 — The Maclaurin series of $\cos x$

Find the Maclaurin series for $\cos x$.

*Solution.* We could repeat the derivative table, but it is quicker to differentiate (15) term by term:

$$\cos x = \frac{d}{dx}(\sin x) = \frac{d}{dx}\left(x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \cdots\right) = 1 - \frac{3x^2}{3!} + \frac{5x^4}{5!} - \frac{7x^6}{7!} + \cdots$$

Each $\dfrac{k}{k!}$ simplifies to $\dfrac{1}{(k-1)!}$, so

$$\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \cdots$$

Since the series for $\sin x$ converges for all $x$, Theorem 2 of Section 11.9 says the differentiated series also converges for all $x$ (term-by-term differentiation keeps the radius of convergence). And because it converges to the derivative of $\sin x$, it converges to $\cos x$. Thus

$$\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \cdots = \sum_{n=0}^{\infty}(-1)^n\frac{x^{2n}}{(2n)!} \qquad\text{for all } x \tag{16}$$

Newton found the series (11), (15) and (16) by other means. They say something striking: these functions are completely determined, everywhere on the real line, by their derivatives at the single point $0$. Note also that $\cos$ is even and (16) has only even powers; the leading terms $1 - x^2/2$ are the small-angle approximation used everywhere in physics.

### Example 6 — The Maclaurin series of $x\cos x$

Find the Maclaurin series for $f(x) = x\cos x$.

*Solution.* Computing derivatives of $x\cos x$ and substituting into (7) would work but is messy (the product rule keeps generating more terms). Instead multiply (16) by $x$:

$$x\cos x = x\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n}}{(2n)!} = \sum_{n=0}^{\infty}(-1)^n\frac{x^{2n+1}}{(2n)!}.$$

This converges for all $x$, because (16) does. The lesson of Example 6 is the main working technique of the section: build new series from known ones by algebra and calculus rather than by computing derivatives. The uniqueness in Theorem 5 (see the start of the next unit) guarantees that the result *is* the Maclaurin series.

### Example 7 — $\sin x$ as a Taylor series centered at $\pi/3$

Represent $f(x) = \sin x$ as the sum of its Taylor series centered at $\pi/3$.

*Solution.* Again use two columns:

| $f^{(n)}(x)$ | $f^{(n)}(\pi/3)$ |
|---|---|
| $f(x) = \sin x$ | $f(\pi/3) = \dfrac{\sqrt3}{2}$ |
| $f'(x) = \cos x$ | $f'(\pi/3) = \dfrac12$ |
| $f''(x) = -\sin x$ | $f''(\pi/3) = -\dfrac{\sqrt3}{2}$ |
| $f'''(x) = -\cos x$ | $f'''(\pi/3) = -\dfrac12$ |

and the pattern repeats indefinitely. So the Taylor series at $\pi/3$ is

$$f\!\left(\tfrac{\pi}{3}\right) + \frac{f'(\pi/3)}{1!}\left(x - \tfrac{\pi}{3}\right) + \frac{f''(\pi/3)}{2!}\left(x - \tfrac{\pi}{3}\right)^2 + \frac{f'''(\pi/3)}{3!}\left(x - \tfrac{\pi}{3}\right)^3 + \cdots$$

$$= \frac{\sqrt3}{2} + \frac{1}{2\cdot 1!}\left(x - \tfrac{\pi}{3}\right) - \frac{\sqrt3}{2\cdot 2!}\left(x - \tfrac{\pi}{3}\right)^2 - \frac{1}{2\cdot 3!}\left(x - \tfrac{\pi}{3}\right)^3 + \cdots$$

The proof that this represents $\sin x$ for all $x$ is the same as in Example 4: the derivatives are still bounded by $M = 1$, so (14) holds with $x$ replaced by $x - \pi/3$, and the right side still tends to $0$.

To write the series in sigma notation, separate the terms containing $\sqrt3$ (the even powers) from those that do not (the odd powers). The sign pattern is $+,+,-,-,+,+,\dots$, which splits into two alternating sequences:

$$\sin x = \sum_{n=0}^{\infty}\frac{(-1)^n\sqrt3}{2\,(2n)!}\left(x - \frac{\pi}{3}\right)^{2n} + \sum_{n=0}^{\infty}\frac{(-1)^n}{2\,(2n+1)!}\left(x - \frac{\pi}{3}\right)^{2n+1}.$$

> **Figure 3 — $\sin x$ and its third Taylor polynomial at $\pi/3$.** The graph of $y = \sin x$ together with
> $T_3(x) = \frac{\sqrt3}{2} + \frac12\left(x-\frac{\pi}{3}\right) - \frac{\sqrt3}{4}\left(x-\frac{\pi}{3}\right)^2 - \frac{1}{12}\left(x-\frac{\pi}{3}\right)^3$, with $\pi/3$ marked on the $x$-axis. $T_3$ is an excellent fit near $\pi/3$ but noticeably worse near $0$, the opposite of the Maclaurin $T_3$ in Figure 2.

```plot
{ "title": "Figure 3 — y = sin x and T₃ centered at π/3", "width": 480, "height": 320, "xRange": [-1.5, 4], "yRange": [-1.5, 1.5],
  "curves": [
    {"fn": "sin(x)", "color": "#24603a", "width": 2.5, "label": "y = sin x"},
    {"fn": "sqrt(3)/2 + (x - PI/3)/2 - sqrt(3)/4*(x - PI/3)*(x - PI/3) - (x - PI/3)*(x - PI/3)*(x - PI/3)/12", "color": "#1f6fb2", "label": "T₃"}
  ],
  "lines": [{"type": "vertical", "x": 1.0472, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 1.0472, "y": 0.866, "label": "(π/3, √3/2)"}],
  "annotations": [{"x": 1.0472, "y": -0.15, "text": "π/3"}] }
```

So $\sin x$ also has two expansions, (15) and this one. As with $e^x$, use the one whose center is close to the $x$-values you care about.

---

*End of Unit 1 of Section 11.10. Unit 2 covers the binomial series, the table of important Maclaurin series, integrating and taking limits with series, and multiplying and dividing power series (Examples 8–12).*
