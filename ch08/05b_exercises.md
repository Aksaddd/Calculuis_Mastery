# Section 8.5 — Exercises

*Covers pp. 560–561 of the book (PDF pp. 588–589). Full set: Exercises 1–19. Stewart's numbering is preserved; the statements are given in condensed form with all of his data and mathematics.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Interpreting density integrals (Exercises 1–2)

**1.** `[HINT]` $f(x)$ is the probability density function for the lifetime, in miles, of a manufacturer's top-quality car tire. Explain what each integral means.
(a) $\displaystyle\int_{30{,}000}^{40{,}000} f(x)\,dx$  (b) $\displaystyle\int_{25{,}000}^{\infty} f(x)\,dx$

**2.** $f(t)$ is the probability density function for the time, in minutes, that your morning drive to school takes. Write each probability as an integral.
(a) The probability that the drive takes less than 15 minutes.
(b) The probability that the drive takes more than half an hour.

---

## Verifying densities and computing probabilities (Exercises 3–6)

**3.** Let $f(x) = \frac{3}{64}x\sqrt{16 - x^2}$ for $0 \le x \le 4$ and $f(x) = 0$ for all other $x$.
(a) Verify that $f$ is a probability density function.
(b) Find $P(X < 2)$.

**4.** Let $f(x) = xe^{-x}$ if $x \ge 0$ and $f(x) = 0$ if $x < 0$.
(a) Verify that $f$ is a probability density function.
(b) Find $P(1 \le X \le 2)$.

**5.** Let $f(x) = c/(1 + x^2)$.
(a) Which value of $c$ makes $f$ a probability density function?
(b) With that $c$, find $P(-1 < X < 1)$.

**6.** Let $f(x) = kx^2(1 - x)$ if $0 \le x \le 1$ and $f(x) = 0$ if $x < 0$ or $x > 1$.
(a) Which value of $k$ makes $f$ a probability density function?
(b) With that $k$, find $P\left(X \ge \frac12\right)$.
(c) Find the mean.

---

## Uniform and piecewise-linear densities (Exercises 7–8)

**7.** `[HINT]` A fair board-game spinner picks a real number between 0 and 10; "fair" means any two intervals of equal length are equally likely to contain the result.
(a) Explain why
$$f(x) = \begin{cases} 0.1 & \text{if } 0 \le x \le 10 \\ 0 & \text{if } x < 0 \text{ or } x > 10 \end{cases}$$
is a probability density function for the spinner's values.
(b) Guess the mean from intuition, then check the guess by evaluating an integral.

**8.** `[HINT]` (a) Explain why the function graphed below is a probability density function.
(b) Read the following probabilities from the graph: (i) $P(X < 3)$  (ii) $P(3 \le X \le 8)$
(c) Calculate the mean.

*[Graph: $y = f(x)$ is $0$ for $x < 0$ and $x > 10$; it rises linearly from $(0, 0)$ to a peak at $(6, 0.2)$, then falls linearly to $(10, 0)$. Grid lines every 1 unit in $x$ and every 0.1 in $y$.]*

```plot
{ "title": "Exercise 8 — y = f(x)", "width": 460, "height": 240,
  "xRange": [-1, 11], "yRange": [0, 0.25], "xStep": 2, "yStep": 0.1, "xLabel": "x", "yLabel": "y",
  "curves": [{"data": [[-1, 0], [0, 0], [6, 0.2], [10, 0], [11, 0]], "mode": "line", "color": "#c2185b"}],
  "annotations": [{"x": 3, "y": 0.17, "text": "y = f(x)"}] }
```

---

## Exponential models (Exercises 9–11)

**9.** Show that the median waiting time for a call to the company in Example 4 is about 3.5 minutes.

**10.** (a) A type of lightbulb is advertised as lasting 1000 hours on average. Model the failure time by an exponential density with mean $\mu = 1000$, and use it to find the probability that a bulb
(i) fails within the first 200 hours,
(ii) burns for more than 800 hours.
(b) What is the median lifetime of these bulbs?

**11.** A fast-food manager finds that customers wait 2.5 minutes for service on average.
(a) Find the probability that a customer waits more than 4 minutes.
(b) Find the probability that a customer is served within the first 2 minutes.
(c) She plans to advertise a free hamburger for anyone not served within a certain number of minutes, but wants to give free hamburgers to at most 2% of customers. What number of minutes should the advertisement promise?

