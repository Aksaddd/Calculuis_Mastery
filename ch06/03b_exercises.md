# Section 6.3 — Exercises

*Covers pp. 436–437 of the book (PDF pp. 464–465). Full set: Exercises 1–46. Stewart groups them by axis of rotation and by task; I preserve his groupings and numbering exactly, with the instructions stated in brief.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Shells versus slicing, from a picture (Exercises 1–2)

**1.** Let $S$ be the solid obtained by rotating the region shown in the figure about the $y$-axis. Explain why slicing is an awkward way to find the volume $V$ of $S$. Sketch a typical approximating shell and give its circumference and height. Then use shells to find $V$.

> **Figure for Exercise 1.** The region under $y = x(x - 1)^2$ for $0 \le x \le 1$, shaded: a low hump that rises from the origin to a maximum of $4/27$ at $x = 1/3$ and returns to touch the $x$-axis at $x = 1$.

```plot
{ "title": "Exercise 1 — y = x(x − 1)²", "width": 440, "height": 260, "xRange": [-0.1, 1.2], "yRange": [-0.02, 0.2], "xStep": 0.25, "yStep": 0.05,
  "fills": [{"fn": "x*(x - 1)*(x - 1)", "domain": [0, 1]}],
  "curves": [{"fn": "x*(x - 1)*(x - 1)", "domain": [0, 1.05], "label": "y = x(x − 1)²"}] }
```

**2.** Let $S$ be the solid obtained by rotating the region shown in the figure about the $y$-axis. Sketch a typical cylindrical shell and find its circumference and height. Use shells to find the volume of $S$. Is this method preferable to slicing? Explain.

> **Figure for Exercise 2.** The region under $y = \sin(x^2)$ for $0 \le x \le \sqrt{\pi}$, shaded: the curve rises from the origin to a peak of 1 at $x = \sqrt{\pi/2} \approx 1.25$ and drops back to 0 at $x = \sqrt{\pi} \approx 1.77$.

```plot
{ "title": "Exercise 2 — y = sin(x²), 0 ≤ x ≤ √π", "width": 440, "height": 280, "xRange": [-0.1, 2], "yRange": [-0.1, 1.2], "xStep": 0.25, "yStep": 0.25,
  "fills": [{"fn": "sin(x*x)", "domain": [0, 1.7725]}],
  "curves": [{"fn": "sin(x*x)", "domain": [0, 1.7725], "label": "y = sin(x²)"}],
  "points": [{"x": 1.7725, "y": 0, "label": "√π"}] }
```

## Rotation about the y-axis (Exercises 3–7)

**3–7.** Use cylindrical shells to find the volume of the solid generated when the region bounded by the given curves is rotated about the $y$-axis. Sketch the region and a typical shell.

**3.** $y = 1/x$, $\ y = 0$, $\ x = 1$, $\ x = 2$

**4.** $y = x^2$, $\ y = 0$, $\ x = 1$

**5.** `[HINT]` $y = e^{-x^2}$, $\ y = 0$, $\ x = 0$, $\ x = 1$

**6.** $y = 3 + 2x - x^2$, $\ x + y = 3$

**7.** $y = 4(x - 2)^2$, $\ y = x^2 - 4x + 7$

**8.** Let $V$ be the volume of the solid obtained by rotating about the $y$-axis the region bounded by $y = \sqrt{x}$ and $y = x^2$. Find $V$ twice, once by slicing and once by cylindrical shells, and draw a diagram for each method.

## Rotation about the x-axis (Exercises 9–14)

**9–14.** Use cylindrical shells to find the volume of the solid generated when the region bounded by the given curves is rotated about the $x$-axis. Sketch the region and a typical shell.

**9.** $x = 1 + y^2$, $\ x = 0$, $\ y = 1$, $\ y = 2$

**10.** $x = \sqrt{y}$, $\ x = 0$, $\ y = 1$

**11.** $y = x^3$, $\ y = 8$, $\ x = 0$

**12.** $x = 4y^2 - y^3$, $\ x = 0$

**13.** `[HINT]` $x = 1 + (y - 2)^2$, $\ x = 2$

**14.** $x + y = 3$, $\ x = 4 - (y - 1)^2$

## Rotation about other lines (Exercises 15–20)

**15–20.** Use cylindrical shells to find the volume of the solid generated when the region bounded by the given curves is rotated about the specified axis. Sketch the region and a typical shell.

**15.** $y = x^4$, $\ y = 0$, $\ x = 1$; $\quad$ about $x = 2$

