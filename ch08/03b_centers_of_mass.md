# Section 8.3 — Applications to Physics and Engineering: Moments, Centers of Mass, Pappus

*Covers pp. 542–547 of the book (PDF pp. 570–575). From the seesaw to the balance point of a flat plate: moments of point masses, centroids of plane regions as integrals, and the Theorem of Pappus for volumes of revolution. Examples 3–7.*

---

## Moments and Centers of Mass

The goal: given a thin flat plate of any shape, find the point $P$ where it would balance on the tip of a pencil. That point is the **center of mass** (or **center of gravity**) of the plate.

> **Figure 5 — A plate balancing at its center of mass.** A thin irregular plate rests horizontally on a single point support; the support touches the plate at the point $P$, its center of mass. (Physical set-up; not plotted.)

### Two masses on a rod: the Law of the Lever

Start with the simplest case. Two masses $m_1$ and $m_2$ hang on a weightless rod, on opposite sides of a fulcrum, at distances $d_1$ and $d_2$ from it. Archimedes found experimentally that the rod balances exactly when

> **Equation (2) — Law of the Lever.**
> $$m_1 d_1 = m_2 d_2$$
> where $m_1, m_2$ are the two masses and $d_1, d_2$ their distances from the fulcrum.

This is the seesaw rule: a lighter child balances a heavier one by sitting farther out.

> **Figure 6 — The lever.** A horizontal rod with mass $m_1$ at the left end, mass $m_2$ at the right end, and a fulcrum (triangle) underneath; $d_1$ is the distance from $m_1$ to the fulcrum and $d_2$ the distance from the fulcrum to $m_2$. Drawn here with $m_1 = 3$ at distance $d_1 = 2$ and $m_2 = 2$ at distance $d_2 = 3$, so $m_1d_1 = m_2d_2 = 6$.

```plot
{ "title": "Figure 6 — a balanced lever: 3·2 = 2·3", "width": 460, "height": 220,
  "xRange": [-3, 4], "yRange": [-1.2, 1.2], "xStep": 1, "yStep": 1, "xLabel": "", "yLabel": "",
  "curves": [{"data": [[-2,0],[3,0]], "mode": "line", "color": "#333", "width": 3}],
  "fills": [{"polygon": [[0,0],[-0.25,-0.6],[0.25,-0.6]], "color": "#7a5c3a", "opacity": 0.8}],
  "points": [{"x": -2, "y": 0, "label": "m₁ = 3"}, {"x": 3, "y": 0, "label": "m₂ = 2"}],
  "annotations": [{"x": -1, "y": 0.35, "text": "d₁ = 2"}, {"x": 1.5, "y": 0.35, "text": "d₂ = 3"},
                  {"x": 0, "y": -0.85, "text": "fulcrum"}] }
```

### Turning the lever law into a formula for the balance point

Now lay the rod along the $x$-axis: $m_1$ at $x_1$, $m_2$ at $x_2$, and the (unknown) balance point at $\bar{x}$. With $x_1 < \bar x < x_2$ the distances are $d_1 = \bar{x} - x_1$ and $d_2 = x_2 - \bar{x}$, so Equation 2 reads

$$m_1(\bar x - x_1) = m_2(x_2 - \bar x) \quad\Longrightarrow\quad m_1\bar x + m_2\bar x = m_1x_1 + m_2x_2,$$

and solving for $\bar x$:

> **Equation (3).**
> $$\bar{x} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}$$
> where $x_1, x_2$ are the positions of the masses $m_1, m_2$ and $\bar x$ is the balance point (center of mass).

> **Figure 7 — The rod on the x-axis.** Mass $m_1$ at $x_1$, mass $m_2$ at $x_2$, with the center of mass $\bar x$ between them; the gaps are $\bar x - x_1$ and $x_2 - \bar x$. Drawn with $m_1 = 3$ at $x_1 = 1$, $m_2 = 2$ at $x_2 = 6$, so $\bar x = (3 + 12)/5 = 3$.

