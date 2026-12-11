# Section 16.1 — Physical Fields, Gradient Fields and Conservative Fields

*Covers pp. 1029–1032 of the book (PDF pp. 1057–1060). This unit looks at computer-drawn fields in space, builds the velocity, gravitational and electric fields of physics, and introduces gradient fields, conservative fields and potential functions. Examples 3–6.*

---

## Three-dimensional fields drawn by computer

Example 2 was easy because $\mathbf{F} = z\,\mathbf{k}$ has a single component. Almost every other field in space is hopeless to sketch by hand, so you lean on software. The three plots below (each drawn in the cube $-1 \le x, y, z \le 1$ or similar) are worth studying side by side.

- Figures 10 and 11 have nearly the same formula; the only change is that the $\mathbf{j}$-component $z$ of Figure 10 is replaced by the constant $-2$ in Figure 11. That constant drags *every* arrow of Figure 11 toward the negative $y$-direction, so the swirling pattern of Figure 10 becomes a steady drift.
- In Figure 12, read the field as a velocity: the $\mathbf{k}$-component $z/4$ is positive for $z > 0$, so particles are carried **upward**, while the horizontal part $\langle y/z, -x/z\rangle$ is a rotation (perpendicular to $\langle x, y\rangle$, like Example 1 but with the opposite sign) that turns particles **clockwise** about the $z$-axis as seen from above. The result is an upward spiral.

> **Figure 10 — $\mathbf{F}(x, y, z) = y\,\mathbf{i} + z\,\mathbf{j} + x\,\mathbf{k}$.** A computer plot in the box $-1 \le x, y, z \le 1$: arrows of varying length swirl around a diagonal axis through the box, short near the centre and long near the corners.

```plot
{ "type": "3d", "title": "Figure 10 — F = y i + z j + x k", "width": 400, "height": 380,
  "box": {"x": [-1.3, 1.3], "y": [-1.3, 1.3], "z": [-1.3, 1.3]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [
    {"from":[-1,-1,-1],"to":[-1.26,-1.26,-1.26],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,-0.333],"to":[-1.26,-1.087,-0.593],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,0.333],"to":[-1.26,-0.913,0.074],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,1],"to":[-1.26,-0.74,0.74],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,-1],"to":[-1.087,-0.593,-1.26],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,-0.333],"to":[-1.087,-0.42,-0.593],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,0.333],"to":[-1.087,-0.247,0.074],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,1],"to":[-1.087,-0.074,0.74],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,-1],"to":[-0.913,0.074,-1.26],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,-0.333],"to":[-0.913,0.247,-0.593],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,0.333],"to":[-0.913,0.42,0.074],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,1],"to":[-0.913,0.593,0.74],"color":"#d6286f","width":1.3},
    {"from":[-1,1,-1],"to":[-0.74,0.74,-1.26],"color":"#d6286f","width":1.3},
    {"from":[-1,1,-0.333],"to":[-0.74,0.913,-0.593],"color":"#d6286f","width":1.3},
    {"from":[-1,1,0.333],"to":[-0.74,1.087,0.074],"color":"#d6286f","width":1.3},
    {"from":[-1,1,1],"to":[-0.74,1.26,0.74],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,-1],"to":[-0.593,-1.26,-1.087],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,-0.333],"to":[-0.593,-1.087,-0.42],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,0.333],"to":[-0.593,-0.913,0.247],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,1],"to":[-0.593,-0.74,0.913],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,-1],"to":[-0.42,-0.593,-1.087],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,-0.333],"to":[-0.42,-0.42,-0.42],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,0.333],"to":[-0.42,-0.247,0.247],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,1],"to":[-0.42,-0.074,0.913],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,-1],"to":[-0.247,0.074,-1.087],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,-0.333],"to":[-0.247,0.247,-0.42],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,0.333],"to":[-0.247,0.42,0.247],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,1],"to":[-0.247,0.593,0.913],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,-1],"to":[-0.074,0.74,-1.087],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,-0.333],"to":[-0.074,0.913,-0.42],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,0.333],"to":[-0.074,1.087,0.247],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,1],"to":[-0.074,1.26,0.913],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,-1],"to":[0.074,-1.26,-0.913],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,-0.333],"to":[0.074,-1.087,-0.247],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,0.333],"to":[0.074,-0.913,0.42],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,1],"to":[0.074,-0.74,1.087],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,-1],"to":[0.247,-0.593,-0.913],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,-0.333],"to":[0.247,-0.42,-0.247],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,0.333],"to":[0.247,-0.247,0.42],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,1],"to":[0.247,-0.074,1.087],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,-1],"to":[0.42,0.074,-0.913],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,-0.333],"to":[0.42,0.247,-0.247],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,0.333],"to":[0.42,0.42,0.42],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,1],"to":[0.42,0.593,1.087],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,-1],"to":[0.593,0.74,-0.913],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,-0.333],"to":[0.593,0.913,-0.247],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,0.333],"to":[0.593,1.087,0.42],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,1],"to":[0.593,1.26,1.087],"color":"#d6286f","width":1.3},
    {"from":[1,-1,-1],"to":[0.74,-1.26,-0.74],"color":"#d6286f","width":1.3},
    {"from":[1,-1,-0.333],"to":[0.74,-1.087,-0.074],"color":"#d6286f","width":1.3},
    {"from":[1,-1,0.333],"to":[0.74,-0.913,0.593],"color":"#d6286f","width":1.3},
    {"from":[1,-1,1],"to":[0.74,-0.74,1.26],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,-1],"to":[0.913,-0.593,-0.74],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,-0.333],"to":[0.913,-0.42,-0.074],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,0.333],"to":[0.913,-0.247,0.593],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,1],"to":[0.913,-0.074,1.26],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,-1],"to":[1.087,0.074,-0.74],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,-0.333],"to":[1.087,0.247,-0.074],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,0.333],"to":[1.087,0.42,0.593],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,1],"to":[1.087,0.593,1.26],"color":"#d6286f","width":1.3},
    {"from":[1,1,-1],"to":[1.26,0.74,-0.74],"color":"#d6286f","width":1.3},
    {"from":[1,1,-0.333],"to":[1.26,0.913,-0.074],"color":"#d6286f","width":1.3},
    {"from":[1,1,0.333],"to":[1.26,1.087,0.593],"color":"#d6286f","width":1.3},
    {"from":[1,1,1],"to":[1.26,1.26,1.26],"color":"#d6286f","width":1.3}
  ] }
```

