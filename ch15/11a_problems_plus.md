# Chapter 15 — Problems Plus

*Covers pp. 1024–1025 of the book (PDF pp. 1052–1053). The challenge problems at the end of Chapter 15 (Multiple Integrals), Problems 1–11. I give each problem as Stewart states it, then a short strategy note on the first moves. There are no full solutions here, because working these out yourself is the whole point.*

*These pages have no figures and no exercise badges. Problem 10 refers back to Figure 4 of Section 15.4 (the polar subrectangles $R_{ij}$).*

---

## How to approach these problems

Every problem on these two pages rests on one of three ideas from the chapter:

1. **Split the region to match the integrand.** A greatest-integer function or a $\max$ is piecewise smooth. Cut the domain along the curves where it switches formula, and on each piece you have an ordinary integral (Problems 1, 2).
2. **Change the order or the variables.** Problems 3, 8 and 11 are single integrals that turn easy once you write them as double or triple integrals and reverse the order (Fubini, Section 15.2–15.3). Problems 4, 6 and 9 use a change of variables, with a Jacobian (Section 15.9) or with the cylindrical and spherical formulas (Sections 15.7–15.8).
3. **Series inside integrals.** Problems 5 and 7 expand the integrand as a geometric series and integrate term by term (Sections 11.10–11.11).

---

## Problem 1

**1.** If $[\![x]\!]$ denotes the greatest integer in $x$, evaluate the integral
$$\iint_R [\![x + y]\!]\,dA$$
where $R = \{(x, y) \mid 1 \le x \le 3,\ 2 \le y \le 5\}$.

*Strategy.* On $R$ the sum $x + y$ runs from $3$ to $8$, and $[\![x + y]\!]$ is constant on each strip $k \le x + y < k + 1$. Draw the diagonal lines $x + y = 4, 5, 6, 7$ across the $2 \times 3$ rectangle. The integral is then $\sum k \cdot (\text{area of strip } k)$, and every area is a triangle, a trapezoid or a parallelogram you can find by elementary geometry. As a check, the strip areas must add up to $6$.

---

## Problem 2

**2.** Evaluate the integral
$$\int_0^1\!\!\int_0^1 e^{\max\{x^2,\,y^2\}}\,dy\,dx$$
where $\max\{x^2, y^2\}$ means the larger of the numbers $x^2$ and $y^2$.

*Strategy.* On the unit square, $x^2 \ge y^2$ exactly when $x \ge y$. The diagonal $y = x$ therefore splits the square into two triangles: on the lower one the integrand is $e^{x^2}$, on the upper one it is $e^{y^2}$. You cannot integrate $e^{x^2}$ in elementary terms, so pick the order of integration on each triangle so that the inner integral produces a factor $x$ (or $y$) in front of $e^{x^2}$ (or $e^{y^2}$). Then the outer integral is a substitution. By symmetry the two pieces are equal.

---

## Problem 3

**3.** Find the average value of the function $f(x) = \displaystyle\int_x^1 \cos(t^2)\,dt$ on the interval $[0, 1]$.

*Strategy.* The average value is
$$f_{\text{ave}} = \frac{1}{1 - 0}\int_0^1 f(x)\,dx = \int_0^1\!\!\int_x^1 \cos(t^2)\,dt\,dx,$$
where $f_{\text{ave}}$ is the average of $f$ over $[0,1]$, $x$ is the outer variable and $t$ the inner one. This is a double integral over the triangle $0 \le x \le t \le 1$. In the given order the inner integral has no elementary antiderivative. Reverse the order: integrating in $x$ first produces a factor $t$, and $t\cos(t^2)$ integrates by the substitution $u = t^2$. (Integration by parts with $u = f(x)$, $dv = dx$ gives the same result.)

---

## Problem 4

