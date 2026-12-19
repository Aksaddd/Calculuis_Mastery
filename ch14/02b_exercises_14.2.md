# Section 14.2 — Exercises

*Covers pp. 877–878 of the book (PDF pp. 905–906). Full set: Exercises 1–46. Stewart groups them by task; I keep his groupings and numbering exactly, with the instructions summarized in my own words.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Limits, continuity and the meaning of the definitions (Exercises 1–2)

**1.** You are told that $\lim_{(x, y) \to (3, 1)} f(x, y) = 6$. What, if anything, does that tell you about $f(3, 1)$? What changes if $f$ is also known to be continuous?

**2.** Decide whether each function is continuous, and explain why.
(a) Outdoor temperature as a function of longitude, latitude and time
(b) Elevation (height above sea level) as a function of longitude, latitude and time
(c) The fare for a taxi ride as a function of distance travelled and time

## Guess from a table, then justify (Exercises 3–4)

**3–4.** Build a table of values of $f(x, y)$ at points near the origin, use it to guess $\lim_{(x, y) \to (0, 0)} f(x, y)$, and then explain why the guess is right.

**3.** $f(x, y) = \dfrac{x^2y^3 + x^3y^2 - 5}{2 - xy}$

**4.** $f(x, y) = \dfrac{2xy}{x^2 + 2y^2}$

## Find the limit or show it does not exist (Exercises 5–22)

**5–22.** Find the limit if it exists; otherwise show that it does not exist.

**5.** $\displaystyle\lim_{(x, y) \to (1, 2)} (5x^3 - x^2y^2)$

**6.** $\displaystyle\lim_{(x, y) \to (1, -1)} e^{-xy}\cos(x + y)$

**7.** $\displaystyle\lim_{(x, y) \to (2, 1)} \frac{4 - xy}{x^2 + 3y^2}$

**8.** $\displaystyle\lim_{(x, y) \to (1, 0)} \ln\!\left(\frac{1 + y^2}{x^2 + xy}\right)$

**9.** `[HINT]` $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{y^4}{x^4 + 3y^4}$

**10.** $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{x^2 + \sin^2 y}{2x^2 + y^2}$

**11.** $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{xy\cos y}{3x^2 + y^2}$

**12.** $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{6x^3y}{2x^4 + y^4}$

**13.** `[HINT]` $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{xy}{\sqrt{x^2 + y^2}}$

**14.** $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{x^4 - y^4}{x^2 + y^2}$

**15.** $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{x^2ye^y}{x^4 + 4y^2}$

**16.** $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{x^2\sin^2 y}{x^2 + 2y^2}$

**17.** $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{x^2 + y^2}{\sqrt{x^2 + y^2 + 1} - 1}$

**18.** $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{xy^4}{x^2 + y^8}$

**19.** $\displaystyle\lim_{(x, y, z) \to (3, 0, 1)} e^{-xy}\sin(\pi z/2)$

**20.** $\displaystyle\lim_{(x, y, z) \to (0, 0, 0)} \frac{x^2 + 2y^2 + 3z^2}{x^2 + y^2 + z^2}$

**21.** `[HINT]` $\displaystyle\lim_{(x, y, z) \to (0, 0, 0)} \frac{xy + yz^2 + xz^2}{x^2 + y^2 + z^4}$

**22.** $\displaystyle\lim_{(x, y, z) \to (0, 0, 0)} \frac{yz}{x^2 + 4y^2 + 9z^2}$

## Use a graph to see why the limit fails (Exercises 23–24)

**23–24.** `[GRAPH]` Graph the function with a computer and use the picture to explain why the limit does not exist.

**23.** `[GRAPH]` $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{2x^2 + 3xy + 4y^2}{3x^2 + 5y^2}$

**24.** `[GRAPH]` $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{xy^3}{x^2 + y^6}$

## Composites (Exercises 25–26)

**25–26.** Write down $h(x, y) = g(f(x, y))$ and find the set on which $h$ is continuous.

**25.** `[HINT]` $g(t) = t^2 + \sqrt{t}$, $\quad f(x, y) = 2x + 3y - 6$

**26.** $g(t) = t + \ln t$, $\quad f(x, y) = \dfrac{1 - xy}{1 + x^2y^2}$

## Graph, spot the discontinuities, then explain them (Exercises 27–28)

**27–28.** `[GRAPH]` Graph the function and note where it is discontinuous; then use the formula to account for what you see.

**27.** `[GRAPH]` $f(x, y) = e^{1/(x - y)}$

**28.** `[HINT]` `[GRAPH]` $f(x, y) = \dfrac{1}{1 - x^2 - y^2}$

## Where is the function continuous? (Exercises 29–38)

**29–38.** Find the set of points at which the function is continuous.

**29.** $F(x, y) = \dfrac{\sin(xy)}{e^x - y^2}$

**30.** $F(x, y) = \dfrac{x - y}{1 + x^2 + y^2}$

**31.** $F(x, y) = \arctan\!\left(x + \sqrt{y}\right)$

**32.** $F(x, y) = e^{x^2y} + \sqrt{x + y^2}$

**33.** $G(x, y) = \ln(x^2 + y^2 - 4)$

**34.** $G(x, y) = \tan^{-1}\!\left((x + y)^{-2}\right)$

**35.** $f(x, y, z) = \dfrac{\sqrt{y}}{x^2 - y^2 + z^2}$

**36.** $f(x, y, z) = \sqrt{x + y + z}$

**37.** `[HINT]` $f(x, y) = \begin{cases} \dfrac{x^2y^3}{2x^2 + y^2} & \text{if } (x, y) \ne (0, 0) \\[2mm] 1 & \text{if } (x, y) = (0, 0) \end{cases}$