> **Figure 11 — $\mathbf{F}(x, y, z) = y\,\mathbf{i} - 2\,\mathbf{j} + x\,\mathbf{k}$.** Same box: now every arrow has the same $\mathbf{j}$-component $-2$, so the arrows all lean in the general direction of the negative $y$-axis, tilted up or down and sideways according to $x$ and $y$.

```plot
{ "type": "3d", "title": "Figure 11 — F = y i − 2 j + x k", "width": 400, "height": 380,
  "box": {"x": [-1.3, 1.3], "y": [-1.3, 1.3], "z": [-1.3, 1.3]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [
    {"from":[-1,-1,-1],"to":[-1.184,-1.367,-1.184],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,-0.333],"to":[-1.184,-1.367,-0.517],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,0.333],"to":[-1.184,-1.367,0.15],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,1],"to":[-1.184,-1.367,0.816],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,-1],"to":[-1.061,-0.701,-1.184],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,-0.333],"to":[-1.061,-0.701,-0.517],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,0.333],"to":[-1.061,-0.701,0.15],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,1],"to":[-1.061,-0.701,0.816],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,-1],"to":[-0.939,-0.034,-1.184],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,-0.333],"to":[-0.939,-0.034,-0.517],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,0.333],"to":[-0.939,-0.034,0.15],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,1],"to":[-0.939,-0.034,0.816],"color":"#d6286f","width":1.3},
    {"from":[-1,1,-1],"to":[-0.816,0.633,-1.184],"color":"#d6286f","width":1.3},
    {"from":[-1,1,-0.333],"to":[-0.816,0.633,-0.517],"color":"#d6286f","width":1.3},
    {"from":[-1,1,0.333],"to":[-0.816,0.633,0.15],"color":"#d6286f","width":1.3},
    {"from":[-1,1,1],"to":[-0.816,0.633,0.816],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,-1],"to":[-0.517,-1.367,-1.061],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,-0.333],"to":[-0.517,-1.367,-0.395],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,0.333],"to":[-0.517,-1.367,0.272],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,1],"to":[-0.517,-1.367,0.939],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,-1],"to":[-0.395,-0.701,-1.061],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,-0.333],"to":[-0.395,-0.701,-0.395],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,0.333],"to":[-0.395,-0.701,0.272],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,1],"to":[-0.395,-0.701,0.939],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,-1],"to":[-0.272,-0.034,-1.061],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,-0.333],"to":[-0.272,-0.034,-0.395],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,0.333],"to":[-0.272,-0.034,0.272],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,1],"to":[-0.272,-0.034,0.939],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,-1],"to":[-0.15,0.633,-1.061],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,-0.333],"to":[-0.15,0.633,-0.395],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,0.333],"to":[-0.15,0.633,0.272],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,1],"to":[-0.15,0.633,0.939],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,-1],"to":[0.15,-1.367,-0.939],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,-0.333],"to":[0.15,-1.367,-0.272],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,0.333],"to":[0.15,-1.367,0.395],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,1],"to":[0.15,-1.367,1.061],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,-1],"to":[0.272,-0.701,-0.939],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,-0.333],"to":[0.272,-0.701,-0.272],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,0.333],"to":[0.272,-0.701,0.395],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,1],"to":[0.272,-0.701,1.061],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,-1],"to":[0.395,-0.034,-0.939],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,-0.333],"to":[0.395,-0.034,-0.272],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,0.333],"to":[0.395,-0.034,0.395],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,1],"to":[0.395,-0.034,1.061],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,-1],"to":[0.517,0.633,-0.939],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,-0.333],"to":[0.517,0.633,-0.272],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,0.333],"to":[0.517,0.633,0.395],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,1],"to":[0.517,0.633,1.061],"color":"#d6286f","width":1.3},
    {"from":[1,-1,-1],"to":[0.816,-1.367,-0.816],"color":"#d6286f","width":1.3},
    {"from":[1,-1,-0.333],"to":[0.816,-1.367,-0.15],"color":"#d6286f","width":1.3},
    {"from":[1,-1,0.333],"to":[0.816,-1.367,0.517],"color":"#d6286f","width":1.3},
    {"from":[1,-1,1],"to":[0.816,-1.367,1.184],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,-1],"to":[0.939,-0.701,-0.816],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,-0.333],"to":[0.939,-0.701,-0.15],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,0.333],"to":[0.939,-0.701,0.517],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,1],"to":[0.939,-0.701,1.184],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,-1],"to":[1.061,-0.034,-0.816],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,-0.333],"to":[1.061,-0.034,-0.15],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,0.333],"to":[1.061,-0.034,0.517],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,1],"to":[1.061,-0.034,1.184],"color":"#d6286f","width":1.3},
    {"from":[1,1,-1],"to":[1.184,0.633,-0.816],"color":"#d6286f","width":1.3},
    {"from":[1,1,-0.333],"to":[1.184,0.633,-0.15],"color":"#d6286f","width":1.3},
    {"from":[1,1,0.333],"to":[1.184,0.633,0.517],"color":"#d6286f","width":1.3},
    {"from":[1,1,1],"to":[1.184,0.633,1.184],"color":"#d6286f","width":1.3}
  ] }
```

