# Section 16.9 — Regions with Holes, Gauss's Law, Sources and Sinks

*Covers pp. 1102–1103 of the book (PDF pp. 1130–1131). This unit extends the Divergence Theorem to a solid with a cavity, uses that to show the electric flux of a point charge through any enclosing surface is $4\pi\varepsilon Q$, and reads divergence as "outward flux per unit volume." Equations 7–8, Figures 3–4.*

---

## Beyond simple solid regions

The proof in Unit 1 covered only simple solid regions, but the theorem holds for any region that is a **finite union of simple solid regions**. The argument is the same one used in Section 16.4 to extend Green's Theorem: cut the region into simple pieces, apply the theorem to each, and add. On every internal cut, two neighbouring pieces have opposite outward normals, so their flux contributions cancel, and only the genuine outer boundary survives.

### A solid between two closed surfaces

The most useful case is a "shell": the solid $E$ that lies between two closed surfaces $S_1$ and $S_2$, with $S_1$ inside $S_2$. Let $\mathbf{n}_1$ and $\mathbf{n}_2$ be the outward normals of $S_1$ and $S_2$ (each pointing away from the solid that surface encloses).

The boundary of $E$ is $S = S_1 \cup S_2$. The key point is the orientation on the inner surface: the normal pointing **out of $E$** on $S_1$ points *toward the centre*, i.e. $\mathbf{n} = -\mathbf{n}_1$ on $S_1$, while $\mathbf{n} = \mathbf{n}_2$ on $S_2$.

> **Figure 3 — A solid with a cavity.** An egg-shaped outer surface $S_2$ (light blue) encloses a smaller ellipsoidal surface $S_1$. The region $E$ is the space between them. On $S_2$ an arrow $\mathbf{n}_2$ points outward (up and away); on $S_1$ the normal of $E$ is drawn as $-\mathbf{n}_1$, pointing inward toward the cavity's centre, and $\mathbf{n}_1$ points outward from $S_1$ into $E$.

```plot
{ "type": "3d", "title": "Figure 3 — E between S₁ (inner) and S₂ (outer); n = −n₁ on S₁, n = n₂ on S₂", "width": 480, "height": 380,
  "box": {"x": [-2.2, 2.2], "y": [-2.2, 2.2], "z": [-1.6, 1.6]},
  "aspect": "equal",
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "0.8*cos(u)*sin(v)", "y": "1.2*sin(u)*sin(v)", "z": "0.5*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 18, "color": "#2e6fb5"},
    {"x": "2*cos(u)*sin(v)", "y": "2*sin(u)*sin(v)", "z": "1.1*cos(v)", "u": [0, 6.2832], "v": [0, 3.1416], "grid": 22, "color": "#bcd9f0"}
  ],
  "vectors3d": [
    {"from": [0, 0, 1.1], "to": [0, 0, 1.55], "label": "n₂"},
    {"from": [0, 0, 0.5], "to": [0, 0, 0.95], "label": "n₁"},
    {"from": [0, 0, -0.5], "to": [0, 0, -0.05], "label": "−n₁ (on S₁, lower side)"}
  ],
  "points3d": [{"at": [1.6, -1.2, 0], "label": "S₂"}, {"at": [0.6, 0.6, 0], "label": "S₁"}] }
```

Applying the Divergence Theorem to $E$ with boundary $S$:

$$\iiint_E \operatorname{div}\mathbf{F}\,dV = \iint_S \mathbf{F}\cdot d\mathbf{S} = \iint_S \mathbf{F}\cdot\mathbf{n}\,dS$$
$$= \iint_{S_1} \mathbf{F}\cdot(-\mathbf{n}_1)\,dS + \iint_{S_2} \mathbf{F}\cdot\mathbf{n}_2\,dS$$
$$= -\iint_{S_1} \mathbf{F}\cdot d\mathbf{S} + \iint_{S_2} \mathbf{F}\cdot d\mathbf{S} \tag{7}$$

where in the last line each $\iint_{S_i}\mathbf{F}\cdot d\mathbf{S}$ means the flux with $S_i$'s *own* outward orientation $\mathbf{n}_i$. In words: **(flux out of the big surface) − (flux out of the small surface) = total divergence in between.** If $\operatorname{div}\mathbf{F} = 0$ in $E$, the two fluxes are equal, so you can swap an awkward surface for a convenient one, the 3-D analogue of deforming a curve around a singularity in Green's Theorem.

