# Chapter 17 Review — Second-Order Differential Equations

*Covers pp. 1137–1138 of the book (PDF pp. 1165–1166). The review starts on p. 1137, right after the Exercises of Section 17.4, and ends on p. 1138, the last page of the chapter (the Appendixes follow). This unit gives the Concept Check (questions 1–5), the True-False Quiz (statements 1–4) and the Review Exercises (1–19), in Stewart's order. The review has no figures.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

*None of the review items on these two pages carries a badge.*

---

## Concept Check

Stewart asks these as open questions; the point is to be able to answer each one from a blank page. After each question I sketch what a complete answer should contain, so that you can check yourself. Every variable in a formula is explained where the formula appears.

**1.** (a) Write the general form of a second-order homogeneous linear differential equation with constant coefficients.
(b) Write the auxiliary equation.
(c) How do you use the roots of the auxiliary equation to solve the differential equation? Write the form of the solution for each of the three cases that can occur.

*What your answer should contain.*

(a) $$ay'' + by' + cy = 0$$
Here $y = y(x)$ is the unknown function, $y'$ and $y''$ are its first and second derivatives with respect to $x$, and $a, b, c$ are real constants with $a \ne 0$. "Homogeneous" means the right side is $0$.

(b) $$ar^2 + br + c = 0$$
Here $r$ is an unknown number; you get this equation by trying $y = e^{rx}$, because then $y' = re^{rx}$ and $y'' = r^2e^{rx}$, and $e^{rx}$ never vanishes, so it can be divided out. The coefficients $a, b, c$ are the same as in (a).

(c) The sign of the discriminant $b^2 - 4ac$ decides which case you are in. In each formula $c_1, c_2$ are arbitrary constants.

| Case | Roots of $ar^2 + br + c = 0$ | General solution |
|---|---|---|
| $b^2 - 4ac > 0$ | real and distinct, $r_1 \ne r_2$ | $y = c_1e^{r_1x} + c_2e^{r_2x}$ |
| $b^2 - 4ac = 0$ | real and equal, $r_1 = r_2 = r$ | $y = c_1e^{rx} + c_2xe^{rx}$ |
| $b^2 - 4ac < 0$ | complex, $r = \alpha \pm i\beta$ | $y = e^{\alpha x}(c_1\cos\beta x + c_2\sin\beta x)$ |

In the third row $\alpha = -b/(2a)$ is the real part of the roots and $\beta = \sqrt{4ac - b^2}/(2a)$ is the imaginary part. The extra factor $x$ in the repeated-root case is the one thing students most often forget: without it the two "solutions" are the same function and you do not have a general solution.

**2.** (a) What is an initial-value problem for a second-order differential equation?
(b) What is a boundary-value problem for such an equation?

*What your answer should contain.* (a) The equation together with the value of $y$ and the value of $y'$ at the *same* point $x_0$: $y(x_0) = y_0$, $y'(x_0) = y_1$, where $y_0$ and $y_1$ are given numbers. Such a problem (with continuous coefficients) always has exactly one solution. (b) The equation together with the value of $y$ at *two different* points: $y(x_0) = y_0$, $y(x_1) = y_1$. Unlike an initial-value problem, a boundary-value problem may have one solution, no solution, or infinitely many, so you must check after substituting.

**3.** (a) Write the general form of a second-order nonhomogeneous linear differential equation with constant coefficients.
(b) What is the complementary equation? How does it help solve the original differential equation?
(c) Explain how the method of undetermined coefficients works.
(d) Explain how the method of variation of parameters works.

*What your answer should contain.*

(a) $$ay'' + by' + cy = G(x)$$
with $a, b, c$ constants ($a \ne 0$) and $G(x)$ a given continuous function of $x$, not identically zero (the "forcing" term).

(b) The complementary equation is $ay'' + by' + cy = 0$, the same left side with $G$ replaced by $0$. Its general solution $y_c$ (from Question 1) helps because the general solution of the nonhomogeneous equation is
$$y = y_p + y_c,$$
where $y_p$ is *any one* particular solution of the nonhomogeneous equation. Two solutions of the full equation differ by a solution of the complementary one, so finding one $y_p$ is enough.

(c) When $G(x)$ is a polynomial, an exponential $e^{kx}$, a sine or cosine, or products and sums of these, guess $y_p$ of the same shape with unknown coefficients (for instance $G(x) = x^2$ suggests $y_p = Ax^2 + Bx + C$; $G(x) = e^{kx}\cos mx$ suggests $y_p = e^{kx}(A\cos mx + B\sin mx)$), substitute into the equation, and match coefficients. If any term of the guess already solves the complementary equation, multiply the guess by $x$ (or by $x^2$ if needed).

