# Section 11.11 — Exercises

*Covers pp. 755–757 of the book (PDF pp. 783–785). Full set: Exercises 1–39. Stewart groups them by task (building Taylor polynomials, bounding errors, counting terms, physics applications, theory); I keep his groupings and numbering exactly. The instructions are restated in my own words; the mathematics is Stewart's.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Taylor polynomials and how they converge (Exercises 1–2)

**1.** `[GRAPH]` (a) For $f(x) = \cos x$ centred at $a = 0$, find the Taylor polynomials of every degree up to 6, and graph $f$ together with these polynomials in one window.
(b) Evaluate $f$ and each polynomial at $x = \pi/4$, $\pi/2$ and $\pi$.
(c) Describe how the Taylor polynomials converge to $f(x)$.

**2.** `[GRAPH]` (a) For $f(x) = 1/x$ centred at $a = 1$, find the Taylor polynomials of every degree up to 3, and graph $f$ together with these polynomials in one window.
(b) Evaluate $f$ and each polynomial at $x = 0.9$ and $x = 1.3$.
(c) Describe how the Taylor polynomials converge to $f(x)$.

## Finding $T_n$ and graphing (Exercises 3–12)

**3–10.** `[GRAPH]` Find the Taylor polynomial $T_3(x)$ of $f$ at the given number $a$. Graph $f$ and $T_3$ in the same window.

**3.** $f(x) = 1/x, \quad a = 2$

**4.** $f(x) = x + e^{-x}, \quad a = 0$

**5.** `[HINT]` $f(x) = \cos x, \quad a = \pi/2$

**6.** $f(x) = e^{-x}\sin x, \quad a = 0$

**7.** $f(x) = \arcsin x, \quad a = 0$

**8.** $f(x) = \dfrac{\ln x}{x}, \quad a = 1$

**9.** `[HINT]` $f(x) = xe^{-2x}, \quad a = 0$

**10.** $f(x) = \tan^{-1}x, \quad a = 1$

**11–12.** `[CAS]` With a computer algebra system, find the Taylor polynomials $T_n$ centred at $a$ for $n = 2, 3, 4, 5$, then graph them together with $f$.

**11.** $f(x) = \cot x, \quad a = \pi/4$

**12.** $f(x) = \sqrt[3]{1 + x^2}, \quad a = 0$

## Approximation with an error bound (Exercises 13–22)

**13–22.** (a) Approximate $f$ by its Taylor polynomial of degree $n$ at the number $a$.
(b) Use Taylor's Inequality to bound the error of $f(x) \approx T_n(x)$ for $x$ in the given interval.
(c) `[GRAPH]` Confirm your answer to (b) by graphing $|R_n(x)|$.

**13.** $f(x) = \sqrt{x}, \quad a = 4, \quad n = 2, \quad 4 \le x \le 4.2$

**14.** $f(x) = x^{-2}, \quad a = 1, \quad n = 2, \quad 0.9 \le x \le 1.1$

**15.** $f(x) = x^{2/3}, \quad a = 1, \quad n = 3, \quad 0.8 \le x \le 1.2$

**16.** $f(x) = \sin x, \quad a = \pi/6, \quad n = 4, \quad 0 \le x \le \pi/3$

**17.** $f(x) = \sec x, \quad a = 0, \quad n = 2, \quad -0.2 \le x \le 0.2$

**18.** `[HINT]` $f(x) = \ln(1 + 2x), \quad a = 1, \quad n = 3, \quad 0.5 \le x \le 1.5$

**19.** `[HINT]` $f(x) = e^{x^2}, \quad a = 0, \quad n = 3, \quad 0 \le x \le 0.1$

**20.** $f(x) = x\ln x, \quad a = 1, \quad n = 3, \quad 0.5 \le x \le 1.5$

**21.** $f(x) = x\sin x, \quad a = 0, \quad n = 4, \quad -1 \le x \le 1$

**22.** $f(x) = \sinh 2x, \quad a = 0, \quad n = 5, \quad -1 \le x \le 1$

## Numerical estimates and how many terms (Exercises 23–26)

**23.** Using what you found in Exercise 5, estimate $\cos 80^\circ$ to five decimal places.

**24.** Using what you found in Exercise 16, estimate $\sin 38^\circ$ to five decimal places.

**25.** `[HINT]` With Taylor's Inequality, decide how many terms of the Maclaurin series for $e^x$ are needed to estimate $e^{0.1}$ within $0.00001$.

**26.** How many terms of the Maclaurin series for $\ln(1 + x)$ are needed to estimate $\ln 1.4$ within $0.001$?

## Where is an approximation good enough? (Exercises 27–29)

