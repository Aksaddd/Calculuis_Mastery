# Section 8.3 — Applications to Physics and Engineering: Hydrostatic Force

*Covers pp. 539–541 of the book (PDF pp. 567–569). The opening of Section 8.3: how pressure grows with depth, and how to turn that into the total force of a fluid on a submerged vertical wall. Examples 1–2.*

---

## The plan for the whole section

This section brings two physical quantities under the integral sign: the **force that a fluid exerts on a submerged surface**, and the **center of mass** of a flat plate. The recipe is the one you have already used for areas, volumes, arc length and work (Section 6.4):

1. chop the physical object into many thin pieces;
2. on each piece, the troublesome quantity (pressure, distance to an axis) is nearly constant, so approximate that piece's contribution by a simple product;
3. add the pieces (a Riemann sum);
4. let the number of pieces go to infinity, which turns the sum into a definite integral;
5. evaluate.

If you learn to set up the *one-strip* approximation carefully, the integral writes itself. That is the skill this section trains.

---

## Hydrostatic Force and Pressure

Water pressure grows as you go deeper, because there is more water above you pushing down. Let us make that precise.

Take a thin **horizontal** plate of area $A$ (in m²) lying at depth $d$ (in m) in a fluid whose mass density is $\rho$ (in kg/m³). The column of fluid sitting directly on top of the plate is a prism of volume $V = Ad$, so its mass is

$$m = \rho V = \rho A d,$$

where $m$ is the mass of fluid above the plate, $\rho$ the fluid's density, $A$ the plate's area and $d$ its depth. The force on the plate is the weight of that column:

$$F = mg = \rho g A d,$$

with $g \approx 9.8\ \text{m/s}^2$ the acceleration due to gravity.

> **Figure 1 — A horizontal plate at depth d.** A thin horizontal plate of area $A$ sits at depth $d$ below the surface of the fluid; the column of fluid directly above it (shaded) is what presses down on it.

```plot
{ "title": "Figure 1 — plate of area A at depth d", "width": 420, "height": 280,
  "xRange": [0, 8], "yRange": [-5, 1], "xLabel": "", "yLabel": "height (surface at 0)",
  "fills": [{"polygon": [[3,-3.4],[5,-3.4],[5,0],[3,0]], "color": "#5b8fd1", "opacity": 0.18},
            {"polygon": [[3,-3.55],[5,-3.55],[5,-3.4],[3,-3.4]], "color": "#333", "opacity": 0.9}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2"}],
  "arrows": [{"from": [6, 0], "to": [6, -3.4], "color": "#b04a2f", "label": "d"}],
  "annotations": [{"x": 1.6, "y": 0.4, "text": "surface of fluid", "color": "#1f6fb2"},
                  {"x": 4, "y": -4.0, "text": "plate, area A"}] }
```

**Pressure** is force per unit area:

$$P = \frac{F}{A} = \rho g d.$$

Here $P$ is pressure, $F$ the force on the plate, $A$ its area, $\rho$ the mass density, $g$ gravitational acceleration and $d$ the depth. Notice the area cancels: pressure depends only on *how deep* you are, not on the size of the plate.

**Units.** In SI units pressure is measured in newtons per square metre, called a **pascal** ($1\ \text{N/m}^2 = 1\ \text{Pa}$). A pascal is tiny, so the **kilopascal** (kPa) is common. Water has $\rho = 1000\ \text{kg/m}^3$, so at the bottom of a 2 m deep pool

$$P = \rho g d = (1000\ \text{kg/m}^3)(9.8\ \text{m/s}^2)(2\ \text{m}) = 19{,}600\ \text{Pa} = 19.6\ \text{kPa}.$$

> **Note (US Customary units).** In feet and pounds it is customary to fold $\rho g$ into one constant: $P = \rho g d = \delta d$, where $\delta = \rho g$ is the **weight density** (weight per unit volume), as opposed to $\rho$, the mass density. For water, $\delta = 62.5\ \text{lb/ft}^3$. So in an ft–lb problem you multiply depth by $62.5$; in an m–kg problem you multiply depth by $1000 \cdot 9.8 = 9800$.

