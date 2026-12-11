# Chapter 16 — Problems Plus

*Covers p. 1109 of the book (PDF p. 1137). The six challenge problems that close the chapter on vector calculus, each stated with all of its mathematics and followed by a short strategy note: where to start and which theorem does the work. No full solutions; these are meant to be wrestled with.*

*Legend:*
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.

---

## How to use this page

Problems Plus pages are not drill. Each problem below asks you to combine two or three ideas from the chapter, usually one of the three big theorems (Green, Stokes, Divergence) together with a geometric observation. Before reading a strategy note, give the problem at least twenty honest minutes: draw the picture, name the theorem you suspect, and write down what the theorem would turn the integral into. The notes tell you the first move and the key idea, never the final answer.

The three theorems you will reach for, in the forms used here:

> **Green's Theorem (16.4).** If $C$ is a positively oriented, piecewise-smooth, simple closed curve bounding the plane region $D$, and $P$, $Q$ have continuous partial derivatives on an open set containing $D$, then
> $$\oint_C P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA$$
> Here $P(x,y)$ and $Q(x,y)$ are the components of the field $\mathbf F = P\,\mathbf i + Q\,\mathbf j$, and $dA$ is the area element of $D$.

> **Stokes' Theorem (16.8).** If $S$ is an oriented piecewise-smooth surface bounded by a simple closed curve $C$ with positive orientation, then
> $$\int_C \mathbf F \cdot d\mathbf r = \iint_S \operatorname{curl}\mathbf F \cdot d\mathbf S$$
> Here $\mathbf F$ is a vector field with continuous partial derivatives, $d\mathbf r$ is the tangent element along $C$, and $d\mathbf S = \mathbf n\,dS$ is the oriented area element of $S$ ($\mathbf n$ the unit normal, $dS$ the scalar area element).

> **Divergence Theorem (16.9).** If $E$ is a simple solid region whose boundary surface $S$ has outward orientation, then
> $$\iint_S \mathbf F \cdot d\mathbf S = \iiint_E \operatorname{div}\mathbf F\,dV$$
> Here $\operatorname{div}\mathbf F = \partial P/\partial x + \partial Q/\partial y + \partial R/\partial z$ for $\mathbf F = P\,\mathbf i + Q\,\mathbf j + R\,\mathbf k$, and $dV$ is the volume element of $E$.

---

## Problem 1 — Solid angle

> **Figure for Problem 1 — A solid angle.** A sphere centred at a point $P$ with radius $a$ (drawn as a large shaded ball, with the radius $a$ marked from $P$ to the sphere). A thin cone of rays leaves $P$ and passes through a small patch $S$ lying outside the sphere; where the cone cuts the sphere it carves out a small patch labelled $S(a)$.

```plot
{ "type": "3d", "title": "Figure for Problem 1 — the cone of rays from P through S, and the patch S(a) it cuts on the sphere",
  "width": 480, "height": 400,
  "box": {"x": [-1.2, 1.2], "y": [-1.2, 1.2], "z": [-1.2, 2.2]},
  "aspect": "equal", "view": {"azimuth": 40, "elevation": 18},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "cos(u)*sin(v)", "y": "sin(u)*sin(v)", "z": "cos(v)", "u": [0, 6.2832], "v": [0.35, 3.1416], "grid": 18, "color": "#9db8dd"},
    {"x": "cos(u)*sin(v)", "y": "sin(u)*sin(v)", "z": "cos(v)", "u": [0, 6.2832], "v": [0, 0.35], "grid": 8, "color": "#b04a2f"},
    {"x": "(1.9 + 0.15*sin(3*u)*v)*cos(u)*sin(v)", "y": "(1.9 + 0.15*sin(3*u)*v)*sin(u)*sin(v)", "z": "(1.9 + 0.15*sin(3*u)*v)*cos(v)", "u": [0, 6.2832], "v": [0, 0.35], "grid": 10, "color": "#d9a441"}
  ],
  "curves3d": [
    {"x": "t*sin(0.35)", "y": "0", "z": "t*cos(0.35)", "t": [0, 2.0], "color": "#333"},
    {"x": "-t*sin(0.35)", "y": "0", "z": "t*cos(0.35)", "t": [0, 2.0], "color": "#333"},
    {"x": "0", "y": "t*sin(0.35)", "z": "t*cos(0.35)", "t": [0, 2.0], "color": "#333"},
    {"x": "0", "y": "-t*sin(0.35)", "z": "t*cos(0.35)", "t": [0, 2.0], "color": "#333"},
    {"x": "t", "y": "0", "z": "0", "t": [0, 1], "color": "#1f6fb2"}
  ],
  "points3d": [{"at": [0, 0, 0], "label": "P"}, {"at": [0.25, 0, 0.98], "label": "S(a)"}, {"at": [0.4, 0, 1.9], "label": "S"}, {"at": [0.55, 0, 0.05], "label": "a"}] }
```