> **Figure 12 — $\mathbf{F}(x, y, z) = \dfrac{y}{z}\,\mathbf{i} - \dfrac{x}{z}\,\mathbf{j} + \dfrac{z}{4}\,\mathbf{k}$.** Plotted for $-1 \le x, y \le 1$ and $1 \le z \le 5$: arrows circle the $z$-axis clockwise (viewed from above) while rising; the horizontal swirl is strongest at low heights (where $1/z$ is large) and the upward part grows with $z$.

```plot
{ "type": "3d", "title": "Figure 12 — F = (y/z) i − (x/z) j + (z/4) k", "width": 400, "height": 400,
  "box": {"x": [-1.3, 1.3], "y": [-1.3, 1.3], "z": [0.5, 5.5]}, "axesLabels": ["x", "y", "z"],
  "vectors3d": [
    {"from":[-1,-1,1],"to":[-1.418,-0.582,1.104],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,2.3],"to":[-1.182,-0.818,2.54],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,3.6],"to":[-1.116,-0.884,3.976],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,5],"to":[-1.084,-0.916,5.522],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,1],"to":[-1.139,0.084,1.104],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,2.3],"to":[-1.061,-0.152,2.54],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,3.6],"to":[-1.039,-0.217,3.976],"color":"#d6286f","width":1.3},
    {"from":[-1,-0.333,5],"to":[-1.028,-0.25,5.522],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,1],"to":[-0.861,0.751,1.104],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,2.3],"to":[-0.939,0.515,2.54],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,3.6],"to":[-0.961,0.449,3.976],"color":"#d6286f","width":1.3},
    {"from":[-1,0.333,5],"to":[-0.972,0.417,5.522],"color":"#d6286f","width":1.3},
    {"from":[-1,1,1],"to":[-0.582,1.418,1.104],"color":"#d6286f","width":1.3},
    {"from":[-1,1,2.3],"to":[-0.818,1.182,2.54],"color":"#d6286f","width":1.3},
    {"from":[-1,1,3.6],"to":[-0.884,1.116,3.976],"color":"#d6286f","width":1.3},
    {"from":[-1,1,5],"to":[-0.916,1.084,5.522],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,1],"to":[-0.751,-0.861,1.104],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,2.3],"to":[-0.515,-0.939,2.54],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,3.6],"to":[-0.449,-0.961,3.976],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-1,5],"to":[-0.417,-0.972,5.522],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,1],"to":[-0.473,-0.194,1.104],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,2.3],"to":[-0.394,-0.273,2.54],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,3.6],"to":[-0.372,-0.295,3.976],"color":"#d6286f","width":1.3},
    {"from":[-0.333,-0.333,5],"to":[-0.361,-0.305,5.522],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,1],"to":[-0.194,0.473,1.104],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,2.3],"to":[-0.273,0.394,2.54],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,3.6],"to":[-0.295,0.372,3.976],"color":"#d6286f","width":1.3},
    {"from":[-0.333,0.333,5],"to":[-0.305,0.361,5.522],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,1],"to":[0.084,1.139,1.104],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,2.3],"to":[-0.152,1.061,2.54],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,3.6],"to":[-0.217,1.039,3.976],"color":"#d6286f","width":1.3},
    {"from":[-0.333,1,5],"to":[-0.25,1.028,5.522],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,1],"to":[-0.084,-1.139,1.104],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,2.3],"to":[0.152,-1.061,2.54],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,3.6],"to":[0.217,-1.039,3.976],"color":"#d6286f","width":1.3},
    {"from":[0.333,-1,5],"to":[0.25,-1.028,5.522],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,1],"to":[0.194,-0.473,1.104],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,2.3],"to":[0.273,-0.394,2.54],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,3.6],"to":[0.295,-0.372,3.976],"color":"#d6286f","width":1.3},
    {"from":[0.333,-0.333,5],"to":[0.305,-0.361,5.522],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,1],"to":[0.473,0.194,1.104],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,2.3],"to":[0.394,0.273,2.54],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,3.6],"to":[0.372,0.295,3.976],"color":"#d6286f","width":1.3},
    {"from":[0.333,0.333,5],"to":[0.361,0.305,5.522],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,1],"to":[0.751,0.861,1.104],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,2.3],"to":[0.515,0.939,2.54],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,3.6],"to":[0.449,0.961,3.976],"color":"#d6286f","width":1.3},
    {"from":[0.333,1,5],"to":[0.417,0.972,5.522],"color":"#d6286f","width":1.3},
    {"from":[1,-1,1],"to":[0.582,-1.418,1.104],"color":"#d6286f","width":1.3},
    {"from":[1,-1,2.3],"to":[0.818,-1.182,2.54],"color":"#d6286f","width":1.3},
    {"from":[1,-1,3.6],"to":[0.884,-1.116,3.976],"color":"#d6286f","width":1.3},
    {"from":[1,-1,5],"to":[0.916,-1.084,5.522],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,1],"to":[0.861,-0.751,1.104],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,2.3],"to":[0.939,-0.515,2.54],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,3.6],"to":[0.961,-0.449,3.976],"color":"#d6286f","width":1.3},
    {"from":[1,-0.333,5],"to":[0.972,-0.417,5.522],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,1],"to":[1.139,-0.084,1.104],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,2.3],"to":[1.061,0.152,2.54],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,3.6],"to":[1.039,0.217,3.976],"color":"#d6286f","width":1.3},
    {"from":[1,0.333,5],"to":[1.028,0.25,5.522],"color":"#d6286f","width":1.3},
    {"from":[1,1,1],"to":[1.418,0.582,1.104],"color":"#d6286f","width":1.3},
    {"from":[1,1,2.3],"to":[1.182,0.818,2.54],"color":"#d6286f","width":1.3},
    {"from":[1,1,3.6],"to":[1.116,0.884,3.976],"color":"#d6286f","width":1.3},
    {"from":[1,1,5],"to":[1.084,0.916,5.522],"color":"#d6286f","width":1.3}
  ] }
```

