# Section 6.4 — Exercises

*Covers pp. 441–442 of the book (PDF pp. 469–470). Full set: Exercises 1–30. Stewart moves from constant forces to variable forces, then springs, then cables, chains, buckets and pumped tanks, and ends with gas pressure and gravitation; I keep his groupings and numbering exactly, with the statements given in condensed form and all the data intact.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Constant and variable forces (Exercises 1–6)

**1.** Find the work done in lifting a sandbag of mass 40 kg to a height of 1.5 m.

**2.** A constant force of 100 lb pulls a cart 200 ft. Find the work done.

**3.** A force of $10/(1 + x)^2$ pounds acts on a particle at the point $x$ feet from the origin, moving it along the $x$-axis. Find the work done in moving the particle from the origin out to a distance of 9 ft.

**4.** At a distance $x$ meters from the origin, a particle feels a force of $\cos(\pi x/3)$ newtons. Find the work done in moving it from $x = 1$ to $x = 2$. Interpret the result by computing separately the work from $x = 1$ to $x = 1.5$ and from $x = 1.5$ to $x = 2$.

**5.** The graph shows a force function $F$ (in newtons) that rises to its maximum and then stays constant. Find the work this force does in moving an object 8 m.

> **Figure — Exercise 5.** Axes: $x$ (m) from 0 to 8, $F$ (N) from 0 to 30 on a grid with squares 1 m by 10 N. The force rises in a straight line from $(0, 0)$ to $(4, 30)$, then stays level at 30 N from $x = 4$ to $x = 8$.

```plot
{ "title": "Exercise 5 — force function F (N) against x (m)", "width": 460, "height": 260,
  "xRange": [0, 8.5], "yRange": [0, 35], "xStep": 1, "yStep": 10, "xLabel": "x (m)", "yLabel": "F (N)",
  "curves": [{"piecewise": [{"fn": "7.5*x", "domain": [0, 4]}, {"fn": "30", "domain": [4, 8]}], "color": "#24603a"}] }
```

**6.** The table gives values of a force function $f(x)$, with $x$ in meters and $f(x)$ in newtons. Estimate, by the Midpoint Rule, the work done by the force in moving an object from $x = 4$ to $x = 20$.

**Table — Exercise 6.**

| $x$ | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 |
|---|---|---|---|---|---|---|---|---|---|
| $f(x)$ | 5 | 5.8 | 7.0 | 8.8 | 9.6 | 8.2 | 6.7 | 5.2 | 4.1 |

## Springs (Exercises 7–12)

**7.** `[HINT]` Holding a spring stretched 4 in. past its natural length takes a force of 10 lb. Find the work done in stretching it from its natural length to 6 in. past its natural length.

**8.** A spring's natural length is 20 cm, and a force of 25 N keeps it stretched to a length of 30 cm. Find the work needed to stretch it from 20 cm to 25 cm.

**9.** `[HINT]` Stretching a spring from its natural length of 30 cm to a length of 42 cm takes 2 J of work.
(a) Find the work needed to stretch it from 35 cm to 40 cm.
(b) How far past its natural length will a 30-N force hold the spring?

**10.** It takes 12 ft-lb of work to stretch a spring 1 ft past its natural length. Find the work needed to stretch it 9 in. past its natural length.

**11.** A spring has natural length 20 cm. Let $W_1$ be the work done stretching it from 20 cm to 30 cm and $W_2$ the work done stretching it from 30 cm to 40 cm. Compare them: how are $W_2$ and $W_1$ related?

**12.** Stretching a spring from 10 cm to 12 cm takes 6 J of work, and stretching it further from 12 cm to 14 cm takes another 10 J. Find the spring's natural length.

## Ropes, chains, buckets and tanks (Exercises 13–20)

**13–20.** In each problem, show how the required work is approximated by a Riemann sum; then write the work as an integral and evaluate it.

**13.** `[HINT]` A heavy rope 50 ft long weighing 0.5 lb/ft hangs over the edge of a building 120 ft tall.
(a) Find the work done in pulling the whole rope up to the top of the building.
(b) Find the work done in pulling up half of the rope.

**14.** A chain 10 m long with mass 80 kg lies on the ground. Find the work needed to lift one end of it to a height of 6 m.

**15.** A cable weighing 2 lb/ft lifts 800 lb of coal up a mine shaft 500 ft deep. Find the work done.

**16.** Water is drawn from an 80-ft-deep well using a 4-lb bucket and a rope whose weight can be neglected. The bucket starts with 40 lb of water and is raised at 2 ft/s, but water leaks out through a hole at 0.2 lb/s. Find the work done in pulling the bucket to the top of the well.

**17.** `[HINT]` A 10-kg bucket that leaks is lifted at constant speed from the ground to a height of 12 m by a rope weighing 0.8 kg/m. It starts with 36 kg of water, which leaks out at a constant rate and is just used up when the bucket reaches 12 m. Find the work done.

