// Written by tools/merge-batch.js from tools/notes-index.json: run it again rather than editing this file.
window.CalcHints = Object.assign(window.CalcHints || {}, {
 "ch03/01c_exercises_3.1": {
  "23": "Don't reach for a quotient rule: the denominator is a single power, $x^{1/2}$. Divide each term of the numerator by it to get a sum of powers of $x$ (exponents $\\tfrac32$, $\\tfrac12$, $-\\tfrac12$), then apply the Power Rule term by term.",
  "31": "Here the variable is $y$, and $A$ and $B$ are constants. Rewrite $\\dfrac{A}{y^{10}}$ as $Ay^{-10}$; then the first term needs the Power Rule and the second is a constant times $e^y$.",
  "35": "Differentiate term by term ($x^4$ by the Power Rule, $2e^x$ by the Constant Multiple Rule) and evaluate at $x = 0$ to get the tangent slope $m$. The normal through the same point $(0, 2)$ has slope $-1/m$.",
  "46": "Write both radicals as powers: $G(r) = r^{1/2} + r^{1/3}$. Apply the Power Rule once for $G'$ and again for $G''$, and be careful that subtracting 1 from a fractional or negative exponent makes it more negative.",
  "49": "Velocity is $v = ds/dt$ and acceleration is $a = dv/dt$. For (c), first solve $v(t) = 0$ for $t$ (keep only $t \\ge 0$), then plug that time into $a(t)$.",
  "51": "A horizontal tangent means $y' = 0$. Compute $y'$, factor out the common constant, and factor the remaining quadratic to find the $x$-values; then substitute back into the original equation to get the points.",
  "59": "The point $(0, -4)$ is not on the parabola, so let the point of tangency be $(a, a^2)$. The tangent there has slope $2a$; require that the line through $(a, a^2)$ with that slope also passes through $(0, -4)$, and solve the resulting equation for $a$.",
  "73": "Rewrite the line as $y = -2x + b$, so its slope is $-2$. Tangency at $x = 2$ gives two conditions: the parabola's slope at $x = 2$ equals $-2$ (this finds $a$), and the line and parabola have the same $y$-value at $x = 2$ (this finds $b$).",
  "77": "Compare the limit with $f'(a) = \\lim_{x\\to a}\\frac{f(x) - f(a)}{x - a}$ (Equation 2.7.5). Which function $f$ and which number $a$ make this limit a derivative? Then use the Power Rule instead of algebra."
 },
 "ch03/02c_section_3.2_exercises": {
  "11": "You don't need the Product Rule here. Rewrite each factor with powers, $\\frac{1}{y^2} - \\frac{3}{y^4} = y^{-2} - 3y^{-4}$, multiply out against $y + 5y^3$, and then use the Power Rule on each term.",
  "25": "Clear the compound fraction before you differentiate. Multiply the top and bottom by $x$ to get $\\dfrac{x^2}{x^2 + c}$, then apply the Quotient Rule, remembering that $c$ is a constant.",
  "33": "Use the Product Rule on $2x \\cdot e^x$ and evaluate the derivative at $x = 0$ to get the tangent slope $m$. The normal line passes through the same point with slope $-1/m$.",
  "36": "Apply the Quotient Rule with numerator $x$ and denominator $1 + x^2$, simplify the numerator, then substitute $x = 3$ for the slope. Point-slope form through $(3, 0.3)$ finishes part (a).",
  "40": "For $f'$, use the Quotient Rule and simplify the numerator fully (it comes out as $1 - x^2$). For $f''$, apply the Quotient Rule again to that result. The denominator's derivative needs care: expand $(x^2+1)^2$ first, or factor out common powers of $x^2 + 1$ after differentiating.",
  "43": "Write each rule symbolically before substituting: $(fg)' = fg' + gf'$ and $(f/g)' = (gf' - fg')/g^2$. For (c) the roles swap, so $f$ is now the denominator. Plug in the four given numbers at $x = 5$ and watch the signs, since $g(5)$ is negative.",
  "45": "Product Rule with factors $e^x$ and $g(x)$: $f'(x) = e^x g'(x) + g(x) e^x$. Now set $x = 0$, using $e^0 = 1$.",
  "50": "Treat $f(x)$ as an unknown factor and leave $f'(x)$ in your answer. (a) is a product and (b), (c) are quotients. In (b) and (d), first rewriting with powers of $x$ (for example $x^{-2}f(x)$, or splitting (d) into $x^{-1/2} + x^{1/2}f(x)$) turns them into product problems.",
  "51": "The point $(1, 2)$ is not on the curve, so call the unknown point of tangency $(a, \\frac{a}{a+1})$. Write the tangent line there using $f'(a)$, require that it pass through $(1, 2)$, and solve the resulting equation for $a$. The number of solutions is the number of tangent lines.",
  "55": "For (a), group the product as $(fg)\\cdot h$ and apply the Product Rule once, then apply it again to the $(fg)'$ that appears. For (b), set all three equal to $f$ and collect the three identical terms. For (c), note that $e^{3x} = (e^x)^3$."
 },
 "ch03/03c_exercises_3.3": {
  "9": "This is a quotient with numerator $x$ and denominator $2 - \\tan x$. Apply the Quotient Rule and remember that the derivative of the denominator is $-\\sec^2 x$, so watch how that minus sign interacts with the minus in the rule.",
  "22": "You need the slope $f'(0)$. The function is a product of $e^x$ and $\\cos x$, so use the Product Rule, then evaluate at $x = 0$ using $\\sin 0 = 0$ and $\\cos 0 = 1$. Finish with the point-slope form through $(0, 1)$.",
  "29": "$H$ is a product of $\\theta$ and $\\sin\\theta$; the Product Rule gives $H'$ as a sum of two terms. For $H''$, differentiate each of those terms, and note that one of them is again a product.",
  "33": "Horizontal tangent means $f'(x) = 0$. Differentiate, solve the resulting equation for $\\cos x$, and then list every angle with that cosine, using an integer $n$ to describe the full periodic family of solutions.",
  "37": "Draw the right triangle formed by the ladder (the hypotenuse, 10 ft), the wall and the ground. The angle $\\theta$ is at the top, so $x$ is the side opposite $\\theta$: express $x$ as a function of $\\theta$ with a single trig function, then differentiate and substitute $\\theta = \\pi/3$.",
  "41": "Write $\\tan 6t = \\frac{\\sin 6t}{\\cos 6t}$. Then multiply and divide so that you get the factors $\\frac{\\sin 6t}{6t}$ and $\\frac{2t}{\\sin 2t}$, each of which tends to 1, and track the constant left over.",
  "45": "Divide numerator and denominator by $\\theta$. The numerator becomes $\\frac{\\sin\\theta}{\\theta}$, and the denominator becomes $1 + \\frac{\\tan\\theta}{\\theta}$; find the limit of $\\frac{\\tan\\theta}{\\theta}$ by writing it as $\\frac{\\sin\\theta}{\\theta}\\cdot\\frac{1}{\\cos\\theta}$.",
  "51": "Call the radius $r$. The arc length is $s = r\\theta$. For the chord, drop the perpendicular from the center to the chord: it splits the isosceles triangle into two right triangles with angle $\\theta/2$, which gives $d$ in terms of $r$ and $\\sin(\\theta/2)$. Then the ratio $s/d$ is a disguised form of Equation 2."
 },
 "ch03/04c_exercises_3.4": {
  "5": "The last operation on your calculator would be the exponential, so take $u = \\sqrt{x}$ as the inner function and $y = e^u$ as the outer. Then $dy/du$ is just $e^u$, and $du/dx$ is the Power Rule with exponent $\\tfrac12$.",
  "19": "The outermost operation is a product of two factors, so start with the Product Rule and leave each factor's derivative as a placeholder. Each placeholder is then a Rule 4 job; at the end, factor out the lowest power of $(2x-5)$ and of $(8x^2-5)$.",
  "23": "The exponential is outermost, so the derivative starts with $e^{x\\cos x}$ copied unchanged. The inner function $x\\cos x$ is itself a product, so its derivative needs the Product Rule.",
  "37": "There are three layers: squaring, then cotangent, then sine. Write $y = [\\cot(\\sin\\theta)]^2$ and peel from the outside in, producing one factor per layer (and remember $\\frac{d}{du}\\cot u = -\\csc^2 u$).",
  "55": "Rewrite the curve as $y = 2(1 + e^{-x})^{-1}$ and use Rule 4; the inner derivative of $1 + e^{-x}$ needs the Chain Rule once more because of the $-x$ in the exponent. Evaluate the slope at $x = 0$ before writing the point-slope equation.",
  "59": "Differentiate and look for a common factor: both terms of $f'(x)$ contain $\\cos x$. Set the factored derivative equal to zero and solve each factor separately, remembering that $\\sin x$ can never be less than $-1$.",
  "61": "Write $F'(5) = f'(g(5))\\,g'(5)$ and first find the number $g(5)$ from the data. The outer derivative must be taken at that value, not at 5; one of the given numbers is never needed.",
  "65": "For each composite, read the inner value at $x = 1$ from the graph first, then find the slopes of the line segments at the points you need. Before multiplying, check whether the outer function has a corner at the inner value, because then its derivative does not exist there.",
  "67": "In (a) the inner function is $e^x$ and the outer is the unknown $f$; in (b) it is the other way round. Leave $f'$ as a symbol and evaluate it at whatever is inside.",
  "75": "Compute the first four derivatives of $\\cos 2x$: each one brings out a factor of 2 and moves through the cycle $\\cos, -\\sin, -\\cos, \\sin$. Work out where 50 lands in that cycle of length 4.",
  "77": "Velocity is $ds/dt$. The constant 10 drops out, and the sine needs the Chain Rule with inner function $10\\pi t$, whose derivative is a constant.",
  "84": "For (a), say what each derivative measures in words and units: one is a rate with respect to the radius, the other with respect to time. For (b), $V$ depends on $t$ only through $r$, so apply the Chain Rule to $V = \\tfrac43\\pi r^3$.",
  "93": "An angle of $\\theta$ degrees is $\\frac{\\pi\\theta}{180}$ radians, and the calculus formula $\\frac{d}{dx}\\sin x = \\cos x$ assumes radians. So write the degree-sine as the radian sine of the inner function $\\frac{\\pi}{180}\\theta$ and differentiate."
 },
 "ch03/05c_exercises_3.5": {
  "15": "Differentiate the left side with the Chain Rule: the derivative of $e^{x/y}$ is $e^{x/y}$ times the derivative of the exponent $x/y$. That inner derivative needs the Quotient Rule, $\\frac{d}{dx}\\left(\\frac{x}{y}\\right) = \\frac{y - xy'}{y^2}$. Then gather every term containing $y'$ on one side and factor it out.",
  "27": "The right side is (expression)$^2$, so its derivative is $2(2x^2 + 2y^2 - x)\\cdot(4x + 4yy' - 1)$. Before solving for $y'$, substitute $x = 0$, $y = \\tfrac12$: the bracket $2x^2 + 2y^2 - x$ becomes a plain number, and the equation becomes a simple linear equation in $y'$.",
  "39": "Differentiate $2(x^2 + y^2)^2 = 25(x^2 - y^2)$ implicitly, then set $y' = 0$ directly in the differentiated equation instead of solving for $y'$ first. You will get a condition that factors as $x \\cdot (\\ldots) = 0$; combine each factor with the curve's equation, and think about whether the origin really has a horizontal tangent.",
  "47": "Use the Chain Rule form $\\frac{d}{dx}\\sin^{-1}u = \\frac{u'}{\\sqrt{1 - u^2}}$ with $u = 2x + 1$. Then expand $1 - (2x + 1)^2$ under the square root and factor it; the answer simplifies nicely. Note which $x$ make the expression under the root positive.",
  "61": "Find the slope of each family at a point $(x, y)$ in a form that does not contain the family's parameter. For $y = cx^2$, the slope is $2cx$; replace $c$ by $y/x^2$ using the curve's own equation. For $x^2 + 2y^2 = k$, implicit differentiation gives a slope with no $k$ in it. Then check the product of the two slopes.",
  "63": "Crossing the $x$-axis means $y = 0$: put that into the equation to find the two crossing points. Then find $y'$ by implicit differentiation (watch the Product Rule on $-xy$) and evaluate it at each point. Parallel lines have equal slopes.",
  "67": "Let $y = f^{-1}(x)$, so that $f(y) = x$. Differentiate this equation implicitly with respect to $x$ (Chain Rule on the left) and solve for $y'$. For (b), first work out which input of $f$ gives the output 5, since $(f^{-1})'(5)$ uses $f'$ at that input."
 },
 "ch03/06c_exercises_3.6": {
  "19": "Before differentiating, factor the argument: $e^{-x} + xe^{-x} = e^{-x}(1 + x)$. Then the log laws split $y$ into $\\ln e^{-x} + \\ln(1 + x)$, and $\\ln e^{-x}$ is simply $-x$.",
  "27": "For the derivative, use the Quotient Rule, with $\\frac{d}{dx}\\ln(x-1) = \\frac{1}{x-1}$ inside the derivative of the denominator. For the domain, write down both restrictions: the logarithm needs $x - 1 > 0$, and the denominator $1 - \\ln(x-1)$ cannot be $0$. Solve $\\ln(x - 1) = 1$ to find the point you must exclude.",
  "41": "Neither the Power Rule (the exponent isn't constant) nor the exponential rule (the base isn't constant) applies. Take $\\ln$ of both sides to get $\\ln y = x\\ln x$, differentiate both sides with respect to $x$ (Product Rule on the right side), then multiply through by $y = x^x$.",
  "43": "Same strategy as $x^x$: $\\ln y = \\sin x\\,\\ln x$. The left side differentiates to $y'/y$; on the right use the Product Rule, then multiply both sides by $y = x^{\\sin x}$.",
  "50": "Take natural logarithms of both sides to bring the exponents down: $y\\ln x = x\\ln y$. Differentiate implicitly, using the Product Rule on each side (remember $\\frac{d}{dx}\\ln y = \\frac{y'}{y}$), then collect the $y'$ terms on one side and solve.",
  "53": "Let $f(x) = \\ln x$ and write out the limit definition of $f'(1)$ using the increment $x$ in place of $h$. Since $\\ln 1 = 0$, the difference quotient is exactly the expression in the limit, so the limit equals $f'(1)$, which you can compute from Formula 2."
 },
 "ch03/07c_exercises_3.7": {
  "1": "Start by differentiating and factoring: $v(t) = 3t^2 - 24t + 36$ has a common factor of 3, and what remains factors nicely. The roots of $v$ are the rest times; use them to build a sign chart and to split $[0, 8]$ into pieces before adding up distances.",
  "15": "Differentiate $S = 4\\pi r^2$ with respect to $r$, then evaluate at $r = 1, 2, 3$. Look at how the three answers compare with each other: what kind of growth do they show as $r$ increases?",
  "19": "Current is the rate of flow of charge, so $I(t) = Q'(t)$. For the lowest current, notice that $Q'(t)$ is a quadratic opening upward, so its minimum is at the vertex (or where its own derivative is zero).",
  "21": "Solve Boyle's Law for the volume first, $V = C/P$, and differentiate with respect to $P$. For (b), ask how the size of $dV/dP$ changes as $P$ grows; for (c), substitute both $V$ and $dV/dP$ into $\\beta = -\\frac{1}{V}\\frac{dV}{dP}$.",
  "28": "Rewrite $f$ as a constant times a single power of the variable you are differentiating with respect to: for example, with $T$ and $\\rho$ fixed, $f = \\left(\\tfrac12\\sqrt{T/\\rho}\\right)L^{-1}$. Then use the Power Rule, and for part (b) only the sign of each derivative matters.",
  "31": "Apply the Quotient Rule to $A(x) = p(x)/x$, then try to rewrite the numerator using $A(x)$ itself: factor out $\\frac{1}{x}$ and compare $p'(x)$ with $p(x)/x$.",
  "35": "A stable population means it is not changing, so set both $dC/dt$ and $dW/dt$ equal to 0. Factor each right-hand side ($C$ out of the first, $W$ out of the second) and consider the cases that make each product zero."
 },
 "ch03/08c_exercises_3.8": {
  "3": "Growth proportional to size means $P(t) = 100e^{kt}$. Use $P(1) = 420$ to get $e^{k} = 4.2$, so $k = \\ln 4.2$. For the rate of growth in (c), remember $dP/dt = kP$, and for (d) set $P(t) = 10{,}000$ and take $\\ln$ of both sides.",
  "5": "Each part fits its own exponential through two table entries: put $t = 0$ at the earlier year, write $P(t) = P(0)e^{kt}$, and find $k$ from the later year (for example, $e^{50k} = 980/790$ in part (a)). Then evaluate at the target year and compare with the table; ask yourself whether the relative growth rate really stayed constant.",
  "9": "Start from $m(t) = 100e^{kt}$ and use the half-life: $m(30) = 50$ gives $k = -\\frac{\\ln 2}{30}$. Equivalently $m(t) = 100\\cdot 2^{-t/30}$, which makes (b) quick; for (c) set $m(t) = 1$ and solve with a logarithm.",
  "13": "Let $y = T - 75$, the gap between turkey and room; it obeys $dy/dt = ky$ with $y(0) = 110$. The half-hour reading gives $y(30) = 75$, which determines $k$ (keep time in minutes). Then evaluate at $t = 45$, and for (b) solve $75 + 110e^{kt} = 100$.",
  "19": "For (a) use $A_0\\left(1 + \\frac{r}{n}\\right)^{nt}$ with $A_0 = 3000$, $r = 0.05$, $t = 5$, and $n = 1, 2, 12, 52, 365$; the continuous case is the limit $A_0e^{rt}$. For (b), differentiate $A(t) = 3000e^{0.05t}$ and express the derivative in terms of $A$ itself."
 },
 "ch03/09c_exercises_3.9": {
  "12": "The snowball is a sphere, and the problem talks about its diameter, so write the surface area in terms of the diameter $D$ before differentiating: $S = 4\\pi r^2$ with $r = D/2$. Then differentiate with respect to $t$, and remember that a decreasing area means $dS/dt$ is negative.",
  "15": "Put the starting point at the corner of a right triangle: after $t$ hours one car is $60t$ miles south and the other $25t$ miles west. Relate the distance $z$ between them to those two legs with the Pythagorean Theorem, differentiate with respect to $t$, and find $z$ at $t = 2$ from the undifferentiated equation.",
  "19": "Start from $A = \\frac{1}{2}bh$. Both the base $b$ and the altitude $h$ change, so differentiating with respect to $t$ needs the Product Rule. Before substituting, use the snapshot $A = 100$, $h = 10$ to find the base at that moment.",
  "25": "The volume is $10$ m times the area of the trapezoidal cross-section of the water, so first express the water's top width as a function of its depth $h$. Each slanted side moves out $25$ cm over the full $50$ cm height, so similar triangles give the width at depth $h$. Work in one unit (meters) throughout.",
  "27": "The cone's base diameter equals its height, so its radius is $r = h/2$ at every moment. Substitute that into $V = \\frac{1}{3}\\pi r^2 h$ to get $V$ in terms of $h$ alone before you differentiate, just as in Example 3.",
  "31": "Both $P$ and $V$ change with time while their product stays equal to the constant $C$. Differentiate $PV = C$ with the Product Rule to get a relation between $dP/dt$ and $dV/dt$, then substitute the snapshot values.",
  "37": "Draw a right triangle: the horizontal leg is the fixed $4000$ ft, the vertical leg is the rocket's height $h$, and the hypotenuse is the camera-to-rocket distance. For (a), differentiate the Pythagorean relation. For (b), relate the angle of elevation to $h$ with $\\tan\\theta = h/4000$ and differentiate; you will need $\\cos\\theta$ at the moment $h = 3000$.",
  "43": "Let $\\theta$ be the angle at the center of the track between the runner and the friend. The Law of Cosines gives the distance between them in terms of $\\theta$, with sides $100$ and $200$. The runner's speed tells you $d\\theta/dt$ (arc speed divided by radius), and the snapshot distance of $200$ m tells you $\\cos\\theta$."
 },
 "ch03/10c_exercises_3.10": {
  "3": "You need just three numbers: $a = \\pi/2$, $f(\\pi/2)$ and $f'(\\pi/2)$. Recall that $\\cos(\\pi/2) = 0$ and $\\frac{d}{dx}\\cos x = -\\sin x$, then substitute into $L(x) = f(a) + f'(a)(x - a)$.",
  "5": "First find $L(x)$ for $\\sqrt{1 - x}$ at $a = 0$ (Chain Rule for the derivative). Then work out which $x$ makes $\\sqrt{1 - x}$ equal $\\sqrt{0.9}$: it is $x = 0.1$, not $0.9$. Plug that $x$ into $L$.",
  "9": "Write $f(x) = (1 + 2x)^{-4}$ and use the Chain Rule to get $f'(0)$; together with $f(0) = 1$ this confirms $1 - 8x$. For the accuracy part, graph $y = f(x) \\pm 0.1$ along with $y = 1 - 8x$ and find where the line leaves the band, as in Example 2.",
  "13": "A differential is the derivative times the differential of the variable: $dy = f'(u)\\,du$ in (a) and $dy = f'(r)\\,dr$ in (b). Use the Quotient Rule for (a) and the Chain Rule for (b), and remember to attach $du$ or $dr$.",
  "15": "Differentiate $e^{x/10}$ with the Chain Rule (the inner function is $x/10$) to get $dy = f'(x)\\,dx$. Then substitute $x = 0$ and $dx = 0.1$.",
  "29": "Linearize $f(x) = \\sec x$ at $a = 0$. Find $f(0)$ and $f'(0) = \\sec 0\\,\\tan 0$; the slope there turns out to be special, so see what $L(0.08)$ becomes.",
  "33": "Write $V = x^3$ and $S = 6x^2$ as functions of the edge length $x$. Then $dV = 3x^2\\,dx$ and $dS = 12x\\,dx$ with $x = 30$ and $dx = 0.1$. For the relative error, divide by $V$ or $S$ itself and watch the powers of $x$ cancel.",
  "40": "Take the differential of $F = kR^4$ and divide by $F$: the constant $k$ and most of the powers of $R$ cancel, leaving $dF/F$ as a multiple of $dR/R$. Then put $dR/R = 0.05$ into that relation.",
  "43": "The linearization needs only $f(1)$, which is given, and $f'(1)$, which you can read off the graph at $x = 1$. For part (b), ask whether $f'$ is increasing or decreasing; that tells you the concavity of $f$, which says whether the tangent line lies above or below the curve."
 },
 "ch03/11c_exercises_3.11": {
  "9": "Write both $\\cosh x$ and $\\sinh x$ with their exponential definitions over the common denominator $2$ and add. Watch which of $e^{x}$ and $e^{-x}$ survives and which cancels.",
  "15": "You could expand $\\sinh 2x$ in exponentials, but the addition formula for $\\sinh(x + y)$ (Exercise 11) gets there faster. Choose $y$ well.",
  "17": "Use the exponential form $\\tanh u = \\dfrac{e^u - e^{-u}}{e^u + e^{-u}}$ with $u = \\ln x$, and simplify with $e^{\\ln x} = x$ and $e^{-\\ln x} = 1/x$. Then clear the small fractions by multiplying the top and bottom by $x$.",
  "35": "This is $e^u$ with $u = \\cosh 3x$, so the Chain Rule is used twice: once for the exponential and once more for the $3x$ inside $\\cosh$. Remember that the derivative of $\\cosh$ is $+\\sinh$.",
  "45": "Use the Product Rule on the first term, with $\\frac{d}{dx}\\sinh^{-1}u = \\frac{1}{\\sqrt{1 + u^2}}\\,u'$ and $u = x/3$. Rewrite $\\sqrt{1 + x^2/9}$ as $\\frac{1}{3}\\sqrt{9 + x^2}$ before comparing with the derivative of the second term. Some terms are designed to cancel.",
  "51": "The right pole stands at $x = 7$, so the slope in (a) is $y'(7)$, found with the Chain Rule. For (b), the slope is the tangent of the angle the line makes with the horizontal. The pole is vertical, so the angle you want is the complement of that one.",
  "53": "For (a), differentiate twice: each derivative swaps $\\sinh mx$ and $\\cosh mx$ and brings out a factor of $m$. For (b), read off $m$ from $y'' = 9y$, then use $\\sinh 0 = 0$ and $\\cosh 0 = 1$ so that each initial condition fixes one constant."
 },
 "ch04/01c_exercises_4.1": {
  "9": "Notice that 2 has to be both the absolute minimum and a local minimum, so the lowest point of the whole graph must be an interior valley at x = 2. Then arrange a smaller valley at 4 and a peak at 3, and make sure the curve climbs at the end so the right endpoint 5 is higher than everything else.",
  "11": "Start from one peak shape and change only how the graph behaves at x = 2: a smooth rounded top for (a), a sharp corner like an upside-down |x − 2| for (b), and for (c) a filled dot at x = 2 placed above where the two sides of the curve are heading.",
  "13": "For (a), use the fact that a minimum can escape through an open dot: let the graph head toward its lowest height at a point where the function takes some other value. For (b), a single jump somewhere in the middle is enough, as long as the highest and lowest heights are actually reached at filled points.",
  "25": "First find the domain of 1 − √x, and note that it has a closed end at 0 but no right end. The graph is y = √x reflected in the x-axis and shifted up 1, so ask which way it moves as x increases from 0.",
  "39": "Differentiate with the Product Rule, then factor out the lowest powers, x^(−1/5) and (x − 4), so that f′ becomes a single fraction. Critical numbers come from the zeros of the numerator and from points in the domain where the denominator is zero.",
  "41": "Differentiate and factor out −2 sin θ; what remains is (1 − cos θ). Each factor gives its own family of solutions, and you should check whether the two families overlap.",
  "49": "The derivative 6x² − 6x − 12 factors as 6(x − 2)(x + 1). Check that both roots lie in (−2, 3), then evaluate f at those two roots and at both endpoints, and compare the four numbers.",
  "67": "No interval is given, so the domain itself is the interval: solve x − x² ≥ 0 to get a closed interval. When you differentiate, put f′ over the common denominator √(x − x²) before you look for zeros, and remember that the endpoints are candidates too.",
  "78": "The derivative of a cubic is the quadratic 3ax² + 2bx + c, so the number of critical numbers is set by its discriminant 4b² − 12ac. Choose a simple example for each sign of the discriminant, such as x³ − x, x³ and x³ + x."
 },
 "ch04/02b_exercises_4.2": {
  "5": "The endpoint values match, so the trouble must lie in another hypothesis. Compute $f'(x)$ and ask where it fails to exist inside $(-1, 1)$.",
  "11": "A polynomial meets both hypotheses automatically. Find the secant slope $\\frac{f(1)-f(-1)}{2}$ first, then set $f'(c)$ equal to it and keep only solutions inside $(-1,1)$.",
  "19": "Suppose there were two roots in $[-2,2]$ and apply Rolle's Theorem between them. Then check the sign of $3x^2 - 15$ on that interval to see whether the derivative can vanish there.",
  "23": "Write $f(4) - f(1) = f'(c)(4-1)$ for some $c$ between 1 and 4, then use the lower bound on $f'(c)$, just as Example 5 uses an upper bound.",
  "25": "If such an $f$ existed, the MVT on $[0,2]$ would force $f'(c)$ to equal one specific secant slope for some $c$. Compute that slope and compare it with the given bound.",
  "35": "The difference $f(t) = g(t) - h(t)$ is zero both at the start and at the finish. Which theorem about a function with equal endpoint values then applies, and what does $f'(c)=0$ say about the two speeds?"
 },
 "ch04/03c_exercises_4.3": {
  "5": "The picture shows f′, not f, so look only at where the curve is above or below the x-axis. A crossing from below to above marks a valley of f, and a crossing from above to below marks a peak.",
  "7": "An inflection point of f needs f″ to change sign. Go through each place where the graph meets the x-axis and ask whether it actually crosses there or only touches and turns back.",
  "11": "Factor f′(x) = 4x³ − 4x as 4x(x − 1)(x + 1) and build a sign chart over the three critical numbers. For concavity, f″(x) = 12x² − 4 changes sign at x = ±1/√3.",
  "17": "Write f(x) = (ln x)·x^(−1/2) and use the Product Rule. Putting the result over x^(3/2) shows that the sign of f′ is the sign of 2 − ln x. Treat f″ the same way, and remember the domain is x > 0.",
  "25": "Start by placing the three horizontal tangents at x = 0, 2 and 4, and label each one peak or valley from the sign pattern of f′. Then bend the curve between them so the concavity switches at x = 1 and x = 3.",
  "31": "Answer (a) and (b) from where the f′ graph sits above or below the axis. Answer (c) and (d) from where the f′ graph is rising or falling: its peaks and troughs are the inflection points of f.",
  "39": "Differentiate x(x + 3)^(1/2) with the Product Rule and combine everything over a single factor of 2√(x + 3). Don't forget that the domain begins at x = −3, which affects both the sign chart and the sketch.",
  "41": "Expand first to C(x) = x^(4/3) + 4x^(1/3) and differentiate term by term. Then factor out the lowest power of x. The critical numbers include a value where C′ does not exist, so look at how the graph behaves there.",
  "51": "Let t = −1/(x + 1) and take the one-sided limits at x = −1 separately, because the two sides behave very differently. For f″, simplify until the sign depends on a single linear factor in x.",
  "59": "Have the CAS compute f″ symbolically. Then graph it, or solve f″(x) = 0 numerically, and find where it changes sign. Zoom in on each crossing until you can read the first decimal place.",
  "60": "Pay attention to the domain first: the denominator vanishes at x = −1, so the intervals of concavity are separated there as well as at the zeros of f″. Graph f″ on each side of −1 separately.",
  "63": "Each difference is roughly the rate of learning during that hour. Ask whether an extra hour of study is worth more near the start or near the end of a long session, and then turn that answer into a statement about K′ and K″.",
  "64": "With a constant inflow, the depth rises fastest where the mug is narrowest and slowest where it is widest. Follow the width from the bottom of the mug to the top, and this tells you whether the slope of the depth graph is increasing or decreasing at each stage.",
  "67": "Turn the information into four equations: f(−2) = 3, f(1) = 0, f′(−2) = 0 and f′(1) = 0. Solve this linear system for a, b, c and d, then check with f″ that −2 really gives a maximum and 1 a minimum.",
  "75": "Let f(x) = tan x − x, so f(0) = 0, and compute f′(x) = sec²x − 1 = tan²x. Since this is positive on (0, π/2), the I/D Test gives the inequality."
 },
 "ch04/04c_exercises_4.4": {
  "1": "Substitute the limiting values of each piece and write down the resulting symbol (such as 0/0, 0/infinity, 1/infinity). Only 0/0 and infinity/infinity are indeterminate; every other quotient here has a definite value you can name.",
  "21": "Check that top and bottom both vanish at 0, then differentiate. After one round you still have 0/0, so look at what is left before deciding to go again.",
  "29": "This is 0/0, so one application of the rule turns it into a limit you already know from Chapter 2. Alternatively, multiply top and bottom by 1 + cos x and use sin^2 x = 1 - cos^2 x.",
  "43": "Rewrite the product as a quotient with the exponential in the denominator: x^3 / e^{x^2}. Each round of the rule lowers the power of x upstairs while the exponential downstairs keeps its form, so simplify after every step.",
  "48": "Both terms blow up, so write csc x and cot x in terms of sin x and cos x and combine them over the common denominator sin x. The resulting quotient is 0/0.",
  "55": "Call the expression y and take the natural log: ln y = ln(1 - 2x)/x, which is 0/0. Find the limit of ln y first, and remember to exponentiate at the end.",
  "69": "Start with n = 1 and n = 2 to see the pattern: each application of the rule lowers the power of x by one and leaves e^x unchanged. After n applications, what is in the denominator? (A short induction makes this rigorous.)",
  "81": "Treat h as the variable and x as a constant; numerator and denominator both go to 0 as h goes to 0. When you differentiate with respect to h, watch the Chain Rule sign on f(x - h)."
 },
 "ch04/05c_exercises_4.5": {
  "5": "Factor y = x^3(x + 4) for the intercepts, and factor y' = 4x^2(x + 3). One of the two critical numbers comes from a squared factor, so check whether y' really changes sign there before calling it an extremum.",
  "9": "Divide the numerator and denominator by x to get the horizontal asymptote. Then work out the sign of x/(x - 1) on each side of x = 1 to see which way each branch heads near the vertical asymptote.",
  "17": "The denominator x^2 + 3 is never zero, so there is no vertical asymptote, and the function is even. Work out y' and y'' and keep each one factored. The sign of y'' then comes down to the sign of a simple quadratic in x.",
  "19": "Start with the domain: 5 - x must be nonnegative. Differentiate with the Product Rule, then put everything over the common denominator 2√(5 - x) so that the sign of y' depends on one linear numerator.",
  "33": "x tan x is a product of two odd functions, so it is even. Next, look at what tan x does as x approaches ±π/2 from inside the interval; that gives you the asymptotes before you compute any derivatives.",
  "41": "Find the limits as x → ∞ and as x → -∞ separately. Each one is a different horizontal asymptote. When you compute y'', write it as a fraction with e^{-x} factors and look for the one factor that changes sign.",
  "57": "The numerator's degree is one more than the denominator's, so use polynomial long division of x^2 + 1 by x + 1. The quotient you get is the line, and the remainder term tends to 0."
 },
 "ch04/06c_exercises_4.6": {
  "11": "The limit as x → 0⁺ is of the form 0 · (−∞); rewrite x² ln x as ln x divided by 1/x² so l'Hospital's Rule applies. For the exact minimum, factor x out of f′(x) and set the remaining factor to zero.",
  "13": "List every factor with its power: even powers in the numerator mean the graph touches the axis there, odd powers mean it crosses. Even or odd powers in the denominator decide whether the two sides of a vertical asymptote go the same way or opposite ways. Compare the degrees of top and bottom to get the end behavior before you zoom anywhere.",
  "23": "Write x^{1/x} as e^{(ln x)/x}. The limits at 0⁺ and at ∞ then reduce to limits of (ln x)/x, and differentiating the exponent shows where the function stops increasing.",
  "30": "The domain depends on the sign of c. Ask when x² + c > 0 for every x and when it fails near x = 0. Then compute f′ and f″ as formulas in c and see where their signs change.",
  "31": "Treat c = 0 separately. For c ≠ 0, substitute u = cx: the curve is a horizontally and vertically rescaled copy of y = u/(1 + u²), so locate that curve's extrema and inflection points and translate them back in terms of c.",
  "34": "Set f′(t) = 0 and solve for t by taking logarithms of the ratio of the two exponentials. That gives the time of peak concentration as a formula in a and b, which you can then study as b grows."
 },
 "ch04/07c_exercises_4.7": {
  "13": "Call the base side x and the height h; the material used is x^2 + 4xh = 1200. Solve that for h, substitute into V = x^2 h, and write down the interval of allowed x before you differentiate.",
  "16": "In (a), fix the area A = xy, write the perimeter as a function of x alone, and show its only critical number is x = sqrt(A). For (b), do the reverse: fix the perimeter and write the area as a function of one side.",
  "17": "Minimize the squared distance x^2 + y^2 rather than the distance, after replacing y by 4x + 7. That leaves a quadratic in x whose vertex gives the answer.",
  "19": "Use the ellipse to write y^2 = 4 - 4x^2, so the squared distance to (1, 0) becomes a function of x only. Remember that x must stay in [-1, 1], and compare the critical value with the values at the endpoints.",
  "22": "Put the corner of the rectangle in the first quadrant at (x, y), so its area is 4xy. Then solve the ellipse equation for y, or set x = a cos t, y = b sin t and use a double-angle identity.",
  "30": "Let the rectangle have width 2r (so the semicircle has radius r) and height h. Count only the edges that are actually on the outside of the window in the 30-ft perimeter, use that to eliminate h, then maximize the rectangle's area plus the half-disc's area.",
  "33": "If x metres go to the square, the side of the square is x/4 and the side of the triangle is (10 - x)/3. Write the total area on the closed interval 0 <= x <= 10, and remember that cutting nothing off is allowed, so check both endpoints.",
  "49": "Put the weaker source at 0 and the stronger at 10, so the illumination at x is proportional to k/x^2 + 3k/(10 - x)^2. Setting the derivative to zero gives a ratio of cubes, so take cube roots.",
  "50": "Write the line through (3, 5) with slope m < 0 and find its two intercepts in terms of m. The area of the triangle it cuts off is half their product; minimize that over m < 0.",
  "53": "For (a), differentiate c(x) = C(x)/x with the Quotient Rule and set the numerator to zero; it rearranges directly into C'(x) = C(x)/x. For (b)(ii), use that same equation rather than differentiating c from scratch.",
  "55": "The two (price, attendance) pairs give two points on a line; find attendance as a linear function of price, or price as a linear function of attendance. Then revenue = price times attendance is a quadratic, so find its vertex and check that the attendance there does not exceed 55,000.",
  "63": "Put the surface on the x-axis, with A at height a above it and B at depth b below it, and let C = (x, 0). The time is the distance AC/v1 plus the distance CB/v2. When you set dT/dx = 0, each of the two fractions you get is the sine of one of the angles.",
  "69": "If P is at distance x from A, then theta is pi minus the two angles that the lines to the far ends make with AB. Write each of those angles as an arctangent in x, then differentiate."
 },
 "ch04/08b_exercises_4.8": {
  "4": "At each starting point, picture the tangent line to the curve and see where it meets the x-axis. Start by checking whether the tangent there is horizontal, because then it never meets the axis at all.",
  "24": "Move everything to one side, so f(x) = x^2(4 - x^2) - 4/(x^2 + 1). f is even, so once you find the positive roots on a graph, the negative ones are their mirror images.",
  "31": "Before you iterate, work out f'(1) for f(x) = x^3 - 3x + 6. Then ask what the tangent line at x = 1 looks like and where it would meet the x-axis.",
  "37": "Inflection points are where y'' changes sign. Find y'' for y = e^{cos x}, factor out the exponential, which is never zero, and use Newton's method on the factor that is left.",
  "41": "Put A = 18000, R = 375 and n = 60 into the annuity formula and clear the denominator and the negative power by multiplying through by x(1 + x)^60. For Newton's method, start from a small positive rate such as 1% a month, not from x = 0."
 },
 "ch04/09b_exercises_4.9": {
  "13": "Divide each term of the numerator by u^2 before doing anything else, writing the root as a fractional power. You get two plain powers of u, and the power rule handles each one.",
  "21": "Antidifferentiate term by term with the power rule, then put x = 0 into the result. Because every power term is zero there, the constant must equal the given value F(0).",
  "23": "Antidifferentiate twice. The first constant becomes a linear term Cx after the second step, so the general answer has two arbitrary constants.",
  "39": "Find f' first and use f'(0) to fix its constant before antidifferentiating again. Watch the signs: the antiderivative of sin is -cos, and the antiderivative of cos is sin.",
  "49": "Look at the x-values where f crosses zero. An antiderivative must have a horizontal tangent at each of them, and it must rise wherever f is positive. See which candidate passes both tests.",
  "53": "On each interval f' is constant, so f is a straight line there with that slope. Start at (0, -1) and join the segments end to end so that f stays continuous.",
  "57": "Position is an antiderivative of velocity, so antidifferentiate each trig term (being careful with signs) and use s(0) to find the constant. Remember that cos 0 = 1, not 0.",
  "65": "Use a = -9.8 to write v(t) and s(t) in terms of v0 and s0. Then expand both sides of the identity as polynomials in t and compare them.",
  "73": "Convert both speeds to ft/s first (multiply mi/h by 22/15). With constant acceleration, v(t) = at + v0, so set v(5) equal to the final speed."
 },
 "ch05/01c_exercises_5.1": {
  "2": "First read $f$ at $x = 0, 2, 4, \\dots, 12$ (and at the odd midpoints $1, 3, \\dots, 11$ for $M_6$); each sum is just $\\Delta x = 2$ times the sum of six heights. For (b) and (c), ask whether $f$ is increasing or decreasing: that alone decides which endpoint sits highest on each subinterval.",
  "5": "Write down $\\Delta x = 3/n$ and the endpoints $x_i = -1 + i\\,\\Delta x$ before computing anything. Because $1 + x^2$ falls on $[-1, 0]$ and rises on $[0, 2]$, a sketch is the only reliable way to judge which rectangles overshoot and which fall short.",
  "11": "Since her speed only increases, on each half-second interval the smallest velocity is at the start and the largest is at the end. Multiply each reading by $\\Delta t = 0.5$ s and add, once with the left readings and once with the right.",
  "15": "Read the velocity off the graph at evenly spaced times (every second, say), then treat each rectangle's area, velocity times time, as a distance. The curve is decreasing, so left and right readings give an upper and a lower bound, and their average is a good estimate.",
  "21": "Match the sum against $\\sum f(x_i)\\,\\Delta x$: decide which factor plays the role of $\\Delta x$, then read $x_i = a + i\\,\\Delta x$ off the argument of $\\tan$. That tells you $a$, $b$ and $f$."
 },
 "ch05/02c_exercises_5.2": {
  "5": "With four subintervals on [0, 8] each width is 2, so you only need f at 0, 2, 4, 6, 8 (endpoints) or 1, 3, 5, 7 (midpoints). Read those heights off the grid, remembering that values below the axis are negative.",
  "9": "Find Δx = (10 − 2)/4 first, then list the midpoints of the four subintervals. Evaluate √(x³ + 1) at each midpoint, add, and multiply the total by Δx.",
  "19": "Compare the expression with Σ f(xᵢ*) Δx: whatever is multiplying Δx is f evaluated at the sample point. Replace xᵢ* by x to read off the integrand, and use the given interval for the limits.",
  "23": "Set Δx = 2/n and xᵢ = 2i/n, then write f(xᵢ) = 2 − 4i²/n². Split the sum, pull the constants (including powers of n) out front, and use the formulas for Σ1 and Σi².",
  "33": "Break each interval into pieces where the graph is a simple shape (rectangle, triangle, trapezoid). Count area above the x-axis as positive and area below it as negative, then add the pieces.",
  "37": "Use linearity to split the integral into ∫1 dx plus ∫√(9 − x²) dx. The second graph is part of a circle of radius 3; decide which fraction of the disc lies over [−3, 0].",
  "47": "First combine the two integrals with the same integrand over adjacent intervals using Property 5. Then, to subtract the integral over [−2, −1], think of which interval is left after removing that piece.",
  "49": "Use Property 2 to split the integral of the sum, then Property 3 to move the constants 2 and 3 in front. Substitute the two given values.",
  "53": "Find the smallest and largest values of √(1 + x²) on [−1, 1]; where does x² take its minimum and maximum there? Then apply Property 8, using the length of the interval."
 },
 "ch05/03c_exercises_5.3": {
  "3": "Every piece of this graph is a rectangle, triangle or trapezoid, so add up the signed areas from 0 onward one grid square at a time. The function g goes up exactly where f is above the axis, so its largest value comes where f crosses from positive to negative.",
  "9": "The integrand is continuous and the upper limit is just the variable y, so FTC1 applies directly. Swap the dummy variable t for y and you are done; no Chain Rule factor is needed.",
  "13": "The upper limit is the composite 1/x, so treat the integral as an outer function of u = 1/x. Use FTC1 on the outer part, then multiply by du/dx.",
  "17": "The variable sits in the lower limit, so first swap the limits and change the sign to put 1 − 3x on top. Then use FTC1 together with the Chain Rule, and keep careful track of the two minus signs.",
  "51": "Use FTC2 with the antiderivative x^4/4. To interpret the answer, split the interval at x = 0, where x^3 changes sign: the part on [−1, 0] counts as negative and the part on [0, 2] as positive.",
  "53": "Following the given hint, split the integral at 0 and flip the first piece so that each integral has a constant lower limit. Then differentiate each piece with FTC1 and the Chain Rule, remembering the inner derivatives 2 and 3.",
  "62": "By FTC1, Si'(x) = (sin x)/x, so the local maxima of Si come where this derivative changes from positive to negative. Inflection points come where Si''(x), the derivative of (sin x)/x, changes sign.",
  "63": "Since g' = f, the extrema of g happen at the zeros of f where it changes sign, and g is concave down where f is decreasing. For the absolute maximum, compare the signed areas of the humps to see which running total is biggest.",
  "72": "Work out g interval by interval, and carry the total from the end of each interval into the next: for 1 < x ≤ 2, g(x) = g(1) + the integral of (2 − t) from 1 to x. Then look for corners: f has some, but g is smoother.",
  "73": "Differentiate both sides with FTC1 to get an equation for f(x)/x^2, which tells you f. To find a, set x = a so that the integral is zero, and solve 6 = 2√a.",
  "74": "Write each area as an integral of e^x and evaluate with FTC2: A = e^a − 1 and B = e^b − 1. Set B = 3A and solve for b with a logarithm."
 },
 "ch05/04c_exercises_5.4": {
  "2": "Differentiate the right side term by term; the first term needs the Product Rule. See which pieces cancel and check that what is left is the integrand.",
  "9": "There is no product rule for integrals, so multiply out the two factors first. That gives a polynomial in t that you can integrate one power at a time.",
  "23": "Integrate the two terms separately using the power rule and the rule for e^x. Then evaluate at 0 and at -1, keeping track of e^0 = 1 and e^(-1).",
  "31": "Write both roots as fractional powers and distribute the x, so the integrand becomes a sum of two powers of x. Then apply the power rule to each one.",
  "43": "|x| follows a different formula on each side of 0, so split the integral at x = 0. Replace |x| by -x on [-1, 0] and by x on [0, 2].",
  "48": "Solve y = x^(1/4) for x as a function of y. The region then lies between the y-axis and that curve for y from 0 to 1, as in Exercise 47.",
  "51": "r(t) is a rate measured in gallons per minute. By the Net Change Theorem, integrating it over a time interval gives a total. Say what that total is, include its units, and name the time span it covers.",
  "57": "For the displacement, integrate v directly. For the distance, first find where 3t - 5 changes sign, then split the interval there and integrate |v|.",
  "59": "Antidifferentiate a(t) to get v(t) plus a constant, and use v(0) = 5 to find the constant. Before you integrate |v| for the distance, check whether v ever becomes negative on [0, 10]."
 },
 "ch05/05c_exercises_5.5": {
  "3": "With u = x^3 + 1 you get du = 3x^2 dx, so the x^2 dx in the integrand is du/3. What is left is a power of u.",
  "13": "Let u = 5 - 3x and watch the sign: du = -3 dx. The integral of du/u is a logarithm, so keep the absolute value.",
  "19": "The factor 1/x is the derivative of ln x. Substitute u = ln x, and the integrand turns into a plain power of u.",
  "21": "Let u equal the inner function, the square root of t. Its differential, dt/(2 sqrt t), is already in the integrand apart from a factor of 2.",
  "25": "Take u to be the whole expression under the root, 1 + e^x. Its differential is e^x dx, which is exactly the remaining factor.",
  "33": "Remember that the derivative of cot x is -csc^2 x. Substitute u = cot x and track the minus sign.",
  "43": "Split the fraction into 1/(1 + x^2) plus x/(1 + x^2). The first piece is a standard inverse-trig integral; the second needs u = 1 + x^2.",
  "59": "Let u = 1/x, so that du = -dx/x^2. Change the limits x = 1 and x = 2 into u-values and keep the order they come in.",
  "64": "Substitute u = a^2 - x^2. Then x dx = -du/2, and the limits x = 0 and x = a become u = a^2 and u = 0.",
  "67": "The factor dx/x points to u = ln x. Convert the limits e and e^4 with the logarithm before integrating u^(-1/2).",
  "75": "Try to turn each integral into the same u-integral: u = sqrt x in the first, u = x^2 in the second, and u = sin x in the third (write sin 2x = 2 sin x cos x). Compare the integrands and the limits you get.",
  "81": "Substitute u = 2x in the integral you are asked for. Find the new limits and the factor that dx contributes, and the given integral appears.",
  "85": "Use the reflection u = 1 - x, which swaps the endpoints 0 and 1 and swaps the roles of x and 1 - x. Use the minus sign from du to put the limits back in increasing order."
 },
 "ch06/01b_exercises": {
  "3": "Both boundary curves are already given as x in terms of y, and the region runs from y = -1 to y = 1, so slice horizontally: integrate (right curve minus left curve) dy.",
  "9": "Find where 1/x and 1/x^2 meet first. Then check which one is larger between that point and x = 2, for example at x = 1.5, before you set up top minus bottom.",
  "13": "Set 12 - x^2 equal to x^2 - 6 to get the x-limits. The region is symmetric about the y-axis, so you can integrate from 0 and double the result.",
  "21": "Both curves are sideways parabolas in y, so integrate with respect to y. Set 1 - y^2 = y^2 - 1 to find the y-limits, then decide which one is the right-hand curve.",
  "29": "Write the equation of each side of the triangle. A vertical slice changes its bottom side partway across, so split the x-interval at the x-coordinate of the middle vertex and add the two integrals.",
  "45": "The area under a velocity curve from 0 to t is the distance that car has travelled. So compare the areas under A and B, not the heights of the curves at that moment. The shaded area is how much the two accumulated distances differ.",
  "51": "The parabolas cross where x^2 - c^2 = c^2 - x^2, that is at x = plus or minus c. Write the enclosed area as an integral in x that depends on c, simplify it to a power of c, and set it equal to 576.",
  "53": "Set mx = x/(x^2 + 1) and solve. Besides x = 0 you need x^2 = 1/m - 1, which has real nonzero solutions only for some values of m. That condition is your answer to the first question. Then use symmetry about the origin to set up the area."
 },
 "ch06/02c_exercises_6.2": {
  "7": "Find where x^3 = x with x >= 0 to get the limits, then decide which curve is farther from the x-axis on that interval: that one gives the outer radius of the washer.",
  "9": "The axis is vertical, so slice horizontally: write both curves as x in terms of y (x = y^2 and x = 2y), find where they meet, and decide which is farther from the y-axis between those heights.",
  "11": "Radii are measured from the line y = 1, so each one has the form 1 minus a curve's height; the curve that is lower on [0, 1] is the farther one and gives the outer radius.",
  "43": "Rewrite the integrand as pi times a difference of two squares, (y^2)^2 - (y^4)^2, and read off which variable you are slicing along and what the outer and inner radii are.",
  "49": "Lay the cone on its side with the apex at the origin and the axis along the x-axis; similar triangles make the radius of the slice at x a constant multiple of x.",
  "51": "Think of the cap as the part of the solid sphere x^2 + y^2 <= r^2 lying above the plane at height r - h, and integrate the disk areas in that variable from r - h up to r.",
  "57": "Solve the ellipse equation for y to get the half-chord at position x; the full chord is the hypotenuse of the slice, so work out the legs of an isosceles right triangle from its hypotenuse.",
  "63": "Rotate the disk (x - R)^2 + y^2 <= r^2 about the y-axis and slice horizontally: each slice is a washer whose outer and inner radii are R plus and minus the same square root.",
  "67": "Put one center at the origin and the other at (r, 0); the common region is symmetric about x = r/2, so it is two equal spherical caps, each found by integrating disk areas."
 },
 "ch06/03b_exercises": {
  "5": "The shell integrand is 2πx·e^{-x²}, and the factor x is exactly what a substitution u = x² needs. Without the shell method this function would have no elementary antiderivative.",
  "13": "Find where the parabola x = 1 + (y − 2)² meets x = 2; those two y-values are your limits. A horizontal shell at height y has radius y and height 2 − [1 + (y − 2)²].",
  "17": "Solve 4x − x² = 3 to get the x-limits, and check which curve is on top. The axis x = 1 is to the left of the whole region, so a shell's radius is x − 1.",
  "25": "The axis y = 4 is horizontal, so use horizontal shells at height y between 0 and π. Each one is 4 − y from the axis, and its length is the x-value of the curve.",
  "29": "Match 2πx^5 to 2π·(radius)·(height) with radius x. That tells you which curve is the height, which axis you rotate about, and which interval of x the region covers.",
  "41": "Spinning this disk about the y-axis gives a sphere, so its two halves trace out the same solid. Use only the right half, 0 ≤ x ≤ 1, where a vertical shell has height 2√(1 − x²).",
  "45": "Put the cone's axis on the y-axis with its apex up. Then a shell at radius x (0 ≤ x ≤ r) has the height of the slant line above it, a linear function of x that equals h at x = 0 and 0 at x = r."
 },
 "ch06/04b_exercises": {
  "7": "Use the 10-lb, 4-in. data to find the spring constant k, but convert inches to feet first so the work comes out in foot-pounds. Then integrate kx from 0 to the 6-in. stretch, also written in feet.",
  "9": "Here the data is a work, not a force: write the 2 J as the integral of kx from 0 to the stretch in meters (42 − 30 cm), and solve that equation for k. Once you have k, part (a) is an integral between two stretches and part (b) is the equation kx = 30.",
  "13": "Measure x downward from the roof. A short piece of rope at depth x weighs 0.5 Δx and has to rise x feet. In (b) the top half is lifted exactly as in (a), but every piece of the bottom half rises only 25 ft, so split the integral into two parts.",
  "17": "There are three parts: the bucket (constant weight), the rope (the part still hanging gets shorter as the bucket rises), and the water. The water's mass falls linearly from 36 kg at height 0 to 0 at height 12, so write it as a function of height x before you integrate.",
  "19": "Take x to be depth from the top. Each layer is a 2 m by 1 m slab of thickness Δx, and it rises x meters. Only the top half has to be pumped out, so x runs from 0 to 0.5.",
  "27": "Let x be the position of the piston, so the volume of the gas is V = πr²x and dV = πr² dx. Write the work as the integral of F dx with F = πr²P, then substitute to turn it into an integral in V."
 },
 "ch06/05b_exercises": {
  "7": "Substitute u = cos x. The du = -sin x dx takes care of the sin x factor, and the limits 0 and pi turn into 1 and -1. Remember to divide by the length pi at the end.",
  "9": "The interval has length 3, so f_ave is one third of the integral of (x - 3)^2 from 2 to 5. Then set (c - 3)^2 equal to that value and keep only the root that lies in [2, 5].",
  "13": "Work out the average value of f on [1, 3] from the integral you are given, then apply the Mean Value Theorem for Integrals. Continuity is the hypothesis that makes it work.",
  "17": "9 AM to 9 PM is t = 0 to t = 12, so divide the integral of T(t) over [0, 12] by 12. To integrate the sine term, substitute u = pi t/12.",
  "23": "By the Fundamental Theorem, F is continuous on [a, b] and differentiable with F'(x) = f(x), so the ordinary MVT applies to it. Write F(b) - F(a) as an integral and F'(c) as f(c)."
 },
 "ch07/01c_exercises_7.1": {
  "3": "The polynomial factor x gets simpler when you differentiate it, so take u = x and dv = cos 5x dx. Watch the factor 1/5 that appears when you integrate cos 5x.",
  "15": "Treat the integrand as one function times dx: u = (ln x)^2, dv = dx. The new integral contains ln x alone, which needs one more round of parts, just like Example 2.",
  "17": "Integrate by parts twice, keeping the exponential in the same role both times. The original integral comes back, so treat the result as an equation and solve it for the unknown integral.",
  "20": "Let u = x^2 + 1 and dv = e^{-x} dx. A second round with u = x finishes the job. Evaluate every boundary term uv at both 0 and 1.",
  "35": "Write θ^3 cos(θ^2) as θ^2 · cos(θ^2) · θ and substitute t = θ^2, which also changes the limits to π/2 and π. What is left is a product of t and cos t, a standard parts integral.",
  "47": "Take u = (ln x)^n and dv = dx. When you differentiate u with the Chain Rule you get a factor 1/x, which cancels against v = x.",
  "57": "A shell at radius x has height cos(πx/2), so the volume is the integral of 2πx cos(πx/2) from 0 to 1. Evaluate it by parts with u = x.",
  "63": "The velocity t^2 e^{-t} is never negative, so the distance traveled equals the integral of v from 0 to t. Use a dummy variable inside the integral and integrate by parts twice.",
  "66": "For (a), use u = f(x) and dv = dx. For (b), turn the leftover integral of x f'(x) dx into an integral in y by setting y = f(x), so that x = g(y) and dy = f'(x) dx, and change the limits to match."
 },
 "ch07/02c_exercises": {
  "3": "Both powers are odd, so either strategy works; saving one cos x and converting cos^2 x to 1 - sin^2 x leaves a polynomial in u = sin x. Remember to change the limits to u-values.",
  "7": "Both powers are even (sine has power 0), so replace cos^2 θ by the half-angle form (1 + cos 2θ)/2 before integrating.",
  "13": "Combine the product first: sin x cos x = (1/2) sin 2x, so the integrand is (1/4) sin^2 2x, and one half-angle identity finishes it.",
  "23": "There is no secant to save, so rewrite tan^2 x as sec^2 x - 1; both resulting pieces have antiderivatives you already know.",
  "29": "The tangent power is odd: save a factor sec x tan x, write the leftover tan^2 x as sec^2 x - 1, and let u = sec x.",
  "43": "The angles differ, so use the product-to-sum identity sin A cos B = (1/2)[sin(A - B) + sin(A + B)] with A = 8x and B = 5x.",
  "55": "Average value is (1/(b - a)) times the integral over [a, b]. For the integral, the cosine power is odd, so save one cos x and substitute u = sin x; note what happens to the u-limits at x = -π and x = π.",
  "61": "Use disks: the volume is the integral of π (sin x)^2 from π/2 to π, and the half-angle identity for sin^2 x makes that integral elementary."
 },
 "ch07/03c_exercises": {
  "3": "After substituting, the integrand becomes a power of tangent times a power of secant. Save one factor of sec θ tan θ and write the remaining tan²θ as sec²θ − 1, so that u = sec θ finishes it.",
  "7": "This is the constant-minus-square row, so put x = 5 sin θ. Simplify to a multiple of csc²θ, then use a triangle with opposite side x and hypotenuse 5 to turn cot θ back into x.",
  "13": "Use x = 3 sec θ. You should arrive at a multiple of sin²θ, which the half-angle formula handles. When you convert back, sin 2θ = 2 sin θ cos θ, and the secant triangle gives both factors.",
  "17": "Look at the numerator before reaching for the table: x dx is half the derivative of what sits under the root.",
  "22": "The tangent substitution x = tan θ turns this into the integral of sec³θ, which you worked out in Section 7.2 using integration by parts. Change the limits to θ = 0 and θ = π/4 so you never have to convert back.",
  "31": "For (a), x = a tan θ reduces the integral to the integral of sec θ; finish with a triangle and absorb the ln a into the constant. For (b), the identity 1 + sinh²t = cosh²t makes the integrand equal to 1."
 },
 "ch07/04c_exercises_7.4": {
  "5": "In (a) the degrees are equal, so divide first; then factor x^4 − 1 completely as a difference of squares twice, noting which factor stays irreducible. In (b) the numerator is already of lower degree, so read off one term per power of each irreducible quadratic.",
  "11": "Factor x^2 − 1 into two distinct linear factors and find the two constants by plugging in x = 1 and x = −1. Alternatively, this is Formula 6 with a = 1.",
  "17": "The integrand is proper with three distinct linear factors in the denominator, so write A/y + B/(y+2) + C/(y−3). Substituting y = 0, −2 and 3 into the cleared equation gives each constant directly.",
  "25": "x^2 + 9 is irreducible, so use A/(x−1) + (Bx+C)/(x^2+9). Setting x = 1 gives A at once; then compare the x^2 and constant coefficients to find B and C.",
  "29": "The denominator is irreducible, so complete the square to get (x+1)^2 + 4 and substitute u = x + 1. Split the new numerator into a multiple of u (giving a logarithm) plus a constant (giving an inverse tangent).",
  "31": "Factor x^3 − 1 as a difference of cubes; the quadratic factor has a negative discriminant. Decompose into A/(x−1) + (Bx+C)/(x^2+x+1), then handle the quadratic term by completing the square as in Example 6.",
  "43": "Let u equal the cube root of x^2 + 1, so x^2 = u^3 − 1 and 2x dx = 3u^2 du. Write x^3 dx as x^2 · x dx and everything becomes a polynomial in u.",
  "47": "Substitute u = e^x, so du = e^x dx and e^{2x} dx = u du. The denominator becomes u^2 + 3u + 2, which factors into two distinct linear factors.",
  "55": "Complete the square: x^2 − 2x = (x − 1)^2 − 1. With u = x − 1 the integral has exactly the shape of Formula 6 with a = 1."
 },
 "ch07/05b_exercises": {
  "7": "Look at the denominator 1 + y^2: it is the derivative of the function sitting in the exponent. Substitute for that function and remember to change the limits.",
  "17": "Use a half-angle identity to replace sin^2 x by something linear in cos 2x first. What is left is a polynomial times a cosine, which is a job for integration by parts.",
  "23": "The radical is the obstacle, so let u equal the whole expression 1 + sqrt(x) and solve for x to rewrite dx. Change the limits to the new variable as you go.",
  "31": "Rather than rationalizing with a substitution, multiply the top and bottom inside the root by the factor that makes the numerator a perfect square. The result splits into two standard integrals.",
  "41": "Rewrite tan^2 theta with a Pythagorean identity so that one piece is theta times sec^2 theta. That piece suits integration by parts with theta as the part you differentiate.",
  "45": "Split x^5 as x^3 times x^2 and let u be the cube in the exponent; x^2 dx is then a constant multiple of du. The new integral is a power times an exponential.",
  "49": "Set u equal to the square root, so x is a simple quadratic in u. The integrand becomes a rational function of u that partial fractions can handle.",
  "57": "Let u be the cube root, so that x = u^3 - c. Both x and dx then become polynomials in u, and everything multiplies out.",
  "61": "Substitute for sqrt(x), as in Example 2 of this section. You get a polynomial in the new variable times an exponential, which calls for integration by parts (more than once).",
  "69": "Write e^{2x} as e^x times e^x and substitute u = e^x. The result is a rational function whose numerator degree equals its denominator degree, so divide first."
 },
 "ch07/06b_exercises_7.6": {
  "10": "Pull a factor of sqrt(2) out of the root so the integrand looks like sqrt(u^2 - a^2)/u^2. Put u = sqrt(2) y, then find the table entry for that form under the sqrt(u^2 - a^2) heading.",
  "17": "Complete the square inside the root: 6 + 4y - 4y^2 = 7 - (2y - 1)^2. Substitute u = 2y - 1, write y in terms of u, and split into a piece a simple substitution handles and a piece of the form sqrt(a^2 - u^2).",
  "19": "cos x dx is the differential of sin x. With u = sin x the integral becomes one of the form u^n ln u, which is in the table under the logarithmic forms.",
  "26": "Use the reduction formula for the integral of u^n e^(au) with a = -1. Each use lowers the power of x by one, so after four steps only an exponential is left; evaluate at 0 and 1 at the end.",
  "27": "Let u = e^x, so dx = du/u and the integrand becomes sqrt(u^2 - 1)/u. That shape is a table entry in the sqrt(u^2 - a^2) section, with a = 1.",
  "29": "Write x^10 as (x^5)^2 and notice that x^4 dx is one fifth of the differential of x^5. With u = x^5 the integral becomes a constant multiple of the integral of du/sqrt(u^2 - 2).",
  "33": "For (a), differentiate the right-hand side of Formula 53 with the quotient and chain rules and simplify until you get back the integrand. For (b), with t = a + bu, write u = (t - a)/b and du = dt/b, so the integrand becomes a combination of powers of t that you can integrate term by term."
 },
 "ch07/07c_exercises_7.7": {
  "1": "With n = 2 the subintervals are [0, 2] and [2, 4], so Δx = 2. Read f at 0, 1, 2, 3 and 4 off the grid. To decide over or under, check whether f is increasing (that settles L and R) and which way it is concave (that settles T and M).",
  "3": "With n = 4, Δx = 0.25. T₄ uses x = 0, 0.25, 0.5, 0.75, 1 and M₄ uses the midpoints 0.125, 0.375, 0.625, 0.875. Then graph cos(x²) on [0, 1] and look at its concavity: chords lie on one side of the curve and tangents on the other, so the true value is caught between T₄ and M₄.",
  "4": "On [0, 1] the function sin(x²/2) is increasing and concave up. Being increasing tells you which way L and R err; being concave up tells you which way T and M err. Use those two facts for the ordering before you compute anything in part (c).",
  "33": "The increase in velocity is the integral of a(t) from 0 to 6. Read a(t) at t = 0, 1, …, 6 off the graph (n = 6, which is even) and put the values into Simpson's coefficients 1, 4, 2, 4, 2, 4, 1 with Δt = 1.",
  "35": "Energy used is the integral of P(t) over the six hours. The readings are half an hour apart, so n = 12 and Δt = 0.5 h, which gives an answer in megawatt-hours. Apply Simpson's coefficients to the 13 tabulated values.",
  "45": "Work on one subinterval first. Because f'' < 0, the chord joining the endpoints lies below the graph, so the trapezoid has less area than the region under the curve. The tangent line at the midpoint lies above the graph, and the trapezoid under that tangent has the same area as the midpoint rectangle. Then add over all the subintervals."
 },
 "ch07/08c_exercises_7.8": {
  "1": "For each part ask two questions: is either limit of integration infinite, and does the integrand have a vertical asymptote anywhere in the closed interval? In (c), factor the denominator and see where its zeros fall relative to [0, 2].",
  "7": "Replace the lower limit by t and let t go to negative infinity. The substitution u = 2 − w turns the integrand into a power of u; then decide how that antiderivative behaves as w becomes very negative.",
  "13": "Split at 0 using Definition 1(c) and treat each half separately. The substitution u = −x² handles the antiderivative; check that each half has a finite limit before you add them.",
  "21": "Write the integral as a limit as t → ∞ of the integral from 1 to t. The substitution u = ln x makes the antiderivative a simple power of ln x; ask what that does as t grows.",
  "29": "The integrand blows up at the left endpoint x = −2, so use Definition 3(b) with t → −2⁺. With u = x + 2 the integrand is u to a fractional power you can integrate directly.",
  "31": "Look for where 1/x⁴ is undefined: the point 0 lies inside [−2, 3], so the integral must be split there into two Type 2 pieces. Test one piece on its own; if it diverges you are done.",
  "43": "The region has no restriction on x, so its area is an integral over the whole line; split at 0. Factor the 9 out of x² + 9 so the antiderivative is an arctangent of x/3.",
  "49": "For large x the integrand behaves like x/x³ = 1/x², so compare with 1/x² on [1, ∞). Treat [0, 1] separately, where the integrand is continuous and the integral is ordinary.",
  "57": "Handle p = 1 on its own using the logarithm. For p ≠ 1 integrate x^(−p) from t to 1 and examine what t^(1−p) does as t → 0⁺, which depends on the sign of 1 − p.",
  "61": "For (a), Definition 1(c) needs each half to converge, so compute the integral of x from 0 to t and let t → ∞. For (b), the integrand is odd, so think about what the symmetric integral from −t to t equals for every t.",
  "69": "Compute the improper integral from a to ∞ exactly in terms of an inverse tangent, using that arctan t → π/2. Then solve the resulting inequality for a, using the identity π/2 − arctan a = arctan(1/a) for a > 0."
 },
 "ch08/01c_exercises_8.1": {
  "7": "Compute dy/dx = 9x^{1/2}, so 1 + (dy/dx)^2 = 1 + 81x. A single u-substitution on that linear expression finishes the integral.",
  "11": "Multiply out x = (1/3)(y^{3/2} - 3y^{1/2}) before differentiating. Then check whether 1 + (dx/dy)^2 is a perfect square, so the root goes away.",
  "13": "The derivative of ln(sec x) is tan x, and 1 + tan^2 x is a Pythagorean identity. After that you need the standard antiderivative of sec x.",
  "31": "Use symmetry: the curve is the same in all four quadrants, so find the length of the first-quadrant piece and multiply by 4. Solve for y there and simplify 1 + (dy/dx)^2 using the curve's own equation. Note that the integral is improper at one endpoint.",
  "33": "Write s(x) as the integral from 1 to x of sqrt(1 + [f'(t)]^2) dt with f'(t) = 3t^{1/2}. The integrand then has the form sqrt(1 + 9t), which a linear substitution handles.",
  "39": "Two full periods fit in 28 in., so each period is 14 in., and the amplitude is half the 2-in. thickness; together these give y = sin(pi x/7). Then w is the arc length of that curve over 0 <= x <= 28, which you evaluate numerically.",
  "42": "By symmetry the length is 8 times the arc in the first quadrant between y = x and the y-axis, written with y as a function of x. For the limit, ask what shape the curves approach as n grows and what that shape's perimeter is."
 },
 "ch08/02b_exercises": {
  "1": "Decide the radius from the axis first: y = x^4 for the x-axis, x for the y-axis. The arc-length factor is the same in both parts, so only the radius changes between (a) and (b).",
  "5": "With dy/dx = 3x^2 the integrand is 2πx^3·sqrt(1 + 9x^4). The x^3 outside is a constant multiple of the derivative of 1 + 9x^4, so a single u-substitution finishes it.",
  "11": "The curve is given as x in terms of y, so integrate in y with Formula 6. Expand 1 + (dx/dy)^2 and look for a perfect square before taking the root.",
  "15": "This arc lies on a circle of radius a. Compute 1 + (dx/dy)^2 and notice how much cancels against the radius x = sqrt(a^2 − y^2), just as in Example 1.",
  "25": "Write the surface-area integral from 1 to ∞, then bound it below by dropping the term under the root that you know is positive. Compare the result with a divergent integral you already know.",
  "31": "A point (x, f(x)) spun about the line y = c traces a circle. Work out its radius when f(x) ≤ c, and use that radius in place of y in S = ∫2π(radius) ds."
 },
 "ch08/03c_exercises": {
  "7": "Measure depth x downward from the surface. Use similar triangles to write the width of the triangle at depth x as a linear function of x: it equals 2 at x = 0 and 0 at the bottom vertex, which is at depth √3.",
  "13": "This is the same set-up as Exercise 7, scaled up. Set the vertex depth (side 8, so height 4√3) and find the width of a horizontal strip at depth x below the top by similar triangles. Remember to use ρ = 840 rather than 1000.",
  "27": "First find the area A = ∫₀¹ eˣ dx. For x̄ you need ∫ x eˣ dx, which integration by parts handles. For ȳ the integrand is ½e^{2x}, which needs no special technique.",
  "31": "On [0, π/4], cos x ≥ sin x, so cos x is the top curve f and sin x is the bottom curve g in Formulas 9. In the ȳ integral, cos²x − sin²x simplifies to a single trigonometric function.",
  "41": "Split the region into the rectangle and the two triangles, and find the area and centroid of each piece (a triangle's centroid is the average of its vertices). The region is symmetric about the y-axis, so x̄ = 0 straight away. Then ȳ is the area-weighted average of the pieces' ȳ values."
 },
 "ch08/04b_exercises": {
  "3": "An increase in cost is a net change, so integrate the marginal cost from 1200 to 1600. The fixed cost cancels and you never need C(0).",
  "5": "You are given the price, not the quantity. Solve 450/(X + 8) = 10 for X first, then integrate p(x) − 10 from 0 to X. The antiderivative is a logarithm.",
  "10": "Demand is linear here. Each 50-cent cut adds 35 tickets, so the price falls 0.50/35 dollars per extra ticket. Write the line through (400, 7.50) with that slope, then find the X that gives p = 6.",
  "17": "Formula 3 needs the integral of 20te^{-0.6t} from 0 to 10. Use integration by parts with u = t and dv = e^{-0.6t} dt, then divide 6 mg by the result."
 },
 "ch08/05b_exercises": {
  "1": "Any integral of a density over an interval is the probability that the variable lands in that interval. Turn each pair of limits into a plain-English statement about how many miles a tire lasts.",
  "7": "For (a), check the two conditions a density must meet: it is never negative, and the area of the rectangle under it is 1. For (b), the spinner treats every part of [0, 10] the same way, so ask where the balance point of a flat rectangle sits. Then compute the integral of x times 0.1 over [0, 10].",
  "8": "Everything here is the area of a triangle or trapezoid under a straight-line graph. Start by writing f as a two-piece linear formula, (0.2/6)x on [0, 6] and a falling line on [6, 10]. You need that formula for the mean integral in (c).",
  "13": "Write the probability as the integral of the normal density with mu = 9.4 and sigma = 4.2, from 10 up to infinity. Then cut the upper limit off at a value several standard deviations above the mean before you integrate numerically."
 },
 "ch09/01b_exercises_9.1": {
  "3": "Substitute y = e^{rx}, y' = re^{rx}, y'' = r^2 e^{rx} into the equation and factor out e^{rx}. Since e^{rx} is never zero, what remains is a quadratic in r.",
  "7": "The right side -y^2 is never positive, so think about what that says about the direction of every solution curve. For (c), look for a constant function that makes both sides zero; for (d), set x = 0 in y = 1/(x + C) and match 0.5.",
  "9": "The right side is a product of 1.2P and (1 - P/4200); for a positive population, its sign is decided by the second factor alone. Equilibria are the values of P that make the right side zero.",
  "11": "Look at the sign of e^t(y - 1)^2: can dy/dt ever be negative? Then ask what the slope of a solution must be at any moment when y = 1, and compare with each graph.",
  "13": "Think about how much room for improvement a beginner has compared with someone near their limit M. The quantity M - P measures that remaining room, so ask what it means for the rate to be proportional to it."
 },
 "ch09/02c_exercises_9.2": {
  "3": "The right side has no x in it, so every horizontal row of segments in the correct field must look the same. Then ask where the slope is zero and what sign it has above and below that height.",
  "11": "First find the line along which y − 2x = 0: the segments are horizontal there. Above that line the slopes are positive and below it negative; start at (1, 0) and see which side of the line you are on.",
  "13": "Factor the right side as y(1 + x). The slope is zero along y = 0 and along x = −1, so those two lines split the plane into four regions of constant sign. Check which region contains (0, 1) before you start drawing.",
  "18": "For an autonomous equation, the zeros of f are the equilibrium heights. Between two zeros the sign of f tells you whether solutions rise or fall, so work out which equilibria attract nearby solutions and which repel them.",
  "19": "Here F(x, y) = y, so each Euler step just multiplies the current value by (1 + h). Write each estimate as a power of (1 + h) and compare it with e^0.4; the convexity of e^x tells you which side the tangent steps fall on.",
  "21": "The starting point is x₀ = 1, y₀ = 0, not the origin, so x₁ = 1.5, x₂ = 2, and so on. Make a table with columns n, xₙ, yₙ and F(xₙ, yₙ) = yₙ − 2xₙ, and fill it in one row at a time.",
  "23": "Write the right side as y(1 + x) to make each step easier: y_n = y_{n−1}[1 + 0.1(1 + x_{n−1})]. You need five steps to get from x = 0 to x = 0.5."
 },
 "ch09/03b_exercises_9.3": {
  "10": "Split the exponential as e^t e^z, move it to the right side, then divide by e^z so the z's sit on the left as e^{-z} dz.",
  "15": "Multiply both sides by 2u and integrate: the left gives u^2, the right needs an antiderivative of 2t + sec^2 t. When you take the square root at the end, the initial value u(0) = -5 decides which sign to keep.",
  "25": "Separate as sin y dy = sin x dx; both sides integrate to a negative cosine. Use y(0) = pi/2 (where cos y = 0) to fix the constant, then decide whether you can solve for y or must leave the relation implicit.",
  "31": "Differentiate y = k/x and eliminate k using k = xy, which gives a slope formula with no k in it. The orthogonal family has the negative reciprocal of that slope; separate and integrate.",
  "35": "The equation is autonomous, so separate as dP/(M - P) = k dt; the inner derivative of M - P is -1, which supplies a minus sign in the logarithm. For the limit, look at what the exponential term does as t grows when k > 0.",
  "39": "Divide by r - kC and integrate; the antiderivative is -(1/k) ln|r - kC|. Fix the constant with C(0) = C0, and for part (b) note which term vanishes as t grows and what equilibrium value C = r/k means for the patient.",
  "45": "First solve m' = km to get m as an exponential. Then expand (mv)' = m'v + mv' with the product rule, substitute m' = km and divide by m: what is left is a separable (autonomous) equation for v alone."
 },
 "ch09/04c_exercises_9.4": {
  "1": "Factor the right-hand side as 0.05P(1 - P/100) and line it up term by term with kP(1 - P/K). The equilibria are where the right side is zero, and the slope is largest where the quadratic in P has its vertex.",
  "3": "This is the logistic equation, so go straight to Equation 7. Compute A = (K - y0)/y0 from the given numbers first; then (a) is one evaluation, and (b) means setting the formula equal to 4 x 10^7 and isolating the exponential.",
  "7": "If y is the fraction who have heard the rumor, the fraction who have not is 1 - y, so the equation is a logistic equation with carrying capacity 1. Measure t in hours from 8 AM and use the two data points to find first A and then k.",
  "9": "Differentiate both sides of dP/dt = kP - (k/K)P^2 with respect to t, remembering that P depends on t (chain rule), then replace the dP/dt that appears by the right side of the logistic equation. For (b), ask where the growth rate dP/dt has its maximum, that is, where the second derivative changes sign.",
  "12": "After subtracting the baseline, enter the year offsets (from 1955 or 1975) and the reduced populations into the calculator's exponential and logistic regression routines. Remember to add the baseline back to each fitted formula before you compare it with the data.",
  "14": "Separate variables: integrate y^(-1-c) dy, which gives a negative power of y, not a logarithm. Once y is written explicitly, look for the value of t at which the denominator becomes zero.",
  "15": "Set the right side equal to zero and solve the quadratic in P to get the equilibria. The sign of the right side between and beyond those roots tells you which way the solutions move. For (e), factor the quadratic before you use partial fractions.",
  "17": "Simplify kP(1 - m/P) to k(P - m), so the right side becomes k(1 - P/K)(P - m). The sign of each factor on the intervals 0 < P < m and m < P < K settles part (a), and the same factored form sets up the partial fractions in (c)."
 },
 "ch09/05b_exercises_9.5": {
  "5": "The equation is already in standard form with P(x) = 2, so the integrating factor is e^{2x}. After multiplying, the right side becomes a single exponential that integrates in one step.",
  "9": "Before computing any integrating factor, look at the left side xy' + y: it is already the derivative of a product. Rewrite it that way and integrate both sides directly.",
  "19": "Move y to the left and divide by x to get standard form; P(x) = -1/x gives an integrating factor of 1/x on x > 0. The resulting right side is x sin x, which calls for integration by parts before you apply y(pi) = 0.",
  "25": "This is a Bernoulli equation with n = 3, so set u = y^{-2}. Rewrite the equation in terms of u and du/dx, which makes it linear, and only then find an integrating factor.",
  "31": "Bring the P term to the left to get dP/dt + kP = kM, which is linear with constant coefficient k. The integrating factor is e^{kt}; once you have the general solution, ask what happens as t grows.",
  "33": "Begin with the volume: it rises by 5 - 3 = 2 L each minute, so V(t) = 100 + 2t. Rate in is (0.4)(5) kg/min and rate out is 3 times the concentration y/V(t). Take the integrating factor from P(t) = 3/(100 + 2t)."
 },
 "ch09/06b_exercises_9.6": {
  "1": "Look at the sign of the xy term in each equation: the variable whose equation gains from encounters is the predator, and the one that loses is the prey. Then check what each variable does when the other is zero, and whether there is an x² term that caps growth.",
  "3": "Follow the loop from t = 0 in the direction of the arrow and note where R and F each reach their highest and lowest values. Those four turning points, in that order, become the peaks and troughs of your two time graphs.",
  "5": "Make a table of (species 1, species 2) pairs at several times, including each peak and trough, and plot those pairs in the plane with species 1 on the horizontal axis. Which species peaks first tells you the direction in which the loop is traced.",
  "7": "Factor W out of the numerator and R out of the denominator, then move all the W terms to one side and all the R terms to the other. Integrate each side term by term, and exponentiate both sides to turn the logarithms into powers."
 },
 "ch10/01c_exercises_10.1": {
  "4": "Make a table at t = -2, -1, 0, 1, 2 first; e^t and e^{-t} change fastest near the ends, so add a few in-between values there. Then join the points in order of increasing t and put an arrow on the curve.",
  "9": "Squaring x = sqrt(t) gives t directly in terms of x; substitute that into y. Before you sketch, ask which values x can actually take when it is a square root.",
  "13": "csc t is the reciprocal of sin t, so y can be written in terms of x straight away. Then use the interval 0 < t < pi/2 to decide which piece of that graph is actually traced.",
  "21": "Divide by 5 and by 2 and use sin^2 + cos^2 = 1 to identify the curve. Then find the starting point and direction at t = -pi, and count how many full periods of length 2pi fit in the interval.",
  "31": "For (a), check the values at t = 0 and t = 1, then eliminate t to see that the points lie on one line (or note that (x, y) moves by a fixed vector times t). For (b), substitute the two endpoints into the formula from (a).",
  "33": "Start from x = 2cos t, y = 1 + 2sin t, the counterclockwise version centred at (0, 1). Swapping the sign of one trig term reverses the direction, and the length of the t-interval sets how many times the circle is traced. For (c), find the angle that corresponds to the starting point.",
  "34": "Scale the unit circle differently in each direction: what multiplier on cos t makes x/a equal cos t, and likewise for y/b? Check your equations by substituting them into x^2/a^2 + y^2/b^2.",
  "41": "Use right-triangle trigonometry on each circle separately. The point on the outer circle gives P its x-coordinate and the point on the inner circle gives its y-coordinate. Eliminate theta by solving for cos theta and sin theta and adding their squares.",
  "47": "Since x = t^2 >= 0 and y changes sign when t is replaced by -t, the curve is symmetric about the x-axis. Find where it crosses the x-axis (y = 0) and see how that depends on whether c is positive, zero or negative before you start graphing.",
  "49": "a and b only stretch the picture horizontally and vertically, so start with a = b = 1 and vary n. Count how many times x oscillates while y makes one full oscillation, and relate that to the number of lobes or crossings you see."
 },
 "ch10/02c_exercises_10.2": {
  "5": "Find the point first by putting t = 1 into both equations. For the slope, differentiate each coordinate with respect to t; writing ln t² as 2 ln t makes dy/dt easier.",
  "11": "Get dy/dx as (dy/dt)/(dx/dt) and simplify it before going on. Then differentiate that simplified slope with respect to t and divide by dx/dt again. Do not divide d²y/dt² by d²x/dt².",
  "23": "Find the t-values where dx/dt = 0 and where dy/dt = 0. The points they give (vertical and horizontal tangents) tell you how big the window must be.",
  "25": "Solve cos t = 0 and sin t cos t = 0 together to find every parameter value that lands on the origin. Then find the slope dy/dx separately at each of those values.",
  "31": "Write the area as the integral of y dx with dx = −a sin θ dθ. Use the symmetry of the ellipse (one quarter, times 4) and watch which way θ moves as x increases, so the area comes out positive.",
  "41": "Compute (dx/dt)² + (dy/dt)², factor out the common power of t, and look for a perfect square under the root, or a factor that makes a simple substitution work.",
  "45": "Use the product rule for both derivatives. When you add their squares, the cross terms cancel and sin² + cos² = 1 does the rest, so the integrand becomes a constant times e^t.",
  "61": "Use the formula S = ∫2πy ds. Factor (dx/dθ)² + (dy/dθ)² so that sin²θ + cos²θ appears. On [0, π/2] both sin θ and cos θ are nonnegative, so the square root simplifies cleanly, and a substitution u = sin θ finishes the integral.",
  "65": "The rotation is about the y-axis, so the radius is x: use S = ∫2πx ds. Simplify the arc-length factor to t times a square root, then substitute for the expression inside that root."
 },
 "ch10/03c_exercises_10.3": {
  "11": "Notice that 7π/3 is just π/3 plus a full turn, so the angle range runs from 5π/3 through 0 up to π/3. Draw the two rays first, then keep only the part of the annulus between radii 2 and 3 inside that wedge. Use dashed circles for the strict inequalities.",
  "17": "Multiply both sides by r so that r sin θ appears, then replace r² with x² + y² and r sin θ with y. Completing the square in y will tell you the center and radius.",
  "25": "The left side is already r², and 2cx is 2c times r cos θ. Substitute both, then divide by r. Check that dividing by r loses no point: the pole is still on the resulting curve.",
  "35": "As θ increases, the distance from the pole equals the angle turned, so each full turn adds 2π to the radius. Plot r at θ = 0, π/2, π, 3π/2, 2π and so on, and join them into an outward spiral.",
  "39": "First graph r = 2cos 4θ against θ in Cartesian axes and find where r = 0. The coefficient 4 is even, so expect the negative-r stretches to produce extra petals rather than retrace old ones. Count the petals that this predicts before you draw.",
  "49": "Read the graph in quarter-turns: on each interval between zeros of r, note whether r grows or shrinks and which direction θ is facing. Since r never goes negative here, every piece lies in the quadrant of its own angle, and r = 0 at θ = 0, π, 2π means the curve passes through the pole along the horizontal axis.",
  "55": "For (a), an inner loop needs r = 1 + c sin θ to change sign, so ask for which c the equation sin θ = −1/c has solutions, and then find the θ-interval where r < 0. For (b), look at y = r sin θ near the bottom point θ = 3π/2 (or near the top for negative c) and find when that point stops being a local extreme of y.",
  "59": "Write dr/dθ = −1/θ² and substitute r and dr/dθ into the slope formula dy/dx = (r′ sin θ + r cos θ)/(r′ cos θ − r sin θ). At θ = π, sin θ = 0, which simplifies things a lot.",
  "63": "Write x = 3cos²θ and y = 3 sin θ cos θ, then rewrite both with double-angle identities before differentiating. Set dy/dθ = 0 for horizontal tangents and dx/dθ = 0 for vertical ones, and remember that θ and θ + π give the same points on this circle.",
  "69": "Multiply through by r to get r² = a·r sin θ + b·r cos θ, then convert to x and y. Completing the square in both x and y gives a circle; read off its center and radius."
 },
 "ch10/04b_exercises_10.4": {
  "7": "The shaded right half is swept by the ray as θ runs from −π/2 to π/2. Square 4 + 3 sin θ, and replace sin²θ with the half-angle identity before you integrate.",
  "11": "r² = 4 cos 2θ is real only where cos 2θ ≥ 0, so do not integrate over [0, 2π]. Find the area of one loop, for example over −π/4 ≤ θ ≤ π/4, and use symmetry for the rest. Formula 4 already contains r², so you never need to take a square root.",
  "21": "The inner loop begins and ends at the pole, so start by solving 1 + 2 sin θ = 0. Those two angles are the limits for ½r².",
  "27": "Set 3 cos θ = 1 + cos θ to find the angles where the circle leaves the cardioid. Then integrate ½[(outer)² − (inner)²] between them, using symmetry about the polar axis.",
  "31": "Sketch both four-leaved roses. The common region is made of identical small pieces, and in each piece the boundary switches from one rose to the other where sin 2θ = cos 2θ. Find the area of one half-piece and multiply by the number of copies.",
  "41": "Solve sin θ = sin 2θ by writing sin 2θ = 2 sin θ cos θ and factoring. Then check the pole separately, because each curve can pass through it at a different angle.",
  "47": "With r = θ², the expression under the root, r² + (dr/dθ)², factors as θ²(θ² + 4). On this interval θ ≥ 0, so take θ out of the root and finish with the substitution u = θ² + 4."
 },
 "ch10/05b_exercises_10.5": {
  "5": "Compare with x² = 4py after shifting: the vertex is where both brackets vanish. Set 4p equal to 8 to get the distance from the vertex to the focus, and measure it in the direction the parabola opens.",
  "15": "Complete the square in x only (factor the 9 out of the x-terms first), then divide by the constant so the right side is 1. The larger denominator tells you whether the major axis is vertical or horizontal.",
  "19": "The positive term is the x-term, so the branches open left and right with a² = 144 and b² = 25. For a hyperbola the foci use c² = a² + b², and the asymptotes come from replacing the 1 by 0.",
  "27": "Move everything to one side and note that x² and y² now carry the same sign, so expect an ellipse. Complete the square in y (factor out the 2 first) and divide to get 1 on the right.",
  "33": "The vertex lies halfway between the focus and the directrix, and the axis is horizontal because the directrix is vertical. Decide the sign of p from which side of the vertex the focus is on, then use the shifted form of y² = 4px.",
  "37": "Foci and vertices are both on the x-axis and symmetric about the origin, so the center is (0, 0) and you can read c and a straight off. Get b² from the ellipse relation c² = a² − b².",
  "47": "The vertices give a and tell you the branches open left and right, so the asymptotes have slope ±b/a. Set that slope equal to 2 to find b."
 },
 "ch10/06c_exercises_10.6": {
  "3": "A vertical directrix to the left of the focus tells you which of the four forms in Theorem 6 to use (cosine, minus sign). Then the only numbers you need are e and the focus-to-directrix distance d.",
  "13": "Divide the numerator and denominator by 6 so the denominator starts with 1. Then read e off the coefficient of cos θ, and get d from the fact that the new numerator equals ed.",
  "21": "Follow the proof of Theorem 1, but with the directrix on the left. The distance from P(r, θ) to the line x = −d is now d + r cos θ. Set r = e times that distance and solve for r.",
  "27": "Halve the major axis to get the semimajor axis a, then substitute a and e into Equation 7. The comet is farthest from the sun at aphelion, so use the aphelion formula from (8)."
 },
 "ch11/01c_exercises_11.1": {
  "13": "Look at the numerators and denominators apart from the sign: both are powers of a single number. Then decide which power of -1 gives a positive first term.",
  "15": "Compute the six fractions and write them as decimals so the trend is easy to see. To confirm your guess, divide the numerator and the denominator by n.",
  "19": "Divide the numerator and the denominator by n^2, the highest power in the denominator. Then use the fact that 1/n^r tends to 0 for r > 0.",
  "35": "The numerator cos^2 n is trapped between two fixed numbers. Use that to squeeze the whole fraction between 0 and a sequence whose limit you already know from the boxed result on r^n.",
  "36": "Use a law of logarithms to combine the difference into a single logarithm. Then apply Theorem 7 to move the limit inside ln, which is continuous.",
  "43": "Ask whether there is any number L that the terms stay close to for good. The terms keep returning to 1 and to 0 forever, so test a candidate limit against both values with a small epsilon.",
  "54": "Write out the first several terms from the recursion and look for a repeating pattern. Then ask whether that pattern settles on one number. Do part (b) the same way, starting from the new first term.",
  "59": "Decide which of the two numbers acts as the bound the Monotonic Sequence Theorem needs for a decreasing sequence. Then think about where the limit can sit relative to the first term and to that bound.",
  "61": "Compare a_n with a_(n+1): the numerators are equal, so the size of the denominator decides which is larger. For boundedness, find the largest term and note that every term is positive.",
  "69": "Follow the template of Example 13. Prove a_(n+1) > a_n by induction, using that x -> 3 - 1/x is increasing for x > 0, and prove a_n < 3 by induction. Once the limit L is known to exist, it satisfies L = 3 - 1/L; keep only the root that is consistent with the terms."
 },
 "ch11/02c_exercises_11.2": {
  "3": "Write the first few terms out: the series is geometric, so identify its first term (n = 1) and the ratio between consecutive terms before deciding anything.",
  "9": "For (a) divide top and bottom by n and take the limit. For (b), compare that limit with 0 and recall what the Test for Divergence says.",
  "17": "Split 4^n as 4 · 4^(n−1) so the term becomes a constant times (something)^(n−1); then read off a and r.",
  "31": "Before looking for a sum, find the limit of the terms: what does arctan n approach as n grows?",
  "35": "Factor n² − 1 and use partial fractions; the two pieces differ in index by 2, so expect two leading and two trailing terms to survive the cancellation.",
  "41": "Write the decimal as 2/10 + 2/100 + 2/1000 + ⋯ and treat it as a geometric series.",
  "47": "The term is (x/3)^n, so this is geometric with ratio x/3; convergence requires the absolute value of the ratio to be less than 1. Mind that the first term is the n = 1 term.",
  "55": "Each term is the difference of consecutive partial sums, a_n = s_n − s_(n−1) for n ≥ 2 (and a_1 = s_1); the sum of the series is the limit of s_n.",
  "59": "Write (1 + c)^(−n) as (1/(1 + c))^n: a geometric series whose first term is the n = 2 term. Set its sum equal to 2 and solve, keeping only values that make the ratio less than 1 in absolute value.",
  "65": "Ask whether the series 1 − 1 + 1 − 1 + ⋯ converges at all; look at its partial sums. Inserting or removing brackets is only justified for convergent series.",
  "71": "With positive terms, what kind of sequence are the partial sums? Combine that with the bound and recall the Monotonic Sequence Theorem from Section 11.1.",
  "73": "Count how many intervals are removed at step n and how long each is; the total removed length is a geometric series. For (b) do the same with the number and area of squares removed at each step."
 },
 "ch11/03c_exercises_11.3": {
  "7": "Take f(x) = x e^{-x}; its derivative (1 - x)e^{-x} shows it decreases for x > 1. Integrate by parts with u = x, dv = e^{-x} dx, then let the upper limit go to infinity.",
  "11": "Write each denominator as a power of its position: 8 = 2^3, 27 = 3^3, and so on. Once you see the general term, decide which p-series this is.",
  "17": "f(x) = 1/(x^2 + 4) is continuous, positive and decreasing, and its antiderivative is an arctangent: (1/2) tan^{-1}(x/2). Check whether that has a finite limit as x grows.",
  "21": "Confirm 1/(x ln x) decreases for x ≥ 2, then substitute u = ln x so that dx/x becomes du. The integral becomes one of the form ∫ du/u; ask what ln u does as u → ∞.",
  "33": "For f(x) = 1/x^2 first compute ∫_n^∞ dx/x^2 = 1/n; that single formula drives all three parts. Use it as the error bound in (a), plug n = 10 and n = 11 into (3) for (b), and solve 1/n < 0.001 for (c).",
  "39": "Inequality (4) with f(x) = 1/x bounds 1/2 + ... + 1/n by ∫_1^n dx/x = ln n; add the first term back. For (b), evaluate 1 + ln n at n = 10^6 and n = 10^9 using ln 10 ≈ 2.3026."
 },
 "ch11/04c_exercises_11.4": {
  "1": "Ask which way the inequality must point for the Comparison Test to work with a convergent benchmark. Being larger than a finite sum leaves room for anything, so look for an example of each possible outcome in that case.",
  "8": "Split the fraction into 4/2^n + (3/2)^n. Then look at the size of the second piece's ratio, or check whether the terms even go to 0.",
  "10": "Keep only the highest powers: the terms behave like n^2/(3n^4). Compare with the p-series of 1/n^2, by the limit test or by bounding the numerator by n^2.",
  "17": "For large n, sqrt(n^2 + 1) is about n, so the terms are about 1/n. Use the Limit Comparison Test against the harmonic series.",
  "31": "Recall that sin(x)/x tends to 1 as x tends to 0. With x = 1/n, this gives a limit-comparison ratio against 1/n.",
  "37": "Every digit is at most 9, so each term is at most 9/10^n. Compare with that geometric series.",
  "41": "For (a), copy the proof of the Limit Comparison Test: a ratio tending to infinity is eventually larger than 1, so a_n > b_n from some point on. For (b), pick b_n = 1/n in both parts."
 },
 "ch11/05b_exercises_11.5": {
  "3": "Write the general term as (-1)^(n-1) times 4/(n+6) and identify b_n. Then check the two conditions: is b_n decreasing, and does it tend to 0?",
  "7": "Begin with condition (ii): divide the top and bottom of (3n-1)/(2n+1) by n to find its limit. If that limit is not 0, use a different test from the one you started with.",
  "11": "Take b_n = n^2/(n^3+4) and study the related function f(x) = x^2/(x^3+4). The sign of f'(x) tells you from which n on the terms decrease, and that is all condition (i) needs.",
  "13": "Before checking whether the terms decrease, look at the limit of n/ln n as n goes to infinity (l'Hospital's Rule helps). Which test does the answer point you to?",
  "17": "For n >= 2 the angle pi/n lies in (0, pi/2], where sine is positive and increasing. Use that to show b_n = sin(pi/n) decreases, then find its limit.",
  "23": "The error after n terms is at most b_(n+1) = 1/(n+1)^6. Find the smallest n for which this is below 0.00005.",
  "32": "Split into cases by the sign of p. When p <= 0, ask what happens to the terms. When p > 0, check that 1/n^p decreases to 0."
 },
 "ch11/06c_exercises_11.6": {
  "4": "An exponential sits over a power of n, so use the Ratio Test. Once the absolute value removes the signs, see what the 2^n part and the n^4 part each contribute to the limit.",
  "13": "Rewrite 4^{2n+1} as 4·16^n, so that the term looks like (10/16)^n divided by something of size n. Then either the Ratio Test or a comparison with a geometric series settles it.",
  "19": "The signs of cos(nπ/3) follow a pattern but do not alternate, so work with absolute values. Bound |cos(nπ/3)| by 1 and compare with a series whose terms are 1/n!.",
  "21": "The whole term is raised to the nth power, so take the nth root. That leaves a rational function of n, whose limit you read off from the leading coefficients.",
  "29": "You never need a closed formula for a_n: the recursion gives the ratio a_{n+1}/a_n directly. Find the limit of that ratio and compare it with 1.",
  "31": "Work out the limit of |a_{n+1}/a_n| for each of the four series. Notice which ones are built only from powers of n, with no exponential factor.",
  "33": "For (a), apply the Ratio Test with x fixed: the ratio of consecutive terms is |x|/(n+1). For (b), use the fact that the terms of a convergent series must tend to 0."
 },
 "ch11/08b_exercises_11.8": {
  "3": "Apply the Ratio Test to |x^n/√n|; the ratio of the square roots tends to 1, leaving |x|. Then test x = 1 and x = −1 separately, using a p-series with p = 1/2 for one and the Alternating Series Test for the other.",
  "7": "In the ratio |a_{n+1}/a_n|, cancel n! against (n+1)! so that only |x|/(n+1) is left. Ask what that tends to for a fixed x, and what this means for the radius.",
  "15": "The centre is 2, and the Ratio Test reduces to |x − 2| times a ratio of quadratics that tends to 1. At both endpoints, compare the absolute values of the terms with Σ1/n².",
  "23": "Treat 2x − 1 as one quantity: the ratio of successive terms is (n+1)|2x − 1|. Decide for which x this can stay bounded, and remember that every power series converges at its centre.",
  "24": "Going from n to n+1 multiplies the product 2·4·…·(2n) by one new factor, 2n+2. Cancel the product and look at what remains of the ratio as n → ∞.",
  "29": "Convergence at x = 4 tells you that the radius of convergence of Σ c_n x^n is at least 4. For each part, compare the distance of the new point from the centre 0 with 4, and ask whether Theorem 3 decides the case.",
  "37": "Split f into its even-power terms and its odd-power terms. Each part is a geometric series in x², so find where it converges and add the two sums."
 },
 "ch11/09c_exercises_11.9": {
  "5": "Factor 3 out of the denominator so it reads 3(1 - x/3); now the fraction is a constant times 1/(1 - r) with r = x/3, and the geometric series converges exactly when |r| < 1.",
  "8": "Treat the x on top as a multiplier to bring in at the end. Write 1/(1 + 2x^2) as 1/(1 - (-2x^2)) and substitute into the geometric series; convergence needs |-2x^2| < 1.",
  "13": "Start from the series for 1/(1 + x), which is the geometric series with x replaced by -x. Differentiating 1/(1 + x) gives -1/(1 + x)^2, so watch the sign; differentiating once more takes you from the square to the cube.",
  "15": "The derivative of ln(5 - x) is -1/(5 - x); expand 1/(5 - x) by factoring out 5, integrate term by term, and fix the constant by setting x = 0, where the function equals ln 5.",
  "21": "Split the logarithm as ln(1 + x) - ln(1 - x) and use the series for each (Example 6 with x and with -x). Subtracting makes all the even-power terms cancel.",
  "23": "Write 1/(1 - t^8) as a geometric series in t^8, multiply each term by t, and only then integrate term by term; the radius comes from the condition |t^8| < 1.",
  "35": "Differentiate the series term by term and shift the index so the result starts at n = 0; compare it with the original. For part (b), a function equal to its own derivative is a constant multiple of e^x, so find the constant from f(0).",
  "37": "All three series have the same radius by Theorem 2, so the work is at the endpoints x = 1 and x = -1. Write out f' and f'' explicitly and compare each endpoint series with a p-series or an alternating series."
 },
 "ch11/10c_exercises_11.10": {
  "5": "Differentiate (1 − x)^(−2) three or four times and evaluate each result at 0. Write each value as a product of consecutive integers, then divide by n! to find the pattern in the coefficients.",
  "15": "Every derivative of e^x is e^x, so each derivative evaluated at the center 3 is the same constant. Put that constant into the Taylor formula with powers of (x − 3).",
  "27": "First factor 2 out of the base so you get 2^(−3)(1 + x/2)^(−3), which has a leading 1. Then use the binomial series with k = −3 and x/2 in place of x, and remember the substitution changes the radius.",
  "33": "Start from the cosine series, replace its variable by x²/2, simplify the powers of 2, and then multiply every term by x.",
  "35": "Write the function as x·(4 + x²)^(−1/2), then factor the 4 out to get (x/2)(1 + x²/4)^(−1/2). Use the binomial series with k = −1/2, and find R from the condition |x²/4| < 1.",
  "39": "Replace x by x² in the cosine series from Table 1; the radius stays infinite. When you graph, compare how far from 0 each Taylor polynomial keeps tracking the curve as its degree goes up.",
  "45": "For (a), use the binomial series with k = −1/2 and −x² in place of x. For (b), note that sin⁻¹x is the antiderivative of the function in (a) that equals 0 at 0, so integrate term by term.",
  "57": "Write out the sine series through the x⁵ term and subtract. The x and x³ terms cancel exactly, so the numerator begins with a multiple of x⁵.",
  "59": "Find the series for e^(−x²) by substituting −x² into the series for e^x, write out the cosine series, and multiply the two like polynomials. Keep terms up to x⁴ and collect like powers.",
  "63": "Compare the general term with the series for e^u. Ask which choice of u makes uⁿ/n! equal to (−1)ⁿx⁴ⁿ/n!."
 },
 "ch11/11c_exercises_11.11": {
  "5": "Compute cos x and its first three derivatives, then evaluate each at π/2. Half of the values are zero, so only a couple of terms survive in T₃.",
  "9": "Skip repeated differentiation: write down the Maclaurin series of e^{-2x} by substituting -2x into the series for e^x, then multiply by x and keep the terms up to x³.",
  "18": "Find the fourth derivative of ln(1 + 2x). Its absolute value decreases as x grows, so on [0.5, 1.5] the bound M comes from the left endpoint, and |x - 1| is at most 0.5.",
  "19": "Taylor's Inequality with n = 3 needs a bound on the fourth derivative of e^{x²}. Compute it with the product and chain rules, note that every term is increasing on [0, 0.1], and evaluate at x = 0.1 to get M.",
  "25": "Every derivative of e^x is e^x, which is below e^{0.1} < 3 on [0, 0.1]. So the remainder after T_n is at most 3(0.1)^{n+1}/(n+1)!. Find the smallest n that pushes this below 0.00001, then count the terms in T_n.",
  "31": "Let s(t) be the position, so s'(0) is the given speed and s''(0) is the given acceleration. The second-degree Taylor polynomial of s at 0 then gives the distance after t = 1. For the minute, think about whether the acceleration is likely to stay constant for that long.",
  "33": "Factor q/D² out of both terms so that the second becomes (1 + d/D)^{-2}. Expand that with the binomial series in powers of d/D and see which term survives first after the subtraction."
 },
 "ch12/01b_exercises_12.1": {
  "5": "z does not appear, so it is free. Draw the line x + y = 2 in the xy-plane first, then ask what you get when you move that line straight up and down.",
  "13": "The radius is the distance from the center to the given point. Find that distance with the 3D distance formula, then substitute into the standard sphere equation.",
  "21": "A sphere that touches a coordinate plane has radius equal to the distance from its center to that plane. That distance is the absolute value of the one coordinate the plane sets to zero.",
  "27": "x and y are unrestricted. Picture the planes z = 0 and z = 6, and decide which points the inequality keeps relative to them.",
  "31": "Look first at the xz-plane alone: x² + z² ≤ 9 is a disk there. Then remember that y is free, and think about which axis the solid runs along.",
  "35": "Write the distance from (x, y, z) to the origin as a square root, then trap it strictly between r and R. Squaring is allowed because everything involved is positive.",
  "39": "Set the distance from P(x, y, z) to A equal to the distance to B and square both sides. The x², y², z² terms cancel, and what is left is linear."
 },
 "ch12/02c_exercises_12.2": {
  "3": "Two arrows are equal when they have the same length and point the same way; where they sit does not matter. Opposite sides of a parallelogram are parallel and equal, and the diagonals bisect each other at E, so compare each half-diagonal with the one on the other side of E, checking which way each arrow points.",
  "11": "Use 'tip minus tail': subtract A's coordinates from B's, one slot at a time. For the drawing, the arrow from the origin ends at the point whose coordinates equal those components.",
  "23": "First find the length of the vector with the square root of the sum of the squared components. Then divide every component by that length.",
  "25": "A vector of length L that makes angle θ with the positive x-axis has horizontal component L cos θ and vertical component L sin θ. Put in L = 4 and θ = π/3.",
  "39": "For the sketch, draw lines through the tip of c that are parallel to a and to b, and see where they cross the lines along b and a. For the exact values, write s⟨3, 2⟩ + t⟨2, −1⟩ = ⟨7, 1⟩ and set the components equal, which gives two linear equations in s and t.",
  "41": "|r − r₀| is the distance from the point (x, y, z) to the fixed point (x₀, y₀, z₀). Ask which points are exactly 1 unit from a fixed point, or square both sides and compare with the equation of a sphere from Section 12.1.",
  "45": "Name the triangle's vertices A, B, C and write the midpoints M of AB and N of AC with vectors, e.g. AM = ½AB. Then write MN as AN − AM and compare it with BC = AC − AB."
 },
 "ch12/03b_exercises_12.3": {
  "11": "You have no components here, so use the lengths and the angle. Every side is 1, but be careful about the angle: it is the angle between the vectors placed tail to tail, so check whether the tails of u and w actually meet.",
  "19": "First write both vectors with all three components, putting a 0 wherever a unit vector is missing. Then work out the dot product and the two lengths, and put them into the cosine formula of Corollary 6.",
  "27": "Call the unknown vector <x, y, z>. Being orthogonal to each given vector gives you one linear equation per vector. Solve for the direction it leaves free, then divide by the length.",
  "41": "Take the dot product of a with b − proj_a b. Use the distributive property, and keep in mind that proj_a b is a scalar multiple of a, so a · (proj_a b) brings out a factor of a · a = |a|².",
  "43": "Write comp_a b = (a · b)/|a| and work out |a|. That turns the condition into one linear equation in the components of b. Any vector that satisfies it will do, so pick a convenient one.",
  "49": "The vector <a, b> is normal to the line. Choose any point P0 on the line. The distance you want is the absolute value of the scalar projection of the vector from P0 to P1 onto that normal vector.",
  "51": "Put the cube's corner at the origin with side length a, so that one edge is a·i and the diagonal from that corner is <a, a, a>. Then use Corollary 6; the a's will cancel.",
  "57": "Take absolute values on both sides of Theorem 3 and use the fact that the cosine of any angle has absolute value at most 1."
 },
 "ch12/04c_exercises_12.4": {
  "7": "Treat t as a constant and expand the symbolic determinant with i, j, k on top; each 2×2 minor is a difference of two powers of t, so collect like powers carefully. Then check the result by dotting it with a and with b.",
  "13": "Work from the innermost brackets outward and record the type (scalar or vector) each operation produces. Remember that a dot product needs two vectors and returns a scalar, and a cross product needs two vectors and returns a vector.",
  "16": "a lies in the xy-plane and b lies along the z-axis, so the angle between them is a right angle; Theorem 6 then gives the length. For the direction, use the fact that a × b must be perpendicular to k, so it lies in the xy-plane, and curl your fingers from a toward b.",
  "19": "A vector perpendicular to both given vectors is their cross product. Divide it by its length to get one unit vector; the second answer is its negative.",
  "29": "Form two edge vectors from one vertex, for example PQ and PR, and take their cross product: that is the normal vector for (a). For (b), the triangle's area is half the length of that same cross product.",
  "31": "Subtract coordinates carefully to get PQ and PR (watch the negative entries), then cross them for the normal vector. The triangle's area is half the length of that vector.",
  "43": "For (a), the distance d is the height of the parallelogram spanned by a and b over the base a, so area = |a| d. Compare that with the area formula from Theorem 6. For (b), build QR and QP from the given points and substitute.",
  "45": "Expand the product with the distributive laws (Properties 3 and 4 of Theorem 8), keeping the order of every factor. Then use a × a = 0 and b × a = −(a × b).",
  "49": "Rewrite each hypothesis as a statement about the difference b − c: the dot condition says it is perpendicular to a, and the cross condition says it is parallel to a. Test (a) and (b) with simple basis-vector counterexamples, then ask which vector can be both perpendicular and parallel to a nonzero a."
 },
 "ch12/05c_exercises_12.5": {
  "5": "A line perpendicular to a plane runs along the plane's normal, and you can read that normal straight off the plane's coefficients. Use it as the direction vector, with (1, 0, 6) as the base point.",
  "9": "Subtract the coordinates of one point from the other to get a direction vector. Check whether any component is zero before you write the symmetric form, and clear the fraction by scaling if you like.",
  "13": "Build a direction vector for each line from its two points. Then ask whether one vector is a scalar multiple of the other.",
  "19": "Compare the two direction vectors first: if they are proportional the lines are parallel (or the same line). If not, set the coordinates equal with separate parameters t and s, solve two of the equations, and test the third.",
  "31": "Make two vectors from one of the points to the other two. Their cross product is normal to the plane; combine it with any of the three points in the point-normal equation.",
  "49": "Read off both normal vectors. A dot product of zero means perpendicular planes, proportional normals mean parallel planes, and otherwise use the dot-product formula for the angle between the normals.",
  "61": "The plane passes through (a, 0, 0), (0, b, 0) and (0, 0, c). Try an equation of the form x/a + y/b + z/c = k and see which k makes all three points satisfy it.",
  "73": "Choose one convenient point on the first plane, for example by setting two coordinates to zero, and apply the point-to-plane distance formula to the second plane. Use the first plane's equation to simplify the numerator."
 },
 "ch12/06c_exercises_12.6": {
  "9": "Slice with z = k first: the right side becomes 1 + k², which is never zero, so ask what the horizontal traces look like at every height. Then look at the slices x = k and y = k. For part (c), complete the square in y before you compare with part (a).",
  "19": "Here y is the variable to the first power, so treat y as the height. Fix x = k, then z = k, and see which way each family of parabolas opens. The horizontal-style traces y = k are the ones that turn out to be hyperbolas."
 },
 "ch13/01b_exercises_13.1": {
  "13": "Compare the components: y = x^2 and z = x^3 whenever you write them in terms of x = t^2. Also notice x = t^2 is never negative, so only part of those curves is traced, and t and -t give the same point.",
  "19": "Two components are cos 4t and sin 4t, so x^2 + z^2 = 1: the curve stays on a cylinder whose axis is the y-axis. The remaining component, y = t, tells you it moves steadily along that axis.",
  "21": "Since x = t, z = x^2, so the curve lies on a parabolic cylinder. Then look at y = 1/(1 + t^2): it is never more than 1, it is largest at t = 0, and it goes to 0 as |t| grows.",
  "25": "Substitute the three components into x^2 + y^2 and simplify with cos^2 t + sin^2 t = 1. Then think about what the distance from the z-axis does as the height z = t increases.",
  "37": "Set the two expressions for z equal and square both sides. The y^2 terms cancel, which leaves a parabola in x and y. Parametrize that parabola with x = t, then get z from the plane.",
  "39": "The circular cylinder handles x and y: take x = 2 cos t and y = 2 sin t. The parabolic cylinder then gives the height directly in terms of x."
 },
 "ch13/02b_exercises_13.2": {
  "1": "Each difference r(b) − r(a) is the arrow from the tip of r(a) to the tip of r(b), so the first ones join P to R and P to Q. Dividing by a number smaller than 1 only stretches an arrow. Then picture what happens to these arrows as the second time gets closer to 4.",
  "3": "Set x = t − 2 and y = t² + 1, solve the first equation for t, and substitute into the second to get the Cartesian curve. Draw r(−1) from the origin and r′(−1) from the point r(−1).",
  "15": "a, b and c are constant vectors, so treat them like constant coefficients: differentiate only the scalar factors 1, t and t² (Theorem 3, Formulas 1 and 2).",
  "19": "Differentiate each component, evaluate the derivative at t = 0, then divide by its length. Watch the chain-rule factor from sin 2t.",
  "25": "First find which t gives the point (1, 0, 1). The z-coordinate e^(−t) = 1 settles it. Then evaluate r′ at that t, using the Product Rule on the first two components.",
  "49": "Write |r(t)| as the square root of r(t)·r(t), then differentiate with the Chain Rule on the outside and Formula 4 of Theorem 3 on the inside."
 },
 "ch13/03b_exercises_13.3": {
  "3": "Compute |r'(t)|² = 2 + e^{2t} + e^{-2t} and compare it with (e^t + e^{-t})². Once the radicand is a perfect square, the integral is elementary.",
  "5": "Here |r'(t)| = √(4t² + 9t⁴) = t√(4 + 9t²) on [0, 1], since t ≥ 0. After factoring out t, the substitution u = 4 + 9t² finishes it.",
  "17": "The speed |r'(t)| is a constant, so T is just r' divided by that number. Differentiate T, then normalize to get N; κ = |T'|/|r'|.",
  "31": "Write κ(x) = e^x/(1 + e^{2x})^{3/2} and maximize it. Differentiating and setting the numerator to zero gives a simple equation in e^{2x}. For the limit, look at which power of e^x dominates.",
  "33": "Curvature is the reciprocal of the radius of the best-fitting circle. Ask which point needs the smaller circle to hug the curve, then estimate that radius from the grid.",
  "37": "Curvature is never negative, and it is zero exactly where the curve has an inflection point or is straight. Check which graph vanishes where the other one changes concavity or flattens out.",
  "43": "First find the t that gives the point, which is t = 1. Here |r'(t)| = 1 + 2t² exactly, so T has no square root. Differentiate T before you substitute t = 1.",
  "49": "The normal plane at a point has normal vector r'(t). Set r'(t) parallel to ⟨6, 6, −8⟩ and solve for t.",
  "51": "Use the Chain Rule to write dT/ds as (dT/dt)/(ds/dt). Then write T' as |T'| N and use Formula 9."
 },
 "ch13/04c_exercises_13.4": {
  "11": "Differentiate each component on its own, minding the chain rule on e^{-t}. When you square the speed, look for a perfect square: 2 + e^{2t} + e^{-2t} can be written as (e^t + e^{-t})^2.",
  "19": "Minimizing |v(t)| is the same as minimizing |v(t)|^2, and squaring removes the square root. Write |v(t)|^2 as a polynomial in t and find where its derivative is zero.",
  "22": "Constant speed means v(t)·v(t) is a constant. Differentiate that dot product with the product rule and see what it says about v·a.",
  "25": "Use the range formula d = v0^2 sin(2α)/g from Example 5. With α = 45°, sin 2α = 1, so solve d = v0^2/g for v0.",
  "31": "The boat's velocity relative to the ground is its own velocity through the water plus the current f(x) j. In part (a), x grows at 5 m/s, so x = 5t, and dy/dt = f(5t) can be integrated until the boat reaches x = 40.",
  "35": "Compute r' and r'' first; this is the helix, and its speed is constant. A constant speed tells you a_T right away (see Equation 8), and then Equation 10 or |a|^2 = a_T^2 + a_N^2 gives a_N."
 },
 "ch14/01c_exercises_14.1": {
  "5": "Read the table as a function of two inputs: fix the row for the wind speed and the column for the duration. For (b) and (c), freeze one input and follow how the entries change along the row or column that remains.",
  "13": "A logarithm needs a strictly positive argument, so solve 9 - x^2 - 9y^2 > 0. Dividing by 9 shows this is the inside of an ellipse, and the boundary is not included.",
  "17": "There are two separate conditions. The square root needs y - x^2 >= 0, which is on or above a parabola, and the denominator rules out the two vertical lines where x^2 = 1.",
  "23": "Write z = 10 - 4x - 5y in the form 4x + 5y + z = 10, which is a plane. Find its three intercepts by setting two of the variables to zero each time, then join them to get the first-octant triangle.",
  "30": "Use features that pin each graph down: which functions are zero along both axes, which are periodic, which are smooth versus creased (absolute values make creases), and which stay bounded as you go far from the origin.",
  "33": "Find the closed contour loops near the summit and compare how tightly the contours are packed around each point. Packed contours mean steep ground, and spread-out contours mean gentle ground.",
  "43": "Set y e^x = k and solve for y, which gives y = k e^{-x}. Each level curve is a vertically scaled copy of a decaying exponential, and k = 0 gives the x-axis.",
  "55": "The function sin(xy) is constant wherever xy is constant, so its level curves are hyperbolas xy = c. Look for the contour map made of hyperbolas, then find the graph whose oscillations speed up as you move away from the axes.",
  "61": "A level surface is x + 3y + 5z = k for a constant k. Every one of these has the same normal vector, so think about what family of surfaces that describes.",
  "65": "Each change acts on the output z = f(x, y) only, so the surface moves or stretches vertically. Compare this with shifting and scaling y = f(x) in one variable."
 },
 "ch14/02b_exercises_14.2": {
  "9": "Before anything clever, restrict the function to each coordinate axis in turn. Compare the two constants you get.",
  "13": "Paths all suggest 0, so try to prove it. Use |x| ≤ sqrt(x² + y²) to bound the absolute value of the fraction by |y|, then squeeze.",
  "21": "Look for a path where the terms in the denominator have comparable size. Setting x = y and seeing what survives as both go to 0 (with z = 0) is a good first test.",
  "25": "Substitute f(x, y) in for t in g. The square root needs a nonnegative input, so the question becomes for which (x, y) the expression 2x + 3y − 6 is at least 0, which is a half-plane.",
  "28": "A rational function fails to be continuous only where its denominator is zero. Ask which points make 1 − x² − y² = 0 and what shape that set is.",
  "37": "Away from the origin this is a rational function whose denominator never vanishes. At the origin, bound |x²y³/(2x² + y²)| by a multiple of |y|³ to find the limit, then compare it with the value assigned there, 1.",
  "39": "Put x = r cos θ and y = r sin θ. The denominator becomes r², so the expression reduces to r times a bounded function of θ."
 },
 "ch14/03c_exercises_14.3": {
  "1": "Each partial derivative asks what happens to temperature when you move in one direction only: east-west, north-south, or forward in time. For (b), note that x is longitude measured west, so increasing x means moving west, toward the warm air.",
  "5": "Through the point above (1, 2), follow the surface along a line parallel to the x-axis and then along one parallel to the y-axis. Check whether the height goes up or down as each coordinate increases.",
  "9": "Find the places where one surface has horizontal tangents in the x-direction. The graph of f_x must cross zero exactly there, so check which other surface is zero along those lines, and do the same for y.",
  "21": "Use the Quotient Rule twice, once treating y as a constant and once treating x as a constant. Simplify each numerator before writing the final answer.",
  "31": "The derivative of ln of an inside expression is (derivative of the inside) divided by the inside. Only the coefficient of the variable you are differentiating survives in the numerator.",
  "50": "Treat f and g as unknown one-variable functions and use the one-variable Chain Rule. Each inner expression (xy or x/y) contributes its own partial derivative as a factor.",
  "69": "Along the row x = 3, the change in f with x comes from comparing the rows above and below at the same y. Averaging the forward and backward difference quotients gives f_x. For f_xy, estimate how f_x changes as y moves from 2.0 to 2.2 or 1.8.",
  "81": "Differentiate both sides of the equation with respect to R_1, holding R_2 and R_3 fixed and treating R as a function of R_1. Then solve for the partial derivative of R.",
  "87": "If such an f existed and had continuous second partials, Clairaut's Theorem would apply. Compute (f_x)_y and (f_y)_x from the given formulas and compare them."
 },
 "ch14/04c_exercises_14.4": {
  "11": "Compute f_x and f_y and note where they are continuous; y = 4 lies safely inside the region where √y is differentiable, so Theorem 8 applies. Then plug f(1, 4) and the two partials at (1, 4) into the linearization formula (3).",
  "21": "Linearize f at (3, 2, 6), where the square root is a whole number, using the three-variable formula; each partial has the form (coordinate)/f. Then evaluate L at (3.02, 1.97, 5.99), using the small changes 0.02, −0.03 and −0.01.",
  "31": "Write dz = 10x dx + 2y dy and evaluate at (1, 2) with dx = 0.05 and dy = 0.1. For Δz, compute f(1.05, 2.1) − f(1, 2) exactly and set the two numbers side by side.",
  "35": "The amount of tin is the change in the volume V = πr²h of the closed can when the radius grows by the thickness and the height grows by twice the thickness (top and bottom). So estimate ΔV with dV, taking r = 4, h = 12, dr = 0.04 and dh = 0.08.",
  "37": "The area of paint is the change in the area A = xy when each dimension of the rectangle grows by twice the stripe width. Convert 3 in. to feet first, then estimate ΔA with dA = y dx + x dy.",
  "43": "Expand Δz = f(a + Δx, b + Δy) − f(a, b) algebraically and pick out the terms 2aΔx + 2bΔy. What is left over is (Δx)² + (Δy)²; write it as ε₁Δx + ε₂Δy and identify each ε.",
  "45": "Start from the expression for Δz in Definition 7 and let (Δx, Δy) → (0, 0). Every term on the right is a product with a factor that tends to 0, so Δz → 0. Then translate that statement into the required limit."
 },
 "ch14/05c_exercises_14.5": {
  "5": "w depends on three intermediate variables, so Case 1 needs three terms: w_x x'(t) + w_y y'(t) + w_z z'(t). When you find w_z, remember that y/z = y·z^(-1), so the z-derivative of the exponent is -y/z^2.",
  "11": "Draw the tree z → (r, θ) → (s, t). The partials of θ = √(s² + t²) are s/θ and t/θ, which keeps the algebra short.",
  "17": "Put u at the top, x and y in the middle row, and r, s, t under each of them. Each of ∂u/∂r, ∂u/∂s, ∂u/∂t has two paths, so each formula has two terms.",
  "32": "Move everything to one side so that F(x, y, z) = xyz − cos(x + y + z) = 0. Differentiating the cosine gives a sine with a plus sign, which shows up in each of F_x, F_y, F_z. Then use ∂z/∂x = −F_x/F_z.",
  "35": "First check that the bug is at (2, 3) when t = 3, because that is where the given partials of T apply. Then compute dx/dt and dy/dt at t = 3 and put them into Case 1.",
  "39": "Write each quantity as a function of ℓ, w, h: V = ℓwh, S = 2(ℓw + ℓh + wh), and diagonal L = √(ℓ² + w² + h²). Each rate is then a three-term Case 1 sum, using dh/dt = −3.",
  "45": "Case 2 gives z_r = z_x cos θ + z_y sin θ and z_θ = −z_x r sin θ + z_y r cos θ. For part (b), expand the right side and use sin²θ + cos²θ = 1. The cross terms cancel.",
  "47": "Let u = x − y, so z = f(u) is a function of a single variable. Then ∂z/∂x = f'(u)·∂u/∂x and ∂z/∂y = f'(u)·∂u/∂y. Compare the two inner derivatives."
 },
 "ch14/06c_exercises_14.6": {
  "1": "Read the pressure at K and at S off the isobars (interpolate if a city sits between two curves). The directional derivative is approximately the pressure difference divided by the 300 km between them, so the units are millibars per kilometre.",
  "11": "Compute f_x and f_y, then evaluate them at (3, 4). Before taking the dot product, divide v by its length, which is 5 here, to get a unit vector.",
  "19": "The direction is the vector from P to Q, namely Q minus P. Normalize it, then dot it with the gradient of sqrt(xy) evaluated at (2, 8).",
  "23": "By Theorem 15 the answer is the gradient at the point (direction) together with its length (rate). Differentiate sin(xy) with the chain rule, then substitute x = 1, y = 0 before simplifying.",
  "27": "Write D_u f as |grad f| cos(theta) and ask which angle makes cos(theta) as small as possible. For part (b), evaluate the gradient at (2, -3) and reverse its sign.",
  "29": "The direction of fastest change is the gradient, so you need grad f to be a positive multiple of <1, 1>. Set its two components equal to each other and check that they are positive.",
  "33": "Find all three partial derivatives of V and evaluate them at (3, 4, 5). Part (a) needs v normalized; parts (b) and (c) are the gradient and its length.",
  "43": "Move everything to one side, for example F(x, y, z) = x e^y cos z - z, so that the surface is a level surface of F. Its gradient at (1, 0, 0) is the normal vector for both the plane and the line.",
  "57": "Use F = sqrt(x) + sqrt(y) + sqrt(z) to write the tangent plane at (x0, y0, z0), then multiply through by 2 to tidy it up. Set two variables to zero at a time to read off each intercept, and use the fact that the point lies on the surface when you add them.",
  "63": "Each known value gives one linear equation, grad f . u = D_u f and grad f . v = D_v f, in the two unknown components of the gradient. Ask what nonparallel u and v guarantee about that 2-by-2 system."
 },
 "ch14/07c_exercises_14.7": {
  "1": "Compute D = f_xx f_yy − (f_xy)² from the given numbers in each part. Its sign, then the sign of f_xx, tells you which case of the Second Derivatives Test applies.",
  "3": "Look for points that nested closed ovals shrink toward, and for a point where a level curve crosses itself. Check which way the labels increase around each one. Then solve f_x = 3x² − 3y = 0 and f_y = 3y² − 3x = 0 together by substituting y = x² into the second equation.",
  "13": "Since e^x is never zero, f_x = e^x cos y = 0 forces cos y = 0. Check what that does to f_y = −e^x sin y before you look for any critical points at all.",
  "31": "Find the interior critical points first, then handle the four sides x = ±1 and y = ±1 one at a time. Each side gives a one-variable function on [−1, 1], so check its critical numbers and its endpoints (the corners).",
  "41": "Minimize the squared distance (x − 4)² + (y − 2)² + z² rather than the distance itself, and use the cone equation to replace z² with x² + y². That leaves a function of x and y only.",
  "43": "Call the numbers x, y and 100 − x − y, so the product is a function of two variables. Set both partial derivatives of xy(100 − x − y) to zero, remembering that x and y must be positive.",
  "51": "Write the volume constraint xyz = 32,000 and solve it for z. Substitute into the cardboard area xy + 2xz + 2yz so the area depends on x and y alone, then follow the pattern of Example 6."
 },
 "ch14/08c_exercises_14.8": {
  "1": "Trace the curve g(x, y) = 8 and note the highest- and lowest-labelled level curves of f it reaches. At an extreme the constraint curve only touches a contour, it does not cross it, so look for those points of tangency and estimate their values from the nearby labels.",
  "3": "Write the system 2x = λy, 2y = λx and xy = 1, and use the first two equations to show that x² = y². Before you call any candidate a maximum, check whether points on the hyperbola can go arbitrarily far from the origin.",
  "11": "The Lagrange equations take the form 2x = 4λx³, and the same for y and z. Factor each one as x(1 − 2λx²) = 0 rather than dividing, so that each variable is either 0 or has square 1/(2λ). Then work through the cases by how many of the variables are nonzero.",
  "19": "First find the critical points of e^{−xy} inside the ellipse. On the boundary, use the fact that e^{−xy} is monotone in xy, so it is enough to find the extremes of xy on x² + 4y² = 1 with a multiplier. Then compare every candidate value.",
  "25": "Let the sides be x and y. Maximize A = xy subject to 2x + 2y = p; the two gradient equations each give λ in terms of one side, so compare them.",
  "35": "The box has its opposite vertex (x, y, z) on the plane, so maximize V = xyz subject to x + 2y + 3z = 6. Multiplying each Lagrange equation by its missing variable, as in Example 1, makes the left sides equal.",
  "45": "The n-th root is increasing, so you can maximize the product x₁x₂⋯xₙ instead (or its logarithm, a sum). Each Lagrange equation then says that the product divided by xᵢ equals λ, and this forces every xᵢ to be equal."
 },
 "ch15/01c_exercises_15.1": {
  "1": "With m = 3 and n = 2, the x-cuts fall at 2, 4, 6 and the y-cuts at 2, 4, so each subrectangle has area 4. List the six upper right corners in a small table and evaluate xy at each before you add anything.",
  "7": "Ask how f changes as x and y increase: the quantity 52 − x² − y² goes down as either variable goes up. So on each subrectangle, which corner gives the tallest column and which gives the shortest?",
  "9": "The centers of the four 2-by-2 squares are (1, 1), (3, 1), (1, 3) and (3, 3). Estimate f at each by seeing which two contours it falls between, and remember that ΔA = 4. For part (b), divide by the area of R.",
  "13": "Sketch z = 4 − 2y over the unit square. The height depends only on y, so every cross-section parallel to the yz-plane is the same trapezoid. Find its area and multiply by the length of the solid in the x-direction.",
  "17": "Go back to Definition 5. Every term of a Riemann sum for a constant function is k ΔA, whatever sample point you choose, so the double sum is k times the sum of all the subrectangle areas. What is that total area?"
 },
 "ch15/02b_exercises_15.2": {
  "3": "Work from the inside out: in the inner integral y is a constant, so 1 + 4xy is just a linear polynomial in x. Evaluate it at x = 0 and x = 1, then integrate the resulting function of y.",
  "9": "Split the integrand into x/y and y/x. Each piece is a product of a function of x and a function of y, so by Equation 5 each double integral becomes a product of two single integrals (logarithms will appear from 1/x and 1/y).",
  "17": "The integrand factors as [x/(x^2 + 1)] times y^2, and the region is a rectangle, so write the double integral as a product of an x-integral and a y-integral. The x-integral yields to the substitution u = x^2 + 1.",
  "19": "Integrate with respect to y first: with x fixed, x sin(x + y) antidifferentiates to -x cos(x + y) at once. The outer x-integral then needs integration by parts.",
  "23": "The integrand is the height of the solid, so the top is the plane z = 4 - x - 2y and the base is the unit square in the xy-plane. Find the plane's height at the four corners of the square to see how it tilts.",
  "27": "Solve the equation for z to get the top surface z = 1 - x^2/4 - y^2/9, and check it stays nonnegative on the rectangle. The volume is the double integral of that height over [-1, 1] x [-2, 2], done in either order.",
  "35": "First read off the rectangle from the vertices: R = [-1, 1] x [0, 5], with area 10. The average value is the double integral of x^2 y over R divided by that area, and the integrand is separable."
 },
 "ch15/03b_exercises_15.3": {
  "5": "The inner variable is r, and the integrand does not involve r at all, so the inner integral just multiplies by the length of the r-interval. What is left is a single integral in theta that a substitution u = sin(theta) handles.",
  "13": "Sketch the region: it lies under y = x^2 between x = 0 and x = 1. Integrating in y first gives an antiderivative of cos y evaluated at y = x^2, and the factor x already in the integrand sets up a substitution for the outer integral.",
  "17": "Before integrating anything, look at symmetry: the disk is symmetric about both axes, and the integrand is a sum of terms that are odd in x or odd in y. Decide what each term contributes over the whole disk.",
  "21": "Plot the three vertices and find the equation of the slanted edge through (4, 1) and (1, 2). Describing the triangle with horizontal arrows (x from 1 to that edge, y from 1 to 2) gives a single iterated integral.",
  "43": "Draw the region under y = ln x for 1 <= x <= 2. To integrate in x first, solve the curve for x in terms of y and note that y runs from 0 up to the largest value of ln x on the interval; a horizontal arrow starts on the curve and ends on the line x = 2.",
  "45": "As written, the inner integral needs an antiderivative of e^(x^2), which does not exist in elementary terms. Sketch the triangle described by the limits and describe it with x on the outside; the inner integral then produces a factor that makes a substitution possible.",
  "51": "Do not try to treat D as one region. Split it into its four corner triangles (or use symmetry: x^2 is even, and the four pieces are mirror images), and describe each triangle as a type I region using the diamond's edge lines.",
  "58": "Draw each piece from its limits: the first is bounded by x = 0 and x = 2y for 0 <= y <= 1, the second by x = 0 and x = 3 - y for 1 <= y <= 3. Together they form one triangle; find its vertices, then describe it with vertical arrows."
 },
 "ch15/04b_exercises_15.4": {
  "1": "The boundary is one circle plus parts of two axes, so polar is the natural choice. Read off the radius range, then trace the angle counterclockwise from the positive x-axis to the point where the shading stops.",
  "11": "Squaring x = √(4 − y²) shows the boundary is the right half of a circle of radius 2. The region is a half-disk with θ running from −π/2 to π/2. Once you have the extra factor r, the substitution u = r² makes the inner integral elementary.",
  "13": "In the first quadrant, arctan(y/x) is the polar angle θ itself. The condition 0 ≤ y ≤ x becomes 0 ≤ θ ≤ π/4, so the integrand is just θ·r over a polar rectangle.",
  "15": "Solve cos 3θ = 0 to find two consecutive angles where the curve passes through the origin with cos 3θ ≥ 0 between them. That gives one petal, with r running from 0 to cos 3θ.",
  "25": "Set the cone and the sphere equal to find where they meet. This gives a circle whose radius bounds the shadow disk in the xy-plane. The height of the solid is the sphere's top minus the cone, both written in terms of r.",
  "35": "Sketch the three pieces together. They fit into one part of a ring between two circles centered at the origin, cut off by the x-axis and one line through the origin. Identify those two radii and two angles."
 },
 "ch15/05c_exercises_15.5": {
  "1": "Use Q = ∬ σ dA on a rectangle, so the limits are constants: integrate 2xy + y² in y from 0 to 2 first, holding x fixed, then integrate in x from 1 to 3.",
  "5": "Sketch the triangle. The right-hand boundary changes at y = 1, so either split it into two type I pieces at x = 2, or describe it as type II with x running from 0 to the two slanted lines written as functions of y.",
  "15": "Put the right-angle vertex at the origin and the two equal sides on the axes, so the density is K(x² + y²) and the hypotenuse is x + y = a. The setup is symmetric in x and y, so once you have x̄ you also have ȳ.",
  "27": "Find C from the condition that the integral of f over the rectangle [0,1] × [0,2] equals 1. For (c), draw the line x + y = 1 inside that rectangle; the region below it is a triangle, so the inner limit depends on the outer variable.",
  "29": "f factors as (0.5e^(−0.5x))(0.2e^(−0.2y)), which is a product of two exponential densities, so X and Y are independent. Each probability and each expected value then becomes a single-variable integral you already know how to do."
 },
 "ch15/06c_exercises_15.6": {
  "11": "The solid is type 1: the floor is z = 0 and the roof is z = 1 + x + y. Describe the shadow in the xy-plane as 0 ≤ x ≤ 1, 0 ≤ y ≤ √x, so the z-integral comes first and simply multiplies 6xy by the column height.",
  "19": "Find where the plane 2x + y + z = 4 meets each axis to get the vertices. Then integrate dz from 0 up to 4 − 2x − y over the triangle in the xy-plane bounded by the axes and the line 2x + y = 4.",
  "23": "Use the first-octant part of the cylinder to give z from 0 to √(1 − y²). The shadow in the xy-plane is the triangle between y = 0, y = x and x = 1, and for each x the variable y runs from 0 to x.",
  "27": "Read the limits from the outside in: the outer two describe a triangle in the xz-plane, bounded by z = 0, x = 0 and z = 1 − x. Over that triangle y rises from 0 to the plane y = 2 − 2z, so picture a solid of type 3.",
  "35": "Write the region as a set of inequalities: 0 ≤ z ≤ y ≤ x ≤ 1. Every one of the other orders is just a different way of reading off that chain, so sketch the shadow on each coordinate plane before writing the limits.",
  "39": "Both the cube and the density stay the same when you swap the variables, so the centre of mass has equal coordinates. On a box the integral of x² + y² + z² splits into three single-variable pieces.",
  "51": "The volume of the cube is L³. Because xyz is a product of one-variable functions and the region is a box, the triple integral factors into three copies of the integral of t from 0 to L."
 },
 "ch15/07b_exercises_15.7": {
  "3": "Get r from r^2 = x^2 + y^2 first. Then, before you pick θ from tan θ = y/x, find which quadrant the point (x, y) is in, because arctan alone can give you an angle in the wrong quadrant.",
  "9": "Wherever x^2 + y^2 appears, replace it with r^2, and replace a lone y with r sin θ. In part (b), once you have substituted, divide out a common factor of r.",
  "17": "The cylinder becomes r = 4 and the integrand becomes r. Don't forget the extra factor r in dV. All the limits are constants, so the integral splits into a product of three one-variable integrals.",
  "21": "Write the cone as z = 2r (take the upper half, since z ≥ 0). That makes the z-limits 0 to 2r. Then turn x^2 into r^2 cos^2 θ, include the Jacobian r, and use a half-angle identity for the θ-integral."
 },
 "ch15/08b_exercises_15.8": {
  "1": "Read each triple as (rho, theta, phi) and substitute into x = rho sin(phi) cos(theta), y = rho sin(phi) sin(theta), z = rho cos(phi). Check your result: x^2 + y^2 + z^2 should equal rho^2.",
  "5": "Fixing phi fixes the angle every point makes with the positive z-axis, while rho and theta are free. Ask which surface through the origin consists of all rays at one fixed angle from an axis, and which way it opens since pi/3 < pi/2.",
  "17": "Read the solid off the limits first: rho up to 3 is a ball, theta from 0 to pi/2 keeps one quarter around the z-axis, and phi up to pi/6 keeps a narrow cone about the positive z-axis. All limits are constant, so the integral splits into a product of three one-variable integrals.",
  "21": "Replace x^2 + y^2 + z^2 by rho^2, so the integrand becomes rho^4, and describe the ball with constant limits 0 <= rho <= 5, 0 <= theta <= 2pi, 0 <= phi <= pi. Do not forget the rho^2 sin(phi) from dV before splitting into three single integrals.",
  "30": "Translate each boundary: the sphere is rho = 2, the cone z = sqrt(x^2 + y^2) is phi = pi/4, and the xy-plane is phi = pi/2. 'Below the cone and above the plane' means phi runs between those two values.",
  "35": "In spherical coordinates the region is 0 <= rho <= 1, 0 <= phi <= pi/4, with theta going all the way around. Symmetry about the z-axis puts the centroid on that axis, so you only need the moment integral of z = rho cos(phi) divided by the volume."
 },
 "ch15/09c_exercises_15.9": {
  "7": "The map is linear, so it sends the rectangle to a parallelogram. Map the four corners (0,0), (3,0), (3,2), (0,2) and join them in the same order.",
  "13": "Substitute x = 2u, y = 3v into the ellipse equation: it becomes the unit circle u² + v² = 1. Find the (constant) Jacobian, then use polar coordinates in the uv-plane.",
  "21": "Copy Example 3: let u = y − x and v = y + x. The four sides of the trapezoid then become u = ±v and v = 1, v = 2, and you should integrate in u first."
 },
 "ch16/01c_exercises_16.1": {
  "5": "The denominator is exactly the length of the numerator vector, so every arrow has length 1 and only its direction matters. Find the direction at a few points on the axes and on the lines y = x and y = -x.",
  "11": "Look at the signs of the components quadrant by quadrant. In the first quadrant both are positive; in the second, y > 0 but x < 0. Then ask which plot changes direction in that way.",
  "17": "The k-component is the constant 3, so every arrow rises at the same rate. The horizontal part is the position vector (x, y), which points away from the z-axis and gets longer the farther you are from it.",
  "23": "Write f as (x² + y² + z²)^(1/2) and use the Chain Rule for each partial derivative. Then simplify the gradient in terms of the position vector x and its length |x|.",
  "29": "Compute the gradient first. Then decide where it points relative to the position vector (x, y) and how its length changes with distance from the origin.",
  "35": "For (b), the velocity of the particle is (dx/dt, dy/dt), and it must equal F at the particle's position. Each resulting equation is separable, and the condition at (1, 1) fixes the constants. Eliminating t then gives a relation between x and y."
 },
 "ch16/02c_exercises_16.2": {
  "3": "Parametrize the circle of radius 4 as x = 4 cos t, y = 4 sin t and pick the t-interval that gives x ≥ 0, namely −π/2 ≤ t ≤ π/2. The speed is then the constant 4, and the remaining integral of cos t sin⁴ t yields to the substitution u = sin t.",
  "7": "Split C into its two segments and parametrize each one separately. On the first segment y = 0, so dy = 0 and most terms vanish. Use r(t) = (1 − t)r₀ + t r₁ on the second, then add the two results.",
  "11": "Write the segment as x = t, y = 2t, z = 3t, 0 ≤ t ≤ 1. The speed is the constant √14, and the integrand becomes t e^{6t²}, which a simple u-substitution handles.",
  "17": "You don't need a formula. Look at the sign of F · T along each path. Going up the line x = −3, check whether the arrows have an upward or a downward component. On the circle, compare the way the field swirls with the counterclockwise direction of travel.",
  "21": "Substitute x = t³, y = −t², z = t into F, find r′(t) = ⟨3t², −2t, 1⟩, and take the dot product. Each of the three terms can then be integrated by an elementary substitution.",
  "33": "Parametrize the right half of the circle of radius 2 with t from −π/2 to π/2, so that ds = 2 dt. Symmetry about the x-axis tells you ȳ = 0 before you integrate anything, so only the mass and the x-moment need computing.",
  "39": "Work is the integral of F(r(t)) · r′(t) dt. Here r′(t) = ⟨1 − cos t, sin t⟩, so substitute x and y from the cycloid into F, expand the dot product, and integrate term by term over [0, 2π].",
  "43": "Gravity on the man and the can is a constant downward force F = −(160 + 25) k. Parametrize the helix, or notice that F · dr involves only dz, so the work depends only on the vertical rise and not on the number of turns."
 },
 "ch16/03c_exercises_16.3": {
  "7": "Name P = ye^x + sin y and Q = e^x + x cos y, and compare dP/dy with dQ/dx. If they agree on all of R^2, integrate P in x and let the 'constant' be a function g(y), then pin g down using Q.",
  "11": "For (a), check whether <2xy, x^2> is the gradient of some simple function of x and y, and recall what Theorem 2 says about gradient fields. For (b), you then only need that function at the two shared endpoints.",
  "15": "Integrate the i-component yz in x to get xyz + g(y, z), then match the j- and k-components to determine g. Once you have f, the segment itself is irrelevant: evaluate f at (4, 6, 3) and at (1, 0, -2).",
  "23": "Picture a small closed loop around the origin traversed counterclockwise and ask whether the arrows along it tend to point with the direction of travel. A loop integral that is clearly nonzero rules out a conservative field (Theorem 3).",
  "27": "Assume F = grad f, so P = f_x, Q = f_y and R = f_z. Each claimed equality is then a pair of mixed second partials of f, and Clairaut's Theorem applies because those partials are continuous.",
  "29": "Treat each property in turn: around any point of the open first quadrant, can you fit a small disk that stays inside? Can any two points be joined by a segment within the set? Can a simple closed curve in the set surround a point that is not in it?",
  "33": "For (b), parametrize the upper half as (cos t, sin t), 0 <= t <= pi, and the lower half as (cos t, -sin t) over the same t-interval; the denominator becomes 1 on the circle. To decide about Theorem 6, look at whether the domain of F, which excludes the origin, satisfies the theorem's hypotheses."
 },
 "ch16/04c_exercises_16.4": {
  "3": "For part (b), compute Q_x - P_y first; with P = xy and Q = x^2y^3 it is a simple polynomial. Then describe the triangle as a type I region: for 0 ≤ x ≤ 1, y runs from the x-axis up to the line through (0,0) and (1,2).",
  "7": "Do not try to integrate e^{√x} or cos(y^2): see what happens to them when you form ∂Q/∂x − ∂P/∂y. Then sketch the two parabolas to find where they meet, which gives the limits of the double integral.",
  "9": "Form Q_x − P_y from P = y^3 and Q = −x^3; the result is a multiple of x^2 + y^2, which suggests switching to polar coordinates over the disk of radius 2.",
  "17": "Work is the line integral of F·dr around the given path, and the path is a closed triangle traversed counterclockwise. Identify P and Q from F, compute Q_x − P_y, and integrate it over the triangle under y = 1 − x.",
  "21": "For (a), parametrize the segment as x = x1 + t(x2 − x1), y = y1 + t(y2 − y1) for 0 ≤ t ≤ 1 and simplify x y' − y x'. For (b), the boundary of the polygon is the union of its edges, so apply the third area formula in (5) one edge at a time.",
  "27": "If C does not enclose the origin, then the region it bounds does not contain the origin, so F has continuous partial derivatives there and Green's Theorem applies directly. Reuse the computation of Q_x − P_y from Example 5."
 },
 "ch16/05c_exercises_16.5": {
  "1": "Identify P = xyz, Q = 0, R = -x^2 y, then expand the del-cross-F determinant along its top row, remembering the minus sign on the j term. For the divergence, differentiate each component only with respect to its own variable.",
  "11": "Write the field as F = P(y) i with P increasing in y (positive above the middle row, negative below). Since P depends only on y, compute dP/dx for the divergence and -dP/dy for the k-component of the curl, then picture which way a paddle wheel would turn.",
  "15": "Check the domain (all of R^3) and compute curl F; if it vanishes, Theorem 4 applies. Then integrate the i-component with respect to x, adding an unknown g(y, z), and match the remaining components one at a time.",
  "19": "If the field were curl G, Theorem 11 would force its divergence to be zero everywhere. So compute the divergence of the given field and see whether it is identically 0.",
  "21": "Irrotational means curl F = 0. In each component of the curl, notice that you are differentiating a function of one variable with respect to a different variable.",
  "31": "Write r = (x^2 + y^2 + z^2)^(1/2) and first find the partial dr/dx = x/r (by symmetry the others follow). Then use the chain rule: the gradient of any function g(r) is g'(r) times the gradient of r."
 },
 "ch16/06c_exercises_16.6": {
  "3": "Every component is linear in u and v, so this has the form r0 + u a + v b. Read off the base point and the two direction vectors, then decide what kind of surface that form always describes.",
  "13": "Look at what x² + y² equals in terms of u, and how z relates to the polar angle of (x, y). Then ask which graph has a height that climbs steadily as you go around the axis.",
  "19": "A plane through a point P0 that contains vectors a and b is r0 + u a + v b. Put in the given point and the two given vectors, then write the result in components.",
  "23": "Use spherical coordinates with ρ = 2 and the two angles as parameters. The cone z = √(x² + y²) is a surface where φ stays constant, so first work out that angle; it is the bound on φ.",
  "26": "The surface is a graph over the unit disk, so describe the disk in polar coordinates and write z in terms of r and θ.",
  "33": "Before you differentiate, find which (u, v) gives (2, 3, 0). Solving x and z together for u and v is the quickest way. Then evaluate r_u × r_v at those values to get the normal.",
  "37": "Write the plane as z = f(x, y) and use the graph area formula. Since the integrand is constant, the area is that constant times the area of the triangle the plane's shadow cuts out of the first quadrant.",
  "41": "With z = xy, the integrand √(1 + z_x² + z_y²) depends only on x² + y², and the region is a disk. Switch to polar coordinates and keep the factor r.",
  "47": "Find r_u and r_v, then take the cross product. Its length simplifies to a perfect square, so the square root disappears before you integrate.",
  "55": "For (a), substitute into (x/a)² + (y/b)² + (z/c)² and use sin² + cos² = 1 twice. For (c), the double integral is |r_u × r_v| over the rectangle [0, π] × [0, 2π].",
  "57": "Complete the square to see that the sphere is centred at (0, 0, 2). Then intersect it with the paraboloid by substituting x² + y² = z, which gives the height of the boundary circle and decides which cap of the sphere lies inside."
 },
 "ch16/07c_exercises_16.7": {
  "4": "On the sphere of radius 2, the distance from the origin is always 2, so f takes one value at every point of S. Once you know that value, the integral is that constant times the surface area.",
  "5": "Treat S as the graph of g(x, y) = 1 + 2x + 3y over the rectangle and use Formula 4. Because the plane is flat, the square-root factor is a constant you can pull out. Remember to replace z with 1 + 2x + 3y in the integrand.",
  "15": "Factor the integrand as (x^2 + y^2)z. Then parametrize the hemisphere with spherical angles (radius 2, phi from 0 to pi/2), where x^2 + y^2 = 4 sin^2(phi) and the stretching factor is 4 sin(phi).",
  "19": "S is a graph z = g(x, y) with upward orientation, so Formula 10 applies directly over the unit square. Find P, Q, R, write z as 4 - x^2 - y^2 in R, then integrate -P g_x - Q g_y + R.",
  "25": "The surface is closed, so use outward normals and handle the two pieces separately. The paraboloid is a graph y = h(x, z) whose outward normal points toward negative y. On the disk y = 1 the outward normal is simply j.",
  "37": "By symmetry the center of mass has x-bar = y-bar = 0, so only z-bar needs computing. The mass is the density times the area 2 pi a^2. Find the integral of z dS with spherical parameters, where z = a cos(phi) and dS = a^2 sin(phi) dphi dtheta.",
  "45": "The heat flow is F = -K grad u. On the cylinder y^2 + z^2 = 6, the inward unit normal is -(y j + z k)/sqrt(6). Check whether F · n is constant on the surface; if it is, the flux is that constant times the lateral area."
 },
 "ch16/08b_exercises_16.8": {
  "1": "Look at where each surface meets the xy-plane. Stokes' Theorem turns each surface integral into a line integral around its edge, so ask whether the two edges are the same curve with the same orientation.",
  "5": "The open box (top plus four sides) has the same boundary as the missing bottom face: the square at z = -1. Use Equation 3 to swap the five faces for that single flat square, oriented to match, or go straight to the line integral around the square.",
  "7": "The triangle lies in the plane x + y + z = 1. Use the flat triangular piece of that plane, oriented upward, as S. Compute curl F, then write the surface integral as a double integral over the triangle's shadow in the xy-plane.",
  "15": "The boundary is the unit circle in the xz-plane (y = 0). Before you parametrize it, use the right-hand rule with the normal pointing along +y to work out which way to go around. Compute the line integral one way and the flux of curl F through the hemisphere the other way.",
  "19": "Cut the sphere along a circle (the equator, say) into two hemispheres. Apply Stokes' Theorem to each one and compare the orientations that their outward normals induce on the shared circle."
 },
 "ch16/09c_exercises_16.9": {
  "1": "Find div F first, since the triple integral over the unit cube is quick. For the surface side, take the six faces one at a time: on each face one coordinate is fixed and the outward normal is ±i, ±j or ±k, so only one component of F matters there.",
  "7": "The solid is a cylinder lying along the x-axis, so after finding the divergence, use polar coordinates in the yz-plane (y = r cos θ, z = r sin θ) and let x run from −1 to 2.",
  "9": "Before setting up any integral, compute the divergence term by term. Each component is differentiated with respect to a variable it may not contain, so see what is left.",
  "19": "Use Equation 8: at each point, compare the arrows coming into a small neighbourhood with the arrows leaving it. Along each axis direction, check whether the arrows get longer or shorter as they move in their own direction.",
  "25": "Treat a·n dS as the flux of the constant vector field F = a and apply the Divergence Theorem. Then ask what the divergence of a constant field is."
 },
 "ch17/01c_exercises_17.1": {
  "1": "Write the auxiliary equation by replacing y'' with r^2, y' with r and y with 1, then factor the quadratic. Two different real roots put you in Case I.",
  "9": "The auxiliary equation r^2 - 4r + 13 = 0 has a negative discriminant, so use the quadratic formula to get roots of the form alpha ± i beta. The real part goes in the exponential and the imaginary part goes inside cosine and sine.",
  "11": "The independent variable here is t, but the method is the same: 2r^2 + 2r - 1 = 0. It doesn't factor, so use the quadratic formula and check the sign of the discriminant to identify the case.",
  "17": "First find the general solution from the roots of 2r^2 + 5r + 3 = 0, then differentiate it. Setting x = 0 in y and y' gives two linear equations for c1 and c2.",
  "21": "The general solution is a combination of cos 4x and sin 4x. At x = π/4 the angle 4x equals π, so each of the two conditions involves only one constant.",
  "23": "The roots of r^2 + 2r + 2 = 0 are complex, so y = e^{-x}(c1 cos x + c2 sin x). Use the Product Rule carefully to get y', then substitute x = 0.",
  "30": "The auxiliary equation is a perfect square, so the general solution is c1 e^{3x} + c2 x e^{3x}. The condition at 0 gives c1 directly; then use the condition at x = 1 to solve for c2."
 },
 "ch17/02c_exercises_17.2": {
  "5": "Find the auxiliary roots first: they are complex (2 ± i), so e^{-x} is not a complementary solution and the plain trial Ae^{-x} is legal. Substituting it multiplies A by the auxiliary polynomial evaluated at r = -1.",
  "9": "The auxiliary roots are 0 and 1, so e^x already solves the complementary equation. Multiply the natural trial (Ax + B)e^x by x before substituting, and impose the initial conditions only on the full solution y_c + y_p.",
  "16": "Factor the auxiliary polynomial r^2 + 3r - 4 and check whether r = 1 is a root. The forcing is a cubic times e^x, so start from a general cubic times e^x and decide whether it needs an extra factor of x.",
  "18": "Split the right side by superposition and treat e^{3x} and x sin 2x separately. The complementary solutions are cos 2x and sin 2x, so compare the second piece's natural trial (Ax + B)cos 2x + (Cx + D)sin 2x against them before writing the final form.",
  "21": "The auxiliary equation has the double root r = 1, so y_1 = e^x and y_2 = xe^x; since e^{2x} is not among them, part (a) needs no modification. For part (b), set up the two equations for u_1' and u_2' and note that the Wronskian of e^x and xe^x is e^{2x}.",
  "25": "Use y_1 = e^x and y_2 = e^{2x} from the roots 1 and 2, and solve the 2x2 system for u_1' and u_2'. Rewriting 1/(1 + e^{-x}) as e^x/(e^x + 1) makes the resulting integrals yield to the substitution w = e^x."
 },
 "ch17/03c_exercises_17.3": {
  "3": "First get k from Hooke's Law using the 0.5 m stretch. Then plug m, c and k into the auxiliary equation mr^2 + cr + k = 0 and look at the sign of the discriminant to see which damping case you are in.",
  "9": "Try x_p = A cos(ω0 t) + B sin(ω0 t) in m x'' + k x = F0 cos(ω0 t). The sine coefficient has to vanish. Divide by m and use k/m = ω^2 to make A look like Equation 6.",
  "13": "Work out 1/C first, then write L Q'' + R Q' + Q/C = 12. A constant voltage only needs a constant particular solution. Use Q(0) = 0 and Q'(0) = I(0) = 0 to fix the two constants.",
  "17": "Expand A cos(ωt + δ) with the cosine addition formula. Then match the coefficients of cos ωt and sin ωt with c1 and c2, and see what that forces A and δ to be."
 },
 "ch17/04b_exercises_17.4": {
  "3": "Substitute y = Σ c_n x^n and shift indices so both sides carry x^n; comparing the lowest powers of x separately tells you that some early coefficients must be zero, and the recursion then jumps in steps of three.",
  "9": "Use y(0) and y'(0) to set c_0 and c_1 before doing anything else. Notice that xy' + y is the derivative of xy; the recursion you get should simplify a lot, and the odd coefficients drop out."
 },
 "05_exercises_1.1": {
  "2": "Every part is a grid-reading question. For (b), look for the points where the two curves cross. For (e) and (f), the domain is the horizontal extent of each curve from endpoint to endpoint, and the range is its vertical extent, from the lowest point to the highest.",
  "9": "Describe the graph in stages: where it climbs fast, where it levels off, and where it breaks pattern. Focus on the sudden drop and recovery around age 30. Ask what kind of real event makes a weight fall quickly, stay low for a few years, and then rebound.",
  "11": "Fix the two ends first. The water starts near freezing while the ice is melting, and in the long run it must settle at room temperature. Then decide whether the change between those two levels is fast or slow at first, and whether the curve should flatten out as it nears room temperature.",
  "13": "Mark where the coolest and warmest times of a day fall, just before sunrise and mid-afternoon. Sketch a smooth curve on a 24-hour axis that passes through a low and a high at about those times.",
  "23": "Compute $f(3+h)$ by substituting $3+h$ everywhere $x$ appears, expanding $(3+h)^2$ carefully. Compute $f(3)$ separately. In the numerator the constant terms should cancel, leaving every term with a factor of $h$ that you can divide out.",
  "31": "Two restrictions stack here. An even (fourth) root needs a nonnegative inside, and because it sits in a denominator it also cannot be zero. So solve the strict inequality $x^2 - 5x > 0$, factoring first and checking the sign on each interval.",
  "39": "Split into cases by the sign of $x$. For $x > 0$ replace $|x|$ by $x$, and for $x < 0$ replace it by $-x$, then simplify each fraction. Don't forget what happens at $x = 0$ itself.",
  "43": "Graph each piece only on its own interval. Draw the line $y = x + 2$ for $x \\le -1$ and the parabola $y = x^2$ for $x > -1$. At the break point $x = -1$, evaluate both formulas to see where the solid dot and the open dot go.",
  "47": "Solve the equation for $y$: first isolate $(y-1)^2$, then take a square root, which introduces a $\\pm$. The bottom half corresponds to one choice of sign. Also note which $x$-values make the expression under the root valid.",
  "55": "Let the base side be $x$ and the height $h$. Write the surface area of an open box as one base plus four sides. Then use the volume condition $x^2 h = 2$ to replace $h$, so that only $x$ remains.",
  "59": "The rate is a step function with three levels separated at \\$10,000 and \\$20,000. For the total tax, apply each rate only to the part of the income that falls inside its bracket, then add the pieces. Do not apply 15% to the whole income."
 }
});
