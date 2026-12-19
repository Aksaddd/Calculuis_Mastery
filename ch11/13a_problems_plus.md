# Chapter 11 — Problems Plus

*Covers pp. 761–763 of the book (PDF pp. 789–791). The Problems Plus set that closes Chapter 11 (Infinite Sequences and Series): Problems 1–24, each stated in full with a short strategy note and no full solution.*

These problems do not belong to any one section. Most of them need two or three ideas from the chapter used together: a Maclaurin series plus a symmetry, a telescoping sum plus a trig identity, a geometric series plus a counting argument. Before you start one, ask yourself three questions. Which known series looks like this? Can the sum be made to telescope? Is there a recursion, and so a geometric series, hiding in the picture? The strategy notes below tell you where to start. They do not finish the problem for you.

---

## Problems 1–7

**1.** If $f(x) = \sin(x^3)$, find $f^{(15)}(0)$.

*Strategy.* Do not differentiate fifteen times. Write the Maclaurin series of $\sin(x^3)$ by substituting $x^3$ into the series for $\sin x$, find the $x^{15}$ term, and compare it with $\dfrac{f^{(15)}(0)}{15!}x^{15}$. Here $f^{(15)}(0)$ is the 15th derivative of $f$ at $0$ and $15!$ is the factorial that appears in the Taylor coefficient $c_n = f^{(n)}(0)/n!$, with $n = 15$.

**2.** A function $f$ is defined by
$$f(x) = \lim_{n \to \infty} \frac{x^{2n} - 1}{x^{2n} + 1}$$
Where is $f$ continuous?

*Strategy.* Fix $x$ first, then let $n \to \infty$. The value of $x^{2n}$ depends on whether $|x| < 1$, $|x| = 1$ or $|x| > 1$, so $f$ turns out to be piecewise constant. Find the value in each case, then look for jumps at $x = \pm 1$.

**3.** (a) Show that $\tan \tfrac12 x = \cot \tfrac12 x - 2\cot x$.

(b) Find the sum of the series
$$\sum_{n=1}^{\infty} \frac{1}{2^n} \tan \frac{x}{2^n}$$

*Strategy.* For (a), write everything in terms of $\tan \tfrac12 x$ using the double-angle formula for $\cot x$. For (b), use (a) with $x$ replaced by $x/2^{n-1}$ and divide by $2^n$. Each term then becomes a difference of consecutive quantities $\frac{1}{2^n}\cot\frac{x}{2^n}$, so the partial sums telescope. To finish you need the limit of $\frac{1}{2^n}\cot\frac{x}{2^n}$ as $n \to \infty$, which is a $\frac{\tan t}{t} \to 1$ limit in disguise.

**4.** Let $\{P_n\}$ be a sequence of points determined as in the figure. Thus $|AP_1| = 1$, $|P_nP_{n+1}| = 2^{n-1}$, and angle $AP_nP_{n+1}$ is a right angle. Find $\lim_{n \to \infty} \angle P_n A P_{n+1}$.

> **Figure for Problem 4 — A right-angled spiral.** A point $A$ and points $P_1, \dots, P_5$. The segment $AP_1$ has length 1. From each $P_n$ a segment of length $2^{n-1}$ (labelled 1, 2, 4, 8) leaves at a right angle to $AP_n$ and ends at $P_{n+1}$, so the path $P_1P_2P_3P_4P_5$ swings counterclockwise around $A$ and gets longer and longer. Thin segments join $A$ to each $P_n$.

```plot
{ "title": "Figure for Problem 4 — right-angled spiral", "width": 460, "height": 360, "xRange": [-8.5, 2.5], "yRange": [-6.5, 3.5], "xStep": 2, "yStep": 2,
  "curves": [
    {"data": [[1,0],[1,1],[-0.414,2.414],[-4.357,1.738],[-7.321,-5.693]], "mode": "line", "color": "#1f6fb2", "width": 2},
    {"data": [[0,0],[1,0]], "mode": "line", "color": "#1f6fb2", "width": 2},
    {"data": [[0,0],[1,1]], "mode": "line", "color": "#999", "width": 1},
    {"data": [[0,0],[-0.414,2.414]], "mode": "line", "color": "#999", "width": 1},
    {"data": [[0,0],[-4.357,1.738]], "mode": "line", "color": "#999", "width": 1},
    {"data": [[0,0],[-7.321,-5.693]], "mode": "line", "color": "#999", "width": 1}
  ],
  "points": [{"x": 0, "y": 0, "label": "A"}, {"x": 1, "y": 0, "label": "P₁"}, {"x": 1, "y": 1, "label": "P₂"},
    {"x": -0.414, "y": 2.414, "label": "P₃"}, {"x": -4.357, "y": 1.738, "label": "P₄"}, {"x": -7.321, "y": -5.693, "label": "P₅"}],
  "annotations": [{"x": 1.3, "y": 0.5, "text": "1"}, {"x": 0.5, "y": 2.0, "text": "2"}, {"x": -2.4, "y": 2.5, "text": "4"}, {"x": -6.4, "y": -1.8, "text": "8"}] }
```

