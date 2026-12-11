# Section 3.3 — Derivatives of Trigonometric Functions (Part A): The Derivative of Sine

*Covers pp. 189–192 of the book (PDF pp. 217–220), from the start of Section 3.3 (bottom of p. 189, right after the Section 3.2 exercises) through Formula 4 and Example 1. We guess that $(\sin x)' = \cos x$ from the graph, reduce the proof to two special limits, prove $\lim_{\theta \to 0} \frac{\sin\theta}{\theta} = 1$ with a geometric squeeze, deduce $\lim_{\theta\to 0}\frac{\cos\theta - 1}{\theta} = 0$, and assemble the formula.*

---

## Section 3.3 — Derivatives of Trigonometric Functions

*Margin note: A review of the trigonometric functions is given in Appendix D.*

Before starting this section, you might need to review the trigonometric functions. In particular, it is important to remember that when we talk about the function $f$ defined for all real numbers $x$ by

$$f(x) = \sin x$$

it is understood that $\sin x$ means the sine of the angle whose **radian measure** is $x$. A similar convention holds for the other trigonometric functions $\cos$, $\tan$, $\csc$, $\sec$, and $\cot$. Recall from Section 2.5 that all of the trigonometric functions are continuous at every number in their domains.

**Why radians are not optional here.** Everything in this section depends on the limit $\lim_{\theta \to 0}\frac{\sin\theta}{\theta} = 1$, and that limit is true *only* when $\theta$ is measured in radians, because the proof uses "arc length $= \theta$" on a circle of radius 1, which is the definition of radian measure. If you measured in degrees, the same limit would be $\pi/180$, and every trigonometric derivative would carry an annoying factor of $\pi/180$. Radians are the units in which the calculus of $\sin$ and $\cos$ is clean. (Your calculator must be in radian mode for every exercise in this section.)

**Where we stand.** After Sections 3.1 and 3.2 we can differentiate anything built from powers and $e^x$ using sums, constant multiples, products, and quotients. What we cannot yet do is differentiate a single trigonometric function. Once we have $\sin$ and $\cos$, the Quotient Rule hands us the other four for free (Part B), and the Chain Rule of Section 3.4 hands us $\sin(5x)$, $\cos(x^2)$, and so on.

---

## Guessing the Derivative from the Graph

If we sketch the graph of the function $f(x) = \sin x$ and use the interpretation of $f'(x)$ as the slope of the tangent to the sine curve in order to sketch the graph of $f'$ (see Exercise 14 in Section 2.8), then it looks as if the graph of $f'$ may be the same as the cosine curve (see Figure 1).

*Margin note: TEC Visual 3.3 shows an animation of Figure 1.*

> **Figure 1 — The graph of $\sin x$ and the graph of its slope.** Two stacked graphs sharing the same horizontal scale.
> - **Top panel:** the blue curve $y = f(x) = \sin x$, drawn from about $x = -2.2\pi$ to $x = 2.2\pi$, with tick marks at $\frac{\pi}{2}$, $\pi$, $2\pi$. Short horizontal (pink) tangent segments sit at the peaks and troughs: at $x = -\frac{3\pi}{2}$ and $x = \frac{\pi}{2}$ (maxima, height 1) and at $x = -\frac{\pi}{2}$ and $x = \frac{3\pi}{2}$ (minima, height $-1$). Three more short pink tangent segments lie along the curve where it crosses the axis: at $x = -\pi$ and $x = \pi$ (slope $-1$) and at $x = 0$ (slope $1$).
> - Thin vertical guide lines drop from each of the four horizontal-tangent points and from $x = \pm\pi$ down to the second panel.
> - **Bottom panel:** the pink curve $y = f'(x)$, the graph of the slopes of the top curve. It crosses the $x$-axis exactly where the guide lines land (where the sine curve has horizontal tangents), is highest (value 1) at $x = 0$ and $x = \pm 2\pi$ where the sine curve is steepest upward, and lowest (value $-1$) at $x = \pm\pi$ where it is steepest downward. The bottom curve is visibly the cosine curve.

