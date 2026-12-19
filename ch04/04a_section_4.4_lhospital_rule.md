# Section 4.4 — Indeterminate Forms and L'Hospital's Rule

*Covers pp. 298–302 of the book (PDF pp. 326–330). This unit sets up the two quotient-type indeterminate forms, $\tfrac{0}{0}$ and $\tfrac{\infty}{\infty}$, states l'Hospital's Rule with its three notes, and works through Examples 1–5, including the cautionary Example 5 where the rule must not be used.*

---

## Why we need a new tool

Stewart opens with a function that is perfectly reasonable everywhere except at one point:

$$F(x) = \frac{\ln x}{x - 1}$$

$F$ is undefined at $x = 1$, yet you naturally want to know what it does *near* $1$. That is the limit

$$\lim_{x \to 1} \frac{\ln x}{x - 1} \tag{1}$$

The Quotient Law for limits (Law 5 of Section 2.3: the limit of a quotient is the quotient of the limits) is useless here, because the denominator's limit is $0$. Worse, the numerator also tends to $0$, and the symbol $\tfrac{0}{0}$ has no meaning. The limit in (1) does exist, but nothing on its face tells you its value.

> **Definition (indeterminate form of type $\tfrac{0}{0}$).** A limit $\displaystyle \lim_{x \to a} \frac{f(x)}{g(x)}$ in which $f(x) \to 0$ **and** $g(x) \to 0$ as $x \to a$ is called an *indeterminate form of type* $\tfrac{0}{0}$. Such a limit may or may not exist, and if it exists it can have any value.

Here $f$ is the numerator function, $g$ the denominator function, and $a$ the point being approached. "Indeterminate" is a statement about the *form* of the limit, not its value: knowing only that both pieces go to $0$ does not determine the answer.

You have already met this form twice in Chapter 2:

- **Rational functions:** cancel a common factor.
  $$\lim_{x \to 1} \frac{x^2 - x}{x^2 - 1} = \lim_{x \to 1} \frac{x(x - 1)}{(x + 1)(x - 1)} = \lim_{x \to 1} \frac{x}{x + 1} = \frac{1}{2}$$
- **The basic trigonometric limit:** a geometric squeeze argument gave
  $$\lim_{x \to 0} \frac{\sin x}{x} = 1$$

Neither trick touches (1): there is no common factor to cancel between $\ln x$ and $x - 1$, and no geometric picture at hand. What we need is a *systematic* method, and that is l'Hospital's Rule.

### The other quotient form: $\infty/\infty$

A second awkward limit appears when you hunt for a horizontal asymptote of the same $F$:

$$\lim_{x \to \infty} \frac{\ln x}{x - 1} \tag{2}$$

Now both numerator and denominator grow without bound. Think of it as a tug of war. If the numerator "wins" (grows much faster), the quotient goes to $\infty$; if the denominator wins, the quotient goes to $0$; if they grow at comparable rates, the quotient settles at some finite positive number.

> **Definition (indeterminate form of type $\tfrac{\infty}{\infty}$).** A limit $\displaystyle \lim_{x \to a} \frac{f(x)}{g(x)}$ in which $f(x) \to \infty$ (or $-\infty$) **and** $g(x) \to \infty$ (or $-\infty$) is called an *indeterminate form of type* $\tfrac{\infty}{\infty}$. It may or may not exist.

Section 2.6 handled this form for rational functions by dividing top and bottom by the highest power of $x$ in the denominator:

$$\lim_{x \to \infty} \frac{x^2 - 1}{2x^2 + 1} = \lim_{x \to \infty} \frac{1 - \dfrac{1}{x^2}}{2 + \dfrac{1}{x^2}} = \frac{1 - 0}{2 + 0} = \frac{1}{2}$$

That trick fails for (2) because $\ln x$ is not a power of $x$. L'Hospital's Rule covers this form as well.

---

## L'Hospital's Rule

> **L'Hospital's Rule.** Suppose $f$ and $g$ are differentiable and $g'(x) \neq 0$ on an open interval $I$ that contains $a$ (except possibly at $a$ itself). Suppose that
> $$\lim_{x \to a} f(x) = 0 \quad\text{and}\quad \lim_{x \to a} g(x) = 0$$
> or that
> $$\lim_{x \to a} f(x) = \pm\infty \quad\text{and}\quad \lim_{x \to a} g(x) = \pm\infty$$
> (in other words, the limit is an indeterminate form of type $\tfrac{0}{0}$ or $\tfrac{\infty}{\infty}$). Then
> $$\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}$$
> provided the limit on the right side exists (or is $\infty$ or $-\infty$).

