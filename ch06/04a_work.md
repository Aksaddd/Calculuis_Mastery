# Section 6.4 — Work

*Covers pp. 438–441 of the book (PDF pp. 466–469). This unit builds the physicist's notion of work from "force times distance", turns it into a definite integral when the force varies, and then runs the slicing argument on springs, hanging cables and pumped-out tanks. Examples 1–5.*

---

## Force, and work done by a constant force

In everyday speech "work" means effort. In physics it is a precise quantity, built on the idea of a **force**: a push or a pull on an object, such as your hand sliding a book across a table or gravity pulling a ball down.

If an object moves along a straight line and its position at time $t$ is $s(t)$, Newton's Second Law defines the force acting on it (along that line) as mass times acceleration:

> **Newton's Second Law (1).**
> $$F = m\,\frac{d^2 s}{dt^2}$$
> Here $F$ is the force on the object, $m$ is its mass, $s(t)$ is its position at time $t$, and $\dfrac{d^2 s}{dt^2}$ is its acceleration (the second derivative of position with respect to time).

**Units.** In the SI system mass is in kilograms (kg), distance in meters (m), time in seconds (s), and force in **newtons**, $1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$. So a 1-N force gives a 1-kg mass an acceleration of $1\ \text{m/s}^2$. The US Customary system turns this around: its basic unit is a unit of *force*, the **pound** (lb), and mass is derived from it.

When the acceleration is constant, so is the force, and the work is simply force times distance:

> **Work done by a constant force (2).**
> $$W = F\,d \qquad (\text{work} = \text{force} \times \text{distance})$$
> Here $W$ is the work done, $F$ is the constant force acting in the direction of motion, and $d$ is the distance the object moves.

With $F$ in newtons and $d$ in meters, $W$ is in newton-meters, called **joules** (J). With $F$ in pounds and $d$ in feet, $W$ is in **foot-pounds** (ft-lb); one foot-pound is about $1.36$ J.

The single most common unit trap in this section: **kilograms are mass, pounds are force.** A problem in SI gives you a mass, and you must multiply by $g = 9.8\ \text{m/s}^2$ to get the weight (the force gravity exerts). A problem in US units usually gives you the weight in pounds directly, and you must *not* multiply by $g$. Example 1 shows both sides of this.

### Example 1 — Lifting a book and a weight

(a) How much work does it take to lift a 1.2-kg book from the floor onto a desk 0.7 m high? Use $g = 9.8\ \text{m/s}^2$.
(b) How much work does it take to lift a 20-lb weight 6 ft off the ground?

*Solution.* (a) To lift the book steadily you must push up with a force equal in size to gravity's downward pull. By Equation 1, with acceleration $g$,
$$F = mg = (1.2)(9.8) = 11.76\ \text{N}.$$
Then Equation 2 gives
$$W = Fd = (11.76)(0.7) \approx 8.2\ \text{J}.$$

(b) Now the force is handed to us directly: $F = 20$ lb. So
$$W = Fd = 20 \cdot 6 = 120\ \text{ft-lb}.$$

Notice the asymmetry: in (b) there is no factor of $g$, because "20 lb" is already a weight (a force), while "1.2 kg" in (a) is a mass. Keep asking yourself, "is the number I was given a mass or a force?"

---

## Work done by a variable force

Equation 2 only works when the force is constant. Suppose instead the object moves along the $x$-axis in the positive direction from $x = a$ to $x = b$, and at each point $x$ a force $f(x)$ acts on it, where $f$ is continuous.

This is the same move you made for areas in Section 5.1 and volumes in Sections 6.2–6.3: chop, approximate each piece by something you already know how to compute, add, take a limit.

Divide $[a, b]$ into $n$ subintervals with endpoints $x_0, x_1, \dots, x_n$ and equal width $\Delta x$, and pick a sample point $x_i^*$ in the $i$th subinterval $[x_{i-1}, x_i]$. If $n$ is large, $\Delta x$ is small, and because $f$ is continuous its values hardly change across $[x_{i-1}, x_i]$. Treating the force as the constant $f(x_i^*)$ on that little stretch, Equation 2 says the work $W_i$ done in moving from $x_{i-1}$ to $x_i$ is approximately
$$W_i \approx f(x_i^*)\,\Delta x.$$
Adding up the pieces:

> **Approximate total work (3).**
> $$W \approx \sum_{i=1}^{n} f(x_i^*)\,\Delta x$$
> Here $W$ is the total work, $n$ is the number of subintervals, $f(x_i^*)$ is the force at the sample point $x_i^*$ of the $i$th subinterval, and $\Delta x = (b-a)/n$ is the width of each subinterval.

The approximation should improve as $n$ grows, so we *define* the work as the limit as $n \to \infty$. The right side of (3) is a Riemann sum, so its limit is a definite integral:

> **Definition (4) — Work done by a variable force.** The **work done in moving the object from $a$ to $b$** is
> $$W = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i^*)\,\Delta x = \int_a^b f(x)\,dx$$
> where $f(x)$ is the (continuous) force acting at position $x$ in the direction of motion, and $a$ and $b$ are the starting and ending positions.

Geometrically: **work is the area under the force–distance graph.** That picture is worth keeping. A constant force gives a rectangle (area $F \cdot d$, Equation 2); a varying force gives the area under a curve. The figure below shows the Riemann sum (3) for a sample force.

> **Illustration — Work as area under the force curve.** Axes: position $x$ from 0 to 4, force from 0 to 25. The curve is the force $f(x) = x^2 + 2x$ from Example 2; the region under it between $x = 1$ and $x = 3$ is shaded (its area is the work, $50/3$), and five midpoint rectangles approximate that area, one term $f(x_i^*)\Delta x$ each.

```plot
{ "title": "Work = ∫ f(x) dx: f(x) = x² + 2x on [1, 3]", "width": 480, "height": 300,
  "xRange": [0, 4], "yRange": [0, 25], "xStep": 1, "yStep": 5, "xLabel": "x (ft)", "yLabel": "force (lb)",
  "fills": [{"fn": "x*x + 2*x", "domain": [1, 3]}],
  "riemann": [{"fn": "x*x + 2*x", "domain": [1, 3], "n": 5, "rule": "mid"}],
  "curves": [{"fn": "x*x + 2*x", "domain": [0, 4], "label": "f(x) = x² + 2x"}] }
```

### Example 2 — A force that grows with distance

A particle sitting $x$ feet from the origin feels a force of $x^2 + 2x$ pounds. How much work is done moving it from $x = 1$ to $x = 3$?

*Solution.* By Definition 4, with $f(x) = x^2 + 2x$, $a = 1$, $b = 3$:
$$W = \int_1^3 (x^2 + 2x)\,dx = \left[\frac{x^3}{3} + x^2\right]_1^3 = \left(9 + 9\right) - \left(\tfrac13 + 1\right) = \frac{50}{3}.$$
The work done is $16\tfrac23$ ft-lb. (Force in pounds times distance in feet gives foot-pounds.)

---

## Springs: Hooke's Law

The next example uses a law from physics.

> **Hooke's Law.** The force needed to hold a spring stretched $x$ units beyond its natural length is proportional to $x$:
> $$f(x) = kx$$
> Here $f(x)$ is the force required, $x$ is the stretch measured **from the natural (unstretched) length**, and $k > 0$ is the **spring constant** (a stiffness: force per unit of stretch). The law is valid as long as $x$ is not too large.

> **Figure 1 — Hooke's Law.** Two drawings of a horizontal spring attached to a wall on the left, with a block on a frictionless surface, and an $x$-axis underneath whose origin $0$ is at the block's resting position. (a) Natural position of spring: the spring is relaxed and the block sits at $0$. (b) Stretched position of spring: the block has been pulled to position $x$, and an arrow labeled $f(x) = kx$ marks the force needed to hold it there.

The single most important habit for spring problems: **measure $x$ from the natural length, never from zero length or from some other reference.** Every spring exercise turns on converting "stretched to 15 cm" into "stretched $15 - 10 = 5$ cm beyond natural length", and on converting centimeters to meters if the answer should be in joules.

### Example 3 — Work stretching a spring

