# Section 10.4 — Areas and Lengths in Polar Coordinates

*Covers pp. 650–653 of the book (PDF pp. 678–681). This unit builds the polar area formula from circular sectors, extends it to regions between two polar curves, explains why intersection points of polar curves can hide, and derives the polar arc-length formula. Examples 1–4, Figures 1–8.*

---

## Area of a polar region

In Cartesian coordinates the basic building block of area is a thin rectangle. In polar coordinates rectangles are the wrong shape: a region bounded by a curve $r = f(\theta)$ and two rays fans out from the origin, so the natural building block is a thin **wedge of a circle**, a sector. Everything in this section starts from the area of one sector.

> **Formula 1 — Area of a circular sector.**
> $$A = \tfrac{1}{2} r^2 \theta$$
> Here $A$ is the area of the sector, $r$ is the radius of the circle, and $\theta$ is the central angle of the sector, **in radians**.

Why it holds: a sector's area is the fraction $\theta/(2\pi)$ of the full disk's area $\pi r^2$, so $A = \dfrac{\theta}{2\pi}\,\pi r^2 = \tfrac12 r^2\theta$. (Stewart also points to Exercise 35 in Section 7.3, where the same result comes out of an integral.) The radian measure is essential: with degrees the constant would be $\pi/360$ instead of $\tfrac12$.

> **Figure 1 — A circular sector.** A sector of a circle of radius $r$ with its vertex at the centre; the two bounding radii enclose the central angle $\theta$, marked by a small arc near the vertex. One radius is labelled $r$.

```plot
{ "title": "Figure 1 — sector of radius r = 2 and angle θ = 0.9", "width": 360, "height": 300, "xRange": [-0.5, 2.5], "yRange": [-0.5, 2], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0,0],[2,0],[1.994,0.15],[1.978,0.299],[1.95,0.446],[1.911,0.591],[1.861,0.733],[1.801,0.87],[1.731,1.002],[1.651,1.129],[1.561,1.25],[1.463,1.363],[1.357,1.469],[1.243,1.567]]}],
  "curves": [{"polar": "2", "t": [0, 0.9], "color": "#1f6fb2", "width": 2},
             {"polar": "0.4", "t": [0, 0.9], "color": "#24603a", "width": 1.5}],
  "arrows": [{"from": [0, 0], "to": [2, 0], "color": "#1f6fb2", "label": "r"}, {"from": [0, 0], "to": [1.243, 1.567], "color": "#1f6fb2"}],
  "annotations": [{"x": 0.55, "y": 0.22, "text": "θ", "color": "#24603a"}] }
```

### Slicing a polar region into sectors

Let $\mathcal{R}$ be the region bounded by the polar curve $r = f(\theta)$ and the rays $\theta = a$ and $\theta = b$, where $f$ is positive and continuous and $0 < b - a \le 2\pi$. (The restriction $b - a \le 2\pi$ keeps the sweeping ray from going round more than once and covering part of the region twice.)

> **Figure 2 — The polar region $\mathcal{R}$.** A curve $r = f(\theta)$ (blue) and the two rays $\theta = a$ and $\theta = b$ from the pole $O$; the region $\mathcal{R}$ between them, shaded, is shaped like a fan with a curved outer edge.

```plot
{ "title": "Figure 2 — region bounded by r = f(θ), θ = a, θ = b", "width": 380, "height": 340, "xRange": [-0.6, 2.2], "yRange": [-0.3, 2.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0,0],[1.91,0.697],[1.906,0.776],[1.894,0.853],[1.874,0.928],[1.845,1],[1.808,1.068],[1.764,1.131],[1.713,1.188],[1.655,1.241],[1.591,1.286],[1.522,1.326],[1.449,1.358],[1.372,1.384],[1.292,1.403],[1.21,1.415],[1.127,1.421],[1.044,1.42],[0.962,1.414],[0.881,1.402],[0.801,1.386],[0.724,1.366],[0.65,1.343],[0.579,1.317],[0.511,1.29],[0.448,1.262],[0.388,1.235],[0.331,1.208],[0.278,1.183],[0.228,1.16],[0.181,1.14],[0.136,1.124]]}],
  "curves": [{"polar": "1.6 + 0.5*sin(3*t)", "t": [0.1, 1.7], "color": "#1f6fb2", "width": 2}],
  "lines": [],
  "arrows": [{"from": [0, 0], "to": [2.051, 0.749], "color": "#555", "label": "θ = a"}, {"from": [0, 0], "to": [0.250, 2.0], "color": "#555", "label": "θ = b"}],
  "annotations": [{"x": 0.8, "y": 0.9, "text": "ℛ"}, {"x": 1.6, "y": 1.75, "text": "r = f(θ)", "color": "#1f6fb2"}, {"x": -0.12, "y": -0.12, "text": "O"}] }
```

