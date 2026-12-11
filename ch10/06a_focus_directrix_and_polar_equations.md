# Section 10.6 — Conic Sections in Polar Coordinates

*Covers pp. 662–665 of the book (PDF pp. 690–693). This unit gives the single focus–directrix description of all three conics, proves it, turns it into the polar equations of Theorem 6, and works Examples 1–4 (including rotating a conic).*

---

## One definition for all three conics

In Section 10.5 the three conics were defined in three different ways: the parabola by a focus and a directrix, the ellipse and hyperbola by two foci. That is fine for recognising equations, but it hides the fact that they are one family. This section repairs that. A single number, the **eccentricity** $e$, will slide you continuously from ellipse ($e<1$) through parabola ($e=1$) to hyperbola ($e>1$).

The second payoff is practical. If you put the focus at the origin, every conic has a remarkably short polar equation. That is exactly the set-up of orbital mechanics: the sun sits at a focus of each planet's orbit (Kepler's First Law, in Unit 2), so polar coordinates centred on the sun are the natural language for planets, satellites and comets.

> **Theorem 1.** Let $F$ be a fixed point (the **focus**) and $l$ a fixed line (the **directrix**) in a plane, and let $e$ be a fixed positive number (the **eccentricity**). The set of all points $P$ in the plane with
> $$\frac{|PF|}{|Pl|} = e$$
> is a conic section. Here $|PF|$ is the distance from $P$ to the focus and $|Pl|$ is the distance from $P$ to the directrix, so the condition says the ratio of those two distances is the constant $e$. The conic is
> (a) an ellipse if $e < 1$, (b) a parabola if $e = 1$, (c) a hyperbola if $e > 1$.

Read the ratio as a tug-of-war. With $e<1$, a point must be *closer* to the focus than to the line, so the curve wraps around the focus and closes up: an ellipse. With $e>1$, a point is allowed to be farther from the focus than from the line, the curve escapes to infinity on both sides of the directrix, and you get the two branches of a hyperbola. The parabola is the knife-edge case $e = 1$ in between.

### Proof of Theorem 1

*Case $e = 1$.* Then $|PF| = |Pl|$, which is word for word the definition of a parabola from Section 10.5. Nothing to prove.

*General case.* Choose coordinates to make life easy: put the focus $F$ at the origin and let the directrix be the vertical line $x = d$, a distance $d>0$ to the right of $F$, so it is perpendicular to the polar axis. Give $P$ polar coordinates $(r, \theta)$. From Figure 1, the distance from $P$ to the focus is just $r$, and the horizontal distance from $P$ to the line $x=d$ is $d$ minus the $x$-coordinate $r\cos\theta$ of $P$:
$$|PF| = r \qquad |Pl| = d - r\cos\theta$$

> **Figure 1 — Focus at the origin, directrix x = d.** A point $P$ on a conic (drawn here as an ellipse) is joined to the focus $F$ at the origin by a segment of length $r$ making angle $\theta$ with the polar axis. The vertical directrix $l$ is the line $x = d$; the horizontal segment from $P$ to $l$ has length $d - r\cos\theta$, because $P$'s $x$-coordinate is $r\cos\theta$.

```plot
{ "title": "Figure 1 — |PF| = r and |Pl| = d − r cos θ (drawn with e = 1/2, d = 4)", "width": 500, "height": 320,
  "xRange": [-6, 5.5], "yRange": [-3.5, 3.5], "xStep": 1, "yStep": 1,
  "curves": [{"polar": "2/(1 + 0.5*cos(t))", "t": [0, 6.2832], "color": "#b04a2f", "label": "conic"}],
  "lines": [{"type": "vertical", "x": 4, "color": "#1f6fb2", "dash": "6 4"}],
  "arrows": [{"from": [0, 0], "to": [0.8, 1.386], "color": "#333", "label": "r"},
             {"from": [0.8, 1.386], "to": [4, 1.386], "color": "#1f6fb2", "label": "d − r cos θ"}],
  "points": [{"x": 0, "y": 0, "label": "F"}, {"x": 0.8, "y": 1.386, "label": "P"}],
  "annotations": [{"x": 4.15, "y": -2.5, "text": "l: x = d", "color": "#1f6fb2"}, {"x": 0.35, "y": 0.2, "text": "θ"}] }
```

So the condition $|PF|/|Pl| = e$, written as $|PF| = e|Pl|$, becomes

> **(2)** $$r = e(d - r\cos\theta)$$

