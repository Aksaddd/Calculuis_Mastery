# Chapter 6 — Problems Plus

*Covers pp. 448–451 of the book (PDF pp. 476–479). The fifteen challenge problems that close Chapter 6: area, volume, work and rates, mixed with physics (buoyancy, evaporation, water clocks, rotating liquids). Each problem is stated in full with its figure, followed by a short strategy note. No full solutions: the point of these is the struggle.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (None in this set.)
- `[GRAPH]` — small tree icon; graphing calculator or software recommended. (None in this set.)
- `[CAS]` — computer algebra system required (Problem 14).

---

## How to use this set

Problems Plus is where Stewart stops telling you which tool to use. The Chapter 6 tools are few: area as $\int (\text{top} - \text{bottom})$, volume as $\int A(x)\,dx$ (slices, disks, washers, shells), work as $\int F\,dx$, and average value. What makes these problems hard is the *set-up*: choosing a variable, deciding which way to slice, and recognising when the Fundamental Theorem lets you turn an integral equation into a derivative. Three recurring moves to keep in mind:

- **Differentiate an integral identity.** If $\int_0^t f = A(t)$ for every $t$, then $f(t) = A'(t)$ (FTC Part 1). Problems 1, 7, 9, 11 all hinge on this.
- **Slice where the cross-section is simple.** The same solid may give rectangles, trapezoids, triangles or circular segments depending on the direction of slicing (Problems 4, 14).
- **Turn "equal areas" into "a signed integral is zero".** Problems 2, 3, 13, 15.

---

## The problems

**1.** (a) Find a positive continuous function $f$ for which the area under its graph from $0$ to $t$ equals $A(t) = t^3$ for every $t > 0$.

(b) The region under $y = f(x)$ (with $f$ positive, $x \ge 0$) is rotated about the $x$-axis. The part of the curve from $x = 0$ to $x = b$ generates a solid of volume $b^2$, for every $b > 0$. Find $f$.

*Strategy.* Write each condition as an integral identity in the upper limit, $\int_0^t f(x)\,dx = t^3$ and $\int_0^b \pi [f(x)]^2\,dx = b^2$, and differentiate both sides with respect to the upper limit. Check positivity at the end.

**2.** A line through the origin splits the region between the parabola $y = x - x^2$ and the $x$-axis into two pieces of equal area. Find the slope of the line.

*Strategy.* A line $y = mx$ with $0 < m < 1$ meets the parabola again at $x = 1 - m$. The area between line and parabola on $[0, 1 - m]$ must be exactly half of the total area $\int_0^1 (x - x^2)\,dx$. You get an equation in $m$ involving a cube; solve it exactly.

**3.** The figure shows the horizontal line $y = c$ crossing the curve $y = 8x - 27x^3$. Find $c$ so that the two shaded regions have equal area.

> **Figure for Problem 3 — A horizontal line cutting the cubic.** First quadrant, $0 \le x \le$ about $0.55$. The cubic $y = 8x - 27x^3$ rises from the origin to a maximum and falls back to the $x$-axis at $x = \sqrt{8/27}$. A horizontal line $y = c$ meets it twice. Shaded: the region left of the first crossing, between the $y$-axis, the line and the curve (line above curve); and the region between the crossings where the curve is above the line. (The value of $c$ below is illustrative only, not the answer.)

```plot
{ "title": "Figure for Problem 3 — y = 8x − 27x³ and y = c", "width": 460, "height": 300,
  "xRange": [0, 0.6], "yRange": [0, 2], "xStep": 0.1, "yStep": 0.5,
  "fills": [
    {"fn": "1.2", "fn2": "8*x - 27*x^3", "domain": [0, 0.165], "color": "#e08a3c"},
    {"fn": "8*x - 27*x^3", "fn2": "1.2", "domain": [0.165, 0.4425], "color": "#e08a3c"}
  ],
  "curves": [
    {"fn": "8*x - 27*x^3", "domain": [0, 0.5443], "label": "y = 8x − 27x³"},
    {"fn": "1.2", "color": "#1f6fb2", "label": "y = c"}
  ] }
```