```plot
{
  "title": "Figure 1 (top) — y = f(x) = sin x, with horizontal tangents",
  "width": 560, "height": 220,
  "xRange": [-6.9, 7], "yRange": [-1.6, 1.6],
  "xStep": 1.5708, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "sin(x)", "color": "#1f9bd1", "width": 2.2, "label": "y = sin x"},
    {"data": [[-5.21, 1], [-4.21, 1]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[-2.07, -1], [-1.07, -1]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[1.07, 1], [2.07, 1]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[4.21, -1], [5.21, -1]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[-3.6416, 0.5], [-2.6416, -0.5]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[-0.5, -0.5], [0.5, 0.5]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[2.6416, 0.5], [3.6416, -0.5]], "mode": "line", "color": "#c2185b", "width": 2}
  ],
  "lines": [
    {"type": "vertical", "x": -4.7124, "color": "#999", "dash": "3 3"},
    {"type": "vertical", "x": -3.1416, "color": "#999", "dash": "3 3"},
    {"type": "vertical", "x": -1.5708, "color": "#999", "dash": "3 3"},
    {"type": "vertical", "x": 1.5708, "color": "#999", "dash": "3 3"},
    {"type": "vertical", "x": 3.1416, "color": "#999", "dash": "3 3"},
    {"type": "vertical", "x": 4.7124, "color": "#999", "dash": "3 3"}
  ],
  "annotations": [
    {"x": 1.45, "y": -0.3, "text": "π/2", "color": "#555"},
    {"x": 3.05, "y": -0.3, "text": "π", "color": "#555"},
    {"x": 6.1, "y": -0.3, "text": "2π", "color": "#555"}
  ],
  "caption": "Horizontal tangents (slope 0) at x = ±π/2, ±3π/2; slope ±1 (steepest) at the zeros x = 0, ±π."
}
```

```plot
{
  "title": "Figure 1 (bottom) — y = f′(x): the slopes of the sine curve",
  "width": 560, "height": 220,
  "xRange": [-6.9, 7], "yRange": [-1.6, 1.6],
  "xStep": 1.5708, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "cos(x)", "color": "#c2185b", "width": 2.2, "label": "y = f′(x)"}
  ],
  "lines": [
    {"type": "vertical", "x": -4.7124, "color": "#999", "dash": "3 3"},
    {"type": "vertical", "x": -3.1416, "color": "#999", "dash": "3 3"},
    {"type": "vertical", "x": -1.5708, "color": "#999", "dash": "3 3"},
    {"type": "vertical", "x": 1.5708, "color": "#999", "dash": "3 3"},
    {"type": "vertical", "x": 3.1416, "color": "#999", "dash": "3 3"},
    {"type": "vertical", "x": 4.7124, "color": "#999", "dash": "3 3"}
  ],
  "points": [
    {"x": -3.1416, "y": -1, "style": "filled"},
    {"x": 3.1416, "y": -1, "style": "filled"},
    {"x": -4.7124, "y": 0, "style": "filled"},
    {"x": -1.5708, "y": 0, "style": "filled"},
    {"x": 1.5708, "y": 0, "style": "filled"},
    {"x": 4.7124, "y": 0, "style": "filled"}
  ],
  "caption": "Zeros exactly below the horizontal tangents of sin x; maxima at 0, ±2π where sin x climbs fastest. It looks like cos x."
}
```

**Reading the slope graph off the sine curve.** Go along the top curve and ask "how steep is it here?":
- At $x = 0$ the sine curve passes through the origin at its steepest upward climb. If you zoom in, it looks like the line $y = x$, so the slope is about $1$. The bottom graph starts at height $1$.
- Between $0$ and $\frac{\pi}{2}$ the curve keeps rising but flattens, so the slope drops from $1$ toward $0$.
- At $\frac{\pi}{2}$ the tangent is horizontal: slope $0$.
- Between $\frac{\pi}{2}$ and $\pi$ the curve falls, more and more steeply, and at $\pi$ it falls with slope $-1$.