**1.** Let $S$ be a smooth parametric surface and $P$ a point such that every ray leaving $P$ meets $S$ at most once. The **solid angle** $\Omega(S)$ subtended by $S$ at $P$ is the set of rays from $P$ that pass through $S$. Let $S(a)$ be the part of the sphere with centre $P$ and radius $a$ cut out by $\Omega(S)$. The measure of the solid angle, in *steradians*, is defined as
$$|\Omega(S)| = \frac{\text{area of } S(a)}{a^2}$$
Apply the Divergence Theorem to the part of $\Omega(S)$ lying between $S(a)$ and $S$ to show that
$$|\Omega(S)| = \iint_S \frac{\mathbf r \cdot \mathbf n}{r^3}\,dS$$
where $\mathbf r$ is the position vector from $P$ to a point of $S$, $r = |\mathbf r|$ is its length, and the unit normal $\mathbf n$ points away from $P$.

Stewart's closing remarks: this shows that the measure does not depend on the radius $a$, so the solid angle equals the area cut out on a *unit* sphere, just as a radian is the arc length cut out on a unit circle. In particular a whole sphere subtends $4\pi$ steradians at its centre.

*Strategy.* Put $P$ at the origin and use the field $\mathbf F = \mathbf r / r^3$ (here $\mathbf r = x\,\mathbf i + y\,\mathbf j + z\,\mathbf k$ and $r = \sqrt{x^2+y^2+z^2}$). This is the inverse-square field of Gauss's Law from Section 16.9, and you can check that $\operatorname{div}\mathbf F = 0$ away from the origin. Let $E$ be the solid between $S(a)$ and $S$; its boundary has three pieces: $S$, the spherical cap $S(a)$, and the "side wall" made of rays from $P$. The Divergence Theorem says the total outward flux through these three pieces is $0$. Then do the three flux calculations one at a time: on the side wall, $\mathbf F$ points along the rays, so it is tangent to the wall and $\mathbf F \cdot \mathbf n = 0$; on $S(a)$, $\mathbf F$ has constant length $1/a^2$ and is parallel to the normal, so the flux is $\pm(\text{area of } S(a))/a^2$. Watch the sign: the *outward* normal of $E$ on $S(a)$ points *toward* $P$ if $S(a)$ is the inner face. (If $S$ lies inside the sphere, the roles of the two faces swap, and the argument is the same.)

*Why it matters.* Solid angle is the natural 3-D measure of "how big something looks" from a point. It appears in radiation and illumination (the light a detector receives), in electrostatics (the flux of a point charge through a surface), and in computer graphics.

---

## Problem 2 — Maximizing a line integral

**2.** Find the positively oriented simple closed curve $C$ for which the value of the line integral
$$\int_C (y^3 - y)\,dx - 2x^3\,dy$$
is a maximum.

