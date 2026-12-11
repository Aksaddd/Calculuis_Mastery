# Section 10.1 — Curves Defined by Parametric Equations (II)

*Covers pp. 624–626 of the book (PDF pp. 652–654). Using a graphing device for parametric curves, the cycloid and its famous history, and how to investigate a whole family of parametric curves at once. Examples 6–8, Figures 9–17.*

---

## Graphing devices

Graphing calculators and computer software handle parametric equations directly, and it pays to *watch* one draw: points appear in order of increasing parameter, so you see the direction of travel, where the curve speeds up, and where it doubles back — information a finished static picture hides.

### Example 6 — Graphing $x = y^4 - 3y^2$

Use a graphing device to graph the curve $x = y^4 - 3y^2$.

*Solution.* The equation gives $x$ as a function of $y$, which most graphers cannot plot directly. Make $y$ itself the parameter: put $t = y$. Then
$$x = t^4 - 3t^2 \qquad y = t$$
and graphing these parametric equations gives Figure 9. The alternative would be to solve $x = y^4 - 3y^2$ for $y$ — a quadratic in $y^2$, giving $y^2 = \tfrac{3 \pm \sqrt{9 + 4x}}{2}$ and hence four separate functions $y = \pm\sqrt{\cdot}$ — and graph each piece. The parametric route is far easier.

> **Figure 9 — x = y⁴ − 3y².** Viewing rectangle $[-3, 3]$ by $[-3, 3]$. A curve symmetric about the $x$-axis that looks like a sideways "W": it passes through the origin (where it crosses itself vertically), bulges left to $x = -9/4$ at $y = \pm\sqrt{3/2} \approx \pm 1.22$, crosses the $y$-axis again at $y = \pm\sqrt 3 \approx \pm 1.73$, and then runs off to the right at the top and bottom.

```plot
{ "title": "Figure 9 — x = t⁴ − 3t², y = t", "width": 360, "height": 360, "xRange": [-3, 3], "yRange": [-3, 3],
  "curves": [{"param": {"x": "t^4 - 3*t^2", "y": "t"}, "t": [-1.97, 1.97], "arrow": true}],
  "points": [{"x": -2.25, "y": 1.2247, "label": "(−9/4, √(3/2))"}, {"x": -2.25, "y": -1.2247}] }
```

The same trick works in general:

> **Note (graphing $x = g(y)$; graphs as parametric curves).** To graph an equation of the form $x = g(y)$, use the parametric equations
> $$x = g(t) \qquad y = t$$
> And conversely, every ordinary graph $y = f(x)$ is a parametric curve too:
> $$x = t \qquad y = f(t)$$
> In both, $t$ is simply a renamed copy of the independent variable, and $f$, $g$ are the given functions. So parametric curves include everything you have drawn so far.

Graphing devices really earn their keep on curves that no one could sketch by hand, like those in Figures 10–12.

> **Figure 10 — x = t + 2 sin 2t, y = t + 2 cos 5t.** Viewing rectangle $[-6.5, 6.5]$ by $[-8, 8]$. A curve that drifts up along the line $y = x$ while wiggling: the horizontal coordinate oscillates slowly (frequency 2) and the vertical one quickly (frequency 5), producing a chain of irregular small loops along the diagonal.

```plot
{ "title": "Figure 10 — x = t + 2 sin 2t, y = t + 2 cos 5t", "width": 360, "height": 400, "xRange": [-6.5, 6.5], "yRange": [-8, 8],
  "curves": [{"param": {"x": "t + 2*sin(2*t)", "y": "t + 2*cos(5*t)"}, "t": [-6.2, 6.2], "samples": 2000}] }
```

> **Figure 11 — x = 1.5 cos t − cos 30t, y = 1.5 sin t − sin 30t.** Viewing rectangle $[-2.5, 2.5]$ by $[-2.5, 2.5]$. A circle of radius $1.5$ with a fast, small circular motion of radius 1 superimposed, producing a ring of about 29 overlapping petal-like loops that sweep between radius $0.5$ and $2.5$ — a spirograph pattern.