Height 1, falling to 0 at $\pi/2$, to $-1$ at $\pi$, back up through 0 at $3\pi/2$, to 1 at $2\pi$: that is exactly $\cos x$. A picture is not a proof, so now we prove it.

---

## Proving $\dfrac{d}{dx}(\sin x) = \cos x$

Let's try to confirm our guess that if $f(x) = \sin x$, then $f'(x) = \cos x$. From the definition of a derivative, we have

$$f'(x) = \lim_{h \to 0}\frac{f(x + h) - f(x)}{h} = \lim_{h \to 0}\frac{\sin(x + h) - \sin x}{h}$$

where $x$ is the fixed point at which we differentiate and $h$ is the small increment that goes to 0.

*Margin note: We have used the addition formula for sine. See Appendix D.*

The **addition formula** $\sin(x + h) = \sin x\cos h + \cos x\sin h$ splits the angle $x + h$ into its two pieces:

$$= \lim_{h \to 0}\frac{\sin x\cos h + \cos x\sin h - \sin x}{h}$$

Group the two terms containing $\sin x$, and separate the fraction:

$$= \lim_{h \to 0}\left[\frac{\sin x\cos h - \sin x}{h} + \frac{\cos x\sin h}{h}\right]$$

Factor $\sin x$ out of the first fraction and $\cos x$ out of the second:

$$= \lim_{h \to 0}\left[\sin x\left(\frac{\cos h - 1}{h}\right) + \cos x\left(\frac{\sin h}{h}\right)\right]$$

Now apply the Sum and Product Limit Laws (Section 2.3), assuming for the moment that each of the four limits exists:

$$\tag{1} = \lim_{h \to 0}\sin x \cdot \lim_{h \to 0}\frac{\cos h - 1}{h} + \lim_{h \to 0}\cos x \cdot \lim_{h \to 0}\frac{\sin h}{h}$$

Two of these four limits are easy to evaluate. Since we regard $x$ as a constant when computing a limit as $h \to 0$, we have

$$\lim_{h \to 0}\sin x = \sin x \qquad \text{and} \qquad \lim_{h \to 0}\cos x = \cos x$$

**What just happened structurally.** The whole problem has been reduced to two limits that have nothing to do with $x$:

$$\lim_{h \to 0}\frac{\sin h}{h} \qquad \text{and} \qquad \lim_{h \to 0}\frac{\cos h - 1}{h}$$

Look at them carefully: $\frac{\sin h - \sin 0}{h}$ is the difference quotient of $\sin$ **at 0**, and $\frac{\cos h - \cos 0}{h}$ is the difference quotient of $\cos$ **at 0**. So the two special limits are just $\sin'(0)$ and $\cos'(0)$. The addition formula lets us transport the derivative at $0$ to the derivative at every $x$. This is the same trick as with $e^x$ in Section 3.1, where $(e^x)' = e^x \cdot \lim_{h\to 0}\frac{e^h - 1}{h}$ reduced everything to the slope at $0$. Both work because of an addition law ($e^{x+h} = e^x e^h$ there, the sine addition formula here).

Both special limits are "$0/0$" forms, so neither can be found by substitution.

### The limit of $(\sin\theta)/\theta$

The limit of $(\sin h)/h$ is not so obvious. In Example 3 in Section 2.2 we made the guess, on the basis of numerical and graphical evidence, that

> **Equation 2.**
> $$\tag{2} \lim_{\theta \to 0}\frac{\sin\theta}{\theta} = 1$$
> where $\theta$ is an angle measured in radians.