Divide $[a, b]$ into $n$ subintervals with endpoints $\theta_0, \theta_1, \dots, \theta_n$ and equal width $\Delta\theta$. The rays $\theta = \theta_i$ cut $\mathcal{R}$ into $n$ thin slivers, each with central angle $\Delta\theta = \theta_i - \theta_{i-1}$. Pick a sample angle $\theta_i^*$ in the $i$th subinterval $[\theta_{i-1}, \theta_i]$ and replace the $i$th sliver by the circular sector with the same angle $\Delta\theta$ and the constant radius $f(\theta_i^*)$. By Formula 1,

$$\Delta A_i \approx \tfrac12 \,[f(\theta_i^*)]^2\,\Delta\theta,$$

where $\Delta A_i$ is the area of the $i$th sliver. Adding the slivers gives

> **(2) — Riemann-sum approximation of polar area.**
> $$A \approx \sum_{i=1}^{n} \tfrac12\,[f(\theta_i^*)]^2\,\Delta\theta$$
> $A$ is the area of $\mathcal{R}$, $n$ the number of slivers, $\theta_i^*$ the sample angle in the $i$th subinterval, $f(\theta_i^*)$ the radius used for the $i$th sector, and $\Delta\theta = (b-a)/n$ the common angular width.

> **Figure 3 — Approximating one sliver by a sector.** The same region as Figure 2 with the rays $\theta = \theta_{i-1}$ and $\theta = \theta_i$ drawn; between them the true sliver is replaced by a circular sector of radius $f(\theta_i^*)$ and angle $\Delta\theta$ (shaded).

```plot
{ "title": "Figure 3 — one sector of radius f(θᵢ*) and angle Δθ", "width": 380, "height": 340, "xRange": [-0.6, 2.2], "yRange": [-0.3, 2.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0,0],[1.111,1.344],[1.014,1.418],[0.913,1.486]], "color": "#24603a", "opacity": 0.35}],
  "curves": [{"polar": "1.6 + 0.5*sin(3*t)", "t": [0.1, 1.7], "color": "#1f6fb2", "width": 2}],
  "arrows": [{"from": [0, 0], "to": [2.051, 0.749], "color": "#555", "label": "θ = a"}, {"from": [0, 0], "to": [0.250, 2.0], "color": "#555", "label": "θ = b"}],
  "annotations": [{"x": 1.35, "y": 1.75, "text": "f(θᵢ*)", "color": "#24603a"}, {"x": 0.55, "y": 0.75, "text": "Δθ", "color": "#24603a"}, {"x": -0.12, "y": -0.12, "text": "O"}] }
```

The sum in (2) is a Riemann sum for the function $g(\theta) = \tfrac12[f(\theta)]^2$ on $[a, b]$, so as $n \to \infty$ it converges to an integral:

$$\lim_{n\to\infty} \sum_{i=1}^n \tfrac12[f(\theta_i^*)]^2\,\Delta\theta = \int_a^b \tfrac12 [f(\theta)]^2\,d\theta.$$

The approximation visibly improves as the slivers get thinner, and the result can be proved rigorously. That gives the area formula.

> **Formula 3 — Area of a polar region.**
> $$A = \int_a^b \tfrac12\,[f(\theta)]^2\,d\theta$$
> $A$ is the area of the region bounded by $r = f(\theta)$ and the rays $\theta = a$, $\theta = b$; $f$ is positive and continuous, and $0 < b - a \le 2\pi$.

> **Formula 4 — The same formula in short form.**
> $$A = \int_a^b \tfrac12\,r^2\,d\theta$$
> where $r = f(\theta)$ is understood, and $a$, $b$ are the starting and ending angles.

Compare Formula 4 with Formula 1: $\tfrac12 r^2\theta$ for a sector of constant radius becomes $\int \tfrac12 r^2\,d\theta$ when the radius changes with the angle. This is exactly how $A = \text{(height)}\times\text{(width)}$ turns into $\int f(x)\,dx$.

