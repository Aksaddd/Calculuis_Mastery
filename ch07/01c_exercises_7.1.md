# Section 7.1 — Exercises

*Covers pp. 457–459 of the book (PDF pp. 485–487). Full set: Exercises 1–68. Stewart groups them by type: given choices of $u$ and $dv$, straight evaluation, substitution followed by parts, graphical checks, reduction formulas, and applications (area, volume, average value, motion). The groupings and numbering below match the book.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Parts with the choices given (Exercises 1–2)

**1–2.** Evaluate the integral by parts, using the given choices of $u$ and $dv$.

**1.** $\displaystyle\int x^2\ln x\,dx;\quad u = \ln x,\ dv = x^2\,dx$

**2.** $\displaystyle\int \theta\cos\theta\,d\theta;\quad u = \theta,\ dv = \cos\theta\,d\theta$

---

## Evaluate the integral (Exercises 3–32)

**3–32.** Evaluate the integral.

**3.** `[HINT]` $\displaystyle\int x\cos 5x\,dx$

**4.** $\displaystyle\int xe^{-x}\,dx$

**5.** $\displaystyle\int re^{r/2}\,dr$

**6.** $\displaystyle\int t\sin 2t\,dt$

**7.** $\displaystyle\int x^2\sin \pi x\,dx$

**8.** $\displaystyle\int x^2\cos mx\,dx$

**9.** $\displaystyle\int \ln(2x+1)\,dx$

**10.** $\displaystyle\int \sin^{-1}x\,dx$

**11.** $\displaystyle\int \arctan 4t\,dt$

**12.** $\displaystyle\int p^5\ln p\,dp$

**13.** $\displaystyle\int t\sec^2 2t\,dt$

**14.** $\displaystyle\int s\,2^s\,ds$

**15.** `[HINT]` $\displaystyle\int (\ln x)^2\,dx$

**16.** $\displaystyle\int t\sinh mt\,dt$

**17.** `[HINT]` $\displaystyle\int e^{2\theta}\sin 3\theta\,d\theta$

**18.** $\displaystyle\int e^{-\theta}\cos 2\theta\,d\theta$

**19.** $\displaystyle\int_0^{\pi} t\sin 3t\,dt$

**20.** `[HINT]` $\displaystyle\int_0^1 (x^2+1)e^{-x}\,dx$

**21.** $\displaystyle\int_0^1 t\cosh t\,dt$

**22.** $\displaystyle\int_4^9 \frac{\ln y}{\sqrt{y}}\,dy$

**23.** $\displaystyle\int_1^2 \frac{\ln x}{x^2}\,dx$

**24.** $\displaystyle\int_0^{\pi} x^3\cos x\,dx$

**25.** $\displaystyle\int_0^1 \frac{y}{e^{2y}}\,dy$

**26.** $\displaystyle\int_1^{\sqrt3} \arctan(1/x)\,dx$

**27.** $\displaystyle\int_0^{1/2} \cos^{-1}x\,dx$

**28.** $\displaystyle\int_1^2 \frac{(\ln x)^2}{x^3}\,dx$

**29.** $\displaystyle\int \cos x\,\ln(\sin x)\,dx$

**30.** $\displaystyle\int_0^1 \frac{r^3}{\sqrt{4+r^2}}\,dr$

**31.** $\displaystyle\int_1^2 x^4(\ln x)^2\,dx$

**32.** $\displaystyle\int_0^t e^s\sin(t-s)\,ds$

---

## Substitute first, then integrate by parts (Exercises 33–38)

**33–38.** First make a substitution, then use integration by parts to evaluate the integral.

**33.** $\displaystyle\int \cos\sqrt{x}\,dx$

**34.** $\displaystyle\int t^3e^{-t^2}\,dt$

**35.** `[HINT]` $\displaystyle\int_{\sqrt{\pi/2}}^{\sqrt{\pi}} \theta^3\cos(\theta^2)\,d\theta$

**36.** $\displaystyle\int_0^{\pi} e^{\cos t}\sin 2t\,dt$

