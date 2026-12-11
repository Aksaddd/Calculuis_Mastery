# Section 3.7 — Exercises

*Covers pp. 230–233 of the book (PDF pp. 258–261). Full set: Exercises 1–35. I group them by science, as the section does, keep Stewart's numbering and wording, redraw the four printed graphs (Exercises 5 and 6), reproduce the data tables (Exercises 25 and 26), and add a short note after each group on the move that unlocks it.*

*Legend:*
- `[HINT]` — exercise number boxed in color; homework hint available.
- `[GRAPH]` — graphing-calculator icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Particle motion: the Example 1 routine (Exercises 1–4)

**1–4.** A particle moves according to a law of motion $s = f(t)$, $t \ge 0$, where $t$ is measured in seconds and $s$ in feet.

(a) Find the velocity at time $t$.
(b) What is the velocity after 3 s?
(c) When is the particle at rest?
(d) When is the particle moving in the positive direction?
(e) Find the total distance traveled during the first 8 s.
(f) Draw a diagram like Figure 2 to illustrate the motion of the particle.
(g) Find the acceleration at time $t$ and after 3 s.
(h) `[GRAPH]` Graph the position, velocity, and acceleration functions for $0 \le t \le 8$.
(i) When is the particle speeding up? When is it slowing down?

**1.** `[HINT]` $f(t) = t^3 - 12t^2 + 36t$

**2.** $f(t) = 0.01t^4 - 0.04t^3$

**3.** $f(t) = \cos(\pi t/4)$, $\quad t \le 10$

**4.** $f(t) = te^{-t/2}$

**Follow Example 1 line by line.** Factor $v(t)$ to find the rest times and its sign chart. In 1, $v = 3t^2 - 24t + 36 = 3(t-2)(t-6)$, so split the distance computation at $t = 2$ and $t = 6$ inside $[0, 8]$. In 2, $v = 0.04t^3 - 0.12t^2 = 0.04t^2(t - 3)$: $t = 0$ is a rest time where the velocity does *not* change sign, so only $t = 3$ is a turning point. In 3, the Chain Rule gives $v = -\frac{\pi}{4}\sin(\pi t/4)$; the particle oscillates, with turning points at $t = 4$ and $t = 8$ (and the domain stops at $10$). In 4, the Product Rule gives $v = e^{-t/2}\left(1 - \frac t2\right)$, positive before $t = 2$ and negative after (the exponential factor is never zero). For part (i) in every case, compare the signs of $v$ and $a$; the speeding-up/slowing-down intervals change at the zeros of $v$ *and* of $a$.

---

## Reading motion from graphs (Exercises 5–6)

**5.** Graphs of the *velocity* functions of two particles are shown, where $t$ is measured in seconds. When is each particle speeding up? When is it slowing down? Explain.

> **Exercise 5 graphs.** Two panels, each with axes $t$ (horizontal, tick marks at $1, 2, 3, 4$, with "1" labelled) and $v$ (vertical), origin $0$. **(a)** The pink velocity curve starts at the origin, rises to a maximum at $t = 1$, decreases, crosses the $t$-axis at $t = 2$, and keeps falling to a minimum near $t = 3$ where the graph ends. **(b)** The pink velocity curve starts at a positive value on the $v$-axis, decreases to a local minimum (still positive) at $t = 1$, rises to a local maximum at $t = 2$, then decreases, crossing the $t$-axis at $t = 3$ and continuing steeply downward to about $t = 4$.

```plot
{
  "title": "Exercise 5(a) — a velocity graph",
  "width": 340, "height": 260,
  "xRange": [-0.3, 4.3], "yRange": [-1.8, 1.8],
  "xStep": 1, "yStep": 1,
  "xLabel": "t", "yLabel": "v",
  "curves": [
    {"fn": "1.5*sin(PI*x/2)", "domain": [0, 3], "color": "#c2185b", "width": 2.2}
  ],
  "caption": "Shape only (no scale on the v-axis): max at t = 1, zero at t = 2, min at t = 3."
}
```

```plot
{
  "title": "Exercise 5(b) — a velocity graph",
  "width": 340, "height": 260,
  "xRange": [-0.3, 4.3], "yRange": [-2.2, 1.4],
  "xStep": 1, "yStep": 1,
  "xLabel": "t", "yLabel": "v",
  "curves": [
    {"fn": "1 - (2/3)*(x^3/3 - 1.5*x^2 + 2*x)", "domain": [0, 3.8], "color": "#c2185b", "width": 2.2}
  ],
  "caption": "Shape only: local min at t = 1, local max at t = 2, zero at t = 3."
}
```

