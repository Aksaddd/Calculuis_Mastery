# Section 3.9 — Related Rates (Part A): The Balloon, the Ladder, the Cone, and the Strategy

*Covers pp. 241–243 of the book (PDF pp. 269–271), from the heading "3.9 Related Rates" in the middle of p. 241 to the end of the Strategy box and its Warning at the foot of p. 243. The idea of a related rates problem, the three model problems (the inflating balloon of Example 1, the sliding ladder of Example 2 with Figures 1–2, the filling conical tank of Example 3 with Figure 3), and Stewart's seven-step strategy. Examples 1–3.*

---

## Section 3.9 — Related Rates

If we are pumping air into a balloon, both the volume and the radius of the balloon are increasing and their rates of increase are related to each other. But it is much easier to measure directly the rate of increase of the volume than the rate of increase of the radius.

In a **related rates problem** the idea is to compute the rate of change of one quantity in terms of the rate of change of another quantity (which may be more easily measured). The procedure is to find an equation that relates the two quantities and then use the Chain Rule to differentiate both sides with respect to time.

**What is genuinely new here.** Nothing in the differentiation is new: it is implicit differentiation (Section 3.5) with the independent variable called $t$ instead of $x$. What is new is the *modeling*: every quantity in the story (a volume, a length, an angle, a distance between two cars) is a function of time, and the geometry of the situation gives an equation tying them together *at every instant*. Because the equation holds for all $t$, you may differentiate it with respect to $t$, and the result is an equation tying their **rates** together. That is the whole method:

$$\text{relation among quantities (true for all } t) \;\xrightarrow{\;d/dt\;}\; \text{relation among rates}$$

**The chain-rule engine.** If $V$ depends on $r$ and $r$ depends on $t$, the Chain Rule (Section 3.4) says

$$\frac{dV}{dt} = \frac{dV}{dr}\,\frac{dr}{dt}$$

where $\frac{dV}{dt}$ is how fast $V$ changes per unit time, $\frac{dV}{dr}$ is how sensitive $V$ is to $r$ (a purely geometric quantity, no time in it), and $\frac{dr}{dt}$ is how fast $r$ changes per unit time. Every related rates problem is this sentence in disguise: *rate of the output = sensitivity × rate of the input*.

---

### Example 1 — The inflating balloon

Air is being pumped into a spherical balloon so that its volume increases at a rate of $100\ \text{cm}^3/\text{s}$. How fast is the radius of the balloon increasing when the diameter is $50$ cm?

***Solution.*** We start by identifying two things:

**the given information:**

> the rate of increase of the volume of air is $100\ \text{cm}^3/\text{s}$

**and the unknown:**

> the rate of increase of the radius when the diameter is $50$ cm

*Margin note: According to the Principles of Problem Solving discussed on page 76, the first step is to understand the problem. This includes reading the problem carefully, identifying the given and the unknown, and introducing suitable notation.*

In order to express these quantities mathematically, we introduce some suggestive notation:

> Let $V$ be the volume of the balloon and let $r$ be its radius.

The key thing to remember is that **rates of change are derivatives**. In this problem, the volume and the radius are both functions of the time $t$. The rate of increase of the volume with respect to time is the derivative $dV/dt$, and the rate of increase of the radius is $dr/dt$. We can therefore restate the given and the unknown as follows:

$$\text{Given:}\quad \frac{dV}{dt} = 100\ \text{cm}^3/\text{s}$$

$$\text{Unknown:}\quad \frac{dr}{dt}\quad\text{when } r = 25\ \text{cm}$$

(The diameter is $50$ cm, so the radius is $r = 25$ cm. Translating "diameter" into "radius" is the first small trap of the section: the formula you are about to use is written in $r$.)

*Margin note: The second stage of problem solving is to think of a plan for connecting the given and the unknown.*

In order to connect $dV/dt$ and $dr/dt$, we first relate $V$ and $r$ by the formula for the volume of a sphere:

$$V = \tfrac{4}{3}\pi r^3$$

