# Section 3.4 — The Chain Rule (Part A): The Rule, Its Meaning, and the Power Rule Combined with It

*Covers pp. 197–200 of the book (PDF pp. 225–228), from the start of Section 3.4 (bottom of p. 197, right after the Section 3.3 exercises) through Example 5. Why composite functions need a new rule, the rates-multiply intuition, the statement of the Chain Rule in prime and Leibniz notation, the comments on why the "obvious" proof is almost right, the outside-to-inside recipe, and Examples 1–5, including Rule 4 (the Power Rule combined with the Chain Rule).*

---

## Section 3.4 — The Chain Rule

Suppose you are asked to differentiate the function

$$F(x) = \sqrt{x^2 + 1}$$

The differentiation formulas you learned in the previous sections of this chapter do not enable you to calculate $F'(x)$.

**Why not?** Run through the toolbox. $F$ is not a sum, not a constant multiple, not a product, not a quotient, and not a power of $x$: it is a power ($\tfrac12$) of something *other* than $x$. The Power Rule tells us $\frac{d}{du}\sqrt{u} = \frac{1}{2\sqrt{u}}$, but here the thing under the root is $x^2 + 1$, not $x$. We could fall back on the limit definition (rationalize the numerator of the difference quotient, exactly as in Section 2.8), but that would be painful for $\sqrt{x^2+1}$ and hopeless for something like $\sin(\cos(\tan x))$. We need a rule.

*Margin note: See Section 1.3 for a review of composite functions.*

Observe that $F$ is a composite function. In fact, if we let $y = f(u) = \sqrt{u}$ and let $u = g(x) = x^2 + 1$, then we can write $y = F(x) = f(g(x))$, that is, $F = f \circ g$. We know how to differentiate both $f$ and $g$, so it would be useful to have a rule that tells us how to find the derivative of $F = f \circ g$ in terms of the derivatives of $f$ and $g$.

Here:
- $x$ is the original input;
- $u = g(x)$ is the **inner function** (the first thing done to $x$: square it and add 1);
- $y = f(u)$ is the **outer function** (the last thing done: take the square root);
- $F = f \circ g$ ("$f$ composed with $g$", or "$f$ after $g$") is the whole machine $x \mapsto y$.

It turns out that the derivative of the composite function $f \circ g$ is the product of the derivatives of $f$ and $g$. This fact is one of the most important of the differentiation rules and is called the **Chain Rule**. It seems plausible if we interpret derivatives as rates of change. Regard $du/dx$ as the rate of change of $u$ with respect to $x$, $dy/du$ as the rate of change of $y$ with respect to $u$, and $dy/dx$ as the rate of change of $y$ with respect to $x$. If $u$ changes twice as fast as $x$ and $y$ changes three times as fast as $u$, then it seems reasonable that $y$ changes six times as fast as $x$, and so we expect that

$$\frac{dy}{dx} = \frac{dy}{du}\,\frac{du}{dx}$$

**The gears picture.** Think of three meshed gears. Turning gear $x$ one notch turns gear $u$ two notches ($du/dx = 2$); each notch of gear $u$ turns gear $y$ three notches ($dy/du = 3$). Then one notch of $x$ turns $y$ by $2 \times 3 = 6$ notches. Rates of change **multiply** along a chain of dependencies; they do not add. The only subtlety compared with real gears is that the "gear ratios" of a curve change from point to point, so we must read each ratio at the right place: $dy/du$ must be evaluated at the current value of $u$, which is $g(x)$.

> **The Chain Rule.** If $g$ is differentiable at $x$ and $f$ is differentiable at $g(x)$, then the composite function $F = f \circ g$ defined by $F(x) = f(g(x))$ is differentiable at $x$ and $F'$ is given by the product
> $$F'(x) = f'(g(x)) \cdot g'(x)$$
> In Leibniz notation, if $y = f(u)$ and $u = g(x)$ are both differentiable functions, then
> $$\frac{dy}{dx} = \frac{dy}{du}\,\frac{du}{dx}$$

In the formula $F'(x) = f'(g(x))\,g'(x)$:
- $F'(x)$ is the derivative of the composite at the input $x$;
- $f'(g(x))$ is the derivative of the **outer** function, evaluated at the **inner** function's output $g(x)$ (not at $x$!);
- $g'(x)$ is the derivative of the **inner** function, evaluated at $x$.

