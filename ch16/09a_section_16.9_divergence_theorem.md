# Section 16.9 — The Divergence Theorem

*Covers pp. 1099–1101 of the book (PDF pp. 1127–1129). This unit states the Divergence Theorem, walks through Stewart's proof for simple solid regions, and works the two computational examples that show why the theorem is so useful. Examples 1–2.*

---

## From Green's Theorem to three dimensions

Back in Section 16.5 Green's Theorem was rewritten in a "normal-component" form:

$$\oint_C \mathbf{F}\cdot\mathbf{n}\,ds = \iint_D \operatorname{div}\mathbf{F}(x, y)\,dA$$

Here:
- $D$ is a region in the plane and $C$ is its boundary curve, traversed in the positive (counterclockwise) direction;
- $\mathbf{F}$ is a plane vector field, and $\mathbf{n}$ is the outward unit normal to $C$;
- $ds$ is the arc-length element along $C$, and $dA$ the area element in $D$;
- $\operatorname{div}\mathbf{F} = \partial P/\partial x + \partial Q/\partial y$ when $\mathbf{F} = P\,\mathbf{i} + Q\,\mathbf{j}$.

Read it as "flux of $\mathbf{F}$ out through the boundary = total divergence inside." The natural guess for a vector field in $\mathbb{R}^3$ is to replace the curve by a closed surface and the plane region by a solid:

$$\iint_S \mathbf{F}\cdot\mathbf{n}\,dS = \iiint_E \operatorname{div}\mathbf{F}(x, y, z)\,dV \tag{1}$$

where $E$ is a solid region, $S$ is the closed surface that bounds it, $\mathbf{n}$ is the outward unit normal on $S$, $dS$ is the surface-area element and $dV$ the volume element. The guess is right (under mild hypotheses), and Equation 1 is the **Divergence Theorem**.

Notice the family resemblance with Green's and Stokes' Theorems, and ultimately with the Fundamental Theorem of Calculus: on one side, a *derivative* of $\mathbf{F}$ (here $\operatorname{div}\mathbf{F}$) integrated over a region; on the other, $\mathbf{F}$ itself integrated over the region's *boundary*. Section 16.10 puts all of these side by side.

### Which regions?

It is worth reviewing the three types of solid regions from Section 15.6. Stewart proves the theorem for regions that are **simultaneously** of type 1, type 2 and type 3, and calls these **simple solid regions**. Balls, regions bounded by ellipsoids, and rectangular boxes are all simple solid regions.

The boundary of such a region is a closed surface, and (as agreed in Section 16.7) its **positive orientation is outward**: the unit normal $\mathbf{n}$ points away from $E$. Every flux in this section uses that convention unless an exercise says otherwise, so if you ever get a negative answer for a field that is clearly "blowing outward," check your normal first.

> **The Divergence Theorem.** Let $E$ be a simple solid region and let $S$ be the boundary surface of $E$, given with positive (outward) orientation. Let $\mathbf{F}$ be a vector field whose component functions have continuous partial derivatives on an open region that contains $E$. Then
> $$\iint_S \mathbf{F}\cdot d\mathbf{S} = \iiint_E \operatorname{div}\mathbf{F}\,dV$$

In words: under these conditions, **the flux of $\mathbf{F}$ across the boundary surface of $E$ equals the triple integral of the divergence of $\mathbf{F}$ over $E$.** Recall $\iint_S \mathbf{F}\cdot d\mathbf{S}$ is shorthand for $\iint_S \mathbf{F}\cdot\mathbf{n}\,dS$.

> **Note — names.** The theorem is often called **Gauss's Theorem**, after Karl Friedrich Gauss (1777–1855), who found it while studying electrostatics. In Eastern Europe it is known as **Ostrogradsky's Theorem**, after Mikhail Ostrogradsky (1801–1862), who published it in 1826.

Two practical readings to keep in mind before the proof:
- **Hard surface integral → easy triple integral.** A closed surface may consist of several pieces, each needing its own parametrization; the divergence is often a much simpler function than $\mathbf{F}$ (Example 2 is the showcase).
- **The hypotheses matter.** $\mathbf{F}$ must be smooth on an open set containing *all* of $E$. A field like $\mathbf{x}/|\mathbf{x}|^3$, which blows up at the origin, cannot be fed to the theorem on a ball centred at the origin; Unit 2 shows how to work around that.

---

## Proof

Write $\mathbf{F} = P\,\mathbf{i} + Q\,\mathbf{j} + R\,\mathbf{k}$, where $P$, $Q$, $R$ are the scalar component functions of $(x, y, z)$. Then

$$\operatorname{div}\mathbf{F} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}$$

so the right side of the theorem splits into three triple integrals:

$$\iiint_E \operatorname{div}\mathbf{F}\,dV = \iiint_E \frac{\partial P}{\partial x}\,dV + \iiint_E \frac{\partial Q}{\partial y}\,dV + \iiint_E \frac{\partial R}{\partial z}\,dV$$

The left side splits the same way. With $\mathbf{n}$ the outward unit normal,

$$\iint_S \mathbf{F}\cdot d\mathbf{S} = \iint_S \mathbf{F}\cdot\mathbf{n}\,dS = \iint_S (P\,\mathbf{i} + Q\,\mathbf{j} + R\,\mathbf{k})\cdot\mathbf{n}\,dS$$
$$= \iint_S P\,\mathbf{i}\cdot\mathbf{n}\,dS + \iint_S Q\,\mathbf{j}\cdot\mathbf{n}\,dS + \iint_S R\,\mathbf{k}\cdot\mathbf{n}\,dS$$

So it is enough to match the pieces one at a time, that is, to prove the three equations

$$\iint_S P\,\mathbf{i}\cdot\mathbf{n}\,dS = \iiint_E \frac{\partial P}{\partial x}\,dV \tag{2}$$

$$\iint_S Q\,\mathbf{j}\cdot\mathbf{n}\,dS = \iiint_E \frac{\partial Q}{\partial y}\,dV \tag{3}$$

$$\iint_S R\,\mathbf{k}\cdot\mathbf{n}\,dS = \iiint_E \frac{\partial R}{\partial z}\,dV \tag{4}$$

This is exactly why the region is required to be of all three types: each equation will use a different description of $E$.

### Proving Equation 4 (using type 1)

Since $E$ is a type 1 region,

$$E = \{(x, y, z) \mid (x, y) \in D,\ u_1(x, y) \le z \le u_2(x, y)\}$$

where $D$ is the projection of $E$ onto the $xy$-plane, $u_1$ is the "floor" function and $u_2$ the "ceiling" function. By Equation 15.6.6 (iterated integration over a type 1 region),

$$\iiint_E \frac{\partial R}{\partial z}\,dV = \iint_D \left[\int_{u_1(x, y)}^{u_2(x, y)} \frac{\partial R}{\partial z}(x, y, z)\,dz\right] dA$$

The inner integral is an ordinary one-variable integral of a derivative, so the Fundamental Theorem of Calculus evaluates it:

$$\iiint_E \frac{\partial R}{\partial z}\,dV = \iint_D \Big[R\big(x, y, u_2(x, y)\big) - R\big(x, y, u_1(x, y)\big)\Big]\,dA \tag{5}$$

Now look at the surface side. The boundary $S$ consists of up to three pieces (Figure 1): the bottom $S_1$ (the graph $z = u_1(x, y)$), the top $S_2$ (the graph $z = u_2(x, y)$), and possibly a vertical "wall" $S_3$ standing over the boundary curve of $D$. (For a sphere there is no wall at all.)

> **Figure 1 — A type 1 solid and its boundary.** A solid $E$ in the first octant view, with axes $x$, $y$, $z$ from the origin $0$. Its floor is the surface $S_1$ ($z = u_1(x, y)$), its roof is a wavy surface $S_2$ ($z = u_2(x, y)$), and between them is a vertical side wall $S_3$. Below, in the $xy$-plane, the projection $D$ is shaded (orange in the book); dashed vertical lines connect the edge of $D$ up to the wall.

```plot
{ "type": "3d", "title": "Figure 1 — Type 1 region E: floor S₁, roof S₂, wall S₃, shadow D", "width": 480, "height": 380,
  "box": {"x": [-1.4, 1.4], "y": [-1.4, 1.4], "z": [0, 2.6]},
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "0", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#f2a65a"},
    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "0.6 + 0.15*u*cos(v)", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#7fb3d5"},
    {"x": "cos(u)", "y": "sin(u)", "z": "0.6 + 0.15*cos(u) + v*(1.4 + 0.3*sin(2*cos(u))*cos(sin(u)) - 0.15*cos(u))", "u": [0, 6.2832], "v": [0, 1], "grid": 24, "color": "#9cc9e6"},
    {"x": "u*cos(v)", "y": "u*sin(v)", "z": "2 + 0.3*sin(2*u*cos(v))*cos(u*sin(v))", "u": [0, 1], "v": [0, 6.2832], "grid": 18, "color": "#5b8fd1"}
  ],
  "points3d": [{"at": [0, 0, 2.3], "label": "S₂"}, {"at": [1.05, 0, 0.9], "label": "S₃"}, {"at": [0, 0, 0.6], "label": "S₁"}, {"at": [0.5, 0.5, 0], "label": "D"}] }
```

