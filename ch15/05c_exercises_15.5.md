# Section 15.5 — Exercises

*Covers pp. 988–990 of the book (PDF pp. 1016–1018). Full set: Exercises 1–33. I keep Stewart's numbering and grouping; each problem is restated briefly in my own words with all of its data, so check the book for exact phrasing.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Total charge (Exercises 1–2)

**1.** `[HINT]` Charge is spread over the rectangle $1 \le x \le 3$, $0 \le y \le 2$ with charge density $\sigma(x, y) = 2xy + y^2$ (C/m²). Compute the total charge on the rectangle.

**2.** Charge is spread over the disk $x^2 + y^2 \le 4$ with charge density $\sigma(x, y) = x + y + x^2 + y^2$ (C/m²). Compute the total charge on the disk.

---

## Mass and center of mass (Exercises 3–16)

**3–10.** For the lamina occupying $D$ with density $\rho$, find its mass and its center of mass.

**3.** $D = \{(x, y) \mid 0 \le x \le 2,\ -1 \le y \le 1\}$; $\rho(x, y) = xy^2$

**4.** $D = \{(x, y) \mid 0 \le x \le a,\ 0 \le y \le b\}$; $\rho(x, y) = cxy$

**5.** `[HINT]` $D$ is the triangle with vertices $(0, 0)$, $(2, 1)$, $(0, 3)$; $\rho(x, y) = x + y$

**6.** $D$ is the triangle bounded by $x = 0$, $y = x$ and $2x + y = 6$; $\rho(x, y) = x^2$

**7.** $D$ is bounded by $y = e^x$, $y = 0$, $x = 0$ and $x = 1$; $\rho(x, y) = y$

**8.** $D$ is bounded by $y = \sqrt{x}$, $y = 0$ and $x = 1$; $\rho(x, y) = x$

**9.** $D = \{(x, y) \mid 0 \le y \le \sin(\pi x/L),\ 0 \le x \le L\}$; $\rho(x, y) = y$

**10.** $D$ is bounded by the parabolas $y = x^2$ and $x = y^2$; $\rho(x, y) = \sqrt{x}$

**11.** A lamina fills the first-quadrant part of the disk $x^2 + y^2 \le 1$, and its density at each point is proportional to the point's distance from the $x$-axis. Find its center of mass.

**12.** Same lamina as in Exercise 11, but now the density is proportional to the square of the distance from the origin. Find the center of mass.

**13.** A lamina is bounded by the semicircles $y = \sqrt{1 - x^2}$ and $y = \sqrt{4 - x^2}$ and the two pieces of the $x$-axis connecting them. Its density is proportional to the distance from the origin. Find its center of mass.

**14.** The lamina of Exercise 13, with density instead inversely proportional to the distance from the origin. Find its center of mass.

**15.** `[HINT]` A lamina is an isosceles right triangle whose two equal sides have length $a$; its density is proportional to the square of the distance from the right-angle vertex (the vertex opposite the hypotenuse). Find its center of mass.

**16.** A lamina lies inside the circle $x^2 + y^2 = 2y$ and outside the circle $x^2 + y^2 = 1$, with density inversely proportional to the distance from the origin. Find its center of mass.

---

## Moments of inertia (Exercises 17–20)

**17.** Find $I_x$, $I_y$, $I_0$ for the lamina in Exercise 7.

**18.** Find $I_x$, $I_y$, $I_0$ for the lamina in Exercise 12.

**19.** Find $I_x$, $I_y$, $I_0$ for the lamina in Exercise 15.

**20.** A square fan blade of side 2 has its lower-left corner at the origin and density $\rho(x, y) = 1 + 0.1x$. Which is harder: rotating the blade about the $x$-axis or about the $y$-axis?

---

## With a computer algebra system (Exercises 21–26)

**21–22.** `[CAS]` With a CAS, find the mass, the center of mass and the moments of inertia of the lamina occupying $D$ with density $\rho$.

**21.** `[CAS]` $D = \{(x, y) \mid 0 \le y \le \sin x,\ 0 \le x \le \pi\}$; $\rho(x, y) = xy$

**22.** `[CAS]` $D$ is the region inside the cardioid $r = 1 + \cos\theta$; $\rho(x, y) = \sqrt{x^2 + y^2}$

**23–26.** `[CAS]` A lamina of constant density $\rho(x, y) = \rho$ fills the region given. Find $I_x$ and $I_y$ and the radii of gyration $\bar{\bar x}$ and $\bar{\bar y}$.

**23.** `[CAS]` The rectangle $0 \le x \le b$, $0 \le y \le h$

**24.** `[CAS]` The triangle with vertices $(0, 0)$, $(b, 0)$, $(0, h)$

**25.** `[CAS]` The first-quadrant part of the disk $x^2 + y^2 \le a^2$

**26.** `[CAS]` The region under $y = \sin x$ for $0 \le x \le \pi$

---

## Joint densities and probability (Exercises 27–33)

**27.** `[HINT]` Random variables $X$ and $Y$ have joint density
$$f(x, y) = \begin{cases} Cx(1 + y) & \text{if } 0 \le x \le 1,\ 0 \le y \le 2 \\ 0 & \text{otherwise} \end{cases}$$
(a) Determine $C$. (b) Compute $P(X \le 1,\ Y \le 1)$. (c) Compute $P(X + Y \le 1)$.

