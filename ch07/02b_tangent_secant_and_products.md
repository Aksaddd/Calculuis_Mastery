# Section 7.2 — Trigonometric Integrals: Tangent, Secant and Products of Sines and Cosines

*Covers pp. 462–465 of the book (PDF pp. 490–493). Powers of tangent and secant, the integrals of $\tan x$, $\sec x$ and $\sec^3 x$, and the product-to-sum identities. Examples 5–9, Formula 1 and Identities 2.*

---

## Powers of tangent and secant

The same "save one factor, convert the rest" idea works for $\int\tan^m x\sec^n x\,dx$ ($m$ = power of tangent, $n$ = power of secant). The roles of the three basic facts are now played by

$$\frac{d}{dx}\tan x = \sec^2 x, \qquad \frac{d}{dx}\sec x = \sec x\tan x, \qquad \sec^2 x = 1 + \tan^2 x.$$

So there are two possible spare factors:

- save $\sec^2 x$, convert the remaining (even) power of secant to tangents, and put $u = \tan x$;
- save $\sec x\tan x$, convert the remaining (even) power of tangent to secants, and put $u = \sec x$.

The first needs an **even power of secant**; the second needs an **odd power of tangent** (and at least one secant).

### Example 5 — An even power of secant

Evaluate $\displaystyle\int\tan^6 x\sec^4 x\,dx$.

*Solution.* The secant power, $4$, is even. Keep one $\sec^2 x$ for $du$ and turn the other $\sec^2 x$ into $1+\tan^2 x$. With $u = \tan x$, $du = \sec^2 x\,dx$:

$$\int\tan^6 x\sec^4 x\,dx = \int\tan^6 x\sec^2 x\,\sec^2 x\,dx = \int\tan^6 x\,(1+\tan^2 x)\sec^2 x\,dx$$

$$= \int u^6(1+u^2)\,du = \int(u^6 + u^8)\,du = \frac{u^7}{7} + \frac{u^9}{9} + C = \tfrac17\tan^7 x + \tfrac19\tan^9 x + C.$$

Here $C$ is the constant of integration.

### Example 6 — An odd power of tangent

Find $\displaystyle\int\tan^5\theta\sec^7\theta\,d\theta$.

*Solution.* Now the secant power, $7$, is odd: saving a $\sec^2\theta$ would leave $\sec^5\theta$, an odd power that cannot be rewritten in tangents. But the tangent power is odd, so save $\sec\theta\tan\theta$ instead. That leaves $\tan^4\theta = (\sec^2\theta - 1)^2$ and $\sec^6\theta$, all secants. With $u = \sec\theta$, $du = \sec\theta\tan\theta\,d\theta$:

$$\int\tan^5\theta\sec^7\theta\,d\theta = \int\tan^4\theta\sec^6\theta\,\sec\theta\tan\theta\,d\theta = \int(\sec^2\theta - 1)^2\sec^6\theta\,\sec\theta\tan\theta\,d\theta$$

$$= \int(u^2-1)^2u^6\,du = \int(u^{10} - 2u^8 + u^6)\,du = \frac{u^{11}}{11} - 2\,\frac{u^9}{9} + \frac{u^7}{7} + C$$

$$= \tfrac1{11}\sec^{11}\theta - \tfrac29\sec^9\theta + \tfrac17\sec^7\theta + C.$$

> **Strategy for evaluating $\int\tan^m x\sec^n x\,dx$.**
>
> **(a)** If the power of secant is even ($n = 2k$, $k \ge 2$, with $k$ an integer), save a factor of $\sec^2 x$ and use $\sec^2 x = 1 + \tan^2 x$ to write the remaining factors in terms of $\tan x$:
> $$\int\tan^m x\sec^{2k}x\,dx = \int\tan^m x\,(\sec^2 x)^{k-1}\sec^2 x\,dx = \int\tan^m x\,(1+\tan^2 x)^{k-1}\sec^2 x\,dx.$$
> Then substitute $u = \tan x$.
>
> **(b)** If the power of tangent is odd ($m = 2k+1$), save a factor of $\sec x\tan x$ and use $\tan^2 x = \sec^2 x - 1$ to write the remaining factors in terms of $\sec x$:
> $$\int\tan^{2k+1}x\sec^n x\,dx = \int(\tan^2 x)^k\sec^{n-1}x\,\sec x\tan x\,dx = \int(\sec^2 x - 1)^k\sec^{n-1}x\,\sec x\tan x\,dx.$$
> Then substitute $u = \sec x$.

Outside these two cases (odd secant with even tangent, or tangent alone) there is no single recipe: you combine identities, integration by parts and a little ingenuity. Two basic integrals are needed constantly. The first was derived in Section 5.5 (Formula 5.5.5):

$$\int\tan x\,dx = \ln|\sec x| + C.$$

The second is new.

> **Formula 1 — The integral of secant.**
> $$\int\sec x\,dx = \ln|\sec x + \tan x| + C$$

**Derivation.** You can check it by differentiating the right side, but it is more instructive to see the trick that produces it: multiply top and bottom by $\sec x + \tan x$, which makes the numerator the derivative of the denominator.

$$\int\sec x\,dx = \int\sec x\,\frac{\sec x + \tan x}{\sec x + \tan x}\,dx = \int\frac{\sec^2 x + \sec x\tan x}{\sec x + \tan x}\,dx.$$

Put $u = \sec x + \tan x$; then $du = (\sec x\tan x + \sec^2 x)\,dx$, which is exactly the numerator. The integral becomes $\int (1/u)\,du = \ln|u| + C$, so