```plot
{ "title": "Figure 11 — x = 1.5 cos t − cos 30t, y = 1.5 sin t − sin 30t", "width": 360, "height": 360, "xRange": [-2.5, 2.5], "yRange": [-2.5, 2.5],
  "curves": [{"param": {"x": "1.5*cos(t) - cos(30*t)", "y": "1.5*sin(t) - sin(30*t)"}, "t": [0, 6.2832], "samples": 4000}] }
```

> **Figure 12 — x = sin(t + cos 100t), y = cos(t + sin 100t).** Viewing rectangle $[-1, 1]$ by $[-1, 1]$. A dense, woven pattern filling a ring around the unit circle: the slow angle $t$ carries the point around the circle while the very fast terms $\cos 100t$ and $\sin 100t$ jiggle it back and forth, so the curve criss-crosses itself thousands of times.

```plot
{ "title": "Figure 12 — x = sin(t + cos 100t), y = cos(t + sin 100t)", "width": 360, "height": 360, "xRange": [-1, 1], "yRange": [-1, 1],
  "curves": [{"param": {"x": "sin(t + cos(100*t))", "y": "cos(t + sin(100*t))"}, "t": [0, 6.2832], "samples": 20000, "width": 0.6}] }
```

Parametric curves are also the workhorse of **computer-aided design (CAD)**. In the Laboratory Project after Section 10.2 you will meet **Bézier curves**, the polynomial parametric curves used to design car bodies and other manufactured shapes and to describe the outlines of letters in printers and digital fonts.

---

## The cycloid

### Example 7 — Parametric equations of the cycloid

A circle rolls along a straight line. The path traced by a fixed point $P$ on its rim is called a **cycloid** (Figure 13). If the circle has radius $r$, rolls along the $x$-axis, and $P$ is at the origin at one moment, find parametric equations for the cycloid.

> **Figure 13 — A cycloid.** Several arches of the curve traced by a point $P$ on the rim of a rolling circle, with the circle drawn in three positions and the position of $P$ marked on each (once near the start of an arch, once at the top of the arch, once on its way down the next).

```plot
{ "title": "Figure 13 — the cycloid traced by P (r = 1)", "width": 520, "height": 220, "xRange": [-0.5, 13], "yRange": [-0.3, 2.6],
  "curves": [{"param": {"x": "t - sin(t)", "y": "1 - cos(t)"}, "t": [0, 12.566], "arrow": true},
             {"param": {"x": "1 + cos(t)", "y": "1 + sin(t)"}, "t": [0, 6.2832], "color": "#888", "width": 1},
             {"param": {"x": "3.1416 + cos(t)", "y": "1 + sin(t)"}, "t": [0, 6.2832], "color": "#888", "width": 1},
             {"param": {"x": "8 + cos(t)", "y": "1 + sin(t)"}, "t": [0, 6.2832], "color": "#888", "width": 1}],
  "points": [{"x": 0.159, "y": 0.460, "label": "P"}, {"x": 3.1416, "y": 2, "label": "P"}, {"x": 7.011, "y": 1.146, "label": "P"}] }
```

*Solution.* **Choose the parameter.** Use the angle $\theta$ through which the circle has rotated, with $\theta = 0$ when $P$ is at the origin. (Time would work too, but the angle makes the geometry clean.)

**Where is the centre?** Suppose the circle has turned through $\theta$ radians. It rolls without slipping, so the distance it has moved along the line equals the length of rim that has touched the line (Figure 14):
$$|OT| = \text{arc } PT = r\theta$$
where $O$ is the origin, $T$ is the current point of contact with the $x$-axis, and $r\theta$ is the arc length of a circle of radius $r$ subtended by angle $\theta$. So the centre is $C(r\theta, r)$.

**Where is $P$?** Let $P = (x, y)$, and let $Q$ be the foot of the perpendicular from $P$ to the vertical line $CT$. In the right triangle $PQC$, the angle at $C$ is $\theta$ and the hypotenuse is $r$, so $|PQ| = r\sin\theta$ and $|QC| = r\cos\theta$. Reading off Figure 14,
$$x = |OT| - |PQ| = r\theta - r\sin\theta = r(\theta - \sin\theta)$$
$$y = |TC| - |QC| = r - r\cos\theta = r(1 - \cos\theta)$$

