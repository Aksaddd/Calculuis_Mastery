# Chapter 15 — Review

*Covers pp. 1021–1023 of the book (PDF pp. 1049–1051). The Chapter 15 Review: the Concept Check (questions 1–9, each with a compact model answer), the True-False Quiz (statements 1–8, each decided with a reason), and Review Exercises 1–52. Problems Plus starts at the bottom of p. 1023 and lives in its own unit.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (No exercise in this review carries one.)
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## How to use this review

Chapter 15 is one idea applied over and over: chop a region into small pieces, add up "function value × size of piece", and pass to the limit. Everything else (Fubini, type I/II regions, polar, cylindrical, spherical, Jacobians) is bookkeeping that tells you **how to describe the region** and **what the size of a small piece is** in the coordinates you chose. When you check yourself on the Concept Check below, ask of every answer: *what is the region, and what is $dA$ or $dV$?*

The answers below are my summaries, not Stewart's text. Try each question cold first, then compare.

---

## Concept Check

**1.** Let $f$ be continuous on a rectangle $R = [a, b] \times [c, d]$.

**(a)** Write a double Riemann sum of $f$. If $f(x, y) \ge 0$, what does the sum represent?

*Answer.* Divide $[a,b]$ into $m$ subintervals of width $\Delta x = (b-a)/m$ and $[c,d]$ into $n$ subintervals of width $\Delta y = (d-c)/n$. This cuts $R$ into $mn$ subrectangles $R_{ij}$, each of area $\Delta A = \Delta x\,\Delta y$. Pick a sample point $(x_{ij}^*, y_{ij}^*)$ in each $R_{ij}$. The double Riemann sum is
$$\sum_{i=1}^{m} \sum_{j=1}^{n} f(x_{ij}^*, y_{ij}^*)\,\Delta A$$
where $i$ counts the column of subrectangles (along $x$), $j$ counts the row (along $y$), and $f(x_{ij}^*, y_{ij}^*)$ is the height of the function above the chosen sample point. If $f \ge 0$, each term is the volume of a thin rectangular column of base $R_{ij}$ and height $f(x_{ij}^*, y_{ij}^*)$, so the sum approximates the volume of the solid lying under the surface $z = f(x, y)$ and above $R$.

**(b)** Define $\iint_R f(x, y)\,dA$ as a limit.

*Answer.*
$$\iint_R f(x, y)\,dA = \lim_{m, n \to \infty} \sum_{i=1}^{m} \sum_{j=1}^{n} f(x_{ij}^*, y_{ij}^*)\,\Delta A$$
with the same symbols as in (a); the limit exists (and is independent of the sample points) whenever $f$ is continuous.

**(c)** Interpret $\iint_R f(x, y)\,dA$ geometrically when $f \ge 0$, and when $f$ changes sign.

*Answer.* For $f \ge 0$ it is the volume $V$ of the solid under the graph of $f$ and above $R$. If $f$ takes both signs it is a *net* volume: $V_1 - V_2$, where $V_1$ is the volume above $R$ and below the part of the graph that lies above the $xy$-plane, and $V_2$ is the volume between $R$ and the part of the graph that dips below the plane. This is the exact analogue of "area above minus area below" from single-variable integrals.

**(d)** How do you evaluate $\iint_R f(x, y)\,dA$?

*Answer.* By Fubini's Theorem, as an iterated integral in either order:
$$\iint_R f(x, y)\,dA = \int_a^b \int_c^d f(x, y)\,dy\,dx = \int_c^d \int_a^b f(x, y)\,dx\,dy$$
The inner integral treats the other variable as a constant. Choose the order that makes the inner antiderivative easiest.

**(e)** State the Midpoint Rule for double integrals.

*Answer.*
$$\iint_R f(x, y)\,dA \approx \sum_{i=1}^{m} \sum_{j=1}^{n} f(\bar{x}_i, \bar{y}_j)\,\Delta A$$
where $\bar{x}_i$ is the midpoint of the $i$th subinterval $[x_{i-1}, x_i]$ of $[a,b]$, $\bar{y}_j$ is the midpoint of the $j$th subinterval $[y_{j-1}, y_j]$ of $[c,d]$, and $\Delta A$ is the area of one subrectangle. It is a Riemann sum whose sample points are the centres of the subrectangles; it is usually much more accurate than corner-point sums.

**(f)** Write an expression for the average value of $f$.

*Answer.*
$$f_{\text{ave}} = \frac{1}{A(R)} \iint_R f(x, y)\,dA$$
where $A(R) = (b-a)(d-c)$ is the area of $R$. Geometrically, a box of base $R$ and height $f_{\text{ave}}$ has the same volume as the solid under the graph.

**2.** **(a)** How do you define $\iint_D f(x, y)\,dA$ for a bounded region $D$ that is not a rectangle?

*Answer.* Enclose $D$ in a rectangle $R$ and define $F(x,y) = f(x,y)$ for $(x,y)$ in $D$ and $F(x,y) = 0$ for points of $R$ outside $D$. Then $\iint_D f\,dA = \iint_R F\,dA$. Padding with zeros adds nothing, so the choice of $R$ does not matter.

**(b)** What is a type I region, and how do you integrate over one?

