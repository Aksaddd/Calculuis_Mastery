# Section 13.4 — Exercises

*Covers pp. 846–848 of the book (PDF pp. 874–876). Full set: Exercises 1–42. Stewart groups them by task; I keep his groupings and numbering, and restate each problem in my own words with all of its data.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Velocity from data and from a picture (Exercises 1–2)

**1.** A particle travels through space along a smooth curve; the table lists its coordinates at five times.
(a) Compute the average velocity over each of the intervals $[0, 1]$, $[0.5, 1]$, $[1, 2]$ and $[1, 1.5]$.
(b) Use those to estimate the velocity and the speed at $t = 1$.

**Table — Exercise 1 data**

| $t$ | $x$ | $y$ | $z$ |
|---|---|---|---|
| 0 | 2.7 | 9.8 | 3.7 |
| 0.5 | 3.5 | 7.2 | 3.3 |
| 1.0 | 4.5 | 6.0 | 3.0 |
| 1.5 | 5.9 | 6.4 | 2.8 |
| 2.0 | 7.3 | 7.8 | 2.7 |

**2.** The figure shows the path traced by a particle whose position at time $t$ is $\mathbf r(t)$, together with the position vectors $\mathbf r(1.5)$, $\mathbf r(2)$ and $\mathbf r(2.4)$.
(a) Sketch a vector representing the average velocity over $2 \le t \le 2.4$.
(b) Sketch a vector representing the average velocity over $1.5 \le t \le 2$.
(c) Give an expression (a limit) for the velocity $\mathbf v(2)$.
(d) Sketch an approximation of $\mathbf v(2)$ and estimate the speed at $t = 2$.

