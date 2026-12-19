# Section 15.6 — Applications of Triple Integrals

*Covers pp. 995–997 of the book (PDF pp. 1023–1025). This unit reads the triple integral as volume, mass, moment, charge and probability, and works through the two classic computations: a volume and a centre of mass. Examples 4–5.*

---

## Applications of triple integrals

Recall the geometric meanings so far: if $f(x) \ge 0$, then $\int_a^b f(x)\,dx$ is the area under $y = f(x)$; if $f(x, y) \ge 0$, then $\iint_D f(x, y)\,dA$ is the volume under $z = f(x, y)$ above $D$. The next step up, "the hypervolume under the graph of $f(x,y,z)$", is a four-dimensional object and not much help to the imagination. (Keep straight that $E$ is the *domain* of $f$; the graph of $f$ sits in four-space.)

So instead of a single geometric picture, the triple integral gets a *physical* reading that depends on what $x, y, z$ and $f(x,y,z)$ stand for. The unifying idea from Unit 1: $f$ is a density, $f\,dV$ is a tiny amount, and the integral is the total.

### Volume

Take the density to be $1$ everywhere. Then the total is just the amount of space:

> **Formula (12) — Volume as a triple integral.**
> $$V(E) = \iiint_E dV$$
> $V(E)$ is the volume of the solid $E$, and $dV$ is the volume element; the integrand is the constant function $1$.

To see that this agrees with Section 15.3, put $f = 1$ into Formula 6 for a type 1 region:

$$\iiint_E 1\,dV = \iint_D \left[\int_{u_1(x, y)}^{u_2(x, y)} dz\right] dA = \iint_D \big[u_2(x, y) - u_1(x, y)\big]\,dA,$$

where $D$ is the shadow of $E$ on the $xy$-plane and $u_1, u_2$ are the bottom and top surfaces. That double integral is exactly the volume between the two surfaces, as you learned in Section 15.3.

### Example 4 — Volume of a tetrahedron

Use a triple integral to find the volume of the tetrahedron $T$ bounded by the planes $x + 2y + z = 2$, $x = 2y$, $x = 0$ and $z = 0$.

*Solution.* Find the vertices first; each is where three of the four planes meet.

- $x = 0$, $x = 2y$, $z = 0$: the origin $(0, 0, 0)$.
- $x = 0$, $z = 0$, $x + 2y + z = 2$: $(0, 1, 0)$.
- $x = 0$, $x = 2y$, $x + 2y + z = 2$: $(0, 0, 2)$.
- $x = 2y$, $z = 0$, $x + 2y + z = 2$: $2y + 2y = 2$, so $(1, \tfrac12, 0)$.

> **Figure 12 — The tetrahedron $T$.** Vertices $(0,0,0)$, $(0,1,0)$, $(0,0,2)$ and $(1, \tfrac12, 0)$. The faces lie in the planes $x = 0$ (back), $z = 0$ (floor), $x = 2y$ (side), and the slanted roof $x + 2y + z = 2$.

```plot
{ "type": "3d", "title": "Figure 12 — tetrahedron T under z = 2 − x − 2y", "width": 460, "height": 380,
  "box": {"x": [0, 1.3], "y": [0, 1.3], "z": [0, 2.2]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u", "y": "u/2 + v*(1 - u)", "z": "2 - u - 2*(u/2 + v*(1 - u))", "u": [0, 1], "v": [0, 1], "grid": 10, "color": "#5b8fd1"},
    {"x": "2*u*(1-v)", "y": "u*(1-v)", "z": "2*v", "u": [0, 0.5], "v": [0, 1], "grid": 8, "color": "#a9c4e6"}
  ],
  "points3d": [{"at": [0, 0, 2], "label": "(0, 0, 2)"}, {"at": [0, 1, 0], "label": "(0, 1, 0)"}, {"at": [1, 0.5, 0], "label": "(1, ½, 0)"}] }
```

The floor is $z = 0$ and the roof is $z = 2 - x - 2y$. The shadow $D$ on the $xy$-plane is the triangle with vertices $(0,0)$, $(0,1)$, $(1,\tfrac12)$: for each $x$ between $0$ and $1$, $y$ runs from the line $x = 2y$ (i.e. $y = x/2$) up to the line $x + 2y = 2$ (i.e. $y = 1 - x/2$).

