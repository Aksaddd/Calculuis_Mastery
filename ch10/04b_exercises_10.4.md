# Section 10.4 — Exercises

*Covers pp. 653–654 of the book (PDF pp. 681–682). Full set: Exercises 1–56. Stewart groups them by task (areas in a sector, shaded regions, whole curves, single loops, regions between and inside curves, intersection points, arc length, surface area); I keep his groupings and numbering. Instructions are given in condensed form; the equations, intervals and figures are exactly as in the book.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Area in a given sector (Exercises 1–4)

**1–4.** Find the area of the region that is bounded by the given curve and lies in the specified sector.

**1.** $r = \theta^2, \quad 0 \le \theta \le \pi/4$

**2.** $r = e^{\theta/2}, \quad \pi \le \theta \le 2\pi$

**3.** $r = \sin\theta, \quad \pi/3 \le \theta \le 2\pi/3$

**4.** $r = \sqrt{\sin\theta}, \quad 0 \le \theta \le \pi$

---

## Shaded regions (Exercises 5–8)

**5–8.** Find the area of the shaded region.

**5.** The region bounded by the spiral $r = \sqrt\theta$ for $0 \le \theta \le 2\pi$ and the positive $x$-axis.

> **Figure (Exercise 5) — $r = \sqrt\theta$.** The spiral starts at the origin, curls up through a small bump in the first quadrant, swings round through the second, third and fourth quadrants and ends on the positive $x$-axis at $r = \sqrt{2\pi} \approx 2.5$. The region swept as $\theta$ goes from $0$ to $2\pi$ is shaded.

```plot
{ "title": "Exercise 5 — r = √θ, 0 ≤ θ ≤ 2π", "width": 380, "height": 360, "xRange": [-2.6, 2.8], "yRange": [-2.6, 1.8], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0,0],[0,0],[0.279,0.022],[0.391,0.062],[0.472,0.113],[0.533,0.173],[0.579,0.24],[0.612,0.312],[0.632,0.387],[0.641,0.466],[0.639,0.546],[0.627,0.627],[0.604,0.707],[0.571,0.785],[0.528,0.862],[0.476,0.934],[0.415,1.003],[0.346,1.066],[0.27,1.124],[0.186,1.174],[0.096,1.218],[0,1.253],[-0.101,1.28],[-0.206,1.298],[-0.314,1.307],[-0.424,1.306],[-0.536,1.295],[-0.649,1.273],[-0.761,1.242],[-0.872,1.2],[-0.98,1.148],[-1.085,1.085],[-1.187,1.013],[-1.283,0.932],[-1.373,0.841],[-1.456,0.742],[-1.532,0.634],[-1.599,0.52],[-1.658,0.398],[-1.706,0.27],[-1.745,0.137],[-1.772,0],[-1.789,-0.141],[-1.794,-0.284],[-1.787,-0.429],[-1.768,-0.574],[-1.737,-0.719],[-1.694,-0.863],[-1.638,-1.004],[-1.571,-1.141],[-1.492,-1.274],[-1.401,-1.401],[-1.3,-1.522],[-1.188,-1.635],[-1.066,-1.74],[-0.935,-1.835],[-0.795,-1.92],[-0.648,-1.995],[-0.494,-2.057],[-0.334,-2.108],[-0.169,-2.146],[0,-2.171],[0.172,-2.182],[0.345,-2.18],[0.519,-2.163],[0.693,-2.132],[0.865,-2.087],[1.034,-2.029],[1.199,-1.956],[1.358,-1.87],[1.512,-1.77],[1.658,-1.658],[1.796,-1.534],[1.924,-1.398],[2.042,-1.251],[2.148,-1.094],[2.242,-0.929],[2.324,-0.755],[2.391,-0.574],[2.445,-0.387],[2.483,-0.195],[2.507,0]], "color": "#f0a040", "opacity": 0.4}],
  "curves": [{"polar": "sqrt(t)", "t": [0, 6.2832], "color": "#b04a2f", "width": 2}] }
```