> **Figure — Exercise 2.** In the first quadrant, a curve runs roughly level at height about $3.3$ from $x \approx -1.4$ to $x \approx 3$, bends down through about $(3.7, 2.8)$, drops nearly vertically near $x \approx 3.9$ to about $y = 0.5$, and turns right along the $x$-axis. Three position vectors from the origin end on the curve: $\mathbf r(2.4) \approx \langle 2.8, 3.3\rangle$, $\mathbf r(2) \approx \langle 3.5, 2.9\rangle$, $\mathbf r(1.5) \approx \langle 3.9, 1.9\rangle$ (coordinates read from the book's tick marks, approximate).

```plot
{ "title": "Exercise 2 — path of r(t) with r(1.5), r(2), r(2.4)", "width": 460, "height": 340,
  "xRange": [-1.6, 5], "yRange": [-0.4, 4], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[-1.4, 3.35], [-0.5, 3.3], [0.5, 3.38], [1.6, 3.35], [2.8, 3.3], [3.3, 3.15], [3.65, 2.8], [3.85, 2.3], [3.9, 1.9], [3.95, 1.2], [4.0, 0.6], [4.2, 0.15], [4.7, 0.0]], "mode": "line", "color": "#c2185b"}],
  "arrows": [
    {"from": [0, 0], "to": [2.8, 3.3], "color": "#1f6fb2", "label": "r(2.4)"},
    {"from": [0, 0], "to": [3.5, 2.9], "color": "#1f6fb2", "label": "r(2)"},
    {"from": [0, 0], "to": [3.9, 1.9], "color": "#1f6fb2", "label": "r(1.5)"}
  ] }
```

## Velocity and acceleration at a point, with a sketch (Exercises 3–8)

**3–8.** For the given position function, find the velocity, acceleration and speed of the particle. Sketch its path and draw the velocity and acceleration vectors at the stated value of $t$.

**3.** $\mathbf r(t) = \left\langle -\tfrac12 t^2, t\right\rangle$, $\ t = 2$

**4.** $\mathbf r(t) = \left\langle 2 - t, 4\sqrt t\right\rangle$, $\ t = 1$

**5.** $\mathbf r(t) = 3\cos t\,\mathbf i + 2\sin t\,\mathbf j$, $\ t = \pi/3$

**6.** $\mathbf r(t) = e^t\,\mathbf i + e^{2t}\,\mathbf j$, $\ t = 0$

**7.** $\mathbf r(t) = t\,\mathbf i + t^2\,\mathbf j + 2\,\mathbf k$, $\ t = 1$

**8.** $\mathbf r(t) = t\,\mathbf i + 2\cos t\,\mathbf j + \sin t\,\mathbf k$, $\ t = 0$

## Velocity, acceleration and speed (Exercises 9–14)

**9–14.** For the given position function, find the velocity, acceleration and speed of the particle.

**9.** $\mathbf r(t) = \langle t^2 + 1, t^3, t^2 - 1\rangle$

**10.** $\mathbf r(t) = \langle 2\cos t, 3t, 2\sin t\rangle$

**11.** `[HINT]` $\mathbf r(t) = \sqrt2\,t\,\mathbf i + e^t\,\mathbf j + e^{-t}\,\mathbf k$

**12.** $\mathbf r(t) = t^2\,\mathbf i + \ln t\,\mathbf j + t\,\mathbf k$

**13.** $\mathbf r(t) = e^t(\cos t\,\mathbf i + \sin t\,\mathbf j + t\,\mathbf k)$

**14.** $\mathbf r(t) = t\sin t\,\mathbf i + t\cos t\,\mathbf j + t^2\,\mathbf k$

## From acceleration back to position (Exercises 15–18)

**15–16.** Given the acceleration and the initial velocity and position, find the velocity and position vectors.

**15.** $\mathbf a(t) = \mathbf i + 2\,\mathbf j$, $\ \mathbf v(0) = \mathbf k$, $\ \mathbf r(0) = \mathbf i$

**16.** $\mathbf a(t) = 2\,\mathbf i + 6t\,\mathbf j + 12t^2\,\mathbf k$, $\ \mathbf v(0) = \mathbf i$, $\ \mathbf r(0) = \mathbf j - \mathbf k$

**17–18.** (a) Given the acceleration and the initial velocity and position, find the position vector. (b) `[GRAPH]` Graph the particle's path with a computer.

**17.** $\mathbf a(t) = 2t\,\mathbf i + \sin t\,\mathbf j + \cos 2t\,\mathbf k$, $\ \mathbf v(0) = \mathbf i$, $\ \mathbf r(0) = \mathbf j$

**18.** $\mathbf a(t) = t\,\mathbf i + e^t\,\mathbf j + e^{-t}\,\mathbf k$, $\ \mathbf v(0) = \mathbf k$, $\ \mathbf r(0) = \mathbf j + \mathbf k$

## Speed, force and constant speed (Exercises 19–22)

**19.** `[HINT]` A particle has position $\mathbf r(t) = \langle t^2, 5t, t^2 - 16t\rangle$. At what time is its speed smallest?

**20.** A particle of mass $m$ is to follow $\mathbf r(t) = t^3\,\mathbf i + t^2\,\mathbf j + t^3\,\mathbf k$. What force does this require?

**21.** An object of mass $4$ kg is acted on by a force of magnitude $20$ N pointing straight up from the $xy$-plane. It starts at the origin with $\mathbf v(0) = \mathbf i - \mathbf j$. Find its position function and its speed at time $t$.

**22.** `[HINT]` Prove that if a particle moves at constant speed, its velocity and acceleration vectors are orthogonal.

## Projectiles (Exercises 23–30)

**23.** A projectile leaves the ground at $500$ m/s with elevation angle $30^\circ$. Find (a) its range, (b) its maximum height, and (c) its speed when it lands.

**24.** Repeat Exercise 23 for a launch from $200$ m above the ground.

**25.** `[HINT]` A ball thrown at $45^\circ$ to the ground lands $90$ m away. Find its initial speed.

**26.** A gun is fired at elevation $30^\circ$ and the shell's highest point is $500$ m. Find the muzzle speed.

**27.** A gun with muzzle speed $150$ m/s must hit a target $800$ m away. Find two elevation angles that work.

**28.** A baseball leaves the bat $3$ ft above the ground at $115$ ft/s, $50^\circ$ above horizontal, headed for a center-field fence that is $10$ ft tall and $400$ ft from home plate. Does it clear the fence (a home run)?

**29.** A square medieval city is surrounded by walls $500$ m long and $15$ m high. Your attacking army can get no nearer than $100$ m to the wall, and your catapult launches heated rocks at $80$ m/s. Over what range of launch angles will the rocks clear the wall and land inside the city? (Treat the rocks' path as perpendicular to the wall.)

**30.** A $0.8$-kg ball is thrown southward at $30$ m/s, $30^\circ$ above the ground. A west wind pushes on it with a steady $4$-N force toward the east. Where does the ball land, and how fast is it moving then?

## River crossings (Exercises 31–32)

**31.** `[HINT]` `[GRAPH]` In a straight river, current is fastest mid-stream and nearly zero at the banks. Model a long straight stretch flowing north, banks $40$ m apart, maximum current $3$ m/s, by the quadratic flow rate $f(x) = \tfrac{3}{400}x(40 - x)$ at distance $x$ from the west bank.
(a) A boat leaves point $A$ on the west bank at a constant $5$ m/s, always pointed perpendicular to the bank. How far downstream does it reach the east bank? Graph its path.
(b) To land at the point $B$ directly across from $A$ with constant speed $5$ m/s and a constant heading, at what angle must the boat point? Graph the resulting path. Is it realistic?

**32.** Model the same river's current instead by $f(x) = 3\sin(\pi x/40)$. To cross from $A$ to $B$ at a constant $5$ m/s with constant heading, at what angle should the boater point?

## Tangential and normal components (Exercises 33–39)

**33–38.** Find the tangential and normal components of the acceleration.

**33.** $\mathbf r(t) = (3t - t^3)\,\mathbf i + 3t^2\,\mathbf j$

**34.** $\mathbf r(t) = (1 + t)\,\mathbf i + (t^2 - 2t)\,\mathbf j$

**35.** `[HINT]` $\mathbf r(t) = \cos t\,\mathbf i + \sin t\,\mathbf j + t\,\mathbf k$

**36.** $\mathbf r(t) = t\,\mathbf i + t^2\,\mathbf j + 3t\,\mathbf k$

**37.** $\mathbf r(t) = e^t\,\mathbf i + \sqrt2\,t\,\mathbf j + e^{-t}\,\mathbf k$

**38.** $\mathbf r(t) = t\,\mathbf i + \cos^2 t\,\mathbf j + \sin^2 t\,\mathbf k$

**39.** The acceleration $\mathbf a$ shown in the figure has magnitude $10\ \text{cm/s}^2$. Estimate its tangential and normal components from the picture.

> **Figure — Exercise 39.** A curve starts at the origin, rises with increasing steepness (concave up) and becomes nearly vertical, with an arrow at its upper end showing the direction of travel. From a point on the steep part of the curve, the vector $\mathbf a$ points up and to the left, into the concave side of the curve. No grid is given; the angle between $\mathbf a$ and the tangent must be estimated from the drawing.

```plot
{ "title": "Exercise 39 — the acceleration a at a point of the path", "width": 380, "height": 340,
  "xRange": [-0.5, 3], "yRange": [-0.3, 3.3], "xStep": 1, "yStep": 1,
  "curves": [{"param": {"x": "2.1*sin(t)", "y": "3.2*(1 - cos(t))"}, "t": [0, 1.45], "color": "#1f9bd1", "arrow": true}],
  "arrows": [{"from": [1.48, 0.93], "to": [0.3, 3.0], "color": "#c2185b", "label": "a"}],
  "points": [{"x": 1.48, "y": 0.93}] }
```

## Angular momentum, a docking problem, and rockets (Exercises 40–42)

**40.** For a particle of mass $m$ with position $\mathbf r(t)$, define its **angular momentum** $\mathbf L(t) = m\,\mathbf r(t)\times\mathbf v(t)$ and its **torque** $\boldsymbol\tau(t) = m\,\mathbf r(t)\times\mathbf a(t)$. Prove $\mathbf L'(t) = \boldsymbol\tau(t)$, and conclude that if the torque is $\mathbf 0$ for all $t$ then $\mathbf L(t)$ is constant (conservation of angular momentum).

**41.** A spaceship follows
$$\mathbf r(t) = (3 + t)\,\mathbf i + (2 + \ln t)\,\mathbf j + \left(7 - \frac{4}{t^2 + 1}\right)\mathbf k$$
and a space station sits at $(6, 4, 9)$. The captain wants to cut the engines and coast in to the station. When should the engines be shut off?

**42.** A rocket burning fuel in space has velocity $\mathbf v(t)$ and mass $m(t)$ at time $t$; its exhaust leaves at velocity $\mathbf v_e$ relative to the rocket. Newton's Second Law leads to
$$m\frac{d\mathbf v}{dt} = \frac{dm}{dt}\,\mathbf v_e$$
(a) Prove that $\mathbf v(t) = \mathbf v(0) - \ln\dfrac{m(0)}{m(t)}\,\mathbf v_e$.
(b) Starting from rest and moving in a straight line, the rocket reaches twice its exhaust speed. What fraction of its starting mass was burned as fuel?

*(The Applied Project "Kepler's Laws" begins below Exercise 42 on p. 848 and continues onto p. 849; it is outside this section's range.)*

---

## Study guide

- **Must-do core:** 9 or 11 (component-wise derivatives and speed), 15 and 17(a) (integrating back with initial conditions, the Example 3 pattern), 23 (all three projectile questions in one problem), 33 and 35 (Equations 9 and 10).
- **Concepts, not just computation:** 1 and 2 build velocity as a limit of average velocities from data and pictures; 22 is a two-line proof (differentiate $\mathbf v\cdot\mathbf v = $ constant) that recurs constantly; 39 trains you to read $a_T$ and $a_N$ off a picture.
- **Projectile modelling:** 24 (launch height), 27 (two angles with equal range), 28–29 (inequalities from the trajectory) and 30 (a sideways force adds a third component) go well beyond plugging into Equations 4.
- **Physics connections:** 20–21 (Newton's Second Law), 40 (angular momentum, the same idea as $\mathbf h = \mathbf r\times\mathbf v$ in the Kepler proof), 42 (the rocket equation, a separable differential equation in vector form).
- **Stretch:** 31–32 (setting up a differential equation for the boat's path) and 41 (the coasting path is the tangent line).