**4.** If $\mathbf{a}$, $\mathbf{b}$, and $\mathbf{c}$ are constant vectors, $\mathbf{r}$ is the position vector $x\,\mathbf{i} + y\,\mathbf{j} + z\,\mathbf{k}$, and $E$ is given by the inequalities $0 \le \mathbf{a}\cdot\mathbf{r} \le \alpha$, $0 \le \mathbf{b}\cdot\mathbf{r} \le \beta$, $0 \le \mathbf{c}\cdot\mathbf{r} \le \gamma$, show that
$$\iiint_E (\mathbf{a}\cdot\mathbf{r})(\mathbf{b}\cdot\mathbf{r})(\mathbf{c}\cdot\mathbf{r})\,dV = \frac{(\alpha\beta\gamma)^2}{8\,|\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|}$$

*Strategy.* Here $\alpha, \beta, \gamma$ are positive constants bounding the three dot products. $E$ is a parallelepiped whose faces are the planes $\mathbf{a}\cdot\mathbf{r} = 0, \alpha$ and so on. Change variables to $u = \mathbf{a}\cdot\mathbf{r}$, $v = \mathbf{b}\cdot\mathbf{r}$, $w = \mathbf{c}\cdot\mathbf{r}$. This is a linear map, so it turns $E$ into the box $[0,\alpha]\times[0,\beta]\times[0,\gamma]$ and the integrand into $uvw$. The Jacobian $\partial(u,v,w)/\partial(x,y,z)$ is the determinant whose rows are $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$, which is the scalar triple product $\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})$ (Section 12.4). You need its reciprocal for $dV$ (Section 15.9). This only works if that triple product is nonzero. After that the box integral factors into three one-variable integrals.

---

## Problem 5

**5.** The double integral $\displaystyle\int_0^1\!\!\int_0^1 \frac{1}{1 - xy}\,dx\,dy$ is an improper integral and could be defined as the limit of double integrals over the rectangle $[0, t] \times [0, t]$ as $t \to 1^-$. But if we expand the integrand as a geometric series, we can express the integral as the sum of an infinite series. Show that
$$\int_0^1\!\!\int_0^1 \frac{1}{1 - xy}\,dx\,dy = \sum_{n=1}^{\infty} \frac{1}{n^2}$$

*Strategy.* For $|xy| < 1$,
$$\frac{1}{1 - xy} = \sum_{n=0}^{\infty} (xy)^n,$$
where $n$ is the summation index. Integrate term by term over the square: $\int_0^1\!\int_0^1 x^n y^n\,dx\,dy = \dfrac{1}{(n+1)^2}$. Then shift the index. To be careful, do the computation on $[0,t]\times[0,t]$ with $t < 1$, where the series converges uniformly, and let $t \to 1^-$. All the terms are positive, so the limit and the sum can be exchanged.

---

## Problem 6

**6.** Leonhard Euler was able to find the exact sum of the series in Problem 5. In 1736 he proved that
$$\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}$$
In this problem we ask you to prove this fact by evaluating the double integral in Problem 5. Start by making the change of variables
$$x = \frac{u - v}{\sqrt{2}} \qquad y = \frac{u + v}{\sqrt{2}}$$
This gives a rotation about the origin through the angle $\pi/4$. You will need to sketch the corresponding region in the $uv$-plane.

[*Hint:* If, in evaluating the integral, you encounter either of the expressions $(1 - \sin\theta)/\cos\theta$ or $(\cos\theta)/(1 + \sin\theta)$, you might like to use the identity $\cos\theta = \sin((\pi/2) - \theta)$ and the corresponding identity for $\sin\theta$.]

*Strategy.* A rotation has Jacobian $1$, and $xy = \tfrac12(u^2 - v^2)$, so
$$1 - xy = \frac{2 - u^2 + v^2}{2}.$$
The unit square becomes a square standing on a vertex. It runs from $u = 0$ to $u = \sqrt2$ and is symmetric in $v$. Use that symmetry to work with $v \ge 0$, and split at $u = \sqrt2/2$, where the upper boundary changes from $v = u$ to $v = \sqrt2 - u$. The inner $v$-integrals have the form $\int dv/(a^2 + v^2)$ with $a^2 = 2 - u^2$, which gives arctangents. Then substitute $u = \sqrt2\sin\theta$ in the outer integrals. This is where Stewart's hint about the half-angle identities comes in: they turn each arctangent into a linear function of $\theta$.