(In the book a TEC margin note points to Visual 16.1, where these fields can be rotated on screen, together with others.)

### Example 3 — Velocity field of a fluid in a pipe

Picture a fluid flowing steadily along a pipe, and let $\mathbf{V}(x, y, z)$ be the velocity of the fluid at the point $(x, y, z)$. Then $\mathbf{V}$ assigns a vector to every point of a domain $E$ (the interior of the pipe), so $\mathbf{V}$ is a vector field on $\mathbb{R}^3$: a **velocity field**. The speed at a point is the length $|\mathbf{V}(x, y, z)|$ of the arrow drawn there.

> **Figure 13 — Velocity field in fluid flow.** A cylindrical pipe (light blue) lying along the $y$-direction, wide on the left and narrowing on the right, with arrows inside it pointing along the pipe. The arrows are longer in the narrow part: the same volume of fluid per second must pass through a smaller cross-section, so it moves faster there. (A physical set-up; drawn here only as a 2D cross-section.)

```plot
{ "title": "Figure 13 — Flow along a narrowing pipe (side view)", "width": 460, "height": 240, "xRange": [0, 10], "yRange": [-2.5, 2.5],
  "xLabel": "y (along the pipe)",
  "curves": [{"fn": "x < 5 ? 2 : (x < 6 ? 2 - (x-5) : 1)", "color": "#2a9bd1"}, {"fn": "x < 5 ? -2 : (x < 6 ? -2 + (x-5) : -1)", "color": "#2a9bd1"}],
  "fills": [{"fn": "x < 5 ? 2 : (x < 6 ? 2 - (x-5) : 1)", "fn2": "x < 5 ? -2 : (x < 6 ? -2 + (x-5) : -1)", "domain": [0, 10], "color": "#2a9bd1", "opacity": 0.15}],
  "arrows": [
    {"from": [0.5, 1.2], "to": [1.6, 1.2], "color": "#d6286f"}, {"from": [0.5, 0], "to": [1.8, 0], "color": "#d6286f"}, {"from": [0.5, -1.2], "to": [1.6, -1.2], "color": "#d6286f"},
    {"from": [2.6, 1.2], "to": [3.7, 1.2], "color": "#d6286f"}, {"from": [2.6, 0], "to": [3.9, 0], "color": "#d6286f"}, {"from": [2.6, -1.2], "to": [3.7, -1.2], "color": "#d6286f"},
    {"from": [6.4, 0.5], "to": [8.4, 0.5], "color": "#d6286f"}, {"from": [6.4, -0.5], "to": [8.4, -0.5], "color": "#d6286f"}, {"from": [6.6, 0], "to": [9.2, 0], "color": "#d6286f"}
  ] }
```

Velocity fields come up all over physics. The field of Example 1, for instance, can be read as the velocity field of a wheel rotating counterclockwise; Figures 1 and 2 were velocity fields of air and water. $\blacksquare$

**Commentary.** "Velocity field" and "flow" are the main intuition for the rest of the chapter. Line integrals will measure how much a flow pushes *along* a curve (circulation), surface integrals how much passes *through* a surface (flux). In quantitative finance the same picture appears as the drift term of a diffusion: a vector field telling you where the state is pushed on average.

### Example 4 — The gravitational field

Newton's Law of Gravitation says that two objects of masses $m$ and $M$ attract each other with a force of magnitude

$$|\mathbf{F}| = \frac{mMG}{r^2}$$

where $m$ and $M$ are the two masses, $r$ is the distance between them, and $G$ is the gravitational constant. Because the strength falls off like $1/r^2$, this is called an **inverse square law**.

Put the mass $M$ at the origin of $\mathbb{R}^3$ (think: the earth, with the origin at its centre), and let the object of mass $m$ have position vector $\mathbf{x} = \langle x, y, z\rangle$. Then

- the distance is $r = |\mathbf{x}|$, so $r^2 = |\mathbf{x}|^2$;
- the force on $m$ points **toward the origin**, i.e. opposite to $\mathbf{x}$, and the unit vector in that direction is
$$-\frac{\mathbf{x}}{|\mathbf{x}|}.$$

A force vector is (magnitude) $\times$ (unit direction), so the gravitational force acting on the object at $\mathbf{x}$ is

> **Formula 3 (Gravitational field).**
> $$\mathbf{F}(\mathbf{x}) = \frac{mMG}{|\mathbf{x}|^2}\left(-\frac{\mathbf{x}}{|\mathbf{x}|}\right) = -\frac{mMG}{|\mathbf{x}|^3}\,\mathbf{x}$$
> where $\mathbf{x}$ is the position vector of the mass $m$, $|\mathbf{x}|$ its distance from the origin, $M$ the mass at the origin, and $G$ the gravitational constant.