**28.** (a) Show that
$$f(x, y) = \begin{cases} 4xy & \text{if } 0 \le x \le 1,\ 0 \le y \le 1 \\ 0 & \text{otherwise} \end{cases}$$
is a joint density function.
(b) For random variables $X$, $Y$ with this joint density, compute (i) $P\left(X \ge \tfrac12\right)$ and (ii) $P\left(X \ge \tfrac12,\ Y \le \tfrac12\right)$.
(c) Compute the expected values of $X$ and $Y$.

**29.** `[HINT]` Random variables $X$ and $Y$ have joint density
$$f(x, y) = \begin{cases} 0.1\,e^{-(0.5x + 0.2y)} & \text{if } x \ge 0,\ y \ge 0 \\ 0 & \text{otherwise} \end{cases}$$
(a) Check that $f$ really is a joint density.
(b) Compute (i) $P(Y \ge 1)$ and (ii) $P(X \le 2,\ Y \le 4)$.
(c) Compute the expected values of $X$ and $Y$.

**30.** (a) A lamp holds two bulbs whose lifetimes are modeled by an exponential density with mean $\mu = 1000$ hours. Find the probability that both bulbs burn out within 1000 hours.
(b) A second lamp holds one bulb of the same type; when it burns out it is replaced by another such bulb. Find the probability that the two bulbs together last a total of at most 1000 hours.

**31.** `[CAS]` $X$ and $Y$ are independent; $X$ is normal with mean 45 and standard deviation 0.5, and $Y$ is normal with mean 20 and standard deviation 0.1.
(a) Find $P(40 \le X \le 50,\ 20 \le Y \le 25)$.
(b) Find $P\big(4(X - 45)^2 + 100(Y - 20)^2 \le 2\big)$.

**32.** Xavier and Yolanda each finish class at noon and meet daily at a coffee shop, arriving independently. Let $X$ and $Y$ be their arrival times in minutes after noon, with densities
$$f_1(x) = \begin{cases} e^{-x} & \text{if } x \ge 0 \\ 0 & \text{if } x < 0 \end{cases} \qquad f_2(y) = \begin{cases} \tfrac{1}{50}\,y & \text{if } 0 \le y \le 10 \\ 0 & \text{otherwise} \end{cases}$$
(So Xavier tends to be prompt, while Yolanda always arrives by 12:10 and tends to be late rather than early.) Once Yolanda arrives she waits at most half an hour for Xavier; Xavier does not wait for her. Find the probability that they meet.

**33.** A model of epidemic spread: the chance that an infected person passes the disease to an uninfected one depends on the distance between them. The city is a disk of radius 10 mi with uniformly distributed population. For an uninfected person at a fixed point $A(x_0, y_0)$, the probability of catching it from someone at $P$ is
$$f(P) = \tfrac{1}{20}\left[20 - d(P, A)\right]$$
where $d(P, A)$ is the distance from $P$ to $A$.
(a) Define a person's exposure as the sum of the probabilities of catching the disease from everyone in the population. If infected people are spread uniformly over the city at $k$ per square mile, write a double integral for the exposure of someone living at $A$.
(b) Evaluate it when $A$ is the center of the city and when $A$ is on the city's edge. Which location would you rather live in?

---

## Study guide

**Must-do list.**

- **1 and 2** — the bare template "total = ∬ density." Exercise 2 is a polar warm-up where symmetry kills the $x$ and $y$ terms; spot that before integrating.
- **5 and 6** — centers of mass over triangles. Setting up the boundary lines (and, in 5, splitting the region or choosing a type II description) is the real work; this is the closest match to Example 2.
- **11–14 and 16** — "proportional to distance" densities on round regions; polar coordinates, symmetry ($\bar x = 0$ or $\bar x = \bar y$), and the cancelling constant $K$, exactly as in Example 3. Exercise 16 also needs the polar equation $r = 2\sin\theta$ of the circle $x^2 + y^2 = 2y$.
- **17 and 20** — moments of inertia; 20 is a nice conceptual question (compare $I_x$ with $I_y$, i.e. which axis the mass sits farther from on average).
- **23 or 25** — radius of gyration; even though marked CAS, both are doable by hand and are standard engineering formulas.
- **27, 28, 29** — the core probability trio: normalize a density, compute rectangle and triangle probabilities, compute expected values. If you only do three exercises from the probability half, do these.
- **30(b) and 32** — sums and differences of independent random variables over slanted regions, the idea of Example 7. Exercise 32 is a classic "meeting problem"; sketch the region $X \le Y + 30$ inside the strip $0 \le Y \le 10$ before writing any limits.

**Skippable on a first pass.** 3, 4, 7–10 (more of the same once 5 and 6 are solid), 21–22 and 26 (CAS drills), 31 (a numerical check of the 95% rule, worth doing only if you have software at hand). Exercise 33 is a lovely modeling problem worth returning to once polar coordinates feel easy.

**Recurring traps.** $M_x$ uses $y$ and $M_y$ uses $x$; the polar area element is $r\,dr\,d\theta$; a probability question is only half-translated until you have drawn the region; and the joint density must be zero outside its support, which quietly fixes the limits of integration.