*Strategy.* Each triangle $AP_nP_{n+1}$ has a right angle at $P_n$, so $\tan \angle P_nAP_{n+1} = \dfrac{|P_nP_{n+1}|}{|AP_n|}$. The Pythagorean Theorem gives $|AP_{n+1}|^2 = |AP_n|^2 + 4^{n-1}$, so $|AP_n|^2$ is $1$ plus a finite geometric sum. Find that in closed form, form the ratio, and let $n \to \infty$.

**5.** To construct the **snowflake curve**, start with an equilateral triangle with sides of length 1. Step 1 in the construction is to divide each side into three equal parts, construct an equilateral triangle on the middle part, and then delete the middle part (see the figure). Step 2 is to repeat step 1 for each side of the resulting polygon. This process is repeated at each succeeding step. The snowflake curve is the curve that results from repeating this process indefinitely.

(a) Let $s_n$, $l_n$, and $p_n$ represent the number of sides, the length of a side, and the total length of the $n$th approximating curve (the curve obtained after step $n$ of the construction), respectively. Find formulas for $s_n$, $l_n$, and $p_n$.

(b) Show that $p_n \to \infty$ as $n \to \infty$.

(c) Sum an infinite series to find the area enclosed by the snowflake curve.

*Note:* Parts (b) and (c) show that the snowflake curve is infinitely long but encloses only a finite area.

> **Figure for Problem 5 — The first stages of the snowflake curve.** In the book the four stages are stacked vertically: the starting equilateral triangle, then the curves after steps 1, 2 and 3, labelled 1, 2, 3. Step 1 gives a six-pointed star with 12 sides, and each later step adds smaller points to every side. Here the stages are drawn side by side, left to right.