On the wall $S_3$, the normal $\mathbf{n}$ is horizontal while $\mathbf{k}$ is vertical, so $\mathbf{k}\cdot\mathbf{n} = 0$ and

$$\iint_{S_3} R\,\mathbf{k}\cdot\mathbf{n}\,dS = \iint_{S_3} 0\,dS = 0$$

So whether or not a wall is present,

$$\iint_S R\,\mathbf{k}\cdot\mathbf{n}\,dS = \iint_{S_1} R\,\mathbf{k}\cdot\mathbf{n}\,dS + \iint_{S_2} R\,\mathbf{k}\cdot\mathbf{n}\,dS \tag{6}$$

**The top.** $S_2$ is the graph $z = u_2(x, y)$, $(x, y) \in D$, and there the outward normal points *upward*. Equation 16.7.10 (flux through an upward-oriented graph), applied to the field $R\,\mathbf{k}$ whose $\mathbf{i}$ and $\mathbf{j}$ components are zero, gives

$$\iint_{S_2} R\,\mathbf{k}\cdot\mathbf{n}\,dS = \iint_D R\big(x, y, u_2(x, y)\big)\,dA$$

**The bottom.** $S_1$ is the graph $z = u_1(x, y)$, but the outward normal now points *downward*, so the same formula picks up a factor $-1$:

$$\iint_{S_1} R\,\mathbf{k}\cdot\mathbf{n}\,dS = -\iint_D R\big(x, y, u_1(x, y)\big)\,dA$$

Putting the two into Equation 6,

$$\iint_S R\,\mathbf{k}\cdot\mathbf{n}\,dS = \iint_D \Big[R\big(x, y, u_2(x, y)\big) - R\big(x, y, u_1(x, y)\big)\Big]\,dA$$

which is precisely the right side of Equation 5. Hence

$$\iint_S R\,\mathbf{k}\cdot\mathbf{n}\,dS = \iiint_E \frac{\partial R}{\partial z}\,dV$$

and Equation 4 is proved. Equations 2 and 3 follow by the identical argument, describing $E$ as a type 2 region (between two graphs $x = u_1(y, z)$, $x = u_2(y, z)$) and as a type 3 region (between $y = u_1(x, z)$, $y = u_2(x, z)$) respectively. $\blacksquare$

> **Note.** The method of proof is very close to the proof of Green's Theorem in Section 16.4: split into components, use the region's description in one direction, apply the one-variable Fundamental Theorem, and observe that the "side" pieces contribute nothing.

The heart of the proof is a one-line idea worth remembering: *the net upward flux of $R\,\mathbf{k}$ is "value of $R$ on the roof minus value on the floor," summed over the shadow $D$, and that difference is the integral of $\partial R/\partial z$ along each vertical line.*

---

## Examples

### Example 1 — Flux out of the unit sphere

Find the flux of the vector field $\mathbf{F}(x, y, z) = z\,\mathbf{i} + y\,\mathbf{j} + x\,\mathbf{k}$ over the unit sphere $x^2 + y^2 + z^2 = 1$.

*Solution.* First compute the divergence:

$$\operatorname{div}\mathbf{F} = \frac{\partial}{\partial x}(z) + \frac{\partial}{\partial y}(y) + \frac{\partial}{\partial z}(x) = 0 + 1 + 0 = 1$$

The unit sphere $S$ is the boundary of the unit ball $B$: $x^2 + y^2 + z^2 \le 1$, and $\mathbf{F}$ is a polynomial field, smooth everywhere, so the theorem applies. It gives

$$\iint_S \mathbf{F}\cdot d\mathbf{S} = \iiint_B \operatorname{div}\mathbf{F}\,dV = \iiint_B 1\,dV = V(B) = \tfrac{4}{3}\pi(1)^3 = \frac{4\pi}{3}$$

where $V(B)$ is the volume of the ball, given by $\tfrac43\pi r^3$ with radius $r = 1$.

> **Note.** Compare this with Example 4 in Section 16.7, where the same flux was computed directly by parametrizing the sphere with spherical coordinates. That took a page of trigonometric integrals; here the answer is a volume you already know.

A divergence that is a **constant** $c$ always turns the flux into $c$ times the volume of $E$. Watch for this pattern; it shows up again in Exercise 26 ($V(E) = \tfrac13\iint_S \mathbf{F}\cdot d\mathbf{S}$ for $\mathbf{F} = \langle x, y, z\rangle$).

### Example 2 — A surface integral that would be brutal directly

Evaluate $\iint_S \mathbf{F}\cdot d\mathbf{S}$, where

$$\mathbf{F}(x, y, z) = xy\,\mathbf{i} + \big(y^2 + e^{xz^2}\big)\,\mathbf{j} + \sin(xy)\,\mathbf{k}$$