> **Figure 13 — The projection $D$.** The triangle in the $xy$-plane between $y = x/2$ (below) and $y = 1 - x/2$ (above) for $0 \le x \le 1$; the two lines meet at $(1, \tfrac12)$.

```plot
{ "title": "Figure 13 — D: 0 ≤ x ≤ 1, x/2 ≤ y ≤ 1 − x/2", "width": 420, "height": 320, "xRange": [-0.2, 1.5], "yRange": [-0.2, 1.3],
  "curves": [{"fn": "1 - x/2", "domain": [0, 1.3], "label": "y = 1 − x/2"}, {"fn": "x/2", "domain": [0, 1.3], "label": "y = x/2"}],
  "fills": [{"fn": "1 - x/2", "fn2": "x/2", "domain": [0, 1]}],
  "points": [{"x": 1, "y": 0.5, "label": "(1, ½)"}, {"x": 0, "y": 1, "label": "(0, 1)"}],
  "annotations": [{"x": 0.3, "y": 0.5, "text": "D"}] }
```

Therefore

$$V(T) = \iiint_T dV = \int_0^1 \int_{x/2}^{1 - x/2} \int_0^{2 - x - 2y} dz\,dy\,dx = \int_0^1 \int_{x/2}^{1 - x/2} (2 - x - 2y)\,dy\,dx.$$

The $y$-integral: an antiderivative is $(2 - x)y - y^2$. At $y = 1 - x/2$ it equals $(1 - x/2)\big[(2 - x) - (1 - x/2)\big] = (1 - x/2)^2$; at $y = x/2$ it equals $x - \tfrac34 x^2$. The difference is $1 - 2x + x^2 = (1 - x)^2$, so

$$V(T) = \int_0^1 (1 - x)^2\,dx = \left[-\frac{(1-x)^3}{3}\right]_0^1 = \frac13.$$

(This is the same computation as Example 4 of Section 15.3, which found this volume with a double integral.)

*Check with geometry:* a tetrahedron with one vertex at the origin has volume $V = \tfrac16\lvert\det[\mathbf a\;\mathbf b\;\mathbf c]\rvert$, where $\mathbf a, \mathbf b, \mathbf c$ are the edge vectors from the origin to the other three vertices (Section 12.4: the scalar triple product gives the parallelepiped, and the tetrahedron is one sixth of it). With $\mathbf a = (0,1,0)$, $\mathbf b = (0,0,2)$, $\mathbf c = (1,\tfrac12,0)$, the determinant is $2$ in absolute value, so $V = \tfrac26 = \tfrac13$. Agreed.

> **Note.** You never *need* a triple integral for a volume; the double integral of (top − bottom) does the same job. The triple integral is simply another way to organise the setup, and it becomes valuable once the integrand is not 1.

### Mass, moments, centre of mass

All the applications of Section 15.5 extend directly. Suppose a solid occupies $E$ and has density $\rho(x, y, z)$ (mass per unit volume) at each point.

> **Formula (13) — Mass.**
> $$m = \iiint_E \rho(x, y, z)\,dV$$
> $m$ is the total mass, $\rho(x,y,z)$ the density at the point $(x,y,z)$, and $E$ the region the solid occupies.

> **Formula (14) — Moments about the coordinate planes.**
> $$M_{yz} = \iiint_E x\,\rho(x, y, z)\,dV \qquad M_{xz} = \iiint_E y\,\rho(x, y, z)\,dV \qquad M_{xy} = \iiint_E z\,\rho(x, y, z)\,dV$$
> $M_{yz}$ is the moment about the $yz$-plane: each bit of mass $\rho\,dV$ weighted by its signed distance $x$ from that plane. Likewise $M_{xz}$ uses the distance $y$ from the $xz$-plane and $M_{xy}$ the distance $z$ from the $xy$-plane.

> **Formula (15) — Centre of mass.**
> $$\bar{x} = \frac{M_{yz}}{m} \qquad \bar{y} = \frac{M_{xz}}{m} \qquad \bar{z} = \frac{M_{xy}}{m}$$
> $(\bar{x}, \bar{y}, \bar{z})$ is the centre of mass: each coordinate is a mass-weighted average of that coordinate over the solid, i.e. the matching moment divided by the total mass $m$.

The naming trap: the moment that produces $\bar x$ is the one *about the $yz$-plane*, because $x$ measures distance from that plane. Match the missing letter: $M_{yz}$ lacks $x$, so it gives $\bar x$.

If the density is constant, the centre of mass depends only on the shape and is called the **centroid** of $E$.

