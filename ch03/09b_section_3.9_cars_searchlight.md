# Section 3.9 — Related Rates (Part B): Two Cars and a Searchlight

*Covers pp. 244–245 of the book (PDF pp. 272–273), from Example 4 at the top of p. 244 to the end of Example 5 just above the Section 3.9 exercises on p. 245. Two more illustrations of the strategy: cars approaching an intersection (Example 4, Figure 4), where the relating equation is the Pythagorean Theorem with three moving lengths, and a searchlight tracking a walker (Example 5, Figure 5), where the relating equation is trigonometric. The unit closes with a catalog of relating equations and a checklist of the classic traps, to prepare for the exercises.*

---

## Recap: the seven steps

From Unit 1, the strategy for related rates: (1) read the problem; (2) draw a diagram; (3) name every quantity that varies with time; (4) write the given rates and the wanted rate as derivatives; (5) write an equation relating the quantities, using the geometry to eliminate variables if needed; (6) differentiate both sides with respect to $t$ by the Chain Rule; (7) only then substitute the snapshot values and solve. Examples 4 and 5 run through these steps in two new settings.

---

### Example 4 — Two cars approaching an intersection

Car A is traveling west at $50$ mi/h and car B is traveling north at $60$ mi/h. Both are headed for the intersection of the two roads. At what rate are the cars approaching each other when car A is $0.3$ mi and car B is $0.4$ mi from the intersection?

***Solution.*** We draw Figure 4, where $C$ is the intersection of the roads. At a given time $t$, let $x$ be the distance from car A to $C$, let $y$ be the distance from car B to $C$, and let $z$ be the distance between the cars, where $x$, $y$, and $z$ are measured in miles.

> **Figure 4 — Two cars heading for the intersection.** Two perpendicular roads: a horizontal road running east from the intersection $C$ (at the upper left) and a vertical road running south from $C$. Car A is a point on the horizontal road to the right of $C$, at distance $x$ (labeled along the road), with a pink arrow pointing **left** (west, toward $C$). Car B is a point on the vertical road below $C$, at distance $y$ (labeled along the road), with a blue arrow pointing **up** (north, toward $C$). A straight segment labeled $z$ joins A and B: the hypotenuse of the right triangle $ACB$, with the right angle at $C$.

```plot
{
  "title": "Figure 4 — x = CA, y = CB, z = AB (snapshot x = 0.3, y = 0.4, z = 0.5)",
  "width": 460, "height": 400,
  "xRange": [-0.12, 0.42], "yRange": [-0.5, 0.08],
  "xStep": 0.1, "yStep": 0.1,
  "xLabel": "", "yLabel": "",
  "lines": [
    {"from": [0, 0], "to": [0.4, 0], "color": "#1f2430", "width": 2},
    {"from": [0, 0], "to": [0, -0.48], "color": "#1f2430", "width": 2},
    {"from": [0.3, 0], "to": [0, -0.4], "color": "#555", "width": 1.6},
    {"from": [0, -0.025], "to": [0.02, -0.025], "color": "#1f2430"},
    {"from": [0.02, -0.025], "to": [0.02, 0], "color": "#1f2430"}
  ],
  "arrows": [
    {"from": [0.27, 0.025], "to": [0.19, 0.025], "color": "#c2185b", "label": "50 mi/h", "labelDx": -10, "labelDy": -8},
    {"from": [-0.035, -0.4], "to": [-0.035, -0.3], "color": "#1f9bd1", "label": "60 mi/h", "labelDx": -45, "labelDy": -8}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "label": "C", "labelDx": -14, "labelDy": -8},
    {"x": 0.3, "y": 0, "style": "filled", "label": "A", "labelDx": 6, "labelDy": -8},
    {"x": 0, "y": -0.4, "style": "filled", "label": "B", "labelDx": -16, "labelDy": 4}
  ],
  "annotations": [
    {"x": 0.14, "y": -0.035, "text": "x"},
    {"x": 0.015, "y": -0.2, "text": "y"},
    {"x": 0.16, "y": -0.2, "text": "z"}
  ]
}
```

We are given that $dx/dt = -50$ mi/h and $dy/dt = -60$ mi/h. (**The derivatives are negative because $x$ and $y$ are decreasing.**) We are asked to find $dz/dt$. The equation that relates $x$, $y$, and $z$ is given by the Pythagorean Theorem:

$$z^2 = x^2 + y^2$$