*Strategy.* "Equal areas" means $\int_0^{b} \big[(8x - 27x^3) - c\big]\,dx = 0$, where $b$ is the *right-hand* crossing: the left region contributes negatively, the middle region positively. That gives one equation; the fact that $b$ lies on the curve, $c = 8b - 27b^3$, gives a second. Eliminate $c$ and solve for $b$ first. You never need the left crossing point.

**4.** A cylindrical glass of radius $r$ and height $L$ is full of water. It is tilted until the remaining water just covers the base.

(a) Find a way to slice the water into parallel cross-sections that are *rectangles*, and set up a definite integral for its volume.

(b) Find a way to slice it into parallel cross-sections that are *trapezoids*, and set up an integral for the volume.

(c) Compute the volume by evaluating one of the integrals from (a) or (b).

(d) Find the volume by pure geometry.

(e) Now the glass is tilted until the water covers exactly half the base. In which direction do slices give triangles? Rectangles? Segments of circles? Find the volume of water.

> **Figure for Problem 4 — Two tilted glasses.** Left: a cylinder of radius $r$ and length $L$ tipped on its side; the water surface is a plane running from the top rim on one side down to the bottom rim on the other, so the water exactly covers the circular base. Right: the same glass tipped further, so the water surface passes through a diameter of the base and the water covers only half of it. (A physical set-up; not plotted.)

*Strategy.* Put the base on the $xy$-plane centred at the origin, with the tilt along the $x$-direction. The water surface is a plane $z = \frac{L}{2r}(r - x)$ in (a)–(d). Slices perpendicular to the $x$-axis are rectangles of width $2\sqrt{r^2 - x^2}$ and height $z$; slices perpendicular to the $y$-axis are trapezoids. For (d), two copies of the water fit together into a full cylinder. In (e) the plane passes through a diameter, and the solid is a wedge: slices perpendicular to that diameter are triangles.

**5.** (a) Show that a segment (cap) of height $h$ cut from a sphere of radius $r$ has volume
$$V = \tfrac{1}{3}\pi h^2 (3r - h)$$

(b) A sphere of radius $1$ is cut by a plane at distance $x$ from its centre so that one segment has twice the volume of the other. Show that $x$ satisfies
$$3x^3 - 9x + 2 = 0, \qquad 0 < x < 1,$$
and find $x$ to four decimal places by Newton's method.

(c) From the segment formula one can show that a floating sphere of radius $r$ sinks to a depth $x$ that is a root of
$$x^3 - 3rx^2 + 4r^3 s = 0,$$
where $s$ is the sphere's specific gravity. For a wooden sphere with $r = 0.5$ m and $s = 0.75$, find the depth to four decimal places.

(d) A hemispherical bowl of radius 5 in fills with water at $0.2\ \text{in}^3/\text{s}$.
 (i) How fast is the level rising when the water is 3 in deep?
 (ii) At some instant the water is 4 in deep. How long until the bowl is full?

> **Figure for Problem 5 — A spherical cap.** A sphere of radius $r$ (radius drawn from the centre) with a horizontal plane cutting off a cap at the bottom; the cap's height is marked $h$. The cross-section through the centre is drawn below: a circle with a chord cutting off a segment of height $h$.

```plot
{ "title": "Figure for Problem 5 — cross-section of a cap of height h", "width": 380, "height": 360,
  "xRange": [-1.4, 1.4], "yRange": [-1.3, 1.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "-0.6", "fn2": "-sqrt(max(0, 1 - x*x))", "domain": [-0.8, 0.8], "color": "#2a9d8f"}],
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832]},
    {"fn": "-0.6", "domain": [-0.8, 0.8], "color": "#1f6fb2"}
  ],
  "arrows": [{"from": [0, 0], "to": [0.707, 0.707], "label": "r"}],
  "lines": [{"type": "vertical", "x": 0, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 0.12, "y": -0.82, "text": "h"}] }
```

