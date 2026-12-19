# Section 10.6 — Eccentricity and Kepler's Laws

*Covers pp. 666–667 of the book (PDF pp. 694–695). This unit shows how the eccentricity controls the shape of a conic, states Kepler's three laws, rewrites the polar equation of an ellipse in terms of its semimajor axis, and finds perihelion and aphelion distances. Example 5.*

---

## The effect of the eccentricity

Theorem 6 says the whole family $r = \dfrac{ed}{1 + e\cos\theta}$ (with $e$ the eccentricity and $d$ the focus-to-directrix distance) is one continuous family. Figure 6 shows what happens as you turn the single dial $e$:

- $e$ close to $0$: the ellipse is almost a circle. (Recall $e = c/a$, where $c$ is the centre-to-focus distance and $a$ the semimajor axis; small $e$ means the focus is almost at the centre.)
- $e \to 1^-$: the ellipse stretches into a long cigar, because $b/a = \sqrt{1-e^2}$ (with $b$ the semiminor axis) shrinks to $0$.
- $e = 1$: the far end of the ellipse has run off to infinity, and what remains is a parabola.
- $e > 1$: two branches, a hyperbola; as $e$ grows the branches open wider and flatten towards straight lines.

> **Figure 6 — Conics for various eccentricities.** Computer-drawn conics, each scaled to a similar size: ellipses for $e = 0.1, 0.5, 0.68, 0.86, 0.96$ (from nearly round to long and thin), then a parabola for $e = 1$ and hyperbolas for $e = 1.1, 1.4, 4$ (branches opening ever wider, the $e = 4$ pair almost a pair of crossing lines). Below, the first plot draws the five ellipses with the same semimajor axis $a = 1$ side by side; the second draws the conics $r = e/(1 + e\cos\theta)$ ($d = 1$, focus at the origin) for $e = 1, 1.1, 1.4, 4$.

```plot
{ "title": "Figure 6 (ellipses) — a = 1, e = 0.1, 0.5, 0.68, 0.86, 0.96", "width": 620, "height": 200,
  "xRange": [-1.2, 11.2], "yRange": [-1.3, 1.3], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "cos(t)", "y": "sqrt(1 - 0.01)*sin(t)"}, "t": [0, 6.2832], "color": "#c2185b"},
             {"param": {"x": "2.5 + cos(t)", "y": "sqrt(1 - 0.25)*sin(t)"}, "t": [0, 6.2832], "color": "#c2185b"},
             {"param": {"x": "5 + cos(t)", "y": "sqrt(1 - 0.4624)*sin(t)"}, "t": [0, 6.2832], "color": "#c2185b"},
             {"param": {"x": "7.5 + cos(t)", "y": "sqrt(1 - 0.7396)*sin(t)"}, "t": [0, 6.2832], "color": "#c2185b"},
             {"param": {"x": "10 + cos(t)", "y": "sqrt(1 - 0.9216)*sin(t)"}, "t": [0, 6.2832], "color": "#c2185b"}],
  "annotations": [{"x": -0.3, "y": -1.15, "text": "e = 0.1"}, {"x": 2.2, "y": -1.15, "text": "e = 0.5"},
                  {"x": 4.6, "y": -1.15, "text": "e = 0.68"}, {"x": 7.1, "y": -1.15, "text": "e = 0.86"},
                  {"x": 9.6, "y": -1.15, "text": "e = 0.96"}] }
```