**A mental picture that prevents most mistakes.** Think of the area as being *swept out by a rotating ray* through $O$ that starts at angle $a$ and stops at angle $b$; the integral collects the area the ray passes over. To find $a$ and $b$, ask: "between which angles does the ray trace the boundary of exactly the region I want, once?" Two traps follow:

- **The formula is not $\int \tfrac12 r\,d\theta$ and not $\int r\,d\theta$.** The square comes from the sector formula; dimensions check it (area needs length$^2$).
- **Do not integrate over too large an interval.** For $r = \cos 2\theta$ the full rose is traced once for $0 \le \theta \le 2\pi$, but $r = \sin\theta$ is traced *twice* on $[0, 2\pi]$. Squaring $r$ also hides negative values of $r$, so the integral happily counts the same region again without complaint.

### Example 1 — One petal of the four-leaved rose

Find the area enclosed by one loop of the four-leaved rose $r = \cos 2\theta$.

*Solution.* This rose was graphed in Example 8 of Section 10.3. Its right-hand loop starts at the origin, where $\cos 2\theta = 0$ at $\theta = -\pi/4$, reaches its tip $r = 1$ at $\theta = 0$, and returns to the origin at $\theta = \pi/4$. So the ray sweeps that loop exactly once as $\theta$ runs from $-\pi/4$ to $\pi/4$, and Formula 4 gives

$$A = \int_{-\pi/4}^{\pi/4} \tfrac12 r^2\,d\theta = \tfrac12\int_{-\pi/4}^{\pi/4} \cos^2 2\theta\,d\theta = \int_0^{\pi/4}\cos^2 2\theta\,d\theta,$$

where the last step uses that $\cos^2 2\theta$ is even, so the integral over $[-\pi/4, \pi/4]$ is twice the integral over $[0, \pi/4]$, cancelling the $\tfrac12$. Now use the half-angle identity $\cos^2 u = \tfrac12(1 + \cos 2u)$ with $u = 2\theta$:

$$A = \int_0^{\pi/4} \tfrac12\,(1 + \cos 4\theta)\,d\theta = \tfrac12\Big[\theta + \tfrac14\sin 4\theta\Big]_0^{\pi/4} = \tfrac12\Big(\tfrac{\pi}{4} + \tfrac14\sin\pi\Big) - 0 = \frac{\pi}{8}.$$

*Commentary.* Sanity check: the four petals together have area $\pi/2$, half the area of the unit disk that circumscribes them. That is a typical size for a rose, so the answer is believable. The half-angle identity will appear in almost every exercise of this section, because squaring a sine or cosine is unavoidable.

> **Figure 4 — The right loop of $r = \cos 2\theta$.** The four-leaved rose with petals along both axes, each reaching distance 1 from the origin. The right petal is shaded; the dashed rays $\theta = \pi/4$ and $\theta = -\pi/4$ touch it at the origin and bound the sweep.

```plot
{ "title": "Figure 4 — r = cos 2θ, right loop shaded", "width": 380, "height": 380, "xRange": [-1.3, 1.3], "yRange": [-1.3, 1.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0,0],[0,0],[0.078,-0.07],[0.162,-0.131],[0.25,-0.182],[0.341,-0.222],[0.433,-0.25],[0.524,-0.267],[0.611,-0.272],[0.694,-0.266],[0.769,-0.25],[0.837,-0.224],[0.894,-0.19],[0.939,-0.149],[0.973,-0.102],[0.993,-0.052],[1,0],[0.993,0.052],[0.973,0.102],[0.939,0.149],[0.894,0.19],[0.837,0.224],[0.769,0.25],[0.694,0.266],[0.611,0.272],[0.524,0.267],[0.433,0.25],[0.341,0.222],[0.25,0.182],[0.162,0.131],[0.078,0.07],[0,0]]}],
  "curves": [{"polar": "cos(2*t)", "t": [0, 6.2832], "color": "#1f6fb2", "width": 2}],
  "lines": [],
  "arrows": [{"from": [0, 0], "to": [0.9, 0.9], "color": "#888", "label": "θ = π/4"}, {"from": [0, 0], "to": [0.9, -0.9], "color": "#888", "label": "θ = −π/4"}] }
```

### Example 2 — Inside a circle and outside a cardioid

Find the area of the region that lies inside the circle $r = 3\sin\theta$ and outside the cardioid $r = 1 + \sin\theta$.

*Solution.* The cardioid was sketched in Example 7 of Section 10.3; the circle $r = 3\sin\theta$ has diameter 3 and sits on the origin, above the $x$-axis. The required region is the crescent-shaped part of the disk that pokes out above the cardioid.

