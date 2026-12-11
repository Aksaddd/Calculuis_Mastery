# Section 15.5 — Applications of Double Integrals: Mass, Moments and Inertia

*Covers pp. 980–984 of the book (PDF pp. 1008–1012). The physics half of the section: density and mass, total charge, moments and centers of mass, moments of inertia and radii of gyration for a lamina of variable density. Examples 1–5, Figures 1–6.*

---

Up to now the double integral has been a volume machine. Stewart opens this section by pointing out that the same limit of Riemann sums measures far more than volume: surface area is coming in Section 16.6, and here we use it for **mass, electric charge, centers of mass and moments of inertia**, and then (Unit 2) for **probability** with two random variables.

The single idea behind the whole section is worth stating plainly before we start:

> Whenever a quantity is spread over a region with a known *density* (amount per unit area), the total amount is the double integral of the density. Every formula below is that sentence applied with a different density or a different weight.

Section 8.3 did centers of mass with single integrals, but only for plates of *constant* density, because a one-variable integral can only slice the plate in one direction. With a double integral the density can vary in both $x$ and $y$.

---

## Density and Mass

Picture a **lamina** (a thin flat plate) occupying a region $D$ of the $xy$-plane. Its **density** at a point $(x, y)$ is a continuous function $\rho(x, y)$ measured in mass per unit area. Concretely, $\rho$ is defined as a limit:

$$\rho(x, y) = \lim \frac{\Delta m}{\Delta A}$$

where $\Delta m$ is the mass and $\Delta A$ the area of a small rectangle containing $(x, y)$, and the limit is taken as the rectangle's dimensions shrink to $0$. This is exactly the way a derivative turns "change in output over change in input" into a rate at a point; density is the "derivative of mass with respect to area."

> **Figure 1 — A lamina occupying a region D.** A blob-shaped region $D$ in the first quadrant of the $xy$-plane with a typical point $(x, y)$ marked inside it; the density $\rho(x, y)$ is measured at that point.

```plot
{ "title": "Figure 1 — lamina D and a point (x, y)", "width": 440, "height": 300, "xRange": [0, 6], "yRange": [0, 4],
  "fills": [{"fn": "2 + 1.3*sqrt(max(0, 1 - ((x-3)/2)^2))", "fn2": "2 - 1.3*sqrt(max(0, 1 - ((x-3)/2)^2))", "domain": [1, 5]}],
  "curves": [{"fn": "2 + 1.3*sqrt(max(0, 1 - ((x-3)/2)^2))", "domain": [1, 5], "color": "#1f6fb2"},
             {"fn": "2 - 1.3*sqrt(max(0, 1 - ((x-3)/2)^2))", "domain": [1, 5], "color": "#1f6fb2"}],
  "points": [{"x": 3.6, "y": 2.4, "label": "(x, y)"}],
  "annotations": [{"x": 2.0, "y": 1.6, "text": "D"}] }
```

To get the total mass, enclose $D$ in a rectangle $R$, cut $R$ into $k \times l$ equal subrectangles $R_{ij}$ of area $\Delta A$, and set $\rho = 0$ outside $D$. Pick a sample point $(x_{ij}^*, y_{ij}^*)$ in each $R_{ij}$. On a tiny rectangle the density is nearly constant, so that piece of the plate has mass about $\rho(x_{ij}^*, y_{ij}^*)\,\Delta A$. Adding the pieces,

$$m \approx \sum_{i=1}^{k}\sum_{j=1}^{l} \rho(x_{ij}^*, y_{ij}^*)\,\Delta A$$

> **Figure 2 — Subdividing the lamina.** The region $D$ of Figure 1 overlaid with a grid of equal subrectangles; one subrectangle $R_{ij}$ is highlighted with its sample point $(x_{ij}^*, y_{ij}^*)$.