**6.** Graphs of the *position* functions of two particles are shown, where $t$ is measured in seconds. When is each particle speeding up? When is it slowing down? Explain.

> **Exercise 6 graphs.** Two panels, axes $t$ (ticks at $1, 2, 3, 4$) and $s$, origin $0$. **(a)** The pink position curve starts at the origin, rises to a local maximum at about $t = 1$, falls to a local minimum (still above the axis) near $t = 3$, then climbs steeply to the top right at about $t = 4$. **(b)** The pink position curve starts high on the $s$-axis and decreases, concave up at first, then with a "shoulder" where it is less steep near $t = 1$ to $1.5$, crossing the $t$-axis at $t = 2$, reaching a minimum below the axis near $t = 3$, and rising back to cross the axis at $t = 4$.

```plot
{
  "title": "Exercise 6(a) — a position graph",
  "width": 340, "height": 260,
  "xRange": [-0.3, 4.3], "yRange": [-0.8, 2.2],
  "xStep": 1, "yStep": 1,
  "xLabel": "t", "yLabel": "s",
  "curves": [
    {"fn": "x^3/3 - 2*x^2 + 3.15*x", "domain": [0, 4], "color": "#c2185b", "width": 2.2}
  ],
  "caption": "Shape only: local max near t = 1, local min near t = 3."
}
```

```plot
{
  "title": "Exercise 6(b) — a position graph",
  "width": 340, "height": 260,
  "xRange": [-0.3, 4.3], "yRange": [-7.5, 9.5],
  "xStep": 1, "yStep": 2,
  "xLabel": "t", "yLabel": "s",
  "curves": [
    {"fn": "(x - 2)*(x - 4)*(1 - 0.32*x + 1.68*x^2 - 0.34*x^3)", "domain": [0, 4], "color": "#c2185b", "width": 2.2}
  ],
  "caption": "Shape only: concave up at first, a less steep 'shoulder' (concave down) around t = 1 to 2, crosses at t = 2, minimum near t = 3, back to 0 at t = 4."
}
```

**Same rule, two kinds of graph.** A particle speeds up when $v$ and $a$ have the same sign. In **Exercise 5** you are given $v$ directly: its sign is read from above/below the axis, and the sign of $a = v'$ from whether $v$ is rising or falling. Equivalently, speeding up means the graph of $v$ is moving *away from* the $t$-axis, slowing down means it is moving *toward* it. In **Exercise 6** you are given $s$: the sign of $v$ comes from whether $s$ is increasing or decreasing, and the sign of $a$ from the *concavity* of $s$ (concave up means $a > 0$). So locate the turning points and the inflection points of each $s$-graph, then compare signs on each subinterval.

---

## More motion problems (Exercises 7–10)

**7.** The position function of a particle is given by $s = t^3 - 4.5t^2 - 7t$, $t \ge 0$.
(a) When does the particle reach a velocity of 5 m/s?
(b) When is the acceleration 0? What is the significance of this value of $t$?

**8.** If a ball is given a push so that it has an initial velocity of 5 m/s down a certain inclined plane, then the distance it has rolled after $t$ seconds is $s = 5t + 3t^2$.
(a) Find the velocity after 2 s.
(b) How long does it take for the velocity to reach 35 m/s?

**9.** If a stone is thrown vertically upward from the surface of the moon with a velocity of 10 m/s, its height (in meters) after $t$ seconds is $h = 10t - 0.83t^2$.
(a) What is the velocity of the stone after 3 s?
(b) What is the velocity of the stone after it has risen 25 m?

**10.** If a ball is thrown vertically upward with a velocity of 80 ft/s, then its height after $t$ seconds is $s = 80t - 16t^2$.
(a) What is the maximum height reached by the ball?
(b) What is the velocity of the ball when it is 96 ft above the ground on its way up? On its way down?

