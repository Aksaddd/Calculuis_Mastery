# Section 14.5 — The General Chain Rule and Implicit Differentiation

*Covers pp. 903–907 of the book (PDF pp. 931–935). This unit states the Chain Rule for any number of intermediate and independent variables, uses it on abstract functions and second derivatives, and then turns it into clean formulas for implicit differentiation. Examples 4–9, Figures 3–5.*

---

## The general version

The pattern of Cases 1 and 2 extends to any number of variables. Let the dependent variable $u$ depend on $n$ intermediate variables $x_1, \dots, x_n$, each of which depends on $m$ independent variables $t_1, \dots, t_m$. The formula for $\partial u/\partial t_i$ has **$n$ terms, one per intermediate variable**, and the proof is the same as for Case 1 (write $\Delta u$ using differentiability, divide, take limits).

> **Theorem (4) — The Chain Rule (General Version).** Suppose that $u$ is a differentiable function of the $n$ variables $x_1, x_2, \dots, x_n$ and each $x_j$ is a differentiable function of the $m$ variables $t_1, t_2, \dots, t_m$. Then $u$ is a function of $t_1, t_2, \dots, t_m$ and
> $$\frac{\partial u}{\partial t_i} = \frac{\partial u}{\partial x_1}\,\frac{\partial x_1}{\partial t_i} + \frac{\partial u}{\partial x_2}\,\frac{\partial x_2}{\partial t_i} + \cdots + \frac{\partial u}{\partial x_n}\,\frac{\partial x_n}{\partial t_i}$$
> for each $i = 1, 2, \dots, m$. Here $u$ is the dependent variable; $x_1, \dots, x_n$ are the intermediate variables; $t_1, \dots, t_m$ are the independent variables; $t_i$ is the particular independent variable you are differentiating with respect to (all the other $t$'s held fixed); $\partial u/\partial x_j$ is evaluated at the current values of the $x$'s; and $\partial x_j/\partial t_i$ is the rate at which the $j$-th intermediate variable responds to $t_i$.

**Looking ahead.** In matrix language, Theorem 4 says the Jacobian matrix of a composition is the product of the Jacobian matrices: the row of partials $\left[\partial u/\partial x_j\right]$ times the $n \times m$ matrix $\left[\partial x_j/\partial t_i\right]$. In Section 14.6 the Case 1 sum will be recognised as a dot product, $\nabla f \cdot \mathbf{r}'(t)$, which is the gateway to directional derivatives. The same "sum over paths" structure is what backpropagation in neural networks computes, and what an option trader uses when expressing a price's sensitivity to time through the sensitivities to the underlying variables.

### Example 4 — Writing out the rule from a tree

Write out the Chain Rule for the case where $w = f(x, y, z, t)$ and $x = x(u, v)$, $y = y(u, v)$, $z = z(u, v)$, and $t = t(u, v)$.

*Solution.* This is Theorem 4 with $n = 4$ intermediate variables ($x, y, z, t$) and $m = 2$ independent variables ($u, v$). Figure 3 shows the tree. The branch labels are omitted, but it is understood that a branch leading from $y$ down to $u$ carries $\partial y/\partial u$, and so on. Following the four paths from $w$ to $u$, and then the four paths from $w$ to $v$:

$$\frac{\partial w}{\partial u} = \frac{\partial w}{\partial x}\,\frac{\partial x}{\partial u} + \frac{\partial w}{\partial y}\,\frac{\partial y}{\partial u} + \frac{\partial w}{\partial z}\,\frac{\partial z}{\partial u} + \frac{\partial w}{\partial t}\,\frac{\partial t}{\partial u}$$

$$\frac{\partial w}{\partial v} = \frac{\partial w}{\partial x}\,\frac{\partial x}{\partial v} + \frac{\partial w}{\partial y}\,\frac{\partial y}{\partial v} + \frac{\partial w}{\partial z}\,\frac{\partial z}{\partial v} + \frac{\partial w}{\partial t}\,\frac{\partial t}{\partial v}$$

Note that here $t$ is an *intermediate* variable, not time and not an independent variable: names don't decide roles, the tree does.

> **Figure 3 — Tree diagram for Example 4.** Top: $w$. Four branches go down to $x$, $y$, $z$, $t$. Each of these has two branches down to $u$ and $v$, so the bottom row reads $u\ v\ u\ v\ u\ v\ u\ v$. Branch labels are left off.

```
                    w
        ┌─────────┬─┴───────┬─────────┐
        x         y         z         t
       / \       / \       / \       / \
      u   v     u   v     u   v     u   v
```

### Example 5 — Evaluating at a point

If $u = x^4 y + y^2 z^3$, where $x = rse^t$, $y = rs^2 e^{-t}$, and $z = r^2 s \sin t$, find the value of $\partial u/\partial s$ when $r = 2$, $s = 1$, $t = 0$.

*Solution.* The tree (Figure 4) has three intermediate variables $x, y, z$, each branching to $r, s, t$. Following the three paths from $u$ to $s$:

$$\frac{\partial u}{\partial s} = \frac{\partial u}{\partial x}\,\frac{\partial x}{\partial s} + \frac{\partial u}{\partial y}\,\frac{\partial y}{\partial s} + \frac{\partial u}{\partial z}\,\frac{\partial z}{\partial s}$$

The pieces are $\partial u/\partial x = 4x^3 y$, $\partial u/\partial y = x^4 + 2yz^3$, $\partial u/\partial z = 3y^2 z^2$, and $\partial x/\partial s = re^t$, $\partial y/\partial s = 2rse^{-t}$, $\partial z/\partial s = r^2 \sin t$. So

$$\frac{\partial u}{\partial s} = (4x^3 y)(re^t) + (x^4 + 2yz^3)(2rse^{-t}) + (3y^2 z^2)(r^2 \sin t).$$

At $r = 2$, $s = 1$, $t = 0$ the intermediate variables are $x = 2 \cdot 1 \cdot e^0 = 2$, $y = 2 \cdot 1 \cdot e^0 = 2$, $z = 4 \cdot 1 \cdot \sin 0 = 0$. Hence

$$\frac{\partial u}{\partial s} = (4 \cdot 8 \cdot 2)(2) + (16 + 0)(4) + (0)(0) = (64)(2) + (16)(4) + 0 = 192.$$

**Strategy note.** Always compute the values of the intermediate variables first; plugging in early keeps the arithmetic tiny. Here the whole third term dies because $z = 0$ and $\sin 0 = 0$.

> **Figure 4 — Tree diagram for Example 5.** Top: $u$. Three branches to $x$, $y$, $z$; each of these branches to $r$, $s$, $t$, so the bottom row reads $r\ s\ t\ r\ s\ t\ r\ s\ t$.

```
                 u
        ┌────────┼────────┐
        x        y        z
      / | \    / | \    / | \
     r  s  t  r  s  t  r  s  t
```

### Example 6 — An identity for an abstract function

If $g(s, t) = f(s^2 - t^2,\ t^2 - s^2)$ and $f$ is differentiable, show that $g$ satisfies the equation

$$t\,\frac{\partial g}{\partial s} + s\,\frac{\partial g}{\partial t} = 0.$$

*Solution.* We know nothing about $f$ beyond differentiability, so name the inner functions: $x = s^2 - t^2$ and $y = t^2 - s^2$. Then $g(s, t) = f(x, y)$, and the Chain Rule gives

$$\frac{\partial g}{\partial s} = \frac{\partial f}{\partial x}\,\frac{\partial x}{\partial s} + \frac{\partial f}{\partial y}\,\frac{\partial y}{\partial s} = \frac{\partial f}{\partial x}(2s) + \frac{\partial f}{\partial y}(-2s)$$

$$\frac{\partial g}{\partial t} = \frac{\partial f}{\partial x}\,\frac{\partial x}{\partial t} + \frac{\partial f}{\partial y}\,\frac{\partial y}{\partial t} = \frac{\partial f}{\partial x}(-2t) + \frac{\partial f}{\partial y}(2t)$$

Therefore

$$t\,\frac{\partial g}{\partial s} + s\,\frac{\partial g}{\partial t} = \left(2st\,\frac{\partial f}{\partial x} - 2st\,\frac{\partial f}{\partial y}\right) + \left(-2st\,\frac{\partial f}{\partial x} + 2st\,\frac{\partial f}{\partial y}\right) = 0.$$

**Why it had to work.** $g$ depends on $(s,t)$ only through $s^2 - t^2$ (since $t^2 - s^2$ is its negative). So $g$ is constant along the hyperbolas $s^2 - t^2 = c$. The vector $\langle t, s\rangle$ is tangent to those hyperbolas, and the identity says the rate of change of $g$ in that direction is zero. This "the PDE says $g$ is constant along certain curves" viewpoint is the method of characteristics, and Exercises 47 and 49 are the same idea.

### Example 7 — A second derivative through the Chain Rule

If $z = f(x, y)$ has continuous second-order partial derivatives and $x = r^2 + s^2$ and $y = 2rs$, find (a) $\partial z/\partial r$ and (b) $\partial^2 z/\partial r^2$.

*Solution.*

(a) The Chain Rule gives

$$\frac{\partial z}{\partial r} = \frac{\partial z}{\partial x}\,\frac{\partial x}{\partial r} + \frac{\partial z}{\partial y}\,\frac{\partial y}{\partial r} = \frac{\partial z}{\partial x}(2r) + \frac{\partial z}{\partial y}(2s).$$

(b) Differentiate the answer to (a) with respect to $r$. Each term is a product, and $\partial z/\partial x$ and $\partial z/\partial y$ are themselves functions of $x$ and $y$, hence of $r$ and $s$, so the Product Rule gives

> **Equation (5).**
> $$\frac{\partial^2 z}{\partial r^2} = \frac{\partial}{\partial r}\left(2r\,\frac{\partial z}{\partial x} + 2s\,\frac{\partial z}{\partial y}\right) = 2\,\frac{\partial z}{\partial x} + 2r\,\frac{\partial}{\partial r}\left(\frac{\partial z}{\partial x}\right) + 2s\,\frac{\partial}{\partial r}\left(\frac{\partial z}{\partial y}\right)$$
> Here $s$ is held fixed (so $\partial(2s)/\partial r = 0$), and $\partial z/\partial x$, $\partial z/\partial y$ are treated as new functions of $x$ and $y$ that must themselves be differentiated with respect to $r$ via the Chain Rule.

Now apply the Chain Rule again, this time to the function $\partial z/\partial x$ of $x$ and $y$ (Figure 5 shows the same tree as before, with $\partial z/\partial x$ at the top):

$$\frac{\partial}{\partial r}\left(\frac{\partial z}{\partial x}\right) = \frac{\partial}{\partial x}\left(\frac{\partial z}{\partial x}\right)\frac{\partial x}{\partial r} + \frac{\partial}{\partial y}\left(\frac{\partial z}{\partial x}\right)\frac{\partial y}{\partial r} = \frac{\partial^2 z}{\partial x^2}(2r) + \frac{\partial^2 z}{\partial y\,\partial x}(2s)$$

and likewise to $\partial z/\partial y$:

$$\frac{\partial}{\partial r}\left(\frac{\partial z}{\partial y}\right) = \frac{\partial}{\partial x}\left(\frac{\partial z}{\partial y}\right)\frac{\partial x}{\partial r} + \frac{\partial}{\partial y}\left(\frac{\partial z}{\partial y}\right)\frac{\partial y}{\partial r} = \frac{\partial^2 z}{\partial x\,\partial y}(2r) + \frac{\partial^2 z}{\partial y^2}(2s)$$

Put these into Equation 5, and use the equality of the mixed partials (Clairaut's Theorem, valid because the second partials are continuous):

$$\frac{\partial^2 z}{\partial r^2} = 2\,\frac{\partial z}{\partial x} + 2r\left(2r\,\frac{\partial^2 z}{\partial x^2} + 2s\,\frac{\partial^2 z}{\partial y\,\partial x}\right) + 2s\left(2r\,\frac{\partial^2 z}{\partial x\,\partial y} + 2s\,\frac{\partial^2 z}{\partial y^2}\right)$$

$$= 2\,\frac{\partial z}{\partial x} + 4r^2\,\frac{\partial^2 z}{\partial x^2} + 8rs\,\frac{\partial^2 z}{\partial x\,\partial y} + 4s^2\,\frac{\partial^2 z}{\partial y^2}.$$

**The trap this example is built to expose.** The most common wrong answer is to forget that $\partial z/\partial x$ still depends on $r$, and write $\partial^2 z/\partial r^2 = 2\,\partial z/\partial x$. The derivative $\partial z/\partial x$ is not a constant; it is a function evaluated at the moving point $(x, y) = (r^2 + s^2, 2rs)$, so it needs its own Chain Rule. A good habit: after the first differentiation, circle every factor that is "a partial of $f$" and remind yourself each one needs a full tree.

> **Figure 5 — Tree diagram for $\partial z/\partial x$.** Top: $\partial z/\partial x$. Two branches go down to $x$ and $y$; each of those branches to $r$ and $s$. The bottom row reads $r\ s\ r\ s$.

```
          ∂z/∂x
         /     \
        x       y
       / \     / \
      r   s   r   s
```

---

## Implicit differentiation

The Chain Rule also explains, and streamlines, implicit differentiation from Sections 3.5 and 14.3.

### One equation in $x$ and $y$

Suppose an equation $F(x, y) = 0$ defines $y$ implicitly as a differentiable function of $x$: $y = f(x)$ with $F(x, f(x)) = 0$ for all $x$ in the domain of $f$. If $F$ is differentiable, differentiate both sides of $F(x, y) = 0$ with respect to $x$ using Case 1 (here $x$ plays the role of both the independent variable and an intermediate variable):

$$\frac{\partial F}{\partial x}\,\frac{dx}{dx} + \frac{\partial F}{\partial y}\,\frac{dy}{dx} = 0$$

Since $dx/dx = 1$, if $\partial F/\partial y \ne 0$ we can solve for $dy/dx$:

> **Equation (6) — Implicit differentiation, two variables.**
> $$\frac{dy}{dx} = -\frac{\partial F/\partial x}{\partial F/\partial y} = -\frac{F_x}{F_y}$$
> Here $F(x, y)$ is the function whose zero set is the curve; $F_x$, $F_y$ are its partial derivatives evaluated at the point $(x, y)$ on the curve; and $dy/dx$ is the slope of the curve there. The formula is valid where $F_y \ne 0$.

**Geometric reading.** Along the curve $F$ doesn't change, so $F_x\,dx + F_y\,dy = 0$: the step $\langle dx, dy\rangle$ must be perpendicular to $\langle F_x, F_y\rangle$. Section 14.6 will call that vector the gradient and show it is perpendicular to level curves. Where $F_y = 0$ the tangent line is vertical (or something worse happens), and $y$ may fail to be a function of $x$.

**When is the assumption justified?** We assumed $F(x, y) = 0$ really does define $y$ as a function of $x$. The **Implicit Function Theorem** (proved in advanced calculus) guarantees it: if $F$ is defined on a disk containing $(a, b)$, $F(a, b) = 0$, $F_y(a, b) \ne 0$, and $F_x$, $F_y$ are continuous on the disk, then near $(a, b)$ the equation $F(x, y) = 0$ defines $y$ as a function of $x$, and its derivative is given by Equation 6. Think of the unit circle $x^2 + y^2 - 1 = 0$: $F_y = 2y$ vanishes only at $(\pm 1, 0)$, which are exactly the points where the circle can't be written locally as the graph of a function of $x$.

### Example 8 — The folium again

Find $y'$ if $x^3 + y^3 = 6xy$.

*Solution.* Move everything to one side: $F(x, y) = x^3 + y^3 - 6xy = 0$. Then $F_x = 3x^2 - 6y$ and $F_y = 3y^2 - 6x$, so Equation 6 gives

$$\frac{dy}{dx} = -\frac{F_x}{F_y} = -\frac{3x^2 - 6y}{3y^2 - 6x} = -\frac{x^2 - 2y}{y^2 - 2x}.$$

> **Note.** Compare this with Example 2 in Section 3.5, where the same derivative was found by differentiating term by term and solving for $y'$. The formula packages those steps; the answer is identical.

### One equation in $x$, $y$ and $z$

Now suppose $F(x, y, z) = 0$ defines $z$ implicitly as a function $z = f(x, y)$, so $F(x, y, f(x, y)) = 0$ for all $(x, y)$ in the domain of $f$. If $F$ and $f$ are differentiable, differentiate $F(x, y, z) = 0$ with respect to $x$ (holding $y$ fixed) using the Chain Rule:

$$\frac{\partial F}{\partial x}\,\frac{\partial x}{\partial x} + \frac{\partial F}{\partial y}\,\frac{\partial y}{\partial x} + \frac{\partial F}{\partial z}\,\frac{\partial z}{\partial x} = 0$$

But $\dfrac{\partial}{\partial x}(x) = 1$ and $\dfrac{\partial}{\partial x}(y) = 0$ (since $x$ and $y$ are independent), so this becomes

$$\frac{\partial F}{\partial x} + \frac{\partial F}{\partial z}\,\frac{\partial z}{\partial x} = 0.$$

If $\partial F/\partial z \ne 0$, solve for $\partial z/\partial x$; the formula for $\partial z/\partial y$ comes the same way:

> **Equations (7) — Implicit differentiation, three variables.**
> $$\frac{\partial z}{\partial x} = -\frac{\partial F/\partial x}{\partial F/\partial z} = -\frac{F_x}{F_z} \qquad\qquad \frac{\partial z}{\partial y} = -\frac{\partial F/\partial y}{\partial F/\partial z} = -\frac{F_y}{F_z}$$
> Here $F(x, y, z)$ is the function whose zero set is the surface; $F_x$, $F_y$, $F_z$ are its partial derivatives at the point $(x, y, z)$ on the surface; and $\partial z/\partial x$, $\partial z/\partial y$ are the slopes of the surface $z = f(x, y)$ in the $x$- and $y$-directions. Valid where $F_z \ne 0$.

Again a version of the **Implicit Function Theorem** justifies the assumption: if $F$ is defined within a sphere containing $(a, b, c)$, where $F(a, b, c) = 0$, $F_z(a, b, c) \ne 0$, and $F_x$, $F_y$, $F_z$ are continuous inside the sphere, then near $(a, b, c)$ the equation $F(x, y, z) = 0$ defines $z$ as a differentiable function of $x$ and $y$, with partial derivatives given by (7).

**Watch the minus sign.** It's tempting to think "$\partial z/\partial x = F_x/F_z$ because the $\partial F$'s cancel". They don't: the minus sign is real, and it is exactly why Exercise 58 produces the surprising product $-1$ instead of $+1$.

### Example 9 — Partial derivatives of an implicit surface

Find $\dfrac{\partial z}{\partial x}$ and $\dfrac{\partial z}{\partial y}$ if $x^3 + y^3 + z^3 + 6xyz = 1$.

*Solution.* Let $F(x, y, z) = x^3 + y^3 + z^3 + 6xyz - 1$. Then $F_x = 3x^2 + 6yz$, $F_y = 3y^2 + 6xz$, $F_z = 3z^2 + 6xy$, and Equations 7 give

$$\frac{\partial z}{\partial x} = -\frac{F_x}{F_z} = -\frac{3x^2 + 6yz}{3z^2 + 6xy} = -\frac{x^2 + 2yz}{z^2 + 2xy}$$

$$\frac{\partial z}{\partial y} = -\frac{F_y}{F_z} = -\frac{3y^2 + 6xz}{3z^2 + 6xy} = -\frac{y^2 + 2xz}{z^2 + 2xy}$$

> **Note.** Compare with Example 4 in Section 14.3, which found these by differentiating the equation directly with $y$ held fixed. Equations 7 are faster and less error-prone, especially when the equation is long.

**Application.** Implicit relations are everywhere in applied work: an equilibrium price defined by "supply = demand", a bond's yield defined implicitly by "present value of cash flows = price", an implied volatility defined by "model price = market price". In each case the Implicit Function Theorem tells you the quantity is a smooth function of the inputs (where the relevant partial is nonzero), and Equations 6–7 give its sensitivities without ever solving for it explicitly.

---

*End of Unit 2 of Section 14.5. Unit 3 covers the exercises (1–58).*
