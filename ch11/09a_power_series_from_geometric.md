# Section 11.9 — Representations of Functions as Power Series

*Covers pp. 728–729 of the book (PDF pp. 756–757). The opening idea of the section: take the one power series you already know by heart, the geometric series, and bend it by substitution and multiplication into series for other functions. Equation 1, Figure 1, Examples 1–3.*

---

## Why write a known function as an infinite sum?

Section 11.8 asked "given a power series, where does it converge?" This section turns the question around: *given a function, can I find a power series whose sum is that function?* At first it looks perverse to trade a compact formula like $1/(1+x^2)$ for infinitely many terms. Stewart names the payoffs, and they are worth keeping in mind because they drive the rest of Chapter 11:

- **Integration.** Functions such as $1/(1+x^7)$ or $e^{-x^2}$ have no usable elementary antiderivative, but a power series can be integrated term by term like a polynomial (Example 8 in the next unit).
- **Differential equations.** Plugging an unknown power series into an equation and matching coefficients is a standard solution method (Chapter 17; Exercises 32–35 here give a first taste).
- **Approximation.** A partial sum of a power series *is* a polynomial, and polynomials are what calculators and computers can actually evaluate with $+$ and $\times$. When your calculator reports $\arctan 0.3$ it is, in effect, summing a series like the one in Example 7.

In quantitative work the same idea appears constantly: a "first-order" or "second-order" approximation of a price, a log-return or a risk measure is nothing more than a truncated power series.

## The master series: Equation 1

Everything in this unit grows out of one equation, first met as a geometric series in Example 5 of Section 11.2:

> **Equation (1).**
> $$\frac{1}{1-x} = 1 + x + x^2 + x^3 + \cdots = \sum_{n=0}^{\infty} x^n \qquad |x| < 1$$
> Here $x$ is the variable, $n$ is the summation index (it counts the terms, starting at $n = 0$ with the constant term $x^0 = 1$), and the condition $|x| < 1$ is the interval on which the equality holds.

In Section 11.2 this was a statement about *numbers*: a geometric series with first term $a = 1$ and ratio $r = x$ has sum $a/(1-r)$. The new point of view is about *functions*: the function $f(x) = 1/(1-x)$, restricted to $(-1, 1)$, **is** the sum of the power series $\sum x^n$. The series has center $a = 0$, all coefficients $c_n = 1$, and radius of convergence $R = 1$.

Keep the restriction firmly in mind. The function $1/(1-x)$ makes sense at $x = 3$ (it equals $-\tfrac12$), but the series $1 + 3 + 9 + 27 + \cdots$ diverges. The equation is an identity *only* on $(-1, 1)$.

### What "sum of a series" means here, pictured

Because the sum of a series is the limit of its partial sums,
$$\frac{1}{1-x} = \lim_{n \to \infty} s_n(x), \qquad s_n(x) = 1 + x + x^2 + \cdots + x^n,$$
where $s_n(x)$ is the $n$th partial sum (a polynomial of degree $n$ in $x$). As $n$ grows, $s_n(x)$ becomes a better approximation to $f(x)$ for every fixed $x$ between $-1$ and $1$; outside that interval the polynomials peel away from $f$ and never come back.

> **Figure 1 — $f(x) = \dfrac{1}{1-x}$ and some partial sums.** Axes with $x$ from about $-1.4$ to $1.4$ (ticks at $-1$, $0$, $1$) and $y$ from $-1$ to $5$. The curve $f$ rises steeply toward its vertical asymptote at $x = 1$. Overlaid are the partial sums $s_2$, $s_3$, $s_5$, $s_8$, $s_{11}$. On $(-1, 1)$ they crowd in on $f$, the higher-degree ones hugging it closer to $x = 1$; just left of $x = -1$ the even-degree sums shoot upward and the odd-degree ones plunge downward, and to the right of $x = 1$ they all climb away from $f$, which has gone negative there.

```plot
{ "title": "Figure 1 — f(x) = 1/(1 − x) and partial sums s₂, s₃, s₅, s₈, s₁₁", "width": 500, "height": 340,
  "xRange": [-1.4, 1.4], "yRange": [-1, 5], "xStep": 0.5, "yStep": 1,
  "curves": [
    {"fn": "1/(1 - x)", "domain": [-1.4, 0.8], "color": "#b04a2f", "width": 2.5, "label": "f"},
    {"fn": "1 + x + x^2", "color": "#1f6fb2", "label": "s₂"},
    {"fn": "1 + x + x^2 + x^3", "color": "#2e8b57", "label": "s₃"},
    {"fn": "1 + x + x^2 + x^3 + x^4 + x^5", "color": "#8a5cc2", "label": "s₅"},
    {"fn": "(1 - x^9)/(1 - x)", "color": "#d08a1a", "label": "s₈"},
    {"fn": "(1 - x^12)/(1 - x)", "color": "#6a7a8a", "label": "s₁₁"}
  ],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": -1, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 0.55, "y": 4.4, "text": "f", "color": "#b04a2f"}] }
```

Notice the asymmetry of the picture: near $x = -1$ the partial sums wobble around the value $f(-1) = \tfrac12$ (alternately $1$ and $0$ at $x = -1$ itself), while near $x = 1$ they all lag below $f$. Both endpoints fail, for different reasons: at $x = -1$ the series oscillates, at $x = 1$ it grows without bound.

## Manipulating Equation 1

