# Section 3.9 — Exercises

*Covers pp. 245–247 of the book (PDF pp. 273–275), from the heading "3.9 Exercises" on p. 245 to the end of Exercise 44 at the top of p. 247 (just before Section 3.10). Full set: Exercises 1–44. Stewart's numbering and wording are preserved; I group the exercises by the kind of relating equation they need, with the six exercise figures (the baseball diamond of Exercise 18, the boat and dock of Exercise 20, the pool cross-section of Exercise 26, the gravel pile of Exercise 27, the parallel circuit of Exercise 33 and the carts and pulley of Exercise 36).*

*Legend:*
- `[HINT]` — exercise number boxed in color; homework hint available.
- `[GRAPH]` — graphing-calculator icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

(No exercise in this section carries a graphing or CAS icon.)

**The template for the whole set** (the seven-step strategy of Unit 1). Name every quantity that changes with time; write the given rates and the wanted rate as derivatives with the correct signs (negative for anything decreasing); find a relating equation that holds at *every* instant (Pythagorean Theorem, similar triangles, a volume or area formula, a trigonometric ratio, the Law of Cosines, or a law of science); differentiate both sides with respect to $t$ by the Chain Rule; and only then substitute the snapshot values, getting any missing ones from the undifferentiated equation.

**Formulas you will need**, with every letter defined:
- Sphere of radius $r$: volume $V = \frac{4}{3}\pi r^3$, surface area $S = 4\pi r^2$.
- Cone of base radius $r$ and height $h$: $V = \frac{1}{3}\pi r^2 h$. Cylinder: $V = \pi r^2 h$.
- Triangle with base $b$ and height $h$: $A = \frac{1}{2}bh$. With two sides $a$, $b$ and the angle $\theta$ between them: $A = \frac{1}{2}ab\sin\theta$.
- Law of Cosines: the side $c$ opposite the angle $\theta$ satisfies $c^2 = a^2 + b^2 - 2ab\cos\theta$.
- A trough or pool of length $L$ with cross-sectional area $A(h)$ at water depth $h$: $V = L\cdot A(h)$.

---

## Rates from a geometric formula (Exercises 1–6)

**1.** If $V$ is the volume of a cube with edge length $x$ and the cube expands as time passes, find $dV/dt$ in terms of $dx/dt$.

**2.**
- (a) If $A$ is the area of a circle with radius $r$ and the circle expands as time passes, find $dA/dt$ in terms of $dr/dt$.
- (b) Suppose oil spills from a ruptured tanker and spreads in a circular pattern. If the radius of the oil spill increases at a constant rate of $1$ m/s, how fast is the area of the spill increasing when the radius is $30$ m?

**3.** Each side of a square is increasing at a rate of $6$ cm/s. At what rate is the area of the square increasing when the area of the square is $16\ \text{cm}^2$?

**4.** The length of a rectangle is increasing at a rate of $8$ cm/s and its width is increasing at a rate of $3$ cm/s. When the length is $20$ cm and the width is $10$ cm, how fast is the area of the rectangle increasing?

**5.** A cylindrical tank with radius $5$ m is being filled with water at a rate of $3\ \text{m}^3/\text{min}$. How fast is the height of the water increasing?

**6.** The radius of a sphere is increasing at a rate of $4$ mm/s. How fast is the volume increasing when the diameter is $80$ mm?

**What these train.** One formula, one Chain Rule. Exercise 1 is the template: $V = x^3$ gives $\frac{dV}{dt} = 3x^2\frac{dx}{dt}$. Exercise 3 gives the area, not the side, so recover the side first ($s = 4$). Exercise 4 has two varying lengths, so $A = \ell w$ needs the Product Rule: $\frac{dA}{dt} = \ell\frac{dw}{dt} + w\frac{d\ell}{dt}$, with $\ell$ the length and $w$ the width. In Exercise 5 the radius is constant, so it may be substituted at once and the answer is a constant rate. Exercise 6 says diameter: halve it.

---

## Abstract equations and moving particles (Exercises 7–10)

**7.** If $y = x^3 + 2x$ and $dx/dt = 5$, find $dy/dt$ when $x = 2$.

**8.** If $x^2 + y^2 = 25$ and $dy/dt = 6$, find $dx/dt$ when $y = 4$.

**9.** If $z^2 = x^2 + y^2$, $dx/dt = 2$, and $dy/dt = 3$, find $dz/dt$ when $x = 5$ and $y = 12$.

**10.** A particle moves along the curve $y = \sqrt{1 + x^3}$. As it reaches the point $(2, 3)$, the $y$-coordinate is increasing at a rate of $4$ cm/s. How fast is the $x$-coordinate of the point changing at that instant?