Holding a spring stretched from its natural length of 10 cm to a length of 15 cm takes a force of 40 N. How much work is done stretching it from 15 cm to 18 cm?

*Solution.* By Hooke's Law the force needed to hold the spring $x$ meters past its natural length is $f(x) = kx$. Stretching from 10 cm to 15 cm means $x = 5\ \text{cm} = 0.05$ m, so $f(0.05) = 40$:
$$0.05\,k = 40 \quad\Longrightarrow\quad k = \frac{40}{0.05} = 800.$$
So $f(x) = 800x$ (newtons, with $x$ in meters). Lengths 15 cm and 18 cm correspond to stretches $x = 0.05$ m and $x = 0.08$ m, so
$$W = \int_{0.05}^{0.08} 800x\,dx = 800\left[\frac{x^2}{2}\right]_{0.05}^{0.08} = 400\left[(0.08)^2 - (0.05)^2\right] = 400(0.0064 - 0.0025) = 1.56\ \text{J}.$$

Two things to notice. First, the limits of integration are *stretches* (0.05 and 0.08), not lengths (0.15 and 0.18). Second, the 3 cm from 15 to 18 cost far more than a 3 cm stretch starting from rest would: $\int_0^{0.03} 800x\,dx = 0.36$ J. Because force grows linearly, work grows like $x^2$, as the shaded trapezoid below shows.

> **Illustration — Example 3 as an area.** Axes: stretch $x$ from 0 to 0.1 m, force from 0 to 80 N. The line $f(x) = 800x$; the region under it between $x = 0.05$ and $x = 0.08$ is shaded, a trapezoid of area $1.56$ (the work in joules). Points mark $(0.05, 40)$ and $(0.08, 64)$.

```plot
{ "title": "Example 3 — f(x) = 800x, work from x = 0.05 to 0.08", "width": 480, "height": 300,
  "xRange": [0, 0.1], "yRange": [0, 80], "xStep": 0.02, "yStep": 20, "xLabel": "x (m)", "yLabel": "force (N)",
  "fills": [{"fn": "800*x", "domain": [0.05, 0.08]}],
  "curves": [{"fn": "800*x", "label": "f(x) = 800x"}],
  "points": [{"x": 0.05, "y": 40, "label": "(0.05, 40)"}, {"x": 0.08, "y": 64, "label": "(0.08, 64)"}] }
```

---

## When there is no force formula: slice the object instead

In Examples 4 and 5 there is no single force acting over a distance. Instead, different parts of the object travel different distances. The fix is to slice the *object* so that every point of one slice moves (about) the same distance, compute

$$\text{work on slice } i \approx (\text{weight of slice } i) \times (\text{distance slice } i \text{ moves}),$$

add, and take the limit. Exactly as with volumes, the hard part is writing the slice's weight and travel distance in terms of the sample point $x_i^*$; the integral then writes itself.

### Example 4 — Hauling up a hanging cable

A 200-lb cable 100 ft long hangs straight down from the top of a tall building. How much work does it take to lift the whole cable to the top?

*Solution.* There is no formula for "the force" here, but the reasoning behind Definition 4 still applies.

Put the origin at the top of the building with the $x$-axis pointing **down** (Figure 2). Cut the cable into short pieces of length $\Delta x$. If $x_i^*$ is a point in the $i$th piece, every point of that piece is lifted about the same distance, namely $x_i^*$. The cable weighs $200/100 = 2$ pounds per foot, so the $i$th piece weighs $2\,\Delta x$ lb. The work done on it, in foot-pounds, is
$$\underbrace{(2\,\Delta x)}_{\text{force}}\ \underbrace{x_i^*}_{\text{distance}} = 2x_i^*\,\Delta x.$$
Adding the pieces and letting their number grow (so $\Delta x \to 0$):
$$W = \lim_{n\to\infty} \sum_{i=1}^n 2x_i^*\,\Delta x = \int_0^{100} 2x\,dx = \Big[x^2\Big]_0^{100} = 10{,}000\ \text{ft-lb}.$$