**6.** The upper half of the cardioid $r = 1 + \cos\theta$.

> **Figure (Exercise 6) — $r = 1 + \cos\theta$.** The cardioid pointing right, with its cusp at the origin and its tip at $(2, 0)$; the part above the $x$-axis ($0 \le \theta \le \pi$) is shaded.

```plot
{ "title": "Exercise 6 — r = 1 + cos θ, upper half shaded", "width": 380, "height": 320, "xRange": [-0.8, 2.3], "yRange": [-1.4, 1.4], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0,0],[2,0],[1.991,0.157],[1.963,0.311],[1.918,0.46],[1.856,0.603],[1.777,0.736],[1.685,0.858],[1.58,0.968],[1.464,1.063],[1.339,1.143],[1.207,1.207],[1.071,1.254],[0.933,1.285],[0.796,1.298],[0.66,1.296],[0.529,1.277],[0.405,1.245],[0.288,1.199],[0.181,1.142],[0.085,1.075],[0,1],[-0.072,0.919],[-0.132,0.833],[-0.179,0.745],[-0.214,0.657],[-0.236,0.57],[-0.248,0.486],[-0.249,0.407],[-0.242,0.333],[-0.228,0.267],[-0.207,0.207],[-0.182,0.156],[-0.155,0.112],[-0.126,0.077],[-0.097,0.049],[-0.07,0.029],[-0.047,0.015],[-0.027,0.006],[-0.012,0.002],[-0.003,0],[0,0]], "color": "#f0a040", "opacity": 0.4}],
  "curves": [{"polar": "1 + cos(t)", "t": [0, 6.2832], "color": "#b04a2f", "width": 2}] }
```

**7.** `[HINT]` The right half of the limaçon $r = 4 + 3\sin\theta$.

> **Figure (Exercise 7) — $r = 4 + 3\sin\theta$.** A dimpled limaçon, tall above the $x$-axis (top at $(0, 7)$) and with a small dent at the bottom (at $(0, -1)$). The part to the right of the $y$-axis ($-\pi/2 \le \theta \le \pi/2$) is shaded.

```plot
{ "title": "Exercise 7 — r = 4 + 3 sin θ, right half shaded", "width": 360, "height": 400, "xRange": [-5.5, 5.5], "yRange": [-2, 7.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0,0],[0,-1],[0.079,-1.006],[0.162,-1.024],[0.253,-1.053],[0.354,-1.091],[0.47,-1.135],[0.602,-1.182],[0.753,-1.23],[0.925,-1.273],[1.116,-1.307],[1.328,-1.328],[1.56,-1.332],[1.809,-1.315],[2.074,-1.271],[2.351,-1.198],[2.635,-1.091],[2.923,-0.95],[3.208,-0.77],[3.487,-0.552],[3.753,-0.295],[4,0],[4.222,0.332],[4.414,0.699],[4.57,1.097],[4.686,1.523],[4.756,1.97],[4.778,2.434],[4.747,2.909],[4.663,3.388],[4.523,3.863],[4.328,4.328],[4.079,4.776],[3.778,5.2],[3.427,5.592],[3.029,5.946],[2.591,6.256],[2.118,6.518],[1.615,6.726],[1.089,6.877],[0.548,6.969],[0,7]], "color": "#f0a040", "opacity": 0.4}],
  "curves": [{"polar": "4 + 3*sin(t)", "t": [0, 6.2832], "color": "#b04a2f", "width": 2}] }
```

**8.** One petal of the four-leaved rose $r = \sin 2\theta$.

> **Figure (Exercise 8) — $r = \sin 2\theta$.** The four-leaved rose with petals in the four quadrants; the petal in the first quadrant ($0 \le \theta \le \pi/2$) is shaded.