```plot
{ "title": "Figure 2 — subrectangles Rij and a sample point", "width": 440, "height": 300, "xRange": [0, 6], "yRange": [0, 4], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "2 + 1.3*sqrt(max(0, 1 - ((x-3)/2)^2))", "fn2": "2 - 1.3*sqrt(max(0, 1 - ((x-3)/2)^2))", "domain": [1, 5]},
            {"polygon": [[3.5, 2.5], [4, 2.5], [4, 3], [3.5, 3]], "color": "#b04a2f", "opacity": 0.35}],
  "curves": [{"fn": "2 + 1.3*sqrt(max(0, 1 - ((x-3)/2)^2))", "domain": [1, 5], "color": "#1f6fb2"},
             {"fn": "2 - 1.3*sqrt(max(0, 1 - ((x-3)/2)^2))", "domain": [1, 5], "color": "#1f6fb2"}],
  "points": [{"x": 3.8, "y": 2.7, "label": "(xij*, yij*)"}],
  "annotations": [{"x": 4.4, "y": 3.3, "text": "Rij", "color": "#b04a2f"}] }
```

Refining the grid turns the approximation into an equality:

> **Mass of a lamina (1).**
> $$m = \lim_{k,\,l \to \infty} \sum_{i=1}^{k}\sum_{j=1}^{l} \rho(x_{ij}^*, y_{ij}^*)\,\Delta A = \iint_D \rho(x, y)\, dA$$
> Here $m$ is the total mass, $D$ the region the plate occupies, $\rho(x,y)$ the density (mass per unit area) at $(x,y)$, and $dA$ the area element ($dx\,dy$ or $r\,dr\,d\theta$, whichever suits $D$).

Sanity check: if $\rho \equiv 1$ the formula returns the area of $D$, and if $\rho$ is a constant $\rho_0$ it returns $\rho_0 \cdot \text{area}$, the familiar "mass = density × area."

Nothing in this argument cares that the stuff being spread out is *mass*. Physicists use the same construction for any surface density. If electric charge is spread over $D$ with **charge density** $\sigma(x, y)$ (charge per unit area), the total charge is

> **Total charge (2).**
> $$Q = \iint_D \sigma(x, y)\, dA$$
> $Q$ is the total charge (coulombs), $\sigma(x, y)$ the charge per unit area at $(x, y)$ (C/m²), and $D$ the region carrying the charge.

The same template will later give total population from population density, total rainfall from rainfall per unit area, and, in Unit 2, total probability from a probability density.

### Example 1 — Total charge on a triangle

Charge is spread over the triangular region $D$ of Figure 3 with density $\sigma(x, y) = xy$ C/m². Find the total charge.

> **Figure 3 — The region D of Example 1.** The triangle in the unit square bounded below by the line $y = 1 - x$, above by $y = 1$, and on the right by $x = 1$; its vertices are $(0, 1)$, $(1, 0)$ and $(1, 1)$.

```plot
{ "title": "Figure 3 — D between y = 1 − x and y = 1", "width": 380, "height": 320, "xRange": [-0.2, 1.4], "yRange": [-0.2, 1.4], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0, 1], [1, 0], [1, 1]]}],
  "curves": [{"fn": "1 - x", "domain": [-0.1, 1.2], "label": "y = 1 − x"}, {"fn": "1", "domain": [-0.1, 1.3], "color": "#555"}],
  "points": [{"x": 1, "y": 1, "label": "(1, 1)"}],
  "annotations": [{"x": 0.75, "y": 0.75, "text": "D"}, {"x": 0.15, "y": 1.1, "text": "y = 1"}, {"x": 0.25, "y": 0.45, "text": "y = 1 − x", "color": "#b04a2f"}] }
```

*Solution.* Read the region as type I: for each $x$ between $0$ and $1$, $y$ runs from the slanted line $y = 1 - x$ up to $y = 1$. By Equation 2,

$$Q = \iint_D xy\, dA = \int_0^1 \int_{1-x}^{1} xy\, dy\, dx$$

The inner integral treats $x$ as a constant:

$$\int_{1-x}^{1} xy\, dy = x\left[\frac{y^2}{2}\right]_{y=1-x}^{y=1} = \frac{x}{2}\left[1 - (1-x)^2\right] = \frac{x}{2}(2x - x^2) = \frac{1}{2}(2x^2 - x^3)$$

Then

$$Q = \frac12\int_0^1 (2x^2 - x^3)\, dx = \frac12\left[\frac{2x^3}{3} - \frac{x^4}{4}\right]_0^1 = \frac12\left(\frac23 - \frac14\right) = \frac{5}{24}$$

The total charge is $\tfrac{5}{24}$ C.