where $V$ is the volume and $r$ the radius. In order to use the given information, we differentiate each side of this equation with respect to $t$. To differentiate the right side, we need to use the Chain Rule:

$$\frac{dV}{dt} = \frac{dV}{dr}\,\frac{dr}{dt} = 4\pi r^2\,\frac{dr}{dt}$$

(Here $\frac{dV}{dr} = \frac{4}{3}\pi\cdot 3r^2 = 4\pi r^2$, which is the surface area of the sphere: adding a thin shell of thickness $dr$ adds volume (surface area) $\times\, dr$. A nice sanity check.)

Now we solve for the unknown quantity:

$$\frac{dr}{dt} = \frac{1}{4\pi r^2}\,\frac{dV}{dt}$$

If we put $r = 25$ and $dV/dt = 100$ in this equation, we obtain

$$\frac{dr}{dt} = \frac{1}{4\pi(25)^2}\,100 = \frac{100}{2500\pi} = \frac{1}{25\pi}$$

**The radius of the balloon is increasing at the rate of $1/(25\pi) \approx 0.0127$ cm/s.**

*Margin note: Notice that, although $dr/dt$ is **not** constant, $dV/dt$ is constant.*

**Why the radius slows down.** The formula $\frac{dr}{dt} = \frac{1}{4\pi r^2}\frac{dV}{dt}$ says that with a fixed inflow, $dr/dt$ falls like $1/r^2$: a big balloon has a big surface to spread the new air over, so the radius creeps. At $r = 5$ cm the same $100\ \text{cm}^3/\text{s}$ gives $dr/dt = 1/\pi \approx 0.32$ cm/s, twenty-five times faster than at $r = 25$. You see this when you blow up a balloon: it swells quickly at first and then seems to stall.

**Units check.** $\frac{1}{\text{cm}^2}\cdot\frac{\text{cm}^3}{\text{s}} = \frac{\text{cm}}{\text{s}}$, a length per time, as a rate of change of a radius must be. Running the units through the final formula is the fastest way to catch a missing square or a wrong formula.

---

### Example 2 — The sliding ladder

A ladder $10$ ft long rests against a vertical wall. If the bottom of the ladder slides away from the wall at a rate of $1$ ft/s, how fast is the top of the ladder sliding down the wall when the bottom of the ladder is $6$ ft from the wall?

***Solution.*** We first draw a diagram and label it as in Figure 1. Let $x$ feet be the distance from the bottom of the ladder to the wall and $y$ feet the distance from the top of the ladder to the ground. Note that $x$ and $y$ are both functions of $t$ (time, measured in seconds).

> **Figure 1 — The ladder against the wall.** A vertical line on the left labeled "wall" and a horizontal line along the bottom labeled "ground", meeting at a right angle (marked with a small square at the corner). A pink line segment of length $10$ (the ladder, labeled $10$) runs from a point on the wall down to a point on the ground. The height of the top of the ladder above the ground is labeled $y$ (along the wall) and the distance from the wall to the foot of the ladder is labeled $x$ (along the ground). Together the wall, the ground and the ladder form a right triangle with legs $x$, $y$ and hypotenuse $10$.

```plot
{
  "title": "Figure 1 — ladder of length 10: legs x and y, hypotenuse 10",
  "width": 420, "height": 380,
  "xRange": [-1.5, 10], "yRange": [-1.5, 10],
  "xStep": 2, "yStep": 2,
  "xLabel": "", "yLabel": "",
  "lines": [
    {"from": [0, 0], "to": [0, 9.6], "color": "#1f2430", "width": 2},
    {"from": [0, 0], "to": [9.6, 0], "color": "#1f2430", "width": 2},
    {"from": [6, 0], "to": [0, 8], "color": "#c2185b", "width": 2.6},
    {"from": [0, 0.45], "to": [0.45, 0.45], "color": "#1f2430"},
    {"from": [0.45, 0], "to": [0.45, 0.45], "color": "#1f2430"}
  ],
  "points": [
    {"x": 0, "y": 8, "style": "filled", "color": "#c2185b"},
    {"x": 6, "y": 0, "style": "filled", "color": "#c2185b"}
  ],
  "annotations": [
    {"x": 0.3, "y": 9.4, "text": "wall"},
    {"x": 8, "y": 0.5, "text": "ground"},
    {"x": 3.4, "y": 4.6, "text": "10", "color": "#c2185b"},
    {"x": -0.8, "y": 4, "text": "y"},
    {"x": 3, "y": -0.8, "text": "x"}
  ]
}
```