*Strategy.* With $P = y^3 - y$ and $Q = -2x^3$, Green's Theorem turns the line integral into $\iint_D (\partial Q/\partial x - \partial P/\partial y)\,dA$, where $D$ is the region enclosed by $C$. So you are no longer choosing a curve; you are choosing a *region*, and the integral is the "total amount" of a fixed function $g(x,y) = \partial Q/\partial x - \partial P/\partial y$ over it. To make the total as large as possible, include every point where $g > 0$ and exclude every point where $g < 0$. Work out $g$, sketch the set where $g \ge 0$, and identify its boundary curve: that boundary, traversed counterclockwise, is $C$. (The same "include exactly where the integrand is positive" idea solves maximization problems for ordinary integrals $\int_a^b f(x)\,dx$.)

---

## Problem 3 — Area of a plane region in space

**3.** Let $C$ be a simple closed piecewise-smooth space curve that lies in a plane with unit normal vector $\mathbf n = \langle a, b, c\rangle$ and has positive orientation with respect to $\mathbf n$. Show that the plane area enclosed by $C$ is
$$\frac{1}{2}\int_C (bz - cy)\,dx + (cx - az)\,dy + (ay - bx)\,dz$$

*Strategy.* This is the three-dimensional version of the area formula $A = \tfrac12\oint_C x\,dy - y\,dx$ from Section 16.4. Read the integrand as $\mathbf F \cdot d\mathbf r$ with $\mathbf F = \langle bz - cy,\; cx - az,\; ay - bx\rangle$, and apply Stokes' Theorem with $S$ the flat piece of the plane enclosed by $C$, oriented by the constant normal $\mathbf n$. Compute $\operatorname{curl}\mathbf F$ (it turns out to be a constant multiple of $\mathbf n$; note that $\mathbf F = \mathbf n \times \mathbf r$ where $\mathbf r = \langle x, y, z\rangle$), then use $\mathbf n \cdot \mathbf n = 1$ so that $\iint_S \operatorname{curl}\mathbf F \cdot \mathbf n\,dS$ becomes a constant times $\iint_S dS$, the area. Check your work: with $\mathbf n = \mathbf k$ (so $a = b = 0$, $c = 1$) and $C$ in the $xy$-plane, the formula should reduce to the familiar one.

---

## Problem 4 — The surface x = sin u, y = sin v, z = sin(u + v)

**4.** `[GRAPH]` Investigate the shape of the surface with parametric equations
$$x = \sin u, \qquad y = \sin v, \qquad z = \sin(u + v)$$
Begin by graphing the surface from several viewpoints. Explain what the graphs look like by finding the traces in the horizontal planes $z = 0$, $z = \pm 1$, and $z = \pm\tfrac12$.

> **Figure — The surface for Problem 4 (not in the book; drawn for these notes).** One period $0 \le u, v \le 2\pi$ of the parametrization, which fills the cube $-1 \le x, y, z \le 1$ and folds back on itself.

```plot
{ "type": "3d", "title": "x = sin u, y = sin v, z = sin(u + v)", "width": 480, "height": 400,
  "box": {"x": [-1, 1], "y": [-1, 1], "z": [-1, 1]},
  "view": {"azimuth": 35, "elevation": 25},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [{"x": "sin(u)", "y": "sin(v)", "z": "sin(u + v)", "u": [0, 6.2832], "v": [0, 6.2832], "grid": 36, "color": "#5b8fd1"}] }
```

*Strategy.* Since $|x| \le 1$ and $|y| \le 1$, the surface lives in the cube $[-1,1]^3$. Use the addition formula $\sin(u+v) = \sin u\cos v + \cos u \sin v$ with $\cos u = \pm\sqrt{1 - x^2}$ and $\cos v = \pm\sqrt{1-y^2}$: this gives $z = \pm x\sqrt{1-y^2} \pm y\sqrt{1-x^2}$, so the surface is made of several sheets glued together, one for each choice of signs. For the traces, solve $\sin(u+v) = k$ for $u+v$:

- $z = 0$: $u + v = n\pi$, so $v = n\pi - u$ and $y = \sin v = \pm\sin u = \pm x$. Expect a pair of lines.
- $z = \pm 1$: $u + v = \pm\pi/2 + 2n\pi$, so $\sin v = \pm\cos u$; square and add to get a familiar curve in $x$ and $y$.
- $z = \pm\tfrac12$: $u + v$ is one of two angles; expand $\sin v = \sin(\alpha - u)$ and eliminate $u$ to get a conic (an ellipse tilted along a diagonal).