**What these train.** The bare mechanics without a story. Exercise 8 has a trap: $y = 4$ gives $x = \pm 3$, two possible points, so there are two answers of opposite sign. Exercise 9 needs $z = 13$ from the undifferentiated equation. Exercise 10 is easiest after squaring: $y^2 = 1 + x^3$ gives $2y\frac{dy}{dt} = 3x^2\frac{dx}{dt}$.

---

## Problems with the steps spelled out (Exercises 11–14)

**11–14.**
- (a) What quantities are given in the problem?
- (b) What is the unknown?
- (c) Draw a picture of the situation for any time $t$.
- (d) Write an equation that relates the quantities.
- (e) Finish solving the problem.

**11.** A plane flying horizontally at an altitude of $1$ mi and a speed of $500$ m/h passes directly over a radar station. Find the rate at which the distance from the plane to the station is increasing when it is $2$ mi away from the station.

**12.** `[HINT]` If a snowball melts so that its surface area decreases at a rate of $1\ \text{cm}^2/\text{min}$, find the rate at which the diameter decreases when the diameter is $10$ cm.

**13.** A street light is mounted at the top of a $15$-ft-tall pole. A man $6$ ft tall walks away from the pole with a speed of $5$ ft/s along a straight path. How fast is the tip of his shadow moving when he is $40$ ft from the pole?

**14.** At noon, ship A is $150$ km west of ship B. Ship A is sailing east at $35$ km/h and ship B is sailing north at $25$ km/h. How fast is the distance between the ships changing at 4:00 PM?

**What these train.** Stewart makes Steps 1–5 of the strategy explicit, so write each part out. In Exercise 11 the altitude $1$ mi is constant; "2 mi away from the station" is the slanted distance, not the horizontal one (the book prints the speed as "500 m/h", meaning $500$ mi/h). In Exercise 13 the shadow problem is a similar-triangles problem: let $x$ be the man's distance from the pole and $y$ the distance from the pole to the tip of the shadow; then $\frac{15}{y} = \frac{6}{y - x}$, and the tip's speed is $dy/dt$. Notice that the answer does not depend on the $40$ ft at all. In Exercise 14 ship A moves *toward* the point due south of B, so the east–west gap $150 - 35t$ shrinks until it passes zero.

---

## Distances, shadows and a triangle (Exercises 15–22)

**15.** `[HINT]` Two cars start moving from the same point. One travels south at $60$ mi/h and the other travels west at $25$ mi/h. At what rate is the distance between the cars increasing two hours later?

**16.** A spotlight on the ground shines on a wall $12$ m away. If a man $2$ m tall walks from the spotlight toward the building at a speed of $1.6$ m/s, how fast is the length of his shadow on the building decreasing when he is $4$ m from the building?

**17.** A man starts walking north at $4$ ft/s from a point $P$. Five minutes later a woman starts walking south at $5$ ft/s from a point $500$ ft due east of $P$. At what rate are the people moving apart $15$ min after the woman starts walking?

**18.** A baseball diamond is a square with side $90$ ft. A batter hits the ball and runs toward first base with a speed of $24$ ft/s.
- (a) At what rate is his distance from second base decreasing when he is halfway to first base?
- (b) At what rate is his distance from third base increasing at the same moment?

> **Figure (Exercise 18) — The baseball diamond.** A color illustration of a baseball field seen from above: a green fan-shaped outfield, and inside it the square infield (tan base paths with a green interior) turned $45°$ so that home plate is at the bottom corner, first base at the right, second base at the top and third base at the left. A small pitcher's mound sits at the center. A runner is shown on the base path from home toward first base. A dimension line along the side from home plate to first base is labeled $90$ ft.