*Strategy.* (a) Rotate $x = \sqrt{r^2 - y^2}$ about the $y$-axis and integrate $\pi(r^2 - y^2)$ over $y$ from $r - h$ to $r$ (or use disks from the bottom). (b) The cap on the far side of the plane has height $1 - x$; set "big cap $= 2 \times$ small cap", equivalently small cap $= \frac{1}{3}$ of the ball's volume $\frac{4}{3}\pi$. (c) Same Newton iteration, different cubic; pick a starting value between $0$ and $2r$. (d) Volume as a function of depth comes from (a) with $r = 5$; differentiate with respect to $t$ for (i), and for (ii) remember the inflow rate is constant, so time $=$ volume still needed $\div 0.2$.

**6.** Archimedes' Principle: the buoyant force on a body in a fluid equals the weight of fluid it displaces. For a body of density $\rho_0$ floating partly submerged in a fluid of density $\rho_f$, the buoyant force is
$$F = \rho_f\, g \int_{-h}^{0} A(y)\,dy,$$
where $g$ is the acceleration of gravity and $A(y)$ the area of a typical horizontal cross-section of the body. The body's weight is
$$W = \rho_0\, g \int_{-h}^{L-h} A(y)\,dy.$$

(a) Show that the percentage of the body's volume above the surface is
$$100\,\frac{\rho_f - \rho_0}{\rho_f}.$$

(b) Ice has density $917\ \text{kg/m}^3$ and seawater $1030\ \text{kg/m}^3$. What percentage of an iceberg sits above water?

(c) An ice cube floats in a glass filled to the brim. Does the glass overflow when the ice melts?

(d) A sphere of radius $0.4$ m and negligible weight floats on a large freshwater lake (density $1000\ \text{kg/m}^3$). How much work does it take to push the sphere completely under?

> **Figure for Problem 6 — A floating iceberg.** A body of total height $L$ floats in water. The water surface is the line $y = 0$; the top of the body is at $y = L - h$ and its bottom at $y = -h$, so a depth $h$ is submerged. (A physical picture; not plotted.)

*Strategy.* (a) Floating means $F = W$. Write the total volume $\int_{-h}^{L-h} A$ and the submerged volume $\int_{-h}^{0} A$; the fraction above water is $1 - (\text{submerged}/\text{total})$, and $F = W$ hands you that ratio as $\rho_0/\rho_f$. (c) Compare the volume of water the cube displaces with the volume of water it becomes. (d) The force needed at depth of submersion $y$ is (buoyant force) $-$ (weight) $= \rho_f g \cdot(\text{submerged volume})$; integrate it with respect to the distance pushed, using the cap formula from Problem 5.

**7.** Water evaporates from an open bowl at a rate proportional to the area of the water's surface (that is, the volume decreases at a rate proportional to the surface area). Show that the depth decreases at a constant rate, whatever the shape of the bowl.

*Strategy.* With $h$ the depth and $A(y)$ the area of the horizontal cross-section at height $y$, $V(h) = \int_0^h A(y)\,dy$. The Chain Rule and FTC give $dV/dt = A(h)\,dh/dt$. Compare with $dV/dt = -k\,A(h)$.

**8.** A sphere of radius $1$ overlaps a smaller sphere of radius $r$ so that they meet in a circle of radius $r$ (a great circle of the small sphere). Find $r$ so that the volume inside the small sphere but outside the large one is as large as possible.

*Strategy.* Put both centres on one axis. The intersection circle is a great circle of the small sphere, so the small sphere's centre lies in the plane of that circle, at distance $\sqrt{1 - r^2}$ from the big centre. The volume you want is a hemisphere of radius $r$ minus a cap of the unit sphere; use Problem 5(a) for the cap, then maximise over $0 < r < 1$.

**9.** The figure shows a curve $C$ with this property: for every point $P$ on the middle curve $y = 2x^2$, the areas $A$ and $B$ are equal. Find an equation for $C$.

> **Figure for Problem 9 — Three parabolas and two areas.** First quadrant. Bottom: $y = x^2$. Middle: $y = 2x^2$, with a point $P$ on it. Top: the unknown curve $C$. Region $A$ (shaded) lies between $y = 2x^2$ and $y = x^2$ for $x$ from $0$ to the $x$-coordinate of $P$ (vertical strips). Region $B$ (shaded) lies between $C$ and $y = 2x^2$ for heights from $0$ up to the height of $P$ (horizontal strips). The curve $C$ drawn below is schematic.

