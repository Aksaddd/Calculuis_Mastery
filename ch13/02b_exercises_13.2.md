# Section 13.2 — Exercises

*Covers pp. 828–829 of the book (PDF pp. 856–857). Full set: Exercises 1–51. Stewart groups them by task; I preserve his groupings and numbering exactly. The instructions below are summarized in my own words; the functions, points and numbers are the book's.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Secant and tangent vectors from a picture (Exercises 1–2)

**1.** `[HINT]` A curve $C$ is traced by a vector function $\mathbf r(t)$, as in the figure.
(a) Draw the difference vectors $\mathbf r(4.5) - \mathbf r(4)$ and $\mathbf r(4.2) - \mathbf r(4)$.
(b) Draw the scaled vectors $\dfrac{\mathbf r(4.5) - \mathbf r(4)}{0.5}$ and $\dfrac{\mathbf r(4.2) - \mathbf r(4)}{0.2}$.
(c) Give expressions for $\mathbf r'(4)$ and for the unit tangent vector $\mathbf T(4)$.
(d) Draw $\mathbf T(4)$.

> **Figure — Exercise 1.** In the first quadrant, a curve $C$ leaves the origin heading right, dips slightly below the $x$-axis, then bends up and back to the left, passing through $P$ (near $(1.2, 0.5)$), $Q$ (near $(1.3, 1.0)$) and $R$ (near $(1.0, 1.6)$). Position vectors are drawn from the origin: $\mathbf r(4)$ to $P$, $\mathbf r(4.2)$ to $Q$, $\mathbf r(4.5)$ to $R$. Tick marks show $1$ on each axis. Coordinates are read approximately from the book's figure.

```plot
{ "title": "Exercise 1 — the curve C with r(4), r(4.2), r(4.5)", "width": 380, "height": 420,
  "xRange": [-0.2, 1.8], "yRange": [-0.3, 2], "xStep": 0.5, "yStep": 0.5,
  "curves": [{"data": [[0,0],[0.3,-0.08],[0.6,-0.08],[0.9,0.08],[1.1,0.3],[1.18,0.49],[1.27,0.8],[1.29,1.0],[1.22,1.3],[1.01,1.62],[0.85,1.78]], "mode": "line", "color": "#c2185b", "label": "C", "arrow": true}],
  "arrows": [
    {"from": [0, 0], "to": [1.18, 0.49], "color": "#1f9bd1", "label": "r(4)"},
    {"from": [0, 0], "to": [1.29, 1.0], "color": "#1f9bd1", "label": "r(4.2)"},
    {"from": [0, 0], "to": [1.01, 1.62], "color": "#1f9bd1", "label": "r(4.5)"}
  ],
  "points": [{"x": 1.18, "y": 0.49, "label": "P"}, {"x": 1.29, "y": 1.0, "label": "Q"}, {"x": 1.01, "y": 1.62, "label": "R"}] }
```

**2.** (a) Make a large sketch of the curve $\mathbf r(t) = \langle t^2, t\rangle$, $0 \le t \le 2$, and draw $\mathbf r(1)$, $\mathbf r(1.1)$ and $\mathbf r(1.1) - \mathbf r(1)$.
(b) Draw $\mathbf r'(1)$ starting at $(1, 1)$ and compare it with $\dfrac{\mathbf r(1.1) - \mathbf r(1)}{0.1}$. Why are these two vectors so close in length and direction?

## Plane curves: sketch, differentiate, draw vectors (Exercises 3–8)

**3–8.** (a) Sketch the plane curve given by the vector equation. (b) Find $\mathbf r'(t)$. (c) At the given value of $t$, sketch the position vector $\mathbf r(t)$ and the tangent vector $\mathbf r'(t)$.

**3.** `[HINT]` $\mathbf r(t) = \langle t - 2,\ t^2 + 1\rangle$, $\quad t = -1$

**4.** $\mathbf r(t) = \langle 1 + t,\ \sqrt t\rangle$, $\quad t = 1$

**5.** $\mathbf r(t) = \sin t\,\mathbf i + 2\cos t\,\mathbf j$, $\quad t = \pi/4$

**6.** $\mathbf r(t) = e^t\,\mathbf i + e^{-t}\,\mathbf j$, $\quad t = 0$

**7.** $\mathbf r(t) = e^t\,\mathbf i + e^{3t}\,\mathbf j$, $\quad t = 0$

**8.** $\mathbf r(t) = (1 + \cos t)\,\mathbf i + (2 + \sin t)\,\mathbf j$, $\quad t = \pi/6$

## Derivatives (Exercises 9–16)

**9–16.** Differentiate the vector function.

**9.** $\mathbf r(t) = \langle t\sin t,\ t^2,\ t\cos 2t\rangle$

**10.** $\mathbf r(t) = \langle \tan t,\ \sec t,\ 1/t^2\rangle$