**18.** A chain 10 ft long weighing 25 lb hangs from a ceiling. Find the work done in lifting its lower end up to the ceiling, level with its upper end.

**19.** `[HINT]` An aquarium 2 m long, 1 m wide and 1 m deep is full of water. Find the work needed to pump out half of the water. (Water's density is $1000\ \text{kg/m}^3$.)

**20.** A circular swimming pool is 24 ft in diameter with sides 5 ft high, and the water is 4 ft deep. Find the work needed to pump all of the water out over the side. (Water weighs $62.5\ \text{lb/ft}^3$.)

## Tanks with spouts (Exercises 21–26)

**21–24.** Each tank shown is full of water. Find the work needed to pump the water out through the spout. For Exercises 23 and 24 use the fact that water weighs $62.5\ \text{lb/ft}^3$.

**21.**

> **Figure — Exercise 21.** A trough 8 m long whose vertical cross-section is a triangle with the vertex at the bottom: the top is 3 m wide and the depth is 3 m. A spout rises from the top of the trough to a height 2 m above the top.

**22.**

> **Figure — Exercise 22.** A spherical tank of radius 3 m, with a spout extending 1 m above the top of the sphere.

**23.**

> **Figure — Exercise 23.** A tank shaped like a frustum of a cone, wider at the top: the top has radius 6 ft, the bottom has radius 3 ft, and the height is 8 ft. The spout is at the top rim.

**24.**

> **Figure — Exercise 24.** A trough with a 6-ft vertical depth, drawn in perspective with a dimension of 12 ft across the top and 10 ft along the bottom edge; a dashed line on the top face shows the hidden sloping side. The spout is on the top of the near side.

**25.** `[GRAPH]` For the tank of Exercise 21, suppose the pump fails after $4.7 \times 10^5$ J of work has been done. Find the depth of the water left in the tank.

**26.** Redo Exercise 22 for the case where the tank is half full of oil of density $900\ \text{kg/m}^3$.

## Gas pressure and gravitation (Exercises 27–30)

**27.** `[HINT]` Gas expands in a cylinder of radius $r$, and its pressure at any moment is a function of its volume, $P = P(V)$. The gas pushes on the piston with force equal to pressure times area, $F = \pi r^2 P$. Show that the work done by the gas as its volume grows from $V_1$ to $V_2$ is
$$W = \int_{V_1}^{V_2} P\,dV.$$

> **Figure — Exercise 27.** A horizontal cylinder containing gas of volume $V$, closed on the left by a piston head attached to a rod; the distance from the piston head to the right end is marked $x$.

**28.** In a steam engine, pressure $P$ and volume $V$ of the steam are related by $PV^{1.4} = k$, where $k$ is a constant (this holds for *adiabatic* expansion, with no heat flowing between the cylinder and its surroundings). Using Exercise 27, find the work done by the engine in one cycle if the steam starts at a pressure of $160\ \text{lb/in}^2$ and a volume of $100\ \text{in}^3$ and expands to $800\ \text{in}^3$.

**29.** By Newton's Law of Gravitation, bodies of masses $m_1$ and $m_2$ attract each other with force
$$F = G\,\frac{m_1 m_2}{r^2},$$
where $r$ is the distance between them and $G$ is the gravitational constant. With one body held fixed, find the work needed to move the other from $r = a$ to $r = b$.

**30.** Using Newton's Law of Gravitation, find the work needed to launch a 1000-kg satellite straight up into an orbit 1000 km high. Assume the earth's mass is $5.98 \times 10^{24}$ kg, concentrated at its center; take the earth's radius to be $6.37 \times 10^6$ m and $G = 6.67 \times 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$.

---

## Study guide

**Must-do list.**

- **1–2** — the mass-versus-weight distinction (multiply by $g$ only when given kilograms).
- **5–6** — work as area under a force graph, both exact (5) and numerical (6); the same skill as Section 5.1.
- **8, 9, 12** — spring constants from data. In 9 the data is work, not force, so you solve $\int_0^{0.12} kx\,dx = 2$ for $k$; in 12 the natural length is itself the unknown, so you get two equations in $k$ and $L$.
- **13, 15, 18** — cables and chains: decide whether each piece rises a different distance (integrate) or the same distance (multiply), and split the problem if both happen (15: cable plus a lumped load).
- **16, 17** — leaky buckets: the weight of the water is a function of height, found by turning a leak rate per second (16) or per meter (17) into a function of position.
- **19–23** — the pumping recipe from Example 5. Do 21 (triangular trough), 22 (sphere: Pythagoras for the radius of a layer) and 23 (frustum: similar triangles) at least.
- **29–30** — work against an inverse-square force; 30 is a good check that the answer differs from $mgh$ because gravity weakens with height.

**Common traps.** Using lengths instead of stretches in Hooke's Law; forgetting to convert cm to m or in. to ft; lifting a layer to the top of the tank when it must go to the top of the spout; integrating over the whole tank when it is only partly full (26) or only half needs pumping (19).
