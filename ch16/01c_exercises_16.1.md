# Section 16.1 — Exercises

*Covers pp. 1032–1033 of the book (PDF pp. 1060–1061). Full set: Exercises 1–36. I keep Stewart's groupings and numbering; instructions are restated briefly in my own words, with all the mathematics as given.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Sketching vector fields (Exercises 1–10)

**1–10.** Sketch the vector field $\mathbf{F}$ by hand, drawing representative arrows as in Figure 5 (plane fields) or Figure 9 (space fields).

**1.** $\mathbf{F}(x, y) = \tfrac12(\mathbf{i} + \mathbf{j})$

**2.** $\mathbf{F}(x, y) = \mathbf{i} + x\,\mathbf{j}$

**3.** $\mathbf{F}(x, y) = y\,\mathbf{i} + \tfrac12\,\mathbf{j}$

**4.** $\mathbf{F}(x, y) = (x - y)\,\mathbf{i} + x\,\mathbf{j}$

**5.** `[HINT]` $\mathbf{F}(x, y) = \dfrac{y\,\mathbf{i} + x\,\mathbf{j}}{\sqrt{x^2 + y^2}}$

**6.** $\mathbf{F}(x, y) = \dfrac{y\,\mathbf{i} - x\,\mathbf{j}}{\sqrt{x^2 + y^2}}$

**7.** $\mathbf{F}(x, y, z) = \mathbf{k}$

**8.** $\mathbf{F}(x, y, z) = -y\,\mathbf{k}$

**9.** $\mathbf{F}(x, y, z) = x\,\mathbf{k}$

**10.** $\mathbf{F}(x, y, z) = \mathbf{j} - \mathbf{i}$

---

## Matching plane fields with plots (Exercises 11–14)

**11–14.** Match each vector field $\mathbf{F}$ with one of the plots I–IV, and justify each choice.

**11.** `[HINT]` $\mathbf{F}(x, y) = \langle y, x\rangle$

**12.** $\mathbf{F}(x, y) = \langle 1, \sin y\rangle$

**13.** $\mathbf{F}(x, y) = \langle x - 2, x + 1\rangle$

**14.** $\mathbf{F}(x, y) = \langle y, 1/x\rangle$

> **Figure — Plots I–IV for Exercises 11–14.** Four computer plots of plane vector fields. I and III are drawn on $-3 \le x, y \le 3$; II and IV on $-5 \le x, y \le 5$. I: arrows depend only on $x$, pointing left (and slightly down) on the left side and turning to point steeply up on the right side. II: arrows point up-right in the first quadrant, down-left in the third, and across (down-right / up-left) in the other two, a saddle-like pattern. III: arrows point mostly horizontally (right above the $x$-axis, left below it) but become huge and vertical next to the $y$-axis. IV: every arrow has a rightward component, with a vertical wobble that repeats in horizontal bands.

```plot
{ "title": "Plot I", "width": 300, "height": 300, "xRange": [-3, 3], "yRange": [-3, 3], "xStep": 3, "yStep": 3,
  "field": {"dx": "x - 2", "dy": "x + 1", "grid": [10, 10], "mode": "vector", "color": "#d6286f"} }
```

```plot
{ "title": "Plot II", "width": 300, "height": 300, "xRange": [-5, 5], "yRange": [-5, 5], "xStep": 5, "yStep": 5,
  "field": {"dx": "y", "dy": "x", "grid": [10, 10], "mode": "vector", "color": "#d6286f"} }
```

```plot
{ "title": "Plot III", "width": 300, "height": 300, "xRange": [-3, 3], "yRange": [-3, 3], "xStep": 3, "yStep": 3,
  "field": {"dx": "y", "dy": "1/x", "grid": [10, 10], "mode": "vector", "color": "#d6286f"} }
```

```plot
{ "title": "Plot IV", "width": 300, "height": 300, "xRange": [-5, 5], "yRange": [-5, 5], "xStep": 5, "yStep": 5,
  "field": {"dx": "1", "dy": "sin(y)", "grid": [10, 10], "mode": "vector", "color": "#d6286f"} }
```

---

## Matching space fields with plots (Exercises 15–18)

**15–18.** Match each vector field $\mathbf{F}$ on $\mathbb{R}^3$ with one of the plots I–IV, and justify each choice.

**15.** $\mathbf{F}(x, y, z) = \mathbf{i} + 2\,\mathbf{j} + 3\,\mathbf{k}$

