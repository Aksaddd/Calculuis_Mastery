# Section 3.11 — Hyperbolic Functions (Part A): Definitions, Graphs, Identities, and Derivatives

*Covers pp. 254–257 top of the book (PDF pp. 282–285), from the start of Section 3.11 (bottom of p. 254, right after the Laboratory Project "Taylor Polynomials") up to the heading "Inverse Hyperbolic Functions." The six hyperbolic functions, their graphs (Figures 1–3), the catenary and ocean-wave applications (Figures 4–5), the hyperbolic identities, Example 1, the circle-versus-hyperbola picture (Figures 6–7), the derivative table (Table 1), and Example 2.*

---

## Section 3.11 — Hyperbolic Functions

Certain even and odd combinations of the exponential functions $e^x$ and $e^{-x}$ arise so frequently in mathematics and its applications that they deserve to be given special names. In many ways they are analogous to the trigonometric functions, and they have the same relationship to the hyperbola that the trigonometric functions have to the circle. For this reason they are collectively called **hyperbolic functions** and individually called **hyperbolic sine**, **hyperbolic cosine**, and so on.

> **Definition of the Hyperbolic Functions.**
> $$\sinh x = \frac{e^x - e^{-x}}{2} \qquad\qquad \operatorname{csch} x = \frac{1}{\sinh x}$$
> $$\cosh x = \frac{e^x + e^{-x}}{2} \qquad\qquad \operatorname{sech} x = \frac{1}{\cosh x}$$
> $$\tanh x = \frac{\sinh x}{\cosh x} \qquad\qquad \coth x = \frac{\cosh x}{\sinh x}$$

Here $x$ is any real number (except $x = 0$ for $\operatorname{csch}$ and $\coth$, where $\sinh x = 0$), $e \approx 2.71828$ is the base of the natural exponential, and the names are read "sinch," "cosh," "tanch," "co-sech," "sech," and "coth."

**Where these come from: even and odd parts.** Every function $f$ defined on all of $\mathbb{R}$ splits uniquely into an even part and an odd part:

$$f(x) = \underbrace{\frac{f(x) + f(-x)}{2}}_{\text{even part}} + \underbrace{\frac{f(x) - f(-x)}{2}}_{\text{odd part}}$$

Apply this to $f(x) = e^x$: the even part is $\cosh x$ and the odd part is $\sinh x$. So

$$e^x = \cosh x + \sinh x$$

(this is Exercise 9), and $\cosh$ and $\sinh$ are nothing more than the symmetric and antisymmetric halves of the exponential. That is the "certain even and odd combinations" of Stewart's first sentence.

