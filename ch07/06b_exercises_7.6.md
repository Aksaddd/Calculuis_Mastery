# Section 7.6 — Exercises

*Covers pp. 493–494 of the book (PDF pp. 521–522). Full set: Exercises 1–48, plus the Discovery Project "Patterns in Integrals". Stewart groups them by tool (named table entry, the full table, applications, verifying formulas, CAS); I preserve his groupings and numbering exactly.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

The Table of Integrals is on Reference Pages 6–10 at the back of the book.

---

## Use a named table entry (Exercises 1–4)

**1–4.** Evaluate the integral using the indicated entry in the Table of Integrals on the Reference Pages.

**1.** $\displaystyle\int \frac{\sqrt{7 - 2x^2}}{x^2}\,dx$; entry 33

**2.** $\displaystyle\int \frac{3x}{\sqrt{3 - 2x}}\,dx$; entry 55

**3.** $\displaystyle\int \sec^3(\pi x)\,dx$; entry 71

**4.** $\displaystyle\int e^{2\theta}\sin 3\theta\,d\theta$; entry 98

---

## Use the Table of Integrals (Exercises 5–30)

**5–30.** Evaluate the integral using the Table of Integrals on Reference Pages 6–10.

**5.** $\displaystyle\int_0^1 2x\cos^{-1}x\,dx$

**6.** $\displaystyle\int_2^3 \frac{1}{x^2\sqrt{4x^2 - 7}}\,dx$

**7.** $\displaystyle\int \tan^3(\pi x)\,dx$

**8.** $\displaystyle\int \frac{\ln\left(1 + \sqrt x\right)}{\sqrt x}\,dx$

**9.** $\displaystyle\int \frac{dx}{x^2\sqrt{4x^2 + 9}}$

**10.** `[HINT]` $\displaystyle\int \frac{\sqrt{2y^2 - 3}}{y^2}\,dy$

**11.** $\displaystyle\int_{-1}^0 t^2e^{-t}\,dt$

**12.** $\displaystyle\int x^2\,\text{csch}(x^3 + 1)\,dx$

**13.** $\displaystyle\int \frac{\tan^3(1/z)}{z^2}\,dz$

**14.** $\displaystyle\int \sin^{-1}\sqrt x\,dx$

**15.** $\displaystyle\int e^{2x}\arctan(e^x)\,dx$

**16.** $\displaystyle\int x\sin(x^2)\cos(3x^2)\,dx$

**17.** `[HINT]` $\displaystyle\int y\sqrt{6 + 4y - 4y^2}\,dy$

**18.** $\displaystyle\int \frac{dx}{2x^3 - 3x^2}$

**19.** `[HINT]` $\displaystyle\int \sin^2x\cos x\,\ln(\sin x)\,dx$

**20.** $\displaystyle\int \frac{\sin 2\theta}{\sqrt{5 - \sin\theta}}\,d\theta$

**21.** $\displaystyle\int \frac{e^x}{3 - e^{2x}}\,dx$

**22.** $\displaystyle\int_0^2 x^3\sqrt{4x^2 - x^4}\,dx$

**23.** $\displaystyle\int \sec^5x\,dx$

**24.** $\displaystyle\int \sin^6 2x\,dx$

**25.** $\displaystyle\int \frac{\sqrt{4 + (\ln x)^2}}{x}\,dx$

**26.** `[HINT]` $\displaystyle\int_0^1 x^4e^{-x}\,dx$

**27.** `[HINT]` $\displaystyle\int \sqrt{e^{2x} - 1}\,dx$

**28.** $\displaystyle\int e^t\sin(\alpha t - 3)\,dt$

**29.** `[HINT]` $\displaystyle\int \frac{x^4\,dx}{\sqrt{x^{10} - 2}}$

**30.** $\displaystyle\int \frac{\sec^2\theta\,\tan^2\theta}{\sqrt{9 - \tan^2\theta}}\,d\theta$

---

## Volumes (Exercises 31–32)

**31.** The region under the curve $y = x\sqrt{4 - x^2}$, $0 \le x \le 2$, is rotated about the $y$-axis. Find the volume of the solid obtained.

```plot
{ "title": "Exercise 31 — region under y = x√(4 − x²), 0 ≤ x ≤ 2", "width": 460, "height": 300,
  "xRange": [-0.5, 2.5], "yRange": [-0.3, 2.4], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"fn": "x*sqrt(4 - x*x)", "domain": [0, 2], "label": "y = x√(4 − x²)"}],
  "fills": [{"fn": "x*sqrt(4 - x*x)", "domain": [0, 2]}],
  "points": [{"x": 1.4142, "y": 2, "label": "max (√2, 2)"}] }
```