$$\int\sec x\,dx = \ln|\sec x + \tan x| + C.$$

The trick looks unmotivated; don't worry about discovering it. Just memorise the result. (Another form, useful in navigation and the Mercator projection, is $\ln|\tan(\tfrac{x}{2} + \tfrac{\pi}{4})|$.)

### Example 7 — A pure power of tangent

Find $\displaystyle\int\tan^3 x\,dx$.

*Solution.* There is no secant at all, so neither strategy box applies directly. Convert one $\tan^2 x$ into $\sec^2 x - 1$ and split:

$$\int\tan^3 x\,dx = \int\tan x\,\tan^2 x\,dx = \int\tan x\,(\sec^2 x - 1)\,dx = \int\tan x\sec^2 x\,dx - \int\tan x\,dx$$

$$= \frac{\tan^2 x}{2} - \ln|\sec x| + C.$$

The first integral is $u = \tan x$, $du = \sec^2 x\,dx$ done in your head; the second is the formula for $\int\tan x\,dx$ above. The same peel-off-a-$\tan^2$ step gives a reduction formula for $\int\tan^n x\,dx$ (Exercise 31, and Section 7.1 style).

When an **even power of tangent** comes with an **odd power of secant**, rewrite everything in terms of $\sec x$. Then you face pure powers of secant, which usually need integration by parts, as in the next example.

### Example 8 — The famous $\int\sec^3 x\,dx$

Find $\displaystyle\int\sec^3 x\,dx$.

*Solution.* Integrate by parts with

$$u = \sec x \qquad dv = \sec^2 x\,dx$$
$$du = \sec x\tan x\,dx \qquad v = \tan x.$$

(Here $u, v$ are the parts of the integration-by-parts formula $\int u\,dv = uv - \int v\,du$, not substitutions.) Then

$$\int\sec^3 x\,dx = \sec x\tan x - \int\sec x\tan^2 x\,dx = \sec x\tan x - \int\sec x\,(\sec^2 x - 1)\,dx$$

$$= \sec x\tan x - \int\sec^3 x\,dx + \int\sec x\,dx.$$

The original integral has reappeared on the right with a minus sign, the same "circular" phenomenon as $\int e^x\sin x\,dx$ in Section 7.1. Move it to the left, use Formula 1, and divide by $2$:

$$\int\sec^3 x\,dx = \tfrac12\left(\sec x\tan x + \ln|\sec x + \tan x|\right) + C.$$

This integral looks exotic, but it shows up repeatedly: the arc length of a parabola, the surface area of a paraboloid, and many trigonometric substitutions in Section 7.3 and Chapter 8 lead straight to it. It is worth memorising.

**Cotangent and cosecant.** Integrals $\int\cot^m x\csc^n x\,dx$ go exactly the same way, using $1 + \cot^2 x = \csc^2 x$, $\frac{d}{dx}\cot x = -\csc^2 x$ and $\frac{d}{dx}\csc x = -\csc x\cot x$ (mind the minus signs). For reference, $\int\cot x\,dx = \ln|\sin x| + C$ and $\int\csc x\,dx = \ln|\csc x - \cot x| + C$ (Exercise 41).

---

## Products of sines and cosines with different angles

The last tool turns a **product** of sines/cosines of two different multiples of $x$ into a **sum**, which integrates term by term.

> **Identities 2 — Product-to-sum.** To evaluate (a) $\int\sin mx\cos nx\,dx$, (b) $\int\sin mx\sin nx\,dx$, or (c) $\int\cos mx\cos nx\,dx$, use the corresponding identity:
> $$\text{(a)}\quad \sin A\cos B = \tfrac12\left[\sin(A-B) + \sin(A+B)\right]$$
> $$\text{(b)}\quad \sin A\sin B = \tfrac12\left[\cos(A-B) - \cos(A+B)\right]$$
> $$\text{(c)}\quad \cos A\cos B = \tfrac12\left[\cos(A-B) + \cos(A+B)\right]$$
> Here $m$ and $n$ are constants, and $A = mx$, $B = nx$ when you apply the identity.

These are discussed in Appendix D. They all follow by adding or subtracting the addition formulas $\sin(A\pm B) = \sin A\cos B \pm \cos A\sin B$ and $\cos(A\pm B) = \cos A\cos B \mp\sin A\sin B$, so if you forget a sign, rederive it.

### Example 9 — Product-to-sum

Evaluate $\displaystyle\int\sin 4x\cos 5x\,dx$.

*Solution.* Integration by parts (twice, then solve) would work, but Identity 2(a) with $A = 4x$, $B = 5x$ is much quicker:

$$\int\sin 4x\cos 5x\,dx = \int\tfrac12\left[\sin(-x) + \sin 9x\right]dx = \tfrac12\int(-\sin x + \sin 9x)\,dx$$

$$= \tfrac12\left(\cos x - \tfrac19\cos 9x\right) + C.$$

Note $\sin(-x) = -\sin x$ because sine is odd.

**Why this matters later.** Integrating the identities over $[-\pi,\pi]$ shows that $\sin mx$, $\cos nx$ are "orthogonal": the integral of a product of two different ones is $0$ (Exercises 67–69). That single fact is the engine of **Fourier series** (Exercise 70): it lets you pull out each coefficient of a periodic signal by one integral, the same idea used in audio compression, spectral analysis of time series, and option pricing by Fourier methods in quantitative finance.

---

*End of Unit 2 of Section 7.2. Unit 3 lists Exercises 1–70.*