---

## Problem 7

**7.** (a) Show that
$$\int_0^1\!\!\int_0^1\!\!\int_0^1 \frac{1}{1 - xyz}\,dx\,dy\,dz = \sum_{n=1}^{\infty} \frac{1}{n^3}$$
(Nobody has ever been able to find the exact value of the sum of this series.)

(b) Show that
$$\int_0^1\!\!\int_0^1\!\!\int_0^1 \frac{1}{1 + xyz}\,dx\,dy\,dz = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^3}$$
Use this equation to evaluate the triple integral correct to two decimal places.

*Strategy.* (a) Use the same idea as in Problem 5, one dimension up. Expand $\sum (xyz)^n$; each term integrates to $1/(n+1)^3$. (The sum is $\zeta(3)$, Apéry's constant. Apéry proved in 1978 that it is irrational, but no closed form is known.) (b) Now $\dfrac{1}{1 + xyz} = \sum (-1)^n (xyz)^n$. The resulting series alternates, so the Alternating Series Estimation Theorem (Section 11.5) tells you how many terms you need: add terms until the next term is below $0.005$.

---

## Problem 8

**8.** Show that
$$\int_0^{\infty} \frac{\arctan \pi x - \arctan x}{x}\,dx = \frac{\pi}{2}\ln \pi$$
by first expressing the integral as an iterated integral.

*Strategy.* Write the numerator as an integral in a new variable $y$:
$$\arctan \pi x - \arctan x = \int_1^{\pi} \frac{x}{1 + x^2 y^2}\,dy,$$
since $\dfrac{\partial}{\partial y}\arctan(xy) = \dfrac{x}{1 + x^2y^2}$. Divide by $x$ and you have a double integral over $0 \le x < \infty$, $1 \le y \le \pi$. Reverse the order. The inner $x$-integral $\int_0^\infty dx/(1 + x^2y^2)$ equals $\pi/(2y)$, and what is left is a logarithm. (This is a Frullani-type integral; the same trick shows $\int_0^\infty (f(ax) - f(bx))/x\,dx$ depends only on $a/b$ and the limits of $f$.)

---

## Problem 9

**9.** (a) Show that when Laplace's equation
$$\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} + \frac{\partial^2 u}{\partial z^2} = 0$$
is written in cylindrical coordinates, it becomes
$$\frac{\partial^2 u}{\partial r^2} + \frac{1}{r}\frac{\partial u}{\partial r} + \frac{1}{r^2}\frac{\partial^2 u}{\partial \theta^2} + \frac{\partial^2 u}{\partial z^2} = 0$$

(b) Show that when Laplace's equation is written in spherical coordinates, it becomes
$$\frac{\partial^2 u}{\partial \rho^2} + \frac{2}{\rho}\frac{\partial u}{\partial \rho} + \frac{\cot\phi}{\rho^2}\frac{\partial u}{\partial \phi} + \frac{1}{\rho^2}\frac{\partial^2 u}{\partial \phi^2} + \frac{1}{\rho^2\sin^2\phi}\frac{\partial^2 u}{\partial \theta^2} = 0$$

*Strategy.* In the formulas, $u$ is the unknown function; $r, \theta, z$ are cylindrical coordinates ($x = r\cos\theta$, $y = r\sin\theta$); $\rho, \theta, \phi$ are spherical coordinates (distance from the origin, the same $\theta$, and the angle from the positive $z$-axis). This problem uses the Chain Rule of Section 14.5, not integration. (a) $z$ is unchanged, so you only have to convert $u_{xx} + u_{yy}$ to polar form. Compute $u_r$, $u_{rr}$, $u_\theta$, $u_{\theta\theta}$ in terms of $u_x$, $u_y$, $u_{xx}$, $u_{xy}$, $u_{yy}$, and combine $u_{rr} + \frac1r u_r + \frac1{r^2}u_{\theta\theta}$. (b) Do it in two stages rather than all at once. The map $(z, r) \mapsto (\rho, \phi)$ has the same form as $(x, y) \mapsto (r, \theta)$, because $z = \rho\cos\phi$ and $r = \rho\sin\phi$. So part (a) gives $u_{zz} + u_{rr}$ for free. You only have to rewrite the leftover term $\frac1r u_r$ in terms of $u_\rho$ and $u_\phi$.

