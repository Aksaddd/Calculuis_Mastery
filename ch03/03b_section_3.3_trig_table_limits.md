# Section 3.3 — Derivatives of Trigonometric Functions (Part B): The Six Derivatives, Harmonic Motion, and Trigonometric Limits

*Covers pp. 192–195 of the book (PDF pp. 220–223), from Formula 5 (the derivative of cosine) to the end of Example 6, just before the Section 3.3 exercises. With $(\sin x)' = \cos x$ in hand, we get $(\cos x)'$, then $(\tan x)'$ by the Quotient Rule, collect all six trigonometric derivatives in a table, and use them for a horizontal-tangent problem, simple harmonic motion, a high-order derivative, and two limits built on $\lim \frac{\sin\theta}{\theta} = 1$.*

---

## The Derivative of Cosine

Using the same methods as in the proof of Formula 4, one can prove (see Exercise 20) that

> **Formula 5 — Derivative of cosine.**
> $$\tag{5} \frac{d}{dx}(\cos x) = -\sin x$$
> where $x$ is measured in radians.

**Sketch of the proof (Exercise 20).** Use the addition formula $\cos(x + h) = \cos x\cos h - \sin x\sin h$:

$$\frac{\cos(x + h) - \cos x}{h} = \cos x\left(\frac{\cos h - 1}{h}\right) - \sin x\left(\frac{\sin h}{h}\right) \;\longrightarrow\; \cos x\cdot 0 - \sin x\cdot 1 = -\sin x$$

as $h \to 0$, by Equations 3 and 2 of Part A. Here $x$ is the fixed point and $h$ the increment.

**Graphical check of the minus sign.** Just to the right of $x = 0$, $\cos x$ is *decreasing* from its peak of 1, so its slope must be negative there; and $-\sin x$ is negative for small positive $x$. On $(0, \pi)$, cosine falls, and $-\sin x < 0$ there. That is the minus sign.

**A memory device.** Differentiating rotates through the cycle

$$\sin x \;\xrightarrow{\;d/dx\;}\; \cos x \;\xrightarrow{\;d/dx\;}\; -\sin x \;\xrightarrow{\;d/dx\;}\; -\cos x \;\xrightarrow{\;d/dx\;}\; \sin x$$

Each step shifts the graph left by a quarter period, $\frac{\pi}{2}$: $\frac{d}{dx}\sin x = \sin\!\left(x + \frac{\pi}{2}\right)$. Four derivatives bring you back to the start. Example 4 below exploits this.

---

## The Derivative of Tangent

The tangent function can also be differentiated by using the definition of a derivative, but it is easier to use the Quotient Rule together with Formulas 4 and 5:

$$\begin{aligned}
\frac{d}{dx}(\tan x) &= \frac{d}{dx}\left(\frac{\sin x}{\cos x}\right) \\[4pt]
&= \frac{\cos x\,\dfrac{d}{dx}(\sin x) - \sin x\,\dfrac{d}{dx}(\cos x)}{\cos^2 x} \\[4pt]
&= \frac{\cos x\cdot\cos x - \sin x\,(-\sin x)}{\cos^2 x} \\[4pt]
&= \frac{\cos^2 x + \sin^2 x}{\cos^2 x} \\[4pt]
&= \frac{1}{\cos^2 x} = \sec^2 x
\end{aligned}$$

Step by step: the Quotient Rule $\left(\frac{f}{g}\right)' = \frac{g f' - f g'}{g^2}$ is applied with numerator $f = \sin x$ and denominator $g = \cos x$; the two minus signs (one from the Quotient Rule, one from $(\cos x)' = -\sin x$) combine into a plus; and the Pythagorean identity $\cos^2 x + \sin^2 x = 1$ collapses the numerator to $1$.

> **Formula 6 — Derivative of tangent.**
> $$\tag{6} \frac{d}{dx}(\tan x) = \sec^2 x$$

**Sanity check.** $\sec^2 x = \frac{1}{\cos^2 x} \geq 1 > 0$ for every $x$ in the domain, so $\tan x$ should be increasing on every interval between its vertical asymptotes, which is exactly what its graph shows. At $x = 0$ the slope is $\sec^2 0 = 1$: the tangent graph crosses the origin at $45°$, just like $\sin x$ (both look like $y = x$ near 0). And as $x \to \frac{\pi}{2}^-$, $\cos x \to 0$ so $\sec^2 x \to \infty$: the graph gets steeper and steeper as it shoots up to the asymptote.

