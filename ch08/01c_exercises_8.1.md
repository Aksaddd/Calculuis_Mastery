# Section 8.1 — Exercises

*Covers pp. 530–531 of the book (PDF pp. 558–559). Full set: Exercises 1–42. Stewart groups them by task; I keep his groupings and numbering, give every curve, interval and number exactly, and state the instructions in my own words.*

*Legend:*
- `[HINT]` — exercise number boxed in the book; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Warm-up checks against geometry (Exercises 1–2)

**1.** Use arc length formula (3) to find the length of $y = 2x - 5$, $-1 \le x \le 3$. Then check the answer another way: the curve is a line segment, so compute its length with the distance formula.

**2.** Use the arc length formula to find the length of $y = \sqrt{2 - x^2}$, $0 \le x \le 1$. Check the answer using the fact that this curve is an arc of a circle.

---

## Set up the integral only (Exercises 3–6)

**3–6.** Write down, but do not evaluate, an integral giving the length of the curve.

**3.** $y = \cos x$, $\quad 0 \le x \le 2\pi$

**4.** $y = xe^{-x^2}$, $\quad 0 \le x \le 1$

**5.** $x = y + y^3$, $\quad 1 \le y \le 4$

**6.** $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$

---

## Exact lengths (Exercises 7–18)

**7–18.** Find the length of the curve.

**7.** `[HINT]` $y = 1 + 6x^{3/2}$, $\quad 0 \le x \le 1$

**8.** $y^2 = 4(x + 4)^3$, $\quad 0 \le x \le 2$, $\quad y > 0$

**9.** $y = \dfrac{x^5}{6} + \dfrac{1}{10x^3}$, $\quad 1 \le x \le 2$

**10.** $x = \dfrac{y^4}{8} + \dfrac{1}{4y^2}$, $\quad 1 \le y \le 2$

**11.** `[HINT]` $x = \tfrac13\sqrt{y}\,(y - 3)$, $\quad 1 \le y \le 9$

**12.** $y = \ln(\cos x)$, $\quad 0 \le x \le \pi/3$

**13.** `[HINT]` $y = \ln(\sec x)$, $\quad 0 \le x \le \pi/4$

**14.** $y = 3 + \tfrac12\cosh 2x$, $\quad 0 \le x \le 1$

**15.** $y = \ln(1 - x^2)$, $\quad 0 \le x \le \tfrac12$

**16.** $y = \sqrt{x - x^2} + \sin^{-1}\!\left(\sqrt{x}\right)$

**17.** $y = e^x$, $\quad 0 \le x \le 1$

**18.** $y = \ln\!\left(\dfrac{e^x + 1}{e^x - 1}\right)$, $\quad a \le x \le b$, $\quad a > 0$

---

## Arc between two given points (Exercises 19–20)

**19–20.** `[GRAPH]` Find the length of the arc of the curve running from the point $P$ to the point $Q$.

**19.** `[GRAPH]` $y = \tfrac12 x^2$, $\quad P\left(-1, \tfrac12\right)$, $\quad Q\left(1, \tfrac12\right)$

**20.** `[GRAPH]` $x^2 = (y - 4)^3$, $\quad P(1, 5)$, $\quad Q(8, 8)$

---

## Estimate from a graph, then compute exactly (Exercises 21–22)

**21–22.** `[GRAPH]` Graph the curve, estimate its length by eye, and then find the exact length.

**21.** `[GRAPH]` $y = \tfrac23(x^2 - 1)^{3/2}$, $\quad 1 \le x \le 3$

**22.** `[GRAPH]` $y = \dfrac{x^3}{6} + \dfrac{1}{2x}$, $\quad \tfrac12 \le x \le 1$

---

## Simpson's Rule estimates (Exercises 23–26)

**23–26.** Estimate the arc length of the curve with Simpson's Rule, $n = 10$, and compare the estimate with the value your calculator gives for the integral.

