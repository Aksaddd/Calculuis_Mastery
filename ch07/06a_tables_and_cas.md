# Section 7.6 — Integration Using Tables and Computer Algebra Systems

*Covers pp. 489–493 of the book (PDF pp. 517–521). How to make an integral match an entry in a table of integrals, and how to read (and distrust, when necessary) the answer a computer algebra system gives you. Examples 1–7.*

---

The techniques of Sections 7.1–7.4 are the engine; this section is about the tools that sit on top of that engine. Stewart's opening caveat matters: tables and CAS programs only help with functions that *have* elementary antiderivatives. No table and no machine will hand you a closed form for $\int e^{x^2}\,dx$ or for the other non-elementary integrals listed at the end of Section 7.5, because no such formula exists.

## Tables of Integrals

A table of integrals is a catalogue of antiderivatives sorted by the *shape* of the integrand. The book's own table (120 entries, grouped by form) is on Reference Pages 6–10 at the back. Stewart points to two much larger references: the *CRC Standard Mathematical Tables and Formulae* (31st ed., Zwillinger, about 700 entries) and Gradshteyn and Ryzhik's *Table of Integrals, Series, and Products* (hundreds of pages of integrals).

The key practical point: your integral will rarely appear in a table exactly as written. The skill being tested is **pattern matching after preparation** — a substitution, completing the square, splitting a sum, or applying a reduction formula repeatedly until the pieces look like table entries.

In every table formula below, $u$ is the variable of integration, $a$ (and $b$) are constants (with $a > 0$ where a square root of $a^2$ appears), $n$ is a positive integer, and $C$ is the arbitrary constant of integration.

### Example 1 — A volume that needs a table

The region bounded by $y = \arctan x$, $y = 0$ and $x = 1$ is rotated about the $y$-axis. Find the volume of the solid.

*Solution.* With cylindrical shells (Section 6.3), a shell at position $x$ has radius $x$, height $\arctan x$ and thickness $dx$, so

$$V = \int_0^1 2\pi x \arctan x\,dx$$

In the table's section *Inverse Trigonometric Forms* we find Formula 92:

> **Formula 92.** $$\int u \tan^{-1}u\,du = \frac{u^2 + 1}{2}\tan^{-1}u - \frac{u}{2} + C$$

(Here $u$ is the variable and $C$ the constant of integration.) With $u = x$ it applies directly:

$$V = 2\pi\int_0^1 x\tan^{-1}x\,dx = 2\pi\left[\frac{x^2+1}{2}\tan^{-1}x - \frac{x}{2}\right]_0^1 = \pi\Big[(x^2+1)\tan^{-1}x - x\Big]_0^1$$

$$= \pi\,(2\tan^{-1}1 - 1) = \pi\left[2\left(\frac{\pi}{4}\right) - 1\right] = \frac{1}{2}\pi^2 - \pi$$

Commentary: you could also do this by parts ($u = \arctan x$, $dv = x\,dx$), and Formula 92 is exactly what that produces. The table simply saves you the algebra. A quick sanity check: $\tfrac12\pi^2 - \pi \approx 1.79$, and the solid sits inside a cylinder of radius 1 and height $\pi/4$, volume $\pi^2/4 \approx 2.47$, so the answer is plausible.

```plot
{ "title": "Example 1 — the region under y = arctan x on [0, 1] (rotated about the y-axis)", "width": 460, "height": 300,
  "xRange": [-1.3, 1.6], "yRange": [-0.2, 1.1], "xStep": 0.5, "yStep": 0.25,
  "curves": [{"fn": "atan(x)", "label": "y = arctan x"}],
  "fills": [{"fn": "atan(x)", "domain": [0, 1]}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 1, "y": 0.7854, "label": "(1, π/4)"}],
  "annotations": [{"x": -0.9, "y": 0.9, "text": "axis of rotation: x = 0"}] }
```

### Example 2 — Substitute first, then match

Use the Table of Integrals to find $\displaystyle\int \frac{x^2}{\sqrt{5 - 4x^2}}\,dx$.