**37.** $\displaystyle\int x\ln(1+x)\,dx$

**38.** $\displaystyle\int \sin(\ln x)\,dx$

---

## Evaluate and check with a graph (Exercises 39–42)

**39–42.** `[GRAPH]` Evaluate the indefinite integral. Then graph the integrand together with your antiderivative (take $C = 0$) to illustrate the answer and check that it is reasonable.

**39.** `[GRAPH]` $\displaystyle\int (2x+3)e^x\,dx$

**40.** `[GRAPH]` $\displaystyle\int x^{3/2}\ln x\,dx$

**41.** `[GRAPH]` $\displaystyle\int x^3\sqrt{1+x^2}\,dx$

**42.** `[GRAPH]` $\displaystyle\int x^2\sin 2x\,dx$

---

## Reduction formulas for sine and cosine (Exercises 43–46)

**43.** (a) Use the reduction formula of Example 6 to show that
$$\int \sin^2 x\,dx = \frac{x}{2} - \frac{\sin 2x}{4} + C.$$
(b) Use part (a) and the reduction formula to evaluate $\displaystyle\int \sin^4 x\,dx$.

**44.** (a) Prove the reduction formula
$$\int \cos^n x\,dx = \frac1n\cos^{n-1}x\,\sin x + \frac{n-1}{n}\int \cos^{n-2}x\,dx.$$
(b) Use part (a) to evaluate $\displaystyle\int \cos^2 x\,dx$.
(c) Use parts (a) and (b) to evaluate $\displaystyle\int \cos^4 x\,dx$.

**45.** (a) Use the reduction formula of Example 6 to show that
$$\int_0^{\pi/2} \sin^n x\,dx = \frac{n-1}{n}\int_0^{\pi/2}\sin^{n-2}x\,dx$$
where $n \ge 2$ is an integer.
(b) Use part (a) to evaluate $\displaystyle\int_0^{\pi/2}\sin^3 x\,dx$ and $\displaystyle\int_0^{\pi/2}\sin^5 x\,dx$.
(c) Use part (a) to show that, for odd powers of sine,
$$\int_0^{\pi/2}\sin^{2n+1}x\,dx = \frac{2\cdot4\cdot6\cdots\cdots 2n}{3\cdot5\cdot7\cdots\cdots(2n+1)}.$$

**46.** Prove that, for even powers of sine,
$$\int_0^{\pi/2}\sin^{2n}x\,dx = \frac{1\cdot3\cdot5\cdots\cdots(2n-1)}{2\cdot4\cdot6\cdots\cdots 2n}\cdot\frac{\pi}{2}.$$

---

## Prove the reduction formula (Exercises 47–52)

**47–50.** Use integration by parts to prove the reduction formula.

**47.** `[HINT]` $\displaystyle\int (\ln x)^n\,dx = x(\ln x)^n - n\int(\ln x)^{n-1}\,dx$

**48.** $\displaystyle\int x^ne^x\,dx = x^ne^x - n\int x^{n-1}e^x\,dx$

**49.** $\displaystyle\int \tan^n x\,dx = \frac{\tan^{n-1}x}{n-1} - \int\tan^{n-2}x\,dx \quad (n \ne 1)$

**50.** $\displaystyle\int \sec^n x\,dx = \frac{\tan x\,\sec^{n-2}x}{n-1} + \frac{n-2}{n-1}\int\sec^{n-2}x\,dx \quad (n \ne 1)$

**51.** Use Exercise 47 to find $\displaystyle\int (\ln x)^3\,dx$.

**52.** Use Exercise 48 to find $\displaystyle\int x^4e^x\,dx$.

---

## Areas (Exercises 53–56)

**53–54.** Find the area of the region bounded by the given curves.

**53.** $y = xe^{-0.4x},\quad y = 0,\quad x = 5$

**54.** $y = 5\ln x,\quad y = x\ln x$

**55–56.** `[GRAPH]` Use a graph to find approximate $x$-coordinates of the points where the given curves intersect. Then find (approximately) the area of the region bounded by the curves.