*Answer.* $D = \{(x, y) \mid a \le x \le b,\ g_1(x) \le y \le g_2(x)\}$: it lies between two vertical lines $x = a$, $x = b$ and between the graphs of two continuous functions of $x$ (lower boundary $g_1$, upper boundary $g_2$). Then
$$\iint_D f(x, y)\,dA = \int_a^b \int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\,dx$$
Picture a vertical line at position $x$: it enters $D$ at $y = g_1(x)$ and leaves at $y = g_2(x)$.

**(c)** What is a type II region, and how do you integrate over one?

*Answer.* $D = \{(x, y) \mid c \le y \le d,\ h_1(y) \le x \le h_2(y)\}$: it lies between horizontal lines $y = c$, $y = d$ and between the graphs of two continuous functions of $y$ (left boundary $h_1$, right boundary $h_2$). Then
$$\iint_D f(x, y)\,dA = \int_c^d \int_{h_1(y)}^{h_2(y)} f(x, y)\,dx\,dy$$

**(d)** What properties do double integrals have?

*Answer.* With $f, g$ integrable on $D$ and $c$ a constant:
- linearity: $\iint_D [f + g]\,dA = \iint_D f\,dA + \iint_D g\,dA$ and $\iint_D cf\,dA = c\iint_D f\,dA$;
- comparison: if $f(x,y) \ge g(x,y)$ on $D$ then $\iint_D f\,dA \ge \iint_D g\,dA$;
- additivity: if $D = D_1 \cup D_2$ with $D_1, D_2$ overlapping only along boundaries, $\iint_D f\,dA = \iint_{D_1} f\,dA + \iint_{D_2} f\,dA$;
- area: $\iint_D 1\,dA = A(D)$, the area of $D$;
- bounds (Property 11): if $m \le f(x,y) \le M$ on $D$, where $m$ and $M$ are constants, then $m\,A(D) \le \iint_D f\,dA \le M\,A(D)$.

**3.** How do you change a double integral from rectangular to polar coordinates, and why would you?

*Answer.* Substitute $x = r\cos\theta$, $y = r\sin\theta$, describe the region in $r$ and $\theta$, and replace $dA$ by $r\,dr\,d\theta$. For a polar rectangle $R = \{(r, \theta) \mid 0 \le a \le r \le b,\ \alpha \le \theta \le \beta\}$ (with $0 \le \beta - \alpha \le 2\pi$),
$$\iint_R f(x, y)\,dA = \int_\alpha^\beta \int_a^b f(r\cos\theta, r\sin\theta)\,r\,dr\,d\theta$$
Here $r$ is the distance from the origin and $\theta$ the angle from the positive $x$-axis. The extra factor $r$ is the area-stretch of the polar grid: a small polar box has sides $dr$ and $r\,d\theta$. You switch when the region is a disk, annulus, sector or is bounded by polar curves, or when the integrand involves $x^2 + y^2$ (which becomes $r^2$). The factor $r$ is the most common thing students forget.

**4.** A lamina occupies a plane region $D$ with density $\rho(x, y)$ (mass per unit area). Write double integrals for:

*Answer.*
- **(a) mass** $\;m = \iint_D \rho(x, y)\,dA$;
- **(b) moments about the axes** $\;M_x = \iint_D y\,\rho(x, y)\,dA$ (about the $x$-axis, so the lever arm is the distance $y$), $\;M_y = \iint_D x\,\rho(x, y)\,dA$ (about the $y$-axis, lever arm $x$);
- **(c) center of mass** $\;(\bar{x}, \bar{y})$ with $\bar{x} = M_y/m$, $\bar{y} = M_x/m$ — note the crossed subscripts;
- **(d) moments of inertia** $\;I_x = \iint_D y^2 \rho\,dA$, $\;I_y = \iint_D x^2 \rho\,dA$, and about the origin $I_0 = \iint_D (x^2 + y^2)\rho\,dA = I_x + I_y$. Each uses the *squared* distance to the axis (or point).

**5.** Let $f$ be a joint density function of continuous random variables $X$ and $Y$.

*Answer.*
- **(a)** $P(a \le X \le b,\ c \le Y \le d) = \displaystyle\int_a^b \int_c^d f(x, y)\,dy\,dx$, the volume under the density above that rectangle.
- **(b)** $f(x, y) \ge 0$ everywhere, and $\displaystyle\iint_{\mathbb{R}^2} f(x, y)\,dA = 1$ (total probability is one).
- **(c)** The means are $\mu_1 = \displaystyle\iint_{\mathbb{R}^2} x\,f(x, y)\,dA$ for $X$ and $\mu_2 = \displaystyle\iint_{\mathbb{R}^2} y\,f(x, y)\,dA$ for $Y$ — the same formulas as a center of mass with total mass 1. This is the bridge to quantitative work: expected payoffs of two correlated quantities are double integrals against a joint density.

**6.** **(a)** Define the triple integral of $f$ over a rectangular box $B = [a,b] \times [c,d] \times [r,s]$.

*Answer.* Cut $B$ into $lmn$ sub-boxes $B_{ijk}$ of volume $\Delta V = \Delta x\,\Delta y\,\Delta z$, choose a sample point $(x_{ijk}^*, y_{ijk}^*, z_{ijk}^*)$ in each, and set
$$\iiint_B f(x, y, z)\,dV = \lim_{l, m, n \to \infty} \sum_{i=1}^{l} \sum_{j=1}^{m} \sum_{k=1}^{n} f(x_{ijk}^*, y_{ijk}^*, z_{ijk}^*)\,\Delta V$$
where $l, m, n$ are the numbers of subdivisions in the $x$-, $y$- and $z$-directions.