We now use a geometric argument to prove Equation 2. Assume first that $\theta$ lies between $0$ and $\pi/2$. Figure 2(a) shows a sector of a circle with center $O$, central angle $\theta$, and radius 1. $BC$ is drawn perpendicular to $OA$.

> **Figure 2 — The geometric squeeze for $\frac{\sin\theta}{\theta}$.**
>
> **(a)** A sector of the unit circle with center $O$ at the lower left. Point $A$ lies on the horizontal radius (at distance 1 to the right of $O$); point $B$ lies on the circle so that angle $AOB = \theta$, and the slanted radius $OB$ is labelled $1$. The (blue) circular arc runs from $A$ up to $B$. From $B$ a vertical segment $BC$ drops perpendicular to $OA$, meeting it at $C$ (a small right-angle box marks $C$). The chord $AB$ is drawn. A vertical line rises from $A$ (the tangent to the circle at $A$); the radius $OB$ is extended until it meets this vertical line at $D$, high above $A$. The tangent to the circle at $B$ (perpendicular to $OB$, marked with a right-angle box at $B$) meets the vertical line at $E$, between $A$ and $D$. The segments $BE$ and $ED$ are drawn in pink.
>
> **(b)** A full circle with center $O$, and a regular polygon (an octagon) drawn around it in pink, each side tangent to the circle. Two neighbouring points of tangency are labelled $A$ (on the right) and $B$ (upper right), with radii $OA$ and $OB$ drawn; the polygon vertex between them, where the two tangent sides meet, is $E$. The picture makes the point that the circle's arc from $A$ to $B$ is shorter than the path $A \to E \to B$ along the polygon.

```plot
{
  "title": "Figure 2(a) — sector OAB of the unit circle (θ = 0.7)",
  "width": 420, "height": 380,
  "xRange": [-0.15, 1.3], "yRange": [-0.15, 1.0],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "", "yLabel": "",
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 0.7], "color": "#1f9bd1", "width": 2.4},
    {"data": [[0, 0], [1, 0]], "mode": "line", "color": "#1f2430", "width": 1.6},
    {"data": [[0, 0], [1, 0.8423]], "mode": "line", "color": "#1f2430", "width": 1.6},
    {"data": [[0.7648, 0.6442], [0.7648, 0]], "mode": "line", "color": "#1f2430", "width": 1.4},
    {"data": [[1, 0], [0.7648, 0.6442]], "mode": "line", "color": "#1f9bd1", "width": 1.4},
    {"data": [[1, 0], [1, 0.3650]], "mode": "line", "color": "#1f2430", "width": 1.4},
    {"data": [[0.7648, 0.6442], [1, 0.3650]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[1, 0.3650], [1, 0.8423]], "mode": "line", "color": "#c2185b", "width": 2.4}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "label": "O"},
    {"x": 1, "y": 0, "style": "filled", "label": "A"},
    {"x": 0.7648, "y": 0.6442, "style": "filled", "label": "B"},
    {"x": 0.7648, "y": 0, "style": "filled", "label": "C"},
    {"x": 1, "y": 0.8423, "style": "filled", "label": "D"},
    {"x": 1, "y": 0.3650, "style": "filled", "label": "E"}
  ],
  "annotations": [
    {"x": 0.15, "y": 0.04, "text": "θ", "color": "#1f2430"},
    {"x": 0.3, "y": 0.34, "text": "1", "color": "#1f2430"}
  ],
  "caption": "|BC| = sin θ < |AB| < arc AB = θ;  θ = arc AB < |AE| + |EB| < |AE| + |ED| = |AD| = tan θ."
}
```