**The analogy with Euler's formula.** If you have seen complex numbers, compare $e^{ix} = \cos x + i\sin x$, which gives $\cos x = \frac{e^{ix} + e^{-ix}}{2}$ and $\sin x = \frac{e^{ix} - e^{-ix}}{2i}$. The hyperbolic functions are the same formulas with the $i$'s removed. That is the deep reason every trigonometric identity has a hyperbolic twin, with a sign change wherever a product of two sines appears (Osborn's rule): $\cosh x = \cos(ix)$ and $\sinh x = -i\sin(ix)$.

---

## The graphs of sinh, cosh, and tanh

The graphs of hyperbolic sine and cosine can be sketched using graphical addition as in Figures 1 and 2.

> **Figure 1 — $y = \sinh x = \frac{1}{2}e^x - \frac{1}{2}e^{-x}$.** Axes $x$ and $y$ with origin $0$. A light-blue curve labelled $y = \frac{1}{2}e^x$ rises from near the negative $x$-axis (just above it) through $(0, \tfrac{1}{2})$ and climbs steeply to the right. An orange curve labelled $y = -\frac{1}{2}e^{-x}$ comes up from far below on the left, passes through $(0, -\tfrac{1}{2})$, and approaches the $x$-axis from below on the right. Their sum, the magenta curve labelled $y = \sinh x$, passes through the origin, hugs $-\frac{1}{2}e^{-x}$ on the far left and $\frac{1}{2}e^x$ on the far right, and is increasing everywhere: an S-shaped, odd curve.

```plot
{
  "title": "Figure 1 — sinh x = ½eˣ − ½e⁻ˣ by graphical addition",
  "width": 460, "height": 340,
  "xRange": [-3, 3], "yRange": [-4, 4],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "0.5*exp(x)", "color": "#7fc8ea", "width": 1.6, "label": "y = ½eˣ"},
    {"fn": "-0.5*exp(-x)", "color": "#e8962f", "width": 1.6, "label": "y = −½e⁻ˣ"},
    {"fn": "sinh(x)", "color": "#c2185b", "width": 2.4, "label": "y = sinh x"}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "color": "#c2185b"},
    {"x": 0, "y": 0.5, "style": "filled", "color": "#7fc8ea", "label": "½", "labelDx": -16},
    {"x": 0, "y": -0.5, "style": "filled", "color": "#e8962f", "label": "−½", "labelDx": 6}
  ],
  "caption": "At each x the magenta height is the blue height plus the (negative) orange height."
}
```

> **Figure 2 — $y = \cosh x = \frac{1}{2}e^x + \frac{1}{2}e^{-x}$.** Axes with origin $0$; the $y$-axis is marked at $1$. An orange curve labelled $y = \frac{1}{2}e^{-x}$ comes down from the upper left, passes through $(0, \tfrac{1}{2})$, and flattens toward the $x$-axis on the right. A light-blue curve labelled $y = \frac{1}{2}e^x$, its mirror image in the $y$-axis, rises from near the $x$-axis on the left through $(0, \tfrac{1}{2})$ to the upper right. Their sum, the magenta curve labelled $y = \cosh x$, is U-shaped with its lowest point at $(0, 1)$, symmetric about the $y$-axis, approaching $\frac{1}{2}e^{-x}$ on the far left and $\frac{1}{2}e^x$ on the far right.

```plot
{
  "title": "Figure 2 — cosh x = ½eˣ + ½e⁻ˣ by graphical addition",
  "width": 460, "height": 340,
  "xRange": [-3, 3], "yRange": [0, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "0.5*exp(-x)", "color": "#e8962f", "width": 1.6, "label": "y = ½e⁻ˣ"},
    {"fn": "0.5*exp(x)", "color": "#7fc8ea", "width": 1.6, "label": "y = ½eˣ"},
    {"fn": "cosh(x)", "color": "#c2185b", "width": 2.4, "label": "y = cosh x"}
  ],
  "points": [
    {"x": 0, "y": 1, "style": "filled", "color": "#c2185b", "label": "(0, 1)", "labelDx": 8, "labelDy": 14},
    {"x": 0, "y": 0.5, "style": "filled", "color": "#5b6477"}
  ],
  "caption": "Both exponentials are positive, so their sum never drops below its value 1 at x = 0."
}
```

> **Figure 3 — $y = \tanh x$.** Axes with origin $0$. Two dashed horizontal lines labelled $y = 1$ (above) and $y = -1$ (below). A magenta S-shaped curve passes through the origin with slope $1$, rises, and flattens out toward $y = 1$ on the right and toward $y = -1$ on the left without ever reaching either line.

```plot
{
  "title": "Figure 3 — y = tanh x, with horizontal asymptotes y = ±1",
  "width": 460, "height": 300,
  "xRange": [-4, 4], "yRange": [-1.5, 1.5],
  "xStep": 1, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "tanh(x)", "color": "#c2185b", "width": 2.4, "label": "y = tanh x"}
  ],
  "lines": [
    {"type": "horizontal", "y": 1, "color": "#1f2430", "dash": "6 4"},
    {"type": "horizontal", "y": -1, "color": "#1f2430", "dash": "6 4"}
  ],
  "annotations": [
    {"x": 2.2, "y": 1.18, "text": "y = 1"},
    {"x": 2.2, "y": -1.3, "text": "y = −1"}
  ]
}
```

Note that $\sinh$ has domain $\mathbb{R}$ and range $\mathbb{R}$, while $\cosh$ has domain $\mathbb{R}$ and range $[1, \infty)$. The graph of $\tanh$ is shown in Figure 3. It has the horizontal asymptotes $y = \pm 1$. (See Exercise 23.)

**Reading the graphs.**
- **$\cosh x \ge 1$, with equality only at $0$.** By AM–GM, $\frac{e^x + e^{-x}}{2} \ge \sqrt{e^x e^{-x}} = 1$: the average of a positive number and its reciprocal is at least $1$. This is why $\cosh$ never touches the $x$-axis, and why $\operatorname{sech} x = 1/\cosh x$ lies in $(0, 1]$.
- **$\sinh$ is odd, $\cosh$ is even** (Exercises 7 and 8), exactly as $\sin$ is odd and $\cos$ is even.
- **For large $|x|$ one exponential dominates.** When $x$ is large, $e^{-x}$ is negligible, so $\sinh x \approx \cosh x \approx \frac{1}{2}e^x$. This is why $\tanh x = \frac{e^x - e^{-x}}{e^x + e^{-x}} \to 1$ as $x \to \infty$; dividing numerator and denominator by $e^x$ gives $\tanh x = \frac{1 - e^{-2x}}{1 + e^{-2x}}$, whose limit is $\frac{1 - 0}{1 + 0} = 1$.
- **Unlike $\sin$ and $\cos$, none of these is periodic** (on the real line). The hyperbolic functions grow or saturate; they never oscillate.

**Connection: tanh is a rescaled logistic curve.** The logistic (sigmoid) function $\sigma(x) = \frac{1}{1 + e^{-x}}$, which you will meet in Section 9.4 as the solution of the logistic population model, is the S-curve of probability and machine learning (logistic regression turns a score $x$ into a probability $\sigma(x)$). A two-line computation gives

$$\tanh x = 2\sigma(2x) - 1$$

so $\tanh$ is the same S-shape stretched vertically to run from $-1$ to $1$ instead of $0$ to $1$. It is also a standard activation function in neural networks for exactly that reason: it squashes any real input into $(-1, 1)$, centered at $0$.

---

## Applications: the catenary and ocean waves

Some of the mathematical uses of hyperbolic functions will be seen in Chapter 7. Applications to science and engineering occur whenever an entity such as light, velocity, electricity, or radioactivity is gradually absorbed or extinguished, for the decay can be represented by hyperbolic functions. The most famous application is the use of hyperbolic cosine to describe the shape of a hanging wire. It can be proved that if a heavy flexible cable (such as a telephone or power line) is suspended between two points at the same height, then it takes the shape of a curve with equation $y = c + a\cosh(x/a)$ called a **catenary** (see Figure 4). (The Latin word *catena* means "chain.")

In the catenary equation, $x$ is the horizontal position measured from the lowest point of the cable, $y$ is the height of the cable there, $a > 0$ is a constant that controls how sharply the cable bends (in physics, $a = T/(\rho g)$, the tension at the lowest point divided by the cable's weight per unit length; see Exercise 52), and $c$ is a constant that shifts the curve vertically, so the lowest point has height $c + a$.

> **Figure 4 — A catenary $y = c + a\cosh(x/a)$.** Axes $x$ and $y$ with origin $0$ at the bottom center. Two gray lattice towers (power pylons) stand at equal distances to the left and right of the $y$-axis. A magenta cable hangs between their tops: it sags in the middle, with its lowest point on the $y$-axis, and rises symmetrically toward each tower, looking much like a shallow parabola.

```plot
{
  "title": "Figure 4 — a catenary y = c + a cosh(x/a) hung between two towers",
  "width": 480, "height": 300,
  "xRange": [-12, 12], "yRange": [0, 14],
  "xStep": 4, "yStep": 2,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "2 + 8*cosh(x/8)", "domain": [-10, 10], "color": "#c2185b", "width": 2.4, "label": "y = 2 + 8 cosh(x/8)"}
  ],
  "lines": [
    {"type": "vertical", "x": -10, "yRange": [0, 15.0], "color": "#8a8f99", "width": 4},
    {"type": "vertical", "x": 10, "yRange": [0, 15.0], "color": "#8a8f99", "width": 4}
  ],
  "points": [
    {"x": 0, "y": 10, "style": "filled", "color": "#c2185b", "label": "lowest point (0, c + a)", "labelDx": 8, "labelDy": 16}
  ],
  "caption": "Illustrative constants a = 8, c = 2; the gray bars stand in for the book's lattice towers."
}
```

**Catenary versus parabola.** Galileo thought a hanging chain was a parabola, and near its lowest point it nearly is: from the Taylor expansion $\cosh u = 1 + \frac{u^2}{2} + \frac{u^4}{24} + \cdots$ (Section 11.10), $c + a\cosh(x/a) \approx (c + a) + \frac{x^2}{2a}$ for $|x|$ small compared with $a$. The difference shows up away from the bottom, where the catenary climbs faster (its exponential growth eventually beats any parabola). A parabola is the shape of a cable carrying a load spread evenly *horizontally* (a suspension bridge deck); a catenary is the shape of a cable carrying only its own weight, spread evenly *along its length*.

> **Photograph (margin, p. 256) — The Gateway Arch in St. Louis.** A photo of the tall, gleaming stainless-steel arch rising above the riverfront, with city buildings behind it and water in the foreground. Caption: "The Gateway Arch in St. Louis was designed using a hyperbolic cosine function (Exercise 48)." The arch is an *upside-down* catenary: inverted, the shape that carries only its own weight in pure tension becomes the shape that carries it in pure compression, which is why arches built on it are so stable.

Another application of hyperbolic functions occurs in the description of ocean waves: The velocity of a water wave with length $L$ moving across a body of water with depth $d$ is modeled by the function

$$v = \sqrt{\frac{gL}{2\pi}\tanh\!\left(\frac{2\pi d}{L}\right)}$$

where $g$ is the acceleration due to gravity. (See Figure 5 and Exercise 49.)

Here $v$ is the wave's speed, $L$ its wavelength (crest-to-crest distance), $d$ the water depth, and $g \approx 9.8$ m/s² the acceleration due to gravity. The ratio $d/L$ is what matters: because $\tanh u \to 1$ as $u \to \infty$, in deep water ($d \gg L$) the speed becomes $v \approx \sqrt{gL/(2\pi)}$, independent of depth (Exercise 49); and because $\tanh u \approx u$ for small $u$ (its slope at $0$ is $1$), in shallow water $v \approx \sqrt{gd}$, independent of wavelength. That shallow-water limit is why tsunamis, whose wavelengths are hundreds of kilometers, travel at the speed $\sqrt{gd}$ set by the ocean's depth (about $200$ m/s over $4$ km of water).

> **Figure 5 — Idealized ocean wave.** A rectangular body of water, shaded light blue, with a darker gray-brown sea floor along the bottom. The water surface is a gentle wavy line (a sequence of crests), with a dashed horizontal line marking the mean water level. A vertical double arrow labelled $d$ on the left runs from the dashed line down to the floor (the depth). A horizontal double arrow labelled $L$ near the top right spans one wavelength, from one crest to the next.

```plot
{
  "title": "Figure 5 — idealized ocean wave: wavelength L, depth d",
  "width": 480, "height": 240,
  "xRange": [0, 12], "yRange": [-5, 1.5],
  "xStep": 2, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "fills": [
    {"fn": "0.35*cos(2*PI*x/4)", "fn2": "-4", "domain": [0, 12], "color": "#7fc8ea", "opacity": 0.35},
    {"polygon": [[0, -4], [12, -4], [12, -4.6], [0, -4.6]], "color": "#6b5d4f", "opacity": 0.6}
  ],
  "curves": [
    {"fn": "0.35*cos(2*PI*x/4)", "color": "#1f6fb2", "width": 2, "label": "water surface"}
  ],
  "lines": [
    {"type": "horizontal", "y": 0, "color": "#1f2430", "dash": "6 4"}
  ],
  "arrows": [
    {"from": [0.8, -2], "to": [0.8, 0], "color": "#1f2430"},
    {"from": [0.8, -2], "to": [0.8, -4], "color": "#1f2430"},
    {"from": [6, 0.8], "to": [4, 0.8], "color": "#1f2430"},
    {"from": [6, 0.8], "to": [8, 0.8], "color": "#1f2430"}
  ],
  "annotations": [
    {"x": 1.1, "y": -2.2, "text": "d"},
    {"x": 5.85, "y": 1.1, "text": "L"}
  ],
  "caption": "Schematic only: the crests are 4 units apart (L) over water 4 units deep (d)."
}
```

---

## Hyperbolic identities

The hyperbolic functions satisfy a number of identities that are similar to well-known trigonometric identities. We list some of them here and leave most of the proofs to the exercises.

> **Hyperbolic Identities.**
> $$\sinh(-x) = -\sinh x \qquad\qquad \cosh(-x) = \cosh x$$
> $$\cosh^2 x - \sinh^2 x = 1 \qquad\qquad 1 - \tanh^2 x = \operatorname{sech}^2 x$$
> $$\sinh(x + y) = \sinh x\cosh y + \cosh x\sinh y$$
> $$\cosh(x + y) = \cosh x\cosh y + \sinh x\sinh y$$

Here $x$ and $y$ are any real numbers. Compare each with its trigonometric twin:

| Trigonometric | Hyperbolic | What changed |
|:---|:---|:---|
| $\sin(-x) = -\sin x$ | $\sinh(-x) = -\sinh x$ | nothing |
| $\cos(-x) = \cos x$ | $\cosh(-x) = \cosh x$ | nothing |
| $\cos^2 x + \sin^2 x = 1$ | $\cosh^2 x - \sinh^2 x = 1$ | $+$ becomes $-$ |
| $1 + \tan^2 x = \sec^2 x$ | $1 - \tanh^2 x = \operatorname{sech}^2 x$ | $+$ becomes $-$ |
| $\sin(x + y) = \sin x\cos y + \cos x\sin y$ | $\sinh(x + y) = \sinh x\cosh y + \cosh x\sinh y$ | nothing |
| $\cos(x + y) = \cos x\cos y - \sin x\sin y$ | $\cosh(x + y) = \cosh x\cosh y + \sinh x\sinh y$ | $-$ becomes $+$ |

**The pattern (Osborn's rule).** Take a trigonometric identity, replace each trig function by its hyperbolic counterpart, and flip the sign of every term that contains a product of two sines (including $\tan^2 = \sin^2/\cos^2$). Every sign flip in the table is in such a term. The rule is a memory aid, not a proof; the proofs come from the definitions, as in Example 1.

**The two-step proof technique.** Every identity in this section can be proved the same way: (1) replace each hyperbolic function by its exponential definition; (2) expand, collect, and simplify. No cleverness is required, only careful algebra with $e^x e^{-x} = 1$ and $(e^x)^2 = e^{2x}$. Example 1(a) is the model.

---

### Example 1 — The two Pythagorean identities

Prove (a) $\cosh^2 x - \sinh^2 x = 1$ and (b) $1 - \tanh^2 x = \operatorname{sech}^2 x$.

***Solution.***

**(a)** Substitute the definitions and square each fraction:

$$\cosh^2 x - \sinh^2 x = \left(\frac{e^x + e^{-x}}{2}\right)^2 - \left(\frac{e^x - e^{-x}}{2}\right)^2$$

Expanding with $(A \pm B)^2 = A^2 \pm 2AB + B^2$, where $A = e^x$, $B = e^{-x}$, $A^2 = e^{2x}$, $B^2 = e^{-2x}$ and $AB = e^x e^{-x} = e^0 = 1$:

$$= \frac{e^{2x} + 2 + e^{-2x}}{4} - \frac{e^{2x} - 2 + e^{-2x}}{4} = \frac{4}{4} = 1$$

The $e^{2x}$ and $e^{-2x}$ terms cancel; only the cross terms $+2$ and $-(-2)$ survive.

**(b)** We start with the identity proved in part (a):

$$\cosh^2 x - \sinh^2 x = 1$$

If we divide both sides by $\cosh^2 x$ (allowed, because $\cosh x \ge 1 > 0$ is never zero), we get

$$1 - \frac{\sinh^2 x}{\cosh^2 x} = \frac{1}{\cosh^2 x}$$

or

$$1 - \tanh^2 x = \operatorname{sech}^2 x \qquad ∎$$

**Why this mirrors trigonometry exactly.** In trigonometry you get $1 + \tan^2 x = \sec^2 x$ by dividing $\cos^2 x + \sin^2 x = 1$ by $\cos^2 x$. Same move here; the minus sign simply rides along. Dividing (a) by $\sinh^2 x$ instead (for $x \ne 0$) gives $\coth^2 x - 1 = \operatorname{csch}^2 x$, which is Exercise 13.

**A consequence you will use constantly.** Because $\tanh^2 x = 1 - \operatorname{sech}^2 x < 1$, we get $|\tanh x| < 1$ for every $x$: the range of $\tanh$ is $(-1, 1)$, matching the asymptotes in Figure 3.

---

## Why "hyperbolic"? The circle and the hyperbola

The identity proved in Example 1(a) gives a clue to the reason for the name "hyperbolic" functions:

If $t$ is any real number, then the point $P(\cos t, \sin t)$ lies on the unit circle $x^2 + y^2 = 1$ because $\cos^2 t + \sin^2 t = 1$. In fact, $t$ can be interpreted as the radian measure of $\angle POQ$ in Figure 6. For this reason the trigonometric functions are sometimes called *circular* functions.

> **Figure 6 — The circular functions.** Axes $x$ and $y$ with origin $O$. A blue unit circle labelled $x^2 + y^2 = 1$. The point $Q$ is where the circle meets the positive $x$-axis, $(1, 0)$. A point $P$ labelled $P(\cos t, \sin t)$ sits on the circle in the first quadrant. The circular sector $POQ$ (bounded by the segments $OP$ and $OQ$ and the arc from $Q$ to $P$) is shaded orange, and the segment from $P$ to the $x$-axis is drawn.

```plot
{
  "title": "Figure 6 — P(cos t, sin t) on the unit circle; shaded sector has area t/2",
  "width": 380, "height": 360,
  "xRange": [-1.5, 1.5], "yRange": [-1.4, 1.4],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "x", "yLabel": "y",
  "fills": [
    {"polygon": [[0, 0], [1.0, 0.0], [0.994, 0.112], [0.975, 0.223], [0.944, 0.331], [0.9, 0.435], [0.846, 0.533], [0.781, 0.625], [0.706, 0.709], [0.622, 0.783]], "color": "#f2a65a", "opacity": 0.45}
  ],
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#1f9bd1", "width": 2, "label": "x² + y² = 1"}
  ],
  "lines": [
    {"from": [0, 0], "to": [0.622, 0.783], "color": "#c2185b", "width": 1.6},
    {"from": [0.622, 0.783], "to": [0.622, 0], "color": "#5b6477", "width": 1}
  ],
  "points": [
    {"x": 0.622, "y": 0.783, "style": "filled", "color": "#1f2430", "label": "P(cos t, sin t)", "labelDy": -8},
    {"x": 1, "y": 0, "style": "filled", "color": "#1f2430", "label": "Q", "labelDy": 14},
    {"x": 0, "y": 0, "style": "filled", "color": "#1f2430", "label": "O", "labelDx": -16, "labelDy": 14}
  ],
  "caption": "Drawn with t = 0.9: the angle POQ is t radians and the sector's area is t/2."
}
```

Likewise, if $t$ is any real number, then the point $P(\cosh t, \sinh t)$ lies on the right branch of the hyperbola $x^2 - y^2 = 1$ because $\cosh^2 t - \sinh^2 t = 1$ and $\cosh t \ge 1$. This time, $t$ does not represent the measure of an angle. However, it turns out that $t$ represents twice the area of the shaded hyperbolic sector in Figure 7, just as in the trigonometric case $t$ represents twice the area of the shaded circular sector in Figure 6.

> **Figure 7 — The hyperbolic functions.** Axes $x$ and $y$ with origin $0$. Both branches of the blue hyperbola $x^2 - y^2 = 1$, opening left and right, with vertices at $(\pm 1, 0)$. A point labelled $P(\cosh t, \sinh t)$ on the right branch in the first quadrant. The hyperbolic sector, bounded by the segment from $0$ to $P$ (drawn magenta), the $x$-axis from $0$ to the vertex $(1, 0)$, and the arc of the hyperbola from $(1, 0)$ up to $P$, is shaded pink.

```plot
{
  "title": "Figure 7 — P(cosh t, sinh t) on x² − y² = 1; shaded sector has area t/2",
  "width": 460, "height": 360,
  "xRange": [-3, 3], "yRange": [-2.5, 2.5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "fills": [
    {"polygon": [[0, 0], [1.0, 0.0], [1.008, 0.125], [1.031, 0.253], [1.071, 0.384], [1.128, 0.521], [1.202, 0.666], [1.295, 0.822], [1.408, 0.991], [1.543, 1.175]], "color": "#e57399", "opacity": 0.4}
  ],
  "curves": [
    {"param": {"x": "cosh(t)", "y": "sinh(t)"}, "t": [-1.75, 1.75], "color": "#1f9bd1", "width": 2, "label": "x² − y² = 1"},
    {"param": {"x": "-cosh(t)", "y": "sinh(t)"}, "t": [-1.75, 1.75], "color": "#1f9bd1", "width": 2},
    {"fn": "x", "color": "#9aa3b2", "width": 1, "dash": "4 4"},
    {"fn": "-x", "color": "#9aa3b2", "width": 1, "dash": "4 4"}
  ],
  "lines": [
    {"from": [0, 0], "to": [1.543, 1.175], "color": "#c2185b", "width": 1.6}
  ],
  "points": [
    {"x": 1.543, "y": 1.175, "style": "filled", "color": "#1f2430", "label": "P(cosh t, sinh t)", "labelDx": -40, "labelDy": -12},
    {"x": 1, "y": 0, "style": "filled", "color": "#1f2430"}
  ],
  "caption": "Drawn with t = 1. Dashed gray: the asymptotes y = ±x (not in the book's figure)."
}
```

**Checking the sector claim in the circular case.** A circular sector of radius $r$ and angle $t$ (radians) has area $\frac{1}{2}r^2 t$; with $r = 1$ that is $t/2$, so $t$ is twice the area. The hyperbolic claim is proved with an integral (it is a good exercise after Section 7.2 or after the inverse-hyperbolic formulas of Part B): the shaded area turns out to be exactly $t/2$. So in both pictures, **the parameter $t$ is twice the area swept out from the origin**, and that is the precise sense in which $\cosh$ and $\sinh$ are to the hyperbola what $\cos$ and $\sin$ are to the circle.

**One difference to keep in mind.** As $t$ increases, $P(\cos t, \sin t)$ goes around the circle forever, which is why $\cos$ and $\sin$ are periodic. $P(\cosh t, \sinh t)$ instead runs up the right branch once, from far below to far above, never returning: so $\cosh$ and $\sinh$ are not periodic, and $\cosh t$ only ever gives the right branch ($x \ge 1$).

**Connection: special relativity.** The hyperbola $x^2 - y^2 = 1$ is to spacetime what the circle is to the Euclidean plane. A Lorentz boost "rotates" spacetime coordinates by a hyperbolic angle $t$ (the *rapidity*), with $\cosh t$ and $\sinh t$ in the roles that $\cos$ and $\sin$ play in an ordinary rotation, and the velocity is $\tanh t$ times the speed of light. The addition formula for $\tanh$ (Exercise 14) is then exactly the relativistic velocity-addition law.

---

## Derivatives of the hyperbolic functions

The derivatives of the hyperbolic functions are easily computed. For example,

$$\frac{d}{dx}(\sinh x) = \frac{d}{dx}\left(\frac{e^x - e^{-x}}{2}\right) = \frac{e^x + e^{-x}}{2} = \cosh x$$

The step that matters: $\frac{d}{dx}(e^{-x}) = -e^{-x}$ by the Chain Rule (inner function $-x$, derivative $-1$), so the minus sign in front of $e^{-x}$ becomes a plus. Differentiating $\cosh x = \frac{e^x + e^{-x}}{2}$ the same way gives $\frac{e^x - e^{-x}}{2} = \sinh x$, with **no** minus sign. (Compare $(\cos x)' = -\sin x$.)

We list the differentiation formulas for the hyperbolic functions as Table 1. The remaining proofs are left as exercises. Note the analogy with the differentiation formulas for trigonometric functions, but beware that the signs are different in some cases.

> **Table 1 — Derivatives of Hyperbolic Functions (1).**
> $$\frac{d}{dx}(\sinh x) = \cosh x \qquad\qquad \frac{d}{dx}(\operatorname{csch} x) = -\operatorname{csch} x\coth x$$
> $$\frac{d}{dx}(\cosh x) = \sinh x \qquad\qquad \frac{d}{dx}(\operatorname{sech} x) = -\operatorname{sech} x\tanh x$$
> $$\frac{d}{dx}(\tanh x) = \operatorname{sech}^2 x \qquad\qquad \frac{d}{dx}(\coth x) = -\operatorname{csch}^2 x$$

**Sign comparison with the trig table (Section 3.3).**

| Trigonometric | Hyperbolic | Sign same? |
|:---|:---|:---:|
| $(\sin x)' = \cos x$ | $(\sinh x)' = \cosh x$ | yes |
| $(\cos x)' = -\sin x$ | $(\cosh x)' = \sinh x$ | **no** |
| $(\tan x)' = \sec^2 x$ | $(\tanh x)' = \operatorname{sech}^2 x$ | yes |
| $(\csc x)' = -\csc x\cot x$ | $(\operatorname{csch} x)' = -\operatorname{csch} x\coth x$ | yes |
| $(\sec x)' = \sec x\tan x$ | $(\operatorname{sech} x)' = -\operatorname{sech} x\tanh x$ | **no** |
| $(\cot x)' = -\csc^2 x$ | $(\coth x)' = -\operatorname{csch}^2 x$ | yes |

**How to remember the signs without memorizing.** The two "no" rows are the ones involving $\cosh$ and $\operatorname{sech} = 1/\cosh$. Look at the graphs: $\cosh$ is increasing for $x > 0$, so its derivative $\sinh x$ must be positive there, and there is no room for a minus sign. And $\operatorname{sech} = 1/\cosh$ is decreasing for $x > 0$, so its derivative must be negative there; $-\operatorname{sech} x\tanh x$ is negative for $x > 0$. A quick sign check against the graph settles any doubt.

**Deriving the rest (Exercise 24 in miniature).**
- $\tanh$: Quotient Rule, $\left(\frac{\sinh x}{\cosh x}\right)' = \frac{\cosh x\cdot\cosh x - \sinh x\cdot\sinh x}{\cosh^2 x} = \frac{1}{\cosh^2 x} = \operatorname{sech}^2 x$, using Example 1(a) in the numerator.
- $\operatorname{sech}$: Chain Rule on $(\cosh x)^{-1}$, giving $-(\cosh x)^{-2}\sinh x = -\frac{1}{\cosh x}\cdot\frac{\sinh x}{\cosh x} = -\operatorname{sech} x\tanh x$.
- $\operatorname{csch}$ and $\coth$ go the same way with the roles of $\sinh$ and $\cosh$ swapped.

**Two facts hiding in the table.**
1. **$y = \cosh x$ and $y = \sinh x$ both satisfy $y'' = y$.** Differentiate twice: $\sinh \to \cosh \to \sinh$. Compare $\sin$ and $\cos$, which satisfy $y'' = -y$. The equation $y'' = y$ describes something pushed *away* from equilibrium in proportion to its displacement (an inverted pendulum near the top), and its solutions are exactly $A\sinh x + B\cosh x$ (Exercise 53). In Chapter 17 this is the "real roots" case of second-order linear equations.
2. **$\tanh' = \operatorname{sech}^2 = 1 - \tanh^2$.** So $y = \tanh x$ satisfies $y' = 1 - y^2$, the derivative of a function expressed through the function itself, just as $\sigma' = \sigma(1 - \sigma)$ for the logistic function. This self-referential derivative is part of why $\tanh$ and $\sigma$ are cheap to differentiate in neural-network training (backpropagation).

---

### Example 2 — Chain Rule with a hyperbolic function

Any of these differentiation rules can be combined with the Chain Rule. For instance,

$$\frac{d}{dx}\left(\cosh\sqrt{x}\right) = \sinh\sqrt{x}\cdot\frac{d}{dx}\sqrt{x} = \frac{\sinh\sqrt{x}}{2\sqrt{x}}$$

***Solution, step by step.*** The outer function is $\cosh u$ with inner function $u = \sqrt{x} = x^{1/2}$. The Chain Rule says $\frac{d}{dx}\cosh u = (\cosh)'(u)\cdot\frac{du}{dx} = \sinh u\cdot\frac{du}{dx}$. By the Power Rule, $\frac{du}{dx} = \frac{1}{2}x^{-1/2} = \frac{1}{2\sqrt{x}}$. Multiplying the two factors gives $\frac{\sinh\sqrt{x}}{2\sqrt{x}}$, valid for $x > 0$. ∎

**The trap.** Do not write $-\sinh\sqrt{x}$ out of trigonometric habit. The derivative of $\cosh$ is $+\sinh$.

**Template for Exercises 30–47.** Every one of those derivatives is a Table 1 (or Table 6, Part B) entry wrapped in the Chain, Product, or Quotient Rule. Identify the outer hyperbolic function, write its table derivative evaluated at the inner function, and multiply by the inner derivative.

---

*End of Unit 1 of Section 3.11. Unit 2 covers the inverse hyperbolic functions: their definitions (2), graphs (Figures 8–10), logarithmic formulas (3)–(5), Examples 3–5, and the derivative table (6).*