**(b)** How do you evaluate $\iiint_B f\,dV$?

*Answer.* Fubini again: as an iterated integral in any of the six orders, e.g. $\int_r^s \int_c^d \int_a^b f(x, y, z)\,dx\,dy\,dz$.

**(c)** How do you define $\iiint_E f\,dV$ for a bounded solid $E$ that is not a box?

*Answer.* Enclose $E$ in a box $B$, extend $f$ by zero outside $E$ to a function $F$ on $B$, and define $\iiint_E f\,dV = \iiint_B F\,dV$.

**(d)–(f)** What are type 1, 2 and 3 solid regions, and how do you integrate over each?

*Answer.* Each type is "between two graphs" over a plane region $D$ that is the projection of $E$ onto a coordinate plane:
- **Type 1:** $E = \{(x, y, z) \mid (x, y) \in D,\ u_1(x, y) \le z \le u_2(x, y)\}$, where $D$ is the projection on the $xy$-plane and $u_1, u_2$ are the bottom and top surfaces. Then $\iiint_E f\,dV = \iint_D \left[\int_{u_1(x,y)}^{u_2(x,y)} f(x, y, z)\,dz\right] dA$.
- **Type 2:** $E = \{(x, y, z) \mid (y, z) \in D,\ u_1(y, z) \le x \le u_2(y, z)\}$, $D$ in the $yz$-plane, back and front surfaces $u_1, u_2$. Then $\iiint_E f\,dV = \iint_D \left[\int_{u_1(y,z)}^{u_2(y,z)} f\,dx\right] dA$.
- **Type 3:** $E = \{(x, y, z) \mid (x, z) \in D,\ u_1(x, z) \le y \le u_2(x, z)\}$, $D$ in the $xz$-plane, left and right surfaces $u_1, u_2$. Then $\iiint_E f\,dV = \iint_D \left[\int_{u_1(x,z)}^{u_2(x,z)} f\,dy\right] dA$.

Then evaluate the remaining double integral over $D$ as a type I or II plane region.

**7.** A solid occupies $E$ with density $\rho(x, y, z)$ (mass per unit volume). Write expressions for:

*Answer.*
- **(a)** mass $m = \iiint_E \rho\,dV$;
- **(b)** moments about the coordinate planes $M_{yz} = \iiint_E x\rho\,dV$, $M_{xz} = \iiint_E y\rho\,dV$, $M_{xy} = \iiint_E z\rho\,dV$ (the lever arm is the distance to the named plane);
- **(c)** center of mass $\bar{x} = M_{yz}/m$, $\bar{y} = M_{xz}/m$, $\bar{z} = M_{xy}/m$;
- **(d)** moments of inertia $I_x = \iiint_E (y^2 + z^2)\rho\,dV$, $I_y = \iiint_E (x^2 + z^2)\rho\,dV$, $I_z = \iiint_E (x^2 + y^2)\rho\,dV$; each integrand is the squared distance from the point to that axis, times density.

**8.** **(a)** How do you change a triple integral to cylindrical coordinates?

*Answer.* Put $x = r\cos\theta$, $y = r\sin\theta$, $z = z$ (polar coordinates in the $xy$-plane, height unchanged), and $dV = r\,dz\,dr\,d\theta$. For $E = \{(r, \theta, z) \mid \alpha \le \theta \le \beta,\ h_1(\theta) \le r \le h_2(\theta),\ u_1(r\cos\theta, r\sin\theta) \le z \le u_2(r\cos\theta, r\sin\theta)\}$,
$$\iiint_E f\,dV = \int_\alpha^\beta \int_{h_1(\theta)}^{h_2(\theta)} \int_{u_1}^{u_2} f(r\cos\theta, r\sin\theta, z)\,r\,dz\,dr\,d\theta$$

**(b)** How do you change to spherical coordinates?

*Answer.* Put $x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$, where $\rho \ge 0$ is the distance from the origin, $\phi \in [0, \pi]$ is the angle down from the positive $z$-axis and $\theta$ is the usual polar angle; then $dV = \rho^2\sin\phi\,d\rho\,d\theta\,d\phi$. For a spherical wedge $a \le \rho \le b$, $\alpha \le \theta \le \beta$, $c \le \phi \le d$,
$$\iiint_E f\,dV = \int_c^d \int_\alpha^\beta \int_a^b f(\rho\sin\phi\cos\theta, \rho\sin\phi\sin\theta, \rho\cos\phi)\,\rho^2\sin\phi\,d\rho\,d\theta\,d\phi$$
Watch out: in this chapter $\rho$ means density in 7 and distance in 8. In mass problems in spherical coordinates rename the density (say $\delta$).

**(c)** When would you use them?

*Answer.* Cylindrical: symmetry about an axis — cylinders, paraboloids $z = x^2 + y^2$, cones, integrands containing $x^2 + y^2$. Spherical: symmetry about a point — balls, spherical shells, cones $\phi = c$, integrands containing $x^2 + y^2 + z^2$.