Squaring and converting to rectangular coordinates ($r^2 = x^2 + y^2$, $r\cos\theta = x$):
$$x^2 + y^2 = e^2(d - x)^2 = e^2(d^2 - 2dx + x^2)$$
Collect the $x^2$ terms:
$$(1 - e^2)x^2 + 2de^2x + y^2 = e^2d^2$$
Now divide by $1-e^2$ (allowed because $e\neq1$ here) and complete the square in $x$. Half the coefficient of $x$ is $\dfrac{e^2d}{1-e^2}$, and adding its square to both sides gives, after simplifying the right side $\dfrac{e^2d^2}{1-e^2} + \dfrac{e^4d^2}{(1-e^2)^2} = \dfrac{e^2d^2}{(1-e^2)^2}$,

> **(3)** $$\left(x + \frac{e^2d}{1 - e^2}\right)^2 + \frac{y^2}{1 - e^2} = \frac{e^2d^2}{(1 - e^2)^2}$$

*If $e < 1$:* both denominators on the left are positive, so (3) is an ellipse, of the form $\dfrac{(x-h)^2}{a^2} + \dfrac{y^2}{b^2} = 1$ with centre $(h, 0)$, semimajor axis $a$ and semiminor axis $b$, where

> **(4)** $$h = -\frac{e^2d}{1 - e^2} \qquad a^2 = \frac{e^2d^2}{(1 - e^2)^2} \qquad b^2 = \frac{e^2d^2}{1 - e^2}$$

In Section 10.5 the foci of an ellipse sit a distance $c$ from the centre, where

> **(5)** $$c^2 = a^2 - b^2 = \frac{e^4d^2}{(1 - e^2)^2}$$

(the subtraction is $\frac{e^2d^2}{(1-e^2)^2}\left[1 - (1-e^2)\right]$). Hence $c = \dfrac{e^2d}{1-e^2} = -h$. Since the centre is at $x = h$, the point $h + c = 0$ is a focus: the "focus" of Theorem 1 really is one of the two foci of Section 10.5, so the new definition agrees with the old one. Dividing $c$ by $a = \dfrac{ed}{1-e^2}$ also gives a clean formula for the eccentricity:
$$e = \frac{c}{a}$$
where $c$ is the centre-to-focus distance and $a$ the semimajor axis. This is the formula to remember: $e$ measures how far the focus is pushed off the centre, as a fraction of the semimajor axis. $e = 0$ would put the focus at the centre (a circle); $e$ near $1$ shoves it almost to the vertex (a long thin ellipse).

*If $e > 1$:* then $1 - e^2 < 0$, the $y^2$ term in (3) has a negative coefficient, and (3) is a hyperbola. Rewriting it as $\dfrac{(x-h)^2}{a^2} - \dfrac{y^2}{b^2} = 1$, the same computation now gives
$$e = \frac{c}{a} \qquad\text{where } c^2 = a^2 + b^2$$
with $a$ the centre-to-vertex distance, $b$ the conjugate semi-axis and $c$ the centre-to-focus distance. $\blacksquare$

**Common trap.** The eccentricity is *not* the same thing as "how wide" the curve is in absolute terms; it is a shape number, independent of scale. Two ellipses with the same $e$ are similar figures, just as all circles ($e=0$) and all parabolas ($e=1$) are similar to one another.

---

## The polar equations

Solve equation (2) for $r$: $r + er\cos\theta = ed$, so the conic of Figure 1 is
$$r = \frac{ed}{1 + e\cos\theta}$$
Here $e$ is the eccentricity, $d>0$ the distance from the focus (the pole) to the directrix, and $(r,\theta)$ the polar coordinates of a point on the conic.

Moving the directrix to the other side ($x = -d$) or turning it horizontal ($y = \pm d$) only changes the trigonometric function and the sign in the denominator. Exercises 21–23 ask you to verify each case; the derivation is identical to the one above.

> **Figure 2 — Polar equations of conics.** Four panels, each with the focus $F$ at the origin and a dashed directrix: (a) $r = \dfrac{ed}{1 + e\cos\theta}$, directrix $x = d$ to the right; (b) $r = \dfrac{ed}{1 - e\cos\theta}$, directrix $x = -d$ to the left; (c) $r = \dfrac{ed}{1 + e\sin\theta}$, directrix $y = d$ above; (d) $r = \dfrac{ed}{1 - e\sin\theta}$, directrix $y = -d$ below. Each panel shows a parabola-like curve opening away from its directrix. Below they are drawn as parabolas ($e = 1$, $d = 2$).