*Commentary.* The density $xy$ is largest at the corner $(1,1)$, which is inside $D$, so it is no surprise the answer is a sizeable fraction of the area $\tfrac12$ times the maximum density $1$. Checks like "answer ≤ (max density) × (area)" catch many sign and limit errors.

---

## Moments and Centers of Mass

Recall from Chapter 8 that the **moment** of a particle about an axis is its mass times its *directed* distance to that axis. Distance to the $x$-axis is $y$; distance to the $y$-axis is $x$. Chop $D$ into the subrectangles of Figure 2 again: the piece $R_{ij}$ has mass about $\rho(x_{ij}^*, y_{ij}^*)\,\Delta A$, so its moment about the $x$-axis is about $[\rho(x_{ij}^*, y_{ij}^*)\,\Delta A]\,y_{ij}^*$. Summing and letting the grid get fine:

> **Moment about the x-axis (3).**
> $$M_x = \lim_{m,\,n \to \infty} \sum_{i=1}^{m}\sum_{j=1}^{n} y_{ij}^*\,\rho(x_{ij}^*, y_{ij}^*)\,\Delta A = \iint_D y\,\rho(x, y)\, dA$$

> **Moment about the y-axis (4).**
> $$M_y = \lim_{m,\,n \to \infty} \sum_{i=1}^{m}\sum_{j=1}^{n} x_{ij}^*\,\rho(x_{ij}^*, y_{ij}^*)\,\Delta A = \iint_D x\,\rho(x, y)\, dA$$
> In both, $\rho(x, y)$ is the density, $y$ (respectively $x$) is the signed distance of the point $(x,y)$ from the $x$-axis (respectively $y$-axis), and $D$ is the region of the lamina.

Watch the cross-over: $M_x$, the moment about the **x**-axis, has a **y** in the integrand, because $y$ measures distance *from* the $x$-axis. This is the most common slip in this section.

As in Chapter 8, the **center of mass** $(\bar x, \bar y)$ is defined by $m\bar x = M_y$ and $m\bar y = M_x$: it is the single point where you could concentrate all the mass without changing either moment. Physically, the plate balances on a pin placed there.

> **Figure 4 — A lamina balanced at its center of mass.** A tilted, irregular flat plate $D$ resting horizontally on the tip of a vertical pin placed at the point $(\bar x, \bar y)$; the plate balances because all its mass acts as if concentrated at that point.

> **Center of mass (5).** The center of mass $(\bar x, \bar y)$ of a lamina occupying $D$ with density $\rho(x, y)$ is
> $$\bar x = \frac{M_y}{m} = \frac{1}{m}\iint_D x\,\rho(x, y)\, dA \qquad \bar y = \frac{M_x}{m} = \frac{1}{m}\iint_D y\,\rho(x, y)\, dA$$
> where the mass is $m = \iint_D \rho(x, y)\, dA$.
> Here $\bar x, \bar y$ are the coordinates of the balance point, $M_x, M_y$ the moments of (3) and (4), and $m$ the total mass from (1).

Read $\bar x$ as a **weighted average** of the $x$-coordinate over $D$, with weights $\rho\,dA / m$ that add to 1. That reading is the bridge to Unit 2: an expected value is the same weighted average with a probability density in place of $\rho$.

### Example 2 — Mass and center of mass of a triangular plate

Find the mass and center of mass of the triangular lamina with vertices $(0, 0)$, $(1, 0)$, $(0, 2)$ and density $\rho(x, y) = 1 + 3x + y$.

> **Figure 5 — The triangle of Example 2.** The triangle with vertices $(0,0)$, $(1,0)$ and $(0,2)$; its slanted side is the line $y = 2 - 2x$. The center of mass $\left(\tfrac38, \tfrac{11}{16}\right)$ is marked inside.

```plot
{ "title": "Figure 5 — triangle with density 1 + 3x + y", "width": 360, "height": 380, "xRange": [-0.2, 1.4], "yRange": [-0.2, 2.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"polygon": [[0, 0], [1, 0], [0, 2]]}],
  "curves": [{"fn": "2 - 2*x", "domain": [0, 1], "label": "y = 2 − 2x"}],
  "points": [{"x": 0, "y": 2, "label": "(0, 2)"}, {"x": 1, "y": 0, "label": "(1, 0)"}, {"x": 0.375, "y": 0.6875, "label": "(3/8, 11/16)", "color": "#b04a2f"}],
  "annotations": [{"x": 0.75, "y": 1.0, "text": "y = 2 − 2x", "color": "#b04a2f"}, {"x": 0.15, "y": 0.25, "text": "D"}] }
```