**16.** $\mathbf{F}(x, y, z) = \mathbf{i} + 2\,\mathbf{j} + z\,\mathbf{k}$

**17.** `[HINT]` $\mathbf{F}(x, y, z) = x\,\mathbf{i} + y\,\mathbf{j} + 3\,\mathbf{k}$

**18.** $\mathbf{F}(x, y, z) = x\,\mathbf{i} + y\,\mathbf{j} + z\,\mathbf{k}$

> **Figure — Plots I–IV for Exercises 15–18.** Four computer plots of space fields in the cube $-1 \le x, y, z \le 1$. I: arrows all lean the same way horizontally but tilt upward in the top half of the cube and downward in the bottom half. II: arrows radiate outward from the centre of the cube in every direction, longer near the corners. III: arrows all rise steeply but fan outward horizontally away from the vertical axis through the centre. IV: identical parallel arrows filling the cube.

```plot
{ "type": "3d", "title": "Plot I", "width": 320, "height": 300,
  "box": {"x": [-1.3, 1.3], "y": [-1.3, 1.3], "z": [-1.3, 1.3]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [
    {"from":[-1,-1,-1],"to":[-0.796,-0.592,-1.204],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,0],"to":[-0.796,-0.592,0],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,1],"to":[-0.796,-0.592,1.204],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,-1],"to":[-0.796,0.075,-1.204],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,0],"to":[-0.796,0.075,0],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,1],"to":[-0.796,0.075,1.204],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,-1],"to":[-0.796,0.742,-1.204],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,0],"to":[-0.796,0.742,0],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,1],"to":[-0.796,0.742,1.204],"color":"#d6286f","width":1.3},
    {"from":[-1,1,-1],"to":[-0.796,1.408,-1.204],"color":"#d6286f","width":1.3},
    {"from":[-1,1,0],"to":[-0.796,1.408,0],"color":"#d6286f","width":1.3},
    {"from":[-1,1,1],"to":[-0.796,1.408,1.204],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,-1],"to":[-0.129,-0.592,-1.204],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,0],"to":[-0.129,-0.592,0],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,1],"to":[-0.129,-0.592,1.204],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,-1],"to":[-0.129,0.075,-1.204],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,0],"to":[-0.129,0.075,0],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,1],"to":[-0.129,0.075,1.204],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,-1],"to":[-0.129,0.742,-1.204],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,0],"to":[-0.129,0.742,0],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,1],"to":[-0.129,0.742,1.204],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,-1],"to":[-0.129,1.408,-1.204],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,0],"to":[-0.129,1.408,0],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,1],"to":[-0.129,1.408,1.204],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,-1],"to":[0.537,-0.592,-1.204],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,0],"to":[0.537,-0.592,0],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,1],"to":[0.537,-0.592,1.204],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,-1],"to":[0.537,0.075,-1.204],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,0],"to":[0.537,0.075,0],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,1],"to":[0.537,0.075,1.204],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,-1],"to":[0.537,0.742,-1.204],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,0],"to":[0.537,0.742,0],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,1],"to":[0.537,0.742,1.204],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,-1],"to":[0.537,1.408,-1.204],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,0],"to":[0.537,1.408,0],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,1],"to":[0.537,1.408,1.204],"color":"#d6286f","width":1.3},
    {"from":[1,-1,-1],"to":[1.204,-0.592,-1.204],"color":"#d6286f","width":1.3},
    {"from":[1,-1,0],"to":[1.204,-0.592,0],"color":"#d6286f","width":1.3},
    {"from":[1,-1,1],"to":[1.204,-0.592,1.204],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,-1],"to":[1.204,0.075,-1.204],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,0],"to":[1.204,0.075,0],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,1],"to":[1.204,0.075,1.204],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,-1],"to":[1.204,0.742,-1.204],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,0],"to":[1.204,0.742,0],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,1],"to":[1.204,0.742,1.204],"color":"#d6286f","width":1.3},
    {"from":[1,1,-1],"to":[1.204,1.408,-1.204],"color":"#d6286f","width":1.3},
    {"from":[1,1,0],"to":[1.204,1.408,0],"color":"#d6286f","width":1.3},
    {"from":[1,1,1],"to":[1.204,1.408,1.204],"color":"#d6286f","width":1.3}
  ] }
```

