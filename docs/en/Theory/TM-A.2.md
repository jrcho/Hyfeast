# TM-A.2 Geometry



## 2.1 Spline

### 2.1.1 Overview

Beam tendons commonly follow a parabolic profile. Out-of-plane eccentricity and more complex profiles require a geometric description that also supports calculation of initial prestress losses. Splines provide this description.

A spline joins polynomial pieces smoothly. For $n + 1$ planar points, $\left( x_{i},\ y_{i} \right),\ \ where\ i = 0,\ldots,n$ and there are $n$ segments. Each usually uses a low-degree polynomial. For a smooth spline of degree $m$, derivatives through order $m - 1$ are continuous at the joints (the $C^{m - 1}$ condition). Additional conditions complete the definition.

- Linear spline ($m = 1$)

For $n + 1$ planar points, $\left( x_{i},\ y_{i} \right),\ \ where\ i = 0,\ldots,n$. A linear spline represents the $n$ segments by the following straight lines.

$$
f_i(x)=a_ix+b_i,\quad x_i\le x\le x_{i+1},\quad i=0,\ldots,n-1
\tag{2.1}
$$

Each linear piece has two unknowns ($2*n$). Substituting its endpoint coordinates supplies $2n$ conditions ($C^{0}$), so no additional condition is needed.

- Parabolic spline ($m = 2$)

For $n + 1$ planar points, $\left( x_{i},\ y_{i} \right),\ \ where\ i = 0,\ldots,n$. A parabolic spline represents the $n$ segments by the following quadratics.

$$
f_i(x)=a_ix^2+b_ix+c_i,\quad x_i\le x\le x_{i+1},\quad i=0,\ldots,n-1
\tag{2.2}
$$

Each parabolic piece has three unknowns ($3*n$). Endpoint interpolation ($C^{0}$) provides $2n$ conditions, and equality of derivatives on either side of each interior joint ($C^{1}$) gives $n - 1$ conditions. One additional condition is required, such as a specified slope at any joint.

Given : $\left( x_{i},\ y_{i} \right),\ \ where\ i = 0,\ldots,n$

