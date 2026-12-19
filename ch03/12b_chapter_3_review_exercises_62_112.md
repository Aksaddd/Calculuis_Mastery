# Chapter 3 Review — Exercises 62–112

*Covers pp. 262–264 of the book (PDF pp. 290–292). The second half of the Chapter 3 Review Exercises: graphical checks of derivatives, the differentiation rules applied to unknown functions (one pair given only by a graph), rates of change in physics, medicine and economics, exponential growth and decay, related rates, linear approximation and differentials, limits recognized as derivatives, and four challenge problems. The review ends at the foot of p. 264; Problems Plus starts on p. 265.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (None in this range: the review pages carry no cyan boxes.)
- `[GRAPH]` — graphing calculator or software recommended. Stewart sometimes marks only one part of an exercise; the badge then names that part.
- `[CAS]` — computer algebra system required. (None in this range.)

---

## Graphs as a check on derivatives (Exercises 62–64)

**62.** `[GRAPH]` If $f(x) = xe^{\sin x}$, find $f'(x)$. Graph $f$ and $f'$ on the same screen and comment.

**63.** (a) If $f(x) = x\sqrt{5 - x}$, find $f'(x)$.
- (b) Find equations of the tangent lines to the curve $y = x\sqrt{5 - x}$ at the points $(1, 2)$ and $(4, 4)$.
- (c) `[GRAPH]` Illustrate part (b) by graphing the curve and tangent lines on the same screen.
- (d) `[GRAPH]` Check to see that your answer to part (a) is reasonable by comparing the graphs of $f$ and $f'$.

**64.** (a) If $f(x) = 4x - \tan x$, $-\pi/2 < x < \pi/2$, find $f'$ and $f''$.
- (b) `[GRAPH]` Check to see that your answers to parts (a) are reasonable by comparing the graphs of $f$, $f'$, and $f''$.

**Notes.** "Check that your answer is reasonable" means the visual test of Section 2.8: wherever $f$ has a horizontal tangent, your $f'$ must cross zero; where $f$ rises, $f'$ must be positive; where $f$ falls, negative. In 63, combine over a common denominator: $f'(x) = \dfrac{10 - 3x}{2\sqrt{5 - x}}$, so $f$ peaks at $x = 10/3$ and $f'$ blows up as $x \to 5^-$ (a vertical tangent at the end of the domain). In 64, $f'(x) = 4 - \sec^2 x$ is zero where $\cos^2 x = \tfrac14$, i.e. $x = \pm\pi/3$: those are where $f$ turns.

---

## Horizontal tangents, prescribed slopes, identities (Exercises 65–68)

**65.** At what points on the curve $y = \sin x + \cos x$, $0 \le x \le 2\pi$, is the tangent line horizontal?

**66.** Find the points on the ellipse $x^2 + 2y^2 = 1$ where the tangent line has slope 1.