```plot
{
  "title": "Figure 2(b) — a circle is shorter than a circumscribed polygon",
  "width": 360, "height": 360,
  "xRange": [-1.3, 1.3], "yRange": [-1.3, 1.3],
  "xStep": 0.5, "yStep": 0.5,
  "xLabel": "", "yLabel": "",
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#1f2430", "width": 1.8},
    {"data": [[1, -0.4142], [1, 0.4142], [0.4142, 1], [-0.4142, 1], [-1, 0.4142], [-1, -0.4142], [-0.4142, -1], [0.4142, -1], [1, -0.4142]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[0, 0], [1, 0]], "mode": "line", "color": "#1f9bd1", "width": 1.6},
    {"data": [[0, 0], [0.7071, 0.7071]], "mode": "line", "color": "#1f9bd1", "width": 1.6}
  ],
  "points": [
    {"x": 0, "y": 0, "style": "filled", "label": "O"},
    {"x": 1, "y": 0, "style": "filled", "label": "A"},
    {"x": 0.7071, "y": 0.7071, "style": "filled", "label": "B"},
    {"x": 1, "y": 0.4142, "style": "filled", "label": "E"}
  ],
  "caption": "Arc AB < |AE| + |EB|: each arc of the circle is shorter than the two tangent segments that wrap it."
}
```

**Step 1: the lower bound, $\sin\theta < \theta$.** By the definition of radian measure, we have $\text{arc } AB = \theta$ (on a circle of radius $r$, an angle of $\theta$ radians cuts off an arc of length $r\theta$; here $r = 1$). Also

$$|BC| = |OB|\sin\theta = \sin\theta$$

since $OBC$ is a right triangle with hypotenuse $|OB| = 1$ and angle $\theta$ at $O$. From the diagram we see that

$$|BC| < |AB| < \text{arc } AB$$

($BC$ is a leg of the right triangle $BCA$, whose hypotenuse is $AB$; and the chord $AB$ is the straight-line, hence shortest, path from $A$ to $B$, shorter than the arc). Therefore

$$\sin\theta < \theta \qquad \text{so} \qquad \frac{\sin\theta}{\theta} < 1$$

**Step 2: the upper bound, $\theta < \tan\theta$.** Let the tangent lines at $A$ and $B$ intersect at $E$. You can see from Figure 2(b) that the circumference of a circle is smaller than the length of a circumscribed polygon, and so $\text{arc } AB < |AE| + |EB|$. Thus

$$\begin{aligned}
\theta = \text{arc } AB &< |AE| + |EB| \\
&< |AE| + |ED| \\
&= |AD| = |OA|\tan\theta \\
&= \tan\theta
\end{aligned}$$

Why each step holds:
- $|EB| < |ED|$: in triangle $EBD$ the angle at $B$ is a right angle (the tangent $BE$ is perpendicular to the radius $OB$, which runs along $BD$), so $ED$ is the hypotenuse and is longer than the leg $EB$.
- $|AE| + |ED| = |AD|$ because $E$ lies on the segment $AD$.
- $|AD| = |OA|\tan\theta$ because $OAD$ is a right triangle with the right angle at $A$, adjacent side $|OA| = 1$, and opposite side $AD$.

(In Appendix F the inequality $\theta \leq \tan\theta$ is proved directly from the definition of the length of an arc without resorting to geometric intuition as we did here.) Therefore, we have

$$\theta < \frac{\sin\theta}{\cos\theta}$$

so (multiplying by the positive number $\cos\theta / \theta$, which is allowed because $0 < \theta < \pi/2$)

$$\cos\theta < \frac{\sin\theta}{\theta} < 1$$

**Step 3: squeeze.** We know that $\lim_{\theta \to 0} 1 = 1$ and $\lim_{\theta \to 0}\cos\theta = 1$, so by the Squeeze Theorem, we have

$$\lim_{\theta \to 0^+}\frac{\sin\theta}{\theta} = 1$$

**Step 4: the left side.** But the function $(\sin\theta)/\theta$ is an even function, so its right and left limits must be equal. (Indeed $\frac{\sin(-\theta)}{-\theta} = \frac{-\sin\theta}{-\theta} = \frac{\sin\theta}{\theta}$.) Hence, we have

$$\lim_{\theta \to 0}\frac{\sin\theta}{\theta} = 1$$

