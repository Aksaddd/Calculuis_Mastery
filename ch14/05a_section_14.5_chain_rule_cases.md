# Section 14.5 — The Chain Rule (Cases 1 and 2)

*Covers pp. 901–903 of the book (PDF pp. 929–931). This unit builds the multivariable Chain Rule from the one-variable version: first for a function of two variables evaluated along a curve (Case 1), then for two intermediate variables that each depend on two independent variables (Case 2), with the tree diagram as a bookkeeping device. Examples 1–3, Figures 1–2.*

---

## From one variable to several

You already know the single-variable Chain Rule from Section 3.4. If $y = f(x)$ and $x = g(t)$ are both differentiable, then $y$ is secretly a function of $t$, and

> **Equation (1) — The one-variable Chain Rule.**
> $$\frac{dy}{dt} = \frac{dy}{dx}\,\frac{dx}{dt}$$
> Here $t$ is the independent variable, $x = g(t)$ is the intermediate variable, $y = f(x)$ is the dependent variable, $\dfrac{dy}{dx} = f'(x)$ is the rate at which $y$ responds to $x$, and $\dfrac{dx}{dt} = g'(t)$ is the rate at which $x$ responds to $t$.

The idea is "rates multiply along a chain": if $y$ changes 3 units per unit of $x$ and $x$ changes 2 units per unit of $t$, then $y$ changes $6$ units per unit of $t$.

With several variables there is more than one route from the input to the output, and the multivariable Chain Rule simply says: **multiply rates along each route, then add the routes.** Stewart presents several versions; each one differentiates a composite function, and they differ only in how many intermediate and independent variables there are.

Throughout, the outer function $f$ is assumed to be **differentiable** in the sense of Definition 14.4.7 (the tangent-plane approximation has error that is small compared to $\Delta x$ and $\Delta y$). A convenient sufficient condition is Theorem 14.4.8: if $f_x$ and $f_y$ exist near the point and are continuous there, $f$ is differentiable. In practice almost every function you meet (polynomials, exponentials, trig, logs on their domains) passes this test.

---

## Case 1: one independent variable

Suppose $z = f(x, y)$ and the point $(x, y)$ moves along a curve: $x = g(t)$, $y = h(t)$. Then $z = f(g(t), h(t))$ is a function of $t$ alone, and we want $dz/dt$.

> **Theorem (2) — The Chain Rule (Case 1).** Suppose that $z = f(x, y)$ is a differentiable function of $x$ and $y$, where $x = g(t)$ and $y = h(t)$ are both differentiable functions of $t$. Then $z$ is a differentiable function of $t$ and
> $$\frac{dz}{dt} = \frac{\partial f}{\partial x}\,\frac{dx}{dt} + \frac{\partial f}{\partial y}\,\frac{dy}{dt}$$
> Here $t$ is the single independent variable; $x = g(t)$ and $y = h(t)$ are the intermediate variables (the coordinates of the moving point); $\partial f/\partial x$ and $\partial f/\partial y$ are the partial derivatives of $f$, evaluated at the current point $(g(t), h(t))$; $dx/dt = g'(t)$ and $dy/dt = h'(t)$ are the velocity components of the moving point; and $dz/dt$ is the rate of change of $f$ along the curve.

Read it as two contributions added together: the part of the change in $z$ that comes from $x$ moving (sensitivity $f_x$ times speed $dx/dt$) plus the part that comes from $y$ moving (sensitivity $f_y$ times speed $dy/dt$).

### Proof

Let $t$ change by $\Delta t$. This produces changes $\Delta x = g(t + \Delta t) - g(t)$ and $\Delta y = h(t + \Delta t) - h(t)$, which in turn produce a change $\Delta z$ in $z$. Because $f$ is differentiable, Definition 14.4.7 lets us write

$$\Delta z = \frac{\partial f}{\partial x}\,\Delta x + \frac{\partial f}{\partial y}\,\Delta y + \varepsilon_1\,\Delta x + \varepsilon_2\,\Delta y$$

where $\varepsilon_1 \to 0$ and $\varepsilon_2 \to 0$ as $(\Delta x, \Delta y) \to (0, 0)$. (If $\varepsilon_1, \varepsilon_2$ are not defined at $(0,0)$, define them to be $0$ there, so they are continuous at the origin.) The first two terms are the tangent-plane (linear) prediction; the $\varepsilon$ terms are the error, which shrinks faster than the steps.

Divide by $\Delta t$:

$$\frac{\Delta z}{\Delta t} = \frac{\partial f}{\partial x}\,\frac{\Delta x}{\Delta t} + \frac{\partial f}{\partial y}\,\frac{\Delta y}{\Delta t} + \varepsilon_1\,\frac{\Delta x}{\Delta t} + \varepsilon_2\,\frac{\Delta y}{\Delta t}$$