**67.** If $f(x) = (x - a)(x - b)(x - c)$, show that
$$\frac{f'(x)}{f(x)} = \frac{1}{x - a} + \frac{1}{x - b} + \frac{1}{x - c}$$

**68.** (a) By differentiating the double-angle formula
$$\cos 2x = \cos^2 x - \sin^2 x$$
obtain the double-angle formula for the sine function.
- (b) By differentiating the addition formula
$$\sin(x + a) = \sin x\cos a + \cos x\sin a$$
obtain the addition formula for the cosine function.

**Notes.**
- **65.** Solve $y' = \cos x - \sin x = 0$, i.e. $\tan x = 1$, on $[0, 2\pi]$, then compute the $y$-values. There are two points.
- **66.** Implicit differentiation gives $y' = -\dfrac{x}{2y}$. Setting this equal to 1 gives the *line* $x = -2y$ on which the points must lie; intersect it with the ellipse.
- **67.** This is logarithmic differentiation in its purest form: $\ln|f(x)| = \ln|x - a| + \ln|x - b| + \ln|x - c|$, and the left side differentiates to $f'/f$. The quantity $f'/f$ is the **relative rate of change** (the "percentage rate"), and the identity says relative rates of a product add. Finance uses exactly this: the log-return of a product of growth factors is the sum of the log-returns.
- **68.** Differentiate both sides of an identity and you get another identity, because two functions that are equal everywhere have equal derivatives. In (a), $-2\sin 2x = -4\sin x\cos x$. In (b) differentiate with respect to $x$, holding $a$ constant.

---

## The rules with unknown functions (Exercises 69–81)

**69.** Suppose that $h(x) = f(x)g(x)$ and $F(x) = f(g(x))$, where $f(2) = 3$, $g(2) = 5$, $g'(2) = 4$, $f'(2) = -2$, and $f'(5) = 11$. Find (a) $h'(2)$ and (b) $F'(2)$.

**70.** If $f$ and $g$ are the functions whose graphs are shown, let $P(x) = f(x)g(x)$, $Q(x) = f(x)/g(x)$, and $C(x) = f(g(x))$. Find (a) $P'(2)$, (b) $Q'(2)$, and (c) $C'(2)$.

> **Figure (Exercise 70) — The graphs of $f$ and $g$.** A square grid with 1-unit spacing, $x$ from 0 to 7 and $y$ from 0 to 7 (ticks labelled 0 and 1). The graph of $g$ (blue) is the segment from $(0, 0)$ up to $(3, 6)$ (slope 2), then the horizontal ray $y = 6$ from $x = 3$ to the right edge. The graph of $f$ (magenta) is a V: the segment from $(0, 3)$ down to $(3, 0)$ (slope $-1$), then the segment from $(3, 0)$ steeply up through $(4, 3)$ and $(5, 6)$ (slope 3), leaving the grid near $(5.3, 7)$. Both are piecewise linear, so every slope can be read exactly from the grid.

```plot
{ "title": "Exercise 70 — the graphs of f and g", "width": 420, "height": 400,
  "xRange": [-0.5, 7], "yRange": [-0.5, 7], "xStep": 1, "yStep": 1,
  "curves": [{"data": [[0, 0], [3, 6], [7, 6]], "mode": "line", "color": "#1f9bd1", "width": 2, "label": "g"},
             {"data": [[0, 3], [3, 0], [5.333, 7]], "mode": "line", "color": "#d1237a", "width": 2, "label": "f"}],
  "annotations": [{"x": 2.2, "y": 5.4, "text": "g", "color": "#1f9bd1"}, {"x": 4.6, "y": 3.6, "text": "f", "color": "#d1237a"}] }
```

**71–78.** Find $f'$ in terms of $g'$.

**71.** $f(x) = x^2g(x)$

**72.** $f(x) = g(x^2)$

**73.** $f(x) = [g(x)]^2$

**74.** $f(x) = g(g(x))$

**75.** $f(x) = g(e^x)$

**76.** $f(x) = e^{g(x)}$

**77.** $f(x) = \ln\lvert g(x)\rvert$

**78.** $f(x) = g(\ln x)$

**79–81.** Find $h'$ in terms of $f'$ and $g'$.

**79.** $h(x) = \dfrac{f(x)g(x)}{f(x) + g(x)}$

**80.** $h(x) = \sqrt{\dfrac{f(x)}{g(x)}}$

**81.** $h(x) = f(g(\sin 4x))$

**Notes.**
- **69–70.** Write the rule first, then read off what it needs. $h'(2) = f'(2)g(2) + f(2)g'(2)$ needs four numbers; $F'(2) = f'(g(2))\,g'(2)$ needs $f'$ at $g(2) = 5$, not at 2. That is why Exercise 69 supplies $f'(5)$. In 70, read from the grid: $f(2) = 1$, $g(2) = 4$, $f'(2) = -1$, $g'(2) = 2$, and for $C'(2)$ you need $f'(g(2)) = f'(4)$, the slope of the steep branch.
- **71–78.** Pair them up: 72 and 73 ($g(x^2)$ versus $[g(x)]^2$), 75 and 76 ($g(e^x)$ versus $e^{g(x)}$), 77 and 78 ($\ln|g(x)|$ versus $g(\ln x)$). In each pair the inside and outside swap, and the chain-rule factor changes accordingly: $\frac{d}{dx}g(x^2) = g'(x^2)\cdot 2x$ but $\frac{d}{dx}[g(x)]^2 = 2g(x)\,g'(x)$. In 74, $g$ is both the outer and the inner function: $g'(g(x))\,g'(x)$.
- **79–81.** In 80, either use the Chain Rule on $\sqrt{u}$ with the Quotient Rule for $u = f/g$, or take logarithms: $\ln h = \tfrac12\ln f - \tfrac12\ln g$. In 81, three layers: $f'(g(\sin 4x))\cdot g'(\sin 4x)\cdot 4\cos 4x$.

---

## Average and instantaneous rates; tangents with conditions (Exercises 82–85)

**82.** `[GRAPH]` (a) Graph the function $f(x) = x - 2\sin x$ in the viewing rectangle $[0, 8]$ by $[-2, 8]$.
- (b) On which interval is the average rate of change larger: $[1, 2]$ or $[2, 3]$?
- (c) At which value of $x$ is the instantaneous rate of change larger: $x = 2$ or $x = 5$?
- (d) Check your visual estimates in part (c) by computing $f'(x)$ and comparing the numerical values of $f'(2)$ and $f'(5)$.

**83.** At what point on the curve $y = [\ln(x + 4)]^2$ is the tangent horizontal?

**84.** (a) Find an equation of the tangent to the curve $y = e^x$ that is parallel to the line $x - 4y = 1$.
- (b) Find an equation of the tangent to the curve $y = e^x$ that passes through the origin.

**85.** Find a parabola $y = ax^2 + bx + c$ that passes through the point $(1, 4)$ and whose tangent lines at $x = -1$ and $x = 5$ have slopes 6 and $-2$, respectively.

**Notes.**
- **82.** The average rate of change over $[x_1, x_2]$ is the secant slope $\frac{f(x_2) - f(x_1)}{x_2 - x_1}$; the instantaneous rate is the tangent slope $f'(x) = 1 - 2\cos x$. Read both from the graph first, then confirm with numbers.
- **83.** $y' = \dfrac{2\ln(x + 4)}{x + 4}$ vanishes only where $\ln(x + 4) = 0$.
- **84.** (a) "Parallel" means equal slopes; the line $x - 4y = 1$ has slope $\tfrac14$, so solve $e^a = \tfrac14$ for the point of tangency $a$. (b) The classic "tangent through an external point" problem: write the tangent at an unknown point $(a, e^a)$, namely $y - e^a = e^a(x - a)$, and require that $(0, 0)$ satisfy it. The same method appears in Problems Plus Example 1 on the next page.
- **85.** Three unknowns, three conditions: $a + b + c = 4$ (through $(1, 4)$), $y'(-1) = -2a + b = 6$, $y'(5) = 10a + b = -2$. Solve the two slope equations first.

---

## Rates of change in the sciences (Exercises 86–92)

**86.** The function $C(t) = K(e^{-at} - e^{-bt})$, where $a$, $b$, and $K$ are positive constants and $b > a$, is used to model the concentration at time $t$ of a drug injected into the bloodstream.
- (a) Show that $\lim_{t \to \infty}C(t) = 0$.
- (b) Find $C'(t)$, the rate at which the drug is cleared from circulation.
- (c) When is this rate equal to 0?

**87.** An equation of motion of the form $s = Ae^{-ct}\cos(\omega t + \delta)$ represents damped oscillation of an object. Find the velocity and acceleration of the object.

**88.** A particle moves along a horizontal line so that its coordinate at time $t$ is $x = \sqrt{b^2 + c^2t^2}$, $t \ge 0$, where $b$ and $c$ are positive constants.
- (a) Find the velocity and acceleration functions.
- (b) Show that the particle always moves in the positive direction.

**89.** A particle moves on a vertical line so that its coordinate at time $t$ is $y = t^3 - 12t + 3$, $t \ge 0$.
- (a) Find the velocity and acceleration functions.
- (b) When is the particle moving upward and when is it moving downward?
- (c) Find the distance that the particle travels in the time interval $0 \le t \le 3$.
- (d) `[GRAPH]` Graph the position, velocity, and acceleration functions for $0 \le t \le 3$.
- (e) When is the particle speeding up? When is it slowing down?

**90.** The volume of a right circular cone is $V = \pi r^2h/3$, where $r$ is the radius of the base and $h$ is the height.
- (a) Find the rate of change of the volume with respect to the height if the radius is constant.
- (b) Find the rate of change of the volume with respect to the radius if the height is constant.

**91.** The mass of part of a wire is $x\left(1 + \sqrt{x}\right)$ kilograms, where $x$ is measured in meters from one end of the wire. Find the linear density of the wire when $x = 4$ m.

**92.** The cost, in dollars, of producing $x$ units of a certain commodity is
$$C(x) = 920 + 2x - 0.02x^2 + 0.00007x^3$$
- (a) Find the marginal cost function.
- (b) Find $C'(100)$ and explain its meaning.
- (c) Compare $C'(100)$ with the cost of producing the 101st item.

**Notes.**
- **86.** In $C(t) = K(e^{-at} - e^{-bt})$, $t$ is time since injection, $K$ scales the dose, $a$ is the slower (elimination) rate constant and $b$ the faster (absorption) one. The curve rises, peaks where $C'(t) = K(-ae^{-at} + be^{-bt}) = 0$, then decays. Solve $be^{-bt} = ae^{-at}$ by taking logarithms; the peak time is $\frac{\ln(b/a)}{b - a}$. Pharmacologists call this the *Bateman function*.
- **87.** Product Rule on $Ae^{-ct}$ times $\cos(\omega t + \delta)$, where $A$ is the initial amplitude, $c$ the damping constant, $\omega$ the angular frequency and $\delta$ the phase. Factor $Ae^{-ct}$ out of the answer.
- **88.** $v = \dfrac{c^2t}{\sqrt{b^2 + c^2t^2}}$, which is never negative for $t \ge 0$: that is part (b).
- **89.** This is Example 3 of Section 3.7 with different numbers. The particle turns around where $v = 3t^2 - 12 = 0$, at $t = 2$; for the distance, add the distances travelled on $[0, 2]$ and $[2, 3]$ separately (net displacement would undercount). Speeding up means $v$ and $a$ have the same sign.
- **91.** Linear density is the derivative of mass with respect to length: $\rho = \dfrac{dm}{dx}$, where $m(x) = x + x^{3/2}$ is the mass of the first $x$ metres.
- **92.** Marginal cost $C'(x)$ is the approximate cost of the next unit. Here $C'(100) = 2 - 4 + 2.1 = \$0.10$ per unit, and the exact cost of the 101st unit, $C(101) - C(100)$, agrees to within a fraction of a cent. That is linear approximation (Section 3.10) in economic dress.

---

## Exponential growth and decay (Exercises 93–96)

**93.** A bacteria culture contains 200 cells initially and grows at a rate proportional to its size. After half an hour the population has increased to 360 cells.
- (a) Find the number of bacteria after $t$ hours.
- (b) Find the number of bacteria after 4 hours.
- (c) Find the rate of growth after 4 hours.
- (d) When will the population reach 10,000?

**94.** Cobalt-60 has a half-life of 5.24 years.
- (a) Find the mass that remains from a 100-mg sample after 20 years.
- (b) How long would it take for the mass to decay to 1 mg?

**95.** Let $C(t)$ be the concentration of a drug in the bloodstream. As the body eliminates the drug, $C(t)$ decreases at a rate that is proportional to the amount of the drug that is present at the time. Thus $C'(t) = -kC(t)$, where $k$ is a positive number called the *elimination constant* of the drug.
- (a) If $C_0$ is the concentration at time $t = 0$, find the concentration at time $t$.
- (b) If the body eliminates half the drug in 30 hours, how long does it take to eliminate 90% of the drug?

**96.** A cup of hot chocolate has temperature $80°\text{C}$ in a room kept at $20°\text{C}$. After half an hour the hot chocolate cools to $60°\text{C}$.
- (a) What is the temperature of the chocolate after another half hour?
- (b) When will the chocolate have cooled to $40°\text{C}$?

**Notes.** All four use Section 3.8's one fact: $y' = ky$ has solutions $y(t) = y(0)e^{kt}$, where $y(0)$ is the starting amount, $t$ is time and $k$ is the relative growth rate ($k > 0$ growth, $k < 0$ decay).
- **93.** $n(t) = 200e^{kt}$ with $200e^{k/2} = 360$, so $k = 2\ln 1.8$. The growth rate in (c) is $n'(4) = k\,n(4)$.
- **94.** With half-life $h$, $m(t) = m_0 2^{-t/h}$, equivalently $k = -\ln 2/h$. Here $m_0 = 100$ mg and $h = 5.24$ years.
- **95.** (a) is the general solution with $y = C$. (b) First find $k$ from $e^{-30k} = \tfrac12$. "Eliminate 90%" means $10\%$ *remains*: solve $e^{-kt} = 0.1$. The ratio $\ln 10/\ln 2 \approx 3.32$ half-lives is a useful fact: any exponential decay loses 90% in about 3.3 half-lives.
- **96.** Newton's Law of Cooling: the *difference* $y = T - 20$ decays exponentially, $y(t) = 60e^{kt}$. Each half hour multiplies the difference by the same factor $\frac{40}{60} = \frac23$, which answers (a) with no logarithms at all. In finance the same structure is a discount factor applied per period.

---

## Related rates (Exercises 97–101)

**97.** The volume of a cube is increasing at a rate of $10\text{ cm}^3/\text{min}$. How fast is the surface area increasing when the length of an edge is 30 cm?

**98.** A paper cup has the shape of a cone with height 10 cm and radius 3 cm (at the top). If water is poured into the cup at a rate of $2\text{ cm}^3/\text{s}$, how fast is the water level rising when the water is 5 cm deep?

**99.** A balloon is rising at a constant speed of 5 ft/s. A boy is cycling along a straight road at a speed of 15 ft/s. When he passes under the balloon, it is 45 ft above him. How fast is the distance between the boy and the balloon increasing 3 s later?

**100.** A waterskier skis over the ramp shown in the figure at a speed of 30 ft/s. How fast is she rising as she leaves the ramp?

> **Figure (Exercise 100) — The waterskier and the ramp.** A drawing (not a graph): a waterskier on the left, towed by a rope from the right, skims across light-blue water towards a wedge-shaped ramp. The ramp is a right triangle in profile, rising from left to right; its horizontal base is marked **15 ft** and its vertical back edge, at the right, is marked **4 ft**. She will leave the ramp at the top of the 4-ft edge.

*Schematic of the ramp profile only (the skier and water are omitted): a right triangle with a 15-ft horizontal run and a 4-ft vertical rise, so its slope is $\tfrac{4}{15}$.*

```plot
{ "title": "Exercise 100 — ramp profile (schematic)", "width": 460, "height": 220,
  "xRange": [-2, 18], "yRange": [-1, 6], "xStep": 5, "yStep": 1,
  "fills": [{"polygon": [[0, 0], [15, 0], [15, 4]], "color": "#999"}],
  "curves": [{"data": [[0, 0], [15, 4]], "mode": "line", "color": "#555", "width": 2}],
  "points": [{"x": 15, "y": 4, "label": "takeoff point"}],
  "annotations": [{"x": 7.5, "y": -0.6, "text": "15 ft"}, {"x": 16.3, "y": 2, "text": "4 ft"}] }
```

**101.** The angle of elevation of the sun is decreasing at a rate of 0.25 rad/h. How fast is the shadow cast by a 400-ft-tall building increasing when the angle of elevation of the sun is $\pi/6$?

**Notes.** Section 3.9's strategy: draw and label, name the quantities that change with time, write the one equation that links them, differentiate with respect to $t$, and only then substitute the instant's numbers.
- **97.** Link both quantities to the edge $x$: $V = x^3$, $S = 6x^2$. Use the first to get $dx/dt$, then the second for $dS/dt$.
- **98.** As in Example 3 of Section 3.9 (the conical tank), eliminate $r$ using similar triangles: $\frac{r}{h} = \frac{3}{10}$, so $V = \frac{\pi}{3}\left(\frac{3h}{10}\right)^2 h$, a function of $h$ alone.
- **99.** Two independent motions: horizontal distance $x$ with $dx/dt = 15$ and height $y$ with $dy/dt = 5$; distance $z$ with $z^2 = x^2 + y^2$. At $t = 3$: $x = 45$, $y = 45 + 15 = 60$, so $z = 75$ (a 3-4-5 triangle scaled by 15).
- **100.** Similar triangles: the height $y$ above the water is proportional to the horizontal distance $x$ travelled up the ramp, $y = \frac{4}{15}x$, so $\frac{dy}{dt} = \frac{4}{15}\frac{dx}{dt}$. The modelling decision is what "a speed of 30 ft/s" refers to. Read as the horizontal speed (the natural reading given that the figure labels the horizontal run) it gives $\frac{dx}{dt} = 30$. If you read it as speed *along* the ramp, the ramp length $\sqrt{15^2 + 4^2} = \sqrt{241}$ ft replaces 15 in the ratio. State which reading you use.
- **101.** With $\theta$ the sun's elevation and $x$ the shadow length, $\tan\theta = \frac{400}{x}$, or $x = 400\cot\theta$. Note $\frac{d\theta}{dt} = -0.25$ (negative: the angle is *decreasing*); the shadow grows, so expect a positive answer.

---

## Linear approximation and differentials (Exercises 102–105)

**102.** `[GRAPH]` (a) Find the linear approximation to $f(x) = \sqrt{25 - x^2}$ near 3.
- (b) Illustrate part (a) by graphing $f$ and the linear approximation.
- (c) For what values of $x$ is the linear approximation accurate to within 0.1?

**103.** (a) Find the linearization of $f(x) = \sqrt[3]{1 + 3x}$ at $a = 0$. State the corresponding linear approximation and use it to give an approximate value for $\sqrt[3]{1.03}$.
- (b) `[GRAPH]` Determine the values of $x$ for which the linear approximation given in part (a) is accurate to within 0.1.

**104.** Evaluate $dy$ if $y = x^3 - 2x^2 + 1$, $x = 2$, and $dx = 0.2$.

**105.** A window has the shape of a square surmounted by a semicircle. The base of the window is measured as having width 60 cm with a possible error in measurement of 0.1 cm. Use differentials to estimate the maximum error possible in computing the area of the window.

**Notes.** $L(x) = f(a) + f'(a)(x - a)$ and $dy = f'(x)\,dx$ (Section 3.10), with $a$ the base point and $dx$ the change or error in $x$.
- **102.** $f$ is the upper half of the circle of radius 5, and $(3, 4)$ is on it, so the tangent line is perpendicular to the radius to $(3, 4)$: slope $-\frac34$. "Accurate to within 0.1" means $|f(x) - L(x)| < 0.1$: graph both and read off where the gap reaches 0.1, as in Example 2 of Section 3.10.
- **103.** In (a), $\sqrt[3]{1.03}$ corresponds to $1 + 3x = 1.03$, so $x = 0.01$, not $x = 0.03$.
- **104.** $dy = (3x^2 - 4x)\,dx$, evaluated at $x = 2$, $dx = 0.2$.
- **105.** With $x$ the width, the window's area is the square plus a half-disk of radius $x/2$: $A = x^2 + \frac{1}{2}\pi\left(\frac{x}{2}\right)^2 = x^2 + \frac{\pi x^2}{8}$. Then $dA = A'(60)\,dx$ with $dx = 0.1$ (about $17\text{ cm}^2$). Error propagation through a formula is exactly how a measurement error becomes a model error, and how a small change in an input rate moves a computed price.

---

## Limits recognized as derivatives (Exercises 106–108)

**106–108.** Express the limit as a derivative and evaluate.

**106.** $\displaystyle \lim_{x \to 1}\frac{x^{17} - 1}{x - 1}$

**107.** $\displaystyle \lim_{h \to 0}\frac{\sqrt[4]{16 + h} - 2}{h}$

**108.** $\displaystyle \lim_{\theta \to \pi/3}\frac{\cos\theta - 0.5}{\theta - \pi/3}$

**Notes.** Match each limit to one of the two forms of the definition,
$$f'(a) = \lim_{x \to a}\frac{f(x) - f(a)}{x - a} = \lim_{h \to 0}\frac{f(a + h) - f(a)}{h},$$
where $a$ is the point, $x$ a nearby input, and $h = x - a$ the step. Identify $f$ and $a$: in 106, $f(x) = x^{17}$ and $a = 1$ (because $1^{17} = 1$); in 107, $f(x) = \sqrt[4]{x}$ and $a = 16$ (because $\sqrt[4]{16} = 2$); in 108, $f(\theta) = \cos\theta$ and $a = \pi/3$ (because $\cos(\pi/3) = 0.5$). Then the limit is just $f'(a)$, computed with the rules. Compare True-False 11.

---

## Further problems (Exercises 109–112)

**109.** Evaluate $\displaystyle \lim_{x \to 0}\frac{\sqrt{1 + \tan x} - \sqrt{1 + \sin x}}{x^3}$.

**110.** Suppose $f$ is a differentiable function such that $f(g(x)) = x$ and $f'(x) = 1 + [f(x)]^2$. Show that $g'(x) = 1/(1 + x^2)$.

**111.** Find $f'(x)$ if it is known that
$$\frac{d}{dx}[f(2x)] = x^2$$

**112.** Show that the length of the portion of any tangent line to the astroid $x^{2/3} + y^{2/3} = a^{2/3}$ cut off by the coordinate axes is constant.

**Notes.**
- **109.** Multiply numerator and denominator by the conjugate $\sqrt{1 + \tan x} + \sqrt{1 + \sin x}$. The numerator becomes $\tan x - \sin x = \frac{\sin x(1 - \cos x)}{\cos x}$; then split into factors whose limits you know: $\frac{\sin x}{x}$ and $\frac{1 - \cos x}{x^2}$ (the second tends to $\tfrac12$; multiply by $1 + \cos x$ to see it). (L'Hospital's Rule in Section 4.4 gives another route, but three applications are needed.)
- **110.** Differentiate $f(g(x)) = x$ with the Chain Rule: $f'(g(x))\,g'(x) = 1$. Then use the given formula for $f'$ at the point $g(x)$, and $f(g(x)) = x$ once more. This is how $\frac{d}{dx}\tan^{-1}x = \frac{1}{1 + x^2}$ was derived in Section 3.5, with $f = \tan$ (since $\tan' = 1 + \tan^2$).
- **111.** The left side is $2f'(2x)$ by the Chain Rule. Set $u = 2x$ and solve for $f'(u)$, then rename the variable.
- **112.** Find the slope implicitly: $y' = -\left(\dfrac{y}{x}\right)^{1/3}$. Write the tangent at a point $(x_0, y_0)$ of the curve, find its $x$- and $y$-intercepts, and compute the distance between them with the Pythagorean theorem; use $x_0^{2/3} + y_0^{2/3} = a^{2/3}$ to simplify. The constant turns out to be $a$ itself. Picture a ladder of length $a$ sliding down a wall: the astroid is the curve its successive positions all touch (their envelope).