*Solution.* The upper edge joins $(1,0)$ and $(0,2)$, so it is $y = 2 - 2x$; the region is $0 \le x \le 1$, $0 \le y \le 2 - 2x$.

**Mass.**

$$m = \int_0^1\int_0^{2-2x} (1 + 3x + y)\, dy\, dx = \int_0^1 \left[y + 3xy + \frac{y^2}{2}\right]_{y=0}^{y=2-2x} dx$$

Substituting $y = 2 - 2x$: $(2-2x) + 3x(2-2x) + \tfrac12(2-2x)^2 = 2 - 2x + 6x - 6x^2 + 2 - 4x + 2x^2 = 4 - 4x^2$. So

$$m = 4\int_0^1 (1 - x^2)\, dx = 4\left[x - \frac{x^3}{3}\right]_0^1 = \frac83$$

**$\bar x$.** By (5),

$$\bar x = \frac{3}{8}\int_0^1\int_0^{2-2x} (x + 3x^2 + xy)\, dy\, dx = \frac38\int_0^1 \left[xy + 3x^2y + x\frac{y^2}{2}\right]_{y=0}^{y=2-2x} dx$$

The bracket is just $x$ times the bracket from the mass calculation, so it equals $x(4 - 4x^2)$:

$$\bar x = \frac38\int_0^1 4(x - x^3)\, dx = \frac32\left[\frac{x^2}{2} - \frac{x^4}{4}\right]_0^1 = \frac32\cdot\frac14 = \frac38$$

**$\bar y$.**

$$\bar y = \frac38\int_0^1\int_0^{2-2x} (y + 3xy + y^2)\, dy\, dx = \frac38\int_0^1 \left[\frac{y^2}{2} + 3x\frac{y^2}{2} + \frac{y^3}{3}\right]_{y=0}^{y=2-2x} dx$$

With $y = 2 - 2x$ we have $y^2 = 4(1-x)^2$ and $y^3 = 8(1-x)^3$, so the bracket is $2(1-x)^2(1 + 3x) + \tfrac83(1-x)^3$. Multiplying by $\tfrac38$ and expanding,

$$\frac38\left[2(1-x)^2(1+3x) + \tfrac83(1-x)^3\right] = (1-x)^2\left(\tfrac74 + \tfrac54 x\right) = \frac14\left(7 - 9x - 3x^2 + 5x^3\right)$$

Therefore

$$\bar y = \frac14\int_0^1 (7 - 9x - 3x^2 + 5x^3)\, dx = \frac14\left[7x - \frac{9x^2}{2} - x^3 + \frac{5x^4}{4}\right]_0^1 = \frac14\cdot\frac{11}{4} = \frac{11}{16}$$

The center of mass is $\left(\tfrac38, \tfrac{11}{16}\right)$.

*Commentary.* Compare with the plain centroid of the triangle, $\left(\tfrac13, \tfrac23\right)$ (the average of the vertices). The density $1 + 3x + y$ grows to the right and upward, so the balance point shifts right ($\tfrac38 > \tfrac13$) and up ($\tfrac{11}{16} > \tfrac23$). Always ask which way the density should pull the answer; it is a free check.

### Example 3 — A semicircle whose density grows outward

A semicircular lamina has density at each point proportional to the distance from the center of the circle. Find its center of mass.

> **Figure 6 — The semicircular lamina of Example 3.** The upper half of the disk $x^2 + y^2 \le a^2$, drawn here with $a = 1$, bounded by the semicircle and the segment $[-a, a]$ of the $x$-axis; its center of mass $\left(0, \tfrac{3a}{2\pi}\right)$ is marked on the $y$-axis.