```plot
{ "title": "Figure 7 — x̄ = (m₁x₁ + m₂x₂)/(m₁ + m₂)", "width": 460, "height": 180,
  "xRange": [0, 7], "yRange": [-1, 1], "xStep": 1, "yStep": 1, "yLabel": "",
  "points": [{"x": 1, "y": 0, "label": "m₁ at x₁"}, {"x": 6, "y": 0, "label": "m₂ at x₂"},
             {"x": 3, "y": 0, "style": "open", "label": "x̄"}],
  "annotations": [{"x": 2, "y": -0.45, "text": "x̄ − x₁"}, {"x": 4.5, "y": -0.45, "text": "x₂ − x̄"}] }
```

The products $m_1x_1$ and $m_2x_2$ are the **moments** of the masses (about the origin). Equation 3 says: **add the moments, divide by the total mass.** It is a weighted average of the positions, weighted by mass. (If you have met expected value in probability, this is the same formula: $E[X] = \sum x_i p_i$ with the probabilities $p_i = m_i/m$ playing the role of normalised masses. Probability theory borrowed the word "moment" from exactly this setting.)

### n particles on a line

The same argument works for $n$ particles with masses $m_1, \dots, m_n$ at positions $x_1, \dots, x_n$:

> **Equation (4).**
> $$\bar x = \frac{\displaystyle\sum_{i=1}^n m_ix_i}{\displaystyle\sum_{i=1}^n m_i} = \frac{\displaystyle\sum_{i=1}^n m_ix_i}{m}$$
> where $m_i$ is the $i$th mass, $x_i$ its position, $m = \sum m_i$ the total mass and $\bar x$ the center of mass.

The numerator

$$M = \sum_{i=1}^n m_ix_i$$

is the **moment of the system about the origin** ($M$ is the total moment, $m_i$ and $x_i$ as above). Rewriting Equation 4 as $m\bar x = M$ gives the physical meaning: if all the mass were piled up at $\bar x$, it would have the same moment as the whole system.

### Particles in the plane

Next, $n$ particles with masses $m_i$ at points $(x_i, y_i)$ in the $xy$-plane.

> **Figure 8 — Particles in the plane.** Three masses $m_1, m_2, m_3$ at points $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$ scattered over the $xy$-plane, with dashed guides to their coordinates.

```plot
{ "title": "Figure 8 — masses mᵢ at points (xᵢ, yᵢ)", "width": 400, "height": 320,
  "xRange": [-3, 4], "yRange": [-3, 3], "xStep": 1, "yStep": 1,
  "points": [{"x": 2, "y": 2, "label": "m₁ (x₁, y₁)"}, {"x": 1, "y": -2, "label": "m₂ (x₂, y₂)"},
             {"x": -2, "y": 1, "label": "m₃ (x₃, y₃)"}],
  "lines": [{"type": "vertical", "x": 2, "color": "#aaa", "dash": "3 3"},
            {"type": "horizontal", "y": 1, "color": "#aaa", "dash": "3 3"}] }
```

By analogy with the line, define

> **Equation (5) — Moment about the y-axis.**
> $$M_y = \sum_{i=1}^n m_ix_i$$

> **Equation (6) — Moment about the x-axis.**
> $$M_x = \sum_{i=1}^n m_iy_i$$
> In both, $m_i$ is the $i$th mass and $(x_i, y_i)$ its location.

Read the subscripts carefully, because they look backwards at first: $M_y$ (moment **about the $y$-axis**) uses the **$x$-coordinates**, since $x_i$ is a particle's signed distance *from the $y$-axis*. $M_y$ measures the system's tendency to rotate about the $y$-axis; $M_x$ its tendency to rotate about the $x$-axis.

> **Equation (7) — Center of mass of a system of particles.**
> $$\bar x = \frac{M_y}{m}, \qquad \bar y = \frac{M_x}{m}$$
> where $m = \sum m_i$ is the total mass, $M_y, M_x$ are the moments from (5) and (6), and $(\bar x, \bar y)$ is the center of mass.

Because $m\bar x = M_y$ and $m\bar y = M_x$, the center of mass is the one point where a single particle of mass $m$ would have exactly the system's moments.

### Example 3 — Three point masses

Masses 3, 4 and 8 sit at $(-1, 1)$, $(2, -1)$ and $(3, 2)$ respectively. Find the moments and the center of mass.

*Solution.* By Equations 5 and 6 (each mass times the appropriate coordinate):

$$M_y = 3(-1) + 4(2) + 8(3) = -3 + 8 + 24 = 29,$$
$$M_x = 3(1) + 4(-1) + 8(2) = 3 - 4 + 16 = 15.$$