**11.** $\mathbf r(t) = \mathbf i - \mathbf j + e^{4t}\,\mathbf k$

**12.** $\mathbf r(t) = \sin^{-1} t\,\mathbf i + \sqrt{1 - t^2}\,\mathbf j + \mathbf k$

**13.** $\mathbf r(t) = e^{t^2}\,\mathbf i - \mathbf j + \ln(1 + 3t)\,\mathbf k$

**14.** $\mathbf r(t) = at\cos 3t\,\mathbf i + b\sin^3 t\,\mathbf j + c\cos^3 t\,\mathbf k$

**15.** `[HINT]` $\mathbf r(t) = \mathbf a + t\,\mathbf b + t^2\,\mathbf c$

**16.** $\mathbf r(t) = t\,\mathbf a \times (\mathbf b + t\,\mathbf c)$

## Unit tangent vectors (Exercises 17–22)

**17–20.** Find the unit tangent vector $\mathbf T(t)$ at the given parameter value.

**17.** $\mathbf r(t) = \langle t e^{-t},\ 2\arctan t,\ 2e^t\rangle$, $\quad t = 0$

**18.** $\mathbf r(t) = 4\sqrt t\,\mathbf i + t^2\,\mathbf j + t\,\mathbf k$, $\quad t = 1$

**19.** `[HINT]` $\mathbf r(t) = \cos t\,\mathbf i + 3t\,\mathbf j + 2\sin 2t\,\mathbf k$, $\quad t = 0$

**20.** $\mathbf r(t) = 2\sin t\,\mathbf i + 2\cos t\,\mathbf j + \tan t\,\mathbf k$, $\quad t = \pi/4$

**21.** For $\mathbf r(t) = \langle t, t^2, t^3\rangle$, find $\mathbf r'(t)$, $\mathbf T(1)$, $\mathbf r''(t)$ and $\mathbf r'(t) \times \mathbf r''(t)$.

**22.** For $\mathbf r(t) = \langle e^{2t}, e^{-2t}, t e^{2t}\rangle$, find $\mathbf T(0)$, $\mathbf r''(0)$ and $\mathbf r'(t) \cdot \mathbf r''(t)$.

## Tangent lines (Exercises 23–32)

**23–26.** Find parametric equations of the tangent line to the curve at the given point.

**23.** $x = 1 + 2\sqrt t$, $\ y = t^3 - t$, $\ z = t^3 + t$; $\quad (3, 0, 2)$

**24.** $x = e^t$, $\ y = t e^t$, $\ z = t e^{t^2}$; $\quad (1, 0, 0)$

**25.** `[HINT]` $x = e^{-t}\cos t$, $\ y = e^{-t}\sin t$, $\ z = e^{-t}$; $\quad (1, 0, 1)$

**26.** $x = \ln t$, $\ y = 2\sqrt t$, $\ z = t^2$; $\quad (0, 2, 1)$

**27–29.** `[GRAPH]` Find parametric equations of the tangent line to the curve at the given point, then graph the curve and the tangent line together.

**27.** `[GRAPH]` $x = t$, $\ y = e^{-t}$, $\ z = 2t - t^2$; $\quad (0, 1, 0)$

**28.** `[GRAPH]` $x = 2\cos t$, $\ y = 2\sin t$, $\ z = 4\cos 2t$; $\quad (\sqrt3, 1, 2)$

**29.** `[GRAPH]` $x = t\cos t$, $\ y = t$, $\ z = t\sin t$; $\quad (-\pi, \pi, 0)$

**30.** (a) The curve $\mathbf r(t) = \langle \sin \pi t,\ 2\sin \pi t,\ \cos \pi t\rangle$ has tangent lines at $t = 0$ and $t = 0.5$. Where do these two lines meet?
(b) `[GRAPH]` Graph the curve together with both tangent lines.

**31.** The curves $\mathbf r_1(t) = \langle t, t^2, t^3\rangle$ and $\mathbf r_2(t) = \langle \sin t, \sin 2t, t\rangle$ meet at the origin. Find the angle between them there, to the nearest degree.

**32.** Find the point where the curves $\mathbf r_1(t) = \langle t,\ 1 - t,\ 3 + t^2\rangle$ and $\mathbf r_2(s) = \langle 3 - s,\ s - 2,\ s^2\rangle$ intersect, and their angle of intersection to the nearest degree.

## Integrals (Exercises 33–40)

**33–38.** Evaluate the integral.

**33.** $\displaystyle\int_0^1 \left(16t^3\,\mathbf i - 9t^2\,\mathbf j + 25t^4\,\mathbf k\right)dt$

**34.** $\displaystyle\int_0^1 \left(\frac{4}{1 + t^2}\,\mathbf j + \frac{2t}{1 + t^2}\,\mathbf k\right)dt$

**35.** $\displaystyle\int_0^{\pi/2} \left(3\sin^2 t\cos t\,\mathbf i + 3\sin t\cos^2 t\,\mathbf j + 2\sin t\cos t\,\mathbf k\right)dt$

