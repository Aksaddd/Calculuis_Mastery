# Section 11.11 — Applications of Taylor Polynomials: Applications to Physics

*Covers pp. 752–755 of the book (PDF pp. 780–783). How physicists truncate a Taylor series to see what a formula is really saying, and how Taylor's Inequality tells them what the truncation costs. Example 3, Figures 7–8, Equations 1–4.*

---

## Applications to Physics

A physicist faced with a messy formula often replaces the function by the first two or three terms of its Taylor series. The truncated version is a Taylor polynomial, so everything from Unit 1 applies: it exposes the dominant behaviour, and Taylor's Inequality measures how much was thrown away. You will see this move everywhere (small-angle approximations for pendulums, low-speed limits in relativity, linear response in finance and economics). Whenever someone says "to first order", they mean "keep $T_1$".

### Example 3 — Relativistic kinetic energy reduces to Newton's

In special relativity an object moving with velocity $v$ has mass

$$m = \frac{m_0}{\sqrt{1 - v^2/c^2}},$$

where $m_0$ is its rest mass (the mass when $v = 0$) and $c$ is the speed of light. Its kinetic energy $K$ is total energy minus rest energy:

$$K = mc^2 - m_0c^2.$$

(a) Show that when $v$ is very small compared with $c$, this agrees with the Newtonian formula $K = \tfrac12 m_0 v^2$.
(b) Use Taylor's Inequality to estimate the difference between the two expressions for $K$ when $|v| \le 100$ m/s.

*Solution.* (a) Substitute the formula for $m$:

$$K = \frac{m_0c^2}{\sqrt{1 - v^2/c^2}} - m_0c^2 = m_0c^2\left[\left(1 - \frac{v^2}{c^2}\right)^{-1/2} - 1\right].$$

The bracket is a function of the single quantity $x = -v^2/c^2$, so expand $(1 + x)^{-1/2}$ as a binomial series with exponent $k = -\tfrac12$. The expansion is valid because $|x| < 1$ (an object cannot reach the speed of light, so $v < c$):

$$(1 + x)^{-1/2} = 1 - \tfrac12 x + \frac{\left(-\tfrac12\right)\left(-\tfrac32\right)}{2!}x^2 + \frac{\left(-\tfrac12\right)\left(-\tfrac32\right)\left(-\tfrac52\right)}{3!}x^3 + \cdots = 1 - \tfrac12x + \tfrac38x^2 - \tfrac5{16}x^3 + \cdots$$

Putting $x = -v^2/c^2$ turns every sign positive:

$$K = m_0c^2\left[\left(1 + \frac12\frac{v^2}{c^2} + \frac38\frac{v^4}{c^4} + \frac5{16}\frac{v^6}{c^6} + \cdots\right) - 1\right] = m_0c^2\left(\frac12\frac{v^2}{c^2} + \frac38\frac{v^4}{c^4} + \frac5{16}\frac{v^6}{c^6} + \cdots\right).$$

When $v$ is tiny compared with $c$, the ratio $v^2/c^2$ is tiny, and each later term carries extra factors of it, so they are negligible beside the first. Dropping them,

$$K \approx m_0c^2\left(\frac12\frac{v^2}{c^2}\right) = \tfrac12 m_0v^2.$$

Newtonian kinetic energy is simply the first-degree Taylor approximation of the relativistic one.

> **Figure 7 — Relativistic versus Newtonian kinetic energy.** $K$ is plotted against speed $v$ from $0$ up toward $c$. The upper curve is the relativistic $K = mc^2 - m_0c^2$, which shoots up to infinity as $v \to c$ (a vertical asymptote at $v = c$). The lower curve is the Newtonian parabola $K = \tfrac12 m_0v^2$. For $v$ much smaller than $c$ the two curves are practically identical. (Drawn with $m_0 = 1$ and $c = 1$.)

```plot
{ "title": "Figure 7 — K = mc² − m₀c² vs K = ½m₀v² (m₀ = c = 1)", "width": 460, "height": 320, "xRange": [0, 1.1], "yRange": [0, 3], "xStep": 0.25, "yStep": 1,
  "xLabel": "v", "yLabel": "K",
  "curves": [
    {"fn": "1/sqrt(1 - x*x) - 1", "domain": [0, 0.97], "color": "#c2185b", "width": 2, "label": "K = mc² − m₀c²"},
    {"fn": "x*x/2", "domain": [0, 1.1], "color": "#1f6fb2", "width": 2, "label": "K = ½m₀v²"}
  ],
  "lines": [{"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}],
  "annotations": [
    {"x": 0.45, "y": 1.6, "text": "K = mc² − m₀c²", "color": "#c2185b"},
    {"x": 0.75, "y": 0.15, "text": "K = ½m₀v²", "color": "#1f6fb2"},
    {"x": 1.03, "y": 2.8, "text": "c", "color": "#555"}
  ] }
```

(b) Set $x = -v^2/c^2$ and $f(x) = m_0c^2\left[(1 + x)^{-1/2} - 1\right]$. The Newtonian formula is $T_1$, so the gap between the two is the remainder $R_1(x)$. If $M$ bounds $|f''(x)|$, Taylor's Inequality with $n = 1$, $a = 0$ says

$$|R_1(x)| \le \frac{M}{2!}x^2.$$