> **Figure 2 — The hanging cable.** A tall building drawn on the left, with a vertical axis running beside it from $0$ at the top down to $100$ at the bottom of the cable and labeled $x$ at the lower end (the axis points downward). A short segment of cable is highlighted at depth $x_i^*$, with its length marked $\Delta x$.

> **Note (margin).** Had we put the origin at the *bottom* of the cable with the $x$-axis pointing *up*, the piece at height $x$ would need to rise $100 - x$ feet, and we would get
> $$W = \int_0^{100} 2(100 - x)\,dx,$$
> which gives the same answer. Where you put the axis is your choice; the physics does not care, but the distance-travelled expression changes with it.

A sanity check worth memorising: the answer equals (total weight) $\times$ (distance the center of mass rises) $= 200 \times 50 = 10{,}000$. Chapter 8's centers of mass explain why this always works for lifting.

### Example 5 — Pumping water out of a conical tank

A tank is an inverted circular cone, 10 m high with base radius 4 m. It holds water to a height of 8 m. Find the work needed to empty the tank by pumping all the water to the top. (Water has density $1000\ \text{kg/m}^3$.)

*Solution.* Measure **depth from the top** with a vertical coordinate line (Figure 3). The water occupies depths from 2 m to 10 m, so divide $[2, 10]$ into $n$ subintervals with endpoints $x_0, \dots, x_n$ and pick $x_i^*$ in the $i$th one. This cuts the water into $n$ horizontal layers, and the $i$th layer is approximately a circular cylinder of radius $r_i$ and height $\Delta x$.

*Radius of a layer.* Similar triangles (Figure 4) compare the layer at depth $x_i^*$ (which sits $10 - x_i^*$ above the vertex) with the full cone (radius 4 at height 10):
$$\frac{r_i}{10 - x_i^*} = \frac{4}{10} \quad\Longrightarrow\quad r_i = \tfrac25\,(10 - x_i^*).$$

*Volume and mass of a layer.*
$$V_i \approx \pi r_i^2\,\Delta x = \frac{4\pi}{25}(10 - x_i^*)^2\,\Delta x,$$
$$m_i = \text{density} \times \text{volume} \approx 1000 \cdot \frac{4\pi}{25}(10 - x_i^*)^2\,\Delta x = 160\pi\,(10 - x_i^*)^2\,\Delta x.$$

*Force on a layer.* Lifting the layer means overcoming gravity, so
$$F_i = m_i g \approx (9.8)\,160\pi\,(10 - x_i^*)^2\,\Delta x \approx 1570\pi\,(10 - x_i^*)^2\,\Delta x.$$

*Distance a layer travels.* Every particle in the layer rises about $x_i^*$ metres to reach the top. So the work on the $i$th layer is
$$W_i \approx F_i\,x_i^* \approx 1570\pi\,x_i^*(10 - x_i^*)^2\,\Delta x.$$

*Add and take the limit.*
$$W = \lim_{n\to\infty}\sum_{i=1}^n 1570\pi\,x_i^*(10 - x_i^*)^2\,\Delta x = \int_2^{10} 1570\pi\,x(10 - x)^2\,dx$$
$$= 1570\pi\int_2^{10} \left(100x - 20x^2 + x^3\right)dx = 1570\pi\left[50x^2 - \frac{20x^3}{3} + \frac{x^4}{4}\right]_2^{10}$$
$$= 1570\pi\left(\frac{2048}{3}\right) \approx 3.4 \times 10^6\ \text{J}.$$

(Arithmetic check: at $x = 10$ the bracket is $5000 - \tfrac{20000}{3} + 2500 = \tfrac{2500}{3}$; at $x = 2$ it is $200 - \tfrac{160}{3} + 4 = \tfrac{452}{3}$; the difference is $\tfrac{2048}{3}$.)

> **Figure 3 — The conical tank.** An inverted cone with its vertex at the bottom; the top rim has radius 4 m and the total height is 10 m. A vertical axis runs down the middle from $0$ at the top, labeled $x$ at the bottom. The water surface is 2 m below the rim. A thin horizontal disk of water is highlighted at depth $x_i^*$, with radius $r_i$ and thickness $\Delta x$. The plot below is a vertical cross-section, drawn with height above the vertex on the vertical axis (so depth $x$ corresponds to height $10 - x$); the layer is drawn at $x_i^* = 5$.