where $x$ and $y$ are the legs of the right triangle and $z$ its hypotenuse. Differentiating each side with respect to $t$, we have

$$2z\,\frac{dz}{dt} = 2x\,\frac{dx}{dt} + 2y\,\frac{dy}{dt}$$

$$\frac{dz}{dt} = \frac{1}{z}\left(x\,\frac{dx}{dt} + y\,\frac{dy}{dt}\right)$$

When $x = 0.3$ mi and $y = 0.4$ mi, the Pythagorean Theorem gives $z = 0.5$ mi (since $z = \sqrt{0.09 + 0.16} = \sqrt{0.25}$), so

$$\frac{dz}{dt} = \frac{1}{0.5}\big[0.3(-50) + 0.4(-60)\big] = \frac{1}{0.5}(-15 - 24) = \frac{-39}{0.5}$$

$$= -78\ \text{mi/h}$$

**The cars are approaching each other at a rate of $78$ mi/h.**

**Signs are set by the variables, not by the compass.** The cars move west and north, but what matters is what happens to the lengths you named: $x$ (A's distance to $C$) shrinks, so $dx/dt < 0$; $y$ shrinks, so $dy/dt < 0$. Had car A been driving *away* from the intersection, $dx/dt$ would be $+50$. The most common error in this kind of problem is entering speeds as positive numbers when the corresponding distances are decreasing. Decide the sign of each given rate by asking: *is the quantity I named getting bigger or smaller?*

**Sanity check on the size.** The closing speed $78$ mi/h lies between $60$ (the larger speed) and $110$ (the sum of the speeds). It cannot be $110$ because the cars are not moving head-on along the line joining them. In fact $\frac{x}{z}\frac{dx}{dt}$ is the part of A's velocity along the line $AB$: the factor $\frac{x}{z} = \frac{0.3}{0.5} = \cos(\angle CAB)$ projects it onto that line, and likewise $\frac{y}{z} = 0.8$ for B. So $\frac{dz}{dt} = 0.6(-50) + 0.8(-60) = -30 - 48 = -78$: each car contributes only the component of its velocity that points along the segment joining them. This is the vector idea of a *projection*, made precise with dot products in Section 12.3.

**Where you see this.** Radar and air-traffic control compute exactly this "range rate" $dz/dt$ (how fast a target's distance is changing) from the motion of two objects; it is also the quantity measured by Doppler radar.

---

### Example 5 — A searchlight tracking a walker

A man walks along a straight path at a speed of $4$ ft/s. A searchlight is located on the ground $20$ ft from the path and is kept focused on the man. At what rate is the searchlight rotating when the man is $15$ ft from the point on the path closest to the searchlight?

***Solution.*** We draw Figure 5 and let $x$ be the distance from the man to the point on the path closest to the searchlight. We let $\theta$ be the angle between the beam of the searchlight and the perpendicular to the path.

> **Figure 5 — The searchlight and the walker.** A color illustration: a straight path drawn as a horizontal line across a green lawn under a pale blue sky. A searchlight sits on the ground at the lower left, $20$ ft from the path (the perpendicular segment from the light to the path is labeled $20$, with a small right-angle mark where it meets the path). A man in a pink shirt walks along the path to the right; the distance from the foot of the perpendicular to the man is labeled $x$. A pale yellow cone of light, the beam, fans from the searchlight past the man, and a dark line runs from the light to the man along the beam. The angle at the light between the perpendicular and the beam is labeled $\theta$. Geometrically: a right triangle with legs $20$ (adjacent to $\theta$) and $x$ (opposite $\theta$).

```plot
{
  "title": "Figure 5 — tan θ = x/20 (snapshot x = 15, beam length 25)",
  "width": 460, "height": 380,
  "xRange": [-6, 30], "yRange": [-3, 28],
  "xStep": 5, "yStep": 5,
  "xLabel": "", "yLabel": "",
  "fills": [
    {"polygon": [[0, 0], [12.5, 26], [24, 26]], "color": "#f2d64b", "opacity": 0.3}
  ],
  "lines": [
    {"type": "horizontal", "y": 20, "color": "#2e7d32", "width": 2},
    {"from": [0, 0], "to": [0, 20], "color": "#1f2430", "width": 1.8},
    {"from": [0, 0], "to": [15, 20], "color": "#1f2430", "width": 1.8},
    {"from": [0, 19], "to": [1, 19], "color": "#1f2430"},
    {"from": [1, 19], "to": [1, 20], "color": "#1f2430"}
  ],
  "curves": [
    {"param": {"x": "4*sin(t)", "y": "4*cos(t)"}, "t": [0, 0.6435], "color": "#b04a2f", "width": 1.6}
  ],
  "arrows": [
    {"from": [16, 22.5], "to": [21, 22.5], "color": "#c2185b", "label": "4 ft/s", "labelDx": 4, "labelDy": 4}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "label": "searchlight", "labelDx": 6, "labelDy": 12},
    {"x": 15, "y": 20, "style": "filled", "color": "#c2185b", "label": "man", "labelDx": 4, "labelDy": 14}
  ],
  "annotations": [
    {"x": -2.5, "y": 10, "text": "20"},
    {"x": 7.5, "y": 21, "text": "x"},
    {"x": 1.4, "y": 5.6, "text": "θ", "color": "#b04a2f"},
    {"x": 25, "y": 18.5, "text": "path", "color": "#2e7d32"}
  ]
}
```

We are given that $dx/dt = 4$ ft/s and are asked to find $d\theta/dt$ when $x = 15$. The equation that relates $x$ and $\theta$ can be written from Figure 5:

$$\frac{x}{20} = \tan\theta \qquad x = 20\tan\theta$$

(In the right triangle, $x$ is the side opposite $\theta$ and $20$ the side adjacent, so their ratio is $\tan\theta$. The $20$ is a constant, the fixed distance from the light to the path, so it may be put in from the start.)

Differentiating each side with respect to $t$, we get

$$\frac{dx}{dt} = 20\sec^2\theta\,\frac{d\theta}{dt}$$

(Chain Rule: $\frac{d}{dt}\tan\theta = \sec^2\theta\,\frac{d\theta}{dt}$, using $\frac{d}{d\theta}\tan\theta = \sec^2\theta$ from Section 3.3.)

so

$$\frac{d\theta}{dt} = \frac{1}{20}\cos^2\theta\,\frac{dx}{dt} = \frac{1}{20}\cos^2\theta\,(4) = \frac{1}{5}\cos^2\theta$$

(Dividing by $\sec^2\theta$ is multiplying by $\cos^2\theta$.)

When $x = 15$, the length of the beam is $25$ (the hypotenuse $\sqrt{20^2 + 15^2} = \sqrt{625}$), so $\cos\theta = \frac{4}{5}$ (adjacent $20$ over hypotenuse $25$) and

$$\frac{d\theta}{dt} = \frac{1}{5}\left(\frac{4}{5}\right)^2 = \frac{16}{125} = 0.128$$

**The searchlight is rotating at a rate of $0.128$ rad/s.**

**Units: radians.** Angles in calculus are in radians (the derivative formula $\frac{d}{d\theta}\tan\theta = \sec^2\theta$ is only true in radians, Section 3.3), so $d\theta/dt$ comes out in rad/s. To convert: $0.128$ rad/s $\times \frac{180}{\pi} \approx 7.3$ degrees per second. Where a problem gives an angular rate in degrees (Exercise 35 does: $2°$/min), convert it to radians *before* differentiating.

**An equivalent route.** Solving for the angle first, $\theta = \tan^{-1}(x/20)$, and differentiating with the inverse-tangent formula of Section 3.5:

$$\frac{d\theta}{dt} = \frac{1}{1 + (x/20)^2}\cdot\frac{1}{20}\,\frac{dx}{dt} = \frac{20}{400 + x^2}\,\frac{dx}{dt}$$

At $x = 15$: $\frac{20}{625}\cdot 4 = \frac{80}{625} = 0.128$ rad/s, the same. Both routes are fine; the implicit one (differentiate $x = 20\tan\theta$ as it stands) is usually less algebra.

**What the formula says.** $\frac{d\theta}{dt} = \frac{20}{400 + x^2}\cdot 4$ is largest ($0.2$ rad/s) when $x = 0$, the moment the man passes directly in front of the light, and falls off as he walks away. That is the familiar experience of watching a car pass: your head turns fastest when the car is closest. Engineers who design tracking cameras and radar mounts (Exercise 37 is a version of this) must size the motors for that peak angular rate.

---

## A catalog of relating equations

Step 5 of the strategy is where the thinking happens; the remaining steps are mechanical. Nearly every exercise in this section uses one of the following relations. In each, the letters are quantities that may change with time unless stated constant.

**1. Pythagorean Theorem** (Examples 2 and 4; Exercises 9, 11, 14, 15, 17, 18, 20, 21, 22, 36, 37). For a right triangle with legs $a$, $b$ and hypotenuse $c$:

$$a^2 + b^2 = c^2 \quad\Longrightarrow\quad a\,\frac{da}{dt} + b\,\frac{db}{dt} = c\,\frac{dc}{dt}$$

**2. Similar triangles** (Example 3; Exercises 13, 16, 23, 24, 25, 26). When two triangles have the same angles, their corresponding sides are proportional, e.g. $\frac{r}{h} = \frac{R}{H}$ for a water cone of radius $r$ and depth $h$ inside a tank of radius $R$ and height $H$. Use it *before* differentiating to eliminate a variable.

**3. Volume and area formulas** (Examples 1 and 3; Exercises 1–6, 12, 19, 23–27). Sphere: $V = \frac{4}{3}\pi r^3$, surface area $S = 4\pi r^2$ (radius $r$). Cone: $V = \frac{1}{3}\pi r^2 h$ (base radius $r$, height $h$). Cylinder: $V = \pi r^2 h$. Prism such as a trough: $V = (\text{cross-sectional area}) \times (\text{length})$. Triangle: $A = \frac{1}{2}bh$ (base $b$, height $h$).

**4. Right-triangle trigonometry** (Example 5; Exercises 28, 30, 37b, 38, 39, 40). For an angle $\theta$ with opposite side $o$, adjacent side $a$ and hypotenuse $c$: $\tan\theta = \frac{o}{a}$, $\sin\theta = \frac{o}{c}$, $\cos\theta = \frac{a}{c}$. Pick the ratio that involves the constant side and the side whose rate you know.

**5. Non-right triangles** (Exercises 29, 35, 41, 42, 43, 44). Area from two sides $a$, $b$ and the included angle $\theta$: $A = \frac{1}{2}ab\sin\theta$. Third side $c$ opposite $\theta$ from the Law of Cosines: $c^2 = a^2 + b^2 - 2ab\cos\theta$.

**6. Laws from science** (Exercises 31–34). Boyle's Law $PV = C$ (pressure $P$, volume $V$, constant $C$); adiabatic expansion $PV^{1.4} = C$; resistors in parallel $\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2}$; allometric power laws such as $B = 0.007W^{2/3}$. Here the relation is handed to you, and only the differentiation and substitution remain. When a quantity depends on another that depends on time through a chain (brain weight → body weight → length → time), the rates multiply along the chain.

---

## The traps, collected

1. **Substituting a varying quantity too early** (the Warning of Unit 1). Constants may go in at any time; snapshot values of variables only after differentiating.
2. **Wrong sign on a given rate.** A quantity that is decreasing has a negative derivative (Example 4), no matter how the problem words it ("leaking", "approaching", "melting").
3. **Diameter vs. radius** (Example 1; Exercises 6, 12, 23, 27). Formulas use the radius.
4. **Mixed units.** Inches vs. feet (Exercise 24: $6$ inches is $\frac{1}{2}$ ft), centimeters vs. meters (Exercises 23, 25), minutes vs. hours, degrees vs. radians (Exercise 35).
5. **Missing snapshot values.** The differentiated equation often needs a value the problem did not state (the $y = 8$ of Example 2, the $z = 0.5$ of Example 4, the $\cos\theta = \frac{4}{5}$ of Example 5). Get it from the *undifferentiated* relation.
6. **Answering a different question.** If the problem asks "how fast is it decreasing", report the positive number and say "decreasing"; if it asks "at what rate is it changing", the signed derivative is the answer.

**A note for quantitative work.** Related rates is the time-dependent form of sensitivity analysis: if an output $F$ depends on inputs $x_1, \dots, x_n$ that drift over time, then (with the multivariable Chain Rule of Section 14.5) $\frac{dF}{dt} = \sum_i \frac{\partial F}{\partial x_i}\frac{dx_i}{dt}$, each sensitivity $\frac{\partial F}{\partial x_i}$ weighted by how fast its input moves. Example 4's $\frac{dz}{dt} = \frac{x}{z}\frac{dx}{dt} + \frac{y}{z}\frac{dy}{dt}$ is exactly that sum with two inputs. Risk managers decompose the daily change of a portfolio's value the same way.

---

*End of Unit 2 of Section 3.9. Unit 3 gives all the Section 3.9 exercises (1–44), with the figures for Exercises 18, 20, 26, 27, 33 and 36.*