Differentiate twice: $f''(x) = \tfrac34 m_0c^2(1 + x)^{-5/2}$. Since $1 + x = 1 - v^2/c^2$ gets smaller as $|v|$ grows, $f''$ is largest at the largest allowed speed, $|v| = 100$ m/s:

$$|f''(x)| = \frac{3m_0c^2}{4(1 - v^2/c^2)^{5/2}} \le \frac{3m_0c^2}{4(1 - 100^2/c^2)^{5/2}} \quad (= M).$$

Now use $c = 3\times10^8$ m/s and $x^2 = v^4/c^4 \le 100^4/c^4$:

$$|R_1(x)| \le \frac12\cdot\frac{3m_0c^2}{4(1 - 100^2/c^2)^{5/2}}\cdot\frac{100^4}{c^4} < (4.17\times10^{-10})\,m_0.$$

(The factor $(1 - 100^2/c^2)^{5/2}$ differs from $1$ by about $10^{-13}$, so effectively the bound is $\tfrac38\cdot 10^8/c^2 \cdot m_0$.) So for $|v| \le 100$ m/s the Newtonian formula is wrong by at most about $(4.2\times10^{-10})\,m_0$ joules, with $m_0$ in kilograms. That is why nobody needs relativity to design a car. ∎

### Optics: Gaussian (first-order) and third-order theory

Taylor polynomials also underpin lens design. Stewart adapts a figure from Eugene Hecht's *Optics* (4th ed., 2002, p. 153).

> **Figure 8 — Refraction at a spherical interface.** A light wave leaves a point source $S$ on the horizontal axis and meets a spherical interface of radius $R$ whose centre $C$ lies on the axis. The ray $SA$ strikes the interface at point $A$, at height $h$ above the axis, and is refracted toward the point $P$ on the axis. Labelled quantities: $\ell_o$ is the length $SA$ and $\ell_i$ the length $AP$; $s_o$ is the distance from $S$ to the vertex $V$ (where the interface crosses the axis) and $s_i$ the distance from $V$ to $P$; $\varphi$ is the angle at $C$ between the axis and the radius $CA$; $\theta_i$, $\theta_r$, $\theta_t$ are the incident, reflected and transmitted angles at $A$; $n_1$ and $n_2$ are the refractive indices of the media on the left and right of the interface. (A physical set-up, described rather than plotted.)

From Fermat's principle (light follows the path of least time), Hecht derives

> **Equation (1).**
> $$\frac{n_1}{\ell_o} + \frac{n_2}{\ell_i} = \frac1R\left(\frac{n_2s_i}{\ell_i} - \frac{n_1s_o}{\ell_o}\right)$$
> where $n_1, n_2$ are the refractive indices and $\ell_o, \ell_i, s_o, s_i, R$ are the distances in Figure 8.

Applying the Law of Cosines to triangles $ACS$ and $ACP$ expresses $\ell_o$ and $\ell_i$ in terms of $\varphi$:

> **Equation (2).**
> $$\ell_o = \sqrt{R^2 + (s_o + R)^2 - 2R(s_o + R)\cos\varphi}, \qquad \ell_i = \sqrt{R^2 + (s_i - R)^2 + 2R(s_i - R)\cos\varphi}$$
> (The second uses $\cos(\pi - \varphi) = -\cos\varphi$, since the angle at $C$ in triangle $ACP$ is $\pi - \varphi$.)

Equation 1 with Equation 2 substituted is unwieldy. In 1841 Gauss simplified it by taking $\cos\varphi \approx 1$ for small $\varphi$, which is the Taylor polynomial of degree 1 (and degree 0) of cosine at $0$. Then $\ell_o \approx s_o$, $\ell_i \approx s_i$, and Equation 1 collapses (Exercise 34(a)) to

> **Equation (3) — Gaussian optics.**
> $$\frac{n_1}{s_o} + \frac{n_2}{s_i} = \frac{n_2 - n_1}{R}$$

This is **Gaussian** or **first-order optics**, still the basic design tool for lenses. It is accurate only for *paraxial* rays, those close to the axis, where $\varphi$ really is small.

For rays striking the interface higher up (larger $h$, hence larger $\varphi$), use the better approximation $\cos\varphi \approx 1 - \tfrac12\varphi^2$, the Taylor polynomial of degree 3 (identical to degree 2, since cosine has no $\varphi^3$ term). Exercise 34(b) asks you to derive the more accurate equation

> **Equation (4) — Third-order optics.**
> $$\frac{n_1}{s_o} + \frac{n_2}{s_i} = \frac{n_2 - n_1}{R} + h^2\left[\frac{n_1}{2s_o}\left(\frac1{s_o} + \frac1R\right)^2 + \frac{n_2}{2s_i}\left(\frac1R - \frac1{s_i}\right)^2\right]$$
> where $h$ is the height at which the ray meets the interface.

The theory built on this is **third-order optics**. The extra $h^2$ term is the mathematical origin of spherical aberration: rays at different heights focus at slightly different points, and lens designers fight that term.

Further physics and engineering applications are in Exercises 32, 33, 35, 36 and 37, and in the Applied Project *Radiation from the Stars* that follows the exercises.

---

*End of Unit 2 of Section 11.11. Unit 3 gives the exercises.*
