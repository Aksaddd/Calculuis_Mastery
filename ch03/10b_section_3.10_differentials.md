# Section 3.10 — Linear Approximations and Differentials (Part B): Differentials, $\Delta y$ versus $dy$, and Error Estimation

*Covers pp. 250–251 of the book (PDF pp. 278–279), from the heading "Differentials" to the end of the section text (just before the Section 3.10 exercises). The definition of the differentials $dx$ and $dy$ (Equation 3) with its margin note, the geometry of $\Delta y$ and $dy$ (Figure 5), Example 3 with Figure 6, the linear approximation rewritten in differential notation, Example 4 on measurement error, and the Note on relative and percentage error.*

---

## Differentials

The ideas behind linear approximations are sometimes formulated in the terminology and notation of *differentials*. If $y = f(x)$, where $f$ is a differentiable function, then the **differential** $dx$ is an independent variable; that is, $dx$ can be given the value of any real number. The **differential** $dy$ is then defined in terms of $dx$ by the equation

> **Equation 3 — Definition of the differential $dy$.**
> $$dy = f'(x)\,dx$$

Here $x$ is a point in the domain of $f$, $dx$ is an arbitrary real number (think of it as a proposed change in $x$), $f'(x)$ is the derivative at $x$, and $dy$ is the resulting number: the change in $y$ that the *tangent line* predicts.

So $dy$ is a dependent variable; it depends on the values of $x$ and $dx$. If $dx$ is given a specific value and $x$ is taken to be some specific number in the domain of $f$, then the numerical value of $dy$ is determined.

> **Note (margin).** If $dx \neq 0$, we can divide both sides of Equation 3 by $dx$ to obtain
> $$\frac{dy}{dx} = f'(x)$$
> We have seen similar equations before, but now the left side can genuinely be interpreted as a ratio of differentials.

**What changed, and what did not.** Since Section 2.8, $\frac{dy}{dx}$ has been a single indivisible symbol for the derivative; Stewart warned that it was "not a ratio." Equation 3 now *defines* two numbers $dx$ and $dy$ whose ratio really is $f'(x)$. Nothing new is being claimed about limits: $dy$ is simply defined so that the ratio works. The payoff is notational. Manipulations such as "multiply both sides by $dx$" in the Chain Rule ($\frac{dy}{dx} = \frac{dy}{du}\frac{du}{dx}$), in substitution for integrals (Section 5.5: $du = g'(x)\,dx$) and in separable differential equations (Section 9.3) become honest algebra with differentials.

---

### The geometric meaning of $dy$ and $\Delta y$

The geometric meaning of differentials is shown in Figure 5. Let $P(x, f(x))$ and $Q(x + \Delta x, f(x + \Delta x))$ be points on the graph of $f$ and let $dx = \Delta x$. The corresponding change in $y$ is

$$\Delta y = f(x + \Delta x) - f(x)$$

The slope of the tangent line $PR$ is the derivative $f'(x)$. Thus the directed distance from $S$ to $R$ is $f'(x)\,dx = dy$. Therefore $dy$ represents the amount that the tangent line rises or falls (the change in the linearization), whereas $\Delta y$ represents the amount that the curve $y = f(x)$ rises or falls when $x$ changes by an amount $dx$.

> **Figure 5 — $dx$, $dy$ and $\Delta y$.** Axes with origin $0$; the $x$-axis has ticks at $x$ and $x + \Delta x$. A blue curve labelled $y = f(x)$ rises and bends downward (concave down). A magenta tangent line touches it at $P$ above $x$. From $P$ a dashed horizontal segment runs right to the point $S$ directly below $Q$ and $R$; it is labelled $dx = \Delta x$. Above $S$, vertically over $x + \Delta x$, sit $Q$ on the curve and $R$ on the tangent line ($R$ higher than $Q$). Two vertical brackets measure from the level of $S$: the shorter one, up to $Q$, is labelled $\Delta y$; the longer one, up to $R$, is labelled $dy$.

