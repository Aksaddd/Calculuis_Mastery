# Section 15.2 — Exercises

*Covers pp. 964–965 of the book (PDF pp. 992–993). Full set: Exercises 1–38. Stewart groups them by task; I keep his groupings and numbering. Exercise prose is paraphrased; all integrands, limits and regions are exactly as in the book.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Partial integration (Exercises 1–2)

**1–2.** Compute $\displaystyle\int_0^5 f(x, y)\,dx$ and $\displaystyle\int_0^1 f(x, y)\,dy$.

**1.** $f(x, y) = 12x^2y^3$

**2.** $f(x, y) = y + xe^y$

## Iterated integrals (Exercises 3–14)

**3–14.** Evaluate the iterated integral.

**3.** `[HINT]` $\displaystyle\int_1^3 \int_0^1 (1 + 4xy)\,dx\,dy$

**4.** $\displaystyle\int_0^1 \int_1^2 (4x^3 - 9x^2y^2)\,dy\,dx$

**5.** $\displaystyle\int_0^2 \int_0^{\pi/2} x\sin y\,dy\,dx$

**6.** $\displaystyle\int_{\pi/6}^{\pi/2} \int_{-1}^{5} \cos y\,dx\,dy$

**7.** $\displaystyle\int_0^2 \int_0^1 (2x + y)^8\,dx\,dy$

**8.** $\displaystyle\int_0^1 \int_1^2 \frac{xe^x}{y}\,dy\,dx$

**9.** `[HINT]` $\displaystyle\int_1^4 \int_1^2 \left( \frac{x}{y} + \frac{y}{x} \right) dy\,dx$

**10.** $\displaystyle\int_0^1 \int_0^3 e^{x + 3y}\,dx\,dy$

**11.** $\displaystyle\int_0^1 \int_0^1 (u - v)^5\,du\,dv$

**12.** $\displaystyle\int_0^1 \int_0^1 xy\sqrt{x^2 + y^2}\,dy\,dx$

**13.** $\displaystyle\int_0^2 \int_0^\pi r\sin^2\theta\,d\theta\,dr$

**14.** $\displaystyle\int_0^1 \int_0^1 \sqrt{s + t}\,ds\,dt$

## Double integrals over rectangles (Exercises 15–22)

**15–22.** Evaluate the double integral.

**15.** $\displaystyle\iint_R (6x^2y^3 - 5y^4)\,dA,\quad R = \{(x, y) \mid 0 \le x \le 3,\ 0 \le y \le 1\}$

**16.** $\displaystyle\iint_R \cos(x + 2y)\,dA,\quad R = \{(x, y) \mid 0 \le x \le \pi,\ 0 \le y \le \pi/2\}$

**17.** `[HINT]` $\displaystyle\iint_R \frac{xy^2}{x^2 + 1}\,dA,\quad R = \{(x, y) \mid 0 \le x \le 1,\ -3 \le y \le 3\}$

**18.** $\displaystyle\iint_R \frac{1 + x^2}{1 + y^2}\,dA,\quad R = \{(x, y) \mid 0 \le x \le 1,\ 0 \le y \le 1\}$

**19.** `[HINT]` $\displaystyle\iint_R x\sin(x + y)\,dA,\quad R = [0, \pi/6] \times [0, \pi/3]$

**20.** $\displaystyle\iint_R \frac{x}{1 + xy}\,dA,\quad R = [0, 1] \times [0, 1]$

**21.** $\displaystyle\iint_R xye^{x^2y}\,dA,\quad R = [0, 1] \times [0, 2]$

**22.** $\displaystyle\iint_R \frac{x}{x^2 + y^2}\,dA,\quad R = [1, 2] \times [0, 1]$

## Sketching solids (Exercises 23–24)

**23–24.** Sketch the solid whose volume the iterated integral represents.

**23.** `[HINT]` $\displaystyle\int_0^1 \int_0^1 (4 - x - 2y)\,dx\,dy$

```plot
{ "type": "3d", "title": "Exercise 23 — the top surface z = 4 − x − 2y over [0, 1]²", "width": 440, "height": 340,
  "box": {"x": [0, 1], "y": [0, 1], "z": [0, 4]},
  "surfaces": [{"fn": "4 - x - 2*y", "x": [0, 1], "y": [0, 1], "grid": 10, "color": "#7fb0d9"}] }
```

**24.** $\displaystyle\int_0^1 \int_0^1 (2 - x^2 - y^2)\,dy\,dx$

## Volumes (Exercises 25–34)

**25.** Find the volume of the solid under the plane $3x + 2y + z = 12$ and above the rectangle $R = \{(x, y) \mid 0 \le x \le 1,\ -2 \le y \le 3\}$.

