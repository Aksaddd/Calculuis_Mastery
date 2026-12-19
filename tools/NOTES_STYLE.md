# Calculus Mastery notes: the style, in brief

Notes are markdown rendered by assets/app.js (marked + KaTeX). One file = one unit in the sidebar.

## Shape of an exposition unit

    # Section 3.4 — The Chain Rule

    *Covers pp. 197–201 of the book (PDF pp. 225–229). One sentence on what this unit does. Examples 1–5.*

    ---

    ## <Stewart's sub-heading>

    Prose that follows Stewart's order, plus commentary: intuition, why a step works, common traps, links to later
    chapters and to applications (probability, finance, quantitative work), in a direct second-person voice.

    > **The Chain Rule (2).** If $g$ is differentiable at $x$ and $f$ is differentiable at $g(x)$, then ...
    > $$F'(x) = f'(g(x))\,g'(x)$$

    ### Example 1 — Differentiating a composition

    Find $F'(x)$ if $F(x) = \sqrt{x^2 + 1}$.

    *Solution.* Every step of Stewart's solution, with the reasoning written out. Display math as $$...$$.

    > **Figure 3 — Title.** What is drawn: axes and ranges, each curve, labels, shading, marked points.

    ```plot
    { "title": "Figure 3 — y = √(x² + 1)", "width": 460, "height": 300, "xRange": [-3, 3], "yRange": [0, 3.5],
      "curves": [{"fn": "sqrt(x*x + 1)"}], "points": [{"x": 0, "y": 1, "label": "(0, 1)"}] }
    ```

    ---

    *End of Unit 1 of Section 3.4. Unit 2 covers ...*

- Boxed definitions, theorems, rules and formulas: blockquotes opening `> **Definition ...**`, `> **Theorem ...**`,
  `> **Note ...**`; keep Stewart's numbering of boxed equations and theorems.
- A blockquote opening `> **Figure N — ...**` becomes a figure card. Put a ```plot block right after it whenever the
  figure can be drawn (spec at the top of assets/plot.js: functions, piecewise, step, data, fills, riemann, param, polar,
  arrows, fields, and "type": "3d"). Pictures that cannot be plotted (photos, physical set-ups) get a careful card only.
- Tables as markdown tables with a bold caption line above (`**Table 1 — ...**`).
- No HTML. KaTeX: `\dfrac`, `\lim_{x \to a}`, `\displaystyle` are fine.

## Shape of an exercise unit

    # Section 3.4 — Exercises

    *Covers pp. 203–206 of the book (PDF pp. 231–234). Full set: Exercises 1–94. Stewart groups them by technique; I preserve his groupings and numbering exactly.*

    *Legend:*
    - `[HINT]` — exercise number boxed in cyan; homework hint available online.
    - `[GRAPH]` — small tree icon; graphing calculator or software recommended.
    - `[CAS]` — computer algebra system required.

    ---

    ## Write the composite function in the form f(g(x)) (Exercises 1–6)

    **1–6.** Write the composite function in the form $f(g(x))$. ...

    **1.** $y = \sqrt[3]{1 + 4x}$

    **2.** `[HINT]` $y = (2x^3 + 5)^4$

    **7.** `[GRAPH]` ... *[Graph: a description, only when the graph cannot be plotted]*

    ---

    ## Study guide

    Which exercises matter most and why (a short "must-do" list), as in 22_exercises_1.6.md.

- Every exercise, in order, with Stewart's numbers and full wording and math; shared instructions as `**1–6.**`.
- Badges from the page images: cyan boxed number = `[HINT]`, tree icon = `[GRAPH]`, CAS icon = `[CAS]`.
- Graphs given in an exercise are drawn with a ```plot block when possible.
- Every `[HINT]` exercise gets an original hint (1–3 sentences, the first analytical move, never the answer, never a
  publisher's text). Hints are returned to the orchestrator, not written into hints.js. Example of the tone:
  "Factor the denominator first; then the two places where it vanishes are exactly the points the domain must exclude."

## Units

About 200–550 lines each: usually 1–2 exposition units then 1 exercise unit per section. Review units follow the
Concept Check / True-False Quiz / Review Exercises order; Problems Plus units give each problem in full with a short
strategy note and no full solution.

## Color

All math is forest green, everywhere: the Reader sets every formula in `#24603a`, and figures use `#24603a`
for their highlight color (curves, shaded regions, angle marks, draggable points). Never use orange.
Other colors (blue `#1f5fa6`, gray) are for a second or third curve or region only.
