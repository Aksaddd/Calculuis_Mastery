# Chapter 10 — Problems Plus

*Covers pp. 672–673 of the book (PDF pp. 700–701). The six challenge problems that close Chapter 10 (parametric equations and polar coordinates), each given in full with a short strategy note. No full solutions: the point of Problems Plus is the struggle. Problems 1–6.*

*Legend:*
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## How to use this page

Problems Plus sits after the Chapter 10 Review and pulls together the whole chapter: arc length of parametric curves (10.2), tangents to parametric and polar curves (10.2, 10.3), polar areas (10.4), and the rolling-circle constructions of 10.1 (cycloids, epicycloids). Stewart's problem-solving principles apply directly: draw a picture first, look for symmetry, introduce a good parameter, and reuse earlier results. Each strategy note below tells you the first move and which section the tools come from; it stops short of the answer on purpose. Spend at least 20 minutes on a problem before you reread its note.

---

## Problem 1 — Arc length of a curve defined by integrals

**1.** A curve is defined by the parametric equations

$$x = \int_1^t \frac{\cos u}{u}\,du \qquad y = \int_1^t \frac{\sin u}{u}\,du$$

Find the length of the arc of the curve from the origin to the nearest point where there is a vertical tangent line.

*Strategy.* You cannot evaluate either integral in closed form, and you do not need to. The Fundamental Theorem of Calculus (Part 1) hands you $dx/dt$ and $dy/dt$ directly, and those are all the arc-length formula of Section 10.2 uses:
$$L = \int_\alpha^\beta \sqrt{\left(\dfrac{dx}{dt}\right)^2 + \left(\dfrac{dy}{dt}\right)^2}\,dt,$$
where $\alpha$ and $\beta$ are the parameter values at the start and end of the arc. Look at how the integrand simplifies with $\cos^2 + \sin^2 = 1$. Then pin down the two endpoints in terms of $t$: which $t$ gives the origin, and which is the first $t$ beyond it where $dx/dt = 0$ (with $dy/dt \neq 0$)? Watch the sign of $t$ inside the square root.

---

## Problem 2 — The curve $x^4 + y^4 = x^2 + y^2$

**2.** (a) Find the highest and lowest points on the curve $x^4 + y^4 = x^2 + y^2$.

(b) Sketch the curve. (Notice that it is symmetric with respect to both axes and both of the lines $y = \pm x$, so it suffices to consider $y \geq x \geq 0$ initially.)

(c) `[CAS]` Use polar coordinates and a computer algebra system to find the area enclosed by the curve.

*Strategy.* (a) Highest and lowest points are where the tangent is horizontal: differentiate implicitly, set $dy/dx = 0$, and substitute back into the curve. Be careful: $dy/dx = 0$ can come from more than one factor, and the origin lies on the curve too, so check which candidates are genuinely extreme. (b) The four symmetries reduce the sketch to one-eighth of the plane; find where the curve meets the axes and the line $y = x$, and use the tangent information from (a). (c) Substitute $x = r\cos\theta$, $y = r\sin\theta$ and solve for $r^2$ as a function of $\theta$ (you will get $r^2 = 1/(\cos^4\theta + \sin^4\theta)$ or something equivalent after cancelling $r^2$). Then use the polar area formula of Section 10.4,
$$A = \int_a^b \tfrac12 r^2\,d\theta,$$
where $r = f(\theta)$ is the polar equation and $[a, b]$ is the angle interval swept, exploiting symmetry to integrate over a small range and multiply.

---

## Problem 3 — A viewing rectangle for a family of limaçons

**3.** `[GRAPH]` What is the smallest viewing rectangle that contains every member of the family of polar curves $r = 1 + c\sin\theta$, where $0 \leq c \leq 1$? Illustrate your answer by graphing several members of the family in this viewing rectangle.

*Strategy.* The viewing rectangle is fixed by the largest and smallest values of $y = r\sin\theta$ and $x = r\cos\theta$ over every $\theta$ and every $c$ in $[0, 1]$. The $y$-extremes are easy (think about $\theta = \pi/2$ and $\theta = 3\pi/2$, and about which $c$ pushes the curve furthest). The $x$-extreme is the real work: maximize $x(\theta) = (1 + c\sin\theta)\cos\theta$ in $\theta$ for fixed $c$, then ask how that maximum depends on $c$ — is it increasing in $c$, so that $c = 1$ (the cardioid) wins? Remember the curves are symmetric about the $y$-axis, so the left edge mirrors the right.

---

## Problem 4 — Four bugs on a square

