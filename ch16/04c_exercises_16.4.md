# Section 16.4 — Exercises

*Covers pp. 1060–1061 of the book (PDF pp. 1088–1089). Full set: Exercises 1–29. Stewart groups them by task; I keep his groupings and numbering, restating each problem in my own words with the mathematics unchanged.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Two methods: directly and by Green's Theorem (Exercises 1–4)

**1–4.** Evaluate the line integral two ways: (a) directly, by parametrizing the curve, and (b) by Green's Theorem.

**1.** $\displaystyle\oint_C (x - y)\,dx + (x + y)\,dy$, where $C$ is the circle centred at the origin with radius $2$.

**2.** $\displaystyle\oint_C xy\,dx + x^2\,dy$, where $C$ is the rectangle with vertices $(0,0)$, $(3,0)$, $(3,1)$, $(0,1)$.

**3.** `[HINT]` $\displaystyle\oint_C xy\,dx + x^2y^3\,dy$, where $C$ is the triangle with vertices $(0,0)$, $(1,0)$, $(1,2)$.

**4.** $\displaystyle\oint_C x\,dx + y\,dy$, where $C$ is made of the segment from $(0,1)$ to $(0,0)$, the segment from $(0,0)$ to $(1,0)$, and the arc of the parabola $y = 1 - x^2$ from $(1,0)$ to $(0,1)$.

---

## Green's Theorem on positively oriented curves (Exercises 5–10)

**5–10.** Use Green's Theorem to evaluate the line integral along the given curve, which is positively oriented.

**5.** $\displaystyle\int_C xy^2\,dx + 2x^2y\,dy$, where $C$ is the triangle with vertices $(0,0)$, $(2,2)$, $(2,4)$.

**6.** $\displaystyle\int_C \cos y\,dx + x^2\sin y\,dy$, where $C$ is the rectangle with vertices $(0,0)$, $(5,0)$, $(5,2)$, $(0,2)$.

**7.** `[HINT]` $\displaystyle\int_C \bigl(y + e^{\sqrt{x}}\bigr)\,dx + (2x + \cos y^2)\,dy$, where $C$ is the boundary of the region enclosed by the parabolas $y = x^2$ and $x = y^2$.

**8.** $\displaystyle\int_C xe^{-2x}\,dx + (x^4 + 2x^2y^2)\,dy$, where $C$ is the boundary of the region between the circles $x^2 + y^2 = 1$ and $x^2 + y^2 = 4$.

**9.** `[HINT]` $\displaystyle\int_C y^3\,dx - x^3\,dy$, where $C$ is the circle $x^2 + y^2 = 4$.

**10.** $\displaystyle\int_C \sin y\,dx + x\cos y\,dy$, where $C$ is the ellipse $x^2 + xy + y^2 = 1$.

---

## Green's Theorem for vector fields; watch the orientation (Exercises 11–14)

**11–14.** Use Green's Theorem to evaluate $\int_C \mathbf F \cdot d\mathbf r$. Before applying the theorem, check which way the curve is oriented.

**11.** $\mathbf F(x,y) = \bigl\langle \sqrt{x} + y^3,\ x^2 + \sqrt{y}\,\bigr\rangle$; $C$ is the arc of $y = \sin x$ from $(0,0)$ to $(\pi,0)$ followed by the line segment from $(\pi,0)$ back to $(0,0)$.

**12.** $\mathbf F(x,y) = \langle y^2\cos x,\ x^2 + 2y\sin x\rangle$; $C$ is the triangle traversed from $(0,0)$ to $(2,6)$ to $(2,0)$ to $(0,0)$.

**13.** $\mathbf F(x,y) = \langle e^x + x^2y,\ e^y - xy^2\rangle$; $C$ is the circle $x^2 + y^2 = 25$ traversed clockwise.

**14.** $\mathbf F(x,y) = \bigl\langle y - \ln(x^2 + y^2),\ 2\tan^{-1}(y/x)\bigr\rangle$; $C$ is the circle $(x-2)^2 + (y-3)^2 = 1$ traversed counterclockwise.

---

## Verifying Green's Theorem with a CAS (Exercises 15–16)

**15–16.** `[CAS]` Check Green's Theorem by using a computer algebra system to compute both the line integral and the double integral.

**15.** `[CAS]` $P(x,y) = y^2e^x$, $Q(x,y) = x^2e^y$; $C$ is the line segment from $(-1,1)$ to $(1,1)$ followed by the arc of the parabola $y = 2 - x^2$ from $(1,1)$ back to $(-1,1)$.

**16.** `[CAS]` $P(x,y) = 2x - x^3y^5$, $Q(x,y) = x^3y^8$; $C$ is the ellipse $4x^2 + y^2 = 4$.

---

## Work and area (Exercises 17–21)

**17.** `[HINT]` Use Green's Theorem to find the work done by the force $\mathbf F(x,y) = x(x + y)\,\mathbf i + xy^2\,\mathbf j$ on a particle that moves from the origin along the $x$-axis to $(1,0)$, then along the line segment to $(0,1)$, and then back down the $y$-axis to the origin.

**18.** A particle starts at $(-2,0)$, moves along the $x$-axis to $(2,0)$, and then returns to its starting point along the semicircle $y = \sqrt{4 - x^2}$. Use Green's Theorem to find the work done on it by the force field $\mathbf F(x,y) = \langle x,\ x^3 + 3xy^2\rangle$.