---

## Gauss's Law for a point charge

Apply Equation 7 to the electric field of a charge $Q$ at the origin (Example 5 in Section 16.1):

$$\mathbf{E}(\mathbf{x}) = \frac{\varepsilon Q}{|\mathbf{x}|^3}\,\mathbf{x}$$

Here $\mathbf{x} = \langle x, y, z\rangle$ is the position vector, $|\mathbf{x}|$ its length (distance from the charge), $Q$ the charge, and $\varepsilon$ a constant. This field is undefined at the origin, so the Divergence Theorem cannot be applied to a solid containing the origin. Instead:

- let $S_2$ be any closed surface enclosing the origin;
- let $S_1$ be a small sphere of radius $a$ centred at the origin, inside $S_2$;
- let $E$ be the solid between them, which avoids the origin.

One can check that $\operatorname{div}\mathbf{E} = 0$ away from the origin (this is Exercise 23). Then Equation 7 gives

$$\iint_{S_2} \mathbf{E}\cdot d\mathbf{S} = \iint_{S_1} \mathbf{E}\cdot d\mathbf{S} + \iiint_E \operatorname{div}\mathbf{E}\,dV = \iint_{S_1} \mathbf{E}\cdot d\mathbf{S} = \iint_{S_1} \mathbf{E}\cdot\mathbf{n}\,dS$$

The point: $S_2$ could be any shape, but $S_1$ is a sphere, where everything is computable. On a sphere centred at the origin, the outward unit normal at $\mathbf{x}$ is $\mathbf{n} = \mathbf{x}/|\mathbf{x}|$. Therefore

$$\mathbf{E}\cdot\mathbf{n} = \frac{\varepsilon Q}{|\mathbf{x}|^3}\,\mathbf{x}\cdot\left(\frac{\mathbf{x}}{|\mathbf{x}|}\right) = \frac{\varepsilon Q}{|\mathbf{x}|^4}\,\mathbf{x}\cdot\mathbf{x} = \frac{\varepsilon Q}{|\mathbf{x}|^2} = \frac{\varepsilon Q}{a^2}$$

using $\mathbf{x}\cdot\mathbf{x} = |\mathbf{x}|^2$ and the fact that $|\mathbf{x}| = a$ on $S_1$. The integrand is constant, so

$$\iint_{S_2} \mathbf{E}\cdot d\mathbf{S} = \iint_{S_1} \mathbf{E}\cdot\mathbf{n}\,dS = \frac{\varepsilon Q}{a^2}\iint_{S_1} dS = \frac{\varepsilon Q}{a^2}\,A(S_1) = \frac{\varepsilon Q}{a^2}\,4\pi a^2 = 4\pi\varepsilon Q$$

where $A(S_1) = 4\pi a^2$ is the surface area of the sphere of radius $a$. Notice $a$ cancels, as it must, since the small sphere was arbitrary.

**Conclusion:** the electric flux of $\mathbf{E}$ through *any* closed surface $S_2$ that contains the origin is $4\pi\varepsilon Q$. This is a special case of **Gauss's Law** (Equation 16.7.11), $Q = \varepsilon_0 \iint_S \mathbf{E}\cdot d\mathbf{S}$, for a single charge; the constants are related by $\varepsilon = 1/(4\pi\varepsilon_0)$, where $\varepsilon_0$ is the permittivity of free space. (Substitute: $4\pi\varepsilon Q = Q/\varepsilon_0$.)

**Why this is remarkable.** The flux through a surface *not* enclosing the origin is $0$ (apply the theorem directly; $\operatorname{div}\mathbf{E} = 0$ throughout). The flux through a surface enclosing it is $4\pi\varepsilon Q$ no matter how lumpy the surface is. So the flux "counts" the charge inside, which is how physicists measure charge from field measurements alone. The same $1/r^2$ structure governs gravity, so Gauss's Law for gravitation follows in exactly the same way.

---

## Divergence as flux per unit volume

The theorem also explains the *name* divergence. Let $\mathbf{v}(x, y, z)$ be the velocity field of a fluid of constant density $\rho$. Then $\mathbf{F} = \rho\mathbf{v}$ is the rate of flow (mass per unit time) per unit area.

