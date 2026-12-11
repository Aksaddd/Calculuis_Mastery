# Section 6.5 — Average Value of a Function

*Covers pp. 442–444 of the book (PDF pp. 470–472). This unit builds the average value of a function out of Riemann sums, states the Mean Value Theorem for Integrals with its geometric meaning, and works through Examples 1–3.*

---

## From averaging finitely many numbers to averaging a function

You already know how to average a finite list $y_1, y_2, \dots, y_n$: add them and divide by how many there are,

$$y_{\text{ave}} = \frac{y_1 + y_2 + \cdots + y_n}{n}.$$

Here $y_1, \dots, y_n$ are the numbers being averaged and $n$ is how many of them there are.

The trouble begins when the "list" is infinite. Stewart's motivating question: what is the average temperature over a day, when the temperature $T(t)$ has a value at every one of the infinitely many instants $t$ in $[0, 24]$? Figure 1 shows a typical daily temperature curve together with a guessed average level $T_{\text{ave}}$.

> **Figure 1 — A daily temperature curve and its average.** Axes $t$ (hours, 0 to 24, ticks at 6, 12, 18, 24) and $T$ (°C, ticks at 5, 10, 15). The curve starts a little above 0 at midnight, sags to its minimum in the early morning, climbs to a peak in mid-afternoon and falls again toward midnight. A horizontal line labelled $T_{\text{ave}}$ marks a guess at the average temperature; the curve crosses it twice, once just before noon and once just before midnight. (The plot below uses a smooth model of the same shape.)

```plot
{ "title": "Figure 1 — T(t) and the average T_ave", "width": 480, "height": 300,
  "xRange": [0, 25], "yRange": [-3, 17], "xStep": 6, "yStep": 5, "xLabel": "t", "yLabel": "T",
  "curves": [{"fn": "6 + 8*sin(2*PI*(x - 11)/24)", "domain": [0, 24], "color": "#1f6fb2", "label": "T(t)"}],
  "lines": [{"type": "horizontal", "y": 6, "color": "#c0306a", "dash": "5 4"}],
  "annotations": [{"x": 24.2, "y": 7.2, "text": "T_ave", "color": "#c0306a"}],
  "points": [{"x": 11, "y": 6, "style": "filled"}, {"x": 23, "y": 6, "style": "filled"}] }
```

The idea is to reduce the infinite problem to finite ones and then take a limit, exactly the strategy that produced the definite integral in Chapter 5.

Take $y = f(x)$ on $a \le x \le b$. Cut $[a, b]$ into $n$ subintervals of equal width

$$\Delta x = \frac{b - a}{n},$$

where $a, b$ are the endpoints of the interval, $n$ is the number of pieces, and $\Delta x$ is the width of each piece. In each subinterval pick a sample point $x_i^*$ (the $i$-th sample point, $i = 1, \dots, n$) and average the $n$ sampled values:

$$\frac{f(x_1^*) + \cdots + f(x_n^*)}{n}.$$

With temperature and $n = 24$, this is literally "read the thermometer once an hour and average the readings."

Now the key algebraic trick. Since $\Delta x = (b-a)/n$, we have $n = (b - a)/\Delta x$, so dividing by $n$ is the same as multiplying by $\Delta x/(b-a)$:

$$\frac{f(x_1^*) + \cdots + f(x_n^*)}{\dfrac{b-a}{\Delta x}} = \frac{1}{b-a}\big[f(x_1^*)\,\Delta x + \cdots + f(x_n^*)\,\Delta x\big] = \frac{1}{b-a}\sum_{i=1}^{n} f(x_i^*)\,\Delta x.$$

Look at what appeared: a Riemann sum, divided by the length $b - a$. Taking more and more readings (every minute, every second) means letting $n \to \infty$, and by the definition of the definite integral,

$$\lim_{n \to \infty} \frac{1}{b-a}\sum_{i=1}^{n} f(x_i^*)\,\Delta x = \frac{1}{b-a}\int_a^b f(x)\,dx.$$

That limit is what we *define* to be the average.

> **Definition (average value of a function).** The average value of $f$ on the interval $[a, b]$ is
> $$f_{\text{ave}} = \frac{1}{b-a}\int_a^b f(x)\,dx$$
> where $f$ is the function being averaged, $a$ and $b$ are the endpoints of the interval, $b - a$ is its length, and $\int_a^b f(x)\,dx$ is the definite integral of $f$ over it.

> **Note (margin).** For a positive function the definition reads
> $$\frac{\text{area}}{\text{width}} = \text{average height},$$
> where "area" is the area under the graph of $f$ over $[a,b]$ and "width" is $b - a$.

**How to think about it.** The integral is a "total" (total area, total distance, total heat-degree-hours), and dividing by the length of the interval spreads that total evenly. This is the continuous version of "sum divided by count", and it is the same formula you will meet again as:

- the **expected value** of a random variable uniformly distributed on $[a,b]$: $E[g(X)] = \frac{1}{b-a}\int_a^b g(x)\,dx$, since the uniform density is $1/(b-a)$ (Section 8.5 generalises this to any density);
- the **time-average** of a rate in finance (average interest rate, average price over a period, the averaging in Asian options);
- the **mean value** of a signal over one period in physics and engineering.

A common trap: forgetting the factor $\frac{1}{b-a}$ and reporting the integral itself. The integral is a total, not an average. A quick sanity check is that $f_{\text{ave}}$ must lie between the minimum and maximum of $f$ on $[a,b]$.

### Example 1 — Average of a parabola

Find the average value of the function $f(x) = 1 + x^2$ on the interval $[-1, 2]$.

*Solution.* Here $a = -1$ and $b = 2$, so $b - a = 3$. Then

$$f_{\text{ave}} = \frac{1}{b-a}\int_a^b f(x)\,dx = \frac{1}{2-(-1)}\int_{-1}^{2}(1 + x^2)\,dx = \frac{1}{3}\left[x + \frac{x^3}{3}\right]_{-1}^{2}.$$

Evaluate the antiderivative at the endpoints: at $x = 2$ it is $2 + \frac{8}{3} = \frac{14}{3}$; at $x = -1$ it is $-1 - \frac{1}{3} = -\frac{4}{3}$. The difference is $\frac{14}{3} + \frac{4}{3} = 6$, so

$$f_{\text{ave}} = \frac{1}{3}\cdot 6 = 2.$$

Sanity check: on $[-1, 2]$ the function ranges from $f(0) = 1$ to $f(2) = 5$, and 2 sits inside that range.

## The Mean Value Theorem for Integrals

Back to temperature: is there a moment when the actual temperature equals the day's average? In Figure 1 there are two such moments, one just before noon and one just before midnight. In general we ask whether some $c$ satisfies $f(c) = f_{\text{ave}}$. For continuous functions the answer is always yes.

> **Theorem (The Mean Value Theorem for Integrals).** If $f$ is continuous on $[a, b]$, then there exists a number $c$ in $[a, b]$ such that
> $$f(c) = f_{\text{ave}} = \frac{1}{b-a}\int_a^b f(x)\,dx,$$
> that is,
> $$\int_a^b f(x)\,dx = f(c)\,(b - a).$$
> Here $f$ is the continuous function, $[a,b]$ the interval, $c$ a point of the interval at which $f$ attains its average value, and $b - a$ the interval's length.

Stewart notes that this follows from the Mean Value Theorem for derivatives together with the Fundamental Theorem of Calculus; the proof is Exercise 23. The idea in one line: $F(x) = \int_a^x f(t)\,dt$ is differentiable with $F' = f$, and the ordinary MVT applied to $F$ on $[a,b]$ produces a $c$ with $F'(c) = \frac{F(b) - F(a)}{b - a}$, which is exactly the statement above. So the two "mean value theorems" are really one theorem seen from two sides: the average *rate of change* of $F$ equals the average *value* of its derivative $f$.

Why continuity matters: a step function that jumps from 0 to 1 at the midpoint of $[0, 2]$ has average $\frac12$ but never takes the value $\frac12$. Continuity (through the Intermediate Value Theorem) is what guarantees the average is actually hit.

**Geometric meaning.** For positive $f$, there is a height $f(c)$ such that the rectangle with base $[a, b]$ and height $f(c)$ has exactly the same area as the region under the graph of $f$ from $a$ to $b$. Stewart's margin image: slice off the top of a two-dimensional mountain at the right height and pour it into the valleys, and the mountaintop becomes perfectly flat.

> **Figure 2 — The rectangle of equal area.** A positive curve $y = f(x)$ over $[a, b]$ with the region beneath it shaded. A rectangle of height $f(c) = f_{\text{ave}}$ sits on $[a, b]$; the hump of the curve above the rectangle exactly fills the dips of the curve below the rectangle's top edge. The point $c$ where the curve crosses the rectangle's top is marked on the $x$-axis, and the height is labelled $f(c) = f_{\text{ave}}$. (In the plot, $a = 0.3$, $b = 5$, and the curve happens to cross the average twice; $c$ marks the first crossing.)

```plot
{ "title": "Figure 2 — area under y = f(x) equals area of the rectangle", "width": 480, "height": 300,
  "xRange": [0, 5.6], "yRange": [0, 4.2], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "fills": [{"fn": "2.6 + 1.2*sin(1.4*x)", "domain": [0.3, 5], "color": "#5bb8e0", "opacity": 0.25},
            {"polygon": [[0.3, 0], [5, 0], [5, 2.629], [0.3, 2.629]], "color": "#8a5cc7", "opacity": 0.22}],
  "curves": [{"fn": "2.6 + 1.2*sin(1.4*x)", "domain": [0.3, 5], "color": "#1f6fb2", "label": "y = f(x)"}],
  "lines": [{"type": "vertical", "x": 0.3, "color": "#555"}, {"type": "vertical", "x": 5, "color": "#555"},
            {"type": "vertical", "x": 2.226, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 0.3, "y": 0, "label": "a"}, {"x": 2.226, "y": 0, "label": "c"}, {"x": 5, "y": 0, "label": "b"},
             {"x": 2.226, "y": 2.629, "style": "filled"}],
  "annotations": [{"x": 5.05, "y": 2.9, "text": "f(c) = f_ave", "color": "#8a5cc7"}] }
```