**19.** Use one of the area formulas in (5) to find the area under one arch of the cycloid $x = t - \sin t$, $y = 1 - \cos t$.

**20.** `[GRAPH]` A circle $C$ of radius $1$ rolls around the outside of the circle $x^2 + y^2 = 16$. A fixed point $P$ on $C$ traces a curve called an *epicycloid*, with parametric equations $x = 5\cos t - \cos 5t$, $y = 5\sin t - \sin 5t$. Graph the epicycloid and use (5) to find the area it encloses.

**21.** `[HINT]`
(a) If $C$ is the line segment joining $(x_1, y_1)$ to $(x_2, y_2)$, show that
$$\int_C x\,dy - y\,dx = x_1y_2 - x_2y_1.$$
(b) If the vertices of a polygon, listed counterclockwise, are $(x_1, y_1), (x_2, y_2), \ldots, (x_n, y_n)$, show that the polygon's area is
$$A = \tfrac12\bigl[(x_1y_2 - x_2y_1) + (x_2y_3 - x_3y_2) + \cdots + (x_{n-1}y_n - x_ny_{n-1}) + (x_ny_1 - x_1y_n)\bigr].$$
Here $A$ is the area and $(x_i, y_i)$ is the $i$-th vertex; the last term closes the loop from vertex $n$ back to vertex $1$.
(c) Find the area of the pentagon with vertices $(0,0)$, $(2,1)$, $(1,3)$, $(0,2)$, $(-1,1)$.

---

## Centroids and moments of inertia (Exercises 22–26)

**22.** Let $D$ be a region bounded by a simple closed path $C$ in the $xy$-plane. Use Green's Theorem to prove that the centroid $(\bar x, \bar y)$ of $D$ is given by
$$\bar x = \frac{1}{2A}\oint_C x^2\,dy, \qquad \bar y = -\frac{1}{2A}\oint_C y^2\,dx,$$
where $A$ is the area of $D$ and $\bar x$, $\bar y$ are the average $x$- and $y$-coordinates over $D$.

**23.** Use Exercise 22 to find the centroid of a quarter-disk of radius $a$.

**24.** Use Exercise 22 to find the centroid of the triangle with vertices $(0,0)$, $(a,0)$, $(a,b)$, where $a > 0$ and $b > 0$.

**25.** A plane lamina of constant density $\rho(x,y) = \rho$ occupies a region in the $xy$-plane bounded by a simple closed path $C$. Show that its moments of inertia about the axes are
$$I_x = -\frac{\rho}{3}\oint_C y^3\,dx, \qquad I_y = \frac{\rho}{3}\oint_C x^3\,dy.$$
Here $I_x = \iint_D y^2\rho\,dA$ is the moment of inertia about the $x$-axis and $I_y = \iint_D x^2\rho\,dA$ the moment about the $y$-axis (Section 15.5).

**26.** Use Exercise 25 to find the moment of inertia of a circular disk of radius $a$ and constant density $\rho$ about a diameter. (Compare with Example 4 in Section 15.5.)

---

## Theory (Exercises 27–29)

**27.** `[HINT]` Let $\mathbf F$ be the vector field of Example 5. Show that $\oint_C \mathbf F \cdot d\mathbf r = 0$ for every simple closed path $C$ that neither passes through nor encloses the origin.

**28.** Finish the proof of the special case of Green's Theorem by proving Equation 3.

**29.** Use Green's Theorem to prove the change-of-variables formula for double integrals (Formula 15.9.9) in the case $f(x,y) = 1$:
$$\iint_R dx\,dy = \iint_S \left|\frac{\partial(x,y)}{\partial(u,v)}\right| du\,dv.$$
Here $R$ is the region in the $xy$-plane that corresponds to the region $S$ in the $uv$-plane under the transformation $x = g(u,v)$, $y = h(u,v)$, and $\partial(x,y)/\partial(u,v)$ is its Jacobian.
[Stewart's hint, paraphrased: the left side is the area $A(R)$, so start from the first formula in (5); rewrite the line integral over $\partial R$ as a line integral over $\partial S$, then apply Green's Theorem in the $uv$-plane.]

---

## Study guide

**Must-do core.**
- **1 or 3** — doing one problem both ways is the best way to believe the theorem and to see how much work it saves.
- **7, 8, 9** — the classic "ugly terms vanish" set: $e^{\sqrt x}$, $\cos y^2$ and $xe^{-2x}$ all drop out of $Q_x - P_y$; 8 is a region with a hole (Unit 2), 9 is a polar double integral.
- **11 and 13** — orientation traps: both curves are *clockwise*, so Green's Theorem gives the negative of the line integral.
- **17 or 18** — work as a line integral, converted to an area integral.
- **19 and 21** — area formulas (5); 21(b) is the shoelace formula used in surveying and computational geometry.
- **27** — the companion to Example 5; together they show why simple-connectedness matters.

**Good practice.** 5, 6, 10, 12, 22–24 (centroids via the boundary), 25–26.

**Theory and proof.** 28 mirrors the proof of Equation 2 with a type II region; 29 is a slick proof that the Jacobian really is the area scale factor.

**Common traps.**
- Forgetting the sign flip when $C$ is clockwise (11, 12, 13).
- Applying Green's Theorem to a curve that is not closed: in 15, 17, 18 the path *is* closed only after all the pieces are included.
- Using the theorem when $P$ or $Q$ is undefined inside the region (check 14: the circle stays away from the origin and from the line $x = 0$).