Physicists often write $\mathbf{r}$ for the position vector, so you will also meet Formula 3 as $\mathbf{F} = -(mMG/r^3)\,\mathbf{r}$. Do not be thrown by the $r^3$: one power of $r$ is used up turning $\mathbf{r}$ into a unit vector, leaving the inverse *square* law.

Formula 3 defines a vector field, the **gravitational field**, because it attaches a vector (the force $\mathbf{F}(\mathbf{x})$) to every point $\mathbf{x}$ of space other than the origin.

To write it in components, substitute $\mathbf{x} = x\,\mathbf{i} + y\,\mathbf{j} + z\,\mathbf{k}$ and $|\mathbf{x}| = \sqrt{x^2 + y^2 + z^2}$, so $|\mathbf{x}|^3 = (x^2 + y^2 + z^2)^{3/2}$:

$$\mathbf{F}(x, y, z) = \frac{-mMGx}{(x^2 + y^2 + z^2)^{3/2}}\,\mathbf{i} + \frac{-mMGy}{(x^2 + y^2 + z^2)^{3/2}}\,\mathbf{j} + \frac{-mMGz}{(x^2 + y^2 + z^2)^{3/2}}\,\mathbf{k}.$$

The compact form is easier to remember and to reason with; the component form is what you differentiate and integrate. $\blacksquare$

> **Figure 14 — Gravitational force field.** Arrows at points all around the origin, every one pointing straight in toward the origin; arrows close to the origin are long (strong pull), those far away are short. (In the plot below, arrow lengths are capped near the origin so the picture stays readable.)