**16.** $y = \sqrt{x}$, $\ y = 0$, $\ x = 1$; $\quad$ about $x = -1$

**17.** `[HINT]` $y = 4x - x^2$, $\ y = 3$; $\quad$ about $x = 1$

**18.** $y = x^2$, $\ y = 2 - x^2$; $\quad$ about $x = 1$

**19.** $y = x^3$, $\ y = 0$, $\ x = 1$; $\quad$ about $y = 1$

**20.** $y = x^2$, $\ x = y^2$; $\quad$ about $y = -1$

## Set up, but do not evaluate (Exercises 21–26)

**21–26.** Set up an integral (do not evaluate it) for the volume of the solid obtained by rotating the region bounded by the given curves about the specified axis.

**21.** $y = \ln x$, $\ y = 0$, $\ x = 2$; $\quad$ about the $y$-axis

**22.** $y = x$, $\ y = 4x - x^2$; $\quad$ about $x = 7$

**23.** $y = x^4$, $\ y = \sin(\pi x/2)$; $\quad$ about $x = -1$

**24.** $y = 1/(1 + x^2)$, $\ y = 0$, $\ x = 0$, $\ x = 2$; $\quad$ about $x = 2$

**25.** `[HINT]` $x = \sqrt{\sin y}$, $\ 0 \le y \le \pi$, $\ x = 0$; $\quad$ about $y = 4$

**26.** $x^2 - y^2 = 7$, $\ x = 4$; $\quad$ about $y = 5$

## Numerical estimates with the Midpoint Rule (Exercises 27–28)

**27.** Estimate, with the Midpoint Rule and $n = 5$, the volume obtained by rotating about the $y$-axis the region under $y = \sqrt{1 + x^3}$, $0 \le x \le 1$.

**28.** The region shown in the figure is rotated about the $y$-axis to form a solid. Estimate the volume of the solid with the Midpoint Rule and $n = 5$.

> **Figure for Exercise 28.** A grid with $x$ from 0 to 12 and $y$ from 0 to 5, unit squares. A shaded region sits on the $x$-axis between $x = 2$ and $x = 12$. Its upper boundary rises steeply from $(2, 0)$ to about $(3, 2)$, climbs gently to about $(5, 3)$, then steeply to a plateau near height $4.5$ around $x = 6$ to $6.5$, falls to about $(8, 3)$, then declines to about $(9, 2.2)$, $(10, 1.6)$, $(11, 1)$, and meets the axis at $(12, 0)$. (Values read from the grid; the five midpoints for $n = 5$ are $x = 3, 5, 7, 9, 11$.)

```plot
{ "title": "Exercise 28 — Region rotated about the y-axis", "width": 560, "height": 280, "xRange": [0, 12.5], "yRange": [0, 5.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[2,0],[2.3,0.9],[2.6,1.5],[3,2],[3.5,2.2],[4,2.4],[4.5,2.7],[5,3.1],[5.3,3.7],[5.6,4.3],[6,4.5],[6.5,4.5],[7,4.2],[7.5,3.6],[8,3],[8.5,2.5],[9,2.2],[9.5,1.9],[10,1.6],[10.5,1.3],[11,1],[11.5,0.6],[12,0]], "color": "#e0a050", "opacity": 0.4}],
  "curves": [{"data": [[2,0],[2.3,0.9],[2.6,1.5],[3,2],[3.5,2.2],[4,2.4],[4.5,2.7],[5,3.1],[5.3,3.7],[5.6,4.3],[6,4.5],[6.5,4.5],[7,4.2],[7.5,3.6],[8,3],[8.5,2.5],[9,2.2],[9.5,1.9],[10,1.6],[10.5,1.3],[11,1],[11.5,0.6],[12,0]], "mode": "line", "color": "#c2185b"}] }
```

## Interpreting shell integrals (Exercises 29–32)

**29–32.** Each integral is the volume of a solid. Describe the solid.

**29.** `[HINT]` $\displaystyle \int_0^3 2\pi x^5\,dx$

**30.** $\displaystyle 2\pi \int_0^2 \frac{y}{1 + y^2}\,dy$

**31.** $\displaystyle \int_0^1 2\pi(3 - y)(1 - y^2)\,dy$

**32.** $\displaystyle \int_0^{\pi/4} 2\pi(\pi - x)(\cos x - \sin x)\,dx$

## Graphical estimates (Exercises 33–34)

**33–34.** `[GRAPH]` Estimate from a graph the $x$-coordinates of the intersection points of the given curves. Then use those estimates and your calculator to estimate the volume of the solid obtained by rotating about the $y$-axis the region enclosed by the curves.