Reading the symbols: $f$ and $g$ are the numerator and denominator; $f'$ and $g'$ are their derivatives; $a$ is the point approached; $I$ is a small open interval around $a$ on which the hypotheses hold.

**History in one paragraph.** The rule is named after the Marquis de l'Hospital (1661–1704), a French nobleman, but it was discovered by the Swiss mathematician John (Johann) Bernoulli (1667–1748), whom the Marquis paid for his mathematical results. You will also see the spelling *l'Hôpital*; the Marquis himself wrote *l'Hospital*, the usual 17th-century spelling. Exercise 77 reproduces the example the Marquis used to show off his rule, and the project after this section gives more history.

Three things in the statement deserve emphasis before you use it:

1. **The rule is conditional.** It says "*if* the limit of $f'/g'$ exists (or is $\pm\infty$), *then* it equals the limit of $f/g$." If $f'/g'$ oscillates with no limit, the rule says nothing at all; the original limit might still exist (Exercise 71 is a cousin of this situation).
2. **It needs the indeterminate form.** Apply it to anything else and it gives garbage (Example 5).
3. **You differentiate top and bottom separately.** $f'/g'$ is *not* $(f/g)'$. No Quotient Rule anywhere.

> **Note 1.** L'Hospital's Rule says the limit of a quotient of functions equals the limit of the quotient of their derivatives, *provided the stated conditions hold*. It is especially important to check the conditions on the limits of $f$ and $g$ before applying the rule.

> **Note 2.** The rule is equally valid for one-sided limits and for limits at infinity or negative infinity: "$x \to a$" may be replaced by any of $x \to a^+$, $x \to a^-$, $x \to \infty$, or $x \to -\infty$.