> **Figure 14 — Deriving the cycloid's equations.** The circle after rotating through angle $\theta$ (drawn with $r = 1$, $\theta = 1.2$): contact point $T$ on the $x$-axis with $|OT| = r\theta$, centre $C(r\theta, r)$, the radius $CP$ making angle $\theta$ with the downward vertical $CT$, and $Q$ on $CT$ level with $P$. The coordinates $x$ and $y$ of $P$ are marked, and the arc of the cycloid from $O$ to $P$ is shown.

```plot
{ "title": "Figure 14 — the circle after turning through θ", "width": 420, "height": 300, "xRange": [-0.5, 3], "yRange": [-0.3, 2.3],
  "curves": [{"param": {"x": "1.2 + cos(t)", "y": "1 + sin(t)"}, "t": [0, 6.2832], "color": "#888", "width": 1},
             {"param": {"x": "t - sin(t)", "y": "1 - cos(t)"}, "t": [0, 1.2], "arrow": true}],
  "lines": [],
  "arrows": [{"from": [1.2, 1], "to": [0.268, 0.638], "color": "#b04a2f", "label": "r"}],
  "fills": [{"polygon": [[0.268, 0.638], [1.2, 0.638], [1.2, 1]], "opacity": 0.12}],
  "points": [{"x": 0, "y": 0, "label": "O"}, {"x": 1.2, "y": 0, "label": "T"}, {"x": 1.2, "y": 1, "label": "C(rθ, r)"},
             {"x": 0.268, "y": 0.638, "label": "P"}, {"x": 1.2, "y": 0.638, "label": "Q"}],
  "annotations": [{"x": 1.05, "y": 0.86, "text": "θ"}, {"x": 0.6, "y": -0.15, "text": "rθ"}] }
```

Therefore the cycloid is

> **Equations (1) — The cycloid.**
> $$x = r(\theta - \sin\theta) \qquad y = r(1 - \cos\theta) \qquad \theta \in \mathbb{R}$$
> Here $r$ is the radius of the rolling circle and $\theta$ is the angle (in radians) through which it has turned since $P$ was at the origin.

One full turn of the circle, $0 \le \theta \le 2\pi$, produces one arch: from $(0, 0)$ up to the top $(\pi r, 2r)$ and down to $(2\pi r, 0)$. Figure 14 shows only the case $0 < \theta < \pi/2$, but the same equations hold for every $\theta$ (you check the case $\pi/2 < \theta < \pi$ in Exercise 39). You *could* eliminate $\theta$ — from $y$, $\theta = \cos^{-1}(1 - y/r)$, and substitute — but the resulting Cartesian equation is ugly and only covers half an arch at a time; the parametric form is the one everyone uses.

Two features to notice now, because Section 10.2 will compute them: at $\theta = 0, 2\pi, 4\pi, \dots$ the curve has sharp points (**cusps**) where $P$ momentarily stops; and at the top of each arch $P$ moves at twice the speed of the circle's centre.

### The brachistochrone and the tautochrone

The cycloid has a remarkable history. Galileo was among the first to study it, suggesting it as a shape for bridges and trying to find the area under one arch (you will do this easily in Section 10.2). Later it turned out to answer two celebrated physics problems.

- **The brachistochrone problem** ("shortest time"), posed by John Bernoulli in 1696: along which curve will a bead slide, under gravity alone, from a point $A$ to a lower point $B$ not directly below it, in the *least* time? The answer is not the straight line but an inverted arch of a cycloid (Figure 15). Intuitively, the cycloid drops steeply at first, so the bead picks up speed early and then uses it over the longer path.

> **Figure 15 — The brachistochrone.** Points $A$ (upper left) and $B$ (lower right). The fastest path from $A$ to $B$ is part of an upside-down cycloid arch, starting vertically downward at $A$; the straight segment $AB$ is drawn dashed for comparison.

```plot
{ "title": "Figure 15 — the cycloid from A to B", "width": 400, "height": 280, "xRange": [-0.4, 2.4], "yRange": [-2.2, 0.4],
  "curves": [{"param": {"x": "t - sin(t)", "y": "-(1 - cos(t))"}, "t": [0, 2.5], "arrow": true, "label": "cycloid"},
             {"data": [[0, 0], [1.902, -1.801]], "mode": "line", "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0, "y": 0, "label": "A"}, {"x": 1.902, "y": -1.801, "label": "B"}] }
```

