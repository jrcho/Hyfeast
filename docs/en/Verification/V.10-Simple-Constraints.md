# V.10 Simple Constraints

The input files are in `Examples/V.10 Simple Constraints/` under the installation folder. See the [Verification overview](Overview.html#input-files) for how to run them.

## V.10.1 Simple Constraint 1

An analysis was performed on the structure shown in Figure V.10.1 with applied constraints. For all load cases, the constraint $UX4 = UX3$ was imposed. Case 1 examines the constraint equation applied to a degree of freedom where a load is applied. Case 2 considers the case where a constraint is applied to a degree of freedom with an imposed displacement. Case 3 involves applying a load to a slave DOF connected to a degree of freedom with an imposed displacement. Essentially, all load cases represent the same problem and should yield identical displacement responses for the degrees of freedom, although the reaction forces at the nodes may be displayed differently.


![](../../Verification/media/V.10.1.png)
**Figure V.10.1** Analysis Model



**Table V.10.1(a)** Analysis Results (Case 1) — Node Results

| Node | Displacement | External Load | Internal Load | Remark |
|------|--------------|---------------|---------------|--------|
| 1    | 0.0000       | -3.0          | -3.0          |        |
| 2    | 0.0015       |  1.0          |  1.0          |        |
| 3    | 0.0025       |  1.0          |  2.0          |        |
| 4    | 0.0025       |  1.0          |  0.0          |        |

**Table V.10.1(b)** Analysis Results (Case 1) — Element Results

| Element | Axial Force | Remark |
|---------|-------------|--------|
| 1       | 3.0         |        |
| 2       | 2.0         |        |
| 3       | 0.0         |        |


**Table V.10.2(a)** Analysis Results (Case 2) — Node Results

| Node | Displacement | External Load  | Internal Load | Remark |
|------|--------------|----------------|---------------|--------|
| 1    | 0.0000       | -3.0           | -3.0          |        |
| 2    | 0.0015       |  1.0           |  1.0          |        |
| 3    | 0.0025       |  2.0 (Reaction) |  2.0          |        |
| 4    | 0.0025       |  0.0           |  0.0          |        |

**Table V.10.2(b)** Analysis Results (Case 2) — Element Results

| Element | Axial Force | Remark |
|---------|-------------|--------|
| 1       | 3.0         |        |
| 2       | 2.0         |        |
| 3       | 0.0         |        |



**Table V.10.3(a)** Analysis Results (Case 3) — Node Results

| Node | Displacement | External Load  | Internal Load | Remark |
|------|--------------|----------------|---------------|--------|
| 1    | 0.0000       | -3.0           | -3.0          |        |
| 2    | 0.0015       |  1.0           |  1.0          |        |
| 3    | 0.0025       |  1.0 (Reaction) |  2.0          |        |
| 4    | 0.0025       |  1.0           |  0.0          |        |

**Table V.10.3(b)** Analysis Results (Case 3) — Element Results

| Element | Axial Force | Remark |
|---------|-------------|--------|
| 1       | 3.0         |        |
| 2       | 2.0         |        |
| 3       | 0.0         |        |



**Input File**

- sc1.inp : Input file for Case 1

- sc2.inp : Input file for Case 2

- sc3.inp : Input file for Case 3

## V.10.2 Simple Constraint 2

![](../../Verification/media/V.10.2.png)
**Figure V.10.2** Analysis Model


**Table V.10.4(a)** Analysis Results (Case 1) — Node Results

| Node | Displacement | External Load  | Internal Load | Remark |
|------|--------------|----------------|---------------|--------|
| 1    | 0.0000       | -3.0           | -3.0          |        |
| 2    | 0.0015       |  1.0           |  1.0          |        |
| 3    | 0.0025       |  1.0           |  2.0          |        |
| 4    | 0.0025       |  1.0           |  0.0          |        |

**Table V.10.4(b)** Analysis Results (Case 1) — Element Results

| Element | Axial Force | Remark |
|---------|-------------|--------|
| 1       | 3.0         |        |
| 2       | 2.0         |        |
| 3       | -           |        |



**Table V.10.5(a)** Analysis Results (Case 2) — Node Results

| Node | Displacement | External Load  | Internal Load | Remark |
|------|--------------|----------------|---------------|--------|
| 1    | 0.0000       | -3.0           | -3.0          |        |
| 2    | 0.0015       |  1.0           |  1.0          |        |
| 3    | 0.0025       |  2.0 (Reaction)      |  2.0          |        |
| 4    | 0.0025       |  0.0           |  0.0          |        |

**Table V.10.5(b)** Analysis Results (Case 2) — Element Results

| Element | Axial Force | Remark |
|---------|-------------|--------|
| 1       | 3.0         |        |
| 2       | 2.0         |        |
| 3       | -           |        |



**Table V.10.6(a)** Analysis Results (Case 3) — Node Results

| Node | Displacement | External Load  | Internal Load | Remark |
|------|--------------|----------------|---------------|--------|
| 1    | 0.0000       | -3.0           | -3.0          |        |
| 2    | 0.0015       |  1.0           |  1.0          |        |
| 3    | 0.0025       |  1.0 (Reaction)  |  2.0          |        |
| 4    | 0.0025       |  1.0           |  0.0          |        |

**Table V.10.6(b)** Analysis Results (Case 3) — Element Results

| Element | Axial Force | Remark |
|---------|-------------|--------|
| 1       | 3.0         |        |
| 2       | 2.0         |        |
| 3       | -           |        |

**Input File**

- scr1.inp : Input file for Case 1

- scr2.inp : Input file for Case 2

- scr3.inp : Input file for Case 3

## V.10.3 Unrealistic Constraint

An analysis was performed for the case where each node of the upper and lower truss members is constrained in parallel along the X direction, as shown in the figure. The solution can be derived analytically, and the results are presented in the table.

![](../../Verification/media/V.10.3.png)
**Figure V.10.3** Analysis Model


**Table V.10.7(a)** Analysis Results (Case 1) — Node Results

| Node | Displacement | External Load | Internal Load | Remark |
|------|--------------|---------------|---------------|--------|
| 1    | 0.0000       | -2.0          | -0.4          |        |
| 2    | 0.0002       |  0.0          |  0.4          |        |
| 11   | 0.0000       |  0.0          | -0.8          |        |
| 12   | 0.0004       |  1.0          |  0.8          |        |

**Table V.10.7(b)** Analysis Results (Case 1) — Element Results

| Element | Axial Force | Remark |
|---------|-------------|--------|
| 1       | 0.4         |        |
| 2       | 0.8         |        |


**Table V.10.8(a)** Analysis Results (Case 2) — Node Results

| Node | Displacement | External Load | Internal Load | Remark |
|------|--------------|---------------|---------------|--------|
| 1    | 0.0000       | -2.0          | -0.4          |        |
| 2    | 0.0002       |  0.0          |  0.0          |        |
| 3    | 0.0004       |  0.0          |  0.0          |        |
| 4    | 0.0006       |  0.0          |  0.0          |        |
| 5    | 0.0008       |  0.0          |  0.4          |        |
| 11   | 0.0000       |  0.0          | -0.8          |        |
| 12   | 0.0004       |  0.0          |  0.0          |        |
| 13   | 0.0008       |  0.0          |  0.0          |        |
| 14   | 0.0012       |  0.0          |  0.0          |        |
| 15   | 0.0016       |  1.0          |  0.8          |        |

**Table V.10.8(b)** Analysis Results (Case 2) — Element Results

| Element | Axial Force | Remark |
|---------|-------------|--------|
| 1       | 0.4         |        |
| 2       | 0.4         |        |
| 3       | 0.4         |        |
| 4       | 0.4         |        |
| 5       | 0.8         |        |
| 6       | 0.8         |        |
| 7       | 0.8         |        |
| 8       | 0.8         |        |

**□ Remark**

A hand calculation of the solution is presented. The equation of motion is formulated as follows.

![](../../Verification/media/V.10.4-1.png)

By applying the constraint  

![](../../Verification/media/V.10.4-2.png)

a condensed system can be constructed as follows:  

![](../../Verification/media/V.10.4-3.png)

Applying the boundary conditions yields $u_{2} = 0.0002$ and $P_{1} = -2$:  

![](../../Verification/media/V.10.4-4.png)

The internal forces in each element are 0.4 for element 1 and 0.8 for element 2 (tension).  
When the element internal forces are assembled into nodal internal forces, the result is:  

![](../../Verification/media/V.10.4-5.png)

The external force **P** and the internal force **F** satisfy equilibrium with respect to the condensed system. That is, the condensed force for each is $\begin{bmatrix} -2 & +2 \end{bmatrix}^{T}$.  While the internal force **F** sums to zero over all components, the external force **P** does not. This is because an unrealistic constraint condition was imposed.


**Input File**

- urc1.inp : Input file for Case 1

- urc4.inp : Input file for Case 2

## V.10.4 Constraint of Space Frame 

An analysis was performed for the space frame shown in the figure, with arbitrary constraints applied, and the results were compared with those from SAP2000. The constraints defined by the `*Constraint` command are handled using the transformation method. In the transformation method, there is one slave DOF corresponding to each constraint equation, and the following limitations are generally known:

- A slave DOF that has been used once may be used as a master DOF in another constraint equation, but it cannot be used again as a slave DOF.  
- A slave DOF cannot have displacement boundary conditions (zero DOF or prescribed DOF). However, it can be subjected to external loads (nodal loads).

In **hfAnalyzer**, these conditions are managed through a special handling method, so the user does not need to be concerned about them. The following is a test example.


- Case 1: UX1 - UX4 = 0, UX2 - UX4 = 0, UX3 - UX4=0

- Case 2: UX1 - UX4 = 0, UX2 - UX1 = 0, UX3 - UX1=0

- Case 3: UX1 - UX4 = 0, UX2 - UX1 = 0, UX3 - UX2=0

- Case 4: UX1 - UX2 = 0, UX2 - UX3 = 0, UX3 - UX4=0, UX4-UX1=0(over)

![](../../Verification/media/V.10.4.png)
**Figure V.10.4** Analysis Model

**Table V.10.9** Analysis Results (Case 1)

| Classification | Node | Degree of Freedoms<br>X | Degree of Freedoms<br>Y | Degree of Freedoms<br>Z | Degree of Freedoms<br>RX | Degree of Freedoms<br>RY | Degree of Freedoms<br>RZ | Remark |
|----------------|------|-------------------------|-------------------------|-------------------------|--------------------------|--------------------------|--------------------------|--------|
| Displacement   | 1    | 1134.7                  | -2481.6                 | -126.47                 | 151.65                   | 83.256                   | 0.01039                  |        |
|                | 2    | 1134.7                  | -1759.8                 | -379.39                 | 151.65                   | 83.256                   | 0.01039                  |        |
|                | 3    | 1134.7                  | -1820.9                 | 126.46                  | 181.37                   | 83.256                   | 0.017191                 |        |
|                | 4    | 1134.7                  | -3015                   | 379.4                   | 181.38                   | 83.256                   | 0.017191                 |        |
| Reaction       | 5    | -2.5                    | 5.9972                  | 2.0172                  | -34.384                  | -14.914                  | -12.555                  |        |
|                | 6    | -2.5                    | 3.4855                  | 6.0513                  | -21.825                  | -14.914                  | -12.555                  |        |
|                | 7    | -2.5                    | 3.1809                  | -2.0171                 | -21.164                  | -14.914                  | -20.773                  |        |
|                | 8    | -2.5                    | 7.3364                  | -6.0514                 | -41.942                  | -14.914                  | -20.773                  |        |

**Input File**

- sfc.inp : Case 1–4

- SpaceFrameCoupling.inp : Same frame with the top nodes connected to a reference node by RigidLink and BeamLink constraints

## V.10.5 NodeToSurface Constraint 

A NodeToSurface constraint refers to a constraint that connects a slave node to a master surface. When specified in the input as *slave surface – master surface*, the first-listed slave surface is converted into slave nodes corresponding to the nodes contained in that surface.

![](../../Verification/media/V.10.5.png)
**Figure V.10.5** Verification Model (Cantilever with 20\*4\*1 m)

![](../../Verification/media/V.10.6.png)
**Figure V.10.6** Verification Models

![](../../Verification/media/V.10.7.png)
**Figure V.10.7** Verification Models – Deformed Shape

**Table V.10.10** Analysis Results

|                                | oneC     | oneF    | twoF2C<br>leftToRight<br>(fineToCoarse) | twoF2C<br>rightToLeft<br>(coarseToFine) | twoC2F<br>leftToRight<br>(coarseToFine) | twoC2F<br>rightToLeft<br>(fineToCoarse) |
|--------------------------------|----------|---------|-----------------------------------------|-----------------------------------------|-----------------------------------------|-----------------------------------------|
| Static analysis<br>(end load)  | 19599    | 19460   | 19503                                   | 19475                                   | 19556                                   | 19551                                   |
| Frequency analysis<br>(f1, Hz) | 0.158249 | 0.15777 | 0.157817                                | 0.157717                                | 0.158231                                | 0.158191                                |

In general, in a slave–master relationship, the master should be defined on the stiffer or coarser side (ABAQUS recommendation). However, in this example, since a sufficiently fine mesh is used, it is found that selecting the mesh on the left—whose behavior has a greater influence on the overall response—results in a solution closer to the exact one.


**Input File**

- oneC.inp : Single coarse mesh

- oneF.inp : Single fine mesh

- twoFC.inp : Fine and coarse meshes connected by a NodeToSurface constraint (leftToRight, rightToLeft)

- twoCF.inp : Coarse and fine meshes connected by a NodeToSurface constraint (leftToRight, rightToLeft)

**References**

1.  R. D. Cook, D. S. Malkus, M. E. Plesha, and R. J. Witt (2002) “Concepts and Applications of Finite Element Analysis", Fourth Edition pp. 491