The working method is: *massage the given function until it looks like $\dfrac{1}{1 - (\text{something})}$, then substitute that something for $x$ in Equation 1.* The interval of convergence comes for free, because the new series is still geometric: it converges exactly when $|\text{something}| < 1$.

### Example 1 — Substituting $-x^2$

Express $1/(1+x^2)$ as the sum of a power series and find its interval of convergence.

*Solution.* The denominator $1 + x^2$ is $1 - (-x^2)$, so this is Equation 1 with $x$ replaced by $-x^2$:
$$\frac{1}{1+x^2} = \frac{1}{1-(-x^2)} = \sum_{n=0}^{\infty} (-x^2)^n = \sum_{n=0}^{\infty} (-1)^n x^{2n} = 1 - x^2 + x^4 - x^6 + x^8 - \cdots$$

The step $(-x^2)^n = (-1)^n x^{2n}$ just separates the sign from the power; the sign alternates and only even powers appear (as they must, since $1/(1+x^2)$ is an even function).

For convergence: this is a geometric series with ratio $r = -x^2$, so it converges exactly when $|-x^2| < 1$, that is $x^2 < 1$, that is $|x| < 1$. The interval of convergence is $(-1, 1)$. At $x = \pm 1$ the series is $1 - 1 + 1 - \cdots$, which diverges, so neither endpoint is included.

You could run the Ratio Test instead, but there is no need: recognising a geometric series settles both the radius and the endpoints at once.

**Something worth pausing on.** The function $1/(1+x^2)$ is perfectly smooth on the whole real line; nothing goes wrong at $x = \pm 1$. Yet its series stops converging there. The real explanation lives in the complex plane, where $1 + z^2 = 0$ at $z = \pm i$, a distance $1$ from the center. Radius of convergence measures distance to the nearest trouble spot, real or complex. You will not need this, but it removes the mystery.

### Example 2 — Factoring out a constant first

Find a power series representation for $1/(x+2)$.

*Solution.* The denominator has constant term $2$, not $1$, so factor the $2$ out to make the leading term $1$, then write the remainder as $1 - (\text{something})$:
$$\frac{1}{2+x} = \frac{1}{2\left(1 + \dfrac{x}{2}\right)} = \frac{1}{2\left[1 - \left(-\dfrac{x}{2}\right)\right]} = \frac{1}{2} \sum_{n=0}^{\infty} \left(-\frac{x}{2}\right)^n = \sum_{n=0}^{\infty} \frac{(-1)^n}{2^{n+1}}\, x^n$$

In the last step $\tfrac12 \cdot (-1)^n x^n / 2^n = (-1)^n x^n / 2^{n+1}$, so the coefficient of $x^n$ is $c_n = (-1)^n/2^{n+1}$.

The geometric series converges when $|-x/2| < 1$, i.e. $|x| < 2$. So the interval of convergence is $(-2, 2)$.

**The pattern to remember.** For $\dfrac{1}{b - x}$ or $\dfrac{1}{b + x}$, factor out $b$; the series converges for $|x| < |b|$. The radius is exactly the distance from the center $0$ to the point where the denominator vanishes ($x = -2$ here). A very common error is to forget the factored constant in front, giving $\sum (-x/2)^n$ instead of $\tfrac12 \sum (-x/2)^n$; check by setting $x = 0$: the series must give $f(0) = \tfrac12$.

### Example 3 — Multiplying by a power of $x$

Find a power series representation of $x^3/(x+2)$.

*Solution.* This is $x^3$ times the function of Example 2, so multiply that series by $x^3$. Because $x^3$ does not depend on the summation index $n$, it may be moved inside the sum (this is the rule $\sum c\,a_n = c \sum a_n$, Theorem 11.2.8(i), with $c = x^3$):
$$\frac{x^3}{x+2} = x^3 \cdot \frac{1}{x+2} = x^3 \sum_{n=0}^{\infty} \frac{(-1)^n}{2^{n+1}} x^n = \sum_{n=0}^{\infty} \frac{(-1)^n}{2^{n+1}} x^{n+3}$$
$$= \tfrac12 x^3 - \tfrac14 x^4 + \tfrac18 x^5 - \tfrac1{16} x^6 + \cdots$$

It is often useful to rewrite this so that the general term carries $x^n$ rather than $x^{n+3}$. Substitute $m = n + 3$ (so $n = m - 3$, and $m$ starts at $3$), then rename $m$ back to $n$:
$$\frac{x^3}{x+2} = \sum_{n=3}^{\infty} \frac{(-1)^{n-3}}{2^{n-2}}\, x^n = \sum_{n=3}^{\infty} \frac{(-1)^{n-1}}{2^{n-2}}\, x^n,$$
using $(-1)^{n-3} = (-1)^{n-1}$ (they differ by the factor $(-1)^{-2} = 1$).

Multiplying by $x^3$ changes no convergence question for $x \neq 0$, so the interval of convergence is again $(-2, 2)$.

**Index shifting is a skill, not a trick.** You will shift indices constantly in this chapter, especially when adding two series that must be lined up power by power (Exercises 32–35). The safe recipe: substitute the new index, recompute the starting value, and check by writing out the first two terms both ways.

---

*End of Unit 1 of Section 11.9. Unit 2 covers term-by-term differentiation and integration (Theorem 2, Notes 1–3) and Examples 4–8, including the series for $\ln(1-x)$, $\tan^{-1}x$ and a power-series evaluation of $\int_0^{0.5} dx/(1+x^7)$.*