```plot
{ "title": "Figure 2(a) — r = ed/(1 + e cos θ), directrix x = d", "width": 300, "height": 260,
  "xRange": [-5, 3], "yRange": [-4.5, 4.5], "xStep": 1, "yStep": 1,
  "curves": [{"polar": "2/(1 + cos(t))", "t": [-2.4, 2.4], "color": "#b04a2f"}],
  "lines": [{"type": "vertical", "x": 2, "color": "#1f6fb2", "dash": "6 4"}],
  "points": [{"x": 0, "y": 0, "label": "F"}],
  "annotations": [{"x": 2.1, "y": 3.8, "text": "x = d", "color": "#1f6fb2"}] }
```

```plot
{ "title": "Figure 2(b) — r = ed/(1 − e cos θ), directrix x = −d", "width": 300, "height": 260,
  "xRange": [-3, 5], "yRange": [-4.5, 4.5], "xStep": 1, "yStep": 1,
  "curves": [{"polar": "2/(1 - cos(t))", "t": [0.75, 5.53], "color": "#b04a2f"}],
  "lines": [{"type": "vertical", "x": -2, "color": "#1f6fb2", "dash": "6 4"}],
  "points": [{"x": 0, "y": 0, "label": "F"}],
  "annotations": [{"x": -2.9, "y": 3.8, "text": "x = −d", "color": "#1f6fb2"}] }
```

```plot
{ "title": "Figure 2(c) — r = ed/(1 + e sin θ), directrix y = d", "width": 300, "height": 260,
  "xRange": [-4.5, 4.5], "yRange": [-5, 3], "xStep": 1, "yStep": 1,
  "curves": [{"polar": "2/(1 + sin(t))", "t": [-0.83, 3.97], "color": "#b04a2f"}],
  "lines": [{"type": "horizontal", "y": 2, "color": "#1f6fb2", "dash": "6 4"}],
  "points": [{"x": 0, "y": 0, "label": "F"}],
  "annotations": [{"x": 2.6, "y": 2.3, "text": "y = d", "color": "#1f6fb2"}] }
```

```plot
{ "title": "Figure 2(d) — r = ed/(1 − e sin θ), directrix y = −d", "width": 300, "height": 260,
  "xRange": [-4.5, 4.5], "yRange": [-3, 5], "xStep": 1, "yStep": 1,
  "curves": [{"polar": "2/(1 - sin(t))", "t": [2.31, 7.11], "color": "#b04a2f"}],
  "lines": [{"type": "horizontal", "y": -2, "color": "#1f6fb2", "dash": "6 4"}],
  "points": [{"x": 0, "y": 0, "label": "F"}],
  "annotations": [{"x": 2.4, "y": -2.6, "text": "y = −d", "color": "#1f6fb2"}] }
```

> **Theorem 6.** A polar equation of the form
> $$r = \frac{ed}{1 \pm e\cos\theta} \qquad\text{or}\qquad r = \frac{ed}{1 \pm e\sin\theta}$$
> represents a conic section with eccentricity $e$ (and focus at the origin, directrix at distance $d$). The conic is an ellipse if $e < 1$, a parabola if $e = 1$, or a hyperbola if $e > 1$.

**How to read the four forms quickly.**
- $\cos\theta$ means a vertical directrix ($x = \pm d$); $\sin\theta$ means a horizontal one ($y = \pm d$).
- The sign tells you which side: $+$ puts the directrix on the positive side ($x = d$ or $y = d$), $-$ on the negative side.
- The denominator must start with **1** before you read off $e$. If it starts with any other number, divide top and bottom by it first; this is the single most common source of wrong answers in this section (Examples 2 and 3).
- The conic always "hugs" the focus and bends away from the directrix.

### Example 1 — A parabola from its directrix

Find a polar equation for a parabola that has its focus at the origin and whose directrix is the line $y = -6$.

*Solution.* A parabola has $e = 1$. The directrix is horizontal and below the focus, at distance $d = 6$, which is case (d) of Figure 2: the form $r = \dfrac{ed}{1 - e\sin\theta}$. Substituting $e = 1$, $d = 6$:
$$r = \frac{6}{1 - \sin\theta}$$
Check: at $\theta = 3\pi/2$ (straight down, towards the directrix) $r = 6/2 = 3$, the vertex halfway between focus and directrix, as it must be for a parabola.

### Example 2 — Reading off a conic and sketching it