```plot
{ "title": "Figure 3 — cross-section of the tank (height above vertex)", "width": 420, "height": 380,
  "xRange": [-5, 5], "yRange": [0, 11], "xStep": 1, "yStep": 1, "xLabel": "radius (m)", "yLabel": "height (m)",
  "fills": [{"polygon": [[-3.2, 8], [3.2, 8], [0, 0]], "color": "#5b8fd1", "opacity": 0.25},
            {"polygon": [[-2, 4.8], [2, 4.8], [2, 5.2], [-2, 5.2]], "color": "#24603a", "opacity": 0.5}],
  "curves": [{"data": [[-4, 10], [0, 0], [4, 10], [-4, 10]], "mode": "line"}],
  "lines": [{"type": "horizontal", "y": 8, "color": "#1f6fb2", "dash": "4 4"}],
  "annotations": [{"x": 2.6, "y": 5.4, "text": "layer at depth x*ᵢ, radius rᵢ"},
                  {"x": 3.3, "y": 8.4, "text": "water surface (depth 2)"},
                  {"x": 0, "y": 10.5, "text": "top: radius 4"}] }
```

> **Figure 4 — Similar triangles.** A tall right triangle: the top (horizontal) side has length 4, the vertical side has length 10, and the hypotenuse runs from the top-right corner down to the bottom vertex. A horizontal segment of length $r_i$ cuts across it, and the part of the vertical side below that segment is labeled $10 - x_i^*$. The small triangle below the segment is similar to the whole one, giving $r_i/(10 - x_i^*) = 4/10$.

```plot
{ "title": "Figure 4 — rᵢ / (10 − x*ᵢ) = 4 / 10", "width": 300, "height": 380,
  "xRange": [-1, 5], "yRange": [0, 11], "xStep": 1, "yStep": 2,
  "curves": [{"data": [[0, 0], [0, 10], [4, 10], [0, 0]], "mode": "line"},
             {"data": [[0, 5], [2, 5]], "mode": "line", "color": "#24603a"}],
  "annotations": [{"x": 2, "y": 10.5, "text": "4"}, {"x": -0.5, "y": 7.5, "text": "10"},
                  {"x": 1, "y": 5.5, "text": "rᵢ", "color": "#24603a"}, {"x": -0.7, "y": 2.5, "text": "10 − x*ᵢ"}] }
```

### The pumping recipe, distilled

Every tank problem in the exercises follows Example 5's skeleton:

1. **Choose a vertical axis** and say what $x$ measures (depth from the top is usually easiest, since then the lift distance is just $x$, or $x$ plus the spout height).
2. **Slice** the *water* (not the tank) into horizontal layers of thickness $\Delta x$; find the range of $x$ the water occupies.
3. **Area of a layer** $A(x)$ from the tank's shape (similar triangles for cones and troughs, Pythagoras for spheres, constant for boxes and cylinders).
4. **Weight of a layer**: $\rho g A(x)\,\Delta x$ in SI (where $\rho$ is the density in kg/m³ and $g = 9.8$ m/s²), or $\delta A(x)\,\Delta x$ in US units (where $\delta$ is the weight density in lb/ft³, e.g. 62.5 for water).
5. **Distance the layer travels** to the outlet (top, spout, or rim).
6. **Integrate** weight $\times$ distance over the water's range.

So, with $x$ the depth of a layer, $A(x)$ its horizontal cross-sectional area, $D(x)$ the distance it must be lifted, $\rho$ the density, $g$ the gravitational acceleration, and $[a, b]$ the depths the water fills,
$$W = \int_a^b \rho g\,A(x)\,D(x)\,dx.$$

Beyond physics, the same "weight $\times$ distance, summed" pattern reappears in moments and centers of mass (Section 8.3), in fluid force on dams (Section 8.3), and in probability as expected values $\int x f(x)\,dx$ (Section 8.5), where density times position is integrated in exactly this way.

---

*End of Unit 1 of Section 6.4. Unit 2 covers the Section 6.4 exercises (1–30).*