The key physical fact (an experimental one) is that **at any point in a liquid the pressure is the same in all directions**. A diver feels the same squeeze on both ears and on the nose. Consequently the formula above is not just about horizontal plates:

> **Equation (1) — Pressure at depth d.** At depth $d$ in a fluid of mass density $\rho$ (weight density $\delta = \rho g$), the pressure in every direction is
> $$P = \rho g d = \delta d$$
> where $P$ is the pressure, $g$ the acceleration due to gravity and $d$ the depth below the surface.

### Why a vertical wall needs calculus

On a horizontal plate every point is at the same depth, so force = pressure × area and we are done. On a **vertical** plate (a dam, the end of a tank, a porthole) the depth changes from top to bottom, so the pressure is not constant and "pressure × area" is meaningless. But a **thin horizontal strip** of the wall is (almost) all at one depth. That is the whole idea:

$$\text{force on a strip} \approx (\text{pressure at the strip's depth}) \times (\text{strip's area}) = \rho g\, x \cdot w(x)\,\Delta x,$$

where $x$ is the depth of the strip, $w(x)$ is the width of the wall at that depth and $\Delta x$ is the strip's thickness. Summing and taking the limit gives $F = \int \rho g\, x\, w(x)\,dx$ over the depths that are under water (this is exactly Exercise 18).

**Trap to avoid:** the integration runs only over the *submerged* part of the plate. If the water stands 4 m below the top of the dam, the top 4 m feel no water force at all.

---

### Example 1 — Force on a trapezoidal dam

A dam is shaped like a trapezoid 20 m high, 50 m wide at the top and 30 m wide at the bottom. The water surface is 4 m below the top of the dam. Find the hydrostatic force on the dam.

> **Figure 2 — The dam.** An isosceles trapezoid, 50 m across the top, 30 m across the bottom, 20 m high. The dashed line marks the water level, 4 m below the top.

```plot
{ "title": "Figure 2 — trapezoidal dam (water 4 m below the top)", "width": 460, "height": 300,
  "xRange": [-30, 30], "yRange": [-2, 23], "xStep": 10, "yStep": 4, "xLabel": "metres", "yLabel": "height",
  "fills": [{"polygon": [[-25,20],[25,20],[15,0],[-15,0]], "color": "#9aa5b1", "opacity": 0.35},
            {"polygon": [[-23,16],[23,16],[15,0],[-15,0]], "color": "#5b8fd1", "opacity": 0.3}],
  "curves": [{"data": [[-25,20],[25,20],[15,0],[-15,0],[-25,20]], "mode": "line", "color": "#333"}],
  "lines": [{"type": "horizontal", "y": 16, "color": "#1f6fb2", "dash": "5 4"}],
  "annotations": [{"x": 0, "y": 21.5, "text": "50 m"}, {"x": 0, "y": 1.2, "text": "30 m"},
                  {"x": 27, "y": 10, "text": "20 m"}, {"x": -27, "y": 17.5, "text": "water level"}] }
```

*Solution.*

**Set up an axis.** Put a **vertical $x$-axis pointing downward**, with $x = 0$ at the water surface. Then $x$ *is* the depth, which makes the pressure formula clean ($P = \rho g x$). The water is $20 - 4 = 16$ m deep, so $x$ runs over $[0, 16]$.

**Slice.** Divide $[0, 16]$ into $n$ subintervals of length $\Delta x$ with endpoints $x_i$, and pick a sample depth $x_i^* \in [x_{i-1}, x_i]$. The $i$th horizontal strip of the dam is nearly a rectangle of height $\Delta x$ and width $w_i$.

**Width of a strip, by similar triangles.** Look at the right-hand edge of the dam (Figure 3(b)). The dam is 30 m wide at the bottom, i.e. 15 m on each side of the centre line, and it widens by $25 - 15 = 10$ m on each side over its full 20 m height. At depth $x_i^*$ the strip sits $16 - x_i^*$ m above the bottom. If $a$ is the extra half-width at that height,

$$\frac{a}{16 - x_i^*} = \frac{10}{20} \quad\Longrightarrow\quad a = \frac{16 - x_i^*}{2} = 8 - \frac{x_i^*}{2}.$$