```plot
{ "title": "Figure for Problem 5 — snowflake stages 0, 1, 2, 3", "width": 640, "height": 230, "xRange": [-0.2, 5.7], "yRange": [-0.45, 1.0], "xStep": 1, "yStep": 0.5,
  "curves": [
    {"data": [[0,0],[0.5,0.866],[1,0],[0,0]], "mode": "line", "color": "#1f6fb2", "width": 1.5},
    {"data": [[1.5,0],[1.667,0.289],[1.5,0.577],[1.833,0.577],[2,0.866],[2.167,0.577],[2.5,0.577],[2.333,0.289],[2.5,0],[2.167,0],[2,-0.289],[1.833,0],[1.5,0]], "mode": "line", "color": "#1f6fb2", "width": 1.5},
    {"data": [[3,0],[3.056,0.096],[3,0.192],[3.111,0.192],[3.167,0.289],[3.111,0.385],[3,0.385],[3.056,0.481],[3,0.577],[3.111,0.577],[3.167,0.674],[3.222,0.577],[3.333,0.577],[3.389,0.674],[3.333,0.77],[3.444,0.77],[3.5,0.866],[3.556,0.77],[3.667,0.77],[3.611,0.674],[3.667,0.577],[3.778,0.577],[3.833,0.674],[3.889,0.577],[4,0.577],[3.944,0.481],[4,0.385],[3.889,0.385],[3.833,0.289],[3.889,0.192],[4,0.192],[3.944,0.096],[4,0],[3.889,0],[3.833,-0.096],[3.778,0],[3.667,0],[3.611,-0.096],[3.667,-0.192],[3.556,-0.192],[3.5,-0.289],[3.444,-0.192],[3.333,-0.192],[3.389,-0.096],[3.333,0],[3.222,0],[3.167,-0.096],[3.111,0],[3,0]], "mode": "line", "color": "#1f6fb2", "width": 1.2},
    {"data": [[4.5,0],[4.519,0.032],[4.5,0.064],[4.537,0.064],[4.556,0.096],[4.537,0.128],[4.5,0.128],[4.519,0.16],[4.5,0.192],[4.537,0.192],[4.556,0.225],[4.574,0.192],[4.611,0.192],[4.63,0.225],[4.611,0.257],[4.648,0.257],[4.667,0.289],[4.648,0.321],[4.611,0.321],[4.63,0.353],[4.611,0.385],[4.574,0.385],[4.556,0.353],[4.537,0.385],[4.5,0.385],[4.519,0.417],[4.5,0.449],[4.537,0.449],[4.556,0.481],[4.537,0.513],[4.5,0.513],[4.519,0.545],[4.5,0.577],[4.537,0.577],[4.556,0.609],[4.574,0.577],[4.611,0.577],[4.63,0.609],[4.611,0.642],[4.648,0.642],[4.667,0.674],[4.685,0.642],[4.722,0.642],[4.704,0.609],[4.722,0.577],[4.759,0.577],[4.778,0.609],[4.796,0.577],[4.833,0.577],[4.852,0.609],[4.833,0.642],[4.87,0.642],[4.889,0.674],[4.87,0.706],[4.833,0.706],[4.852,0.738],[4.833,0.77],[4.87,0.77],[4.889,0.802],[4.907,0.77],[4.944,0.77],[4.963,0.802],[4.944,0.834],[4.981,0.834],[5,0.866],[5.019,0.834],[5.056,0.834],[5.037,0.802],[5.056,0.77],[5.093,0.77],[5.111,0.802],[5.13,0.77],[5.167,0.77],[5.148,0.738],[5.167,0.706],[5.13,0.706],[5.111,0.674],[5.13,0.642],[5.167,0.642],[5.148,0.609],[5.167,0.577],[5.204,0.577],[5.222,0.609],[5.241,0.577],[5.278,0.577],[5.296,0.609],[5.278,0.642],[5.315,0.642],[5.333,0.674],[5.352,0.642],[5.389,0.642],[5.37,0.609],[5.389,0.577],[5.426,0.577],[5.444,0.609],[5.463,0.577],[5.5,0.577],[5.481,0.545],[5.5,0.513],[5.463,0.513],[5.444,0.481],[5.463,0.449],[5.5,0.449],[5.481,0.417],[5.5,0.385],[5.463,0.385],[5.444,0.353],[5.426,0.385],[5.389,0.385],[5.37,0.353],[5.389,0.321],[5.352,0.321],[5.333,0.289],[5.352,0.257],[5.389,0.257],[5.37,0.225],[5.389,0.192],[5.426,0.192],[5.444,0.225],[5.463,0.192],[5.5,0.192],[5.481,0.16],[5.5,0.128],[5.463,0.128],[5.444,0.096],[5.463,0.064],[5.5,0.064],[5.481,0.032],[5.5,0],[5.463,0],[5.444,-0.032],[5.426,0],[5.389,0],[5.37,-0.032],[5.389,-0.064],[5.352,-0.064],[5.333,-0.096],[5.315,-0.064],[5.278,-0.064],[5.296,-0.032],[5.278,0],[5.241,0],[5.222,-0.032],[5.204,0],[5.167,0],[5.148,-0.032],[5.167,-0.064],[5.13,-0.064],[5.111,-0.096],[5.13,-0.128],[5.167,-0.128],[5.148,-0.16],[5.167,-0.192],[5.13,-0.192],[5.111,-0.225],[5.093,-0.192],[5.056,-0.192],[5.037,-0.225],[5.056,-0.257],[5.019,-0.257],[5,-0.289],[4.981,-0.257],[4.944,-0.257],[4.963,-0.225],[4.944,-0.192],[4.907,-0.192],[4.889,-0.225],[4.87,-0.192],[4.833,-0.192],[4.852,-0.16],[4.833,-0.128],[4.87,-0.128],[4.889,-0.096],[4.87,-0.064],[4.833,-0.064],[4.852,-0.032],[4.833,0],[4.796,0],[4.778,-0.032],[4.759,0],[4.722,0],[4.704,-0.032],[4.722,-0.064],[4.685,-0.064],[4.667,-0.096],[4.648,-0.064],[4.611,-0.064],[4.63,-0.032],[4.611,0],[4.574,0],[4.556,-0.032],[4.537,0],[4.5,0]], "mode": "line", "color": "#1f6fb2", "width": 1}
  ],
  "annotations": [{"x": 0.5, "y": -0.35, "text": "start"}, {"x": 2.0, "y": -0.4, "text": "1"}, {"x": 3.5, "y": -0.4, "text": "2"}, {"x": 5.0, "y": -0.4, "text": "3"}] }
```

*Strategy.* (a) Each step turns one side into four sides, each a third as long. That gives two geometric sequences, $s_n = 3\cdot 4^n$ and $l_n = 3^{-n}$, and $p_n = s_n l_n$. (b) follows because the ratio $4/3$ is larger than 1. (c) Step $n$ adds $s_{n-1}$ new small triangles, each of side $l_n$, and an equilateral triangle of side $l$ has area $\frac{\sqrt3}{4}l^2$. Add these areas to the area of the first triangle: the result is a geometric series with ratio $4/9$.

**6.** Find the sum of the series
$$1 + \frac12 + \frac13 + \frac14 + \frac16 + \frac18 + \frac19 + \frac1{12} + \cdots$$
where the terms are the reciprocals of the positive integers whose only prime factors are 2s and 3s.

*Strategy.* Every such integer can be written in exactly one way as $2^i3^j$ with $i, j \ge 0$. All the terms are positive, so you may rearrange them. The sum then factors as a product of two geometric series, $\left(\sum 2^{-i}\right)\left(\sum 3^{-j}\right)$.

**7.** (a) Show that for $xy \ne -1$,
$$\arctan x - \arctan y = \arctan \frac{x - y}{1 + xy}$$
if the left side lies between $-\pi/2$ and $\pi/2$.