**4.** Four bugs are placed at the four corners of a square with side length $a$. The bugs crawl counterclockwise at the same speed and each bug crawls directly toward the next bug at all times. They approach the center of the square along spiral paths.

(a) Find the polar equation of a bug's path assuming the pole is at the center of the square. (Use the fact that the line joining one bug to the next is tangent to the bug's path.)

(b) Find the distance traveled by a bug by the time it meets the other bugs at the center.

> **Figure — Four bugs on a square.** A square of side $a$ (each side labelled $a$) with a bug at each corner. From each corner a spiral path curls inward toward the center of the square, turning around it; an arrow from one bug to the next shows the direction each bug is heading, tangent to its own path. The four paths are rotated copies of one another by quarter turns.

```plot
{ "title": "Four bugs on a square (side a = 2)", "width": 380, "height": 380, "xRange": [-1.3, 1.3], "yRange": [-1.3, 1.3], "xStep": 0.5, "yStep": 0.5,
  "curves": [
    {"data": [[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]], "mode": "line", "color": "#333"},
    {"param": {"x": "sqrt(2)*exp(-(t+PI/4))*cos(t)", "y": "sqrt(2)*exp(-(t+PI/4))*sin(t)"}, "t": [-0.7854, 9], "color": "#c2185b"},
    {"param": {"x": "sqrt(2)*exp(-(t-PI/4))*cos(t)", "y": "sqrt(2)*exp(-(t-PI/4))*sin(t)"}, "t": [0.7854, 10.6], "color": "#c2185b"},
    {"param": {"x": "sqrt(2)*exp(-(t-3*PI/4))*cos(t)", "y": "sqrt(2)*exp(-(t-3*PI/4))*sin(t)"}, "t": [2.3562, 12.2], "color": "#c2185b"},
    {"param": {"x": "sqrt(2)*exp(-(t-5*PI/4))*cos(t)", "y": "sqrt(2)*exp(-(t-5*PI/4))*sin(t)"}, "t": [3.927, 13.7], "color": "#c2185b"}
  ],
  "arrows": [{"from": [1, -1], "to": [1, 1], "color": "#1f9bd1"}],
  "points": [{"x": 1, "y": -1}, {"x": 1, "y": 1}, {"x": -1, "y": 1}, {"x": -1, "y": -1}],
  "annotations": [{"x": 0, "y": 1.18, "text": "a"}, {"x": 1.18, "y": 0, "text": "a"}] }
```

*Strategy.* By symmetry, at every instant the four bugs form a smaller square, rotated and centred at the pole. So the segment from a bug to the next one always makes the same angle with the bug's radius vector. Combine that fixed angle with the formula of Section 10.3 for the slope of a polar curve, or equivalently with $\tan\psi = r\big/\dfrac{dr}{d\theta}$, where $\psi$ is the angle between the radius vector and the tangent line, $r$ the distance from the pole and $\theta$ the polar angle. That gives a separable differential equation (Section 9.3) for $r(\theta)$; use the starting corner as the initial condition. For (b), apply the polar arc-length formula of Section 10.4, $L = \int \sqrt{r^2 + (dr/d\theta)^2}\,d\theta$, as an improper integral ($\theta \to \infty$), or find a slicker argument: how fast is the distance between neighbouring bugs shrinking?

---

## Problem 5 — The folium of Descartes

**5.** A curve called the **folium of Descartes** is defined by the parametric equations

$$x = \frac{3t}{1 + t^3} \qquad y = \frac{3t^2}{1 + t^3}$$

(a) Show that if $(a, b)$ lies on the curve, then so does $(b, a)$; that is, the curve is symmetric with respect to the line $y = x$. Where does the curve intersect this line?

(b) Find the points on the curve where the tangent lines are horizontal or vertical.

(c) Show that the line $y = -x - 1$ is a slant asymptote.

(d) Sketch the curve.

(e) Show that a Cartesian equation of this curve is $x^3 + y^3 = 3xy$.

(f) Show that the polar equation can be written in the form

$$r = \frac{3\sec\theta\tan\theta}{1 + \tan^3\theta}$$

(g) Find the area enclosed by the loop of this curve.

(h) `[CAS]` Show that the area of the loop is the same as the area that lies between the asymptote and the infinite branches of the curve. (Use a computer algebra system to evaluate the integral.)

