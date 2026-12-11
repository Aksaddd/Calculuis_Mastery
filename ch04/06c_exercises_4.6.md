# Section 4.6 — Exercises

*Covers pp. 320–321 of the book (PDF pp. 348–349). Full set: Exercises 1–38. Stewart groups them by task; I keep his groupings and numbering, with each instruction restated in my own words and every function given exactly.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

*The heading of this exercise set carries the graphing icon: **every** exercise in 4.6 assumes a graphing device, so the `[GRAPH]` badge applies throughout and is not repeated on each number.*

---

## Graph, then use $f'$ and $f''$ to estimate (Exercises 1–8)

**1–8.** `[GRAPH]` Make graphs of $f$ that show all of its important features. Use graphs of $f'$ and $f''$ to estimate where $f$ increases and decreases, its extreme values, where it is concave up or down, and its inflection points.

**1.** $f(x) = 4x^4 - 32x^3 + 89x^2 - 95x + 29$

**2.** $f(x) = x^6 - 15x^5 + 75x^4 - 125x^3 - x$

**3.** $f(x) = x^6 - 10x^5 - 400x^4 + 2500x^3$

**4.** $f(x) = \dfrac{x^2 - 1}{40x^3 + x + 1}$

**5.** $f(x) = \dfrac{x}{x^3 - x^2 - 4x + 1}$

**6.** $f(x) = \tan x + 5\cos x$

**7.** $f(x) = x^2 - 4x + 7\cos x, \quad -4 \le x \le 4$

**8.** $f(x) = \dfrac{e^x}{x^2 - 9}$

## Estimate, then find exactly (Exercises 9–10)

**9–10.** `[GRAPH]` Make graphs of $f$ that show all its important features. Estimate the intervals of increase/decrease and of concavity from the graphs, then compute those intervals exactly with calculus.

**9.** $f(x) = 1 + \dfrac{1}{x} + \dfrac{8}{x^2} + \dfrac{1}{x^3}$

**10.** $f(x) = \dfrac{1}{x^8} - \dfrac{2 \times 10^8}{x^4}$

## Behavior near 0 by l'Hospital's Rule (Exercises 11–12)

**11–12.** `[GRAPH]`
(a) Graph $f$.
(b) Explain, using l'Hospital's Rule, what happens to $f(x)$ as $x \to 0$.
(c) Estimate the minimum value and the intervals of concavity from the graph; then find the exact values with calculus.

**11.** `[HINT]` $f(x) = x^2 \ln x$

**12.** $f(x) = x e^{1/x}$

## Sketch first from asymptotes and intercepts (Exercises 13–14)

**13–14.** `[GRAPH]` Without derivatives, sketch the graph by hand from its asymptotes and intercepts (as in Example 3). Then let the sketch guide you to device graphs that show the main features of the curve, and estimate the maximum and minimum values from them.

**13.** `[HINT]` $f(x) = \dfrac{(x + 4)(x - 3)^2}{x^4 (x - 1)}$

**14.** $f(x) = \dfrac{(2x + 3)^2 (x - 2)^5}{x^3 (x - 5)^2}$

## With a computer algebra system (Exercises 15–24)

**15.** `[CAS]` For the function of Example 3, $f(x) = \dfrac{x^2 (x+1)^3}{(x-2)^2 (x-4)^4}$, have a CAS compute $f'$ and graph it, and check that the maximum and minimum values found in the example are right. Then compute $f''$ and use it to estimate the intervals of concavity and the inflection points.

**16.** `[CAS]` For the function of Exercise 14, find $f'$ and $f''$, and estimate from their graphs where $f$ increases and decreases and where it is concave up or down.

**17–22.** `[CAS]` Graph $f$ and find $f'$ and $f''$ with a CAS. From the graphs of these derivatives, estimate the intervals of increase and decrease, the extreme values, the intervals of concavity and the inflection points of $f$.

**17.** $f(x) = \dfrac{\sqrt{x}}{x^2 + x + 1}$

**18.** $f(x) = \dfrac{x^{2/3}}{1 + x + x^4}$

**19.** $f(x) = \sqrt{x + 5\sin x}, \quad x \le 20$

**20.** $f(x) = (x^2 - 1)\,e^{\arctan x}$

**21.** $f(x) = \dfrac{1 - e^{1/x}}{1 + e^{1/x}}$

**22.** $f(x) = \dfrac{1}{1 + e^{\tan x}}$

**23–24.** `[CAS]`
(a) Graph the function.
(b) Account for the shape of the graph by computing the limit as $x \to 0^+$ or as $x \to \infty$.
(c) Estimate the maximum and minimum values from the graph, then find them exactly with calculus.
(d) From a graph of $f''$, estimate the $x$-coordinates of the inflection points.

**23.** `[HINT]` $f(x) = x^{1/x}$

**24.** $f(x) = (\sin x)^{\sin x}$

## FM synthesis with $c = 3$ (Exercise 25)