Compare the traces with the pictures; they explain the "pillow-like" shape and the self-intersections. Plot the sheet $0 \le u, v \le \pi/2$ on its own to see one smooth piece.

---

## Problem 5 — A product rule for the gradient of a dot product

**5.** Prove the identity
$$\nabla(\mathbf F \cdot \mathbf G) = (\mathbf F \cdot \nabla)\mathbf G + (\mathbf G \cdot \nabla)\mathbf F + \mathbf F \times \operatorname{curl}\mathbf G + \mathbf G \times \operatorname{curl}\mathbf F$$

Here $\mathbf F = \langle P_1, Q_1, R_1\rangle$ and $\mathbf G = \langle P_2, Q_2, R_2\rangle$ are vector fields with continuous first partial derivatives, and $(\mathbf F \cdot \nabla)$ is the operator $P_1\,\partial/\partial x + Q_1\,\partial/\partial y + R_1\,\partial/\partial z$ applied to each component of $\mathbf G$ (similarly for $(\mathbf G\cdot\nabla)\mathbf F$).

*Strategy.* There is no shortcut theorem here: it is bookkeeping, so organize it. By symmetry of every term in $x$, $y$, $z$, it is enough to check the $\mathbf i$-components. On the left, the $\mathbf i$-component is $\partial(P_1P_2 + Q_1Q_2 + R_1R_2)/\partial x$; expand it with the product rule into six terms. On the right, write out the $\mathbf i$-component of $\mathbf F \times \operatorname{curl}\mathbf G$ (it is $Q_1(\partial Q_2/\partial x - \partial P_2/\partial y) - R_1(\partial P_2/\partial z - \partial R_2/\partial x)$) and of the other three terms, then watch the "wrong" derivatives such as $Q_1\,\partial P_2/\partial y$ cancel against matching terms of $(\mathbf F\cdot\nabla)\mathbf G$. Index notation with the Levi-Civita symbol makes this a three-line proof if you know it. In fluid mechanics this identity, with $\mathbf F = \mathbf G = \mathbf v$, gives $(\mathbf v\cdot\nabla)\mathbf v = \nabla(\tfrac12|\mathbf v|^2) - \mathbf v \times \operatorname{curl}\mathbf v$, a key step toward Bernoulli's equation.

---

## Problem 6 — Work in a four-stroke engine

> **Figure for Problem 6 (upper) — A four-cylinder engine.** A cut-away drawing of four cylinders side by side, labelled Intake, Compression, Explosion and Exhaust. Each piston is joined by a pivoted connecting rod to a common crankshaft carrying a flywheel; the water jacket around the cylinders is labelled. (A mechanical drawing; not plotted.)

> **Figure for Problem 6 (lower) — The PV cycle.** Pressure $P$ (vertical) against volume $V$ (horizontal). Point ① is at small volume and atmospheric pressure, ② at large volume and the same pressure; the intake stroke runs along the low horizontal line from ① to ②. The compression curve rises from ② up and to the left to ③ (small volume, moderate pressure); ignition jumps straight up from ③ to ④ (same volume, high pressure); the power stroke falls along a curve down and to the right from ④ to ⑤ (large volume, slightly above ②); the pressure then drops from ⑤ to ②, and the exhaust stroke returns from ② to ① just above the intake line. The whole closed path is labelled $C$. The drawing below is schematic: the shapes are right, the numbers are not from the book.