**Turn the question into an equation.** "When does the velocity reach 5?" means solve $v(t) = 5$ (in 7, a quadratic; reject negative roots since $t \ge 0$). "When is the acceleration 0?" means solve $a(t) = 0$; in 7 that time is when the velocity is smallest (most negative), the inflection point of $s$. In 9(b) and 10(b) you are given a *height*, not a time: first solve $h(t) = 25$ (or $s(t) = 96$) for $t$, then plug that $t$ into $v$. In 9(b) take the smaller root (the stone is still rising). In 10, the two roots of $80t - 16t^2 = 96$ give the way up and the way down, with velocities of equal size and opposite sign. The maximum height in 10(a) occurs when $v = 0$.

---

## Geometry: why $dA/dr$ is the circumference (Exercises 11–16)

**11.** (a) A company makes computer chips from square wafers of silicon. It wants to keep the side length of a wafer very close to 15 mm and it wants to know how the area $A(x)$ of a wafer changes when the side length $x$ changes. Find $A'(15)$ and explain its meaning in this situation.
(b) Show that the rate of change of the area of a square with respect to its side length is half its perimeter. Try to explain geometrically why this is true by drawing a square whose side length $x$ is increased by an amount $\Delta x$. How can you approximate the resulting change in area $\Delta A$ if $\Delta x$ is small?

**12.** (a) Sodium chlorate crystals are easy to grow in the shape of cubes by allowing a solution of water and sodium chlorate to evaporate slowly. If $V$ is the volume of such a cube with side length $x$, calculate $dV/dx$ when $x = 3$ mm and explain its meaning.
(b) Show that the rate of change of the volume of a cube with respect to its edge length is equal to half the surface area of the cube. Explain geometrically why this result is true by arguing by analogy with Exercise 11(b).

**13.** (a) Find the average rate of change of the area of a circle with respect to its radius $r$ as $r$ changes from
 (i) 2 to 3  (ii) 2 to 2.5  (iii) 2 to 2.1
(b) Find the instantaneous rate of change when $r = 2$.
(c) Show that the rate of change of the area of a circle with respect to its radius (at any $r$) is equal to the circumference of the circle. Try to explain geometrically why this is true by drawing a circle whose radius is increased by an amount $\Delta r$. How can you approximate the resulting change in area $\Delta A$ if $\Delta r$ is small?

**14.** A stone is dropped into a lake, creating a circular ripple that travels outward at a speed of 60 cm/s. Find the rate at which the area within the circle is increasing after (a) 1 s, (b) 3 s, and (c) 5 s. What can you conclude?

**15.** `[HINT]` A spherical balloon is being inflated. Find the rate of increase of the surface area ($S = 4\pi r^2$) with respect to the radius $r$ when $r$ is (a) 1 ft, (b) 2 ft, and (c) 3 ft. What conclusion can you make?

**16.** (a) The volume of a growing spherical cell is $V = \frac43\pi r^3$, where the radius $r$ is measured in micrometers ($1\ \mu\text{m} = 10^{-6}$ m). Find the average rate of change of $V$ with respect to $r$ when $r$ changes from
 (i) 5 to 8 μm  (ii) 5 to 6 μm  (iii) 5 to 5.1 μm
(b) Find the instantaneous rate of change of $V$ with respect to $r$ when $r = 5$ μm.
(c) Show that the rate of change of the volume of a sphere with respect to its radius is equal to its surface area. Explain geometrically why this result is true. Argue by analogy with Exercise 13(c).

**The "thin shell" picture.** When the radius grows by a small $\Delta r$, the new area is the old disk plus a thin ring of width $\Delta r$ and length about $2\pi r$, so $\Delta A \approx 2\pi r\,\Delta r$, i.e., $dA/dr = 2\pi r$. The same picture gives $dV/dr = 4\pi r^2$ for a sphere (a thin spherical shell). For the square in 11(b), growing the side adds two thin strips of area $x\,\Delta x$ each (plus a negligible corner $(\Delta x)^2$), so $\Delta A \approx 2x\,\Delta x$: half the perimeter, because only two of the four sides move outward. The cube in 12(b) adds three thin slabs, half of its six faces. These are previews of the differential $dA = A'(r)\,dr$ (Section 3.10). **Exercise 14 is a disguised Chain Rule problem**: the radius is $r = 60t$, so $A = \pi(60t)^2 = 3600\pi t^2$ and $dA/dt = 7200\pi t$, which grows linearly with time. In 13(a) and 16(a), watch the average rates approach the instantaneous rate of part (b) as the interval shrinks: Section 2.7's secant-to-tangent picture with numbers.

---