**Step 1: the limits come from the intersection points.** Set the radii equal:
$$3\sin\theta = 1 + \sin\theta \;\Longrightarrow\; \sin\theta = \tfrac12 \;\Longrightarrow\; \theta = \frac{\pi}{6},\ \frac{5\pi}{6}.$$
Between these angles the circle is outside the cardioid ($3\sin\theta > 1 + \sin\theta$ exactly when $\sin\theta > \tfrac12$).

**Step 2: subtract.** The area we want is the area swept inside the circle from $\pi/6$ to $5\pi/6$ minus the area swept inside the cardioid over the same angles:
$$A = \tfrac12\int_{\pi/6}^{5\pi/6} 9\sin^2\theta\,d\theta \;-\; \tfrac12\int_{\pi/6}^{5\pi/6} (1 + \sin\theta)^2\,d\theta.$$

**Step 3: use symmetry.** The region is symmetric about the vertical line $\theta = \pi/2$, so compute the right half (from $\pi/6$ to $\pi/2$) and double it. Doubling cancels the $\tfrac12$'s:
$$A = 2\left[\tfrac12\int_{\pi/6}^{\pi/2} 9\sin^2\theta\,d\theta - \tfrac12\int_{\pi/6}^{\pi/2}(1 + 2\sin\theta + \sin^2\theta)\,d\theta\right] = \int_{\pi/6}^{\pi/2}\big(8\sin^2\theta - 1 - 2\sin\theta\big)\,d\theta.$$

**Step 4: half-angle identity.** With $\sin^2\theta = \tfrac12(1 - \cos 2\theta)$, we get $8\sin^2\theta = 4 - 4\cos 2\theta$, so
$$A = \int_{\pi/6}^{\pi/2}\big(3 - 4\cos 2\theta - 2\sin\theta\big)\,d\theta = \Big[3\theta - 2\sin 2\theta + 2\cos\theta\Big]_{\pi/6}^{\pi/2}.$$

**Step 5: evaluate.** At $\theta = \pi/2$: $\tfrac{3\pi}{2} - 2\sin\pi + 2\cos\tfrac{\pi}{2} = \tfrac{3\pi}{2}$. At $\theta = \pi/6$: $\tfrac{\pi}{2} - 2\sin\tfrac{\pi}{3} + 2\cos\tfrac{\pi}{6} = \tfrac{\pi}{2} - \sqrt3 + \sqrt3 = \tfrac{\pi}{2}$. Hence
$$A = \frac{3\pi}{2} - \frac{\pi}{2} = \pi.$$

*Commentary.* Note that we subtract **areas** ($\tfrac12 r_{\text{out}}^2 - \tfrac12 r_{\text{in}}^2$), never radii: $\tfrac12(r_{\text{out}} - r_{\text{in}})^2$ is a classic wrong answer. Notice also the neat cancellation $-\sqrt3 + \sqrt3$; clean answers like $\pi$ are common in this section and are a mild check on your algebra.

> **Figure 5 — Inside $r = 3\sin\theta$, outside $r = 1 + \sin\theta$.** The circle of diameter 3 above the origin and the cardioid $r = 1 + \sin\theta$ (pointing up, with its cusp at $O$). They cross where $\theta = \pi/6$ and $\theta = 5\pi/6$ (rays drawn); the crescent of the disk above the cardioid between those rays is shaded.