A conic is given by the polar equation
$$r = \frac{10}{3 - 2\cos\theta}$$
Find the eccentricity, identify the conic, locate the directrix, and sketch the conic.

*Solution.* The denominator starts with 3, not 1, so divide numerator and denominator by 3:
$$r = \frac{\tfrac{10}{3}}{1 - \tfrac{2}{3}\cos\theta}$$
By Theorem 6 this is an ellipse with $e = \tfrac{2}{3}$. Matching numerators, $ed = \tfrac{10}{3}$, so
$$d = \frac{10/3}{e} = \frac{10/3}{2/3} = 5$$
The form is $1 - e\cos\theta$, so (Figure 2(b)) the directrix is vertical and on the left: $x = -5$.

For the sketch, find the vertices, which lie on the axis through the focus. At $\theta = 0$, $r = 10/(3-2) = 10$; at $\theta = \pi$, $r = 10/(3+2) = 2$. So the vertices are $(10, 0)$ and $(2, \pi)$ in polar coordinates, i.e. the Cartesian points $(10, 0)$ and $(-2, 0)$. The major axis is $2a = 12$, so $a = 6$ and the centre is at $x = 4$; as a check, $c = ea = 4$, which puts a focus at $x = 4 - 4 = 0$, the origin.

> **Figure 3 — The ellipse r = 10/(3 − 2 cos θ).** An ellipse with its left focus at the origin, vertices at $(10, 0)$ and $(2, \pi) = (-2, 0)$, and the vertical directrix $x = -5$ drawn to its left.

```plot
{ "title": "Figure 3 — r = 10/(3 − 2 cos θ)", "width": 520, "height": 320,
  "xRange": [-7, 12], "yRange": [-6.5, 6.5], "xStep": 1, "yStep": 1,
  "curves": [{"polar": "10/(3 - 2*cos(t))", "t": [0, 6.2832], "color": "#b04a2f", "label": "ellipse"}],
  "lines": [{"type": "vertical", "x": -5, "color": "#1f6fb2", "dash": "6 4"}],
  "points": [{"x": 0, "y": 0, "label": "focus"}, {"x": 10, "y": 0, "label": "(10, 0)"}, {"x": -2, "y": 0, "label": "(2, π)"}],
  "annotations": [{"x": -6.9, "y": 5.5, "text": "x = −5 (directrix)", "color": "#1f6fb2"}] }
```

### Example 3 — Sketching a hyperbola

Sketch the conic $r = \dfrac{12}{2 + 4\sin\theta}$.

*Solution.* Divide top and bottom by 2 so the denominator starts with 1:
$$r = \frac{6}{1 + 2\sin\theta}$$
So $e = 2 > 1$: a hyperbola. Since $ed = 6$, $d = 3$, and the form $1 + e\sin\theta$ puts the directrix above the focus: $y = 3$.

*Vertices.* They lie on the axis through the focus perpendicular to the directrix, i.e. on the $y$-axis, so take $\theta = \pi/2$ and $3\pi/2$. At $\theta = \pi/2$, $r = 6/3 = 2$, giving $(2, \pi/2)$. At $\theta = 3\pi/2$, $r = 6/(1-2) = -6$, giving $(-6, 3\pi/2)$; a negative $r$ means "go the opposite way", so this is the same point as $(6, \pi/2)$. Both vertices are on the positive $y$-axis, at heights 2 and 6. That is typical of hyperbolas in polar form: one branch is traced with $r>0$, the other with $r<0$.

*$x$-intercepts.* At $\theta = 0$ and $\theta = \pi$, $\sin\theta = 0$ and $r = 6$, giving $(6, 0)$ and $(6, \pi)$, i.e. the points $(\pm 6, 0)$.

*Asymptotes.* $r \to \pm\infty$ when $1 + 2\sin\theta \to 0^+$ or $0^-$, i.e. when $\sin\theta = -\tfrac12$. That happens at $\theta = 7\pi/6$ and $\theta = 11\pi/6$, so the asymptotes are parallel to those two rays. (They pass through the centre $(0,4)$, the midpoint of the vertices, so they are the lines $y = 4 \pm x/\sqrt3$.)

> **Figure 4 — The hyperbola r = 12/(2 + 4 sin θ).** Two branches opening up and down, symmetric about the $y$-axis. The lower branch passes through $(6, \pi) = (-6, 0)$, the vertex $(2, \pi/2) = (0, 2)$ and $(6, 0)$, wrapping around the focus at the origin; the upper branch has its vertex at $(6, \pi/2) = (0, 6)$. The horizontal directrix $y = 3$ lies between the branches. Dashed lines are the asymptotes.