The total mass is $m = 3 + 4 + 8 = 15$, so by Equations 7

$$\bar x = \frac{M_y}{m} = \frac{29}{15}, \qquad \bar y = \frac{M_x}{m} = \frac{15}{15} = 1.$$

The center of mass is $\left(1\tfrac{14}{15}, 1\right)$. Sanity check: it is pulled toward the heavy mass 8 at $(3, 2)$, as it should be. Note that the center of mass need not coincide with any of the particles, and that negative coordinates contribute negative moments.

> **Figure 9 — Example 3.** The three masses 3, 4, 8 at $(-1, 1)$, $(2, -1)$, $(3, 2)$ and the center of mass $(29/15, 1)$, which lies closest to the heaviest mass.

```plot
{ "title": "Figure 9 — center of mass (29/15, 1)", "width": 420, "height": 300,
  "xRange": [-2, 4], "yRange": [-2, 3], "xStep": 1, "yStep": 1,
  "points": [{"x": -1, "y": 1, "label": "3"}, {"x": 2, "y": -1, "label": "4"}, {"x": 3, "y": 2, "label": "8"},
             {"x": 1.9333, "y": 1, "style": "open", "label": "center of mass"}] }
```

---

## Centroids of plane regions

Now a **lamina**: a thin flat plate of **uniform** density $\rho$ occupying a region $\mathcal{R}$ of the plane. Its center of mass is called the **centroid of $\mathcal R$**. Since there are infinitely many "particles", we will need integrals, but first three physical principles that pin down how moments of regions must behave:

* **Symmetry principle.** If $\mathcal R$ is symmetric about a line $l$, its centroid lies on $l$. (Reflecting $\mathcal R$ in $l$ leaves $\mathcal R$ unchanged, so it leaves the centroid unchanged; the only points fixed by the reflection are the points of $l$.) So the centroid of a rectangle is its centre, of a disk its centre.
* **Concentration.** A region's moments must not change if its whole mass is moved to its center of mass.
* **Additivity.** The moment of the union of two non-overlapping regions is the sum of their moments.

These three are all we need. The symmetry principle and concentration tell us the moments of a *rectangle*; additivity lets us add rectangles; a limit does the rest.

### Region under a curve

Let $\mathcal R$ lie between $x = a$ and $x = b$, above the $x$-axis and below the graph of a continuous $f \ge 0$. Divide $[a, b]$ into $n$ subintervals of equal width $\Delta x$ and use the **midpoint** $\bar x_i = (x_{i-1} + x_i)/2$ of each as the sample point. The $i$th approximating rectangle $R_i$ has height $f(\bar x_i)$.

> **Figure 10 — Approximating the region.** (a) The region $\mathcal R$ under $y = f(x)$ from $a$ to $b$. (b) The polygonal approximation by rectangles $R_1, R_2, \dots$ whose heights are $f$ at the midpoints $\bar x_i$; the centroid of $R_i$ is its centre $C_i\left(\bar x_i, \tfrac12 f(\bar x_i)\right)$. Drawn with $f(x) = 1 + 0.6\sin x + 0.15x$ on $[1, 6]$.

```plot
{ "title": "Figure 10(a) — region under y = f(x)", "width": 420, "height": 260,
  "xRange": [0, 7], "yRange": [0, 3], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "1 + 0.6*sin(x) + 0.15*x", "domain": [1, 6]}],
  "curves": [{"fn": "1 + 0.6*sin(x) + 0.15*x", "domain": [0.3, 6.7], "label": "y = f(x)"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 6, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 3.4, "y": 0.8, "text": "ℛ"}, {"x": 1, "y": -0.15, "text": "a"}, {"x": 6, "y": -0.15, "text": "b"}] }
```

```plot
{ "title": "Figure 10(b) — midpoint rectangles Rᵢ with centres Cᵢ", "width": 420, "height": 260,
  "xRange": [0, 7], "yRange": [0, 3], "xStep": 1, "yStep": 1,
  "riemann": [{"fn": "1 + 0.6*sin(x) + 0.15*x", "domain": [1, 6], "n": 5, "rule": "mid"}],
  "curves": [{"fn": "1 + 0.6*sin(x) + 0.15*x", "domain": [0.3, 6.7]}],
  "points": [{"x": 1.5, "y": 0.912, "label": "C₁"}, {"x": 2.5, "y": 0.867}, {"x": 3.5, "y": 0.657},
             {"x": 4.5, "y": 0.544, "label": "Cᵢ"}, {"x": 5.5, "y": 0.70}] }
```

