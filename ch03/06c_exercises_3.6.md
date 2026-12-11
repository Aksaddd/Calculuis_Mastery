# Section 3.6 — Exercises

*Covers p. 220 of the book (PDF p. 248). Full set: Exercises 1–54. Stewart groups them by instruction; I preserve his groupings and numbering exactly, and add a short note after each group on the move that unlocks it. No exercise in this section has a printed graph.*

*Legend:*
- `[HINT]` — exercise number boxed in color; homework hint available.
- `[GRAPH]` — graphing-calculator icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Why $\ln$ and not $\log_a$? (Exercise 1)

**1.** Explain why the natural logarithmic function $y = \ln x$ is used much more frequently in calculus than the other logarithmic functions $y = \log_a x$.

**What a good answer contains.** Compare Formulas 1 and 2: $\frac{d}{dx}\log_a x = \frac{1}{x\ln a}$ carries the factor $\frac{1}{\ln a}$, which is $1$ exactly when $a = e$. Mention also the companion fact $(e^x)' = e^x$, and that every $\log_a x$ is just a constant multiple of $\ln x$ ($\log_a x = \ln x/\ln a$), so nothing is lost by working with $\ln$ alone.

---

## Differentiate the function (Exercises 2–22)

**2–22.** Differentiate the function.

**2.** $f(x) = \ln(x^2 + 10)$

**3.** $f(x) = \sin(\ln x)$

**4.** $f(x) = \ln(\sin^2 x)$

**5.** $f(x) = \log_2(1 - 3x)$

**6.** $f(x) = \log_5(xe^x)$

**7.** $f(x) = \sqrt[5]{\ln x}$

**8.** $f(x) = \ln\sqrt[5]{x}$

**9.** $f(x) = \sin x\,\ln(5x)$

**10.** $f(t) = \dfrac{1 + \ln t}{1 - \ln t}$

**11.** $F(t) = \ln\dfrac{(2t + 1)^3}{(3t - 1)^4}$

**12.** $h(x) = \ln\left(x + \sqrt{x^2 - 1}\right)$

**13.** $g(x) = \ln\left(x\sqrt{x^2 - 1}\right)$

**14.** $F(y) = y\ln(1 + e^y)$

**15.** $f(u) = \dfrac{\ln u}{1 + \ln(2u)}$

**16.** $y = \dfrac{1}{\ln x}$

**17.** $y = \ln\left|2 - x - 5x^2\right|$

**18.** $H(z) = \ln\sqrt{\dfrac{a^2 - z^2}{a^2 + z^2}}$

**19.** `[HINT]` $y = \ln(e^{-x} + xe^{-x})$

**20.** $y = [\ln(1 + e^x)]^2$

**21.** $y = 2x\log_{10}\sqrt{x}$

**22.** $y = \log_2(e^{-x}\cos\pi x)$

**The decision to make first: expand or not?** Whenever the argument of a logarithm is a product, quotient, power or root, expand with the log laws before differentiating (Example 5, Solution 2). That turns 4 into $2\ln(\sin x)$ (watch the domain: $\ln(\sin^2 x) = 2\ln|\sin x|$), 6 into $\log_5 x + x\log_5 e$, 8 into $\tfrac15\ln x$, 11 into $3\ln(2t+1) - 4\ln(3t-1)$, 13 into $\ln x + \tfrac12\ln(x^2-1)$, 18 into $\tfrac12\ln(a^2 - z^2) - \tfrac12\ln(a^2 + z^2)$, 19 into $-x + \ln(1 + x)$, 21 into $x\log_{10}x$, and 22 into $\log_2$ of a product. **Where the $\ln$ is the inner function** (3, 7, 10, 15, 16, 20), use the outer rule first and $\frac{d}{dx}\ln x = \frac1x$ as the inner derivative, exactly like Example 3. **Exercise 12 has a surprise ending:** after the Chain Rule the answer collapses to $\frac{1}{\sqrt{x^2-1}}$; this function is the inverse hyperbolic cosine of Section 3.11. **Exercise 17** needs Formula 4's Chain Rule form, $\frac{d}{dx}\ln|g| = g'/g$, so the absolute value bars simply disappear in the derivative. For bases other than $e$ (5, 6, 21, 22), keep the factor $\frac{1}{\ln a}$.

---

## First and second derivatives (Exercises 23–26)

**23–26.** Find $y'$ and $y''$.

**23.** $y = x^2\ln(2x)$

**24.** $y = \dfrac{\ln x}{x^2}$

**25.** $y = \ln\left(x + \sqrt{1 + x^2}\right)$

**26.** $y = \ln(\sec x + \tan x)$