```plot
{ "title": "Figure 4 — r = 12/(2 + 4 sin θ)", "width": 520, "height": 360,
  "xRange": [-12, 12], "yRange": [-6, 14], "xStep": 2, "yStep": 2,
  "curves": [{"polar": "12/(2 + 4*sin(t))", "t": [-0.42, 3.56], "color": "#b04a2f"},
             {"polar": "12/(2 + 4*sin(t))", "t": [3.77, 5.655], "color": "#b04a2f"},
             {"fn": "4 + x/sqrt(3)", "color": "#888", "width": 1},
             {"fn": "4 - x/sqrt(3)", "color": "#888", "width": 1}],
  "lines": [{"type": "horizontal", "y": 3, "color": "#1f6fb2", "dash": "6 4"}],
  "points": [{"x": 0, "y": 0, "label": "focus"}, {"x": 0, "y": 2, "label": "(2, π/2)"}, {"x": 0, "y": 6, "label": "(6, π/2)"},
             {"x": 6, "y": 0, "label": "(6, 0)"}, {"x": -6, "y": 0, "label": "(6, π)"}],
  "annotations": [{"x": 6.5, "y": 3.4, "text": "y = 3 (directrix)", "color": "#1f6fb2"}] }
```

---

## Rotating a conic

Rotation is where polar equations beat Cartesian ones by a mile. In Cartesian coordinates a rotated conic picks up an $xy$ term and becomes messy. In polar coordinates you use the fact (Exercise 77 in Section 10.3) that

> the graph of $r = f(\theta - \alpha)$ is the graph of $r = f(\theta)$ rotated counterclockwise about the origin through the angle $\alpha$.

The reason: the point that used to sit at angle $\theta$ is now produced at angle $\theta + \alpha$. Note the minus sign: to rotate *counterclockwise* by $\alpha$, you *subtract* $\alpha$ from $\theta$.

### Example 4 — Rotating the ellipse of Example 2

If the ellipse of Example 2 is rotated through an angle $\pi/4$ about the origin, find a polar equation and graph the resulting ellipse.

*Solution.* Replace $\theta$ by $\theta - \pi/4$ in the equation of Example 2:
$$r = \frac{10}{3 - 2\cos(\theta - \pi/4)}$$
The graph is the original ellipse turned $45^\circ$ counterclockwise. Since the rotation is about the origin, and the origin is the ellipse's left focus, the ellipse pivots about that focus: the far vertex $(10, 0)$ moves to $(10, \pi/4) \approx (7.07, 7.07)$.

> **Figure 5 — Rotating an ellipse.** The ellipse $r = 10/(3 - 2\cos\theta)$ from Example 2 and its image $r = 10/(3 - 2\cos(\theta - \pi/4))$, rotated $\pi/4$ counterclockwise about the origin (its left focus). Viewing window about $[-5, 15]$ by $[-6, 11]$.

```plot
{ "title": "Figure 5 — r = 10/(3 − 2 cos θ) and r = 10/(3 − 2 cos(θ − π/4))", "width": 500, "height": 400,
  "xRange": [-5, 15], "yRange": [-6, 11], "xStep": 5, "yStep": 5,
  "curves": [{"polar": "10/(3 - 2*cos(t))", "t": [0, 6.2832], "color": "#1f6fb2", "label": "original"},
             {"polar": "10/(3 - 2*cos(t - PI/4))", "t": [0, 6.2832], "color": "#b04a2f", "label": "rotated by π/4"}],
  "points": [{"x": 0, "y": 0, "label": "focus"}],
  "annotations": [{"x": 8.5, "y": -2, "text": "r = 10/(3 − 2 cos θ)", "color": "#1f6fb2"},
                  {"x": 1.5, "y": 9.5, "text": "r = 10/(3 − 2 cos(θ − π/4))", "color": "#b04a2f"}] }
```

**Where this goes next.** The trick "replace $\theta$ by $\theta - \alpha$" is the polar version of the shift $x \to x - h$ for graphs of functions. In applications it is how you describe an orbit whose perihelion does not lie on the positive $x$-axis: the angle $\alpha$ (the *argument of perihelion* in astronomy) just appears inside the cosine.

---

*End of Unit 1 of Section 10.6. Unit 2 covers the effect of the eccentricity, Kepler's Laws, and the orbit equation in terms of $a$ and $e$ (Example 5).*