**Moment of one rectangle about the $y$-axis.** The centroid of $R_i$ is its centre $C_i\big(\bar x_i, \tfrac12 f(\bar x_i)\big)$ (symmetry principle). Its area is $f(\bar x_i)\Delta x$, so its mass is $\rho f(\bar x_i)\Delta x$. By concentration, its moment about the $y$-axis is its mass times the distance from $C_i$ to the $y$-axis, which is $\bar x_i$:

$$M_y(R_i) = \big[\rho f(\bar x_i)\Delta x\big]\,\bar x_i = \rho\,\bar x_i f(\bar x_i)\,\Delta x.$$

Add over the rectangles (additivity) and let $n \to \infty$:

$$M_y = \lim_{n\to\infty}\sum_{i=1}^n \rho\,\bar x_i f(\bar x_i)\,\Delta x = \rho\int_a^b x f(x)\,dx.$$

**Moment about the $x$-axis.** Now the relevant distance is from $C_i$ to the $x$-axis, which is $\tfrac12 f(\bar x_i)$, half the height:

$$M_x(R_i) = \big[\rho f(\bar x_i)\Delta x\big]\cdot\tfrac12 f(\bar x_i) = \rho\cdot\tfrac12\big[f(\bar x_i)\big]^2\Delta x,$$

and in the limit

$$M_x = \lim_{n\to\infty}\sum_{i=1}^n \rho\cdot\tfrac12\big[f(\bar x_i)\big]^2\Delta x = \rho\int_a^b \tfrac12\big[f(x)\big]^2\,dx.$$

The factor $\tfrac12$ and the square are the two things students forget. Memory aid: each vertical strip is a rectangle of height $f$, whose own centre is at height $f/2$; "mass $\times$ height of centre" $= f \cdot f/2$.

**The center of mass.** As for particles, define $(\bar x, \bar y)$ by $m\bar x = M_y$ and $m\bar y = M_x$. The mass is density times area, $m = \rho A = \rho\int_a^b f(x)\,dx$, so

$$\bar x = \frac{M_y}{m} = \frac{\rho\int_a^b x f(x)\,dx}{\rho\int_a^b f(x)\,dx} = \frac{\int_a^b x f(x)\,dx}{\int_a^b f(x)\,dx}, \qquad
\bar y = \frac{M_x}{m} = \frac{\rho\int_a^b \tfrac12[f(x)]^2\,dx}{\rho\int_a^b f(x)\,dx} = \frac{\int_a^b \tfrac12[f(x)]^2\,dx}{\int_a^b f(x)\,dx}.$$

**The $\rho$'s cancel**: for a uniform plate, the balance point depends only on the *shape*, not on the material. That is why it is legitimate to speak of the centroid of a purely geometric region.

> **Formulas (8) — Centroid of the region under y = f(x).** The centroid $(\bar x, \bar y)$ of the region $0 \le y \le f(x)$, $a \le x \le b$, is
> $$\bar x = \frac{1}{A}\int_a^b x f(x)\,dx, \qquad \bar y = \frac{1}{A}\int_a^b \tfrac12\big[f(x)\big]^2\,dx$$
> where $f$ is continuous and nonnegative on $[a, b]$, and $A = \int_a^b f(x)\,dx$ is the area of the region.

Probability link: if $f/A$ is regarded as a probability density on $[a, b]$, then $\bar x$ is exactly its mean, $\int x\,\frac{f(x)}{A}\,dx$. Centroids and expected values are the same computation (Section 8.5).

### Example 4 — Centroid of a semicircle

Find the center of mass of a semicircular plate of radius $r$.

*Solution.* Place the semicircle as the upper half of the disk centred at the origin, so $f(x) = \sqrt{r^2 - x^2}$, $a = -r$, $b = r$.

**$\bar x$ for free.** The region is symmetric about the $y$-axis, so by the symmetry principle the centroid lies on it: $\bar x = 0$. No integral needed. (Always look for symmetry first.)

**$\bar y$.** The area is $A = \tfrac12\pi r^2$. By Formulas 8,

