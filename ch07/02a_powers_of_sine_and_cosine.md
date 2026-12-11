# Section 7.2 — Trigonometric Integrals: Powers of Sine and Cosine

*Covers pp. 460–462 of the book (PDF pp. 488–490). How to integrate $\sin^m x\cos^n x$ by peeling off one factor or by halving angles. Examples 1–4 and the strategy box for $\int \sin^m x\cos^n x\,dx$.*

---

## The idea of the section

Section 7.1 gave you integration by parts; this section gives you something more modest but used constantly: a handful of **trigonometric identities** that turn a product of trig powers into something the Substitution Rule can finish. Nothing here is a new theorem. Every integral in the section ends with $u = \sin x$, $u = \cos x$, $u = \tan x$ or $u = \sec x$, or with a half-angle or product-to-sum formula that leaves only $\int \cos(kx)\,dx$ and $\int\sin(kx)\,dx$.

The whole game rests on two derivative facts and one identity:

$$\frac{d}{dx}\sin x = \cos x, \qquad \frac{d}{dx}\cos x = -\sin x, \qquad \sin^2 x + \cos^2 x = 1.$$

Here $x$ is the variable of integration (an angle in radians). The first two tell you which "spare" factor you need for a substitution to work; the third lets you trade **even** powers of one function for even powers of the other.

---

## Powers of sine and cosine

### Example 1 — An odd power of cosine

Evaluate $\displaystyle\int \cos^3 x\,dx$.

*Solution.* The tempting move $u = \cos x$ fails: then $du = -\sin x\,dx$, and the integrand contains no $\sin x$ to absorb into $du$. The fix is to look at it the other way round. If you set $u = \sin x$, you need a single factor of $\cos x$ for $du = \cos x\,dx$, and everything else must be written in terms of $\sin x$. So split off one cosine and convert the leftover $\cos^2 x$ with the Pythagorean identity:

$$\cos^3 x = \cos^2 x\cdot\cos x = (1 - \sin^2 x)\cos x.$$

Now substitute $u = \sin x$, $du = \cos x\,dx$:

$$\int \cos^3 x\,dx = \int \cos^2 x\cdot \cos x\,dx = \int (1 - \sin^2 x)\cos x\,dx$$

$$= \int (1 - u^2)\,du = u - \tfrac13 u^3 + C = \sin x - \tfrac13\sin^3 x + C.$$

Here $C$ is the arbitrary constant of integration.

**Check by differentiating:** $\frac{d}{dx}\left(\sin x - \frac13\sin^3 x\right) = \cos x - \sin^2 x\cos x = \cos x(1-\sin^2 x) = \cos^3 x$. Good.

The general principle: aim for an integrand that has **exactly one** sine factor with everything else in cosines (then $u = \cos x$), or **exactly one** cosine factor with everything else in sines (then $u = \sin x$). The identity $\sin^2 x + \cos^2 x = 1$ is what converts the rest, and it only converts *even* powers, which is why the spare factor must come from an *odd* power.

### Example 2 — An odd power of sine

Find $\displaystyle\int \sin^5 x\cos^2 x\,dx$.

*Solution.* Which power is odd? The sine. If you tried converting $\cos^2 x = 1 - \sin^2 x$, everything would be in sines and there would be no cosine left over to form $du$, a dead end. Instead save one $\sin x$ and convert the remaining $\sin^4 x$ into cosines:

$$\sin^5 x\cos^2 x = (\sin^2 x)^2\cos^2 x\,\sin x = (1 - \cos^2 x)^2\cos^2 x\,\sin x.$$

With $u = \cos x$, $du = -\sin x\,dx$ (so $\sin x\,dx = -du$):

$$\int \sin^5 x\cos^2 x\,dx = \int (\sin^2 x)^2\cos^2 x\,\sin x\,dx = \int (1 - \cos^2 x)^2\cos^2 x\,\sin x\,dx$$

$$= \int (1-u^2)^2u^2\,(-du) = -\int (u^2 - 2u^4 + u^6)\,du$$

$$= -\left(\frac{u^3}{3} - 2\,\frac{u^5}{5} + \frac{u^7}{7}\right) + C = -\tfrac13\cos^3 x + \tfrac25\cos^5 x - \tfrac17\cos^7 x + C.$$

Watch the minus sign from $du = -\sin x\,dx$: it is the single most common error in this section.