---

## Normal models (Exercises 12–17)

**12.** National Health Survey data: heights of adult US males are normally distributed with mean 69.0 in and standard deviation 2.8 in.
(a) What is the probability that a randomly chosen adult male is between 65 in and 73 in tall?
(b) What percentage of adult males are taller than 6 feet?

**13.** `[HINT]` The University of Arizona's "Garbage Project" reports that the weight of paper a household discards per week is normally distributed with mean 9.4 lb and standard deviation 4.2 lb. What percentage of households discard at least 10 lb of paper per week?

**14.** Cereal boxes are labeled 500 g; the filling machine produces weights that are normally distributed with standard deviation 12 g.
(a) With the target weight set at 500 g, what is the probability that a box contains less than 480 g?
(b) A law says at most 5% of a manufacturer's boxes may contain less than the labeled weight of 500 g. What target weight should the filling machine be set to?

**15.** On a highway with a 100 km/h speed limit, vehicle speeds are normally distributed with mean 112 km/h and standard deviation 8 km/h.
(a) What is the probability that a randomly chosen vehicle is at a legal speed?
(b) If police ticket drivers going 125 km/h or faster, what percentage of drivers are targeted?

**16.** Show that the normal density function has inflection points at $x = \mu \pm \sigma$.

**17.** For any normal distribution, find the probability that the random variable is within two standard deviations of the mean.

---

## Standard deviation and an application to physics (Exercises 18–19)

**18.** For a random variable with density $f$ and mean $\mu$, the standard deviation is defined as
$$\sigma = \left[\int_{-\infty}^{\infty}(x - \mu)^2 f(x)\,dx\right]^{1/2}$$
where $\sigma$ is the standard deviation, $\mu$ the mean, $f$ the density and $x$ the variable of integration. Find the standard deviation of an exponential density with mean $\mu$.

**19.** In quantum theory the electron of a hydrogen atom does not follow a definite orbit; it occupies an *orbital*, a "cloud" of negative charge around the nucleus (a single proton). In the lowest-energy state (the *ground state*, or *1s-orbital*) the cloud is a sphere centered at the nucleus, described by the probability density
$$p(r) = \frac{4}{a_0^3}\,r^2 e^{-2r/a_0} \qquad r \ge 0$$
where $r$ is distance from the nucleus and $a_0$ is the *Bohr radius* ($a_0 \approx 5.59 \times 10^{-11}$ m). The integral
$$P(r) = \int_0^r \frac{4}{a_0^3}\,s^2 e^{-2s/a_0}\,ds$$
is the probability that the electron lies inside the sphere of radius $r$ meters about the nucleus.
(a) Verify that $p(r)$ is a probability density function.
(b) Find $\lim_{r \to \infty} p(r)$. For which $r$ is $p(r)$ largest?
(c) `[GRAPH]` Graph the density function.
(d) Find the probability that the electron lies within the sphere of radius $4a_0$ about the nucleus.
(e) Calculate the mean distance of the electron from the nucleus in the ground state.

---

## Study guide

**Must-do:**
- **Exercises 3–6** — the basic checklist (nonnegative, total area 1, then integrate). Exercise 5 introduces an improper integral with $\arctan$; Exercise 6 adds the mean.
- **Exercise 8** — densities read off a graph: every probability is a triangle or trapezoid area, a good test of whether "probability = area" has sunk in.
- **Exercises 9–11** — the exponential model in the form $\mu^{-1}e^{-t/\mu}$; 10(b) and 11(c) reverse the usual question (solve for the endpoint given the probability), which needs a logarithm.
- **Exercises 14 and 17** — normal-distribution reasoning: 17 is the "95%" of the 68–95–99.7 rule, and 14(b) is an inverse problem solved numerically.
- **Exercise 18** — variance of the exponential by integration by parts twice; the answer is a fact worth remembering.

**For the ambitious:** Exercise 19 ties everything together (normalization by repeated parts, a maximum from the derivative, a tail probability and a mean) in a real physical model. Exercise 16 is a good second-derivative workout.

**Technique note:** normal-distribution integrals (12–15, 17) have no elementary antiderivative; use a calculator's numerical integration or Simpson's Rule, and truncate infinite tails at several standard deviations as in Example 5(b).