*Solution.* The section of the table headed *Forms involving $\sqrt{a^2 - u^2}$* has as its closest entry Formula 34:

> **Formula 34.** $$\int \frac{u^2\,du}{\sqrt{a^2 - u^2}} = -\frac{u}{2}\sqrt{a^2 - u^2} + \frac{a^2}{2}\sin^{-1}\!\left(\frac{u}{a}\right) + C$$

Our integrand has $4x^2$, not $u^2$, so we make the coefficient disappear with $u = 2x$. Then $x = u/2$, $x^2 = u^2/4$ and $dx = du/2$:

$$\int \frac{x^2}{\sqrt{5 - 4x^2}}\,dx = \int \frac{(u/2)^2}{\sqrt{5 - u^2}}\,\frac{du}{2} = \frac{1}{8}\int \frac{u^2}{\sqrt{5 - u^2}}\,du$$

Now Formula 34 applies with $a^2 = 5$ (so $a = \sqrt5$):

$$\frac{1}{8}\int \frac{u^2}{\sqrt{5 - u^2}}\,du = \frac{1}{8}\left(-\frac{u}{2}\sqrt{5 - u^2} + \frac{5}{2}\sin^{-1}\frac{u}{\sqrt5}\right) + C$$

$$= -\frac{x}{8}\sqrt{5 - 4x^2} + \frac{5}{16}\sin^{-1}\!\left(\frac{2x}{\sqrt5}\right) + C$$

The trap here is forgetting the $\tfrac12$ from $dx = du/2$ or the $\tfrac14$ from $x^2 = u^2/4$; together they give the $\tfrac18$ in front. Back-substitute at the end: the answer must be in $x$.

### Example 3 — Reduction formulas, used twice

Use the Table of Integrals to find $\displaystyle\int x^3 \sin x\,dx$.

*Solution.* No entry in *Trigonometric Forms* has an explicit $u^3$ factor, but the reduction formula in entry 84, with $n = 3$, lowers the power:

> **Formula 84.** $$\int u^n \sin u\,du = -u^n\cos u + n\int u^{n-1}\cos u\,du$$

> **Formula 85.** $$\int u^n \cos u\,du = u^n\sin u - n\int u^{n-1}\sin u\,du$$

(In both, $n$ is a positive integer: each application lowers the power of $u$ by one and swaps sine and cosine.)

$$\int x^3 \sin x\,dx = -x^3\cos x + 3\int x^2\cos x\,dx$$

For the new integral use entry 85 with $n = 2$, and then entry 82, $\int u\sin u\,du = \sin u - u\cos u + C$:

$$\int x^2\cos x\,dx = x^2\sin x - 2\int x\sin x\,dx = x^2\sin x - 2(\sin x - x\cos x) + K$$

Combining,

$$\int x^3\sin x\,dx = -x^3\cos x + 3x^2\sin x + 6x\cos x - 6\sin x + C$$

where $C = 3K$. Reduction formulas are just integration by parts done once in general (Section 7.1); the table lets you skip re-deriving them. A useful habit: the signs in such answers follow a predictable pattern, and differentiating the result is a fast check (the $\cos$ and $\sin$ terms cancel in pairs, leaving $x^3\sin x$).

### Example 4 — Complete the square, then split

Use the Table of Integrals to find $\displaystyle\int x\sqrt{x^2 + 2x + 4}\,dx$.

*Solution.* The table has forms with $\sqrt{a^2 + x^2}$, $\sqrt{a^2 - x^2}$ and $\sqrt{x^2 - a^2}$, but none with a general quadratic $\sqrt{ax^2 + bx + c}$. So we complete the square:

$$x^2 + 2x + 4 = (x + 1)^2 + 3$$

Put $u = x + 1$ (so $x = u - 1$ and $dx = du$). The integrand now has the pattern $\sqrt{a^2 + u^2}$:

$$\int x\sqrt{x^2 + 2x + 4}\,dx = \int (u - 1)\sqrt{u^2 + 3}\,du = \int u\sqrt{u^2 + 3}\,du - \int \sqrt{u^2 + 3}\,du$$