Fix a point $P_0(x_0, y_0, z_0)$ in the fluid, and let $B_a$ be a ball centred at $P_0$ with very small radius $a$, bounded by the sphere $S_a$. Because $\operatorname{div}\mathbf{F}$ is continuous, $\operatorname{div}\mathbf{F}(P) \approx \operatorname{div}\mathbf{F}(P_0)$ for every point $P$ in $B_a$. So

$$\iint_{S_a} \mathbf{F}\cdot d\mathbf{S} = \iiint_{B_a} \operatorname{div}\mathbf{F}\,dV \approx \iiint_{B_a} \operatorname{div}\mathbf{F}(P_0)\,dV = \operatorname{div}\mathbf{F}(P_0)\,V(B_a)$$

where $V(B_a) = \tfrac43\pi a^3$ is the ball's volume. The approximation improves as $a \to 0$, which suggests

$$\operatorname{div}\mathbf{F}(P_0) = \lim_{a \to 0} \frac{1}{V(B_a)}\iint_{S_a} \mathbf{F}\cdot d\mathbf{S} \tag{8}$$

with $P_0$ the point, $B_a$ the ball of radius $a$ about it, $S_a$ its boundary sphere (oriented outward), and $V(B_a)$ its volume.

Equation 8 says: **$\operatorname{div}\mathbf{F}(P_0)$ is the net rate of outward flux per unit volume at $P_0$.** This is a coordinate-free definition of divergence: it does not mention $x$, $y$, $z$ at all, which is why physicists often take it as the definition.

> **Definition — sources and sinks.** If $\operatorname{div}\mathbf{F}(P) > 0$, the net flow near $P$ is outward and $P$ is called a **source**. If $\operatorname{div}\mathbf{F}(P) < 0$, the net flow near $P$ is inward and $P$ is called a **sink**.

### Reading divergence from a picture

> **Figure 4 — The vector field $\mathbf{F} = x^2\,\mathbf{i} + y^2\,\mathbf{j}$.** Arrows drawn on a square grid centred at the origin. Every arrow points into the "upper-right" half-plane directions (both components are $\ge 0$), with arrows lengthening away from the axes. Point $P_1$ is marked in the upper part of the picture, a little right of the $y$-axis; point $P_2$ is marked in the lower-left quadrant.

```plot
{ "title": "Figure 4 — F = x² i + y² j; P₁ is a source, P₂ a sink", "width": 440, "height": 440,
  "xRange": [-2, 2], "yRange": [-2, 2], "xStep": 1, "yStep": 1,
  "field": {"dx": "x*x", "dy": "y*y", "grid": [11, 11], "mode": "vector", "color": "#d6307a"},
  "lines": [{"type": "vertical", "x": 0, "color": "#000"}, {"type": "horizontal", "y": 0, "color": "#000"}],
  "curves": [{"fn": "-x", "color": "#888", "width": 1, "label": "y = −x (div F = 0)"}],
  "points": [{"x": 0.5, "y": 1.4, "label": "P₁"}, {"x": -1.3, "y": -1.2, "label": "P₂"}],
  "annotations": [{"x": 1.0, "y": -1.6, "text": "y = −x", "color": "#888"}] }
```

Near $P_1$, the arrows that *end* near the point are shorter than the arrows that *start* near it: more fluid leaves than arrives. So the net flow is outward, $\operatorname{div}\mathbf{F}(P_1) > 0$, and $P_1$ is a source. Near $P_2$ the incoming arrows are longer than the outgoing ones: net flow is inward, $\operatorname{div}\mathbf{F}(P_2) < 0$, and $P_2$ is a sink.

The formula confirms the impression. With $\mathbf{F} = x^2\,\mathbf{i} + y^2\,\mathbf{j}$,

$$\operatorname{div}\mathbf{F} = \frac{\partial}{\partial x}(x^2) + \frac{\partial}{\partial y}(y^2) = 2x + 2y$$

which is positive exactly when $y > -x$. So every point above the line $y = -x$ is a source and every point below it is a sink (the grey line in the plot).

**How to read these pictures in the exercises (19–22).** Follow the flow through a point along each axis direction. If arrows grow in length as they move along their own direction, fluid is being "stretched out" and that component contributes positive divergence; if they shrink, negative. Here, moving right the horizontal arrows grow when $x > 0$ and shrink when $x < 0$ (that is $\partial(x^2)/\partial x = 2x$), and similarly in $y$. Sign of the sum decides the verdict.

---

*End of Unit 2 of Section 16.9. Unit 3 gives the exercises (1–32).*