(d) Write $y_p = u_1(x)y_1(x) + u_2(x)y_2(x)$, where $y_1, y_2$ are independent solutions of the complementary equation and $u_1, u_2$ are unknown functions. Impose the extra condition $u_1'y_1 + u_2'y_2 = 0$; substituting into the equation then gives $a(u_1'y_1' + u_2'y_2') = G$. Solve these two linear equations for $u_1'$ and $u_2'$, then integrate. This works for any continuous $G$, which is why you need it for $\csc x$, $\sec x$, $\ln x$ and similar right sides.

**4.** Discuss two applications of second-order linear differential equations.

*What your answer should contain.* (i) A vibrating spring: $m\,x'' + c\,x' + k\,x = F(t)$, where $x(t)$ is the displacement from equilibrium at time $t$, $m$ is the mass, $c$ is the damping constant, $k$ is the spring constant (from Hooke's Law, restoring force $-kx$), and $F(t)$ is any external force. The sign of $c^2 - 4mk$ gives overdamping, critical damping, or underdamping. (ii) An electric circuit: $L\,Q'' + R\,Q' + \dfrac{1}{C}Q = E(t)$, where $Q(t)$ is the charge on the capacitor, $L$ is the inductance, $R$ the resistance, $C$ the capacitance, and $E(t)$ the voltage supplied. The two equations have the same form, which is why spring intuition transfers directly to circuits.

**5.** How do you use power series to solve a differential equation?

*What your answer should contain.* Assume $y = \sum_{n=0}^{\infty} c_nx^n$, where the $c_n$ are unknown coefficients. Differentiate term by term, substitute, shift indices so every sum shows $x^n$, and set the total coefficient of each power of $x$ equal to $0$. This gives a recursion relation for the $c_n$; $c_0 = y(0)$ and $c_1 = y'(0)$ stay arbitrary (or are fixed by initial conditions). Work out a pattern for the coefficients and write the solution as $c_0$ times one series plus $c_1$ times another.

---

## True-False Quiz

Determine whether the statement is true or false. If it is true, explain why. If it is false, explain why or give an example that disproves the statement.

**1.** If $y_1$ and $y_2$ are solutions of $y'' + y = 0$, then $y_1 + y_2$ is also a solution of the equation.

**2.** If $y_1$ and $y_2$ are solutions of $y'' + 6y' + 5y = x$, then $c_1y_1 + c_2y_2$ is also a solution of the equation.

**3.** The general solution of $y'' - y = 0$ can be written as
$$y = c_1\cosh x + c_2\sinh x$$

**4.** The equation $y'' - y = e^x$ has a particular solution of the form
$$y_p = Ae^x$$

*How to think about them.* Statements 1 and 2 test the same principle from opposite sides: superposition works only when the right side is $0$. For 2, substitute $c_1y_1 + c_2y_2$ and see what the right side becomes. For 3, ask whether $\cosh x$ and $\sinh x$ are solutions and whether they are linearly independent; remember $\cosh x = \tfrac12(e^x + e^{-x})$ and $\sinh x = \tfrac12(e^x - e^{-x})$. For 4, look at the roots of the auxiliary equation $r^2 - 1 = 0$ and ask what happens when you substitute $Ae^x$ (this is exactly the "multiply by $x$" rule from Concept Check 3(c)).

---

## Exercises

### Solve the differential equation (Exercises 1–10)

**1–10.** Solve the differential equation.

**1.** $y'' - 2y' - 15y = 0$

**2.** $y'' + 4y' + 13y = 0$

**3.** $y'' + 3y = 0$

**4.** $4y'' + 4y' + y = 0$

**5.** $\dfrac{d^2y}{dx^2} - 4\dfrac{dy}{dx} + 5y = e^{2x}$

**6.** $\dfrac{d^2y}{dx^2} + \dfrac{dy}{dx} - 2y = x^2$

**7.** $\dfrac{d^2y}{dx^2} - 2\dfrac{dy}{dx} + y = x\cos x$

**8.** $\dfrac{d^2y}{dx^2} + 4y = \sin 2x$

**9.** $\dfrac{d^2y}{dx^2} - \dfrac{dy}{dx} - 6y = 1 + e^{-2x}$

