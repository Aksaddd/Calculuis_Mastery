# Chapter 14 — Review

*Covers pp. 944–947 of the book (PDF pp. 972–975). The end-of-chapter review for Partial Derivatives: the Concept Check (19 questions), the True-False Quiz (12 statements) and the Review Exercises 1–66. The questions below are restated in my own words with Stewart's numbering and all of his mathematics kept; Problems Plus (p. 948) is a separate unit.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (No review exercise in this chapter carries one.)
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Concept Check

Use these as a closed-book self-test: answer each one aloud or on paper before you look anything up. Each item names the section where the answer lives.

**1.** (a) Define a function of two variables. (b) Name and describe three ways of picturing such a function. *(14.1: formulas/tables, graphs $z = f(x, y)$, level curves/contour maps; arrow diagrams also appear.)*

**2.** Define a function of three variables, and say how you can picture one. *(14.1: level surfaces $f(x, y, z) = k$.)*

**3.** Explain the meaning of
$$\lim_{(x, y) \to (a, b)} f(x, y) = L,$$
and describe a strategy for proving that such a limit fails to exist. *(14.2: two paths, two different limits.)*

**4.** (a) What does continuity of $f$ at $(a, b)$ mean? (b) If $f$ is continuous on all of $\mathbb{R}^2$, what does that tell you about its graph? *(14.2.)*

**5.** (a) Express $f_x(a, b)$ and $f_y(a, b)$ as limits. (b) Give their geometric meaning and their meaning as rates of change. (c) When $f$ is given by a formula, how do you compute $f_x$ and $f_y$ in practice? *(14.3.)*

**6.** State Clairaut's Theorem. *(14.3.)*

**7.** Explain how to find the tangent plane to (a) a graph $z = f(x, y)$; (b) a level surface $F(x, y, z) = k$. *(14.4 and 14.6.)*

**8.** Define the linearization of $f$ at $(a, b)$, state the corresponding linear approximation, and describe it geometrically. *(14.4.)*

**9.** (a) What does it mean for $f$ to be differentiable at $(a, b)$? (b) What is the usual way to check differentiability? *(14.4, Theorem 8.)*

**10.** For $z = f(x, y)$, what are the differentials $dx$, $dy$ and $dz$? *(14.4.)*

**11.** State the Chain Rule for $z = f(x, y)$ when $x$ and $y$ depend on one variable, and again when they depend on two variables. *(14.5, Cases 1 and 2.)*

**12.** If $F(x, y, z) = 0$ defines $z$ implicitly as a function of $x$ and $y$, how do you get $\partial z/\partial x$ and $\partial z/\partial y$? *(14.5.)*

**13.** (a) Write the directional derivative of $f$ at $(x_0, y_0)$ in the direction of a unit vector $\mathbf{u} = \langle a, b\rangle$ as a limit, and interpret it as a rate and as a slope. (b) For differentiable $f$, express $D_{\mathbf{u}} f(x_0, y_0)$ using $f_x$ and $f_y$. *(14.6.)*

**14.** (a) Define the gradient $\nabla f$ for functions of two and of three variables. (b) Write $D_{\mathbf{u}} f$ using $\nabla f$. (c) What does the gradient mean geometrically? *(14.6.)*

**15.** State precisely what each phrase means: (a) local maximum at $(a, b)$; (b) absolute maximum at $(a, b)$; (c) local minimum at $(a, b)$; (d) absolute minimum at $(a, b)$; (e) saddle point at $(a, b)$. *(14.7.)*

**16.** (a) What must be true of the partial derivatives at a local maximum $(a, b)$? (b) Define a critical point of $f$. *(14.7, Theorem 2.)*

**17.** State the Second Derivatives Test. *(14.7, with $D = f_{xx}f_{yy} - (f_{xy})^2$.)*

**18.** (a) Define closed and bounded subsets of $\mathbb{R}^2$. (b) State the two-variable Extreme Value Theorem. (c) Describe the procedure for actually locating the extreme values it promises. *(14.7.)*

**19.** Explain how Lagrange multipliers find the extreme values of $f(x, y, z)$ subject to $g(x, y, z) = k$, and how the method changes when a second constraint $h(x, y, z) = c$ is added. *(14.8.)*