We are given that $dx/dt = 1$ ft/s and we are asked to find $dy/dt$ when $x = 6$ ft (see Figure 2).

> **Figure 2 — The rates on the ladder.** The same right triangle as Figure 1 (wall on the left, ground along the bottom, the pink ladder joining them, legs labeled $y$ and $x$). A blue arrow pointing **down** along the wall is labeled $\dfrac{dy}{dt} = ?$, the unknown rate at which the top slides; a blue arrow pointing **right** along the ground beneath the foot of the ladder is labeled $\dfrac{dx}{dt} = 1$, the given rate at which the foot slides away.

```plot
{
  "title": "Figure 2 — given dx/dt = 1, unknown dy/dt",
  "width": 420, "height": 380,
  "xRange": [-2.5, 10], "yRange": [-2, 10],
  "xStep": 2, "yStep": 2,
  "xLabel": "", "yLabel": "",
  "lines": [
    {"from": [0, 0], "to": [0, 9.6], "color": "#1f2430", "width": 2},
    {"from": [0, 0], "to": [9.6, 0], "color": "#1f2430", "width": 2},
    {"from": [6, 0], "to": [0, 8], "color": "#c2185b", "width": 2.6},
    {"from": [0, 0.45], "to": [0.45, 0.45], "color": "#1f2430"},
    {"from": [0.45, 0], "to": [0.45, 0.45], "color": "#1f2430"}
  ],
  "arrows": [
    {"from": [-1.2, 8.8], "to": [-1.2, 6.2], "color": "#1f9bd1", "label": "dy/dt = ?", "labelDx": -40, "labelDy": 22},
    {"from": [5.6, -1.1], "to": [8.2, -1.1], "color": "#1f9bd1", "label": "dx/dt = 1", "labelDx": -60, "labelDy": 22}
  ],
  "annotations": [
    {"x": 3.4, "y": 4.6, "text": "10", "color": "#c2185b"},
    {"x": 0.35, "y": 4, "text": "y"},
    {"x": 3, "y": 0.5, "text": "x"}
  ]
}
```

In this problem, the relationship between $x$ and $y$ is given by the Pythagorean Theorem:

$$x^2 + y^2 = 100$$

where $x$ and $y$ are the two legs and $100 = 10^2$ is the square of the (constant) hypotenuse. Differentiating each side with respect to $t$ using the Chain Rule, we have

$$2x\,\frac{dx}{dt} + 2y\,\frac{dy}{dt} = 0$$

(The right side is $0$ because the ladder's length does not change: $100$ is a constant. On the left, $\frac{d}{dt}(x^2) = 2x\frac{dx}{dt}$ by the Chain Rule, exactly as $\frac{d}{dx}(y^2) = 2y\,y'$ in implicit differentiation.)

and solving this equation for the desired rate, we obtain

$$\frac{dy}{dt} = -\frac{x}{y}\,\frac{dx}{dt}$$

When $x = 6$, the Pythagorean Theorem gives $y = 8$ (since $y = \sqrt{100 - 36} = 8$) and so, substituting these values and $dx/dt = 1$, we have

$$\frac{dy}{dt} = -\frac{6}{8}(1) = -\frac{3}{4}\ \text{ft/s}$$

The fact that $dy/dt$ is negative means that the distance from the top of the ladder to the ground is *decreasing* at a rate of $\frac{3}{4}$ ft/s. **In other words, the top of the ladder is sliding down the wall at a rate of $\frac{3}{4}$ ft/s.**

**Reading the sign.** The question asked "how fast is the top sliding *down*", a speed in a stated direction, so the answer is the positive number $\frac{3}{4}$ ft/s; the derivative $dy/dt = -\frac{3}{4}$ carries the direction in its sign. Always finish a related rates problem with a sentence that turns the signed derivative back into the words of the question.