```plot
{ "title": "Figure 6 — upper half of x² + y² = a² (a = 1)", "width": 440, "height": 280, "xRange": [-1.3, 1.3], "yRange": [-0.2, 1.3], "xStep": 0.5, "yStep": 0.5,
  "fills": [{"fn": "sqrt(max(0, 1 - x*x))", "domain": [-1, 1]}],
  "curves": [{"fn": "sqrt(max(0, 1 - x*x))", "domain": [-1, 1], "label": "x² + y² = a²"}],
  "points": [{"x": 0, "y": 0.4775, "label": "(0, 3a/(2π))", "color": "#b04a2f"}, {"x": -1, "y": 0, "label": "−a"}, {"x": 1, "y": 0, "label": "a"}],
  "annotations": [{"x": 0.45, "y": 0.2, "text": "D"}] }
```

*Solution.* Put the lamina in the upper half of $x^2 + y^2 \le a^2$, so the center of the circle is the origin and the distance from $(x, y)$ to it is $\sqrt{x^2 + y^2}$. The density is

$$\rho(x, y) = K\sqrt{x^2 + y^2}$$

for some constant $K > 0$. Both the round region and the density $\sqrt{x^2+y^2} = r$ shout "polar coordinates": $D$ is $0 \le r \le a$, $0 \le \theta \le \pi$.

**Mass.**

$$m = \iint_D K\sqrt{x^2+y^2}\, dA = \int_0^{\pi}\int_0^a (Kr)\, r\, dr\, d\theta = K\int_0^{\pi} d\theta \int_0^a r^2\, dr = K\pi\,\frac{a^3}{3} = \frac{K\pi a^3}{3}$$

(The extra factor $r$ is the polar area element $dA = r\,dr\,d\theta$; forgetting it is the classic error.)

**Symmetry.** The region and the density are both unchanged by $x \mapsto -x$, so the moment about the $y$-axis cancels and $\bar x = 0$.

**$\bar y$.** With $y = r\sin\theta$,

$$\bar y = \frac1m\iint_D y\,\rho\, dA = \frac{3}{K\pi a^3}\int_0^{\pi}\int_0^a (r\sin\theta)(Kr)\, r\, dr\, d\theta = \frac{3}{\pi a^3}\int_0^{\pi}\sin\theta\, d\theta\int_0^a r^3\, dr$$

$$= \frac{3}{\pi a^3}\Big[-\cos\theta\Big]_0^{\pi}\left[\frac{r^4}{4}\right]_0^a = \frac{3}{\pi a^3}\cdot 2\cdot\frac{a^4}{4} = \frac{3a}{2\pi}$$

The center of mass is $\left(0, \dfrac{3a}{2\pi}\right)$. Notice that $K$ cancelled: proportionality constants never affect a center of mass.

> **Note — Compare with uniform density.** In Example 4 of Section 8.3 the same half-disk with *constant* density had its center of mass at $\left(0, \dfrac{4a}{3\pi}\right) \approx (0, 0.424a)$. Here it is at $\dfrac{3a}{2\pi} \approx 0.477a$, higher, because the density puts more mass far from the center, and the far part of a half-disk is the curved rim at the top.

---

## Moment of Inertia

The **moment of inertia** (or **second moment**) of a particle of mass $m$ about an axis is $mr^2$, where $r$ is the particle's distance from the axis. The ordinary moment uses distance to the first power; inertia squares it. Running the same subdivide-approximate-sum-limit routine:

> **Moment of inertia about the x-axis (6).**
> $$I_x = \lim_{m,\,n \to \infty}\sum_{i=1}^{m}\sum_{j=1}^{n} (y_{ij}^*)^2\,\rho(x_{ij}^*, y_{ij}^*)\,\Delta A = \iint_D y^2\,\rho(x, y)\, dA$$

> **Moment of inertia about the y-axis (7).**
> $$I_y = \lim_{m,\,n \to \infty}\sum_{i=1}^{m}\sum_{j=1}^{n} (x_{ij}^*)^2\,\rho(x_{ij}^*, y_{ij}^*)\,\Delta A = \iint_D x^2\,\rho(x, y)\, dA$$

> **Polar moment of inertia, about the origin (8).**
> $$I_0 = \lim_{m,\,n \to \infty}\sum_{i=1}^{m}\sum_{j=1}^{n} \left[(x_{ij}^*)^2 + (y_{ij}^*)^2\right]\rho(x_{ij}^*, y_{ij}^*)\,\Delta A = \iint_D (x^2 + y^2)\,\rho(x, y)\, dA$$
> In (6)–(8), $\rho$ is the density on $D$; $y^2$, $x^2$ and $x^2 + y^2$ are the squared distances from $(x,y)$ to the $x$-axis, the $y$-axis and the origin respectively.

