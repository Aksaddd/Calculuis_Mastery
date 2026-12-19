# Section 15.5 — Applications of Double Integrals: Probability and Expected Values

*Covers pp. 985–988 of the book (PDF pp. 1013–1016). The probability half of the section: joint density functions of two random variables, independence, and expected values, all computed with the same double integrals that gave mass and center of mass. Examples 6–8, Figures 7–9.*

---

## Probability

Section 8.5 described a continuous random variable $X$ by a **probability density function** $f$: a function with $f(x) \ge 0$ for every $x$, total integral $\int_{-\infty}^{\infty} f(x)\,dx = 1$, and

$$P(a \le X \le b) = \int_a^b f(x)\, dx$$

where $P(a \le X \le b)$ is the probability that $X$ lands between the numbers $a$ and $b$. Probability is the *area* under the density curve.

Now take **two** continuous random variables observed together: the lifetimes of two parts in one machine, or the height and weight of a randomly chosen adult. The pair $(X, Y)$ is a random point of the plane. Its **joint density function** is a function $f(x, y)$ of two variables such that, for a region $D$,

> **Joint density function.**
> $$P\big((X, Y) \in D\big) = \iint_D f(x, y)\, dA$$
> $P((X,Y) \in D)$ is the probability that the random point $(X, Y)$ falls in the region $D$, and $f(x,y)$ is the joint density (probability per unit area) at $(x, y)$.

For a rectangle this reads

$$P(a \le X \le b,\; c \le Y \le d) = \int_a^b\int_c^d f(x, y)\, dy\, dx$$

so a probability is now a **volume** under the density surface.

> **Figure 7 — Probability as volume.** A surface $z = f(x, y)$, a smooth hump above the $xy$-plane, and beneath it the rectangle $D = [a, b] \times [c, d]$. The probability that $a \le X \le b$ and $c \le Y \le d$ is the volume of the solid above $D$ and under the surface. (Drawn here with a sample hump and $D = [1, 2] \times [1, 2]$ outlined on the floor.)

```plot
{ "type": "3d", "title": "Figure 7 — volume under z = f(x, y) above D = [a, b] × [c, d]", "width": 480, "height": 380,
  "box": {"x": [0, 3], "y": [0, 3], "z": [0, 1.2]},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "exp(-((x-1.5)^2 + (y-1.5)^2))", "x": [0, 3], "y": [0, 3], "grid": 24, "color": "#5b8fd1"}],
  "curves3d": [{"x": "t < 1 ? 1 + t : (t < 2 ? 2 : (t < 3 ? 2 - (t-2) : 1))", "y": "t < 1 ? 1 : (t < 2 ? 1 + (t-1) : (t < 3 ? 2 : 2 - (t-3)))", "z": "0", "t": [0, 4], "color": "#24603a"}],
  "points3d": [{"at": [1, 0, 0], "label": "a"}, {"at": [2, 0, 0], "label": "b"}, {"at": [0, 1, 0], "label": "c"}, {"at": [0, 2, 0], "label": "d"}] }
```

Probabilities are never negative and the plane as a whole must have probability 1, so every joint density obeys

> **Properties of a joint density.**
> $$f(x, y) \ge 0 \qquad \iint_{\mathbb{R}^2} f(x, y)\, dA = 1$$

The integral over all of $\mathbb{R}^2$ is improper. As in Exercise 36 of Section 15.4, it means the limit of integrals over larger and larger disks or squares, and it can be written

$$\iint_{\mathbb{R}^2} f(x, y)\, dA = \int_{-\infty}^{\infty}\int_{-\infty}^{\infty} f(x, y)\, dx\, dy = 1$$

In practice $f$ is usually $0$ outside some region, and the integral collapses to an ordinary one over that region.

### Example 6 — Normalizing a joint density

Suppose the joint density of $X$ and $Y$ is

