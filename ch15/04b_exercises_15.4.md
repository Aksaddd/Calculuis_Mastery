# Section 15.4 — Exercises

*Covers pp. 978–979 of the book (PDF pp. 1006–1007). Full set: Exercises 1–37. Stewart groups them by task; I keep his groupings and numbering. Exercise prose is paraphrased; all integrands, limits, regions and data are exactly as in the book.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Polar or rectangular? (Exercises 1–4)

**1–4.** The region $R$ is shown in the figure. Decide which coordinate system, polar or rectangular, suits it better, and write $\iint_R f(x, y)\,dA$ as an iterated integral, where $f$ is an arbitrary continuous function on $R$.

**1.** `[HINT]`

> **Figure — Exercise 1.** The disk of radius 4 centered at the origin with its fourth-quadrant quarter removed: the shaded region covers the first, second and third quadrants of the disk. Tick marks at $x = 4$ and $y = 4$.

```plot
{ "title": "Exercise 1", "width": 340, "height": 340, "xRange": [-5, 5], "yRange": [-5, 5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[4,0],[3.966,0.522],[3.864,1.035],[3.696,1.531],[3.464,2],[3.173,2.435],[2.828,2.828],[2.435,3.173],[2,3.464],[1.531,3.696],[1.035,3.864],[0.522,3.966],[0,4],[-0.522,3.966],[-1.035,3.864],[-1.531,3.696],[-2,3.464],[-2.435,3.173],[-2.828,2.828],[-3.173,2.435],[-3.464,2],[-3.696,1.531],[-3.864,1.035],[-3.966,0.522],[-4,0],[-3.966,-0.522],[-3.864,-1.035],[-3.696,-1.531],[-3.464,-2],[-3.173,-2.435],[-2.828,-2.828],[-2.435,-3.173],[-2,-3.464],[-1.531,-3.696],[-1.035,-3.864],[-0.522,-3.966],[0,-4],[0,0]], "color": "#e8a24a", "opacity": 0.45}],
  "curves": [{"polar": "4", "t": [0, 4.7124], "color": "#c46a1a"}] }
```

**2.**

> **Figure — Exercise 2.** The region between the parabola $y = 1 - x^2$ and the $x$-axis, from $x = -1$ to $x = 1$, shaded.

```plot
{ "title": "Exercise 2 — y = 1 − x²", "width": 380, "height": 260, "xRange": [-1.5, 1.5], "yRange": [-0.3, 1.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "1 - x*x", "domain": [-1, 1], "color": "#e8a24a", "opacity": 0.45}],
  "curves": [{"fn": "1 - x*x", "domain": [-1, 1], "color": "#c46a1a", "label": "y = 1 − x²"}] }
```

**3.**

> **Figure — Exercise 3.** A shaded triangle with vertices $(-1, 0)$, $(1, 0)$ and $(1, 1)$: bounded below by the $x$-axis, on the right by $x = 1$, and above by the line through $(-1, 0)$ and $(1, 1)$.

```plot
{ "title": "Exercise 3", "width": 380, "height": 240, "xRange": [-1.5, 1.5], "yRange": [-0.3, 1.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[-1, 0], [1, 0], [1, 1]], "color": "#e8a24a", "opacity": 0.45}],
  "curves": [{"data": [[-1, 0], [1, 1], [1, 0]], "mode": "line", "color": "#c46a1a"}] }
```

**4.**

> **Figure — Exercise 4.** The right half ($x \ge 0$) of the ring between the circles of radius 3 and 6 centered at the origin, shaded; tick marks at $y = 3$ and $y = 6$.

```plot
{ "title": "Exercise 4", "width": 300, "height": 380, "xRange": [-2, 7], "yRange": [-7, 7], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0,-6],[0.627,-5.967],[1.247,-5.869],[1.854,-5.706],[2.44,-5.481],[3,-5.196],[3.527,-4.854],[4.015,-4.459],[4.459,-4.015],[4.854,-3.527],[5.196,-3],[5.481,-2.44],[5.706,-1.854],[5.869,-1.247],[5.967,-0.627],[6,0],[5.967,0.627],[5.869,1.247],[5.706,1.854],[5.481,2.44],[5.196,3],[4.854,3.527],[4.459,4.015],[4.015,4.459],[3.527,4.854],[3,5.196],[2.44,5.481],[1.854,5.706],[1.247,5.869],[0.627,5.967],[0,6],[0,3],[0.314,2.984],[0.624,2.934],[0.927,2.853],[1.22,2.741],[1.5,2.598],[1.763,2.427],[2.007,2.229],[2.229,2.007],[2.427,1.763],[2.598,1.5],[2.741,1.22],[2.853,0.927],[2.934,0.624],[2.984,0.314],[3,0],[2.984,-0.314],[2.934,-0.624],[2.853,-0.927],[2.741,-1.22],[2.598,-1.5],[2.427,-1.763],[2.229,-2.007],[2.007,-2.229],[1.763,-2.427],[1.5,-2.598],[1.22,-2.741],[0.927,-2.853],[0.624,-2.934],[0.314,-2.984],[0,-3]], "color": "#e8a24a", "opacity": 0.45}],
  "curves": [{"polar": "3", "t": [-1.5708, 1.5708], "color": "#c46a1a"}, {"polar": "6", "t": [-1.5708, 1.5708], "color": "#c46a1a"}] }
```