```plot
{ "title": "Figure 5 — circle r = 3 sin θ and cardioid r = 1 + sin θ", "width": 400, "height": 400, "xRange": [-2, 2], "yRange": [-0.5, 3.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[1.299,0.75],[1.37,0.89],[1.427,1.036],[1.467,1.188],[1.492,1.343],[1.5,1.5],[1.492,1.657],[1.467,1.812],[1.427,1.964],[1.37,2.11],[1.299,2.25],[1.214,2.382],[1.115,2.504],[1.004,2.615],[0.882,2.714],[0.75,2.799],[0.61,2.87],[0.464,2.927],[0.312,2.967],[0.157,2.992],[0,3],[-0.157,2.992],[-0.312,2.967],[-0.464,2.927],[-0.61,2.87],[-0.75,2.799],[-0.882,2.714],[-1.004,2.615],[-1.115,2.504],[-1.214,2.382],[-1.299,2.25],[-1.37,2.11],[-1.427,1.964],[-1.467,1.812],[-1.492,1.657],[-1.5,1.5],[-1.492,1.343],[-1.467,1.188],[-1.427,1.036],[-1.37,0.89],[-1.299,0.75],[-1.299,0.75],[-1.295,0.841],[-1.285,0.933],[-1.266,1.025],[-1.24,1.117],[-1.207,1.207],[-1.166,1.295],[-1.118,1.381],[-1.063,1.464],[-1.001,1.542],[-0.933,1.616],[-0.858,1.685],[-0.778,1.748],[-0.693,1.805],[-0.603,1.856],[-0.509,1.899],[-0.411,1.935],[-0.311,1.963],[-0.208,1.984],[-0.105,1.996],[0,2],[0.105,1.996],[0.208,1.984],[0.311,1.963],[0.411,1.935],[0.509,1.899],[0.603,1.856],[0.693,1.805],[0.778,1.748],[0.858,1.685],[0.933,1.616],[1.001,1.542],[1.063,1.464],[1.118,1.381],[1.166,1.295],[1.207,1.207],[1.24,1.117],[1.266,1.025],[1.285,0.933],[1.295,0.841],[1.299,0.75]]}],
  "curves": [{"polar": "3*sin(t)", "t": [0, 3.1416], "color": "#1f6fb2", "width": 2, "label": "r = 3 sin θ"},
             {"polar": "1 + sin(t)", "t": [0, 6.2832], "color": "#24603a", "width": 2, "label": "r = 1 + sin θ"}],
  "arrows": [{"from": [0, 0], "to": [1.299, 0.75], "color": "#888", "label": "θ = π/6"}, {"from": [0, 0], "to": [-1.299, 0.75], "color": "#888", "label": "θ = 5π/6"}],
  "points": [{"x": 1.299, "y": 0.75}, {"x": -1.299, "y": 0.75}, {"x": 0, "y": 0, "label": "O"}] }
```

### The region between two polar curves

Example 2 is an instance of a general rule. Let $\mathcal{R}$ be bounded by $r = f(\theta)$, $r = g(\theta)$, $\theta = a$, $\theta = b$, where $f(\theta) \ge g(\theta) \ge 0$ and $0 < b - a \le 2\pi$. Subtract the area inside the inner curve from the area inside the outer curve:

> **Area between two polar curves.**
> $$A = \int_a^b \tfrac12[f(\theta)]^2\,d\theta - \int_a^b \tfrac12[g(\theta)]^2\,d\theta = \tfrac12\int_a^b\Big([f(\theta)]^2 - [g(\theta)]^2\Big)\,d\theta$$
> $f$ is the outer boundary (farther from the pole), $g$ the inner boundary, and $a$, $b$ the bounding angles, usually found from the intersection points.

> **Figure 6 — Region between $r = f(\theta)$ and $r = g(\theta)$.** Two curves crossing a sector between the rays $\theta = a$ and $\theta = b$; the outer one is $r = f(\theta)$, the inner one $r = g(\theta)$. The band between them, $\mathcal{R}$, is shaded.

```plot
{ "title": "Figure 6 — between r = f(θ) (outer) and r = g(θ) (inner)", "width": 380, "height": 360, "xRange": [-0.5, 2.4], "yRange": [-0.3, 2.4], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[2.089,0.646],[2.043,0.707],[1.994,0.766],[1.942,0.821],[1.888,0.873],[1.832,0.923],[1.774,0.969],[1.715,1.012],[1.655,1.053],[1.594,1.091],[1.534,1.126],[1.474,1.16],[1.414,1.191],[1.355,1.221],[1.296,1.249],[1.239,1.276],[1.183,1.302],[1.128,1.328],[1.075,1.354],[1.022,1.38],[0.971,1.406],[0.92,1.433],[0.87,1.461],[0.821,1.489],[0.773,1.518],[0.724,1.549],[0.676,1.581],[0.627,1.613],[0.578,1.647],[0.528,1.682],[0.477,1.717],[0.268,0.967],[0.304,0.968],[0.339,0.967],[0.375,0.965],[0.411,0.96],[0.446,0.954],[0.482,0.946],[0.516,0.936],[0.551,0.924],[0.585,0.91],[0.617,0.895],[0.65,0.877],[0.681,0.858],[0.71,0.836],[0.739,0.814],[0.766,0.789],[0.792,0.763],[0.816,0.736],[0.839,0.707],[0.86,0.677],[0.879,0.646],[0.897,0.613],[0.912,0.58],[0.926,0.547],[0.938,0.512],[0.947,0.477],[0.955,0.442],[0.961,0.406],[0.965,0.371],[0.967,0.335],[0.968,0.299]]}],
  "curves": [{"polar": "2 + 0.3*cos(3*t)", "t": [0.15, 1.45], "color": "#1f6fb2", "width": 2, "label": "r = f(θ)"},
             {"polar": "0.9 + 0.2*sin(2*t)", "t": [0.15, 1.45], "color": "#24603a", "width": 2, "label": "r = g(θ)"}],
  "arrows": [{"from": [0, 0], "to": [2.24, 0.693], "color": "#888", "label": "θ = a"}, {"from": [0, 0], "to": [0.497, 1.783], "color": "#888", "label": "θ = b"}],
  "annotations": [{"x": 1.1, "y": 1.0, "text": "ℛ"}, {"x": -0.12, "y": -0.12, "text": "O"}] }
```