$$f(x, y) = \begin{cases} C(x + 2y) & \text{if } 0 \le x \le 10,\; 0 \le y \le 10 \\ 0 & \text{otherwise} \end{cases}$$

Find the constant $C$, then find $P(X \le 7,\ Y \ge 2)$.

*Solution.* **Finding $C$.** The total probability must be 1. Since $f = 0$ off the square $[0, 10] \times [0, 10]$,

$$\int_{-\infty}^{\infty}\int_{-\infty}^{\infty} f(x, y)\, dy\, dx = \int_0^{10}\int_0^{10} C(x + 2y)\, dy\, dx = C\int_0^{10}\Big[xy + y^2\Big]_{y=0}^{y=10} dx$$

$$= C\int_0^{10} (10x + 100)\, dx = C\Big[5x^2 + 100x\Big]_0^{10} = C(500 + 1000) = 1500C$$

Setting $1500C = 1$ gives $C = \dfrac{1}{1500}$.

**The probability.** "$X$ at most 7 and $Y$ at least 2" is the rectangle $0 \le x \le 7$, $2 \le y \le 10$ inside the square (outside it $f = 0$, so $x < 0$ and $y > 10$ contribute nothing):

$$P(X \le 7,\ Y \ge 2) = \int_{-\infty}^{7}\int_{2}^{\infty} f(x, y)\, dy\, dx = \frac{1}{1500}\int_0^7\int_2^{10} (x + 2y)\, dy\, dx$$

$$= \frac{1}{1500}\int_0^7 \Big[xy + y^2\Big]_{y=2}^{y=10} dx = \frac{1}{1500}\int_0^7 (8x + 96)\, dx = \frac{1}{1500}\Big[4x^2 + 96x\Big]_0^7 = \frac{196 + 672}{1500} = \frac{868}{1500} \approx 0.5787$$

*Commentary.* This "find $C$ first" step is universal: a density is often only known up to a constant, and you fix the constant by demanding total probability 1. Notice also how a probability question in words becomes a region of integration; translating inequalities into limits is the real skill being tested.

### Independent random variables

Let $X$ have density $f_1(x)$ and $Y$ have density $f_2(y)$. $X$ and $Y$ are **independent** when their joint density is the product of the individual ones:

> **Independence.**
> $$f(x, y) = f_1(x)\, f_2(y)$$
> $f$ is the joint density of $(X, Y)$, $f_1$ the density of $X$ alone, $f_2$ the density of $Y$ alone.

Over a rectangle the double integral then factors into a product of single integrals, which is the calculus form of the rule $P(A \text{ and } B) = P(A)P(B)$ for independent events.

Section 8.5 modeled waiting times with the **exponential density**

$$f(t) = \begin{cases} 0 & \text{if } t < 0 \\ \mu^{-1} e^{-t/\mu} & \text{if } t \ge 0 \end{cases}$$

where $t$ is the waiting time and $\mu > 0$ is the mean waiting time. The next example combines two independent waits.

### Example 7 — Two independent waiting times

At a cinema, the average wait in the ticket line is 10 minutes and the average wait in the popcorn line is 5 minutes. If the two waits are independent, what is the probability that a customer's total wait before reaching a seat is under 20 minutes?

*Solution.* Model the ticket wait $X$ and the snack wait $Y$ with exponential densities of means 10 and 5:

$$f_1(x) = \begin{cases} 0 & x < 0 \\ \tfrac{1}{10}e^{-x/10} & x \ge 0 \end{cases} \qquad f_2(y) = \begin{cases} 0 & y < 0 \\ \tfrac15 e^{-y/5} & y \ge 0 \end{cases}$$

By independence, the joint density is the product:

$$f(x, y) = f_1(x) f_2(y) = \begin{cases} \tfrac{1}{50}e^{-x/10}e^{-y/5} & \text{if } x \ge 0,\ y \ge 0 \\ 0 & \text{otherwise} \end{cases}$$

