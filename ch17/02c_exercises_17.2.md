# Section 17.2 — Exercises

*Covers pp. 1124–1125 of the book (PDF pp. 1152–1153). Full set: Exercises 1–28. Stewart groups them by method; I preserve his groupings and numbering exactly.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Undetermined coefficients (Exercises 1–10)

**1–10.** Solve the differential equation or initial-value problem using the method of undetermined coefficients.

**1.** $y'' + 3y' + 2y = x^2$

**2.** $y'' + 9y = e^{3x}$

**3.** $y'' - 2y' = \sin 4x$

**4.** $y'' + 6y' + 9y = 1 + x$

**5.** `[HINT]` $y'' - 4y' + 5y = e^{-x}$

**6.** $y'' + 2y' + y = xe^{-x}$

**7.** $y'' + y = e^{x} + x^3, \quad y(0) = 2, \quad y'(0) = 0$

**8.** $y'' - 4y = e^{x}\cos x, \quad y(0) = 1, \quad y'(0) = 2$

**9.** `[HINT]` $y'' - y' = xe^{x}, \quad y(0) = 2, \quad y'(0) = 1$

**10.** $y'' + y' - 2y = x + \sin 2x, \quad y(0) = 1, \quad y'(0) = 0$

---

## Graphing the solution family (Exercises 11–12)

**11–12.** `[GRAPH]` Graph the particular solution and several other solutions. What characteristics do these solutions have in common?

**11.** `[GRAPH]` $y'' + 3y' + 2y = \cos x$

**12.** `[GRAPH]` $y'' + 4y = e^{-x}$

---

## Writing a trial solution (Exercises 13–18)

**13–18.** Write a trial solution for the method of undetermined coefficients. Do not determine the coefficients.

**13.** $y'' + 9y = e^{2x} + x^2\sin x$

**14.** $y'' + 9y' = xe^{-x}\cos \pi x$

**15.** $y'' + 9y' = 1 + xe^{9x}$

**16.** `[HINT]` $y'' + 3y' - 4y = (x^3 + x)e^{x}$

**17.** $y'' + 2y' + 10y = x^2e^{-x}\cos 3x$

**18.** `[HINT]` $y'' + 4y = e^{3x} + x\sin 2x$

---

## Both methods (Exercises 19–22)

**19–22.** Solve the differential equation using (a) undetermined coefficients and (b) variation of parameters.

**19.** $4y'' + y = \cos x$

**20.** $y'' - 2y' - 3y = x + 2$

**21.** `[HINT]` $y'' - 2y' + y = e^{2x}$

**22.** $y'' - y' = e^{x}$

---

## Variation of parameters (Exercises 23–28)

**23–28.** Solve the differential equation using the method of variation of parameters.

**23.** $y'' + y = \sec^2 x, \quad 0 < x < \pi/2$

**24.** $y'' + y = \sec^3 x, \quad 0 < x < \pi/2$

**25.** `[HINT]` $y'' - 3y' + 2y = \dfrac{1}{1 + e^{-x}}$

**26.** $y'' + 3y' + 2y = \sin(e^{x})$

**27.** $y'' - 2y' + y = \dfrac{e^{x}}{1 + x^2}$

**28.** $y'' + 4y' + 4y = \dfrac{e^{-2x}}{x^3}$

---

## Study guide

**Must-do list.**

- **1, 4, 6** — the three standard shapes of undetermined coefficients. Exercise 4 has a double root $r = -3$ but polynomial forcing, so no modification; Exercise 6 has the same double-root structure *with* $e^{-x}$ forcing, so you need the $x^2$ modification ($x^2(Ax + B)e^{-x}$). Doing 4 and 6 back to back teaches exactly when the modification kicks in.
- **3** — the auxiliary equation has root $r = 0$, so a constant is complementary; harmless here because $G$ is a sine, but note it for 15.
- **7, 10** — full initial-value problems with superposition. Apply the initial conditions only to the *complete* solution $y_c + y_p$.
- **9** — modification needed ($e^{x}$ is complementary) plus initial conditions: the most complete single exercise in 1–10.
- **13–18, all of them.** Writing the correct *form* is the skill tested most often. In each, compute the auxiliary roots, split $G$ by superposition, write the summary's trial for each piece, then compare each piece's $k + mi$ against the roots. In particular: 15 (root $0$ means the constant trial for "$1$" must become $Ax$), 16 ($e^{x}$ with $r = 1$ a root), 17 ($-1 + 3i$ is a root), 18 ($\pm 2i$ are roots, so only the $x\sin 2x$ piece is modified).
- **21 or 22** — do one of them both ways and compare the two particular solutions.
- **23, 25** — the core variation-of-parameters integrals. 24 needs $\int \sec^3 x\,dx$ (Section 7.2); 26 and 27 produce integrals that are cleaner after a substitution $w = e^{x}$ or that recognise $\tan^{-1}$.

**Graphing (11–12).** In 11 the complementary part ($e^{-x}$, $e^{-2x}$) decays, so all solutions approach the particular solution — a periodic **steady state**. In 12 the complementary part ($\cos 2x$, $\sin 2x$) never decays, so solutions keep oscillating about $y_p = \tfrac15 e^{-x}$, which itself fades to $0$. Contrast these two: it is the difference between a damped and an undamped system, previewing Section 17.3.

**Common errors.** Forgetting the second trig term ($A\cos + B\sin$); using too few polynomial coefficients; reusing the same letters for two superposed pieces; skipping the complementary-solution check; adding a constant of integration to $u_1$, $u_2$ and then double-counting; applying initial conditions to $y_p$ instead of $y$.
