# V.8 Interface Modeling using Spring and Interface Elements

The input files are in `Examples/V.8 Interface Modeling using Spring and Interface Elements/` under the installation folder. See the [Verification overview](Overview.html#input-files) for how to run them.

## V.8.1 Spring and Interface Element

As shown in the figure, the responses of springs (Spring, EarthSpring) and interface elements (I2D4, IAX4, I3D6, I3D8) under pure shear conditions were verified.


![](../../Verification/media/V.8.1.svg)
**Figure V.8.1** Verification Models of Spring and Interface Elements

When the calculation is performed under displacement control up to $\Delta = 0.5$, the responses should be identical in all cases, as shown in the table.

**Table V.8.1** Analysis Results

| Time | Displacement | Force(IAX4)\* | Force(Other Elements)\* | strain | stress  |
|:----:|:------------:|:-------------:|:-----------------------:|:------:|:-------:|
| 0.1  |     0.05     |    0.7854     |          0.25           |  0.05  |  0.25   |
| 0.2  |     0.1      |    1.5708     |           0.5           |  0.1   |   0.5   |
| 0.3  |     0.15     |    2.3562     |          0.75           |  0.15  |  0.75   |
| 0.4  |     0.2      |    3.1416     |            1            |  0.2   |    1    |
| 0.5  |     0.25     |    2.87983    |         0.91667         |  0.25  | 0.91667 |
| 0.6  |     0.3      |    2.61796    |         0.83333         |  0.3   | 0.83333 |
| 0.7  |     0.35     |    2.3562     |          0.75           |  0.35  |  0.75   |
| 0.8  |     0.4      |    2.09443    |         0.66667         |  0.4   | 0.66667 |
| 0.9  |     0.45     |    1.83257    |         0.58333         |  0.45  | 0.58333 |
|  1   |     0.5      |    1.5708     |           0.5           |  0.5   |   0.5   |

\* Sum of nodal force when Interface element

**Input File**

- V-Spring.inp : Spring

- V-EarthSpring.inp : EarthSpring

- V-I2D4.inp : I2D4 (2+2 2-dimensional Interface Element) using uncoupled material

- V-IAX4.inp : IAX4 (2+2 Axisymmetric Interface Element) using uncoupled material

- V-I3D6.inp : I3D6 (3+3 3-dimensional Interface Element) using uncoupled material

- V-I3D8.inp : I3D8 (4+4 3-dimensional Interface Element) using uncoupled material

- V-I2D4-C.inp : I2D4 (2+2 2-dimensional Interface Element) using cohesive material

- V-IAX4-C.inp : IAX4 (2+2 Axisymmetric Interface Element) using cohesive material

- V-I3D6-C.inp : I3D6 (3+3 3-dimensional Interface Element) using cohesive material

- V-I3D8-C.inp : I3D8 (4+4 3-dimensional Interface Element) using cohesive material

## V.8.2 Adhesive Joint

The second example focuses on the analytical solutions for adhesive joints, which are often used as fundamental tests in the field of structural repair and strengthening. As shown in the figure, adhesive joints can be classified as pull–push or pull–pull joints depending on the boundary conditions. Yuan et al. (2001) and Wu et al. (2002) derived four analytical solutions for idealized pull–push and pull–pull joints under the following assumptions: (1) the adherends are homogeneous and linearly elastic, (2) bending of the adherends is neglected, with normal stresses on the cross-section assumed to be uniformly distributed, and (3) the adhesive layer is subjected only to shear forces, with constant thickness and width. These solutions cover cases where the bond–slip relationship in the adhesive layer is either linear or bilinear.


![](../../Verification/media/V.8.2.png)
**Figure V.8.2** Types of Adhesive joints

![](../../Verification/media/V.8.3.png)
**Figure V.8.3** Analytic solution of adhesive joints (Wu et al. ,2002)

![](../../Verification/media/V.8.4.png)
**Figure V.8.4** Analytic solution of pull-push adhesive joints with Model II(Wu et al. ,2002)

In this verification example, as shown in Figure V.8.2, the pull–push condition was applied to a 10 cm × 10 cm adhesive joint (bond width: 4 cm, bond length: 35 cm). The interface was modeled using spring elements (Spring) and interface elements (I2D4), and the results were compared with the analytical solution. The CFRP plates placed at the top and bottom, as well as the concrete, were modeled using truss elements. Figure V.8.4 presents the analytical solution for a pull–push adhesive joint with a bilinear bond–slip model.


![](../../Verification/media/V.8.5.svg)
**Figure V.8.5** Analysis Model

**Table V.8.2** Properties of Analysis Model (Adhesive length 35cm)

| Classification                                 | Material Properties                                                                                              | Remark                 |
|------------------------------------------------|------------------------------------------------------------------------------------------------------------------|------------------------|
| CFRP plate                                     | <em>E</em><sub>1</sub>=2.35E6 kgf/cm<sup>2</sup><br><em>b</em><sub>1</sub>=4cm , <em>t</em><sub>1</sub>=0.0167cm | T3D2 Element           |
| Concrete<br>( Strength 270kgf/cm<sup>2</sup> ) | <em>E</em><sub>2</sub>=246,475kgf/cm<sup>2</sup><br><em>b</em><sub>2</sub>=10cm, <em>t</em><sub>2</sub>=10cm     | T3D2 Element           |
| Bond-slip model(Model II)                      | <em>δ</em><sub>1</sub>=0.02cm, <em>δ<sub>f </sub></em>= 0.08cm,<br>τ<em><sub>f</sub></em> = 40kgf/cm<sup>2</sup> | Spring or I2D4 Element |

In the analytical solution, the ultimate load was calculated as 1406.4 kgf. Figure V.8.6(a) compares the load–displacement curves from the analytical solution, the spring element model, and the interface element model. Figures V.8.6(b)–V.8.6(d) show the distribution of shear bond stress along the interface with increasing load for both the analytical and numerical solutions. Figures V.8.6(e)–V.8.6(f) compare the shear bond stress distribution from each numerical solution with that from the analytical solution. A slight time delay effect was observed in load transfer. `Adhesive-Spring.inp` consists of a displacement-controlled step and a load-controlled step up to 1400 kgf in 100 kgf increments, and both steps converge.


![](../../Verification/media/V.8.6.png)
**Figure V.8.6** Analysis Results

**Input File**

- Adhesive-Spring.inp : Using spring element

- Adhesive-I2D4-U.inp : Using interface element using uncoupled UGeneric material

- Adhesive-I2D4-V.inp : Using interface element using uncoupled von Mises material

- Adhesive-I2D4-C.inp : Using interface element using Cohesive material

##  V.8.3 Nonlinear Analysis of Composite Beam

As shown in the figure, the behavior of a simply supported composite beam was analyzed under two loading conditions. The upper and lower steel beams were modeled using beam elements, while the interface was modeled as BeamLink, RigidLink, or BeamJoint depending on the bond behavior. The following summarizes the analysis cases and notes for modeling:

1. **Full Bond**: Beam + BeamLink constraint  
     - The BeamLink constraint imposes the conditions  
       $v_{1} = v_{2}$, $u_{1} = u_{2} + h\theta$, and $\theta_{1} = \theta_{2}$.

2. **No Bond**: Beam + RigidLink constraint  
     - The RigidLink constraint imposes the condition  
        $v_{1} = v_{2}$.  
     - **Note**: For LC1 analysis, apply the same rotation to the upper and lower nodes.

3. **Bond Behavior**: Beam + RigidLink constraint + Spring  
     - The RigidLink constraint imposes the condition  
       $v_{1} = v_{2}$.  
     - A nonlinear shear spring in the form $f = f(\delta)$ (where $f$ is the spring force) is applied through a spring element with rigid arms, where the deformation is calculated as  
       $\delta = u_{1} - u_{2} + h_{1}\theta_{1} + h_{2}\theta_{2}$.  
     - **Note**: For LC1 analysis, apply the same rotation to the upper and lower nodes.


![](../../Verification/media/V.8.7.png)
**Figure V.8.7** Composite beam

The element size was 50 mm, with 40 beam elements each for the upper and lower beams, and 41 spring elements. The BeamLink and RigidLink constraints also connected 41 pairs of nodes (see Figure V.8.7).


![](../../Verification/media/V.8.8.png)
**Figure V.8.8** Modeling

![](../../Verification/media/V.8.9.png)
**Figure V.8.9** Analysis Results of LC1

![](../../Verification/media/V.8.10.png)
**Figure V.8.10** Analysis Results of LC2

**Input File**

- CB-F.inp : Full Bond

- CB-N.inp : No Bond

- CB-B.inp : Partial Bond (Bonded Case)

- CB-Bx.inp : Same model as CB-B.inp, with MPC constraints written as math expressions instead of RigidLink

## V.8.4 Beam on Elastic foundation

An analysis was performed for a beam resting on an infinite elastic foundation subjected to a concentrated load and a distributed load (Figure V.8.11). For the case of a concentrated load, the results were compared with the analytical solution.


![](../../Verification/media/V.8.11.png)
**Figure V.8.11** Infinite elastic foundation

The numerical model was constructed with a sufficiently large length (600 m in this case) and modeled using beam elements and vertical springs (Figure V.8.12).

![](../../Verification/media/V.8.12.png)
**Figure V.8.12** Modeling

Figure V.8.13 compares the analytical and numerical solutions for the case of a concentrated load, showing good agreement. Figure V.8.14 presents the numerical solution for the case where a vertical distributed load is applied over a length of 200 m.

![](../../Verification/media/V.8.13.png)
**Figure V.8.13** Analysis Result of Case 1

![](../../Verification/media/V.8.14.png)
**Figure V.8.14** Analysis Result of Case 2

**□** **Remark.** Analytical solution of an infinite beam on an elastic foundation

**(1) Case 1 : Static concentric load**

For an infinite beam on an elastic foundation subjected to a concentrated load, the governing equation is as follows.

$$
EIy^{''''} + ky = P\delta(x)
$$

The solution satisfying the condition for the region $x \geq 0$ is


$$
y(x) = \exp( - \lambda x)\left( C_{1}\cos{\lambda x} + C_{2}\sin{\lambda x} \right)\ ,\ where\ \ \ \lambda = \left( \frac{k}{4EI} \right)^{1/4}
$$

Applying the symmetry condition and the equilibrium condition,

$$
\frac{dy}{dx}(0) = 0
$$

$$
2\int_{0}^{\infty}{ky(x)dx} = P
$$

yields the following solution:

$$
y(x) = \frac{P\lambda}{2k}\exp( - \lambda x)\left( \cos{\lambda x} + \sin{\lambda x} \right)\ ,\ where\ \ \ \lambda = \left( \frac{k}{4EI} \right)^{1/4},\ \ \ for\ x \geq 0
$$

**(2) Harmonic load**

The solution for this harmonic load is only derived here; it is a different problem from Case 2 (distributed load) in `elfound.inp`. When the beam is dynamically excited by a concentrated load, the equation of motion is given by

$$
EI\frac{\partial^{4}y}{\partial x^{4}} + m\frac{\partial^{2}y}{\partial t^{2}} + c\frac{\partial y}{\partial t} + ky = f(x,t),\quad y = y(x,t)
$$

If harmonic excitation is applied at $x = 0$,

$$
f(t) = F(t)\delta(x) = F_{0}\exp(i\omega t)\delta(x)
$$

the dynamic response can be expressed as $y(x,t) = \widehat{y}(x,\omega)\exp(i\omega t)$.  
Therefore, the governing equation in the frequency domain becomes

$$
EI\frac{\partial^{4}\widehat{y}}{\partial x^{4}} + D(\omega)\widehat{y} = F_{0}\delta(x)
$$

where

$$
D(\omega) = - m\omega^{2} + c\omega i + k = k\left[ 1 - \frac{\omega^{2}}{\omega_{n}^{2}} + 2\frac{\omega}{\omega_{n}}\xi i \right]
$$

$$
\omega_{n} = \sqrt{\frac{k}{m}},\quad \xi = \frac{c}{c_{cr}},\quad c_{cr} = 2\sqrt{mk}
$$

Here, $D(\omega)$ is the dynamic stiffness.  
Following the same approach as for the static deflection, the frequency-domain solution $\widehat{y}(x,\omega)$ is

$$
\widehat{y}(x,\omega) = \frac{F_{0}\lambda}{2D(\omega)}\exp( - \lambda x)\left( \cos{\lambda x} + \sin{\lambda x} \right),\quad \lambda(\omega) = \left( \frac{D(\omega)}{4EI} \right)^{1/4},\quad x \geq 0
$$

Thus, the time-domain solution is

$$
y(x,t) = \widehat{y}(x,\omega)\exp(i\omega t) = \frac{F_{0}\lambda}{2D(\omega)}\exp( - \lambda x)\left( \cos{\lambda x} + \sin{\lambda x} \right)\exp(i\omega t)
$$

For arbitrary excitation, the solution can be obtained by applying the Fourier transform based on the above formulation.


**Input File**

- elfound.inp

## V.8.5 Simple Gap

The first example analyzes a structure with a spring and a gap, as shown in the figure, and compares the results with the analytical solution.

![](../../Verification/media/V.8.15.png)
**Figure V.8.15** Simple Gap Example

![](../../Verification/media/V.8.16.png)
**Figure V.8.16** Analysis Result at Node 2

**Input File**

- gap1.inp

## V.8.6 Beam on gapped spring

A gap spring with a gap $g=0.1$ m and stiffness $k_g=2\times10^5$ N/m is placed below the midspan of a simply supported beam of length $L=10$ m and bending stiffness $EI=10^6$ N·m². A static analysis is performed in which a midspan concentrated load $P$ is increased from 0 to $2\times10^4$ N in 20 increments, and the results are compared with hand calculations. The beam is modeled with 10 B2D2H elements, and the gap is modeled with a Spring element using a `GapHook` material.

![](../../Verification/media/V.8.17.png)
**Figure V.8.17** Analysis Model

The midspan stiffness of the beam is $k_b=48EI/L^3=4.8\times10^4$ N/m, so the load at which the midspan deflection reaches $g$ is $P_c=k_bg=4800$ N. The midspan deflection $\delta$ and the gap spring force $F_g$ are:

$$
\delta=
\begin{cases}
P/k_b, & P\le P_c\\
g+(P-P_c)/(k_b+k_g), & P>P_c
\end{cases}
\qquad
F_g=k_g\,\langle\delta-g\rangle
$$

Each support reaction is $(P-F_g)/2$. The analysis results agree with the hand calculations within output precision at every load increment.

**Table V.8.3** Beam on Gapped Spring Results

| $P$ (N) | $\delta$ hand calc. (m) | $\delta$ analysis (m) | $F_g$ hand calc. (N) | $F_g$ analysis (N) | Support reaction, analysis (N) |
|---:|---:|---:|---:|---:|---:|
| 4000 | 0.083333 | 0.083333 | 0 | 0 | 2000 |
| 5000 | 0.100806 | 0.10081 | 161.29 | 161.29 | 2419.4 |
| 10000 | 0.120968 | 0.12097 | 4193.5 | 4193.5 | 2903.2 |
| 20000 | 0.161290 | 0.16129 | 12258 | 12258 | 3871.0 |

**Input File**

- `gapbeam.inp`

**References**

1.  Yuan, H., Wu, Z. S. and Yoshizawa, H. (2001) "Theoretical Solutions on Interfacial Stress Transfer of Externally Bonded Steel/Composite Laminates", Journal of Structural Mechanics and Earthquake Engineering, JSCE, No. 675/1-55, pp. 27-39

2.  Zhishen Wu, Hong Yuan, Hedong Niu (2002), "Stress Transfer and Fracture Propagation in Different Kinds of Adhesive Joints", Journal of Engineering Mechanics, ASCE, Vol. 128, No. 5, May 2002., pp. 562-573

3.  Salari, M.R., Spacone, E., Shing P.B., and Frangopol D.M. (1998). "Nonlinear Analysis of Composite Beams with Deformable Shear Connections." ASCE Journal of Structural Engineering, Vol. 124, No. 10, P. pp. 1148-1158.

4.  M. Hetenyi (1946) "Beams on elastic foundation", Ann Arbor: The University of Michigan Press.