```plot
{ "type": "3d", "title": "Plot II", "width": 320, "height": 300,
  "box": {"x": [-1.3, 1.3], "y": [-1.3, 1.3], "z": [-1.3, 1.3]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [
    {"from":[-1,-1,-1],"to":[-1.289,-1.289,-1.289],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,0],"to":[-1.289,-1.289,0],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,1],"to":[-1.289,-1.289,1.289],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,-1],"to":[-1.289,-0.43,-1.289],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,0],"to":[-1.289,-0.43,0],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,1],"to":[-1.289,-0.43,1.289],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,-1],"to":[-1.289,0.43,-1.289],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,0],"to":[-1.289,0.43,0],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,1],"to":[-1.289,0.43,1.289],"color":"#d6286f","width":1.3},
    {"from":[-1,1,-1],"to":[-1.289,1.289,-1.289],"color":"#d6286f","width":1.3},
    {"from":[-1,1,0],"to":[-1.289,1.289,0],"color":"#d6286f","width":1.3},
    {"from":[-1,1,1],"to":[-1.289,1.289,1.289],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,-1],"to":[-0.43,-1.289,-1.289],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,0],"to":[-0.43,-1.289,0],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,1],"to":[-0.43,-1.289,1.289],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,-1],"to":[-0.43,-0.43,-1.289],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,0],"to":[-0.43,-0.43,0],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,1],"to":[-0.43,-0.43,1.289],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,-1],"to":[-0.43,0.43,-1.289],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,0],"to":[-0.43,0.43,0],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,1],"to":[-0.43,0.43,1.289],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,-1],"to":[-0.43,1.289,-1.289],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,0],"to":[-0.43,1.289,0],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,1],"to":[-0.43,1.289,1.289],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,-1],"to":[0.43,-1.289,-1.289],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,0],"to":[0.43,-1.289,0],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,1],"to":[0.43,-1.289,1.289],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,-1],"to":[0.43,-0.43,-1.289],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,0],"to":[0.43,-0.43,0],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,1],"to":[0.43,-0.43,1.289],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,-1],"to":[0.43,0.43,-1.289],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,0],"to":[0.43,0.43,0],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,1],"to":[0.43,0.43,1.289],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,-1],"to":[0.43,1.289,-1.289],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,0],"to":[0.43,1.289,0],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,1],"to":[0.43,1.289,1.289],"color":"#d6286f","width":1.3},
    {"from":[1,-1,-1],"to":[1.289,-1.289,-1.289],"color":"#d6286f","width":1.3},
    {"from":[1,-1,0],"to":[1.289,-1.289,0],"color":"#d6286f","width":1.3},
    {"from":[1,-1,1],"to":[1.289,-1.289,1.289],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,-1],"to":[1.289,-0.43,-1.289],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,0],"to":[1.289,-0.43,0],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,1],"to":[1.289,-0.43,1.289],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,-1],"to":[1.289,0.43,-1.289],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,0],"to":[1.289,0.43,0],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,1],"to":[1.289,0.43,1.289],"color":"#d6286f","width":1.3},
    {"from":[1,1,-1],"to":[1.289,1.289,-1.289],"color":"#d6286f","width":1.3},
    {"from":[1,1,0],"to":[1.289,1.289,0],"color":"#d6286f","width":1.3},
    {"from":[1,1,1],"to":[1.289,1.289,1.289],"color":"#d6286f","width":1.3}
  ] }
```