> **Figure 1 — The integrand of Example 2 and its antiderivative.** Both $f(x) = \sin^5 x\cos^2 x$ and $F(x) = -\tfrac13\cos^3 x + \tfrac25\cos^5 x - \tfrac17\cos^7 x$ (constant $C = 0$) are graphed on $-\pi \le x \le \pi$ with the $y$-axis running from $-0.2$ to $0.2$. Stewart's margin asks: which curve is which? The odd function that crosses zero at $0$ and $\pm\pi$ is the integrand $f$; the even curve that has a minimum (about $-0.105$) at $x = 0$ and a maximum (about $0.105$) at $x = \pm\pi$ is $F$. Consistency check: $F$ increases exactly where $f > 0$ (on $(0,\pi)$) and decreases where $f<0$.

```plot
{ "title": "Figure 1 — f(x) = sin⁵x cos²x and its antiderivative F (C = 0)", "width": 520, "height": 300,
  "xRange": [-3.1416, 3.1416], "yRange": [-0.2, 0.2], "xStep": 1.5708, "yStep": 0.1,
  "curves": [
    {"fn": "Math.pow(sin(x),5)*Math.pow(cos(x),2)", "color": "#b04a2f", "label": "f(x) = sin⁵x cos²x"},
    {"fn": "-Math.pow(cos(x),3)/3 + 2*Math.pow(cos(x),5)/5 - Math.pow(cos(x),7)/7", "color": "#1f6fb2", "label": "F(x)"}
  ],
  "annotations": [
    {"x": 1.2, "y": 0.17, "text": "f (odd)", "color": "#b04a2f"},
    {"x": -0.6, "y": -0.15, "text": "F (even)", "color": "#1f6fb2"}
  ] }
```

### When both powers are even: the half-angle identities

Examples 1 and 2 worked because an odd power let you set aside a single factor and convert the even remainder. If **both** powers are even, there is no odd factor to set aside, and the Pythagorean identity just shuffles you around in circles. The way out is to lower the degree with the half-angle identities (Appendix D, Equations 17a and 17b):

> **Half-angle identities.**
> $$\sin^2 x = \tfrac12(1 - \cos 2x) \qquad\text{and}\qquad \cos^2 x = \tfrac12(1+\cos 2x)$$

Each one trades a square for a first power of cosine at **double the angle**. They come from $\cos 2x = 1 - 2\sin^2 x = 2\cos^2 x - 1$, so if you forget them, rederive them from the double-angle formula in ten seconds.

### Example 3 — A definite integral of $\sin^2 x$

Evaluate $\displaystyle\int_0^{\pi}\sin^2 x\,dx$.

*Solution.* Rewriting $\sin^2 x = 1 - \cos^2 x$ only swaps one square for another. The half-angle formula, by contrast, brings the power down:

$$\int_0^{\pi}\sin^2 x\,dx = \tfrac12\int_0^{\pi}(1 - \cos 2x)\,dx = \left[\tfrac12\left(x - \tfrac12\sin 2x\right)\right]_0^{\pi}$$

$$= \tfrac12\left(\pi - \tfrac12\sin 2\pi\right) - \tfrac12\left(0 - \tfrac12\sin 0\right) = \tfrac12\pi.$$

Integrating $\cos 2x$ used the substitution $u = 2x$ done in your head: $\int\cos 2x\,dx = \tfrac12\sin 2x + C$. (Exercise 43 of Section 7.1 reached the same value with the reduction formula instead.)

**Sanity check.** On $[0,\pi]$, $\sin^2 x$ and $\cos^2 x$ have the same area (one is the other shifted by $\pi/2$), and together they integrate $1$, giving $\pi$. So each must be $\pi/2$. This "average value is $\tfrac12$" fact for $\sin^2$ and $\cos^2$ over a full half-period is used all over physics and signal processing (RMS voltage in Exercise 66 is exactly this).

> **Figure 2 — The area under $y = \sin^2 x$ on $[0, \pi]$.** The curve $y = \sin^2 x$ rises from $0$ at $x = 0$ to a peak of $1$ at $x = \pi/2$ and returns to $0$ at $x = \pi$; the region between it and the $x$-axis over $[0, \pi]$ is shaded. The axes show $y$ from $-0.5$ to $1.5$. Example 3 shows that the shaded area is $\pi/2$, exactly half of the $\pi \times 1$ rectangle that encloses it.

```plot
{ "title": "Figure 2 — y = sin²x; the shaded area is π/2", "width": 480, "height": 300,
  "xRange": [-0.3, 3.5], "yRange": [-0.5, 1.5], "yStep": 0.5,
  "curves": [{"fn": "Math.pow(sin(x),2)", "color": "#b04a2f", "label": "y = sin²x"}],
  "fills": [{"fn": "Math.pow(sin(x),2)", "domain": [0, 3.1416]}],
  "lines": [{"type": "horizontal", "y": 1, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 3.1416, "y": 0, "label": "π"}],
  "annotations": [{"x": 1.0, "y": 1.25, "text": "y = sin²x", "color": "#b04a2f"}] }
```