## Physics: density, draining, current, gravitation (Exercises 17–20)

**17.** The mass of the part of a metal rod that lies between its left end and a point $x$ meters to the right is $3x^2$ kg. Find the linear density (see Example 2) when $x$ is (a) 1 m, (b) 2 m, and (c) 3 m. Where is the density the highest? The lowest?

**18.** If a tank holds 5000 gallons of water, which drains from the bottom of the tank in 40 minutes, then Torricelli's Law gives the volume $V$ of water remaining in the tank after $t$ minutes as

$$V = 5000\left(1 - \frac{t}{40}\right)^2 \qquad 0 \le t \le 40$$

Find the rate at which water is draining from the tank after (a) 5 min, (b) 10 min, (c) 20 min, and (d) 40 min. At what time is the water flowing out the fastest? The slowest? Summarize your findings.

**19.** `[HINT]` The quantity of charge $Q$ in coulombs (C) that has passed through a point in a wire up to time $t$ (measured in seconds) is given by $Q(t) = t^3 - 2t^2 + 6t + 2$. Find the current when (a) $t = 0.5$ s and (b) $t = 1$ s. [See Example 3. The unit of current is an ampere (1 A = 1 C/s).] At what time is the current lowest?

**20.** Newton's Law of Gravitation says that the magnitude $F$ of the force exerted by a body of mass $m$ on a body of mass $M$ is

$$F = \frac{GmM}{r^2}$$

where $G$ is the gravitational constant and $r$ is the distance between the bodies.
(a) Find $dF/dr$ and explain its meaning. What does the minus sign indicate?
(b) Suppose it is known that the earth attracts an object with a force that decreases at the rate of 2 N/km when $r = 20{,}000$ km. How fast does this force change when $r = 10{,}000$ km?

**Notes.** 17: density is $dm/dx = 6x$, increasing along the rod. 18: the Chain Rule gives $V'(t) = 2\cdot 5000\left(1 - \frac{t}{40}\right)\cdot\left(-\frac{1}{40}\right)$; the *draining rate* is $-V'(t)$, the positive number (as with reactants in Example 4). It decreases linearly to $0$ at $t = 40$. 19: current is $Q'(t) = 3t^2 - 4t + 6$, a parabola; its lowest point is at its vertex. 20: write $F = GmM\,r^{-2}$ so $dF/dr = -2GmM\,r^{-3}$; for (b), notice that $dF/dr$ is proportional to $1/r^3$, so halving $r$ multiplies the rate by $2^3 = 8$; you never need the value of $GmM$.

---

## Chemistry and gases (Exercises 21–22)

**21.** `[HINT]` Boyle's Law states that when a sample of gas is compressed at a constant temperature, the product of the pressure and the volume remains constant: $PV = C$.
(a) Find the rate of change of volume with respect to pressure.
(b) A sample of gas is in a container at low pressure and is steadily compressed at constant temperature for 10 minutes. Is the volume decreasing more rapidly at the beginning or the end of the 10 minutes? Explain.
(c) Prove that the isothermal compressibility (see Example 5) is given by $\beta = 1/P$.

**22.** If, in Example 4, one molecule of the product C is formed from one molecule of the reactant A and one molecule of the reactant B, and the initial concentrations of A and B have a common value $[\text{A}] = [\text{B}] = a$ moles/L, then

$$[\text{C}] = \frac{a^2kt}{akt + 1}$$

where $k$ is a constant.
(a) Find the rate of reaction at time $t$.
(b) Show that if $x = [\text{C}]$, then

$$\frac{dx}{dt} = k(a - x)^2$$

(c) What happens to the concentration as $t \to \infty$?
(d) What happens to the rate of reaction as $t \to \infty$?
(e) What do the results of parts (c) and (d) mean in practical terms?

**Notes.** In 21, solve for $V = C/P$ first; then $dV/dP = -C/P^2$, whose size shrinks as $P$ grows (answering (b)); and $\beta = -\frac1V\frac{dV}{dP}$ simplifies because $V = C/P$. In 22, the Quotient Rule gives $\frac{d[\text{C}]}{dt} = \frac{a^2k}{(akt+1)^2}$. For (b), compute $a - x = a - \frac{a^2kt}{akt+1} = \frac{a}{akt+1}$ and compare. Part (b) is a *differential equation* (the rate depends on the current state), the kind studied in Section 3.8 and Chapter 9: a second-order reaction, whose rate is proportional to the product $[\text{A}][\text{B}] = (a - x)^2$.