- **The tautochrone problem** ("same time"), solved earlier by the Dutch physicist Christiaan Huygens: on an inverted cycloid, a bead released from rest reaches the bottom in the *same* time no matter where it starts (Figure 16). Huygens, who invented the pendulum clock, proposed making the pendulum bob swing along a cycloidal arc, so that a swing takes the same time whether it is wide or narrow — the key to an accurate clock.

> **Figure 16 — The tautochrone.** An inverted cycloid arch (a bowl) with beads $P$ placed at several heights on both sides; each takes the same time to slide to the lowest point.

```plot
{ "title": "Figure 16 — beads P on an inverted cycloid", "width": 460, "height": 240, "xRange": [-0.3, 6.6], "yRange": [-2.4, 0.4],
  "curves": [{"param": {"x": "t - sin(t)", "y": "-(1 - cos(t))"}, "t": [0, 6.2832]}],
  "points": [{"x": 0.0, "y": 0.0, "label": "P"}, {"x": 0.503, "y": -0.929, "label": "P"}, {"x": 3.1416, "y": -2.0, "style": "open", "label": "bottom"},
             {"x": 5.712, "y": -1.0, "label": "P"}, {"x": 6.206, "y": -0.291, "label": "P"}] }
```

Both facts are proved with the calculus of variations, well beyond this course, but they are good reminders that "which curve?" can be as natural a question as "which number?".

---

## Families of parametric curves

### Example 8 — The conchoids of Nicomedes

Investigate the family of curves with parametric equations
$$x = a + \cos t \qquad y = a\tan t + \sin t$$
where $a$ is a constant (the family parameter) and $t$ is the curve parameter. What do the members have in common? How does the shape change as $a$ increases?

*Solution.* Graph several members with a graphing device: Figure 17 shows $a = -2, -1, -0.5, -0.2, 0, 0.5, 1, 2$, each in the viewing rectangle $[-4, 4]$ by $[-4, 4]$.

**What they share.** Every member except $a = 0$ has **two branches**, and both branches approach the **vertical asymptote $x = a$** from the left and the right. You can see why from the equations: as $t \to \pi/2$ (or $3\pi/2$), $\cos t \to 0$ so $x \to a$, while $\tan t \to \pm\infty$ so $y \to \pm\infty$ whenever $a \ne 0$. The branch with $\cos t > 0$ lies to the right of the asymptote and the branch with $\cos t < 0$ to the left.

**How the shape changes as $a$ increases.**

- $a < -1$: both branches are smooth.
- $a = -1$: the right branch develops a sharp point, a **cusp**.
- $-1 < a < 0$: the cusp opens into a **loop**, which grows as $a$ approaches $0$.
- $a = 0$: the two branches merge into a **circle** — with $a = 0$ the equations are $x = \cos t$, $y = \sin t$, exactly Example 2.
- $0 < a < 1$: the *left* branch has a loop, which shrinks as $a$ increases …
- $a = 1$: … until it becomes a cusp.
- $a > 1$: both branches are smooth again, and they straighten out (become less curved) as $a$ grows.

**Symmetry.** The curve for $-a$ is the reflection in the $y$-axis of the curve for $a$. Check: replacing $a$ by $-a$ and $t$ by $\pi - t$ sends $(x, y) = (a + \cos t,\ a\tan t + \sin t)$ to $(-a - \cos t,\ a\tan t + \sin t) = (-x, y)$, since $\cos(\pi - t) = -\cos t$, $\tan(\pi - t) = -\tan t$, $\sin(\pi - t) = \sin t$.

These curves are the **conchoids of Nicomedes**, named after the ancient Greek scholar who studied them; he chose the name because the outer branch resembles a conch or mussel shell.

> **Figure 17 — Members of the family x = a + cos t, y = a tan t + sin t,** all graphed in the viewing rectangle $[-4, 4]$ by $[-4, 4]$. Eight small panels, for $a = -2, -1, -0.5, -0.2$ (top row) and $a = 0, 0.5, 1, 2$ (bottom row); each shows the two branches and the dashed asymptote $x = a$, except $a = 0$, a circle. Below, the members are drawn in pairs $a$ and $-a$ (or $-0.2$ with $0$), which also shows the reflection symmetry.