So the full width is

$$w_i = 2(15 + a) = 2\left(15 + 8 - \tfrac12 x_i^*\right) = 46 - x_i^*.$$

(Check: at the surface, $x_i^* = 0$, width $46$ m, which is $50 - 2\cdot 2$ since the dam narrows 1 m per side for every 2 m of height; at the bottom, $x_i^* = 16$, width $30$ m. Good.)

> **Figure 3 — Setting up the dam.** (a) The right half of the dam with a downward $x$-axis whose origin is at the water surface (the top of the dam is at $x = -4$), and one thin horizontal strip of thickness $\Delta x$ at depth $x_i^*$. (b) The similar right triangles used to find the width: the big one has legs 10 (horizontal) and 20 (vertical); the small one has legs $a$ and $16 - x_i^*$.

```plot
{ "title": "Figure 3(a) — right half of the dam, depth axis pointing down", "width": 420, "height": 320,
  "xRange": [-3, 30], "yRange": [-18, 6], "xStep": 5, "yStep": 4, "xLabel": "half-width (m)", "yLabel": "−depth",
  "fills": [{"polygon": [[0,0],[23,0],[15,-16],[0,-16]], "color": "#5b8fd1", "opacity": 0.25},
            {"polygon": [[0,-7.2],[19.4,-7.2],[18.8,-8.4],[0,-8.4]], "color": "#b04a2f", "opacity": 0.6}],
  "curves": [{"data": [[0,4],[25,4],[15,-16],[0,-16]], "mode": "line", "color": "#333"}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#1f6fb2", "dash": "5 4"}],
  "annotations": [{"x": 24, "y": -7.8, "text": "strip, depth xᵢ*, thickness Δx"},
                  {"x": 8, "y": -17.2, "text": "15"}, {"x": 12, "y": 5, "text": "25 (top half-width)"},
                  {"x": -1.5, "y": 0.8, "text": "x = 0"}, {"x": -1.5, "y": 4.8, "text": "x = −4"}] }
```

**Force on one strip.** The strip's area is $A_i \approx w_i\,\Delta x = (46 - x_i^*)\Delta x$. If $\Delta x$ is small, every point of the strip is at roughly the depth $x_i^*$, so by Equation 1 its pressure is $P_i \approx 1000\,g\,x_i^*$. Force is pressure times area:

$$F_i = P_i A_i \approx 1000\,g\,x_i^*\,(46 - x_i^*)\,\Delta x.$$

**Add and take the limit.**

$$F = \lim_{n\to\infty} \sum_{i=1}^{n} 1000\,g\,x_i^*(46 - x_i^*)\,\Delta x = \int_0^{16} 1000\,g\,x(46 - x)\,dx.$$

**Evaluate** with $g = 9.8$:

$$F = 1000(9.8)\int_0^{16} (46x - x^2)\,dx = 9800\left[23x^2 - \frac{x^3}{3}\right]_0^{16} = 9800\left(5888 - \frac{4096}{3}\right) \approx 4.43\times 10^{7}\ \text{N}.$$

About 44 meganewtons, roughly the weight of 4500 tonnes. Notice where the force comes from: the integrand $x(46 - x)$ is largest deep down, so the bottom of a dam must be the strongest part, which is why real dams are thick at the base.

---

### Example 2 — Force on the end of a drum

A cylindrical drum of radius 3 ft lies on its side, submerged in water 10 ft deep. Find the hydrostatic force on one (circular) end.

*Solution.*

**Choose axes to make the shape simple.** This time the *circle* is the complicated part, so put the origin at the **centre of the drum's end**, with $y$ pointing **up**. The circle is then $x^2 + y^2 = 9$. The drum rests on the bottom, so its centre is 3 ft above the bottom and $10 - 3 = 7$ ft below the surface; the surface is the line $y = 7$.

> **Figure 4 — End of the drum.** The circle $x^2 + y^2 = 9$ centred at the origin, the water surface at $y = 7$ (10 ft above the bottom at $y = -3$), and one horizontal strip at height $y_i^*$, of thickness $\Delta y$ and length $2\sqrt{9 - (y_i^*)^2}$; its depth is $d_i = 7 - y_i^*$.

