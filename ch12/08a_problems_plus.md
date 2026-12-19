# Chapter 12 — Problems Plus

*Covers p. 815 of the book (PDF p. 843). Problems Plus for Chapter 12: Problems 1–5. The section starts at the top of p. 815, right after Review Exercise 38 on p. 814, and ends at the foot of the same page; Chapter 13 (Vector Functions) opens on p. 816.*

*Problems Plus are not drill. Each one needs a single good idea (a well-chosen cross-section, a decomposition of a solid, a clever coordinate system) and then ordinary Chapter 12 algebra. Below, each problem is stated in full (in my own words, with every number and every piece of mathematical data exactly as in the book, so Stewart's answers still apply) and followed by a short strategy note: the first move and the tools from the chapter that finish the job. There are no full solutions here on purpose. Spend at least twenty honest minutes on a problem before you read its note.*

*None of the five problems carries a badge (`[HINT]`, `[GRAPH]` or `[CAS]`).*

---

## Problem 1 — Nine balls packed in a cube

**1.** A cubical box has edges of length 1 m. Inside it are nine spherical balls, all of the same radius $r$. One ball is centred at the centre of the cube and touches each of the other eight; each of those eight touches three faces of the box. So the balls are packed as tightly as they can be (see the figure). Find $r$. (If you get stuck, Stewart points you to the problem-solving strategy *Use Analogy* on p. 76.)

> **Figure for Problem 1 — Nine balls in a unit cube.** A cube with edges 1 m (the three visible edges are labelled 1 m), drawn transparent. One ball sits at the centre; eight equal balls sit in the eight corners, each pressed against the three faces that meet at its corner and touching the central ball. In the plot below the cube is the box $[0,1]^3$ and the balls are drawn with an approximate radius just to show the arrangement.

```plot
{ "type": "3d", "title": "Figure for Problem 1 — nine balls in a 1 m cube", "width": 460, "height": 400,
  "box": {"x": [0, 1], "y": [0, 1], "z": [0, 1]}, "aspect": "equal", "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "0.5 + 0.23*cos(u)*sin(v)", "y": "0.5 + 0.23*sin(u)*sin(v)", "z": "0.5 + 0.23*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 14, "color": "#24603a"},
    {"x": "0.23 + 0.23*cos(u)*sin(v)", "y": "0.23 + 0.23*sin(u)*sin(v)", "z": "0.23 + 0.23*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 10, "color": "#9b7fc9"},
    {"x": "0.77 + 0.23*cos(u)*sin(v)", "y": "0.23 + 0.23*sin(u)*sin(v)", "z": "0.23 + 0.23*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 10, "color": "#9b7fc9"},
    {"x": "0.23 + 0.23*cos(u)*sin(v)", "y": "0.77 + 0.23*sin(u)*sin(v)", "z": "0.23 + 0.23*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 10, "color": "#9b7fc9"},
    {"x": "0.77 + 0.23*cos(u)*sin(v)", "y": "0.77 + 0.23*sin(u)*sin(v)", "z": "0.23 + 0.23*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 10, "color": "#9b7fc9"},
    {"x": "0.23 + 0.23*cos(u)*sin(v)", "y": "0.23 + 0.23*sin(u)*sin(v)", "z": "0.77 + 0.23*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 10, "color": "#9b7fc9"},
    {"x": "0.77 + 0.23*cos(u)*sin(v)", "y": "0.23 + 0.23*sin(u)*sin(v)", "z": "0.77 + 0.23*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 10, "color": "#9b7fc9"},
    {"x": "0.23 + 0.23*cos(u)*sin(v)", "y": "0.77 + 0.23*sin(u)*sin(v)", "z": "0.77 + 0.23*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 10, "color": "#9b7fc9"},
    {"x": "0.77 + 0.23*cos(u)*sin(v)", "y": "0.77 + 0.23*sin(u)*sin(v)", "z": "0.77 + 0.23*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 10, "color": "#9b7fc9"}
  ],
  "curves3d": [
    {"x": "t", "y": "0", "z": "1", "t": [0, 1], "color": "#555"},
    {"x": "t", "y": "1", "z": "1", "t": [0, 1], "color": "#555"},
    {"x": "t", "y": "1", "z": "0", "t": [0, 1], "color": "#555"},
    {"x": "0", "y": "t", "z": "1", "t": [0, 1], "color": "#555"},
    {"x": "1", "y": "t", "z": "1", "t": [0, 1], "color": "#555"},
    {"x": "1", "y": "t", "z": "0", "t": [0, 1], "color": "#555"},
    {"x": "1", "y": "0", "z": "t", "t": [0, 1], "color": "#555"},
    {"x": "1", "y": "1", "z": "t", "t": [0, 1], "color": "#555"},
    {"x": "0", "y": "1", "z": "t", "t": [0, 1], "color": "#555"}
  ] }
```

*Strategy.* Follow Stewart's own hint and solve the **2-D analogue first**: five equal circles in a unit square, one at the centre touching four corner circles, each of which touches two sides. In the square the whole picture lives on a diagonal. Back in 3-D, everything that matters lies on a **space diagonal** of the cube, from $(0,0,0)$ to $(1,1,1)$. Put coordinates on it: a corner ball that touches the three faces $x = 0$, $y = 0$, $z = 0$ has its centre at $(r, r, r)$, and the central ball's centre is $(\tfrac12, \tfrac12, \tfrac12)$. Two touching balls of radius $r$ have centres exactly $2r$ apart, so the distance formula from Section 12.1,
$$d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2},$$
where $(x_1, y_1, z_1)$ and $(x_2, y_2, z_2)$ are the two centres and $d$ is the distance between them, gives one equation in the single unknown $r$. Sanity check: your $r$ must be less than $\tfrac14$ (two corner balls along an edge must fit in length 1).