```plot
{
  "title": "Exercise 18 — the diamond (side 90 ft), runner halfway to first",
  "width": 440, "height": 420,
  "xRange": [-135, 135], "yRange": [-20, 175],
  "xStep": 20, "yStep": 20,
  "xLabel": "", "yLabel": "",
  "fills": [
    {"polygon": [[0, 0], [63.64, 63.64], [0, 127.28], [-63.64, 63.64]], "color": "#c8a46a", "opacity": 0.35}
  ],
  "curves": [
    {"param": {"x": "160*cos(t)", "y": "160*sin(t)"}, "t": [0.7854, 2.3562], "color": "#2e7d32", "width": 1.6}
  ],
  "lines": [
    {"from": [0, 0], "to": [113.14, 113.14], "color": "#2e7d32", "width": 1.2},
    {"from": [0, 0], "to": [-113.14, 113.14], "color": "#2e7d32", "width": 1.2},
    {"from": [31.82, 31.82], "to": [0, 127.28], "color": "#1f9bd1", "dash": "5 4"},
    {"from": [31.82, 31.82], "to": [-63.64, 63.64], "color": "#c2185b", "dash": "5 4"}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "label": "home", "labelDx": 8, "labelDy": 4},
    {"x": 63.64, "y": 63.64, "style": "filled", "label": "1st", "labelDx": 8, "labelDy": 4},
    {"x": 0, "y": 127.28, "style": "filled", "label": "2nd", "labelDx": 8, "labelDy": -6},
    {"x": -63.64, "y": 63.64, "style": "filled", "label": "3rd", "labelAnchor": "end", "labelDx": -8, "labelDy": 4},
    {"x": 0, "y": 63.64, "style": "open", "label": "mound", "labelDx": 6, "labelDy": -4},
    {"x": 31.82, "y": 31.82, "style": "filled", "color": "#c2185b", "label": "runner", "labelDx": 8, "labelDy": 10}
  ],
  "annotations": [
    {"x": 58, "y": 22, "text": "90 ft"}
  ]
}
```

**19.** `[HINT]` The altitude of a triangle is increasing at a rate of $1$ cm/min while the area of the triangle is increasing at a rate of $2\ \text{cm}^2/\text{min}$. At what rate is the base of the triangle changing when the altitude is $10$ cm and the area is $100\ \text{cm}^2$?

**20.** A boat is pulled into a dock by a rope attached to the bow of the boat and passing through a pulley on the dock that is $1$ m higher than the bow of the boat. If the rope is pulled in at a rate of $1$ m/s, how fast is the boat approaching the dock when it is $8$ m from the dock?

> **Figure (Exercise 20) — The boat and the dock.** A color illustration: a white motorboat on light blue water at the left, and a wooden dock on posts at the right. A rope runs from the bow of the boat up to a pulley at the edge of the dock, which is a little higher than the bow, and on past it. Geometrically: a right triangle whose vertical leg is the constant $1$ m height of the pulley above the bow, whose horizontal leg is the boat's distance $x$ from the dock, and whose hypotenuse is the length $\ell$ of rope between bow and pulley. The schematic below shows that triangle at the moment $x = 8$.

```plot
{
  "title": "Exercise 20 — rope ℓ from bow to pulley; x² + 1² = ℓ²",
  "width": 460, "height": 260,
  "xRange": [-10, 2], "yRange": [-1, 2.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "", "yLabel": "",
  "fills": [
    {"polygon": [[-10, -1], [2, -1], [2, -0.1], [-10, -0.1]], "color": "#7fc4e8", "opacity": 0.3}
  ],
  "lines": [
    {"from": [-8, 0], "to": [0, 1], "color": "#b07a2f", "width": 2.2},
    {"from": [0, 0], "to": [0, 1], "color": "#555", "dash": "4 4"},
    {"from": [-8, 0], "to": [0, 0], "color": "#555", "dash": "4 4"},
    {"from": [0, 1], "to": [1.8, 1], "color": "#7a5230", "width": 3},
    {"from": [0.2, 1], "to": [0.2, -1], "color": "#7a5230", "width": 2},
    {"from": [1.6, 1], "to": [1.6, -1], "color": "#7a5230", "width": 2},
    {"from": [-9.6, 0], "to": [-8, 0], "color": "#1f2430", "width": 3}
  ],
  "points": [
    {"x": -8, "y": 0, "style": "filled", "label": "bow", "labelDx": -10, "labelDy": 16},
    {"x": 0, "y": 1, "style": "open", "label": "pulley", "labelDx": -20, "labelDy": -10}
  ],
  "annotations": [
    {"x": -4.2, "y": -0.35, "text": "x"},
    {"x": 0.12, "y": 0.45, "text": "1"},
    {"x": -4.3, "y": 0.75, "text": "ℓ", "color": "#b07a2f"}
  ]
}
```

**21.** At noon, ship A is $100$ km west of ship B. Ship A is sailing south at $35$ km/h and ship B is sailing north at $25$ km/h. How fast is the distance between the ships changing at 4:00 PM?

**22.** A particle is moving along the curve $y = \sqrt{x}$. As the particle passes through the point $(4, 2)$, its $x$-coordinate increases at a rate of $3$ cm/s. How fast is the distance from the particle to the origin changing at this instant?

