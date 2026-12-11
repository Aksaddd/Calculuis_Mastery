# Section 15.9 — Exercises

*Covers p. 1020 of the book (PDF p. 1048). Full set: Exercises 1–24. Stewart groups them by task (Jacobians, images of sets, given substitutions, substitutions you choose); I preserve his groupings and numbering exactly.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Find the Jacobian (Exercises 1–6)

**1–6.** Find the Jacobian of the transformation.

**1.** $x = 5u - v, \quad y = u + 3v$

**2.** $x = uv, \quad y = u/v$

**3.** $x = e^{-r}\sin\theta, \quad y = e^{r}\cos\theta$

**4.** $x = e^{s+t}, \quad y = e^{s-t}$

**5.** $x = u/v, \quad y = v/w, \quad z = w/u$

**6.** $x = v + w^2, \quad y = w + u^2, \quad z = u + v^2$

---

## Find the image of a set (Exercises 7–10)

**7–10.** Find the image of the set $S$ under the given transformation.

**7.** `[HINT]` $S = \{(u, v) \mid 0 \le u \le 3,\ 0 \le v \le 2\}$; $\quad x = 2u + 3v, \quad y = u - v$

**8.** $S$ is the square bounded by the lines $u = 0$, $u = 1$, $v = 0$, $v = 1$; $\quad x = v, \quad y = u(1 + v^2)$

**9.** $S$ is the triangular region with vertices $(0, 0)$, $(1, 1)$, $(0, 1)$; $\quad x = u^2, \quad y = v$

**10.** $S$ is the disk given by $u^2 + v^2 \le 1$; $\quad x = au, \quad y = bv$

---

## Evaluate using the given transformation (Exercises 11–16)

**11–16.** Use the given transformation to evaluate the integral.

**11.** $\displaystyle\iint_R (x - 3y)\,dA$, where $R$ is the triangular region with vertices $(0, 0)$, $(2, 1)$ and $(1, 2)$; $\quad x = 2u + v, \quad y = u + 2v$

**12.** $\displaystyle\iint_R (4x + 8y)\,dA$, where $R$ is the parallelogram with vertices $(-1, 3)$, $(1, -3)$, $(3, -1)$ and $(1, 5)$; $\quad x = \tfrac14(u + v), \quad y = \tfrac14(v - 3u)$

**13.** `[HINT]` $\displaystyle\iint_R x^2\,dA$, where $R$ is the region bounded by the ellipse $9x^2 + 4y^2 = 36$; $\quad x = 2u, \quad y = 3v$

**14.** $\displaystyle\iint_R (x^2 - xy + y^2)\,dA$, where $R$ is the region bounded by the ellipse $x^2 - xy + y^2 = 2$; $\quad x = \sqrt{2}\,u - \sqrt{2/3}\,v, \quad y = \sqrt{2}\,u + \sqrt{2/3}\,v$

**15.** $\displaystyle\iint_R xy\,dA$, where $R$ is the region in the first quadrant bounded by the lines $y = x$ and $y = 3x$ and the hyperbolas $xy = 1$, $xy = 3$; $\quad x = u/v, \quad y = v$

**16.** `[GRAPH]` $\displaystyle\iint_R y^2\,dA$, where $R$ is the region bounded by the curves $xy = 1$, $xy = 2$, $xy^2 = 1$, $xy^2 = 2$; $\quad u = xy, \quad v = xy^2$. Illustrate by using a graphing calculator or computer to draw $R$.

**17.** (a) Evaluate $\displaystyle\iiint_E dV$, where $E$ is the solid enclosed by the ellipsoid $x^2/a^2 + y^2/b^2 + z^2/c^2 = 1$. Use the transformation $x = au$, $y = bv$, $z = cw$.

(b) The earth is not a perfect sphere: its rotation has flattened it at the poles. So its shape can be approximated by an ellipsoid with $a = b = 6378$ km and $c = 6356$ km. Use part (a) to estimate the volume of the earth.

**18.** If the solid of Exercise 17(a) has constant density $k$, find its moment of inertia about the $z$-axis.

---

## Choose an appropriate change of variables (Exercises 19–23)

**19–23.** Evaluate the integral by making an appropriate change of variables.

**19.** $\displaystyle\iint_R \frac{x - 2y}{3x - y}\,dA$, where $R$ is the parallelogram enclosed by the lines $x - 2y = 0$, $x - 2y = 4$, $3x - y = 1$ and $3x - y = 8$

**20.** $\displaystyle\iint_R (x + y)\,e^{x^2 - y^2}\,dA$, where $R$ is the rectangle enclosed by the lines $x - y = 0$, $x - y = 2$, $x + y = 0$ and $x + y = 3$

**21.** `[HINT]` $\displaystyle\iint_R \cos\!\left(\frac{y - x}{y + x}\right) dA$, where $R$ is the trapezoidal region with vertices $(1, 0)$, $(2, 0)$, $(0, 2)$ and $(0, 1)$

**22.** $\displaystyle\iint_R \sin(9x^2 + 4y^2)\,dA$, where $R$ is the region in the first quadrant bounded by the ellipse $9x^2 + 4y^2 = 1$

**23.** $\displaystyle\iint_R e^{x+y}\,dA$, where $R$ is given by the inequality $|x| + |y| \le 1$

---

## A general identity (Exercise 24)

**24.** Let $f$ be continuous on $[0, 1]$ and let $R$ be the triangular region with vertices $(0, 0)$, $(1, 0)$ and $(0, 1)$. Show that
$$\iint_R f(x + y)\,dA = \int_0^1 u\,f(u)\,du$$

---

## Study guide

**Must-do list.**

- **Exercises 1, 2 and 5.** Jacobian fluency. Get the layout right (rows = old variables $x, y, z$; columns = new variables) and the $3 \times 3$ expansion in 5 clean; everything else in the section depends on it.
- **Exercise 7 or 9.** Finding an image by mapping the boundary one side at a time, exactly as in Example 1. Exercise 9 shows a non-linear map bending a straight side ($u = v$) into a parabola.
- **Exercise 13.** The standard ellipse trick: a linear scaling turns an ellipse into the unit disk, after which polar coordinates finish the job. Exercises 17 and 22 use the same idea.
- **Exercise 15 or 16.** Regions bounded by hyperbolas and lines through the origin, where the "new variables" are read directly off the boundary curves. In 16 you are given $u, v$ in terms of $x, y$ (that is, $T^{-1}$): either solve for $x, y$, or use the fact that $\partial(x,y)/\partial(u,v) = 1 \big/ \big(\partial(u,v)/\partial(x,y)\big)$.
- **Exercise 21.** The direct analogue of Example 3; do it right after reading that example.
- **Exercise 23.** A tilted square: the substitution $u = x + y$, $v = x - y$ turns it into an ordinary square.
- **Exercise 24.** A proof-style exercise and the one with the most reach: it is the computation behind the density of a sum of two random variables.

**Things to watch.**

- The Jacobian in Theorem 9 is $\partial(x, y)/\partial(u, v)$, old over new. When the problem gives $u, v$ as functions of $x, y$, you either invert or take the reciprocal; do not just compute $\partial(u, v)/\partial(x, y)$ and use it as is.
- Always take the **absolute value** of the Jacobian (in Exercise 3 the determinant changes sign, and the natural substitution in Exercise 21 has a negative one).
- Set the limits from the region $S$ in the new variables, never from $R$.
- Exercise 17(b) needs care with units: the answer is in cubic kilometres, and comparing it with the sphere volume $\tfrac43\pi(6371)^3$ shows how small the polar flattening is.