---

## Biology (Exercises 23–28)

**23.** In Example 6 we considered a bacteria population that doubles every hour. Suppose that another population of bacteria triples every hour and starts with 400 bacteria. Find an expression for the number $n$ of bacteria after $t$ hours and use it to estimate the rate of growth of the bacteria population after 2.5 hours.

**24.** The number of yeast cells in a laboratory culture increases rapidly initially but levels off eventually. The population is modeled by the function

$$n = f(t) = \frac{a}{1 + be^{-0.7t}}$$

where $t$ is measured in hours. At time $t = 0$ the population is 20 cells and is increasing at a rate of 12 cells/hour. Find the values of $a$ and $b$. According to this model, what happens to the yeast population in the long run?

**25.** `[GRAPH]` The table gives the population of the world in the 20th century.

| Year | Population (in millions) | Year | Population (in millions) |
|---|---|---|---|
| 1900 | 1650 | 1960 | 3040 |
| 1910 | 1750 | 1970 | 3710 |
| 1920 | 1860 | 1980 | 4450 |
| 1930 | 2070 | 1990 | 5280 |
| 1940 | 2300 | 2000 | 6080 |
| 1950 | 2560 | | |

(a) Estimate the rate of population growth in 1920 and in 1980 by averaging the slopes of two secant lines.
(b) Use a graphing calculator or computer to find a cubic function (a third-degree polynomial) that models the data.
(c) Use your model in part (b) to find a model for the rate of population growth in the 20th century.
(d) Use part (c) to estimate the rates of growth in 1920 and 1980. Compare with your estimates in part (a).
(e) Estimate the rate of growth in 1985.

**26.** `[GRAPH]` The table shows how the average age of first marriage of Japanese women varied in the last half of the 20th century.

| $t$ | $A(t)$ | $t$ | $A(t)$ |
|---|---|---|---|
| 1950 | 23.0 | 1980 | 25.2 |
| 1955 | 23.8 | 1985 | 25.5 |
| 1960 | 24.4 | 1990 | 25.9 |
| 1965 | 24.5 | 1995 | 26.3 |
| 1970 | 24.2 | 2000 | 27.0 |
| 1975 | 24.7 | | |

(a) Use a graphing calculator or computer to model these data with a fourth-degree polynomial.
(b) Use part (a) to find a model for $A'(t)$.
(c) Estimate the rate of change of marriage age for women in 1990.
(d) Graph the data points and the models for $A$ and $A'$.

**27.** Refer to the law of laminar flow given in Example 7. Consider a blood vessel with radius 0.01 cm, length 3 cm, pressure difference 3000 dynes/cm², and viscosity $\eta = 0.027$.
(a) Find the velocity of the blood along the centerline $r = 0$, at radius $r = 0.005$ cm, and at the wall $r = R = 0.01$ cm.
(b) Find the velocity gradient at $r = 0$, $r = 0.005$, and $r = 0.01$.
(c) Where is the velocity the greatest? Where is the velocity changing most?

**28.** `[HINT]` The frequency of vibrations of a vibrating violin string is given by

$$f = \frac{1}{2L}\sqrt{\frac{T}{\rho}}$$

where $L$ is the length of the string, $T$ is its tension, and $\rho$ is its linear density. [See Chapter 11 in D. E. Hall, *Musical Acoustics*, 3d ed. (Pacific Grove, CA: Brooks/Cole, 2002).]
(a) Find the rate of change of the frequency with respect to
 (i) the length (when $T$ and $\rho$ are constant),
 (ii) the tension (when $L$ and $\rho$ are constant), and
 (iii) the linear density (when $L$ and $T$ are constant).
(b) The pitch of a note (how high or low the note sounds) is determined by the frequency $f$. (The higher the frequency, the higher the pitch.) Use the signs of the derivatives in part (a) to determine what happens to the pitch of a note
 (i) when the effective length of a string is decreased by placing a finger on the string so a shorter portion of the string vibrates,
 (ii) when the tension is increased by turning a tuning peg,
 (iii) when the linear density is increased by switching to another string.