```plot
{
  "title": "Figure 5 — dy (rise of the tangent) versus Δy (rise of the curve)",
  "width": 500, "height": 340,
  "xRange": [0, 3.2], "yRange": [0, 4],
  "xStep": 0.5, "yStep": 1,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "2*sqrt(x)", "domain": [0.05, 3.2], "color": "#1f9bd1", "width": 2.4, "label": "y = f(x)"},
    {"fn": "x + 1", "domain": [0.2, 2.9], "color": "#c2185b", "width": 2, "label": "tangent PR"}
  ],
  "lines": [
    {"from": [1, 2], "to": [2.5, 2], "color": "#555", "dash": "4 4"},
    {"type": "vertical", "x": 1, "yRange": [0, 2], "color": "#999", "dash": "3 4"},
    {"type": "vertical", "x": 2.5, "yRange": [0, 2], "color": "#999", "dash": "3 4"},
    {"from": [2.5, 2], "to": [2.5, 3.5], "color": "#c2185b", "width": 1.5}
  ],
  "arrows": [
    {"from": [2.65, 2], "to": [2.65, 3.5], "color": "#c2185b", "label": "dy"},
    {"from": [2.4, 2], "to": [2.4, 3.162], "color": "#1f9bd1", "label": "Δy", "labelDx": -30}
  ],
  "points": [
    {"x": 1, "y": 2, "style": "filled", "color": "#1f2430", "label": "P", "labelDx": -16, "labelDy": -8},
    {"x": 2.5, "y": 3.162, "style": "filled", "color": "#1f2430", "label": "Q", "labelDx": -18, "labelDy": -6},
    {"x": 2.5, "y": 3.5, "style": "filled", "color": "#1f2430", "label": "R", "labelDx": 6, "labelDy": -8},
    {"x": 2.5, "y": 2, "style": "filled", "color": "#1f2430", "label": "S", "labelDx": 6, "labelDy": 14}
  ],
  "annotations": [
    {"x": 1.5, "y": 1.75, "text": "dx = Δx", "color": "#555"},
    {"x": 0.95, "y": 0.15, "text": "x", "color": "#555"},
    {"x": 2.3, "y": 0.15, "text": "x + Δx", "color": "#555"}
  ],
  "caption": "Illustrative f(x) = 2√x with x = 1, Δx = 1.5: dy = 1.5 overshoots Δy ≈ 1.16 because f is concave down."
}
```

**Summary in one line each.**
- $\Delta x = dx$: the step in $x$ (the same number under two names).
- $\Delta y = f(x + dx) - f(x)$: the **actual** change, along the curve.
- $dy = f'(x)\,dx$: the **predicted** change, along the tangent line.
- $\Delta y - dy$: the error of the linear approximation; it is the vertical gap $QR$, and for small $dx$ it is roughly $\frac{1}{2}f''(x)(dx)^2$, which is tiny compared with $dx$ itself.

So the statement "$\Delta y \approx dy$" is the linear approximation (1) again, written in terms of changes instead of values.

---

### Example 3 — Comparing $\Delta y$ and $dy$ for a cubic

Compare the values of $\Delta y$ and $dy$ if $y = f(x) = x^3 + x^2 - 2x + 1$ and $x$ changes (a) from 2 to 2.05 and (b) from 2 to 2.01.

***Solution.***

**(a)** We have

$$f(2) = 2^3 + 2^2 - 2(2) + 1 = 8 + 4 - 4 + 1 = 9$$

$$f(2.05) = (2.05)^3 + (2.05)^2 - 2(2.05) + 1 = 8.615125 + 4.2025 - 4.1 + 1 = 9.717625$$

$$\Delta y = f(2.05) - f(2) = 0.717625$$

In general,

$$dy = f'(x)\,dx = (3x^2 + 2x - 2)\,dx$$

When $x = 2$ and $dx = \Delta x = 0.05$, this becomes

$$dy = [3(2)^2 + 2(2) - 2]0.05 = (12 + 4 - 2)(0.05) = 14(0.05) = 0.7$$

**(b)**

$$f(2.01) = (2.01)^3 + (2.01)^2 - 2(2.01) + 1 = 8.120601 + 4.0401 - 4.02 + 1 = 9.140701$$

$$\Delta y = f(2.01) - f(2) = 0.140701$$

When $dx = \Delta x = 0.01$,

$$dy = [3(2)^2 + 2(2) - 2]0.01 = 14(0.01) = 0.14$$ ∎

> **Figure 6 — $dy$ and $\Delta y$ for $y = x^3 + x^2 - 2x + 1$ at $a = 2$.** (Margin note: "Figure 6 shows the function in Example 3 and a comparison of $dy$ and $\Delta y$ when $a = 2$. The viewing rectangle is $[1.8, 2.5]$ by $[6, 18]$.") A blue curve labelled $y = x^3 + x^2 - 2x + 1$ rises and bends upward; a magenta tangent line touches it at the marked point $(2, 9)$. A short horizontal segment runs right from $(2, 9)$; at its end two vertical segments rise side by side, the shorter one labelled $dy$ (up to the tangent line) and the taller one labelled $\Delta y$ (up to the curve).