Now let $\Delta t \to 0$. Since $g$ is differentiable it is continuous, so $\Delta x \to 0$; likewise $\Delta y \to 0$. Hence $(\Delta x, \Delta y) \to (0, 0)$, which forces $\varepsilon_1 \to 0$ and $\varepsilon_2 \to 0$. Meanwhile $\Delta x/\Delta t \to dx/dt$ and $\Delta y/\Delta t \to dy/dt$. Therefore

$$\frac{dz}{dt} = \lim_{\Delta t \to 0} \frac{\Delta z}{\Delta t} = \frac{\partial f}{\partial x}\,\frac{dx}{dt} + \frac{\partial f}{\partial y}\,\frac{dy}{dt} + 0 \cdot \frac{dx}{dt} + 0 \cdot \frac{dy}{dt} = \frac{\partial f}{\partial x}\,\frac{dx}{dt} + \frac{\partial f}{\partial y}\,\frac{dy}{dt}. \qquad \blacksquare$$

**Why differentiability (not just existence of partials) matters.** The proof leans entirely on the error terms $\varepsilon_1 \Delta x + \varepsilon_2 \Delta y$ being negligible. For a function like $f(x,y) = xy/(x^2+y^2)$ (Figure 14.4.4) both partials exist at the origin, yet along the line $x = t$, $y = t$ the composite is $1/2$ for $t \ne 0$ and $0$ at $t = 0$, which is not even continuous. The formula would predict $dz/dt = 0$ there, which is meaningless. The hypothesis is doing real work.

### The same rule in $z$-notation

Since we often write $\partial z/\partial x$ for $\partial f/\partial x$, Case 1 is usually quoted as

$$\frac{dz}{dt} = \frac{\partial z}{\partial x}\,\frac{dx}{dt} + \frac{\partial z}{\partial y}\,\frac{dy}{dt}$$

> **Note — Compare with the differential.** Stewart's margin note points out the resemblance to the total differential of Section 14.4,
> $$dz = \frac{\partial z}{\partial x}\,dx + \frac{\partial z}{\partial y}\,dy,$$
> where $dx$, $dy$ are increments of the independent variables and $dz$ is the resulting linear change in $z$. "Divide by $dt$" and you get the Chain Rule. That is a good memory aid, though not a proof.

### Example 1 — A function evaluated along a curve

If $z = x^2 y + 3xy^4$, where $x = \sin 2t$ and $y = \cos t$, find $dz/dt$ when $t = 0$.

*Solution.* The partials of $z$ are $\partial z/\partial x = 2xy + 3y^4$ and $\partial z/\partial y = x^2 + 12xy^3$; the derivatives of the intermediate variables are $dx/dt = 2\cos 2t$ and $dy/dt = -\sin t$. Case 1 gives

$$\frac{dz}{dt} = \frac{\partial z}{\partial x}\,\frac{dx}{dt} + \frac{\partial z}{\partial y}\,\frac{dy}{dt} = (2xy + 3y^4)(2\cos 2t) + (x^2 + 12xy^3)(-\sin t)$$

There is no need to substitute $x = \sin 2t$, $y = \cos t$ into everything and simplify. Just find the point: at $t = 0$, $x = \sin 0 = 0$ and $y = \cos 0 = 1$. Then

$$\left.\frac{dz}{dt}\right|_{t=0} = (0 + 3)(2\cos 0) + (0 + 0)(-\sin 0) = 6.$$

**Interpretation.** $dz/dt$ is the rate of change of $z$ as the point $(x, y)$ travels along the curve $C$ given by $x = \sin 2t$, $y = \cos t$ (Figure 1). At $t = 0$ the point is at $(0, 1)$, and $z$ is increasing at $6$ units per unit of $t$ as we pass through it. If $z = T(x, y) = x^2 y + 3xy^4$ were a temperature, then $T(\sin 2t, \cos t)$ is the temperature felt by someone walking along $C$, and $dz/dt$ is how fast that felt temperature changes. Notice that the answer depends on both the field ($T$) and the walk (the speed and direction of the curve): walk faster and $dz/dt$ doubles.

> **Figure 1 — The curve $x = \sin 2t$, $y = \cos t$.** A closed curve in the $xy$-plane: a tall figure eight (a Lissajous curve) through the top point $(0, 1)$ (where $t = 0$) and bottom point $(0, -1)$ (where $t = \pi$), crossing itself at the origin, with horizontal extent $-1 \le x \le 1$. The curve is labelled $C$ and the point $(0, 1)$ is marked.