The event "total wait under 20" is $X + Y < 20$, i.e. $(X, Y) \in D$, where (since both waits are nonnegative) $D$ is the triangle in Figure 8 cut off by the line $x + y = 20$.

> **Figure 8 — The region X + Y < 20.** The triangle in the first quadrant with vertices $(0, 0)$, $(20, 0)$ and $(0, 20)$, bounded by the axes and the line $x + y = 20$.

```plot
{ "title": "Figure 8 — D: x ≥ 0, y ≥ 0, x + y < 20", "width": 360, "height": 340, "xRange": [-2, 24], "yRange": [-2, 24], "xStep": 5, "yStep": 5,
  "fills": [{"polygon": [[0, 0], [20, 0], [0, 20]]}],
  "curves": [{"fn": "20 - x", "domain": [-1, 21], "label": "x + y = 20"}],
  "annotations": [{"x": 6, "y": 6, "text": "D"}, {"x": 14, "y": 9, "text": "x + y = 20", "color": "#24603a"}] }
```

Integrate $y$ first, from $0$ to $20 - x$:

$$P(X + Y < 20) = \iint_D f(x, y)\, dA = \int_0^{20}\int_0^{20-x} \frac{1}{50}e^{-x/10}e^{-y/5}\, dy\, dx = \frac{1}{50}\int_0^{20} e^{-x/10}\Big[-5e^{-y/5}\Big]_{y=0}^{y=20-x} dx$$

$$= \frac{1}{10}\int_0^{20} e^{-x/10}\left(1 - e^{(x-20)/5}\right) dx = \frac{1}{10}\int_0^{20}\left(e^{-x/10} - e^{-4}e^{x/10}\right) dx$$

using $e^{-x/10}e^{(x-20)/5} = e^{-x/10 + x/5 - 4} = e^{-4}e^{x/10}$. Now $\int_0^{20} e^{-x/10}dx = 10(1 - e^{-2})$ and $\int_0^{20} e^{x/10}dx = 10(e^2 - 1)$, so

$$P(X + Y < 20) = (1 - e^{-2}) - e^{-4}(e^2 - 1) = 1 + e^{-4} - 2e^{-2} \approx 0.7476$$

So roughly 75% of moviegoers are seated within 20 minutes.

*Commentary.* This is the first example where the region is not a rectangle, and that is the whole point: the *sum* of two random variables is controlled by a slanted line, so the double integral cannot split into a product. The same set-up computes the distribution of any sum (portfolio returns, total service times, aggregate claims in insurance); in probability courses it is called a **convolution**.

---

## Expected Values

Section 8.5 defined the mean of a random variable $X$ with density $f$ as

$$\mu = \int_{-\infty}^{\infty} x f(x)\, dx$$

For a pair $X, Y$ with joint density $f$, the **X-mean** and **Y-mean**, also called the **expected values** of $X$ and $Y$, are

> **Expected values (11).**
> $$\mu_1 = \iint_{\mathbb{R}^2} x f(x, y)\, dA \qquad \mu_2 = \iint_{\mathbb{R}^2} y f(x, y)\, dA$$
> $\mu_1 = E[X]$ is the mean of $X$, $\mu_2 = E[Y]$ the mean of $Y$, and $f$ the joint density over the whole plane $\mathbb{R}^2$.

Compare (11) with the moments $M_y = \iint x\rho\,dA$ and $M_x = \iint y\rho\,dA$ of Unit 1, Equations 3 and 4. They are identical with $\rho$ replaced by $f$. Stewart's slogan: **probability behaves like continuously distributed mass**. We find probability exactly the way we find mass, by integrating a density. And because the total "probability mass" is 1, the center-of-mass formulas $\bar x = M_y/m$, $\bar y = M_x/m$ in (5) reduce to $\mu_1$ and $\mu_2$: the expected values are the coordinates of the **center of mass of the probability distribution**, the point where the density surface would balance.

The next example uses normal distributions. A single random variable is **normally distributed** when its density has the form