(b) Show that
$$\arctan \tfrac{120}{119} - \arctan \tfrac{1}{239} = \frac{\pi}{4}$$

(c) Deduce the following formula of John Machin (1680–1751):
$$4\arctan \tfrac15 - \arctan \tfrac{1}{239} = \frac{\pi}{4}$$

(d) Use the Maclaurin series for arctan to show that
$$0.197395560 < \arctan \tfrac15 < 0.197395562$$

(e) Show that
$$0.004184075 < \arctan \tfrac{1}{239} < 0.004184077$$

(f) Deduce that, correct to seven decimal places,
$$\pi \approx 3.1415927$$

Stewart adds that Machin used this method in 1706 to compute $\pi$ to 100 decimal places, and that computers have since pushed the computation of $\pi$ to more than a trillion decimal places (Yasumasa Kanada, University of Tokyo).

*Strategy.* (a) Take the tangent of both sides and use the subtraction formula for $\tan(\alpha - \beta)$. (b) is (a) with $x = \frac{120}{119}$ and $y = \frac{1}{239}$. (c) Apply (a) twice, in the form $\arctan u + \arctan v = \arctan \frac{u+v}{1-uv}$, to get $2\arctan\frac15$ and then $4\arctan\frac15 = \arctan\frac{120}{119}$. (d), (e) The arctan series is alternating at $x = \frac15$ and at $x = \frac1{239}$, so the Alternating Series Estimation Theorem tells you how many terms you need for the stated bounds. (f) Combine the bounds with (c) and multiply by 4.

---

## Problems 8–15

**8.** (a) Prove a formula similar to the one in Problem 7(a) but involving arccot instead of arctan.

(b) Find the sum of the series
$$\sum_{n=0}^{\infty} \operatorname{arccot}(n^2 + n + 1)$$

*Strategy.* (a) Use $\cot(\alpha - \beta) = \dfrac{\cot\alpha\cot\beta + 1}{\cot\beta - \cot\alpha}$. (b) Write $n^2 + n + 1 = \dfrac{n(n+1) + 1}{(n+1) - n}$. This is exactly the form in (a), so each term is $\operatorname{arccot} n - \operatorname{arccot}(n+1)$ and the series telescopes. Watch the $n = 0$ term: $\operatorname{arccot} 0 = \pi/2$.

**9.** Find the interval of convergence of $\sum_{n=1}^{\infty} n^3x^n$ and find its sum.

*Strategy.* The Ratio Test gives radius 1, and at both endpoints the terms do not go to 0. For the sum, start from $\sum x^n = \frac{1}{1-x}$ and apply the operator "differentiate, then multiply by $x$" three times. Each application turns $\sum n^k x^n$ into $\sum n^{k+1}x^n$.

**10.** If $a_0 + a_1 + a_2 + \cdots + a_k = 0$, show that
$$\lim_{n \to \infty} \left(a_0\sqrt{n} + a_1\sqrt{n+1} + a_2\sqrt{n+2} + \cdots + a_k\sqrt{n+k}\right) = 0$$
If you don't see how to prove this, try the problem-solving strategy of *using analogy* (see page 76). Try the special cases $k = 1$ and $k = 2$ first. If you can see how to prove the assertion for these cases, then you will probably see how to prove it in general.

*Strategy.* For $k = 1$ you have $a_1 = -a_0$, and the expression is $a_1(\sqrt{n+1} - \sqrt n)$. Multiply by the conjugate to see that it tends to 0. In general, use the hypothesis to replace $a_0$ by $-(a_1 + \cdots + a_k)$ and regroup as $\sum_{i=1}^{k} a_i(\sqrt{n+i} - \sqrt n)$. That is a fixed, finite number of terms, and each one tends to 0.

**11.** Find the sum of the series $\displaystyle\sum_{n=2}^{\infty} \ln\left(1 - \frac{1}{n^2}\right)$.

*Strategy.* Factor $1 - \frac{1}{n^2} = \frac{(n-1)(n+1)}{n \cdot n}$. The log of the $N$th partial sum is then the log of a telescoping *product*. Write out the product up to $N$, cancel, and let $N \to \infty$.

**12.** Suppose you have a large supply of books, all the same size, and you stack them at the edge of a table, with each book extending farther beyond the edge of the table than the one beneath it. Show that it is possible to do this so that the top book extends entirely beyond the table. In fact, show that the top book can extend any distance at all beyond the edge of the table if the stack is high enough. Use the following method of stacking: The top book extends half its length beyond the second book. The second book extends a quarter of its length beyond the third. The third extends one-sixth of its length beyond the fourth, and so on. (Try it yourself with a deck of cards.) Consider centers of mass.

> **Figure for Problem 12 — A leaning stack of books.** Four books of length 1 lie on the edge of a table. Going down the stack, each book overhangs the one below it by $\frac12$, $\frac14$, $\frac16$ and $\frac18$ (the bottom book overhangs the table edge by $\frac18$). These offsets are marked along the bottom. The top book sticks out farthest to the right.