**Simplify $y'$ before computing $y''$.** In 25 and 26 the first derivative simplifies dramatically (to $\frac{1}{\sqrt{1+x^2}}$ and to $\sec x$, respectively; for 26 factor $\sec x$ out of $\sec x\tan x + \sec^2 x$). Differentiating the unsimplified form for $y''$ is a common source of algebra errors. Exercise 26 is the antiderivative formula $\int\sec x\,dx = \ln|\sec x + \tan x| + C$ of Chapter 7 in disguise, and 25 is the inverse hyperbolic sine (Section 3.11). In 23, note $\ln(2x) = \ln 2 + \ln x$, so the derivative of $\ln(2x)$ is just $\frac1x$.

---

## Derivative and domain (Exercises 27–30)

**27–30.** Differentiate $f$ and find the domain of $f$.

**27.** `[HINT]` $f(x) = \dfrac{x}{1 - \ln(x - 1)}$

**28.** $f(x) = \dfrac{1}{1 + \ln x}$

**29.** $f(x) = \ln(x^2 - 2x)$

**30.** $f(x) = \ln\ln\ln x$

**The domain is part of the answer.** List every restriction: logarithm arguments must be positive, denominators must be nonzero. In 27 that means $x - 1 > 0$ and $\ln(x - 1) \neq 1$, i.e., $x \neq e + 1$; in 28, $x > 0$ and $x \neq e^{-1}$; in 29, solve the quadratic inequality $x(x-2) > 0$ (two intervals). In 30 peel layers from the inside: $\ln x$ needs $x > 0$, $\ln(\ln x)$ needs $\ln x > 0$, and $\ln(\ln(\ln x))$ needs $\ln(\ln x) > 0$, i.e., $\ln x > 1$, i.e., $x > e$. The derivative of 30 is a three-link chain: $\frac{1}{\ln\ln x}\cdot\frac{1}{\ln x}\cdot\frac{1}{x}$.

---

## Derivative values (Exercises 31–32)

**31.** If $f(x) = \dfrac{\ln x}{x^2}$, find $f'(1)$.

**32.** If $f(x) = \ln(1 + e^{2x})$, find $f'(0)$.

**Differentiate, then substitute.** Use $\ln 1 = 0$ and $e^0 = 1$ to simplify at the end. The function in 32 is the "softplus" function of machine learning (up to the scaling $2x$); its derivative is the logistic sigmoid you met in Section 3.4.

---

## Tangent lines and graphical checks (Exercises 33–36)

**33–34.** Find an equation of the tangent line to the curve at the given point.

**33.** $y = \ln\left(xe^{x^2}\right)$, $\quad(1, 1)$

**34.** $y = \ln(x^3 - 7)$, $\quad(2, 0)$

**35.** `[GRAPH]` If $f(x) = \sin x + \ln x$, find $f'(x)$. Check that your answer is reasonable by comparing the graphs of $f$ and $f'$.

**36.** `[GRAPH]` Find equations of the tangent lines to the curve $y = (\ln x)/x$ at the points $(1, 0)$ and $(e, 1/e)$. Illustrate by graphing the curve and its tangent lines.

**Recipe.** Slope $m = y'(x_0)$, then point-slope form $y - y_0 = m(x - x_0)$. In 33, expand first: $\ln(xe^{x^2}) = \ln x + x^2$, so the derivative is $\frac1x + 2x$. In 36 the second point is the maximum of $(\ln x)/x$, so the tangent there is horizontal; that maximum is what shows $e^\pi > \pi^e$, a classic puzzle (Chapter 4). For the graphical checks (35, 36), confirm that $f'$ is positive where $f$ rises, negative where it falls, and zero at the turning points, the visual check used in Figures 1–3 of the section.

---

## Logarithmic differentiation (Exercises 37–48)

**37–48.** Use logarithmic differentiation to find the derivative of the function.

**37.** $y = (2x + 1)^5(x^4 - 3)^6$

**38.** $y = \sqrt{x}\,e^{x^2}(x^2 + 1)^{10}$

**39.** $y = \dfrac{\sin^2 x\,\tan^4 x}{(x^2 + 1)^2}$

**40.** $y = \sqrt[4]{\dfrac{x^2 + 1}{x^2 - 1}}$

**41.** `[HINT]` $y = x^x$

**42.** $y = x^{\cos x}$

**43.** `[HINT]` $y = x^{\sin x}$

**44.** $y = \left(\sqrt{x}\right)^x$

**45.** $y = (\cos x)^x$

**46.** $y = (\sin x)^{\ln x}$

**47.** $y = (\tan x)^{1/x}$