$$\bar y = \frac{1}{A}\int_{-r}^{r}\tfrac12\big[f(x)\big]^2\,dx = \frac{1}{\tfrac12\pi r^2}\cdot\frac12\int_{-r}^{r}\left(\sqrt{r^2 - x^2}\right)^2dx.$$

The square root disappears when squared, which is why $\bar y$ is often *easier* than $\bar x$ for curved tops. The integrand $r^2 - x^2$ is even, so $\int_{-r}^{r} = 2\int_0^r$:

$$\bar y = \frac{1}{\pi r^2}\cdot 2\int_0^r (r^2 - x^2)\,dx = \frac{2}{\pi r^2}\left[r^2x - \frac{x^3}{3}\right]_0^r = \frac{2}{\pi r^2}\cdot\frac{2r^3}{3} = \frac{4r}{3\pi}.$$

The center of mass is $\left(0, \dfrac{4r}{3\pi}\right)$. Since $4/(3\pi) \approx 0.42$, it sits a bit below halfway up, sensible because more of the semicircle's area is near its flat edge.

> **Figure 11 — Semicircle.** The region under $y = \sqrt{r^2 - x^2}$ from $-r$ to $r$ (here $r = 1$), with its centroid at $\left(0, \tfrac{4r}{3\pi}\right) \approx (0, 0.424)$.

```plot
{ "title": "Figure 11 — centroid of a semicircle, (0, 4r/(3π)) with r = 1", "width": 420, "height": 260,
  "xRange": [-1.4, 1.4], "yRange": [-0.2, 1.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "sqrt(1 - x*x)", "domain": [-1, 1]}],
  "curves": [{"fn": "sqrt(max(0, 1 - x*x))", "domain": [-1, 1], "label": "y = √(r² − x²)"}],
  "points": [{"x": 0, "y": 0.4244, "label": "(0, 4r/(3π))"}],
  "annotations": [{"x": -1, "y": -0.12, "text": "−r"}, {"x": 1, "y": -0.12, "text": "r"}] }
```

### Example 5 — Centroid under y = cos x

Find the centroid of the region bounded by $y = \cos x$, $y = 0$, $x = 0$ and $x = \pi/2$.

*Solution.* **Area first**, since it appears in both formulas:

$$A = \int_0^{\pi/2}\cos x\,dx = \sin x\,\Big]_0^{\pi/2} = 1.$$

**$\bar x$**, by Formulas 8 and integration by parts ($u = x$, $dv = \cos x\,dx$, so $du = dx$, $v = \sin x$):

$$\bar x = \frac1A\int_0^{\pi/2}x\cos x\,dx = x\sin x\,\Big]_0^{\pi/2} - \int_0^{\pi/2}\sin x\,dx = \frac{\pi}{2} - \Big[-\cos x\Big]_0^{\pi/2} = \frac{\pi}{2} - 1.$$

**$\bar y$**, using the half-angle identity $\cos^2x = \tfrac12(1 + \cos 2x)$:

$$\bar y = \frac1A\int_0^{\pi/2}\tfrac12\cos^2x\,dx = \frac14\int_0^{\pi/2}(1 + \cos 2x)\,dx = \frac14\left[x + \tfrac12\sin 2x\right]_0^{\pi/2} = \frac14\cdot\frac{\pi}{2} = \frac{\pi}{8}.$$

The centroid is $\left(\tfrac12\pi - 1, \tfrac18\pi\right) \approx (0.571, 0.393)$. It lies left of the middle of $[0, \pi/2]$ (the middle is $\approx 0.785$) because the region is tallest near $x = 0$.

> **Figure 12 — Example 5.** The region under $y = \cos x$ for $0 \le x \le \pi/2$, with its centroid $\left(\tfrac{\pi}{2} - 1, \tfrac{\pi}{8}\right)$ marked.

```plot
{ "title": "Figure 12 — centroid (π/2 − 1, π/8)", "width": 420, "height": 280,
  "xRange": [0, 1.8], "yRange": [0, 1.15], "xStep": 0.25, "yStep": 0.25,
  "fills": [{"fn": "cos(x)", "domain": [0, 1.5708]}],
  "curves": [{"fn": "cos(x)", "domain": [0, 1.75], "label": "y = cos x"}],
  "points": [{"x": 0.5708, "y": 0.3927, "label": "(π/2 − 1, π/8)"}],
  "annotations": [{"x": 1.5708, "y": 0.06, "text": "π/2"}] }
```