> **Figure (Exercise 112, not in the book) — The astroid and one tangent segment.** The astroid $x^{2/3} + y^{2/3} = 1$ (here $a = 1$), drawn parametrically as $x = \cos^3 t$, $y = \sin^3 t$: a four-cusped star with cusps at $(\pm 1, 0)$ and $(0, \pm 1)$. The tangent line at the point with $t = \pi/3$, i.e. $(0.125, 0.650)$, meets the axes at $(0.5, 0)$ and $(0, 0.866)$; the segment between them (red) has length $\sqrt{0.5^2 + 0.866^2} = 1 = a$.

```plot
{ "title": "Exercise 112 — astroid x^(2/3) + y^(2/3) = 1 and a tangent segment of length 1", "width": 420, "height": 400,
  "xRange": [-1.2, 1.2], "yRange": [-1.2, 1.2], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"param": {"x": "cos(t)^3", "y": "sin(t)^3"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 2},
             {"data": [[0.5, 0], [0, 0.8660]], "mode": "line", "color": "#24603a", "width": 2.5}],
  "points": [{"x": 0.125, "y": 0.6495, "label": "point of tangency"}, {"x": 0.5, "y": 0, "label": "(0.5, 0)"},
             {"x": 0, "y": 0.866, "label": "(0, 0.866)"}] }
```