**Notes.** 23 copies Example 6 with base 3: $n = 400\cdot 3^t$, $dn/dt = 400\cdot 3^t\ln 3$. 24 has two unknowns and two conditions: $f(0) = 20$ gives $\frac{a}{1+b} = 20$, and $f'(0) = 12$ (Quotient or Chain Rule) gives a second equation; solve the pair. As $t \to \infty$, $e^{-0.7t} \to 0$, so the population approaches $a$, the carrying capacity: the logistic model again. 25 and 26 are data-modeling exercises: in 25(a) the "average of two secant slopes" at 1920 is the average of the slopes over $[1910, 1920]$ and $[1920, 1930]$ (the symmetric difference quotient, as in Section 2.7); the regression in (b) is done by software, and (c) is just the derivative of that cubic. In 26, notice the dip around 1970 in the data, which is why a fourth-degree polynomial is used. 27 is Example 7 with new numbers: the velocity is greatest at the center, and $|dv/dr|$ is largest at the wall. In 28, treat two of $L, T, \rho$ as constants each time: $f = \frac{1}{2}\sqrt{T/\rho}\,L^{-1}$, $f = \frac{1}{2L\sqrt\rho}\,T^{1/2}$, $f = \frac{\sqrt T}{2L}\,\rho^{-1/2}$; the signs of the three derivatives answer part (b), and they match what every violinist knows.

---

## Economics and the social sciences (Exercises 29–32)

**29.** The cost, in dollars, of producing $x$ yards of a certain fabric is

$$C(x) = 1200 + 12x - 0.1x^2 + 0.0005x^3$$

(a) Find the marginal cost function.
(b) Find $C'(200)$ and explain its meaning. What does it predict?
(c) Compare $C'(200)$ with the cost of manufacturing the 201st yard of fabric.

**30.** The cost function for production of a commodity is

$$C(x) = 339 + 25x - 0.09x^2 + 0.0004x^3$$

(a) Find and interpret $C'(100)$.
(b) Compare $C'(100)$ with the cost of producing the 101st item.

**31.** `[HINT]` If $p(x)$ is the total value of the production when there are $x$ workers in a plant, then the *average productivity* of the workforce at the plant is

$$A(x) = \frac{p(x)}{x}$$

(a) Find $A'(x)$. Why does the company want to hire more workers if $A'(x) > 0$?
(b) Show that $A'(x) > 0$ if $p'(x)$ is greater than the average productivity.

**32.** If $R$ denotes the reaction of the body to some stimulus of strength $x$, the *sensitivity* $S$ is defined to be the rate of change of the reaction with respect to $x$. A particular example is that when the brightness $x$ of a light source is increased, the eye reacts by decreasing the area $R$ of the pupil. The experimental formula

$$R = \frac{40 + 24x^{0.4}}{1 + 4x^{0.4}}$$

has been used to model the dependence of $R$ on $x$ when $R$ is measured in square millimeters and $x$ is measured in appropriate units of brightness.
(a) Find the sensitivity.
(b) `[GRAPH]` Illustrate part (a) by graphing both $R$ and $S$ as functions of $x$. Comment on the values of $R$ and $S$ at low levels of brightness. Is this what you would expect?

**Notes.** 29 and 30 are Example 8 exactly: differentiate, evaluate, and compare $C'(n)$ with $C(n+1) - C(n)$; the two numbers should be close but not equal (for a cubic cost the gap is no longer a constant). 31 is the most important idea in this group: the Quotient Rule gives $A'(x) = \frac{x\,p'(x) - p(x)}{x^2} = \frac{1}{x}\left(p'(x) - A(x)\right)$, so **the average rises exactly when the marginal exceeds the average.** The same fact explains why a student's GPA rises when this term's grade beats the current GPA, and why average cost falls while marginal cost is below it. In 32, use the Quotient Rule with the inner derivative $\frac{d}{dx}x^{0.4} = 0.4x^{-0.6}$; the sensitivity is negative (the pupil contracts), and its size blows up as $x \to 0^+$ (the eye is most sensitive in dim light).

---

## Rates in models: equilibrium and stability (Exercises 33–35)

**33.** The gas law for an ideal gas at absolute temperature $T$ (in kelvins), pressure $P$ (in atmospheres), and volume $V$ (in liters) is $PV = nRT$, where $n$ is the number of moles of the gas and $R = 0.0821$ is the gas constant. Suppose that, at a certain instant, $P = 8.0$ atm and is increasing at a rate of 0.10 atm/min and $V = 10$ L and is decreasing at a rate of 0.15 L/min. Find the rate of change of $T$ with respect to time at that instant if $n = 10$ mol.