---

## The Table of Trigonometric Derivatives

The derivatives of the remaining trigonometric functions, $\csc$, $\sec$, and $\cot$, can also be found easily using the Quotient Rule (see Exercises 17–19). We collect all the differentiation formulas for trigonometric functions in the following table. Remember that they are valid only when $x$ is measured in radians.

> **Derivatives of Trigonometric Functions**
>
> | | |
> |:---|:---|
> | $\dfrac{d}{dx}(\sin x) = \cos x$ | $\dfrac{d}{dx}(\csc x) = -\csc x\cot x$ |
> | $\dfrac{d}{dx}(\cos x) = -\sin x$ | $\dfrac{d}{dx}(\sec x) = \sec x\tan x$ |
> | $\dfrac{d}{dx}(\tan x) = \sec^2 x$ | $\dfrac{d}{dx}(\cot x) = -\csc^2 x$ |

*Margin note: When you memorize this table, it is helpful to notice that the minus signs go with the derivatives of the "cofunctions," that is, cosine, cosecant, and cotangent.*

**More memory structure.** Read across the rows:
- The formulas come in cofunction pairs: $(\sec x)' = \sec x\tan x$ and $(\csc x)' = -\csc x\cot x$ (swap every function for its cofunction and add a minus sign). Likewise $(\tan x)' = \sec^2 x$ and $(\cot x)' = -\csc^2 x$, and $(\sin x)' = \cos x$ and $(\cos x)' = -\sin x$.
- So you really only need three formulas ($\sin$, $\tan$, $\sec$), plus the rule "co-function: swap to cofunctions, add a minus."

**Quick derivation of $(\sec x)'$** (this is Exercise 18): $\sec x = \frac{1}{\cos x}$, so by the Quotient Rule (numerator $1$, denominator $\cos x$)

$$\frac{d}{dx}\left(\frac{1}{\cos x}\right) = \frac{\cos x\cdot 0 - 1\cdot(-\sin x)}{\cos^2 x} = \frac{\sin x}{\cos^2 x} = \frac{1}{\cos x}\cdot\frac{\sin x}{\cos x} = \sec x\tan x$$

---

### Example 2 — Horizontal tangents of $f(x) = \dfrac{\sec x}{1 + \tan x}$

Differentiate $f(x) = \dfrac{\sec x}{1 + \tan x}$. For what values of $x$ does the graph of $f$ have a horizontal tangent?

***Solution.*** The Quotient Rule gives (numerator $\sec x$, denominator $1 + \tan x$)

$$\begin{aligned}
f'(x) &= \frac{(1 + \tan x)\dfrac{d}{dx}(\sec x) - \sec x\dfrac{d}{dx}(1 + \tan x)}{(1 + \tan x)^2} \\[4pt]
&= \frac{(1 + \tan x)\sec x\tan x - \sec x\cdot\sec^2 x}{(1 + \tan x)^2} \\[4pt]
&= \frac{\sec x\,(\tan x + \tan^2 x - \sec^2 x)}{(1 + \tan x)^2} \\[4pt]
&= \frac{\sec x\,(\tan x - 1)}{(1 + \tan x)^2}
\end{aligned}$$

In simplifying the answer we have used the identity $\tan^2 x + 1 = \sec^2 x$ (so $\tan^2 x - \sec^2 x = -1$).

Since $\sec x$ is never 0, we see that $f'(x) = 0$ when $\tan x = 1$, and this occurs when $x = n\pi + \pi/4$, where $n$ is an integer (see Figure 4).