```plot
{
  "title": "Figure 6 — y = x³ + x² − 2x + 1 and its tangent at (2, 9)",
  "width": 480, "height": 320,
  "xRange": [1.8, 2.5], "yRange": [6, 18],
  "xStep": 0.1, "yStep": 2,
  "xLabel": "x", "yLabel": "y",
  "curves": [
    {"fn": "x^3 + x^2 - 2*x + 1", "color": "#1f9bd1", "width": 2.4, "label": "y = x³ + x² − 2x + 1"},
    {"fn": "9 + 14*(x - 2)", "color": "#c2185b", "width": 2, "label": "tangent y = 14x − 19"}
  ],
  "lines": [
    {"from": [2, 9], "to": [2.3, 9], "color": "#555", "dash": "4 4"}
  ],
  "arrows": [
    {"from": [2.29, 9], "to": [2.29, 13.2], "color": "#c2185b", "label": "dy", "labelDx": -26},
    {"from": [2.31, 9], "to": [2.31, 13.857], "color": "#1f9bd1", "label": "Δy", "labelDx": 6}
  ],
  "points": [
    {"x": 2, "y": 9, "style": "filled", "color": "#1f2430", "label": "(2, 9)", "labelDx": -10, "labelDy": 16}
  ],
  "caption": "Drawn with dx = 0.3 for visibility: dy = 4.2 while Δy ≈ 4.857 (the curve is concave up)."
}
```

**What the numbers say.**

| $dx$ | $\Delta y$ | $dy$ | error $\Delta y - dy$ | relative error $(\Delta y - dy)/\Delta y$ |
|:---:|:---:|:---:|:---:|:---:|
| 0.05 | 0.717625 | 0.7 | 0.017625 | about 2.5% |
| 0.01 | 0.140701 | 0.14 | 0.000701 | about 0.5% |

Shrinking $dx$ by a factor of 5 shrinks the error by a factor of about 25: quadratic again. In fact, here we can see the error exactly. Expanding $f(2 + h)$ for a cubic gives

$$\Delta y = f(2 + h) - f(2) = 14h + 7h^2 + h^3$$

(here $h = dx$), so $dy = 14h$ is precisely the first-order part, and the error $7h^2 + h^3$ is the leftover. With $h = 0.05$: $7(0.0025) + 0.000125 = 0.017625$. With $h = 0.01$: $0.0007 + 0.000001 = 0.000701$. The coefficient $7$ is $\frac{1}{2}f''(2) = \frac{1}{2}(6\cdot 2 + 2)$, exactly the curvature term promised in Part A. And $\Delta y > dy$ in both cases because $f''(2) = 14 > 0$: concave up, curve above tangent.

Notice that the approximation $\Delta y \approx dy$ becomes better as $\Delta x$ becomes smaller in Example 3. Notice also that $dy$ was easier to compute than $\Delta y$. For more complicated functions it may be impossible to compute $\Delta y$ exactly. In such cases the approximation by differentials is especially useful.

---

### The linear approximation in differential notation

In the notation of differentials, the linear approximation (1) can be written as

$$f(a + dx) \approx f(a) + dy$$