```plot
{ "title": "Figure for Problem 9 — regions A and B", "width": 420, "height": 360,
  "xRange": [0, 1.4], "yRange": [0, 3], "xStep": 0.2, "yStep": 0.5,
  "fills": [
    {"fn": "2*x*x", "fn2": "x*x", "domain": [0, 1], "color": "#e76f51"},
    {"fn": "3.2*x*x", "fn2": "2*x*x", "domain": [0, 0.7906], "color": "#9b5de5"},
    {"fn": "2", "fn2": "2*x*x", "domain": [0.7906, 1], "color": "#9b5de5"}
  ],
  "curves": [
    {"fn": "x*x", "label": "y = x²"},
    {"fn": "2*x*x", "domain": [0, 1.2247], "color": "#1f6fb2", "label": "y = 2x²"},
    {"fn": "3.2*x*x", "domain": [0, 0.968], "color": "#2a9d8f", "label": "C"}
  ],
  "points": [{"x": 1, "y": 2, "label": "P"}],
  "annotations": [{"x": 0.72, "y": 0.7, "text": "A"}, {"x": 0.72, "y": 1.6, "text": "B"}] }
```

*Strategy.* Guess $C$ is $y = kx^2$ (by scaling symmetry, or write $C$ as $x = g(y)$ in general). Let $P = (a, 2a^2)$. Compute $A$ with $dx$ and $B$ with $dy$ (horizontal strips between $x = \sqrt{y/k}$ and $x = \sqrt{y/2}$, for $0 \le y \le 2a^2$). Setting $A = B$ for *every* $a$ pins down $k$. If you write $C$ generally, differentiate the identity in $a$ instead.

**10.** A paper cup is a cone of height $h$ and semivertical angle $\theta$, full of water. A ball is lowered gently into it, pushing water out over the rim. What radius of ball makes the greatest volume of water spill?

> **Figure for Problem 10 — A ball in a conical cup.** A cone, vertex down, of height $h$ and half-angle $\theta$ at the vertex, filled with water; a sphere sits in the cone, touching its sides, partly above the rim. (A physical set-up; not plotted.)

*Strategy.* The spilled volume is the part of the ball *below the rim*. Work in the cross-section: a ball of radius $r$ tangent to both sides has its centre at distance $r/\sin\theta$ from the vertex. Its part below the rim is either the whole ball or the ball minus a cap above the plane of the rim; use Problem 5(a) for the cap. Maximise this volume over $r$ and check the endpoint case where the ball is fully submerged.

**11.** A *clepsydra*, or water clock, is a glass vessel with a small hole in the bottom through which water drains. It is calibrated by marking the water levels at equally spaced times. Let $x = f(y)$ be continuous on $[0, b]$ and let the vessel be the surface obtained by rotating the graph of $f$ about the $y$-axis. Let $V$ be the volume of water and $h$ the height of the water at time $t$.

(a) Find $V$ as a function of $h$.

(b) Show that
$$\frac{dV}{dt} = \pi [f(h)]^2 \frac{dh}{dt}$$

(c) Let $A$ be the area of the hole. By Torricelli's Law the volume changes at the rate
$$\frac{dV}{dt} = kA\sqrt{h},$$
where $k$ is a negative constant. Find $f$ so that $dh/dt$ equals a constant $C$. Why would you want $dh/dt = C$?

> **Figure for Problem 11 — The water clock.** A bowl-shaped vessel symmetric about the $y$-axis, whose right-hand wall is the curve $x = f(y)$ for $0 \le y \le b$; the top is at height $b$ and the water stands at height $h$. Below: an illustrative wall profile and its mirror image.