```plot
{ "title": "Figure for Problem 12 — overhangs 1/2, 1/4, 1/6, 1/8", "width": 480, "height": 260, "xRange": [-1.6, 1.4], "yRange": [-0.9, 1.0], "xStep": 0.5, "yStep": 0.5,
  "fills": [
    {"polygon": [[-1.5,-0.8],[0,-0.8],[0,0],[-1.5,0]], "color": "#8a6d3b", "opacity": 0.35},
    {"polygon": [[-0.875,0],[0.125,0],[0.125,0.2],[-0.875,0.2]], "color": "#1f6fb2", "opacity": 0.3},
    {"polygon": [[-0.708,0.2],[0.292,0.2],[0.292,0.4],[-0.708,0.4]], "color": "#1f6fb2", "opacity": 0.3},
    {"polygon": [[-0.458,0.4],[0.542,0.4],[0.542,0.6],[-0.458,0.6]], "color": "#1f6fb2", "opacity": 0.3},
    {"polygon": [[0.042,0.6],[1.042,0.6],[1.042,0.8],[0.042,0.8]], "color": "#1f6fb2", "opacity": 0.3}
  ],
  "lines": [{"type": "vertical", "x": 0, "color": "#888", "dash": "4 4"}],
  "annotations": [{"x": 0.06, "y": -0.1, "text": "1/8"}, {"x": 0.2, "y": 0.12, "text": "1/6"}, {"x": 0.42, "y": 0.32, "text": "1/4"}, {"x": 0.8, "y": 0.52, "text": "1/2"}, {"x": -0.75, "y": -0.4, "text": "table"}] }
```

*Strategy.* Work from the top down. The center of mass of the top $k$ books must lie over the edge of the $(k+1)$st book (or of the table). Check that the offsets $\frac{1}{2k}$ do exactly this. The total overhang of $n$ books is then $\frac12\left(1 + \frac12 + \cdots + \frac1n\right)$, half a partial sum of the harmonic series. That diverges, so it eventually passes any given distance. (It already passes 1, the length of a book, at $n = 4$.)

**13.** If the curve $y = e^{-x/10}\sin x$, $x \ge 0$, is rotated about the $x$-axis, the resulting solid looks like an infinite decreasing string of beads.

(a) Find the exact volume of the $n$th bead. (Use either a table of integrals or a computer algebra system.)

(b) Find the total volume of the beads.

> **The curve of Problem 13 (not a book figure).** Its arches between consecutive zeros $(n-1)\pi$ and $n\pi$ are the profiles of the beads. The shaded arch generates the third bead.

```plot
{ "title": "y = e^(−x/10) sin x, x ≥ 0", "width": 520, "height": 260, "xRange": [0, 19], "yRange": [-1, 1], "xStep": 3.1416, "yStep": 0.5,
  "curves": [{"fn": "exp(-x/10)*sin(x)", "color": "#24603a"}, {"fn": "-exp(-x/10)*abs(sin(x))", "color": "#24603a", "width": 1}],
  "fills": [{"fn": "exp(-x/10)*sin(x)", "domain": [6.2832, 9.4248]}] }
```

*Strategy.* The disk method gives $V_n = \pi\int_{(n-1)\pi}^{n\pi} e^{-x/5}\sin^2 x\,dx$. After you evaluate it, notice that $V_{n+1} = e^{-\pi/5}V_n$: shifting $x$ by $\pi$ leaves $\sin^2 x$ unchanged and multiplies $e^{-x/5}$ by $e^{-\pi/5}$. So (b) is a geometric series with ratio $e^{-\pi/5}$. Equivalently, it is the improper integral $\pi\int_0^\infty e^{-x/5}\sin^2 x\,dx$.

**14.** If $p > 1$, evaluate the expression
$$\frac{1 + \dfrac{1}{2^p} + \dfrac{1}{3^p} + \dfrac{1}{4^p} + \cdots}{1 - \dfrac{1}{2^p} + \dfrac{1}{3^p} - \dfrac{1}{4^p} + \cdots}$$

*Strategy.* Let $S$ be the numerator. Its even terms add up to $\frac{1}{2^p}S$. The denominator is $S$ minus twice the even terms, that is, $S\left(1 - 2^{1-p}\right)$. Both series converge absolutely because $p > 1$, so this regrouping is legal.

**15.** Suppose that circles of equal diameter are packed tightly in $n$ rows inside an equilateral triangle. (The figure illustrates the case $n = 4$.) If $A$ is the area of the triangle and $A_n$ is the total area occupied by the $n$ rows of circles, show that
$$\lim_{n \to \infty} \frac{A_n}{A} = \frac{\pi}{2\sqrt3}$$

