# Section 13.4 — Tangential and Normal Components; Kepler's Laws

*Covers pp. 842–846 of the book (PDF pp. 870–874). Splitting acceleration into a part along the path and a part toward the bend, formulas for both that use only $\mathbf r'$ and $\mathbf r''$, and Newton's derivation of Kepler's First Law from the calculus of vector functions. Example 7.*

---

## Tangential and normal components of acceleration

Example 1 showed that acceleration is usually not tangent to the path. It is often more useful to break $\mathbf a$ into two perpendicular pieces: one along the unit tangent $\mathbf T$ (the direction of motion) and one along the unit normal $\mathbf N$ (the direction the path is turning).

Write $v = |\mathbf v|$ for the speed. The unit tangent from Section 13.3 is

$$\mathbf T(t) = \frac{\mathbf r'(t)}{|\mathbf r'(t)|} = \frac{\mathbf v(t)}{|\mathbf v(t)|} = \frac{\mathbf v}{v}$$

so velocity factors as *speed times direction*:

$$\mathbf v = v\,\mathbf T$$

Differentiate with the Product Rule (scalar function times vector function):

> **(5)**
> $$\mathbf a = \mathbf v' = v'\,\mathbf T + v\,\mathbf T'$$

The first term is already along $\mathbf T$. For the second, use the curvature formula 13.3.9:

> **(6)**
> $$\kappa = \frac{|\mathbf T'|}{|\mathbf r'|} = \frac{|\mathbf T'|}{v} \qquad\text{so}\qquad |\mathbf T'| = \kappa v$$
> $\kappa$: curvature of the path; $\mathbf T'$: derivative of the unit tangent with respect to $t$; $v = |\mathbf r'|$: speed.

The unit normal was defined in 13.3 as $\mathbf N = \mathbf T'/|\mathbf T'|$, so by (6)

$$\mathbf T' = |\mathbf T'|\,\mathbf N = \kappa v\,\mathbf N$$

and (5) becomes

> **(7)**
> $$\mathbf a = v'\,\mathbf T + \kappa v^2\,\mathbf N$$

Name the coefficients $a_T$ and $a_N$, the **tangential** and **normal components of acceleration**:

$$\mathbf a = a_T\,\mathbf T + a_N\,\mathbf N$$

> **(8) — Tangential and normal components.**
> $$a_T = v' \qquad\text{and}\qquad a_N = \kappa v^2$$
> $v' = dv/dt$: rate of change of speed; $\kappa$: curvature; $v$: speed.

> **Figure 7 — Resolving $\mathbf a$ along $\mathbf T$ and $\mathbf N$.** A curved path; at a point on it the unit tangent $\mathbf T$ (along the path) and the unit normal $\mathbf N$ (toward the concave side); the acceleration $\mathbf a$ between them; dashed projections of $\mathbf a$ onto the two directions, of lengths $a_T$ and $a_N$, completing a rectangle.

```plot
{ "title": "Figure 7 — a = a_T T + a_N N", "width": 440, "height": 320,
  "xRange": [-1.6, 2.2], "yRange": [-0.6, 1.8], "xStep": 1, "yStep": 1,
  "curves": [{"fn": "0.45*x*x", "domain": [-1.5, 1.95], "color": "#1f6fb2", "arrow": true}],
  "arrows": [
    {"from": [0, 0], "to": [0.6, 0], "color": "#333", "label": "T"},
    {"from": [0, 0], "to": [0, 0.6], "color": "#333", "label": "N"},
    {"from": [0, 0], "to": [1.3, 1.1], "color": "#c2185b", "label": "a"},
    {"from": [0, 0], "to": [1.3, 0], "color": "#2a8a3e", "label": "a_T T"},
    {"from": [0, 0], "to": [0, 1.1], "color": "#2a8a3e", "label": "a_N N"}
  ],
  "lines": [],
  "fills": [{"polygon": [[0, 0], [1.3, 0], [1.3, 1.1], [0, 1.1]], "opacity": 0.08}] }
```

What (7) tells you:

- **No $\mathbf B$ term.** However an object moves through space, its acceleration lies in the plane of $\mathbf T$ and $\mathbf N$, the osculating plane. The binormal never appears.
- **$a_T = v'$** measures how fast the *speed* changes. Press the gas and $a_T > 0$; brake and $a_T < 0$; cruise at constant speed and $a_T = 0$ (so then $\mathbf a$ is purely normal, as in Example 4).
- **$a_N = \kappa v^2$** measures how fast the *direction* changes. It is never negative. Think of a car: a sharp bend (big $\kappa$) shoves you sideways into the door, and so does high speed. Because speed enters squared, doubling your speed through the same curve multiplies $a_N$ by $4$. That is why highway curves are banked and signposted with lower limits.

### Formulas that need only $\mathbf r'$ and $\mathbf r''$

Equations (8) need $v'$ and $\kappa$, which can be tedious. Better formulas come from dotting and crossing. Dot $\mathbf v = v\,\mathbf T$ with (7):

$$\mathbf v \cdot \mathbf a = v\mathbf T \cdot (v'\mathbf T + \kappa v^2\mathbf N) = vv'\,\mathbf T\cdot\mathbf T + \kappa v^3\,\mathbf T\cdot\mathbf N = vv'$$

because $\mathbf T\cdot\mathbf T = 1$ (unit vector) and $\mathbf T\cdot\mathbf N = 0$ (perpendicular). Dividing by $v$:

> **(9)**
> $$a_T = v' = \frac{\mathbf v\cdot\mathbf a}{v} = \frac{\mathbf r'(t)\cdot\mathbf r''(t)}{|\mathbf r'(t)|}$$

Geometrically, $a_T$ is the scalar projection of $\mathbf a$ onto $\mathbf v$ (Section 12.3).

For $a_N$, use the curvature formula of Theorem 13.3.10, $\kappa = |\mathbf r'\times\mathbf r''|/|\mathbf r'|^3$:

> **(10)**
> $$a_N = \kappa v^2 = \frac{|\mathbf r'(t)\times\mathbf r''(t)|}{|\mathbf r'(t)|^3}\,|\mathbf r'(t)|^2 = \frac{|\mathbf r'(t)\times\mathbf r''(t)|}{|\mathbf r'(t)|}$$

A useful shortcut, not in the text but immediate from the right angle in Figure 7: $|\mathbf a|^2 = a_T^2 + a_N^2$, so once you have $a_T$ you can get $a_N = \sqrt{|\mathbf a|^2 - a_T^2}$ without a cross product.

### Example 7 — Computing $a_T$ and $a_N$

A particle has position $\mathbf r(t) = \langle t^2, t^2, t^3\rangle$. Find the tangential and normal components of its acceleration.

*Solution.*

$$\mathbf r(t) = t^2\,\mathbf i + t^2\,\mathbf j + t^3\,\mathbf k$$

$$\mathbf r'(t) = 2t\,\mathbf i + 2t\,\mathbf j + 3t^2\,\mathbf k$$

$$\mathbf r''(t) = 2\,\mathbf i + 2\,\mathbf j + 6t\,\mathbf k$$

$$|\mathbf r'(t)| = \sqrt{4t^2 + 4t^2 + 9t^4} = \sqrt{8t^2 + 9t^4}$$

Equation 9: the dot product is $2t\cdot 2 + 2t\cdot 2 + 3t^2\cdot 6t = 8t + 18t^3$, so

$$a_T = \frac{\mathbf r'(t)\cdot\mathbf r''(t)}{|\mathbf r'(t)|} = \frac{8t + 18t^3}{\sqrt{8t^2 + 9t^4}}$$

For Equation 10, the cross product:

$$\mathbf r'(t)\times\mathbf r''(t) = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 2t & 2t & 3t^2 \\ 2 & 2 & 6t \end{vmatrix} = (12t^2 - 6t^2)\,\mathbf i - (12t^2 - 6t^2)\,\mathbf j + (4t - 4t)\,\mathbf k = 6t^2\,\mathbf i - 6t^2\,\mathbf j$$

whose length is $\sqrt{36t^4 + 36t^4} = 6\sqrt2\,t^2$. Hence

$$a_N = \frac{|\mathbf r'(t)\times\mathbf r''(t)|}{|\mathbf r'(t)|} = \frac{6\sqrt2\,t^2}{\sqrt{8t^2 + 9t^4}}$$

Check with the shortcut: $|\mathbf a|^2 = 4 + 4 + 36t^2 = 8 + 36t^2$, and multiplying out,

$$a_T^2 + a_N^2 = \frac{(8t + 18t^3)^2 + 72t^4}{8t^2 + 9t^4} = \frac{64t^2 + 360t^4 + 324t^6}{8t^2 + 9t^4} = \frac{t^2(8 + 9t^2)(8 + 36t^2)}{t^2(8 + 9t^2)} = 8 + 36t^2$$

It matches.

## Kepler's Laws of Planetary Motion

Here is the payoff of the whole chapter: deriving a law of nature from vector calculus. Kepler (1571–1630), working for about twenty years from Tycho Brahe's observations, found three empirical laws:

> **Kepler's Laws.**
> 1. A planet moves around the sun in an elliptical orbit, with the sun at one focus.
> 2. The segment from the sun to the planet sweeps out equal areas in equal times.
> 3. The square of a planet's orbital period is proportional to the cube of the length of the major axis of its orbit.

Newton's *Principia Mathematica* (1687) showed that all three follow from his Second Law of Motion and his Law of Universal Gravitation. Stewart proves the First Law here; the Second and Third are the Applied Project that follows the exercises.

**Setting up.** The sun's pull dwarfs every other influence, so keep only the sun and one planet. Put the sun at the origin and let $\mathbf r = \mathbf r(t)$ be the planet's position (it could equally be the moon around the earth, a satellite, or a comet around a star). Then $\mathbf v = \mathbf r'$ and $\mathbf a = \mathbf r''$. Newton supplies:

> **Newton's laws used.**
> $$\text{Second Law: } \mathbf F = m\mathbf a \qquad\qquad \text{Law of Gravitation: } \mathbf F = -\frac{GMm}{r^3}\,\mathbf r = -\frac{GMm}{r^2}\,\mathbf u$$
> $\mathbf F$: gravitational force on the planet; $m$, $M$: masses of planet and sun; $G$: the gravitational constant; $r = |\mathbf r|$: distance from the sun; $\mathbf u = (1/r)\mathbf r$: unit vector pointing from the sun toward the planet.

The minus sign says gravity pulls the planet back toward the sun; $1/r^2$ is the inverse-square law.

**Step 1: the orbit lies in a plane.** Equate the two expressions for $\mathbf F$ and cancel $m$:

$$\mathbf a = -\frac{GM}{r^3}\,\mathbf r$$

So $\mathbf a$ is parallel to $\mathbf r$, and therefore $\mathbf r\times\mathbf a = \mathbf 0$. By the product rule for cross products (Formula 5 of Theorem 13.2.3),

$$\frac{d}{dt}(\mathbf r\times\mathbf v) = \mathbf r'\times\mathbf v + \mathbf r\times\mathbf v' = \mathbf v\times\mathbf v + \mathbf r\times\mathbf a = \mathbf 0 + \mathbf 0 = \mathbf 0$$

Hence

$$\mathbf r\times\mathbf v = \mathbf h$$

for a constant vector $\mathbf h$. Assume $\mathbf h \ne \mathbf 0$ (otherwise $\mathbf r$ and $\mathbf v$ are parallel and the planet falls straight into the sun). Since $\mathbf r\times\mathbf v$ is perpendicular to $\mathbf r$, every position $\mathbf r(t)$ is perpendicular to the fixed vector $\mathbf h$: the planet stays in the plane through the origin normal to $\mathbf h$. (Physically, $\mathbf h$ is angular momentum per unit mass; compare Exercise 40.)

**Step 2: rewrite $\mathbf h$ using $\mathbf u$.** With $\mathbf r = r\mathbf u$, the Product Rule gives $\mathbf r' = r'\mathbf u + r\mathbf u'$, so

$$\mathbf h = \mathbf r\times\mathbf v = \mathbf r\times\mathbf r' = r\mathbf u\times(r\mathbf u)' = r\mathbf u\times(r\mathbf u' + r'\mathbf u) = r^2(\mathbf u\times\mathbf u') + rr'(\mathbf u\times\mathbf u) = r^2(\mathbf u\times\mathbf u')$$

since $\mathbf u\times\mathbf u = \mathbf 0$.

**Step 3: an integrable identity.** Then

$$\mathbf a\times\mathbf h = \frac{-GM}{r^2}\,\mathbf u\times(r^2\,\mathbf u\times\mathbf u') = -GM\,\mathbf u\times(\mathbf u\times\mathbf u') = -GM\big[(\mathbf u\cdot\mathbf u')\mathbf u - (\mathbf u\cdot\mathbf u)\mathbf u'\big]$$

by the triple-product expansion (Theorem 12.4.8, Property 6: $\mathbf a\times(\mathbf b\times\mathbf c) = (\mathbf a\cdot\mathbf c)\mathbf b - (\mathbf a\cdot\mathbf b)\mathbf c$). Now $\mathbf u\cdot\mathbf u = |\mathbf u|^2 = 1$, and because $|\mathbf u(t)| = 1$ is constant, Example 4 of Section 13.2 gives $\mathbf u\cdot\mathbf u' = 0$. So

$$\mathbf a\times\mathbf h = GM\,\mathbf u'$$

and, since $\mathbf h$ is constant,

$$(\mathbf v\times\mathbf h)' = \mathbf v'\times\mathbf h = \mathbf a\times\mathbf h = GM\,\mathbf u'$$

Integrate both sides:

> **(11)**
> $$\mathbf v\times\mathbf h = GM\,\mathbf u + \mathbf c$$
> where $\mathbf c$ is a constant vector of integration.

**Step 4: choose good axes.** Point $\mathbf k$ along $\mathbf h$; then the planet moves in the $xy$-plane. Both $\mathbf v\times\mathbf h$ and $\mathbf u$ are perpendicular to $\mathbf h$, so by (11) so is $\mathbf c$: it lies in the $xy$-plane too. Choose the $x$-axis so that $\mathbf i$ points along $\mathbf c$ (Figure 8).

> **Figure 8 — Coordinates for Kepler's First Law.** The vector $\mathbf h$ along the positive $z$-axis; $\mathbf c$ along the positive $x$-axis; the planet's orbit in the $xy$-plane, with the position vector $\mathbf r$ at angle $\theta$ from $\mathbf c$, the unit vector $\mathbf u$ along $\mathbf r$, and the velocity $\mathbf v$ tangent to the orbit.

```plot
{ "type": "3d", "title": "Figure 8 — h along k, c along i, orbit in the xy-plane", "width": 480, "height": 380,
  "box": {"x": [-2.2, 1.2], "y": [-1.5, 1.5], "z": [0, 1.6]},
  "curves3d": [{"x": "cos(t)/(1 + 0.5*cos(t))", "y": "sin(t)/(1 + 0.5*cos(t))", "z": "0", "t": [0, 6.2832], "color": "#c2185b"}],
  "vectors3d": [
    {"from": [0, 0, 0], "to": [0, 0, 1.4], "label": "h", "color": "#333"},
    {"from": [0, 0, 0], "to": [0.9, 0, 0], "label": "c", "color": "#333"},
    {"from": [0, 0, 0], "to": [0.4, 0.8, 0], "label": "r", "color": "#1f6fb2"},
    {"from": [0.4, 0.8, 0], "to": [0.6475, 1.2950, 0], "label": "u", "color": "#2a8a3e"},
    {"from": [0.4, 0.8, 0], "to": [-0.25, 1.15, 0], "label": "v", "color": "#1f6fb2"}
  ],
  "points3d": [{"at": [0, 0, 0], "label": "sun"}] }
```

Then $(r, \theta)$, with $\theta$ the angle from $\mathbf c$ to $\mathbf r$, are polar coordinates of the planet.

**Step 5: get a polar equation.** Dot (11) with $\mathbf r$:

$$\mathbf r\cdot(\mathbf v\times\mathbf h) = \mathbf r\cdot(GM\,\mathbf u + \mathbf c) = GM\,\mathbf r\cdot\mathbf u + \mathbf r\cdot\mathbf c = GMr\,\mathbf u\cdot\mathbf u + |\mathbf r||\mathbf c|\cos\theta = GMr + rc\cos\theta$$

where $c = |\mathbf c|$. Solving for $r$:

$$r = \frac{\mathbf r\cdot(\mathbf v\times\mathbf h)}{GM + c\cos\theta} = \frac{1}{GM}\,\frac{\mathbf r\cdot(\mathbf v\times\mathbf h)}{1 + e\cos\theta}, \qquad e = \frac{c}{GM}$$

The numerator simplifies by the cyclic property of the triple product ($\mathbf a\cdot(\mathbf b\times\mathbf c) = (\mathbf a\times\mathbf b)\cdot\mathbf c$):

$$\mathbf r\cdot(\mathbf v\times\mathbf h) = (\mathbf r\times\mathbf v)\cdot\mathbf h = \mathbf h\cdot\mathbf h = |\mathbf h|^2 = h^2$$

with $h = |\mathbf h|$. So

$$r = \frac{h^2/(GM)}{1 + e\cos\theta} = \frac{eh^2/c}{1 + e\cos\theta}$$

and writing $d = h^2/c$,

> **(12)**
> $$r = \frac{ed}{1 + e\cos\theta}$$
> $r$: sun–planet distance; $\theta$: polar angle measured from $\mathbf c$; $e = c/(GM)$: eccentricity; $d = h^2/c$: distance from the focus to the directrix.

By Theorem 10.6.6, (12) is the polar equation of a conic with a focus at the origin and eccentricity $e$. A planet's orbit is a closed curve, so the conic must be an ellipse ($0 \le e < 1$), with the sun at a focus. That is Kepler's First Law. (Comets on non-returning paths correspond to $e \ge 1$: parabolas and hyperbolas, from the same equation.)

The Second and Third Laws are left to the Applied Project on p. 848. The moral Stewart draws, and it is worth keeping: the derivatives, cross products and curvature of this chapter are exactly the language in which laws of nature are written.

---

*End of Unit 2 of Section 13.4. Unit 3 covers the exercises (1–42).*