> **Figure 4 — The horizontal tangents in Example 2.** Viewing rectangle $[-3, 5]$ by $[-3, 3]$. The graph of $f(x) = \frac{\sec x}{1 + \tan x}$ has three branches separated by vertical asymptotes at $x = -\frac{\pi}{4} \approx -0.79$ and $x = \frac{3\pi}{4} \approx 2.36$ (where $1 + \tan x = 0$).
> - Left branch ($-3 \le x < -\frac{\pi}{4}$): an upside-down "cup": it starts near $-0.88$ at $x = -3$, rises to a top at $x = -\frac{3\pi}{4}$ with height $-\frac{\sqrt 2}{2} \approx -0.71$, then falls to $-\infty$ at the asymptote.
> - Middle branch ($-\frac{\pi}{4} < x < \frac{3\pi}{4}$): an upward "cup", coming down from $+\infty$, bottoming out at $x = \frac{\pi}{4}$ with height $\frac{\sqrt 2}{2} \approx 0.71$, then rising back to $+\infty$.
> - Right branch ($\frac{3\pi}{4} < x \le 5$): an upside-down cup again, rising from $-\infty$ to a top at $x = \frac{5\pi}{4}$, height $-0.71$, then falling.
>
> Two (pink) horizontal lines $y = \pm\frac{\sqrt 2}{2}$ touch the graph at the three turning points: these are the horizontal tangents.

```plot
{
  "title": "Figure 4 — f(x) = sec x / (1 + tan x) and its horizontal tangents",
  "width": 480, "height": 340,
  "xRange": [-3, 5], "yRange": [-3, 3],
  "xStep": 1, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "1/(cos(x) + sin(x))", "domain": [-3, -0.95], "color": "#1f9bd1", "width": 2.2, "label": "y = f(x)"},
    {"fn": "1/(cos(x) + sin(x))", "domain": [-0.62, 2.19], "color": "#1f9bd1", "width": 2.2},
    {"fn": "1/(cos(x) + sin(x))", "domain": [2.52, 5], "color": "#1f9bd1", "width": 2.2}
  ],
  "lines": [
    {"type": "vertical", "x": -0.7854, "color": "#999", "dash": "4 4"},
    {"type": "vertical", "x": 2.3562, "color": "#999", "dash": "4 4"},
    {"type": "horizontal", "y": 0.7071, "color": "#c2185b"},
    {"type": "horizontal", "y": -0.7071, "color": "#c2185b"}
  ],
  "points": [
    {"x": -2.3562, "y": -0.7071, "style": "filled", "label": "x = −3π/4"},
    {"x": 0.7854, "y": 0.7071, "style": "filled", "label": "x = π/4"},
    {"x": 3.927, "y": -0.7071, "style": "filled", "label": "x = 5π/4"},
    {"x": -1.5708, "y": -1, "style": "open"},
    {"x": 1.5708, "y": 1, "style": "open"},
    {"x": 4.7124, "y": -1, "style": "open"}
  ],
  "caption": "f′(x) = 0 where tan x = 1: x = π/4 + nπ. Open dots (not in the book): f is undefined at π/2 + nπ (sec x undefined), so the graph has a hole there."
}
```

**A cleaner view of the same function.** Multiply numerator and denominator by $\cos x$:

$$f(x) = \frac{\sec x}{1 + \tan x} = \frac{1}{\cos x + \sin x} \qquad (\cos x \neq 0)$$

That is how the plot above is drawn. It explains the picture: $\cos x + \sin x = \sqrt 2\sin\!\left(x + \frac{\pi}{4}\right)$ oscillates between $\pm\sqrt 2$, so $f$ never gets closer to $0$ than $\frac{1}{\sqrt 2}$, its turning points sit exactly at heights $\pm\frac{1}{\sqrt 2}$, and it blows up where $\cos x + \sin x = 0$, i.e. $\tan x = -1$.