**27–29.** `[GRAPH]` Using either the Alternating Series Estimation Theorem or Taylor's Inequality, estimate the set of $x$ on which the approximation is accurate to within the stated error. Then check graphically.

**27.** $\sin x \approx x - \dfrac{x^3}{6} \qquad (|\text{error}| < 0.01)$

**28.** $\cos x \approx 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24} \qquad (|\text{error}| < 0.005)$

**29.** $\arctan x \approx x - \dfrac{x^3}{3} + \dfrac{x^5}{5} \qquad (|\text{error}| < 0.05)$

## Applications (Exercises 30–37)

**30.** Suppose that
$$f^{(n)}(4) = \frac{(-1)^n\,n!}{3^n(n + 1)}$$
and that the Taylor series of $f$ centred at $4$ converges to $f(x)$ for every $x$ in its interval of convergence. Show that the fifth-degree Taylor polynomial approximates $f(5)$ with error less than $0.0002$.

**31.** `[HINT]` At a certain instant a car has speed $20$ m/s and acceleration $2$ m/s². Estimate with a second-degree Taylor polynomial how far it travels in the following second. Would the same polynomial give a sensible estimate of the distance covered in the following minute?

**32.** The resistivity $\rho$ of a conducting wire (the reciprocal of its conductivity, measured in ohm-metres, $\Omega$-m) depends on the temperature $t$ (in °C) through
$$\rho(t) = \rho_{20}\,e^{\alpha(t - 20)},$$
where $\alpha$ is the temperature coefficient and $\rho_{20}$ is the resistivity at $20$°C; both are tabulated for many metals. Except at very low temperatures $\rho$ is close to linear in $t$, so in practice $\rho(t)$ is replaced by its first- or second-degree Taylor polynomial at $t = 20$.
(a) Write down these linear and quadratic approximations.
(b) `[GRAPH]` For copper, $\alpha = 0.0039/$°C and $\rho_{20} = 1.7\times10^{-8}\ \Omega$-m. Graph copper's resistivity together with both approximations for $-250$°C $\le t \le 1000$°C.
(c) `[GRAPH]` For which $t$ is the linear approximation within one percent of the exponential formula?

**33.** `[HINT]` An electric dipole is a pair of charges $q$ and $-q$ of equal size and opposite sign, a distance $d$ apart. At the point $P$ in the figure the electric field is
$$E = \frac{q}{D^2} - \frac{q}{(D + d)^2}.$$
Expand $E$ as a series in powers of $d/D$ and show that, when $P$ is far from the dipole, $E$ is roughly proportional to $1/D^3$.

> **Figure — the dipole of Exercise 33.** A horizontal line carries, from left to right, the point $P$, then the charge $q$ at distance $D$ from $P$, then the charge $-q$ a further distance $d$ beyond it.

```plot
{ "title": "Exercise 33 — P, q and −q on a line", "width": 460, "height": 140, "xRange": [-0.5, 6.5], "yRange": [-1, 1], "xStep": 10, "yStep": 10,
  "lines": [{"type": "horizontal", "y": 0, "color": "#555"}],
  "points": [{"x": 0, "y": 0, "label": "P"}, {"x": 4.5, "y": 0, "label": "q"}, {"x": 6, "y": 0, "label": "−q"}],
  "arrows": [{"from": [0, -0.5], "to": [4.5, -0.5], "color": "#1f6fb2", "label": "D"}, {"from": [4.5, -0.5], "to": [6, -0.5], "color": "#b04a2f", "label": "d"}] }
```