> **Formula (16) — Moments of inertia about the coordinate axes.**
> $$I_x = \iiint_E (y^2 + z^2)\,\rho(x, y, z)\,dV \qquad I_y = \iiint_E (x^2 + z^2)\,\rho(x, y, z)\,dV \qquad I_z = \iiint_E (x^2 + y^2)\,\rho(x, y, z)\,dV$$
> $I_x$ is the moment of inertia about the $x$-axis, and $y^2 + z^2$ is the squared distance from $(x,y,z)$ to that axis; similarly for $I_y$ and $I_z$. $\rho$ is the density.

Moment of inertia measures resistance to being spun about an axis: mass far from the axis counts quadratically more. That is why a figure skater pulls her arms in to spin faster.

### Charge

If a solid occupying $E$ carries electric charge with density $\sigma(x, y, z)$ (charge per unit volume), the total charge is

$$Q = \iiint_E \sigma(x, y, z)\,dV,$$

where $Q$ is the total charge and $\sigma$ the charge density at $(x,y,z)$. Same pattern: density, times volume element, summed.

### Probability with three random variables

For three continuous random variables $X, Y, Z$, the **joint density function** $f(x,y,z)$ is the function whose triple integral over a region gives the probability of landing there:

$$P\big((X, Y, Z) \in E\big) = \iiint_E f(x, y, z)\,dV.$$

Here $(X, Y, Z)$ is the random point, $E$ any (reasonable) region of space, and $f$ the joint density. In particular, for a box,

$$P(a \le X \le b,\; c \le Y \le d,\; r \le Z \le s) = \int_a^b \int_c^d \int_r^s f(x, y, z)\,dz\,dy\,dx,$$

where $[a,b]$, $[c,d]$, $[r,s]$ are the ranges for $X$, $Y$, $Z$. A joint density must satisfy

$$f(x, y, z) \ge 0 \qquad\text{and}\qquad \int_{-\infty}^{\infty}\int_{-\infty}^{\infty}\int_{-\infty}^{\infty} f(x, y, z)\,dz\,dy\,dx = 1,$$

that is, probabilities are never negative and the total probability is 1.

**Quant connection.** This is the machinery behind every multi-asset pricing or risk computation: the price of a derivative on three assets is (discounted) $\iiint \text{payoff}(x,y,z)\,f(x,y,z)\,dV$, and $P(\text{portfolio loss} > L)$ is a triple integral of the joint density over the region where the loss exceeds $L$. When the variables are independent, $f(x,y,z) = f_X(x)f_Y(y)f_Z(z)$ and, over a box, the triple integral factors into three single integrals (compare the shortcut after Example 1 in Unit 1). Exercises 49–50 are of this kind.

### Example 5 — Centre of mass of a wedge on a parabolic cylinder

Find the centre of mass of a solid of constant density bounded by the parabolic cylinder $x = y^2$ and the planes $x = z$, $z = 0$ and $x = 1$.

*Solution.* The floor is $z = 0$ and the roof is the slanted plane $z = x$. The shadow $D$ on the $xy$-plane is bounded by the parabola $x = y^2$ and the line $x = 1$ (they meet at $y = \pm 1$). So $E$ is type 1 with a type II shadow:

$$E = \{(x, y, z) \mid -1 \le y \le 1,\; y^2 \le x \le 1,\; 0 \le z \le x\}.$$

> **Figure 14 — The solid $E$ and its projection $D$.** Top: the solid between $z = 0$ and the plane $z = x$, bounded on the curved side by the parabolic cylinder $x = y^2$ and at the front by the plane $x = 1$; it rises from the $z$-axis to height 1 along the front edge. Bottom: the shadow $D$ in the $xy$-plane, between the parabola $x = y^2$ and the line $x = 1$.

```plot
{ "type": "3d", "title": "Figure 14 — E: −1 ≤ y ≤ 1, y² ≤ x ≤ 1, 0 ≤ z ≤ x", "width": 480, "height": 380,
  "box": {"x": [0, 1.2], "y": [-1.2, 1.2], "z": [0, 1.2]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "v*v + u*(1 - v*v)", "y": "v", "z": "v*v + u*(1 - v*v)", "u": [0, 1], "v": [-1, 1], "grid": 14, "color": "#5b8fd1"},
    {"x": "v*v", "y": "v", "z": "u*v*v", "u": [0, 1], "v": [-1, 1], "grid": 14, "color": "#a9c4e6"},
    {"x": "1", "y": "v", "z": "u", "u": [0, 1], "v": [-1, 1], "grid": 8, "color": "#8fb3e0"}
  ],
  "points3d": [{"at": [1, 0, 1], "label": "z = x"}] }
```

