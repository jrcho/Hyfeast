# 6 Section Theory { #theory }

## 6.1 Theory of Sectional Constant Calculation { #theory-of-sectional-constant-calculation }

The sectional constants calculated for a non-composite section are as follows:

- Sectional area ($A$): sectional area
- Second moment of area: $I_{y}$, $I_{z}$, $I_{yz}$ [with respect to the centroid]
- Shear center: $y_{s}$, $z_{s}$ [with respect to the centroid]
- Shear area: $A_{sy}$, $A_{sz}$
- Torsional constant: $J$
- Centroid ($y_c$, $z_c$): centroid in the given coordinate system

As shown in Fig. 4, the centroid is based on a given origin, but other properties that require a reference point are calculated based on the centroid.

![](../../2D-Section-Tools/media/Fig.4.png)
**Fig. 4.** Coordinate System for Sectional Constant Calculation

Sectional area, first moment of area, and second moment of area can be calculated using the following equations:

$$
A = \int_A dA, \quad Q_y = \int_A z \, dA, \quad Q_z = \int_A y \, dA, I_y = \int_A z^2 \, dA, \quad I_z = \int_A y^2 \, dA \tag{1}
$$

The centroid and the second moment of area with respect to the centroid are calculated as follows:

$$
y_c = \frac{Q_z}{A}, \quad z_c = \frac{Q_y}{A} \tag{2}
$$

For arbitrary cross-sections where discretization is provided, such as a layered model or finite element mesh, the above equations can be calculated through simple integration. Shear center, shear area, and torsional constant can be calculated by solving a 2D potential problem with boundary conditions. For this, finite element analysis is performed on a 2D finite element mesh. This program uses 3-node and 4-node elements, and the 6-node and 8-node elements of a Quadratic Mesh.

If it is a composite section, it is calculated in the form of $EA$, $EI_y$, $EI_z$, $EI_{yz}$, $GA_{sy}$, $GA_{sz}$, $GJ$, where the elastic modulus and shear modulus are multiplied.

## 6.2 Theory of Nonlinear Section Analysis { #theory-of-nonlinear-section-analysis }

Nonlinear section analysis is based on Bernoulli beam theory, which assumes that planes perpendicular to the neutral axis remain plane and perpendicular after deformation. The coordinate system used is shown in Fig. 5, and it is assumed that axial strain/axial force is applied at the origin, and moment/curvature is applied around the z-axis.

![](../../2D-Section-Tools/media/Fig.5.png)
**Fig. 5.** Coordinate System and Loading

The sectional forces $\mathbf{D}$ and corresponding sectional deformations $\mathbf{d}$ at any section of the beam can be defined as follows:

$$
\mathbf{D} = 
\begin{bmatrix} N \\ M_z \end{bmatrix}^T
; \quad
\mathbf{d} = 
\begin{bmatrix} \epsilon_0 \\ \kappa_z \end{bmatrix}^T 
\tag{3}
$$

Here, $N$ and $M_z$ are the axial force and bending moment, and $\epsilon_0$ and $\kappa_z$ are the corresponding axial strain and curvature at the reference axis, respectively. The stress $\sigma(y)$ and strain $\epsilon(y)$ at any location within the section at position y from the reference axis can be defined, and the stress-strain relationship is determined from an appropriate uniaxial material model:

$$
\sigma = \sigma(\epsilon) \tag{4}
$$

The relationship between strain and sectional deformation (kinematic relation) is given by:

$$
\epsilon(y) = \epsilon_0 - y \kappa_z \tag{5}
$$

The sectional force is then computed as the integral of stress:

$$
\begin{bmatrix}
N \\
M_z
\end{bmatrix}
=
\begin{bmatrix}
\int_A \sigma(y) \, dA \\
-\int_A \sigma(y) y \, dA
\end{bmatrix},
\tag{6}
$$

In section analysis, sectional forces are calculated from given sectional deformations using Eq. (6). Additionally, the tangent stiffness matrix from the linearized section force-sectional deformation relationship is required:

$$
\begin{bmatrix}
dN \\
dM_z
\end{bmatrix}
=
\begin{bmatrix}
\frac{\partial N}{\partial \epsilon_0} & \frac{\partial N}{\partial \kappa_z} \\
\frac{\partial M_z}{\partial \epsilon_0} & \frac{\partial M_z}{\partial \kappa_z}
\end{bmatrix}
\begin{bmatrix}
d\epsilon_0 \\
d\kappa_z
\end{bmatrix}
=
\begin{bmatrix}
\int_A E(y) \, dA & -\int_A E(y) y \, dA \\
-\int_A E(y) y \, dA & \int_A E(y) y^2 \, dA
\end{bmatrix}
\begin{bmatrix}
d\epsilon_0 \\
d\kappa_z
\end{bmatrix},
\tag{7}
$$

