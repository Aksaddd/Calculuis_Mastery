# Section 11.5 — Exercises

*Covers pp. 713–714 of the book (PDF pp. 741–742). Full set: Exercises 1–36. Stewart groups them by task (testing, graphing partial sums, counting terms for a given accuracy, approximating sums, parameter questions, theory); I preserve his groupings and numbering exactly. Instructions are given in brief; the series are as in the book.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

---

## Concepts (Exercise 1)

**1.** (a) Define an alternating series.
(b) State the conditions under which an alternating series converges.
(c) When those conditions hold, what can be said about the remainder after $n$ terms?

---

## Test for convergence or divergence (Exercises 2–20)

**2–20.** Determine whether the series converges or diverges.

**2.** $-\dfrac{1}{3} + \dfrac{2}{4} - \dfrac{3}{5} + \dfrac{4}{6} - \dfrac{5}{7} + \cdots$

**3.** `[HINT]` $\dfrac{4}{7} - \dfrac{4}{8} + \dfrac{4}{9} - \dfrac{4}{10} + \dfrac{4}{11} - \cdots$

**4.** $\dfrac{1}{\sqrt{2}} - \dfrac{1}{\sqrt{3}} + \dfrac{1}{\sqrt{4}} - \dfrac{1}{\sqrt{5}} + \dfrac{1}{\sqrt{6}} - \cdots$

**5.** $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{2n + 1}$

**6.** $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\ln(n + 4)}$

**7.** `[HINT]` $\displaystyle \sum_{n=1}^{\infty} (-1)^n \frac{3n - 1}{2n + 1}$

**8.** $\displaystyle \sum_{n=1}^{\infty} (-1)^n \frac{n}{\sqrt{n^3 + 2}}$

**9.** $\displaystyle \sum_{n=1}^{\infty} (-1)^n \frac{n}{10^n}$

**10.** $\displaystyle \sum_{n=1}^{\infty} (-1)^n \frac{\sqrt{n}}{1 + 2\sqrt{n}}$

**11.** `[HINT]` $\displaystyle \sum_{n=1}^{\infty} (-1)^{n+1} \frac{n^2}{n^3 + 4}$

**12.** $\displaystyle \sum_{n=1}^{\infty} (-1)^{n-1} \frac{e^{1/n}}{n}$

**13.** `[HINT]` $\displaystyle \sum_{n=2}^{\infty} (-1)^n \frac{n}{\ln n}$

**14.** $\displaystyle \sum_{n=1}^{\infty} (-1)^{n-1} \frac{\ln n}{n}$

**15.** $\displaystyle \sum_{n=1}^{\infty} \frac{\cos n\pi}{n^{3/4}}$

**16.** $\displaystyle \sum_{n=1}^{\infty} \frac{\sin(n\pi/2)}{n!}$

**17.** `[HINT]` $\displaystyle \sum_{n=1}^{\infty} (-1)^n \sin\!\left(\frac{\pi}{n}\right)$

**18.** $\displaystyle \sum_{n=1}^{\infty} (-1)^n \cos\!\left(\frac{\pi}{n}\right)$

**19.** $\displaystyle \sum_{n=1}^{\infty} (-1)^n \frac{n^n}{n!}$

**20.** $\displaystyle \sum_{n=1}^{\infty} \left(-\frac{n}{5}\right)^{n}$

---

## Partial sums on screen (Exercises 21–22)

**21–22.** `[GRAPH]` Compute the first 10 partial sums, then plot the sequence of terms and the sequence of partial sums together in one window. Estimate the error made when the 10th partial sum is used for the total sum.

**21.** `[GRAPH]` $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^{3/2}}$

**22.** `[GRAPH]` $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^{3}}$

---

## How many terms for a given accuracy? (Exercises 23–26)

**23–26.** Show that the series converges, and find how many terms must be added to obtain the sum within the stated accuracy.

**23.** `[HINT]` $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^6} \qquad (|\text{error}| < 0.00005)$

**24.** $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n}}{n\,5^n} \qquad (|\text{error}| < 0.0001)$

**25.** $\displaystyle \sum_{n=0}^{\infty} \frac{(-1)^{n}}{10^n\, n!} \qquad (|\text{error}| < 0.000005)$

**26.** $\displaystyle \sum_{n=1}^{\infty} (-1)^{n-1} n e^{-n} \qquad (|\text{error}| < 0.01)$

---

## Approximate to four decimal places (Exercises 27–30)

**27–30.** Find the sum of the series correct to four decimal places.

**27.** $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^5}$

**28.** $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n}\, n}{8^n}$

**29.** $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n-1} n^2}{10^n}$

**30.** $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n}}{3^n\, n!}$

---

## Over or under? (Exercise 31)

**31.** For the alternating series $\sum_{n=1}^{\infty} (-1)^{n-1}/n$, does the 50th partial sum $s_{50}$ overestimate or underestimate the total sum? Justify your answer.

---

## Values of the parameter $p$ (Exercises 32–34)

**32–34.** Find the values of $p$ for which the series converges.

**32.** `[HINT]` $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^p}$

**33.** $\displaystyle \sum_{n=1}^{\infty} \frac{(-1)^{n}}{n + p}$

**34.** $\displaystyle \sum_{n=2}^{\infty} (-1)^{n-1} \frac{(\ln n)^p}{n}$

---

## Theory (Exercises 35–36)

**35.** Let $b_n = 1/n$ when $n$ is odd and $b_n = 1/n^2$ when $n$ is even. Prove that $\sum (-1)^{n-1} b_n$ diverges, and explain which hypothesis of the Alternating Series Test fails.

**36.** Prove that
$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n} = \ln 2$$
by the following steps. Write $h_n$ for the $n$th partial sum of the harmonic series and $s_n$ for the $n$th partial sum of the alternating harmonic series.
(a) Prove that $s_{2n} = h_{2n} - h_n$.
(b) Exercise 40 of Section 11.3 gives $h_n - \ln n \to \gamma$ as $n \to \infty$, hence also $h_{2n} - \ln(2n) \to \gamma$ as $n \to \infty$. Here $\gamma \approx 0.5772$ is Euler's constant. Combine these limits with part (a) to prove that $s_{2n} \to \ln 2$ as $n \to \infty$.

---

## Study guide

**Must-do:**

- **1** — Say the test and the error bound out loud in your own words; every later exercise uses them.
- **2, 7, 19, 20** — Alternating, but $b_n \not\to 0$: the lesson of Example 2. Recognise these instantly and switch to the Test for Divergence.
- **11, 14, 13** — Condition (i) needs a derivative of the related function (Example 3). In 14 the decrease only starts at $n = 3$, a good test of "eventually decreasing". 13 is a trap: check (ii) first.
- **15, 16, 17, 18** — The $(-1)^n$ is hidden inside $\cos n\pi$, $\sin(n\pi/2)$ or paired with a trig function; rewrite before testing. 16 has zero terms to drop first; 18 fails (ii).
- **23, 26, 27, 30** — Estimation Theorem drills: find the first $n$ with $b_{n+1}$ below the tolerance (23, 26), then actually add the terms (27, 30).
- **31** — The sign of the error: one sentence, from Figure 1.
- **32, 34** — Parameter questions; split into cases $p \le 0$ and $p > 0$.
- **36** — Proves the famous value $\ln 2$; worth doing once because the same partial-sum trick recurs.

**Also useful:** 35 shows that condition (i) cannot simply be dropped: the terms go to $0$ and alternate, yet the series diverges. 21–22 make the zigzag of Figure 2 visible for faster-converging series; compare how quickly the swings shrink with Figure 2.