### Example 2 — Finding the $c$ explicitly

Since $f(x) = 1 + x^2$ is continuous on $[-1, 2]$, the Mean Value Theorem for Integrals guarantees a number $c$ in $[-1, 2]$ with

$$\int_{-1}^{2}(1 + x^2)\,dx = f(c)\,[2 - (-1)].$$

*Solution.* Usually the theorem only promises that $c$ exists; here we can find it. From Example 1, $f_{\text{ave}} = 2$, so $c$ must satisfy

$$f(c) = f_{\text{ave}} = 2 \quad\Longrightarrow\quad 1 + c^2 = 2 \quad\Longrightarrow\quad c^2 = 1 \quad\Longrightarrow\quad c = \pm 1.$$

Both $c = 1$ and $c = -1$ lie in $[-1, 2]$, so in this case two numbers work. The theorem says "there exists *a* number $c$"; it never promises uniqueness.

Examples 1 and 2 together are pictured in Figure 3.

> **Figure 3 — Examples 1 and 2.** The parabola $y = 1 + x^2$ on $[-1, 2]$ with the region under it shaded, from the point $(-1, 2)$ to the point $(2, 5)$. A horizontal line at height $f_{\text{ave}} = 2$ cuts the parabola at $x = -1$ and $x = 1$ (dashed verticals), the two values of $c$. The rectangle of height 2 on $[-1, 2]$ has area 6, the same as the area under the curve.

```plot
{ "title": "Figure 3 — y = 1 + x² on [−1, 2], f_ave = 2", "width": 440, "height": 320,
  "xRange": [-1.6, 2.8], "yRange": [0, 5.8], "xStep": 1, "yStep": 1, "xLabel": "x", "yLabel": "y",
  "fills": [{"fn": "1 + x*x", "domain": [-1, 2], "color": "#5bb8e0", "opacity": 0.3}],
  "curves": [{"fn": "1 + x*x", "domain": [-1.4, 2.2], "color": "#1f6fb2", "label": "y = 1 + x²"}],
  "lines": [{"type": "horizontal", "y": 2, "color": "#c0306a"},
            {"type": "vertical", "x": -1, "color": "#888", "dash": "4 4"},
            {"type": "vertical", "x": 1, "color": "#888", "dash": "4 4"},
            {"type": "vertical", "x": 2, "color": "#555"}],
  "points": [{"x": -1, "y": 2, "style": "filled", "label": "(−1, 2)"}, {"x": 2, "y": 5, "style": "filled", "label": "(2, 5)"},
             {"x": 1, "y": 2, "style": "filled", "label": "c = 1"}],
  "annotations": [{"x": 2.15, "y": 2.3, "text": "f_ave = 2", "color": "#c0306a"}] }
```

### Example 3 — Average velocity is the average of the velocities

Show that the average velocity of a car over a time interval $[t_1, t_2]$ is the same as the average of its velocities during the trip.

*Solution.* Let $s(t)$ be the car's displacement at time $t$ and $v(t) = s'(t)$ its velocity. By definition, the average velocity over the trip is displacement over elapsed time:

$$\frac{\Delta s}{\Delta t} = \frac{s(t_2) - s(t_1)}{t_2 - t_1},$$

where $\Delta s$ is the change in displacement and $\Delta t = t_2 - t_1$ is the elapsed time.

The average *value* of the velocity function on $[t_1, t_2]$ is, by the new definition,

$$v_{\text{ave}} = \frac{1}{t_2 - t_1}\int_{t_1}^{t_2} v(t)\,dt = \frac{1}{t_2 - t_1}\int_{t_1}^{t_2} s'(t)\,dt.$$

The integral of a rate of change is the net change (the Net Change Theorem, Section 5.4), so

$$v_{\text{ave}} = \frac{1}{t_2 - t_1}\big[s(t_2) - s(t_1)\big] = \frac{s(t_2) - s(t_1)}{t_2 - t_1} = \text{average velocity}.$$

The two notions agree. The same argument works for any quantity and its rate: the average of $F'$ over $[a,b]$ is always $\frac{F(b) - F(a)}{b - a}$, the slope of the secant line. In finance, the time-average of an instantaneous growth rate over a period equals the overall growth over that period divided by its length, which is the principle behind continuously compounded average returns.

---

*End of Unit 1 of Section 6.5. Unit 2 covers the exercises (1–24) and the applied project "Where to Sit at the Movies".*
