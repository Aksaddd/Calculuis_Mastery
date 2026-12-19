# Section 15.2 — Iterated Integrals

*Covers pp. 959–964 of the book (PDF pp. 987–992). How to turn a double integral over a rectangle into two ordinary integrals done one after the other, why Fubini's Theorem says the order does not matter, and how to choose the order that keeps the work short. Examples 1–5.*

---

## From one hard limit to two easy integrals

In Section 15.1 you met the double integral $\iint_R f(x, y)\,dA$ as a limit of double Riemann sums. That definition is the right way to *think* about the integral (volume, total mass, total probability), but it is a miserable way to *compute* it, exactly as the limit-of-sums definition of $\int_a^b f(x)\,dx$ was miserable before the Fundamental Theorem of Calculus arrived. This section gives the two-variable shortcut: you peel the double integral apart into two single integrals, and each of those can be done with the FTC and every technique from Chapters 5 and 7.

### Partial integration

Let $f$ be integrable on the rectangle $R = [a, b] \times [c, d]$. The symbol
$$\int_c^d f(x, y)\,dy$$
means: freeze $x$, treat $f(x, y)$ as a function of $y$ alone, and integrate it from $y = c$ to $y = d$. Stewart calls this **partial integration with respect to $y$**, and the name is deliberate: it is the integral counterpart of a partial derivative, where you also hold every variable but one fixed.

The result no longer contains $y$ (it has been integrated out), but it still depends on which $x$ you froze. So it is a function of $x$:
$$A(x) = \int_c^d f(x, y)\,dy$$
Here $A(x)$ is the value of the inner integral for that fixed $x$; $c$ and $d$ are the bottom and top edges of the rectangle in the $y$-direction.

### The iterated integral

Now integrate this new function $A$ over the $x$-interval:

> **Equation (1).**
> $$\int_a^b A(x)\,dx = \int_a^b \left[ \int_c^d f(x, y)\,dy \right] dx$$
> Here $a, b$ are the $x$-limits of the rectangle, $c, d$ its $y$-limits, and $A(x)$ the inner integral just defined.

The right-hand side is an **iterated integral**. The brackets are normally dropped:

> **Equation (2).**
> $$\int_a^b \int_c^d f(x, y)\,dy\,dx = \int_a^b \left[ \int_c^d f(x, y)\,dy \right] dx$$
> Integrate in $y$ first (from $c$ to $d$), then in $x$ (from $a$ to $b$).

The other order is defined the same way:

> **Equation (3).**
> $$\int_c^d \int_a^b f(x, y)\,dx\,dy = \int_c^d \left[ \int_a^b f(x, y)\,dx \right] dy$$
> Integrate in $x$ first with $y$ held fixed (from $a$ to $b$), then integrate the resulting function of $y$ from $c$ to $d$.

The reading rule in both is **inside out**: the innermost differential ($dy$ in (2), $dx$ in (3)) goes with the innermost pair of limits. A very common slip is to pair the limits with the wrong variable; the limits written closest to $f$ always belong to the differential written closest to $f$.

### Example 1 — Both orders of the same integrand

Evaluate the iterated integrals
(a) $\displaystyle \int_0^3 \int_1^2 x^2 y\,dy\,dx$ (b) $\displaystyle \int_1^2 \int_0^3 x^2 y\,dx\,dy$

*Solution.* (a) The inner integral is in $y$, so $x$ behaves as a constant and $x^2$ comes along for the ride:
$$\int_1^2 x^2 y\,dy = \left[ x^2 \frac{y^2}{2} \right]_{y=1}^{y=2} = x^2\left(\frac{2^2}{2}\right) - x^2\left(\frac{1^2}{2}\right) = \tfrac{3}{2}x^2$$
So in this example the cross-section function is $A(x) = \tfrac32 x^2$. Integrating it from $0$ to $3$:
$$\int_0^3 \int_1^2 x^2 y\,dy\,dx = \int_0^3 \tfrac32 x^2\,dx = \left[ \frac{x^3}{2} \right]_0^3 = \frac{27}{2}$$

(b) This time $x$ is integrated first and $y$ is the constant:
$$\int_1^2 \int_0^3 x^2 y\,dx\,dy = \int_1^2 \left[ \frac{x^3}{3}\,y \right]_{x=0}^{x=3} dy = \int_1^2 9y\,dy = \left[ 9\,\frac{y^2}{2} \right]_1^2 = 9\left(2 - \tfrac12\right) = \frac{27}{2}$$