---

## Problem 10

**10.** (a) A lamina has constant density $\rho$ and takes the shape of a disk with center the origin and radius $R$. Use Newton's Law of Gravitation (see Section 13.4) to show that the magnitude of the force of attraction that the lamina exerts on a body with mass $m$ located at the point $(0, 0, d)$ on the positive $z$-axis is
$$F = 2\pi G m \rho d\left(\frac{1}{d} - \frac{1}{\sqrt{R^2 + d^2}}\right)$$
[*Hint:* Divide the disk as in Figure 4 in Section 15.4 and first compute the vertical component of the force exerted by the polar subrectangle $R_{ij}$.]

(b) Show that the magnitude of the force of attraction of a lamina with density $\rho$ that occupies an entire plane on an object with mass $m$ located at a distance $d$ from the plane is
$$F = 2\pi G m \rho$$
Notice that this expression does not depend on $d$.

*Strategy.* In the formula, $F$ is the magnitude of the force, $G$ the gravitational constant, $m$ the body's mass, $\rho$ the lamina's mass per unit area, $d$ the body's height above the disk, and $R$ the disk's radius. (a) A polar subrectangle at radius $r$ has mass about $\rho\,r\,\Delta r\,\Delta\theta$ and is at distance $\sqrt{r^2 + d^2}$ from the body. By symmetry the horizontal components cancel. The vertical component is the force magnitude times $d/\sqrt{r^2 + d^2}$. That gives
$$F = \int_0^{2\pi}\!\!\int_0^R \frac{G m \rho\, d\, r}{(r^2 + d^2)^{3/2}}\,dr\,d\theta,$$
which you can do with the substitution $w = r^2 + d^2$. (b) Let $R \to \infty$ in (a). The answer does not depend on $d$, which is why the gravitational (or electric) field of an infinite sheet is uniform.

---

## Problem 11

**11.** If $f$ is continuous, show that
$$\int_0^x\!\!\int_0^y\!\!\int_0^z f(t)\,dt\,dz\,dy = \frac{1}{2}\int_0^x (x - t)^2 f(t)\,dt$$

*Strategy.* The region of integration is $0 \le t \le z \le y \le x$. Reverse the order so that $t$ is the outer variable. For fixed $t$, the inner integrals in $z$ and $y$ (with $t \le z \le y \le x$) do not involve $f$ at all. They just measure the area of a triangle in the $zy$-plane, which is $\tfrac12(x - t)^2$. This is the $n = 3$ case of Cauchy's formula for repeated integration: $n$ nested integrals of $f$ equal $\dfrac{1}{(n-1)!}\displaystyle\int_0^x (x - t)^{n-1} f(t)\,dt$, where $n$ is the number of nested integrals and $t$ is the variable of $f$. Another way to check it is to differentiate both sides with respect to $x$ three times.

---

## Study guide

- **Must-do:** Problems 2, 3 and 11. Each one is a reversal of the order of integration, and that skill comes up again and again in probability (computing $P(X < Y)$, convolutions) and in Chapter 16.
- **Change of variables:** Problem 4, then Problem 6. Problem 6 is long, but it is the classic double-integral proof of $\sum 1/n^2 = \pi^2/6$.
- **Series and integrals:** Problems 5 and 7 together. Problem 7(b) is good practice with alternating-series error bounds.
- **Physics:** Problem 10, together with Problem 9 if you will meet PDEs (heat, diffusion, or the Black–Scholes equation, which reduces to the heat equation).

---

*End of Chapter 15. Chapter 16 (Vector Calculus) begins on p. 1026.*
