# Section 4.2 — Exercises

*Covers pp. 285–286 of the book (PDF pp. 313–314). Full set: Exercises 1–36. I keep Stewart's numbering, groupings and badges; the instructions are restated in my own words with the mathematics unchanged.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Rolle's Theorem: check the hypotheses, find c (Exercises 1–6)

**1–4.** Check that the function meets all three hypotheses of Rolle's Theorem on the interval given. Then find every number $c$ that satisfies Rolle's conclusion.

**1.** $f(x) = 5 - 12x + 3x^2$, $\quad [1, 3]$

**2.** $f(x) = x^3 - x^2 - 6x + 2$, $\quad [0, 3]$

**3.** $f(x) = \sqrt{x} - \tfrac13 x$, $\quad [0, 9]$

**4.** $f(x) = \cos 2x$, $\quad [\pi/8,\ 7\pi/8]$

**5.** `[HINT]` Let $f(x) = 1 - x^{2/3}$. Show that $f(-1) = f(1)$ and yet no $c$ in $(-1, 1)$ has $f'(c) = 0$. Explain why Rolle's Theorem is not contradicted.

**6.** Let $f(x) = \tan x$. Show that $f(0) = f(\pi)$ and yet no $c$ in $(0, \pi)$ has $f'(c) = 0$. Explain why Rolle's Theorem is not contradicted.

## Estimating c from a graph (Exercises 7–8)

**7.** From the graph of $f$ below, estimate the values of $c$ that satisfy the conclusion of the Mean Value Theorem on $[0, 8]$.

> **Figure (Exercise 7) — The graph of y = f(x).** A smooth wavy curve on a grid for $0 \le x \le 8$ (the $y$-axis marked at 1). It starts at moderate height, rises to a peak near $x \approx 1$, falls to a low point near $x \approx 3$, rises to a small peak near $x \approx 4.3$, dips again near $x \approx 5.5$, then climbs steeply to its highest value at the right end. The curve below is my reconstruction from the page image and is approximate; read slopes from it only roughly.

```plot
{ "title": "Exercise 7 — y = f(x) (approximate reconstruction)", "width": 460, "height": 300, "xRange": [0, 8.5], "yRange": [0, 7], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0,4],[0.5,5],[1,5.3],[1.5,5],[2,4],[2.5,3],[3,2.6],[3.5,3.1],[4,3.6],[4.5,3.4],[5,2.9],[5.5,2.7],[6,3.2],[6.5,4.3],[7,5.6],[7.5,6.4],[8,6.8]], "mode": "line", "label": "y = f(x)"}] }
```

**8.** Using the graph from Exercise 7, estimate the values of $c$ that satisfy the conclusion of the Mean Value Theorem on $[1, 7]$.

## Seeing the MVT on a graph (Exercises 9–10)

**9.** `[GRAPH]`
(a) Graph $f(x) = x + 4/x$ in the viewing rectangle $[0, 10]$ by $[0, 10]$.
(b) On the same screen, graph the secant line through $(1, 5)$ and $(8, 8.5)$.
(c) Find the number $c$ satisfying the MVT conclusion for this $f$ on $[1, 8]$. Graph the tangent line at $(c, f(c))$ and observe that it is parallel to the secant line.

**10.** `[GRAPH]`
(a) In the viewing rectangle $[-3, 3]$ by $[-5, 5]$, graph $f(x) = x^3 - 2x$ together with its secant line through $(-2, -4)$ and $(2, 4)$. From the picture, estimate the $x$-coordinates of the points where the tangent is parallel to the secant.
(b) Find the exact numbers $c$ satisfying the MVT conclusion on $[-2, 2]$ and compare with part (a).

## MVT: check the hypotheses, find c (Exercises 11–16)

**11–14.** Check that the function meets the hypotheses of the Mean Value Theorem on the interval given. Then find every number $c$ that satisfies the MVT conclusion.

**11.** `[HINT]` $f(x) = 3x^2 + 2x + 5$, $\quad [-1, 1]$

**12.** $f(x) = x^3 + x - 1$, $\quad [0, 2]$

**13.** $f(x) = e^{-2x}$, $\quad [0, 3]$

**14.** $f(x) = \dfrac{x}{x + 2}$, $\quad [1, 4]$

**15.** Let $f(x) = (x - 3)^{-2}$. Show that no $c$ in $(1, 4)$ satisfies $f(4) - f(1) = f'(c)(4 - 1)$. Explain why the MVT is not contradicted.

**16.** Let $f(x) = 2 - |2x - 1|$. Show that no $c$ satisfies $f(3) - f(0) = f'(c)(3 - 0)$. Explain why the MVT is not contradicted.

## Counting roots (Exercises 17–22)

**17.** Prove that $1 + 2x + x^3 + 4x^5 = 0$ has exactly one real root.

**18.** Prove that $2x - 1 - \sin x = 0$ has exactly one real root.

**19.** `[HINT]` Prove that $x^3 - 15x + c = 0$ has at most one root in $[-2, 2]$.

**20.** Prove that $x^4 + 4x + c = 0$ has at most two real roots.

