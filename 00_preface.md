# Preface: What the Book Is Trying to Do

*A summary of Stewart's Preface (book pp. xi to xxii, PDF pp. 11 to 22), in my own words: what the book is for, how it is built, and how to use it alongside these notes. Read it once before Chapter 1; come back to the chapter map whenever you want to see where you are.*

---

## The goal: understanding, not just technique

Stewart opens with a thought from George Pólya: even a modest problem, solved by your own means, can give you a real taste of discovery. The book is written to *help you discover* calculus, both its practical power and its beauty, while still building solid technical skill.

The main aim is **conceptual understanding**. Stewart follows what is often called the *Rule of Four*: every important idea should be seen

1. **verbally**: described in words,
2. **numerically**: in a table of values,
3. **visually**: as a graph,
4. **algebraically**: as a formula.

If you can move between all four views of an idea, you understand it. If you can only push symbols, you do not yet. These notes keep the same habit: each section has the words, the formulas, worked numbers and a graph.

> **Figure: One function, four ways.** A ball is dropped from a height of 100 m. *In words:* its height falls faster and faster until it hits the ground. *In numbers:* after 0, 1, 2, 3, 4 s it is at about 100, 95, 80, 56 and 22 m. *As a formula:* $h(t) = 100 - 4.9t^2$, where $h$ is the height in metres and $t$ is the time in seconds since release. *As a graph:* the curve below, a downward parabola that meets the $t$-axis near $t \approx 4.5$ s.

```plot
{ "title": "h(t) = 100 − 4.9t²: the same fact in a picture", "width": 460, "height": 300,
  "xRange": [0, 5], "yRange": [0, 110], "xStep": 1, "yStep": 20, "xLabel": "t (s)", "yLabel": "h (m)",
  "curves": [{"fn": "100 - 4.9*x*x", "domain": [0, 4.52]}],
  "points": [{"x": 0, "y": 100}, {"x": 1, "y": 95.1}, {"x": 2, "y": 80.4}, {"x": 3, "y": 55.9}, {"x": 4, "y": 21.6}, {"x": 4.52, "y": 0, "label": "hits the ground"}] }
```

Stewart describes the book as reform-minded inside a traditional course: the emphasis on concepts is modern, but the order of topics and the standard of rigour are classic.

---

## How the book is built

**Exercise sets are graded.** Each set starts with questions about what the basic ideas *mean*, moves on to routine skill practice, and ends with harder applications and proofs. If you skip the opening "explain in words" questions, you skip the part that builds understanding.

**Conceptual exercises.** Many exercises ask you to read a graph or a table, explain an idea in a sentence, or compare a graphical, numerical and algebraic approach to the same question. Every chapter review opens with a **Concept Check** and a **True-False Quiz** for the same reason.

**Real data.** Many examples use measured data rather than made-up formulas: earthquake seismograms (Figure 1 of Section 1.1), the space shuttle's velocity, San Francisco's power use, wind-chill and heat-index tables, a snowfall map of Colorado, and wind patterns over San Francisco Bay. Calculus here is a tool for real measurements, not only for neat formulas.

**Projects.** Four kinds appear after some sections:

| Kind | What it asks of you | Example in the book |
|---|---|---|
| Applied Project | Use the section on a real problem | After 9.3: does a ball thrown up take longer to rise or to fall? |
| Laboratory Project | Explore with technology | After 10.2: Bézier curves for drawing letters |
| Writing Project | Compare today's methods with the founders' | Fermat's method for tangents |
| Discovery Project | Find a pattern before the book proves it | After 7.6, and geometry projects in Chapters 12 and 15 |

**Problem solving.** Right after Chapter 1 there is a short guide to Pólya's four-step method for problems with no ready-made recipe (understand, plan, carry out, look back). Every later chapter ends with **Problems Plus**: harder problems where the ideas matter more than the algebra.

**Technology.** The book works with or without a calculator. Two symbols mark the exercises that need one:

- the **graphing icon** (shown in these notes as `[GRAPH]`): a graphing calculator or graphing software is needed;
- **CAS** (shown as `[CAS]`): a full computer algebra system is needed.

Stewart's point is that technology makes understanding *more* important, not less: you have to know what the picture on the screen means. Hand sketches and hand calculation are still often the better way to learn an idea.

**Homework hints.** Exercise numbers printed in colour in the book have a hint that acts like a quiet tutor, giving away as little as possible. In these notes those exercises are marked `[HINT]`, and the hint opens on the page.

---

## What is new in the sixth edition

In brief: four diagnostic tests at the front of the book (algebra, analytic geometry, functions, trigonometry); derivatives and rates of change combined into one section (2.7); exponential growth and decay moved into Chapter 3; some sections merged (4.7 with 4.8, and the binomial series into 11.10); cylindrical and spherical coordinates moved to Chapter 15, where triple integrals need them; more than a quarter of the exercises new; updated data; and the Complementary Coffee Cups project after Section 8.3.

---

## The chapter map

A one-line guide to each chapter, following Stewart's own descriptions. The sidebar of these notes follows the same order.

| Ch. | Chapter | What it is about |
|---|---|---|
| 1 | Functions and Models | Functions in words, tables, graphs and formulas; the standard functions as models, including exponentials and logarithms. |
| 2 | Limits and Derivatives | Limits motivated by the tangent and velocity problems; the derivative as a rate of change, met graphically and numerically before the rules. |
| 3 | Differentiation Rules | Derivatives of every basic function; interpreting derivatives in context; exponential growth and decay. |
| 4 | Applications of Differentiation | The Mean Value Theorem and what it says about shapes of curves; graphing; optimization (including why a rainbow sits about 42° up). |
| 5 | Integrals | Area and distance lead to the definite integral; meaning of integrals; estimating from graphs and tables. |
| 6 | Applications of Integration | Area, volume, work, average value: cut into pieces, add with a Riemann sum, recognise the limit as an integral. |
| 7 | Techniques of Integration | The standard methods, and a strategy (7.5) for choosing among them. |
| 8 | Further Applications of Integration | Arc length, surface area, physics, economics, biology and probability. |
| 9 | Differential Equations | Modelling; direction fields and Euler's method before exact solutions; population models; predator and prey. |
| 10 | Parametric Equations and Polar Coordinates | Curves given by parameters and in polar form, and calculus on them; conic sections. |
| 11 | Infinite Sequences and Series | Convergence tests with intuitive reasons and proofs; estimating sums; Taylor series and their uses. |
| 12 | Vectors and the Geometry of Space | Vectors, dot and cross products, lines, planes and surfaces in three dimensions. |
| 13 | Vector Functions | Curves in space, their length and curvature, velocity and acceleration, up to Kepler's laws. |
| 14 | Partial Derivatives | Functions of several variables from all four points of view; gradients; maxima and minima; Lagrange multipliers. |
| 15 | Multiple Integrals | Double and triple integrals, averages from contour maps, probability, surface area, cylindrical and spherical coordinates. |
| 16 | Vector Calculus | Vector fields, line and surface integrals, and the family resemblance of Green's, Stokes' and the Divergence Theorems. |
| 17 | Second-Order Differential Equations | Linear second-order equations, springs and circuits, and series solutions. |

---

## How to use the book with these notes

- **Read a section in the notes, then do its exercises.** The notes follow the book's order, examples and figures, and explain each step.
- **Start every exercise set at the top.** The first exercises check what the ideas mean; that is where most later mistakes start.
- **Use the hints as a nudge, not a solution.** Try the problem first, open the hint only when you are stuck, then try again.
- **Draw the picture.** When a graph is drawn in the notes, sketch it yourself too; the Rule of Four works best when you produce all four views.
- **Treat Problems Plus as a workout.** You will not see a method in advance. Use Pólya's steps and expect to struggle a little; that is the point.

---

*The Preface also lists the book's supplements, its website and its reviewers; those are left out here. Next: Chapter 1, Functions and Models.*