**34.** (a) Starting from Equation 1, derive Equation 3 of Gaussian optics by replacing $\cos\varphi$ in Equation 2 with its first-degree Taylor polynomial.
(b) Show that replacing $\cos\varphi$ in Equation 2 with its third-degree Taylor polynomial turns Equation 1 into Equation 4 of third-order optics. [Stewart's hint: use the first two terms of the binomial series for $\ell_o^{-1}$ and $\ell_i^{-1}$, and use $\varphi \approx \sin\varphi$.]

**35.** A water wave of length $L$ travelling with velocity $v$ across water of depth $d$ (see the figure) satisfies
$$v^2 = \frac{gL}{2\pi}\tanh\frac{2\pi d}{L}.$$
(a) For deep water, show that $v \approx \sqrt{gL/(2\pi)}$.
(b) For shallow water, use the Maclaurin series of $\tanh$ to show $v \approx \sqrt{gd}$. (So in shallow water a wave's speed hardly depends on its length.)
(c) With the Alternating Series Estimation Theorem, show that when $L > 10d$ the estimate $v^2 \approx gd$ is accurate to within $0.014gL$.

> **Figure — the water wave of Exercise 35.** A body of water with a flat bottom; the surface is a gentle wave. The depth $d$ is marked vertically from the bottom to the surface, and the wavelength $L$ is marked horizontally between successive crests.

```plot
{ "title": "Exercise 35 — wave of length L on water of depth d", "width": 460, "height": 200, "xRange": [0, 4], "yRange": [-0.2, 1.4], "xStep": 10, "yStep": 10,
  "fills": [{"fn": "1 + 0.08*cos(2*PI*(x - 0.5)/1.6)", "domain": [0, 4], "color": "#5b8fd1", "opacity": 0.3}],
  "curves": [{"fn": "1 + 0.08*cos(2*PI*(x - 0.5)/1.6)", "color": "#1f6fb2", "width": 2}],
  "lines": [{"type": "horizontal", "y": 0, "color": "#333"}],
  "arrows": [{"from": [0.3, 0], "to": [0.3, 1.0], "color": "#b04a2f", "label": "d"}, {"from": [2.1, 1.22], "to": [3.7, 1.22], "color": "#2e7d32", "label": "L"}] }
```

**36.** A pendulum of length $L$ swinging out to a maximum angle $\theta_0$ from the vertical has period
$$T = 4\sqrt{\frac{L}{g}}\int_0^{\pi/2}\frac{dx}{\sqrt{1 - k^2\sin^2x}},$$
where $k = \sin\left(\tfrac12\theta_0\right)$ and $g$ is the acceleration due to gravity. (Exercise 40 of Section 7.7 approximated this integral by Simpson's Rule.)
(a) Expand the integrand as a binomial series and use Exercise 46 of Section 7.1 to show that
$$T = 2\pi\sqrt{\frac{L}{g}}\left[1 + \frac{1^2}{2^2}k^2 + \frac{1^2\,3^2}{2^2\,4^2}k^4 + \frac{1^2\,3^2\,5^2}{2^2\,4^2\,6^2}k^6 + \cdots\right].$$
When $\theta_0$ is not too large, people often keep only the first term, $T \approx 2\pi\sqrt{L/g}$. Keeping two terms is better:
$$T \approx 2\pi\sqrt{\frac{L}{g}}\left(1 + \tfrac14k^2\right).$$
(b) Every coefficient after the first is at most $\tfrac14$. Use this to compare the series with a geometric series and show that
$$2\pi\sqrt{\frac{L}{g}}\left(1 + \tfrac14k^2\right) \le T \le 2\pi\sqrt{\frac{L}{g}}\,\frac{4 - 3k^2}{4 - 4k^2}.$$
(c) Use these inequalities to estimate the period of a pendulum with $L = 1$ metre and $\theta_0 = 10^\circ$. How does the result compare with $T \approx 2\pi\sqrt{L/g}$? What happens when $\theta_0 = 42^\circ$?

**37.** When a surveyor measures elevation differences while planning a highway across a desert, the earth's curvature has to be corrected for.
(a) With $R$ the radius of the earth and $L$ the length of the highway, show that the correction is
$$C = R\sec(L/R) - R.$$
(b) Show with a Taylor polynomial that
$$C \approx \frac{L^2}{2R} + \frac{5L^4}{24R^3}.$$
(c) For a highway $100$ km long, compare the corrections from (a) and (b). (Use $6370$ km for the earth's radius.)

> **Figure — the highway of Exercise 37.** A sector of the earth: two radii of length $R$ from the centre, one vertical and one tilted by the angle $L/R$. The highway is the arc of length $L$ along the surface between them. A horizontal line tangent to the earth at the top of the vertical radius (a right-angle mark there) meets the extended tilted radius; the stretch of that radius between the surface and the tangent line is the correction $C$.

```plot
{ "title": "Exercise 37 — the correction C (R = 1, L/R = 0.6)", "width": 400, "height": 360, "xRange": [-0.4, 1.0], "yRange": [-0.2, 1.25], "xStep": 10, "yStep": 10,
  "curves": [
    {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0.8, 2.0], "color": "#c9a46b", "width": 1.5},
    {"param": {"x": "sin(t)", "y": "cos(t)"}, "t": [0, 0.6], "color": "#b04a2f", "width": 3, "label": "L"},
    {"data": [[0, 0], [0, 1]], "mode": "line", "color": "#555"},
    {"data": [[0, 0], [0.6841, 1]], "mode": "line", "color": "#555"},
    {"data": [[0, 1], [0.75, 1]], "mode": "line", "color": "#1f6fb2", "width": 2},
    {"data": [[0.5646, 0.8253], [0.6841, 1]], "mode": "line", "color": "#2e7d32", "width": 3}
  ],
  "annotations": [
    {"x": -0.08, "y": 0.5, "text": "R", "color": "#555"},
    {"x": 0.36, "y": 0.42, "text": "R", "color": "#555"},
    {"x": 0.28, "y": 1.08, "text": "L", "color": "#b04a2f"},
    {"x": 0.72, "y": 0.88, "text": "C", "color": "#2e7d32"}
  ] }
```

## Theory (Exercises 38–39)

**38.** Prove that $T_n$ and $f$ have the same derivatives at $a$ up to and including order $n$.

**39.** Newton's method (Section 4.8) approximates a root $r$ of $f(x) = 0$: from a first guess $x_1$ it produces $x_2, x_3, \dots$ by
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
Apply Taylor's Inequality with $n = 1$, $a = x_n$ and $x = r$ to show the following. If $f''(x)$ exists on an interval $I$ containing $r$, $x_n$ and $x_{n+1}$, and $|f''(x)| \le M$ and $|f'(x)| \ge K$ for every $x \in I$, then
$$|x_{n+1} - r| \le \frac{M}{2K}|x_n - r|^2.$$
[Interpretation: if $x_n$ is correct to $d$ decimal places, $x_{n+1}$ is correct to roughly $2d$. Precisely, an error of at most $10^{-m}$ at step $n$ becomes an error of at most $(M/(2K))10^{-2m}$ at step $n + 1$. This is the "quadratic convergence" of Newton's method.]

---

## Applied Project — Radiation from the Stars (begins p. 757)

Right after the exercises Stewart sets an applied project on blackbody radiation (its later problems continue on p. 758, outside this unit's range). The story: a *blackbody* absorbs all radiation falling on it; the Rayleigh–Jeans Law models the energy density at wavelength $\lambda$ as
$$f(\lambda) = \frac{8\pi kT}{\lambda^4},$$
with $\lambda$ the wavelength in metres, $T$ the temperature in kelvins and $k$ Boltzmann's constant. It matches experiment for long wavelengths but predicts $f(\lambda) \to \infty$ as $\lambda \to 0^+$, whereas measurements show $f(\lambda) \to 0$: the "ultraviolet catastrophe". Planck's Law (1900) replaces it with
$$f(\lambda) = \frac{8\pi hc\lambda^{-5}}{e^{hc/(\lambda kT)} - 1},$$
where $h = 6.6262\times10^{-34}$ J·s is Planck's constant, $c = 2.997925\times10^8$ m/s is the speed of light, and $k = 1.3807\times10^{-23}$ J/K is Boltzmann's constant.

**Project problem 1.** Using l'Hospital's Rule, show that Planck's Law satisfies $\displaystyle\lim_{\lambda\to0^+}f(\lambda) = 0$ and $\displaystyle\lim_{\lambda\to\infty}f(\lambda) = 0$, so it models short wavelengths better than the Rayleigh–Jeans Law does.

*Where Taylor polynomials come in (the later problems):* for large $\lambda$ the exponent $hc/(\lambda kT)$ is small, and replacing $e^u - 1$ by its first-degree Taylor polynomial $u$ turns Planck's Law back into the Rayleigh–Jeans Law. The old law is the first-order approximation of the new one, exactly like Newtonian kinetic energy in Example 3.

---

## Study guide

**Must-do:**
- **13, 16, 18, 19** — the full Taylor's-Inequality routine: one derivative past the degree, bound it on the interval (find where it peaks), bound $|x - a|$, plug in. Exercise 16 then feeds **24**, and Exercise 5 feeds **23**: practice the "convert degrees to radians first" step.
- **25, 26** — turning "accurate to within $\varepsilon$" into a number of terms. Exercise 26 is alternating, so compare the alternating-series bound with Taylor's Inequality.
- **27–29** — solving an error inequality for $x$, as in Example 2(b).
- **38** — short proof, but it is the reason Taylor polynomials are the "right" polynomials.
- **39** — the cleanest explanation you will ever see of why Newton's method doubles correct digits each step.

**Applications worth one careful attempt:** 31 (second-order Taylor in time is just $s_0 + v_0t + \tfrac12at^2$), 33 (dipole fields fall like $1/D^3$, a standard first-order expansion), 35 and 37 (deep/shallow limits and small-angle corrections). Exercise 36 is longer but beautifully combines binomial series, a Wallis-type integral and a geometric-series bound.

**Common traps:** using degrees in trig series; taking $M$ at the wrong endpoint; forgetting that for sine and cosine $T_{2k-1} = T_{2k}$ (or $T_{2k} = T_{2k+1}$), which lets you use a higher-order remainder for free.