**9.** **(a)** For a transformation $T$ given by $x = g(u, v)$, $y = h(u, v)$, what is the Jacobian?

*Answer.*
$$\frac{\partial(x, y)}{\partial(u, v)} = \begin{vmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[2mm] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v} \end{vmatrix} = \frac{\partial x}{\partial u}\frac{\partial y}{\partial v} - \frac{\partial x}{\partial v}\frac{\partial y}{\partial u}$$
the local area-scaling factor of $T$: a tiny $du\,dv$ rectangle is sent to a near-parallelogram of area $\left|\partial(x,y)/\partial(u,v)\right| du\,dv$.

**(b)** How do you change variables in a double integral?

*Answer.* If $T$ is a $C^1$ one-to-one transformation (except perhaps on the boundary) with nonzero Jacobian, mapping a region $S$ of the $uv$-plane onto $R$ in the $xy$-plane, then
$$\iint_R f(x, y)\,dA = \iint_S f\big(x(u, v), y(u, v)\big) \left|\frac{\partial(x, y)}{\partial(u, v)}\right| du\,dv$$
Note the absolute value. Polar coordinates are the special case with Jacobian $r$.

**(c)** In a triple integral?

*Answer.* The same, with the $3 \times 3$ Jacobian of $x = g(u,v,w)$, $y = h(u,v,w)$, $z = k(u,v,w)$:
$$\iiint_R f(x, y, z)\,dV = \iiint_S f\big(x(u,v,w), y(u,v,w), z(u,v,w)\big) \left|\frac{\partial(x, y, z)}{\partial(u, v, w)}\right| du\,dv\,dw$$
where $\partial(x,y,z)/\partial(u,v,w)$ is the determinant whose rows are the partial derivatives of $x$, $y$, $z$ with respect to $u$, $v$, $w$. Spherical coordinates are the special case with Jacobian $\rho^2\sin\phi$.

---

## True-False Quiz

Decide whether each statement is true or false. If true, say why; if false, say why or give a counterexample.

**1.** $\displaystyle\int_{-1}^{2} \int_0^6 x^2 \sin(x - y)\,dx\,dy = \int_0^6 \int_{-1}^{2} x^2 \sin(x - y)\,dy\,dx$

*Answer.* **True.** The integrand is continuous on the rectangle $[0, 6] \times [-1, 2]$ and both sides integrate over that same rectangle in opposite orders, so Fubini's Theorem makes them equal. Check that the limits travel with their variable: $x$ runs over $[0,6]$ and $y$ over $[-1,2]$ on both sides.

**2.** $\displaystyle\int_0^1 \int_0^x \sqrt{x + y^2}\,dy\,dx = \int_0^x \int_0^1 \sqrt{x + y^2}\,dx\,dy$

*Answer.* **False.** The left side is a number. On the right, the outer limit $x$ is a variable that has already been integrated out by the inner $dx$, so the expression is not even meaningful as a number. Reversing order over a non-rectangular region means redescribing the region: here $D = \{0 \le x \le 1,\ 0 \le y \le x\}$ becomes $\{0 \le y \le 1,\ y \le x \le 1\}$, so the correct swap is $\int_0^1 \int_y^1 \sqrt{x + y^2}\,dx\,dy$. The rule: the outer integral's limits must always be constants.

**3.** $\displaystyle\int_1^2 \int_3^4 x^2 e^y\,dy\,dx = \int_1^2 x^2\,dx \int_3^4 e^y\,dy$

*Answer.* **True.** Over a rectangle, an integrand that factors as $g(x)h(y)$ gives $\iint_R g(x)h(y)\,dA = \left(\int_a^b g(x)\,dx\right)\left(\int_c^d h(y)\,dy\right)$: the inner integral pulls $x^2$ out as a constant, leaving a constant that comes outside the outer integral.

**4.** $\displaystyle\int_{-1}^{1} \int_0^1 e^{x^2 + y^2} \sin y\,dx\,dy = 0$

*Answer.* **True.** Let $g(y) = \int_0^1 e^{x^2 + y^2}\sin y\,dx = e^{y^2}\sin y \int_0^1 e^{x^2}\,dx$. Since $e^{y^2}$ is even and $\sin y$ is odd, $g$ is odd, and the integral of an odd function over the symmetric interval $[-1, 1]$ is $0$. (You never need to integrate $e^{x^2}$, which has no elementary antiderivative.)

**5.** If $D$ is the disk $x^2 + y^2 \le 4$, then $\displaystyle\iint_D \sqrt{4 - x^2 - y^2}\,dA = \frac{16}{3}\pi$.

*Answer.* **True.** $z = \sqrt{4 - x^2 - y^2}$ is the upper hemisphere of radius 2, so the integral is half the volume of a ball of radius 2: $\tfrac12 \cdot \tfrac43\pi(2)^3 = \tfrac{16}{3}\pi$. (In polar coordinates: $\int_0^{2\pi}\int_0^2 \sqrt{4 - r^2}\,r\,dr\,d\theta = 2\pi \cdot \tfrac83$.)

**6.** $\displaystyle\int_1^4 \int_0^1 \left(x^2 + \sqrt{y}\right)\sin(x^2 y^2)\,dx\,dy \le 9$