The first integral needs no table: with $t = u^2 + 3$, $dt = 2u\,du$,

$$\int u\sqrt{u^2 + 3}\,du = \frac12\int \sqrt t\,dt = \frac12\cdot\frac23 t^{3/2} = \frac13(u^2 + 3)^{3/2}$$

For the second, use Formula 21 with $a = \sqrt3$:

> **Formula 21.** $$\int \sqrt{a^2 + u^2}\,du = \frac{u}{2}\sqrt{a^2 + u^2} + \frac{a^2}{2}\ln\!\left(u + \sqrt{a^2 + u^2}\right) + C$$

$$\int \sqrt{u^2 + 3}\,du = \frac{u}{2}\sqrt{u^2 + 3} + \frac32\ln\!\left(u + \sqrt{u^2 + 3}\right)$$

Thus, returning to $x$ (note $u^2 + 3 = x^2 + 2x + 4$):

$$\int x\sqrt{x^2 + 2x + 4}\,dx = \frac13(x^2 + 2x + 4)^{3/2} - \frac{x + 1}{2}\sqrt{x^2 + 2x + 4} - \frac32\ln\!\left(x + 1 + \sqrt{x^2 + 2x + 4}\right) + C$$

This is the canonical "table workflow": complete the square, shift, split into a substitution piece and a table piece. Keep the answer from this example in mind; Example 5 asks machines for the same integral.

---

## Computer Algebra Systems

Matching patterns is exactly what computers are good at, and a CAS can also carry out the substitutions that turn an integral into one of its stored forms. So it is no surprise that CAS programs are excellent integrators. That does not make hand integration obsolete: a hand computation sometimes produces a much more useful form of the answer, and you need hand skills to recognise when two very different-looking outputs are the same function.

**A simple warm-up.** By hand, with $u = 3x - 2$,

$$\int \frac{1}{3x - 2}\,dx = \frac13\ln|3x - 2| + C$$

whereas Derive, Mathematica and Maple all return

$$\frac13\ln(3x - 2)$$

Two things to notice:

- **No constant of integration.** A CAS returns *one particular* antiderivative, not the general one. You add the $+\,C$ yourself.
- **No absolute value.** The machine answer is correct only where $3x - 2 > 0$, that is, for $x > \tfrac23$. If your problem involves values of $x$ below $\tfrac23$, you must put the absolute value back.