*Strategy.* (a) Try the substitution $t \to 1/t$ and see what it does to the pair $(x, y)$. For the intersection with $y = x$, set $x = y$ and solve for $t$. (b) Use $dy/dt = 0$ (horizontal) and $dx/dt = 0$ (vertical) from Section 10.2, discarding any $t$ where both vanish. (c) The branches run off to infinity as $t \to -1$; show that $y - (-x - 1) = x + y + 1 \to 0$ there (put it over the common denominator $1 + t^3$ and factor). (e) Notice that $y/x = t$; eliminate $t$. (f) Substitute $x = r\cos\theta$, $y = r\sin\theta$ into (e) and divide through by $\cos^3\theta$. (g) The loop is traced for $0 \leq \theta \leq \pi/2$; use $A = \int \tfrac12 r^2\,d\theta$ and the substitution $u = \tan\theta$ (or $u = 1 + \tan^3\theta$). (h) The region between the asymptote and the branches is unbounded, so the integral is improper; set it up in whichever coordinates make the boundary simplest and let the CAS evaluate it.

---

## Problem 6 — The epitrochoid and the Wankel engine

**6.** A circle $C$ of radius $2r$ has its center at the origin. A circle of radius $r$ rolls without slipping in the counterclockwise direction around $C$. A point $P$ is located on a fixed radius of the rolling circle at a distance $b$ from its center, $0 < b < r$. [See parts (i) and (ii) of the figure.] Let $L$ be the line from the center of $C$ to the center of the rolling circle and let $\theta$ be the angle that $L$ makes with the positive $x$-axis.

(a) Using $\theta$ as a parameter, show that parametric equations of the path traced out by $P$ are

$$x = b\cos 3\theta + 3r\cos\theta \qquad y = b\sin 3\theta + 3r\sin\theta$$

*Note:* If $b = 0$, the path is a circle of radius $3r$; if $b = r$, the path is an *epicycloid*. The path traced out by $P$ for $0 < b < r$ is called an *epitrochoid*.

(b) `[GRAPH]` Graph the curve for various values of $b$ between $0$ and $r$.

(c) Show that an equilateral triangle can be inscribed in the epitrochoid and that its centroid is on the circle of radius $b$ centered at the origin.

*Note:* This is the principle of the Wankel rotary engine. When the equilateral triangle rotates with its vertices on the epitrochoid, its centroid sweeps out a circle whose center is at the center of the curve.

(d) In most rotary engines the sides of the equilateral triangles are replaced by arcs of circles centered at the opposite vertices as in part (iii) of the figure. (Then the diameter of the rotor is constant.) Show that the rotor will fit in the epitrochoid if $b \leq \tfrac32\left(2 - \sqrt{3}\right)r$.

> **Figure (i) — Starting position.** The fixed circle $C$ of radius $2r$ centred at the origin (a radius labelled $2r$), and the rolling circle of radius $r$ touching it on the positive $x$-axis, centred at $(3r, 0)$. The point $P = P_0$ lies on the horizontal radius of the rolling circle, at distance $b$ from its centre, on the $x$-axis. Drawn here with $r = 1$, $b = 0.6$.

```plot
{ "title": "Figure (i) — r = 1, b = 0.6, θ = 0", "width": 460, "height": 300, "xRange": [-2.6, 4.6], "yRange": [-2.3, 2.3], "xStep": 1, "yStep": 1,
  "curves": [
    {"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 6.2832], "color": "#1f9bd1", "label": "C"},
    {"param": {"x": "3 + cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#e08a1e"},
    {"data": [[0,0],[-1.414,1.414]], "mode": "line", "color": "#333"},
    {"data": [[3,0],[3.6,0]], "mode": "line", "color": "#333"}
  ],
  "points": [{"x": 3.6, "y": 0, "label": "P = P₀"}, {"x": 3, "y": 0}],
  "annotations": [{"x": -1.0, "y": 0.5, "text": "2r"}, {"x": 3.3, "y": -0.25, "text": "b"}] }
```

> **Figure (ii) — After rolling through angle θ.** The rolling circle has moved counterclockwise; the line $L$ from the origin to its centre makes angle $\theta$ with the positive $x$-axis. The point $P$, still at distance $b$ from the rolling circle's centre, has turned with the circle and traced an arc of the epitrochoid starting from $P_0$ on the $x$-axis. Drawn with $r = 1$, $b = 0.6$, $\theta = 0.6$.