**The top does not move at a constant speed.** The formula $\frac{dy}{dt} = -\frac{x}{y}\frac{dx}{dt}$ shows the ratio $x/y$ controlling everything. Early on, when the ladder is nearly vertical ($x$ small, $y \approx 10$), the top barely moves. As the foot approaches $10$ ft, $y \to 0$ and $|dy/dt| \to \infty$. The table makes this concrete (all with $dx/dt = 1$ ft/s):

| $x$ (ft) | $y = \sqrt{100 - x^2}$ (ft) | $dy/dt = -x/y$ (ft/s) |
|:---:|:---:|:---:|
| 2 | 9.80 | $-0.20$ |
| 6 | 8 | $-0.75$ |
| 8 | 6 | $-1.33$ |
| 9.9 | 1.41 | $-7.02$ |

The blow-up as $y \to 0$ is a failure of the *model*, not of calculus: a real ladder's top leaves the wall before that happens. Keep that kind of skepticism; it is what separates a model from reality in any applied field.

---

### Example 3 — The filling conical tank

A water tank has the shape of an inverted circular cone with base radius $2$ m and height $4$ m. If water is being pumped into the tank at a rate of $2\ \text{m}^3/\text{min}$, find the rate at which the water level is rising when the water is $3$ m deep.

***Solution.*** We first sketch the cone and label it as in Figure 3. Let $V$, $r$, and $h$ be the volume of the water, the radius of the surface, and the height of the water at time $t$, where $t$ is measured in minutes.

> **Figure 3 — The inverted conical tank.** A cone drawn point-down: its circular top rim (drawn as an ellipse) has radius labeled $2$, and a bracket on the right marks the full height $4$ from the vertex to the rim. Inside, the lower part of the cone is shaded blue: the water, itself a smaller inverted cone with the same vertex. The water's surface is a smaller ellipse whose radius is labeled $r$ (a dashed radius drawn from the central dashed axis), and a bracket marks the water's depth $h$ from the vertex to the surface. The central axis is dashed. Cutting the picture through the axis gives two similar triangles: the tank's (half-width $2$, height $4$) and the water's (half-width $r$, height $h$).

The 3D view first, then the vertical cross-section through the axis, which is the picture you actually compute with:

```plot
{
  "type": "3d",
  "title": "Figure 3 — inverted cone of radius 2, height 4; water cone of depth 3",
  "width": 460, "height": 400,
  "box": {"x": [-2.2, 2.2], "y": [-2.2, 2.2], "z": [0, 4.2]},
  "view": {"azimuth": 35, "elevation": 18},
  "aspect": "equal",
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "(v/2)*cos(u)", "y": "(v/2)*sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 3], "grid": 26, "color": "#1f9bd1", "opacity": 0.85},
    {"x": "(v/2)*cos(u)", "y": "(v/2)*sin(u)", "z": "v", "u": [0, 6.2832], "v": [0, 4], "grid": 26, "color": "#c9d3e0", "opacity": 0.35}
  ],
  "curves3d": [
    {"x": "2*cos(t)", "y": "2*sin(t)", "z": "4", "t": [0, 6.2832], "color": "#1f2430"},
    {"x": "1.5*cos(t)", "y": "1.5*sin(t)", "z": "3", "t": [0, 6.2832], "color": "#0b5d8a"}
  ],
  "points3d": [{"at": [0, 0, 0], "label": "vertex"}]
}
```