*Answer.* **True.** On the rectangle $0 \le x \le 1$, $1 \le y \le 4$ we have $x^2 + \sqrt{y} \le 1 + 2 = 3$ and $\sin(x^2y^2) \le 1$, so the integrand is at most $3$. The rectangle has area $1 \cdot 3 = 3$, so by Property 11 the integral is at most $3 \cdot 3 = 9$. This is the standard "bound the integrand, multiply by the area" estimate.

**7.** The integral $\displaystyle\int_0^{2\pi} \int_0^2 \int_r^2 dz\,dr\,d\theta$ represents the volume enclosed by the cone $z = \sqrt{x^2 + y^2}$ and the plane $z = 2$.

*Answer.* **False.** The limits describe the right solid (above the cone $z = r$, below $z = 2$, over the disk $r \le 2$), but the volume element in cylindrical coordinates is $r\,dz\,dr\,d\theta$; the factor $r$ is missing. The correct volume is $\int_0^{2\pi}\int_0^2\int_r^2 r\,dz\,dr\,d\theta = \tfrac{8\pi}{3}$, whereas the given integral equals $4\pi$.

**8.** The integral $\displaystyle\iiint_E k r^3\,dz\,dr\,d\theta$ represents the moment of inertia about the $z$-axis of a solid $E$ with constant density $k$.

*Answer.* **True.** $I_z = \iiint_E (x^2 + y^2)\,k\,dV$. In cylindrical coordinates $x^2 + y^2 = r^2$ and $dV = r\,dz\,dr\,d\theta$, so the integrand becomes $k\,r^2 \cdot r = k r^3$.

---

## Exercises

**1.** A contour map of a function $f$ on the square $R = [0, 3] \times [0, 3]$ is shown. Estimate $\iint_R f(x, y)\,dA$ by a Riemann sum with nine terms, using the upper right corners of the squares as sample points.

> **Figure — Exercise 1: contour map of f on [0, 3] × [0, 3].** The square is divided by the lines $x = 1, 2$ and $y = 1, 2$ into nine unit squares. Level curves labelled $1$ through $10$ (plus two unlabelled ones in the top right corner) sweep from the lower left to the upper right; each starts nearly vertical on the $x$-axis and bends to the left as it rises. Level $k \le 6$ meets the $x$-axis at $x = k/2$; level 1 reaches the $y$-axis near $y = 1.2$ and level 6 at the corner $(0, 3)$. Levels $7$–$10$ cross the top edge near $x \approx 0.5, 1.05, 1.55, 2.05$ and the right edge near $y \approx 1.2, 1.7, 2.1, 2.45$, so $f$ increases toward the upper right corner. (The curves below are a reconstruction: the drawn contours match those of $f(x, y) \approx 2x + \tfrac{2}{3}y^2$, whose level-$k$ curve is $x = \tfrac12\left(k - \tfrac23 y^2\right)$.)

```plot
{ "title": "Exercise 1 — contour map of f on [0, 3] × [0, 3]", "width": 420, "height": 420,
  "xRange": [0, 3], "yRange": [0, 3], "xStep": 1, "yStep": 1,
  "lines": [
    {"type": "vertical", "x": 1, "color": "#000"}, {"type": "vertical", "x": 2, "color": "#000"},
    {"type": "vertical", "x": 3, "color": "#000"},
    {"type": "horizontal", "y": 1, "color": "#000"}, {"type": "horizontal", "y": 2, "color": "#000"},
    {"type": "horizontal", "y": 3, "color": "#000"} ],
  "curves": [
    {"param": {"x": "(1 - 2*t*t/3)/2", "y": "t"}, "t": [0, 1.2247], "color": "#d6267a"},
    {"param": {"x": "(2 - 2*t*t/3)/2", "y": "t"}, "t": [0, 1.7321], "color": "#d6267a"},
    {"param": {"x": "(3 - 2*t*t/3)/2", "y": "t"}, "t": [0, 2.1213], "color": "#d6267a"},
    {"param": {"x": "(4 - 2*t*t/3)/2", "y": "t"}, "t": [0, 2.4495], "color": "#d6267a"},
    {"param": {"x": "(5 - 2*t*t/3)/2", "y": "t"}, "t": [0, 2.7386], "color": "#d6267a"},
    {"param": {"x": "(6 - 2*t*t/3)/2", "y": "t"}, "t": [0, 3], "color": "#d6267a"},
    {"param": {"x": "(7 - 2*t*t/3)/2", "y": "t"}, "t": [1.2247, 3], "color": "#d6267a"},
    {"param": {"x": "(8 - 2*t*t/3)/2", "y": "t"}, "t": [1.7321, 3], "color": "#d6267a"},
    {"param": {"x": "(9 - 2*t*t/3)/2", "y": "t"}, "t": [2.1213, 3], "color": "#d6267a"},
    {"param": {"x": "(10 - 2*t*t/3)/2", "y": "t"}, "t": [2.4495, 3], "color": "#d6267a"},
    {"param": {"x": "(11 - 2*t*t/3)/2", "y": "t"}, "t": [2.7386, 3], "color": "#d6267a"} ],
  "annotations": [
    {"x": 0.31, "y": 0.75, "text": "1"}, {"x": 0.56, "y": 1.15, "text": "2"}, {"x": 0.87, "y": 1.37, "text": "3"},
    {"x": 1.12, "y": 1.62, "text": "4"}, {"x": 1.46, "y": 1.77, "text": "5"}, {"x": 1.76, "y": 1.93, "text": "6"},
    {"x": 1.99, "y": 2.13, "text": "7"}, {"x": 2.24, "y": 2.3, "text": "8"}, {"x": 2.47, "y": 2.47, "text": "9"},
    {"x": 2.6, "y": 2.68, "text": "10"} ] }
```