```plot
{ "title": "Figure 6 (e ≥ 1) — r = e/(1 + e cos θ) for e = 1, 1.1, 1.4, 4", "width": 520, "height": 380,
  "xRange": [-5, 4.5], "yRange": [-4, 4], "xStep": 1, "yStep": 1,
  "curves": [{"polar": "1/(1 + cos(t))", "t": [-2.6, 2.6], "color": "#1f6fb2", "label": "e = 1"},
             {"polar": "1.1/(1 + 1.1*cos(t))", "t": [-2.55, 2.55], "color": "#2e7d32", "label": "e = 1.1"},
             {"polar": "1.1/(1 + 1.1*cos(t))", "t": [2.86, 3.42], "color": "#2e7d32"},
             {"polar": "1.4/(1 + 1.4*cos(t))", "t": [-2.2, 2.2], "color": "#ef6c00", "label": "e = 1.4"},
             {"polar": "1.4/(1 + 1.4*cos(t))", "t": [2.53, 3.75], "color": "#ef6c00"},
             {"polar": "4/(1 + 4*cos(t))", "t": [-1.68, 1.68], "color": "#24603a", "label": "e = 4"},
             {"polar": "4/(1 + 4*cos(t))", "t": [1.97, 4.31], "color": "#24603a"}],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "6 4"}],
  "points": [{"x": 0, "y": 0, "label": "focus"}],
  "annotations": [{"x": 1.05, "y": 3.6, "text": "directrix x = 1", "color": "#888"}] }
```

In the second plot all four curves share the focus (origin) and the directrix $x = 1$. The vertex nearest the focus is at $x = \dfrac{e}{1+e}$, which creeps towards the directrix as $e$ grows, while the second branch (traced with $r<0$, on the far side of the directrix) moves in from infinity: its vertex is at $x = \dfrac{e}{e-1}$, so it is at $x = 11$ (off this window) for $e = 1.1$, at $x = 3.5$ for $e = 1.4$, and at $x \approx 1.33$, hugging the directrix, for $e = 4$. For $e = 1$ there is no second branch at all: it has gone off to infinity, which is one more way to see the parabola as the boundary case.

---

## Kepler's Laws

In 1609, Johannes Kepler, working from Tycho Brahe's huge tables of planetary observations, published three empirical laws of planetary motion.

> **Kepler's Laws.**
> 1. A planet revolves around the sun in an elliptical orbit with the sun at one focus.
> 2. The line joining the sun to a planet sweeps out equal areas in equal times.
> 3. The square of the period of revolution of a planet is proportional to the cube of the length of the major axis of its orbit.

These hold for any body orbiting under a single inverse-square gravitational pull: moons around planets, comets and asteroids around the sun, satellites around the earth. In Section 13.4 you will *derive* all three from Newton's law of gravitation and $F = ma$ using vector calculus; here we take the First Law as given and combine it with the polar equation of an ellipse.

**Connections.** The Second Law is a polar-area statement: by Section 10.4 the area swept out is $\int \tfrac12 r^2\,d\theta$ (with $r$ the sun–planet distance and $\theta$ the polar angle), so equal areas in equal times means $r^2\,\dfrac{d\theta}{dt}$ is constant, which is conservation of angular momentum. The Third Law, $T^2 \propto a^3$ (with $T$ the period and $a$ the semimajor axis), is how astronomers weigh stars and detect exoplanets from orbital periods.

### The orbit equation in terms of $a$ and $e$

Astronomers describe an orbit by its eccentricity $e$ and its semimajor axis $a$ (half the longest diameter), not by the focus-to-directrix distance $d$. So we eliminate $d$ using the formula for $a^2$ in (4):
$$a^2 = \frac{e^2d^2}{(1 - e^2)^2} \quad\Rightarrow\quad d^2 = \frac{a^2(1 - e^2)^2}{e^2} \quad\Rightarrow\quad d = \frac{a(1 - e^2)}{e}$$
(taking positive square roots, since $a$, $d > 0$ and $0 < e < 1$). Hence $ed = a(1 - e^2)$, and with the directrix at $x = d$ the polar equation becomes
$$r = \frac{ed}{1 + e\cos\theta} = \frac{a(1 - e^2)}{1 + e\cos\theta}$$

> **(7)** The polar equation of an ellipse with focus at the origin, semimajor axis $a$, eccentricity $e$, and directrix $x = d$ can be written in the form
> $$r = \frac{a(1 - e^2)}{1 + e\cos\theta}$$

### Perihelion and aphelion

The point of an orbit closest to the sun is the **perihelion**; the farthest is the **aphelion**. They are the two vertices of the ellipse, and their distances from the sun are the **perihelion distance** and **aphelion distance**.