---

## Problem 2 — The volume of a "rounded box"

**2.** Let $B$ be a solid rectangular box with length $L$, width $W$ and height $H$. Let $S$ be the set of all points whose distance from *some* point of $B$ is at most 1. Find the volume of $S$ as a function of $L$, $W$ and $H$.

*Strategy.* Use the analogy again: in 2-D, the set of points within distance 1 of an $L \times W$ rectangle is the rectangle, plus four $L\times 1$ or $W \times 1$ strips along the sides, plus four quarter-discs at the corners. In 3-D, **decompose $S$ by which part of $B$ is nearest** to a point:

- the box $B$ itself;
- six slabs of thickness 1 standing on the six faces (nearest point on a face);
- twelve quarter-cylinders of radius 1 along the twelve edges (nearest point on an edge); group them by edge length, since there are four edges each of lengths $L$, $W$, $H$ and four quarter-cylinders make one whole cylinder;
- eight eighth-balls of radius 1 at the eight corners (nearest point a vertex), which fit together into one whole ball.

Add the volumes. The answer is a polynomial in $L$, $W$, $H$; check it by letting $L = W = H = 0$ (then $S$ is a ball of radius 1, of volume $\tfrac43\pi$).

---

## Problem 3 — A family of lines sweeping out a surface

**3.** Let $L$ be the line of intersection of the planes $cx + y + z = c$ and $x - cy + cz = -1$, where $c$ is a real number.

(a) Find symmetric equations for $L$.

(b) As $c$ varies, the line $L$ sweeps out a surface $S$. Find an equation for the trace of $S$ in the horizontal plane $z = t$, that is, the curve in which $S$ meets that plane.

(c) Find the volume of the solid bounded by $S$ and the planes $z = 0$ and $z = 1$.