**2.** Estimate the integral of Exercise 1 with the Midpoint Rule.

**3–8.** Calculate the iterated integral.

**3.** $\displaystyle\int_1^2 \int_0^2 (y + 2x e^y)\,dx\,dy$

**4.** $\displaystyle\int_0^1 \int_0^1 y e^{xy}\,dx\,dy$

**5.** $\displaystyle\int_0^1 \int_0^x \cos(x^2)\,dy\,dx$

**6.** $\displaystyle\int_0^1 \int_x^{e^x} 3xy^2\,dy\,dx$

**7.** $\displaystyle\int_0^\pi \int_0^1 \int_0^{\sqrt{1 - y^2}} y\sin x\,dz\,dy\,dx$

**8.** $\displaystyle\int_0^1 \int_0^y \int_x^1 6xyz\,dz\,dx\,dy$

**9–10.** Write $\iint_R f(x, y)\,dA$ as an iterated integral, where $R$ is the region shown and $f$ is an arbitrary continuous function on $R$.

**9.**

> **Figure — Exercise 9: the region R.** The upper half of the annulus between the circles of radius 2 and radius 4 centred at the origin: the shaded region lies above the $x$-axis, outside the semicircle through $(-2, 0)$, $(0, 2)$, $(2, 0)$ and inside the semicircle through $(-4, 0)$, $(0, 4)$, $(4, 0)$. Ticks at $-4, -2, 0, 2, 4$ on the $x$-axis and $2, 4$ on the $y$-axis.

```plot
{ "title": "Exercise 9 — half annulus 2 ≤ r ≤ 4, y ≥ 0", "width": 440, "height": 260,
  "xRange": [-5, 5], "yRange": [-0.5, 5], "xStep": 2, "yStep": 2,
  "fills": [
    {"fn": "sqrt(16 - x*x)", "domain": [-4, -2], "color": "#f0a040", "opacity": 0.4},
    {"fn": "sqrt(16 - x*x)", "fn2": "sqrt(4 - x*x)", "domain": [-2, 2], "color": "#f0a040", "opacity": 0.4},
    {"fn": "sqrt(16 - x*x)", "domain": [2, 4], "color": "#f0a040", "opacity": 0.4} ],
  "curves": [
    {"fn": "sqrt(16 - x*x)", "domain": [-4, 4], "color": "#e07b00"},
    {"fn": "sqrt(4 - x*x)", "domain": [-2, 2], "color": "#e07b00"} ],
  "annotations": [{"x": 1.2, "y": 3, "text": "R"}] }
```

**10.**

> **Figure — Exercise 10: the region R.** The triangle with vertices $(-4, 0)$, $(4, 0)$ and $(0, 4)$, bounded above by the lines $y = x + 4$ (on the left) and $y = 4 - x$ (on the right) and below by the $x$-axis.

```plot
{ "title": "Exercise 10 — triangle with vertices (−4, 0), (4, 0), (0, 4)", "width": 440, "height": 260,
  "xRange": [-5, 5], "yRange": [-0.5, 5], "xStep": 2, "yStep": 2,
  "fills": [{"polygon": [[-4, 0], [4, 0], [0, 4]], "color": "#f0a040", "opacity": 0.4}],
  "curves": [
    {"fn": "x + 4", "domain": [-4, 0], "color": "#e07b00"},
    {"fn": "4 - x", "domain": [0, 4], "color": "#e07b00"} ],
  "points": [{"x": -4, "y": 0, "label": "(−4, 0)"}, {"x": 4, "y": 0, "label": "(4, 0)"}, {"x": 0, "y": 4, "label": "(0, 4)"}],
  "annotations": [{"x": 0.6, "y": 1.6, "text": "R"}] }
```

**11.** Describe the region whose area is given by
$$\int_0^{\pi/2} \int_0^{\sin 2\theta} r\,dr\,d\theta$$

**12.** Describe the solid whose volume is given by the integral below, and evaluate it.
$$\int_0^{\pi/2} \int_0^{\pi/2} \int_1^2 \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$$

**13–14.** Calculate the iterated integral by first reversing the order of integration.

**13.** $\displaystyle\int_0^1 \int_x^1 \cos(y^2)\,dy\,dx$

**14.** $\displaystyle\int_0^1 \int_{\sqrt{y}}^1 \frac{y e^{x^2}}{x^3}\,dx\,dy$

**15–28.** Calculate the value of the multiple integral.

**15.** $\iint_R y e^{xy}\,dA$, where $R = \{(x, y) \mid 0 \le x \le 2,\ 0 \le y \le 3\}$

**16.** $\iint_D xy\,dA$, where $D = \{(x, y) \mid 0 \le y \le 1,\ y^2 \le x \le y + 2\}$

**17.** $\displaystyle\iint_D \frac{y}{1 + x^2}\,dA$, where $D$ is bounded by $y = \sqrt{x}$, $y = 0$, $x = 1$