### Region between two curves

If $\mathcal R$ lies between $y = f(x)$ and $y = g(x)$ with $f(x) \ge g(x)$ on $[a, b]$, the same argument works with rectangles that run from $g(\bar x_i)$ up to $f(\bar x_i)$. Such a rectangle has height $f(\bar x_i) - g(\bar x_i)$ and centre $C_i\big(\bar x_i, \tfrac12[f(\bar x_i) + g(\bar x_i)]\big)$, at the midpoint of its top and bottom. Multiplying height by centre height gives $\tfrac12(f - g)(f + g) = \tfrac12(f^2 - g^2)$, and so:

> **Formulas (9) — Centroid of the region between two curves.** If $f(x) \ge g(x)$ on $[a, b]$, the centroid of the region between $y = f(x)$ and $y = g(x)$ is $(\bar x, \bar y)$, where
> $$\bar x = \frac1A\int_a^b x\big[f(x) - g(x)\big]\,dx, \qquad \bar y = \frac1A\int_a^b \tfrac12\Big\{\big[f(x)\big]^2 - \big[g(x)\big]^2\Big\}\,dx$$
> and $A = \int_a^b [f(x) - g(x)]\,dx$ is the area of the region. (Proof: Exercise 47.)

**Trap:** in $\bar y$ it is $f^2 - g^2$, the difference of the squares, **not** $(f - g)^2$.

> **Figure 13 — Region between two curves.** The region between an upper curve $y = f(x)$ and a lower curve $y = g(x)$ for $a \le x \le b$, with one thin vertical rectangle at $\bar x_i$ whose centre is $C_i\left(\bar x_i, \tfrac12[f(\bar x_i) + g(\bar x_i)]\right)$. Drawn with $f(x) = 2.5 + 0.4\sin x$ and $g(x) = 0.5 + 0.08(x - 3)^2$ on $[1, 6]$.

```plot
{ "title": "Figure 13 — between y = f(x) and y = g(x)", "width": 420, "height": 280,
  "xRange": [0, 7], "yRange": [0, 3.5], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "2.5 + 0.4*sin(x)", "fn2": "0.5 + 0.08*(x-3)^2", "domain": [1, 6]},
            {"polygon": [[3.4,0.513],[3.8,0.551],[3.8,2.256],[3.4,2.394]], "color": "#b04a2f", "opacity": 0.5}],
  "curves": [{"fn": "2.5 + 0.4*sin(x)", "domain": [0.5, 6.5], "label": "y = f(x)"},
             {"fn": "0.5 + 0.08*(x-3)^2", "domain": [0.5, 6.5], "color": "#2e8b57", "label": "y = g(x)"}],
  "points": [{"x": 3.6, "y": 1.43, "label": "Cᵢ"}],
  "annotations": [{"x": 2, "y": 1.5, "text": "ℛ"}] }
```

### Example 6 — Between y = x and y = x²

Find the centroid of the region bounded by the line $y = x$ and the parabola $y = x^2$.

*Solution.* The curves meet where $x = x^2$, i.e. at $x = 0$ and $x = 1$, and on $[0, 1]$ the line is on top ($x \ge x^2$). So in Formulas 9 take $f(x) = x$, $g(x) = x^2$, $a = 0$, $b = 1$.

**Area.**
$$A = \int_0^1 (x - x^2)\,dx = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac12 - \frac13 = \frac16.$$

**$\bar x$.** Dividing by $A = \tfrac16$ means multiplying by 6:
$$\bar x = \frac1A\int_0^1 x(x - x^2)\,dx = 6\int_0^1 (x^2 - x^3)\,dx = 6\left[\frac{x^3}{3} - \frac{x^4}{4}\right]_0^1 = 6\cdot\frac1{12} = \frac12.$$

**$\bar y$.**
$$\bar y = \frac1A\int_0^1 \tfrac12\big(x^2 - x^4\big)\,dx = 6\cdot\frac12\int_0^1 (x^2 - x^4)\,dx = 3\left[\frac{x^3}{3} - \frac{x^5}{5}\right]_0^1 = 3\cdot\frac{2}{15} = \frac25.$$