**32.** The region under $y = \tan^2x$ from $0$ to $\pi/4$ is rotated about the $x$-axis. Find the volume of the resulting solid.

```plot
{ "title": "Exercise 32 — region under y = tan²x, 0 ≤ x ≤ π/4", "width": 460, "height": 300,
  "xRange": [-0.2, 1.2], "yRange": [-0.2, 1.3], "xStep": 0.2, "yStep": 0.25,
  "curves": [{"fn": "tan(x)^2", "domain": [0, 1.1], "label": "y = tan²x"}],
  "fills": [{"fn": "tan(x)^2", "domain": [0, 0.7854]}],
  "lines": [{"type": "vertical", "x": 0.7854, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0.7854, "y": 1, "label": "(π/4, 1)"}] }
```

---

## Verifying table formulas (Exercises 33–34)

**33.** `[HINT]` Verify Formula 53 in the Table of Integrals (a) by differentiation and (b) by using the substitution $t = a + bu$.

**34.** Verify Formula 31 (a) by differentiation and (b) by substituting $u = a\sin\theta$.

---

## Compare a CAS with the table (Exercises 35–42)

**35–42.** `[CAS]` Evaluate the integral with a computer algebra system, and compare its answer with the result of using tables. If the two answers differ, show that they are equivalent.

**35.** `[CAS]` $\displaystyle\int \sec^4x\,dx$

**36.** `[CAS]` $\displaystyle\int \csc^5x\,dx$

**37.** `[CAS]` $\displaystyle\int x^2\sqrt{x^2 + 4}\,dx$

**38.** `[CAS]` $\displaystyle\int \frac{dx}{e^x(3e^x + 2)}$

**39.** `[CAS]` $\displaystyle\int x\sqrt{1 + 2x}\,dx$

**40.** `[CAS]` $\displaystyle\int \sin^4x\,dx$

**41.** `[CAS]` $\displaystyle\int \tan^5x\,dx$

**42.** `[CAS]` $\displaystyle\int \frac{1}{\sqrt{1 + \sqrt[3]{x}}}\,dx$

---

## Domains and helping the machine (Exercises 43–44)

**43.** `[CAS]` (a) Use the table of integrals to evaluate $F(x) = \int f(x)\,dx$, where
$$f(x) = \frac{1}{x\sqrt{1 - x^2}}$$
What are the domains of $f$ and $F$?
(b) Evaluate $F(x)$ with a CAS. What is the domain of the function $F$ the CAS produces? Is there a discrepancy between this domain and the domain of the $F$ you found in part (a)?

```plot
{ "title": "Exercise 43 — y = 1/(x√(1 − x²)) on its domain", "width": 460, "height": 300,
  "xRange": [-1.2, 1.2], "yRange": [-12, 12], "xStep": 0.5, "yStep": 4,
  "curves": [{"fn": "1/(x*sqrt(1 - x*x))", "domain": [-0.995, -0.04]}, {"fn": "1/(x*sqrt(1 - x*x))", "domain": [0.04, 0.995]}],
  "lines": [{"type": "vertical", "x": -1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}] }
```

**44.** `[CAS]` A computer algebra system sometimes needs human help. Try to evaluate
$$\int (1 + \ln x)\sqrt{1 + (x\ln x)^2}\,dx$$
with a CAS. If it returns no answer, make a substitution that turns the integral into one the CAS *can* evaluate.

---

## Antiderivatives with F(0) = 0 (Exercises 45–48)

**45–48.** `[CAS]` Use a CAS to find an antiderivative $F$ of $f$ with $F(0) = 0$. Graph $f$ and $F$, and locate approximately the $x$-coordinates of the extreme points and inflection points of $F$.

**45.** `[CAS]` $f(x) = \dfrac{x^2 - 1}{x^4 + x^2 + 1}$

```plot
{ "title": "Exercise 45 — f(x) = (x² − 1)/(x⁴ + x² + 1)", "width": 460, "height": 280,
  "xRange": [-5, 5], "yRange": [-1.2, 0.6], "xStep": 1, "yStep": 0.2,
  "curves": [{"fn": "(x*x - 1)/(x^4 + x*x + 1)", "label": "y = f(x)"}] }
```

**46.** `[CAS]` $f(x) = xe^{-x}\sin x$, $\;-5 \le x \le 5$

```plot
{ "title": "Exercise 46 — f(x) = x e^(−x) sin x, −5 ≤ x ≤ 5", "width": 460, "height": 300,
  "xRange": [-5, 5], "yRange": [-750, 100], "xStep": 1, "yStep": 100,
  "curves": [{"fn": "x*exp(-x)*sin(x)", "domain": [-5, 5], "label": "y = f(x)"}] }
```