so we have proved Equation 2.

**The squeeze, visualized.** For small positive $\theta$ the three quantities are ordered $\sin\theta < \theta < \tan\theta$; dividing by $\sin\theta$ and flipping gives $\cos\theta < \frac{\sin\theta}{\theta} < 1$. The plot below shows $\frac{\sin\theta}{\theta}$ trapped between the floor $\cos\theta$ and the ceiling $1$, and both walls close in at $\theta = 0$.

```plot
{
  "title": "The squeeze: cos θ ≤ (sin θ)/θ ≤ 1",
  "width": 460, "height": 280,
  "xRange": [-1.5, 1.5], "yRange": [0, 1.2],
  "xStep": 0.5, "yStep": 0.2,
  "xLabel": "θ", "yLabel": "",
  "curves": [
    {"fn": "1", "color": "#888", "width": 1.6, "label": "1"},
    {"fn": "cos(x)", "color": "#1f9bd1", "width": 2, "label": "cos θ"},
    {"fn": "x == 0 ? 1 : sin(x)/x", "color": "#c2185b", "width": 2.4, "label": "(sin θ)/θ"}
  ],
  "points": [
    {"x": 0, "y": 1, "style": "open", "label": "(0, 1)"}
  ],
  "caption": "(sin θ)/θ is undefined at 0 (open dot) but is pinned between cos θ and 1, both of which tend to 1."
}
```

**Why this limit matters so much.** Equation 2 says that **for small angles, $\sin\theta \approx \theta$** (in radians). This is the *small-angle approximation*: physicists use it to linearize the pendulum equation, engineers use it in optics and surveying, and in Section 3.10 it reappears as the linearization of $\sin$ at $0$. Numerically: $\sin(0.1) = 0.0998$, an error of about $0.17\%$.

### The limit of $(\cos\theta - 1)/\theta$

We can deduce the value of the remaining limit in (1) as follows.

*Margin note: We multiply numerator and denominator by $\cos\theta + 1$ in order to put the function in a form in which we can use the limits we know.*

$$\begin{aligned}
\lim_{\theta \to 0}\frac{\cos\theta - 1}{\theta}
&= \lim_{\theta \to 0}\left(\frac{\cos\theta - 1}{\theta}\cdot\frac{\cos\theta + 1}{\cos\theta + 1}\right)
= \lim_{\theta \to 0}\frac{\cos^2\theta - 1}{\theta(\cos\theta + 1)} \\[4pt]
&= \lim_{\theta \to 0}\frac{-\sin^2\theta}{\theta(\cos\theta + 1)}
= -\lim_{\theta \to 0}\left(\frac{\sin\theta}{\theta}\cdot\frac{\sin\theta}{\cos\theta + 1}\right) \\[4pt]
&= -\lim_{\theta \to 0}\frac{\sin\theta}{\theta}\cdot\lim_{\theta \to 0}\frac{\sin\theta}{\cos\theta + 1} \\[4pt]
&= -1\cdot\left(\frac{0}{1 + 1}\right) = 0 \qquad \text{(by Equation 2)}
\end{aligned}$$

The key steps:
- The "conjugate" multiplication turns $\cos\theta - 1$ into $\cos^2\theta - 1$, which the Pythagorean identity $\sin^2\theta + \cos^2\theta = 1$ converts to $-\sin^2\theta$.
- One factor of $\sin\theta$ pairs with $\theta$ to make the known limit $\frac{\sin\theta}{\theta} \to 1$.
- The other factor $\frac{\sin\theta}{\cos\theta + 1}$ has no problem at $0$: by continuity it tends to $\frac{\sin 0}{\cos 0 + 1} = \frac{0}{2} = 0$.

> **Equation 3.**
> $$\tag{3} \lim_{\theta \to 0}\frac{\cos\theta - 1}{\theta} = 0$$