```plot
{ "title": "Figure 1 — The curve x = sin 2t, y = cos t", "width": 420, "height": 380,
  "xRange": [-1.5, 1.5], "yRange": [-1.4, 1.4], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"param": {"x": "sin(2*t)", "y": "cos(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 2}],
  "points": [{"x": 0, "y": 1, "style": "filled", "label": "(0, 1)"}],
  "arrows": [{"from": [0, 1], "to": [0.6, 0.95], "color": "#24603a", "label": "direction at t = 0"}],
  "annotations": [{"x": 1.1, "y": 0.6, "text": "C", "color": "#1f6fb2"}] }
```

*(The red arrow shows the velocity $\langle dx/dt, dy/dt\rangle = \langle 2, 0\rangle$ at $t = 0$, scaled down: the point leaves $(0,1)$ moving to the right. Only $x$ is changing at that instant, which is why only the $\partial z/\partial x$ term survives in Example 1.)*

### Example 2 — Related rates for an ideal gas

The pressure $P$ (in kilopascals), volume $V$ (in liters), and temperature $T$ (in kelvins) of a mole of an ideal gas are related by $PV = 8.31T$. Find the rate at which the pressure is changing when the temperature is 300 K and increasing at a rate of 0.1 K/s and the volume is 100 L and increasing at a rate of 0.2 L/s.

*Solution.* Let $t$ be the time elapsed in seconds. At the instant in question

$$T = 300, \qquad \frac{dT}{dt} = 0.1, \qquad V = 100, \qquad \frac{dV}{dt} = 0.2.$$

Solve the gas law for the quantity we want: $P = 8.31\,\dfrac{T}{V}$. So $P$ is a function of $T$ and $V$, both of which depend on $t$. The partials are $\partial P/\partial T = 8.31/V$ and $\partial P/\partial V = -8.31T/V^2$, and Case 1 gives

$$\frac{dP}{dt} = \frac{\partial P}{\partial T}\,\frac{dT}{dt} + \frac{\partial P}{\partial V}\,\frac{dV}{dt} = \frac{8.31}{V}\,\frac{dT}{dt} - \frac{8.31T}{V^2}\,\frac{dV}{dt}$$

$$= \frac{8.31}{100}(0.1) - \frac{8.31(300)}{100^2}(0.2) = 0.00831 - 0.04986 = -0.04155.$$

The pressure is **decreasing** at about $0.042$ kPa/s.

**Commentary.** The two effects compete: heating pushes the pressure up ($+0.0083$), expansion pulls it down ($-0.0499$), and expansion wins. This "decompose a rate into contributions" reading is exactly how a quantitative analyst attributes the change in a portfolio's value to moves in separate risk factors: each term is (sensitivity to the factor) times (rate of change of the factor). The one-variable related-rates problems of Section 3.9 are special cases of this.

---

## Case 2: two independent variables

Now let $z = f(x, y)$ where each of $x$ and $y$ depends on **two** variables: $x = g(s, t)$, $y = h(s, t)$. Then $z$ is a function of $s$ and $t$, and we want $\partial z/\partial s$ and $\partial z/\partial t$.

The key observation: computing $\partial z/\partial t$ means holding $s$ fixed and differentiating in $t$. With $s$ frozen, $x$ and $y$ are functions of the single variable $t$, so Case 1 applies directly, with ordinary $t$-derivatives replaced by partial $t$-derivatives:

$$\frac{\partial z}{\partial t} = \frac{\partial z}{\partial x}\,\frac{\partial x}{\partial t} + \frac{\partial z}{\partial y}\,\frac{\partial y}{\partial t}$$

The same argument with $t$ frozen handles $\partial z/\partial s$. That proves:

> **Theorem (3) — The Chain Rule (Case 2).** Suppose that $z = f(x, y)$ is a differentiable function of $x$ and $y$, where $x = g(s, t)$ and $y = h(s, t)$ are differentiable functions of $s$ and $t$. Then
> $$\frac{\partial z}{\partial s} = \frac{\partial z}{\partial x}\,\frac{\partial x}{\partial s} + \frac{\partial z}{\partial y}\,\frac{\partial y}{\partial s} \qquad\qquad \frac{\partial z}{\partial t} = \frac{\partial z}{\partial x}\,\frac{\partial x}{\partial t} + \frac{\partial z}{\partial y}\,\frac{\partial y}{\partial t}$$
> Here $s$ and $t$ are the independent variables; $x = g(s,t)$ and $y = h(s,t)$ are the intermediate variables; $z$ is the dependent variable; $\partial z/\partial x$, $\partial z/\partial y$ are partials of $f$ evaluated at $(g(s,t), h(s,t))$; and $\partial x/\partial s$, $\partial x/\partial t$, $\partial y/\partial s$, $\partial y/\partial t$ are the partials of $g$ and $h$.

### Example 3 — Case 2 in action