### Caution: intersection points can hide

A point has infinitely many polar representations, and this makes it easy to *miss* intersection points of two polar curves. In Example 2, Figure 5 plainly shows three common points of the circle and the cardioid, but solving $3\sin\theta = 1 + \sin\theta$ produced only two, $\left(\tfrac32, \tfrac{\pi}{6}\right)$ and $\left(\tfrac32, \tfrac{5\pi}{6}\right)$.

The third one is the origin. No single pair $(r, \theta)$ satisfies both equations there: the origin lies on the circle as $(0, 0)$ or $(0, \pi)$, because $3\sin 0 = 0$, and on the cardioid as $(0, 3\pi/2)$, because $1 + \sin\tfrac{3\pi}{2} = 0$, but the angles differ. Think of two moving points, one on each curve, as $\theta$ runs from 0 to $2\pi$. One reaches the origin at times $\theta = 0$ and $\theta = \pi$, the other at $\theta = 3\pi/2$. The moving points never collide, yet the *curves* (the sets of points) do cross there. This is the same "collision vs. intersection" distinction you meet with parametric curves and with trajectories in physics.

**Practical rule:** to find *all* intersection points, (i) solve $f(\theta) = g(\theta)$; (ii) check the origin separately (is $f(\theta) = 0$ for some $\theta$ and $g(\theta) = 0$ for some, possibly different, $\theta$?); (iii) if a curve can also be written another way (e.g. with $(-r, \theta + \pi)$), solve that version too; and above all (iv) **draw both curves**, ideally with a graphing device.

### Example 3 — Intersections of a rose and a circle

Find all points of intersection of the curves $r = \cos 2\theta$ and $r = \tfrac12$.

*Solution.* Solving the equations together gives $\cos 2\theta = \tfrac12$, so
$$2\theta = \frac{\pi}{3},\ \frac{5\pi}{3},\ \frac{7\pi}{3},\ \frac{11\pi}{3}\quad(\text{for } 0 \le 2\theta < 4\pi),$$
hence $\theta = \pi/6,\ 5\pi/6,\ 7\pi/6,\ 11\pi/6$ in $[0, 2\pi)$. That produces four intersection points:
$$\left(\tfrac12, \tfrac{\pi}{6}\right),\quad \left(\tfrac12, \tfrac{5\pi}{6}\right),\quad \left(\tfrac12, \tfrac{7\pi}{6}\right),\quad \left(\tfrac12, \tfrac{11\pi}{6}\right).$$

Figure 7, however, shows **eight** crossings: the circle meets each of the four petals twice. The other four are
$$\left(\tfrac12, \tfrac{\pi}{3}\right),\quad \left(\tfrac12, \tfrac{2\pi}{3}\right),\quad \left(\tfrac12, \tfrac{4\pi}{3}\right),\quad \left(\tfrac12, \tfrac{5\pi}{3}\right).$$
They can be found by symmetry, or by noting that the same circle is also described by $r = -\tfrac12$ and solving $\cos 2\theta = -\tfrac12$: this gives $2\theta = 2\pi/3, 4\pi/3, 8\pi/3, 10\pi/3$, i.e. $\theta = \pi/3, 2\pi/3, 4\pi/3, 5\pi/3$, and the points $\left(-\tfrac12, \theta\right)$ are the same points as $\left(\tfrac12, \theta + \pi\right)$, which are the four listed above.

*Commentary.* On the rose, the petals along the $y$-axis are traced with *negative* $r$ (for instance at $\theta = \pi/3$, $\cos\tfrac{2\pi}{3} = -\tfrac12$, which plots at angle $\pi/3 + \pi = 4\pi/3$). That is why the equation $\cos 2\theta = +\tfrac12$ can only see half of the crossings.

