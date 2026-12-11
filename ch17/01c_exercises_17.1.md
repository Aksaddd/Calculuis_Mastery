# Section 17.1 — Exercises

*Covers p. 1117 of the book (PDF p. 1145). Full set: Exercises 1–34. Stewart groups them as: general solutions, graphing families, initial-value problems, boundary-value problems, and two theory problems; the numbering below is his.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Solve the differential equation (Exercises 1–13)

**1–13.** Solve the differential equation.

**1.** `[HINT]` $y'' - y' - 6y = 0$

**2.** $y'' + 4y' + 4y = 0$

**3.** $y'' + 16y = 0$

**4.** $y'' - 8y' + 12y = 0$

**5.** $9y'' - 12y' + 4y = 0$

**6.** $25y'' + 9y = 0$

**7.** $y' = 2y''$

**8.** $y'' - 4y' + y = 0$

**9.** `[HINT]` $y'' - 4y' + 13y = 0$

**10.** $y'' + 3y' = 0$

**11.** `[HINT]` $2\dfrac{d^2y}{dt^2} + 2\dfrac{dy}{dt} - y = 0$

**12.** $8\dfrac{d^2y}{dt^2} + 12\dfrac{dy}{dt} + 5y = 0$

**13.** $100\dfrac{d^2P}{dt^2} + 200\dfrac{dP}{dt} + 101P = 0$

---

## Graph families of solutions (Exercises 14–16)

**14–16.** `[GRAPH]` Graph the two basic solutions of the differential equation and several other solutions. What features do the solutions have in common?

**14.** `[GRAPH]` $\dfrac{d^2y}{dx^2} + 4\dfrac{dy}{dx} + 20y = 0$

**15.** `[GRAPH]` $5\dfrac{d^2y}{dx^2} - 2\dfrac{dy}{dx} - 3y = 0$

**16.** `[GRAPH]` $9\dfrac{d^2y}{dx^2} + 6\dfrac{dy}{dx} + y = 0$

---

## Initial-value problems (Exercises 17–24)

**17–24.** Solve the initial-value problem.

**17.** `[HINT]` $2y'' + 5y' + 3y = 0, \quad y(0) = 3, \quad y'(0) = -4$

**18.** $y'' + 3y = 0, \quad y(0) = 1, \quad y'(0) = 3$

**19.** $4y'' - 4y' + y = 0, \quad y(0) = 1, \quad y'(0) = -1.5$

**20.** $2y'' + 5y' - 3y = 0, \quad y(0) = 1, \quad y'(0) = 4$

**21.** `[HINT]` $y'' + 16y = 0, \quad y(\pi/4) = -3, \quad y'(\pi/4) = 4$

**22.** $y'' - 2y' + 5y = 0, \quad y(\pi) = 0, \quad y'(\pi) = 2$

**23.** `[HINT]` $y'' + 2y' + 2y = 0, \quad y(0) = 2, \quad y'(0) = 1$

**24.** $y'' + 12y' + 36y = 0, \quad y(1) = 0, \quad y'(1) = 1$

---

## Boundary-value problems (Exercises 25–32)

**25–32.** Solve the boundary-value problem, if possible.

**25.** $4y'' + y = 0, \quad y(0) = 3, \quad y(\pi) = -4$

**26.** $y'' + 2y' = 0, \quad y(0) = 1, \quad y(1) = 2$

**27.** $y'' - 3y' + 2y = 0, \quad y(0) = 1, \quad y(3) = 0$

**28.** $y'' + 100y = 0, \quad y(0) = 2, \quad y(\pi) = 5$

**29.** $y'' - 6y' + 25y = 0, \quad y(0) = 1, \quad y(\pi) = 2$

**30.** `[HINT]` $y'' - 6y' + 9y = 0, \quad y(0) = 1, \quad y(1) = 0$

**31.** $y'' + 4y' + 13y = 0, \quad y(0) = 2, \quad y(\pi/2) = 1$

**32.** $9y'' - 18y' + 10y = 0, \quad y(0) = 0, \quad y(\pi) = 1$

---

## Theory (Exercises 33–34)

**33.** Let $L$ be a nonzero real number.

(a) Show that the boundary-value problem $y'' + \lambda y = 0$, $y(0) = 0$, $y(L) = 0$ has only the trivial solution $y = 0$ when $\lambda = 0$ and when $\lambda < 0$.

(b) When $\lambda > 0$, find the values of $\lambda$ for which the problem has a nontrivial solution, and give that solution.

**34.** Suppose $a$, $b$, $c$ are all positive constants and $y(x)$ solves $ay'' + by' + cy = 0$. Show that $\lim_{x \to \infty} y(x) = 0$.

---

## Study guide

- **Must-do, one of each case:** 1 (distinct real roots), 5 (repeated root), 9 (complex roots), 7 and 10 (an equation with a missing term; rewrite in standard form first, and note that $r = 0$ is a legitimate root giving the constant solution $e^{0x} = 1$).
- **Initial values at a point other than 0:** 21, 22 and 24. Either substitute directly (the trig or exponential values at $\pi/4$, $\pi$, $1$ are easy), or rewrite the general solution in terms of $x - x_0$ so each condition isolates one constant.
- **Boundary-value problems:** 28 is the one to do carefully. With $\beta = 10$, $\sin 10\pi = 0$, so both conditions only constrain $c_1$, and they contradict each other: no solution. Contrast with 25, where things work out.
- **Theory:** 33 is the prototype of an *eigenvalue problem*: only special values $\lambda$ (the eigenvalues) allow nonzero solutions. It is the mathematics behind the vibrating string and the Fourier series you meet later. 34 is the stability statement from the summary in Unit 2: check each of the three cases and show the real parts of the roots are negative.
- **Graphing (14–16):** predict the shape from the roots before you plot: decaying oscillation in 14, mixed growth and decay in 15, a repeated negative root in 16.