### Example 4 — $\sin^4 x$: halve the angle twice

Find $\displaystyle\int \sin^4 x\,dx$.

*Solution.* You could use the reduction formula for $\int\sin^n x\,dx$ (Equation 7.1.7) twice, but halving angles is faster. Write $\sin^4 x = (\sin^2 x)^2$ and apply the half-angle formula:

$$\int\sin^4 x\,dx = \int(\sin^2 x)^2\,dx = \int\left(\frac{1-\cos 2x}{2}\right)^2dx = \tfrac14\int\left(1 - 2\cos 2x + \cos^2 2x\right)dx.$$

A new even power has appeared, $\cos^2 2x$, so halve again, this time with angle $2x$:

$$\cos^2 2x = \tfrac12(1 + \cos 4x).$$

Then

$$\int\sin^4 x\,dx = \tfrac14\int\left[1 - 2\cos 2x + \tfrac12(1+\cos 4x)\right]dx = \tfrac14\int\left(\tfrac32 - 2\cos 2x + \tfrac12\cos 4x\right)dx$$

$$= \tfrac14\left(\tfrac32 x - \sin 2x + \tfrac18\sin 4x\right) + C.$$

**Pattern.** Every time you halve, the angle doubles and the degree drops. A power $2k$ needs at most $k$ rounds (fewer if you expand cleverly). In the answer you can read off the "average" part, $\tfrac38 x$: the mean value of $\sin^4 x$ is $\tfrac38$, the same number you get from the expectation $E[\sin^4\Theta]$ for $\Theta$ uniform on $[0,2\pi]$.

---

## The strategy, summarized

Stewart collects the three cases for $\int \sin^m x\cos^n x\,dx$, where $m \ge 0$ and $n \ge 0$ are integers ($m$ is the power of sine, $n$ the power of cosine):

> **Strategy for evaluating $\int \sin^m x\cos^n x\,dx$.**
>
> **(a)** If the power of cosine is odd ($n = 2k+1$, with $k$ a nonnegative integer), save one cosine factor and use $\cos^2 x = 1 - \sin^2 x$ to write the rest in terms of sine:
> $$\int\sin^m x\cos^{2k+1}x\,dx = \int \sin^m x\,(\cos^2 x)^k\cos x\,dx = \int\sin^m x\,(1-\sin^2 x)^k\cos x\,dx.$$
> Then substitute $u = \sin x$.
>
> **(b)** If the power of sine is odd ($m = 2k+1$), save one sine factor and use $\sin^2 x = 1 - \cos^2 x$ to write the rest in terms of cosine:
> $$\int\sin^{2k+1}x\cos^n x\,dx = \int(\sin^2 x)^k\cos^n x\,\sin x\,dx = \int(1-\cos^2 x)^k\cos^n x\,\sin x\,dx.$$
> Then substitute $u = \cos x$. (If both powers are odd, either (a) or (b) works.)
>
> **(c)** If both powers are even, use the half-angle identities
> $$\sin^2 x = \tfrac12(1-\cos 2x) \qquad \cos^2 x = \tfrac12(1+\cos 2x).$$
> The identity $\sin x\cos x = \tfrac12\sin 2x$ is sometimes useful too.

**How to choose quickly.** Look for the odd exponent; the function carrying it donates the spare factor, and the *other* function becomes $u$. Note that an exponent of $0$ is even, so $\int\cos^5 x\,dx$ is case (a) and $\int\sin^6 x\,dx$ is case (c). When both are odd, pick the smaller odd power to save, since that leaves less to expand.

**Common traps.**
- Converting the odd power instead of the even one, which leaves no $du$.
- Dropping the minus sign in $du = -\sin x\,dx$.
- In case (c), forgetting the factor $\tfrac12$ when integrating $\cos 2x$ (and $\tfrac14$ for $\cos 4x$).
- Fractional powers are fine in (a) and (b): $\int\cos^5\alpha/\sqrt{\sin\alpha}\,d\alpha$ (Exercise 15) is case (a) with $m = -\tfrac12$.

---

*End of Unit 1 of Section 7.2. Unit 2 covers powers of tangent and secant, the integral of $\sec x$, $\int\sec^3 x\,dx$, and the product-to-sum identities (Examples 5–9).*