$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\, e^{-(x-\mu)^2/(2\sigma^2)}$$

where $\mu$ is the mean (center of the bell) and $\sigma$ is the standard deviation (its width).

### Example 8 — Roller bearings and the bivariate normal

A factory makes cylindrical roller bearings with nominal diameter 4.0 cm and length 6.0 cm. In reality the diameter $X$ is normal with mean 4.0 cm and standard deviation 0.01 cm, and the length $Y$ is normal with mean 6.0 cm and standard deviation 0.01 cm, independently. Write and graph the joint density, and find the probability that a randomly chosen bearing has its length or its diameter off from the mean by more than 0.02 cm.

*Solution.* Here $\mu_1 = 4.0$, $\mu_2 = 6.0$ and $\sigma_1 = \sigma_2 = 0.01$, so $2\sigma^2 = 0.0002$ and

$$f_1(x) = \frac{1}{0.01\sqrt{2\pi}}\, e^{-(x-4)^2/0.0002} \qquad f_2(y) = \frac{1}{0.01\sqrt{2\pi}}\, e^{-(y-6)^2/0.0002}$$

By independence the joint density is the product. Since $(0.01\sqrt{2\pi})^2 = 0.0002\pi$ and $1/0.0002 = 5000$,

$$f(x, y) = f_1(x)f_2(y) = \frac{1}{0.0002\pi}\, e^{-(x-4)^2/0.0002}\, e^{-(y-6)^2/0.0002} = \frac{5000}{\pi}\, e^{-5000\left[(x-4)^2 + (y-6)^2\right]}$$

> **Figure 9 — Graph of the bivariate normal joint density in Example 8.** A tall, narrow, perfectly round bell over the square $3.95 \le x \le 4.05$, $5.95 \le y \le 6.05$, peaking at $(4, 6)$ with height $5000/\pi \approx 1592$ and essentially zero near the edges of the square; the vertical axis is marked 500, 1000, 1500.

```plot
{ "type": "3d", "title": "Figure 9 — z = (5000/π) e^(−5000[(x−4)² + (y−6)²])", "width": 480, "height": 380,
  "box": {"x": [3.95, 4.05], "y": [5.95, 6.05], "z": [0, 1600]},
  "axesLabels": ["x", "y", "z"],
  "surfaces": [{"fn": "5000/PI*exp(-5000*((x-4)^2 + (y-6)^2))", "x": [3.95, 4.05], "y": [5.95, 6.05], "grid": 32, "color": "#5b8fd1"}] }
```

Now find the probability of the *complementary* good event first: both measurements within 0.02 cm of their means. With a calculator or computer,

$$P(3.98 < X < 4.02,\ 5.98 < Y < 6.02) = \int_{3.98}^{4.02}\int_{5.98}^{6.02} f(x, y)\, dy\, dx = \frac{5000}{\pi}\int_{3.98}^{4.02}\int_{5.98}^{6.02} e^{-5000[(x-4)^2 + (y-6)^2]}\, dy\, dx \approx 0.91$$

So the probability that $X$ or $Y$ misses its mean by more than 0.02 cm is about

$$1 - 0.91 = 0.09$$

*Commentary.* You can check the 0.91 without a computer. Because the integrand factors and the region is a rectangle, the double integral is the product of two single-variable probabilities. Each asks for a normal variable to land within $0.02 = 2\sigma$ of its mean, which is the "95% rule": $P(|Z| < 2) \approx 0.9545$. Thus the answer is $0.9545^2 \approx 0.911$. Two lessons: (1) complements ("at least one fails" = 1 − "both pass") are usually easier, and (2) quality-control specs compound, since two independent 95% checks pass together only about 91% of the time. In quantitative finance the same bivariate normal (usually with correlation added) is the default model for the joint movement of two asset returns.

---

*End of Unit 2 of Section 15.5. Unit 3 is the exercise set (Exercises 1–33).*