**25.** `[GRAPH]` Example 4 studied one member of the FM-synthesis family $f(x) = \sin(x + \sin cx)$. Now take $c = 3$. First graph $f$ in the window $[0, \pi]$ by $[-1.2, 1.2]$ and count the local maximum points you can see. There are more than the eye catches. To find the hidden maxima and minima, study the graph of $f'$ closely; it also helps to view the graph of $f''$ alongside it. Find all maximum and minimum values and inflection points. Finally, graph $f$ in $[-2\pi, 2\pi]$ by $[-1.2, 1.2]$ and discuss its symmetry.

## Families of functions (Exercises 26–38)

**26–33.** `[GRAPH]` Describe how the graph of $f$ changes as $c$ changes, and graph several members of the family to illustrate the trends. In particular, track how the maximum and minimum points and the inflection points move as $c$ varies, and identify any transitional values of $c$ at which the basic shape of the curve changes.

**26.** $f(x) = x^3 + cx$

**27.** $f(x) = x^4 + cx^2$

**28.** $f(x) = x\sqrt{c^2 - x^2}$

**29.** $f(x) = e^{-c/x^2}$

**30.** `[HINT]` $f(x) = \ln(x^2 + c)$

**31.** `[HINT]` $f(x) = \dfrac{cx}{1 + c^2 x^2}$

**32.** $f(x) = \dfrac{1}{(1 - x^2)^2 + cx^2}$

**33.** $f(x) = cx + \sin x$

**34.** `[HINT]` A drug injected into the bloodstream at time $t = 0$ has been modeled by the concentration curve
$$f(t) = C\left(e^{-at} - e^{-bt}\right),$$
where $a$, $b$ and $C$ are positive constants with $b > a$. Graph several members of this family and say what they have in common. Holding $C$ and $a$ fixed, find graphically what happens as $b$ increases, then prove your observation with calculus.

**35.** `[GRAPH]` Study the family $f(x) = x e^{-cx}$, $c$ a real number. Begin with the limits as $x \to \pm\infty$. Find any transitional values of $c$ at which the basic shape changes, and describe how the maximum or minimum points and the inflection points move as $c$ changes. Illustrate with graphs of several members.

**36.** `[GRAPH]` Study the family $f(x) = x^4 + cx^2 + x$. First find the transitional value of $c$ at which the number of inflection points changes. Graph several members to see which shapes are possible. There is a second transitional value of $c$, where the number of critical numbers changes; try to find it from graphs, then prove your answer.

**37.** `[GRAPH]`
(a) Study the family of polynomials $f(x) = cx^4 - 2x^2 + 1$. For which values of $c$ does the curve have minimum points?
(b) Prove that the maximum and minimum points of every member lie on the parabola $y = 1 - x^2$. Illustrate by graphing the parabola together with several members of the family.

**38.** `[GRAPH]`
(a) Study the family of polynomials $f(x) = 2x^3 + cx^2 + 2x$. For which values of $c$ does the curve have maximum and minimum points?
(b) Prove that the maximum and minimum points of every member lie on the curve $y = x - x^3$. Illustrate by graphing this curve together with several members of the family.

---

## Study guide

The section is about *method*: a device draws, calculus audits. Work at least one exercise of each type.

**Must-do list.**

- **1 or 3.** Polynomials whose interesting features live at very different scales (in 3 the large extreme values swamp the flat point at the origin, so one window cannot show both). Practice choosing windows *from* the sign changes of $f'$ and $f''$, as in Example 1.
- **9.** The best "estimate then confirm exactly" problem: $f''$ factors nicely once you put everything over $x^5$.
- **11.** Combines l'Hospital ($x^2\ln x \to 0$ as $x \to 0^+$) with an exact minimum. A clean review of 4.4.
- **13.** Example 3's method in miniature: multiplicities and asymptotes first, then targeted zooms.
- **23.** $x^{1/x}$: the limits at $0^+$ and $\infty$ explain the whole shape, and logarithmic differentiation pins down the exact maximum.
- **26, 27.** The simplest families. Find the transitional value $c = 0$ and say exactly what changes on either side; these are templates for every later family problem.
- **34.** The drug-concentration model. A real applied family, and a good exercise in proving a graphical observation (where the peak occurs and how it moves as $b$ grows).
- **37 or 38.** Show that the extreme points of a family lie on a fixed curve: eliminate $c$ between $f'(x) = 0$ and $y = f(x)$. That elimination trick reappears in envelope problems and in economics (cost curves).

**If you have a CAS:** do 15 (closes the loop on Example 3) and one of 17–22. **If time is short:** skip 2, 4, 14, 16, 24, 32.

**Common traps in this set.**

- Merging intervals across a vertical asymptote or a point outside the domain (6, 8, 9, 22).
- Trusting automatic scaling (2, 10: in 10, the constant $2 \times 10^8$ puts the interesting behavior at a scale no default window shows).
- Reading inflection points off the graph of $f$ instead of the sign changes of $f''$.
- In family problems, graphing before thinking: find the transitional values algebraically first, then pick members on each side.
