# V.6 Dynamic Analysis using Spring and Mass Elements

The input files are in `Examples/V.6 Dynamic Analysis using Spring and Mass Elements/` under the installation folder. See the [Verification overview](Overview.html#input-files) for how to run them.

## V.6.1 SDF System

When a half-cycle sine pulse is applied as an external force, analyses are performed for both linear and nonlinear single-degree-of-freedom (SDOF) systems. For the linear system, the properties are $m = 0.2533\ \text{kip·sec}^2/\text{in.}$, $k = 10\ \text{kips/in.}$, and $\zeta = 0.05$ ($c = 0.159154\ \text{kip·sec/in.}$). For the nonlinear system, the spring constant is defined by an elastic–plastic bilinear model, as shown in Figure V.6.1. As illustrated, the model was constructed using a combination of Spring, PointMass, and Damper elements, and an equivalent model was also created using Truss elements for comparison.


![](../../Verification/media/V.6.1.png)
**Figure V.6.1** Analysis Model

**Table V.6.1** Linear SDF system ($\Delta t$ = 0.1 sec)

| Time | force  |  disp.   |  vel.   |  acc.   |
|:----:|:------:|:--------:|:-------:|:-------:|
| 0.1  |   5    | 0.043667 | 0.87334 | 17.467  |
| 0.2  | 8.6603 | 0.23262  | 2.9057  |  23.18  |
| 0.3  |   10   | 0.61207  | 4.6833  | 12.372  |
| 0.4  | 8.6603 |  1.0825  | 4.7261  | -11.517 |
| 0.5  |   5    |  1.431   | 2.2421  | -38.162 |
| 0.6  |   0    |  1.4231  | -2.3996 | -54.674 |
| 0.7  |   0    | 0.96218  | -6.8184 | -33.701 |
| 0.8  |   0    | 0.19078  | -8.6096 | -2.122  |
| 0.9  |   0    | -0.60438 | -7.2935 | 28.443  |
|  1   |   0    | -1.1442  | -3.5028 | 47.372  |

**Table V.6.2** Nonlinear SDF system ($\Delta t$ = 0.1 sec)

| Time | force  |  disp.   |  vel.   |  acc.   |
|:----:|:------:|:--------:|:-------:|:-------:|
| 0.1  |   5    | 0.043667 | 0.87334 | 17.467  |
| 0.2  | 8.6603 | 0.23262  | 2.9057  |  23.18  |
| 0.3  |   10   | 0.61207  | 4.6833  | 12.372  |
| 0.4  | 8.6603 |  1.1144  | 5.3625  | 1.2112  |
| 0.5  |   5    |  1.6215  | 4.7794  | -12.873 |
| 0.6  |   0    |  1.9892  | 2.5745  | -31.227 |
| 0.7  |   0    |  2.0952  | -0.4531 | -29.324 |
| 0.8  |   0    |  1.9241  | -2.9688 | -20.989 |
| 0.9  |   0    |  1.5603  | -4.3075 | -5.7851 |
|  1   |   0    |  1.1416  | -4.067  | 10.595  |

![](../../Verification/media/V.6.2.png)
**Figure V.6.2** Analysis Results

**Input File**

- mck1.inp : Linear SDF System Modeled with Mass, Damper, and Spring

- mck1n.inp : Nonlinear SDF System Modeled with Mass, Damper, and Spring

- mck2.inp : Linear SDF System Modeled with Mass, Truss, and Rayleigh Damping

- mck1Modal.inp : Modal Analysis of Linear SDF System Modeled with Mass, Damper, and Spring

## V.6.2 Total and Relative Motion in Earthquake

In seismic analysis, depending on the input ground motion, the formulation can be expressed in terms of relative motion or absolute motion. The following is the governing equation for seismic input formulated in absolute motion.

$$
\mathbf{M} \ddot{\mathbf{u}} + \mathbf{C} \dot{\mathbf{u}} + \mathbf{K} \mathbf{u} = \mathbf{0} \tag{V.6.1}
$$

If the ground motion is assumed to be the product of a direction vector and a time-dependent motion, the total motion can be expressed as the sum of the relative motion and the ground motion.

$$
\mathbf{u}(t) = \mathbf{u}_{r}(t) + \mathbf{r} u_{g}(t) \tag{V.6.2}
$$

Here, the direction vector $\mathbf{r}$ represents the direction of the ground motion. Rearranging the governing equation in terms of relative motion yields the following.

$$
\mathbf{M} \ddot{\mathbf{u}}_{r} + \mathbf{C} \dot{\mathbf{u}}_{r} + \mathbf{K} \mathbf{u}_{r}
= -\mathbf{M} \mathbf{r} \ddot{u}_{g}(t) - \mathbf{C} \mathbf{r} \dot{u}_{g}(t) - \mathbf{K} \mathbf{r} u_{g}(t) \tag{V.6.3}
$$

In the above, $\mathbf{K r} = \mathbf{0}$ is satisfied, which corresponds to rigid body motion. However, for the mass matrix, $\mathbf{M r} \neq \mathbf{0}$. For the damping matrix, when it is composed of local dampers, $\mathbf{C r} = \mathbf{0}$ is satisfied. When Rayleigh damping is applied, $\mathbf{C} = \alpha\mathbf{M} + \beta\mathbf{K}$, so for mass-proportional damping, $\mathbf{C r} \neq \mathbf{0}$. In general, the governing equation for relative motion considers only $-\mathbf{M r} \ddot{u}_{g}(t)$ as follows.

$$
\mathbf{M} \ddot{\mathbf{u}}_{r} + \mathbf{C} \dot{\mathbf{u}}_{r} + \mathbf{K} \mathbf{u}_{r}
= -\mathbf{M} \mathbf{r} \ddot{u}_{g}(t) \tag{V.6.4}
$$

This is equivalent to the governing equation for absolute motion when mass-proportional damping is not present.

The figure illustrates an example of a single-degree-of-freedom (SDOF) system. In this example, the differences in results according to the formulation were examined for an SDOF system. The input ground motions considered were both baseline-corrected and non–baseline-corrected earthquake records.

![](../../Verification/media/V.6.3.png)
**Figure V.6.3** SDF system with ground input

When using the baseline-corrected Loma Prieta earthquake record (RSN765_LOMAP_G01090), it was confirmed that there is no difference in the response values between the two formulations. Similarly, when applying the non–baseline-corrected El Centro earthquake record (Caltech version), the response values were found to be identical when comparing relative displacements. However, in cases where the input ground motions differ by location, applying non–baseline-corrected earthquake records may cause problems.

In the input examples, `*Load, TYPE=SeismicRelative` applies $-\mathbf{M r} \ddot{u}_{g}(t)$ on the right-hand side of the relative motion formulation as an external load. In contrast, `*Load, TYPE=Displacement` applies the displacement history directly to the nodes, thereby using the absolute motion formulation. When using `*Load, TYPE=Displacement`, acceleration, velocity, and displacement histories are required. If only one of these histories is available, the others can be generated using the numerical integration and differentiation tools built into Hyfeast. The example verifies all of these cases.

![](../../Verification/media/V.6.4.png)
**Figure V.6.4** Loma Prieta Earthquake (RSN765_LOMAP_G01090)

![](../../Verification/media/V.6.5.png)
**Figure V.6.5** Response by Loma Prieta Earthquake (RSN765_LOMAP_G01090)

![](../../Verification/media/V.6.6.png)
**Figure V.6.6** El Centro Earthquake (Caltech version)

![](../../Verification/media/V.6.7.png)
**Figure V.6.7** Response by El Centro Earthquake (Caltech version)

**Input File**

- gLOMAP.inp: Example using the Loma Prieta Earthquake (RSN765_LOMAP_G01090)

- gLOMAP-ByDB.inp: Same example written with the TimeSignal DB input

- gELCEN.inp : Example using the El Centro Earthquake(Caltech version)

## V.6.3 Dynamic Analysis of MDF System

An analysis is performed for a multi-degree-of-freedom (MDOF) system subjected to a step function external force, as presented in AK Chopra (2005).

![](../../Verification/media/V.6.8.png)
**Figure V.6.8** MDF System with Load Input

**Table V.6.3** Time History Analysis of a MDF system (△t = 0.1 sec)

| TIME<br>(sec) | u1<br>Hyfeast | u1<br>Chopra | u2<br>Hyfeast | u2<br>Chopra | u3<br>Hyfeast | u3<br>Chopra | u4<br>Hyfeast | u4<br>Chopra | u5<br>Hyfeast | u5<br>Chopra |
|:-------------:|:-------------:|:------------:|:-------------:|:------------:|:-------------:|:------------:|:-------------:|:------------:|:-------------:|:------------:|
| 0             | 0.0000        | 0.0000       | 0.0000        | 0.0000       | 0.0000        | 0.0000       | 0.0000        | 0.0000       | 0.0000        | 0.0000       |
| 0.1           | -0.0003       | -0.0003      | -0.0009       | -0.0009      | -0.0003       | -0.0003      | 0.0051        | 0.0051       | 0.0172        | 0.0172       |
| 0.2           | -0.0024       | -0.0024      | -0.0046       | -0.0046      | 0.0028        | 0.0028       | 0.0296        | 0.0297       | 0.0753        | 0.0753       |
| 0.3           | -0.0057       | -0.0057      | -0.0056       | -0.0056      | 0.0214        | 0.0214       | 0.0830        | 0.0830       | 0.1682        | 0.1682       |
| 0.4           | -0.0025       | -0.0025      | 0.0122        | 0.0122       | 0.0660        | 0.0660       | 0.1602        | 0.1602       | 0.2798        | 0.2799       |
| 0.5           | 0.0123        | 0.0123       | 0.0553        | 0.0553       | 0.1366        | 0.1367       | 0.2573        | 0.2574       | 0.4043        | 0.4044       |
| 0.6           | 0.0301        | 0.0301       | 0.1095        | 0.1095       | 0.2270        | 0.2270       | 0.3754        | 0.3755       | 0.5435        | 0.5436       |
| 0.7           | 0.0440        | 0.0440       | 0.1598        | 0.1598       | 0.3221        | 0.3222       | 0.5104        | 0.5105       | 0.7125        | 0.7127       |
| 0.8           | 0.0557        | 0.0557       | 0.2013        | 0.2013       | 0.4084        | 0.4085       | 0.6552        | 0.6553       | 0.9226        | 0.9228       |
| 0.9           | 0.0631        | 0.0631       | 0.2343        | 0.2343       | 0.4900        | 0.4900       | 0.8073        | 0.8075       | 1.1586        | 1.1588       |
| 1             | 0.0689        | 0.0690       | 0.2683        | 0.2683       | 0.5779        | 0.5780       | 0.9655        | 0.9657       | 1.3919        | 1.3921       |
| 1.1           | 0.0831        | 0.0831       | 0.3176        | 0.3177       | 0.6767        | 0.6769       | 1.1214        | 1.1216       | 1.6065        | 1.6068       |
| 1.2           | 0.1037        | 0.1037       | 0.3810        | 0.3811       | 0.7839        | 0.7841       | 1.2698        | 1.2700       | 1.7972        | 1.7974       |
| 1.3           | 0.1219        | 0.1220       | 0.4402        | 0.4403       | 0.8883        | 0.8885       | 1.4114        | 1.4115       | 1.9674        | 1.9676       |
| 1.4           | 0.1341        | 0.1341       | 0.4838        | 0.4838       | 0.9735        | 0.9736       | 1.5388        | 1.5389       | 2.1339        | 2.1341       |
| 1.5           | 0.1406        | 0.1406       | 0.5095        | 0.5095       | 1.0319        | 1.0319       | 1.6456        | 1.6457       | 2.3011        | 2.3012       |
| 1.6           | 0.1413        | 0.1412       | 0.5200        | 0.5199       | 1.0718        | 1.0718       | 1.7338        | 1.7339       | 2.4461        | 2.4462       |
| 1.7           | 0.1408        | 0.1408       | 0.5291        | 0.5290       | 1.1053        | 1.1053       | 1.8001        | 1.8000       | 2.5469        | 2.5469       |
| 1.8           | 0.1479        | 0.1479       | 0.5486        | 0.5486       | 1.1352        | 1.1352       | 1.8389        | 1.8388       | 2.5954        | 2.5953       |
| 1.9           | 0.1575        | 0.1575       | 0.5705        | 0.5705       | 1.1582        | 1.1582       | 1.8519        | 1.8518       | 2.5929        | 2.5926       |
| 2             | 0.1600        | 0.1600       | 0.5781        | 0.5781       | 1.1637        | 1.1636       | 1.8404        | 1.8402       | 2.5544        | 2.5540       |

**Input File**

- mdf.inp

## V.6.4 Five Story Building

The time-history and response-spectrum analyses of the five-story building presented in AK Chopra (2009) are compared. The floor weight is 100 kips, the interstory spring stiffness is 31.54 kips/in, and the ground motion input is the El Centro (1940) earthquake record provided in AK Chopra (2009).

`fivestory.inp` performs the time-history analysis with the direct integration method and with modal analysis. The direct step applies 5% Rayleigh damping to the full matrices, while the modal steps use 5% modal damping. Results are also shown for the cases where only the first mode or only the second mode is retained. `fivestory_rs_verify.inp` uses the same five-story model and the same 15 s window of the `elcentro_chopra.dat` record, generates a 5%-damped response spectrum from that time history, and performs `ResponseSpectrum` analyses with `SRSS` and `CQC` modal combination.

Since the given system has only five degrees of freedom, the five-mode modal time-history result is expected to closely follow the direct result. Figure V.6.10 compares the Direct and Modal time-history results. The response-spectrum result is an envelope response without sign or occurrence time, so it is compared only by the peak absolute roof displacement table instead of being plotted with the time histories. The `*Print` CSV of a response-spectrum step records only the per-mode `RSMode-n` frames; the combined result is stored in the `RSCase-1` frame of the HDB.

![](../../Verification/media/V.6.9.png)
**Figure V.6.9** Five Story Building(Example from AK Chopra (2009) Section 13.2.6)

![](../../Verification/media/V.6.10.png)
**Figure V.6.10** Direct and Modal time-history analysis results

**Table V.6.4** Peak absolute roof displacement comparison

| Analysis | Peak absolute roof displacement [in] | Ratio to Direct |
|---|---:|---:|
| Direct | 6.9066 | 1.000 |
| Modal 1-5 | 6.8320 | 0.989 |
| RS SRSS | 6.7880 | 0.983 |
| RS CQC | 6.7807 | 0.982 |

**Input File**

- fivestory.inp

- fivestory-ByDB.inp : Equivalent five-story example written with a TimeSignal DB input

- fivestory_rs_verify.inp : ResponseSpectrum example generated from the same El Centro time history

- elcentro_chopra.dat : El Centro earthquake record used by the five-story examples

## V.6.5 Initial Velocity

Mass-spring models verify that `*InitialCondition, Type=Velocity` assigns the starting velocities of a direct time-integration step.

**Initial velocity of a single-degree-of-freedom system.** A system with mass $m=1$ and stiffness $k=4\pi^2$ receives an initial velocity $v_0=1\ \mathrm{m/s}$. The undamped Newmark solution is compared with $u=v_0\sin(\omega t)/\omega$, and the HHT solution with Rayleigh damping ratio $\zeta=0.05$ with $u=v_0e^{-\zeta\omega t}\sin(\omega_dt)/\omega_d$. The time increment is $\Delta t=0.01\ \mathrm{s}$.

**Partial reset in a two-degree-of-freedom chain.** In an HHT chain of two mass-spring degrees of freedom, the first step starts from $v_2=1\ \mathrm{m/s}$, and the second step continues through `Prev=` and resets only $v_3=-0.5\ \mathrm{m/s}$. In the initial frame of the second step, the displacements, the accelerations, and the untouched velocity $v_2$ must equal the end values of the first step.

**Table V.6.5** Initial Velocity Results

| Example | Check | Result |
|---|---|---|
| Single-degree-of-freedom initial velocity | Maximum displacement error (amplitude $0.159\ \mathrm{m}$) | Undamped $6.58\times10^{-4}\ \mathrm{m}$, damped $4.99\times10^{-4}\ \mathrm{m}$ |
| Two-degree-of-freedom chain | Initial frame of the second step | Matches the end values of the first step |

The displacement errors of the single-degree-of-freedom system are 0.4% of the amplitude, consistent with the period elongation of the average-acceleration method, and the initial-frame velocity is exactly $v_0$.

**Input File**

- `initial-velocity-sdof.inp` : single-degree-of-freedom initial velocity
- `initial-velocity-chain.inp` : partial reset in a two-degree-of-freedom chain

## V.6.6 EarthSpring with Rigid Arm

An `EarthSpring` with a rigid arm verifies that the nodal rotation enters the translational deformation of the spring and the damper. The connection point at the end of the rigid arm $\mathbf x$ moves by $\mathbf u+\boldsymbol\theta\times\mathbf x$.

**Static analysis.** A rotational spring $k_r=500$ is placed at the node and a translational spring $k=1000$ at the end of the rigid arm, and a force $F=10$ acts at the node in the direction of the translational spring. With the arm $(a,0,0)$ and a Y spring the connection point moves by $u_y+a\theta_z$; with the arm $(0,a,0)$ and an X spring it moves by $u_x-a\theta_z$. Equilibrium gives the rotations $\theta_z=-aF/k_r$ and $\theta_z=+aF/k_r$, and the translation $F/k+a^2F/k_r$ in both cases.

**Table V.6.6** EarthSpring with Rigid Arm: Static Results

| Rigid arm | Spring direction | Translation (exact / analysis) | Rotation $\theta_z$ (exact / analysis) |
|---|---|---|---|
| $(2,0,0)$ | Y | $0.09$ / $0.09$ | $-0.04$ / $-0.04$ |
| $(0,3,0)$ | X | $0.19$ / $0.19$ | $0.06$ / $0.06$ |

**Dynamic analysis.** A node with mass $m=1$ and rotational inertia $I_z=1$ has a Y damper $c=100$ at the end of the rigid arm $(2,0,0)$ and a rotational spring $k_r=500$ at the node, and a constant force $F=10$ acts in the Y direction. The equations of motion are

$$
m\ddot u_y+c(\dot u_y+a\dot\theta_z)=F,\qquad
I_z\ddot\theta_z+ca(\dot u_y+a\dot\theta_z)+k_r\theta_z=0
$$

The rotation oscillates about $-aF/k_r=-0.04$. The result of the Newmark average-acceleration method ($\Delta t=0.002\ \mathrm{s}$) is compared with a reference obtained by integrating these equations with the fourth-order Runge–Kutta method ($\Delta t=10^{-5}\ \mathrm{s}$). The analyzer takes a zero initial acceleration and applies the constant force from the first increment. The reference starts from rest, and the initial acceleration given by the equations of motion is $\ddot u_y=F/m=10$.

**Table V.6.7** EarthSpring with Rigid Arm: Dynamic Results

| $t$ (s) | $u_y$ reference | $u_y$ analysis | $\theta_z$ reference | $\theta_z$ analysis |
|:---:|:---:|:---:|:---:|:---:|
| 1 | $0.228068$ | $0.228208$ | $-0.063354$ | $-0.063499$ |
| 2 | $0.259297$ | $0.258869$ | $-0.031690$ | $-0.031517$ |
| 3 | $0.379127$ | $0.379292$ | $-0.038860$ | $-0.038991$ |
| 4 | $0.487702$ | $0.487452$ | $-0.045013$ | $-0.044943$ |
| 5 | $0.569159$ | $0.569106$ | $-0.034876$ | $-0.034894$ |

Compared every 0.5 s up to 5 s, the maximum errors are $5.6\times10^{-4}$ in the displacement and $3.2\times10^{-4}$ in the rotation, both at 0.5 s. These errors include the difference in the initial acceleration.

**Input File**

- `earthspring-arm-static.inp` : springs at the end of a rigid arm (static)
- `earthspring-arm-damper.inp` : damper at the end of a rigid arm (dynamic)
- `earthspring-arm-damper-check.py` : compares the dynamic result with a numerical solution of the equations of motion

**References**

1.  Example 5.3(pp. 178), Example 5.5 (pp. 188) in Chopra, A. K. (2009). Dynamics of structures: Theory and applications to earthquake engineering (4th ed.). Prentice Hall.

2.  Example 5.3 (pp. 168), Example 5.5 (pp.179) in Chopra, A. K. (1995). Dynamics of structures: Theory and applications to earthquake engineering. Prentice Hall.

3.  Example 15.2 (p.577) in Chopra, A. K. (1995). Dynamics of structures: Theory and applications to earthquake engineering. Prentice Hall.

4.  Section 13.2.6 Example: Five-Story Shear Frame (p.531) in Chopra, A. K. (2009). Dynamics of structures: Theory and applications to earthquake engineering (4th ed.). Prentice Hall.