**18.** $\displaystyle\iint_D \frac{1}{1 + x^2}\,dA$, where $D$ is the triangle with vertices $(0, 0)$, $(1, 1)$, $(0, 1)$

**19.** $\iint_D y\,dA$, where $D$ is the first-quadrant region bounded by the parabolas $x = y^2$ and $x = 8 - y^2$

**20.** $\iint_D y\,dA$, where $D$ is the first-quadrant region above the hyperbola $xy = 1$ and the line $y = x$, and below the line $y = 2$

**21.** $\iint_D (x^2 + y^2)^{3/2}\,dA$, where $D$ is the first-quadrant region bounded by the lines $y = 0$, $y = \sqrt{3}\,x$ and the circle $x^2 + y^2 = 9$

**22.** $\iint_D x\,dA$, where $D$ is the first-quadrant region between the circles $x^2 + y^2 = 1$ and $x^2 + y^2 = 2$

**23.** $\iiint_E xy\,dV$, where $E = \{(x, y, z) \mid 0 \le x \le 3,\ 0 \le y \le x,\ 0 \le z \le x + y\}$

**24.** $\iiint_T xy\,dV$, where $T$ is the solid tetrahedron with vertices $(0, 0, 0)$, $\left(\tfrac13, 0, 0\right)$, $(0, 1, 0)$, $(0, 0, 1)$

**25.** $\iiint_E y^2z^2\,dV$, where $E$ is bounded by the paraboloid $x = 1 - y^2 - z^2$ and the plane $x = 0$

**26.** $\iiint_E z\,dV$, where $E$ is the first-octant solid bounded by the planes $y = 0$, $z = 0$, $x + y = 2$ and the cylinder $y^2 + z^2 = 1$

**27.** $\iiint_E yz\,dV$, where $E$ lies above the plane $z = 0$, below the plane $z = y$, and inside the cylinder $x^2 + y^2 = 4$

**28.** $\iiint_H z^3\sqrt{x^2 + y^2 + z^2}\,dV$, where $H$ is the solid hemisphere of radius 1, centred at the origin, lying above the $xy$-plane

**29–34.** Find the volume of the given solid.

**29.** Under the paraboloid $z = x^2 + 4y^2$ and above the rectangle $R = [0, 2] \times [1, 4]$

**30.** Under the surface $z = x^2 y$ and above the triangle in the $xy$-plane with vertices $(1, 0)$, $(2, 1)$, $(4, 0)$

**31.** The solid tetrahedron with vertices $(0, 0, 0)$, $(0, 0, 1)$, $(0, 2, 0)$, $(2, 2, 0)$

**32.** Bounded by the cylinder $x^2 + y^2 = 4$ and the planes $z = 0$ and $y + z = 3$

**33.** One of the wedges cut from the cylinder $x^2 + 9y^2 = a^2$ by the planes $z = 0$ and $z = mx$

**34.** Above the paraboloid $z = x^2 + y^2$ and below the half-cone $z = \sqrt{x^2 + y^2}$

**35.** A lamina occupies the first-quadrant region $D$ bounded by the parabola $x = 1 - y^2$ and the coordinate axes, with density $\rho(x, y) = y$.
(a) Find its mass.
(b) Find its center of mass.
(c) Find its moments of inertia and radii of gyration about the $x$- and $y$-axes.

**36.** A lamina occupies the first-quadrant part of the disk $x^2 + y^2 \le a^2$.
(a) Find its centroid.
(b) Find its center of mass when the density is $\rho(x, y) = xy^2$.

**37.** Find the centroid of a right circular cone of height $h$ and base radius $a$, placed with its base in the $xy$-plane centred at the origin and its axis along the positive $z$-axis.

**38.** Find the moment of inertia of the cone of Exercise 37 about its axis (the $z$-axis).

**39.** Evaluate by using polar coordinates:
$$\int_0^3 \int_{-\sqrt{9 - x^2}}^{\sqrt{9 - x^2}} (x^3 + xy^2)\,dy\,dx$$

**40.** Evaluate by using spherical coordinates:
$$\int_{-2}^{2} \int_0^{\sqrt{4 - y^2}} \int_{-\sqrt{4 - x^2 - y^2}}^{\sqrt{4 - x^2 - y^2}} y^2\sqrt{x^2 + y^2 + z^2}\,dz\,dx\,dy$$

**41.** `[GRAPH]` Let $D$ be the region bounded by the curves $y = 1 - x^2$ and $y = e^x$. Find the approximate value of $\iint_D y^2\,dA$, using a graphing device to estimate where the curves intersect.

> **Figure — Exercise 41 (not in the book): the curves y = 1 − x² and y = eˣ.** Drawn here so you can see the region: the curves meet at $x = 0$ and again at a negative $x$ near $-0.71$; between those points the parabola lies above the exponential, and $D$ is the sliver between them.

```plot
{ "title": "Exercise 41 — y = 1 − x² and y = eˣ", "width": 420, "height": 280,
  "xRange": [-1.5, 1], "yRange": [-0.5, 2], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "1 - x*x", "fn2": "exp(x)", "domain": [-0.7146, 0]}],
  "curves": [{"fn": "1 - x*x", "label": "y = 1 − x²"}, {"fn": "exp(x)", "color": "#b04a2f", "label": "y = eˣ"}],
  "points": [{"x": 0, "y": 1}, {"x": -0.7146, "y": 0.4894}] }
```