---

## Study guide

**Must-do (the core skills of the chapter in applied form):**
- **69, 70** — the rules with only numbers or a graph to go on; the trap is evaluating $f'$ at $g(2)$, not at 2.
- **72–73, 75–76** — inside versus outside: the cleanest test of whether you really understand the Chain Rule.
- **84(b)** — the tangent through an external point; set up with an unknown point of tangency.
- **89** — the full particle-motion workout: velocity, acceleration, turning points, distance versus displacement, speeding up versus slowing down.
- **92** — marginal cost versus the exact cost of the next unit.
- **93, 95, 96** — exponential growth, decay with an elimination constant, and Newton's Law of Cooling.
- **98, 99, 101** — related rates with similar triangles, the Pythagorean theorem, and trigonometry.
- **102, 105** — linearization with an accuracy band, and error propagation by differentials.
- **106–108** — recognising a limit as a derivative.

**High value (targeted):**
- **67** — relative rates of change add; the identity behind logarithmic differentiation.
- **68** — differentiating identities to produce new ones.
- **85** — three conditions, three unknowns: a template for curve fitting.
- **86, 87** — drug-concentration and damped-oscillation models; reading the parameters.
- **110** — the derivative of an inverse function from $f(g(x)) = x$.

**Medium value (pick a few):** 62–66, 71, 74, 77–83, 88, 90, 91, 94, 97, 100, 103, 104.

**Challenge:** 109 (conjugates plus two trigonometric limits), 111, 112 (the astroid's constant tangent length).

**For quantitative work:** 67 (relative rates of a product add: log-returns), 92 (marginal analysis), 93–96 (continuous growth and decay; the "3.3 half-lives for 90%" rule of thumb), 105 (error propagation), and 110 (inverse functions, the idea behind solving for an implied rate or volatility).

---

*End of Unit 2 of the Chapter 3 Review, and of the Chapter 3 Review Exercises. Chapter 3 Problems Plus follows (pp. 265–268).*