```plot
{ "type": "3d", "title": "Figure 14 — Gravitational force field", "width": 420, "height": 400,
  "box": {"x": [-2.5, 2.5], "y": [-2.5, 2.5], "z": [-2.5, 2.5]}, "axesLabels": ["x", "y", "z"],
  "points3d": [{"at": [0, 0, 0], "label": "M"}],
  "vectors3d": [
    {"from":[-2,-1,-1],"to":[-1.837,-0.918,-0.918],"color":"#d6286f","width":1.3},
    {"from":[-2,-1,0],"to":[-1.785,-0.893,0],"color":"#d6286f","width":1.3},
    {"from":[-2,-1,1],"to":[-1.837,-0.918,0.918],"color":"#d6286f","width":1.3},
    {"from":[-2,0,-1],"to":[-1.785,0,-0.893],"color":"#d6286f","width":1.3},
    {"from":[-2,0,0],"to":[-1.7,0,0],"color":"#d6286f","width":1.3},
    {"from":[-2,0,1],"to":[-1.785,0,0.893],"color":"#d6286f","width":1.3},
    {"from":[-2,1,-1],"to":[-1.837,0.918,-0.918],"color":"#d6286f","width":1.3},
    {"from":[-2,1,0],"to":[-1.785,0.893,0],"color":"#d6286f","width":1.3},
    {"from":[-2,1,1],"to":[-1.837,0.918,0.918],"color":"#d6286f","width":1.3},
    {"from":[-1,-2,-1],"to":[-0.918,-1.837,-0.918],"color":"#d6286f","width":1.3},
    {"from":[-1,-2,0],"to":[-0.893,-1.785,0],"color":"#d6286f","width":1.3},
    {"from":[-1,-2,1],"to":[-0.918,-1.837,0.918],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,-2],"to":[-0.918,-0.918,-1.837],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,-1],"to":[-0.769,-0.769,-0.769],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,0],"to":[-0.576,-0.576,0],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,1],"to":[-0.769,-0.769,0.769],"color":"#d6286f","width":1.3},
    {"from":[-1,-1,2],"to":[-0.918,-0.918,1.837],"color":"#d6286f","width":1.3},
    {"from":[-1,0,-2],"to":[-0.893,0,-1.785],"color":"#d6286f","width":1.3},
    {"from":[-1,0,-1],"to":[-0.576,0,-0.576],"color":"#d6286f","width":1.3},
    {"from":[-1,0,0],"to":[-0.1,0,0],"color":"#d6286f","width":1.3},
    {"from":[-1,0,1],"to":[-0.576,0,0.576],"color":"#d6286f","width":1.3},
    {"from":[-1,0,2],"to":[-0.893,0,1.785],"color":"#d6286f","width":1.3},
    {"from":[-1,1,-2],"to":[-0.918,0.918,-1.837],"color":"#d6286f","width":1.3},
    {"from":[-1,1,-1],"to":[-0.769,0.769,-0.769],"color":"#d6286f","width":1.3},
    {"from":[-1,1,0],"to":[-0.576,0.576,0],"color":"#d6286f","width":1.3},
    {"from":[-1,1,1],"to":[-0.769,0.769,0.769],"color":"#d6286f","width":1.3},
    {"from":[-1,1,2],"to":[-0.918,0.918,1.837],"color":"#d6286f","width":1.3},
    {"from":[-1,2,-1],"to":[-0.918,1.837,-0.918],"color":"#d6286f","width":1.3},
    {"from":[-1,2,0],"to":[-0.893,1.785,0],"color":"#d6286f","width":1.3},
    {"from":[-1,2,1],"to":[-0.918,1.837,0.918],"color":"#d6286f","width":1.3},
    {"from":[0,-2,-1],"to":[0,-1.785,-0.893],"color":"#d6286f","width":1.3},
    {"from":[0,-2,0],"to":[0,-1.7,0],"color":"#d6286f","width":1.3},
    {"from":[0,-2,1],"to":[0,-1.785,0.893],"color":"#d6286f","width":1.3},
    {"from":[0,-1,-2],"to":[0,-0.893,-1.785],"color":"#d6286f","width":1.3},
    {"from":[0,-1,-1],"to":[0,-0.576,-0.576],"color":"#d6286f","width":1.3},
    {"from":[0,-1,0],"to":[0,-0.1,0],"color":"#d6286f","width":1.3},
    {"from":[0,-1,1],"to":[0,-0.576,0.576],"color":"#d6286f","width":1.3},
    {"from":[0,-1,2],"to":[0,-0.893,1.785],"color":"#d6286f","width":1.3},
    {"from":[0,0,-2],"to":[0,0,-1.7],"color":"#d6286f","width":1.3},
    {"from":[0,0,-1],"to":[0,0,-0.1],"color":"#d6286f","width":1.3},
    {"from":[0,0,1],"to":[0,0,0.1],"color":"#d6286f","width":1.3},
    {"from":[0,0,2],"to":[0,0,1.7],"color":"#d6286f","width":1.3},
    {"from":[0,1,-2],"to":[0,0.893,-1.785],"color":"#d6286f","width":1.3},
    {"from":[0,1,-1],"to":[0,0.576,-0.576],"color":"#d6286f","width":1.3},
    {"from":[0,1,0],"to":[0,0.1,0],"color":"#d6286f","width":1.3},
    {"from":[0,1,1],"to":[0,0.576,0.576],"color":"#d6286f","width":1.3},
    {"from":[0,1,2],"to":[0,0.893,1.785],"color":"#d6286f","width":1.3},
    {"from":[0,2,-1],"to":[0,1.785,-0.893],"color":"#d6286f","width":1.3},
    {"from":[0,2,0],"to":[0,1.7,0],"color":"#d6286f","width":1.3},
    {"from":[0,2,1],"to":[0,1.785,0.893],"color":"#d6286f","width":1.3},
    {"from":[1,-2,-1],"to":[0.918,-1.837,-0.918],"color":"#d6286f","width":1.3},
    {"from":[1,-2,0],"to":[0.893,-1.785,0],"color":"#d6286f","width":1.3},
    {"from":[1,-2,1],"to":[0.918,-1.837,0.918],"color":"#d6286f","width":1.3},
    {"from":[1,-1,-2],"to":[0.918,-0.918,-1.837],"color":"#d6286f","width":1.3},
    {"from":[1,-1,-1],"to":[0.769,-0.769,-0.769],"color":"#d6286f","width":1.3},
    {"from":[1,-1,0],"to":[0.576,-0.576,0],"color":"#d6286f","width":1.3},
    {"from":[1,-1,1],"to":[0.769,-0.769,0.769],"color":"#d6286f","width":1.3},
    {"from":[1,-1,2],"to":[0.918,-0.918,1.837],"color":"#d6286f","width":1.3},
    {"from":[1,0,-2],"to":[0.893,0,-1.785],"color":"#d6286f","width":1.3},
    {"from":[1,0,-1],"to":[0.576,0,-0.576],"color":"#d6286f","width":1.3},
    {"from":[1,0,0],"to":[0.1,0,0],"color":"#d6286f","width":1.3},
    {"from":[1,0,1],"to":[0.576,0,0.576],"color":"#d6286f","width":1.3},
    {"from":[1,0,2],"to":[0.893,0,1.785],"color":"#d6286f","width":1.3},
    {"from":[1,1,-2],"to":[0.918,0.918,-1.837],"color":"#d6286f","width":1.3},
    {"from":[1,1,-1],"to":[0.769,0.769,-0.769],"color":"#d6286f","width":1.3},
    {"from":[1,1,0],"to":[0.576,0.576,0],"color":"#d6286f","width":1.3},
    {"from":[1,1,1],"to":[0.769,0.769,0.769],"color":"#d6286f","width":1.3},
    {"from":[1,1,2],"to":[0.918,0.918,1.837],"color":"#d6286f","width":1.3},
    {"from":[1,2,-1],"to":[0.918,1.837,-0.918],"color":"#d6286f","width":1.3},
    {"from":[1,2,0],"to":[0.893,1.785,0],"color":"#d6286f","width":1.3},
    {"from":[1,2,1],"to":[0.918,1.837,0.918],"color":"#d6286f","width":1.3},
    {"from":[2,-1,-1],"to":[1.837,-0.918,-0.918],"color":"#d6286f","width":1.3},
    {"from":[2,-1,0],"to":[1.785,-0.893,0],"color":"#d6286f","width":1.3},
    {"from":[2,-1,1],"to":[1.837,-0.918,0.918],"color":"#d6286f","width":1.3},
    {"from":[2,0,-1],"to":[1.785,0,-0.893],"color":"#d6286f","width":1.3},
    {"from":[2,0,0],"to":[1.7,0,0],"color":"#d6286f","width":1.3},
    {"from":[2,0,1],"to":[1.785,0,0.893],"color":"#d6286f","width":1.3},
    {"from":[2,1,-1],"to":[1.837,0.918,-0.918],"color":"#d6286f","width":1.3},
    {"from":[2,1,0],"to":[1.785,0.893,0],"color":"#d6286f","width":1.3},
    {"from":[2,1,1],"to":[1.837,0.918,0.918],"color":"#d6286f","width":1.3}
  ] }
```

### Example 5 — The electric field

Put an electric charge $Q$ at the origin. **Coulomb's Law** says the electric force that this charge exerts on a charge $q$ at the point $(x, y, z)$, with position vector $\mathbf{x} = \langle x, y, z\rangle$, is