**Read the hypotheses carefully.** $g$ must be differentiable at the point $x$, but $f$ must be differentiable at the point $g(x)$: the place where the outer function is "being used." If $f$ has a corner exactly at the value $g(x)$, the rule can fail there (Exercise 65(b) is built on exactly this).

---

## Comments on the Proof of the Chain Rule

Let $\Delta u$ be the change in $u$ corresponding to a change of $\Delta x$ in $x$, that is,

$$\Delta u = g(x + \Delta x) - g(x)$$

Then the corresponding change in $y$ is

$$\Delta y = f(u + \Delta u) - f(u)$$

It is tempting to write

$$\frac{dy}{dx} = \lim_{\Delta x \to 0}\frac{\Delta y}{\Delta x}$$

$$\tag{1} = \lim_{\Delta x \to 0}\frac{\Delta y}{\Delta u}\cdot\frac{\Delta u}{\Delta x}$$

$$= \lim_{\Delta x \to 0}\frac{\Delta y}{\Delta u}\cdot\lim_{\Delta x \to 0}\frac{\Delta u}{\Delta x}$$

$$= \lim_{\Delta u \to 0}\frac{\Delta y}{\Delta u}\cdot\lim_{\Delta x \to 0}\frac{\Delta u}{\Delta x} \qquad \text{(Note that } \Delta u \to 0 \text{ as } \Delta x \to 0 \text{ since } g \text{ is continuous.)}$$

$$= \frac{dy}{du}\,\frac{du}{dx}$$

Each line, in words:
- Line (1) multiplies and divides by $\Delta u$, an algebraic identity *whenever $\Delta u \neq 0$*.
- The next line is the Product Law for limits (Section 2.3), valid because both limits will turn out to exist.
- Then we change the limit variable: as $\Delta x \to 0$, $\Delta u = g(x + \Delta x) - g(x) \to 0$ because a differentiable $g$ is continuous (Theorem 4 of Section 2.8). So "$\Delta x \to 0$" drags "$\Delta u \to 0$" along with it.
- Finally each limit is a derivative by definition.

The only flaw in this reasoning is that in (1) it might happen that $\Delta u = 0$ (even when $\Delta x \neq 0$) and, of course, we can't divide by 0. Nonetheless, this reasoning does at least *suggest* that the Chain Rule is true. A full proof of the Chain Rule is given at the end of this section. ∎

**When does $\Delta u = 0$ actually happen?** Whenever the inner function takes the same value at $x$ and at nearby points $x + \Delta x$. A constant inner function does it trivially. A nastier example is $g(x) = x^2\sin(1/x)$ (with $g(0) = 0$): it is differentiable at $0$, yet it returns to the value $0$ infinitely often in every interval around $0$, so $\Delta u = 0$ for infinitely many arbitrarily small $\Delta x$. The "multiply and divide by $\Delta u$" trick breaks for such functions, which is why Stewart gives a different proof (Part B of these notes) based on Equation 7.

---

## Two Notations

The Chain Rule can be written either in the prime notation

$$\tag{2} (f \circ g)'(x) = f'(g(x)) \cdot g'(x)$$

or, if $y = f(u)$ and $u = g(x)$, in Leibniz notation:

$$\tag{3} \frac{dy}{dx} = \frac{dy}{du}\,\frac{du}{dx}$$

Equation 3 is easy to remember because if $dy/du$ and $du/dx$ were quotients, then we could cancel $du$. Remember, however, that $du$ has not been defined and $du/dx$ should not be thought of as an actual quotient.

**Which notation when?** Prime notation (2) keeps track of *where* each derivative is evaluated, which matters when you are given numbers (Exercises 61–64: "$f'(-2) = 4$, $g(5) = -2$, ..."). Leibniz notation (3) is better for physical problems where every variable has a meaning and units: if $y$ is in dollars, $u$ in shares and $x$ in days, then (dollars/share)(shares/day) = dollars/day, and the units "cancel" just like the symbols. The fake cancellation is a reliable mnemonic and a reliable units check, even though it is not a proof.

---

### Example 1 — $F(x) = \sqrt{x^2 + 1}$, two ways

Find $F'(x)$ if $F(x) = \sqrt{x^2 + 1}$.

***Solution 1 (using Equation 2).*** At the beginning of this section we expressed $F$ as $F(x) = (f \circ g)(x) = f(g(x))$ where $f(u) = \sqrt{u}$ and $g(x) = x^2 + 1$. Since

$$f'(u) = \tfrac{1}{2}u^{-1/2} = \frac{1}{2\sqrt{u}} \qquad \text{and} \qquad g'(x) = 2x$$