```plot
{ "title": "Exercise 8 — r = sin 2θ, first-quadrant petal shaded", "width": 360, "height": 360, "xRange": [-1.1, 1.1], "yRange": [-1.1, 1.1], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0,0],[0,0],[0.104,0.005],[0.207,0.022],[0.305,0.048],[0.398,0.085],[0.483,0.129],[0.559,0.182],[0.625,0.24],[0.679,0.302],[0.721,0.367],[0.75,0.433],[0.766,0.498],[0.769,0.559],[0.76,0.616],[0.739,0.665],[0.707,0.707],[0.665,0.739],[0.616,0.76],[0.559,0.769],[0.498,0.766],[0.433,0.75],[0.367,0.721],[0.302,0.679],[0.24,0.625],[0.182,0.559],[0.129,0.483],[0.085,0.398],[0.048,0.305],[0.022,0.207],[0.005,0.104],[0,0]], "color": "#f0a040", "opacity": 0.4}],
  "curves": [{"polar": "sin(2*t)", "t": [0, 6.2832], "color": "#b04a2f", "width": 2}] }
```

---

## Area enclosed by a whole curve (Exercises 9–16)

**9–14.** Sketch the curve and find the area that it encloses.

**9.** $r = 3\cos\theta$

**10.** $r = 3(1 + \cos\theta)$

**11.** `[HINT]` $r^2 = 4\cos 2\theta$

**12.** $r = 2 - \sin\theta$

**13.** $r = 2\cos 3\theta$

**14.** $r = 2 + \cos 2\theta$

**15–16.** `[GRAPH]` Graph the curve and find the area that it encloses.

**15.** $r = 1 + 2\sin 6\theta$

**16.** $r = 2\sin\theta + 3\sin 9\theta$

---

## One loop of a curve (Exercises 17–22)

**17–21.** Find the area of the region enclosed by one loop of the curve.

**17.** $r = \sin 2\theta$

**18.** $r = 4\sin 3\theta$

**19.** $r = 3\cos 5\theta$

**20.** $r = 2\sin 6\theta$

**21.** `[HINT]` $r = 1 + 2\sin\theta$ (inner loop)

**22.** Find the area enclosed by the loop of the **strophoid** $r = 2\cos\theta - \sec\theta$.

---

## Inside one curve, outside another (Exercises 23–28)

**23–28.** Find the area of the region that lies inside the first curve and outside the second curve.

**23.** $r = 2\cos\theta, \quad r = 1$

**24.** $r = 1 - \sin\theta, \quad r = 1$

**25.** $r^2 = 8\cos 2\theta, \quad r = 2$

**26.** $r = 2 + \sin\theta, \quad r = 3\sin\theta$

**27.** `[HINT]` $r = 3\cos\theta, \quad r = 1 + \cos\theta$

**28.** $r = 3\sin\theta, \quad r = 2 - \sin\theta$

---

## Inside both curves (Exercises 29–36)

**29–34.** Find the area of the region that lies inside both curves.

**29.** $r = \sqrt3\cos\theta, \quad r = \sin\theta$

**30.** $r = 1 + \cos\theta, \quad r = 1 - \cos\theta$

**31.** `[HINT]` $r = \sin 2\theta, \quad r = \cos 2\theta$

**32.** $r = 3 + 2\cos\theta, \quad r = 3 + 2\sin\theta$

**33.** $r^2 = \sin 2\theta, \quad r^2 = \cos 2\theta$

**34.** $r = a\sin\theta, \quad r = b\cos\theta, \quad a > 0,\ b > 0$

**35.** Find the area inside the larger loop and outside the smaller loop of the limaçon $r = \tfrac12 + \cos\theta$.

**36.** Find the area between a large loop and the enclosed small loop of the curve $r = 1 + 2\cos 3\theta$.

---

## Points of intersection (Exercises 37–44)

**37–42.** Find all points of intersection of the given curves.

**37.** $r = 1 + \sin\theta, \quad r = 3\sin\theta$

**38.** $r = 1 - \cos\theta, \quad r = 1 + \sin\theta$