**55.** `[GRAPH]` $y = x\sin x,\quad y = (x-2)^2$

**56.** `[GRAPH]` $y = \arctan 3x,\quad y = \tfrac12 x$

---

## Volumes by cylindrical shells (Exercises 57–60)

**57–60.** Use the method of cylindrical shells to find the volume of the solid obtained by rotating the region bounded by the given curves about the specified axis.

**57.** `[HINT]` $y = \cos(\pi x/2),\ y = 0,\ 0 \le x \le 1;$ about the $y$-axis

**58.** $y = e^x,\ y = e^{-x},\ x = 1;$ about the $y$-axis

**59.** $y = e^{-x},\ y = 0,\ x = -1,\ x = 0;$ about $x = 1$

**60.** $y = e^x,\ x = 0,\ y = \pi;$ about the $x$-axis

---

## Applications and theory (Exercises 61–68)

**61.** Find the average value of $f(x) = x^2\ln x$ on the interval $[1, 3]$.

**62.** A rocket burns its onboard fuel as it accelerates, so its mass decreases with time. Let $m$ be the rocket's initial mass at liftoff (fuel included), let $r$ be the rate at which fuel is consumed, and let $v_e$ be the constant speed at which exhaust gases are ejected relative to the rocket. For times $t$ that are not too large, the rocket's velocity is modeled by
$$v(t) = -gt - v_e\ln\frac{m - rt}{m}$$
where $g$ is the acceleration due to gravity. Taking $g = 9.8\ \text{m/s}^2$, $m = 30{,}000$ kg, $r = 160$ kg/s and $v_e = 3000$ m/s, find the rocket's height one minute after liftoff.

**63.** `[HINT]` A particle moves along a straight line with velocity $v(t) = t^2e^{-t}$ meters per second after $t$ seconds. How far does it travel during the first $t$ seconds?

**64.** Suppose $f(0) = g(0) = 0$ and $f''$ and $g''$ are continuous. Show that
$$\int_0^a f(x)g''(x)\,dx = f(a)g'(a) - f'(a)g(a) + \int_0^a f''(x)g(x)\,dx.$$

**65.** Suppose $f(1) = 2$, $f(4) = 7$, $f'(1) = 5$, $f'(4) = 3$, and $f''$ is continuous. Find the value of $\displaystyle\int_1^4 xf''(x)\,dx$.

**66.** `[HINT]` (a) Use integration by parts to show that
$$\int f(x)\,dx = xf(x) - \int xf'(x)\,dx.$$
(b) If $f$ and $g$ are inverse functions and $f'$ is continuous, prove that
$$\int_a^b f(x)\,dx = bf(b) - af(a) - \int_{f(a)}^{f(b)} g(y)\,dy.$$
[*Hint:* Use part (a) and make the substitution $y = f(x)$.]
(c) When $f$ and $g$ are positive functions and $b > a > 0$, draw a diagram that interprets part (b) geometrically.
(d) Use part (b) to evaluate $\displaystyle\int_1^e \ln x\,dx$.

**67.** Formula 6.3.2, $V = \displaystyle\int_a^b 2\pi xf(x)\,dx$, was obtained with cylindrical shells. Integration by parts lets you prove it with the slicing method of Section 6.2 instead, at least when $f$ is one-to-one and so has an inverse function $g$. Use the figure to show that
$$V = \pi b^2 d - \pi a^2 c - \int_c^d \pi[g(y)]^2\,dy.$$
Then substitute $y = f(x)$ and integrate the resulting integral by parts to prove that
$$V = \int_a^b 2\pi xf(x)\,dx.$$

> **Figure — Exercise 67.** The region under an increasing curve $y = f(x)$ (equivalently $x = g(y)$) between $x = a$ and $x = b$ is shaded. The curve runs from height $c = f(a)$ at $x = a$ to height $d = f(b)$ at $x = b$. Dashed horizontal lines mark the levels $c$ and $d$ on the $y$-axis, and the vertical sides $x = a$ and $x = b$ are labeled. A curved arrow at the $y$-axis shows that the region is rotated about the $y$-axis.