> **Figure for Problem 15 — Circles packed in a triangle, $n = 4$.** An equilateral triangle holds 10 equal circles in rows of 4, 3, 2, 1 from the bottom. Neighbouring circles touch each other, and the circles on the outside touch the sides of the triangle.

```plot
{ "title": "Figure for Problem 15 — n = 4 rows", "width": 400, "height": 360, "xRange": [-0.5, 10], "yRange": [-0.5, 8.7], "xStep": 2, "yStep": 2,
  "curves": [
    {"data": [[0,0],[9.464,0],[4.732,8.196],[0,0]], "mode": "line", "color": "#1f6fb2", "width": 2},
    {"param": {"x": "1.732 + cos(t)", "y": "1.000 + sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 1.2},
    {"param": {"x": "3.732 + cos(t)", "y": "1.000 + sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 1.2},
    {"param": {"x": "5.732 + cos(t)", "y": "1.000 + sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 1.2},
    {"param": {"x": "7.732 + cos(t)", "y": "1.000 + sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 1.2},
    {"param": {"x": "2.732 + cos(t)", "y": "2.732 + sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 1.2},
    {"param": {"x": "4.732 + cos(t)", "y": "2.732 + sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 1.2},
    {"param": {"x": "6.732 + cos(t)", "y": "2.732 + sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 1.2},
    {"param": {"x": "3.732 + cos(t)", "y": "4.464 + sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 1.2},
    {"param": {"x": "5.732 + cos(t)", "y": "4.464 + sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 1.2},
    {"param": {"x": "4.732 + cos(t)", "y": "6.196 + sin(t)"}, "t": [0, 6.2832], "color": "#1f6fb2", "width": 1.2}
  ] }
```

*Strategy.* Take circles of radius $r$. Fitting $n$ circles along the base forces the side of the triangle to be $2r(n - 1) + 2\sqrt3\,r$. There are $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$ circles, so $A_n = \frac{n(n+1)}{2}\pi r^2$ and $A = \frac{\sqrt3}{4}\left(2r(n-1+\sqrt3)\right)^2$. The ratio is a rational function of $n$, and you take its limit from the leading terms. The answer $\pi/(2\sqrt3) \approx 0.907$ is the density of the hexagonal circle packing.

---

## Problems 16–24

**16.** A sequence $\{a_n\}$ is defined recursively by the equations
$$a_0 = a_1 = 1 \qquad n(n-1)a_n = (n-1)(n-2)a_{n-1} - (n-3)a_{n-2}$$
Find the sum of the series $\sum_{n=0}^{\infty} a_n$.

*Strategy.* Compute $a_2, a_3, a_4, \dots$ from the recursion and guess the pattern. The values suggest $a_n = 1/n!$ for $n \ge 2$, or something very close to it. Prove your guess by induction, then compare with $\sum x^n/n!$ at $x = 1$. Another way in: let $f(x) = \sum a_nx^n$, turn the recursion into a differential equation for $f$, and evaluate $f(1)$.

**17.** Taking the value of $x^x$ at 0 to be 1 and integrating a series term by term, show that
$$\int_0^1 x^x\,dx = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^n}$$

*Strategy.* Write $x^x = e^{x\ln x} = \sum_{k=0}^\infty \dfrac{(x\ln x)^k}{k!}$. Then evaluate $\int_0^1 x^k(\ln x)^k\,dx$. The substitution $x = e^{-t}$ (or repeated integration by parts) turns it into a Gamma-type integral equal to $\dfrac{(-1)^k k!}{(k+1)^{k+1}}$. Re-index with $n = k + 1$. This is the "sophomore's dream" identity.

**18.** Starting with the vertices $P_1(0, 1)$, $P_2(1, 1)$, $P_3(1, 0)$, $P_4(0, 0)$ of a square, we construct further points as shown in the figure: $P_5$ is the midpoint of $P_1P_2$, $P_6$ is the midpoint of $P_2P_3$, $P_7$ is the midpoint of $P_3P_4$, and so on. The polygonal spiral path $P_1P_2P_3P_4P_5P_6P_7\ldots$ approaches a point $P$ inside the square.

(a) If the coordinates of $P_n$ are $(x_n, y_n)$, show that $\frac12 x_n + x_{n+1} + x_{n+2} + x_{n+3} = 2$ and find a similar equation for the $y$-coordinates.

(b) Find the coordinates of $P$.

> **Figure for Problem 18 — A spiral of midpoints.** The unit square with $P_1$ top left, $P_2$ top right, $P_3$ bottom right, $P_4$ bottom left. Each new point $P_{n+4}$ is the midpoint of $P_nP_{n+1}$. The polygonal path $P_1P_2P_3\ldots$ winds clockwise inward toward a limit point $P$ inside the square. The labels $P_1$ to $P_{10}$ are shown.