> **Figure 7 — $r = \cos 2\theta$ and $r = \tfrac12$.** The four-leaved rose and the circle of radius $\tfrac12$ about the origin. The circle crosses every petal twice, eight points in all; two of them are labelled $\left(\tfrac12, \tfrac{\pi}{6}\right)$ and $\left(\tfrac12, \tfrac{\pi}{3}\right)$.

```plot
{ "title": "Figure 7 — r = cos 2θ and r = 1/2: eight intersection points", "width": 400, "height": 400, "xRange": [-1.3, 1.3], "yRange": [-1.3, 1.3], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"polar": "cos(2*t)", "t": [0, 6.2832], "color": "#1f6fb2", "width": 2, "label": "r = cos 2θ"},
             {"polar": "0.5", "t": [0, 6.2832], "color": "#24603a", "width": 2, "label": "r = 1/2"}],
  "points": [{"x": 0.433, "y": 0.25, "label": "(1/2, π/6)"}, {"x": 0.25, "y": 0.433, "label": "(1/2, π/3)"},
             {"x": -0.25, "y": 0.433}, {"x": -0.433, "y": 0.25}, {"x": -0.433, "y": -0.25}, {"x": -0.25, "y": -0.433},
             {"x": 0.25, "y": -0.433}, {"x": 0.433, "y": -0.25}] }
```

---

## Arc length

To measure a polar curve $r = f(\theta)$, $a \le \theta \le b$, treat $\theta$ as a parameter and use the parametric arc-length formula of Section 10.2. The parametric equations are

$$x = r\cos\theta = f(\theta)\cos\theta, \qquad y = r\sin\theta = f(\theta)\sin\theta.$$

By the Product Rule, differentiating with respect to $\theta$,

$$\frac{dx}{d\theta} = \frac{dr}{d\theta}\cos\theta - r\sin\theta, \qquad \frac{dy}{d\theta} = \frac{dr}{d\theta}\sin\theta + r\cos\theta.$$

Square both and add. The cross terms $\mp 2r\dfrac{dr}{d\theta}\cos\theta\sin\theta$ cancel, and $\cos^2\theta + \sin^2\theta = 1$ collapses the rest:

$$\left(\frac{dx}{d\theta}\right)^2 + \left(\frac{dy}{d\theta}\right)^2 = \left(\frac{dr}{d\theta}\right)^2\cos^2\theta - 2r\frac{dr}{d\theta}\cos\theta\sin\theta + r^2\sin^2\theta$$
$$\qquad\qquad + \left(\frac{dr}{d\theta}\right)^2\sin^2\theta + 2r\frac{dr}{d\theta}\sin\theta\cos\theta + r^2\cos^2\theta = \left(\frac{dr}{d\theta}\right)^2 + r^2.$$

Assuming $f'$ is continuous, Theorem 10.2.6 gives the length as $L = \displaystyle\int_a^b \sqrt{(dx/d\theta)^2 + (dy/d\theta)^2}\,d\theta$, and so:

> **Formula 5 — Arc length of a polar curve.**
> $$L = \int_a^b \sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta$$
> $L$ is the length of the curve $r = f(\theta)$ for $a \le \theta \le b$; $r = f(\theta)$ is the distance from the pole, $dr/d\theta = f'(\theta)$ its rate of change with the angle, and the curve must be traced exactly once on $[a, b]$.

**Geometric meaning.** A small change $d\theta$ moves the point by $r\,d\theta$ *around* (along a circle of radius $r$) and by $dr$ *outward*. These two moves are perpendicular, so by Pythagoras $ds = \sqrt{(r\,d\theta)^2 + (dr)^2}$, which is Formula 5 in differential form. For a circle $r = R$, $dr/d\theta = 0$ and $L = \int_0^{2\pi} R\,d\theta = 2\pi R$, as it must.

### Example 4 — Length of a cardioid

Find the length of the cardioid $r = 1 + \sin\theta$.

*Solution.* The cardioid (sketched in Example 7 of Section 10.3) is traced once as $\theta$ runs over $0 \le \theta \le 2\pi$. Here $dr/d\theta = \cos\theta$, so Formula 5 gives

$$L = \int_0^{2\pi}\sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta = \int_0^{2\pi}\sqrt{(1 + \sin\theta)^2 + \cos^2\theta}\,d\theta = \int_0^{2\pi}\sqrt{2 + 2\sin\theta}\,d\theta,$$

