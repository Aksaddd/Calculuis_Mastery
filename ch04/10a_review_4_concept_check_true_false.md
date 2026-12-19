# Chapter 4 Review — Concept Check and True-False Quiz

*Covers pp. 347–348 of the book (PDF pp. 375–376). The Chapter 4 Review opens with a Concept Check (10 questions) and a True-False Quiz (20 statements). The questions are restated in condensed form; each is followed by a model answer written for these notes, so you can test yourself first and then compare.*

---

## How to use this unit

Chapter 4 is the chapter where the derivative stops being a computation and starts being a tool. Everything in it hangs on a small number of theorems: the Extreme Value Theorem, Fermat's Theorem, the Mean Value Theorem (and Rolle's Theorem behind it), the Increasing/Decreasing and Concavity Tests, l'Hospital's Rule, Newton's method and antiderivatives. The Concept Check asks you to state these precisely; the True-False Quiz asks whether you know exactly where their hypotheses bite. Cover each answer, write your own in full sentences, then compare. If your statement of a theorem is missing a hypothesis, that is precisely the gap the quiz is designed to catch.

---

## Concept Check

### 1. Absolute maximum versus local maximum

Explain the difference between an absolute maximum and a local maximum, and illustrate with a sketch.

*Answer.* $f$ has an **absolute maximum** at $c$ if $f(c) \ge f(x)$ for **every** $x$ in the domain $D$ of $f$; here $c$ is the point where the maximum occurs and $f(c)$ is the maximum value. $f$ has a **local maximum** at $c$ if $f(c) \ge f(x)$ for every $x$ **near** $c$, that is, on some open interval containing $c$. An absolute maximum is the single highest value over the whole domain; a local maximum is only a hilltop relative to its neighbours. In the sketch below, $f(x) = x^3 - 3x$ on $[-2, 2.3]$ has a local maximum at $x = -1$ (value 2), but the absolute maximum on this interval is at the right endpoint $x = 2.3$ (value about 5.27). (With Stewart's definition a local maximum must be at an interior point, so the endpoint maximum is absolute but not local.)

> **Figure (Concept Check 1) — Local versus absolute maximum.** Graph of $y = x^3 - 3x$ for $-2 \le x \le 2.3$. The hilltop at $(-1, 2)$ is a local maximum; the highest point of the whole graph, at the right endpoint $(2.3, 5.267)$, is the absolute maximum. The point $(1, -2)$ is a local minimum and, tied with the left endpoint $(-2, -2)$, the absolute minimum.

```plot
{ "title": "Local vs absolute maximum — y = x³ − 3x on [−2, 2.3]", "width": 460, "height": 300,
  "xRange": [-2.5, 2.8], "yRange": [-3, 6],
  "curves": [{"fn": "x^3 - 3*x", "domain": [-2, 2.3]}],
  "points": [{"x": -1, "y": 2, "label": "local max (−1, 2)"},
             {"x": 2.3, "y": 5.267, "label": "absolute max"},
             {"x": 1, "y": -2, "label": "local min (1, −2)"},
             {"x": -2, "y": -2, "label": "(−2, −2)"}] }
```

### 2. Extreme Value Theorem and the Closed Interval Method

(a) What does the Extreme Value Theorem say? (b) Explain how the Closed Interval Method works.

*Answer.* (a) If $f$ is **continuous** on a **closed** interval $[a, b]$ (with $a < b$ the endpoints), then $f$ attains an absolute maximum value $f(c)$ and an absolute minimum value $f(d)$ at some numbers $c$ and $d$ in $[a, b]$. Both hypotheses matter: drop continuity or closedness and the extreme values can fail to exist (True-False 3 below).

(b) To find the absolute extreme values of a continuous $f$ on $[a, b]$: (1) find the values of $f$ at the critical numbers of $f$ in $(a, b)$; (2) find $f(a)$ and $f(b)$; (3) the largest of these numbers is the absolute maximum and the smallest is the absolute minimum. It works because, by Fermat's Theorem, an interior extreme value can only occur at a critical number, so the extreme values must be among this finite list of candidates.

### 3. Fermat's Theorem and critical numbers

(a) State Fermat's Theorem. (b) Define a critical number of $f$.

*Answer.* (a) If $f$ has a local maximum or minimum at $c$, and $f'(c)$ exists, then $f'(c) = 0$. (b) A **critical number** of $f$ is a number $c$ in the domain of $f$ such that either $f'(c) = 0$ or $f'(c)$ does not exist. The converse of Fermat's Theorem is false: $f'(c) = 0$ does not force an extreme value (True-False 1).

### 4. Rolle's Theorem and the Mean Value Theorem

(a) State Rolle's Theorem. (b) State the Mean Value Theorem and give a geometric interpretation.

*Answer.* (a) **Rolle's Theorem.** Let $f$ satisfy: (1) $f$ is continuous on $[a, b]$; (2) $f$ is differentiable on $(a, b)$; (3) $f(a) = f(b)$. Then there is a number $c$ in $(a, b)$ with $f'(c) = 0$.

(b) **Mean Value Theorem.** If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then there is a number $c$ in $(a, b)$ such that

$$f'(c) = \frac{f(b) - f(a)}{b - a}$$

where $a, b$ are the endpoints, $f(b) - f(a)$ is the total change in $f$, $b - a$ is the length of the interval, and $c$ is some (usually unknown) interior point. Geometrically: somewhere strictly between $A(a, f(a))$ and $B(b, f(b))$ there is a point $P(c, f(c))$ where the tangent line is parallel to the secant line $AB$. In motion terms: at some instant the instantaneous velocity equals the average velocity.

> **Figure (Concept Check 4) — Tangent parallel to the secant.** The curve $y = x^3 - x$ on $[0, 2]$, with endpoints $A(0, 0)$ and $B(2, 6)$. The secant $AB$ has slope 3. Solving $f'(c) = 3c^2 - 1 = 3$ gives $c = 2/\sqrt{3} \approx 1.155$; the tangent at $P(1.155, 0.385)$, drawn dashed, has the same slope 3.

```plot
{ "title": "MVT — y = x³ − x on [0, 2]", "width": 460, "height": 300, "xRange": [-0.5, 2.5], "yRange": [-1.5, 7],
  "curves": [{"fn": "x^3 - x", "domain": [-0.3, 2.2]},
             {"fn": "3*x", "domain": [0, 2], "color": "#888"},
             {"fn": "3*x - 3.079", "domain": [0.4, 2.2], "color": "#24603a"}],
  "points": [{"x": 0, "y": 0, "label": "A"}, {"x": 2, "y": 6, "label": "B"},
             {"x": 1.155, "y": 0.385, "label": "P (c ≈ 1.155)"}] }
```

### 5. Increasing/Decreasing Test, concavity, inflection points

(a) State the Increasing/Decreasing Test. (b) What does it mean to say that $f$ is concave upward on an interval $I$? (c) State the Concavity Test. (d) What are inflection points? How do you find them?

*Answer.* (a) If $f'(x) > 0$ on an interval, then $f$ is increasing on that interval; if $f'(x) < 0$ on an interval, then $f$ is decreasing on it.

(b) $f$ is concave upward on $I$ if its graph lies above all of its tangent lines on $I$ (equivalently, the slopes $f'$ increase as you move right).

(c) If $f''(x) > 0$ for all $x$ in $I$, the graph of $f$ is concave upward on $I$; if $f''(x) < 0$ for all $x$ in $I$, it is concave downward on $I$.

(d) A point $P$ on a curve $y = f(x)$ is an **inflection point** if $f$ is continuous there and the curve changes from concave upward to concave downward, or the reverse, at $P$. To find them: compute $f''$, find where $f''(x) = 0$ or $f''$ does not exist, and keep only those points at which $f''$ actually **changes sign** (True-False 6 shows why the sign change is essential).

### 6. First and Second Derivative Tests

(a) State the First Derivative Test. (b) State the Second Derivative Test. (c) What are the relative advantages and disadvantages of these tests?

*Answer.* (a) Suppose $c$ is a critical number of a continuous function $f$. If $f'$ changes from positive to negative at $c$, $f$ has a local maximum at $c$; from negative to positive, a local minimum; if $f'$ does not change sign at $c$, there is no local extreme value at $c$.

(b) Suppose $f''$ is continuous near $c$. If $f'(c) = 0$ and $f''(c) > 0$, $f$ has a local minimum at $c$; if $f'(c) = 0$ and $f''(c) < 0$, a local maximum at $c$.

(c) The Second Derivative Test is often quicker (one evaluation of $f''$ at $c$), but it is inconclusive when $f''(c) = 0$, it needs $f''$ to exist, and it says nothing at critical numbers where $f'(c)$ does not exist. The First Derivative Test always settles the question at a critical number of a continuous function, at the cost of a sign analysis of $f'$ on both sides; and that sign chart gives you the intervals of increase and decrease for free.

### 7. l'Hospital's Rule and other indeterminate forms

(a) What does l'Hospital's Rule say? (b) How can you use it on a product $f(x)g(x)$ where $f(x) \to 0$ and $g(x) \to \infty$ as $x \to a$? (c) On a difference $f(x) - g(x)$ where $f(x) \to \infty$ and $g(x) \to \infty$? (d) On a power $[f(x)]^{g(x)}$ where $f(x) \to 0$ and $g(x) \to 0$?

*Answer.* (a) Suppose $f$ and $g$ are differentiable and $g'(x) \ne 0$ near $a$ (except possibly at $a$), and that $\lim_{x \to a} f(x)/g(x)$ is an indeterminate form of type $\frac{0}{0}$ or $\frac{\infty}{\infty}$. Then

$$\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}$$

provided the limit on the right exists (or is $\pm\infty$). Here $f$ is the numerator, $g$ the denominator, $a$ the point approached (which may also be $\pm\infty$ or one-sided), and $f', g'$ are their separate derivatives; this is **not** the quotient rule.

(b) Type $0 \cdot \infty$: rewrite the product as a quotient, $fg = \dfrac{f}{1/g}$ (type $\frac00$) or $fg = \dfrac{g}{1/f}$ (type $\frac{\infty}{\infty}$), choosing whichever gives the simpler derivatives.

(c) Type $\infty - \infty$: convert the difference into a quotient, by a common denominator, rationalizing, or factoring out a common factor, then apply the rule.

(d) Type $0^0$: let $y = [f(x)]^{g(x)}$, so $\ln y = g(x)\ln f(x)$, which is type $0 \cdot \infty$; find $\lim \ln y = L$ as in (b), and then the original limit is $e^{L}$ (because $y = e^{\ln y}$ and the exponential is continuous). The same method handles $\infty^0$ and $1^\infty$.

### 8. Why calculus if you have a graphing device?

*Answer.* A graphing device only shows what falls inside the viewing rectangle you chose, at the resolution of the screen. It can hide behaviour at a different scale (a tiny wiggle, a distant extreme value, an asymptote off-screen, a narrow vertical asymptote), and it cannot give exact coordinates. Calculus tells you where the interesting features are, so you can choose viewing rectangles that reveal them, and it gives their exact locations (Section 4.6).

### 9. Newton's method

(a) Given an initial approximation $x_1$ to a root of $f(x) = 0$, explain geometrically, with a diagram, how the second approximation $x_2$ is obtained. (b) Write $x_2$ in terms of $x_1$, $f(x_1)$, $f'(x_1)$. (c) Write $x_{n+1}$ in terms of $x_n$, $f(x_n)$, $f'(x_n)$. (d) Under what circumstances is Newton's method likely to fail or to work very slowly?

*Answer.* (a) Draw the tangent line to $y = f(x)$ at the point $(x_1, f(x_1))$; $x_2$ is the $x$-intercept of that tangent line. The tangent is the best linear stand-in for the curve near $x_1$, so where it hits zero is a good guess for where the curve does.

(b) The tangent line is $y - f(x_1) = f'(x_1)(x - x_1)$; setting $y = 0$ and solving for $x$ gives

$$x_2 = x_1 - \frac{f(x_1)}{f'(x_1)}$$

(c) Repeating the step with $x_n$ (the $n$th approximation) in place of $x_1$:

$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$$

where $f(x_n)$ is the value of the function and $f'(x_n)$ the slope of the tangent at the current approximation, provided $f'(x_n) \ne 0$.

(d) If $f'(x_n)$ is $0$ (the tangent is horizontal, so it has no $x$-intercept) or close to $0$ (the next approximation shoots far away, possibly towards a different root or out of the domain), the method fails or behaves erratically; a poor initial guess, far from the root, can also lead it astray or into a cycle. Near a root where $f'$ is also zero (a multiple root), convergence is slow.

> **Figure (Concept Check 9) — One Newton step.** The curve $y = x^2 - 2$ with initial approximation $x_1 = 2$. The tangent at $(2, 2)$ has slope $4$, equation $y = 4x - 6$, and meets the $x$-axis at $x_2 = 1.5$. The true root $\sqrt{2} \approx 1.414$ is marked.

```plot
{ "title": "Newton's method — y = x² − 2, x₁ = 2", "width": 460, "height": 300, "xRange": [0, 2.5], "yRange": [-2.5, 4],
  "curves": [{"fn": "x^2 - 2"}, {"fn": "4*x - 6", "domain": [1.2, 2.4], "color": "#24603a"}],
  "lines": [{"type": "vertical", "x": 2, "color": "#888", "dash": "4 4"}],
  "points": [{"x": 2, "y": 2, "label": "(x₁, f(x₁))"}, {"x": 1.5, "y": 0, "label": "x₂ = 1.5"},
             {"x": 1.4142, "y": 0, "style": "open", "label": "√2"}] }
```

### 10. Antiderivatives

(a) What is an antiderivative of a function $f$? (b) If $F_1$ and $F_2$ are both antiderivatives of $f$ on an interval $I$, how are they related?

*Answer.* (a) A function $F$ is an antiderivative of $f$ on an interval $I$ if $F'(x) = f(x)$ for all $x$ in $I$. (b) They differ by a constant: $F_1(x) = F_2(x) + C$ for some constant $C$ and all $x$ in $I$. This follows from the Mean Value Theorem: $(F_1 - F_2)' = 0$ on $I$, so $F_1 - F_2$ is constant on $I$. The word *interval* is essential (True-False 18).

---

## True-False Quiz

Determine whether each statement is true or false. If it is true, explain why; if it is false, explain why or give an example that disproves it.

**1.** If $f'(c) = 0$, then $f$ has a local maximum or minimum at $c$.

*False.* $f(x) = x^3$ has $f'(0) = 0$ but is increasing through $0$, so there is no extreme value there. Fermat's Theorem has no converse.

**2.** If $f$ has an absolute minimum value at $c$, then $f'(c) = 0$.

*False.* $f(x) = |x|$ has its absolute minimum at $0$, where $f'(0)$ does not exist; and $f(x) = x$ on $[0, 1]$ has its absolute minimum at the endpoint $0$, where $f' = 1$.

**3.** If $f$ is continuous on $(a, b)$, then $f$ attains an absolute maximum value $f(c)$ and an absolute minimum value $f(d)$ at some numbers $c$ and $d$ in $(a, b)$.

*False.* The interval is open. $f(x) = x$ on $(0, 1)$ is continuous but has neither an absolute maximum nor an absolute minimum.

**4.** If $f$ is differentiable and $f(-1) = f(1)$, then there is a number $c$ such that $|c| < 1$ and $f'(c) = 0$.

*True.* Differentiable implies continuous, so Rolle's Theorem applies on $[-1, 1]$ and gives $c$ in $(-1, 1)$, that is, $|c| < 1$, with $f'(c) = 0$.

**5.** If $f'(x) < 0$ for $1 < x < 6$, then $f$ is decreasing on $(1, 6)$.

*True.* This is exactly the Increasing/Decreasing Test.

**6.** If $f''(2) = 0$, then $(2, f(2))$ is an inflection point of the curve $y = f(x)$.

*False.* $f(x) = (x - 2)^4$ has $f''(x) = 12(x - 2)^2$, so $f''(2) = 0$, but $f'' \ge 0$ on both sides: the curve is concave upward throughout and has no inflection point.

**7.** If $f'(x) = g'(x)$ for $0 < x < 1$, then $f(x) = g(x)$ for $0 < x < 1$.

*False.* Equal derivatives only give $f = g + C$. Take $f(x) = x + 1$, $g(x) = x$.

**8.** There exists a function $f$ such that $f(1) = -2$, $f(3) = 0$, and $f'(x) > 1$ for all $x$.

*False.* By the Mean Value Theorem there would be $c$ in $(1, 3)$ with $f'(c) = \dfrac{f(3) - f(1)}{3 - 1} = \dfrac{2}{2} = 1$, contradicting $f'(c) > 1$.

**9.** There exists a function $f$ such that $f(x) > 0$, $f'(x) < 0$, and $f''(x) > 0$ for all $x$.

*True.* $f(x) = e^{-x}$: $f(x) = e^{-x} > 0$, $f'(x) = -e^{-x} < 0$, $f''(x) = e^{-x} > 0$.

**10.** There exists a function $f$ such that $f(x) < 0$, $f'(x) < 0$, and $f''(x) > 0$ for all $x$.

*False.* If $f'' > 0$, the graph lies above every tangent line: $f(x) \ge f(0) + f'(0)x$. Since $f'(0) < 0$, the right side tends to $+\infty$ as $x \to -\infty$, so $f(x)$ eventually becomes positive, contradicting $f(x) < 0$ for all $x$.

**11.** If $f$ and $g$ are increasing on an interval $I$, then $f + g$ is increasing on $I$.

*True.* If $x_1 < x_2$ in $I$, then $f(x_1) < f(x_2)$ and $g(x_1) < g(x_2)$; adding, $(f + g)(x_1) < (f + g)(x_2)$.

**12.** If $f$ and $g$ are increasing on an interval $I$, then $f - g$ is increasing on $I$.

*False.* $f(x) = x$, $g(x) = 2x$ are both increasing, but $f - g = -x$ is decreasing.

**13.** If $f$ and $g$ are increasing on an interval $I$, then $fg$ is increasing on $I$.

*False.* $f(x) = g(x) = x$ on $I = (-\infty, 0)$: both increase, but $fg = x^2$ decreases there. Negative values spoil the product.

**14.** If $f$ and $g$ are positive increasing functions on an interval $I$, then $fg$ is increasing on $I$.

*True.* For $x_1 < x_2$ in $I$: $0 < f(x_1) < f(x_2)$ and $0 < g(x_1) < g(x_2)$, and multiplying inequalities between positive numbers gives $f(x_1)g(x_1) < f(x_2)g(x_2)$.

**15.** If $f$ is increasing and $f(x) > 0$ on $I$, then $g(x) = 1/f(x)$ is decreasing on $I$.

*True.* For $x_1 < x_2$: $0 < f(x_1) < f(x_2)$, and taking reciprocals of positive numbers reverses the inequality, so $g(x_1) > g(x_2)$.

**16.** If $f$ is even, then $f'$ is even.

*False.* Differentiating $f(-x) = f(x)$ with the Chain Rule gives $-f'(-x) = f'(x)$, so $f'$ is **odd**. Example: $f(x) = x^2$, $f'(x) = 2x$.

**17.** If $f$ is periodic, then $f'$ is periodic.

*True.* If $f(x + p) = f(x)$ for all $x$ (period $p$), differentiating gives $f'(x + p) = f'(x)$.

**18.** The most general antiderivative of $f(x) = x^{-2}$ is $F(x) = -\dfrac{1}{x} + C$.

*False.* The domain $(-\infty, 0) \cup (0, \infty)$ is not an interval, so the constants on the two pieces can differ: the most general antiderivative is $F(x) = -1/x + C_1$ for $x > 0$ and $F(x) = -1/x + C_2$ for $x < 0$.

**19.** If $f'(x)$ exists and is nonzero for all $x$, then $f(1) \ne f(0)$.

*True.* If $f(1) = f(0)$, Rolle's Theorem would give $c$ in $(0, 1)$ with $f'(c) = 0$, contradicting the hypothesis.

**20.** $\displaystyle \lim_{x \to 0} \frac{x}{e^x} = 1$

*False.* This is not an indeterminate form: the numerator tends to $0$ and the denominator to $e^0 = 1$, so the limit is $0/1 = 0$. Applying l'Hospital's Rule blindly would give the wrong answer $1/e^0 = 1$; always check the form first.

---

## Patterns behind the quiz

- **Converses fail.** Fermat (1), the inflection-point criterion (6) and the derivative-at-an-extreme reasoning (2) all fail in reverse; keep $x^3$, $|x|$ and $(x - 2)^4$ as your standard counterexamples.
- **Hypotheses are load-bearing.** Closed interval (3), interval domain (18), indeterminate form (20): each false statement drops one.
- **The MVT is the hidden engine.** Statements 4, 7, 8, 10 and 19 are all settled by the Mean Value Theorem or Rolle's Theorem, which is why Stewart calls the MVT the key to the chapter's theory.
- **Order-preserving arithmetic.** 11–15 are really about inequalities, not derivatives: addition preserves order, subtraction need not, multiplication preserves it only for positive quantities, reciprocals reverse it.

---

*End of Unit 1 of the Chapter 4 Review. Unit 2 lists the Review Exercises 1–82.*