**What these train.** Pythagoras with one or more moving legs, plus two similar-triangle shadow problems. In Exercise 15 the legs are $60t$ and $25t$, so the distance is proportional to $t$ and its rate is constant. In Exercise 16 the shadow on the wall comes from similar triangles with the light at ground level: if $x$ is the man's distance from the spotlight and $y$ the height of the shadow, then $\frac{y}{12} = \frac{2}{x}$. In Exercise 17 count the man's head start: after the woman has walked $15$ min, he has walked $20$ min; the vertical gap is the *sum* of their distances because they walk in opposite directions. In Exercise 18 put the batter at distance $x$ from home; his distance to second base is the hypotenuse of a right triangle with legs $90 - x$ and $90$, and to third base with legs $x$ and $90$. In Exercise 20 the constant leg is the $1$ m height; the rope length $\ell$ is decreasing, so $d\ell/dt = -1$. Exercise 21 has the ships moving in opposite directions, so the north–south gap grows at $35 + 25 = 60$ km/h while the east–west gap stays $100$ km. In Exercise 22 the distance from the origin is $D = \sqrt{x^2 + y^2} = \sqrt{x^2 + x}$, a function of $x$ alone.

---

## Tanks, troughs and piles (Exercises 23–27)

**23.** Water is leaking out of an inverted conical tank at a rate of $10{,}000\ \text{cm}^3/\text{min}$ at the same time that water is being pumped into the tank at a constant rate. The tank has height $6$ m and the diameter at the top is $4$ m. If the water level is rising at a rate of $20$ cm/min when the height of the water is $2$ m, find the rate at which water is being pumped into the tank.

**24.** A trough is $10$ ft long and its ends have the shape of isosceles triangles that are $3$ ft across at the top and have a height of $1$ ft. If the trough is being filled with water at a rate of $12\ \text{ft}^3/\text{min}$, how fast is the water level rising when the water is $6$ inches deep?

**25.** `[HINT]` A water trough is $10$ m long and a cross-section has the shape of an isosceles trapezoid that is $30$ cm wide at the bottom, $80$ cm wide at the top, and has height $50$ cm. If the trough is being filled with water at the rate of $0.2\ \text{m}^3/\text{min}$, how fast is the water level rising when the water is $30$ cm deep?

**26.** A swimming pool is $20$ ft wide, $40$ ft long, $3$ ft deep at the shallow end, and $9$ ft deep at its deepest point. A cross-section is shown in the figure. If the pool is being filled at a rate of $0.8\ \text{ft}^3/\text{min}$, how fast is the water level rising when the depth at the deepest point is $5$ ft?

> **Figure (Exercise 26) — Cross-section of the pool.** The long side of the pool, $40$ ft, shown in profile. From the left rim the wall drops vertically $3$ ft, then slopes down to the deep floor over a horizontal run of $6$ ft; the flat deep floor runs $12$ ft; a long ramp rises over a horizontal run of $16$ ft to the shallow floor, which runs the final $6$ ft to the right wall. Dimension lines below the profile read $6$, $12$, $16$, $6$; on the right, dimension lines show the shallow depth $3$ and the further drop $6$ to the deep floor (total depth $9$). The lower part of the pool is shaded light blue (water), with its surface level with the shallow floor.

```plot
{
  "title": "Exercise 26 — pool profile (ft): depths 3 and 9; runs 6, 12, 16, 6",
  "width": 520, "height": 280,
  "xRange": [-2, 42], "yRange": [-11, 1.5],
  "xStep": 2, "yStep": 1,
  "xLabel": "length (ft)", "yLabel": "depth",
  "fills": [
    {"polygon": [[0, -3], [6, -9], [18, -9], [34, -3]], "color": "#1f9bd1", "opacity": 0.3}
  ],
  "lines": [
    {"from": [0, 0], "to": [0, -3], "color": "#1f2430", "width": 2},
    {"from": [0, -3], "to": [6, -9], "color": "#1f2430", "width": 2},
    {"from": [6, -9], "to": [18, -9], "color": "#1f2430", "width": 2},
    {"from": [18, -9], "to": [34, -3], "color": "#1f2430", "width": 2},
    {"from": [34, -3], "to": [40, -3], "color": "#1f2430", "width": 2},
    {"from": [40, -3], "to": [40, 0], "color": "#1f2430", "width": 2},
    {"from": [6, -10.5], "to": [6, -9.5], "color": "#888"},
    {"from": [18, -10.5], "to": [18, -9.5], "color": "#888"},
    {"from": [34, -10.5], "to": [34, -9.5], "color": "#888"}
  ],
  "annotations": [
    {"x": 2.6, "y": -10.4, "text": "6"},
    {"x": 11.5, "y": -10.4, "text": "12"},
    {"x": 25.5, "y": -10.4, "text": "16"},
    {"x": 36.6, "y": -10.4, "text": "6"},
    {"x": 40.6, "y": -1.5, "text": "3"},
    {"x": 36, "y": -6, "text": "6 more"}
  ]
}
```