The calculation of Eq. (6) and Eq. (7) requires appropriate discretization and integration of the section. In this case, a discrete point model is applied where the area is concentrated at arbitrary points, or a layered section model can be used. The sectional forces and tangent stiffness matrix for the discretized section are as follows:

$$
\begin{bmatrix}
N \\
M_z
\end{bmatrix}
=
\sum_{i=1}^{n}
\begin{bmatrix}
N_i \\
M_i
\end{bmatrix}
\tag{8}
$$

$$
\begin{bmatrix}
\frac{\partial N}{\partial \epsilon_0} & \frac{\partial N}{\partial \kappa_z} \\
\frac{\partial M_z}{\partial \epsilon_0} & \frac{\partial M_z}{\partial \kappa_z}
\end{bmatrix}
=
\sum_{i=1}^{n}
\begin{bmatrix}
\frac{\partial N_i}{\partial \epsilon_0} & \frac{\partial N_i}{\partial \kappa_z} \\
\frac{\partial M_i}{\partial \epsilon_0} & \frac{\partial M_i}{\partial \kappa_z}
\end{bmatrix}
\tag{9}
$$

Where $n$ is the number of layers or points in the discrete model, and $N_i$, etc., are as follows:

##### Layered Model

$$
N_i = \int_{y_1}^{y_2} \sigma(y) b(y) \, dy, \quad
M_i = -\int_{y_1}^{y_2} \sigma(y) b(y) y \, dy
$$

$$
\frac{\partial N_i}{\partial \epsilon_0} = \int_{y_1}^{y_2} E(y) b(y) \, dy, \quad
\frac{\partial N_i}{\partial \kappa_z} = -\int_{y_1}^{y_2} E(y) b(y) y \, dy
$$

$$
\frac{\partial M_i}{\partial \epsilon_0} = -\int_{y_1}^{y_2} E(y) b(y) y \, dy, \quad
\frac{\partial M_i}{\partial \kappa_z} = \int_{y_1}^{y_2} E(y) b(y) y^2 \, dy
\tag{10}
$$

##### Discrete Point Model

$$
N_i = \sigma_i A_i, \quad M_i = -\sigma_i y_i A_i
$$

$$
\frac{\partial N_i}{\partial \epsilon_0} = E_i A_i, \quad
\frac{\partial N_i}{\partial \kappa_z} = -y_i E_i A_i, \quad
\frac{\partial M_i}{\partial \epsilon_0} = -y_i E_i A_i, \quad
\frac{\partial M_i}{\partial \kappa_z} = y_i^2 E_i A_i
\tag{11}
$$

![](../../2D-Section-Tools/media/Fig.6.png)
**Fig. 6.** Layered Section

When using the discrete point model, sectional forces and tangent stiffness matrices can be calculated without numerical integration for the given section deformation, but with the layered model, numerical integration is required in each layer. Assuming the stress and width vary linearly within each layer, the coordinates $y$, stress $\sigma$, and width $b$ in each layer can be expressed as functions of $\xi \in [-1, +1]$ as follows:

$$
y(\xi) = N_1(\xi) y_1 + N_2(\xi) y_2,
$$

$$
\sigma(\xi) = N_1(\xi) \sigma_1 + N_2(\xi) \sigma_2,
$$

$$
b(\xi) = N_1(\xi) b_1 + N_2(\xi) b_2
\tag{12}
$$

Where 

$$
N_1(\xi) = \frac{1 - \xi}{2}, \quad N_2(\xi) = \frac{1 + \xi}{2}
\tag{13}
$$

Thus, applying Gauss-Legendre integration, we have:

$$
N_i = \sum_{k=1}^{2} w_k \sigma(\xi_k) b(\xi_k) \left\| \frac{dy}{d\xi} \right\|, \quad
M_i = -\sum_{k=1}^{2} w_k \sigma(\xi_k) b(\xi_k) y(\xi_k) \left\| \frac{dy}{d\xi} \right\|
$$