**33.** `[GRAPH]` $y = e^x$, $\ y = \sqrt{x} + 1$

**34.** `[GRAPH]` $y = x^3 - x + 1$, $\ y = -x^4 + 4x - 1$

## Exact volumes with a CAS (Exercises 35–36)

**35–36.** `[CAS]` With a computer algebra system, find the exact volume of the solid obtained by rotating the region bounded by the given curves about the specified line.

**35.** `[CAS]` $y = \sin^2 x$, $\ y = \sin^4 x$, $\ 0 \le x \le \pi$; $\quad$ about $x = \pi/2$

**36.** `[CAS]` $y = x^3 \sin x$, $\ y = 0$, $\ 0 \le x \le \pi$; $\quad$ about $x = -1$

## Any method (Exercises 37–42)

**37–42.** The region bounded by the given curves is rotated about the specified axis. Find the volume of the resulting solid by whatever method you prefer.

**37.** $y = -x^2 + 6x - 8$, $\ y = 0$; $\quad$ about the $y$-axis

**38.** $y = -x^2 + 6x - 8$, $\ y = 0$; $\quad$ about the $x$-axis

**39.** $y = 5$, $\ y = x + (4/x)$; $\quad$ about $x = -1$

**40.** $x = 1 - y^4$, $\ x = 0$; $\quad$ about $x = 2$

**41.** `[HINT]` $x^2 + (y - 1)^2 = 1$; $\quad$ about the $y$-axis

**42.** $x = (y - 3)^2$, $\ x = 4$; $\quad$ about $y = 1$

## Classical solids by shells (Exercises 43–46)

**43–45.** Find the volume of the solid using cylindrical shells.

**43.** A sphere of radius $r$

**44.** The solid torus of Exercise 63 in Section 6.2

**45.** `[HINT]` A right circular cone with height $h$ and base radius $r$

**46.** Napkin rings are made by drilling holes of different diameters through two wooden balls of different diameters. Both finished rings turn out to have the same height $h$, as in the figure.
(a) Guess which ring contains more wood.
(b) Test your guess: with cylindrical shells, compute the volume of the ring made by drilling a hole of radius $r$ through the center of a sphere of radius $R$, and express the answer in terms of $h$.

> **Figure for Exercise 46.** Two wooden balls of different sizes, each with a cylindrical hole drilled through the center along a vertical axis (dashed lines show the hole walls). The larger ball has the wider hole. Between them a vertical bracket marks the common height $h$ of the two rings, the length of the hole. A photo-style picture; the plot shows the cross-section of one ring: the circle $x^2 + y^2 = R^2$ with the vertical lines $x = \pm r$ cutting it at $y = \pm h/2$ (here $R = 2$, $r = \sqrt{3}$, so $h = 2$).

```plot
{ "title": "Exercise 46 — Cross-section of a napkin ring (R = 2, r = √3, h = 2)", "width": 400, "height": 380, "xRange": [-2.4, 2.4], "yRange": [-2.4, 2.4], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "sqrt(4 - x*x)", "fn2": "-sqrt(4 - x*x)", "domain": [1.7321, 2]}, {"fn": "sqrt(4 - x*x)", "fn2": "-sqrt(4 - x*x)", "domain": [-2, -1.7321]}],
  "curves": [{"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 6.2832], "color": "#8d5524"}],
  "lines": [{"type": "vertical", "x": 1.7321, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": -1.7321, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 1.7321, "y": 1, "label": "(r, h/2)"}, {"x": 1.7321, "y": -1, "label": "(r, −h/2)"}] }
```

---

## Study guide

- **Must-do: 3, 6, 15, 19.** One straight $y$-axis problem, one between two curves (find the intersections first), one about a vertical line ($x = 2$, radius $2 - x$), one about a horizontal line ($y = 1$, radius $1 - y$, needs $x$ in terms of $y$). Together they cover every radius you will meet.
- **8 and 1–2** are the "why shells" exercises: do 8 both ways and notice which integral was easier to set up.
- **9–14** force you to integrate in $y$; 12 and 14 are good practice at finding the $y$-limits.
- **21–26** isolate the setup skill, which is the whole difficulty on exams. 23 and 26 have tricky radii and limits.
- **29–32** run the method backwards: read off radius, height and limits, then name the region and axis.
- **37–42** make you *choose* a method; 41 (a disk shifted up, about the $y$-axis) and 43 (the sphere) are worth comparing with the washer computations from Section 6.2.
- **46** is the classic surprise: the answer depends only on $h$. Do it.