**27.** `[HINT]` Gravel is being dumped from a conveyor belt at a rate of $30\ \text{ft}^3/\text{min}$, and its coarseness is such that it forms a pile in the shape of a cone whose base diameter and height are always equal. How fast is the height of the pile increasing when the pile is $10$ ft high?

> **Figure (Exercise 27) — The gravel pile.** A color illustration: a gray conveyor belt with cleats slants up from the left to a roller at its top right end, from which gravel falls onto a sand-colored cone standing upright on the ground below. A dashed vertical line runs from the apex to the center of the circular base, and a dashed radius runs from the center to the edge of the base; small tick marks on the height and on the base diameter indicate that the two are equal.

```plot
{
  "type": "3d",
  "title": "Exercise 27 — cone with height = base diameter (h = 10, r = 5)",
  "width": 440, "height": 380,
  "box": {"x": [-6, 6], "y": [-6, 6], "z": [0, 10.5]},
  "view": {"azimuth": 35, "elevation": 15},
  "aspect": "equal",
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "(5 - v/2)*cos(u)", "y": "(5 - v/2)*sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 10], "grid": 26, "color": "#d9b56b", "opacity": 0.9}
  ],
  "curves3d": [
    {"x": "5*cos(t)", "y": "5*sin(t)", "z": "0", "t": [0, 6.2832], "color": "#8a6a2f"},
    {"x": "0", "y": "0", "z": "t", "t": [0, 10], "color": "#1f2430", "dash": "4 4"},
    {"x": "t", "y": "0", "z": "0", "t": [0, 5], "color": "#1f2430", "dash": "4 4"}
  ],
  "points3d": [{"at": [0, 0, 10], "label": "apex"}]
}
```

**What these train.** Volume of water or gravel as a function of the depth alone, then $\frac{dV}{dt} = (\text{surface area}) \cdot \frac{dh}{dt}$. Exercise 23 combines two flows: the net rate $\frac{dV}{dt}$ is (pump rate) $-\ 10{,}000$, and the tank's ratio is $r/h = 2/6$ (radius $2$ m, half of the $4$ m diameter); work in centimeters throughout. In Exercise 24 the triangular end at depth $h$ has width $3h$ (similar triangles), so $V = 10\cdot\frac{1}{2}(3h)h$; and $6$ inches is $\frac{1}{2}$ ft. Exercise 26 is a two-regime problem: at depth $5$ ft at the deepest point the water has not yet reached the shallow floor (that happens at depth $6$), so its cross-section is a trapezoid whose top width you find by similar triangles on both sloping sides. Exercise 27 is Example 3 turned right side up.

---

## Angles (Exercises 28–30)

**28.** A kite $100$ ft above the ground moves horizontally at a speed of $8$ ft/s. At what rate is the angle between the string and the horizontal decreasing when $200$ ft of string has been let out?

**29.** Two sides of a triangle are $4$ m and $5$ m in length and the angle between them is increasing at a rate of $0.06$ rad/s. Find the rate at which the area of the triangle is increasing when the angle between the sides of fixed length is $\pi/3$.

**30.** How fast is the angle between the ladder and the ground changing in Example 2 when the bottom of the ladder is $6$ ft from the wall?

**What these train.** Relations with a trigonometric function of an angle, as in Example 5. In Exercise 28, with $x$ the horizontal distance to the kite and $\theta$ the angle of the string, $\tan\theta = \frac{100}{x}$; the snapshot ($200$ ft of string, height $100$) makes $\theta = \pi/6$. Exercise 29 uses $A = \frac{1}{2}(4)(5)\sin\theta$. In Exercise 30 use $\cos\theta = \frac{x}{10}$ (or $\sin\theta = \frac{y}{10}$) with $\theta$ the angle at the foot of the ladder; the answer is in rad/s.

---

## Laws from science (Exercises 31–34)

**31.** `[HINT]` Boyle's Law states that when a sample of gas is compressed at a constant temperature, the pressure $P$ and volume $V$ satisfy the equation $PV = C$, where $C$ is a constant. Suppose that at a certain instant the volume is $600\ \text{cm}^3$, the pressure is $150$ kPa, and the pressure is increasing at a rate of $20$ kPa/min. At what rate is the volume decreasing at this instant?