```plot
{ "title": "Figure for Problem 18 — midpoint spiral", "width": 380, "height": 380, "xRange": [-0.1, 1.15], "yRange": [-0.1, 1.15], "xStep": 0.25, "yStep": 0.25,
  "curves": [{"data": [[0,1],[1,1],[1,0],[0,0],[0.5,1],[1,0.5],[0.5,0],[0.25,0.5],[0.75,0.75],[0.75,0.25],[0.375,0.25],[0.5,0.625],[0.75,0.5],[0.563,0.25],[0.438,0.438],[0.625,0.563],[0.656,0.375],[0.5,0.344],[0.531,0.5],[0.641,0.469],[0.578,0.359],[0.516,0.422],[0.586,0.484],[0.609,0.414],[0.547,0.391],[0.551,0.453],[0.598,0.449],[0.578,0.402],[0.549,0.422],[0.574,0.451]], "mode": "line", "color": "#1f6fb2", "width": 1.5}],
  "points": [{"x": 0, "y": 1, "label": "P₁"}, {"x": 1, "y": 1, "label": "P₂"}, {"x": 1, "y": 0, "label": "P₃"}, {"x": 0, "y": 0, "label": "P₄"},
    {"x": 0.5, "y": 1, "label": "P₅"}, {"x": 1, "y": 0.5, "label": "P₆"}, {"x": 0.5, "y": 0, "label": "P₇"}, {"x": 0.25, "y": 0.5, "label": "P₈"},
    {"x": 0.75, "y": 0.75, "label": "P₉"}, {"x": 0.75, "y": 0.25, "label": "P₁₀"}] }
```

*Strategy.* (a) The recursion $x_{n+4} = \frac12(x_n + x_{n+1})$ gives $\frac12x_{n+1} + x_{n+2} + x_{n+3} + x_{n+4} = \frac12x_n + x_{n+1} + x_{n+2} + x_{n+3}$. So the quantity is the same for every $n$, and you find its value from $n = 1$. Do the same for $y$. (b) Let $n \to \infty$ in the invariant, using $x_n \to x$ and $y_n \to y$: you get $\frac72 x = 2$, and similarly for $y$.

**19.** If $f(x) = \sum_{m=0}^{\infty} c_mx^m$ has positive radius of convergence and $e^{f(x)} = \sum_{n=0}^{\infty} d_nx^n$, show that
$$nd_n = \sum_{i=1}^{n} ic_id_{n-i} \qquad n \ge 1$$

*Strategy.* Let $g(x) = e^{f(x)}$ and differentiate: $g'(x) = f'(x)g(x)$. Write both sides as power series, using the Cauchy product on the right, and compare the coefficients of $x^{n-1}$.

**20.** Right-angled triangles are constructed as in the figure. Each triangle has height 1 and its base is the hypotenuse of the preceding triangle. Show that this sequence of triangles makes indefinitely many turns around $P$ by showing that $\sum \theta_n$ is a divergent series.

> **Figure for Problem 20 — The spiral of Theodorus.** All triangles share the vertex $P$. The first has base 1 and height 1. Each later triangle uses the previous hypotenuse as its base and has a side of length 1 at a right angle to it, so the triangles wind counterclockwise around $P$. The angles at $P$ are $\theta_1, \theta_2, \theta_3, \dots$, and the outer sides are all labelled 1.

```plot
{ "title": "Figure for Problem 20 — triangles of height 1 around P", "width": 420, "height": 380, "xRange": [-3, 1.5], "yRange": [-2.3, 2.2], "xStep": 1, "yStep": 1,
  "curves": [
    {"data": [[0,0],[1,0],[1,1],[0.293,1.707],[-0.693,1.876],[-1.631,1.53],[-2.315,0.801],[-2.642,-0.145],[-2.587,-1.143],[-2.183,-2.058]], "mode": "line", "color": "#c2185b", "width": 2},
    {"data": [[0,0],[1,1]], "mode": "line", "color": "#c2185b", "width": 1},
    {"data": [[0,0],[0.293,1.707]], "mode": "line", "color": "#c2185b", "width": 1},
    {"data": [[0,0],[-0.693,1.876]], "mode": "line", "color": "#c2185b", "width": 1},
    {"data": [[0,0],[-1.631,1.53]], "mode": "line", "color": "#c2185b", "width": 1},
    {"data": [[0,0],[-2.315,0.801]], "mode": "line", "color": "#c2185b", "width": 1},
    {"data": [[0,0],[-2.642,-0.145]], "mode": "line", "color": "#c2185b", "width": 1},
    {"data": [[0,0],[-2.587,-1.143]], "mode": "line", "color": "#c2185b", "width": 1},
    {"data": [[0,0],[-2.183,-2.058]], "mode": "line", "color": "#c2185b", "width": 1}
  ],
  "points": [{"x": 0, "y": 0, "label": "P"}],
  "annotations": [{"x": 0.5, "y": -0.15, "text": "1"}, {"x": 1.12, "y": 0.5, "text": "1"}, {"x": 0.75, "y": 1.45, "text": "1"}, {"x": -0.2, "y": 1.98, "text": "1"},
    {"x": 0.45, "y": 0.18, "text": "θ₁"}, {"x": 0.3, "y": 0.55, "text": "θ₂"}, {"x": -0.02, "y": 0.62, "text": "θ₃"}] }
```