> **Note 3 (why the rule is true, in a special case).** Suppose $f(a) = g(a) = 0$, $f'$ and $g'$ are continuous, and $g'(a) \neq 0$. Using the alternative form of the derivative, $f'(a) = \lim_{x \to a} \dfrac{f(x) - f(a)}{x - a}$,
> $$\lim_{x \to a} \frac{f'(x)}{g'(x)} = \frac{f'(a)}{g'(a)} = \frac{\displaystyle\lim_{x \to a} \frac{f(x) - f(a)}{x - a}}{\displaystyle\lim_{x \to a} \frac{g(x) - g(a)}{x - a}} = \lim_{x \to a} \frac{\dfrac{f(x) - f(a)}{x - a}}{\dfrac{g(x) - g(a)}{x - a}} = \lim_{x \to a} \frac{f(x) - f(a)}{g(x) - g(a)} = \lim_{x \to a} \frac{f(x)}{g(x)}$$
> The first equality uses continuity of $f'$ and $g'$; the second is the definition of the derivative; the third is the Quotient Law (legal because the bottom limit $g'(a) \neq 0$); the fourth cancels $x - a$; the last uses $f(a) = g(a) = 0$. The general version (no continuity of derivatives, $\infty/\infty$, $a = \pm\infty$) is harder; its proof, via Cauchy's Mean Value Theorem, is in Appendix F.

Note 3 is really just linear approximation in disguise. Near $a$, $f(x) \approx f'(a)(x - a)$ and $g(x) \approx g'(a)(x - a)$, so the ratio is about $f'(a)/g'(a)$. Figure 1 makes that picture concrete.

> **Figure 1 — Why the rule is plausible.** Top: two differentiable functions $f$ and $g$ that both pass through $(a, 0)$, so $f(x) \to 0$ and $g(x) \to 0$ as $x \to a$. If you zoom in toward $(a, 0)$, both graphs start to look like straight lines. Bottom: the idealized case where the functions really are linear, $y = m_1(x - a)$ and $y = m_2(x - a)$; their ratio is $\dfrac{m_1(x - a)}{m_2(x - a)} = \dfrac{m_1}{m_2}$, which is exactly the ratio of their derivatives. (Drawn here with $a = 1$; $m_1$ and $m_2$ are the slopes of the two lines.)

```plot
{ "title": "Figure 1 (top) — f and g both vanish at x = a", "width": 460, "height": 280, "xRange": [-0.5, 3], "yRange": [-1.5, 2.5],
  "curves": [{"fn": "1.3*(x-1) + 0.35*(x-1)^2", "color": "#24603a", "label": "f"},
             {"fn": "0.6*sin(x-1) - 0.25*(x-1)^2 + 0.1*(x-1)^3", "color": "#1f6fb2", "label": "g"}],
  "points": [{"x": 1, "y": 0, "label": "a"}],
  "annotations": [{"x": 2.6, "y": 2.3, "text": "f", "color": "#24603a"}, {"x": 2.7, "y": 0.1, "text": "g", "color": "#1f6fb2"}] }
```

```plot
{ "title": "Figure 1 (bottom) — the linear case: ratio m₁/m₂", "width": 460, "height": 280, "xRange": [-0.5, 3], "yRange": [-1.5, 2.5],
  "curves": [{"fn": "1.3*(x-1)", "color": "#24603a"}, {"fn": "0.6*(x-1)", "color": "#1f6fb2"}],
  "points": [{"x": 1, "y": 0, "label": "a"}],
  "annotations": [{"x": 2.2, "y": 2.2, "text": "y = m₁(x − a)", "color": "#24603a"}, {"x": 2.3, "y": 0.5, "text": "y = m₂(x − a)", "color": "#1f6fb2"}] }
```

**Where this goes later.** L'Hospital's Rule is the workhorse behind growth-rate comparisons ("exponentials beat powers, powers beat logs", Exercises 69–70), which you will lean on constantly in Chapter 11 when testing series for convergence, and in probability when you check that tails such as $x^n e^{-x}$ vanish so that moments of an exponential or gamma distribution are finite. In Section 11.10 you will see it from another angle: Taylor series make most $\tfrac{0}{0}$ limits transparent.

---

### Example 1 — The limit that opened the section

Find $\displaystyle \lim_{x \to 1} \frac{\ln x}{x - 1}$.

*Solution.* First verify the form. As $x \to 1$,
$$\lim_{x \to 1} \ln x = \ln 1 = 0 \qquad\text{and}\qquad \lim_{x \to 1}(x - 1) = 0$$
so the limit is of type $\tfrac{0}{0}$ and l'Hospital's Rule applies. Differentiate numerator and denominator separately:
$$\lim_{x \to 1} \frac{\ln x}{x - 1} = \lim_{x \to 1} \frac{\dfrac{d}{dx}(\ln x)}{\dfrac{d}{dx}(x - 1)} = \lim_{x \to 1} \frac{1/x}{1} = \lim_{x \to 1} \frac{1}{x} = 1$$

So $F(x) = \ln x/(x-1)$ has a removable discontinuity at $1$, and defining $F(1) = 1$ makes it continuous. Notice what the answer *means*: $\ln x/(x - 1)$ is the slope of the secant line of $\ln$ from $1$ to $x$, so its limit is $(\ln)'(1) = 1$. Many $\tfrac{0}{0}$ limits are derivatives in disguise.

**Trap.** Stewart's margin warning is worth repeating: you differentiate the numerator and the denominator *separately*. You do **not** use the Quotient Rule.

### Example 2 — Exponential versus power

Calculate $\displaystyle \lim_{x \to \infty} \frac{e^x}{x^2}$.

*Solution.* Both $e^x \to \infty$ and $x^2 \to \infty$, so this is type $\tfrac{\infty}{\infty}$ and (by Note 2, which allows $x \to \infty$) the rule applies:
$$\lim_{x \to \infty} \frac{e^x}{x^2} = \lim_{x \to \infty} \frac{\dfrac{d}{dx}(e^x)}{\dfrac{d}{dx}(x^2)} = \lim_{x \to \infty} \frac{e^x}{2x}$$
The new limit is *still* of type $\tfrac{\infty}{\infty}$, since $e^x \to \infty$ and $2x \to \infty$. Nothing stops you applying the rule a second time:
$$\lim_{x \to \infty} \frac{e^x}{x^2} = \lim_{x \to \infty} \frac{e^x}{2x} = \lim_{x \to \infty} \frac{e^x}{2} = \infty$$

Each differentiation lowers the power of $x$ by one but leaves $e^x$ untouched, so the power always loses. That is the whole idea of Exercise 69: $e^x/x^n \to \infty$ for every positive integer $n$ ($n$ applications of the rule). This is also why exponential growth (compound interest, population models) eventually dwarfs any polynomial trend.

> **Figure 2 — $y = e^x/x^2$.** Viewing window $0 \le x \le 10$, $0 \le y \le 20$. The curve comes down from $+\infty$ near $x = 0$, reaches a minimum at $x = 2$ (value $e^2/4 \approx 1.85$), and then climbs steeply: by $x = 10$ it is past $200$, far off the top of the window.

```plot
{ "title": "Figure 2 — y = eˣ / x²", "width": 460, "height": 300, "xRange": [0, 10], "yRange": [0, 20],
  "curves": [{"fn": "exp(x)/(x*x)", "domain": [0.2, 10], "label": "y = eˣ/x²"}],
  "points": [{"x": 2, "y": 1.847, "label": "min at x = 2"}] }
```

### Example 3 — Logarithm versus a root

Calculate $\displaystyle \lim_{x \to \infty} \frac{\ln x}{\sqrt[3]{x}}$.

*Solution.* Since $\ln x \to \infty$ and $\sqrt[3]{x} \to \infty$ as $x \to \infty$, this is type $\tfrac{\infty}{\infty}$. Write $\sqrt[3]{x} = x^{1/3}$, whose derivative is $\tfrac{1}{3}x^{-2/3}$:
$$\lim_{x \to \infty} \frac{\ln x}{\sqrt[3]{x}} = \lim_{x \to \infty} \frac{1/x}{\tfrac{1}{3}x^{-2/3}}$$
The right side is now of type $\tfrac{0}{0}$. Instead of reaching for the rule again (which would only make things messier), **simplify**:
$$\frac{1/x}{\tfrac{1}{3}x^{-2/3}} = \frac{3x^{2/3}}{x} = \frac{3}{x^{1/3}} = \frac{3}{\sqrt[3]{x}}$$
so
$$\lim_{x \to \infty} \frac{\ln x}{\sqrt[3]{x}} = \lim_{x \to \infty} \frac{3}{\sqrt[3]{x}} = 0$$

The lesson: after each application, simplify algebraically before deciding whether another round is needed. Logs grow more slowly than *any* positive power of $x$ (Exercise 70), which is why, for instance, $\ln n$ factors are "almost constant" in algorithm running-time estimates.

> **Figure 3 — $y = \ln x / \sqrt[3]{x}$.** Viewing window $0 \le x \le 10{,}000$, $-1 \le y \le 2$. The curve rises quickly from very negative values near $0$, peaks at $x = e^3 \approx 20$ (value $3/e \approx 1.10$), and then decays very slowly toward $0$; at $x = 10{,}000$ it is still about $0.43$. The slow decay is exactly the slow growth of $\ln x$ compared with $x^{1/3}$.

```plot
{ "title": "Figure 3 — y = ln x / ∛x", "width": 460, "height": 300, "xRange": [0, 10000], "yRange": [-1, 2], "xStep": 2000,
  "curves": [{"fn": "log(x)/cbrt(x)", "domain": [0.5, 10000], "label": "y = ln x / ∛x"}] }
```

### Example 4 — Three rounds, with a shortcut

Find $\displaystyle \lim_{x \to 0} \frac{\tan x - x}{x^3}$. (This is the limit you were asked to guess numerically in Exercise 38 of Section 2.2.)

*Solution.* Both $\tan x - x \to 0$ and $x^3 \to 0$ as $x \to 0$, so the form is $\tfrac{0}{0}$:
$$\lim_{x \to 0} \frac{\tan x - x}{x^3} = \lim_{x \to 0} \frac{\sec^2 x - 1}{3x^2}$$
Since $\sec^2 0 = 1$, the new limit is still $\tfrac{0}{0}$. Apply the rule again (by the Chain Rule, $\frac{d}{dx}\sec^2 x = 2\sec x \cdot \sec x \tan x = 2\sec^2 x \tan x$):
$$\lim_{x \to 0} \frac{\sec^2 x - 1}{3x^2} = \lim_{x \to 0} \frac{2\sec^2 x \tan x}{6x}$$
This is $\tfrac{0}{0}$ once more, but rather than differentiate a product, notice that the factor $\sec^2 x$ has a harmless limit, $1$. Pull it out with the Product Law:
$$\lim_{x \to 0} \frac{2\sec^2 x \tan x}{6x} = \frac{1}{3} \lim_{x \to 0} \sec^2 x \cdot \lim_{x \to 0} \frac{\tan x}{x} = \frac{1}{3}\lim_{x \to 0} \frac{\tan x}{x}$$
The last limit is $1$: either use the rule a third time ($\sec^2 x / 1 \to 1$), or write $\tan x / x = \dfrac{\sin x}{x}\cdot\dfrac{1}{\cos x} \to 1 \cdot 1$. All together:
$$\lim_{x \to 0} \frac{\tan x - x}{x^3} = \lim_{x \to 0} \frac{\sec^2 x - 1}{3x^2} = \lim_{x \to 0} \frac{2\sec^2 x \tan x}{6x} = \frac{1}{3}\lim_{x \to 0} \frac{\tan x}{x} = \frac{1}{3}\lim_{x \to 0}\frac{\sec^2 x}{1} = \frac{1}{3}$$

**Technique to keep.** Whenever a factor in an indeterminate quotient has a *nonzero finite* limit, split it off and evaluate it directly. This keeps derivatives from snowballing. (Preview of Section 11.10: $\tan x = x + \tfrac{1}{3}x^3 + \cdots$, which makes the answer $\tfrac13$ visible at a glance.)

> **Figure 4 — $y = (\tan x - x)/x^3$.** Viewing window $-1 \le x \le 1$, $0 \le y \le 1$. The graph is a shallow U symmetric about the $y$-axis, with its lowest point approaching $(0, \tfrac13)$, a visual check of Example 4. The function is undefined at $x = 0$ (open circle). Stewart adds a caution: if you zoom in too far, a calculator plot becomes inaccurate, because $\tan x$ and $x$ are so nearly equal for tiny $x$ that subtracting them loses all significant digits (Exercise 38(d) in Section 2.2).

```plot
{ "title": "Figure 4 — y = (tan x − x)/x³", "width": 460, "height": 300, "xRange": [-1, 1], "yRange": [0, 1], "xStep": 0.5, "yStep": 0.2,
  "curves": [{"fn": "(tan(x) - x)/(x*x*x)", "domain": [-1, -0.01]}, {"fn": "(tan(x) - x)/(x*x*x)", "domain": [0.01, 1]}],
  "points": [{"x": 0, "y": 0.3333, "style": "open", "label": "(0, 1/3)"}] }
```

### Example 5 — When the rule does NOT apply

Find $\displaystyle \lim_{x \to \pi^-} \frac{\sin x}{1 - \cos x}$.

*Solution.* Suppose you charge ahead with l'Hospital's Rule:
$$\lim_{x \to \pi^-} \frac{\sin x}{1 - \cos x} \;\overset{?}{=}\; \lim_{x \to \pi^-} \frac{\cos x}{\sin x} = -\infty \qquad \textbf{(wrong!)}$$
This is wrong. The numerator does go to $0$ ($\sin \pi = 0$), but the denominator goes to $1 - \cos\pi = 1 - (-1) = 2$, not $0$. The limit is not an indeterminate form, so the rule's hypotheses fail.

In fact the function is continuous at $\pi$ with a nonzero denominator there, so you simply substitute:
$$\lim_{x \to \pi^-} \frac{\sin x}{1 - \cos x} = \frac{\sin \pi}{1 - \cos \pi} = \frac{0}{1 - (-1)} = 0$$

**Moral.** Using the rule without thinking can produce a confident wrong answer. And even when the rule *does* apply, it is not always the best tool: limits like those in Examples 3 and 5 of Section 2.3, Example 3 of Section 2.6, and the two limits at the start of this section are quicker by algebra. Before reaching for l'Hospital, always ask (i) is this actually $\tfrac00$ or $\tfrac\infty\infty$? and (ii) is there an easier way (substitution, factoring, a known limit)?

---

*End of Unit 1 of Section 4.4. Unit 2 covers the other indeterminate forms (products $0\cdot\infty$, differences $\infty - \infty$, and powers $0^0$, $\infty^0$, $1^\infty$) with Examples 6–9.*