**34.** In a fish farm, a population of fish is introduced into a pond and harvested regularly. A model for the rate of change of the fish population is given by the equation

$$\frac{dP}{dt} = r_0\left(1 - \frac{P(t)}{P_c}\right)P(t) - \beta P(t)$$

where $r_0$ is the birth rate of the fish, $P_c$ is the maximum population that the pond can sustain (called the *carrying capacity*), and $\beta$ is the percentage of the population that is harvested.
(a) What value of $dP/dt$ corresponds to a stable population?
(b) If the pond can sustain 10,000 fish, the birth rate is 5%, and the harvesting rate is 4%, find the stable population level.
(c) What happens if $\beta$ is raised to 5%?

**35.** `[HINT]` In the study of ecosystems, *predator-prey models* are often used to study the interaction between species. Consider populations of tundra wolves, given by $W(t)$, and caribou, given by $C(t)$, in northern Canada. The interaction has been modeled by the equations

$$\frac{dC}{dt} = aC - bCW \qquad \frac{dW}{dt} = -cW + dCW$$

(a) What values of $dC/dt$ and $dW/dt$ correspond to stable populations?
(b) How would the statement "The caribou go extinct" be represented mathematically?
(c) Suppose that $a = 0.05$, $b = 0.001$, $c = 0.05$, and $d = 0.0001$. Find all population pairs $(C, W)$ that lead to stable populations. According to this model, is it possible for the two species to live in balance or will one or both species become extinct?

**Notes.** 33: write $T = \frac{PV}{nR}$ and differentiate with respect to $t$ using the Product Rule, since both $P$ and $V$ depend on $t$: $\frac{dT}{dt} = \frac{1}{nR}\left(\frac{dP}{dt}V + P\frac{dV}{dt}\right)$, with $\frac{dV}{dt} = -0.15$ (decreasing). This is a first taste of related rates (Section 3.9). In 34 and 35, "stable" means the rate of change is zero: set the right-hand side(s) equal to $0$ and solve for the populations (equilibria). In 34, factor out $P$: either $P = 0$ or $r_0\left(1 - \frac{P}{P_c}\right) = \beta$. In 35, solve $C(a - bW) = 0$ and $W(-c + dC) = 0$ simultaneously; the trivial solution $(0, 0)$ is one answer, and the interesting one has $W = a/b$, $C = c/d$. These are the Lotka–Volterra equations, studied in Section 9.6.

---

## Study guide

**Must-do (the core skills):**
- **1, 4** — the full Example 1 routine, once with a polynomial and once with a Product-Rule velocity. Exercise 1 is the single most important exercise of the section.
- **5, 6** — speeding up vs. slowing down read off graphs; tests whether you really understand the sign rule.
- **10** — maximum height and "given a height, find the velocity" (two roots).
- **13, 16** — average rates converging to the instantaneous rate, plus the thin-shell geometric reason $dA/dr$ = circumference and $dV/dr$ = surface area.
- **19, 21** — current and Boyle's Law; 21(c) connects to Example 5.
- **29 or 30** — marginal cost vs. the actual cost of the next unit.
- **31** — average vs. marginal; the idea behind every "the average rises when the marginal is above it" argument.

**High value (targeted):**
- **14, 18** — Chain Rule hidden in an applied rate; 18 also practices interpreting a negative derivative as a positive draining rate.
- **20** — scaling: a power law $r^{-2}$ gives a derivative scaling like $r^{-3}$.
- **22, 24** — rates from explicit chemical and logistic models; 22(b) is a first differential equation.
- **27, 28** — Poiseuille's law with new numbers; rates with respect to each variable in a multi-variable formula (a preview of partial derivatives, Chapter 14).
- **33, 34, 35** — rates in models: related rates (33) and equilibria (34, 35), previews of Sections 3.9 and 9.6.

**Medium value (pick a few):** 2, 3, 7, 8, 9, 11, 12, 15, 17, 23, 32.

**Lower value / technology-dependent:** 25, 26 (regression by software; still worth doing 25(a) by hand, since averaging two secant slopes is a useful skill with real data).

---

*End of Unit 3 of Section 3.7 (the exercises). Section 3.8 — Exponential Growth and Decay comes next.*