**Intuition for Equation 3.** Near $0$, $\cos\theta \approx 1 - \frac{\theta^2}{2}$ (a fact you will meet with Taylor series in Chapter 11). Then $\cos\theta - 1 \approx -\frac{\theta^2}{2}$ is *quadratically* small, and dividing by $\theta$ still leaves something that goes to 0: $\frac{\cos\theta - 1}{\theta} \approx -\frac{\theta}{2} \to 0$. Geometrically, Equation 3 says the cosine curve has a **horizontal tangent at $\theta = 0$**, which is obvious from its graph (cosine peaks at 0). It is exactly the statement $\cos'(0) = 0$.

---

## Assembling the Formula

If we now put the limits (2) and (3) in (1), we get

$$\begin{aligned}
f'(x) &= \lim_{h \to 0}\sin x \cdot \lim_{h \to 0}\frac{\cos h - 1}{h} + \lim_{h \to 0}\cos x \cdot \lim_{h \to 0}\frac{\sin h}{h} \\
&= (\sin x)\cdot 0 + (\cos x)\cdot 1 = \cos x
\end{aligned}$$

So we have proved the formula for the derivative of the sine function:

> **Formula 4 — Derivative of sine.**
> $$\tag{4} \frac{d}{dx}(\sin x) = \cos x$$
> where $x$ is measured in radians.