```plot
{ "type": "3d", "title": "Plot III", "width": 320, "height": 300,
  "box": {"x": [-1.3, 1.3], "y": [-1.3, 1.3], "z": [-1.3, 1.3]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [
    {"from":[-1,-1,-1],"to":[-1.151,-1.151,-0.548],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,0],"to":[-1.151,-1.151,0.452],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,1],"to":[-1.151,-1.151,1.452],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,-1],"to":[-1.151,-0.384,-0.548],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,0],"to":[-1.151,-0.384,0.452],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,1],"to":[-1.151,-0.384,1.452],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,-1],"to":[-1.151,0.384,-0.548],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,0],"to":[-1.151,0.384,0.452],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,1],"to":[-1.151,0.384,1.452],"color":"#d6286f","width":1.3},
    {"from":[-1,1,-1],"to":[-1.151,1.151,-0.548],"color":"#d6286f","width":1.3},
    {"from":[-1,1,0],"to":[-1.151,1.151,0.452],"color":"#d6286f","width":1.3},
    {"from":[-1,1,1],"to":[-1.151,1.151,1.452],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,-1],"to":[-0.384,-1.151,-0.548],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,0],"to":[-0.384,-1.151,0.452],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,1],"to":[-0.384,-1.151,1.452],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,-1],"to":[-0.384,-0.384,-0.548],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,0],"to":[-0.384,-0.384,0.452],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,1],"to":[-0.384,-0.384,1.452],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,-1],"to":[-0.384,0.384,-0.548],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,0],"to":[-0.384,0.384,0.452],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,1],"to":[-0.384,0.384,1.452],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,-1],"to":[-0.384,1.151,-0.548],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,0],"to":[-0.384,1.151,0.452],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,1],"to":[-0.384,1.151,1.452],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,-1],"to":[0.384,-1.151,-0.548],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,0],"to":[0.384,-1.151,0.452],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,1],"to":[0.384,-1.151,1.452],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,-1],"to":[0.384,-0.384,-0.548],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,0],"to":[0.384,-0.384,0.452],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,1],"to":[0.384,-0.384,1.452],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,-1],"to":[0.384,0.384,-0.548],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,0],"to":[0.384,0.384,0.452],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,1],"to":[0.384,0.384,1.452],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,-1],"to":[0.384,1.151,-0.548],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,0],"to":[0.384,1.151,0.452],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,1],"to":[0.384,1.151,1.452],"color":"#d6286f","width":1.3},
    {"from":[1,-1,-1],"to":[1.151,-1.151,-0.548],"color":"#d6286f","width":1.3},
    {"from":[1,-1,0],"to":[1.151,-1.151,0.452],"color":"#d6286f","width":1.3},
    {"from":[1,-1,1],"to":[1.151,-1.151,1.452],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,-1],"to":[1.151,-0.384,-0.548],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,0],"to":[1.151,-0.384,0.452],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,1],"to":[1.151,-0.384,1.452],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,-1],"to":[1.151,0.384,-0.548],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,0],"to":[1.151,0.384,0.452],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,1],"to":[1.151,0.384,1.452],"color":"#d6286f","width":1.3},
    {"from":[1,1,-1],"to":[1.151,1.151,-0.548],"color":"#d6286f","width":1.3},
    {"from":[1,1,0],"to":[1.151,1.151,0.452],"color":"#d6286f","width":1.3},
    {"from":[1,1,1],"to":[1.151,1.151,1.452],"color":"#d6286f","width":1.3}
  ] }
```

```plot
{ "type": "3d", "title": "Plot IV", "width": 320, "height": 300,
  "box": {"x": [-1.3, 1.3], "y": [-1.3, 1.3], "z": [-1.3, 1.3]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [
    {"from":[-1,-1,-1],"to":[-0.866,-0.733,-0.599],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,0],"to":[-0.866,-0.733,0.401],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,1],"to":[-0.866,-0.733,1.401],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,-1],"to":[-0.866,-0.066,-0.599],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,0],"to":[-0.866,-0.066,0.401],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,1],"to":[-0.866,-0.066,1.401],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,-1],"to":[-0.866,0.601,-0.599],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,0],"to":[-0.866,0.601,0.401],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,1],"to":[-0.866,0.601,1.401],"color":"#d6286f","width":1.3},
    {"from":[-1,1,-1],"to":[-0.866,1.267,-0.599],"color":"#d6286f","width":1.3},
    {"from":[-1,1,0],"to":[-0.866,1.267,0.401],"color":"#d6286f","width":1.3},
    {"from":[-1,1,1],"to":[-0.866,1.267,1.401],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,-1],"to":[-0.2,-0.733,-0.599],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,0],"to":[-0.2,-0.733,0.401],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,1],"to":[-0.2,-0.733,1.401],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,-1],"to":[-0.2,-0.066,-0.599],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,0],"to":[-0.2,-0.066,0.401],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,1],"to":[-0.2,-0.066,1.401],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,-1],"to":[-0.2,0.601,-0.599],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,0],"to":[-0.2,0.601,0.401],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,1],"to":[-0.2,0.601,1.401],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,-1],"to":[-0.2,1.267,-0.599],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,0],"to":[-0.2,1.267,0.401],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,1],"to":[-0.2,1.267,1.401],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,-1],"to":[0.467,-0.733,-0.599],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,0],"to":[0.467,-0.733,0.401],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,1],"to":[0.467,-0.733,1.401],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,-1],"to":[0.467,-0.066,-0.599],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,0],"to":[0.467,-0.066,0.401],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,1],"to":[0.467,-0.066,1.401],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,-1],"to":[0.467,0.601,-0.599],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,0],"to":[0.467,0.601,0.401],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,1],"to":[0.467,0.601,1.401],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,-1],"to":[0.467,1.267,-0.599],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,0],"to":[0.467,1.267,0.401],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,1],"to":[0.467,1.267,1.401],"color":"#d6286f","width":1.3},
    {"from":[1,-1,-1],"to":[1.134,-0.733,-0.599],"color":"#d6286f","width":1.3},
    {"from":[1,-1,0],"to":[1.134,-0.733,0.401],"color":"#d6286f","width":1.3},
    {"from":[1,-1,1],"to":[1.134,-0.733,1.401],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,-1],"to":[1.134,-0.066,-0.599],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,0],"to":[1.134,-0.066,0.401],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,1],"to":[1.134,-0.066,1.401],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,-1],"to":[1.134,0.601,-0.599],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,0],"to":[1.134,0.601,0.401],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,1],"to":[1.134,0.601,1.401],"color":"#d6286f","width":1.3},
    {"from":[1,1,-1],"to":[1.134,1.267,-0.599],"color":"#d6286f","width":1.3},
    {"from":[1,1,0],"to":[1.134,1.267,0.401],"color":"#d6286f","width":1.3},
    {"from":[1,1,1],"to":[1.134,1.267,1.401],"color":"#d6286f","width":1.3}
  ] }
```