Notice the annotation $y = 1$, $y = 2$ (or $x = 0$, $x = 3$) on the evaluation brackets. Writing which variable you are substituting into is cheap insurance against plugging the limits into the wrong letter.

---

## Fubini's Theorem

The two answers in Example 1 agree, and that is no accident. For any reasonable integrand the two iterated integrals (2) and (3) are equal, and both equal the double integral. This is the integral twin of Clairaut's Theorem ($f_{xy} = f_{yx}$): in both cases, under a continuity hypothesis, the order in which you apply two one-variable operations does not matter.

> **Theorem 4 — Fubini's Theorem.** If $f$ is continuous on the rectangle $R = \{(x, y) \mid a \le x \le b,\ c \le y \le d\}$, then
> $$\iint_R f(x, y)\,dA = \int_a^b \int_c^d f(x, y)\,dy\,dx = \int_c^d \int_a^b f(x, y)\,dx\,dy$$
> Here $R$ is the rectangle of integration, $dA$ the area element, and $a, b, c, d$ its edges. More generally, the conclusion still holds if $f$ is only bounded on $R$, its discontinuities lie on finitely many smooth curves, and the iterated integrals exist.

> **Note (historical).** The theorem bears the name of Guido Fubini (1879–1943), who proved a very general version in 1907; the case of continuous functions had already been known to Augustin-Louis Cauchy nearly a hundred years earlier.

Two remarks you should carry forward:

- The hypothesis matters. Exercise 37 shows a function, blowing up at a corner of the square, for which the two iterated integrals come out *different*. Fubini's Theorem is not violated there because that function is neither continuous nor bounded on $R$.
- In probability, Fubini is what lets you compute $P(X \le 1, Y \le 2)$ for a joint density by integrating one variable then the other, and what justifies $E[g(X)h(Y)] = E[g(X)]\,E[h(Y)]$ for independent variables (see Equation 5 below).

### Why it is true (for $f \ge 0$)

Stewart does not prove the theorem, but the picture makes it believable. When $f \ge 0$, $\iint_R f\,dA$ is the volume $V$ of the solid $S$ above $R$ and below $z = f(x, y)$. Chapter 6 already gave a formula for volumes by slicing:
$$V = \int_a^b A(x)\,dx$$
where $A(x)$ is the area of the cross-section of $S$ cut by the plane perpendicular to the $x$-axis at position $x$. That cross-section is the region under the curve $C$ with equation $z = f(x, y)$, $x$ fixed, $c \le y \le d$, so its area is a single integral in $y$:
$$A(x) = \int_c^d f(x, y)\,dy$$
Putting the two together,
$$\iint_R f(x, y)\,dA = V = \int_a^b A(x)\,dx = \int_a^b \int_c^d f(x, y)\,dy\,dx$$
Slicing instead with planes perpendicular to the $y$-axis gives the other order, $\int_c^d \int_a^b f(x, y)\,dx\,dy$. Both are the same volume, so they must agree. The partial integration $A(x)$ is literally "area of a slice".

> **Figure 1 — Slicing perpendicular to the x-axis.** A solid sits over the rectangle $[a, b] \times [c, d]$ in the $xy$-plane, with a curved top $z = f(x, y)$. A vertical plane at a fixed $x$ (between $a$ and $b$) cuts it; the slice is shaded and labelled $A(x)$, and its upper edge is the curve $C$: $z = f(x, y)$ for $c \le y \le d$.

```plot
{ "type": "3d", "title": "Figure 1 — The slice at fixed x has area A(x)", "width": 480, "height": 380,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 3]},
  "surfaces": [{"fn": "1.6 + 0.4*sin(1.5*x) + 0.25*y*y", "x": [0.2, 1.8], "y": [0.3, 1.7], "grid": 18, "color": "#7fb0d9"}],
  "curves3d": [
    {"x": "1.1", "y": "t", "z": "1.6 + 0.4*sin(1.65) + 0.25*t*t", "t": [0.3, 1.7], "color": "#24603a"},
    {"x": "1.1", "y": "0.3", "z": "t", "t": [0, 2.0213], "color": "#24603a"},
    {"x": "1.1", "y": "1.7", "z": "t", "t": [0, 2.7213], "color": "#24603a"},
    {"x": "1.1", "y": "t", "z": "0", "t": [0.3, 1.7], "color": "#24603a"}
  ],
  "points3d": [{"at": [1.1, 1.0, 1.2], "label": "A(x)"}, {"at": [1.1, 1.0, 2.25], "label": "C"}] }
```