> **Figure 7 — Perihelion and aphelion.** An ellipse with the sun at one focus. A planet on the ellipse is joined to the sun by a segment of length $r$ at angle $\theta$. The vertex nearest the sun (on the same side as the sun) is the perihelion; the opposite vertex is the aphelion. Drawn with $a = 8/3$, $e = 1/2$.

```plot
{ "title": "Figure 7 — sun at a focus; perihelion and aphelion", "width": 500, "height": 320,
  "xRange": [-4.8, 2.2], "yRange": [-2.6, 2.6], "xStep": 1, "yStep": 1,
  "curves": [{"polar": "2/(1 + 0.5*cos(t))", "t": [0, 6.2832], "color": "#24603a"}],
  "arrows": [{"from": [0, 0], "to": [0.851, 1.325], "color": "#333", "label": "r"}],
  "points": [{"x": 0, "y": 0, "label": "sun"}, {"x": 0.851, "y": 1.325, "label": "planet"},
             {"x": 1.3333, "y": 0, "label": "perihelion"}, {"x": -4, "y": 0, "label": "aphelion"}],
  "annotations": [{"x": 0.3, "y": 0.25, "text": "θ"}] }
```

With the sun at the focus $F$ of Figure 1, perihelion is at $\theta = 0$, and Equation 7 gives
$$r = \frac{a(1 - e^2)}{1 + e\cos 0} = \frac{a(1 - e)(1 + e)}{1 + e} = a(1 - e)$$
Similarly at aphelion $\theta = \pi$, $\cos\pi = -1$, and $r = \dfrac{a(1-e)(1+e)}{1 - e} = a(1 + e)$.

> **(8)** The perihelion distance from a planet to the sun is $a(1 - e)$ and the aphelion distance is $a(1 + e)$,
> where $a$ is the semimajor axis of the orbit and $e$ its eccentricity.

Two quick sanity checks worth memorising: the two distances add to $2a$ (the major axis, as they must, since the two vertices are $2a$ apart), and their ratio is $\dfrac{1+e}{1-e}$, which solves to $e = \dfrac{r_{\text{aph}} - r_{\text{per}}}{r_{\text{aph}} + r_{\text{per}}}$ (with $r_{\text{per}}$, $r_{\text{aph}}$ the perihelion and aphelion distances). That last formula is exactly what Exercise 30 needs.

### Example 5 — The earth's orbit

(a) Find an approximate polar equation for the elliptical orbit of the earth around the sun (at one focus) given that the eccentricity is about $0.017$ and the length of the major axis is about $2.99 \times 10^8$ km.
(b) Find the distance from the earth to the sun at perihelion and at aphelion.

*Solution.*
(a) The major axis has length $2a = 2.99 \times 10^8$, so the semimajor axis is $a = 1.495 \times 10^8$ km. With $e = 0.017$, Equation 7 gives
$$r = \frac{a(1 - e^2)}{1 + e\cos\theta} = \frac{(1.495 \times 10^8)\left[1 - (0.017)^2\right]}{1 + 0.017\cos\theta}$$
Since $(0.017)^2 \approx 0.0003$, the numerator is about $1.4946 \times 10^8$, so approximately
$$r = \frac{1.49 \times 10^8}{1 + 0.017\cos\theta}$$
(b) By (8), the perihelion distance is
$$a(1 - e) \approx (1.495 \times 10^8)(1 - 0.017) \approx 1.47 \times 10^8 \text{ km}$$
and the aphelion distance is
$$a(1 + e) \approx (1.495 \times 10^8)(1 + 0.017) \approx 1.52 \times 10^8 \text{ km}$$

**Commentary.** The earth's orbit is very nearly a circle: the sun–earth distance varies by only about $3.4\%$ ($2e$) over the year. That is why seasons are caused by the tilt of the earth's axis and not by distance; in fact perihelion falls in early January, in the northern winter. Comets are the opposite extreme: Halley's comet has $e \approx 0.97$ (Exercise 27), so its distance from the sun varies by a factor of $\frac{1.97}{0.03} \approx 66$.

---

*End of Unit 2 of Section 10.6. Unit 3 gives Exercises 1–31.*