because $(1 + \sin\theta)^2 + \cos^2\theta = 1 + 2\sin\theta + \sin^2\theta + \cos^2\theta = 2 + 2\sin\theta$.

Stewart notes that this integral can be done by multiplying and dividing by $\sqrt{2 - 2\sin\theta}$, or by a computer algebra system; either way the length is $L = 8$. Here is the hand computation, written out. Multiplying inside and out by the conjugate,
$$\sqrt{2 + 2\sin\theta} = \frac{\sqrt{(2+2\sin\theta)(2 - 2\sin\theta)}}{\sqrt{2 - 2\sin\theta}} = \frac{\sqrt{4 - 4\sin^2\theta}}{\sqrt{2 - 2\sin\theta}} = \frac{2|\cos\theta|}{\sqrt{2 - 2\sin\theta}}.$$
The absolute value forces us to split the interval where $\cos\theta$ changes sign; the curve is symmetric about the $y$-axis, so it is easiest to integrate over $-\pi/2 \le \theta \le \pi/2$ (which traces the right half, where $\cos\theta \ge 0$) and double:
$$L = 2\int_{-\pi/2}^{\pi/2}\frac{2\cos\theta}{\sqrt{2 - 2\sin\theta}}\,d\theta.$$
Substitute $u = 2 - 2\sin\theta$, $du = -2\cos\theta\,d\theta$; $u$ runs from $4$ (at $\theta = -\pi/2$) to $0$ (at $\theta = \pi/2$):
$$L = 2\int_4^0 \frac{-du}{\sqrt u} = 2\int_0^4 u^{-1/2}\,du = 2\Big[2\sqrt u\Big]_0^4 = 2\cdot 4 = 8.$$

*Commentary.* A slicker route is the identity $1 + \sin\theta = 2\sin^2\!\left(\tfrac{\theta}{2} + \tfrac{\pi}{4}\right)$, which turns $\sqrt{2 + 2\sin\theta}$ into $2\left|\sin\!\left(\tfrac{\theta}{2} + \tfrac{\pi}{4}\right)\right|$. Either way, the absolute value matters: forgetting it gives a wrong (or even zero) "length". Every cardioid $r = a(1 \pm \sin\theta)$ or $a(1 \pm \cos\theta)$ has length $8a$; compare the cycloid, whose arch has length $8r$ (Example 5 of Section 10.2).

> **Figure 8 — The cardioid $r = 1 + \sin\theta$.** A heart-shaped curve opening upward, symmetric about the $y$-axis, with its cusp at the origin $O$ and its top at $(0, 2)$; it crosses the $x$-axis at $(\pm1, 0)$.

```plot
{ "title": "Figure 8 — cardioid r = 1 + sin θ (length 8)", "width": 360, "height": 380, "xRange": [-1.7, 1.7], "yRange": [-0.6, 2.3], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"polar": "1 + sin(t)", "t": [0, 6.2832], "color": "#1f6fb2", "width": 2}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 0, "y": 2, "label": "(0, 2)"}] }
```

---

## Summary

| Quantity | Formula | Where $a$, $b$ come from |
|---|---|---|
| Area swept by $r = f(\theta)$ | $A = \int_a^b \tfrac12 r^2\,d\theta$ | The angles at which the ray starts and stops tracing the boundary once |
| Area between $r = f(\theta) \ge r = g(\theta)$ | $A = \tfrac12\int_a^b (f^2 - g^2)\,d\theta$ | Intersection angles (check the origin and alternative representations) |
| Arc length of $r = f(\theta)$ | $L = \int_a^b \sqrt{r^2 + (dr/d\theta)^2}\,d\theta$ | An interval that traces the curve exactly once |

In each formula $r = f(\theta)$ is the distance from the pole at angle $\theta$, $dr/d\theta$ its derivative, and $A$, $L$ the area and length.

**Toolkit you will use again and again:** $\sin^2 u = \tfrac12(1 - \cos 2u)$ and $\cos^2 u = \tfrac12(1 + \cos 2u)$; symmetry to shorten intervals; and a sketch to choose limits and to spot all intersections. Polar area reappears in Section 15.4 as the double integral $\iint r\,dr\,d\theta$; integrating $r$ from $0$ to $f(\theta)$ gives back exactly $\tfrac12 f(\theta)^2$, the integrand of Formula 3.

---

*End of the exposition for Section 10.4. The next unit holds Exercises 1–56.*