$y_{p}^{'}$, at any p in [$0,\ldots,n$]

Unkown : $a_{i},\ b_{i},\ c_{i}\ \ where\ i = 0,\ldots,n - 1$

$for\ i = 0,\ldots,n - 1$ (C0 condition : 2*n eqautions)

$$
y_{i} = a_{i}x_{i}^{2} + b_{i}x_{i} + c_{i},
\tag{2.3}
$$

$$
y_{i + 1} = a_{i}x_{i + 1}^{2} + b_{i}x_{i + 1} + c_{i}
\tag{2.4}
$$

$for\ i = 0,n - 2$ (C1 condition : n-1 eqautions)

$$
2a_{i}x_{i + 1} + b_{i} = 2a_{i + 1}x_{i + 1} + b_{i + 1}
\tag{2.5}
$$

$if\ p = n$, $y_{n}^{'} = 2a_{n - 1}x_{n} + b_{n - 1}$

else $y_{p}^{'} = 2a_{p}x_{p} + b_{p}$

Assemble these conditions into simultaneous equations and solve for the unknowns.

- Cubic spline ($m = 3$)

For $n + 1$ planar points, $\left( x_{i},\ y_{i} \right),\ \ where\ i = 0,\ldots,n$. A cubic spline represents the $n$ segments by the following cubic polynomials.

$$
f_i(x)=a_ix^3+b_ix^2+c_ix+d_i,\quad x_i\le x\le x_{i+1},\quad i=0,\ldots,n-1
\tag{2.6}
$$

Each cubic piece has four unknowns ($4*n$). Endpoint interpolation ($C^{0}$) supplies $2n$ conditions. Continuity of the first and second derivatives ($C^{1},\ C^{2}$) gives $2(n - 1)$ more, leaving two additional conditions. Common choices are not-a-knot, clamped and natural. Not-a-knot requires equal third derivatives at the junction of the first two segments and the junction of the last two ($y^{'''}\left( x_{1} \right),\ y'''(x_{n-1})$), requiring $n \geq 3$. Clamped endpoints prescribe slopes, zero or otherwise. Natural endpoints set the second derivative to zero ($y^{''}\left( x_{0} \right) = 0,\ y^{''}\left( x_{n} \right) = 0$).

Given : $\left( x_{i},\ y_{i} \right),\ \ where\ i = 0,\ldots,n$

Boundary condition : not-a-knot, clamped, natural

Unkown : $a_{i},\ b_{i},\ c_{i},\ d_{i}\ \ where\ i = 0,\ldots,n - 1$

$for\ i = 0,\ldots,n - 1$ (C0 condition : 2*n eqautions)

$$
y_{i} = a_{i}x_{i}^{3} + b_{i}x_{i}^{2} + c_{i}x_{i} + d_{i},
\tag{2.7}
$$

$$
y_{i + 1} = a_{i}x_{i + 1}^{3} + b_{i}x_{i + 1}^{2} + c_{i}x_{i + 1} + d_{i}
\tag{2.8}
$$

$for\ i = 0,n - 2$ (C1, C2 condition : 2(n-1) eqautions)

$$
3a_{i}x_{i + 1}^{2} + 2b_{i}x_{i + 1} + c_{i} = 3a_{i + 1}x_{i + 1}^{2} + 2b_{i + 1}x_{i + 1} + c_{i + 1}
\tag{2.9}
$$

$$
6a_{i}x_{i + 1} + 2b_{i} = 6a_{i + 1}x_{i + 1} + 2b_{i + 1}
\tag{2.10}
$$

if natural condition

$$
6a_{0}x_{0} + 2b_{0} = 0
\tag{2.11}
$$

$$
6a_{n - 1}x_{n} + 2b_{n - 1} = 0
\tag{2.12}
$$

else if clamped condition (zero clamped conditon assumed)

$$
3a_{0}x_{0}^{2} + 2b_{0}x_{0} + c_{0} = 0
\tag{2.13}
$$

$$
3a_{n - 1}x_{n}^{2} + 2b_{n - 1}x_{n} + c_{n - 1} = 0
\tag{2.14}
$$

else if not-a-knot condition (noting that $n \geq 3$)

$$
6a_{0} = 6a_{1}
\tag{2.15}
$$

$$
6a_{n - 2} = 6a_{n - 1}
\tag{2.16}
$$

Assemble these conditions into simultaneous equations and solve for the unknowns.

<strong class="tm-ref">Figure A.2.1</strong> compares spline approximations to a parabolic tendon profile defined by seven anchor points. Specifying zero slope at the third anchor makes the parabolic spline reproduce the profile exactly. In <strong class="tm-ref">Figure A.2.1(a)</strong> the natural cubic and parabolic splines have similar shapes. In (b) clamped and not-a-knot curves do not fit this tendon profile well. <strong class="tm-ref">Figure A.2.1(c)</strong> illustrates SciPy's default not-a-knot cubic spline. A parabolic spline requires the user to prescribe a slope. With suitable anchors, a natural cubic spline approximates the profile without that input.

![](../../Theory/media/TM-33/image001.png)

**Figure A.2.1** Spline representation for prestressed tendon profile[splineTest1.py]

<strong class="tm-ref">Figure A.2.2</strong> approximates a sine curve with parabolic and cubic splines. The parabolic fit is sensitive to its extra condition, whereas the natural cubic gives a reasonable approximation here.

![](../../Theory/media/TM-33/image002.png)

**Figure A.2.2** Spline representation for sine curve[splineTest2.py]

### 2.1.2 Formulation

#### (1) Construction

The preceding splines apply to planar curves with strictly increasing x. A general three-dimensional curve can instead be written as a position vector depending on a parameter:

$$
\mathbf{r}(t) = (x(t),\ y(t),z(t))
\tag{2.17}
$$

Here t is the parameter. For the given sampling points assume $t_{i}$ at $\mathbf{r}_{i} = \left( x_{i},\ y_{i},z_{i} \right),\ \ where\ i = 0,\ldots,n$. Apply the preceding spline construction independently to $x(t)$ versus $\left( t_{i},x_{i} \right)$, $y(t)$ versus $\left( t_{i},y_{i} \right)$ and $z(t)$ versus $\left( t_{i},z_{i} \right)$. Natural cubic splines are generally used here because a parabolic spline requires a prescribed $dx/dt,\ dy/dt,\ dz/dt$ and clamped or not-a-knot cubic conditions can distort the profile.

For equally or nearly equally spaced points $\left( x_{i},\ y_{i},z_{i} \right)$, choose sample parameter values $t_{i}\  = \ i$ or $t_{i}\  = \ i/n$. Unequal spacing can distort the spline with these choices. A common alternative uses normalized cumulative straight-line distances between successive points (chord lengths). Normalize to avoid large parameter values and possible numerical overflow when determining the coefficients.

<table>
<tr>
<td></td>
<td><span class="math notranslate nohighlight">&#92;(t_{0} = 0,\ \ t_{i} ≔ L_{i}/L_{n}&#92;)</span><br><span class="math notranslate nohighlight">&#92;(where,\ L_{i} = l_{0} + \ldots + l_{i},\ \ \ l_{i}: = \left\| \mathbf{r}_{i} - \mathbf{r}_{i - 1} \right\|,\ \ \ i = 1,\ldots,n&#92;)</span></td>
<td>(2.18)</td>
</tr>
</table>

The preceding planar spline requires increasing x. More generally express the curve as a parametric position vector:

<strong class="tm-ref">Figure A.2.3</strong> compares an ordinary and a parametric spline for a monotone planar curve; the two do not coincide exactly. <strong class="tm-ref">Figure A.2.4</strong> shows a fit to arbitrary samples, and <strong class="tm-ref">Figure A.2.5</strong> illustrates a three-dimensional curve.

![](../../Theory/media/TM-33/image003.png)

**Figure A.2.3** Spline representation for sine curve[psplineTest1.py]

![](../../Theory/media/TM-33/image004.png)

**Figure A.2.4** Spline representation for sine curve[psplineTest2.py]

![](../../Theory/media/TM-33/image005.png)

**Figure A.2.5** Spline representation for sine curve[psplineTest4.py]

#### (2) Arc length

After constructing $\mathbf{r}(t) = (x(t),\ y(t),z(t))$ as a function of t from the sampling points, determine the arc length s and the inverse relation.

##### (1) Arc length s from parameter t ($\mathbf{s = Q(t)}$)

Calculate arc length from

$$
s(t)=Q(t)=\int_0^t\left\|\mathbf r^{\prime}(u)\right\|\,du
\tag{2.19}
$$

Evaluate this integral numerically with Gaussian quadrature. Accuracy can be increased by recursively halving intervals or repeatedly subdividing them and applying Gaussian quadrature until convergence. The two approaches implement equivalent refinement.

<div class="tm-algorithm"><ol><li>Choose the parameter t and a length tolerance. Compute an initial Gaussian quadrature estimate on [0, t].</li><li>Double the subdivision count, integrate the speed over each subinterval and sum the lengths.</li><li>Return the current length when successive estimates differ by at most the tolerance. Otherwise repeat step 2.</li></ol></div>

**Figure A.2.6** Arc-length integration by successive subdivision

##### (2) Parameter t from arc length s ($\mathbf{t}\mathbf{=}\mathbf{Q}^{\mathbf{- 1}}\mathbf{(s)}$)

This amounts to finding $t = Q^{- 1}(s)$. Given s, solve for t by a bracketing method such as bisection, regula falsi or Brent's method, or by an open method such as secant or Newton iteration. Newton can converge rapidly, but a bracket offers greater reliability. Bisection proceeds as follows.

<div class="tm-algorithm"><ol><li>Choose a target length and a parameter bracket. The length residuals at the two ends must have opposite signs or one must be zero.</li><li>Check for a solution at either end. Otherwise evaluate the length at the midpoint and subtract the target length.</li><li>Return the midpoint when the residual or bracket width meets tolerance. Otherwise replace the endpoint of matching sign with the midpoint and repeat.</li></ol></div>

**Figure A.2.7** Inverting arc length by bisection

The implementation uses Brent's method, which retains the reliability of a bracket and is generally faster than bisection.

##### (3) Arc-length parameterization

Inverting s for t requires a numerical solve. For efficiency, approximate a parametric spline directly in arc length. One method calculates arc lengths at sampling points ($s_{i}$), constructs the spline $t = Q^{- 1}(s)$ for the corresponding ti and forms $\mathbf{r}(s) = \mathbf{r}(Q^{- 1}(s))$. Alternatively, recalculate $s_{i}$ at approximately equal arc-length intervals and construct a parametric spline for spatial coordinates $\mathbf{r}_{i} = \left( x_{i},\ y_{i},z_{i} \right)$. Both are approximations and work best for dense, evenly spaced samples.

Peterson, John W.(2006) "Arc length parameterization of spline curves." Journal of Computer Aided Design.

Wang, Hongling, Joseph Kearney, and Kendall Atkinson (2002). "Arc-length parameterized spline curves for real-time simulation." Proc. 5th International Conference on Curves and Surfaces. Vol. 387396..

#### (3) Tangent, normal and curvature

[https://math.libretexts.org/Core/Calculus/Vector_Calculus/2%3A_Vector-Valued_Functions_and_Motion_in_Space/2.3%3A_Curvature_and_Normal_Vectors_of_a_Curve](https://math.libretexts.org/Core/Calculus/Vector_Calculus/2%3A_Vector-Valued_Functions_and_Motion_in_Space/2.3%3A_Curvature_and_Normal_Vectors_of_a_Curve)

In addition to arc length, the following geometric quantities can be calculated from the parametric spline.

The tangent and unit tangent vectors are

$$
\mathbf{T}(t) = \frac{d\mathbf{r}}{dt},\ \ \ \widehat{\mathbf{T}}(t) = \frac{\mathbf{T}}{\left\| \mathbf{T} \right\|} = \frac{d\mathbf{r}/dt}{\left\| d\mathbf{r}/dt \right\|}
\tag{2.20}
$$

With arc length as parameter, the tangent and unit tangent take the following form.

$$
\mathbf{T}(s) = \frac{d\mathbf{r}}{ds},\ \ \ \widehat{\mathbf{T}}(s) = \frac{d\mathbf{r}}{ds}
\tag{2.21}
$$

The curvature vector is the second derivative of position with respect to arc length, equivalently the derivative of the unit tangent with respect to arc length.

$$
\kappa = \left\| \frac{d^{2}\mathbf{r}}{ds^{2}} \right\| = \left\| \frac{d\widehat{\mathbf{T}}}{ds} \right\|
\tag{2.22}
$$

The chain rule gives an expression in parameter $t$:

$$
\kappa = \left\| \frac{d\widehat{\mathbf{T}}}{dt}\frac{dt}{ds} \right\| = \frac{1}{ds/dt}\left\| \frac{d\widehat{\mathbf{T}}}{dt} \right\| = \frac{1}{\left\| d\mathbf{r}/dt \right\|}\left\| \frac{d\widehat{\mathbf{T}}}{dt} \right\|
\tag{2.23}
$$

Differentiating the tangent gives a normal direction. The unit normal is

$$
\widehat{\mathbf{N}} = \frac{1}{\left\| d\widehat{\mathbf{T}}/ds \right\|}\frac{d\widehat{\mathbf{T}}}{ds} = \frac{1}{\kappa}\frac{d\widehat{\mathbf{T}}}{ds}\ or\ \frac{1}{\left\| d\widehat{\mathbf{T}}/dt \right\|}\frac{d\widehat{\mathbf{T}}}{dt}
\tag{2.24}
$$

Equation (2.23) expresses curvature in t but still contains the unit tangent. To obtain an expression directly in terms of position, first combine (2.23) and (2.24):

$$
\frac{d\widehat{\mathbf{T}}}{dt} = \left\| \frac{d\widehat{\mathbf{T}}}{dt} \right\|\widehat{\mathbf{N}} = \kappa\frac{ds}{dt}\widehat{\mathbf{N}}
\tag{2.25}
$$

Next expand as follows.

$$
\frac{d\mathbf{r}}{dt} = \frac{ds}{dt}\widehat{\mathbf{T}}
\tag{2.26}
$$

$$
\frac{d^{2}\mathbf{r}}{dt^{2}} = \frac{ds^{2}}{dt^{2}}\widehat{\mathbf{T}}\mathbf{+}\frac{ds}{dt}\frac{d\widehat{\mathbf{T}}}{dt}\mathbf{\ }
\tag{2.27}
$$

Substitution of (2.25) gives

$$
\frac{d^{2}\mathbf{r}}{dt^{2}} = \frac{ds^{2}}{dt^{2}}\widehat{\mathbf{T}}\mathbf{+}\kappa\left( \frac{ds}{dt} \right)^{2}\widehat{\mathbf{N}}\mathbf{\ }
\tag{2.28}
$$

Taking the cross product with $\widehat{\mathbf{T}}$ on both sides gives

$$
\widehat{\mathbf{T}} \times \frac{d^{2}\mathbf{r}}{dt^{2}} = \frac{ds^{2}}{dt^{2}}\widehat{\mathbf{T}} \times \widehat{\mathbf{T}}\mathbf{+}\kappa\left( \frac{ds}{dt} \right)^{2}\widehat{\mathbf{T}} \times \widehat{\mathbf{N}}\mathbf{\ }
\tag{2.29}
$$

$$
\widehat{\mathbf{T}} \times \frac{d^{2}\mathbf{r}}{dt^{2}} = \mathbf{0}\mathbf{+}\kappa\left( \frac{ds}{dt} \right)^{2}\widehat{\mathbf{T}} \times \widehat{\mathbf{N}}\mathbf{\ }
\tag{2.30}
$$

Now substitute (2.20) and simplify:

$$
\frac{d\mathbf{r}}{dt} \times \frac{d^{2}\mathbf{r}}{dt^{2}} = \kappa\left( \frac{ds}{dt} \right)^{3}\widehat{\mathbf{T}} \times \widehat{\mathbf{N}}\mathbf{\ }
\tag{2.31}
$$

Taking magnitudes gives curvature in terms of the position vector parameterized by $t$.

$$
\kappa\mathbf{=}\frac{\left\| \dot{\mathbf{r}} \times \ddot{\mathbf{r}} \right\|}{\left\| \dot{\mathbf{r}} \right\|^{3}}
\tag{2.32}
$$

#### (4) Spline implementation

Construct the spline as follows.

<div class="tm-algorithm"><ol><li>Form the parameter array by normalizing cumulative chord lengths between input points.</li><li>Solve for the four cubic coefficients of each coordinate on each span.</li><li>Subdivide each span to the required integration accuracy. Store the parameter, cumulative arc length and accumulated turning angle at the subdivision points.</li></ol></div>

**Figure A.2.8** Constructing an interpolating spline

![](../../Theory/media/TM-33/image006.png)

**Figure A.2.9** Sampling points and sub-divided points

Additional operations evaluate quantities from a given parameter t or arc length s.

<div class="tm-algorithm"><ol><li>Locate the interpolation span and subdivision containing the input parameter t.</li><li>Evaluate position and tangent from the polynomial and its derivative.</li><li>Integrate length and turning angle from the start of the subdivision to t and add their stored initial values.</li></ol></div>

**Figure A.2.10** Evaluating a spline at a given parameter

<div class="tm-algorithm"><ol><li>Search the cumulative lengths for the span and subdivision containing the target length.</li><li>Add the partial integral to the stored initial length and solve for the parameter t at which the length residual vanishes within the bracket.</li><li>Evaluate the position, tangent and accumulated turning angle at that parameter.</li></ol></div>

**Figure A.2.11** Evaluating a spline at a given arc length

#### (5) Tendon application

A spline tendon permits calculation of the force distribution during stressing. For jacking force P0 at the starting end the distribution is

$$
P(s) = P_{0}e^{- (\mu\alpha(s) + Ks)}
\tag{2.33}
$$

For staged jacking, two-end stressing or anchor slip, account for the previous force distribution. <strong class="tm-ref">Figure A.2.12</strong> illustrates sequential jacking at both ends. For anchor slip, assume the trial profile shown and find its intersection with the existing one. Right-end jack-up is evaluated similarly.

![](../../Theory/media/TM-33/image007.png)

**Figure A.2.12** Sequential jacking at both ends

<strong class="tm-ref">Figure A.2.13</strong> shows four possible force-distribution cases. Left and right jack-down are associated with anchor-slip losses.

![](../../Theory/media/TM-33/image008.png)

**Figure A.2.13** Four prestress distributions

To find an intersection, first locate the interval containing it (<strong class="tm-ref">Figure A.2.14</strong>), then use a bracketing solver such as Brent's method. Assume cumulative turning angle varies linearly with arc length within that interval. Insert the intersection as a new subdivision point.

![](../../Theory/media/TM-33/image009.png)

**Figure A.2.14** Finding intersection points and sub-division

Once the force distribution is known, the area under it divided by EA gives the accumulated displacement.

$$
\Delta = \frac{1}{EA}\int_{0}^{l}{P(s)ds}
\tag{2.34}
$$

With sufficiently fine subdivisions and cumulative turning angle linear in arc length within a subdivision, the analytical integration formula in <strong class="tm-ref">Figure A.2.15</strong> follows.

<table>
<tr>
<td></td>
<td><span class="math notranslate nohighlight">&#92;(\Delta_{i} = \frac{P_{i}}{a}\left\{ \exp{\lbrack a\left( s_{j + 1} - s_{j} \right) - 1} \right\}&#92;)</span><br><span class="math notranslate nohighlight">&#92;(where,\ a = \left\{ \begin{matrix} \mu\frac{\alpha_{i + 1} - \alpha_{i}}{s_{i} + 1 - s_{i}} + k\ \ \ for\ P_{i} &lt; P_{j} \\  - \mu\frac{\alpha_{i + 1} - \alpha_{i}}{s_{i} + 1 - s_{i}} - k\ \ \ for\ P_{i} &gt; P_{j} \end{matrix} \right.&#92;)</span>,</td>
<td>(2.35)</td>
</tr>
</table>

![](../../Theory/media/TM-33/image010.png)

**Figure A.2.15** Integration over sub-divided segment

The tendon force distribution can be implemented with the following six routines.

<div class="tm-algorithm"><ol><li>Starting at the jacking end, use arc length, accumulated turning angle and the applied force to evaluate the trial distribution.</li><li>Take the larger of the existing and trial forces at each point. Locate crossings and insert them as subdivision points.</li><li>For jacking from the right end, traverse the subdivisions in reverse order.</li></ol></div>

**Figure A.2.16** Updating the force distribution during jacking

<div class="tm-algorithm"><ol><li>Compute the trial distribution for the reduced force at the active end.</li><li>Take the smaller of the existing and trial forces at each subdivision point and insert their crossings.</li><li>Reverse the traversal for unloading at the right end.</li></ol></div>

**Figure A.2.17** Updating the force distribution during unloading

<div class="tm-algorithm"><ol><li>Compute end displacement from the current force distribution and compare it with the prescribed value. Keep the distribution if they agree.</li><li>With the end-displacement sign convention used here, select the loading branch when the current displacement exceeds the prescribed value and the unloading branch when it falls below it.</li><li>On the selected branch, solve by Brent’s method until the displacement computed from the trial distribution matches the prescribed value. Start the same procedure at the right end for right-end control.</li></ol></div>

**Figure A.2.18** Finding the jacking force for a prescribed end displacement

### 2.1.3 Composite splines from modified cubic splines

Some profiles require a straight segment joined to a curve, or two curves joined only in position.

- Straight line to straight line
- Straight line to curve with positional continuity only
- Straight line to curve with matching slope
- Curve to curve with positional continuity only

Construct a composite cubic spline by imposing suitable slope and curvature conditions at the sampling points.

- Endpoints: always use zero curvature (natural condition).
- Joint: let f and g denote the left and right functions meeting at x.
  - slope and curvature continuation: f’(x) = g’(x), f’’(x) = g’’(x)
  - slope continuation + left curvature free: f’(x) = g’(x), f’’(x) = 0
  - slope continuation + right curvature free: f’(x) = g’(x), g’’(x) = 0
  - both curvature free: f’’(x) =0, g’’(x) = 0

When both sides are curvature-free, slope can be discontinuous at the joint. Evaluate the two sides separately for quantities affected by this discontinuity.

## 2.2 Bézier curves and mesh subdivision

### 2.2.1 Control points and weights

The two end points lie on the curve. Interior control points determine the end tangent directions and influence the shape. <strong class="tm-ref">Figure A.2.19</strong> shows control polygons as dashed lines and curves as solid lines. A quadratic requires three points and a cubic four.

![](../../Theory/media/TM-33/image011.png)
**Figure A.2.19** Linear, quadratic and cubic Bézier curves and their control polygons

The Bernstein basis of degree d sums to one throughout the interval. A single expression with control point vectors and scalar weights covers polynomial and rational curves.

$$
b_{i,d}(t)=\binom{d}{i}(1-t)^{d-i}t^i,\qquad 0\le t\le 1
\tag{2.36}
$$

$$
\mathbf{R}(t)=\frac{\mathbf{A}(t)}{W(t)},\quad \mathbf{A}=\sum_{i=0}^{d} w_i b_{i,d}\mathbf{P}_i,\quad W=\sum_{i=0}^{d}w_i b_{i,d}
\tag{2.37}
$$

Both end weights are one. Unit weights throughout give a polynomial Bézier curve. Increasing a positive interior weight pulls the curve toward that control point (<strong class="tm-ref">Figure A.2.20</strong>). The same relation holds in two and three dimensions.

![](../../Theory/media/TM-33/image012.png)
**Figure A.2.20** Quadratic curves with the same control polygon and three middle weights

### 2.2.2 Exact circular arcs and circular sections

For the first quadrant of the unit circle, use end points (1, 0) and (0, 1) and their tangent intersection (1, 1) as the middle control point. The middle weight is the cosine of half the central angle. The parameter midpoint lies at 45°, and the entire curve satisfies the circle equation (<strong class="tm-ref">Figure A.2.21</strong>).

$$
w_1=\cos(\pi/4)=1/\sqrt{2},\qquad \mathbf{R}(1/2)=(1/\sqrt{2},1/\sqrt{2})
\tag{2.38}
$$

![](../../Theory/media/TM-33/image013.png)
**Figure A.2.21** Polynomial curve and exact quarter circle using the same tangent intersection

In the plane, rotate and join four rational quadratic quarter arcs to obtain an exact circle. Each quarter arc has unit end weights and a middle weight of 1/√2. With the same control points and a unit middle weight, the result is a polynomial quadratic.

### 2.2.3 Arc length and equally spaced mesh seeds

Distance along the curve is the integral of the magnitude of its derivative. For a rational curve, differentiate the numerator and denominator by the quotient rule. Only two coordinate components are needed in the plane.

$$
s(t)=\int_0^t\|\mathbf{R}^{\prime}(u)\|\,du,\qquad L=s(1)
\tag{2.39}
$$

$$
\mathbf{R}^{\prime}(u)=\frac{\mathbf{A}^{\prime}(u)-\mathbf{R}(u)W^{\prime}(u)}{W(u)}
\tag{2.40}
$$

For N equal-length intervals on a planar Bézier curve, the jth interior seed satisfies the following equation. <strong class="tm-ref">Figure A.2.23</strong> compares eight intervals spaced uniformly in parameter and in arc length.

$$
s(t_j)-jL/N=0,\quad j=1,\ldots,N-1,\qquad \mathbf{x}_j=\mathbf{R}(t_j)
\tag{2.41}
$$

<div class="tm-algorithm"><ol><li>Integrate the speed using five-point Gauss–Legendre quadrature to obtain L and store both end seeds.</li><li>For each interior seed among N intervals, set the target length to jL/N.</li><li>Use Brent’s method on [0, 1] to find the parameter giving zero length residual. Store the curve coordinates at that parameter.</li></ol></div>

**Figure A.2.22** Equal-arc-length subdivision of a planar Bézier curve

![](../../Theory/media/TM-33/image014.png)
**Figure A.2.23** Mesh seeds spaced uniformly in parameter and in arc length

## 2.3 Circular arcs and interpolating splines in two and three dimensions

### 2.3.1 Circular arc through three points

In the plane of the start point A, through point M and end point B, take A as origin and AM as the first axis. Write M=(b, 0) and B=(c, h). Equating the distances from the center to the three points gives the following center and radius. Repeated or collinear points do not determine a circle.

$$
O_x=b/2,\qquad O_y=\frac{c^2+h^2-bc}{2h},\qquad R=\sqrt{O_x^2+O_y^2}
\tag{2.42}
$$

Compute the angles about the center and choose the sweep from A to B that passes through M. The same end points can define a minor or major arc. In two dimensions, use the plane coordinates directly. In three dimensions, construct the arc in the local plane of the three points, then map it back to spatial coordinates.

![](../../Theory/media/TM-33/image015.png)
**Figure A.2.24** Selecting a minor or major arc by the through point M

### 2.3.2 Local interpolation and chord-length parameterization { #guide-section-splines }

Uniform Catmull–Rom interpolation defines each span from four neighboring points. Its local parameter u ranges from zero to one, and each end tangent is half the difference between adjacent neighbors. The same Hermite form applies in the plane and in space. For the end treatment shown here, repeat the endpoint when an outer neighbor is missing.

$$
\mathbf{m}_i=(\mathbf{P}_{i+1}-\mathbf{P}_{i-1})/2
\tag{2.43}
$$

$$
\begin{aligned}\mathbf{C}_i(u)={}&(2u^3-3u^2+1)\mathbf{P}_i+(u^3-2u^2+u)\mathbf{m}_i\\&+(-2u^3+3u^2)\mathbf{P}_{i+1}+(u^3-u^2)\mathbf{m}_{i+1}.\end{aligned}
\tag{2.44}
$$

Chord-length parameterization accounts for the distance between input points and fits a cubic spline to each coordinate, two in the plane or three in space. Natural end conditions can be applied to open curves. A closed curve can use periodic conditions matching the first and second derivatives at the seam. Both constructions interpolate the input points, but may differ between unevenly spaced points (<strong class="tm-ref">Figure A.2.25</strong>).

$$
t_0=0,\qquad t_i=\frac{\sum_{k=1}^{i}\|\mathbf{P}_k-\mathbf{P}_{k-1}\|}{\sum_{k=1}^{n}\|\mathbf{P}_k-\mathbf{P}_{k-1}\|},\qquad t_n=1
\tag{2.45}
$$

![](../../Theory/media/TM-33/image016.png)
**Figure A.2.25** Two spline constructions through the same unevenly spaced interpolation points