and $S$ is the surface of the region $E$ bounded by the parabolic cylinder $z = 1 - x^2$ and the planes $z = 0$, $y = 0$ and $y + z = 2$ (Figure 2).

> **Figure 2 — The solid of Example 2.** The region $E$ sits over $-1 \le x \le 1$, $y \ge 0$. Its curved top is the parabolic cylinder $z = 1 - x^2$ (an arch through $(1, 0, 0)$, $(0, 0, 1)$ and $(-1, 0, 0)$ in the $xz$-plane), its back face is the slanted plane $y = 2 - z$, which meets the $xy$-plane along $y = 2$ (through $(0, 2, 0)$), its front face is the plane $y = 0$ and its floor is $z = 0$.

```plot
{ "type": "3d", "title": "Figure 2 — E bounded by z = 1 − x², z = 0, y = 0, y + z = 2", "width": 480, "height": 380,
  "box": {"x": [-1.2, 1.2], "y": [0, 2.2], "z": [0, 1.2]},
  "aspect": "equal",
  "axesLabels": ["x", "y", "z"],
  "paramSurfaces": [
    {"x": "u", "y": "v*(1 + u*u)", "z": "1 - u*u", "u": [-1, 1], "v": [0, 1], "grid": 20, "color": "#5b8fd1"},
    {"x": "u", "y": "2 - v*(1 - u*u)", "z": "v*(1 - u*u)", "u": [-1, 1], "v": [0, 1], "grid": 20, "color": "#9cc9e6"},
    {"x": "u", "y": "0", "z": "v*(1 - u*u)", "u": [-1, 1], "v": [0, 1], "grid": 14, "color": "#7fb3d5"}
  ],
  "points3d": [{"at": [0, 0, 1], "label": "(0, 0, 1)"}, {"at": [1, 0, 0], "label": "(1, 0, 0)"}, {"at": [0, 2, 0], "label": "(0, 2, 0)"}] }
```

*Solution.* Computing the flux directly would mean four separate surface integrals (top, back, front, floor), and the $\mathbf{j}$-component $e^{xz^2}$ has no elementary antiderivative in most of the directions you would need. The divergence, by contrast, is tiny, because each awkward term is differentiated with respect to a variable it does not involve:

$$\operatorname{div}\mathbf{F} = \frac{\partial}{\partial x}(xy) + \frac{\partial}{\partial y}\big(y^2 + e^{xz^2}\big) + \frac{\partial}{\partial z}\big(\sin xy\big) = y + 2y + 0 = 3y$$

So switch to a triple integral. The cleanest description of $E$ is as a type 3 region (the solid lies between two graphs of $y$ over a region of the $xz$-plane):

$$E = \{(x, y, z) \mid -1 \le x \le 1,\ 0 \le z \le 1 - x^2,\ 0 \le y \le 2 - z\}$$

Then

$$\iint_S \mathbf{F}\cdot d\mathbf{S} = \iiint_E \operatorname{div}\mathbf{F}\,dV = \iiint_E 3y\,dV$$
$$= 3\int_{-1}^{1}\int_0^{1-x^2}\int_0^{2-z} y\,dy\,dz\,dx = 3\int_{-1}^{1}\int_0^{1-x^2} \frac{(2 - z)^2}{2}\,dz\,dx$$

For the $z$-integral, an antiderivative of $(2 - z)^2$ is $-(2 - z)^3/3$, so

$$= \frac32\int_{-1}^{1}\left[-\frac{(2 - z)^3}{3}\right]_0^{1-x^2} dx = -\frac12\int_{-1}^{1}\Big[(x^2 + 1)^3 - 8\Big]\,dx$$

(at the upper limit $2 - z = 2 - (1 - x^2) = x^2 + 1$; at the lower limit $2 - z = 2$, giving $2^3 = 8$). Expanding $(x^2 + 1)^3 = x^6 + 3x^4 + 3x^2 + 1$ and using evenness to replace $\int_{-1}^1$ by $2\int_0^1$:

$$= -\int_0^1 \big(x^6 + 3x^4 + 3x^2 - 7\big)\,dx = -\left(\frac17 + \frac35 + 1 - 7\right) = \frac{184}{35}$$

**Why choose type 3?** As type 1 you would need $z$ between $0$ and the *smaller* of $1 - x^2$ and $2 - y$, which splits the region. Ordering $dy$ first lets the plane $y = 2 - z$ be a single upper limit. Choosing the integration order to match the shape is half the battle in every Divergence Theorem problem.

---

*End of Unit 1 of Section 16.9. Unit 2 covers regions with holes (Equation 7), Gauss's Law for a point charge, and the interpretation of divergence as flux per unit volume (sources and sinks).*