**21.**
(a) Prove that a polynomial of degree 3 has at most three real roots.
(b) Prove that a polynomial of degree $n$ has at most $n$ real roots.

**22.**
(a) Suppose $f$ is differentiable on $\mathbb{R}$ and has two roots. Prove that $f'$ has at least one root.
(b) Suppose $f$ is twice differentiable on $\mathbb{R}$ and has three roots. Prove that $f''$ has at least one real root.
(c) Can you generalize (a) and (b)?

## Bounds from derivative information (Exercises 23–29)

**23.** `[HINT]` Given $f(1) = 10$ and $f'(x) \ge 2$ for $1 \le x \le 4$, what is the smallest possible value of $f(4)$?

**24.** Given $3 \le f'(x) \le 5$ for every $x$, prove that $18 \le f(8) - f(2) \le 30$.

**25.** `[HINT]` Is there a function $f$ with $f(0) = -1$, $f(2) = 4$ and $f'(x) \le 2$ for all $x$?

**26.** Let $f$ and $g$ be continuous on $[a, b]$ and differentiable on $(a, b)$, with $f(a) = g(a)$ and $f'(x) < g'(x)$ for $a < x < b$. Prove that $f(b) < g(b)$. [Hint: apply the MVT to $h = f - g$.]

**27.** Prove that $\sqrt{1 + x} < 1 + \tfrac12 x$ for $x > 0$.

**28.** Let $f$ be an odd function, differentiable everywhere. Prove that for every $b > 0$ there is a $c$ in $(-b, b)$ with $f'(c) = f(b)/b$.

**29.** Prove, using the MVT, that
$$|\sin a - \sin b| \le |a - b| \quad \text{for all } a \text{ and } b.$$

## Constant-difference results and identities (Exercises 30–33)

**30.** Suppose $f'(x) = c$ (a constant) for every $x$. Use Corollary 7 to prove that $f(x) = cx + d$ for some constant $d$.

**31.** Let $f(x) = 1/x$ and
$$g(x) = \begin{cases} \dfrac{1}{x} & \text{if } x > 0 \\[2mm] 1 + \dfrac{1}{x} & \text{if } x < 0 \end{cases}$$
Show that $f'(x) = g'(x)$ for every $x$ in their domains. Does Corollary 7 let us conclude that $f - g$ is constant?

> **Figure (Exercise 31) — f and g.** The hyperbola $y = 1/x$ (both branches) and the function $g$, which agrees with it for $x > 0$ and is the left branch shifted up by 1 for $x < 0$.

```plot
{ "title": "Exercise 31 — f(x) = 1/x and g(x)", "width": 440, "height": 300, "xRange": [-4, 4], "yRange": [-4, 4],
  "curves": [{"fn": "1/x", "domain": [-4, -0.25], "label": "f"}, {"fn": "1/x", "domain": [0.25, 4]},
             {"fn": "1 + 1/x", "domain": [-4, -0.2], "color": "#b04a2f", "label": "g (x < 0)"}] }
```

**32.** Prove the identity, following the method of Example 6:
$$2\sin^{-1} x = \cos^{-1}(1 - 2x^2), \qquad x \ge 0$$

**33.** Prove the identity
$$\arcsin\left(\frac{x - 1}{x + 1}\right) = 2\arctan\sqrt{x} - \frac{\pi}{2}$$

## Applications (Exercises 34–36)

**34.** A car's speedometer shows 30 mi/h at 2:00 PM and 50 mi/h at 2:10 PM. Prove that at some instant between those times the acceleration is exactly $120\ \text{mi/h}^2$.

**35.** `[HINT]` Two runners begin a race together and finish in a dead heat. Prove that at some moment during the race their speeds are equal. [Hint: look at $f(t) = g(t) - h(t)$, where $g$ and $h$ are the runners' position functions.]

**36.** A **fixed point** of $f$ is a number $a$ with $f(a) = a$. Prove that if $f'(x) \ne 1$ for every real $x$, then $f$ has at most one fixed point.

---

## Study guide

- **Must-do:** 1, 5, 11, 15, 17, 19, 22, 23, 26, 27, 29, 32, 36.
- **Hypothesis-checking (1–6, 11–16):** 5, 6, 15 and 16 are the conceptual heart — each breaks exactly one hypothesis (a cusp, a vertical asymptote, a discontinuity, a corner). Learn to name *which* one.
- **Root counting (17–22):** Example 2's template — IVT for existence, Rolle for "at most". 21 and 22 generalise it by induction; this is the idea behind "a degree-$n$ polynomial has at most $n$ roots".
- **Inequalities (23–29):** all are Example 5 in disguise. Write $f(b) - f(a) = f'(c)(b-a)$ and bound $f'(c)$. 29 (sine is 1-Lipschitz) is a result you will quote later.
- **Identities (30–33):** Example 6's method; always check that the domain is an interval and choose a convenient point to fix the constant.
- **Applications (34–36):** 34 is the MVT applied to velocity; 35 is Rolle applied to a difference; 36 is Rolle applied to $f(x) - x$ — the same function that appears in fixed-point iteration methods in numerical analysis.