```plot
{ "title": "Figure 14 (projection) — D: y² ≤ x ≤ 1", "width": 400, "height": 320, "xRange": [-0.3, 1.5], "yRange": [-1.4, 1.4],
  "curves": [{"param": {"x": "t*t", "y": "t"}, "t": [-1.2, 1.2], "label": "x = y²"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#24603a"}],
  "fills": [{"fn": "sqrt(x)", "fn2": "-sqrt(x)", "domain": [0, 1]}],
  "annotations": [{"x": 1.05, "y": 1.2, "text": "x = 1"}, {"x": 0.6, "y": 0.1, "text": "D"}] }
```

Let the constant density be $\rho$.

**Mass.**

$$m = \iiint_E \rho\,dV = \int_{-1}^{1}\int_{y^2}^{1}\int_0^{x} \rho\,dz\,dx\,dy = \rho\int_{-1}^{1}\int_{y^2}^{1} x\,dx\,dy = \rho\int_{-1}^{1}\left[\frac{x^2}{2}\right]_{x=y^2}^{x=1} dy = \frac{\rho}{2}\int_{-1}^{1}(1 - y^4)\,dy.$$

The integrand is even, so double the integral over $[0,1]$:

$$m = \rho\int_0^1 (1 - y^4)\,dy = \rho\left[y - \frac{y^5}{5}\right]_0^1 = \frac{4\rho}{5}.$$

**Symmetry.** Both $E$ and $\rho$ are symmetric under $y \mapsto -y$ (reflection in the $xz$-plane), so the $y$-moment cancels: $M_{xz} = 0$ and $\bar y = 0$. Always look for this before integrating.

**Moment about the $yz$-plane.**

$$M_{yz} = \iiint_E x\rho\,dV = \int_{-1}^{1}\int_{y^2}^{1}\int_0^{x} x\rho\,dz\,dx\,dy = \rho\int_{-1}^{1}\int_{y^2}^{1} x^2\,dx\,dy = \rho\int_{-1}^{1}\left[\frac{x^3}{3}\right]_{x=y^2}^{x=1} dy$$
$$= \frac{2\rho}{3}\int_0^1 (1 - y^6)\,dy = \frac{2\rho}{3}\left[y - \frac{y^7}{7}\right]_0^1 = \frac{4\rho}{7}.$$

**Moment about the $xy$-plane.**

$$M_{xy} = \iiint_E z\rho\,dV = \int_{-1}^{1}\int_{y^2}^{1}\int_0^{x} z\rho\,dz\,dx\,dy = \rho\int_{-1}^{1}\int_{y^2}^{1}\left[\frac{z^2}{2}\right]_{z=0}^{z=x} dx\,dy = \frac{\rho}{2}\int_{-1}^{1}\int_{y^2}^{1} x^2\,dx\,dy$$
$$= \frac{\rho}{3}\int_0^1 (1 - y^6)\,dy = \frac{\rho}{3}\cdot\frac67 = \frac{2\rho}{7}.$$

(Notice we reused the $x^2$ integral from $M_{yz}$; it differs only by the factor $\tfrac12$.)

**Centre of mass.**

$$(\bar x, \bar y, \bar z) = \left(\frac{M_{yz}}{m}, \frac{M_{xz}}{m}, \frac{M_{xy}}{m}\right) = \left(\frac{4\rho/7}{4\rho/5},\; 0,\; \frac{2\rho/7}{4\rho/5}\right) = \left(\frac57,\; 0,\; \frac{5}{14}\right).$$

*Does it make sense?* The solid is fattest and tallest near $x = 1$ (the roof $z = x$ is highest there and the shadow is widest), so $\bar x$ should be past the middle of $[0,1]$; $\tfrac57 \approx 0.71$ is. And $\bar z = \tfrac{5}{14} = \tfrac12\bar x$, which is right since at each point the column runs from $0$ to $x$, whose midpoint is $x/2$. Notice also that $\rho$ cancelled: for constant density the centre of mass is the centroid, a purely geometric point.

---

*End of Unit 2 of Section 15.6. Unit 3 lists Exercises 1–53 and the Discovery Project on volumes of hyperspheres.*