**39.** $r = 2\sin 2\theta, \quad r = 1$

**40.** $r = \cos 3\theta, \quad r = \sin 3\theta$

**41.** `[HINT]` $r = \sin\theta, \quad r = \sin 2\theta$

**42.** $r^2 = \sin 2\theta, \quad r^2 = \cos 2\theta$

**43.** `[GRAPH]` The cardioid $r = 1 + \sin\theta$ and the spiral loop $r = 2\theta$, $-\pi/2 \le \theta \le \pi/2$, intersect at points that cannot be found exactly. Use a graphing device to approximate the values of $\theta$ at which they meet, and then use these values to estimate the area of the region inside both curves.

```plot
{ "title": "Exercise 43 — cardioid r = 1 + sin θ and spiral loop r = 2θ", "width": 380, "height": 380, "xRange": [-1.8, 1.8], "yRange": [-1.2, 2.3], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"polar": "1 + sin(t)", "t": [0, 6.2832], "color": "#1f6fb2", "width": 2, "label": "r = 1 + sin θ"},
             {"polar": "2*t", "t": [-1.5708, 1.5708], "color": "#b04a2f", "width": 2, "label": "r = 2θ"}] }
```

**44.** *(Microphone pickup region.)* A sound engineer recording a live performance uses a microphone with a cardioid pickup pattern, which suppresses audience noise. The microphone sits at the pole, 4 m in front of the stage (see the figure), and the boundary of its optimal pickup region is the cardioid $r = 8 + 8\sin\theta$, with $r$ in metres. How much area on the stage lies within the optimal pickup range?

> **Figure (Exercise 44) — Stage and pickup cardioid.** A grey rectangle labelled "stage" whose front edge is 4 m above the microphone (at the pole, at the cusp of the cardioid), with "audience" below. The cardioid $r = 8 + 8\sin\theta$ rises from the microphone, crosses the front edge of the stage and reaches 12 m beyond it (its top is 16 m from the microphone). The part of the cardioid on the stage is the region of interest (shaded here).

```plot
{ "title": "Exercise 44 — stage (y ≥ 4) and cardioid r = 8 + 8 sin θ", "width": 420, "height": 400, "xRange": [-14, 14], "yRange": [-3, 17], "xStep": 2, "yStep": 2,
  "fills": [{"polygon": [[-13, 4], [13, 4], [13, 16.5], [-13, 16.5]], "color": "#7a8597", "opacity": 0.25},
            {"polygon": [[10.17,4],[10.289,4.626],[10.363,5.27],[10.392,5.926],[10.373,6.592],[10.306,7.264],[10.19,7.937],[10.023,8.609],[9.806,9.273],[9.54,9.928],[9.224,10.567],[8.86,11.188],[8.449,11.786],[7.993,12.358],[7.493,12.899],[6.953,13.406],[6.374,13.876],[5.759,14.305],[5.113,14.691],[4.437,15.031],[3.737,15.323],[3.015,15.565],[2.277,15.754],[1.525,15.89],[0.765,15.973],[0,16],[-0.765,15.973],[-1.525,15.89],[-2.277,15.754],[-3.015,15.565],[-3.737,15.323],[-4.437,15.031],[-5.113,14.691],[-5.759,14.305],[-6.374,13.876],[-6.953,13.406],[-7.493,12.899],[-7.993,12.358],[-8.449,11.786],[-8.86,11.188],[-9.224,10.567],[-9.54,9.928],[-9.806,9.273],[-10.023,8.609],[-10.19,7.937],[-10.306,7.264],[-10.373,6.592],[-10.392,5.926],[-10.363,5.27],[-10.289,4.626],[-10.17,4]], "color": "#1f6fb2", "opacity": 0.3}],
  "curves": [{"polar": "8 + 8*sin(t)", "t": [0, 6.2832], "color": "#1f6fb2", "width": 2}],
  "lines": [{"type": "horizontal", "y": 4, "color": "#555"}],
  "points": [{"x": 0, "y": 0, "label": "microphone"}],
  "annotations": [{"x": -10, "y": 15, "text": "stage"}, {"x": -10, "y": 1.5, "text": "audience"}, {"x": 1.2, "y": 2, "text": "4 m"}, {"x": 1.4, "y": 10, "text": "12 m"}] }
```