Since $x^2 + y^2$ splits, $I_0 = I_x + I_y$ always. For the probabilist: with a probability density in place of $\rho$ and the axes through the mean, $I_x$ and $I_y$ become the **variances** of $Y$ and $X$. Moment of inertia is to mass what variance is to probability: a measure of spread.

### Example 4 — Moments of inertia of a uniform disk

Find $I_x$, $I_y$ and $I_0$ for a homogeneous disk $D$ of constant density $\rho(x, y) = \rho$, centered at the origin with radius $a$.

*Solution.* The disk is $0 \le r \le a$, $0 \le \theta \le 2\pi$, and $x^2 + y^2 = r^2$, so start with $I_0$, whose integrand is simplest in polar form:

$$I_0 = \iint_D (x^2 + y^2)\,\rho\, dA = \rho\int_0^{2\pi}\int_0^a r^2\, r\, dr\, d\theta = \rho\int_0^{2\pi} d\theta\int_0^a r^3\, dr = 2\pi\rho\left[\frac{r^4}{4}\right]_0^a = \frac{\pi\rho a^4}{2}$$

Rather than integrate again, use two facts: $I_x + I_y = I_0$, and $I_x = I_y$ because the disk looks the same after swapping $x$ and $y$. Hence

$$I_x = I_y = \frac{I_0}{2} = \frac{\pi\rho a^4}{4}$$

*Commentary.* Stewart's point here: the mass of the disk is $m = \rho\cdot\pi a^2$, so

$$I_0 = \frac{\pi\rho a^4}{2} = \frac12(\rho\pi a^2)a^2 = \frac12 m a^2$$

This is the physics-textbook formula for a wheel spinning on its axle ($m$ = mass, $a$ = radius). More mass or a bigger radius means more inertia. Moment of inertia plays the role in rotation that mass plays in straight-line motion: it is what makes a heavy flywheel hard to start spinning and hard to stop, just as mass makes a car hard to start and stop.

### Radius of gyration

The **radius of gyration** of a lamina about an axis is the number $R$ with

> **Radius of gyration (9).**
> $$mR^2 = I$$
> where $m$ is the mass of the lamina, $I$ its moment of inertia about the chosen axis, and $R$ the distance at which a point mass $m$ would have that same moment of inertia.

So $R$ answers: "if I squeezed all the mass into a single particle, how far from the axis must it sit to be equally hard to rotate?" For the two coordinate axes we write

> **Radii of gyration about the axes (10).**
> $$m\bar{\bar y}^{\,2} = I_x \qquad m\bar{\bar x}^{\,2} = I_y$$
> $\bar{\bar y}$ is the radius of gyration about the $x$-axis, $\bar{\bar x}$ the radius of gyration about the $y$-axis; $m$, $I_x$, $I_y$ as above.

The point $(\bar{\bar x}, \bar{\bar y})$ is where the whole mass can be concentrated without changing the moments of inertia about the axes, the second-moment analogue of the center of mass. In statistics language $\bar{\bar x} = \sqrt{I_y/m}$ is a root-mean-square distance, exactly like a standard deviation.

### Example 5 — Radius of gyration of the disk

Find the radius of gyration about the $x$-axis of the disk in Example 4.

*Solution.* The mass is $m = \rho\pi a^2$, and from Example 4, $I_x = \tfrac14\pi\rho a^4$. By (10),

$$\bar{\bar y}^{\,2} = \frac{I_x}{m} = \frac{\tfrac14\pi\rho a^4}{\rho\pi a^2} = \frac{a^2}{4}$$

so $\bar{\bar y} = \tfrac12 a$: half the radius of the disk.

*Commentary.* Half of the disk's points are farther than $a/2$ from the $x$-axis and half nearer, roughly, so a "typical" squared distance of $a^2/4$ is believable. Note the radius of gyration is *not* the center of mass (which is the origin here); it measures spread, not location.

---

*End of Unit 1 of Section 15.5. Unit 2 covers the probability half of the section: joint density functions, independent random variables, and expected values (Examples 6–8, Figures 7–9).*