If $z = e^x \sin y$, where $x = st^2$ and $y = s^2 t$, find $\partial z/\partial s$ and $\partial z/\partial t$.

*Solution.* The ingredients are

$$\frac{\partial z}{\partial x} = e^x \sin y, \quad \frac{\partial z}{\partial y} = e^x \cos y, \quad \frac{\partial x}{\partial s} = t^2, \quad \frac{\partial x}{\partial t} = 2st, \quad \frac{\partial y}{\partial s} = 2st, \quad \frac{\partial y}{\partial t} = s^2.$$

Case 2 gives

$$\frac{\partial z}{\partial s} = \frac{\partial z}{\partial x}\,\frac{\partial x}{\partial s} + \frac{\partial z}{\partial y}\,\frac{\partial y}{\partial s} = (e^x \sin y)(t^2) + (e^x \cos y)(2st)$$

and, substituting $x = st^2$, $y = s^2 t$ to express the answer in terms of the independent variables,

$$\frac{\partial z}{\partial s} = t^2 e^{st^2} \sin(s^2 t) + 2st\,e^{st^2} \cos(s^2 t).$$

Similarly

$$\frac{\partial z}{\partial t} = \frac{\partial z}{\partial x}\,\frac{\partial x}{\partial t} + \frac{\partial z}{\partial y}\,\frac{\partial y}{\partial t} = (e^x \sin y)(2st) + (e^x \cos y)(s^2) = 2st\,e^{st^2} \sin(s^2 t) + s^2 e^{st^2} \cos(s^2 t).$$

**Sanity check.** You could instead substitute first, $z = e^{st^2}\sin(s^2 t)$, and differentiate with the Product and one-variable Chain Rules. You get the same thing, and comparing the two routes is a good way to convince yourself the theorem is just organised bookkeeping.

---

## Three kinds of variables, and the tree diagram

Case 2 involves three types of variables:

- $s$ and $t$ are the **independent variables** (the ones you are free to vary);
- $x$ and $y$ are the **intermediate variables**;
- $z$ is the **dependent variable**.

Theorem 3 has **one term per intermediate variable**, and each term looks like the one-variable rule (1): (rate of $z$ with respect to the intermediate) times (rate of the intermediate with respect to the independent variable).

To keep this straight, draw a **tree diagram** (Figure 2). Put $z$ at the top. Draw branches from $z$ down to each intermediate variable $x$ and $y$ (because $z$ depends on them), then branches from each of $x$ and $y$ down to $s$ and $t$. Label each branch with the partial derivative of the upper variable with respect to the lower one. Then:

> **Tree-diagram rule.** To find $\partial z/\partial s$, multiply the partial derivatives along each path from $z$ down to $s$, and add the products:
> $$\frac{\partial z}{\partial s} = \frac{\partial z}{\partial x}\,\frac{\partial x}{\partial s} + \frac{\partial z}{\partial y}\,\frac{\partial y}{\partial s}$$
> Here the first product is the path $z \to x \to s$ and the second is the path $z \to y \to s$. Use the paths ending at $t$ for $\partial z/\partial t$.

> **Figure 2 — Tree diagram for Case 2.** A three-level tree. Top: $z$. Two branches go down to $x$ (labelled $\partial z/\partial x$) and $y$ (labelled $\partial z/\partial y$). From $x$, two branches go down to $s$ (labelled $\partial x/\partial s$) and $t$ (labelled $\partial x/\partial t$); from $y$, two branches go down to $s$ ($\partial y/\partial s$) and $t$ ($\partial y/\partial t$). The bottom row reads $s, t, s, t$.

```
              z
     ∂z/∂x  /   \  ∂z/∂y
           x     y
   ∂x/∂s  / \   / \  ∂y/∂t
         s   t s   t
       ∂x/∂t     ∂y/∂s
```

*(Branch labels: from $x$ the left branch is $\partial x/\partial s$, the right is $\partial x/\partial t$; from $y$ the left is $\partial y/\partial s$, the right is $\partial y/\partial t$.)*

**Why trees beat memorised formulas.** The tree generalises with no new memorisation. If a variable appears in several places (for instance $z$ depends on $x$ and on $t$ directly, and $x$ also depends on $t$), the tree shows every route and you can't forget one. Missing a path is the single most common Chain Rule error in this chapter. A second classic trap: writing $\dfrac{\partial z}{\partial x}\dfrac{\partial x}{\partial s}$ and "cancelling" the $\partial x$'s. With one path that's harmless, but with two paths the cancellations would give $\partial z/\partial s + \partial z/\partial s$, which is nonsense. Partial derivatives are not fractions.

---

*End of Unit 1 of Section 14.5. Unit 2 covers the general version of the Chain Rule (Examples 4–7, including second derivatives) and implicit differentiation (Equations 6–7, Examples 8–9).*
