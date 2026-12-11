# Section 11.7 — Exercises

*Covers p. 722 of the book (PDF p. 750). Full set: Exercises 1–38. Stewart gives a single mixed list with one instruction; the whole point is that nothing tells you which test to use. I preserve his numbering exactly.*

*Legend:*
- `[HINT]` — exercise number boxed in cyan; homework hint available online.
- `[GRAPH]` — small tree icon; graphing calculator or software recommended.
- `[CAS]` — computer algebra system required.

None of the exercises in this section carries a badge.

---

## Test the series for convergence or divergence (Exercises 1–38)

**1–38.** Test the series for convergence or divergence.

**1.** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n + 3^n}$

**2.** $\displaystyle\sum_{n=1}^{\infty} \frac{(2n+1)^n}{n^{2n}}$

**3.** $\displaystyle\sum_{n=1}^{\infty} (-1)^n \frac{n}{n+2}$

**4.** $\displaystyle\sum_{n=1}^{\infty} (-1)^n \frac{n}{n^2+2}$

**5.** $\displaystyle\sum_{n=1}^{\infty} \frac{n^2\, 2^{n-1}}{(-5)^n}$

**6.** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{2n+1}$

**7.** $\displaystyle\sum_{n=2}^{\infty} \frac{1}{n\sqrt{\ln n}}$

**8.** $\displaystyle\sum_{k=1}^{\infty} \frac{2^k\, k!}{(k+2)!}$

**9.** $\displaystyle\sum_{k=1}^{\infty} k^2 e^{-k}$

**10.** $\displaystyle\sum_{n=1}^{\infty} n^2 e^{-n^3}$

**11.** $\displaystyle\sum_{n=2}^{\infty} \frac{(-1)^{n+1}}{n \ln n}$

**12.** $\displaystyle\sum_{n=1}^{\infty} \sin n$

**13.** $\displaystyle\sum_{n=1}^{\infty} \frac{3^n n^2}{n!}$

**14.** $\displaystyle\sum_{n=1}^{\infty} \frac{\sin 2n}{1 + 2^n}$

**15.** $\displaystyle\sum_{n=0}^{\infty} \frac{n!}{2\cdot 5\cdot 8\cdot\cdots\cdot(3n+2)}$

**16.** $\displaystyle\sum_{n=1}^{\infty} \frac{n^2+1}{n^3+1}$

**17.** $\displaystyle\sum_{n=1}^{\infty} (-1)^n\, 2^{1/n}$

**18.** $\displaystyle\sum_{n=2}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n} - 1}$

**19.** $\displaystyle\sum_{n=1}^{\infty} (-1)^n \frac{\ln n}{\sqrt{n}}$

**20.** $\displaystyle\sum_{k=1}^{\infty} \frac{k+5}{5^k}$

**21.** $\displaystyle\sum_{n=1}^{\infty} \frac{(-2)^{2n}}{n^n}$

**22.** $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt{n^2-1}}{n^3 + 2n^2 + 5}$

**23.** $\displaystyle\sum_{n=1}^{\infty} \tan(1/n)$

**24.** $\displaystyle\sum_{n=1}^{\infty} n \sin(1/n)$

**25.** $\displaystyle\sum_{n=1}^{\infty} \frac{n!}{e^{n^2}}$

**26.** $\displaystyle\sum_{n=1}^{\infty} \frac{n^2+1}{5^n}$

**27.** $\displaystyle\sum_{k=1}^{\infty} \frac{k \ln k}{(k+1)^3}$

**28.** $\displaystyle\sum_{n=1}^{\infty} \frac{e^{1/n}}{n^2}$

**29.** $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{\cosh n}$

**30.** $\displaystyle\sum_{j=1}^{\infty} (-1)^j \frac{\sqrt{j}}{j+5}$

**31.** $\displaystyle\sum_{k=1}^{\infty} \frac{5^k}{3^k + 4^k}$

**32.** $\displaystyle\sum_{n=1}^{\infty} \frac{(n!)^n}{n^{4n}}$

**33.** $\displaystyle\sum_{n=1}^{\infty} \frac{\sin(1/n)}{\sqrt{n}}$

**34.** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n + n\cos^2 n}$

**35.** $\displaystyle\sum_{n=1}^{\infty} \left(\frac{n}{n+1}\right)^{n^2}$

**36.** $\displaystyle\sum_{n=2}^{\infty} \frac{1}{(\ln n)^{\ln n}}$

**37.** $\displaystyle\sum_{n=1}^{\infty} \left(\sqrt[n]{2} - 1\right)^n$

**38.** $\displaystyle\sum_{n=1}^{\infty} \left(\sqrt[n]{2} - 1\right)$

---

## Study guide

This set is the exam in miniature: every test from Sections 11.2–11.6 appears, unlabeled. Before computing anything, write down for each series the *form* you see and the test it suggests (as in Table 1 of Unit 1); only then work it out. Doing the classification step for all 38 in one sitting, without solving, is itself excellent practice.

**Must-do list, grouped by the test that wins:**

- **Test for Divergence:** 3, 17, 24 (equal degrees, $2^{1/n} \to 1$, and $n\sin(1/n) \to 1$). Learn to spot these in a second.
- **Comparison / Limit Comparison with a $p$-series:** 6, 16, 22, 23, 28, 33, 34. Exercise 34 needs the bound $n \le n + n\cos^2 n \le 2n$; Exercises 23, 33 and 38 use $\tan x \approx x$, $\sin x \approx x$, $2^{1/n} - 1 \approx (\ln 2)/n$ for small arguments, via the Limit Comparison Test.
- **Comparison with a geometric series:** 1, 14, 31 (31 is a trap: the $5^k$ on top beats $4^k$ below, so the terms blow up).
- **Integral Test:** 7, 9, 10 ($\ln n$ or a function with its derivative present).
- **Alternating Series Test:** 4, 11, 18, 19, 30. In 19 and 30, showing $b_n$ is eventually decreasing takes a derivative.
- **Ratio Test:** 8, 13, 15, 20, 25, 26 (factorials and exponentials). In 15 the product $2\cdot 5\cdots(3n+2)$ gains the factor $3n+5$ at each step.
- **Root Test:** 2, 21, 32, 35, 37 (whole term raised to the $n$th power). Exercise 35 uses $\left(1 + \frac1n\right)^n \to e$.
- **Absolute convergence:** 5 and 29 are best done by testing $\sum |a_n|$ (Ratio Test for 5; compare $1/\cosh n$ with $2/e^n$ for 29).
- **Harder, worth the effort:** 12 ($\sin n \not\to 0$, a subtle Test-for-Divergence argument) and 36 (rewrite $(\ln n)^{\ln n} = n^{\ln \ln n}$ and compare with a $p$-series).