```plot
{ "title": "Exercise 67 — region under y = f(x), rotated about the y-axis", "width": 440, "height": 300,
  "xRange": [-0.3, 3.6], "yRange": [-0.2, 2.2], "xStep": 1, "yStep": 0.5,
  "fills": [{"fn": "0.5 + 0.15*x*x", "domain": [1, 3], "color": "#f0a04b", "opacity": 0.35}],
  "curves": [{"fn": "0.5 + 0.15*x*x", "domain": [1, 3], "color": "#c2185b", "label": "y = f(x), x = g(y)"},
             {"data": [[0, 0.65], [1, 0.65]], "mode": "line", "color": "#555"},
             {"data": [[0, 1.85], [3, 1.85]], "mode": "line", "color": "#555"},
             {"data": [[1, 0], [1, 0.65]], "mode": "line", "color": "#c2185b"},
             {"data": [[3, 0], [3, 1.85]], "mode": "line", "color": "#c2185b"}],
  "annotations": [{"x": -0.15, "y": 0.65, "text": "c"}, {"x": -0.15, "y": 1.85, "text": "d"},
                  {"x": 1, "y": -0.12, "text": "a"}, {"x": 3, "y": -0.12, "text": "b"},
                  {"x": 1.25, "y": 0.35, "text": "x = a"}, {"x": 3.3, "y": 1.2, "text": "x = b"}] }
```

**68.** Let $I_n = \displaystyle\int_0^{\pi/2}\sin^n x\,dx$.
(a) Show that $I_{2n+2} \le I_{2n+1} \le I_{2n}$.
(b) Use Exercise 46 to show that
$$\frac{I_{2n+2}}{I_{2n}} = \frac{2n+1}{2n+2}.$$
(c) Use parts (a) and (b) to show that
$$\frac{2n+1}{2n+2} \le \frac{I_{2n+1}}{I_{2n}} \le 1$$
and deduce that $\lim_{n\to\infty} I_{2n+1}/I_{2n} = 1$.
(d) Use part (c) and Exercises 45 and 46 to show that
$$\lim_{n\to\infty}\frac21\cdot\frac23\cdot\frac43\cdot\frac45\cdot\frac65\cdot\frac67\cdots\cdots\frac{2n}{2n-1}\cdot\frac{2n}{2n+1} = \frac{\pi}{2}.$$
This is usually written as the infinite product
$$\frac{\pi}{2} = \frac21\cdot\frac23\cdot\frac43\cdot\frac45\cdot\frac65\cdot\frac67\cdots$$
known as the *Wallis product*.
(e) Build rectangles like this: begin with a square of area 1, then keep attaching rectangles of area 1, alternately beside and on top of the figure built so far (see the figure). Find the limit of the ratios of width to height of these rectangles.

> **Figure — Exercise 68(e).** Five stages, left to right. (1) A unit square. (2) The square (shaded) with a $1 \times 1$ rectangle attached at its right, giving a $2 \times 1$ rectangle. (3) That $2 \times 1$ figure (shaded) with a $2 \times \tfrac12$ rectangle on top, giving $2 \times \tfrac32$. (4) That figure (shaded) with a $\tfrac23 \times \tfrac32$ rectangle at the right, giving $\tfrac83 \times \tfrac32$. (5) That figure (shaded) with an $\tfrac83 \times \tfrac38$ rectangle on top. Each newly attached piece has area 1 and is left unshaded; in the book dashed lines show the earlier pieces inside the shaded part.