(the first by the Power Rule with $n = \tfrac12$, the second by the Power and Constant Rules), we have

$$F'(x) = f'(g(x)) \cdot g'(x) = \frac{1}{2\sqrt{x^2 + 1}} \cdot 2x = \frac{x}{\sqrt{x^2 + 1}}$$

The key move is the middle step: to get $f'(g(x))$ we took the formula $f'(u) = \frac{1}{2\sqrt{u}}$ and **replaced $u$ by $g(x) = x^2 + 1$**. Then the factors of 2 cancel.

***Solution 2 (using Equation 3).*** If we let $u = x^2 + 1$ and $y = \sqrt{u}$, then

$$F'(x) = \frac{dy}{du}\,\frac{du}{dx} = \frac{1}{2\sqrt{u}}\,(2x)$$

$$= \frac{1}{2\sqrt{x^2 + 1}}\,(2x) = \frac{x}{\sqrt{x^2 + 1}}$$

In Leibniz form the "replace $u$ by $x^2 + 1$" step happens at the end: you must not leave a $u$ in a final answer that is supposed to be a function of $x$. ∎

**Sanity checks on the answer $F'(x) = x/\sqrt{x^2+1}$.**
- At $x = 0$ the derivative is $0$: the graph of $\sqrt{x^2+1}$ (the upper branch of the hyperbola $y^2 - x^2 = 1$) has its lowest point $(0, 1)$ there, with a horizontal tangent.
- For large $|x|$, $\sqrt{x^2 + 1} \approx |x|$, so $F$ should look like $|x|$ with slopes near $\pm 1$. Indeed $x/\sqrt{x^2+1} \to \pm 1$ as $x \to \pm\infty$.
- $F'$ is odd because $F$ is even (Exercise 89 proves this in general with the Chain Rule).

When using Formula 3 we should bear in mind that $dy/dx$ refers to the derivative of $y$ when $y$ is considered as a function of $x$ (called the **derivative of $y$ with respect to $x$**), whereas $dy/du$ refers to the derivative of $y$ when considered as a function of $u$ (the **derivative of $y$ with respect to $u$**). For instance, in Example 1, $y$ can be considered as a function of $x$ $\left(y = \sqrt{x^2 + 1}\right)$ and also as a function of $u$ $\left(y = \sqrt{u}\right)$. Note that

$$\frac{dy}{dx} = F'(x) = \frac{x}{\sqrt{x^2 + 1}} \qquad \text{whereas} \qquad \frac{dy}{du} = f'(u) = \frac{1}{2\sqrt{u}}$$

**Why this distinction is not pedantry.** The same quantity $y$ has different rates of change depending on what you vary. In economics, the sensitivity of a firm's profit to price is not the same number as its sensitivity to quantity sold, even though it is the same profit. In option pricing, an option's sensitivity to the stock price (delta, $\partial V/\partial S$) is different from its sensitivity to the stock's log-price ($\partial V/\partial \ln S = S\,\partial V/\partial S$, by the Chain Rule). Always say "with respect to *what*."

---

## Working from the Outside In

> **Note.** In using the Chain Rule we work from the outside to the inside. Formula 2 says that *we differentiate the outer function $f$ [at the inner function $g(x)$] and then we multiply by the derivative of the inner function.*
> $$\frac{d}{dx}\;\underbrace{f}_{\substack{\text{outer}\\ \text{function}}}\;\underbrace{(g(x))}_{\substack{\text{evaluated}\\ \text{at inner}\\ \text{function}}} \;=\; \underbrace{f'}_{\substack{\text{derivative}\\ \text{of outer}\\ \text{function}}}\;\underbrace{(g(x))}_{\substack{\text{evaluated}\\ \text{at inner}\\ \text{function}}} \;\cdot\; \underbrace{g'(x)}_{\substack{\text{derivative}\\ \text{of inner}\\ \text{function}}}$$

**How to find "outer" and "inner".** Imagine evaluating the function on a calculator with a specific number. The **last** key you press is the outer function; everything you typed before that, applied to $x$, is the inner function. For $\sqrt{x^2+1}$: type $x$, square, add 1, *then* press $\sqrt{\ }$. So $\sqrt{\ }$ is outer and $x^2 + 1$ is inner.