**Two subtleties worth noticing.**
- **"Since $\sec x$ is never 0."** $\sec x = \frac{1}{\cos x}$ cannot be 0 (a fraction with numerator 1 is never 0). So the only way for the numerator $\sec x(\tan x - 1)$ to vanish is $\tan x = 1$. Always factor a derivative completely before setting it to 0; each factor gives its own case.
- **Domain.** The original $f$ is undefined where $\cos x = 0$ (there $\sec x$ and $\tan x$ don't exist) and where $\tan x = -1$. The solutions $x = \frac{\pi}{4} + n\pi$ avoid both, so they are genuine. In general, check that critical points lie in the domain.

---

## Application: Simple Harmonic Motion

Trigonometric functions are often used in modeling real-world phenomena. In particular, vibrations, waves, elastic motions, and other quantities that vary in a periodic manner can be described using trigonometric functions. In the following example we discuss an instance of simple harmonic motion.

### Example 3 — An object oscillating on a spring

An object at the end of a vertical spring is stretched 4 cm beyond its rest position and released at time $t = 0$. (See Figure 5 and note that the downward direction is positive.) Its position at time $t$ is

$$s = f(t) = 4\cos t$$

where $s$ is the displacement in centimeters from the rest (equilibrium) position, measured positive downward, and $t$ is the time in seconds. Find the velocity and acceleration at time $t$ and use them to analyze the motion of the object.

> **Figure 5 — A mass on a vertical spring.** A pictorial sketch: a coiled spring hangs from a horizontal support at the top left, with a small block (the object) attached to its lower end. To the right, a vertical number line labelled $s$ points **downward**, with the mark $0$ level with the rest position of the object and the mark $4$ a little lower, level with the stretched starting position. The arrow on the $s$-axis points down, emphasizing that downward displacement is positive.

*(Pictorial figure: no plot. The graph of the motion it produces is Figure 6.)*

***Solution.*** The velocity and acceleration are

$$v = \frac{ds}{dt} = \frac{d}{dt}(4\cos t) = 4\frac{d}{dt}(\cos t) = -4\sin t$$

$$a = \frac{dv}{dt} = \frac{d}{dt}(-4\sin t) = -4\frac{d}{dt}(\sin t) = -4\cos t$$

where $v$ is the velocity (cm/s, positive meaning moving downward) and $a$ the acceleration (cm/s²).

The object oscillates from the lowest point ($s = 4$ cm) to the highest point ($s = -4$ cm). The period of the oscillation is $2\pi$, the period of $\cos t$.

The speed is $|v| = 4|\sin t|$, which is greatest when $|\sin t| = 1$, that is, when $\cos t = 0$. So the object moves fastest as it passes through its equilibrium position ($s = 0$). Its speed is 0 when $\sin t = 0$, that is, at the high and low points.

The acceleration $a = -4\cos t = 0$ when $s = 0$. It has greatest magnitude at the high and low points. See the graphs in Figure 6.

> **Figure 6 — Position, velocity, and acceleration of the spring.** Horizontal axis $t$ from $0$ to a little past $2\pi$, with ticks at $\pi$ and $2\pi$; vertical axis from about $-4$ to $4$ with ticks at $2$ and $-2$. Three sinusoids of amplitude 4 and period $2\pi$:
> - $s = 4\cos t$ (pink): starts at its maximum $4$ at $t = 0$, falls to $-4$ at $t = \pi$, back to $4$ at $2\pi$.
> - $v = -4\sin t$ (blue): starts at $0$, dips to $-4$ at $t = \frac{\pi}{2}$, crosses $0$ at $\pi$, peaks at $4$ at $t = \frac{3\pi}{2}$.
> - $a = -4\cos t$ (orange): the mirror image of $s$, starting at $-4$, rising to $4$ at $t = \pi$.
>
> Each curve is the previous one shifted left by a quarter period, and $a$ is exactly $-s$.

```plot
{
  "title": "Figure 6 — s = 4 cos t, v = −4 sin t, a = −4 cos t",
  "width": 500, "height": 320,
  "xRange": [0, 7], "yRange": [-4.6, 4.6],
  "xStep": 1.5708, "yStep": 2,
  "xLabel": "t", "yLabel": "",
  "curves": [
    {"fn": "4*cos(x)", "color": "#c2185b", "width": 2.2, "label": "s"},
    {"fn": "-4*sin(x)", "color": "#1f9bd1", "width": 2.2, "label": "v"},
    {"fn": "-4*cos(x)", "color": "#e08a1e", "width": 2.2, "label": "a"}
  ],
  "annotations": [
    {"x": 3.0, "y": -0.5, "text": "π", "color": "#555"},
    {"x": 6.15, "y": -0.5, "text": "2π", "color": "#555"}
  ],
  "caption": "Fastest (|v| = 4) where s = 0; at rest (v = 0) where |s| = 4; the acceleration always points back toward equilibrium: a = −s."
}
```

**Reading the physics off the formulas.**
- **$a = -s$.** The acceleration is always the negative of the displacement: pushed down ($s > 0$), the object is accelerated up, and vice versa. By Newton's second law, force $= m a = -m s$, which is Hooke's law for a spring (restoring force proportional to displacement). This differential equation, $s'' = -s$, *defines* simple harmonic motion; $\sin t$ and $\cos t$ are its basic solutions (Chapter 17).
- **Velocity leads position by a quarter cycle.** The peaks of $v$ happen a quarter period before the peaks of $s$. When the spring is at an extreme, it is momentarily at rest; when it passes the middle, it is at top speed.
- **Energy view.** Kinetic energy ($\propto v^2$) is largest at the center and potential energy ($\propto s^2$) at the extremes; since $\sin^2 t + \cos^2 t = 1$, their sum is constant. Conservation of energy in one identity.

**Beyond physics.** Any periodic signal (seasonal demand, daily temperature, a sinusoidal model of an economic cycle) behaves like this: its rate of change is largest when the level crosses its mean and zero at the peaks and troughs. Spotting turning points by finding where the derivative vanishes is exactly what Example 2 did.

---

## Higher Derivatives of Trigonometric Functions

### Example 4 — The 27th derivative of $\cos x$

Find the 27th derivative of $\cos x$.

***Solution.*** The first few derivatives of $f(x) = \cos x$ are as follows:

*Margin note: Look for a pattern.*

$$\begin{aligned}
f'(x) &= -\sin x \\
f''(x) &= -\cos x \\
f'''(x) &= \sin x \\
f^{(4)}(x) &= \cos x \\
f^{(5)}(x) &= -\sin x
\end{aligned}$$

We see that the successive derivatives occur in a cycle of length 4 and, in particular, $f^{(n)}(x) = \cos x$ whenever $n$ is a multiple of 4. Therefore

$$f^{(24)}(x) = \cos x$$

and, differentiating three more times, we have

$$f^{(27)}(x) = \sin x$$

**The general rule.** Write $n = 4q + r$ with remainder $r \in \{0, 1, 2, 3\}$. Then $f^{(n)} = f^{(r)}$, where $f^{(0)} = f$. For $n = 27$: $27 = 4\cdot 6 + 3$, so $f^{(27)} = f''' = \sin x$. Equivalently, using the quarter-period shift, $\frac{d^n}{dx^n}\cos x = \cos\!\left(x + \frac{n\pi}{2}\right)$; with $n = 27$, $\cos\!\left(x + \frac{27\pi}{2}\right) = \cos\!\left(x + \frac{3\pi}{2}\right) = \sin x$. ✓

**Why it matters.** This 4-cycle is the reason the Taylor series of $\sin$ and $\cos$ (Chapter 11) have such a clean pattern of coefficients ($1, 0, -1, 0, \ldots$), and it mirrors the powers of $i = \sqrt{-1}$: $i, -1, -i, 1$. That parallel is Euler's formula $e^{ix} = \cos x + i\sin x$ in disguise.

---

## Trigonometric Limits

Our main use for the limit in Equation 2 has been to prove the differentiation formula for the sine function. But this limit is also useful in finding certain other trigonometric limits, as the following two examples show.

### Example 5 — $\displaystyle\lim_{x \to 0}\frac{\sin 7x}{4x}$

Find $\displaystyle\lim_{x \to 0}\frac{\sin 7x}{4x}$.

***Solution.*** In order to apply Equation 2, we first rewrite the function by multiplying and dividing by 7:

*Margin note: Note that $\sin 7x \neq 7\sin x$.*

$$\frac{\sin 7x}{4x} = \frac{7}{4}\left(\frac{\sin 7x}{7x}\right)$$

If we let $\theta = 7x$, then $\theta \to 0$ as $x \to 0$, so by Equation 2 we have

$$\lim_{x \to 0}\frac{\sin 7x}{4x} = \frac{7}{4}\lim_{x \to 0}\left(\frac{\sin 7x}{7x}\right) = \frac{7}{4}\lim_{\theta \to 0}\frac{\sin\theta}{\theta} = \frac{7}{4}\cdot 1 = \frac{7}{4}$$

**The pattern: make the denominator match the argument.** Equation 2 needs *exactly the same quantity* inside the sine and in the denominator: $\frac{\sin(\square)}{\square}$ with $\square \to 0$. Here the sine contains $7x$ but the denominator has $4x$, so we manufacture a $7x$ and pay for it with the factor $\frac{7}{4}$. The general version:

$$\lim_{x \to 0}\frac{\sin ax}{bx} = \frac{a}{b}$$

where $a$ and $b$ are nonzero constants. Small-angle intuition confirms it: $\sin 7x \approx 7x$ for small $x$, so $\frac{\sin 7x}{4x} \approx \frac{7x}{4x} = \frac{7}{4}$.

**The trap in the margin.** $\sin 7x \neq 7\sin x$: the sine function is not linear, so you cannot pull the 7 out. (Try $x = \frac{\pi}{7}$: $\sin\pi = 0$ but $7\sin\frac{\pi}{7} \approx 3.04$.)

### Example 6 — $\displaystyle\lim_{x \to 0} x\cot x$

Calculate $\displaystyle\lim_{x \to 0} x\cot x$.

***Solution.*** Write $\cot x = \frac{\cos x}{\sin x}$; then divide numerator and denominator by $x$:

$$\begin{aligned}
\lim_{x \to 0} x\cot x &= \lim_{x \to 0}\frac{x\cos x}{\sin x} \\[4pt]
&= \lim_{x \to 0}\frac{\cos x}{\dfrac{\sin x}{x}} = \frac{\displaystyle\lim_{x \to 0}\cos x}{\displaystyle\lim_{x \to 0}\frac{\sin x}{x}} \\[4pt]
&= \frac{\cos 0}{1} \qquad \text{(by the continuity of cosine and Equation 2)} \\[4pt]
&= 1
\end{aligned}$$

**Why divide by $x$?** It converts the expression into a quotient of two limits we know, and the denominator's limit is $1 \neq 0$, so the Quotient Law of limits is allowed. As written originally, $x\cot x$ is a "$0\cdot\infty$" form ($x \to 0$ while $\cot x \to \pm\infty$), which can't be evaluated by plugging in.

**Equivalent view.** $\lim_{x\to 0} x\cot x = \lim_{x \to 0}\frac{x}{\tan x}$, and since $\tan x \approx x$ near $0$ the ratio tends to $1$. Both $\sin x$ and $\tan x$ are "$\approx x$" near the origin; Chapter 4 will develop l'Hospital's Rule, a mechanical tool for limits like these, but the Equation-2 tricks remain faster.

---

## Summary of Part B

| Function | Derivative | Note |
|:---|:---|:---|
| $\sin x$ | $\cos x$ | Formula 4 |
| $\cos x$ | $-\sin x$ | Formula 5 (cofunction: minus) |
| $\tan x$ | $\sec^2 x$ | Formula 6, by the Quotient Rule |
| $\csc x$ | $-\csc x\cot x$ | Exercise 17 |
| $\sec x$ | $\sec x\tan x$ | Exercise 18 |
| $\cot x$ | $-\csc^2 x$ | Exercise 19 |

All six formulas require $x$ in radians.

**Limit toolkit (Equation 2 and friends).** For constants $a, b \neq 0$, as $x \to 0$:
- $\dfrac{\sin ax}{bx} \to \dfrac{a}{b}$ (Example 5), and likewise $\dfrac{\tan ax}{bx} \to \dfrac{a}{b}$, since $\frac{\tan u}{u} = \frac{\sin u}{u}\cdot\frac{1}{\cos u} \to 1$.
- $\dfrac{\sin ax}{\sin bx} \to \dfrac{a}{b}$ (multiply and divide by $ax$ and $bx$).
- $\dfrac{\cos x - 1}{x} \to 0$ (Equation 3) and $x\cot x \to 1$ (Example 6).

**Key models.** $s = A\cos t$ (or $A\sin t$) is simple harmonic motion, with $v = s'$ largest at the center and $a = s'' = -s$ (Example 3). Derivatives of $\sin$ and $\cos$ repeat in a cycle of 4 (Example 4).

---

*End of Unit 2 of Section 3.3. Unit 3 covers the Section 3.3 exercises (1–51): differentiation drills, proofs of the remaining table entries, tangent lines, horizontal tangents, harmonic motion, a ladder and a friction model, trigonometric limits, and two geometric limits.*