```plot
{ "title": "Exercise 68(e) — attaching rectangles of area 1", "width": 640, "height": 170,
  "xRange": [-0.3, 13.1], "yRange": [-0.3, 2.2], "xStep": 1, "yStep": 1,
  "fills": [
    {"polygon": [[1.6,0],[2.6,0],[2.6,1],[1.6,1]], "color": "#f0a04b", "opacity": 0.4},
    {"polygon": [[4.2,0],[6.2,0],[6.2,1],[4.2,1]], "color": "#f0a04b", "opacity": 0.4},
    {"polygon": [[6.8,0],[8.8,0],[8.8,1.5],[6.8,1.5]], "color": "#f0a04b", "opacity": 0.4},
    {"polygon": [[10.1,0],[12.767,0],[12.767,1.5],[10.1,1.5]], "color": "#f0a04b", "opacity": 0.4}
  ],
  "curves": [
    {"data": [[0,0],[1,0],[1,1],[0,1],[0,0]], "mode": "line", "color": "#000", "width": 1},
    {"data": [[1.6,0],[3.6,0],[3.6,1],[1.6,1],[1.6,0]], "mode": "line", "color": "#000", "width": 1},
    {"data": [[2.6,0],[2.6,1]], "mode": "line", "color": "#000", "width": 1},
    {"data": [[4.2,0],[6.2,0],[6.2,1.5],[4.2,1.5],[4.2,0]], "mode": "line", "color": "#000", "width": 1},
    {"data": [[4.2,1],[6.2,1]], "mode": "line", "color": "#000", "width": 1},
    {"data": [[5.2,0],[5.2,1]], "mode": "line", "color": "#888", "width": 1},
    {"data": [[6.8,0],[9.467,0],[9.467,1.5],[6.8,1.5],[6.8,0]], "mode": "line", "color": "#000", "width": 1},
    {"data": [[8.8,0],[8.8,1.5]], "mode": "line", "color": "#000", "width": 1},
    {"data": [[6.8,1],[8.8,1]], "mode": "line", "color": "#888", "width": 1},
    {"data": [[7.8,0],[7.8,1]], "mode": "line", "color": "#888", "width": 1},
    {"data": [[10.1,0],[12.767,0],[12.767,1.875],[10.1,1.875],[10.1,0]], "mode": "line", "color": "#000", "width": 1},
    {"data": [[10.1,1.5],[12.767,1.5]], "mode": "line", "color": "#000", "width": 1},
    {"data": [[12.1,0],[12.1,1.5]], "mode": "line", "color": "#888", "width": 1},
    {"data": [[10.1,1],[12.1,1]], "mode": "line", "color": "#888", "width": 1},
    {"data": [[11.1,0],[11.1,1]], "mode": "line", "color": "#888", "width": 1}
  ] }
```

---

## Study guide

The must-do set, in the order you should meet the ideas:

- **Choosing $u$ (LIATE):** 3, 4, 6, 7, 12. Do 7 and 24 to drill repeated parts. Exercise 8 is the same with a parameter $m$; there the tabular method saves a lot of writing.
- **The $dv = dx$ trick:** 9, 10, 11, 15, 27. Each is "integrate a single function whose derivative is algebraic", exactly like Examples 2 and 5. Exercise 15 needs parts twice.
- **Solving for the integral (Example 4):** 17, 18, 38. Keep the roles of $u$ and $dv$ consistent between rounds. Exercise 32 is a good test because it mixes the variables $s$ and $t$, and it reappears in Laplace-transform and convolution work.
- **Definite integrals:** 19, 20, 22, 23, 26. Evaluate the $uv$ term at both limits.
- **Substitution, then parts:** 33, 34, 35, 36. The point is to see that after the substitution, a product remains. In 34 and 35, split off the piece that matches the derivative of the inside function.
- **Reduction formulas:** 43, 44, 45, 47, 48 (then 51 and 52 to use them). Exercises 45–46 together with 68 give the Wallis product, one of the nicest results in the chapter; work through 68 if you have time.
- **Theory you will reuse:** 64 (moving two derivatives from $g$ to $f$, the idea behind "integration by parts in several dimensions" and in PDEs), 65 (parts with only boundary data), and 66 (integrating an inverse function, with its geometric picture).
- **Applications:** 53, 57, 61, 63. Exercise 63 is the standard "distance = $\int v$" problem, and its integrand $t^2e^{-t}$ is, up to a constant, the gamma density that appears in probability.