**36.** $\displaystyle\int_1^2 \left(t^2\,\mathbf i + t\sqrt{t - 1}\,\mathbf j + t\sin \pi t\,\mathbf k\right)dt$

**37.** $\displaystyle\int \left(e^t\,\mathbf i + 2t\,\mathbf j + \ln t\,\mathbf k\right)dt$

**38.** $\displaystyle\int \left(\cos \pi t\,\mathbf i + \sin \pi t\,\mathbf j + t\,\mathbf k\right)dt$

**39.** Find $\mathbf r(t)$ given $\mathbf r'(t) = 2t\,\mathbf i + 3t^2\,\mathbf j + \sqrt t\,\mathbf k$ and $\mathbf r(1) = \mathbf i + \mathbf j$.

**40.** Find $\mathbf r(t)$ given $\mathbf r'(t) = t\,\mathbf i + e^t\,\mathbf j + t e^t\,\mathbf k$ and $\mathbf r(0) = \mathbf i + \mathbf j + \mathbf k$.

## Proofs and the differentiation rules (Exercises 41–51)

**41.** Prove Formula 1 of Theorem 3.

**42.** Prove Formula 3 of Theorem 3.

**43.** Prove Formula 5 of Theorem 3.

**44.** Prove Formula 6 of Theorem 3.

**45.** Let $\mathbf u(t) = \langle \sin t, \cos t, t\rangle$ and $\mathbf v(t) = \langle t, \cos t, \sin t\rangle$. Use Formula 4 of Theorem 3 to find $\dfrac{d}{dt}[\mathbf u(t) \cdot \mathbf v(t)]$.

**46.** With $\mathbf u$ and $\mathbf v$ as in Exercise 45, use Formula 5 of Theorem 3 to find $\dfrac{d}{dt}[\mathbf u(t) \times \mathbf v(t)]$.

**47.** Show that if $\mathbf r''$ exists, then
$$\frac{d}{dt}[\mathbf r(t) \times \mathbf r'(t)] = \mathbf r(t) \times \mathbf r''(t)$$

**48.** Find an expression for $\dfrac{d}{dt}[\mathbf u(t) \cdot (\mathbf v(t) \times \mathbf w(t))]$.

**49.** `[HINT]` If $\mathbf r(t) \ne \mathbf 0$, show that
$$\frac{d}{dt}|\mathbf r(t)| = \frac{1}{|\mathbf r(t)|}\,\mathbf r(t) \cdot \mathbf r'(t)$$
(The book suggests starting from $|\mathbf r(t)|^2 = \mathbf r(t) \cdot \mathbf r(t)$.)

**50.** Suppose the position vector $\mathbf r(t)$ of a curve is always perpendicular to its tangent vector $\mathbf r'(t)$. Show that the curve lies on a sphere centred at the origin.

**51.** If $u(t) = \mathbf r(t) \cdot [\mathbf r'(t) \times \mathbf r''(t)]$, show that
$$u'(t) = \mathbf r(t) \cdot [\mathbf r'(t) \times \mathbf r'''(t)]$$

---

## Study guide

**Must-do list.**

- **1 and 2** — the picture behind Definition 1. If you can explain why $\frac{\mathbf r(4.2) - \mathbf r(4)}{0.2}$ is a better approximation to $\mathbf r'(4)$ than $\frac{\mathbf r(4.5) - \mathbf r(4)}{0.5}$, you understand the derivative of a vector function.
- **3, 5, 8** — eliminating the parameter and drawing $\mathbf r'(t)$ from the tip of $\mathbf r(t)$, not from the origin.
- **9, 13, 14** — pure mechanics of Theorem 2 with the Product and Chain Rules inside components.
- **15, 16** — derivatives with constant vectors $\mathbf a, \mathbf b, \mathbf c$; they test whether you can differentiate without coordinates.
- **17, 21** — unit tangent vectors; 21 also previews $\mathbf r' \times \mathbf r''$, which reappears in the curvature formula of Section 13.3.
- **23, 25** — tangent lines; the first step is always to find the parameter value of the given point.
- **31, 32** — angle between curves = angle between their tangent vectors at the intersection (dot product formula from Section 12.3). In 32 the two curves have different parameters, so solve for $t$ and $s$ separately.
- **35, 39** — component-wise integration; 39 is the model for recovering position from velocity in Section 13.4.
- **47, 49, 50** — short proofs with the product rules; 49 and 50 are worth knowing as facts.

**Common traps.** Normalizing $\mathbf r$ instead of $\mathbf r'$ when finding $\mathbf T$; reversing the order of factors in the cross-product rule; forgetting that the constant of integration is a vector; using the same letter $t$ for the curve's parameter and the tangent line's parameter and then mixing them up.

---

*End of Section 13.2. Section 13.3 covers arc length and curvature.*