```plot
{ "title": "Figure (ii) — r = 1, b = 0.6, θ = 0.6", "width": 460, "height": 320, "xRange": [-2.6, 4.6], "yRange": [-2.3, 3.2], "xStep": 1, "yStep": 1,
  "curves": [
    {"param": {"x": "2*cos(t)", "y": "2*sin(t)"}, "t": [0, 6.2832], "color": "#1f9bd1"},
    {"param": {"x": "3*cos(0.6) + cos(t)", "y": "3*sin(0.6) + sin(t)"}, "t": [0, 6.2832], "color": "#e08a1e"},
    {"param": {"x": "0.6*cos(3*t) + 3*cos(t)", "y": "0.6*sin(3*t) + 3*sin(t)"}, "t": [0, 0.6], "color": "#c2185b", "arrow": true},
    {"data": [[0,0],[2.476,1.694]], "mode": "line", "color": "#333", "label": "L"},
    {"data": [[2.476,1.694],[2.344,2.278]], "mode": "line", "color": "#333"}
  ],
  "points": [{"x": 2.344, "y": 2.278, "label": "P"}, {"x": 3.6, "y": 0, "label": "P₀"}, {"x": 2.476, "y": 1.694}],
  "annotations": [{"x": 0.8, "y": 0.2, "text": "θ"}] }
```

> **Figure (iii) — The Wankel rotor.** An epitrochoid (a rounded, slightly waisted oval) with a curved-triangle rotor inside it: three vertices on the epitrochoid, each side an arc of a circle centred at the opposite vertex. A small shaft circle sits near the middle. Drawn with $r = 1$, $b = 0.25$ (which satisfies the bound in part (d)); the rotor's centroid is at $(b, 0)$.

```plot
{ "title": "Figure (iii) — epitrochoid r = 1, b = 0.25, with rotor", "width": 400, "height": 380, "xRange": [-4, 4], "yRange": [-3.8, 3.8], "xStep": 1, "yStep": 1,
  "curves": [
    {"param": {"x": "0.25*cos(3*t) + 3*cos(t)", "y": "0.25*sin(3*t) + 3*sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2"},
    {"param": {"x": "3.25 + 5.196*cos(t)", "y": "5.196*sin(t)"}, "t": [2.618, 3.665], "color": "#c2185b"},
    {"param": {"x": "-1.25 + 5.196*cos(t)", "y": "2.598 + 5.196*sin(t)"}, "t": [-1.5708, -0.5236], "color": "#c2185b"},
    {"param": {"x": "-1.25 + 5.196*cos(t)", "y": "-2.598 + 5.196*sin(t)"}, "t": [0.5236, 1.5708], "color": "#c2185b"},
    {"param": {"x": "0.25 + 0.45*cos(t)", "y": "0.45*sin(t)"}, "t": [0, 6.2832], "color": "#555"}
  ],
  "points": [{"x": 3.25, "y": 0}, {"x": -1.25, "y": 2.598}, {"x": -1.25, "y": -2.598}, {"x": 0.25, "y": 0, "label": "centroid"}] }
```

*Strategy.* (a) Locate the rolling circle's centre first: it is at distance $3r$ from the origin in direction $\theta$. Then work out how far the rolling circle has *turned*: rolling without slipping means the arc lengths along the two circles that have been in contact are equal ($2r\theta$), and the rotation of $P$'s radius also picks up the angle $\theta$ from travelling around $C$. Add the two position vectors. (b) Graph with $r = 1$ and $b = 0.1, 0.3, 0.5, 0.8$; watch the waist develop. (c) Guess three parameter values spaced $2\pi/3$ apart; the $3\theta$ terms then coincide and the $\theta$ terms form an equilateral triangle about the origin. Compute the centroid as the average of the vertices. (d) The rotor fits if its arcs never poke outside the epitrochoid; by symmetry it is enough to compare the arc's distance from the centroid with the curve's distance at the waist (the most dangerous point, at the midpoint of a side). Set up that inequality in terms of $b$ and $r$ and simplify.

---

## Study guide

- **Must-do:** Problem 1 (a two-line idea, FTC plus arc length; very exam-like) and Problem 5 (the folium touches nearly every technique in Chapter 10: symmetry, tangents, asymptotes, elimination of the parameter, converting to polar, polar area).
- **Best for building intuition:** Problem 4, where symmetry turns a pursuit problem into a constant-angle condition and the answer to (b) has a beautiful one-line explanation.
- **For the engineering-minded:** Problem 6 connects the rolling-circle curves of Section 10.1 to a real engine design; parts (c) and (d) are an exercise in choosing good parameter values.
- **Problems 2 and 3** are optimization problems in disguise: reduce them to one-variable calculus before reaching for the graphing tool.

---

*End of Chapter 10. Chapter 11 begins Infinite Sequences and Series.*