**23.** $y = xe^{-x}$, $\quad 0 \le x \le 5$

**24.** $x = y + \sqrt{y}$, $\quad 1 \le y \le 2$

**25.** $y = \sec x$, $\quad 0 \le x \le \pi/3$

**26.** $y = x\ln x$, $\quad 1 \le x \le 3$

---

## Polygons versus the integral (Exercises 27–28)

**27.** `[GRAPH]`
(a) Graph $y = x\sqrt[3]{4 - x}$, $0 \le x \le 4$.
(b) Divide $[0, 4]$ into equal subintervals and compute the lengths of the inscribed polygons with $n = 1$, $2$ and $4$ sides; sketch the polygons as in Figure 6.
(c) Write an integral for the length of the curve.
(d) Evaluate it on your calculator to four decimal places and compare with the polygon lengths from part (b).

**28.** `[GRAPH]` Do Exercise 27 again for the curve
$$y = x + \sin x, \qquad 0 \le x \le 2\pi.$$

---

## Exact lengths with technology (Exercises 29–30)

**29.** `[CAS]` With a computer algebra system or a table of integrals, find the *exact* length of the arc of $y = \ln x$ between $(1, 0)$ and $(2, \ln 2)$.

**30.** `[CAS]` With a computer algebra system or a table of integrals, find the *exact* length of the arc of $y = x^{4/3}$ between $(0, 0)$ and $(1, 1)$. If the CAS cannot evaluate the integral as written, first substitute to turn it into one it can handle.

---

## Symmetry, improper integrals and arc length functions (Exercises 31–35)

**31.** `[HINT]` Sketch the curve $x^{2/3} + y^{2/3} = 1$ and use its symmetry to find its length.

**32.**
(a) Sketch the curve $y^3 = x^2$.
(b) Set up two integrals for the arc length from $(0, 0)$ to $(1, 1)$, one with Formula 3 and one with Formula 4. One of them is improper; evaluate both.
(c) Find the length of the arc of this curve from $(-1, 1)$ to $(8, 4)$.

**33.** `[HINT]` Find the arc length function for $y = 2x^{3/2}$ with starting point $P_0(1, 2)$.

**34.** `[GRAPH]`
(a) Graph $y = \tfrac13 x^3 + 1/(4x)$, $x > 0$.
(b) Find the arc length function for this curve with starting point $P_0\left(1, \tfrac{7}{12}\right)$.
(c) Graph the arc length function.

**35.** Find the arc length function for $y = \sin^{-1}x + \sqrt{1 - x^2}$ with starting point $(0, 1)$.

---

## Applications (Exercises 36–40)

**36.** A kite is carried due west by a steady wind. Over horizontal positions $x = 0$ to $x = 80$ ft its height is $y = 150 - \tfrac{1}{40}(x - 50)^2$. How far does the kite travel?

**37.** A hawk at altitude 180 m, flying at 15 m/s, drops its prey. The prey falls along the parabola
$$y = 180 - \frac{x^2}{45}$$
until it reaches the ground, with $y$ its height above the ground and $x$ its horizontal distance, both in meters. Find the distance the prey travels from release to impact, to the nearest tenth of a meter.

**38.** The central curve of the Gateway Arch in St. Louis (photo on page 256) follows
$$y = 211.49 - 20.96\cosh 0.03291765x,$$
with $x$ and $y$ in meters and $|x| \le 91.20$. Write an integral for the arch's length and estimate it with your calculator to the nearest meter.

**39.** `[HINT]` Corrugated roofing panels 28 in. wide and 2 in. thick are made by bending flat metal sheets, as in the figure; the profile is a sine wave. Show that the profile has equation $y = \sin(\pi x/7)$, and find the width $w$ of flat sheet needed for one 28-inch panel (evaluate the integral on your calculator to four significant digits).