(take $x = a + dx$ in Equation 1, so that $x - a = dx$ and $f'(a)(x - a) = dy$). For instance, for the function $f(x) = \sqrt{x + 3}$ in Example 1, we have

$$dy = f'(x)\,dx = \frac{dx}{2\sqrt{x + 3}}$$

If $a = 1$ and $dx = \Delta x = 0.05$, then

$$dy = \frac{0.05}{2\sqrt{1 + 3}} = \frac{0.05}{4} = 0.0125$$

and

$$\sqrt{4.05} = f(1.05) \approx f(1) + dy = 2 + 0.0125 = 2.0125$$

just as we found in Example 1.

**Two notations, one idea.** "Linearization" emphasizes the *function* $L(x)$ you can evaluate at many points; "differentials" emphasize the *change* $dy$ produced by a single step $dx$. Use whichever matches the question: "estimate $\sqrt{4.05}$" reads naturally either way, while "how much error does a measurement error cause?" is a question about changes, so it is phrased with differentials, as in the next example.

Our final example illustrates the use of differentials in estimating the errors that occur because of approximate measurements.

---

### Example 4 — Error in the volume of a sphere from an error in its radius

The radius of a sphere was measured and found to be 21 cm with a possible error in measurement of at most 0.05 cm. What is the maximum error in using this value of the radius to compute the volume of the sphere?

***Solution.*** If the radius of the sphere is $r$, then its volume is $V = \frac{4}{3}\pi r^3$. If the error in the measured value of $r$ is denoted by $dr = \Delta r$, then the corresponding error in the calculated value of $V$ is $\Delta V$, which can be approximated by the differential

$$dV = 4\pi r^2\,dr$$

(Equation 3 with $V$ in place of $y$ and $r$ in place of $x$: $\frac{dV}{dr} = \frac{4}{3}\pi\cdot 3r^2 = 4\pi r^2$.) When $r = 21$ and $dr = 0.05$, this becomes

$$dV = 4\pi(21)^2(0.05) = 4\pi(441)(0.05) = 88.2\pi \approx 277$$

The maximum error in the calculated volume is about $277\ \text{cm}^3$. ∎

**Interpreting the setup.** The *true* radius is unknown; we only know it lies within $0.05$ cm of $21$, so $|dr| \le 0.05$. Because $dV$ is proportional to $dr$, the largest possible $|dV|$ occurs at the largest $|dr|$. The answer "about 277" is itself an approximation: the exact worst case is $\frac{4}{3}\pi(21.05^3 - 21^3) \approx 277.8\ \text{cm}^3$, so the differential is off by about 0.3%, irrelevant for an error estimate.

**A geometric reading.** $4\pi r^2$ is the surface area of the sphere, so $dV = (\text{surface area}) \times (\text{thickness } dr)$: a small error in the radius adds or removes a thin shell of paint over the whole surface. Exercise 36 (paint on a dome) and Exercise 37 (a thin cylindrical shell) use exactly this picture.

> **Note — Relative error.** Although the possible error in Example 4 may appear to be rather large, a better picture of the error is given by the **relative error**, which is computed by dividing the error by the total volume:
> $$\frac{\Delta V}{V} \approx \frac{dV}{V} = \frac{4\pi r^2\,dr}{\frac{4}{3}\pi r^3} = 3\,\frac{dr}{r}$$
> Thus the relative error in the volume is about three times the relative error in the radius. In Example 4 the relative error in the radius is approximately $dr/r = 0.05/21 \approx 0.0024$ and it produces a relative error of about 0.007 in the volume. The errors could also be expressed as **percentage errors** of 0.24% in the radius and 0.7% in the volume.

Here $\Delta V/V$ is the true relative error in the volume, $dV/V$ its differential approximation, and $dr/r$ the relative error in the radius. The arithmetic: $3 \times 0.00238 = 0.00714 \approx 0.007$, and indeed $277/\left(\tfrac{4}{3}\pi\cdot 21^3\right) = 277/38{,}792 \approx 0.0071$.

**The power rule for relative errors.** The factor 3 is the exponent in $V = \frac{4}{3}\pi r^3$. In general, if $y = Cx^n$ (with $C$ a constant and $n$ any real exponent), then

$$\frac{dy}{y} = \frac{nCx^{n-1}\,dx}{Cx^n} = n\,\frac{dx}{x}$$

so **relative errors multiply by the exponent**, and the constant $C$ drops out. Area $\propto r^2$ doubles the relative error (Exercise 34), volume $\propto r^3$ triples it, Poiseuille's flux $\propto R^4$ quadruples it (Exercise 40), and $I = V/R \propto R^{-1}$ keeps its size and flips its sign (Exercise 39). This is the same computation as $d(\ln y) = n\,d(\ln x)$: logarithmic differentiation (Section 3.6) in error form.

**Connections.**
- **Error propagation in the lab.** Experimental scientists propagate measurement uncertainty exactly this way. With several measured inputs the differential becomes $dz = \frac{\partial z}{\partial x}dx + \frac{\partial z}{\partial y}dy$, the total differential of Section 14.4.
- **Elasticity in economics.** The ratio $\frac{dy/y}{dx/x}$ (percentage change out per percentage change in) is called the *elasticity* of $y$ with respect to $x$. For $y = Cx^n$ it is the constant $n$, which is why power laws are called constant-elasticity models.
- **Finance.** For small moves, percentage changes are log changes: $\frac{dP}{P} = d(\ln P)$. Quoting portfolio returns, volatility and risk in relative terms is the Note on relative error applied to prices.

---

*End of Unit 2 of Section 3.10. Unit 3 gives all the Section 3.10 exercises (1–44) and the Laboratory Project "Taylor Polynomials."*