> **Note — How to use the Concept Check.** The questions are almost all "state the definition" or "state the theorem". The trap is to answer in words only; for 3, 5, 8, 11, 13, 17 and 19 you should be able to write the formula and say what every symbol in it means. For example, in the linear approximation $f(x, y) \approx f(a, b) + f_x(a, b)(x - a) + f_y(a, b)(y - b)$: $(a, b)$ is the base point where you know everything, $(x, y)$ is the nearby point you want, $f_x(a, b)$ and $f_y(a, b)$ are the slopes in the $x$- and $y$-directions at the base point, and $x - a$, $y - b$ are the step sizes in each direction.

---

## True-False Quiz

Decide whether each statement is true or false. For a true statement give the reason; for a false one, explain why or produce a counterexample.

**1.** $\displaystyle f_y(a, b) = \lim_{y \to b} \frac{f(a, y) - f(a, b)}{y - b}$

**2.** Some function $f$ with continuous second-order partial derivatives has $f_x(x, y) = x + y^2$ and $f_y(x, y) = x - y^2$.

**3.** $\displaystyle f_{xy} = \frac{\partial^2 f}{\partial x\,\partial y}$

**4.** $D_{\mathbf{k}} f(x, y, z) = f_z(x, y, z)$

**5.** If $f(x, y) \to L$ as $(x, y) \to (a, b)$ along every straight line through $(a, b)$, then $\lim_{(x, y) \to (a, b)} f(x, y) = L$.

**6.** If $f_x(a, b)$ and $f_y(a, b)$ both exist, then $f$ is differentiable at $(a, b)$.

**7.** If $f$ has a local minimum at $(a, b)$ and is differentiable there, then $\nabla f(a, b) = \mathbf{0}$.

**8.** If $f$ is a function, then $\displaystyle \lim_{(x, y) \to (2, 5)} f(x, y) = f(2, 5)$.

**9.** If $f(x, y) = \ln y$, then $\nabla f(x, y) = 1/y$.

**10.** If $(2, 1)$ is a critical point of $f$ and
$$f_{xx}(2, 1)\, f_{yy}(2, 1) < [f_{xy}(2, 1)]^2,$$
then $f$ has a saddle point at $(2, 1)$.

**11.** If $f(x, y) = \sin x + \sin y$, then $-\sqrt{2} \le D_{\mathbf{u}} f(x, y) \le \sqrt{2}$.

**12.** If $f(x, y)$ has two local maxima, then $f$ must have a local minimum.