The centroid is $\left(\tfrac12, \tfrac25\right)$. A quick plausibility check: it should lie inside the thin crescent; at $x = \tfrac12$ the region runs from $y = \tfrac14$ to $y = \tfrac12$, and $\tfrac25$ is in that range.

> **Figure 14 — Example 6.** The region between $y = x$ (above) and $y = x^2$ (below) from $(0, 0)$ to $(1, 1)$, with centroid $\left(\tfrac12, \tfrac25\right)$.

```plot
{ "title": "Figure 14 — centroid (1/2, 2/5)", "width": 380, "height": 340,
  "xRange": [-0.1, 1.2], "yRange": [-0.1, 1.2], "xStep": 0.25, "yStep": 0.25,
  "fills": [{"fn": "x", "fn2": "x*x", "domain": [0, 1]}],
  "curves": [{"fn": "x", "domain": [-0.05, 1.15], "label": "y = x"},
             {"fn": "x*x", "domain": [-0.05, 1.08], "color": "#2e8b57", "label": "y = x²"}],
  "points": [{"x": 0.5, "y": 0.4, "label": "(1/2, 2/5)"}, {"x": 1, "y": 1, "label": "(1, 1)"}] }
```

---

## The Theorem of Pappus

A surprising link between centroids and volumes of revolution, named after Pappus of Alexandria (4th century AD):

> **Theorem of Pappus.** Let $\mathcal R$ be a plane region lying entirely on one side of a line $l$ in its plane. If $\mathcal R$ is rotated about $l$, the volume of the resulting solid is
> $$V = A\,d$$
> where $A$ is the area of $\mathcal R$ and $d$ is the distance travelled by the centroid of $\mathcal R$ during the rotation (so $d = 2\pi\times$ the distance from the centroid to $l$).

In words: a solid of revolution has the same volume as a straight prism with cross-section $\mathcal R$ and length equal to the centroid's path.

*Proof (special case).* Take $\mathcal R$ between $y = f(x)$ and $y = g(x)$ for $a \le x \le b$ as in Figure 13 (with $a \ge 0$), and $l$ the $y$-axis. Cylindrical shells (Section 6.3) give

$$V = \int_a^b 2\pi x\big[f(x) - g(x)\big]\,dx = 2\pi\int_a^b x\big[f(x) - g(x)\big]\,dx.$$

By Formulas 9 the last integral is $\bar x A$, so

$$V = 2\pi(\bar x A) = (2\pi\bar x)A = Ad,$$

where $d = 2\pi\bar x$ is the circumference of the circle that the centroid traces around the $y$-axis. $\blacksquare$

### Example 7 — Volume of a torus

A torus (doughnut) is formed by rotating a circle of radius $r$ about a line in its plane at distance $R > r$ from the circle's centre. Find its volume.

*Solution.* The region is the disk of radius $r$, with area $A = \pi r^2$. By the symmetry principle its centroid is its centre, which lies $R$ from the axis, so during one revolution the centroid travels $d = 2\pi R$. Pappus gives

$$V = Ad = (2\pi R)(\pi r^2) = 2\pi^2r^2R,$$

where $r$ is the radius of the tube and $R$ the distance from the axis to the tube's centre. Compare this one-line computation with the washer method of Exercise 63 in Section 6.2, which needs a trigonometric substitution. Pappus is the tool of choice whenever the centroid of the rotated region is known by symmetry.

> **Figure — The torus of Example 7 (supplementary).** The disk of radius $r = 1$ centred at $(R, 0) = (3, 0)$ is revolved about the $y$-axis; its centroid traces a circle of radius $R = 3$.

```plot
{ "type": "3d", "title": "Torus: disk radius r = 1, centre R = 3 from the axis", "width": 460, "height": 340,
  "box": {"x": [-4, 4], "y": [-4, 4], "z": [-2, 2]}, "aspect": "equal",
  "paramSurfaces": [{"x": "(3 + cos(v))*cos(u)", "y": "(3 + cos(v))*sin(u)", "z": "sin(v)",
                     "u": [0, 6.2832], "v": [0, 6.2832], "grid": 28, "color": "#5b8fd1"}],
  "curves3d": [{"x": "3*cos(t)", "y": "3*sin(t)", "z": "0", "t": [0, 6.2832], "color": "#b04a2f"}] }
```

---

*End of Unit 2 of Section 8.3. Unit 3 gives Exercises 1–48.*