**32.** When air expands adiabatically (without gaining or losing heat), its pressure $P$ and volume $V$ are related by the equation $PV^{1.4} = C$, where $C$ is a constant. Suppose that at a certain instant the volume is $400\ \text{cm}^3$ and the pressure is $80$ kPa and is decreasing at a rate of $10$ kPa/min. At what rate is the volume increasing at this instant?

**33.** If two resistors with resistances $R_1$ and $R_2$ are connected in parallel, as in the figure, then the total resistance $R$, measured in ohms ($\Omega$), is given by

$$\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2}$$

If $R_1$ and $R_2$ are increasing at rates of $0.3\ \Omega/\text{s}$ and $0.2\ \Omega/\text{s}$, respectively, how fast is $R$ changing when $R_1 = 80\ \Omega$ and $R_2 = 100\ \Omega$?

> **Figure (Exercise 33) — Two resistors in parallel.** A circuit diagram drawn in blue: a rectangle of wire. The left side contains a battery (the two-plate symbol, a long and a short parallel line). A middle vertical branch joining the top and bottom wires contains a zigzag resistor labeled $R_1$, and the right side of the rectangle contains a second zigzag resistor labeled $R_2$. Current from the battery splits between the two branches.

```plot
{
  "title": "Exercise 33 — R₁ and R₂ in parallel",
  "width": 440, "height": 260,
  "xRange": [-1, 11], "yRange": [-0.5, 4.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "", "yLabel": "",
  "lines": [
    {"from": [0, 4], "to": [10, 4], "color": "#1f9bd1", "width": 1.8},
    {"from": [0, 0], "to": [10, 0], "color": "#1f9bd1", "width": 1.8},
    {"from": [0, 0], "to": [0, 1.85], "color": "#1f9bd1", "width": 1.8},
    {"from": [0, 2.15], "to": [0, 4], "color": "#1f9bd1", "width": 1.8},
    {"from": [-0.5, 1.85], "to": [0.5, 1.85], "color": "#1f9bd1", "width": 2.4},
    {"from": [-0.25, 2.15], "to": [0.25, 2.15], "color": "#1f9bd1", "width": 2.4},
    {"from": [5, 0], "to": [5, 1.2], "color": "#1f9bd1", "width": 1.8},
    {"from": [5, 2.8], "to": [5, 4], "color": "#1f9bd1", "width": 1.8},
    {"from": [10, 0], "to": [10, 1.2], "color": "#1f9bd1", "width": 1.8},
    {"from": [10, 2.8], "to": [10, 4], "color": "#1f9bd1", "width": 1.8}
  ],
  "curves": [
    {"data": [[5, 1.2], [5.3, 1.35], [4.7, 1.6], [5.3, 1.85], [4.7, 2.1], [5.3, 2.35], [4.7, 2.6], [5, 2.8]], "mode": "line", "color": "#1f9bd1", "width": 1.8},
    {"data": [[10, 1.2], [10.3, 1.35], [9.7, 1.6], [10.3, 1.85], [9.7, 2.1], [10.3, 2.35], [9.7, 2.6], [10, 2.8]], "mode": "line", "color": "#1f9bd1", "width": 1.8}
  ],
  "annotations": [
    {"x": 5.5, "y": 2.3, "text": "R₁"},
    {"x": 10.4, "y": 2.3, "text": "R₂"}
  ]
}
```

**34.** Brain weight $B$ as a function of body weight $W$ in fish has been modeled by the power function $B = 0.007W^{2/3}$, where $B$ and $W$ are measured in grams. A model for body weight as a function of body length $L$ (measured in centimeters) is $W = 0.12L^{2.53}$. If, over $10$ million years, the average length of a certain species of fish evolved from $15$ cm to $20$ cm at a constant rate, how fast was this species' brain growing when the average length was $18$ cm?

**What these train.** The relation is given; the work is differentiation and bookkeeping. Exercises 31 and 32 need the Product Rule on $PV$ and $PV^{1.4}$ (in 32, $\frac{d}{dt}V^{1.4} = 1.4V^{0.4}\frac{dV}{dt}$), and in 32 the pressure is *decreasing*, so $dP/dt = -10$. Exercise 33: differentiate $R^{-1} = R_1^{-1} + R_2^{-1}$ implicitly, $-R^{-2}\frac{dR}{dt} = -R_1^{-2}\frac{dR_1}{dt} - R_2^{-2}\frac{dR_2}{dt}$, after finding $R = \frac{400}{9}\ \Omega$ from the undifferentiated law. Exercise 34 is a three-link chain, $\frac{dB}{dt} = \frac{dB}{dW}\frac{dW}{dL}\frac{dL}{dt}$, with the constant rate $\frac{dL}{dt} = \frac{5\text{ cm}}{10^7\text{ yr}}$; the answer is a tiny number of grams per year, so keep the units straight. Power laws such as these ("allometry") appear across biology and economics, and their rates always come out as a multiple of the quantity itself divided by the input.