> **Figure (Exercise 39) — Flat sheet and corrugated panel.** Left: a flat rectangular metal sheet of width $w$. Right: the same sheet after corrugation, 28 in. wide and 2 in. thick (peak to trough), its cross-section a sine wave. The plot shows that profile, two full periods across 28 in.

```plot
{ "title": "Exercise 39 — panel profile y = sin(πx/7), 0 ≤ x ≤ 28", "width": 520, "height": 180, "xRange": [0, 28], "yRange": [-2, 2], "xStep": 7, "yStep": 1,
  "curves": [{"fn": "sin(PI*x/7)", "color": "#1f6fb2", "width": 2.5}] }
```

**40.**
(a) A telephone wire hangs between poles at $x = -b$ and $x = b$ in the shape of the catenary $y = c + a\cosh(x/a)$ (see the figure). Find the length of the wire.
(b) `[GRAPH]` The poles stand 50 ft apart and the wire between them is 51 ft long. If the wire's lowest point has to be 20 ft above the ground, at what height on each pole must the wire be attached?

> **Figure (Exercise 40) — A hanging wire.** Two vertical poles at $x = -b$ and $x = b$ with a wire sagging between them in a catenary whose lowest point is on the $y$-axis. The plot uses the illustrative values $a = 10$, $c = 10$, $b = 8$ (not the data of part (b)).

```plot
{ "title": "Exercise 40 — catenary y = c + a cosh(x/a) between poles at x = ±b", "width": 460, "height": 300, "xRange": [-10, 10], "yRange": [0, 26],
  "curves": [
    {"fn": "10 + 10*cosh(x/10)", "domain": [-8, 8], "color": "#d1335b", "width": 2.5, "label": "wire"},
    {"data": [[-8,0],[-8,24.5]], "mode": "line", "color": "#8a5a2b", "width": 3},
    {"data": [[8,0],[8,24.5]], "mode": "line", "color": "#8a5a2b", "width": 3}
  ],
  "annotations": [{"x": -8, "y": 1, "text": "−b"}, {"x": 8, "y": 1, "text": "b"}] }
```

---

## Curves defined by integrals and limits of curves (Exercises 41–42)

**41.** Find the length of the curve
$$y = \int_1^x \sqrt{t^3 - 1}\,dt, \qquad 1 \le x \le 4.$$

**42.** `[HINT]` `[GRAPH]` For $n = 4, 6, 8, \dots$ the curves $x^n + y^n = 1$ are known as **fat circles**. Graph them for $n = 2, 4, 6, 8$ and $10$ to see where the name comes from. Write an integral for the length $L_{2k}$ of the fat circle with $n = 2k$. Without trying to evaluate it, give $\lim_{k \to \infty} L_{2k}$.

---

## Study guide

Must-do list:
- **1–2**: confirm the formula against geometry you already trust; this builds the habit of sanity-checking.
- **7, 9, 10, 14**: the "perfect square under the root" family (as in Example 4). Learn to spot it; it is how nearly every exact answer in this section arises.
- **12, 13, 17**: trig and exponential curves where the root simplifies via an identity ($1 + \tan^2 = \sec^2$) or a substitution.
- **19–20, 32**: choosing between Formula 3 and Formula 4; 32 shows why the $dy$ form rescues an improper integral at a cusp.
- **23–26**: Simpson's Rule practice, the realistic way arc lengths get computed.
- **31**: symmetry plus a vertical tangent; split the curve and multiply.
- **33–35**: the arc length function.
- **36–40**: applications; 40 links to the catenary and the hyperbolic functions of Section 3.11.
- **41–42**: 41 is pure Fundamental Theorem; 42 is a beautiful limit question with a geometric answer.

The trap to watch for throughout: the square root does not distribute. $\sqrt{1 + (f')^2}$ simplifies only when $1 + (f')^2$ is a perfect square.

---

*End of Unit 3 of Section 8.1. Section 8.2 (Area of a Surface of Revolution) follows.*