```plot
{
  "title": "Figure 3 (cross-section) — similar triangles: r/h = 2/4",
  "width": 420, "height": 400,
  "xRange": [-3, 3.5], "yRange": [-0.5, 4.8],
  "xStep": 1, "yStep": 1,
  "xLabel": "", "yLabel": "height",
  "fills": [
    {"polygon": [[0, 0], [-1.5, 3], [1.5, 3]], "color": "#1f9bd1", "opacity": 0.35}
  ],
  "lines": [
    {"from": [0, 0], "to": [-2, 4], "color": "#1f2430", "width": 2},
    {"from": [0, 0], "to": [2, 4], "color": "#1f2430", "width": 2},
    {"from": [-2, 4], "to": [2, 4], "color": "#1f2430", "width": 2},
    {"from": [0, 0], "to": [0, 4], "color": "#888", "dash": "4 4"},
    {"from": [0, 4], "to": [2, 4], "color": "#24603a", "width": 2.2},
    {"from": [0, 3], "to": [1.5, 3], "color": "#0b5d8a", "width": 2.2},
    {"from": [2.8, 0], "to": [2.8, 4], "color": "#555"},
    {"from": [-2.4, 0], "to": [-2.4, 3], "color": "#0b5d8a"}
  ],
  "annotations": [
    {"x": 1, "y": 4.3, "text": "2", "color": "#24603a"},
    {"x": 0.7, "y": 3.25, "text": "r", "color": "#0b5d8a"},
    {"x": 2.95, "y": 2, "text": "4"},
    {"x": -2.75, "y": 1.5, "text": "h", "color": "#0b5d8a"}
  ]
}
```

We are given that $dV/dt = 2\ \text{m}^3/\text{min}$ and we are asked to find $dh/dt$ when $h$ is $3$ m. The quantities $V$ and $h$ are related by the equation

$$V = \tfrac{1}{3}\pi r^2 h$$

(the volume of a cone with base radius $r$ and height $h$), but it is very useful to express $V$ as a function of $h$ alone. **In order to eliminate $r$**, we use the similar triangles in Figure 3 to write

$$\frac{r}{h} = \frac{2}{4} \qquad r = \frac{h}{2}$$