**10.** $\dfrac{d^2y}{dx^2} + y = \csc x, \quad 0 < x < \pi/2$

### Solve the initial-value problem (Exercises 11–14)

**11–14.** Solve the initial-value problem.

**11.** $y'' + 6y' = 0, \quad y(1) = 3, \quad y'(1) = 12$

**12.** $y'' - 6y' + 25y = 0, \quad y(0) = 2, \quad y'(0) = 1$

**13.** $y'' - 5y' + 4y = 0, \quad y(0) = 0, \quad y'(0) = 1$

**14.** $9y'' + y = 3x + e^{-x}, \quad y(0) = 1, \quad y'(0) = 2$

### Power series and applications (Exercises 15–19)

**15.** Use power series to solve the initial-value problem
$$y'' + xy' + y = 0 \qquad y(0) = 0 \qquad y'(0) = 1$$

**16.** Use power series to solve the equation
$$y'' - xy' - 2y = 0$$

**17.** A series circuit contains a resistor with $R = 40\ \Omega$, an inductor with $L = 2$ H, a capacitor with $C = 0.0025$ F, and a 12-V battery. The initial charge is $Q = 0.01$ C and the initial current is 0. Find the charge at time $t$.

**18.** A spring with a mass of 2 kg has damping constant 16, and a force of 12.8 N keeps the spring stretched 0.2 m beyond its natural length. Find the position of the mass at time $t$ if it starts at the equilibrium position with a velocity of 2.4 m/s.

**19.** Assume that the earth is a solid sphere of uniform density with mass $M$ and radius $R = 3960$ mi. For a particle of mass $m$ within the earth at a distance $r$ from the earth's center, the gravitational force attracting the particle to the center is
$$F_r = \frac{-GM_rm}{r^2}$$
where $G$ is the gravitational constant and $M_r$ is the mass of the earth within the sphere of radius $r$.

(a) Show that $F_r = \dfrac{-GMm}{R^3}\,r$.

(b) Suppose a hole is drilled through the earth along a diameter. Show that if a particle of mass $m$ is dropped from rest at the surface, into the hole, then the distance $y = y(t)$ of the particle from the center of the earth at time $t$ is given by
$$y''(t) = -k^2y(t)$$
where $k^2 = GM/R^3 = g/R$.

(c) Conclude from part (b) that the particle undergoes simple harmonic motion. Find the period $T$.

(d) With what speed does the particle pass through the center of the earth?

*Reading the symbols in 19.* $F_r$ is the gravitational force on the particle at distance $r$ from the center (negative because it points toward the center); $M_r$ is the mass of the part of the earth inside radius $r$; $M$ and $R$ are the earth's total mass and radius; $m$ is the particle's mass; $G$ is the universal gravitational constant; $g$ is the acceleration due to gravity at the surface (about 32 ft/s², so you will need to convert $R$ to feet); $k$ is the angular frequency of the oscillation.

---

## Study guide

- **The whole chapter in one sweep:** do 1, 2 and 4 together, one for each case of the auxiliary equation (distinct real roots, complex roots, repeated root). Exercise 3 is a good check that you handle a missing $y'$ term and an irrational $\beta = \sqrt{3}$ calmly.
- **Undetermined coefficients:** 5, 6 and 9 are the standard shapes (exponential, polynomial, sum of the two). Exercises 7 and 8 are the instructive ones: 7 needs a guess $(Ax + B)\cos x + (Cx + D)\sin x$, and 8 is a resonance case, because $\sin 2x$ already solves $y'' + 4y = 0$, so the guess must be multiplied by $x$. True-False 4 is the same trap in miniature.
- **Variation of parameters:** 10 is the only exercise here that undetermined coefficients cannot touch, so do it.
- **Initial-value problems:** 11 (conditions at $x = 1$, not $0$) and 14 (nonhomogeneous with two forcing terms) are the most useful.
- **Power series:** do 15 or 16; both produce recursions with a clean product pattern, like Example 2 of Section 17.4.
- **Applications:** 17 (circuit) and 18 (spring, where you must first get $k$ from Hooke's Law, $12.8 = k(0.2)$) test the modelling step, not just the algebra. Exercise 19 is the most rewarding problem of the chapter: it links gravitation, Hooke-type forces and simple harmonic motion, and its answer (a trip through the earth takes about the same time as one low orbit) is a classic physics result.

---

*End of the Chapter 17 Review, and of Chapter 17. The book continues with the Appendixes.*