$$
\frac{\partial N_i}{\partial \epsilon_0} = \sum_{k=1}^{2} w_k E(\xi_k) b(\xi_k) \left\| \frac{dy}{d\xi} \right\|
$$

$$
\frac{\partial N_i}{\partial \kappa_z} = -\sum_{k=1}^{2} w_k E(\xi_k) b(\xi_k) y(\xi_k) \left\| \frac{dy}{d\xi} \right\|, \quad
\frac{\partial M_i}{\partial \epsilon_0} = -\sum_{k=1}^{2} w_k E(\xi_k) b(\xi_k) y(\xi_k) \left\| \frac{dy}{d\xi} \right\|
$$

$$
\frac{\partial M_i}{\partial \kappa_z} = \sum_{k=1}^{2} w_k E(\xi_k) b(\xi_k) y^2(\xi_k) \left\| \frac{dy}{d\xi} \right\|
\tag{14}
$$

Here, $\xi_1 = -\frac{1}{\sqrt{3}}, \quad \xi_2 = \frac{1}{\sqrt{3}}, \quad w_1 = w_2 = 1$, and the integration is accurate for polynomials up to third order. List 1 shows the section state determination algorithm. In the case of the discrete point model, stress and strain are calculated at the discrete points, while in the layered model, stress and strain are calculated at the top and bottom edges of each layer.

![](../../2D-Section-Tools/media/List.1.png)
**List. 1.** Section State Determination Algorithm

The theory presented so far applies to layered sections and sections composed of discrete points. Sections with a 2D mesh can also be analyzed in the same way. Strain is calculated at the nodes of the mesh, and stress is calculated at those nodes. Numerical integration is then performed on each element to calculate the sectional forces.

![](../../2D-Section-Tools/media/Fig.7.png)
**Fig. 7.** Meshed Section

Until now, the origin was used as the reference point for axial strain/axial force, and the z-axis was used for moment/curvature. These values can be changed. For layered sections, the reference point for axial strain/axial force can be changed, and for sections with a mesh, the axis of rotation can also be changed.

![](../../2D-Section-Tools/media/Fig.8.png)
**Fig. 8.** Reference Point and Rotation Angle

## 6.3 Nonlinear Section Analysis Algorithm { #nonlinear-section-analysis-algorithm }

hfSectAnalyzer allows analysis by applying axial force or axial strain, moment, or curvature. The sectional forces and deformations given in the analysis are evaluated incrementally, and Newton's method is applied to satisfy equilibrium conditions within each increment if necessary. For pretension, the corresponding prestrain is calculated and set, and the analysis is performed to satisfy equilibrium conditions. For post-tension, the analysis is performed to satisfy the given prestress conditions and equilibrium.

![](../../2D-Section-Tools/media/List.2.png)
**List. 2.** Analysis Algorithm

Additionally, the above analyses can be applied consecutively, and pretension and post-tension can be applied as well. The results of section analysis are calculated based on the given coordinates, and the neutral axis is calculated as follows. From Eq. (5), the position of the neutral axis $e$ satisfies $\epsilon(e) = \epsilon_0 - e \kappa_z = 0$, which gives:

$$
e = \frac{\epsilon_0}{\kappa_z}
\tag{15}
$$

This result is not provided by the program, as it becomes meaningless to define the neutral axis using the above equation when only axial force exists or when axial force dominates the moment.

## 6.4 Material Model { #material-model }

The supported uniaxial stress-strain models are IsoElasticity for linear elastic materials, von Mises for plasticity, USteel for uniaxial steel, and UGeneric for uniaxial generic material, which is usually used for concrete. IsoElasticity can be used for modeling linear elastic materials. For steel, both vonMises and USteel can be used: USteel is applied for bilinear stress-strain relationships, and vonMises is applied for more complex relationships like multi-linear.

### 6.4.1 Modeling Rebars and Tendons with USteel { #modeling-rebars-and-tendons-with-usteel }

For rebars and tendons, the Menegotto-Pinto-based model (USteel) is provided.

![](../../2D-Section-Tools/media/Fig.9.png)
**Fig. 9.** USteel Model (Menegotto-Pinto Model)

### 6.4.2 Modeling Concrete with UGeneric { #modeling-concrete-with-ugeneric }

Concrete is modeled with the UGeneric model shown in Fig. 10. The tension and compression envelopes, as well as degradation under stress reversal, can be controlled through input.

![](../../2D-Section-Tools/media/Fig.10.png)
**Fig. 10.** UGeneric Model