---

## Exact arc length (Exercises 45–48)

**45–48.** Find the exact length of the polar curve.

**45.** $r = 3\sin\theta, \quad 0 \le \theta \le \pi/3$

**46.** $r = e^{2\theta}, \quad 0 \le \theta \le 2\pi$

**47.** `[HINT]` $r = \theta^2, \quad 0 \le \theta \le 2\pi$

**48.** $r = \theta, \quad 0 \le \theta \le 2\pi$

---

## Numerical arc length (Exercises 49–54)

**49–52.** Use a calculator to find the length of the curve correct to four decimal places.

**49.** $r = 3\sin 2\theta$

**50.** $r = 4\sin 3\theta$

**51.** $r = \sin(\theta/2)$

**52.** $r = 1 + \cos(\theta/3)$

**53–54.** `[GRAPH]` Graph the curve and find its length.

**53.** $r = \cos^4(\theta/4)$

**54.** $r = \cos^2(\theta/2)$

---

## Surface area of polar curves (Exercises 55–56)

**55.** (a) Use Formula 10.2.7 to show that the area of the surface generated by rotating the polar curve
$$r = f(\theta), \qquad a \le \theta \le b$$
(where $f'$ is continuous and $0 \le a < b \le \pi$) about the polar axis is
$$S = \int_a^b 2\pi r\sin\theta\,\sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta.$$
Here $S$ is the surface area, $r = f(\theta)$, and $r\sin\theta = y$ is the distance from the polar axis to the point being rotated.

(b) Use the formula in part (a) to find the surface area generated by rotating the lemniscate $r^2 = \cos 2\theta$ about the polar axis.

**56.** (a) Find a formula for the area of the surface generated by rotating the polar curve $r = f(\theta)$, $a \le \theta \le b$ (where $f'$ is continuous and $0 \le a < b \le \pi$), about the line $\theta = \pi/2$.

(b) Find the surface area generated by rotating the lemniscate $r^2 = \cos 2\theta$ about the line $\theta = \pi/2$.

---

## Study guide

**Must-do list.**

- **1 or 3** — Formula 4 in its plainest form; get used to the $\tfrac12$ and the square.
- **5–8** — reading the limits off a picture. Exercise 5 is a good reminder that the formula works even when the region wraps almost all the way round.
- **11, 13, 17** — roses and lemniscates: integrate over one loop and multiply, because integrating $r^2 = 4\cos 2\theta$ over $[0, 2\pi]$ would run into negative values of $r^2$.
- **21** — the inner loop of a limaçon: the limits are where $r = 0$, not where the curve crosses an axis.
- **23, 27** — area inside one curve and outside another, exactly like Example 2.
- **29, 31** — area inside both curves: the boundary switches from one curve to the other at the intersection, so the integral has to be split there.
- **37, 41** — intersections including the origin (the lesson of the Caution and Example 3).
- **45, 47** — exact arc length; in 47 the integrand becomes $\theta\sqrt{\theta^2 + 4}$, a substitution.
- **55** — derive the polar surface-area formula; it links this section to Section 10.2.

**If you are short on time:** 3, 8, 11, 21, 27, 31, 41, 47. Together they cover every idea in the section.

**Common traps in this set.** Forgetting the $\tfrac12$ or the square in $\tfrac12 r^2$; integrating over an interval that traces a loop twice (roses with $r = \sin n\theta$ for odd $n$ close up after $\theta = \pi$); subtracting radii instead of squared radii; missing intersection points at the origin or those reached with negative $r$; and dropping the absolute value when simplifying a square root in an arc-length integrand.