These two omissions are the most common way a CAS answer misleads a student on an exam or in applied work (for instance, a definite integral across $x = \tfrac23$ is improper and the machine's formula silently gives nonsense there).

### Example 5 — Three machines, three forms, one function

Use a computer algebra system to find $\displaystyle\int x\sqrt{x^2 + 2x + 4}\,dx$.

*Solution.* Maple responds with

$$\frac13(x^2 + 2x + 4)^{3/2} - \frac14(2x + 2)\sqrt{x^2 + 2x + 4} - \frac32\,\text{arcsinh}\,\frac{\sqrt3}{3}(1 + x)$$

This looks different from Example 4, but it is equivalent. The first two terms match ($\tfrac14(2x+2) = \tfrac{x+1}{2}$). For the third, use the identity (Equation 3.11.3)

$$\text{arcsinh}\,x = \ln\!\left(x + \sqrt{x^2 + 1}\right)$$

Then

$$\text{arcsinh}\,\frac{\sqrt3}{3}(1 + x) = \ln\!\left[\frac{\sqrt3}{3}(1 + x) + \sqrt{\tfrac13(1 + x)^2 + 1}\,\right] = \ln\!\left[\frac{1}{\sqrt3}\left(1 + x + \sqrt{(1 + x)^2 + 3}\right)\right]$$

$$= \ln\frac{1}{\sqrt3} + \ln\!\left(x + 1 + \sqrt{x^2 + 2x + 4}\right)$$

The extra term $-\tfrac32\ln(1/\sqrt3)$ is a constant, so it is absorbed into the constant of integration. Maple's answer and ours differ by a constant: both are antiderivatives of the same function.

Mathematica gives

$$\left(\frac56 + \frac{x}{6} + \frac{x^2}{3}\right)\sqrt{x^2 + 2x + 4} - \frac32\,\text{arcsinh}\!\left(\frac{1 + x}{\sqrt3}\right)$$

It has combined the first two terms of Example 4 (and of Maple's answer) into one by factoring out $\sqrt{x^2 + 2x + 4}$: indeed $\tfrac13(x^2+2x+4) - \tfrac12(x+1) = \tfrac16(2x^2 + x + 5)$.

Derive gives

$$\frac16\sqrt{x^2 + 2x + 4}\,(2x^2 + x + 5) - \frac32\ln\!\left(\sqrt{x^2 + 2x + 4} + x + 1\right)$$

Its first term is Mathematica's first term, and its second term is identical to the last term of Example 4.

The lesson: when two antiderivatives disagree, the right test is not "do they look alike" but "is their difference constant?" Differentiating both, or plugging in two values of $x$ and comparing differences, settles it.

### Example 6 — The machine expands; you should not

Use a CAS to evaluate $\displaystyle\int x(x^2 + 5)^8\,dx$.

*Solution.* Maple and Mathematica give the same answer:

$$\frac{1}{18}x^{18} + \frac52 x^{16} + 50x^{14} + \frac{1750}{3}x^{12} + 4375x^{10} + 21875x^8 + \frac{218750}{3}x^6 + 156250x^4 + \frac{390625}{2}x^2$$

Clearly both systems expanded $(x^2 + 5)^8$ by the Binomial Theorem and integrated term by term. By hand, the substitution $u = x^2 + 5$ ($du = 2x\,dx$) gives at once (Derive and the TI-89/92 also give this answer)

$$\int x(x^2 + 5)^8\,dx = \frac{1}{18}(x^2 + 5)^9 + C$$

For most purposes this compact form is far more convenient. The two answers differ by the constant $5^9/18$ (the term the expanded form "loses" because it has no constant term), which is again absorbed into $C$.

### Example 7 — Trigonometric answers in disguise

Use a CAS to find $\displaystyle\int \sin^5x\cos^2x\,dx$.

*Solution.* In Example 2 of Section 7.2 we found

$$\int \sin^5x\cos^2x\,dx = -\frac13\cos^3x + \frac25\cos^5x - \frac17\cos^7x + C \qquad (1)$$

Derive and Maple report

$$-\frac17\sin^4x\cos^3x - \frac{4}{35}\sin^2x\cos^3x - \frac{8}{105}\cos^3x$$

whereas Mathematica produces

$$-\frac{5}{64}\cos x - \frac{1}{192}\cos 3x + \frac{3}{320}\cos 5x - \frac{1}{448}\cos 7x$$

We expect trigonometric identities to show that all three are equivalent, and indeed, asked to simplify with trigonometric identities, Derive, Maple and Mathematica all end up at the form of Equation 1.

You can check the Derive/Maple form yourself: replace $\sin^2x$ by $1 - \cos^2x$ and $\sin^4x$ by $(1 - \cos^2x)^2$ and collect powers of $\cos x$; the coefficients of $\cos^3x$, $\cos^5x$ and $\cos^7x$ come out as $-\tfrac13$, $\tfrac25$ and $-\tfrac17$ (here the difference is exactly zero, not just a constant). Mathematica's version is what you get from the power-reduction and product-to-sum formulas, the form most useful for Fourier analysis (Chapter 11 and beyond).

**Takeaways for practice.**

- Tables: prepare the integrand (substitute, complete the square, split) until each piece matches an entry; carry every constant factor from the substitution.
- CAS output: add $+\,C$, restore absolute values where the domain needs them, and test equivalence by checking that differences are constant.
- Hand methods still win on form: $\tfrac{1}{18}(x^2+5)^9$ beats a nine-term polynomial.

---

*End of the exposition for Section 7.6. The next unit gives Exercises 1–48 and the Discovery Project "Patterns in Integrals".*