---

## Plotting with a CAS (Exercises 19–20)

**19.** `[CAS]` If your CAS can plot vector fields (in Maple the command is `fieldplot`, in Mathematica `PlotVectorField`), use it to plot
$$\mathbf{F}(x, y) = (y^2 - 2xy)\,\mathbf{i} + (3xy - 6x^2)\,\mathbf{j}.$$
Account for what you see by finding the set of points $(x, y)$ where $\mathbf{F}(x, y) = \mathbf{0}$.

**20.** `[CAS]` Let $\mathbf{F}(\mathbf{x}) = (r^2 - 2r)\,\mathbf{x}$, where $\mathbf{x} = \langle x, y\rangle$ and $r = |\mathbf{x}|$. Plot this field with a CAS over several different domains until the behaviour is clear. Describe the plot and explain it by finding the points where $\mathbf{F}(\mathbf{x}) = \mathbf{0}$.

---

## Gradient vector fields (Exercises 21–24)

**21–24.** Find the gradient vector field of $f$.

**21.** $f(x, y) = x e^{xy}$

**22.** $f(x, y) = \tan(3x - 4y)$

**23.** `[HINT]` $f(x, y, z) = \sqrt{x^2 + y^2 + z^2}$

**24.** $f(x, y, z) = x\cos(y/z)$

---

## Gradient field and sketch (Exercises 25–26)

**25–26.** Find $\nabla f$ and sketch it.

**25.** $f(x, y) = x^2 - y$

**26.** $f(x, y) = \sqrt{x^2 + y^2}$

---

## Gradient field with contour map (Exercises 27–28)

**27–28.** `[CAS]` Plot the gradient vector field of $f$ on the same axes as a contour map of $f$, and explain how the two pictures are related.

**27.** `[CAS]` $f(x, y) = \sin x + \sin y$

**28.** `[CAS]` $f(x, y) = \sin(x + y)$

---

## Matching functions with gradient fields (Exercises 29–32)

**29–32.** Match each function $f$ with the plot (I–IV) of its gradient vector field, and justify each choice.

**29.** `[HINT]` $f(x, y) = x^2 + y^2$

**30.** $f(x, y) = x(x + y)$

**31.** $f(x, y) = (x + y)^2$

**32.** $f(x, y) = \sin\sqrt{x^2 + y^2}$

> **Figure — Plots I–IV for Exercises 29–32.** Four gradient-field plots on $-4 \le x, y \le 4$. I: a pattern with circular symmetry whose arrows reverse direction as you move outward (outward near the centre, inward in a middle ring, outward again near the corners). II: all arrows parallel to the line $y = x$, pointing up-right above the line $y = -x$ and down-left below it, vanishing along $y = -x$. III: arrows pointing straight away from the origin, growing with distance. IV: a skewed saddle-like pattern, with arrows pointing roughly right on the right side and left on the left side, tilted by the position.

```plot
{ "title": "Plot I", "width": 300, "height": 300, "xRange": [-4, 4], "yRange": [-4, 4], "xStep": 4, "yStep": 4,
  "field": {"dx": "x*cos(sqrt(x*x+y*y))/sqrt(x*x+y*y)", "dy": "y*cos(sqrt(x*x+y*y))/sqrt(x*x+y*y)", "grid": [10, 10], "mode": "vector", "color": "#d6286f"} }
```