**42.** `[CAS]` Find the center of mass of the solid tetrahedron with vertices $(0, 0, 0)$, $(1, 0, 0)$, $(0, 2, 0)$, $(0, 0, 3)$ and density $\rho(x, y, z) = x^2 + y^2 + z^2$.

**43.** The joint density function of random variables $X$ and $Y$ is
$$f(x, y) = \begin{cases} C(x + y) & \text{if } 0 \le x \le 3,\ 0 \le y \le 2 \\ 0 & \text{otherwise} \end{cases}$$
(a) Find the value of the constant $C$.
(b) Find $P(X \le 2,\ Y \ge 1)$.
(c) Find $P(X + Y \le 1)$.

**44.** A lamp has three bulbs of a type with average lifetime 800 hours. Modelling each bulb's failure time by an exponential density with mean 800, find the probability that all three bulbs fail within a total of 1000 hours.

**45.** Rewrite the integral below as an iterated integral in the order $dx\,dy\,dz$.
$$\int_{-1}^{1} \int_{x^2}^{1} \int_0^{1 - y} f(x, y, z)\,dz\,dy\,dx$$

**46.** Give five other iterated integrals equal to
$$\int_0^2 \int_0^{y^3} \int_0^{y^2} f(x, y, z)\,dz\,dx\,dy$$

**47.** Use the transformation $u = x - y$, $v = x + y$ to evaluate $\iint_R \dfrac{x - y}{x + y}\,dA$, where $R$ is the square with vertices $(0, 2)$, $(1, 1)$, $(2, 2)$, $(1, 3)$.

**48.** Use the transformation $x = u^2$, $y = v^2$, $z = w^2$ to find the volume of the region bounded by the surface $\sqrt{x} + \sqrt{y} + \sqrt{z} = 1$ and the coordinate planes.

**49.** Use the change of variables formula with a suitable transformation to evaluate $\iint_R xy\,dA$, where $R$ is the square with vertices $(0, 0)$, $(1, 1)$, $(2, 0)$, $(1, -1)$.

**50.** The **Mean Value Theorem for double integrals** states that if $f$ is continuous on a plane region $D$ of type I or II, then some point $(x_0, y_0)$ in $D$ satisfies
$$\iint_D f(x, y)\,dA = f(x_0, y_0)\,A(D)$$
where $A(D)$ is the area of $D$. Prove it using the Extreme Value Theorem (14.7.8) and Property 15.3.11 of integrals, modelling the proof on the single-variable version in Section 6.5.

**51.** Let $f$ be continuous on a disk containing the point $(a, b)$, and let $D_r$ be the closed disk of radius $r$ centred at $(a, b)$. Use the Mean Value Theorem for double integrals (Exercise 50) to show that
$$\lim_{r \to 0} \frac{1}{\pi r^2} \iint_{D_r} f(x, y)\,dA = f(a, b)$$

**52.** (a) Evaluate $\displaystyle\iint_D \frac{1}{(x^2 + y^2)^{n/2}}\,dA$, where $n$ is an integer and $D$ is the region between the circles centred at the origin with radii $r$ and $R$, $0 < r < R$.
(b) For which $n$ does the integral in (a) have a limit as $r \to 0^+$?
(c) Find $\displaystyle\iiint_E \frac{1}{(x^2 + y^2 + z^2)^{n/2}}\,dV$, where $E$ is the region between the spheres centred at the origin with radii $r$ and $R$, $0 < r < R$.
(d) For which $n$ does the integral in (c) have a limit as $r \to 0^+$?

---

## Study guide

If time is short, these exercises cover the chapter's distinct skills:

- **1–2** — Riemann and Midpoint sums read from a contour map: the definition in action, and a frequent exam question.
- **5, 13, 14** — integrals that are impossible in the given order ($\cos x^2$, $\cos y^2$, $e^{x^2}$) and easy after reversing. Sketch the region every time.
- **9–10** — choosing coordinates from a picture: 9 is polar, 10 is two type I pieces or one type II region.
- **19, 20, 21** — setting up plane regions; 20 needs a split or a type II description, 21 is polar.
- **24, 26, 27** — triple-integral limits from a verbal description of a solid; the core 3D skill.
- **32, 34** — volumes where cylindrical/polar coordinates turn hard limits into easy ones.
- **35, 37** — mass, centers of mass, moments of inertia; 37 is the classic "use symmetry, then cylindrical coordinates".
- **39, 40** — converting a given rectangular integral to polar or spherical: read the region off the limits first.
- **43–44** — joint densities and probabilities; 44 is a triple integral of a product of exponentials over a tetrahedron, the shape of many reliability and waiting-time calculations.
- **45–46** — reordering triple integrals; draw the projections onto the coordinate planes.
- **47–49** — change of variables: pick $u, v$ so the boundary lines become $u = $ const and $v = $ const, and do not forget $|J|$.
- **52** — when an integral with a singularity at the origin converges: $n < 2$ in the plane, $n < 3$ in space. This dimension-dependent threshold returns in probability (heavy tails) and physics (potentials).

---

*End of the Chapter 15 Review. The next unit covers Problems Plus for Chapter 15.*