(The water cone and the tank have the same shape: in each, the ratio of surface radius to depth is the tank's $2/4$. This holds at every instant, which is what makes the substitution legitimate before differentiating.)

and the expression for $V$ becomes

$$V = \frac{1}{3}\pi\left(\frac{h}{2}\right)^2 h = \frac{\pi}{12}h^3$$

Now we can differentiate each side with respect to $t$:

$$\frac{dV}{dt} = \frac{\pi}{4}h^2\,\frac{dh}{dt}$$

(Chain Rule again: $\frac{d}{dt}\left(\frac{\pi}{12}h^3\right) = \frac{\pi}{12}\cdot 3h^2\frac{dh}{dt}$.)

so

$$\frac{dh}{dt} = \frac{4}{\pi h^2}\,\frac{dV}{dt}$$

Substituting $h = 3$ m and $dV/dt = 2\ \text{m}^3/\text{min}$, we have

$$\frac{dh}{dt} = \frac{4}{\pi(3)^2}\cdot 2 = \frac{8}{9\pi}$$

**The water level is rising at a rate of $8/(9\pi) \approx 0.28$ m/min.**

**Why eliminate $r$?** With $V = \frac{1}{3}\pi r^2 h$ you could differentiate as it stands (with the Product Rule), but then $dr/dt$ appears as a second unknown rate, and you would need another equation for it anyway (it would come from $r = h/2$, giving $dr/dt = \frac{1}{2}dh/dt$). Eliminating $r$ first leaves one equation in one unknown rate. **Rule of thumb: before differentiating, use the geometry to reduce the relating equation to as few time-varying quantities as possible.**

**Geometric meaning.** $\frac{dV}{dt} = \pi r^2\frac{dh}{dt}$ with $r = h/2$: the inflow divided by the area of the water's surface ($\pi r^2 = \pi h^2/4$) is the rate the level rises. A wide surface means a slow rise. As the cone fills, the surface widens, so with constant inflow the level rises ever more slowly, the same phenomenon as the balloon.

---

## Strategy

It is useful to recall some of the problem-solving principles from page 76 and adapt them to related rates in light of our experience in Examples 1–3:

*Margin note: Look back: What have we learned from Examples 1–3 that will help us solve future problems?*

> **Strategy for related rates problems.**
> 1. Read the problem carefully.
> 2. Draw a diagram if possible.
> 3. Introduce notation. Assign symbols to all quantities that are functions of time.
> 4. Express the given information and the required rate in terms of derivatives.
> 5. Write an equation that relates the various quantities of the problem. If necessary, use the geometry of the situation to eliminate one of the variables by substitution (as in Example 3).
> 6. Use the Chain Rule to differentiate both sides of the equation with respect to $t$.
> 7. Substitute the given information into the resulting equation and solve for the unknown rate.

> **Warning.** A common error is to substitute the given numerical information (for quantities that vary with time) too early. This should be done only *after* the differentiation. (Step 7 follows Step 6.) For instance, in Example 3 we dealt with general values of $h$ until we finally substituted $h = 3$ at the last stage. (If we had put $h = 3$ earlier, we would have gotten $dV/dt = 0$, which is clearly wrong.)

The following examples (in Unit 2) are further illustrations of the strategy.

**Why substituting early kills the problem.** If you write $h = 3$ into $V = \frac{\pi}{12}h^3$ you get $V = \frac{9\pi}{4}$, a constant, and the derivative of a constant is $0$. You have frozen time. A snapshot value tells you *where* the system is; only the relation that holds for all $t$ tells you how its parts *move together*. The correct order is: general relation → differentiate → snapshot values.

**What may be substituted early.** Quantities that are genuinely constant: the ladder's length $10$, the cone's dimensions $2$ and $4$, the distance $20$ ft from the searchlight to the path in Example 5. Those are not functions of time, so putting them in early changes nothing. The test: *does this number stay the same throughout the motion?* If yes, substitute whenever you like; if no, wait until after Step 6.

**Applying the steps to Examples 1–3 at a glance.**

| | Example 1 (balloon) | Example 2 (ladder) | Example 3 (cone) |
|---|---|---|---|
| Time-varying quantities | $V$, $r$ | $x$, $y$ | $V$, $r$, $h$ |
| Given rate | $dV/dt = 100$ | $dx/dt = 1$ | $dV/dt = 2$ |
| Wanted rate | $dr/dt$ | $dy/dt$ | $dh/dt$ |
| Snapshot | $r = 25$ | $x = 6$ (so $y = 8$) | $h = 3$ |
| Relating equation | $V = \frac{4}{3}\pi r^3$ | $x^2 + y^2 = 100$ | $V = \frac{\pi}{12}h^3$ (after $r = h/2$) |
| Differentiated | $\dot V = 4\pi r^2\dot r$ | $2x\dot x + 2y\dot y = 0$ | $\dot V = \frac{\pi}{4}h^2\dot h$ |
| Answer | $\frac{1}{25\pi}$ cm/s | $-\frac{3}{4}$ ft/s | $\frac{8}{9\pi}$ m/min |

(The dot notation $\dot V$ means $dV/dt$, Newton's notation for a time derivative, used here only to fit the table.)

**Where the snapshot needs work.** In Example 2 the problem gives $x = 6$ but the formula needs $y$ too; the original (undifferentiated) relation supplies it: $y = \sqrt{100 - 36} = 8$. Using the undifferentiated equation to fill in missing snapshot values is a step you will need in most problems with two or more variables.

**Connections.** The same structure, a relation that holds at all times differentiated to link rates, appears all over quantitative work. In finance, if a portfolio's value $V$ depends on an asset price $S$ and the price moves at rate $dS/dt$, then $dV/dt = \frac{dV}{dS}\frac{dS}{dt}$: the "delta" $\frac{dV}{dS}$ plays exactly the role of $4\pi r^2$ in Example 1. In physics, conservation laws (a fixed ladder length, a fixed amount of gas) are relations that hold at every instant, and differentiating them gives the rate equations. In Section 3.10 the same chain-rule relation reappears as differentials, $dV = 4\pi r^2\,dr$, for estimating errors.

---

*End of Unit 1 of Section 3.9. Unit 2 covers Examples 4–5 (two cars approaching an intersection, Figure 4, and a searchlight tracking a walker, Figure 5), followed by a catalog of the relating equations that drive the exercises. Unit 3 gives all the Section 3.9 exercises (1–44).*