> **Note — What the quiz is really testing.** Statements 3 and 9 are notation checks (which order do the subscripts and the $\partial$'s run in, and is a gradient a number or a vector?). Statements 5, 6 and 8 each drop a hypothesis that Chapter 14 insists on (paths, continuity of the partials, continuity of $f$). Statement 2 is Clairaut's Theorem in disguise: compute the two mixed partials from the given $f_x$ and $f_y$ and compare. Statement 11 uses $|D_{\mathbf{u}} f| \le |\nabla f|$. Statement 12 is the subtle one: think about a surface with two peaks whose "valley" between them is a saddle rather than a pit.

---

## Exercises

### Domains (Exercises 1–2)

**1–2.** Find the domain of the function and sketch it.

**1.** $f(x, y) = \ln(x + y + 1)$

**2.** $f(x, y) = \sqrt{4 - x^2 - y^2} + \sqrt{1 - x^2}$

### Graphs (Exercises 3–4)

**3–4.** Sketch the graph.

**3.** $f(x, y) = 1 - y^2$

**4.** $f(x, y) = x^2 + (y - 2)^2$

### Level curves (Exercises 5–6)

**5–6.** Sketch a few level curves.

**5.** $f(x, y) = \sqrt{4x^2 + y^2}$

**6.** $f(x, y) = e^x + y$

### From graph to contour map and back (Exercises 7–8)

**7.** A surface $z = f(x, y)$ is shown. Draw a rough contour map of $f$.

> **Figure — Exercise 7: a wavy surface.** A wire-frame surface over a square in the $xy$-plane, drawn with the $z$-axis vertical and tick marks at $2$ on the $x$- and $y$-axes. The surface rises into rounded humps and dips into a hollow, an "egg-crate" shape, so its contour map should consist of closed loops around each hump and each hollow, with the loops crowding together where the surface is steep. (The surface is not given by a formula, so it is described rather than plotted.)

**8.** You are given a contour map of $f$. Sketch a rough graph of $f$ from it.

> **Figure — Exercise 8: contour map.** A family of nested circles in the first quadrant region near the origin, all touching at the origin, labelled with the levels $1$, $1.5$, $2$ and $4$: the largest circle carries level $1$ and the smallest, tightest circle carries level $4$. So $f$ increases as you move toward the origin along the circles' common axis, and the values blow up near the origin. The plot below is a schematic of that pattern (circles through the origin with radius inversely proportional to the level), not a reading of exact values.

```plot
{ "title": "Exercise 8 — schematic contour map (levels 1, 1.5, 2, 4)", "width": 420, "height": 380,
  "xRange": [-2.5, 2.5], "yRange": [-0.5, 4.5], "xStep": 1, "yStep": 1,
  "curves": [
    {"param": {"x": "2*cos(t)", "y": "2 + 2*sin(t)"}, "t": [0, 6.2832], "color": "#c2185b", "label": "1"},
    {"param": {"x": "1.3333*cos(t)", "y": "1.3333 + 1.3333*sin(t)"}, "t": [0, 6.2832], "color": "#c2185b"},
    {"param": {"x": "cos(t)", "y": "1 + sin(t)"}, "t": [0, 6.2832], "color": "#c2185b"},
    {"param": {"x": "0.5*cos(t)", "y": "0.5 + 0.5*sin(t)"}, "t": [0, 6.2832], "color": "#c2185b"}
  ],
  "annotations": [
    {"x": 0.25, "y": 4.15, "text": "1", "color": "#c2185b"},
    {"x": 0.25, "y": 2.85, "text": "1.5", "color": "#c2185b"},
    {"x": 0.25, "y": 2.15, "text": "2", "color": "#c2185b"},
    {"x": 0.2, "y": 1.15, "text": "4", "color": "#c2185b"}
  ] }
```

### Limits (Exercises 9–10)

**9–10.** Find the limit, or prove it does not exist.

**9.** $\displaystyle \lim_{(x, y) \to (1, 1)} \frac{2xy}{x^2 + 2y^2}$

**10.** $\displaystyle \lim_{(x, y) \to (0, 0)} \frac{2xy}{x^2 + 2y^2}$

### Temperature data on a plate (Exercises 11–12)

**11.** A metal plate fills the rectangle $0 \le x \le 10$, $0 \le y \le 8$ (meters) in the $xy$-plane, and $T(x, y)$ is its temperature in °C. Measured values at equally spaced grid points are in the table.
(a) Estimate $T_x(6, 4)$ and $T_y(6, 4)$, with units.
(b) Estimate $D_{\mathbf{u}} T(6, 4)$ for $\mathbf{u} = (\mathbf{i} + \mathbf{j})/\sqrt{2}$, and say what the number means.
(c) Estimate $T_{xy}(6, 4)$.

**Table — Exercise 11: temperatures $T(x, y)$ in °C (rows: $x$; columns: $y$)**

| $x \backslash y$ | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| 0 | 30 | 38 | 45 | 51 | 55 |
| 2 | 52 | 56 | 60 | 62 | 61 |
| 4 | 78 | 74 | 72 | 68 | 66 |
| 6 | 98 | 87 | 80 | 75 | 71 |
| 8 | 96 | 90 | 86 | 80 | 75 |
| 10 | 92 | 92 | 91 | 87 | 78 |

**12.** Using the data of Exercise 11, build a linear approximation to $T(x, y)$ near $(6, 4)$ and use it to estimate the temperature at $(5, 3.8)$.

### First partial derivatives (Exercises 13–17)

**13–17.** Compute the first partial derivatives.

**13.** $f(x, y) = \sqrt{2x + y^2}$

**14.** $u = e^{-r}\sin 2\theta$

**15.** $g(u, v) = u \tan^{-1} v$

**16.** $w = \dfrac{x}{y - z}$

**17.** $T(p, q, r) = p \ln(q + e^r)$

### Speed of sound in the ocean (Exercise 18)

**18.** A model for the speed of sound in seawater is
$$C = 1449.2 + 4.6T - 0.055T^2 + 0.00029T^3 + (1.34 - 0.01T)(S - 35) + 0.016D,$$
where $C$ is the speed (m/s), $T$ the temperature (°C), $S$ the salinity (parts per thousand, i.e. grams of dissolved solids per 1000 g of water) and $D$ the depth below the surface (m). Find $\partial C/\partial T$, $\partial C/\partial S$ and $\partial C/\partial D$ at $T = 10$°C, $S = 35$ and $D = 100$ m, and explain what each one says physically.

### Second partial derivatives (Exercises 19–22)

**19–22.** Find every second partial derivative of $f$.

**19.** $f(x, y) = 4x^3 - xy^2$

**20.** $z = xe^{-2y}$

**21.** $f(x, y, z) = x^k y^l z^m$

**22.** $v = r\cos(s + 2t)$

### Verifying identities (Exercises 23–24)

**23.** For $z = xy + xe^{y/x}$, prove that
$$x\frac{\partial z}{\partial x} + y\frac{\partial z}{\partial y} = xy + z.$$

**24.** For $z = \sin(x + \sin t)$, prove that
$$\frac{\partial z}{\partial x}\,\frac{\partial^2 z}{\partial x\,\partial t} = \frac{\partial z}{\partial t}\,\frac{\partial^2 z}{\partial x^2}.$$

### Tangent planes and normal lines (Exercises 25–31)

**25–29.** At the given point of the surface, find (a) the tangent plane and (b) the normal line.

**25.** $z = 3x^2 - y^2 + 2x$, $\quad (1, -2, 1)$

**26.** $z = e^x \cos y$, $\quad (0, 0, 1)$

**27.** $x^2 + 2y^2 - 3z^2 = 3$, $\quad (2, -1, 1)$

**28.** $xy + yz + zx = 3$, $\quad (1, 1, 1)$

**29.** $\sin(xyz) = x + 2y + 3z$, $\quad (2, -1, 0)$

**30.** `[GRAPH]` With software, draw the surface $z = x^2 + y^4$ together with its tangent plane and normal line at $(1, 1, 2)$ in one picture, picking a domain and viewpoint that show all three clearly.

**31.** On the hyperboloid $x^2 + 4y^2 - z^2 = 4$, locate the points whose tangent plane is parallel to the plane $2x + 2y + z = 5$.

### Differentials and linear approximation (Exercises 32–34)

**32.** Find $du$ for $u = \ln(1 + se^{2t})$.

**33.** Linearize $f(x, y, z) = x^3\sqrt{y^2 + z^2}$ at $(2, 3, 4)$, then use the linearization to estimate $(1.98)^3\sqrt{(3.01)^2 + (3.97)^2}$.

**34.** The legs of a right triangle measure $5$ m and $12$ m, each with a measurement error of at most $0.2$ cm. Estimate with differentials the largest possible error in the computed (a) area and (b) hypotenuse.

### The Chain Rule and implicit differentiation (Exercises 35–42)

**35.** Let $u = x^2y^3 + z^4$ with $x = p + 3p^2$, $y = pe^p$, $z = p\sin p$. Use the Chain Rule to get $du/dp$.

**36.** Let $v = x^2\sin y + ye^{xy}$ with $x = s + 2t$, $y = st$. Use the Chain Rule to get $\partial v/\partial s$ and $\partial v/\partial t$ at $s = 0$, $t = 1$.

**37.** Let $z = f(x, y)$ with $x = g(s, t)$, $y = h(s, t)$, and suppose
$g(1, 2) = 3$, $g_s(1, 2) = -1$, $g_t(1, 2) = 4$, $h(1, 2) = 6$, $h_s(1, 2) = -5$, $h_t(1, 2) = 10$, $f_x(3, 6) = 7$, $f_y(3, 6) = 8$.
Find $\partial z/\partial s$ and $\partial z/\partial t$ at $s = 1$, $t = 2$.

**38.** Draw a tree diagram and write out the Chain Rule for $w = f(t, u, v)$, where $t = t(p, q, r, s)$, $u = u(p, q, r, s)$, $v = v(p, q, r, s)$ are all differentiable.

**39.** For $z = y + f(x^2 - y^2)$ with $f$ differentiable, prove that
$$y\frac{\partial z}{\partial x} + x\frac{\partial z}{\partial y} = x.$$

**40.** In a triangle, side $x$ grows at $3$ in/s, side $y$ shrinks at $2$ in/s, and the included angle $\theta$ grows at $0.05$ rad/s. Find the rate of change of the area at the instant when $x = 40$ in, $y = 50$ in and $\theta = \pi/6$.

**41.** Let $z = f(u, v)$ with $u = xy$, $v = y/x$, and suppose $f$ has continuous second partial derivatives. Prove that
$$x^2\frac{\partial^2 z}{\partial x^2} - y^2\frac{\partial^2 z}{\partial y^2} = -4uv\frac{\partial^2 z}{\partial u\,\partial v} + 2v\frac{\partial z}{\partial v}.$$

**42.** Given $yz^4 + x^2z^3 = e^{xyz}$, find $\partial z/\partial x$ and $\partial z/\partial y$.

### Gradients and directional derivatives (Exercises 43–49)

**43.** Compute the gradient of $f(x, y, z) = z^2 e^{x\sqrt{y}}$.

**44.** In which direction (relative to $\nabla f$) is the directional derivative of $f$ (a) largest? (b) smallest? (c) zero? (d) equal to half its largest value?

**45–46.** Find the directional derivative of $f$ at the point, in the stated direction.

**45.** $f(x, y) = 2\sqrt{x} - y^2$, $\quad (1, 5)$, toward the point $(4, 1)$

**46.** $f(x, y, z) = x^2y + x\sqrt{1 + z}$, $\quad (1, 2, 3)$, in the direction of $\mathbf{v} = 2\mathbf{i} + \mathbf{j} - 2\mathbf{k}$

**47.** Find the maximum rate of change of $f(x, y) = x^2y + \sqrt{y}$ at $(2, 1)$ and the direction in which it happens.

**48.** At $(0, 1, 2)$, in which direction does $f(x, y, z) = ze^{xy}$ increase fastest, and what is that fastest rate?

**49.** From the contour map of Hurricane Andrew's wind speeds (in knots) on August 24, 1992, estimate the directional derivative of wind speed at Homestead, Florida, pointing toward the eye of the storm.

> **Figure — Exercise 49: wind-speed contours of Hurricane Andrew (NOAA/AOML Hurricane Research Division).** A map of southern Florida (green land, blue water) with magenta contour curves of wind speed. The contours form tight closed loops around the eye, which lies a little west of Homestead; the innermost labels are $80$, $75$, $70$, $65$, $60$, $55$ knots, and moving outward (southwest, toward Key West) the levels fall through $50$, $45$, $40$, $35$, $30$. Homestead is marked just east of the eye, on the $70$–$80$ knot loops. A distance scale at the bottom reads $0, 10, 20, 30, 40$ miles. To answer, measure the map distance from Homestead to the eye with the scale and divide the change in wind speed by it. (A map, so described rather than plotted.)

### Tangent line to a curve of intersection (Exercise 50)

**50.** The surface $z = 2x^2 - y^2$ and the plane $z = 4$ meet in a curve. Give parametric equations for its tangent line at $(-2, 2, 4)$.

### Local extrema and saddle points (Exercises 51–54)

**51–54.** Find all local maximum and minimum values and saddle points. If 3D graphing software is available, plot the function with a domain and viewpoint that show its key features.

**51.** $f(x, y) = x^2 - xy + y^2 + 9x - 6y + 10$

**52.** $f(x, y) = x^3 - 6xy + 8y^3$

**53.** $f(x, y) = 3xy - x^2y - xy^2$

**54.** $f(x, y) = (x^2 + y)e^{y/2}$

### Absolute extrema on a closed bounded set (Exercises 55–56)

**55–56.** Find the absolute maximum and minimum of $f$ on $D$.

**55.** $f(x, y) = 4xy^2 - x^2y^2 - xy^3$; $\;D$ is the closed triangle with vertices $(0, 0)$, $(0, 6)$, $(6, 0)$.

**56.** $f(x, y) = e^{-x^2 - y^2}(x^2 + 2y^2)$; $\;D$ is the disk $x^2 + y^2 \le 4$.

**57.** `[GRAPH]` Estimate the local maxima, local minima and saddle points of $f(x, y) = x^3 - 3x + y^4 - 2y^2$ from a graph and/or level curves, then find them exactly with calculus.

**58.** `[GRAPH]` Use a graphing calculator or computer (or Newton's method, or a CAS) to find the critical points of $f(x, y) = 12 + 10y - 2x^2 - 8xy - y^4$ to three decimal places. Classify them, and find the highest point of the graph.

### Lagrange multipliers (Exercises 59–64)

**59–62.** Use Lagrange multipliers to find the maximum and minimum of $f$ under the given constraint(s).

**59.** $f(x, y) = x^2y$; $\quad x^2 + y^2 = 1$

**60.** $f(x, y) = \dfrac{1}{x} + \dfrac{1}{y}$; $\quad \dfrac{1}{x^2} + \dfrac{1}{y^2} = 1$

**61.** $f(x, y, z) = xyz$; $\quad x^2 + y^2 + z^2 = 3$

**62.** $f(x, y, z) = x^2 + 2y^2 + 3z^2$; $\quad x + y + z = 1$, $\; x - y + 2z = 2$

**63.** Find the points of the surface $xy^2z^3 = 2$ nearest the origin.

**64.** A box-shaped package may be mailed only if its length plus its girth (the perimeter of the cross-section perpendicular to the length) is at most $108$ in. What dimensions give the largest mailable volume?

### Geometry and motion (Exercises 65–66)

**65.** A pentagon is made by setting an isosceles triangle on top of a rectangle (see the figure). With the perimeter $P$ fixed, find the side lengths that make the pentagon's area as large as possible.

> **Figure — Exercise 65: the pentagon.** A rectangle (base and two vertical sides) with an isosceles triangle sitting on its top edge; the two equal slanted sides of the triangle are marked with equal tick marks, and the angle at the apex is labelled $\theta$. The top edge of the rectangle is drawn dashed, since it is interior to the pentagon and does not count toward the perimeter. Natural variables: the rectangle's width $x$ and height $y$, and either the slant side or the angle $\theta$.

```plot
{ "title": "Exercise 65 — rectangle topped by an isosceles triangle", "width": 400, "height": 320,
  "xRange": [-0.5, 4.5], "yRange": [-0.5, 3.5], "xStep": 1, "yStep": 1,
  "fills": [{"polygon": [[0,0],[4,0],[4,2],[2,3],[0,2]], "opacity": 0.12}],
  "curves": [
    {"data": [[0,2],[0,0],[4,0],[4,2]], "mode": "line", "color": "#1f6fb2"},
    {"data": [[0,2],[2,3],[4,2]], "mode": "line", "color": "#1f6fb2"}
  ],
  "lines": [{"type": "horizontal", "y": 2, "color": "#888", "dash": "4 4"}],
  "annotations": [
    {"x": 2, "y": 2.65, "text": "θ"},
    {"x": 2, "y": -0.3, "text": "x"},
    {"x": 4.2, "y": 1, "text": "y"}
  ] }
```

**66.** A particle of mass $m$ travels on the surface $z = f(x, y)$; its $x$- and $y$-coordinates at time $t$ are $x = x(t)$, $y = y(t)$.
(a) Find its velocity vector $\mathbf{v}$ and its kinetic energy $K = \tfrac{1}{2}m|\mathbf{v}|^2$.
(b) Find its acceleration vector $\mathbf{a}$.
(c) For $z = x^2 + y^2$, $x(t) = t\cos t$, $y(t) = t\sin t$, compute the velocity, the kinetic energy and the acceleration.

---

## Study guide

The review set is long; if time is short, these exercises cover every major idea of the chapter once:

- **Limits:** 9 and 10 together. The same function is easy at $(1, 1)$ (continuity, just substitute) and fails at $(0, 0)$ (approach along $y = mx$ and get an answer that depends on $m$).
- **Partial derivatives from data:** 11 and 12. Estimate $T_x$ and $T_y$ by averaging forward and backward difference quotients from the table; then $D_{\mathbf{u}}T = T_x u_1 + T_y u_2$, where $u_1, u_2$ are the components of the unit vector $\mathbf{u}$.
- **Tangent planes:** 25 (graph form) and 29 (level-surface form, $\nabla F$ is the normal); 31 for "parallel planes means parallel normals".
- **Differentials and error estimation:** 34. Write $dA = A_a\,da + A_b\,db$, where $A$ is the area, $a, b$ are the legs, $A_a, A_b$ are the partial derivatives of $A$ with respect to each leg, and $da, db$ are the measurement errors (here $0.002$ m each); watch the unit conversion from cm to m.
- **Chain Rule:** 37 (pure bookkeeping with given values), 40 (a related-rates problem in three variables) and 41 (the hard second-derivative computation; do it once carefully).
- **Implicit differentiation:** 42, via $\partial z/\partial x = -F_x/F_z$ and $\partial z/\partial y = -F_y/F_z$, where $F(x, y, z) = yz^4 + x^2z^3 - e^{xyz}$ and $F_x, F_y, F_z$ are its partial derivatives.
- **Gradient:** 44 (conceptual: $D_{\mathbf{u}}f = |\nabla f|\cos\theta$, where $\theta$ is the angle between $\mathbf{u}$ and $\nabla f$, so the answers are $\theta = 0$, $\pi$, $\pi/2$, $\pi/3$) and 47.
- **Second Derivatives Test:** 52 and 53; then 55 for the closed-and-bounded procedure (interior critical points plus three boundary edges).
- **Lagrange multipliers:** 59 (one constraint), 62 (two constraints) and 64 (a classic applied optimization).
- **True-False:** 5, 6, 10 and 12 are the conceptual statements most often missed.
