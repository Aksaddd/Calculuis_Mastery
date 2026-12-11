# Section 17.4 — Exercises

*Covers p. 1137 of the book (PDF p. 1165). Full set: Exercises 1–12. Stewart gives one block of eleven equations to solve by power series (the last four with initial conditions) and one longer problem on the Bessel function of order 0; I preserve his numbering exactly.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Use power series to solve the differential equation (Exercises 1–11)

**1–11.** Use power series to solve the differential equation.

**1.** $y' - y = 0$

**2.** $y' = xy$

**3.** `[HINT]` $y' = x^2 y$

**4.** $(x - 3)y' + 2y = 0$

**5.** $y'' + xy' + y = 0$

**6.** $y'' = y$

**7.** $(x - 1)y'' + y' = 0$

**8.** $y'' = xy$

**9.** `[HINT]` $y'' - xy' - y = 0, \quad y(0) = 1, \quad y'(0) = 0$

**10.** $y'' + x^2 y = 0, \quad y(0) = 1, \quad y'(0) = 0$

**11.** $y'' + x^2 y' + xy = 0, \quad y(0) = 0, \quad y'(0) = 1$

---

## The Bessel function of order 0 (Exercise 12)

**12.** The solution of the initial-value problem

$$x^2 y'' + xy' + x^2 y = 0 \qquad y(0) = 1 \qquad y'(0) = 0$$

is called a Bessel function of order 0.

(a) Solve the initial-value problem to find a power series expansion for the Bessel function.

(b) `[GRAPH]` Graph several Taylor polynomials until you reach one that looks like a good approximation to the Bessel function on the interval $[-5, 5]$.

---

## Study guide

The exercises fall into three types, and each teaches something different.

- **First-order warm-ups (1–4).** With only $y'$ present, the recursion links $c_{n+1}$ to an earlier coefficient and there is one free constant $c_0$. Exercises 1 and 2 let you check yourself: the answers should be recognizable as $c_0 e^x$ and $c_0 e^{x^2/2}$. Exercise 3 is the first where a coefficient is forced to vanish (look at the lowest powers of $x$ separately). Exercise 4 has a non-monomial coefficient $x - 3$; multiply it out into two sums before reindexing.
- **Second-order equations (5–8).** Exercise 6 is the twin of Example 1 and should produce $\cosh x$ and $\sinh x$. Exercise 5 collapses neatly: the combination $xy' + y$ is the derivative of $xy$, and the even chain turns out to be a Gaussian. Exercise 8 (Airy's equation) is the most instructive: the recursion jumps by three, so you get three chains, and one of them is identically zero.
- **Initial-value problems (9–12).** Use $c_0 = y(0)$ and $c_1 = y'(0)$ before running the recursion, exactly as in Note 4. Exercise 12 introduces $J_0$, one of the most important special functions in physics (vibrating drumheads, heat flow in cylinders); the equation has $x^2$ in front of $y''$, so dividing by $x^2$ is not allowed at $0$, but the series substitution still works because every term carries a power of $x$.

**Must-do:** 1 (sanity check against $e^x$), 5, 8, 9, and 12. If you can handle 8 and 12, you have mastered the reindexing and chain-splitting that the method demands.