**48.** $y = (\ln x)^{\cos x}$

**Two kinds of problems here.** Exercises 37–40 are Example 7 type (products and quotients of powers): take $\ln|y|$, expand, differentiate term by term, multiply back by $y$. Exercises 41–48 are Example 8 type (variable base, variable exponent): $\ln y = (\text{exponent})\cdot\ln(\text{base})$, then the **Product Rule** on the right side. Common errors: forgetting that $\frac{d}{dx}\ln y = \frac{y'}{y}$ (not $\frac1y$); forgetting to multiply by $y$ at the end; and using the Power Rule or the exponential rule on $x^x$ (both give wrong answers, $x\cdot x^{x-1}$ and $x^x\ln x$; the true derivative is their sum, $x^x(1 + \ln x)$, as explained in Part B under "The four cases"). In 44, simplify first: $\ln(\sqrt{x})^x = \tfrac{x}{2}\ln x$. In 39, $\ln y = 2\ln|\sin x| + 4\ln|\tan x| - 2\ln(x^2+1)$; the absolute values are needed because $\sin x$ and $\tan x$ can be negative.

---

## Implicit and higher derivatives (Exercises 49–52)

**49.** Find $y'$ if $y = \ln(x^2 + y^2)$.

**50.** `[HINT]` Find $y'$ if $x^y = y^x$.

**51.** Find a formula for $f^{(n)}(x)$ if $f(x) = \ln(x - 1)$.

**52.** Find $\dfrac{d^9}{dx^9}\left(x^8\ln x\right)$.

**Notes.** 49 combines Formula 3 with implicit differentiation (Section 3.5): the inside $x^2 + y^2$ has derivative $2x + 2yy'$; collect the $y'$ terms and solve. 50 is the symmetric version of Example 8: take logarithms of *both* sides. 51 is pattern-finding: compute $f'$, $f''$, $f'''$, $f^{(4)}$, watch the sign alternate and a factorial build up, and express it with $(-1)^{n-1}(n-1)!$. In 52, don't differentiate nine times blindly: compute the first few derivatives of $x^8\ln x$, and notice that once the power of $x$ is used up, a pure $\frac{c}{x}$ term remains; or use Leibniz's rule for the $n$th derivative of a product.

---

## Limits from derivatives (Exercises 53–54)

**53.** `[HINT]` Use the definition of derivative to prove that

$$\lim_{x \to 0}\frac{\ln(1 + x)}{x} = 1$$

**54.** Show that $\displaystyle\lim_{n \to \infty}\left(1 + \frac{x}{n}\right)^n = e^x$ for any $x > 0$.

**Why these matter.** 53 is the key step in the derivation of Formula 5: recognize the limit as a derivative of $\ln$ at a specific point. 54 generalizes Formula 6; substitute $m = n/x$ (so $m \to \infty$ as $n \to \infty$) and use continuity of the power function $u \mapsto u^x$. It is the mathematical basis of continuous compounding ($1 + \frac{r}{n}$ per period, $n$ periods per year, gives $e^r$ per year) and of the Poisson limit in probability.

---

## Study guide

**Must-do (the core skills):**
- **2, 3, 5, 7, 9, 10** — Formula 3 and Formula 1 with the Chain Rule; identify whether $\ln$ is the outer or inner function.
- **11, 13, 18, 19** — expand with the log laws first; it changes long computations into short ones.
- **17** — the absolute value (Formula 4); confirms the bars vanish in the derivative.
- **27, 29, 30** — derivative plus domain; domain questions are exam favorites.
- **37, 39, 41, 43, 45** — logarithmic differentiation in both of its forms. Exercise 41 ($x^x$) is the single most important exercise of the section.
- **53** — the bridge between derivatives and the number $e$.

**High value (targeted):**
- **12, 25, 26** — logarithms whose derivatives simplify to something clean; these preview inverse hyperbolic functions (Section 3.11) and integrals of $\sec x$ (Chapter 7).
- **33, 36** — tangent lines; 36 also previews optimization.
- **49, 50** — logarithms meet implicit differentiation.
- **51** — the $n$th derivative of a logarithm (the coefficients reappear in the Taylor series $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$ of Chapter 11).
- **54** — continuous compounding and the exponential as a limit; essential for finance and probability.

**Medium value (pick a few):** 4, 6, 8, 14–16, 20–24, 28, 31, 32, 34, 38, 40, 42, 44, 46–48, 52.

**Lower value / technology-dependent:** 1 (but answer it in one sentence), 35.

---

*End of Unit 3 of Section 3.6 (the exercises). Section 3.7 — Rates of Change in the Natural and Social Sciences comes next.*