**The three classic traps.**
1. **Forgetting the inner derivative.** Writing $\frac{d}{dx}\sqrt{x^2+1} = \frac{1}{2\sqrt{x^2+1}}$ and stopping. Every Chain Rule answer has a "times the derivative of the inside" factor; if the inside is just $x$, that factor happens to be 1, which is why you never noticed it before.
2. **Differentiating the inside inside.** Writing $f'(g'(x))$, e.g., $\frac{d}{dx}\sin(x^2) = \cos(2x)$. Wrong: the outer derivative is evaluated at the *original* inner function, $\cos(x^2)$, and *then* multiplied by $2x$.
3. **Misreading the order.** $\sin(x^2)$ and $\sin^2 x = (\sin x)^2$ have their outer and inner functions swapped. Example 2 is exactly this pair.

---

### Example 2 — $\sin(x^2)$ versus $\sin^2 x$

*Marked with the "V" icon: a video of this example is available.*

Differentiate (a) $y = \sin(x^2)$ and (b) $y = \sin^2 x$.

***Solution.***

**(a)** If $y = \sin(x^2)$, then the outer function is the sine function and the inner function is the squaring function, so the Chain Rule gives

$$\frac{dy}{dx} = \frac{d}{dx}\;\underbrace{\sin}_{\substack{\text{outer}\\ \text{function}}}\;\underbrace{(x^2)}_{\substack{\text{evaluated}\\ \text{at inner}\\ \text{function}}} \;=\; \underbrace{\cos}_{\substack{\text{derivative}\\ \text{of outer}\\ \text{function}}}\;\underbrace{(x^2)}_{\substack{\text{evaluated}\\ \text{at inner}\\ \text{function}}}\;\cdot\;\underbrace{2x}_{\substack{\text{derivative}\\ \text{of inner}\\ \text{function}}}$$

$$= 2x\cos(x^2)$$

**(b)** Note that $\sin^2 x = (\sin x)^2$. Here the outer function is the squaring function and the inner function is the sine function. So

$$\frac{dy}{dx} = \frac{d}{dx}\,\underbrace{(\sin x)}_{\substack{\text{inner}\\ \text{function}}}{}^2 \;=\; \underbrace{2}_{\substack{\text{derivative}\\ \text{of outer}\\ \text{function}}} \cdot \underbrace{(\sin x)}_{\substack{\text{evaluated}\\ \text{at inner}\\ \text{function}}} \cdot \underbrace{\cos x}_{\substack{\text{derivative}\\ \text{of inner}\\ \text{function}}}$$