## Sketch the region, then evaluate (Exercises 5–6)

**5–6.** The integral gives the area of a region. Sketch that region and evaluate the integral.

**5.** $\displaystyle\int_{\pi}^{2\pi}\!\int_4^7 r\,dr\,d\theta$

**6.** $\displaystyle\int_0^{\pi/2}\!\int_0^{4\cos\theta} r\,dr\,d\theta$

## Evaluate by changing to polar coordinates (Exercises 7–14)

**7–14.** Change to polar coordinates to evaluate the integral.

**7.** $\displaystyle\iint_D xy\,dA$, where $D$ is the disk of radius 3 centered at the origin

**8.** $\displaystyle\iint_R (x + y)\,dA$, where $R$ is the part of the ring between the circles $x^2 + y^2 = 1$ and $x^2 + y^2 = 4$ lying to the left of the $y$-axis

**9.** $\displaystyle\iint_R \cos(x^2 + y^2)\,dA$, where $R$ is the part of the disk inside $x^2 + y^2 = 9$ above the $x$-axis

**10.** $\displaystyle\iint_R \sqrt{4 - x^2 - y^2}\,dA$, where $R = \{(x, y) \mid x^2 + y^2 \le 4,\ x \ge 0\}$

**11.** `[HINT]` $\displaystyle\iint_D e^{-x^2 - y^2}\,dA$, where $D$ is bounded by the semicircle $x = \sqrt{4 - y^2}$ and the $y$-axis

**12.** $\displaystyle\iint_R ye^x\,dA$, where $R$ is the first-quadrant region inside the circle $x^2 + y^2 = 25$

**13.** `[HINT]` $\displaystyle\iint_R \arctan(y/x)\,dA$, where $R = \{(x, y) \mid 1 \le x^2 + y^2 \le 4,\ 0 \le y \le x\}$

**14.** $\displaystyle\iint_D x\,dA$, where $D$ is the first-quadrant region between the circles $x^2 + y^2 = 4$ and $x^2 + y^2 = 2x$

## Areas (Exercises 15–18)

**15–18.** Find the area of the region using a double integral.

**15.** `[HINT]` One loop of the rose $r = \cos 3\theta$

**16.** The region enclosed by the curve $r = 4 + 3\cos\theta$

**17.** The region inside both circles $r = \cos\theta$ and $r = \sin\theta$

**18.** The region inside the cardioid $r = 1 + \cos\theta$ and outside the circle $r = 3\cos\theta$

## Volumes (Exercises 19–28)

**19–27.** Find the volume of the solid using polar coordinates.

**19.** Under the cone $z = \sqrt{x^2 + y^2}$ and above the disk $x^2 + y^2 \le 4$

**20.** Below the paraboloid $z = 18 - 2x^2 - 2y^2$ and above the $xy$-plane

**21.** Enclosed by the hyperboloid $-x^2 - y^2 + z^2 = 1$ and the plane $z = 2$

**22.** Inside the sphere $x^2 + y^2 + z^2 = 16$ and outside the cylinder $x^2 + y^2 = 4$

**23.** A sphere of radius $a$

**24.** In the first octant, bounded by the paraboloid $z = 1 + 2x^2 + 2y^2$ and the plane $z = 7$

**25.** `[HINT]` Above the cone $z = \sqrt{x^2 + y^2}$ and below the sphere $x^2 + y^2 + z^2 = 1$

**26.** Bounded by the paraboloids $z = 3x^2 + 3y^2$ and $z = 4 - x^2 - y^2$

**27.** Inside both the cylinder $x^2 + y^2 = 4$ and the ellipsoid $4x^2 + 4y^2 + z^2 = 64$

**28.** (a) A hole is bored straight through the center of a sphere of radius $r_2$ with a cylindrical drill of radius $r_1$. Find the volume of the ring-shaped solid left over.
(b) Rewrite the volume from part (a) in terms of the height $h$ of the ring. Observe that the answer depends only on $h$, not on $r_1$ or $r_2$.

## Iterated integrals to convert (Exercises 29–32)

**29–32.** Convert to polar coordinates and evaluate the iterated integral.