---

## Harder geometry and trigonometry (Exercises 35–44)

**35.** Two sides of a triangle have lengths $12$ m and $15$ m. The angle between them is increasing at a rate of $2°/\text{min}$. How fast is the length of the third side increasing when the angle between the sides of fixed length is $60°$?

**36.** Two carts, A and B, are connected by a rope $39$ ft long that passes over a pulley $P$ (see the figure). The point $Q$ is on the floor $12$ ft directly beneath $P$ and between the carts. Cart A is being pulled away from $Q$ at a speed of $2$ ft/s. How fast is cart B moving toward $Q$ at the instant when cart A is $5$ ft from $Q$?

> **Figure (Exercise 36) — Two carts and a pulley.** A horizontal ceiling line at the top with a pulley $P$ hanging from it at the center. Directly below, on the floor line, is the point $Q$; a dashed vertical line from $P$ to $Q$ is labeled $12$ ft. Two carts on wheels sit on the floor, cart A to the left of $Q$ and cart B to the right; a rope (drawn as a dotted pink line) runs from cart A up to the pulley and down to cart B. Arrows under the carts point left: A is being pulled away from $Q$ (to the left), and B moves toward $Q$ (also to the left). The two rope segments are the hypotenuses of two right triangles that share the vertical leg $PQ = 12$.

```plot
{
  "title": "Exercise 36 — rope AP + PB = 39 ft over the pulley, PQ = 12 ft",
  "width": 480, "height": 280,
  "xRange": [-20, 20], "yRange": [-3, 15],
  "xStep": 5, "yStep": 3,
  "xLabel": "", "yLabel": "",
  "lines": [
    {"from": [-18, 14], "to": [18, 14], "color": "#1f2430", "width": 1.6},
    {"from": [-19, 0], "to": [19, 0], "color": "#1f2430", "width": 1.6},
    {"from": [0, 14], "to": [0, 12], "color": "#1f2430"},
    {"from": [0, 12], "to": [0, 0], "color": "#1f9bd1", "dash": "4 4"},
    {"from": [-15.37, 0.8], "to": [0, 12], "color": "#c2185b", "width": 1.8, "dash": "2 3"},
    {"from": [15.37, 0.8], "to": [0, 12], "color": "#c2185b", "width": 1.8, "dash": "2 3"},
    {"from": [-17.2, 0.3], "to": [-13.5, 0.3], "color": "#c8a46a", "width": 8},
    {"from": [13.5, 0.3], "to": [17.2, 0.3], "color": "#c8a46a", "width": 8}
  ],
  "arrows": [
    {"from": [-14, -1.8], "to": [-18, -1.8], "color": "#1f9bd1"},
    {"from": [17, -1.8], "to": [13, -1.8], "color": "#1f9bd1"}
  ],
  "points": [
    {"x": 0, "y": 12, "style": "open", "label": "P", "labelDx": 8, "labelDy": -4},
    {"x": 0, "y": 0, "style": "filled", "label": "Q", "labelDx": 6, "labelDy": 14},
    {"x": -15.37, "y": 0.8, "style": "filled", "label": "A", "labelDx": -4, "labelDy": -10},
    {"x": 15.37, "y": 0.8, "style": "filled", "label": "B", "labelDx": -4, "labelDy": -10}
  ],
  "annotations": [
    {"x": 0.6, "y": 6, "text": "12 ft"}
  ]
}
```

**37.** `[HINT]` A television camera is positioned $4000$ ft from the base of a rocket launching pad. The angle of elevation of the camera has to change at the correct rate in order to keep the rocket in sight. Also, the mechanism for focusing the camera has to take into account the increasing distance from the camera to the rising rocket. Let's assume the rocket rises vertically and its speed is $600$ ft/s when it has risen $3000$ ft.
- (a) How fast is the distance from the television camera to the rocket changing at that moment?
- (b) If the television camera is always kept aimed at the rocket, how fast is the camera's angle of elevation changing at that same moment?

**38.** A lighthouse is located on a small island $3$ km away from the nearest point $P$ on a straight shoreline and its light makes four revolutions per minute. How fast is the beam of light moving along the shoreline when it is $1$ km from $P$?