**The whole proof on one line.** $\sin'(x) = \sin x \cdot \underbrace{\cos'(0)}_{0} + \cos x\cdot\underbrace{\sin'(0)}_{1}$. The addition formula reduces the derivative everywhere to the two slopes at the origin, and the geometric squeeze supplies those two numbers.

**Connection to oscillations.** $\sin$ and $\cos$ are the mathematics of anything periodic: springs, pendulums, alternating current, sound, seasonal sales, business cycles. The fact that differentiating $\sin$ gives back a *shifted copy* of itself ($\cos x = \sin(x + \frac{\pi}{2})$) is why these functions solve the oscillator equation $y'' = -y$ (Example 3 and Example 4 of Part B, and Chapter 17).

---

### Example 1 — Differentiate $y = x^2\sin x$

*Margin note: Figure 3 shows the graphs of the function of Example 1 and its derivative. Notice that $y' = 0$ whenever $y$ has a horizontal tangent.*

Differentiate $y = x^2\sin x$.

***Solution.*** The function is a **product** of $x^2$ and $\sin x$, so we use the Product Rule, $\frac{d}{dx}(fg) = f\frac{dg}{dx} + g\frac{df}{dx}$, with $f = x^2$ and $g = \sin x$, together with Formula 4:

$$\frac{dy}{dx} = x^2\frac{d}{dx}(\sin x) + \sin x\frac{d}{dx}(x^2)$$

The two inner derivatives are $\frac{d}{dx}(\sin x) = \cos x$ (Formula 4) and $\frac{d}{dx}(x^2) = 2x$ (Power Rule):

$$= x^2\cos x + 2x\sin x$$

> **Figure 3 — $y = x^2\sin x$ and its derivative $y'$.** Viewing rectangle $[-4, 4]$ by $[-5, 5]$. The blue curve $y = x^2\sin x$ is an odd function: it enters the window from above near $x \approx -3.55$, falls through zero at $x = -\pi$, reaches a local minimum near $x \approx -2.29$ ($y \approx -3.95$), rises through the origin with a flat (horizontal) tangent there, climbs to a local maximum near $x \approx 2.29$ ($y \approx 3.95$), falls through zero at $x = \pi$, and leaves the bottom of the window near $x \approx 3.55$. The pink curve $y' = x^2\cos x + 2x\sin x$ is an even function: it is $0$ at $x = 0$, rises to a peak of about $3.15$ near $x \approx \pm 1.52$ (where $y$ is steepest), crosses zero at $x \approx \pm 2.29$ (exactly where $y$ has its horizontal tangents), and plunges below the window near $x \approx \pm 2.76$.

```plot
{
  "title": "Figure 3 — y = x² sin x and y′ = x² cos x + 2x sin x",
  "width": 460, "height": 340,
  "xRange": [-4, 4], "yRange": [-5, 5],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x*x*sin(x)", "color": "#1f9bd1", "width": 2.2, "label": "y"},
    {"fn": "x*x*cos(x) + 2*x*sin(x)", "color": "#c2185b", "width": 2.2, "label": "y′"}
  ],
  "points": [
    {"x": -2.289, "y": -3.945, "style": "filled"},
    {"x": 2.289, "y": 3.945, "style": "filled"},
    {"x": 0, "y": 0, "style": "filled"},
    {"x": -2.289, "y": 0, "style": "open"},
    {"x": 2.289, "y": 0, "style": "open"}
  ],
  "lines": [
    {"type": "vertical", "x": -2.289, "color": "#aaa", "dash": "3 3"},
    {"type": "vertical", "x": 2.289, "color": "#aaa", "dash": "3 3"}
  ],
  "caption": "y′ = 0 exactly where y has a horizontal tangent: x = 0 and x ≈ ±2.29 (nonzero roots of tan x = −x/2)."
}
```

**Checking the graph against the formula.** Horizontal tangents of $y$ occur where $y' = 0$:

$$x^2\cos x + 2x\sin x = x(x\cos x + 2\sin x) = 0$$

so either $x = 0$ or $x\cos x + 2\sin x = 0$, i.e. $\tan x = -\frac{x}{2}$, whose nonzero roots in $[-4, 4]$ are $x \approx \pm 2.289$ (found numerically). That matches the turning points in Figure 3. Also: $y$ is **odd** ($x^2$ is even and $\sin x$ is odd, and even $\times$ odd is odd), and the derivative of an odd function is even, which is why the pink curve is symmetric about the $y$-axis.

**Common traps.**
- **$\frac{d}{dx}(x^2\sin x) \neq 2x\cos x$.** The derivative of a product is not the product of the derivatives (Section 3.2).
- **Don't treat $\sin x$ as "$\sin$ times $x$."** $\sin x$ is a function applied to $x$, not a product; you cannot pull an $x$ out of it.

---

## Summary of Part A

| Result | Statement | Meaning |
|:---|:---|:---|
| Equation 1 | $f'(x) = \sin x\cdot\lim\frac{\cos h - 1}{h} + \cos x\cdot\lim\frac{\sin h}{h}$ | addition formula reduces $\sin'(x)$ to two limits at $0$ |
| Equation 2 | $\displaystyle\lim_{\theta\to 0}\frac{\sin\theta}{\theta} = 1$ | $\sin'(0) = 1$; small-angle approximation $\sin\theta \approx \theta$ |
| Equation 3 | $\displaystyle\lim_{\theta\to 0}\frac{\cos\theta - 1}{\theta} = 0$ | $\cos'(0) = 0$; cosine has a horizontal tangent at $0$ |
| Formula 4 | $\dfrac{d}{dx}(\sin x) = \cos x$ | valid only for $x$ in radians |

Here $\theta$ (or $h$) is an angle in radians tending to $0$, and $x$ is the fixed point where we differentiate.

**Proof technique worth remembering.** The proof of Equation 2 is a model Squeeze Theorem argument: find a simple lower bound ($\cos\theta$) and a simple upper bound ($1$) that both have the same limit. The bounds came from comparing three lengths, $\sin\theta < \theta < \tan\theta$.

---

*End of Unit 1 of Section 3.3. Unit 2 covers the derivative of cosine (Formula 5), the derivative of tangent by the Quotient Rule (Formula 6), the full table of trigonometric derivatives, Examples 2–6 (a horizontal-tangent problem, simple harmonic motion on a spring, the 27th derivative of $\cos x$, and two trigonometric limits), and Figures 4–6.*