```plot
{ "title": "Figure 4 — end of the drum, x² + y² = 9, surface at y = 7", "width": 380, "height": 420,
  "xRange": [-5, 5], "yRange": [-4, 8], "xStep": 1, "yStep": 1,
  "fills": [{"fn": "sqrt(9 - x*x)", "fn2": "-sqrt(9 - x*x)", "domain": [-3, 3], "color": "#5b8fd1", "opacity": 0.2},
            {"polygon": [[-2.73,1.25],[2.73,1.25],[2.73,1.6],[-2.73,1.6]], "color": "#b04a2f", "opacity": 0.65}],
  "curves": [{"param": {"x": "3*cos(t)", "y": "3*sin(t)"}, "t": [0, 6.2832], "color": "#333"}],
  "lines": [{"type": "horizontal", "y": 7, "color": "#1f6fb2", "dash": "5 4"},
            {"type": "horizontal", "y": -3, "color": "#7a5c3a"}],
  "arrows": [{"from": [3.8, 7], "to": [3.8, 1.42], "color": "#b04a2f", "label": "dᵢ = 7 − yᵢ*"}],
  "annotations": [{"x": -3.3, "y": 7.5, "text": "water surface y = 7"}, {"x": -1.0, "y": 2.0, "text": "yᵢ*"},
                  {"x": 0, "y": -3.6, "text": "bottom, y = −3"}] }
```

**One strip.** Slice the disk into horizontal strips of equal thickness $\Delta y$. At height $y_i^*$ the circle has $x = \pm\sqrt{9 - (y_i^*)^2}$, so the strip's length is $2\sqrt{9 - (y_i^*)^2}$ and its area is

$$A_i \approx 2\sqrt{9 - (y_i^*)^2}\,\Delta y.$$

Its depth is $d_i = 7 - y_i^*$ (surface height minus strip height), so with weight density $\delta = 62.5$ lb/ft³ the pressure is about $\delta d_i = 62.5(7 - y_i^*)$ and the force on the strip is

$$\delta d_i A_i \approx 62.5(7 - y_i^*)\cdot 2\sqrt{9 - (y_i^*)^2}\,\Delta y.$$

**Add and take the limit** over the disk, $-3 \le y \le 3$:

$$F = \lim_{n\to\infty}\sum_{i=1}^n 62.5(7 - y_i^*)\,2\sqrt{9 - (y_i^*)^2}\,\Delta y = 125\int_{-3}^{3}(7 - y)\sqrt{9 - y^2}\,dy.$$

**Evaluate by splitting.**

$$F = 125\cdot 7\int_{-3}^{3}\sqrt{9 - y^2}\,dy \;-\; 125\int_{-3}^{3} y\sqrt{9 - y^2}\,dy.$$

* The second integrand $y\sqrt{9 - y^2}$ is **odd** and the interval is symmetric, so that integral is $0$ (Theorem 5.5.7). Physically: strips above the centre are shallower and strips below are deeper by the same amount; the deviations cancel.
* The first integral could be done with $y = 3\sin\theta$, but it is faster to *recognise* it: $\int_{-3}^{3}\sqrt{9 - y^2}\,dy$ is the area under the upper semicircle of radius 3, namely $\tfrac12\pi(3)^2$.

Therefore

$$F = 875\int_{-3}^{3}\sqrt{9 - y^2}\,dy = 875\cdot\tfrac12\pi(3)^2 = \frac{7875\pi}{2} \approx 12{,}370\ \text{lb}.$$

**A shortcut worth noticing.** The answer equals $\delta \times (\text{depth of the centre}) \times (\text{area}) = 62.5 \cdot 7 \cdot 9\pi$. That is no coincidence: the force on a vertical plate is always (weight density) × (depth of the plate's centroid) × (area). You will prove it in Exercise 20 once centroids have been defined in the next part of this section.

---

*End of Unit 1 of Section 8.3. Unit 2 covers moments and centers of mass, centroids of plane regions (Examples 3–6), and the Theorem of Pappus (Example 7).*