*Strategy.* (a) Either cross the two normal vectors $\langle c, 1, 1\rangle$ and $\langle 1, -c, c\rangle$ to get a direction for $L$ (Section 12.4) and then find one point on $L$ (setting $z = 0$ and solving the resulting $2 \times 2$ system is the easiest choice), or simply solve the two plane equations for $x$ and $y$ in terms of $z$. Either way, write $L$ in the form
$$\frac{x - x_0}{a} = \frac{y - y_0}{b} = \frac{z - z_0}{c'},$$
where $(x_0, y_0, z_0)$ is a point on $L$ and $\langle a, b, c'\rangle$ is a direction vector (primed to keep it apart from the parameter $c$).
(b) Set $z = t$ in your expressions for $x$ and $y$; they become functions of $c$ (with $t$ fixed). **Eliminate $c$**: compute $x^2 + y^2$ and look for a quantity that does not depend on $c$. The trace should be a familiar plane curve whose size depends on $t$.
(c) Since each horizontal cross-section is a region you can measure, the volume is $\int_0^1 A(t)\,dt$, where $A(t)$ is the area of the cross-section of the solid at height $z = t$ (slicing, Section 6.2).

---

## Problem 4 — Flying in a wind

**4.** A plane can fly at 180 km/h in still air. The pilot takes off from an airfield and heads due north by the plane's compass. After 30 minutes of flight time the pilot notices that, because of the wind, the plane has actually covered 80 km in a direction $5^\circ$ east of north.

(a) What is the wind velocity?

(b) In what direction should the pilot have headed to reach the intended destination?

*Strategy.* Work with velocity vectors, as in Example 7 of Section 12.2: the ground velocity is the vector sum
$$\mathbf{v}_{\text{ground}} = \mathbf{v}_{\text{air}} + \mathbf{w},$$
where $\mathbf{v}_{\text{air}}$ is the plane's velocity relative to the air (speed 180 km/h in the heading direction), $\mathbf{w}$ is the wind's velocity, and $\mathbf{v}_{\text{ground}}$ is the velocity actually observed over the ground. Put east along $\mathbf{i}$ and north along $\mathbf{j}$. 80 km in half an hour means a ground speed of 160 km/h at $5^\circ$ east of north, so
$\mathbf{v}_{\text{ground}} = 160\langle \sin 5^\circ, \cos 5^\circ\rangle$ and $\mathbf{v}_{\text{air}} = \langle 0, 180\rangle$; subtract to get $\mathbf{w}$, then give its speed and direction.
(b) "Intended destination" means due north of the airfield. Now the unknown is the heading angle $\alpha$: take $\mathbf{v}_{\text{air}} = 180\langle \sin\alpha, \cos\alpha\rangle$ (with $\alpha$ measured from north, negative meaning west) and require the **east component** of $\mathbf{v}_{\text{air}} + \mathbf{w}$ to be zero. That is one trigonometric equation in $\alpha$.

---

## Problem 5 — Friction on an inclined plane

**5.** A block of mass $m$ rests on a plane inclined at angle $\theta$, as in the figure. Friction slows its descent, and if $\theta$ is not too large friction keeps it from moving at all. Three forces act on the block:

- the weight $\mathbf{W}$, with $|\mathbf{W}| = mg$, where $g$ is the acceleration due to gravity;
- the normal force $\mathbf{N}$ (the component, normal to the plane, of the plane's reaction on the block), with $|\mathbf{N}| = n$;
- the friction force $\mathbf{F}$, which acts parallel to the plane and opposes the direction of motion.

If the block is at rest and $\theta$ is increased, $|\mathbf{F}|$ must also increase, until $|\mathbf{F}|$ reaches its maximum; beyond that the block starts to slide. At this angle $\theta_s$ it is observed that $|\mathbf{F}|$ is proportional to $n$. So when $|\mathbf{F}|$ is maximal we can write $|\mathbf{F}| = \mu_s n$, where the constant $\mu_s$ is the **coefficient of static friction**; it depends on the two materials in contact.

(a) Observe that $\mathbf{N} + \mathbf{F} + \mathbf{W} = \mathbf{0}$ and deduce that $\mu_s = \tan(\theta_s)$.

(b) Now let $\theta > \theta_s$ and suppose an extra outside force $\mathbf{H}$ is applied to the block horizontally from the left, with $|\mathbf{H}| = h$. If $h$ is small the block may still slide down; if $h$ is large enough it will move up the plane. Let $h_{\min}$ be the smallest value of $h$ for which the block stays motionless (so that $|\mathbf{F}|$ is maximal). Choose coordinate axes with $\mathbf{F}$ along the $x$-axis, resolve each force into components parallel and perpendicular to the plane, and show that
$$h_{\min}\sin\theta + mg\cos\theta = n \qquad\text{and}\qquad h_{\min}\cos\theta + \mu_s n = mg\sin\theta.$$

(c) Show that
$$h_{\min} = mg\tan(\theta - \theta_s).$$
Is this reasonable? Does it make sense when $\theta = \theta_s$? As $\theta \to 90^\circ$? Explain.

(d) Let $h_{\max}$ be the largest value of $h$ for which the block stays motionless. (Which way does $\mathbf{F}$ point now?) Show that
$$h_{\max} = mg\tan(\theta + \theta_s).$$
Is this reasonable? Explain.

> **Figure for Problem 5 — Block on an inclined plane.** A right-triangle wedge whose sloping face rises from lower left to upper right; the angle $\theta$ of the incline is marked at the lower left corner. A small block sits on the slope. Three arrows start at the block: $\mathbf{N}$ perpendicular to the slope, pointing away from it (up and to the left); $\mathbf{F}$ parallel to the slope, pointing up the slope (up and to the right); $\mathbf{W}$ straight down. (Drawn below with $\theta = 30^\circ$.)

```plot
{ "title": "Figure for Problem 5 — forces on a block on an incline (θ = 30°)", "width": 480, "height": 320,
  "xRange": [-0.5, 6.5], "yRange": [-0.5, 4.2], "xStep": 1, "yStep": 1,
  "fills": [
    {"polygon": [[0, 0], [6, 0], [6, 3.464]], "color": "#c9b38f", "opacity": 0.35},
    {"polygon": [[2.7, 1.559], [3.22, 1.859], [2.92, 2.379], [2.4, 2.079]], "color": "#c0603a", "opacity": 0.85}
  ],
  "curves": [{"fn": "0.5774*x", "domain": [0, 6], "color": "#555"}],
  "arrows": [
    {"from": [2.81, 1.97], "to": [2.11, 3.18], "color": "#1f6fb2", "label": "N"},
    {"from": [2.81, 1.97], "to": [4.02, 2.67], "color": "#2e8b57", "label": "F"},
    {"from": [2.81, 1.97], "to": [2.81, 0.6], "color": "#24603a", "label": "W"}
  ],
  "annotations": [{"x": 0.9, "y": 0.2, "text": "θ"}] }
```

*Strategy.* Every part is the same move: **pick axes along and perpendicular to the plane**, so that $\mathbf{N}$ and $\mathbf{F}$ each have only one nonzero component and only $\mathbf{W}$ (and later $\mathbf{H}$) need to be resolved, then set the sum of the forces to $\mathbf{0}$ componentwise (equilibrium, as in Example 7 of Section 12.2 on tension in ropes).

- (a) With $\theta = \theta_s$ and no $\mathbf{H}$: the weight makes angle $\theta$ with the downward normal to the plane, so its components are $mg\sin\theta$ along the plane and $mg\cos\theta$ into it. The two component equations give $\mu_s n$ and $n$; divide.
- (b) $\mathbf{H}$ is horizontal, so it also makes angle $\theta$ with the plane; resolve it the same way. Friction still points up the slope (the block is on the verge of sliding *down*). Read off the two equations.
- (c) Eliminate $n$ between the two equations of (b), substitute $\mu_s = \tan\theta_s = \sin\theta_s / \cos\theta_s$, and recognize the subtraction formula for $\sin(\theta - \theta_s)$ over $\cos(\theta - \theta_s)$. For the reasonableness questions, ask what $\tan$ does at $0$ and near $90^\circ$, and match that against physical intuition about a flat-enough plane and a nearly vertical wall.
- (d) Now the block is on the verge of sliding *up*, so $\mathbf{F}$ reverses direction: change the sign of the friction term and repeat (c); the addition formula appears instead.

---

*End of the Problems Plus for Chapter 12. Chapter 13 begins with Section 13.1, Vector Functions and Space Curves.*