```plot
{ "title": "Figure for Problem 6 — the cycle C in the PV-plane (schematic)", "width": 460, "height": 320,
  "xRange": [0, 1.1], "yRange": [0, 1.1], "xStep": 0.2, "yStep": 0.2, "xLabel": "V", "yLabel": "P",
  "curves": [
    {"data": [[0.2, 0.08], [1.0, 0.08]], "mode": "line", "color": "#1f6fb2"},
    {"data": [[1.0, 0.11], [0.2, 0.11]], "mode": "line", "color": "#7a8597", "arrow": true},
    {"fn": "0.08*pow(1.0/x, 1.3)", "domain": [0.2, 1.0], "color": "#b04a2f"},
    {"data": [[0.2, 0.65], [0.2, 0.98]], "mode": "line", "color": "#b04a2f", "arrow": true},
    {"fn": "0.98*pow(0.2/x, 1.3)", "domain": [0.2, 1.0], "color": "#b04a2f"},
    {"data": [[1.0, 0.12], [1.0, 0.08]], "mode": "line", "color": "#b04a2f"}
  ],
  "points": [
    {"x": 0.2, "y": 0.08, "label": "1"}, {"x": 1.0, "y": 0.08, "label": "2"},
    {"x": 0.2, "y": 0.65, "label": "3"}, {"x": 0.2, "y": 0.98, "label": "4"},
    {"x": 1.0, "y": 0.12, "label": "5"}
  ],
  "annotations": [{"x": 0.45, "y": 0.5, "text": "C", "color": "#b04a2f"}] }
```

**6.** The figure shows the sequence of events in each cylinder of a four-cylinder internal combustion engine. Each piston moves up and down and is linked by a pivoted arm to a rotating crankshaft. Let $P(t)$ and $V(t)$ be the pressure and volume inside one cylinder at time $t$, where $a \le t \le b$ is the time for one complete cycle; the graph shows how $P$ and $V$ change over a cycle. In summary:

- *Intake* (① to ②): the piston moves down and draws in a fuel–air mixture at atmospheric pressure.
- *Compression* (② to ③): with valves closed the piston compresses the mixture; pressure rises, volume falls.
- *Ignition* (③ to ④): the spark ignites the fuel and pressure jumps at almost constant volume.
- *Power* (④ to ⑤): the rapid expansion drives the piston down.
- *Exhaust* (⑤ to ② to ①): the exhaust valve opens, pressure drops, and the flywheel pushes the piston up to expel the waste gases; then the cycle restarts at ①.

(a) Show that the work done on the piston during one cycle of a four-stroke engine is $W = \int_C P\,dV$, where $C$ is the curve in the $PV$-plane shown in the figure.

[*Hint* (Stewart's): Let $x(t)$ be the distance from the piston to the top of the cylinder; the force on the piston is $\mathbf F = A\,P(t)\,\mathbf i$, where $A$ is the area of the top of the piston. Then $W = \int_{C_1}\mathbf F \cdot d\mathbf r$, where $C_1$ is given by $\mathbf r(t) = x(t)\,\mathbf i$, $a \le t \le b$. Alternatively, work directly with Riemann sums.]

(b) Use Formula 16.4.5 to show that the work is the difference of the areas enclosed by the two loops of $C$.

*Strategy.* (a) Follow the hint: $d\mathbf r = x'(t)\,\mathbf i\,dt$, so $W = \int_a^b A\,P(t)\,x'(t)\,dt$. The volume of the cylinder above the piston is $V(t) = A\,x(t)$ (cross-sectional area times height), so $A\,x'(t)\,dt = V'(t)\,dt = dV$, and the integral becomes $\int_C P\,dV$ along the path $t \mapsto (V(t), P(t))$. (b) Formula 16.4.5 gives area as a line integral, $A = \oint x\,dy = -\oint y\,dx$ (and $\tfrac12\oint x\,dy - y\,dx$). Here the horizontal axis is $V$ and the vertical axis is $P$, so $\oint P\,dV$ is the "$\oint y\,dx$" form: it equals *minus* the area for a counterclockwise loop and *plus* the area for a clockwise loop. Split $C$ at the crossing point ② into the big loop (②③④⑤②) and the thin loop between the intake and exhaust lines, decide the direction in which each is traversed, and add the two contributions. The big loop is the useful work; the thin loop is the "pumping loss" of breathing in and out, which is why engineers speak of *net* work.

---

*End of the Chapter 16 Problems Plus. Chapter 17 (Second-Order Differential Equations) begins on p. 1110.*