**47.** `[CAS]` $f(x) = \sin^4x\cos^6x$, $\;0 \le x \le \pi$

```plot
{ "title": "Exercise 47 — f(x) = sin⁴x cos⁶x, 0 ≤ x ≤ π", "width": 460, "height": 280,
  "xRange": [0, 3.1416], "yRange": [0, 0.05], "xStep": 0.5, "yStep": 0.01,
  "curves": [{"fn": "sin(x)^4*cos(x)^6", "label": "y = f(x)"}] }
```

**48.** `[CAS]` $f(x) = \dfrac{x^3 - x}{x^6 + 1}$

```plot
{ "title": "Exercise 48 — f(x) = (x³ − x)/(x⁶ + 1)", "width": 460, "height": 280,
  "xRange": [-3, 3], "yRange": [-0.5, 0.5], "xStep": 1, "yStep": 0.25,
  "curves": [{"fn": "(x^3 - x)/(x^6 + 1)", "label": "y = f(x)"}] }
```

---

## Discovery Project — Patterns in Integrals `[CAS]`

The project uses a CAS to integrate several members of a family of functions, look for the pattern, guess a general formula, and then prove it by hand.

**Problem 1.** (a) With a CAS, evaluate
(i) $\displaystyle\int \frac{1}{(x + 2)(x + 3)}\,dx$ (ii) $\displaystyle\int \frac{1}{(x + 1)(x + 5)}\,dx$ (iii) $\displaystyle\int \frac{1}{(x + 2)(x - 5)}\,dx$ (iv) $\displaystyle\int \frac{1}{(x + 2)^2}\,dx$
(b) From the pattern, guess $\displaystyle\int \frac{1}{(x + a)(x + b)}\,dx$ when $a \ne b$. What happens when $a = b$?
(c) Check the guess with the CAS, then prove it with partial fractions.

**Problem 2.** (a) With a CAS, evaluate
(i) $\displaystyle\int \sin x\cos 2x\,dx$ (ii) $\displaystyle\int \sin 3x\cos 7x\,dx$ (iii) $\displaystyle\int \sin 8x\cos 3x\,dx$
(b) From the pattern, guess $\displaystyle\int \sin ax\cos bx\,dx$.
(c) Check with the CAS, then prove it by the methods of Section 7.2. For which $a$ and $b$ is the formula valid?

**Problem 3.** (a) With a CAS, evaluate
(i) $\int \ln x\,dx$ (ii) $\int x\ln x\,dx$ (iii) $\int x^2\ln x\,dx$ (iv) $\int x^3\ln x\,dx$ (v) $\int x^7\ln x\,dx$
(b) From the pattern, guess $\displaystyle\int x^n\ln x\,dx$.
(c) Prove the conjecture by integration by parts. For which $n$ is it valid?

**Problem 4.** (a) With a CAS, evaluate
(i) $\int xe^x\,dx$ (ii) $\int x^2e^x\,dx$ (iii) $\int x^3e^x\,dx$ (iv) $\int x^4e^x\,dx$ (v) $\int x^5e^x\,dx$
(b) From the pattern, guess $\int x^6e^x\,dx$, then check it with the CAS.
(c) From (a) and (b), conjecture a formula for $\displaystyle\int x^ne^x\,dx$ when $n$ is a positive integer.
(d) Prove the conjecture by mathematical induction.

*Strategy note.* In every problem, write each CAS answer in a common layout before comparing (for Problem 1, as a single logarithm of a quotient; for Problem 4, as $e^x$ times a polynomial) — patterns jump out only when the forms line up. Remember the CAS omits $+\,C$ and absolute values.

---

## Study guide

- **Must-do table practice:** 2 (substitution hidden inside a named entry), 9, 17 (complete the square first, as in Example 4), 19 and 25 (a substitution reveals a table form), 27, 29 (spot $u = x^5$). These train the "prepare, then match" skill that is the whole point of the section.
- **Reduction formulas:** 23, 24, 26 — repeated use of one entry, as in Example 3.
- **Applications:** 31 and 32 connect tables to the volume methods of Chapter 6; do one of them fully.
- **Understanding the formulas:** 33 or 34 — verifying a table entry two ways shows that tables are just precomputed substitutions and integration by parts.
- **CAS literacy:** 43 is the most important CAS exercise: it is about the *domain* of a machine answer (missing absolute values), exactly the warning from the warm-up before Example 5. 44 shows when a human substitution rescues the machine. Among 35–42, do at least one where the CAS and table answers differ (36 or 41 are good) and prove equivalence.
- **Discovery Project:** Problems 3 and 4 give formulas you will reuse (moments of exponential distributions in probability are integrals of $x^ne^{-x}$).
