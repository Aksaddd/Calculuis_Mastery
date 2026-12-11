# Chapter 9 — Problems Plus

*Covers pp. 618–619 of the book (PDF pp. 646–647). Problems Plus for Chapter 9: Problems 1–14, each stated in full (restated in my own words, with every given value and equation kept) and followed by a short strategy note. No full solutions: these are meant to be wrestled with.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online. (None of the Chapter 9 Problems Plus carry this badge.)
- `[GRAPH]` — small tree icon; graphing calculator or software recommended. (None here.)
- `[CAS]` — computer algebra system required. (None here.)

---

## How to use these problems

Problems Plus pages close every chapter and are deliberately harder than the section exercises: no worked example matches them, and the challenge is to *set up* the right differential equation. Almost every problem below follows one of three patterns, and naming the pattern is most of the work.

1. **Turn an integral equation into a differential equation.** When the unknown function appears under $\int_0^x$, differentiate both sides (Fundamental Theorem of Calculus, Part 1) and read off an initial condition by putting $x = 0$. (Problems 1, 5.)
2. **Translate a geometric condition on tangents or normals into $dy/dx$.** Write the tangent (or normal) line at a general point $(x, y)$ of the curve, compute the intercept or length that the problem constrains, and set it equal to the required value. That gives a separable equation. (Problems 6, 12, 13, 14.)
3. **Model a physical process with a rate equation.** Decide what quantity changes, at what rate, and what that rate depends on. (Problems 7, 8, 9, 10, 11.)

Keep the toolkit of Chapter 9 at hand: separable equations (Section 9.3), the growth and Newton cooling laws (Section 9.4), and linear first-order equations (Section 9.5).

---

## Problems