*Strategy.* The $n$th triangle has legs $\sqrt n$ (the base) and $1$, so $\theta_n = \arctan\dfrac{1}{\sqrt n}$. Use the Limit Comparison Test with $\sum \dfrac{1}{\sqrt n}$, which is a divergent $p$-series with $p = \frac12$. The key limit is $\lim_{t \to 0}\frac{\arctan t}{t} = 1$. Divergence of $\sum\theta_n$ means the total angle swept out has no bound, so the triangles go round $P$ again and again.

**21.** Consider the series whose terms are the reciprocals of the positive integers that can be written in base 10 notation without using the digit 0. Show that this series is convergent and the sum is less than 90.

*Strategy.* Group the terms by number of digits. There are $9^k$ zero-free integers with $k$ digits, and each is at least $10^{k-1}$. So the $k$-digit block adds up to less than $9^k/10^{k-1} = 9\left(\frac{9}{10}\right)^{k-1}$. Adding over $k \ge 1$ gives a geometric series whose sum is exactly 90, and the inequality is strict.

**22.** (a) Show that the Maclaurin series of the function
$$f(x) = \frac{x}{1 - x - x^2} \qquad \text{is} \qquad \sum_{n=1}^{\infty} f_nx^n$$
where $f_n$ is the $n$th Fibonacci number, that is, $f_1 = 1$, $f_2 = 1$, and $f_n = f_{n-1} + f_{n-2}$ for $n \ge 3$. [*Hint:* Write $x/(1 - x - x^2) = c_0 + c_1x + c_2x^2 + \ldots$ and multiply both sides of this equation by $1 - x - x^2$.]

(b) By writing $f(x)$ as a sum of partial fractions and thereby obtaining the Maclaurin series in a different way, find an explicit formula for the $n$th Fibonacci number.

*Strategy.* (a) Follow the hint and compare the coefficients of each power of $x$. You get $c_0 = 0$, $c_1 = 1$ and $c_n - c_{n-1} - c_{n-2} = 0$, which is the Fibonacci recursion. (b) Factor $1 - x - x^2 = (1 - \alpha x)(1 - \beta x)$ with $\alpha, \beta = \frac{1 \pm \sqrt5}{2}$. Split into partial fractions, expand each piece as a geometric series, and match coefficients. The result is Binet's formula $f_n = \dfrac{\alpha^n - \beta^n}{\sqrt5}$, where $\alpha$ is the golden ratio.

**23.** Let
$$u = 1 + \frac{x^3}{3!} + \frac{x^6}{6!} + \frac{x^9}{9!} + \cdots$$
$$v = x + \frac{x^4}{4!} + \frac{x^7}{7!} + \frac{x^{10}}{10!} + \cdots$$
$$w = \frac{x^2}{2!} + \frac{x^5}{5!} + \frac{x^8}{8!} + \cdots$$
Show that $u^3 + v^3 + w^3 - 3uvw = 1$.

*Strategy.* Differentiate term by term: $u' = w$, $v' = u$ and $w' = v$. Let $F = u^3 + v^3 + w^3 - 3uvw$ and compute $F'$ with these relations. Everything cancels, so $F$ is constant, and $F(0) = 1$.

**24.** Prove that if $n > 1$, the $n$th partial sum of the harmonic series is not an integer.

*Hint:* Let $2^k$ be the largest power of 2 that is less than or equal to $n$ and let $M$ be the product of all odd integers that are less than or equal to $n$. Suppose that $s_n = m$, an integer. Then $M2^ks_n = M2^km$. The right side of this equation is even. Prove that the left side is odd by showing that each of its terms is an even integer, except for the last one.

*Strategy.* Look at $\dfrac{M2^k}{j}$ for each $j \le n$. If $j \ne 2^k$, then $j$ has fewer than $k$ factors of 2, because no other $j \le n$ is divisible by $2^k$. Its odd part divides $M$, so $\dfrac{M2^k}{j}$ is an even integer. For $j = 2^k$ the term is $M$, which is odd. An odd number cannot equal the even number $M2^km$.

---

## Study guide

- **Must-do:** 1 (series give derivatives for free), 3 and 8 (telescoping through an identity), 5 (geometric series in geometry), 12 (the harmonic series in physical form), 20 and 21 (comparison arguments), 22 (generating functions).
- **Next tier:** 9 and 17 (manipulating series term by term), 14 and 6 (rearranging absolutely convergent series), 18 (finding an invariant in a recursion).
- **Challenge:** 7 (Machin's formula from start to finish), 19, 23, 24.

---

*End of the Chapter 11 Problems Plus unit. Chapter 12 begins with vectors and the geometry of space.*