> **Figure 2 — Slicing perpendicular to the y-axis.** The same solid, now cut by a vertical plane at a fixed $y$ between $c$ and $d$; the slice's area is $\int_a^b f(x, y)\,dx$, and integrating it in $y$ gives the other iterated integral.

```plot
{ "type": "3d", "title": "Figure 2 — The slice at fixed y", "width": 480, "height": 380,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 3]},
  "surfaces": [{"fn": "1.6 + 0.4*sin(1.5*x) + 0.25*y*y", "x": [0.2, 1.8], "y": [0.3, 1.7], "grid": 18, "color": "#7fb0d9"}],
  "curves3d": [
    {"x": "t", "y": "1.0", "z": "1.85 + 0.4*sin(1.5*t)", "t": [0.2, 1.8], "color": "#24603a"},
    {"x": "0.2", "y": "1.0", "z": "t", "t": [0, 1.9682], "color": "#24603a"},
    {"x": "1.8", "y": "1.0", "z": "t", "t": [0, 2.0189], "color": "#24603a"},
    {"x": "t", "y": "1.0", "z": "0", "t": [0.2, 1.8], "color": "#24603a"}
  ] }
```

(Stewart's Visual 15.2, online, animates these two slicings.)

### Example 2 — A negative double integral, both ways

Evaluate $\displaystyle\iint_R (x - 3y^2)\,dA$, where $R = \{(x, y) \mid 0 \le x \le 2,\ 1 \le y \le 2\}$. (This is the integral that Example 3 of Section 15.1 could only estimate.)

*Solution 1 ($y$ first).* By Fubini's Theorem,
$$\iint_R (x - 3y^2)\,dA = \int_0^2 \int_1^2 (x - 3y^2)\,dy\,dx = \int_0^2 \Big[ xy - y^3 \Big]_{y=1}^{y=2} dx$$
The bracket is $(2x - 8) - (x - 1) = x - 7$, so
$$= \int_0^2 (x - 7)\,dx = \left[ \frac{x^2}{2} - 7x \right]_0^2 = 2 - 14 = -12$$

*Solution 2 ($x$ first).*
$$\iint_R (x - 3y^2)\,dA = \int_1^2 \int_0^2 (x - 3y^2)\,dx\,dy = \int_1^2 \left[ \frac{x^2}{2} - 3xy^2 \right]_{x=0}^{x=2} dy$$
$$= \int_1^2 (2 - 6y^2)\,dy = \Big[ 2y - 2y^3 \Big]_1^2 = (4 - 16) - (2 - 2) = -12$$

> **Note (negative answers).** A negative value is perfectly legitimate. Here $f(x, y) = x - 3y^2$ is negative everywhere on $R$ (its largest value is $2 - 3 = -1$), so the integral is not a volume; it is *minus* the volume of the solid lying below $R$ and above the graph of $f$, as Figure 3 shows.

> **Figure 3 — The surface z = x − 3y² over R.** The rectangle $R$ sits in the plane $z = 0$; the surface hangs entirely below it, from about $z = -1$ (corner $x = 2$, $y = 1$) down to $z = -12$ (corner $x = 0$, $y = 2$). Axes: $x$ from 0 to 2, $y$ from 0 to 2, $z$ from $-12$ to 0.

```plot
{ "type": "3d", "title": "Figure 3 — z = x − 3y² lies below R", "width": 480, "height": 380,
  "box": {"x": [0, 2], "y": [0, 2], "z": [-12, 0]},
  "surfaces": [{"fn": "x - 3*y*y", "x": [0, 2], "y": [1, 2], "grid": 20, "color": "#d98b5f"},
               {"fn": "0", "x": [0, 2], "y": [1, 2], "grid": 4, "color": "#9ab7d6"}],
  "points3d": [{"at": [1, 1.5, 0], "label": "R"}] }
```

### Example 3 — When one order is much easier

Evaluate $\displaystyle\iint_R y \sin(xy)\,dA$, where $R = [1, 2] \times [0, \pi]$.

*Solution 1 ($x$ first).* With $y$ fixed, $y\sin(xy)$ is exactly the derivative of $-\cos(xy)$ with respect to $x$ (the chain rule produces the factor $y$). So the inner integral is immediate:
$$\iint_R y\sin(xy)\,dA = \int_0^\pi \int_1^2 y\sin(xy)\,dx\,dy = \int_0^\pi \Big[ -\cos(xy) \Big]_{x=1}^{x=2} dy$$
$$= \int_0^\pi (-\cos 2y + \cos y)\,dy = \Big[ -\tfrac12 \sin 2y + \sin y \Big]_0^\pi = 0$$

*Solution 2 ($y$ first).* Reversing the order,
$$\iint_R y\sin(xy)\,dA = \int_1^2 \int_0^\pi y\sin(xy)\,dy\,dx$$
Now the inner integral needs integration by parts, with
$$u = y,\quad dv = \sin(xy)\,dy,\qquad du = dy,\quad v = -\frac{\cos(xy)}{x}$$
($x$ is a nonzero constant here since $1 \le x \le 2$). Then
$$\int_0^\pi y\sin(xy)\,dy = \left[ -\frac{y\cos(xy)}{x} \right]_{y=0}^{y=\pi} + \frac1x\int_0^\pi \cos(xy)\,dy = -\frac{\pi\cos\pi x}{x} + \frac{1}{x^2}\Big[ \sin(xy) \Big]_{y=0}^{y=\pi}$$
$$= -\frac{\pi\cos\pi x}{x} + \frac{\sin\pi x}{x^2}$$
To integrate the first term in $x$, use parts again with $u = 1/x$, $dv = -\pi\cos\pi x\,dx$, so $du = -dx/x^2$ and $v = -\sin\pi x$:
$$\int \left( -\frac{\pi\cos\pi x}{x} \right) dx = -\frac{\sin\pi x}{x} - \int \frac{\sin\pi x}{x^2}\,dx$$
The leftover integral cancels exactly against the second term, so
$$\int \left( -\frac{\pi\cos\pi x}{x} + \frac{\sin\pi x}{x^2} \right) dx = -\frac{\sin\pi x}{x}$$
and therefore
$$\int_1^2 \int_0^\pi y\sin(xy)\,dy\,dx = \left[ -\frac{\sin\pi x}{x} \right]_1^2 = -\frac{\sin 2\pi}{2} + \sin\pi = 0$$

> **Note (choose the order).** In Example 2 the two orders cost the same; in Example 3 the first is a two-line computation and the second needs integration by parts twice plus a lucky cancellation. Before you start, look at the integrand and ask which variable it is easiest to antidifferentiate in *first*. A factor that is the inner derivative of something (here the $y$ in $y\sin(xy)$, when integrating in $x$) is the classic signal.

> **Note (signed volume).** When $f$ takes both signs, $\iint_R f\,dA = V_1 - V_2$, where $V_1$ is the volume above $R$ and below the graph and $V_2$ the volume below $R$ and above the graph. The zero in Example 3 says these two volumes are equal (Figure 4). Same idea as a single integral being "area above minus area below".

> **Figure 4 — z = y sin(xy) over [1, 2] × [0, π].** The surface is above the $xy$-plane where $0 < xy < \pi$ and below it where $\pi < xy < 2\pi$, so it rises over the part of $R$ near the $x$-axis and dips under the part farther out in $y$. Axes: $x$ from 1 to 2, $y$ from 0 to $\pi$.

```plot
{ "type": "3d", "title": "Figure 4 — z = y sin(xy): equal volumes above and below", "width": 480, "height": 380,
  "box": {"x": [1, 2], "y": [0, 3.1416], "z": [-3, 3]},
  "surfaces": [{"fn": "y*sin(x*y)", "x": [1, 2], "y": [0, 3.1416], "grid": 26, "color": "#8bbf7a"}] }
```

### Example 4 — A volume from Section 15.1, now exactly

Find the volume of the solid $S$ bounded by the elliptic paraboloid $x^2 + 2y^2 + z = 16$, the planes $x = 2$ and $y = 2$, and the three coordinate planes.

*Solution.* Solving for $z$, the top of $S$ is $z = 16 - x^2 - 2y^2$, and the base is the square $R = [0, 2] \times [0, 2]$ (Figure 5). Section 15.1 (Example 1) could only estimate this volume with Riemann sums; now Fubini does it exactly:
$$V = \iint_R (16 - x^2 - 2y^2)\,dA = \int_0^2 \int_0^2 (16 - x^2 - 2y^2)\,dx\,dy$$
$$= \int_0^2 \Big[ 16x - \tfrac13 x^3 - 2y^2 x \Big]_{x=0}^{x=2} dy = \int_0^2 \left( \tfrac{88}{3} - 4y^2 \right) dy$$
(since $32 - \tfrac83 - 4y^2 = \tfrac{88}{3} - 4y^2$)
$$= \Big[ \tfrac{88}{3}y - \tfrac43 y^3 \Big]_0^2 = \tfrac{176}{3} - \tfrac{32}{3} = 48$$
Compare with Section 15.1, where the upper-right-corner Riemann sum with $m = n = 2$ gave only 34 (an underestimate, because the surface decreases as you move toward the upper right corners). Exact answers are what let you judge how good an approximation scheme is.

> **Figure 5 — The solid under z = 16 − x² − 2y² over [0, 2] × [0, 2].** The top surface falls from $z = 16$ at the origin to $z = 4$ at the corner $(2, 2)$; axes $x, y$ from 0 to 2, $z$ from 0 to 16.

```plot
{ "type": "3d", "title": "Figure 5 — z = 16 − x² − 2y² over the square [0, 2] × [0, 2]", "width": 480, "height": 380,
  "box": {"x": [0, 2], "y": [0, 2], "z": [0, 16]},
  "surfaces": [{"fn": "16 - x*x - 2*y*y", "x": [0, 2], "y": [0, 2], "grid": 20, "color": "#c98fd1"}],
  "curves3d": [
    {"x": "2", "y": "0", "z": "t", "t": [0, 12], "color": "#555"},
    {"x": "0", "y": "2", "z": "t", "t": [0, 8], "color": "#555"},
    {"x": "2", "y": "2", "z": "t", "t": [0, 4], "color": "#555"}
  ] }
```

---

## Products of a function of x and a function of y

A special case is worth memorising. Suppose the integrand **separates**: $f(x, y) = g(x)\,h(y)$, with $R = [a, b] \times [c, d]$. Fubini gives
$$\iint_R f(x, y)\,dA = \int_c^d \left[ \int_a^b g(x)\,h(y)\,dx \right] dy$$
In the inner integral $y$ is fixed, so $h(y)$ is a constant and can be pulled out; then $\int_a^b g(x)\,dx$ is a plain number and can be pulled out of the outer integral:
$$\int_c^d \left[ h(y) \left( \int_a^b g(x)\,dx \right) \right] dy = \int_a^b g(x)\,dx \int_c^d h(y)\,dy$$

> **Equation (5).**
> $$\iint_R g(x)\,h(y)\,dA = \int_a^b g(x)\,dx \int_c^d h(y)\,dy \qquad \text{where } R = [a, b] \times [c, d]$$
> Here $g$ is a function of $x$ alone, $h$ a function of $y$ alone, $[a, b]$ the $x$-side and $[c, d]$ the $y$-side of the rectangle.

Both conditions are needed: the integrand must factor, **and** the region must be a rectangle (constant limits). In probability this is exactly why, for independent $X$ and $Y$ with joint density $f_X(x) f_Y(y)$ on a rectangle, probabilities of "rectangle" events split into a product $P(a \le X \le b)\,P(c \le Y \le d)$.

### Example 5 — A separable integrand

If $R = [0, \pi/2] \times [0, \pi/2]$, then by Equation 5,
$$\iint_R \sin x\cos y\,dA = \int_0^{\pi/2} \sin x\,dx \int_0^{\pi/2} \cos y\,dy = \Big[ -\cos x \Big]_0^{\pi/2} \Big[ \sin y \Big]_0^{\pi/2} = 1 \cdot 1 = 1$$

> **Note.** Since $\sin x\cos y > 0$ on the interior of $R$, the answer 1 is the volume of the solid above $R$ and below the surface in Figure 6.

> **Figure 6 — z = sin x cos y over [0, π/2] × [0, π/2].** The surface is 0 along the edges $x = 0$ and $y = \pi/2$ and rises to its maximum 1 at the corner $(\pi/2, 0)$.

```plot
{ "type": "3d", "title": "Figure 6 — z = sin x cos y over [0, π/2]²", "width": 480, "height": 380,
  "box": {"x": [0, 1.5708], "y": [0, 1.5708], "z": [0, 1]},
  "surfaces": [{"fn": "sin(x)*cos(y)", "x": [0, 1.5708], "y": [0, 1.5708], "grid": 22, "color": "#e0b15c"}] }
```

---

## Summary

- $\int_c^d f(x, y)\,dy$ treats $x$ as a constant; the result $A(x)$ is the area of a slice.
- Iterated integrals are read inside out: innermost differential with innermost limits.
- **Fubini (4):** for continuous $f$ on a rectangle, $\iint_R f\,dA$ equals either iterated integral.
- Choose the order that makes the inner antiderivative easy (Example 3).
- Separable integrand on a rectangle: the double integral is a product of two single integrals (5).

---

*End of the exposition of Section 15.2. The next unit gives Exercises 1–38.*