**29.** $\displaystyle\int_{-3}^{3}\!\int_0^{\sqrt{9 - x^2}} \sin(x^2 + y^2)\,dy\,dx$

**30.** $\displaystyle\int_0^{a}\!\int_{-\sqrt{a^2 - y^2}}^{0} x^2y\,dx\,dy$

**31.** $\displaystyle\int_0^{1}\!\int_y^{\sqrt{2 - y^2}} (x + y)\,dx\,dy$

**32.** $\displaystyle\int_0^{2}\!\int_0^{\sqrt{2x - x^2}} \sqrt{x^2 + y^2}\,dy\,dx$

## Applications and the Gaussian integral (Exercises 33–37)

**33.** A circular swimming pool has diameter 40 ft. Its depth does not change along east–west lines and grows linearly from 2 ft at the south end to 7 ft at the north end. How much water does the pool hold?

**34.** A farm sprinkler waters a circular area of radius 100 ft. At distance $r$ feet from the sprinkler it delivers water to a depth of $e^{-r}$ feet per hour.
(a) For $0 < R \le 100$, find the total amount of water delivered per hour to the region within the circle of radius $R$ centered at the sprinkler.
(b) Find an expression for the average amount of water per hour per square foot delivered to that region.

**35.** `[HINT]` Combine the sum
$$\int_{1/\sqrt{2}}^{1}\!\int_{\sqrt{1 - x^2}}^{x} xy\,dy\,dx + \int_1^{\sqrt{2}}\!\int_0^{x} xy\,dy\,dx + \int_{\sqrt{2}}^{2}\!\int_0^{\sqrt{4 - x^2}} xy\,dy\,dx$$
into a single double integral using polar coordinates, and evaluate it.

**36.** (a) The improper integral over the whole plane $\mathbb{R}^2$ is defined by
$$I = \iint_{\mathbb{R}^2} e^{-(x^2 + y^2)}\,dA = \int_{-\infty}^{\infty}\!\int_{-\infty}^{\infty} e^{-(x^2 + y^2)}\,dy\,dx = \lim_{a\to\infty}\iint_{D_a} e^{-(x^2 + y^2)}\,dA$$
where $D_a$ is the disk of radius $a$ centered at the origin. Show that
$$\int_{-\infty}^{\infty}\!\int_{-\infty}^{\infty} e^{-(x^2 + y^2)}\,dA = \pi$$
(b) Equivalently, the improper integral in part (a) can be defined as
$$\iint_{\mathbb{R}^2} e^{-(x^2 + y^2)}\,dA = \lim_{a\to\infty}\iint_{S_a} e^{-(x^2 + y^2)}\,dA$$
where $S_a$ is the square with vertices $(\pm a, \pm a)$. Use this to show that
$$\int_{-\infty}^{\infty} e^{-x^2}\,dx \int_{-\infty}^{\infty} e^{-y^2}\,dy = \pi$$
(c) Conclude that
$$\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}$$
(d) Substitute $t = \sqrt{2}\,x$ to show that
$$\int_{-\infty}^{\infty} e^{-x^2/2}\,dx = \sqrt{2\pi}$$
(This result is fundamental in probability and statistics.)

**37.** Use part (c) of Exercise 36 to evaluate:
(a) $\displaystyle\int_0^{\infty} x^2e^{-x^2}\,dx$  (b) $\displaystyle\int_0^{\infty} \sqrt{x}\,e^{-x}\,dx$

---

## Study guide

- **Choosing coordinates (1–4):** the deciding question is whether the boundary is made of circles and rays (polar) or lines and graphs $y = g(x)$ (rectangular). Do all four; they take two minutes and train the instinct.
- **Core computations (7, 9, 11, 13, 14):** 9 and 11 show the classic payoff, an integrand in $x^2 + y^2$ times the extra $r$ gives a perfect $u$-substitution. 13 is lovely because $\arctan(y/x)$ is just $\theta$. 14 needs the off-center circle $r = 2\cos\theta$ from Example 4.
- **Areas (15, 17, 18):** practice finding angle limits by solving $r = 0$ or by intersecting two polar curves; 17 and 18 punish anyone who skips the sketch.
- **Volumes (19, 21, 22, 25, 26):** each requires finding the shadow region in the $xy$-plane first (set the two surfaces equal); 23 derives $\tfrac43\pi a^3$ and is worth doing once. 28 is the famous "napkin ring" result.
- **Converting iterated integrals (29–32, 35):** read the limits back into a picture, then redescribe it. 35 is the best exam-style problem in the set.
- **Must-do:** 36. The Gaussian integral $\int_{-\infty}^\infty e^{-x^2}dx = \sqrt\pi$ is the normalizing constant of the normal distribution; this is the standard proof, and it only works because of the factor $r$ in $dA = r\,dr\,d\theta$. Follow it with 37, which links to the Gamma function.