(The outer function is $f(u) = u^2$, whose derivative is $f'(u) = 2u$; evaluated at $u = \sin x$ this is $2\sin x$.)

The answer can be left as $2\sin x\cos x$ or written as $\sin 2x$ (by a trigonometric identity known as the double-angle formula). ∎

*Margin note: See Reference Page 2 or Appendix D.*

**Compare the two answers.** $2x\cos(x^2)$ and $2\sin x\cos x$ are completely different functions, even though the two original functions differ only in where the "squared" sits. Notation $\sin^2 x$ always means $(\sin x)^2$; $\sin x^2$ (no parentheses) conventionally means $\sin(x^2)$.

**A graph-level reason the answers differ.** $\sin(x^2)$ oscillates faster and faster as $|x|$ grows (its "frequency" $x^2$ keeps accelerating), so its slopes must grow without bound: hence the factor $2x$ in front. $\sin^2 x$ is periodic with period $\pi$ and stays between 0 and 1, so its slopes are bounded: $|\sin 2x| \le 1$.

### Combining the Chain Rule with the trigonometric derivatives

In Example 2(a) we combined the Chain Rule with the rule for differentiating the sine function. In general, if $y = \sin u$, where $u$ is a differentiable function of $x$, then, by the Chain Rule,

$$\frac{dy}{dx} = \frac{dy}{du}\,\frac{du}{dx} = \cos u\,\frac{du}{dx}$$

Thus

$$\frac{d}{dx}(\sin u) = \cos u\,\frac{du}{dx}$$

where $u$ is any differentiable function of $x$ and $du/dx$ is its derivative.

In a similar fashion, all of the formulas for differentiating trigonometric functions can be combined with the Chain Rule. Written out (each is "the Section 3.3 formula, with $x$ replaced by $u$, times $du/dx$"):

| Function | Derivative with respect to $x$ |
|:---|:---|
| $\sin u$ | $\cos u\,\dfrac{du}{dx}$ |
| $\cos u$ | $-\sin u\,\dfrac{du}{dx}$ |
| $\tan u$ | $\sec^2 u\,\dfrac{du}{dx}$ |
| $\csc u$ | $-\csc u\cot u\,\dfrac{du}{dx}$ |
| $\sec u$ | $\sec u\tan u\,\dfrac{du}{dx}$ |
| $\cot u$ | $-\csc^2 u\,\dfrac{du}{dx}$ |

**The most-used special case: $u = kx$.** Then $du/dx = k$ and $\frac{d}{dx}\sin(kx) = k\cos(kx)$, $\frac{d}{dx}\cos(kx) = -k\sin(kx)$. Frequency comes out front as a factor. This is why, for a signal $A\sin(\omega t)$ with angular frequency $\omega$, the velocity amplitude is $A\omega$ and the acceleration amplitude is $A\omega^2$ (simple harmonic motion, Exercise 78), and why high-frequency noise is amplified by differentiation, a central practical problem when you estimate derivatives from noisy market or sensor data.

---

## The Power Rule Combined with the Chain Rule

Let's make explicit the special case of the Chain Rule where the outer function $f$ is a power function. If $y = [g(x)]^n$, then we can write $y = f(u) = u^n$ where $u = g(x)$. By using the Chain Rule and then the Power Rule, we get

$$\frac{dy}{dx} = \frac{dy}{du}\,\frac{du}{dx} = nu^{n-1}\,\frac{du}{dx} = n[g(x)]^{n-1}g'(x)$$

> **4 — The Power Rule Combined with the Chain Rule.** If $n$ is any real number and $u = g(x)$ is differentiable, then
> $$\frac{d}{dx}(u^n) = nu^{n-1}\,\frac{du}{dx}$$
> Alternatively,
> $$\frac{d}{dx}[g(x)]^n = n[g(x)]^{n-1} \cdot g'(x)$$

In Rule 4:
- $n$ is the (constant) exponent, any real number;
- $u = g(x)$ is the base, a differentiable function of $x$;
- $nu^{n-1}$ is the ordinary Power Rule applied to the base *as if it were a single variable*;
- $du/dx = g'(x)$ is the price you pay for the base not being plain $x$.

Notice that the derivative in Example 1 could be calculated by taking $n = \tfrac12$ in Rule 4: $\frac{d}{dx}(x^2+1)^{1/2} = \tfrac12(x^2+1)^{-1/2}(2x)$.

**A note on "any real number".** At this point Stewart has proved the Power Rule for all integers (Section 3.2, Exercise 58) and stated it for all real $n$ in Section 3.1. The general real-exponent case is proved with logarithmic differentiation in Section 3.6. Rule 4 inherits whatever generality the Power Rule has.

---

### Example 3 — $(x^3 - 1)^{100}$

Differentiate $y = (x^3 - 1)^{100}$.

***Solution.*** Taking $u = g(x) = x^3 - 1$ and $n = 100$ in (4), we have

$$\frac{dy}{dx} = \frac{d}{dx}(x^3 - 1)^{100} = 100(x^3 - 1)^{99}\,\frac{d}{dx}(x^3 - 1)$$

$$= 100(x^3 - 1)^{99} \cdot 3x^2 = 300x^2(x^3 - 1)^{99}$$

∎

**Why this example is in the book.** Without the Chain Rule you would have to expand $(x^3 - 1)^{100}$ by the binomial theorem into 101 terms, differentiate each, and then fail to recognize the answer. The Chain Rule produces the compact, factored form directly. Factored form is also the useful form: you can read off immediately that $dy/dx = 0$ at $x = 0$ and at $x = 1$.

---

### Example 4 — $f(x) = 1/\sqrt[3]{x^2 + x + 1}$

*Marked with the "V" icon: a video of this example is available.*

Find $f'(x)$ if

$$f(x) = \frac{1}{\sqrt[3]{x^2 + x + 1}}$$

***Solution.*** First rewrite $f$:

$$f(x) = (x^2 + x + 1)^{-1/3}$$

(The cube root is the power $\tfrac13$, and the reciprocal makes the exponent negative.) Thus, by Rule 4 with $n = -\tfrac13$ and $u = x^2 + x + 1$,

$$f'(x) = -\tfrac{1}{3}(x^2 + x + 1)^{-4/3}\,\frac{d}{dx}(x^2 + x + 1)$$

$$= -\tfrac{1}{3}(x^2 + x + 1)^{-4/3}(2x + 1)$$

∎

**The exponent arithmetic.** $n - 1 = -\tfrac13 - 1 = -\tfrac43$. This is the single most common slip in these problems. If you prefer, the answer can also be written $f'(x) = -\dfrac{2x + 1}{3(x^2 + x + 1)^{4/3}}$.

**Rewrite before you differentiate.** You could use the Quotient Rule on $1/\sqrt[3]{\cdots}$ (and you would still need the Chain Rule for the denominator's derivative). Turning roots and reciprocals into powers first means one application of Rule 4 does the whole job. The same advice was given in Section 3.1 for $1/\sqrt{x}$-type terms; now it applies to roots of *expressions*.

---

### Example 5 — $g(t) = \left(\dfrac{t - 2}{2t + 1}\right)^9$

Find the derivative of the function

$$g(t) = \left(\frac{t - 2}{2t + 1}\right)^9$$

***Solution.*** Combining the Power Rule, Chain Rule, and Quotient Rule, we get

$$g'(t) = 9\left(\frac{t - 2}{2t + 1}\right)^8\frac{d}{dt}\left(\frac{t - 2}{2t + 1}\right)$$

Now the inner derivative by the Quotient Rule (denominator times derivative of numerator, minus numerator times derivative of denominator, over the denominator squared):

$$= 9\left(\frac{t - 2}{2t + 1}\right)^8\frac{(2t + 1)\cdot 1 - 2(t - 2)}{(2t + 1)^2}$$

The numerator of the second fraction is $2t + 1 - 2t + 4 = 5$, so

$$= 9\,\frac{(t - 2)^8}{(2t + 1)^8}\cdot\frac{5}{(2t + 1)^2} = \frac{45(t - 2)^8}{(2t + 1)^{10}}$$

∎

**Layering.** This example is a template for most of the exercises: identify the **outermost** operation (here: raise to the 9th power), apply its rule, and leave the inner derivative as a $\frac{d}{dt}(\cdots)$ placeholder; then handle the placeholder with whatever rule fits the inner function (here: the Quotient Rule). Writing the placeholder explicitly, as Stewart does, keeps you from forgetting it. Note the clean simplification: a linear-over-linear function always has a constant-over-square derivative ($\frac{d}{dt}\frac{at+b}{ct+d} = \frac{ad - bc}{(ct+d)^2}$, Exercise 26 of Section 3.2), here $\frac{1\cdot 1 - (-2)\cdot 2}{(2t+1)^2} = \frac{5}{(2t+1)^2}$.

---

## Why the Chain Rule is the most important rule for applications

**Sensitivities multiply.** Most real quantities depend on what you control only *through* intermediate quantities. Profit depends on sales, which depend on price; a portfolio's value depends on asset prices, which depend on interest rates; a neural network's loss depends on its output, which depends on each layer's weights. The Chain Rule says the total sensitivity is the product of the link sensitivities:

$$\frac{d(\text{profit})}{d(\text{price})} = \frac{d(\text{profit})}{d(\text{sales})}\cdot\frac{d(\text{sales})}{d(\text{price})}$$

where each factor is the rate of change of one link of the chain with respect to the next.

**Three places you will meet it again.**
- **Probability (change of variables).** If $X$ has density $f_X$ and $Y = g(X)$ with $g$ increasing and differentiable, then the cumulative distribution function is $F_Y(y) = F_X(g^{-1}(y))$, and differentiating by the Chain Rule gives the density $f_Y(y) = f_X(g^{-1}(y))\cdot\frac{d}{dy}g^{-1}(y)$. This is how the lognormal density of stock prices is derived from the normal density of log-returns.
- **Finance (duration).** A bond's price $P$ depends on its yield $y$, and the yield depends on, say, the central bank rate $r$. The rate sensitivity is $\frac{dP}{dr} = \frac{dP}{dy}\cdot\frac{dy}{dr}$: duration times the pass-through of rates into yields.
- **Machine learning (backpropagation).** Training a neural network is the Chain Rule applied to a chain of hundreds of compositions, organized so that the products of link derivatives are computed from the outside in, exactly the order of the Note above.

Part B continues with longer chains ("the reason for the name") and the full proof.

---

*End of Unit 1 of Section 3.4. Unit 2 covers Examples 6–9 (the Product Rule before the Chain Rule, with Figure 1; $e^{\sin x}$; the derivative of $a^x$, Formulas 5 and 6; chains of three or more links), and the full proof of the Chain Rule (Equations 7–9). Unit 3 gives all the Section 3.4 exercises (1–96) and the Applied Project "Where Should a Pilot Start Descent?"*