**39.** A plane flies horizontally at an altitude of $5$ km and passes directly over a tracking telescope on the ground. When the angle of elevation is $\pi/3$, this angle is decreasing at a rate of $\pi/6$ rad/min. How fast is the plane traveling at that time?

**40.** A Ferris wheel with a radius of $10$ m is rotating at a rate of one revolution every $2$ minutes. How fast is a rider rising when his seat is $16$ m above ground level?

**41.** A plane flying with a constant speed of $300$ km/h passes over a ground radar station at an altitude of $1$ km and climbs at an angle of $30°$. At what rate is the distance from the plane to the radar station increasing a minute later?

**42.** Two people start from the same point. One walks east at $3$ mi/h and the other walks northeast at $2$ mi/h. How fast is the distance between the people changing after $15$ minutes?

**43.** `[HINT]` A runner sprints around a circular track of radius $100$ m at a constant speed of $7$ m/s. The runner's friend is standing at a distance $200$ m from the center of the track. How fast is the distance between the friends changing when the distance between them is $200$ m?

**44.** The minute hand on a watch is $8$ mm long and the hour hand is $4$ mm long. How fast is the distance between the tips of the hands changing at one o'clock?

**What these train.** The capstone set, where choosing the relation is the whole difficulty.
- **Law of Cosines problems (35, 41, 42, 43, 44).** Two sides and the angle between them determine the third side, $c^2 = a^2 + b^2 - 2ab\cos\theta$. In 35 the sides are fixed and $\theta$ moves (convert $2°$/min to $\frac{\pi}{90}$ rad/min). In 41 and 42 the angle is fixed ($120°$ between the climb path and the line down to the station, which sits $1$ km below the overpass point; $45°$ between east and northeast) and a side grows. In 43 and 44 the sides are fixed and the angle moves at a known angular rate: the runner's central angle changes at $\frac{7}{100}$ rad/s; the minute hand gains on the hour hand at $2\pi - \frac{2\pi}{12} = \frac{11\pi}{6}$ rad/h.
- **Two right triangles sharing a leg (36).** $\sqrt{x_A^2 + 144} + \sqrt{x_B^2 + 144} = 39$, where $x_A$ and $x_B$ are the carts' distances from $Q$; differentiate and find $x_B$ from the undifferentiated equation.
- **Tangent of a rotating angle (37b, 38, 39).** A beam or line of sight at angle $\theta$ from a fixed perpendicular distance $d$ reaches the point $x = d\tan\theta$. In 38 the light turns at $4$ revolutions per minute, which is $8\pi$ rad/min.
- **Circular motion (40).** Height of the seat $= 10 + 10\sin\theta$ (center $10$ m up), with $\frac{d\theta}{dt} = \pi$ rad/min.

---

## Study guide

**Must-do (the core skills):**
- **2, 6** — one formula, one Chain Rule; the warm-up for everything else.
- **8, 9** — the bare mechanics, including finding a missing snapshot value and noticing two possible points.
- **13** — the street-light shadow: similar triangles, and the surprise that the answer does not depend on the man's position.
- **15 or 14** — two moving objects and the Pythagorean Theorem, as in Example 4.
- **20** — the boat and pulley; a classic with a counterintuitive answer (the boat moves *faster* than the rope).
- **24 or 25** — a trough: cross-sectional area as a function of depth, with a units conversion.
- **27** — the cone pile, Example 3 reversed.
- **31** — Boyle's Law with the Product Rule.
- **37** — distance and angle in one problem, both parts.

**High value (targeted):**
- **18** — the baseball diamond, a well-known exam problem.
- **23** — net flow (inflow minus leak) in a conical tank.
- **30** — Example 2 revisited with an angle.
- **33** — implicit differentiation of reciprocals.
- **35, 43** — the Law of Cosines with a changing angle; remember radians.
- **36** — two right triangles sharing a side.

**Medium value (pick a few):** 1, 3, 4, 5, 7, 10, 11, 12, 16, 17, 19, 21, 22, 26, 28, 29, 32, 34, 38, 39, 40, 41, 42, 44.

**For quantitative work.** Exercise 34 is a chain of two power laws, and its rate multiplies the sensitivities along the chain, exactly as a hedge ratio or an elasticity does in finance and economics. Exercises 31–33 show the general pattern for any conserved or constrained quantity (a fixed product $PV$, a fixed formula for $R$): differentiate the constraint and the rates must balance. Exercises 37 and 38 are the tracking problems that sizing a camera or radar mount requires.

---

*End of Unit 3 of Section 3.9 (the exercises). Section 3.10 — Linear Approximations and Differentials comes next.*