> **Formula 4 (Coulomb's Law).**
> $$\mathbf{F}(\mathbf{x}) = \frac{\varepsilon q Q}{|\mathbf{x}|^3}\,\mathbf{x}$$
> where $Q$ is the charge at the origin, $q$ the charge at $\mathbf{x}$, $|\mathbf{x}|$ the distance between them, and $\varepsilon$ a constant that depends on the units used.

The sign of $qQ$ decides the direction:

- like charges ($qQ > 0$): $\mathbf{F}$ is a positive multiple of $\mathbf{x}$, pointing away from the origin: **repulsion**;
- unlike charges ($qQ < 0$): $\mathbf{F}$ points toward the origin: **attraction**.

Compare Formulas 3 and 4: both are (constant)$\,\times\,\mathbf{x}/|\mathbf{x}|^3$, both inverse square laws, the only difference being the constant (and the sign, since gravity always attracts). Both are **force fields**.

Physicists usually divide out the test charge $q$ and work with the *force per unit charge*:

$$\mathbf{E}(\mathbf{x}) = \frac{1}{q}\,\mathbf{F}(\mathbf{x}) = \frac{\varepsilon Q}{|\mathbf{x}|^3}\,\mathbf{x}.$$

Then $\mathbf{E}$ is a vector field on $\mathbb{R}^3$ called the **electric field** of $Q$. It depends only on the source charge $Q$, not on whatever test charge you place in it. $\blacksquare$

**Commentary.** Fields of the form $c\,\mathbf{x}/|\mathbf{x}|^3$ (inverse square fields) are the star examples of Chapter 16: they are conservative (shown below), and in Section 16.9 the Divergence Theorem applied to them gives Gauss's Law, which says the flux of $\mathbf{E}$ out of any closed surface around $Q$ is the same, $4\pi\varepsilon Q$.

---

## Gradient Fields

Recall from Section 14.6 that if $f$ is a scalar function of two variables, its gradient $\nabla f$ (also written $\operatorname{grad} f$) is

$$\nabla f(x, y) = f_x(x, y)\,\mathbf{i} + f_y(x, y)\,\mathbf{j}$$

where $f_x$ and $f_y$ are the partial derivatives of $f$ with respect to $x$ and $y$. This attaches a vector to each point $(x, y)$, so $\nabla f$ is a vector field on $\mathbb{R}^2$: a **gradient vector field**. Likewise, for a scalar function $f$ of three variables, the gradient is a vector field on $\mathbb{R}^3$:

$$\nabla f(x, y, z) = f_x(x, y, z)\,\mathbf{i} + f_y(x, y, z)\,\mathbf{j} + f_z(x, y, z)\,\mathbf{k}$$

where $f_z$ is the partial derivative with respect to $z$. In the $P, Q, R$ notation: $P = f_x$, $Q = f_y$, $R = f_z$.

Recall the two facts from Chapter 14 that make gradient fields easy to read: $\nabla f$ points in the direction in which $f$ increases fastest, and it is perpendicular to the level curves (or level surfaces) of $f$.

### Example 6 — Gradient field and contour map of $x^2y - y^3$

Find the gradient vector field of $f(x, y) = x^2 y - y^3$. Plot the gradient vector field together with a contour map of $f$. How are they related?

*Solution.* Differentiate partially:

$$f_x = \frac{\partial}{\partial x}\left(x^2 y - y^3\right) = 2xy, \qquad f_y = \frac{\partial}{\partial y}\left(x^2 y - y^3\right) = x^2 - 3y^2.$$

So the gradient vector field is

$$\nabla f(x, y) = \frac{\partial f}{\partial x}\,\mathbf{i} + \frac{\partial f}{\partial y}\,\mathbf{j} = 2xy\,\mathbf{i} + (x^2 - 3y^2)\,\mathbf{j}.$$

Figure 15 shows the contour map of $f$ with the gradient vectors on top. Two things stand out.

1. **The gradient vectors are perpendicular to the level curves**, exactly as Section 14.6 predicts. Each arrow crosses a level curve at a right angle, pointing toward higher values of $f$.
2. **The gradient vectors are long where the level curves are crowded together and short where they are spread out.** The reason: $|\nabla f|$ is the maximum directional derivative of $f$, the rate of increase in the steepest direction. Closely packed level curves mean $f$ changes by the same amount over a short distance, i.e. the graph is steep, so the gradient is large. $\blacksquare$

> **Figure 15 — Contour map of $f(x, y) = x^2y - y^3$ with its gradient field.** On $-4 \le x, y \le 4$: the zero level set $f = 0$ consists of the three lines $y = 0$, $y = x$, $y = -x$ (since $f = y(x - y)(x + y)$), which split the plane into six sectors; in each sector the level curves are hyperbola-like curves nested toward the corners. Magenta gradient arrows cross every level curve at right angles; they are tiny near the origin (where the level curves are far apart) and long near the edges.

```plot
{ "title": "Figure 15 — ∇f with level curves of f = x²y − y³", "width": 420, "height": 420, "xRange": [-4, 4], "yRange": [-4, 4], "xStep": 4, "yStep": 4,
  "curves": [
    {"param":{"x":"1*sqrt(max(0,t*t+(1)/t))","y":"t"},"t":[0.02,4],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"-1*sqrt(max(0,t*t+(1)/t))","y":"t"},"t":[0.02,4],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"1*sqrt(max(0,t*t+(1)/t))","y":"t"},"t":[-4,-1.001],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"-1*sqrt(max(0,t*t+(1)/t))","y":"t"},"t":[-4,-1.001],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"1*sqrt(max(0,t*t+(4)/t))","y":"t"},"t":[0.02,4],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"-1*sqrt(max(0,t*t+(4)/t))","y":"t"},"t":[0.02,4],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"1*sqrt(max(0,t*t+(4)/t))","y":"t"},"t":[-4,-1.588],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"-1*sqrt(max(0,t*t+(4)/t))","y":"t"},"t":[-4,-1.588],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"1*sqrt(max(0,t*t+(12)/t))","y":"t"},"t":[0.02,4],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"-1*sqrt(max(0,t*t+(12)/t))","y":"t"},"t":[0.02,4],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"1*sqrt(max(0,t*t+(12)/t))","y":"t"},"t":[-4,-2.29],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"-1*sqrt(max(0,t*t+(12)/t))","y":"t"},"t":[-4,-2.29],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"1*sqrt(max(0,t*t+(-1)/t))","y":"t"},"t":[1.001,4],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"-1*sqrt(max(0,t*t+(-1)/t))","y":"t"},"t":[1.001,4],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"1*sqrt(max(0,t*t+(-1)/t))","y":"t"},"t":[-4,-0.02],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"-1*sqrt(max(0,t*t+(-1)/t))","y":"t"},"t":[-4,-0.02],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"1*sqrt(max(0,t*t+(-4)/t))","y":"t"},"t":[1.588,4],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"-1*sqrt(max(0,t*t+(-4)/t))","y":"t"},"t":[1.588,4],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"1*sqrt(max(0,t*t+(-4)/t))","y":"t"},"t":[-4,-0.02],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"-1*sqrt(max(0,t*t+(-4)/t))","y":"t"},"t":[-4,-0.02],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"1*sqrt(max(0,t*t+(-12)/t))","y":"t"},"t":[2.29,4],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"-1*sqrt(max(0,t*t+(-12)/t))","y":"t"},"t":[2.29,4],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"1*sqrt(max(0,t*t+(-12)/t))","y":"t"},"t":[-4,-0.02],"color":"#2a9bd1","width":1.2},
    {"param":{"x":"-1*sqrt(max(0,t*t+(-12)/t))","y":"t"},"t":[-4,-0.02],"color":"#2a9bd1","width":1.2},
    {"fn":"x","color":"#2a9bd1","width":1.2},
    {"fn":"-x","color":"#2a9bd1","width":1.2}
  ],
  "lines": [{"type": "horizontal", "y": 0, "color": "#2a9bd1"}],
  "field": {"dx": "2*x*y", "dy": "x*x - 3*y*y", "grid": [12, 12], "mode": "vector", "color": "#d6286f"} }
```

**Commentary.** This picture is the bridge between Chapter 14 and Chapter 16: a contour map tells you about a scalar function, its gradient field turns that into a vector field. Think of $f$ as altitude: $-\nabla f$ is the direction water runs downhill. In optimisation (gradient descent, a workhorse of quantitative modelling) you step along $-\nabla f$; the long arrows in steep regions are why fixed-step gradient descent overshoots there.

## Conservative vector fields

> **Definition (Conservative field, potential function).** A vector field $\mathbf{F}$ is called a **conservative vector field** if it is the gradient of some scalar function, that is, if there exists a function $f$ such that $\mathbf{F} = \nabla f$. In this situation $f$ is called a **potential function** for $\mathbf{F}$.

Most vector fields are *not* conservative (for instance, the rotation field $\langle -y, x\rangle$ of Example 1 is not, as you will prove in Section 16.3), but the ones that are play a central role in physics.

**The gravitational field is conservative.** Take the gravitational field $\mathbf{F}$ of Example 4 and define

$$f(x, y, z) = \frac{mMG}{\sqrt{x^2 + y^2 + z^2}} = mMG\,(x^2 + y^2 + z^2)^{-1/2}.$$

By the Chain Rule, $\dfrac{\partial f}{\partial x} = mMG \cdot \left(-\tfrac12\right)(x^2 + y^2 + z^2)^{-3/2} \cdot 2x = \dfrac{-mMGx}{(x^2 + y^2 + z^2)^{3/2}}$, and symmetrically for $y$ and $z$. Hence

$$\nabla f(x, y, z) = \frac{\partial f}{\partial x}\,\mathbf{i} + \frac{\partial f}{\partial y}\,\mathbf{j} + \frac{\partial f}{\partial z}\,\mathbf{k}
= \frac{-mMGx}{(x^2 + y^2 + z^2)^{3/2}}\,\mathbf{i} + \frac{-mMGy}{(x^2 + y^2 + z^2)^{3/2}}\,\mathbf{j} + \frac{-mMGz}{(x^2 + y^2 + z^2)^{3/2}}\,\mathbf{k} = \mathbf{F}(x, y, z).$$

So $f = mMG/|\mathbf{x}|$ is a potential function for gravity.

**Sign conventions.** Physicists define the *potential energy* as $U = -f = -mMG/|\mathbf{x}|$, so that $\mathbf{F} = -\nabla U$ (force points downhill in energy). Mathematicians (and Stewart) use $\mathbf{F} = \nabla f$. Both are fine; just do not mix them in one computation.

**Why care?** In Section 16.3 you will see that for a conservative field the line integral (work) depends only on the endpoints, $\int_C \nabla f \cdot d\mathbf{r} = f(\text{end}) - f(\text{start})$: the Fundamental Theorem for line integrals. Sections 16.3 and 16.5 give tests for deciding whether a given field is conservative and methods for finding $f$.

---

*End of Unit 2 of Section 16.1. Unit 3 gives the exercises (1–36).*