**38.** $f(x, y) = \begin{cases} \dfrac{xy}{x^2 + xy + y^2} & \text{if } (x, y) \ne (0, 0) \\[2mm] 0 & \text{if } (x, y) = (0, 0) \end{cases}$

## Polar coordinates (Exercises 39–41)

**39–41.** Find the limit by switching to polar coordinates. [If $(r, \theta)$ are polar coordinates of $(x, y)$ with $r \ge 0$, then $r \to 0^+$ as $(x, y) \to (0, 0)$.]

**39.** `[HINT]` $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{x^3 + y^3}{x^2 + y^2}$

**40.** $\displaystyle\lim_{(x, y) \to (0, 0)} (x^2 + y^2)\ln(x^2 + y^2)$

**41.** $\displaystyle\lim_{(x, y) \to (0, 0)} \frac{e^{-x^2 - y^2} - 1}{x^2 + y^2}$

## Further problems (Exercises 42–46)

**42.** `[GRAPH]` The section began with
$$f(x, y) = \frac{\sin(x^2 + y^2)}{x^2 + y^2}$$
and Table 1 suggested that $f(x, y) \to 1$ as $(x, y) \to (0, 0)$. Confirm the value of the limit with polar coordinates, and then graph $f$.

**43.** `[GRAPH]` Graph the function below and discuss where it is continuous.
$$f(x, y) = \begin{cases} \dfrac{\sin xy}{xy} & \text{if } xy \ne 0 \\[2mm] 1 & \text{if } xy = 0 \end{cases}$$

**44.** Let
$$f(x, y) = \begin{cases} 0 & \text{if } y \le 0 \text{ or } y \ge x^4 \\ 1 & \text{if } 0 < y < x^4 \end{cases}$$
(a) Show that $f(x, y) \to 0$ as $(x, y) \to (0, 0)$ along every path through $(0, 0)$ of the form $y = mx^a$ with $a < 4$.
(b) Show that, in spite of (a), $f$ is discontinuous at $(0, 0)$.
(c) Show that $f$ is discontinuous on two entire curves.

> **Figure for Exercise 44 (my sketch, not in the book).** The region $0 < y < x^4$ where $f = 1$ is the thin sliver between the $x$-axis and the curve $y = x^4$; everywhere else $f = 0$.

```plot
{ "title": "Exercise 44 — where f = 1 (shaded)", "width": 420, "height": 300, "xRange": [-1.5, 1.5], "yRange": [-0.5, 2],
  "fills": [{"fn": "x^4", "domain": [-1.5, 1.5], "color": "#24603a"}],
  "curves": [{"fn": "x^4", "color": "#24603a", "label": "y = x⁴"}, {"fn": "0.5*x*x", "color": "#1f6fb2", "label": "y = x²/2"}],
  "annotations": [{"x": 1.25, "y": 1.2, "text": "f = 1 below y = x⁴", "color": "#24603a"}, {"x": 0.55, "y": 0.35, "text": "y = mx^a, a < 4", "color": "#1f6fb2"}] }
```

**45.** Show that $f(\mathbf{x}) = |\mathbf{x}|$ is continuous on $\mathbb{R}^n$. [*Hint*: Consider $|\mathbf{x} - \mathbf{a}|^2 = (\mathbf{x} - \mathbf{a}) \cdot (\mathbf{x} - \mathbf{a})$.]

**46.** If $\mathbf{c} \in V_n$, show that $f(\mathbf{x}) = \mathbf{c} \cdot \mathbf{x}$ is continuous on $\mathbb{R}^n$.

---

## Study guide

**Must-do list.**

- **1, 5, 7, 19** — warm-ups: when the function is continuous at the point, the limit is just the value. Exercise 1 checks you know that a limit says nothing about $f(a, b)$ unless $f$ is continuous.
- **9, 12, 15, 18, 24** — the two-path test. For 9 the axes already disagree; for 12, 15, 18 and 24 the lines agree and you must find a curve ($y = x^2$, $x = y^2$, $x = y^4$, $x = y^3$) that balances the two terms of the denominator, exactly as in Example 3.
- **11, 13, 14, 16** — the other side: limits that do exist. Bound the numerator by a power of $r = \sqrt{x^2 + y^2}$ (the method of Example 4) or factor (14: $x^4 - y^4 = (x^2 - y^2)(x^2 + y^2)$). Exercise 11 is the trap: its numerator has the same degree as the denominator, so test lines first.
- **17** — rationalize, a one-variable trick in two-variable clothing.
- **20–22** — three-variable versions of the same two tools.
- **25, 31–36** — continuity of composites: find the domain carefully (square roots need nonnegative inputs, logarithms positive ones, denominators nonzero) and describe the set in words.
- **37, 38** — piecewise functions: continuous away from the origin automatically, so everything hinges on the limit at $(0, 0)$ (compare Examples 7 and 8).
- **39–42** — polar coordinates turn a two-variable limit into a one-variable limit in $r$, provided the $\theta$-dependence is bounded. Exercise 40 needs l'Hospital's Rule in the variable $t = r^2$.
- **44** — the deepest exercise in the set: every polynomial-type path gives $0$, yet the limit fails. It shows why no finite list of paths can ever prove a limit exists.
- **45, 46** — the vector form of the definition (Definition 5); use the triangle inequality for 45 and the Cauchy–Schwarz inequality $|\mathbf{c} \cdot \mathbf{u}| \le |\mathbf{c}||\mathbf{u}|$ for 46.