```plot
{ "title": "Figure 17 — a = −2 (blue) and a = 2 (red)", "width": 300, "height": 300, "xRange": [-4, 4], "yRange": [-4, 4],
  "curves": [{"param": {"x": "-2 + cos(t)", "y": "-2*tan(t) + sin(t)"}, "t": [-1.45, 1.45]},
             {"param": {"x": "-2 + cos(t)", "y": "-2*tan(t) + sin(t)"}, "t": [1.69, 4.59]},
             {"param": {"x": "2 + cos(t)", "y": "2*tan(t) + sin(t)"}, "t": [-1.45, 1.45], "color": "#b04a2f"},
             {"param": {"x": "2 + cos(t)", "y": "2*tan(t) + sin(t)"}, "t": [1.69, 4.59], "color": "#b04a2f"}],
  "lines": [{"type": "vertical", "x": -2, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 2, "color": "#888", "dash": "4 4"}] }
```

```plot
{ "title": "Figure 17 — a = −1 (blue) and a = 1 (red): cusps", "width": 300, "height": 300, "xRange": [-4, 4], "yRange": [-4, 4],
  "curves": [{"param": {"x": "-1 + cos(t)", "y": "-tan(t) + sin(t)"}, "t": [-1.4, 1.4]},
             {"param": {"x": "-1 + cos(t)", "y": "-tan(t) + sin(t)"}, "t": [1.74, 4.54]},
             {"param": {"x": "1 + cos(t)", "y": "tan(t) + sin(t)"}, "t": [-1.4, 1.4], "color": "#b04a2f"},
             {"param": {"x": "1 + cos(t)", "y": "tan(t) + sin(t)"}, "t": [1.74, 4.54], "color": "#b04a2f"}],
  "lines": [{"type": "vertical", "x": -1, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"}] }
```

```plot
{ "title": "Figure 17 — a = −0.5 (blue) and a = 0.5 (red): loops", "width": 300, "height": 300, "xRange": [-4, 4], "yRange": [-4, 4],
  "curves": [{"param": {"x": "-0.5 + cos(t)", "y": "-0.5*tan(t) + sin(t)"}, "t": [-1.44, 1.44]},
             {"param": {"x": "-0.5 + cos(t)", "y": "-0.5*tan(t) + sin(t)"}, "t": [1.70, 4.58]},
             {"param": {"x": "0.5 + cos(t)", "y": "0.5*tan(t) + sin(t)"}, "t": [-1.44, 1.44], "color": "#b04a2f"},
             {"param": {"x": "0.5 + cos(t)", "y": "0.5*tan(t) + sin(t)"}, "t": [1.70, 4.58], "color": "#b04a2f"}],
  "lines": [{"type": "vertical", "x": -0.5, "color": "#888", "dash": "4 4"}, {"type": "vertical", "x": 0.5, "color": "#888", "dash": "4 4"}] }
```

```plot
{ "title": "Figure 17 — a = −0.2 (blue, large loop) and a = 0 (red, circle)", "width": 300, "height": 300, "xRange": [-4, 4], "yRange": [-4, 4],
  "curves": [{"param": {"x": "-0.2 + cos(t)", "y": "-0.2*tan(t) + sin(t)"}, "t": [-1.52, 1.52]},
             {"param": {"x": "-0.2 + cos(t)", "y": "-0.2*tan(t) + sin(t)"}, "t": [1.62, 4.66]},
             {"param": {"x": "cos(t)", "y": "sin(t)"}, "t": [0, 6.2832], "color": "#b04a2f"}],
  "lines": [{"type": "vertical", "x": -0.2, "color": "#888", "dash": "4 4"}] }
```

**Why this example matters.** "Investigate a family" is a genuine research habit: vary one constant, watch for the values where the picture changes *qualitatively* (smooth → cusp → loop), and explain what you see from the equations. Exercises 47–50 and the Laboratory Project ask you to do exactly this. The same habit appears in applied work as *sensitivity analysis* or *bifurcation analysis*: the interesting values of a parameter are the ones where the behaviour changes type.

---

*End of Unit 2 of Section 10.1. Unit 3 covers Exercises 1–50 and the Laboratory Project "Running Circles Around Circles".*