```plot
{ "title": "Figure for Problem 11 — vessel x = f(y) rotated about the y-axis", "width": 460, "height": 300,
  "xRange": [-3, 3], "yRange": [0, 2.5], "xStep": 1, "yStep": 0.5,
  "fills": [{"polygon": [[-1.2,0],[1.2,0],[1.27,0.3],[1.43,0.6],[1.67,0.9],[1.73,0.96],[-1.73,0.96],[-1.67,0.9],[-1.43,0.6],[-1.27,0.3]], "color": "#5b8fd1"}],
  "curves": [
    {"param": {"x": "1.2 + 0.6*t*t", "y": "t"}, "t": [0, 2], "label": "x = f(y)"},
    {"param": {"x": "-(1.2 + 0.6*t*t)", "y": "t"}, "t": [0, 2]},
    {"data": [[-1.2, 0], [1.2, 0]], "mode": "line"}
  ],
  "lines": [{"type": "horizontal", "y": 2, "color": "#888", "dash": "4 4"}, {"type": "horizontal", "y": 0.96, "color": "#1f6fb2", "dash": "3 3"}],
  "annotations": [{"x": -0.3, "y": 2.15, "text": "b"}, {"x": 0.15, "y": 0.5, "text": "h"}] }
```

*Strategy.* (a) Disks: $V(h) = \int_0^h \pi [f(y)]^2\,dy$. (b) Chain Rule plus FTC, exactly as in Problem 7. (c) Equate the two expressions for $dV/dt$ with $dh/dt = C$ and solve for $f(h)$; the result is a power of $h$. The payoff: equally spaced time marks become equally spaced height marks.

**12.** A cylindrical container of radius $r$ and height $L$ holds liquid of volume $V$. Spun about its axis at constant angular speed $\omega$, the container eventually carries the liquid round at the same speed, and the surface becomes concave up (centrifugal effects grow with distance from the axis). One can show that the surface is the paraboloid obtained by rotating
$$y = h + \frac{\omega^2 x^2}{2g}$$
about the $y$-axis, where $g$ is the acceleration due to gravity.

(a) Find $h$ as a function of $\omega$.

(b) At what angular speed does the surface touch the bottom? At what speed does liquid spill over the top?

(c) The container has radius 2 ft and height 7 ft and turns with the liquid at a constant angular speed. On the central axis the surface is 5 ft below the top; 1 ft out from the axis it is 4 ft below the top.
 (i) Find the angular speed and the volume of the liquid.
 (ii) How far below the top is the liquid at the wall?

> **Figure for Problem 12 — Liquid in a spinning cylinder.** A container of radius $r$ and height $L$, axis along the $y$-axis, rotating with angular speed $\omega$. The liquid surface is a parabola with lowest point at height $h$ on the axis, rising toward the walls. (Plotted with illustrative values $r = 2$, $L = 7$.)

```plot
{ "title": "Figure for Problem 12 — y = h + ω²x²/(2g) in a cylinder", "width": 420, "height": 380,
  "xRange": [-3, 3], "yRange": [0, 8], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "2 + 0.6*x*x", "domain": [-2, 2], "color": "#5b8fd1"}],
  "curves": [
    {"fn": "2 + 0.6*x*x", "domain": [-2, 2], "color": "#1f6fb2", "label": "y = h + ω²x²/(2g)"},
    {"data": [[-2, 7], [-2, 0], [2, 0], [2, 7]], "mode": "line", "color": "#333"}
  ],
  "points": [{"x": 0, "y": 2, "label": "h"}],
  "annotations": [{"x": 2.3, "y": 3.5, "text": "L"}, {"x": 1, "y": -0.3, "text": "r"}] }
```

*Strategy.* (a) The liquid volume does not change. Use shells: $V = \int_0^r 2\pi x \left(h + \frac{\omega^2x^2}{2g}\right) dx$, then solve for $h$. (b) "Touches the bottom" means $h = 0$; "spills" means the surface at the wall, $y(r)$, reaches $L$. (c) The two given depths give two values of $y$ at $x = 0$ and $x = 1$; subtracting them gives $\omega^2/(2g)$ directly.

**13.** The graph of a cubic polynomial meets the parabola $y = x^2$ at $x = 0$, $x = a$ and $x = b$, where $0 < a < b$. If the two regions between the curves have equal area, how is $b$ related to $a$?

*Strategy.* The difference (cubic $-\,x^2$) is a cubic with roots $0, a, b$, so it equals $k\,x(x - a)(x - b)$. "Equal areas" with opposite signs means $\int_0^b x(x-a)(x-b)\,dx = 0$. Expand, integrate, and solve for $b$ in terms of $a$.