```plot
{ "title": "Plot II", "width": 300, "height": 300, "xRange": [-4, 4], "yRange": [-4, 4], "xStep": 4, "yStep": 4,
  "field": {"dx": "2*(x+y)", "dy": "2*(x+y)", "grid": [10, 10], "mode": "vector", "color": "#d6286f"} }
```

```plot
{ "title": "Plot III", "width": 300, "height": 300, "xRange": [-4, 4], "yRange": [-4, 4], "xStep": 4, "yStep": 4,
  "field": {"dx": "2*x", "dy": "2*y", "grid": [10, 10], "mode": "vector", "color": "#d6286f"} }
```

```plot
{ "title": "Plot IV", "width": 300, "height": 300, "xRange": [-4, 4], "yRange": [-4, 4], "xStep": 4, "yStep": 4,
  "field": {"dx": "2*x + y", "dy": "x", "grid": [10, 10], "mode": "vector", "color": "#d6286f"} }
```

---

## Particles in a velocity field and flow lines (Exercises 33–36)

**33.** A particle moves in the velocity field $\mathbf{V}(x, y) = \langle x^2, x + y^2\rangle$. At time $t = 3$ it is at $(2, 1)$. Estimate where it is at time $t = 3.01$.

**34.** A particle moving in the velocity field
$$\mathbf{F}(x, y) = \langle xy - 2,\; y^2 - 10\rangle$$
is at $(1, 3)$ at time $t = 1$. Find its approximate position at time $t = 1.05$.

**35.** `[HINT]` The **flow lines** (or **streamlines**) of a vector field are the paths traced by a particle whose velocity field is the given field; so the vectors of the field are tangent to the flow lines.
(a) Sketch $\mathbf{F}(x, y) = x\,\mathbf{i} - y\,\mathbf{j}$ and use the sketch to draw some flow lines. Can you guess their equations?
(b) If a flow line has parametric equations $x = x(t)$, $y = y(t)$, explain why $dx/dt = x$ and $dy/dt = -y$. Solve these differential equations to find the flow line through $(1, 1)$.

**36.** (a) Sketch $\mathbf{F}(x, y) = \mathbf{i} + x\,\mathbf{j}$ and then some of its flow lines. What shape do the flow lines seem to have?
(b) If the flow lines have parametric equations $x = x(t)$, $y = y(t)$, which differential equations do $x$ and $y$ satisfy? Deduce that $dy/dx = x$.
(c) A particle starts at the origin in the velocity field $\mathbf{F}$. Find an equation of its path.

---

## Study guide

**Must-do list.**

- **1, 4, 5, 6** — hand-sketching plane fields. 5 and 6 are unit-length fields (the denominator is $|\mathbf{x}|$), so only directions matter; 6 is a normalised rotation like Example 1, 5 is a normalised saddle.
- **7–10** — space fields that are easy because only one or two components are nonzero; a good check that you can read $\mathbf{i}, \mathbf{j}, \mathbf{k}$ geometrically.
- **11–14 and 15–18** — matching. Use the reading checklist from Unit 1: where is $\mathbf{F} = \mathbf{0}$, what are the signs of the components, which variables does the field ignore? A component that is constant (like the $3\,\mathbf{k}$ in 15 and 17) or that blows up (like $1/x$ in 14) is usually the giveaway.
- **21–24** — straight partial differentiation; 23 gives the important result $\nabla|\mathbf{x}| = \mathbf{x}/|\mathbf{x}|$ (the unit radial field).
- **29–32** — combine gradient computation with the matching skill; also notice in Plot I how $\cos r$ changes sign.
- **33–34** — linear approximation: $\mathbf{x}(t + \Delta t) \approx \mathbf{x}(t) + \Delta t\,\mathbf{V}(\mathbf{x}(t))$. This one step is Euler's method (Section 9.2) for systems.
- **35–36** — flow lines lead straight into differential equations; they show that "follow the field" means "solve $\mathbf{x}'(t) = \mathbf{F}(\mathbf{x}(t))$".

**Optional / CAS:** 19, 20, 27, 28 if you have plotting software; otherwise compute where $\mathbf{F} = \mathbf{0}$ by hand, which is the real content.

---

*End of Section 16.1. Section 16.2 introduces line integrals.*