**26.** Find the volume of the solid under the hyperbolic paraboloid $z = 4 + x^2 - y^2$ and above the square $R = [-1, 1] \times [0, 2]$.

**27.** `[HINT]` Find the volume of the solid under the elliptic paraboloid $x^2/4 + y^2/9 + z = 1$ and above the rectangle $R = [-1, 1] \times [-2, 2]$.

**28.** Find the volume of the solid enclosed by the surface $z = 1 + e^x\sin y$ and the planes $x = \pm 1$, $y = 0$, $y = \pi$, and $z = 0$.

**29.** Find the volume of the solid enclosed by the surface $z = x\sec^2 y$ and the planes $z = 0$, $x = 0$, $x = 2$, $y = 0$, and $y = \pi/4$.

**30.** Find the volume of the solid in the first octant bounded by the cylinder $z = 16 - x^2$ and the plane $y = 5$.

**31.** Find the volume of the solid enclosed by the paraboloid $z = 2 + x^2 + (y - 2)^2$ and the planes $z = 1$, $x = 1$, $x = -1$, $y = 0$, and $y = 4$.

**32.** `[GRAPH]` Graph the solid lying between the surface $z = 2xy/(x^2 + 1)$ and the plane $z = x + 2y$, bounded by the planes $x = 0$, $x = 2$, $y = 0$, and $y = 4$. Then find its volume.

```plot
{ "type": "3d", "title": "Exercise 32 — z = x + 2y (top) and z = 2xy/(x² + 1) (bottom)", "width": 460, "height": 360,
  "box": {"x": [0, 2], "y": [0, 4], "z": [0, 10]},
  "surfaces": [{"fn": "x + 2*y", "x": [0, 2], "y": [0, 4], "grid": 12, "color": "#d98b5f"},
               {"fn": "2*x*y/(x*x + 1)", "x": [0, 2], "y": [0, 4], "grid": 16, "color": "#7fb0d9"}] }
```

**33.** `[CAS]` Use a computer algebra system to find the exact value of $\displaystyle\iint_R x^5y^3e^{xy}\,dA$, where $R = [0, 1] \times [0, 1]$. Then have the CAS draw the solid whose volume the integral gives.

**34.** `[CAS]` Graph the solid between the surfaces $z = e^{-x^2}\cos(x^2 + y^2)$ and $z = 2 - x^2 - y^2$ for $|x| \le 1$, $|y| \le 1$. Use a CAS to approximate its volume to four decimal places.

## Average value (Exercises 35–36)

**35–36.** Find the average value of $f$ over the given rectangle.

**35.** `[HINT]` $f(x, y) = x^2y$; $R$ has vertices $(-1, 0)$, $(-1, 5)$, $(1, 5)$, $(1, 0)$.

**36.** $f(x, y) = e^y\sqrt{x + e^y}$, $R = [0, 4] \times [0, 1]$

## Theory (Exercises 37–38)

**37.** `[CAS]` Use your CAS to compute the iterated integrals
$$\int_0^1 \int_0^1 \frac{x - y}{(x + y)^3}\,dy\,dx \qquad \text{and} \qquad \int_0^1 \int_0^1 \frac{x - y}{(x + y)^3}\,dx\,dy$$
Do the results contradict Fubini's Theorem? Explain what is going on.

**38.** (a) How are Fubini's Theorem and Clairaut's Theorem alike?
(b) Suppose $f(x, y)$ is continuous on $[a, b] \times [c, d]$ and
$$g(x, y) = \int_a^x \int_c^y f(s, t)\,dt\,ds$$
for $a < x < b$, $c < y < d$. Show that $g_{xy} = g_{yx} = f(x, y)$.

---

## Study guide

- **Must-do:** 3, 9, 15, 17, 19, 21, 25, 27, 35, 37.
- **Mechanics (3–14):** pure practice in holding one variable constant. Do 9 and 12 carefully: 9 splits into two separable pieces (Equation 5), 12 needs a substitution in the inner integral.
- **Choose the order (19–22):** 20, 21 and 22 are each easy in one order and painful in the other; deciding which is the real skill, as in Example 3.
- **Separable integrands:** 8, 10, 13, 17, 18 all factor as $g(x)h(y)$, so Equation 5 turns them into products of single integrals.
- **Volumes (25–31):** first identify the top surface and the rectangle; in 31 the "floor" is $z = 1$, not $z = 0$, so integrate (top − floor).
- **Average value (35–36):** $f_{\text{ave}} = \dfrac{1}{A(R)}\iint_R f\,dA$, where $A(R)$ is the area of the rectangle $R$ (defined in Section 15.1).
- **37 and 38** are the conceptual pair: 37 shows why Fubini needs its hypotheses, 38 links it to Clairaut.

---

*End of Section 15.2. Section 15.3 extends double integrals to regions that are not rectangles.*