**1.** Determine every function $f$ with continuous derivative $f'$ that satisfies
$$[f(x)]^2 = 100 + \int_0^x \left\{ [f(t)]^2 + [f'(t)]^2 \right\} dt \qquad \text{for all real } x$$

*Strategy.* Differentiate both sides: $2ff' = f^2 + (f')^2$, which rearranges to a perfect square, $(f - f')^2 = 0$. So $f' = f$, a natural-growth equation. Setting $x = 0$ in the original equation fixes $[f(0)]^2$, and remember that a square root has two signs.

**2.** A student who had forgotten the Product Rule believed that $(fg)' = f'g'$. By luck his answer was still correct. He was using $f(x) = e^{x^2}$ on the domain $\left(\tfrac12, \infty\right)$. Which function $g$ did he have?

*Strategy.* Set the true derivative $f'g + fg'$ equal to the wrong one $f'g'$. With $f' = 2xe^{x^2}$ the exponential cancels, and what remains is a separable equation for $g$. The domain $x > \tfrac12$ is exactly what keeps the factor $2x - 1$ nonzero when you divide by it.

**3.** Suppose $f(0) = 1$, $f'(0) = 1$, and $f(a + b) = f(a)\,f(b)$ for all real $a$ and $b$. Prove that $f'(x) = f(x)$ for every $x$, and conclude that $f(x) = e^x$.

*Strategy.* Write out the limit definition of $f'(x)$ and use the functional equation with $a = x$, $b = h$ to factor $f(x)$ out of the difference quotient. The limit that remains is $f'(0)$. Once $f' = f$ and $f(0) = 1$ are established, Theorem 9.4.2 (the only solutions of $dy/dt = ky$ are $Ce^{kt}$) finishes the job.

**4.** Find every function $f$ satisfying
$$\left( \int f(x)\,dx \right) \left( \int \frac{1}{f(x)}\,dx \right) = -1$$

*Strategy.* Let $F$ and $G$ be the two antiderivatives, so $FG = -1$, $F' = f$, $G' = 1/f$. Differentiating $FG = -1$ and using $G = -1/F$ produces an equation linking $f$ and $F$. Because $f = F'$, this is a separable equation for $F$. Solve it, then differentiate to get $f$.

**5.** Find the curve $y = f(x)$ with $f(x) \ge 0$, $f(0) = 0$, $f(1) = 1$, for which the area under the graph of $f$ from $0$ to $x$ is proportional to $[f(x)]^{n+1}$.

*Strategy.* Write $\int_0^x f(t)\,dt = k\,[f(x)]^{n+1}$ and differentiate: $y = k(n+1)y^n y'$. This equation is separable. The condition $f(1) = 1$ determines both the integration constant and $k$. In the result, $n$ is the given exponent and $k$ is the constant of proportionality.

**6.** The *subtangent* at a point of a curve is the piece of the $x$-axis directly underneath the tangent segment that runs from the point of tangency down to the $x$-axis. Find the curves through $(c, 1)$ all of whose subtangents have length $c$.

*Strategy.* The tangent at $(x, y)$ hits the $x$-axis where $X = x - y/y'$, so the subtangent has length $|y/y'|$. Setting $|y/y'| = c$ gives $y' = \pm y/c$, which is exponential growth or decay. Use the point $(c, 1)$ to fix the constant in each case.

**7.** A peach pie comes out of the oven at 5:00 PM at $100^\circ$C. At 5:10 PM it is at $80^\circ$C, and at 5:20 PM it is at $65^\circ$C. What is the room temperature?

*Strategy.* Newton's Law of Cooling (Section 9.4) gives $T - T_s = (T_0 - T_s)e^{kt}$. Here $T$ is the pie's temperature, $T_s$ the unknown room temperature, $T_0 = 100$, and $k < 0$. Because the readings are equally spaced, the differences $T - T_s$ form a geometric sequence: $(80 - T_s)^2 = (100 - T_s)(65 - T_s)$. That equation is linear in $T_s$.

**8.** Snow started falling on the morning of February 2 and kept falling at a steady rate into the afternoon. At noon a snowplow started clearing a road, removing snow at a constant rate. It covered 6 km between noon and 1 PM, but only 3 km between 1 PM and 2 PM. At what time did the snow start? *(Stewart's bracketed hint suggests this setup: measure $t$ in hours after noon, let $x(t)$ be the plow's distance, so its speed is $dx/dt$; let $b$ be the number of hours before noon that the snow began; express the snow depth at time $t$; then use the fact that the removal rate $R$, in $\text{m}^3/\text{h}$, is constant.)*

*Strategy.* The snow depth at time $t$ is proportional to $t + b$. The plow clears volume at rate width $\times$ depth $\times$ speed, which is constant, so $dx/dt = K/(t + b)$ for some constant $K$. Integrate: $x(t) = K\ln\!\big((t+b)/b\big)$. The two distances give $x(1) = 6$ and $x(2) = 12$. Divide one equation by the other so that $K$ cancels, and solve the resulting quadratic for $b$. This is a classic problem (Agnew's snowplow problem), and the answer is a strange-looking time.

**9.** A dog notices a rabbit running in a straight line across a field and chases it. In the coordinate system of the figure, assume:

  (i) at the moment the dog spots the rabbit, the rabbit is at the origin and the dog is at $(L, 0)$;
  (ii) the rabbit runs up the $y$-axis, and the dog always heads straight at the rabbit;
  (iii) dog and rabbit run at the same speed.

(a) Show that the dog's path is the graph of some $y = f(x)$ satisfying
$$x\,\frac{d^2y}{dx^2} = \sqrt{1 + \left(\frac{dy}{dx}\right)^2}$$

(b) Find the solution of the equation in part (a) with $y = y' = 0$ when $x = L$. *(Stewart's hint: substitute $z = dy/dx$, solve the first-order equation for $z$, then integrate $z$ to get $y$.)*

(c) Does the dog ever catch the rabbit?

> **Figure for Problem 9 — The pursuit curve.** First-quadrant axes. The dog starts at $(L, 0)$ on the $x$-axis and runs up and to the left along a curve that bends toward the $y$-axis. The rabbit runs up the $y$-axis. At a typical moment the dog is at $(x, y)$, and its velocity points along the tangent line, which meets the $y$-axis exactly where the rabbit is (dashed segment). Below, the curve is drawn for $L = 1$.

```plot
{ "title": "Figure for Problem 9 — pursuit curve (L = 1)", "width": 460, "height": 340, "xRange": [0, 1.2], "yRange": [0, 1.6],
  "xLabel": "x", "yLabel": "y",
  "curves": [{"fn": "x*x/4 - log(x)/2 - 0.25", "domain": [0.04, 1], "color": "#b04a2f", "arrow": false}],
  "arrows": [{"from": [0.4, 0.248], "to": [0, 0.668], "color": "#888", "label": ""}],
  "points": [{"x": 1, "y": 0, "label": "(L, 0)"}, {"x": 0.4, "y": 0.248, "label": "(x, y)"}, {"x": 0, "y": 0.668, "label": "rabbit"}] }
```

*Strategy.* (a) The tangent from the dog at $(x, y)$ passes through the rabbit at $(0, y - xy')$. Equal speeds mean the rabbit's height equals the dog's arc length: $y - xy' = \int_x^L \sqrt{1 + (y')^2}\,dx$. Differentiate with respect to $x$ (watch the sign from the lower limit). (b) With $z = y'$ the equation separates: $\dfrac{dz}{\sqrt{1+z^2}} = \dfrac{dx}{x}$. The left side integrates to $\sinh^{-1} z$, i.e. $\ln\!\big(z + \sqrt{1+z^2}\big)$. Solve for $z$, then integrate. (c) Look at what $y$ does as $x \to 0^+$.

**10.** (a) Now let the dog of Problem 9 run twice as fast as the rabbit. Set up a differential equation for the dog's path, solve it, and find where the dog catches the rabbit.

(b) Now let the dog run half as fast as the rabbit. What is the smallest distance between them, and where are the two animals at that moment?

*Strategy.* Repeat the derivation of 9(a). The only change is that the arc length becomes $2\times$ (or $\tfrac12\times$) the rabbit's distance, which turns the equation into $x y'' = \tfrac12\sqrt{1 + (y')^2}$ (or $2\sqrt{\cdots}$). Solve with $z = y'$ as before; now $z + \sqrt{1+z^2}$ is a power of $x/L$, not $x/L$ itself. In (a), evaluate $y$ at $x = 0$. In (b), minimize the squared distance between dog and rabbit. Here the rabbit's height must come from the arc-length relation, since the dog never reaches $x = 0$.

**11.** An engineer at a new alum plant has to estimate the capacity of a silo that will store bauxite ore until it is processed into alum. The ore, which looks like pink talcum powder, is poured in from a conveyor at the top. The silo is a cylinder with height 100 ft and radius 200 ft. The conveyor delivers $60{,}000\pi \text{ ft}^3/\text{h}$, and the ore forms a cone whose radius is $1.5$ times its height.

(a) At some time $t$ the pile is 60 ft tall. How long until it reaches the top of the silo?

(b) Management wants to know how much floor area of the silo is still uncovered when the pile is 60 ft tall. At that height, how fast is the area covered by the pile growing?

(c) Suppose a loader begins taking ore out at $20{,}000\pi \text{ ft}^3/\text{h}$ once the pile is 90 ft tall, and the pile keeps its shape. Under these conditions, how long does it take for the pile to reach the top?

*Strategy.* With $r = 1.5h$, the pile's volume is $V = \tfrac13\pi r^2 h = \tfrac34\pi h^3$. Here $r$ is the cone's base radius and $h$ its height. Because $dV/dt$ is constant, (a) only needs a volume difference divided by the rate. Check that the cone's radius at $h = 100$ (150 ft) still fits inside the 200 ft silo. For (b), differentiate the floor area $A = \pi r^2 = \tfrac94\pi h^2$ with the chain rule, using $dh/dt$ from $dV/dt = \tfrac94\pi h^2\,dh/dt$. For (c), the net rate is $40{,}000\pi$; repeat the volume-difference calculation from $h = 90$.

**12.** Find the curve through $(3, 2)$ such that at every point $P$ on it, the part of the tangent line at $P$ lying in the first quadrant is bisected by $P$.

*Strategy.* If $P = (x, y)$ is the midpoint of the tangent segment between the axes, the segment's endpoints are $(2x, 0)$ and $(0, 2y)$, so the slope is $-y/x$. Solve the separable equation $y' = -y/x$ and use $(3, 2)$. The result is a hyperbola.

**13.** (Recall that the normal line at a point $P$ of a curve passes through $P$ perpendicular to the tangent there.) Find the curve through $(3, 2)$ whose normal line at every point has $y$-intercept $6$.

*Strategy.* The normal at $(x, y)$ has slope $-1/y'$, so its $y$-intercept is $y + x/y'$. Setting $y + x/y' = 6$ gives $(6 - y)\,y' = x$, which is separable. The solution curves are circles centred at $(0, 6)$, which makes sense: every normal to a circle passes through its centre.

**14.** Find all curves for which, at every point $P$, the segment of the normal line between $P$ and the $x$-axis is bisected by the $y$-axis.

*Strategy.* The normal at $P = (x, y)$ meets the $x$-axis at $(x + yy', 0)$. The midpoint of that segment lies on the $y$-axis exactly when its $x$-coordinate, $\tfrac12(x + x + yy')$, is zero. That gives $yy' = -2x$, a separable equation whose solutions are a family of ellipses (Stewart asks for *all* curves, so keep the general constant).

---

## Study guide

- **Must-do:** 1 (integral equation → ODE), 3 (a functional equation forces the exponential; shows why $e^x$ is special), 7 (Newton cooling with the room temperature unknown), 13 (geometric condition → separable ODE), 9 (the pursuit curve, the richest problem here).
- **The pattern to internalize:** in 6 and 12–14, write down the tangent or normal line at a general point, compute the intercept the problem talks about, and set up the equation. The calculus that follows is routine Section 9.3 work.
- **Links ahead:** the pursuit equation in 9–10 and the hanging-cable equation of Review Exercise 25 are both solved by reducing a second-order equation to a first-order one in $z = y'$. Hyperbolic functions (Section 3.11) turn the answers into tidy closed forms. Problem 3 is the same characterization that makes continuous compounding in finance behave multiplicatively: $e^{r(s+t)} = e^{rs}e^{rt}$.

---

*End of Chapter 9 Problems Plus. Chapter 10 (Parametric Equations and Polar Coordinates) begins on p. 620.*