**14.** `[CAS]` We want to make a taco from a round tortilla of diameter 8 in by bending it as if partly wrapped around a circular cylinder, then filling it to the edge (no more) with meat, cheese and the rest. How should we curve it to maximise the volume of filling?

(a) Lay a circular cylinder of radius $r$ along a diameter of the tortilla and fold the tortilla around it. Let $x$ be the distance from the centre of the tortilla to a point $P$ on that diameter. Show that the cross-sectional area of the filled taco in the plane through $P$ perpendicular to the cylinder's axis is
$$A(x) = r\sqrt{16 - x^2} - \tfrac{1}{2} r^2 \sin\!\left(\frac{2}{r}\sqrt{16 - x^2}\right)$$
and write an expression for the volume of the filled taco.

(b) Find (approximately) the $r$ that maximises the volume, using a graphical approach with your CAS.

> **Figure for Problem 14 — Folding the tortilla.** Left: a horizontal cylinder with the tortilla wrapped around it along a diameter; a point $P$ on that diameter at distance $x$ from the tortilla's centre, and the cross-section through $P$ drawn on the cylinder. Right: the folded taco by itself, its cross-sections drawn as horizontal hatching, each a circular segment. (A physical set-up; not plotted.)

*Strategy.* At $P$ the tortilla's half-chord is $\sqrt{16 - x^2}$; wrapped on the cylinder, that length is an arc subtending angle $\theta = \frac{2}{r}\sqrt{16 - x^2}$ in total. The filled cross-section is a circular segment, area $\frac{1}{2}r^2(\theta - \sin\theta)$; simplify to the given $A(x)$. Volume $= \int_{-4}^{4} A(x)\,dx$ (with care when $\theta$ would exceed $2\pi$, i.e. when $r$ is small). Then plot $V(r)$ and read off the maximum.

**15.** The tangent at a point $P$ on $y = x^3$ meets the curve again at $Q$. Let $A$ be the area of the region bounded by the curve and the segment $PQ$. Let $B$ be the area of the region defined in the same way, starting from $Q$ instead of $P$. How are $A$ and $B$ related?

> **Drawing for Problem 15 (not in the book) — The tangent at $P$.** With $P = (1, 1)$, the tangent $y = 3x - 2$ meets $y = x^3$ again at $Q = (-2, -8)$; the region of area $A$ is shaded.

```plot
{ "title": "Problem 15 — tangent at P = (1, 1) and region A", "width": 460, "height": 340,
  "xRange": [-2.5, 1.8], "yRange": [-10, 4], "xStep": 0.5, "yStep": 2,
  "fills": [{"fn": "x^3", "fn2": "3*x - 2", "domain": [-2, 1]}],
  "curves": [
    {"fn": "x^3", "label": "y = x³"},
    {"fn": "3*x - 2", "color": "#24603a", "label": "tangent at P"}
  ],
  "points": [{"x": 1, "y": 1, "label": "P"}, {"x": -2, "y": -8, "label": "Q"}] }
```

*Strategy.* Take $P = (a, a^3)$. The tangent $y = 3a^2x - 2a^3$ meets the cubic where $x^3 - 3a^2x + 2a^3 = (x - a)^2(x + 2a) = 0$, so $Q$ has $x = -2a$. Compute $A$ as a function of $a$; then $B$ is the same formula with $a$ replaced by $-2a$. Compare.

---

## Study guide

- **Must-do:** 1, 3, 7, 11. These train the single most useful idea in the chapter, differentiating an integral with a variable limit. Problem 11 is a real design problem whose answer you can check by thinking about what a clock needs.
- **Volume set-up practice:** 4 and 14 (choosing the slicing direction), 5 and 8 (spherical caps, which come back in 10 and 6(d)).
- **Physics:** 6 (buoyancy; part (c) has a neat answer that rewards a clean argument), 12 (rotating liquid, shells).
- **Equal-area tricks:** 2, 13, 15. In each one a factored polynomial turns a messy area condition into a short calculation. In 15, the scaling $a \mapsto -2a$ does all the work.

---

*End of Chapter 6. Chapter 7 begins with Section 7.1, Integration by Parts.*
